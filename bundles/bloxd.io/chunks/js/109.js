export const id = 109;
export const ids = [109];
export const modules = {
  5928: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Se,
      h: () => Re
    });
    var Be = Pe(1534),
      fe = Pe(26);
    var Ee = Pe(349);
    var Ne = Pe(666);
    var Qe = Pe(3501),
      Fe = Pe(5934),
      ge = Pe(5951),
      Ue = Pe(5964);
    class Ke {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        this.id = ee, this.type = Me, this.parameters = Pe, this.tearDownNotification = Be, this.onDonePromise = fe, this.resolveRequest = Ee
      }
    }
    const ke = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class ie {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        this.id = ee, this.type = Me, this.parameters = Pe, this.resolveRequest = Be, this.onDonePromise = fe, this.tearDownNotification = Ee, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Ne = Re[Me];
        if (!Ne) throw console.error(`No QTE implementation registered for type: ${Me}`), new Error(`No QTE implementation registered for type: ${Me}`);
        this.implementation = new Ne(Pe, (ee => {
          this.isCompleted = !0, this.resolveRequest(ee)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = fe.i.subscribe("QTEMouseState", (ee => {
          let {
            isDown: Me
          } = ee;
          this.isCompleted || this.implementation.handleMouseInput(Me)
        })), this.stopInputActions = (0, ge.k)((ee => {
          this.isCompleted || !ke.has(ee.action) && !(0, ge.i)(ee) || this.implementation.handleMouseInput(ee.down)
        })), this.tickSub = fe.i.subscribe("noaTick", (ee => {
          if (this.isCompleted) return;
          const Me = ee / 1e3;
          this.implementation.handleTick(Me)
        })), this.stopShellTicks = (0, Fe.r)((() => {
          this.isCompleted || this.implementation.handleTick(Qe.s / 1e3)
        }))
      }
      cleanup() {
        var ee, Me;
        this.mouseSub && (fe.i.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ee = this.stopInputActions) || void 0 === ee || ee.call(this), this.stopInputActions = null, null === (Me = this.stopShellTicks) || void 0 === Me || Me.call(this), this.stopShellTicks = null, this.tickSub && (fe.i.unsubscribe(this.tickSub), this.tickSub = null)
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
    const de = new Be.e,
      me = new Map;
    let Oe = null;
    const Re = {
      progressBar: class {
        constructor(ee, Me, Pe) {
          var Be, fe, Ee, Ne;
          this.resolveRequest = Me, this.tearDownNotification = Pe, this.progress = 0, this.DB = void 0, this.bB = void 0, this.vB = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Qe = ee;
          this.DB = null !== (Be = Qe.DB) && void 0 !== Be ? Be : .075, this.bB = null !== (fe = Qe.bB) && void 0 !== fe ? fe : 1, this.progress = null !== (Ee = Qe.IB) && void 0 !== Ee ? Ee : 30, this.vB = null !== (Ne = Qe.vB) && void 0 !== Ne && Ne, this.parameters = Qe
        }
        handleMouseInput(ee) {
          ee && !this.isCompleted && (this.clickCount++, this.progress += this.bB, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.DB, this.vB && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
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
        constructor(ee, Me, Pe) {
          var Be;
          this.resolveRequest = Me, this.tearDownNotification = Pe, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ee, this.timeWindowMs = null !== (Be = this.parameters.aB) && void 0 !== Be ? Be : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ee) {
          if (!ee || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
        }
        getState() {
          const ee = Date.now() - this.startTime,
            Me = Math.max(0, this.timeWindowMs - ee);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Me,
              aB: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ee, Me, Pe) {
          var Be;
          this.resolveRequest = Me, this.tearDownNotification = Pe, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const fe = ee;
          this.parameters = {
            ...fe,
            XB: Ee.b.clamp(fe.XB, .05, 1)
          }, this.progress = null !== (Be = fe.IB) && void 0 !== Be ? Be : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ee) {
          this.isMouseDown = ee
        }
        handleTick(ee) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ee))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ee = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ee * this.parameters.lB * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ee = Ee.b.clamp(1 - .7 * this.parameters.GB, 0, 1.4);
          return Math.floor(60 * ee + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.VB : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Ee.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ee = this.parameters.XB / 2,
            Me = ee,
            Pe = 1 - ee;
          this.catchZonePosition <= Me ? (this.catchZonePosition = Me, this.catchZoneVelocity = 0) : this.catchZonePosition >= Pe && (this.catchZonePosition = Pe, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ee = this.parameters.XB / 2;
          return this.moverPosition >= this.catchZonePosition - ee && this.moverPosition <= this.catchZonePosition + ee
        }
        updateProgress(ee) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.yB * ee : this.progress -= this.parameters.LB * ee, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.vB && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              XB: this.parameters.XB,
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
        constructor(ee, Me, Pe) {
          var Be, fe, Ne, Qe, Fe;
          this.resolveRequest = Me, this.tearDownNotification = Pe, this.startTime = void 0, this.speed = void 0, this.WB = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const ge = ee;
          this.parameters = {
            ...ge,
            speed: null !== (Be = ge.speed) && void 0 !== Be ? Be : .5,
            WB: Ee.b.clamp(ge.WB, .05, 1),
            label: null !== (fe = ge.label) && void 0 !== fe ? fe : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Ne = ge.icon) && void 0 !== Ne ? Ne : null,
            scale: null !== (Qe = ge.scale) && void 0 !== Qe ? Qe : 1,
            rotation: null !== (Fe = ge.rotation) && void 0 !== Fe ? Fe : 0
          }, this.speed = this.parameters.speed, this.WB = this.parameters.WB, this.startTime = Date.now()
        }
        handleMouseInput(ee) {
          if (ee) {
            this.updateMarkerPosition();
            const ee = Math.abs(this.markerPosition - .5) <= this.WB / 2;
            this.complete(ee)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ee = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ee <= .5 ? 2 * ee : 2 - 2 * ee
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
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
        constructor(ee, Me, Pe) {
          this.resolveRequest = Me, this.tearDownNotification = Pe, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ee, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ee) {
          if (!ee || this.isCompleted) return;
          const Me = this.getOuterCircleProgress();
          if (Me <= this.parameters.HB && Me >= -this.parameters.HB) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.TB) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Ne.M)(this.parameters.qB) && this.misses > this.parameters.qB ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.HB && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.xB
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              TB: this.parameters.TB,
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

    function ue() {
      (0, Ue.h)(Qe.A.Qte, Oe ? Qe.A.Qte : 0), Oe ? fe.i.cU("qteStateUpdated", Oe.getState()) : fe.i.cU("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Ze {
      constructor(ee, Me) {
        this.resultPromise = ee, this.tearDownQTE = Me
      }
      static create(ee, Me, Pe) {
        const Be = Promise.race([ee, Me]);
        return new Ze(Be, Pe)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Se {
      static queueQTE(ee, Me, Pe) {
        let Be, fe;
        const Ee = new Promise((ee => {
            Be = ee
          })),
          Ne = new Promise((ee => {
            fe = () => {
              ee("qteTornDown")
            }
          })),
          Qe = Promise.race([Ee, Ne]).then((() => {})),
          Fe = new Ke(ee, Me, Pe, fe, Qe, Be);
        return me.set(ee, Fe), de.enqueue(Fe), Oe || this.processNextQTE(), Ze.create(Ee, Ne, fe)
      }
      static async processNextQTE() {
        if (Oe || de.iK()) return void(de.iK() && Oe && (Oe = null, ue()));
        const ee = await de.dequeue();
        if (!me.has(ee.id)) return void await this.processNextQTE();
        me.delete(ee.id);
        const Me = new ie(ee.id, ee.type, ee.parameters, ee.resolveRequest, ee.onDonePromise, ee.tearDownNotification);
        Oe = Me, ue();
        try {
          await Me.waitUntilDone()
        } catch (Pe) {
          console.error("Error while waiting for QTE to resolve:", Pe.stack)
        }
        Oe === Me && (Oe.cleanup(), Oe = null, ue()), await this.processNextQTE()
      }
      static cancelQTE(ee) {
        if (Oe && Oe.id === ee) return Oe.tearDown(), Oe = null, ue(), void this.processNextQTE();
        const Me = me.get(ee);
        Me && (me.delete(ee), Me.tearDownNotification())
      }
      static getCurrentState() {
        return Oe ? Oe.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Oe && (Oe.tearDown(), Oe = null), me.forEach(((ee, Me) => {
          this.cancelQTE(Me)
        })), de.emptyQueue(), me.clear(), ue()
      }
    }
  },
  5934: (ee, Me, Pe) => {
    Pe.d(Me, {
      C: () => ue,
      D: () => Ne,
      G: () => Qe,
      K: () => ve,
      b: () => be,
      c: () => Se,
      f: () => we,
      h: () => oe,
      k: () => Re,
      l: () => Ie,
      m: () => Ze,
      o: () => re,
      r: () => ne,
      u: () => Ae,
      y: () => ae
    });
    var Be = Pe(5936);
    const fe = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Ee = fe;

    function Ne(ee) {
      Ee = null !== ee && void 0 !== ee ? ee : fe
    }

    function Qe() {
      return Ee
    }
    const Fe = new Set,
      ge = new Set;
    let Ue = -1;
    const Ke = new Set,
      ke = new Set;
    let ie = 0,
      de = 0;
    const me = new Set,
      Oe = new Set;

    function Re(ee) {
      return Fe.add(ee), () => {
        Fe.delete(ee)
      }
    }

    function ue(ee, Me) {
      for (const Be of Fe) try {
        Be(ee)
      } catch (Pe) {
        Me(Pe)
      }
    }

    function Ze(ee) {
      return ge.add(ee), () => {
        ge.delete(ee)
      }
    }

    function Se(ee, Me) {
      const Pe = Ue < 0 ? 0 : ee - Ue;
      Ue = ee;
      for (const fe of ge) try {
        fe(Pe)
      } catch (Be) {
        Me(Be)
      }
    }

    function re(ee) {
      return Ke.add(ee), () => {
        Ke.delete(ee)
      }
    }

    function Ie(ee) {
      return ke.add(ee), () => {
        ke.delete(ee)
      }
    }
    let De = 0;

    function be(ee) {
      De += ee
    }

    function ve() {
      const ee = De;
      return De = 0, ee
    }

    function ne(ee) {
      return me.add(ee), () => {
        me.delete(ee)
      }
    }

    function Ae(ee) {
      return Oe.add(ee), () => {
        Oe.delete(ee)
      }
    }

    function ae() {
      ie = 0, de = 0, Ue = -1
    }

    function oe(ee, Me) {
      if ("paced" === ee) return de += Me, null;
      if ("drawn" !== ee && "skipped" !== ee) return null;
      const Pe = Me + de;
      return de = 0, Pe
    }

    function we(ee, Me, Pe, fe) {
      const Ee = (0, Be.d)(Me),
        Ne = ee > 0 ? performance.now() : 0;
      for (let Be = 0; Be < ee; Be++)
        for (const ee of me) try {
          ee()
        } catch (Qe) {
          fe(Qe)
        }
      if (ee > 0 && be(performance.now() - Ne), null !== Pe) {
        for (const ee of Ke) try {
          ee(Pe)
        } catch (Qe) {
          fe(Qe)
        }
        ie += Pe
      }
      if ("drawn" === Me) {
        const ee = ie;
        ie = 0;
        for (const Me of ke) try {
          Me(ee)
        } catch (Qe) {
          fe(Qe)
        }
      }
      for (const Be of Oe) try {
        Be(ee, Ee)
      } catch (Qe) {
        fe(Qe)
      }
    }
  },
  5951: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      i: () => Ee,
      k: () => Qe
    });
    var Be = Pe(3501),
      fe = Pe(5959);

    function Ee(ee) {
      let {
        action: Me,
        flags: Pe
      } = ee;
      return "mid-fire" === Me && 0 !== (Pe & Be.d.AltLeftClick)
    }
    const Ne = new Set;

    function Qe(ee) {
      return Ne.add(ee), () => {
        Ne.delete(ee)
      }
    }

    function Fe(ee) {
      const Me = fe.e[255 & ee];
      if (void 0 === Me) return;
      const Pe = ee >>> 8 & 255,
        Ee = {
          action: Me,
          down: 0 !== (Pe & Be.d.Down),
          flags: Pe,
          press: ee >>> 16
        };
      for (const Be of Ne) Be(Ee)
    }
  },
  5959: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Ee,
      j: () => Ne,
      n: () => Be,
      o: () => Qe
    });
    const Be = {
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
      fe = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Ee = {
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
      Ne = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Qe = [16]
  },
  5964: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      f: () => Ne,
      h: () => ge
    });
    var Be = Pe(3501),
      fe = Pe(3506);
    const Ee = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ne(ee) {
      return ee instanceof HTMLElement && (!!(ee.isContentEditable || ee instanceof HTMLTextAreaElement || ee instanceof HTMLSelectElement) || ee instanceof HTMLInputElement && !Ee.has(ee.type))
    }

    function Qe(ee) {
      let Me = null;
      const Pe = Pe => {
          const fe = Ne(Pe);
          fe !== Me && (Me = fe, ee(Be.g.UiCapture, Be.A.Keyboard, 0, 0, fe ? Be.A.Keyboard : 0))
        },
        fe = ee => {
          Pe(ee.target)
        },
        Ee = ee => {
          Pe(ee.relatedTarget)
        },
        Qe = () => {
          Pe(document.activeElement)
        },
        Fe = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", fe, Fe), document.addEventListener("focusout", Ee, Fe), document.addEventListener("keydown", Qe, Fe), Pe(document.activeElement), () => {
        document.removeEventListener("focusin", fe, Fe), document.removeEventListener("focusout", Ee, Fe), document.removeEventListener("keydown", Qe, Fe)
      }
    }
    const Fe = new Map;

    function ge(ee, Me) {
      var Pe;
      let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Fe.set(Be, (null !== (Pe = Fe.get(Be)) && void 0 !== Pe ? Pe : 0) & ~ee | Me & ee);
      let Ee = 0;
      for (const fe of Fe.values()) Ee |= fe;
      return (0, fe.B)(ee, Ee & ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);