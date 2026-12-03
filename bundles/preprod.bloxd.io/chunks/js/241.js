export const id = 241;
export const ids = [241];
export const modules = {
  36510: (II, RI, sI) => {
    sI.d(RI, {
      c: () => IR,
      e: () => xR,
      g: () => CR,
      j: () => LR,
      l: () => iR,
      m: () => wR,
      p: () => kR,
      q: () => bR,
      s: () => HR,
      v: () => FR,
      z: () => SR
    });
    var WI = sI(316),
      QI = sI(30),
      TI = sI(117),
      eI = sI(2068),
      gI = sI(5916),
      MI = sI(4649),
      OI = sI(4651),
      lI = sI(4745),
      AI = sI(43);
    const {
      windows: cI,
      target: zI,
      stepDown: JI,
      stepUp: qI,
      noGain: XI,
      probe: wI
    } = OI.e, EI = 1e3 / 60 * 1.08, kI = 1e3 / 55, bI = 1e3 / 45, xI = 1e3 / 30 * .92, SI = 1e3 / 30 * 1.08;
    class HI {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(II, RI) {
        const sI = II - this.lastMs;
        this.lastMs = II;
        const WI = function(II) {
          if (II <= 0 || II > 100) return -1;
          if (II <= EI) return 0;
          if (II >= kI && II <= bI) return 1;
          return II >= xI && II <= SI ? 2 : -1
        }(sI);
        0 === WI && 2 === this.runBand && RI && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), WI !== this.runBand && (this.runBand = WI, this.runLength = 0), WI < 0 || ++this.runLength < 3 || (0 === WI ? this.votes60++ : 1 === WI ? (this.votesMid++, this.sumMidMs += sI) : (this.votes30++, RI && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function pI(II, RI, sI) {
      const {
        fast: WI,
        masked: QI,
        longFrame: TI,
        paced: eI
      } = II;
      return !TI && (WI && !eI || RI) ? QI && !sI ? "hold" : "rise" : QI ? II.dropping ? "break" : "hold" : (TI ? WI || RI : WI && !sI) ? "hold" : "break"
    }
    const vI = cI.windowMs,
      KI = cI.settleMs,
      rI = cI.graceMs,
      dI = cI.minIntervals,
      jI = 1e3 * dI / vI,
      nI = Math.floor(1e4 / vI),
      ZI = XI.backoffMs,
      LI = XI.maxMs;
    class CI {
      constructor(II, RI) {
        let {
          lowest: sI,
          startStep: WI = 0,
          noGain: QI = null,
          upWait: TI = null,
          probeShare: eI = 0
        } = RI;
        this.hooks = II, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(wI.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new HI, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = zI.maxFps, this.lowest = sI, this.probeShare = eI, this.step = Math.min(WI, sI), this.noGain = QI, this.climbing = this.step > 0;
        const gI = sI + 1;
        this.downUntilMs = new Array(gI).fill(0), this.downBackoffMs = new Array(gI).fill(0), this.noGainFps = new Array(gI).fill(0), this.noGainFps[0] = null === QI ? 0 : QI.fps, this.keptFps = new Array(gI).fill(0), this.lenientUpFps = new Array(gI).fill(0), this.lenientUpAtMs = new Array(gI).fill(0), this.upFailures = new Array(gI).fill(0), this.upUntilMs = new Array(gI).fill(0), this.probeFailures = new Array(gI).fill(0), this.probeUntilMs = new Array(gI).fill(0), null !== TI && TI.step >= 0 && TI.step < gI && (this.upUntilMs[TI.step] = TI.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(II, sI && !WI), !sI) return void this.leave(II);
        const QI = II - this.lastFrameMs,
          TI = this.resizeStall(II);
        if (QI > 2e3 && !TI && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = II, this.quietUntilMs = Math.max(this.quietUntilMs, II + rI), this.graceUntilMs = II + rI, this.windowStartMs = -1, void(this.slowStartMs = -1);
        QI > 500 && (this.hitch(II), TI && (this.slowStartMs = -1)), this.lastFrameMs = II, II >= this.quietUntilMs && this.countWindow(II, RI, WI) || RI && II >= this.graceUntilMs && this.countSlow(II, WI)
      }
      countWindow(II, RI, sI) {
        if (this.windowStartMs < 0) return !!RI && (this.windowStartMs = II, this.lastDrawnMs = II, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = sI, !1);
        if (this.windowMasked ||= sI, !RI) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, II - this.lastDrawnMs), this.lastDrawnMs = II;
        const WI = II - this.windowStartMs;
        if (WI < vI) return !1;
        const QI = this.windowIntervals,
          TI = 1e3 * QI / WI,
          eI = this.windowHeld,
          gI = this.windowMaxIntervalMs,
          MI = this.windowMasked;
        if (this.windowStartMs = -1, QI < dI) return !1;
        this.slowStartMs = -1;
        const OI = this.targetFps();
        return this.decide(TI, 1, {
          fast: TI >= OI * zI.cleanShare,
          dropping: TI < OI * zI.dropShare,
          masked: MI,
          longFrame: gI > zI.cleanMaxIntervalMs,
          paced: eI > zI.maxHeldFrames && TI < .999 * OI
        }, II), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(zI.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(II, RI) {
        if (this.slowStartMs < 0) return this.slowStartMs = II, this.slowIntervals = 0, void(this.slowMasked = RI);
        this.slowMasked ||= RI, this.slowIntervals++;
        const sI = II - this.slowStartMs;
        if (sI < 1e4) return;
        const WI = 1e3 * this.slowIntervals / sI,
          QI = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(II, RI), WI < jI && (this.windowStartMs = -1, this.decide(WI, nI, {
          fast: !1,
          dropping: !0,
          masked: QI,
          longFrame: !1,
          paced: !1
        }, II))
      }
      resizeStall(II) {
        return this.lastFrameMs - this.resizedMs <= KI && II - this.lastFrameMs <= 15e3
      }
      paused(II) {
        this.refresh.frame(II, !1), II - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, II + rI), this.graceUntilMs = II + rI), this.lastFrameMs = II, this.slowStartMs = -1, this.hitch(II)
      }
      resized(II) {
        this.resizedMs = II, this.hitch(II)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(II) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(II))
      }
      hitch(II) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, II + KI)
      }
      left(II) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const RI = this.phase;
        "watch" !== RI.kind && (this.phase = {
          kind: "watch"
        }, "down" === RI.kind && (this.downUntilMs[RI.from] = II + ZI, this.noGainFps[RI.from] = 0, 0 === RI.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, II + ZI)
        })), this.setStep(RI.from, 0, II, "left"), "up" === RI.kind && (this.climbed = RI.fromClimbed))
      }
      decide(II, RI, sI, WI) {
        const {
          dropping: QI,
          masked: TI
        } = sI;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: WI,
          step: this.step,
          fps: Math.round(10 * II) / 10,
          windows: RI,
          masked: TI,
          dropping: QI
        });
        const eI = this.phase;
        switch (eI.kind) {
          case "watch": {
            TI || 1 !== RI || (this.baseFps[this.baseNext] = II, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const eI = !QI && this.keptAfterDip(this.step) && II >= this.keptFps[this.step] * qI.recoverGain;
            return void this.watch(II, RI, pI(sI, eI, !1), QI, TI, WI)
          }
          case "down": {
            if (eI.judged += RI, eI.fpsSum += II * RI, eI.minFps = Math.min(eI.minFps, II), TI || (eI.clean += RI, eI.cleanFpsSum += II * RI, eI.cleanMinFps = Math.min(eI.cleanMinFps, II)), eI.judged < JI.judgeWindows) return;
            const sI = eI.clean > 0 ? eI.cleanFpsSum / eI.clean : eI.fpsSum / eI.judged;
            if (sI >= eI.fromFps * JI.keepGain) {
              const II = eI.clean > 0 ? eI.cleanMinFps : eI.minFps;
              this.keepDown(eI.from, eI.fromFps, sI, Math.min(II, eI.fromFps * JI.keepGain), WI)
            } else this.noGainFrom(eI, sI, WI);
            return
          }
          case "up": {
            const RI = this.keptAfterDip(eI.from),
              gI = pI(sI, RI && !QI, !0);
            if ("hold" === gI && (eI.maskedHolds += TI ? 1 : 0, ++eI.holds <= qI.trialHoldWindows)) return;
            if ("rise" !== gI) return TI || "hold" === gI && eI.maskedHolds > 0 ? this.spoilTrial(eI, II, WI) : this.failTrialOf(eI, II, WI), void(this.climbed = eI.fromClimbed);
            if (eI.fpsSum += II, TI || (eI.cleanJudged++, eI.cleanFpsSum += II), ++eI.judged >= qI.trialWindows) {
              const sI = eI.cleanJudged > 0,
                QI = sI ? eI.cleanFpsSum / eI.cleanJudged : eI.fpsSum / eI.judged;
              if (RI && !this.probeBarMet(QI, eI.baseFps)) return sI ? this.failTrialOf(eI, II, WI) : this.spoilTrial(eI, II, WI), void(this.climbed = eI.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: eI.from,
                heldWindows: 0,
                below: eI.fromClimbed
              }, this.lenientUpFps[this.step] = RI ? eI.fpsSum / eI.judged : 0, this.lenientUpAtMs[this.step] = WI, this.record(WI, II, "up_kept")
            }
            return
          }
        }
      }
      watch(II, RI, sI, WI, QI, TI) {
        const eI = this.climbed;
        null !== eI && !WI && !QI && ++eI.heldWindows >= qI.heldWindows && (this.climbed = null, this.record(TI, II, "GO"), this.hooks.GO(this.step)), WI ? (this.dropRun += RI, this.dropRunFpsSum += II * RI, this.dropRunMasked ||= QI, QI || (this.dropRunClean += RI, this.dropRunCleanFpsSum += II * RI)) : this.resetDropRun(), "hold" !== sI && (this.cleanRun = "rise" === sI ? this.cleanRun + 1 : 0), WI ? this.probeQuiet = 0 : QI || this.probeQuiet++;
        const gI = null !== this.climbed ? qI : JI;
        if (this.dropRun >= (this.dropRunMasked ? gI.maskedWindows : gI.dropWindows)) {
          const RI = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            sI = this.dropRunClean >= JI.dropWindows && RI < this.noGainFps[this.step] * XI.heavierShare;
          this.resetDropRun();
          const WI = this.climbed;
          return void(null !== WI ? (this.failUp(this.step, WI.from, II, TI), this.climbed = WI.below) : this.step < this.lowest && (sI || this.waitOver(TI)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: RI,
            early: !this.waitOver(TI),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, RI, TI, "down")))
        }
        const MI = this.step - 1;
        MI < 0 || TI < this.upUntilMs[MI] || (this.cleanRun >= (this.climbing ? qI.climbWindows : qI.cleanWindows) ? this.tryUp(II, TI, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= wI.windows && this.baseCount > 0 && TI >= this.probeUntilMs[MI] && this.tryUp(II, TI, "probe"))
      }
      tryUp(II, RI, sI) {
        const WI = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: WI,
          probe: "probe" === sI,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, II, RI, sI)
      }
      probeBarMet(II, RI) {
        return 0 === this.probeShare || 0 === RI || II >= Math.min(RI, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const II = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((II, RI) => II - RI)),
          RI = II.length >> 1;
        return 0 === II.length ? 0 : II.length % 2 === 1 ? II[RI] : (II[RI - 1] + II[RI]) / 2
      }
      waitOver(II) {
        return !(0 === this.step && null !== this.noGain && II < this.noGain.untilMs) && II >= this.downUntilMs[this.step]
      }
      keptAfterDip(II) {
        return this.keptFps[II] > 0
      }
      keepDown(II, RI, sI, WI, QI) {
        this.watchAt(this.step), this.keptFps[this.step] = WI;
        const TI = this.lenientUpFps[II];
        TI > 0 && QI - this.lenientUpAtMs[II] < qI.lenientFailMs && RI * qI.recoverGain >= TI && this.failTrial(II, QI), this.downBackoffMs[II] = 0, this.noGainFps[II] = 0, this.record(QI, sI, "down_kept"), 0 === II && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.gA(this.step)
      }
      noGainFrom(II, RI, sI) {
        var WI, QI;
        let {
          from: TI,
          fromFps: eI,
          early: gI
        } = II;
        const MI = 0 === TI ? null !== (WI = null === (QI = this.noGain) || void 0 === QI ? void 0 : QI.backoffMs) && void 0 !== WI ? WI : 0 : this.downBackoffMs[TI],
          OI = 0 === MI ? ZI : gI ? MI : Math.min(2 * MI, LI),
          lI = Math.max(eI, RI);
        this.downBackoffMs[TI] = OI, this.downUntilMs[TI] = sI + OI, this.noGainFps[TI] = lI, 0 === TI && (this.noGain = {
          untilMs: sI + OI,
          backoffMs: OI,
          fps: lI
        }, this.hooks.noGain(this.noGain)), this.watchAt(TI), this.setStep(TI, RI, sI, "no_gain")
      }
      spoilTrial(II, RI, sI) {
        II.probe && (this.probeUntilMs[this.step] = sI + qI.failWaitsMs[0]), this.watchAt(II.from), this.setStep(II.from, RI, sI, "spoiled")
      }
      failTrialOf(II, RI, sI) {
        if (!II.probe) return void this.failUp(this.step, II.from, RI, sI);
        const WI = qI.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = sI + WI[Math.min(++this.probeFailures[this.step], WI.length) - 1], this.watchAt(II.from), this.setStep(II.from, RI, sI, "up_failed")
      }
      failUp(II, RI, sI, WI) {
        this.failTrial(II, WI), this.watchAt(RI), this.setStep(RI, sI, WI, "up_failed")
      }
      failTrial(II, RI) {
        this.climbing = !1, this.lenientUpFps[II] = 0;
        const sI = qI.failWaitsMs;
        this.upUntilMs[II] = RI + sI[Math.min(++this.upFailures[II], sI.length) - 1], this.hooks.upFailed(II)
      }
      watchAt(II) {
        this.phase = {
          kind: "watch"
        }, this.climbed = II === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(II, RI, sI, WI) {
        const QI = II !== this.step;
        QI && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = II, this.record(sI, RI, WI), QI && (this.slowStartMs = -1, this.resized(sI), this.hooks.changed(II))
      }
      record(II, RI, sI) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: II,
          step: this.step,
          fps: Math.round(10 * RI) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: sI
        })
      }
    }
    var FI = sI(36519),
      iI = sI(4369),
      mI = sI(5090),
      VI = sI(36521);
    const DI = "autoGraphics",
      BI = "autoGraphicsProbe",
      tI = 6048e5,
      fI = "startScale";

    function YI() {
      return (0, MI.N)(QI.b.get("clientEscMenuOptions").pixelScale) * (0, MI.J)()
    }

    function UI() {
      return (0, MI.s)(YI())
    }
    let GI = null;

    function uI() {
      if (null === GI) {
        const II = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: RI,
            weakKeepShare: sI
          } = OI.e.probe;
        if (null === II) GI = {
          share: (0, lI.g)() ? sI : 0,
          byUrl: !1
        };
        else {
          const WI = Number(II),
            QI = 1 === WI ? (0, iI.f)() ? sI : RI : WI > .5 && WI < 1 ? WI : 0;
          0 !== WI && 0 === QI && console.warn(`?stepProbe=${II} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), GI = {
            share: QI,
            byUrl: QI > 0
          }
        }
      }
      return GI
    }

    function NI() {
      return uI().share
    }

    function aI() {
      return uI().byUrl ? BI : DI
    }

    function oI() {
      const II = AI.j.getItem(aI());
      return "object" !== typeof II || null === II || "string" !== typeof II.gpu ? null : II
    }

    function PI(II) {
      return {
        untilEpochMs: Date.now() + (II.untilMs - performance.now()),
        backoffMs: II.backoffMs,
        fps: II.fps
      }
    }

    function yI(II) {
      return void 0 === II || "number" !== typeof II.fps ? null : {
        untilMs: performance.now() + (II.untilEpochMs - Date.now()),
        backoffMs: II.backoffMs,
        fps: II.fps
      }
    }
    let hI = null;

    function IR() {
      if (null === hI) {
        const II = new URLSearchParams(window.location.search).get("msaa");
        hI = QI.b.get("clientEscMenuOptions").antiAliasing && ("0" === II || "1" !== II && !(0, gI.d)("antiAliasing") && (0, iI.f)())
      }
      return hI
    }

    function RR(II) {
      const RI = "number" === typeof II ? Date.now() - II : -1;
      return RI >= 0 && RI < tI
    }
    let sR = null;

    function WR() {
      return sR ??= (0, TI.getDeviceDefaultPixelScale)(), QR(sR)
    }

    function QR(II) {
      const RI = QI.b.get("clientEscMenuOptions");
      return RI.pixelSmoothing && !(0, gI.d)("pixelScale") && RI.pixelScale === II
    }
    let TR = null,
      eR = 0;

    function gR() {
      if (null === TR || eR !== YI()) {
        var II;
        eR = YI();
        const RI = Number(null !== (II = new URLSearchParams(window.location.search).get(fI)) && void 0 !== II ? II : ""),
          sI = UI();
        if (RI > 0 && RI <= 1) TR = (0, MI.E)(sI, sI[0] / RI);
        else {
          const II = oI(),
            RI = MR(sI, YI()),
            WI = !(0, iI.l)() && RR(null === II || void 0 === II ? void 0 : II.heldAt) && (null === II || void 0 === II ? void 0 : II.heldTarget) === YI() ? null === II || void 0 === II ? void 0 : II.heldN : void 0;
          TR = "number" === typeof WI ? Math.min(RI, (0, MI.E)(sI, WI)) : RI
        }
      }
      return TR
    }

    function MR(II, RI) {
      return (0, MI.E)(II, (0, MI.I)(RI))
    }

    function OR(II, RI, sI) {
      const WI = II.length - 1;
      return !(0, TI.isMobile)() || NI() > 0 && ((0, iI.f)() || (0, lI.g)()) ? WI : Math.min(WI, Math.max(sI, MR(II, RI) + OI.e.pixels.mobileRungsBelowStart))
    }

    function lR(II, RI) {
      var sI;
      const WI = RI.indexOf(null !== (sI = II.failedUpN) && void 0 !== sI ? sI : -1);
      return WI >= 0 && RR(II.failedUpAt) ? {
        step: WI,
        untilMs: performance.now() + OI.e.stepUp.failWaitsMs[0]
      } : null
    }
    let AR = null,
      cR = !1,
      zR = "";
    const JR = new Set;

    function qR() {
      for (const II of JR) II()
    }

    function XR() {
      return cR ? null : (KR(), null === AR ? (null !== sR || null !== (0, TI.peekGpuVendor)() ? WR() : QR(1)) ? gR() : null : WR() ? AR.currentStep() : null)
    }

    function wR() {
      const II = XR();
      if (null === II) return null;
      const RI = UI(),
        sI = RI[Math.min(II, RI.length - 1)];
      return sI === ER() ? null : sI
    }

    function ER() {
      return (0, MI.z)(QI.b.get("clientEscMenuOptions").pixelScale, (0, MI.J)())
    }

    function kR() {
      return null !== AR && null !== wR()
    }

    function bR() {
      if (null === AR) return !1;
      const II = wR();
      return null !== II && II > ER()
    }

    function xR() {
      qR()
    }

    function SR(II) {
      return JR.add(II), () => {
        JR.delete(II)
      }
    }

    function HR(II, RI, sI) {
      var QI;
      if (null !== AR || cR || (0, iI.l)()) return;
      const TI = (0, FI.d)(II, RI, sI);
      null !== TI && ((0, iI.m)(TI.vendor), "" !== TI.renderer && (0, WI.m)(TI.vendor, TI.renderer)), zR = `${II}:${(null===TI||void 0===TI?void 0:TI.renderer)||(null===TI||void 0===TI?void 0:TI.vendor)||""}`, (null === (QI = oI()) || void 0 === QI ? void 0 : QI.gpu) !== zR && (AI.j.setItem(aI(), {
        gpu: zR
      }), TR = null), vR(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var II;
          null === (II = AR) || void 0 === II || II.hidden()
        } catch (RI) {
          FR(), console.error("The quality steps stopped", RI)
        }
      }))
    }
    let pR = 0;

    function vR() {
      var II;
      const RI = null !== (II = oI()) && void 0 !== II ? II : {
          gpu: zR
        },
        sI = UI();
      pR = YI();
      const WI = gR();
      AR = new CI({
          changed: qR,
          gA: () => {
            rR({
              heldN: void 0
            })
          },
          GO: II => {
            var RI;
            const sI = UI()[II],
              WI = {
                heldN: sI,
                heldAt: Date.now(),
                heldTarget: YI()
              };
            (null === (RI = oI()) || void 0 === RI ? void 0 : RI.failedUpN) === sI && (WI.failedUpN = void 0), rR(WI)
          },
          upFailed: II => {
            rR({
              failedUpN: UI()[II],
              failedUpAt: Date.now()
            })
          },
          noGain: II => {
            rR({
              noGain: null === II ? void 0 : PI(II)
            })
          }
        }, {
          lowest: OR(sI, pR, WI),
          startStep: WI,
          noGain: yI(RI.noGain),
          upWait: lR(RI, sI),
          probeShare: NI()
        }),
        function(II) {
          const RI = {
            get step() {
              return II.currentStep()
            },
            get n() {
              var II;
              return null !== (II = wR()) && void 0 !== II ? II : ER()
            },
            get scale() {
              var II;
              return UI()[0] / (null !== (II = wR()) && void 0 !== II ? II : ER())
            },
            get msaaOff() {
              return IR()
            },
            get probeShare() {
              return NI()
            },
            log: II.log,
            windows: II.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: RI,
            configurable: !0
          })
        }(AR), qR()
    }

    function KR() {
      null !== AR && YI() !== pR && (TR = null, vR())
    }

    function rR(II) {
      AI.j.setItem(aI(), {
        ...oI(),
        ...II,
        gpu: zR
      })
    }
    let dR = 0,
      jR = 0,
      nR = 0,
      ZR = !1;

    function LR() {
      dR++
    }

    function CR(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      KR(), null !== AR && (II - nR >= 1e3 && (ZR = dR - jR > OI.e.sceneChange.meshesPerSecond, jR = dR, nR = II), VI.d.isHeld() || mI.e.isHeld() ? AR.paused(II) : AR.frame(II, RI, sI && !document.hidden && WR(), ZR || WI > 0 || (0, eI.k)()))
    }

    function FR() {
      if (!cR) {
        cR = !0, null !== AR && (AR = null, rR({
          noGain: void 0
        }));
        try {
          qR()
        } catch (II) {
          console.error("The quality steps' resize to the player's n failed", II)
        }
      }
    }

    function iR() {
      var II;
      null === (II = AR) || void 0 === II || II.resized(performance.now())
    }
  },
  36519: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(117),
      QI = sI(155);

    function TI(II, RI, sI) {
      if ("webgpu" === II) return sI ? ((0, WI.seedGpuVendor)(sI), {
        vendor: sI,
        renderer: ""
      }) : null;
      try {
        const sI = function(II, RI) {
          if ("transferControlToOffscreen" in RI) return "webgl" === II ? RI.getContext("webgl2") : RI.getContext("webgl");
          return RI.getContext("webgl2")
        }(II, RI);
        "webgl" === II && sI && (0, QI.y)(sI);
        const TI = null === sI || void 0 === sI ? void 0 : sI.getExtension("WEBGL_debug_renderer_info");
        if (sI && TI) {
          const II = String(sI.getParameter(TI.UNMASKED_VENDOR_WEBGL)),
            RI = String(sI.getParameter(TI.UNMASKED_RENDERER_WEBGL));
          return (0, WI.seedGpuVendor)(II), (0, QI.B)(II, RI), {
            vendor: II,
            renderer: RI
          }
        }
        sI && (0, QI.B)(String(sI.getParameter(sI.VENDOR)), String(sI.getParameter(sI.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);