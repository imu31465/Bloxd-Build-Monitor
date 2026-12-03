export const id = 113;
export const ids = [113];
export const modules = {
  6423: (II, RI, sI) => {
    sI.d(RI, {
      d: () => bI,
      g: () => wI
    });
    var WI = sI(1667),
      QI = sI(35);
    var TI = sI(421);
    var eI = sI(744);
    var gI = sI(3823),
      MI = sI(6431),
      OI = sI(6455),
      lI = sI(6466);
    class AI {
      constructor(II, RI, sI, WI, QI, TI) {
        this.id = II, this.type = RI, this.parameters = sI, this.tearDownNotification = WI, this.onDonePromise = QI, this.resolveRequest = TI
      }
    }
    const cI = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class zI {
      constructor(II, RI, sI, WI, QI, TI) {
        this.id = II, this.type = RI, this.parameters = sI, this.resolveRequest = WI, this.onDonePromise = QI, this.tearDownNotification = TI, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const eI = wI[RI];
        if (!eI) throw console.error(`No QTE implementation registered for type: ${RI}`), new Error(`No QTE implementation registered for type: ${RI}`);
        this.implementation = new eI(sI, (II => {
          this.isCompleted = !0, this.resolveRequest(II)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = QI.m.subscribe("QTEMouseState", (II => {
          let {
            isDown: RI
          } = II;
          this.isCompleted || this.implementation.handleMouseInput(RI)
        })), this.stopInputActions = (0, OI.i)((II => {
          this.isCompleted || !cI.has(II.action) && !(0, OI.e)(II) || this.implementation.handleMouseInput(II.down)
        })), this.tickSub = QI.m.subscribe("noaTick", (II => {
          if (this.isCompleted) return;
          const RI = II / 1e3;
          this.implementation.handleTick(RI)
        })), this.stopShellTicks = (0, MI.v)((() => {
          this.isCompleted || this.implementation.handleTick(gI.t / 1e3)
        }))
      }
      cleanup() {
        var II, RI;
        this.mouseSub && (QI.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (II = this.stopInputActions) || void 0 === II || II.call(this), this.stopInputActions = null, null === (RI = this.stopShellTicks) || void 0 === RI || RI.call(this), this.stopShellTicks = null, this.tickSub && (QI.m.unsubscribe(this.tickSub), this.tickSub = null)
      }
      async waitUntilDone() {
        await this.onDonePromise
      }
      getState() {
        return this.implementation.getState()
      }
      tearDown() {
        this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
      }
    }
    const JI = new WI.e,
      qI = new Map;
    let XI = null;
    const wI = {
      progressBar: class {
        constructor(II, RI, sI) {
          var WI, QI, TI, eI;
          this.resolveRequest = RI, this.tearDownNotification = sI, this.progress = 0, this.QQ = void 0, this.TQ = void 0, this.eQ = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const gI = II;
          this.QQ = null !== (WI = gI.QQ) && void 0 !== WI ? WI : .075, this.TQ = null !== (QI = gI.TQ) && void 0 !== QI ? QI : 1, this.progress = null !== (TI = gI.WQ) && void 0 !== TI ? TI : 30, this.eQ = null !== (eI = gI.eQ) && void 0 !== eI && eI, this.parameters = gI
        }
        handleMouseInput(II) {
          II && !this.isCompleted && (this.clickCount++, this.progress += this.TQ, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.QQ, this.eQ && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              progress: this.progress,
              clickCount: this.clickCount
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      timedClick: class {
        constructor(II, RI, sI) {
          var WI;
          this.resolveRequest = RI, this.tearDownNotification = sI, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = II, this.timeWindowMs = null !== (WI = this.parameters.AQ) && void 0 !== WI ? WI : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(II) {
          if (!II || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          const II = Date.now() - this.startTime,
            RI = Math.max(0, this.timeWindowMs - II);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: RI,
              AQ: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(II, RI, sI) {
          var WI;
          this.resolveRequest = RI, this.tearDownNotification = sI, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const QI = II;
          this.parameters = {
            ...QI,
            qQ: TI.b.clamp(QI.qQ, .05, 1)
          }, this.progress = null !== (WI = QI.WQ) && void 0 !== WI ? WI : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(II) {
          this.isMouseDown = II
        }
        handleTick(II) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(II))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const II = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += II * this.parameters.wQ * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const II = TI.b.clamp(1 - .7 * this.parameters.EQ, 0, 1.4);
          return Math.floor(60 * II + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.kQ : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = TI.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const II = this.parameters.qQ / 2,
            RI = II,
            sI = 1 - II;
          this.catchZonePosition <= RI ? (this.catchZonePosition = RI, this.catchZoneVelocity = 0) : this.catchZonePosition >= sI && (this.catchZonePosition = sI, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const II = this.parameters.qQ / 2;
          return this.moverPosition >= this.catchZonePosition - II && this.moverPosition <= this.catchZonePosition + II
        }
        updateProgress(II) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.bQ * II : this.progress -= this.parameters.xQ * II, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.eQ && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              qQ: this.parameters.qQ,
              moverPosition: this.moverPosition,
              progress: this.progress,
              isCatching: this.isMoverInCatchZone()
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      precisionBar: class {
        constructor(II, RI, sI) {
          var WI, QI, eI, gI, MI;
          this.resolveRequest = RI, this.tearDownNotification = sI, this.startTime = void 0, this.speed = void 0, this.pQ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const OI = II;
          this.parameters = {
            ...OI,
            speed: null !== (WI = OI.speed) && void 0 !== WI ? WI : .5,
            pQ: TI.b.clamp(OI.pQ, .05, 1),
            label: null !== (QI = OI.label) && void 0 !== QI ? QI : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (eI = OI.icon) && void 0 !== eI ? eI : null,
            scale: null !== (gI = OI.scale) && void 0 !== gI ? gI : 1,
            rotation: null !== (MI = OI.rotation) && void 0 !== MI ? MI : 0
          }, this.speed = this.parameters.speed, this.pQ = this.parameters.pQ, this.startTime = Date.now()
        }
        handleMouseInput(II) {
          if (II) {
            this.updateMarkerPosition();
            const II = Math.abs(this.markerPosition - .5) <= this.pQ / 2;
            this.complete(II)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const II = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = II <= .5 ? 2 * II : 2 - 2 * II
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          return this.updateMarkerPosition(), {
            type: this.type,
            parameters: this.parameters,
            state: {
              markerPosition: this.markerPosition
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      rhythmClick: class {
        constructor(II, RI, sI) {
          this.resolveRequest = RI, this.tearDownNotification = sI, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = II, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(II) {
          if (!II || this.isCompleted) return;
          const RI = this.getOuterCircleProgress();
          if (RI <= this.parameters.dQ && RI >= -this.parameters.dQ) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.KQ) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, eI.L)(this.parameters.jQ) && this.misses > this.parameters.jQ ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.dQ && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.rQ
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              KQ: this.parameters.KQ,
              misses: this.misses,
              lastClickResult: this.lastClickResult
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      }
    };

    function EI() {
      (0, lI.h)(gI.x.Qte, XI ? gI.x.Qte : 0), XI ? QI.m.QA("qteStateUpdated", XI.getState()) : QI.m.QA("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class kI {
      constructor(II, RI) {
        this.resultPromise = II, this.tearDownQTE = RI
      }
      static create(II, RI, sI) {
        const WI = Promise.race([II, RI]);
        return new kI(WI, sI)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class bI {
      static queueQTE(II, RI, sI) {
        let WI, QI;
        const TI = new Promise((II => {
            WI = II
          })),
          eI = new Promise((II => {
            QI = () => {
              II("qteTornDown")
            }
          })),
          gI = Promise.race([TI, eI]).then((() => {})),
          MI = new AI(II, RI, sI, QI, gI, WI);
        return qI.set(II, MI), JI.enqueue(MI), XI || this.processNextQTE(), kI.create(TI, eI, QI)
      }
      static async processNextQTE() {
        if (XI || JI.SA()) return void(JI.SA() && XI && (XI = null, EI()));
        const II = await JI.dequeue();
        if (!qI.has(II.id)) return void await this.processNextQTE();
        qI.delete(II.id);
        const RI = new zI(II.id, II.type, II.parameters, II.resolveRequest, II.onDonePromise, II.tearDownNotification);
        XI = RI, EI();
        try {
          await RI.waitUntilDone()
        } catch (sI) {
          console.error("Error while waiting for QTE to resolve:", sI.stack)
        }
        XI === RI && (XI.cleanup(), XI = null, EI()), await this.processNextQTE()
      }
      static cancelQTE(II) {
        if (XI && XI.id === II) return XI.tearDown(), XI = null, EI(), void this.processNextQTE();
        const RI = qI.get(II);
        RI && (qI.delete(II), RI.tearDownNotification())
      }
      static getCurrentState() {
        return XI ? XI.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        XI && (XI.tearDown(), XI = null), qI.forEach(((II, RI) => {
          this.cancelQTE(RI)
        })), JI.emptyQueue(), qI.clear(), EI()
      }
    }
  },
  6431: (II, RI, sI) => {
    sI.d(RI, {
      D: () => dI,
      F: () => EI,
      J: () => eI,
      K: () => gI,
      O: () => vI,
      b: () => pI,
      e: () => bI,
      g: () => nI,
      i: () => jI,
      j: () => wI,
      k: () => SI,
      n: () => kI,
      r: () => xI,
      v: () => KI,
      z: () => rI
    });
    var WI = sI(6439);
    const QI = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let TI = QI;

    function eI(II) {
      TI = null !== II && void 0 !== II ? II : QI
    }

    function gI() {
      return TI
    }
    const MI = new Set,
      OI = new Set;
    let lI = -1;
    const AI = new Set,
      cI = new Set;
    let zI = 0,
      JI = 0;
    const qI = new Set,
      XI = new Set;

    function wI(II) {
      return MI.add(II), () => {
        MI.delete(II)
      }
    }

    function EI(II, RI) {
      for (const WI of MI) try {
        WI(II)
      } catch (sI) {
        RI(sI)
      }
    }

    function kI(II) {
      return OI.add(II), () => {
        OI.delete(II)
      }
    }

    function bI(II, RI) {
      const sI = lI < 0 ? 0 : II - lI;
      lI = II;
      for (const QI of OI) try {
        QI(sI)
      } catch (WI) {
        RI(WI)
      }
    }

    function xI(II) {
      return AI.add(II), () => {
        AI.delete(II)
      }
    }

    function SI(II) {
      return cI.add(II), () => {
        cI.delete(II)
      }
    }
    let HI = 0;

    function pI(II) {
      HI += II
    }

    function vI() {
      const II = HI;
      return HI = 0, II
    }

    function KI(II) {
      return qI.add(II), () => {
        qI.delete(II)
      }
    }

    function rI(II) {
      return XI.add(II), () => {
        XI.delete(II)
      }
    }

    function dI() {
      zI = 0, JI = 0, lI = -1
    }

    function jI(II, RI) {
      if ("paced" === II) return JI += RI, null;
      if ("drawn" !== II && "skipped" !== II) return null;
      const sI = RI + JI;
      return JI = 0, sI
    }

    function nI(II, RI, sI, QI) {
      const TI = (0, WI.j)(RI),
        eI = II > 0 ? performance.now() : 0;
      for (let WI = 0; WI < II; WI++)
        for (const II of qI) try {
          II()
        } catch (gI) {
          QI(gI)
        }
      if (II > 0 && pI(performance.now() - eI), null !== sI) {
        for (const II of AI) try {
          II(sI)
        } catch (gI) {
          QI(gI)
        }
        zI += sI
      }
      if ("drawn" === RI) {
        const II = zI;
        zI = 0;
        for (const RI of cI) try {
          RI(II)
        } catch (gI) {
          QI(gI)
        }
      }
      for (const WI of XI) try {
        WI(II, TI)
      } catch (gI) {
        QI(gI)
      }
    }
  },
  6455: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI,
      e: () => TI,
      i: () => gI
    });
    var WI = sI(3823),
      QI = sI(6461);

    function TI(II) {
      let {
        action: RI,
        flags: sI
      } = II;
      return "mid-fire" === RI && 0 !== (sI & WI.d.AltLeftClick)
    }
    const eI = new Set;

    function gI(II) {
      return eI.add(II), () => {
        eI.delete(II)
      }
    }

    function MI(II) {
      const RI = QI.d[255 & II];
      if (void 0 === RI) return;
      const sI = II >>> 8 & 255,
        TI = {
          action: RI,
          down: 0 !== (sI & WI.d.Down),
          flags: sI,
          press: II >>> 16
        };
      for (const WI of eI) WI(TI)
    }
  },
  6461: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      g: () => TI,
      k: () => eI,
      o: () => WI,
      s: () => gI
    });
    const WI = {
        Mouse1: 1,
        Mouse2: 2,
        Mouse3: 3,
        "Alt+Left Click": 4,
        F2: 5,
        F4: 6,
        F5: 7,
        F8: 8,
        F9: 9,
        Digit0: 10,
        Digit1: 11,
        Digit2: 12,
        Digit3: 13,
        Digit4: 14,
        Digit5: 15,
        Digit6: 16,
        Digit7: 17,
        Digit8: 18,
        Digit9: 19,
        KeyQ: 20,
        KeyW: 21,
        KeyE: 22,
        KeyR: 23,
        KeyT: 24,
        KeyY: 25,
        KeyU: 26,
        KeyI: 27,
        KeyO: 28,
        KeyP: 29,
        KeyA: 30,
        KeyS: 31,
        KeyD: 32,
        KeyF: 33,
        KeyG: 34,
        KeyH: 35,
        KeyJ: 36,
        KeyK: 37,
        KeyL: 38,
        KeyZ: 39,
        KeyX: 40,
        KeyC: 41,
        KeyV: 42,
        KeyB: 43,
        KeyN: 44,
        KeyM: 45,
        ArrowUp: 46,
        ArrowLeft: 47,
        ArrowRight: 48,
        ArrowDown: 49,
        ShiftLeft: 50,
        ShiftRight: 51,
        ControlLeft: 52,
        ControlRight: 53,
        Minus: 54,
        Equal: 55,
        BracketLeft: 56,
        BracketRight: 57,
        Tab: 58,
        Space: 59,
        CapsLock: 60,
        Backslash: 61,
        IntlBackslash: 62,
        PageUp: 63,
        PageDown: 64,
        Backquote: 65,
        Comma: 66,
        IntlRo: 67,
        IntlYen: 68,
        Period: 69,
        Quote: 70,
        Semicolon: 71,
        Slash: 72,
        AltLeft: 73,
        AltRight: 74,
        Backspace: 75,
        ContextMenu: 76,
        Enter: 77,
        MetaLeft: 78,
        MetaRight: 79,
        Convert: 80,
        KanaMode: 81,
        Lang1: 82,
        Lang2: 83,
        Lang3: 84,
        Lang4: 85,
        Lang5: 86,
        NonConvert: 87,
        Delete: 88,
        End: 89,
        Help: 90,
        Home: 91,
        Insert: 92,
        NumLock: 93,
        Numpad0: 94,
        Numpad1: 95,
        Numpad2: 96,
        Numpad3: 97,
        Numpad4: 98,
        Numpad5: 99,
        Numpad6: 100,
        Numpad7: 101,
        Numpad8: 102,
        Numpad9: 103,
        NumpadAdd: 104,
        NumpadBackspace: 105,
        NumpadClear: 106,
        NumpadClearEntry: 107,
        NumpadComma: 108,
        NumpadDecimal: 109,
        NumpadDivide: 110,
        NumpadEnter: 111,
        NumpadEqual: 112,
        NumpadHash: 113,
        NumpadMemoryAdd: 114,
        NumpadMemoryClear: 115,
        NumpadMemoryRecall: 116,
        NumpadMemoryStore: 117,
        NumpadMemorySubtract: 118,
        NumpadMultiply: 119,
        NumpadParenLeft: 120,
        NumpadParenRight: 121,
        NumpadStar: 122,
        NumpadSubtract: 123,
        Escape: 124,
        F1: 125,
        F3: 126,
        F6: 127,
        F7: 128,
        F10: 129,
        F11: 130,
        F12: 131,
        F13: 132,
        F14: 133,
        F15: 134,
        F16: 135,
        F17: 136,
        F18: 137,
        F19: 138,
        F20: 139,
        F21: 140,
        F22: 141,
        F23: 142,
        F24: 143,
        Fn: 144,
        FnLock: 145,
        PrintScreen: 146,
        ScrollLock: 147,
        Pause: 148,
        BrowserBack: 149,
        BrowserFavorites: 150,
        BrowserForward: 151,
        BrowserHome: 152,
        BrowserRefresh: 153,
        BrowserSearch: 154,
        BrowserStop: 155,
        Eject: 156,
        LaunchApp1: 157,
        LaunchApp2: 158,
        LaunchMail: 159,
        MediaPlayPause: 160,
        MediaSelect: 161,
        MediaStop: 162,
        MediaTrackNext: 163,
        MediaTrackPrevious: 164,
        Power: 165,
        Sleep: 166,
        AudioVolumeDown: 167,
        AudioVolumeMute: 168,
        AudioVolumeUp: 169,
        WakeUp: 170,
        Hyper: 171,
        Super: 172,
        Turbo: 173,
        Abort: 174,
        Resume: 175,
        Suspend: 176,
        Again: 177,
        Copy: 178,
        Cut: 179,
        Find: 180,
        Open: 181,
        Paste: 182,
        Props: 183,
        Select: 184,
        Undo: 185,
        Hiragana: 186,
        Katakana: 187,
        TouchJump: 188,
        TouchCrouch: 189,
        TouchPov: 190,
        TouchZoom: 191,
        TouchAction1: 192,
        TouchAction2: 193,
        TouchAction3: 194,
        TouchAttack: 195,
        TouchUse: 196
      },
      QI = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      TI = {
        forward: [21, 46],
        backward: [31, 49],
        left: [30, 47],
        right: [32, 48],
        sprint: [50, 51],
        jump: [59],
        crouch: [52, 41, 60, 61, 62, 53],
        "primary-fire": [1],
        "alt-fire": [3, 22],
        SpecialAction1: [23],
        SpecialAction2: [33],
        ReloadGun: [23],
        DropItem: [20],
        "mid-fire": [2, 4],
        Zoom: [42],
        SwapCameraZoom: [29, 7],
        OpenInventory: [58],
        OpenLobbyLeaderboard: [34],
        OpenShop: [43],
        OpenCharacterCustomization: [44],
        OpenSettings: [28],
        OpenInviteLink: [27],
        OpenTasksAndLeaderboard: [45],
        OpenCodeEditor: [8],
        OpenEmoteWheel: [39, 2],
        HideUi: [6],
        ShowDebugOverlay: [5],
        HotBarSlot1: [11],
        HotBarSlot2: [12],
        HotBarSlot3: [13],
        HotBarSlot4: [14],
        HotBarSlot5: [15],
        HotBarSlot6: [16],
        HotBarSlot7: [17],
        HotBarSlot8: [18],
        HotBarSlot9: [19],
        HotBarSlot10: [10],
        toggleFreeCam: [9],
        freeCamForward: [46],
        freeCamBackward: [49],
        freeCamLeft: [47],
        freeCamRight: [48],
        freeCamUp: [63],
        freeCamDown: [64],
        recordGame: [56],
        recordClip: [35],
        replayViewerOpen: [26],
        replayPlayPause: [42, 58],
        replaySkipBack: [20],
        replaySkipForward: [22],
        replayChangeCameraMode: [23],
        replayLoad: [38],
        replaySave: [37],
        replaySaveAs: [36],
        replayExit: [29],
        replaySpeedUp: [55],
        replaySpeedDown: [54],
        replayTimelineZoomIn: [10],
        replayTimelineZoomOut: [19],
        replayRecordKeyframe: [24],
        replayExportVideo: [40]
      },
      eI = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      gI = [16]
  },
  6466: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      e: () => eI,
      h: () => OI
    });
    var WI = sI(3823),
      QI = sI(3826);
    const TI = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function eI(II) {
      return II instanceof HTMLElement && (!!(II.isContentEditable || II instanceof HTMLTextAreaElement || II instanceof HTMLSelectElement) || II instanceof HTMLInputElement && !TI.has(II.type))
    }

    function gI(II) {
      let RI = null;
      const sI = sI => {
          const QI = eI(sI);
          QI !== RI && (RI = QI, II(WI.i.UiCapture, WI.x.Keyboard, 0, 0, QI ? WI.x.Keyboard : 0))
        },
        QI = II => {
          sI(II.target)
        },
        TI = II => {
          sI(II.relatedTarget)
        },
        gI = () => {
          sI(document.activeElement)
        },
        MI = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", QI, MI), document.addEventListener("focusout", TI, MI), document.addEventListener("keydown", gI, MI), sI(document.activeElement), () => {
        document.removeEventListener("focusin", QI, MI), document.removeEventListener("focusout", TI, MI), document.removeEventListener("keydown", gI, MI)
      }
    }
    const MI = new Map;

    function OI(II, RI) {
      var sI;
      let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      MI.set(WI, (null !== (sI = MI.get(WI)) && void 0 !== sI ? sI : 0) & ~II | RI & II);
      let TI = 0;
      for (const QI of MI.values()) TI |= QI;
      return (0, QI.L)(II, TI & II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);