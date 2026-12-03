export const id = 113;
export const ids = [113];
export const modules = {
  6415: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => vU,
      d: () => bU
    });
    var tU = FU(1636),
      aU = FU(25);
    var gU = FU(384);
    var pU = FU(721);
    var nU = FU(3850),
      NU = FU(6420),
      dU = FU(6443),
      AU = FU(6451);
    class oU {
      constructor(UU, uU, FU, tU, aU, gU) {
        this.id = UU, this.type = uU, this.parameters = FU, this.tearDownNotification = tU, this.onDonePromise = aU, this.resolveRequest = gU
      }
    }
    const WU = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class KU {
      constructor(UU, uU, FU, tU, aU, gU) {
        this.id = UU, this.type = uU, this.parameters = FU, this.resolveRequest = tU, this.onDonePromise = aU, this.tearDownNotification = gU, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const pU = bU[uU];
        if (!pU) throw console.error(`No QTE implementation registered for type: ${uU}`), new Error(`No QTE implementation registered for type: ${uU}`);
        this.implementation = new pU(FU, (UU => {
          this.isCompleted = !0, this.resolveRequest(UU)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = aU.h.subscribe("QTEMouseState", (UU => {
          let {
            isDown: uU
          } = UU;
          this.isCompleted || this.implementation.handleMouseInput(uU)
        })), this.stopInputActions = (0, dU.j)((UU => {
          this.isCompleted || !WU.has(UU.action) && !(0, dU.f)(UU) || this.implementation.handleMouseInput(UU.down)
        })), this.tickSub = aU.h.subscribe("noaTick", (UU => {
          if (this.isCompleted) return;
          const uU = UU / 1e3;
          this.implementation.handleTick(uU)
        })), this.stopShellTicks = (0, NU.x)((() => {
          this.isCompleted || this.implementation.handleTick(nU.w / 1e3)
        }))
      }
      cleanup() {
        var UU, uU;
        this.mouseSub && (aU.h.unsubscribe(this.mouseSub), this.mouseSub = null), null === (UU = this.stopInputActions) || void 0 === UU || UU.call(this), this.stopInputActions = null, null === (uU = this.stopShellTicks) || void 0 === uU || uU.call(this), this.stopShellTicks = null, this.tickSub && (aU.h.unsubscribe(this.tickSub), this.tickSub = null)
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
    const xU = new tU.b,
      LU = new Map;
    let eU = null;
    const bU = {
      progressBar: class {
        constructor(UU, uU, FU) {
          var tU, aU, gU, pU;
          this.resolveRequest = uU, this.tearDownNotification = FU, this.progress = 0, this.Vt = void 0, this.Dt = void 0, this.Ua = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const nU = UU;
          this.Vt = null !== (tU = nU.Vt) && void 0 !== tU ? tU : .075, this.Dt = null !== (aU = nU.Dt) && void 0 !== aU ? aU : 1, this.progress = null !== (gU = nU.Yt) && void 0 !== gU ? gU : 30, this.Ua = null !== (pU = nU.Ua) && void 0 !== pU && pU, this.parameters = nU
        }
        handleMouseInput(UU) {
          UU && !this.isCompleted && (this.clickCount++, this.progress += this.Dt, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Vt, this.Ua && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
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
        constructor(UU, uU, FU) {
          var tU;
          this.resolveRequest = uU, this.tearDownNotification = FU, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = UU, this.timeWindowMs = null !== (tU = this.parameters.ga) && void 0 !== tU ? tU : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(UU) {
          if (!UU || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          const UU = Date.now() - this.startTime,
            uU = Math.max(0, this.timeWindowMs - UU);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: uU,
              ga: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(UU, uU, FU) {
          var tU;
          this.resolveRequest = uU, this.tearDownNotification = FU, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const aU = UU;
          this.parameters = {
            ...aU,
            da: gU.c.clamp(aU.da, .05, 1)
          }, this.progress = null !== (tU = aU.Yt) && void 0 !== tU ? tU : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(UU) {
          this.isMouseDown = UU
        }
        handleTick(UU) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(UU))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const UU = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += UU * this.parameters.Aa * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const UU = gU.c.clamp(1 - .7 * this.parameters.oa, 0, 1.4);
          return Math.floor(60 * UU + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Wa : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = gU.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const UU = this.parameters.da / 2,
            uU = UU,
            FU = 1 - UU;
          this.catchZonePosition <= uU ? (this.catchZonePosition = uU, this.catchZoneVelocity = 0) : this.catchZonePosition >= FU && (this.catchZonePosition = FU, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const UU = this.parameters.da / 2;
          return this.moverPosition >= this.catchZonePosition - UU && this.moverPosition <= this.catchZonePosition + UU
        }
        updateProgress(UU) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Ka * UU : this.progress -= this.parameters.xa * UU, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Ua && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              da: this.parameters.da,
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
        constructor(UU, uU, FU) {
          var tU, aU, pU, nU, NU;
          this.resolveRequest = uU, this.tearDownNotification = FU, this.startTime = void 0, this.speed = void 0, this.ea = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const dU = UU;
          this.parameters = {
            ...dU,
            speed: null !== (tU = dU.speed) && void 0 !== tU ? tU : .5,
            ea: gU.c.clamp(dU.ea, .05, 1),
            label: null !== (aU = dU.label) && void 0 !== aU ? aU : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (pU = dU.icon) && void 0 !== pU ? pU : null,
            scale: null !== (nU = dU.scale) && void 0 !== nU ? nU : 1,
            rotation: null !== (NU = dU.rotation) && void 0 !== NU ? NU : 0
          }, this.speed = this.parameters.speed, this.ea = this.parameters.ea, this.startTime = Date.now()
        }
        handleMouseInput(UU) {
          if (UU) {
            this.updateMarkerPosition();
            const UU = Math.abs(this.markerPosition - .5) <= this.ea / 2;
            this.complete(UU)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const UU = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = UU <= .5 ? 2 * UU : 2 - 2 * UU
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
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
        constructor(UU, uU, FU) {
          this.resolveRequest = uU, this.tearDownNotification = FU, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = UU, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(UU) {
          if (!UU || this.isCompleted) return;
          const uU = this.getOuterCircleProgress();
          if (uU <= this.parameters.va && uU >= -this.parameters.va) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.qa) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, pU.Q)(this.parameters.ia) && this.misses > this.parameters.ia ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.va && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Ca
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              qa: this.parameters.qa,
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

    function qU() {
      (0, AU.h)(nU.D.Qte, eU ? nU.D.Qte : 0), eU ? aU.h.ao("qteStateUpdated", eU.getState()) : aU.h.ao("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class CU {
      constructor(UU, uU) {
        this.resultPromise = UU, this.tearDownQTE = uU
      }
      static create(UU, uU, FU) {
        const tU = Promise.race([UU, uU]);
        return new CU(tU, FU)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class vU {
      static queueQTE(UU, uU, FU) {
        let tU, aU;
        const gU = new Promise((UU => {
            tU = UU
          })),
          pU = new Promise((UU => {
            aU = () => {
              UU("qteTornDown")
            }
          })),
          nU = Promise.race([gU, pU]).then((() => {})),
          NU = new oU(UU, uU, FU, aU, nU, tU);
        return LU.set(UU, NU), xU.enqueue(NU), eU || this.processNextQTE(), CU.create(gU, pU, aU)
      }
      static async processNextQTE() {
        if (eU || xU.zo()) return void(xU.zo() && eU && (eU = null, qU()));
        const UU = await xU.dequeue();
        if (!LU.has(UU.id)) return void await this.processNextQTE();
        LU.delete(UU.id);
        const uU = new KU(UU.id, UU.type, UU.parameters, UU.resolveRequest, UU.onDonePromise, UU.tearDownNotification);
        eU = uU, qU();
        try {
          await uU.waitUntilDone()
        } catch (FU) {
          console.error("Error while waiting for QTE to resolve:", FU.stack)
        }
        eU === uU && (eU.cleanup(), eU = null, qU()), await this.processNextQTE()
      }
      static cancelQTE(UU) {
        if (eU && eU.id === UU) return eU.tearDown(), eU = null, qU(), void this.processNextQTE();
        const uU = LU.get(UU);
        uU && (LU.delete(UU), uU.tearDownNotification())
      }
      static getCurrentState() {
        return eU ? eU.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        eU && (eU.tearDown(), eU = null), LU.forEach(((UU, uU) => {
          this.cancelQTE(uU)
        })), xU.emptyQueue(), LU.clear(), qU()
      }
    }
  },
  6420: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => cU,
      C: () => qU,
      E: () => pU,
      G: () => nU,
      J: () => hU,
      c: () => PU,
      e: () => vU,
      f: () => JU,
      i: () => zU,
      l: () => bU,
      n: () => sU,
      r: () => CU,
      v: () => iU,
      x: () => EU,
      y: () => yU
    });
    var tU = FU(6425);
    const aU = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let gU = aU;

    function pU(UU) {
      gU = null !== UU && void 0 !== UU ? UU : aU
    }

    function nU() {
      return gU
    }
    const NU = new Set,
      dU = new Set;
    let AU = -1;
    const oU = new Set,
      WU = new Set;
    let KU = 0,
      xU = 0;
    const LU = new Set,
      eU = new Set;

    function bU(UU) {
      return NU.add(UU), () => {
        NU.delete(UU)
      }
    }

    function qU(UU, uU) {
      for (const tU of NU) try {
        tU(UU)
      } catch (FU) {
        uU(FU)
      }
    }

    function CU(UU) {
      return dU.add(UU), () => {
        dU.delete(UU)
      }
    }

    function vU(UU, uU) {
      const FU = AU < 0 ? 0 : UU - AU;
      AU = UU;
      for (const aU of dU) try {
        aU(FU)
      } catch (tU) {
        uU(tU)
      }
    }

    function iU(UU) {
      return oU.add(UU), () => {
        oU.delete(UU)
      }
    }

    function sU(UU) {
      return WU.add(UU), () => {
        WU.delete(UU)
      }
    }
    let GU = 0;

    function PU(UU) {
      GU += UU
    }

    function hU() {
      const UU = GU;
      return GU = 0, UU
    }

    function EU(UU) {
      return LU.add(UU), () => {
        LU.delete(UU)
      }
    }

    function yU(UU) {
      return eU.add(UU), () => {
        eU.delete(UU)
      }
    }

    function cU() {
      KU = 0, xU = 0, AU = -1
    }

    function zU(UU, uU) {
      if ("paced" === UU) return xU += uU, null;
      if ("drawn" !== UU && "skipped" !== UU) return null;
      const FU = uU + xU;
      return xU = 0, FU
    }

    function JU(UU, uU, FU, aU) {
      const gU = (0, tU.f)(uU),
        pU = UU > 0 ? performance.now() : 0;
      for (let tU = 0; tU < UU; tU++)
        for (const UU of LU) try {
          UU()
        } catch (nU) {
          aU(nU)
        }
      if (UU > 0 && PU(performance.now() - pU), null !== FU) {
        for (const UU of oU) try {
          UU(FU)
        } catch (nU) {
          aU(nU)
        }
        KU += FU
      }
      if ("drawn" === uU) {
        const UU = KU;
        KU = 0;
        for (const uU of WU) try {
          uU(UU)
        } catch (nU) {
          aU(nU)
        }
      }
      for (const tU of eU) try {
        tU(UU, gU)
      } catch (nU) {
        aU(nU)
      }
    }
  },
  6443: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => NU,
      f: () => gU,
      j: () => nU
    });
    var tU = FU(3850),
      aU = FU(6448);

    function gU(UU) {
      let {
        action: uU,
        flags: FU
      } = UU;
      return "mid-fire" === uU && 0 !== (FU & tU.c.AltLeftClick)
    }
    const pU = new Set;

    function nU(UU) {
      return pU.add(UU), () => {
        pU.delete(UU)
      }
    }

    function NU(UU) {
      const uU = aU.d[255 & UU];
      if (void 0 === uU) return;
      const FU = UU >>> 8 & 255,
        gU = {
          action: uU,
          down: 0 !== (FU & tU.c.Down),
          flags: FU,
          press: UU >>> 16
        };
      for (const tU of pU) tU(gU)
    }
  },
  6448: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      f: () => gU,
      g: () => pU,
      h: () => tU,
      i: () => nU
    });
    const tU = {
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
      aU = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      gU = {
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
      pU = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      nU = [16]
  },
  6451: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      f: () => pU,
      h: () => dU
    });
    var tU = FU(3850),
      aU = FU(3855);
    const gU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function pU(UU) {
      return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !gU.has(UU.type))
    }

    function nU(UU) {
      let uU = null;
      const FU = FU => {
          const aU = pU(FU);
          aU !== uU && (uU = aU, UU(tU.j.UiCapture, tU.D.Keyboard, 0, 0, aU ? tU.D.Keyboard : 0))
        },
        aU = UU => {
          FU(UU.target)
        },
        gU = UU => {
          FU(UU.relatedTarget)
        },
        nU = () => {
          FU(document.activeElement)
        },
        NU = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", aU, NU), document.addEventListener("focusout", gU, NU), document.addEventListener("keydown", nU, NU), FU(document.activeElement), () => {
        document.removeEventListener("focusin", aU, NU), document.removeEventListener("focusout", gU, NU), document.removeEventListener("keydown", nU, NU)
      }
    }
    const NU = new Map;

    function dU(UU, uU) {
      var FU;
      let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      NU.set(tU, (null !== (FU = NU.get(tU)) && void 0 !== FU ? FU : 0) & ~UU | uU & UU);
      let gU = 0;
      for (const aU of NU.values()) gU |= aU;
      return (0, aU.H)(UU, gU & UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);