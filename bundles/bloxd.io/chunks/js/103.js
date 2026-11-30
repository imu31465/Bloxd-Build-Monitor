export const id = 103;
export const ids = [103];
export const modules = {
  5907: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => EC,
      f: () => iC
    });
    var oC = lC(1514),
      aC = lC(29);
    var PC = lC(382);
    var AC = lC(702);
    var KC = lC(3533),
      LC = lC(5912),
      vC = lC(5940),
      bC = lC(5949);
    class cC {
      constructor(CC, DC, lC, oC, aC, PC) {
        this.id = CC, this.type = DC, this.parameters = lC, this.tearDownNotification = oC, this.onDonePromise = aC, this.resolveRequest = PC
      }
    }
    const hC = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class kC {
      constructor(CC, DC, lC, oC, aC, PC) {
        this.id = CC, this.type = DC, this.parameters = lC, this.resolveRequest = oC, this.onDonePromise = aC, this.tearDownNotification = PC, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const AC = iC[DC];
        if (!AC) throw console.error(`No QTE implementation registered for type: ${DC}`), new Error(`No QTE implementation registered for type: ${DC}`);
        this.implementation = new AC(lC, (CC => {
          this.isCompleted = !0, this.resolveRequest(CC)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = aC.h.subscribe("QTEMouseState", (CC => {
          let {
            isDown: DC
          } = CC;
          this.isCompleted || this.implementation.handleMouseInput(DC)
        })), this.stopInputActions = (0, vC.h)((CC => {
          this.isCompleted || !hC.has(CC.action) && !(0, vC.e)(CC) || this.implementation.handleMouseInput(CC.down)
        })), this.tickSub = aC.h.subscribe("noaTick", (CC => {
          if (this.isCompleted) return;
          const DC = CC / 1e3;
          this.implementation.handleTick(DC)
        })), this.stopShellTicks = (0, LC.v)((() => {
          this.isCompleted || this.implementation.handleTick(KC.o / 1e3)
        }))
      }
      cleanup() {
        var CC, DC;
        this.mouseSub && (aC.h.unsubscribe(this.mouseSub), this.mouseSub = null), null === (CC = this.stopInputActions) || void 0 === CC || CC.call(this), this.stopInputActions = null, null === (DC = this.stopShellTicks) || void 0 === DC || DC.call(this), this.stopShellTicks = null, this.tickSub && (aC.h.unsubscribe(this.tickSub), this.tickSub = null)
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
    const QC = new oC.c,
      rC = new Map;
    let yC = null;
    const iC = {
      progressBar: class {
        constructor(CC, DC, lC) {
          var oC, aC, PC, AC;
          this.resolveRequest = DC, this.tearDownNotification = lC, this.progress = 0, this.Fl = void 0, this.Jl = void 0, this.Ol = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const KC = CC;
          this.Fl = null !== (oC = KC.Fl) && void 0 !== oC ? oC : .075, this.Jl = null !== (aC = KC.Jl) && void 0 !== aC ? aC : 1, this.progress = null !== (PC = KC.tl) && void 0 !== PC ? PC : 30, this.Ol = null !== (AC = KC.Ol) && void 0 !== AC && AC, this.parameters = KC
        }
        handleMouseInput(CC) {
          CC && !this.isCompleted && (this.clickCount++, this.progress += this.Jl, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Fl, this.Ol && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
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
        constructor(CC, DC, lC) {
          var oC;
          this.resolveRequest = DC, this.tearDownNotification = lC, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = CC, this.timeWindowMs = null !== (oC = this.parameters.Wl) && void 0 !== oC ? oC : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(CC) {
          if (!CC || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
        }
        getState() {
          const CC = Date.now() - this.startTime,
            DC = Math.max(0, this.timeWindowMs - CC);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: DC,
              Wl: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(CC, DC, lC) {
          var oC;
          this.resolveRequest = DC, this.tearDownNotification = lC, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const aC = CC;
          this.parameters = {
            ...aC,
            gl: PC.d.clamp(aC.gl, .05, 1)
          }, this.progress = null !== (oC = aC.tl) && void 0 !== oC ? oC : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(CC) {
          this.isMouseDown = CC
        }
        handleTick(CC) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(CC))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const CC = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += CC * this.parameters.zl * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const CC = PC.d.clamp(1 - .7 * this.parameters.Yl, 0, 1.4);
          return Math.floor(60 * CC + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Nl : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = PC.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const CC = this.parameters.gl / 2,
            DC = CC,
            lC = 1 - CC;
          this.catchZonePosition <= DC ? (this.catchZonePosition = DC, this.catchZoneVelocity = 0) : this.catchZonePosition >= lC && (this.catchZonePosition = lC, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const CC = this.parameters.gl / 2;
          return this.moverPosition >= this.catchZonePosition - CC && this.moverPosition <= this.catchZonePosition + CC
        }
        updateProgress(CC) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.pl * CC : this.progress -= this.parameters.Co * CC, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Ol && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              gl: this.parameters.gl,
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
        constructor(CC, DC, lC) {
          var oC, aC, AC, KC, LC;
          this.resolveRequest = DC, this.tearDownNotification = lC, this.startTime = void 0, this.speed = void 0, this.ao = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const vC = CC;
          this.parameters = {
            ...vC,
            speed: null !== (oC = vC.speed) && void 0 !== oC ? oC : .5,
            ao: PC.d.clamp(vC.ao, .05, 1),
            label: null !== (aC = vC.label) && void 0 !== aC ? aC : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (AC = vC.icon) && void 0 !== AC ? AC : null,
            scale: null !== (KC = vC.scale) && void 0 !== KC ? KC : 1,
            rotation: null !== (LC = vC.rotation) && void 0 !== LC ? LC : 0
          }, this.speed = this.parameters.speed, this.ao = this.parameters.ao, this.startTime = Date.now()
        }
        handleMouseInput(CC) {
          if (CC) {
            this.updateMarkerPosition();
            const CC = Math.abs(this.markerPosition - .5) <= this.ao / 2;
            this.complete(CC)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const CC = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = CC <= .5 ? 2 * CC : 2 - 2 * CC
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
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
        constructor(CC, DC, lC) {
          this.resolveRequest = DC, this.tearDownNotification = lC, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = CC, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(CC) {
          if (!CC || this.isCompleted) return;
          const DC = this.getOuterCircleProgress();
          if (DC <= this.parameters.vo && DC >= -this.parameters.vo) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Ao) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, AC.O)(this.parameters.bo) && this.misses > this.parameters.bo ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.vo && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Ko
        }
        complete(CC) {
          this.isCompleted = !0, this.resolveRequest(CC)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Ao: this.parameters.Ao,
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

    function XC() {
      (0, bC.h)(KC.v.Qte, yC ? KC.v.Qte : 0), yC ? aC.h.zb("qteStateUpdated", yC.getState()) : aC.h.zb("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class RC {
      constructor(CC, DC) {
        this.resultPromise = CC, this.tearDownQTE = DC
      }
      static create(CC, DC, lC) {
        const oC = Promise.race([CC, DC]);
        return new RC(oC, lC)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class EC {
      static queueQTE(CC, DC, lC) {
        let oC, aC;
        const PC = new Promise((CC => {
            oC = CC
          })),
          AC = new Promise((CC => {
            aC = () => {
              CC("qteTornDown")
            }
          })),
          KC = Promise.race([PC, AC]).then((() => {})),
          LC = new cC(CC, DC, lC, aC, KC, oC);
        return rC.set(CC, LC), QC.enqueue(LC), yC || this.processNextQTE(), RC.create(PC, AC, aC)
      }
      static async processNextQTE() {
        if (yC || QC.yc()) return void(QC.yc() && yC && (yC = null, XC()));
        const CC = await QC.dequeue();
        if (!rC.has(CC.id)) return void await this.processNextQTE();
        rC.delete(CC.id);
        const DC = new kC(CC.id, CC.type, CC.parameters, CC.resolveRequest, CC.onDonePromise, CC.tearDownNotification);
        yC = DC, XC();
        try {
          await DC.waitUntilDone()
        } catch (lC) {
          console.error("Error while waiting for QTE to resolve:", lC.stack)
        }
        yC === DC && (yC.cleanup(), yC = null, XC()), await this.processNextQTE()
      }
      static cancelQTE(CC) {
        if (yC && yC.id === CC) return yC.tearDown(), yC = null, XC(), void this.processNextQTE();
        const DC = rC.get(CC);
        DC && (rC.delete(CC), DC.tearDownNotification())
      }
      static getCurrentState() {
        return yC ? yC.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        yC && (yC.tearDown(), yC = null), rC.forEach(((CC, DC) => {
          this.cancelQTE(DC)
        })), QC.emptyQueue(), rC.clear(), XC()
      }
    }
  },
  5912: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => XC,
      C: () => AC,
      F: () => KC,
      G: () => jC,
      d: () => uC,
      e: () => EC,
      f: () => UC,
      g: () => ZC,
      j: () => iC,
      m: () => nC,
      p: () => RC,
      s: () => xC,
      v: () => SC,
      x: () => BC,
      z: () => sC
    });
    var oC = lC(5920);
    const aC = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let PC = aC;

    function AC(CC) {
      PC = null !== CC && void 0 !== CC ? CC : aC
    }

    function KC() {
      return PC
    }
    const LC = new Set,
      vC = new Set;
    let bC = -1;
    const cC = new Set,
      hC = new Set;
    let kC = 0,
      QC = 0;
    const rC = new Set,
      yC = new Set;

    function iC(CC) {
      return LC.add(CC), () => {
        LC.delete(CC)
      }
    }

    function XC(CC, DC) {
      for (const oC of LC) try {
        oC(CC)
      } catch (lC) {
        DC(lC)
      }
    }

    function RC(CC) {
      return vC.add(CC), () => {
        vC.delete(CC)
      }
    }

    function EC(CC, DC) {
      const lC = bC < 0 ? 0 : CC - bC;
      bC = CC;
      for (const aC of vC) try {
        aC(lC)
      } catch (oC) {
        DC(oC)
      }
    }

    function xC(CC) {
      return cC.add(CC), () => {
        cC.delete(CC)
      }
    }

    function nC(CC) {
      return hC.add(CC), () => {
        hC.delete(CC)
      }
    }
    let wC = 0;

    function uC(CC) {
      wC += CC
    }

    function jC() {
      const CC = wC;
      return wC = 0, CC
    }

    function SC(CC) {
      return rC.add(CC), () => {
        rC.delete(CC)
      }
    }

    function BC(CC) {
      return yC.add(CC), () => {
        yC.delete(CC)
      }
    }

    function sC() {
      kC = 0, QC = 0, bC = -1
    }

    function ZC(CC, DC) {
      if ("paced" === CC) return QC += DC, null;
      if ("drawn" !== CC && "skipped" !== CC) return null;
      const lC = DC + QC;
      return QC = 0, lC
    }

    function UC(CC, DC, lC, aC) {
      const PC = (0, oC.e)(DC),
        AC = CC > 0 ? performance.now() : 0;
      for (let oC = 0; oC < CC; oC++)
        for (const CC of rC) try {
          CC()
        } catch (KC) {
          aC(KC)
        }
      if (CC > 0 && uC(performance.now() - AC), null !== lC) {
        for (const CC of cC) try {
          CC(lC)
        } catch (KC) {
          aC(KC)
        }
        kC += lC
      }
      if ("drawn" === DC) {
        const CC = kC;
        kC = 0;
        for (const DC of hC) try {
          DC(CC)
        } catch (KC) {
          aC(KC)
        }
      }
      for (const oC of yC) try {
        oC(CC, PC)
      } catch (KC) {
        aC(KC)
      }
    }
  },
  5940: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC,
      e: () => PC,
      h: () => KC
    });
    var oC = lC(3533),
      aC = lC(5943);

    function PC(CC) {
      let {
        action: DC,
        flags: lC
      } = CC;
      return "mid-fire" === DC && 0 !== (lC & oC.b.AltLeftClick)
    }
    const AC = new Set;

    function KC(CC) {
      return AC.add(CC), () => {
        AC.delete(CC)
      }
    }

    function LC(CC) {
      const DC = aC.e[255 & CC];
      if (void 0 === DC) return;
      const lC = CC >>> 8 & 255,
        PC = {
          action: DC,
          down: 0 !== (lC & oC.b.Down),
          flags: lC,
          press: CC >>> 16
        };
      for (const oC of AC) oC(PC)
    }
  },
  5943: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      h: () => PC,
      l: () => AC,
      n: () => oC,
      o: () => KC
    });
    const oC = {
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
      aC = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      PC = {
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
      AC = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      KC = [16]
  },
  5949: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      d: () => AC,
      h: () => vC
    });
    var oC = lC(3533),
      aC = lC(3541);
    const PC = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function AC(CC) {
      return CC instanceof HTMLElement && (!!(CC.isContentEditable || CC instanceof HTMLTextAreaElement || CC instanceof HTMLSelectElement) || CC instanceof HTMLInputElement && !PC.has(CC.type))
    }

    function KC(CC) {
      let DC = null;
      const lC = lC => {
          const aC = AC(lC);
          aC !== DC && (DC = aC, CC(oC.f.UiCapture, oC.v.Keyboard, 0, 0, aC ? oC.v.Keyboard : 0))
        },
        aC = CC => {
          lC(CC.target)
        },
        PC = CC => {
          lC(CC.relatedTarget)
        },
        KC = () => {
          lC(document.activeElement)
        },
        LC = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", aC, LC), document.addEventListener("focusout", PC, LC), document.addEventListener("keydown", KC, LC), lC(document.activeElement), () => {
        document.removeEventListener("focusin", aC, LC), document.removeEventListener("focusout", PC, LC), document.removeEventListener("keydown", KC, LC)
      }
    }
    const LC = new Map;

    function vC(CC, DC) {
      var lC;
      let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      LC.set(oC, (null !== (lC = LC.get(oC)) && void 0 !== lC ? lC : 0) & ~CC | DC & CC);
      let PC = 0;
      for (const aC of LC.values()) PC |= aC;
      return (0, aC.u)(CC, PC & CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);