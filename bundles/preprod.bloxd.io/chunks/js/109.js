export const id = 109;
export const ids = [109];
export const modules = {
  6055: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => DF,
      f: () => yF
    });
    var HF = pF(1505),
      oF = pF(23);
    var vF = pF(362);
    var WF = pF(654);
    var tF = pF(3518),
      KF = pF(6058),
      zF = pF(6076),
      CF = pF(6085);
    class qF {
      constructor(FF, jF, pF, HF, oF, vF) {
        this.id = FF, this.type = jF, this.parameters = pF, this.tearDownNotification = HF, this.onDonePromise = oF, this.resolveRequest = vF
      }
    }
    const gF = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class iF {
      constructor(FF, jF, pF, HF, oF, vF) {
        this.id = FF, this.type = jF, this.parameters = pF, this.resolveRequest = HF, this.onDonePromise = oF, this.tearDownNotification = vF, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const WF = yF[jF];
        if (!WF) throw console.error(`No QTE implementation registered for type: ${jF}`), new Error(`No QTE implementation registered for type: ${jF}`);
        this.implementation = new WF(pF, (FF => {
          this.isCompleted = !0, this.resolveRequest(FF)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = oF.l.subscribe("QTEMouseState", (FF => {
          let {
            isDown: jF
          } = FF;
          this.isCompleted || this.implementation.handleMouseInput(jF)
        })), this.stopInputActions = (0, zF.g)((FF => {
          this.isCompleted || !gF.has(FF.action) && !(0, zF.c)(FF) || this.implementation.handleMouseInput(FF.down)
        })), this.tickSub = oF.l.subscribe("noaTick", (FF => {
          if (this.isCompleted) return;
          const jF = FF / 1e3;
          this.implementation.handleTick(jF)
        })), this.stopShellTicks = (0, KF.x)((() => {
          this.isCompleted || this.implementation.handleTick(tF.n / 1e3)
        }))
      }
      cleanup() {
        var FF, jF;
        this.mouseSub && (oF.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (FF = this.stopInputActions) || void 0 === FF || FF.call(this), this.stopInputActions = null, null === (jF = this.stopShellTicks) || void 0 === jF || jF.call(this), this.stopShellTicks = null, this.tickSub && (oF.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const lF = new HF.d,
      sF = new Map;
    let ZF = null;
    const yF = {
      progressBar: class {
        constructor(FF, jF, pF) {
          var HF, oF, vF, WF;
          this.resolveRequest = jF, this.tearDownNotification = pF, this.progress = 0, this.yH = void 0, this.JH = void 0, this.RH = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const tF = FF;
          this.yH = null !== (HF = tF.yH) && void 0 !== HF ? HF : .075, this.JH = null !== (oF = tF.JH) && void 0 !== oF ? oF : 1, this.progress = null !== (vF = tF.ZH) && void 0 !== vF ? vF : 30, this.RH = null !== (WF = tF.RH) && void 0 !== WF && WF, this.parameters = tF
        }
        handleMouseInput(FF) {
          FF && !this.isCompleted && (this.clickCount++, this.progress += this.JH, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.yH, this.RH && this.progress <= 0) this.complete(!1);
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
        constructor(FF, jF, pF) {
          var HF;
          this.resolveRequest = jF, this.tearDownNotification = pF, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = FF, this.timeWindowMs = null !== (HF = this.parameters.bH) && void 0 !== HF ? HF : 3e3, this.startTime = Date.now()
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
            jF = Math.max(0, this.timeWindowMs - FF);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: jF,
              bH: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(FF, jF, pF) {
          var HF;
          this.resolveRequest = jF, this.tearDownNotification = pF, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const oF = FF;
          this.parameters = {
            ...oF,
            QH: vF.c.clamp(oF.QH, .05, 1)
          }, this.progress = null !== (HF = oF.ZH) && void 0 !== HF ? HF : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += FF * this.parameters.mH * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const FF = vF.c.clamp(1 - .7 * this.parameters.IH, 0, 1.4);
          return Math.floor(60 * FF + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.TH : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = vF.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const FF = this.parameters.QH / 2,
            jF = FF,
            pF = 1 - FF;
          this.catchZonePosition <= jF ? (this.catchZonePosition = jF, this.catchZoneVelocity = 0) : this.catchZonePosition >= pF && (this.catchZonePosition = pF, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const FF = this.parameters.QH / 2;
          return this.moverPosition >= this.catchZonePosition - FF && this.moverPosition <= this.catchZonePosition + FF
        }
        updateProgress(FF) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.xH * FF : this.progress -= this.parameters.fH * FF, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.RH && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              QH: this.parameters.QH,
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
        constructor(FF, jF, pF) {
          var HF, oF, WF, tF, KF;
          this.resolveRequest = jF, this.tearDownNotification = pF, this.startTime = void 0, this.speed = void 0, this.VH = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const zF = FF;
          this.parameters = {
            ...zF,
            speed: null !== (HF = zF.speed) && void 0 !== HF ? HF : .5,
            VH: vF.c.clamp(zF.VH, .05, 1),
            label: null !== (oF = zF.label) && void 0 !== oF ? oF : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (WF = zF.icon) && void 0 !== WF ? WF : null,
            scale: null !== (tF = zF.scale) && void 0 !== tF ? tF : 1,
            rotation: null !== (KF = zF.rotation) && void 0 !== KF ? KF : 0
          }, this.speed = this.parameters.speed, this.VH = this.parameters.VH, this.startTime = Date.now()
        }
        handleMouseInput(FF) {
          if (FF) {
            this.updateMarkerPosition();
            const FF = Math.abs(this.markerPosition - .5) <= this.VH / 2;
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
        constructor(FF, jF, pF) {
          this.resolveRequest = jF, this.tearDownNotification = pF, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = FF, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(FF) {
          if (!FF || this.isCompleted) return;
          const jF = this.getOuterCircleProgress();
          if (jF <= this.parameters.BH && jF >= -this.parameters.BH) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.dH) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, WF.P)(this.parameters.AH) && this.misses > this.parameters.AH ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.BH && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.nH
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
              dH: this.parameters.dH,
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

    function JF() {
      (0, CF.j)(tF.u.Qte, ZF ? tF.u.Qte : 0), ZF ? oF.l.Hq("qteStateUpdated", ZF.getState()) : oF.l.Hq("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class RF {
      constructor(FF, jF) {
        this.resultPromise = FF, this.tearDownQTE = jF
      }
      static create(FF, jF, pF) {
        const HF = Promise.race([FF, jF]);
        return new RF(HF, pF)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class DF {
      static queueQTE(FF, jF, pF) {
        let HF, oF;
        const vF = new Promise((FF => {
            HF = FF
          })),
          WF = new Promise((FF => {
            oF = () => {
              FF("qteTornDown")
            }
          })),
          tF = Promise.race([vF, WF]).then((() => {})),
          KF = new qF(FF, jF, pF, oF, tF, HF);
        return sF.set(FF, KF), lF.enqueue(KF), ZF || this.processNextQTE(), RF.create(vF, WF, oF)
      }
      static async processNextQTE() {
        if (ZF || lF.hq()) return void(lF.hq() && ZF && (ZF = null, JF()));
        const FF = await lF.dequeue();
        if (!sF.has(FF.id)) return void await this.processNextQTE();
        sF.delete(FF.id);
        const jF = new iF(FF.id, FF.type, FF.parameters, FF.resolveRequest, FF.onDonePromise, FF.tearDownNotification);
        ZF = jF, JF();
        try {
          await jF.waitUntilDone()
        } catch (pF) {
          console.error("Error while waiting for QTE to resolve:", pF.stack)
        }
        ZF === jF && (ZF.cleanup(), ZF = null, JF()), await this.processNextQTE()
      }
      static cancelQTE(FF) {
        if (ZF && ZF.id === FF) return ZF.tearDown(), ZF = null, JF(), void this.processNextQTE();
        const jF = sF.get(FF);
        jF && (sF.delete(FF), jF.tearDownNotification())
      }
      static getCurrentState() {
        return ZF ? ZF.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        ZF && (ZF.tearDown(), ZF = null), sF.forEach(((FF, jF) => {
          this.cancelQTE(jF)
        })), lF.emptyQueue(), sF.clear(), JF()
      }
    }
  },
  6058: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => IF,
      E: () => JF,
      G: () => WF,
      H: () => tF,
      J: () => XF,
      e: () => YF,
      h: () => DF,
      i: () => TF,
      m: () => MF,
      q: () => yF,
      r: () => bF,
      t: () => RF,
      v: () => hF,
      x: () => QF,
      z: () => mF
    });
    var HF = pF(6062);
    const oF = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let vF = oF;

    function WF(FF) {
      vF = null !== FF && void 0 !== FF ? FF : oF
    }

    function tF() {
      return vF
    }
    const KF = new Set,
      zF = new Set;
    let CF = -1;
    const qF = new Set,
      gF = new Set;
    let iF = 0,
      lF = 0;
    const sF = new Set,
      ZF = new Set;

    function yF(FF) {
      return KF.add(FF), () => {
        KF.delete(FF)
      }
    }

    function JF(FF, jF) {
      for (const HF of KF) try {
        HF(FF)
      } catch (pF) {
        jF(pF)
      }
    }

    function RF(FF) {
      return zF.add(FF), () => {
        zF.delete(FF)
      }
    }

    function DF(FF, jF) {
      const pF = CF < 0 ? 0 : FF - CF;
      CF = FF;
      for (const oF of zF) try {
        oF(pF)
      } catch (HF) {
        jF(HF)
      }
    }

    function hF(FF) {
      return qF.add(FF), () => {
        qF.delete(FF)
      }
    }

    function bF(FF) {
      return gF.add(FF), () => {
        gF.delete(FF)
      }
    }
    let OF = 0;

    function YF(FF) {
      OF += FF
    }

    function XF() {
      const FF = OF;
      return OF = 0, FF
    }

    function QF(FF) {
      return sF.add(FF), () => {
        sF.delete(FF)
      }
    }

    function mF(FF) {
      return ZF.add(FF), () => {
        ZF.delete(FF)
      }
    }

    function IF() {
      iF = 0, lF = 0, CF = -1
    }

    function MF(FF, jF) {
      if ("paced" === FF) return lF += jF, null;
      if ("drawn" !== FF && "skipped" !== FF) return null;
      const pF = jF + lF;
      return lF = 0, pF
    }

    function TF(FF, jF, pF, oF) {
      const vF = (0, HF.j)(jF),
        WF = FF > 0 ? performance.now() : 0;
      for (let HF = 0; HF < FF; HF++)
        for (const FF of sF) try {
          FF()
        } catch (tF) {
          oF(tF)
        }
      if (FF > 0 && YF(performance.now() - WF), null !== pF) {
        for (const FF of qF) try {
          FF(pF)
        } catch (tF) {
          oF(tF)
        }
        iF += pF
      }
      if ("drawn" === jF) {
        const FF = iF;
        iF = 0;
        for (const jF of gF) try {
          jF(FF)
        } catch (tF) {
          oF(tF)
        }
      }
      for (const HF of ZF) try {
        HF(FF, vF)
      } catch (tF) {
        oF(tF)
      }
    }
  },
  6076: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => KF,
      c: () => vF,
      g: () => tF
    });
    var HF = pF(3518),
      oF = pF(6079);

    function vF(FF) {
      let {
        action: jF,
        flags: pF
      } = FF;
      return "mid-fire" === jF && 0 !== (pF & HF.c.AltLeftClick)
    }
    const WF = new Set;

    function tF(FF) {
      return WF.add(FF), () => {
        WF.delete(FF)
      }
    }

    function KF(FF) {
      const jF = oF.c[255 & FF];
      if (void 0 === jF) return;
      const pF = FF >>> 8 & 255,
        vF = {
          action: jF,
          down: 0 !== (pF & HF.c.Down),
          flags: pF,
          press: FF >>> 16
        };
      for (const HF of WF) HF(vF)
    }
  },
  6079: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      d: () => vF,
      h: () => WF,
      i: () => HF,
      k: () => tF
    });
    const HF = {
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
      oF = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      vF = {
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
      WF = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      tF = [16]
  },
  6085: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      i: () => WF,
      j: () => zF
    });
    var HF = pF(3518),
      oF = pF(3524);
    const vF = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function WF(FF) {
      return FF instanceof HTMLElement && (!!(FF.isContentEditable || FF instanceof HTMLTextAreaElement || FF instanceof HTMLSelectElement) || FF instanceof HTMLInputElement && !vF.has(FF.type))
    }

    function tF(FF) {
      let jF = null;
      const pF = pF => {
          const oF = WF(pF);
          oF !== jF && (jF = oF, FF(HF.g.UiCapture, HF.u.Keyboard, 0, 0, oF ? HF.u.Keyboard : 0))
        },
        oF = FF => {
          pF(FF.target)
        },
        vF = FF => {
          pF(FF.relatedTarget)
        },
        tF = () => {
          pF(document.activeElement)
        },
        KF = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", oF, KF), document.addEventListener("focusout", vF, KF), document.addEventListener("keydown", tF, KF), pF(document.activeElement), () => {
        document.removeEventListener("focusin", oF, KF), document.removeEventListener("focusout", vF, KF), document.removeEventListener("keydown", tF, KF)
      }
    }
    const KF = new Map;

    function zF(FF, jF) {
      var pF;
      let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      KF.set(HF, (null !== (pF = KF.get(HF)) && void 0 !== pF ? pF : 0) & ~FF | jF & FF);
      let vF = 0;
      for (const oF of KF.values()) vF |= oF;
      return (0, oF.C)(FF, vF & FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);