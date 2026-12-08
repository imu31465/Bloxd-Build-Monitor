export const id = 116;
export const ids = [116];
export const modules = {
  6825: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => ZP,
      h: () => xP
    });
    var AP = RP(1627),
      fP = RP(23);
    var sP = RP(457);
    var SP = RP(766);
    var GP = RP(3827),
      lP = RP(6833),
      wP = RP(6859),
      IP = RP(6872);
    class gP {
      constructor(PP, JP, RP, AP, fP, sP) {
        this.id = PP, this.type = JP, this.parameters = RP, this.tearDownNotification = AP, this.onDonePromise = fP, this.resolveRequest = sP
      }
    }
    const jP = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class vP {
      constructor(PP, JP, RP, AP, fP, sP) {
        this.id = PP, this.type = JP, this.parameters = RP, this.resolveRequest = AP, this.onDonePromise = fP, this.tearDownNotification = sP, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const SP = xP[JP];
        if (!SP) throw console.error(`No QTE implementation registered for type: ${JP}`), new Error(`No QTE implementation registered for type: ${JP}`);
        this.implementation = new SP(RP, (PP => {
          this.isCompleted = !0, this.resolveRequest(PP)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = fP.m.subscribe("QTEMouseState", (PP => {
          let {
            isDown: JP
          } = PP;
          this.isCompleted || this.implementation.handleMouseInput(JP)
        })), this.stopInputActions = (0, wP.g)((PP => {
          this.isCompleted || !jP.has(PP.action) && !(0, wP.f)(PP) || this.implementation.handleMouseInput(PP.down)
        })), this.tickSub = fP.m.subscribe("noaTick", (PP => {
          if (this.isCompleted) return;
          const JP = PP / 1e3;
          this.implementation.handleTick(JP)
        })), this.stopShellTicks = (0, lP.u)((() => {
          this.isCompleted || this.implementation.handleTick(GP.n / 1e3)
        }))
      }
      cleanup() {
        var PP, JP;
        this.mouseSub && (fP.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (PP = this.stopInputActions) || void 0 === PP || PP.call(this), this.stopInputActions = null, null === (JP = this.stopShellTicks) || void 0 === JP || JP.call(this), this.stopShellTicks = null, this.tickSub && (fP.m.unsubscribe(this.tickSub), this.tickSub = null)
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
    const yP = new AP.c,
      zP = new Map;
    let pP = null;
    const xP = {
      progressBar: class {
        constructor(PP, JP, RP) {
          var AP, fP, sP, SP;
          this.resolveRequest = JP, this.tearDownNotification = RP, this.progress = 0, this.af = void 0, this.Yf = void 0, this.Wf = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const GP = PP;
          this.af = null !== (AP = GP.af) && void 0 !== AP ? AP : .075, this.Yf = null !== (fP = GP.Yf) && void 0 !== fP ? fP : 1, this.progress = null !== (sP = GP.hf) && void 0 !== sP ? sP : 30, this.Wf = null !== (SP = GP.Wf) && void 0 !== SP && SP, this.parameters = GP
        }
        handleMouseInput(PP) {
          PP && !this.isCompleted && (this.clickCount++, this.progress += this.Yf, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.af, this.Wf && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(PP) {
          this.isCompleted = !0, this.resolveRequest(PP)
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
        constructor(PP, JP, RP) {
          var AP;
          this.resolveRequest = JP, this.tearDownNotification = RP, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = PP, this.timeWindowMs = null !== (AP = this.parameters.rf) && void 0 !== AP ? AP : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(PP) {
          if (!PP || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(PP) {
          this.isCompleted = !0, this.resolveRequest(PP)
        }
        getState() {
          const PP = Date.now() - this.startTime,
            JP = Math.max(0, this.timeWindowMs - PP);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: JP,
              rf: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(PP, JP, RP) {
          var AP;
          this.resolveRequest = JP, this.tearDownNotification = RP, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const fP = PP;
          this.parameters = {
            ...fP,
            kf: sP.b.clamp(fP.kf, .05, 1)
          }, this.progress = null !== (AP = fP.hf) && void 0 !== AP ? AP : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(PP) {
          this.isMouseDown = PP
        }
        handleTick(PP) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(PP))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const PP = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += PP * this.parameters.qf * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const PP = sP.b.clamp(1 - .7 * this.parameters.ef, 0, 1.4);
          return Math.floor(60 * PP + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.df : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = sP.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const PP = this.parameters.kf / 2,
            JP = PP,
            RP = 1 - PP;
          this.catchZonePosition <= JP ? (this.catchZonePosition = JP, this.catchZoneVelocity = 0) : this.catchZonePosition >= RP && (this.catchZonePosition = RP, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const PP = this.parameters.kf / 2;
          return this.moverPosition >= this.catchZonePosition - PP && this.moverPosition <= this.catchZonePosition + PP
        }
        updateProgress(PP) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Kf * PP : this.progress -= this.parameters.Bf * PP, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Wf && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(PP) {
          this.isCompleted = !0, this.resolveRequest(PP)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              kf: this.parameters.kf,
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
        constructor(PP, JP, RP) {
          var AP, fP, SP, GP, lP;
          this.resolveRequest = JP, this.tearDownNotification = RP, this.startTime = void 0, this.speed = void 0, this.Cf = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const wP = PP;
          this.parameters = {
            ...wP,
            speed: null !== (AP = wP.speed) && void 0 !== AP ? AP : .5,
            Cf: sP.b.clamp(wP.Cf, .05, 1),
            label: null !== (fP = wP.label) && void 0 !== fP ? fP : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (SP = wP.icon) && void 0 !== SP ? SP : null,
            scale: null !== (GP = wP.scale) && void 0 !== GP ? GP : 1,
            rotation: null !== (lP = wP.rotation) && void 0 !== lP ? lP : 0
          }, this.speed = this.parameters.speed, this.Cf = this.parameters.Cf, this.startTime = Date.now()
        }
        handleMouseInput(PP) {
          if (PP) {
            this.updateMarkerPosition();
            const PP = Math.abs(this.markerPosition - .5) <= this.Cf / 2;
            this.complete(PP)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const PP = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = PP <= .5 ? 2 * PP : 2 - 2 * PP
        }
        complete(PP) {
          this.isCompleted = !0, this.resolveRequest(PP)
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
        constructor(PP, JP, RP) {
          this.resolveRequest = JP, this.tearDownNotification = RP, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = PP, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(PP) {
          if (!PP || this.isCompleted) return;
          const JP = this.getOuterCircleProgress();
          if (JP <= this.parameters.bf && JP >= -this.parameters.bf) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Uf) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, SP.J)(this.parameters.Vf) && this.misses > this.parameters.Vf ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.bf && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.tf
        }
        complete(PP) {
          this.isCompleted = !0, this.resolveRequest(PP)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Uf: this.parameters.Uf,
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

    function LP() {
      (0, IP.f)(GP.q.Qte, pP ? GP.q.Qte : 0), pP ? fP.m.lg("qteStateUpdated", pP.getState()) : fP.m.lg("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class HP {
      constructor(PP, JP) {
        this.resultPromise = PP, this.tearDownQTE = JP
      }
      static create(PP, JP, RP) {
        const AP = Promise.race([PP, JP]);
        return new HP(AP, RP)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class ZP {
      static queueQTE(PP, JP, RP) {
        let AP, fP;
        const sP = new Promise((PP => {
            AP = PP
          })),
          SP = new Promise((PP => {
            fP = () => {
              PP("qteTornDown")
            }
          })),
          GP = Promise.race([sP, SP]).then((() => {})),
          lP = new gP(PP, JP, RP, fP, GP, AP);
        return zP.set(PP, lP), yP.enqueue(lP), pP || this.processNextQTE(), HP.create(sP, SP, fP)
      }
      static async processNextQTE() {
        if (pP || yP.ig()) return void(yP.ig() && pP && (pP = null, LP()));
        const PP = await yP.dequeue();
        if (!zP.has(PP.id)) return void await this.processNextQTE();
        zP.delete(PP.id);
        const JP = new vP(PP.id, PP.type, PP.parameters, PP.resolveRequest, PP.onDonePromise, PP.tearDownNotification);
        pP = JP, LP();
        try {
          await JP.waitUntilDone()
        } catch (RP) {
          console.error("Error while waiting for QTE to resolve:", RP.stack)
        }
        pP === JP && (pP.cleanup(), pP = null, LP()), await this.processNextQTE()
      }
      static cancelQTE(PP) {
        if (pP && pP.id === PP) return pP.tearDown(), pP = null, LP(), void this.processNextQTE();
        const JP = zP.get(PP);
        JP && (zP.delete(PP), JP.tearDownNotification())
      }
      static getCurrentState() {
        return pP ? pP.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        pP && (pP.tearDown(), pP = null), zP.forEach(((PP, JP) => {
          this.cancelQTE(JP)
        })), yP.emptyQueue(), zP.clear(), LP()
      }
    }
  },
  6833: (PP, JP, RP) => {
    RP.d(JP, {
      C: () => WP,
      G: () => LP,
      H: () => SP,
      L: () => GP,
      M: () => aP,
      b: () => hP,
      c: () => ZP,
      g: () => OP,
      h: () => mP,
      i: () => xP,
      k: () => DP,
      n: () => HP,
      r: () => nP,
      u: () => YP,
      y: () => iP
    });
    var AP = RP(6837);
    const fP = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let sP = fP;

    function SP(PP) {
      sP = null !== PP && void 0 !== PP ? PP : fP
    }

    function GP() {
      return sP
    }
    const lP = new Set,
      wP = new Set;
    let IP = -1;
    const gP = new Set,
      jP = new Set;
    let vP = 0,
      yP = 0;
    const zP = new Set,
      pP = new Set;

    function xP(PP) {
      return lP.add(PP), () => {
        lP.delete(PP)
      }
    }

    function LP(PP, JP) {
      for (const AP of lP) try {
        AP(PP)
      } catch (RP) {
        JP(RP)
      }
    }

    function HP(PP) {
      return wP.add(PP), () => {
        wP.delete(PP)
      }
    }

    function ZP(PP, JP) {
      const RP = IP < 0 ? 0 : PP - IP;
      IP = PP;
      for (const fP of wP) try {
        fP(RP)
      } catch (AP) {
        JP(AP)
      }
    }

    function nP(PP) {
      return gP.add(PP), () => {
        gP.delete(PP)
      }
    }

    function DP(PP) {
      return jP.add(PP), () => {
        jP.delete(PP)
      }
    }
    let TP = 0;

    function hP(PP) {
      TP += PP
    }

    function aP() {
      const PP = TP;
      return TP = 0, PP
    }

    function YP(PP) {
      return zP.add(PP), () => {
        zP.delete(PP)
      }
    }

    function iP(PP) {
      return pP.add(PP), () => {
        pP.delete(PP)
      }
    }

    function WP() {
      vP = 0, yP = 0, IP = -1
    }

    function mP(PP, JP) {
      if ("paced" === PP) return yP += JP, null;
      if ("drawn" !== PP && "skipped" !== PP) return null;
      const RP = JP + yP;
      return yP = 0, RP
    }

    function OP(PP, JP, RP, fP) {
      const sP = (0, AP.k)(JP),
        SP = PP > 0 ? performance.now() : 0;
      for (let AP = 0; AP < PP; AP++)
        for (const PP of zP) try {
          PP()
        } catch (GP) {
          fP(GP)
        }
      if (PP > 0 && hP(performance.now() - SP), null !== RP) {
        for (const PP of gP) try {
          PP(RP)
        } catch (GP) {
          fP(GP)
        }
        vP += RP
      }
      if ("drawn" === JP) {
        const PP = vP;
        vP = 0;
        for (const JP of jP) try {
          JP(PP)
        } catch (GP) {
          fP(GP)
        }
      }
      for (const AP of pP) try {
        AP(PP, sP)
      } catch (GP) {
        fP(GP)
      }
    }
  },
  6859: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      f: () => sP,
      g: () => GP
    });
    var AP = RP(3827),
      fP = RP(6864);

    function sP(PP) {
      let {
        action: JP,
        flags: RP
      } = PP;
      return "mid-fire" === JP && 0 !== (RP & AP.b.AltLeftClick)
    }
    const SP = new Set;

    function GP(PP) {
      return SP.add(PP), () => {
        SP.delete(PP)
      }
    }

    function lP(PP) {
      const JP = fP.b[255 & PP];
      if (void 0 === JP) return;
      const RP = PP >>> 8 & 255,
        sP = {
          action: JP,
          down: 0 !== (RP & AP.b.Down),
          flags: RP,
          press: PP >>> 16
        };
      for (const AP of SP) AP(sP)
    }
  },
  6864: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP,
      e: () => SP,
      i: () => AP,
      j: () => GP
    });
    const AP = {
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
      fP = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      sP = {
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
      SP = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      GP = [16]
  },
  6872: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP,
      c: () => SP,
      f: () => wP
    });
    var AP = RP(3827),
      fP = RP(3833);
    const sP = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function SP(PP) {
      return PP instanceof HTMLElement && (!!(PP.isContentEditable || PP instanceof HTMLTextAreaElement || PP instanceof HTMLSelectElement) || PP instanceof HTMLInputElement && !sP.has(PP.type))
    }

    function GP(PP) {
      let JP = null;
      const RP = RP => {
          const fP = SP(RP);
          fP !== JP && (JP = fP, PP(AP.f.UiCapture, AP.q.Keyboard, 0, 0, fP ? AP.q.Keyboard : 0))
        },
        fP = PP => {
          RP(PP.target)
        },
        sP = PP => {
          RP(PP.relatedTarget)
        },
        GP = () => {
          RP(document.activeElement)
        },
        lP = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", fP, lP), document.addEventListener("focusout", sP, lP), document.addEventListener("keydown", GP, lP), RP(document.activeElement), () => {
        document.removeEventListener("focusin", fP, lP), document.removeEventListener("focusout", sP, lP), document.removeEventListener("keydown", GP, lP)
      }
    }
    const lP = new Map;

    function wP(PP, JP) {
      var RP;
      let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      lP.set(AP, (null !== (RP = lP.get(AP)) && void 0 !== RP ? RP : 0) & ~PP | JP & PP);
      let sP = 0;
      for (const fP of lP.values()) sP |= fP;
      return (0, fP.G)(PP, sP & PP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);