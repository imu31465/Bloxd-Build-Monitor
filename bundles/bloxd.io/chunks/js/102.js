export const id = 102;
export const ids = [102];
export const modules = {
  5518: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => uX,
      e: () => bX
    });
    var fX = CX(1442),
      aX = CX(27);
    var nX = CX(395);
    var AX = CX(685);
    var oX = CX(3440),
      iX = CX(5525),
      LX = CX(5542),
      cX = CX(5555);
    class dX {
      constructor(XX, RX, CX, fX, aX, nX) {
        this.id = XX, this.type = RX, this.parameters = CX, this.tearDownNotification = fX, this.onDonePromise = aX, this.resolveRequest = nX
      }
    }
    const hX = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class PX {
      constructor(XX, RX, CX, fX, aX, nX) {
        this.id = XX, this.type = RX, this.parameters = CX, this.resolveRequest = fX, this.onDonePromise = aX, this.tearDownNotification = nX, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const AX = bX[RX];
        if (!AX) throw console.error(`No QTE implementation registered for type: ${RX}`), new Error(`No QTE implementation registered for type: ${RX}`);
        this.implementation = new AX(CX, (XX => {
          this.isCompleted = !0, this.resolveRequest(XX)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = aX.j.subscribe("QTEMouseState", (XX => {
          let {
            isDown: RX
          } = XX;
          this.isCompleted || this.implementation.handleMouseInput(RX)
        })), this.stopInputActions = (0, LX.k)((XX => {
          this.isCompleted || !hX.has(XX.action) && !(0, LX.i)(XX) || this.implementation.handleMouseInput(XX.down)
        })), this.tickSub = aX.j.subscribe("noaTick", (XX => {
          if (this.isCompleted) return;
          const RX = XX / 1e3;
          this.implementation.handleTick(RX)
        })), this.stopShellTicks = (0, iX.w)((() => {
          this.isCompleted || this.implementation.handleTick(oX.r / 1e3)
        }))
      }
      cleanup() {
        var XX, RX;
        this.mouseSub && (aX.j.unsubscribe(this.mouseSub), this.mouseSub = null), null === (XX = this.stopInputActions) || void 0 === XX || XX.call(this), this.stopInputActions = null, null === (RX = this.stopShellTicks) || void 0 === RX || RX.call(this), this.stopShellTicks = null, this.tickSub && (aX.j.unsubscribe(this.tickSub), this.tickSub = null)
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
    const GX = new fX.c,
      NX = new Map;
    let eX = null;
    const bX = {
      progressBar: class {
        constructor(XX, RX, CX) {
          var fX, aX, nX, AX;
          this.resolveRequest = RX, this.tearDownNotification = CX, this.progress = 0, this.Zn = void 0, this.Jn = void 0, this.pn = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const oX = XX;
          this.Zn = null !== (fX = oX.Zn) && void 0 !== fX ? fX : .075, this.Jn = null !== (aX = oX.Jn) && void 0 !== aX ? aX : 1, this.progress = null !== (nX = oX.Wn) && void 0 !== nX ? nX : 30, this.pn = null !== (AX = oX.pn) && void 0 !== AX && AX, this.parameters = oX
        }
        handleMouseInput(XX) {
          XX && !this.isCompleted && (this.clickCount++, this.progress += this.Jn, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Zn, this.pn && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(XX) {
          this.isCompleted = !0, this.resolveRequest(XX)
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
        constructor(XX, RX, CX) {
          var fX;
          this.resolveRequest = RX, this.tearDownNotification = CX, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = XX, this.timeWindowMs = null !== (fX = this.parameters.Mn) && void 0 !== fX ? fX : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(XX) {
          if (!XX || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(XX) {
          this.isCompleted = !0, this.resolveRequest(XX)
        }
        getState() {
          const XX = Date.now() - this.startTime,
            RX = Math.max(0, this.timeWindowMs - XX);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: RX,
              Mn: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(XX, RX, CX) {
          var fX;
          this.resolveRequest = RX, this.tearDownNotification = CX, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const aX = XX;
          this.parameters = {
            ...aX,
            yn: nX.e.clamp(aX.yn, .05, 1)
          }, this.progress = null !== (fX = aX.Wn) && void 0 !== fX ? fX : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(XX) {
          this.isMouseDown = XX
        }
        handleTick(XX) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(XX))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const XX = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += XX * this.parameters.kn * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const XX = nX.e.clamp(1 - .7 * this.parameters.mn, 0, 1.4);
          return Math.floor(60 * XX + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.vn : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = nX.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const XX = this.parameters.yn / 2,
            RX = XX,
            CX = 1 - XX;
          this.catchZonePosition <= RX ? (this.catchZonePosition = RX, this.catchZoneVelocity = 0) : this.catchZonePosition >= CX && (this.catchZonePosition = CX, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const XX = this.parameters.yn / 2;
          return this.moverPosition >= this.catchZonePosition - XX && this.moverPosition <= this.catchZonePosition + XX
        }
        updateProgress(XX) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Kn * XX : this.progress -= this.parameters.qn * XX, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.pn && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(XX) {
          this.isCompleted = !0, this.resolveRequest(XX)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              yn: this.parameters.yn,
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
        constructor(XX, RX, CX) {
          var fX, aX, AX, oX, iX;
          this.resolveRequest = RX, this.tearDownNotification = CX, this.startTime = void 0, this.speed = void 0, this.Dn = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const LX = XX;
          this.parameters = {
            ...LX,
            speed: null !== (fX = LX.speed) && void 0 !== fX ? fX : .5,
            Dn: nX.e.clamp(LX.Dn, .05, 1),
            label: null !== (aX = LX.label) && void 0 !== aX ? aX : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (AX = LX.icon) && void 0 !== AX ? AX : null,
            scale: null !== (oX = LX.scale) && void 0 !== oX ? oX : 1,
            rotation: null !== (iX = LX.rotation) && void 0 !== iX ? iX : 0
          }, this.speed = this.parameters.speed, this.Dn = this.parameters.Dn, this.startTime = Date.now()
        }
        handleMouseInput(XX) {
          if (XX) {
            this.updateMarkerPosition();
            const XX = Math.abs(this.markerPosition - .5) <= this.Dn / 2;
            this.complete(XX)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const XX = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = XX <= .5 ? 2 * XX : 2 - 2 * XX
        }
        complete(XX) {
          this.isCompleted = !0, this.resolveRequest(XX)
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
        constructor(XX, RX, CX) {
          this.resolveRequest = RX, this.tearDownNotification = CX, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = XX, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(XX) {
          if (!XX || this.isCompleted) return;
          const RX = this.getOuterCircleProgress();
          if (RX <= this.parameters.gn && RX >= -this.parameters.gn) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Hn) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, AX.E)(this.parameters.En) && this.misses > this.parameters.En ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.gn && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.sn
        }
        complete(XX) {
          this.isCompleted = !0, this.resolveRequest(XX)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Hn: this.parameters.Hn,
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

    function QX() {
      (0, cX.l)(oX.v.Qte, eX ? oX.v.Qte : 0), eX ? aX.j.ed("qteStateUpdated", eX.getState()) : aX.j.ed("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class TX {
      constructor(XX, RX) {
        this.resultPromise = XX, this.tearDownQTE = RX
      }
      static create(XX, RX, CX) {
        const fX = Promise.race([XX, RX]);
        return new TX(fX, CX)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class uX {
      static queueQTE(XX, RX, CX) {
        let fX, aX;
        const nX = new Promise((XX => {
            fX = XX
          })),
          AX = new Promise((XX => {
            aX = () => {
              XX("qteTornDown")
            }
          })),
          oX = Promise.race([nX, AX]).then((() => {})),
          iX = new dX(XX, RX, CX, aX, oX, fX);
        return NX.set(XX, iX), GX.enqueue(iX), eX || this.processNextQTE(), TX.create(nX, AX, aX)
      }
      static async processNextQTE() {
        if (eX || GX.yd()) return void(GX.yd() && eX && (eX = null, QX()));
        const XX = await GX.dequeue();
        if (!NX.has(XX.id)) return void await this.processNextQTE();
        NX.delete(XX.id);
        const RX = new PX(XX.id, XX.type, XX.parameters, XX.resolveRequest, XX.onDonePromise, XX.tearDownNotification);
        eX = RX, QX();
        try {
          await RX.waitUntilDone()
        } catch (CX) {
          console.error("Error while waiting for QTE to resolve:", CX.stack)
        }
        eX === RX && (eX.cleanup(), eX = null, QX()), await this.processNextQTE()
      }
      static cancelQTE(XX) {
        if (eX && eX.id === XX) return eX.tearDown(), eX = null, QX(), void this.processNextQTE();
        const RX = NX.get(XX);
        RX && (NX.delete(XX), RX.tearDownNotification())
      }
      static getCurrentState() {
        return eX ? eX.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        eX && (eX.tearDown(), eX = null), NX.forEach(((XX, RX) => {
          this.cancelQTE(RX)
        })), GX.emptyQueue(), NX.clear(), QX()
      }
    }
  },
  5525: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => QX,
      C: () => AX,
      D: () => oX,
      F: () => ZX,
      e: () => WX,
      g: () => uX,
      h: () => MX,
      k: () => VX,
      l: () => bX,
      n: () => SX,
      r: () => TX,
      s: () => jX,
      w: () => JX,
      x: () => pX,
      y: () => BX
    });
    var fX = CX(5532);
    const aX = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let nX = aX;

    function AX(XX) {
      nX = null !== XX && void 0 !== XX ? XX : aX
    }

    function oX() {
      return nX
    }
    const iX = new Set,
      LX = new Set;
    let cX = -1;
    const dX = new Set,
      hX = new Set;
    let PX = 0,
      GX = 0;
    const NX = new Set,
      eX = new Set;

    function bX(XX) {
      return iX.add(XX), () => {
        iX.delete(XX)
      }
    }

    function QX(XX, RX) {
      for (const fX of iX) try {
        fX(XX)
      } catch (CX) {
        RX(CX)
      }
    }

    function TX(XX) {
      return LX.add(XX), () => {
        LX.delete(XX)
      }
    }

    function uX(XX, RX) {
      const CX = cX < 0 ? 0 : XX - cX;
      cX = XX;
      for (const aX of LX) try {
        aX(CX)
      } catch (fX) {
        RX(fX)
      }
    }

    function jX(XX) {
      return dX.add(XX), () => {
        dX.delete(XX)
      }
    }

    function SX(XX) {
      return hX.add(XX), () => {
        hX.delete(XX)
      }
    }
    let zX = 0;

    function WX(XX) {
      zX += XX
    }

    function ZX() {
      const XX = zX;
      return zX = 0, XX
    }

    function JX(XX) {
      return NX.add(XX), () => {
        NX.delete(XX)
      }
    }

    function pX(XX) {
      return eX.add(XX), () => {
        eX.delete(XX)
      }
    }

    function BX() {
      PX = 0, GX = 0, cX = -1
    }

    function VX(XX, RX) {
      if ("paced" === XX) return GX += RX, null;
      if ("drawn" !== XX && "skipped" !== XX) return null;
      const CX = RX + GX;
      return GX = 0, CX
    }

    function MX(XX, RX, CX, aX) {
      const nX = (0, fX.j)(RX),
        AX = XX > 0 ? performance.now() : 0;
      for (let fX = 0; fX < XX; fX++)
        for (const XX of NX) try {
          XX()
        } catch (oX) {
          aX(oX)
        }
      if (XX > 0 && WX(performance.now() - AX), null !== CX) {
        for (const XX of dX) try {
          XX(CX)
        } catch (oX) {
          aX(oX)
        }
        PX += CX
      }
      if ("drawn" === RX) {
        const XX = PX;
        PX = 0;
        for (const RX of hX) try {
          RX(XX)
        } catch (oX) {
          aX(oX)
        }
      }
      for (const fX of eX) try {
        fX(XX, nX)
      } catch (oX) {
        aX(oX)
      }
    }
  },
  5542: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => iX,
      i: () => nX,
      k: () => oX
    });
    var fX = CX(3440),
      aX = CX(5548);

    function nX(XX) {
      let {
        action: RX,
        flags: CX
      } = XX;
      return "mid-fire" === RX && 0 !== (CX & fX.e.AltLeftClick)
    }
    const AX = new Set;

    function oX(XX) {
      return AX.add(XX), () => {
        AX.delete(XX)
      }
    }

    function iX(XX) {
      const RX = aX.b[255 & XX];
      if (void 0 === RX) return;
      const CX = XX >>> 8 & 255,
        nX = {
          action: RX,
          down: 0 !== (CX & fX.e.Down),
          flags: CX,
          press: XX >>> 16
        };
      for (const fX of AX) fX(nX)
    }
  },
  5548: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => nX,
      h: () => AX,
      l: () => fX,
      p: () => oX
    });
    const fX = {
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
      aX = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      nX = {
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
      AX = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      oX = [16]
  },
  5555: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      h: () => AX,
      l: () => LX
    });
    var fX = CX(3440),
      aX = CX(3442);
    const nX = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function AX(XX) {
      return XX instanceof HTMLElement && (!!(XX.isContentEditable || XX instanceof HTMLTextAreaElement || XX instanceof HTMLSelectElement) || XX instanceof HTMLInputElement && !nX.has(XX.type))
    }

    function oX(XX) {
      let RX = null;
      const CX = CX => {
          const aX = AX(CX);
          aX !== RX && (RX = aX, XX(fX.k.UiCapture, fX.v.Keyboard, 0, 0, aX ? fX.v.Keyboard : 0))
        },
        aX = XX => {
          CX(XX.target)
        },
        nX = XX => {
          CX(XX.relatedTarget)
        },
        oX = () => {
          CX(document.activeElement)
        },
        iX = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", aX, iX), document.addEventListener("focusout", nX, iX), document.addEventListener("keydown", oX, iX), CX(document.activeElement), () => {
        document.removeEventListener("focusin", aX, iX), document.removeEventListener("focusout", nX, iX), document.removeEventListener("keydown", oX, iX)
      }
    }
    const iX = new Map;

    function LX(XX, RX) {
      var CX;
      let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      iX.set(fX, (null !== (CX = iX.get(fX)) && void 0 !== CX ? CX : 0) & ~XX | RX & XX);
      let nX = 0;
      for (const aX of iX.values()) nX |= aX;
      return (0, aX.E)(XX, nX & XX)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);