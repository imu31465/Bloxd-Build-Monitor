export const id = 102;
export const ids = [102];
export const modules = {
  5664: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => IJ,
      c: () => pJ
    });
    var eJ = cJ(1369),
      sJ = cJ(18);
    var nJ = cJ(378);
    var WJ = cJ(640);
    var PJ = cJ(3445),
      xJ = cJ(5671),
      FJ = cJ(5687),
      iJ = cJ(5695);
    class hJ {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.id = JJ, this.type = ZJ, this.parameters = cJ, this.tearDownNotification = eJ, this.onDonePromise = sJ, this.resolveRequest = nJ
      }
    }
    const SJ = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class RJ {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.id = JJ, this.type = ZJ, this.parameters = cJ, this.resolveRequest = eJ, this.onDonePromise = sJ, this.tearDownNotification = nJ, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const WJ = pJ[ZJ];
        if (!WJ) throw console.error(`No QTE implementation registered for type: ${ZJ}`), new Error(`No QTE implementation registered for type: ${ZJ}`);
        this.implementation = new WJ(cJ, (JJ => {
          this.isCompleted = !0, this.resolveRequest(JJ)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = sJ.j.subscribe("QTEMouseState", (JJ => {
          let {
            isDown: ZJ
          } = JJ;
          this.isCompleted || this.implementation.handleMouseInput(ZJ)
        })), this.stopInputActions = (0, FJ.h)((JJ => {
          this.isCompleted || !SJ.has(JJ.action) && !(0, FJ.d)(JJ) || this.implementation.handleMouseInput(JJ.down)
        })), this.tickSub = sJ.j.subscribe("noaTick", (JJ => {
          if (this.isCompleted) return;
          const ZJ = JJ / 1e3;
          this.implementation.handleTick(ZJ)
        })), this.stopShellTicks = (0, xJ.y)((() => {
          this.isCompleted || this.implementation.handleTick(PJ.u / 1e3)
        }))
      }
      cleanup() {
        var JJ, ZJ;
        this.mouseSub && (sJ.j.unsubscribe(this.mouseSub), this.mouseSub = null), null === (JJ = this.stopInputActions) || void 0 === JJ || JJ.call(this), this.stopInputActions = null, null === (ZJ = this.stopShellTicks) || void 0 === ZJ || ZJ.call(this), this.stopShellTicks = null, this.tickSub && (sJ.j.unsubscribe(this.tickSub), this.tickSub = null)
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
    const CJ = new eJ.b,
      tJ = new Map;
    let gJ = null;
    const pJ = {
      progressBar: class {
        constructor(JJ, ZJ, cJ) {
          var eJ, sJ, nJ, WJ;
          this.resolveRequest = ZJ, this.tearDownNotification = cJ, this.progress = 0, this.dn = void 0, this.Mn = void 0, this.Yn = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const PJ = JJ;
          this.dn = null !== (eJ = PJ.dn) && void 0 !== eJ ? eJ : .075, this.Mn = null !== (sJ = PJ.Mn) && void 0 !== sJ ? sJ : 1, this.progress = null !== (nJ = PJ.kn) && void 0 !== nJ ? nJ : 30, this.Yn = null !== (WJ = PJ.Yn) && void 0 !== WJ && WJ, this.parameters = PJ
        }
        handleMouseInput(JJ) {
          JJ && !this.isCompleted && (this.clickCount++, this.progress += this.Mn, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.dn, this.Yn && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(JJ) {
          this.isCompleted = !0, this.resolveRequest(JJ)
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
        constructor(JJ, ZJ, cJ) {
          var eJ;
          this.resolveRequest = ZJ, this.tearDownNotification = cJ, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = JJ, this.timeWindowMs = null !== (eJ = this.parameters.Nn) && void 0 !== eJ ? eJ : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(JJ) {
          if (!JJ || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(JJ) {
          this.isCompleted = !0, this.resolveRequest(JJ)
        }
        getState() {
          const JJ = Date.now() - this.startTime,
            ZJ = Math.max(0, this.timeWindowMs - JJ);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: ZJ,
              Nn: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(JJ, ZJ, cJ) {
          var eJ;
          this.resolveRequest = ZJ, this.tearDownNotification = cJ, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const sJ = JJ;
          this.parameters = {
            ...sJ,
            rn: nJ.e.clamp(sJ.rn, .05, 1)
          }, this.progress = null !== (eJ = sJ.kn) && void 0 !== eJ ? eJ : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(JJ) {
          this.isMouseDown = JJ
        }
        handleTick(JJ) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(JJ))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const JJ = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += JJ * this.parameters.mn * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const JJ = nJ.e.clamp(1 - .7 * this.parameters.fn, 0, 1.4);
          return Math.floor(60 * JJ + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Xn : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = nJ.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const JJ = this.parameters.rn / 2,
            ZJ = JJ,
            cJ = 1 - JJ;
          this.catchZonePosition <= ZJ ? (this.catchZonePosition = ZJ, this.catchZoneVelocity = 0) : this.catchZonePosition >= cJ && (this.catchZonePosition = cJ, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const JJ = this.parameters.rn / 2;
          return this.moverPosition >= this.catchZonePosition - JJ && this.moverPosition <= this.catchZonePosition + JJ
        }
        updateProgress(JJ) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Un * JJ : this.progress -= this.parameters.Tn * JJ, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Yn && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(JJ) {
          this.isCompleted = !0, this.resolveRequest(JJ)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              rn: this.parameters.rn,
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
        constructor(JJ, ZJ, cJ) {
          var eJ, sJ, WJ, PJ, xJ;
          this.resolveRequest = ZJ, this.tearDownNotification = cJ, this.startTime = void 0, this.speed = void 0, this.ZW = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const FJ = JJ;
          this.parameters = {
            ...FJ,
            speed: null !== (eJ = FJ.speed) && void 0 !== eJ ? eJ : .5,
            ZW: nJ.e.clamp(FJ.ZW, .05, 1),
            label: null !== (sJ = FJ.label) && void 0 !== sJ ? sJ : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (WJ = FJ.icon) && void 0 !== WJ ? WJ : null,
            scale: null !== (PJ = FJ.scale) && void 0 !== PJ ? PJ : 1,
            rotation: null !== (xJ = FJ.rotation) && void 0 !== xJ ? xJ : 0
          }, this.speed = this.parameters.speed, this.ZW = this.parameters.ZW, this.startTime = Date.now()
        }
        handleMouseInput(JJ) {
          if (JJ) {
            this.updateMarkerPosition();
            const JJ = Math.abs(this.markerPosition - .5) <= this.ZW / 2;
            this.complete(JJ)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const JJ = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = JJ <= .5 ? 2 * JJ : 2 - 2 * JJ
        }
        complete(JJ) {
          this.isCompleted = !0, this.resolveRequest(JJ)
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
        constructor(JJ, ZJ, cJ) {
          this.resolveRequest = ZJ, this.tearDownNotification = cJ, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = JJ, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(JJ) {
          if (!JJ || this.isCompleted) return;
          const ZJ = this.getOuterCircleProgress();
          if (ZJ <= this.parameters.nW && ZJ >= -this.parameters.nW) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.eW) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, WJ.G)(this.parameters.WW) && this.misses > this.parameters.WW ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.nW && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.sW
        }
        complete(JJ) {
          this.isCompleted = !0, this.resolveRequest(JJ)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              eW: this.parameters.eW,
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

    function qJ() {
      (0, iJ.h)(PJ.z.Qte, gJ ? PJ.z.Qte : 0), gJ ? sJ.j.ph("qteStateUpdated", gJ.getState()) : sJ.j.ph("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class jJ {
      constructor(JJ, ZJ) {
        this.resultPromise = JJ, this.tearDownQTE = ZJ
      }
      static create(JJ, ZJ, cJ) {
        const eJ = Promise.race([JJ, ZJ]);
        return new jJ(eJ, cJ)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class IJ {
      static queueQTE(JJ, ZJ, cJ) {
        let eJ, sJ;
        const nJ = new Promise((JJ => {
            eJ = JJ
          })),
          WJ = new Promise((JJ => {
            sJ = () => {
              JJ("qteTornDown")
            }
          })),
          PJ = Promise.race([nJ, WJ]).then((() => {})),
          xJ = new hJ(JJ, ZJ, cJ, sJ, PJ, eJ);
        return tJ.set(JJ, xJ), CJ.enqueue(xJ), gJ || this.processNextQTE(), jJ.create(nJ, WJ, sJ)
      }
      static async processNextQTE() {
        if (gJ || CJ.Yh()) return void(CJ.Yh() && gJ && (gJ = null, qJ()));
        const JJ = await CJ.dequeue();
        if (!tJ.has(JJ.id)) return void await this.processNextQTE();
        tJ.delete(JJ.id);
        const ZJ = new RJ(JJ.id, JJ.type, JJ.parameters, JJ.resolveRequest, JJ.onDonePromise, JJ.tearDownNotification);
        gJ = ZJ, qJ();
        try {
          await ZJ.waitUntilDone()
        } catch (cJ) {
          console.error("Error while waiting for QTE to resolve:", cJ.stack)
        }
        gJ === ZJ && (gJ.cleanup(), gJ = null, qJ()), await this.processNextQTE()
      }
      static cancelQTE(JJ) {
        if (gJ && gJ.id === JJ) return gJ.tearDown(), gJ = null, qJ(), void this.processNextQTE();
        const ZJ = tJ.get(JJ);
        ZJ && (tJ.delete(JJ), ZJ.tearDownNotification())
      }
      static getCurrentState() {
        return gJ ? gJ.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        gJ && (gJ.tearDown(), gJ = null), tJ.forEach(((JJ, ZJ) => {
          this.cancelQTE(ZJ)
        })), CJ.emptyQueue(), tJ.clear(), qJ()
      }
    }
  },
  5671: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => vJ,
      D: () => qJ,
      F: () => WJ,
      I: () => PJ,
      J: () => EJ,
      d: () => bJ,
      h: () => IJ,
      j: () => QJ,
      k: () => zJ,
      o: () => pJ,
      q: () => LJ,
      s: () => jJ,
      u: () => wJ,
      y: () => HJ,
      z: () => aJ
    });
    var eJ = cJ(5674);
    const sJ = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let nJ = sJ;

    function WJ(JJ) {
      nJ = null !== JJ && void 0 !== JJ ? JJ : sJ
    }

    function PJ() {
      return nJ
    }
    const xJ = new Set,
      FJ = new Set;
    let iJ = -1;
    const hJ = new Set,
      SJ = new Set;
    let RJ = 0,
      CJ = 0;
    const tJ = new Set,
      gJ = new Set;

    function pJ(JJ) {
      return xJ.add(JJ), () => {
        xJ.delete(JJ)
      }
    }

    function qJ(JJ, ZJ) {
      for (const eJ of xJ) try {
        eJ(JJ)
      } catch (cJ) {
        ZJ(cJ)
      }
    }

    function jJ(JJ) {
      return FJ.add(JJ), () => {
        FJ.delete(JJ)
      }
    }

    function IJ(JJ, ZJ) {
      const cJ = iJ < 0 ? 0 : JJ - iJ;
      iJ = JJ;
      for (const sJ of FJ) try {
        sJ(cJ)
      } catch (eJ) {
        ZJ(eJ)
      }
    }

    function wJ(JJ) {
      return hJ.add(JJ), () => {
        hJ.delete(JJ)
      }
    }

    function LJ(JJ) {
      return SJ.add(JJ), () => {
        SJ.delete(JJ)
      }
    }
    let AJ = 0;

    function bJ(JJ) {
      AJ += JJ
    }

    function EJ() {
      const JJ = AJ;
      return AJ = 0, JJ
    }

    function HJ(JJ) {
      return tJ.add(JJ), () => {
        tJ.delete(JJ)
      }
    }

    function aJ(JJ) {
      return gJ.add(JJ), () => {
        gJ.delete(JJ)
      }
    }

    function vJ() {
      RJ = 0, CJ = 0, iJ = -1
    }

    function zJ(JJ, ZJ) {
      if ("paced" === JJ) return CJ += ZJ, null;
      if ("drawn" !== JJ && "skipped" !== JJ) return null;
      const cJ = ZJ + CJ;
      return CJ = 0, cJ
    }

    function QJ(JJ, ZJ, cJ, sJ) {
      const nJ = (0, eJ.h)(ZJ),
        WJ = JJ > 0 ? performance.now() : 0;
      for (let eJ = 0; eJ < JJ; eJ++)
        for (const JJ of tJ) try {
          JJ()
        } catch (PJ) {
          sJ(PJ)
        }
      if (JJ > 0 && bJ(performance.now() - WJ), null !== cJ) {
        for (const JJ of hJ) try {
          JJ(cJ)
        } catch (PJ) {
          sJ(PJ)
        }
        RJ += cJ
      }
      if ("drawn" === ZJ) {
        const JJ = RJ;
        RJ = 0;
        for (const ZJ of SJ) try {
          ZJ(JJ)
        } catch (PJ) {
          sJ(PJ)
        }
      }
      for (const eJ of gJ) try {
        eJ(JJ, nJ)
      } catch (PJ) {
        sJ(PJ)
      }
    }
  },
  5687: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ,
      d: () => nJ,
      h: () => PJ
    });
    var eJ = cJ(3445),
      sJ = cJ(5692);

    function nJ(JJ) {
      let {
        action: ZJ,
        flags: cJ
      } = JJ;
      return "mid-fire" === ZJ && 0 !== (cJ & eJ.b.AltLeftClick)
    }
    const WJ = new Set;

    function PJ(JJ) {
      return WJ.add(JJ), () => {
        WJ.delete(JJ)
      }
    }

    function xJ(JJ) {
      const ZJ = sJ.b[255 & JJ];
      if (void 0 === ZJ) return;
      const cJ = JJ >>> 8 & 255,
        nJ = {
          action: ZJ,
          down: 0 !== (cJ & eJ.b.Down),
          flags: cJ,
          press: JJ >>> 16
        };
      for (const eJ of WJ) eJ(nJ)
    }
  },
  5692: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ,
      i: () => WJ,
      k: () => eJ,
      m: () => PJ
    });
    const eJ = {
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
      sJ = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      nJ = {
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
      WJ = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      PJ = [16]
  },
  5695: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      f: () => WJ,
      h: () => FJ
    });
    var eJ = cJ(3445),
      sJ = cJ(3452);
    const nJ = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function WJ(JJ) {
      return JJ instanceof HTMLElement && (!!(JJ.isContentEditable || JJ instanceof HTMLTextAreaElement || JJ instanceof HTMLSelectElement) || JJ instanceof HTMLInputElement && !nJ.has(JJ.type))
    }

    function PJ(JJ) {
      let ZJ = null;
      const cJ = cJ => {
          const sJ = WJ(cJ);
          sJ !== ZJ && (ZJ = sJ, JJ(eJ.i.UiCapture, eJ.z.Keyboard, 0, 0, sJ ? eJ.z.Keyboard : 0))
        },
        sJ = JJ => {
          cJ(JJ.target)
        },
        nJ = JJ => {
          cJ(JJ.relatedTarget)
        },
        PJ = () => {
          cJ(document.activeElement)
        },
        xJ = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", sJ, xJ), document.addEventListener("focusout", nJ, xJ), document.addEventListener("keydown", PJ, xJ), cJ(document.activeElement), () => {
        document.removeEventListener("focusin", sJ, xJ), document.removeEventListener("focusout", nJ, xJ), document.removeEventListener("keydown", PJ, xJ)
      }
    }
    const xJ = new Map;

    function FJ(JJ, ZJ) {
      var cJ;
      let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      xJ.set(eJ, (null !== (cJ = xJ.get(eJ)) && void 0 !== cJ ? cJ : 0) & ~JJ | ZJ & JJ);
      let nJ = 0;
      for (const sJ of xJ.values()) nJ |= sJ;
      return (0, sJ.C)(JJ, nJ & JJ)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);