export const id = 116;
export const ids = [116];
export const modules = {
  7129: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => It,
      f: () => it
    });
    var Lt = ht(1602),
      Rt = ht(26);
    var At = ht(432);
    var bt = ht(723);
    var Ut = ht(3914),
      Gt = ht(7131),
      et = ht(7150),
      kt = ht(7160);
    class mt {
      constructor(tt, pt, ht, Lt, Rt, At) {
        this.id = tt, this.type = pt, this.parameters = ht, this.tearDownNotification = Lt, this.onDonePromise = Rt, this.resolveRequest = At
      }
    }
    const Tt = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Ot {
      constructor(tt, pt, ht, Lt, Rt, At) {
        this.id = tt, this.type = pt, this.parameters = ht, this.resolveRequest = Lt, this.onDonePromise = Rt, this.tearDownNotification = At, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const bt = it[pt];
        if (!bt) throw console.error(`No QTE implementation registered for type: ${pt}`), new Error(`No QTE implementation registered for type: ${pt}`);
        this.implementation = new bt(ht, (tt => {
          this.isCompleted = !0, this.resolveRequest(tt)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Rt.m.subscribe("QTEMouseState", (tt => {
          let {
            isDown: pt
          } = tt;
          this.isCompleted || this.implementation.handleMouseInput(pt)
        })), this.stopInputActions = (0, et.f)((tt => {
          this.isCompleted || !Tt.has(tt.action) && !(0, et.d)(tt) || this.implementation.handleMouseInput(tt.down)
        })), this.tickSub = Rt.m.subscribe("noaTick", (tt => {
          if (this.isCompleted) return;
          const pt = tt / 1e3;
          this.implementation.handleTick(pt)
        })), this.stopShellTicks = (0, Gt.y)((() => {
          this.isCompleted || this.implementation.handleTick(Ut.r / 1e3)
        }))
      }
      cleanup() {
        var tt, pt;
        this.mouseSub && (Rt.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (tt = this.stopInputActions) || void 0 === tt || tt.call(this), this.stopInputActions = null, null === (pt = this.stopShellTicks) || void 0 === pt || pt.call(this), this.stopShellTicks = null, this.tickSub && (Rt.m.unsubscribe(this.tickSub), this.tickSub = null)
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
    const rt = new Lt.b,
      ft = new Map;
    let Kt = null;
    const it = {
      progressBar: class {
        constructor(tt, pt, ht) {
          var Lt, Rt, At, bt;
          this.resolveRequest = pt, this.tearDownNotification = ht, this.progress = 0, this.XR = void 0, this.sR = void 0, this.dR = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Ut = tt;
          this.XR = null !== (Lt = Ut.XR) && void 0 !== Lt ? Lt : .075, this.sR = null !== (Rt = Ut.sR) && void 0 !== Rt ? Rt : 1, this.progress = null !== (At = Ut.lR) && void 0 !== At ? At : 30, this.dR = null !== (bt = Ut.dR) && void 0 !== bt && bt, this.parameters = Ut
        }
        handleMouseInput(tt) {
          tt && !this.isCompleted && (this.clickCount++, this.progress += this.sR, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.XR, this.dR && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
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
        constructor(tt, pt, ht) {
          var Lt;
          this.resolveRequest = pt, this.tearDownNotification = ht, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = tt, this.timeWindowMs = null !== (Lt = this.parameters.PR) && void 0 !== Lt ? Lt : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(tt) {
          if (!tt || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
        }
        getState() {
          const tt = Date.now() - this.startTime,
            pt = Math.max(0, this.timeWindowMs - tt);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: pt,
              PR: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(tt, pt, ht) {
          var Lt;
          this.resolveRequest = pt, this.tearDownNotification = ht, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Rt = tt;
          this.parameters = {
            ...Rt,
            vR: At.d.clamp(Rt.vR, .05, 1)
          }, this.progress = null !== (Lt = Rt.lR) && void 0 !== Lt ? Lt : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(tt) {
          this.isMouseDown = tt
        }
        handleTick(tt) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(tt))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const tt = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += tt * this.parameters.ZR * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const tt = At.d.clamp(1 - .7 * this.parameters.yR, 0, 1.4);
          return Math.floor(60 * tt + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.NR : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = At.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const tt = this.parameters.vR / 2,
            pt = tt,
            ht = 1 - tt;
          this.catchZonePosition <= pt ? (this.catchZonePosition = pt, this.catchZoneVelocity = 0) : this.catchZonePosition >= ht && (this.catchZonePosition = ht, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const tt = this.parameters.vR / 2;
          return this.moverPosition >= this.catchZonePosition - tt && this.moverPosition <= this.catchZonePosition + tt
        }
        updateProgress(tt) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.wR * tt : this.progress -= this.parameters.xR * tt, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.dR && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              vR: this.parameters.vR,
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
        constructor(tt, pt, ht) {
          var Lt, Rt, bt, Ut, Gt;
          this.resolveRequest = pt, this.tearDownNotification = ht, this.startTime = void 0, this.speed = void 0, this.VR = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const et = tt;
          this.parameters = {
            ...et,
            speed: null !== (Lt = et.speed) && void 0 !== Lt ? Lt : .5,
            VR: At.d.clamp(et.VR, .05, 1),
            label: null !== (Rt = et.label) && void 0 !== Rt ? Rt : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (bt = et.icon) && void 0 !== bt ? bt : null,
            scale: null !== (Ut = et.scale) && void 0 !== Ut ? Ut : 1,
            rotation: null !== (Gt = et.rotation) && void 0 !== Gt ? Gt : 0
          }, this.speed = this.parameters.speed, this.VR = this.parameters.VR, this.startTime = Date.now()
        }
        handleMouseInput(tt) {
          if (tt) {
            this.updateMarkerPosition();
            const tt = Math.abs(this.markerPosition - .5) <= this.VR / 2;
            this.complete(tt)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const tt = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = tt <= .5 ? 2 * tt : 2 - 2 * tt
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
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
        constructor(tt, pt, ht) {
          this.resolveRequest = pt, this.tearDownNotification = ht, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = tt, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(tt) {
          if (!tt || this.isCompleted) return;
          const pt = this.getOuterCircleProgress();
          if (pt <= this.parameters.ER && pt >= -this.parameters.ER) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.zR) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, bt.I)(this.parameters.JR) && this.misses > this.parameters.JR ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.ER && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.aR
        }
        complete(tt) {
          this.isCompleted = !0, this.resolveRequest(tt)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              zR: this.parameters.zR,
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

    function qt() {
      (0, kt.h)(Ut.w.Qte, Kt ? Ut.w.Qte : 0), Kt ? Rt.m.bm("qteStateUpdated", Kt.getState()) : Rt.m.bm("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class ot {
      constructor(tt, pt) {
        this.resultPromise = tt, this.tearDownQTE = pt
      }
      static create(tt, pt, ht) {
        const Lt = Promise.race([tt, pt]);
        return new ot(Lt, ht)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class It {
      static queueQTE(tt, pt, ht) {
        let Lt, Rt;
        const At = new Promise((tt => {
            Lt = tt
          })),
          bt = new Promise((tt => {
            Rt = () => {
              tt("qteTornDown")
            }
          })),
          Ut = Promise.race([At, bt]).then((() => {})),
          Gt = new mt(tt, pt, ht, Rt, Ut, Lt);
        return ft.set(tt, Gt), rt.enqueue(Gt), Kt || this.processNextQTE(), ot.create(At, bt, Rt)
      }
      static async processNextQTE() {
        if (Kt || rt.Cm()) return void(rt.Cm() && Kt && (Kt = null, qt()));
        const tt = await rt.dequeue();
        if (!ft.has(tt.id)) return void await this.processNextQTE();
        ft.delete(tt.id);
        const pt = new Ot(tt.id, tt.type, tt.parameters, tt.resolveRequest, tt.onDonePromise, tt.tearDownNotification);
        Kt = pt, qt();
        try {
          await pt.waitUntilDone()
        } catch (ht) {
          console.error("Error while waiting for QTE to resolve:", ht.stack)
        }
        Kt === pt && (Kt.cleanup(), Kt = null, qt()), await this.processNextQTE()
      }
      static cancelQTE(tt) {
        if (Kt && Kt.id === tt) return Kt.tearDown(), Kt = null, qt(), void this.processNextQTE();
        const pt = ft.get(tt);
        pt && (ft.delete(tt), pt.tearDownNotification())
      }
      static getCurrentState() {
        return Kt ? Kt.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Kt && (Kt.tearDown(), Kt = null), ft.forEach(((tt, pt) => {
          this.cancelQTE(pt)
        })), rt.emptyQueue(), ft.clear(), qt()
      }
    }
  },
  7131: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => jt,
      D: () => lt,
      F: () => qt,
      I: () => bt,
      K: () => Ut,
      L: () => Mt,
      c: () => Dt,
      g: () => It,
      i: () => st,
      l: () => Xt,
      o: () => it,
      q: () => Yt,
      u: () => ot,
      v: () => Qt,
      y: () => Ct
    });
    var Lt = ht(7136);
    const Rt = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let At = Rt;

    function bt(tt) {
      At = null !== tt && void 0 !== tt ? tt : Rt
    }

    function Ut() {
      return At
    }
    const Gt = new Set,
      et = new Set;
    let kt = -1;
    const mt = new Set,
      Tt = new Set;
    let Ot = 0,
      rt = 0;
    const ft = new Set,
      Kt = new Set;

    function it(tt) {
      return Gt.add(tt), () => {
        Gt.delete(tt)
      }
    }

    function qt(tt, pt) {
      for (const Lt of Gt) try {
        Lt(tt)
      } catch (ht) {
        pt(ht)
      }
    }

    function ot(tt) {
      return et.add(tt), () => {
        et.delete(tt)
      }
    }

    function It(tt, pt) {
      const ht = kt < 0 ? 0 : tt - kt;
      kt = tt;
      for (const Rt of et) try {
        Rt(ht)
      } catch (Lt) {
        pt(Lt)
      }
    }

    function Qt(tt) {
      return mt.add(tt), () => {
        mt.delete(tt)
      }
    }

    function Yt(tt) {
      return Tt.add(tt), () => {
        Tt.delete(tt)
      }
    }
    let Bt = 0;

    function Dt(tt) {
      Bt += tt
    }

    function Mt() {
      const tt = Bt;
      return Bt = 0, tt
    }

    function Ct(tt) {
      return ft.add(tt), () => {
        ft.delete(tt)
      }
    }

    function jt(tt) {
      return Kt.add(tt), () => {
        Kt.delete(tt)
      }
    }

    function lt() {
      Ot = 0, rt = 0, kt = -1
    }

    function Xt(tt, pt) {
      if ("paced" === tt) return rt += pt, null;
      if ("drawn" !== tt && "skipped" !== tt) return null;
      const ht = pt + rt;
      return rt = 0, ht
    }

    function st(tt, pt, ht, Rt) {
      const At = (0, Lt.f)(pt),
        bt = tt > 0 ? performance.now() : 0;
      for (let Lt = 0; Lt < tt; Lt++)
        for (const tt of ft) try {
          tt()
        } catch (Ut) {
          Rt(Ut)
        }
      if (tt > 0 && Dt(performance.now() - bt), null !== ht) {
        for (const tt of mt) try {
          tt(ht)
        } catch (Ut) {
          Rt(Ut)
        }
        Ot += ht
      }
      if ("drawn" === pt) {
        const tt = Ot;
        Ot = 0;
        for (const pt of Tt) try {
          pt(tt)
        } catch (Ut) {
          Rt(Ut)
        }
      }
      for (const Lt of Kt) try {
        Lt(tt, At)
      } catch (Ut) {
        Rt(Ut)
      }
    }
  },
  7150: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      d: () => At,
      f: () => Ut
    });
    var Lt = ht(3914),
      Rt = ht(7153);

    function At(tt) {
      let {
        action: pt,
        flags: ht
      } = tt;
      return "mid-fire" === pt && 0 !== (ht & Lt.c.AltLeftClick)
    }
    const bt = new Set;

    function Ut(tt) {
      return bt.add(tt), () => {
        bt.delete(tt)
      }
    }

    function Gt(tt) {
      const pt = Rt.b[255 & tt];
      if (void 0 === pt) return;
      const ht = tt >>> 8 & 255,
        At = {
          action: pt,
          down: 0 !== (ht & Lt.c.Down),
          flags: ht,
          press: tt >>> 16
        };
      for (const Lt of bt) Lt(At)
    }
  },
  7153: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => At,
      d: () => bt,
      f: () => Lt,
      g: () => Ut
    });
    const Lt = {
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
      Rt = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      At = {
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
      bt = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Ut = [16]
  },
  7160: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      f: () => bt,
      h: () => et
    });
    var Lt = ht(3914),
      Rt = ht(3918);
    const At = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function bt(tt) {
      return tt instanceof HTMLElement && (!!(tt.isContentEditable || tt instanceof HTMLTextAreaElement || tt instanceof HTMLSelectElement) || tt instanceof HTMLInputElement && !At.has(tt.type))
    }

    function Ut(tt) {
      let pt = null;
      const ht = ht => {
          const Rt = bt(ht);
          Rt !== pt && (pt = Rt, tt(Lt.f.UiCapture, Lt.w.Keyboard, 0, 0, Rt ? Lt.w.Keyboard : 0))
        },
        Rt = tt => {
          ht(tt.target)
        },
        At = tt => {
          ht(tt.relatedTarget)
        },
        Ut = () => {
          ht(document.activeElement)
        },
        Gt = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Rt, Gt), document.addEventListener("focusout", At, Gt), document.addEventListener("keydown", Ut, Gt), ht(document.activeElement), () => {
        document.removeEventListener("focusin", Rt, Gt), document.removeEventListener("focusout", At, Gt), document.removeEventListener("keydown", Ut, Gt)
      }
    }
    const Gt = new Map;

    function et(tt, pt) {
      var ht;
      let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Gt.set(Lt, (null !== (ht = Gt.get(Lt)) && void 0 !== ht ? ht : 0) & ~tt | pt & tt);
      let At = 0;
      for (const Rt of Gt.values()) At |= Rt;
      return (0, Rt.x)(tt, At & tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);