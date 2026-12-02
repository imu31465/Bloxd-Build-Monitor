export const id = 109;
export const ids = [109];
export const modules = {
  6210: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => YV,
      g: () => nV
    });
    var tV = PV(1549),
      pV = PV(32);
    var fV = PV(411);
    var IV = PV(674);
    var SV = PV(3698),
      gV = PV(6217),
      jV = PV(6242),
      ZV = PV(6255);
    class cV {
      constructor(VV, XV, PV, tV, pV, fV) {
        this.id = VV, this.type = XV, this.parameters = PV, this.tearDownNotification = tV, this.onDonePromise = pV, this.resolveRequest = fV
      }
    }
    const bV = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class kV {
      constructor(VV, XV, PV, tV, pV, fV) {
        this.id = VV, this.type = XV, this.parameters = PV, this.resolveRequest = tV, this.onDonePromise = pV, this.tearDownNotification = fV, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const IV = nV[XV];
        if (!IV) throw console.error(`No QTE implementation registered for type: ${XV}`), new Error(`No QTE implementation registered for type: ${XV}`);
        this.implementation = new IV(PV, (VV => {
          this.isCompleted = !0, this.resolveRequest(VV)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = pV.j.subscribe("QTEMouseState", (VV => {
          let {
            isDown: XV
          } = VV;
          this.isCompleted || this.implementation.handleMouseInput(XV)
        })), this.stopInputActions = (0, jV.j)((VV => {
          this.isCompleted || !bV.has(VV.action) && !(0, jV.h)(VV) || this.implementation.handleMouseInput(VV.down)
        })), this.tickSub = pV.j.subscribe("noaTick", (VV => {
          if (this.isCompleted) return;
          const XV = VV / 1e3;
          this.implementation.handleTick(XV)
        })), this.stopShellTicks = (0, gV.x)((() => {
          this.isCompleted || this.implementation.handleTick(SV.s / 1e3)
        }))
      }
      cleanup() {
        var VV, XV;
        this.mouseSub && (pV.j.unsubscribe(this.mouseSub), this.mouseSub = null), null === (VV = this.stopInputActions) || void 0 === VV || VV.call(this), this.stopInputActions = null, null === (XV = this.stopShellTicks) || void 0 === XV || XV.call(this), this.stopShellTicks = null, this.tickSub && (pV.j.unsubscribe(this.tickSub), this.tickSub = null)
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
    const LV = new tV.b,
      TV = new Map;
    let wV = null;
    const nV = {
      progressBar: class {
        constructor(VV, XV, PV) {
          var tV, pV, fV, IV;
          this.resolveRequest = XV, this.tearDownNotification = PV, this.progress = 0, this.nt = void 0, this.et = void 0, this.st = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const SV = VV;
          this.nt = null !== (tV = SV.nt) && void 0 !== tV ? tV : .075, this.et = null !== (pV = SV.et) && void 0 !== pV ? pV : 1, this.progress = null !== (fV = SV.wt) && void 0 !== fV ? fV : 30, this.st = null !== (IV = SV.st) && void 0 !== IV && IV, this.parameters = SV
        }
        handleMouseInput(VV) {
          VV && !this.isCompleted && (this.clickCount++, this.progress += this.et, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.nt, this.st && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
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
        constructor(VV, XV, PV) {
          var tV;
          this.resolveRequest = XV, this.tearDownNotification = PV, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = VV, this.timeWindowMs = null !== (tV = this.parameters.Ct) && void 0 !== tV ? tV : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(VV) {
          if (!VV || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
        }
        getState() {
          const VV = Date.now() - this.startTime,
            XV = Math.max(0, this.timeWindowMs - VV);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: XV,
              Ct: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(VV, XV, PV) {
          var tV;
          this.resolveRequest = XV, this.tearDownNotification = PV, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const pV = VV;
          this.parameters = {
            ...pV,
            Ft: fV.e.clamp(pV.Ft, .05, 1)
          }, this.progress = null !== (tV = pV.wt) && void 0 !== tV ? tV : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(VV) {
          this.isMouseDown = VV
        }
        handleTick(VV) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(VV))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const VV = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += VV * this.parameters.Kt * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const VV = fV.e.clamp(1 - .7 * this.parameters.rt, 0, 1.4);
          return Math.floor(60 * VV + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Wt : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = fV.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const VV = this.parameters.Ft / 2,
            XV = VV,
            PV = 1 - VV;
          this.catchZonePosition <= XV ? (this.catchZonePosition = XV, this.catchZoneVelocity = 0) : this.catchZonePosition >= PV && (this.catchZonePosition = PV, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const VV = this.parameters.Ft / 2;
          return this.moverPosition >= this.catchZonePosition - VV && this.moverPosition <= this.catchZonePosition + VV
        }
        updateProgress(VV) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.dt * VV : this.progress -= this.parameters.zt * VV, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.st && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Ft: this.parameters.Ft,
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
        constructor(VV, XV, PV) {
          var tV, pV, IV, SV, gV;
          this.resolveRequest = XV, this.tearDownNotification = PV, this.startTime = void 0, this.speed = void 0, this.vt = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const jV = VV;
          this.parameters = {
            ...jV,
            speed: null !== (tV = jV.speed) && void 0 !== tV ? tV : .5,
            vt: fV.e.clamp(jV.vt, .05, 1),
            label: null !== (pV = jV.label) && void 0 !== pV ? pV : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (IV = jV.icon) && void 0 !== IV ? IV : null,
            scale: null !== (SV = jV.scale) && void 0 !== SV ? SV : 1,
            rotation: null !== (gV = jV.rotation) && void 0 !== gV ? gV : 0
          }, this.speed = this.parameters.speed, this.vt = this.parameters.vt, this.startTime = Date.now()
        }
        handleMouseInput(VV) {
          if (VV) {
            this.updateMarkerPosition();
            const VV = Math.abs(this.markerPosition - .5) <= this.vt / 2;
            this.complete(VV)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const VV = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = VV <= .5 ? 2 * VV : 2 - 2 * VV
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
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
        constructor(VV, XV, PV) {
          this.resolveRequest = XV, this.tearDownNotification = PV, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = VV, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(VV) {
          if (!VV || this.isCompleted) return;
          const XV = this.getOuterCircleProgress();
          if (XV <= this.parameters.ot && XV >= -this.parameters.ot) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Bt) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, IV.K)(this.parameters.ht) && this.misses > this.parameters.ht ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.ot && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Qt
        }
        complete(VV) {
          this.isCompleted = !0, this.resolveRequest(VV)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Bt: this.parameters.Bt,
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

    function eV() {
      (0, ZV.i)(SV.u.Qte, wV ? SV.u.Qte : 0), wV ? pV.j.mZ("qteStateUpdated", wV.getState()) : pV.j.mZ("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class sV {
      constructor(VV, XV) {
        this.resultPromise = VV, this.tearDownQTE = XV
      }
      static create(VV, XV, PV) {
        const tV = Promise.race([VV, XV]);
        return new sV(tV, PV)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class YV {
      static queueQTE(VV, XV, PV) {
        let tV, pV;
        const fV = new Promise((VV => {
            tV = VV
          })),
          IV = new Promise((VV => {
            pV = () => {
              VV("qteTornDown")
            }
          })),
          SV = Promise.race([fV, IV]).then((() => {})),
          gV = new cV(VV, XV, PV, pV, SV, tV);
        return TV.set(VV, gV), LV.enqueue(gV), wV || this.processNextQTE(), sV.create(fV, IV, pV)
      }
      static async processNextQTE() {
        if (wV || LV.Yc()) return void(LV.Yc() && wV && (wV = null, eV()));
        const VV = await LV.dequeue();
        if (!TV.has(VV.id)) return void await this.processNextQTE();
        TV.delete(VV.id);
        const XV = new kV(VV.id, VV.type, VV.parameters, VV.resolveRequest, VV.onDonePromise, VV.tearDownNotification);
        wV = XV, eV();
        try {
          await XV.waitUntilDone()
        } catch (PV) {
          console.error("Error while waiting for QTE to resolve:", PV.stack)
        }
        wV === XV && (wV.cleanup(), wV = null, eV()), await this.processNextQTE()
      }
      static cancelQTE(VV) {
        if (wV && wV.id === VV) return wV.tearDown(), wV = null, eV(), void this.processNextQTE();
        const XV = TV.get(VV);
        XV && (TV.delete(VV), XV.tearDownNotification())
      }
      static getCurrentState() {
        return wV ? wV.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        wV && (wV.tearDown(), wV = null), TV.forEach(((VV, XV) => {
          this.cancelQTE(XV)
        })), LV.emptyQueue(), TV.clear(), eV()
      }
    }
  },
  6217: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => rV,
      E: () => eV,
      F: () => IV,
      I: () => SV,
      K: () => OV,
      b: () => EV,
      d: () => YV,
      f: () => dV,
      j: () => WV,
      l: () => nV,
      p: () => CV,
      t: () => sV,
      w: () => UV,
      x: () => FV,
      y: () => KV
    });
    var tV = PV(6225);
    const pV = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let fV = pV;

    function IV(VV) {
      fV = null !== VV && void 0 !== VV ? VV : pV
    }

    function SV() {
      return fV
    }
    const gV = new Set,
      jV = new Set;
    let ZV = -1;
    const cV = new Set,
      bV = new Set;
    let kV = 0,
      LV = 0;
    const TV = new Set,
      wV = new Set;

    function nV(VV) {
      return gV.add(VV), () => {
        gV.delete(VV)
      }
    }

    function eV(VV, XV) {
      for (const tV of gV) try {
        tV(VV)
      } catch (PV) {
        XV(PV)
      }
    }

    function sV(VV) {
      return jV.add(VV), () => {
        jV.delete(VV)
      }
    }

    function YV(VV, XV) {
      const PV = ZV < 0 ? 0 : VV - ZV;
      ZV = VV;
      for (const pV of jV) try {
        pV(PV)
      } catch (tV) {
        XV(tV)
      }
    }

    function UV(VV) {
      return cV.add(VV), () => {
        cV.delete(VV)
      }
    }

    function CV(VV) {
      return bV.add(VV), () => {
        bV.delete(VV)
      }
    }
    let lV = 0;

    function EV(VV) {
      lV += VV
    }

    function OV() {
      const VV = lV;
      return lV = 0, VV
    }

    function FV(VV) {
      return TV.add(VV), () => {
        TV.delete(VV)
      }
    }

    function KV(VV) {
      return wV.add(VV), () => {
        wV.delete(VV)
      }
    }

    function rV() {
      kV = 0, LV = 0, ZV = -1
    }

    function WV(VV, XV) {
      if ("paced" === VV) return LV += XV, null;
      if ("drawn" !== VV && "skipped" !== VV) return null;
      const PV = XV + LV;
      return LV = 0, PV
    }

    function dV(VV, XV, PV, pV) {
      const fV = (0, tV.h)(XV),
        IV = VV > 0 ? performance.now() : 0;
      for (let tV = 0; tV < VV; tV++)
        for (const VV of TV) try {
          VV()
        } catch (SV) {
          pV(SV)
        }
      if (VV > 0 && EV(performance.now() - IV), null !== PV) {
        for (const VV of cV) try {
          VV(PV)
        } catch (SV) {
          pV(SV)
        }
        kV += PV
      }
      if ("drawn" === XV) {
        const VV = kV;
        kV = 0;
        for (const XV of bV) try {
          XV(VV)
        } catch (SV) {
          pV(SV)
        }
      }
      for (const tV of wV) try {
        tV(VV, fV)
      } catch (SV) {
        pV(SV)
      }
    }
  },
  6242: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV,
      h: () => fV,
      j: () => SV
    });
    var tV = PV(3698),
      pV = PV(6251);

    function fV(VV) {
      let {
        action: XV,
        flags: PV
      } = VV;
      return "mid-fire" === XV && 0 !== (PV & tV.c.AltLeftClick)
    }
    const IV = new Set;

    function SV(VV) {
      return IV.add(VV), () => {
        IV.delete(VV)
      }
    }

    function gV(VV) {
      const XV = pV.d[255 & VV];
      if (void 0 === XV) return;
      const PV = VV >>> 8 & 255,
        fV = {
          action: XV,
          down: 0 !== (PV & tV.c.Down),
          flags: PV,
          press: VV >>> 16
        };
      for (const tV of IV) tV(fV)
    }
  },
  6251: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV,
      e: () => fV,
      f: () => IV,
      h: () => tV,
      l: () => SV
    });
    const tV = {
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
      pV = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      fV = {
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
      IV = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      SV = [16]
  },
  6255: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      h: () => IV,
      i: () => jV
    });
    var tV = PV(3698),
      pV = PV(3707);
    const fV = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function IV(VV) {
      return VV instanceof HTMLElement && (!!(VV.isContentEditable || VV instanceof HTMLTextAreaElement || VV instanceof HTMLSelectElement) || VV instanceof HTMLInputElement && !fV.has(VV.type))
    }

    function SV(VV) {
      let XV = null;
      const PV = PV => {
          const pV = IV(PV);
          pV !== XV && (XV = pV, VV(tV.g.UiCapture, tV.u.Keyboard, 0, 0, pV ? tV.u.Keyboard : 0))
        },
        pV = VV => {
          PV(VV.target)
        },
        fV = VV => {
          PV(VV.relatedTarget)
        },
        SV = () => {
          PV(document.activeElement)
        },
        gV = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", pV, gV), document.addEventListener("focusout", fV, gV), document.addEventListener("keydown", SV, gV), PV(document.activeElement), () => {
        document.removeEventListener("focusin", pV, gV), document.removeEventListener("focusout", fV, gV), document.removeEventListener("keydown", SV, gV)
      }
    }
    const gV = new Map;

    function jV(VV, XV) {
      var PV;
      let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      gV.set(tV, (null !== (PV = gV.get(tV)) && void 0 !== PV ? PV : 0) & ~VV | XV & VV);
      let fV = 0;
      for (const pV of gV.values()) fV |= pV;
      return (0, pV.E)(VV, fV & VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);