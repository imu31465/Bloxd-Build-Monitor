export const id = 116;
export const ids = [116];
export const modules = {
  6819: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ce,
      g: () => Pe
    });
    var le = je(1611),
      Me = je(28);
    var ae = je(450);
    var Re = je(735);
    var ne = je(3845),
      Ye = je(6823),
      re = je(6842),
      oe = je(6856);
    class Ke {
      constructor(ee, Qe, je, le, Me, ae) {
        this.id = ee, this.type = Qe, this.parameters = je, this.tearDownNotification = le, this.onDonePromise = Me, this.resolveRequest = ae
      }
    }
    const ie = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Ae {
      constructor(ee, Qe, je, le, Me, ae) {
        this.id = ee, this.type = Qe, this.parameters = je, this.resolveRequest = le, this.onDonePromise = Me, this.tearDownNotification = ae, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Re = Pe[Qe];
        if (!Re) throw console.error(`No QTE implementation registered for type: ${Qe}`), new Error(`No QTE implementation registered for type: ${Qe}`);
        this.implementation = new Re(je, (ee => {
          this.isCompleted = !0, this.resolveRequest(ee)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Me.i.subscribe("QTEMouseState", (ee => {
          let {
            isDown: Qe
          } = ee;
          this.isCompleted || this.implementation.handleMouseInput(Qe)
        })), this.stopInputActions = (0, re.i)((ee => {
          this.isCompleted || !ie.has(ee.action) && !(0, re.g)(ee) || this.implementation.handleMouseInput(ee.down)
        })), this.tickSub = Me.i.subscribe("noaTick", (ee => {
          if (this.isCompleted) return;
          const Qe = ee / 1e3;
          this.implementation.handleTick(Qe)
        })), this.stopShellTicks = (0, Ye.B)((() => {
          this.isCompleted || this.implementation.handleTick(ne.v / 1e3)
        }))
      }
      cleanup() {
        var ee, Qe;
        this.mouseSub && (Me.i.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ee = this.stopInputActions) || void 0 === ee || ee.call(this), this.stopInputActions = null, null === (Qe = this.stopShellTicks) || void 0 === Qe || Qe.call(this), this.stopShellTicks = null, this.tickSub && (Me.i.unsubscribe(this.tickSub), this.tickSub = null)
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
    const we = new le.b,
      fe = new Map;
    let Ne = null;
    const Pe = {
      progressBar: class {
        constructor(ee, Qe, je) {
          var le, Me, ae, Re;
          this.resolveRequest = Qe, this.tearDownNotification = je, this.progress = 0, this.zM = void 0, this.LM = void 0, this.TM = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const ne = ee;
          this.zM = null !== (le = ne.zM) && void 0 !== le ? le : .075, this.LM = null !== (Me = ne.LM) && void 0 !== Me ? Me : 1, this.progress = null !== (ae = ne.BM) && void 0 !== ae ? ae : 30, this.TM = null !== (Re = ne.TM) && void 0 !== Re && Re, this.parameters = ne
        }
        handleMouseInput(ee) {
          ee && !this.isCompleted && (this.clickCount++, this.progress += this.LM, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.zM, this.TM && this.progress <= 0) this.complete(!1);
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
        constructor(ee, Qe, je) {
          var le;
          this.resolveRequest = Qe, this.tearDownNotification = je, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ee, this.timeWindowMs = null !== (le = this.parameters.JM) && void 0 !== le ? le : 3e3, this.startTime = Date.now()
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
            Qe = Math.max(0, this.timeWindowMs - ee);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Qe,
              JM: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ee, Qe, je) {
          var le;
          this.resolveRequest = Qe, this.tearDownNotification = je, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Me = ee;
          this.parameters = {
            ...Me,
            IM: ae.c.clamp(Me.IM, .05, 1)
          }, this.progress = null !== (le = Me.BM) && void 0 !== le ? le : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += ee * this.parameters.HM * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ee = ae.c.clamp(1 - .7 * this.parameters.sM, 0, 1.4);
          return Math.floor(60 * ee + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.bM : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = ae.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ee = this.parameters.IM / 2,
            Qe = ee,
            je = 1 - ee;
          this.catchZonePosition <= Qe ? (this.catchZonePosition = Qe, this.catchZoneVelocity = 0) : this.catchZonePosition >= je && (this.catchZonePosition = je, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ee = this.parameters.IM / 2;
          return this.moverPosition >= this.catchZonePosition - ee && this.moverPosition <= this.catchZonePosition + ee
        }
        updateProgress(ee) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.dM * ee : this.progress -= this.parameters.kM * ee, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.TM && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              IM: this.parameters.IM,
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
        constructor(ee, Qe, je) {
          var le, Me, Re, ne, Ye;
          this.resolveRequest = Qe, this.tearDownNotification = je, this.startTime = void 0, this.speed = void 0, this.XM = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const re = ee;
          this.parameters = {
            ...re,
            speed: null !== (le = re.speed) && void 0 !== le ? le : .5,
            XM: ae.c.clamp(re.XM, .05, 1),
            label: null !== (Me = re.label) && void 0 !== Me ? Me : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Re = re.icon) && void 0 !== Re ? Re : null,
            scale: null !== (ne = re.scale) && void 0 !== ne ? ne : 1,
            rotation: null !== (Ye = re.rotation) && void 0 !== Ye ? Ye : 0
          }, this.speed = this.parameters.speed, this.XM = this.parameters.XM, this.startTime = Date.now()
        }
        handleMouseInput(ee) {
          if (ee) {
            this.updateMarkerPosition();
            const ee = Math.abs(this.markerPosition - .5) <= this.XM / 2;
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
        constructor(ee, Qe, je) {
          this.resolveRequest = Qe, this.tearDownNotification = je, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ee, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ee) {
          if (!ee || this.isCompleted) return;
          const Qe = this.getOuterCircleProgress();
          if (Qe <= this.parameters.uM && Qe >= -this.parameters.uM) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.EM) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Re.F)(this.parameters.ZM) && this.misses > this.parameters.ZM ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.uM && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.VM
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
              EM: this.parameters.EM,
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

    function me() {
      (0, oe.i)(ne.B.Qte, Ne ? ne.B.Qte : 0), Ne ? Me.i.iK("qteStateUpdated", Ne.getState()) : Me.i.iK("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class pe {
      constructor(ee, Qe) {
        this.resultPromise = ee, this.tearDownQTE = Qe
      }
      static create(ee, Qe, je) {
        const le = Promise.race([ee, Qe]);
        return new pe(le, je)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class ce {
      static queueQTE(ee, Qe, je) {
        let le, Me;
        const ae = new Promise((ee => {
            le = ee
          })),
          Re = new Promise((ee => {
            Me = () => {
              ee("qteTornDown")
            }
          })),
          ne = Promise.race([ae, Re]).then((() => {})),
          Ye = new Ke(ee, Qe, je, Me, ne, le);
        return fe.set(ee, Ye), we.enqueue(Ye), Ne || this.processNextQTE(), pe.create(ae, Re, Me)
      }
      static async processNextQTE() {
        if (Ne || we.LK()) return void(we.LK() && Ne && (Ne = null, me()));
        const ee = await we.dequeue();
        if (!fe.has(ee.id)) return void await this.processNextQTE();
        fe.delete(ee.id);
        const Qe = new Ae(ee.id, ee.type, ee.parameters, ee.resolveRequest, ee.onDonePromise, ee.tearDownNotification);
        Ne = Qe, me();
        try {
          await Qe.waitUntilDone()
        } catch (je) {
          console.error("Error while waiting for QTE to resolve:", je.stack)
        }
        Ne === Qe && (Ne.cleanup(), Ne = null, me()), await this.processNextQTE()
      }
      static cancelQTE(ee) {
        if (Ne && Ne.id === ee) return Ne.tearDown(), Ne = null, me(), void this.processNextQTE();
        const Qe = fe.get(ee);
        Qe && (fe.delete(ee), Qe.tearDownNotification())
      }
      static getCurrentState() {
        return Ne ? Ne.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Ne && (Ne.tearDown(), Ne = null), fe.forEach(((ee, Qe) => {
          this.cancelQTE(Qe)
        })), we.emptyQueue(), fe.clear(), me()
      }
    }
  },
  6823: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => ge,
      E: () => te,
      G: () => Be,
      J: () => me,
      N: () => Re,
      Q: () => ne,
      T: () => Fe,
      d: () => Ge,
      h: () => ce,
      l: () => Le,
      p: () => ze,
      q: () => Pe,
      t: () => Se,
      v: () => pe,
      x: () => ve
    });
    var le = je(6827);
    const Me = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let ae = Me;

    function Re(ee) {
      ae = null !== ee && void 0 !== ee ? ee : Me
    }

    function ne() {
      return ae
    }
    const Ye = new Set,
      re = new Set;
    let oe = -1;
    const Ke = new Set,
      ie = new Set;
    let Ae = 0,
      we = 0;
    const fe = new Set,
      Ne = new Set;

    function Pe(ee) {
      return Ye.add(ee), () => {
        Ye.delete(ee)
      }
    }

    function me(ee, Qe) {
      for (const le of Ye) try {
        le(ee)
      } catch (je) {
        Qe(je)
      }
    }

    function pe(ee) {
      return re.add(ee), () => {
        re.delete(ee)
      }
    }

    function ce(ee, Qe) {
      const je = oe < 0 ? 0 : ee - oe;
      oe = ee;
      for (const Me of re) try {
        Me(je)
      } catch (le) {
        Qe(le)
      }
    }

    function ve(ee) {
      return Ke.add(ee), () => {
        Ke.delete(ee)
      }
    }

    function Se(ee) {
      return ie.add(ee), () => {
        ie.delete(ee)
      }
    }
    let he = 0;

    function Ge(ee) {
      he += ee
    }

    function Fe() {
      const ee = he;
      return he = 0, ee
    }

    function ge(ee) {
      return fe.add(ee), () => {
        fe.delete(ee)
      }
    }

    function te(ee) {
      return Ne.add(ee), () => {
        Ne.delete(ee)
      }
    }

    function Be() {
      Ae = 0, we = 0, oe = -1
    }

    function ze(ee, Qe) {
      if ("paced" === ee) return we += Qe, null;
      if ("drawn" !== ee && "skipped" !== ee) return null;
      const je = Qe + we;
      return we = 0, je
    }

    function Le(ee, Qe, je, Me) {
      const ae = (0, le.h)(Qe),
        Re = ee > 0 ? performance.now() : 0;
      for (let le = 0; le < ee; le++)
        for (const ee of fe) try {
          ee()
        } catch (ne) {
          Me(ne)
        }
      if (ee > 0 && Ge(performance.now() - Re), null !== je) {
        for (const ee of Ke) try {
          ee(je)
        } catch (ne) {
          Me(ne)
        }
        Ae += je
      }
      if ("drawn" === Qe) {
        const ee = Ae;
        Ae = 0;
        for (const Qe of ie) try {
          Qe(ee)
        } catch (ne) {
          Me(ne)
        }
      }
      for (const le of Ne) try {
        le(ee, ae)
      } catch (ne) {
        Me(ne)
      }
    }
  },
  6842: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      g: () => ae,
      i: () => ne
    });
    var le = je(3845),
      Me = je(6849);

    function ae(ee) {
      let {
        action: Qe,
        flags: je
      } = ee;
      return "mid-fire" === Qe && 0 !== (je & le.c.AltLeftClick)
    }
    const Re = new Set;

    function ne(ee) {
      return Re.add(ee), () => {
        Re.delete(ee)
      }
    }

    function Ye(ee) {
      const Qe = Me.b[255 & ee];
      if (void 0 === Qe) return;
      const je = ee >>> 8 & 255,
        ae = {
          action: Qe,
          down: 0 !== (je & le.c.Down),
          flags: je,
          press: ee >>> 16
        };
      for (const le of Re) le(ae)
    }
  },
  6849: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      c: () => ae,
      g: () => Re,
      i: () => le,
      l: () => ne
    });
    const le = {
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
      Me = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      ae = {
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
      Re = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      ne = [16]
  },
  6856: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      g: () => Re,
      i: () => re
    });
    var le = je(3845),
      Me = je(3852);
    const ae = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Re(ee) {
      return ee instanceof HTMLElement && (!!(ee.isContentEditable || ee instanceof HTMLTextAreaElement || ee instanceof HTMLSelectElement) || ee instanceof HTMLInputElement && !ae.has(ee.type))
    }

    function ne(ee) {
      let Qe = null;
      const je = je => {
          const Me = Re(je);
          Me !== Qe && (Qe = Me, ee(le.h.UiCapture, le.B.Keyboard, 0, 0, Me ? le.B.Keyboard : 0))
        },
        Me = ee => {
          je(ee.target)
        },
        ae = ee => {
          je(ee.relatedTarget)
        },
        ne = () => {
          je(document.activeElement)
        },
        Ye = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Me, Ye), document.addEventListener("focusout", ae, Ye), document.addEventListener("keydown", ne, Ye), je(document.activeElement), () => {
        document.removeEventListener("focusin", Me, Ye), document.removeEventListener("focusout", ae, Ye), document.removeEventListener("keydown", ne, Ye)
      }
    }
    const Ye = new Map;

    function re(ee, Qe) {
      var je;
      let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Ye.set(le, (null !== (je = Ye.get(le)) && void 0 !== je ? je : 0) & ~ee | Qe & ee);
      let ae = 0;
      for (const Me of Ye.values()) ae |= Me;
      return (0, Me.E)(ee, ae & ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);