export const id = 113;
export const ids = [113];
export const modules = {
  6491: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => tF,
      g: () => JF
    });
    var KF = IF(1569),
      sF = IF(34);
    var AF = IF(450);
    var uF = IF(741);
    var iF = IF(3736),
      bF = IF(6495),
      oF = IF(6519),
      rF = IF(6526);
    class GF {
      constructor(FF, cF, IF, KF, sF, AF) {
        this.id = FF, this.type = cF, this.parameters = IF, this.tearDownNotification = KF, this.onDonePromise = sF, this.resolveRequest = AF
      }
    }
    const kF = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class QF {
      constructor(FF, cF, IF, KF, sF, AF) {
        this.id = FF, this.type = cF, this.parameters = IF, this.resolveRequest = KF, this.onDonePromise = sF, this.tearDownNotification = AF, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const uF = JF[cF];
        if (!uF) throw console.error(`No QTE implementation registered for type: ${cF}`), new Error(`No QTE implementation registered for type: ${cF}`);
        this.implementation = new uF(IF, (FF => {
          this.isCompleted = !0, this.resolveRequest(FF)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = sF.k.subscribe("QTEMouseState", (FF => {
          let {
            isDown: cF
          } = FF;
          this.isCompleted || this.implementation.handleMouseInput(cF)
        })), this.stopInputActions = (0, oF.k)((FF => {
          this.isCompleted || !kF.has(FF.action) && !(0, oF.g)(FF) || this.implementation.handleMouseInput(FF.down)
        })), this.tickSub = sF.k.subscribe("noaTick", (FF => {
          if (this.isCompleted) return;
          const cF = FF / 1e3;
          this.implementation.handleTick(cF)
        })), this.stopShellTicks = (0, bF.x)((() => {
          this.isCompleted || this.implementation.handleTick(iF.q / 1e3)
        }))
      }
      cleanup() {
        var FF, cF;
        this.mouseSub && (sF.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (FF = this.stopInputActions) || void 0 === FF || FF.call(this), this.stopInputActions = null, null === (cF = this.stopShellTicks) || void 0 === cF || cF.call(this), this.stopShellTicks = null, this.tickSub && (sF.k.unsubscribe(this.tickSub), this.tickSub = null)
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
    const YF = new KF.c,
      zF = new Map;
    let BF = null;
    const JF = {
      progressBar: class {
        constructor(FF, cF, IF) {
          var KF, sF, AF, uF;
          this.resolveRequest = cF, this.tearDownNotification = IF, this.progress = 0, this.YI = void 0, this.zI = void 0, this.BI = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const iF = FF;
          this.YI = null !== (KF = iF.YI) && void 0 !== KF ? KF : .075, this.zI = null !== (sF = iF.zI) && void 0 !== sF ? sF : 1, this.progress = null !== (AF = iF.QI) && void 0 !== AF ? AF : 30, this.BI = null !== (uF = iF.BI) && void 0 !== uF && uF, this.parameters = iF
        }
        handleMouseInput(FF) {
          FF && !this.isCompleted && (this.clickCount++, this.progress += this.zI, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.YI, this.BI && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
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
        constructor(FF, cF, IF) {
          var KF;
          this.resolveRequest = cF, this.tearDownNotification = IF, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = FF, this.timeWindowMs = null !== (KF = this.parameters.VI) && void 0 !== KF ? KF : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(FF) {
          if (!FF || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
        }
        getState() {
          const FF = Date.now() - this.startTime,
            cF = Math.max(0, this.timeWindowMs - FF);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: cF,
              VI: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(FF, cF, IF) {
          var KF;
          this.resolveRequest = cF, this.tearDownNotification = IF, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const sF = FF;
          this.parameters = {
            ...sF,
            fI: AF.d.clamp(sF.fI, .05, 1)
          }, this.progress = null !== (KF = sF.QI) && void 0 !== KF ? KF : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(FF) {
          this.isMouseDown = FF
        }
        handleTick(FF) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(FF))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const FF = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += FF * this.parameters.MI * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const FF = AF.d.clamp(1 - .7 * this.parameters.eI, 0, 1.4);
          return Math.floor(60 * FF + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.DI : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = AF.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const FF = this.parameters.fI / 2,
            cF = FF,
            IF = 1 - FF;
          this.catchZonePosition <= cF ? (this.catchZonePosition = cF, this.catchZoneVelocity = 0) : this.catchZonePosition >= IF && (this.catchZonePosition = IF, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const FF = this.parameters.fI / 2;
          return this.moverPosition >= this.catchZonePosition - FF && this.moverPosition <= this.catchZonePosition + FF
        }
        updateProgress(FF) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.LI * FF : this.progress -= this.parameters.CI * FF, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.BI && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              fI: this.parameters.fI,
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
        constructor(FF, cF, IF) {
          var KF, sF, uF, iF, bF;
          this.resolveRequest = cF, this.tearDownNotification = IF, this.startTime = void 0, this.speed = void 0, this.aI = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const oF = FF;
          this.parameters = {
            ...oF,
            speed: null !== (KF = oF.speed) && void 0 !== KF ? KF : .5,
            aI: AF.d.clamp(oF.aI, .05, 1),
            label: null !== (sF = oF.label) && void 0 !== sF ? sF : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (uF = oF.icon) && void 0 !== uF ? uF : null,
            scale: null !== (iF = oF.scale) && void 0 !== iF ? iF : 1,
            rotation: null !== (bF = oF.rotation) && void 0 !== bF ? bF : 0
          }, this.speed = this.parameters.speed, this.aI = this.parameters.aI, this.startTime = Date.now()
        }
        handleMouseInput(FF) {
          if (FF) {
            this.updateMarkerPosition();
            const FF = Math.abs(this.markerPosition - .5) <= this.aI / 2;
            this.complete(FF)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const FF = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = FF <= .5 ? 2 * FF : 2 - 2 * FF
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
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
        constructor(FF, cF, IF) {
          this.resolveRequest = cF, this.tearDownNotification = IF, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = FF, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(FF) {
          if (!FF || this.isCompleted) return;
          const cF = this.getOuterCircleProgress();
          if (cF <= this.parameters.XI && cF >= -this.parameters.XI) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.TI) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, uF.y)(this.parameters.yI) && this.misses > this.parameters.yI ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.XI && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.dI
        }
        complete(FF) {
          this.isCompleted = !0, this.resolveRequest(FF)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              TI: this.parameters.TI,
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

    function SF() {
      (0, rF.i)(iF.x.Qte, BF ? iF.x.Qte : 0), BF ? sF.k.YG("qteStateUpdated", BF.getState()) : sF.k.YG("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class VF {
      constructor(FF, cF) {
        this.resultPromise = FF, this.tearDownQTE = cF
      }
      static create(FF, cF, IF) {
        const KF = Promise.race([FF, cF]);
        return new VF(KF, IF)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class tF {
      static queueQTE(FF, cF, IF) {
        let KF, sF;
        const AF = new Promise((FF => {
            KF = FF
          })),
          uF = new Promise((FF => {
            sF = () => {
              FF("qteTornDown")
            }
          })),
          iF = Promise.race([AF, uF]).then((() => {})),
          bF = new GF(FF, cF, IF, sF, iF, KF);
        return zF.set(FF, bF), YF.enqueue(bF), BF || this.processNextQTE(), VF.create(AF, uF, sF)
      }
      static async processNextQTE() {
        if (BF || YF.dG()) return void(YF.dG() && BF && (BF = null, SF()));
        const FF = await YF.dequeue();
        if (!zF.has(FF.id)) return void await this.processNextQTE();
        zF.delete(FF.id);
        const cF = new QF(FF.id, FF.type, FF.parameters, FF.resolveRequest, FF.onDonePromise, FF.tearDownNotification);
        BF = cF, SF();
        try {
          await cF.waitUntilDone()
        } catch (IF) {
          console.error("Error while waiting for QTE to resolve:", IF.stack)
        }
        BF === cF && (BF.cleanup(), BF = null, SF()), await this.processNextQTE()
      }
      static cancelQTE(FF) {
        if (BF && BF.id === FF) return BF.tearDown(), BF = null, SF(), void this.processNextQTE();
        const cF = zF.get(FF);
        cF && (zF.delete(FF), cF.tearDownNotification())
      }
      static getCurrentState() {
        return BF ? BF.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        BF && (BF.tearDown(), BF = null), zF.forEach(((FF, cF) => {
          this.cancelQTE(cF)
        })), YF.emptyQueue(), zF.clear(), SF()
      }
    }
  },
  6495: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => LF,
      C: () => CF,
      F: () => SF,
      H: () => uF,
      L: () => iF,
      P: () => eF,
      b: () => MF,
      d: () => tF,
      h: () => aF,
      i: () => xF,
      m: () => JF,
      o: () => pF,
      r: () => VF,
      t: () => RF,
      x: () => DF
    });
    var KF = IF(6499);
    const sF = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let AF = sF;

    function uF(FF) {
      AF = null !== FF && void 0 !== FF ? FF : sF
    }

    function iF() {
      return AF
    }
    const bF = new Set,
      oF = new Set;
    let rF = -1;
    const GF = new Set,
      kF = new Set;
    let QF = 0,
      YF = 0;
    const zF = new Set,
      BF = new Set;

    function JF(FF) {
      return bF.add(FF), () => {
        bF.delete(FF)
      }
    }

    function SF(FF, cF) {
      for (const KF of bF) try {
        KF(FF)
      } catch (IF) {
        cF(IF)
      }
    }

    function VF(FF) {
      return oF.add(FF), () => {
        oF.delete(FF)
      }
    }

    function tF(FF, cF) {
      const IF = rF < 0 ? 0 : FF - rF;
      rF = FF;
      for (const sF of oF) try {
        sF(IF)
      } catch (KF) {
        cF(KF)
      }
    }

    function RF(FF) {
      return GF.add(FF), () => {
        GF.delete(FF)
      }
    }

    function pF(FF) {
      return kF.add(FF), () => {
        kF.delete(FF)
      }
    }
    let fF = 0;

    function MF(FF) {
      fF += FF
    }

    function eF() {
      const FF = fF;
      return fF = 0, FF
    }

    function DF(FF) {
      return zF.add(FF), () => {
        zF.delete(FF)
      }
    }

    function LF(FF) {
      return BF.add(FF), () => {
        BF.delete(FF)
      }
    }

    function CF() {
      QF = 0, YF = 0, rF = -1
    }

    function xF(FF, cF) {
      if ("paced" === FF) return YF += cF, null;
      if ("drawn" !== FF && "skipped" !== FF) return null;
      const IF = cF + YF;
      return YF = 0, IF
    }

    function aF(FF, cF, IF, sF) {
      const AF = (0, KF.g)(cF),
        uF = FF > 0 ? performance.now() : 0;
      for (let KF = 0; KF < FF; KF++)
        for (const FF of zF) try {
          FF()
        } catch (iF) {
          sF(iF)
        }
      if (FF > 0 && MF(performance.now() - uF), null !== IF) {
        for (const FF of GF) try {
          FF(IF)
        } catch (iF) {
          sF(iF)
        }
        QF += IF
      }
      if ("drawn" === cF) {
        const FF = QF;
        QF = 0;
        for (const cF of kF) try {
          cF(FF)
        } catch (iF) {
          sF(iF)
        }
      }
      for (const KF of BF) try {
        KF(FF, AF)
      } catch (iF) {
        sF(iF)
      }
    }
  },
  6519: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => bF,
      g: () => AF,
      k: () => iF
    });
    var KF = IF(3736),
      sF = IF(6523);

    function AF(FF) {
      let {
        action: cF,
        flags: IF
      } = FF;
      return "mid-fire" === cF && 0 !== (IF & KF.b.AltLeftClick)
    }
    const uF = new Set;

    function iF(FF) {
      return uF.add(FF), () => {
        uF.delete(FF)
      }
    }

    function bF(FF) {
      const cF = sF.e[255 & FF];
      if (void 0 === cF) return;
      const IF = FF >>> 8 & 255,
        AF = {
          action: cF,
          down: 0 !== (IF & KF.b.Down),
          flags: IF,
          press: FF >>> 16
        };
      for (const KF of uF) KF(AF)
    }
  },
  6523: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      g: () => AF,
      h: () => uF,
      j: () => KF,
      k: () => iF
    });
    const KF = {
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
      sF = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      AF = {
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
      uF = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      iF = [16]
  },
  6526: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      e: () => uF,
      i: () => oF
    });
    var KF = IF(3736),
      sF = IF(3740);
    const AF = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function uF(FF) {
      return FF instanceof HTMLElement && (!!(FF.isContentEditable || FF instanceof HTMLTextAreaElement || FF instanceof HTMLSelectElement) || FF instanceof HTMLInputElement && !AF.has(FF.type))
    }

    function iF(FF) {
      let cF = null;
      const IF = IF => {
          const sF = uF(IF);
          sF !== cF && (cF = sF, FF(KF.h.UiCapture, KF.x.Keyboard, 0, 0, sF ? KF.x.Keyboard : 0))
        },
        sF = FF => {
          IF(FF.target)
        },
        AF = FF => {
          IF(FF.relatedTarget)
        },
        iF = () => {
          IF(document.activeElement)
        },
        bF = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", sF, bF), document.addEventListener("focusout", AF, bF), document.addEventListener("keydown", iF, bF), IF(document.activeElement), () => {
        document.removeEventListener("focusin", sF, bF), document.removeEventListener("focusout", AF, bF), document.removeEventListener("keydown", iF, bF)
      }
    }
    const bF = new Map;

    function oF(FF, cF) {
      var IF;
      let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      bF.set(KF, (null !== (IF = bF.get(KF)) && void 0 !== IF ? IF : 0) & ~FF | cF & FF);
      let AF = 0;
      for (const sF of bF.values()) AF |= sF;
      return (0, sF.I)(FF, AF & FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);