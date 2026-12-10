export const id = 116;
export const ids = [116];
export const modules = {
  7200: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => YN,
      c: () => hN
    });
    var tN = eN(1626),
      ON = eN(27);
    var VN = eN(448);
    var uN = eN(742);
    var KN = eN(3970),
      HN = eN(7204),
      FN = eN(7222),
      fN = eN(7235);
    class rN {
      constructor(NN, nN, eN, tN, ON, VN) {
        this.id = NN, this.type = nN, this.parameters = eN, this.tearDownNotification = tN, this.onDonePromise = ON, this.resolveRequest = VN
      }
    }
    const dN = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class LN {
      constructor(NN, nN, eN, tN, ON, VN) {
        this.id = NN, this.type = nN, this.parameters = eN, this.resolveRequest = tN, this.onDonePromise = ON, this.tearDownNotification = VN, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const uN = hN[nN];
        if (!uN) throw console.error(`No QTE implementation registered for type: ${nN}`), new Error(`No QTE implementation registered for type: ${nN}`);
        this.implementation = new uN(eN, (NN => {
          this.isCompleted = !0, this.resolveRequest(NN)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = ON.k.subscribe("QTEMouseState", (NN => {
          let {
            isDown: nN
          } = NN;
          this.isCompleted || this.implementation.handleMouseInput(nN)
        })), this.stopInputActions = (0, FN.i)((NN => {
          this.isCompleted || !dN.has(NN.action) && !(0, FN.f)(NN) || this.implementation.handleMouseInput(NN.down)
        })), this.tickSub = ON.k.subscribe("noaTick", (NN => {
          if (this.isCompleted) return;
          const nN = NN / 1e3;
          this.implementation.handleTick(nN)
        })), this.stopShellTicks = (0, HN.u)((() => {
          this.isCompleted || this.implementation.handleTick(KN.s / 1e3)
        }))
      }
      cleanup() {
        var NN, nN;
        this.mouseSub && (ON.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (NN = this.stopInputActions) || void 0 === NN || NN.call(this), this.stopInputActions = null, null === (nN = this.stopShellTicks) || void 0 === nN || nN.call(this), this.stopShellTicks = null, this.tickSub && (ON.k.unsubscribe(this.tickSub), this.tickSub = null)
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
    const BN = new tN.e,
      jN = new Map;
    let TN = null;
    const hN = {
      progressBar: class {
        constructor(NN, nN, eN) {
          var tN, ON, VN, uN;
          this.resolveRequest = nN, this.tearDownNotification = eN, this.progress = 0, this.IO = void 0, this.SO = void 0, this.kO = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const KN = NN;
          this.IO = null !== (tN = KN.IO) && void 0 !== tN ? tN : .075, this.SO = null !== (ON = KN.SO) && void 0 !== ON ? ON : 1, this.progress = null !== (VN = KN.vO) && void 0 !== VN ? VN : 30, this.kO = null !== (uN = KN.kO) && void 0 !== uN && uN, this.parameters = KN
        }
        handleMouseInput(NN) {
          NN && !this.isCompleted && (this.clickCount++, this.progress += this.SO, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.IO, this.kO && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(NN) {
          this.isCompleted = !0, this.resolveRequest(NN)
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
        constructor(NN, nN, eN) {
          var tN;
          this.resolveRequest = nN, this.tearDownNotification = eN, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = NN, this.timeWindowMs = null !== (tN = this.parameters.lO) && void 0 !== tN ? tN : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(NN) {
          if (!NN || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(NN) {
          this.isCompleted = !0, this.resolveRequest(NN)
        }
        getState() {
          const NN = Date.now() - this.startTime,
            nN = Math.max(0, this.timeWindowMs - NN);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: nN,
              lO: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(NN, nN, eN) {
          var tN;
          this.resolveRequest = nN, this.tearDownNotification = eN, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const ON = NN;
          this.parameters = {
            ...ON,
            EO: VN.d.clamp(ON.EO, .05, 1)
          }, this.progress = null !== (tN = ON.vO) && void 0 !== tN ? tN : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(NN) {
          this.isMouseDown = NN
        }
        handleTick(NN) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(NN))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const NN = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += NN * this.parameters.mO * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const NN = VN.d.clamp(1 - .7 * this.parameters.WO, 0, 1.4);
          return Math.floor(60 * NN + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.zO : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = VN.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const NN = this.parameters.EO / 2,
            nN = NN,
            eN = 1 - NN;
          this.catchZonePosition <= nN ? (this.catchZonePosition = nN, this.catchZoneVelocity = 0) : this.catchZonePosition >= eN && (this.catchZonePosition = eN, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const NN = this.parameters.EO / 2;
          return this.moverPosition >= this.catchZonePosition - NN && this.moverPosition <= this.catchZonePosition + NN
        }
        updateProgress(NN) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.qO * NN : this.progress -= this.parameters.AO * NN, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.kO && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(NN) {
          this.isCompleted = !0, this.resolveRequest(NN)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              EO: this.parameters.EO,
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
        constructor(NN, nN, eN) {
          var tN, ON, uN, KN, HN;
          this.resolveRequest = nN, this.tearDownNotification = eN, this.startTime = void 0, this.speed = void 0, this.nV = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const FN = NN;
          this.parameters = {
            ...FN,
            speed: null !== (tN = FN.speed) && void 0 !== tN ? tN : .5,
            nV: VN.d.clamp(FN.nV, .05, 1),
            label: null !== (ON = FN.label) && void 0 !== ON ? ON : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (uN = FN.icon) && void 0 !== uN ? uN : null,
            scale: null !== (KN = FN.scale) && void 0 !== KN ? KN : 1,
            rotation: null !== (HN = FN.rotation) && void 0 !== HN ? HN : 0
          }, this.speed = this.parameters.speed, this.nV = this.parameters.nV, this.startTime = Date.now()
        }
        handleMouseInput(NN) {
          if (NN) {
            this.updateMarkerPosition();
            const NN = Math.abs(this.markerPosition - .5) <= this.nV / 2;
            this.complete(NN)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const NN = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = NN <= .5 ? 2 * NN : 2 - 2 * NN
        }
        complete(NN) {
          this.isCompleted = !0, this.resolveRequest(NN)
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
        constructor(NN, nN, eN) {
          this.resolveRequest = nN, this.tearDownNotification = eN, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = NN, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(NN) {
          if (!NN || this.isCompleted) return;
          const nN = this.getOuterCircleProgress();
          if (nN <= this.parameters.VV && nN >= -this.parameters.VV) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.tV) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, uN.G)(this.parameters.uV) && this.misses > this.parameters.uV ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.VV && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.OV
        }
        complete(NN) {
          this.isCompleted = !0, this.resolveRequest(NN)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              tV: this.parameters.tV,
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

    function RN() {
      (0, fN.h)(KN.v.Qte, TN ? KN.v.Qte : 0), TN ? ON.k.dr("qteStateUpdated", TN.getState()) : ON.k.dr("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class XN {
      constructor(NN, nN) {
        this.resultPromise = NN, this.tearDownQTE = nN
      }
      static create(NN, nN, eN) {
        const tN = Promise.race([NN, nN]);
        return new XN(tN, eN)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class YN {
      static queueQTE(NN, nN, eN) {
        let tN, ON;
        const VN = new Promise((NN => {
            tN = NN
          })),
          uN = new Promise((NN => {
            ON = () => {
              NN("qteTornDown")
            }
          })),
          KN = Promise.race([VN, uN]).then((() => {})),
          HN = new rN(NN, nN, eN, ON, KN, tN);
        return jN.set(NN, HN), BN.enqueue(HN), TN || this.processNextQTE(), XN.create(VN, uN, ON)
      }
      static async processNextQTE() {
        if (TN || BN.yr()) return void(BN.yr() && TN && (TN = null, RN()));
        const NN = await BN.dequeue();
        if (!jN.has(NN.id)) return void await this.processNextQTE();
        jN.delete(NN.id);
        const nN = new LN(NN.id, NN.type, NN.parameters, NN.resolveRequest, NN.onDonePromise, NN.tearDownNotification);
        TN = nN, RN();
        try {
          await nN.waitUntilDone()
        } catch (eN) {
          console.error("Error while waiting for QTE to resolve:", eN.stack)
        }
        TN === nN && (TN.cleanup(), TN = null, RN()), await this.processNextQTE()
      }
      static cancelQTE(NN) {
        if (TN && TN.id === NN) return TN.tearDown(), TN = null, RN(), void this.processNextQTE();
        const nN = jN.get(NN);
        nN && (jN.delete(NN), nN.tearDownNotification())
      }
      static getCurrentState() {
        return TN ? TN.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        TN && (TN.tearDown(), TN = null), jN.forEach(((NN, nN) => {
          this.cancelQTE(nN)
        })), BN.emptyQueue(), jN.clear(), RN()
      }
    }
  },
  7204: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => sN,
      E: () => RN,
      H: () => uN,
      K: () => KN,
      O: () => ZN,
      b: () => wN,
      c: () => YN,
      f: () => oN,
      i: () => cN,
      j: () => hN,
      m: () => JN,
      o: () => XN,
      r: () => gN,
      u: () => bN,
      w: () => GN
    });
    var tN = eN(7210);
    const ON = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let VN = ON;

    function uN(NN) {
      VN = null !== NN && void 0 !== NN ? NN : ON
    }

    function KN() {
      return VN
    }
    const HN = new Set,
      FN = new Set;
    let fN = -1;
    const rN = new Set,
      dN = new Set;
    let LN = 0,
      BN = 0;
    const jN = new Set,
      TN = new Set;

    function hN(NN) {
      return HN.add(NN), () => {
        HN.delete(NN)
      }
    }

    function RN(NN, nN) {
      for (const tN of HN) try {
        tN(NN)
      } catch (eN) {
        nN(eN)
      }
    }

    function XN(NN) {
      return FN.add(NN), () => {
        FN.delete(NN)
      }
    }

    function YN(NN, nN) {
      const eN = fN < 0 ? 0 : NN - fN;
      fN = NN;
      for (const ON of FN) try {
        ON(eN)
      } catch (tN) {
        nN(tN)
      }
    }

    function gN(NN) {
      return rN.add(NN), () => {
        rN.delete(NN)
      }
    }

    function JN(NN) {
      return dN.add(NN), () => {
        dN.delete(NN)
      }
    }
    let iN = 0;

    function wN(NN) {
      iN += NN
    }

    function ZN() {
      const NN = iN;
      return iN = 0, NN
    }

    function bN(NN) {
      return jN.add(NN), () => {
        jN.delete(NN)
      }
    }

    function GN(NN) {
      return TN.add(NN), () => {
        TN.delete(NN)
      }
    }

    function sN() {
      LN = 0, BN = 0, fN = -1
    }

    function cN(NN, nN) {
      if ("paced" === NN) return BN += nN, null;
      if ("drawn" !== NN && "skipped" !== NN) return null;
      const eN = nN + BN;
      return BN = 0, eN
    }

    function oN(NN, nN, eN, ON) {
      const VN = (0, tN.h)(nN),
        uN = NN > 0 ? performance.now() : 0;
      for (let tN = 0; tN < NN; tN++)
        for (const NN of jN) try {
          NN()
        } catch (KN) {
          ON(KN)
        }
      if (NN > 0 && wN(performance.now() - uN), null !== eN) {
        for (const NN of rN) try {
          NN(eN)
        } catch (KN) {
          ON(KN)
        }
        LN += eN
      }
      if ("drawn" === nN) {
        const NN = LN;
        LN = 0;
        for (const nN of dN) try {
          nN(NN)
        } catch (KN) {
          ON(KN)
        }
      }
      for (const tN of TN) try {
        tN(NN, VN)
      } catch (KN) {
        ON(KN)
      }
    }
  },
  7222: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      f: () => VN,
      i: () => KN
    });
    var tN = eN(3970),
      ON = eN(7226);

    function VN(NN) {
      let {
        action: nN,
        flags: eN
      } = NN;
      return "mid-fire" === nN && 0 !== (eN & tN.e.AltLeftClick)
    }
    const uN = new Set;

    function KN(NN) {
      return uN.add(NN), () => {
        uN.delete(NN)
      }
    }

    function HN(NN) {
      const nN = ON.e[255 & NN];
      if (void 0 === nN) return;
      const eN = NN >>> 8 & 255,
        VN = {
          action: nN,
          down: 0 !== (eN & tN.e.Down),
          flags: eN,
          press: NN >>> 16
        };
      for (const tN of uN) tN(VN)
    }
  },
  7226: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      h: () => VN,
      k: () => uN,
      m: () => tN,
      p: () => KN
    });
    const tN = {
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
      ON = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      VN = {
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
      uN = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      KN = [16]
  },
  7235: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      d: () => uN,
      h: () => FN
    });
    var tN = eN(3970),
      ON = eN(3976);
    const VN = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function uN(NN) {
      return NN instanceof HTMLElement && (!!(NN.isContentEditable || NN instanceof HTMLTextAreaElement || NN instanceof HTMLSelectElement) || NN instanceof HTMLInputElement && !VN.has(NN.type))
    }

    function KN(NN) {
      let nN = null;
      const eN = eN => {
          const ON = uN(eN);
          ON !== nN && (nN = ON, NN(tN.m.UiCapture, tN.v.Keyboard, 0, 0, ON ? tN.v.Keyboard : 0))
        },
        ON = NN => {
          eN(NN.target)
        },
        VN = NN => {
          eN(NN.relatedTarget)
        },
        KN = () => {
          eN(document.activeElement)
        },
        HN = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", ON, HN), document.addEventListener("focusout", VN, HN), document.addEventListener("keydown", KN, HN), eN(document.activeElement), () => {
        document.removeEventListener("focusin", ON, HN), document.removeEventListener("focusout", VN, HN), document.removeEventListener("keydown", KN, HN)
      }
    }
    const HN = new Map;

    function FN(NN, nN) {
      var eN;
      let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      HN.set(tN, (null !== (eN = HN.get(tN)) && void 0 !== eN ? eN : 0) & ~NN | nN & NN);
      let VN = 0;
      for (const ON of HN.values()) VN |= ON;
      return (0, ON.E)(NN, VN & NN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);