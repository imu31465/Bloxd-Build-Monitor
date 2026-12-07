export const id = 115;
export const ids = [115];
export const modules = {
  6799: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Nb,
      e: () => ib
    });
    var Yb = Qb(1660),
      Vb = Qb(30);
    var Hb = Qb(445);
    var Sb = Qb(745);
    var rb = Qb(3789),
      fb = Qb(6805),
      mb = Qb(6824),
      Ab = Qb(6832);
    class Fb {
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        this.id = bb, this.type = Lb, this.parameters = Qb, this.tearDownNotification = Yb, this.onDonePromise = Vb, this.resolveRequest = Hb
      }
    }
    const wb = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Xb {
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        this.id = bb, this.type = Lb, this.parameters = Qb, this.resolveRequest = Yb, this.onDonePromise = Vb, this.tearDownNotification = Hb, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Sb = ib[Lb];
        if (!Sb) throw console.error(`No QTE implementation registered for type: ${Lb}`), new Error(`No QTE implementation registered for type: ${Lb}`);
        this.implementation = new Sb(Qb, (bb => {
          this.isCompleted = !0, this.resolveRequest(bb)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Vb.i.subscribe("QTEMouseState", (bb => {
          let {
            isDown: Lb
          } = bb;
          this.isCompleted || this.implementation.handleMouseInput(Lb)
        })), this.stopInputActions = (0, mb.k)((bb => {
          this.isCompleted || !wb.has(bb.action) && !(0, mb.i)(bb) || this.implementation.handleMouseInput(bb.down)
        })), this.tickSub = Vb.i.subscribe("noaTick", (bb => {
          if (this.isCompleted) return;
          const Lb = bb / 1e3;
          this.implementation.handleTick(Lb)
        })), this.stopShellTicks = (0, fb.w)((() => {
          this.isCompleted || this.implementation.handleTick(rb.p / 1e3)
        }))
      }
      cleanup() {
        var bb, Lb;
        this.mouseSub && (Vb.i.unsubscribe(this.mouseSub), this.mouseSub = null), null === (bb = this.stopInputActions) || void 0 === bb || bb.call(this), this.stopInputActions = null, null === (Lb = this.stopShellTicks) || void 0 === Lb || Lb.call(this), this.stopShellTicks = null, this.tickSub && (Vb.i.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Gb = new Yb.c,
      Tb = new Map;
    let kb = null;
    const ib = {
      progressBar: class {
        constructor(bb, Lb, Qb) {
          var Yb, Vb, Hb, Sb;
          this.resolveRequest = Lb, this.tearDownNotification = Qb, this.progress = 0, this.VQ = void 0, this.SQ = void 0, this.rQ = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const rb = bb;
          this.VQ = null !== (Yb = rb.VQ) && void 0 !== Yb ? Yb : .075, this.SQ = null !== (Vb = rb.SQ) && void 0 !== Vb ? Vb : 1, this.progress = null !== (Hb = rb.YQ) && void 0 !== Hb ? Hb : 30, this.rQ = null !== (Sb = rb.rQ) && void 0 !== Sb && Sb, this.parameters = rb
        }
        handleMouseInput(bb) {
          bb && !this.isCompleted && (this.clickCount++, this.progress += this.SQ, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.VQ, this.rQ && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(bb) {
          this.isCompleted = !0, this.resolveRequest(bb)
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
        constructor(bb, Lb, Qb) {
          var Yb;
          this.resolveRequest = Lb, this.tearDownNotification = Qb, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = bb, this.timeWindowMs = null !== (Yb = this.parameters.AQ) && void 0 !== Yb ? Yb : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(bb) {
          if (!bb || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(bb) {
          this.isCompleted = !0, this.resolveRequest(bb)
        }
        getState() {
          const bb = Date.now() - this.startTime,
            Lb = Math.max(0, this.timeWindowMs - bb);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Lb,
              AQ: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(bb, Lb, Qb) {
          var Yb;
          this.resolveRequest = Lb, this.tearDownNotification = Qb, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Vb = bb;
          this.parameters = {
            ...Vb,
            TQ: Hb.b.clamp(Vb.TQ, .05, 1)
          }, this.progress = null !== (Yb = Vb.YQ) && void 0 !== Yb ? Yb : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(bb) {
          this.isMouseDown = bb
        }
        handleTick(bb) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(bb))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const bb = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += bb * this.parameters.kQ * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const bb = Hb.b.clamp(1 - .7 * this.parameters.iQ, 0, 1.4);
          return Math.floor(60 * bb + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.aQ : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Hb.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const bb = this.parameters.TQ / 2,
            Lb = bb,
            Qb = 1 - bb;
          this.catchZonePosition <= Lb ? (this.catchZonePosition = Lb, this.catchZoneVelocity = 0) : this.catchZonePosition >= Qb && (this.catchZonePosition = Qb, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const bb = this.parameters.TQ / 2;
          return this.moverPosition >= this.catchZonePosition - bb && this.moverPosition <= this.catchZonePosition + bb
        }
        updateProgress(bb) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.lQ * bb : this.progress -= this.parameters.NQ * bb, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.rQ && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(bb) {
          this.isCompleted = !0, this.resolveRequest(bb)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              TQ: this.parameters.TQ,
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
        constructor(bb, Lb, Qb) {
          var Yb, Vb, Sb, rb, fb;
          this.resolveRequest = Lb, this.tearDownNotification = Qb, this.startTime = void 0, this.speed = void 0, this.xQ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const mb = bb;
          this.parameters = {
            ...mb,
            speed: null !== (Yb = mb.speed) && void 0 !== Yb ? Yb : .5,
            xQ: Hb.b.clamp(mb.xQ, .05, 1),
            label: null !== (Vb = mb.label) && void 0 !== Vb ? Vb : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Sb = mb.icon) && void 0 !== Sb ? Sb : null,
            scale: null !== (rb = mb.scale) && void 0 !== rb ? rb : 1,
            rotation: null !== (fb = mb.rotation) && void 0 !== fb ? fb : 0
          }, this.speed = this.parameters.speed, this.xQ = this.parameters.xQ, this.startTime = Date.now()
        }
        handleMouseInput(bb) {
          if (bb) {
            this.updateMarkerPosition();
            const bb = Math.abs(this.markerPosition - .5) <= this.xQ / 2;
            this.complete(bb)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const bb = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = bb <= .5 ? 2 * bb : 2 - 2 * bb
        }
        complete(bb) {
          this.isCompleted = !0, this.resolveRequest(bb)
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
        constructor(bb, Lb, Qb) {
          this.resolveRequest = Lb, this.tearDownNotification = Qb, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = bb, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(bb) {
          if (!bb || this.isCompleted) return;
          const Lb = this.getOuterCircleProgress();
          if (Lb <= this.parameters.eQ && Lb >= -this.parameters.eQ) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.gQ) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Sb.I)(this.parameters.KQ) && this.misses > this.parameters.KQ ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.eQ && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.JQ
        }
        complete(bb) {
          this.isCompleted = !0, this.resolveRequest(bb)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              gQ: this.parameters.gQ,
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

    function ab() {
      (0, Ab.i)(rb.t.Qte, kb ? rb.t.Qte : 0), kb ? Vb.i.YF("qteStateUpdated", kb.getState()) : Vb.i.YF("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class lb {
      constructor(bb, Lb) {
        this.resultPromise = bb, this.tearDownQTE = Lb
      }
      static create(bb, Lb, Qb) {
        const Yb = Promise.race([bb, Lb]);
        return new lb(Yb, Qb)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Nb {
      static queueQTE(bb, Lb, Qb) {
        let Yb, Vb;
        const Hb = new Promise((bb => {
            Yb = bb
          })),
          Sb = new Promise((bb => {
            Vb = () => {
              bb("qteTornDown")
            }
          })),
          rb = Promise.race([Hb, Sb]).then((() => {})),
          fb = new Fb(bb, Lb, Qb, Vb, rb, Yb);
        return Tb.set(bb, fb), Gb.enqueue(fb), kb || this.processNextQTE(), lb.create(Hb, Sb, Vb)
      }
      static async processNextQTE() {
        if (kb || Gb.sF()) return void(Gb.sF() && kb && (kb = null, ab()));
        const bb = await Gb.dequeue();
        if (!Tb.has(bb.id)) return void await this.processNextQTE();
        Tb.delete(bb.id);
        const Lb = new Xb(bb.id, bb.type, bb.parameters, bb.resolveRequest, bb.onDonePromise, bb.tearDownNotification);
        kb = Lb, ab();
        try {
          await Lb.waitUntilDone()
        } catch (Qb) {
          console.error("Error while waiting for QTE to resolve:", Qb.stack)
        }
        kb === Lb && (kb.cleanup(), kb = null, ab()), await this.processNextQTE()
      }
      static cancelQTE(bb) {
        if (kb && kb.id === bb) return kb.tearDown(), kb = null, ab(), void this.processNextQTE();
        const Lb = Tb.get(bb);
        Lb && (Tb.delete(bb), Lb.tearDownNotification())
      }
      static getCurrentState() {
        return kb ? kb.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        kb && (kb.tearDown(), kb = null), Tb.forEach(((bb, Lb) => {
          this.cancelQTE(Lb)
        })), Gb.emptyQueue(), Tb.clear(), ab()
      }
    }
  },
  6805: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => eb,
      B: () => Kb,
      E: () => ab,
      G: () => Sb,
      K: () => rb,
      N: () => gb,
      c: () => Pb,
      f: () => Nb,
      g: () => Mb,
      j: () => pb,
      k: () => ib,
      n: () => xb,
      o: () => lb,
      s: () => sb,
      w: () => Jb
    });
    var Yb = Qb(6811);
    const Vb = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Hb = Vb;

    function Sb(bb) {
      Hb = null !== bb && void 0 !== bb ? bb : Vb
    }

    function rb() {
      return Hb
    }
    const fb = new Set,
      mb = new Set;
    let Ab = -1;
    const Fb = new Set,
      wb = new Set;
    let Xb = 0,
      Gb = 0;
    const Tb = new Set,
      kb = new Set;

    function ib(bb) {
      return fb.add(bb), () => {
        fb.delete(bb)
      }
    }

    function ab(bb, Lb) {
      for (const Yb of fb) try {
        Yb(bb)
      } catch (Qb) {
        Lb(Qb)
      }
    }

    function lb(bb) {
      return mb.add(bb), () => {
        mb.delete(bb)
      }
    }

    function Nb(bb, Lb) {
      const Qb = Ab < 0 ? 0 : bb - Ab;
      Ab = bb;
      for (const Vb of mb) try {
        Vb(Qb)
      } catch (Yb) {
        Lb(Yb)
      }
    }

    function sb(bb) {
      return Fb.add(bb), () => {
        Fb.delete(bb)
      }
    }

    function xb(bb) {
      return wb.add(bb), () => {
        wb.delete(bb)
      }
    }
    let zb = 0;

    function Pb(bb) {
      zb += bb
    }

    function gb() {
      const bb = zb;
      return zb = 0, bb
    }

    function Jb(bb) {
      return Tb.add(bb), () => {
        Tb.delete(bb)
      }
    }

    function eb(bb) {
      return kb.add(bb), () => {
        kb.delete(bb)
      }
    }

    function Kb() {
      Xb = 0, Gb = 0, Ab = -1
    }

    function pb(bb, Lb) {
      if ("paced" === bb) return Gb += Lb, null;
      if ("drawn" !== bb && "skipped" !== bb) return null;
      const Qb = Lb + Gb;
      return Gb = 0, Qb
    }

    function Mb(bb, Lb, Qb, Vb) {
      const Hb = (0, Yb.j)(Lb),
        Sb = bb > 0 ? performance.now() : 0;
      for (let Yb = 0; Yb < bb; Yb++)
        for (const bb of Tb) try {
          bb()
        } catch (rb) {
          Vb(rb)
        }
      if (bb > 0 && Pb(performance.now() - Sb), null !== Qb) {
        for (const bb of Fb) try {
          bb(Qb)
        } catch (rb) {
          Vb(rb)
        }
        Xb += Qb
      }
      if ("drawn" === Lb) {
        const bb = Xb;
        Xb = 0;
        for (const Lb of wb) try {
          Lb(bb)
        } catch (rb) {
          Vb(rb)
        }
      }
      for (const Yb of kb) try {
        Yb(bb, Hb)
      } catch (rb) {
        Vb(rb)
      }
    }
  },
  6824: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      i: () => Hb,
      k: () => rb
    });
    var Yb = Qb(3789),
      Vb = Qb(6830);

    function Hb(bb) {
      let {
        action: Lb,
        flags: Qb
      } = bb;
      return "mid-fire" === Lb && 0 !== (Qb & Yb.b.AltLeftClick)
    }
    const Sb = new Set;

    function rb(bb) {
      return Sb.add(bb), () => {
        Sb.delete(bb)
      }
    }

    function fb(bb) {
      const Lb = Vb.d[255 & bb];
      if (void 0 === Lb) return;
      const Qb = bb >>> 8 & 255,
        Hb = {
          action: Lb,
          down: 0 !== (Qb & Yb.b.Down),
          flags: Qb,
          press: bb >>> 16
        };
      for (const Yb of Sb) Yb(Hb)
    }
  },
  6830: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Hb,
      i: () => Sb,
      k: () => Yb,
      n: () => rb
    });
    const Yb = {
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
      Vb = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Hb = {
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
      Sb = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      rb = [16]
  },
  6832: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => Sb,
      i: () => mb
    });
    var Yb = Qb(3789),
      Vb = Qb(3796);
    const Hb = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Sb(bb) {
      return bb instanceof HTMLElement && (!!(bb.isContentEditable || bb instanceof HTMLTextAreaElement || bb instanceof HTMLSelectElement) || bb instanceof HTMLInputElement && !Hb.has(bb.type))
    }

    function rb(bb) {
      let Lb = null;
      const Qb = Qb => {
          const Vb = Sb(Qb);
          Vb !== Lb && (Lb = Vb, bb(Yb.f.UiCapture, Yb.t.Keyboard, 0, 0, Vb ? Yb.t.Keyboard : 0))
        },
        Vb = bb => {
          Qb(bb.target)
        },
        Hb = bb => {
          Qb(bb.relatedTarget)
        },
        rb = () => {
          Qb(document.activeElement)
        },
        fb = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Vb, fb), document.addEventListener("focusout", Hb, fb), document.addEventListener("keydown", rb, fb), Qb(document.activeElement), () => {
        document.removeEventListener("focusin", Vb, fb), document.removeEventListener("focusout", Hb, fb), document.removeEventListener("keydown", rb, fb)
      }
    }
    const fb = new Map;

    function mb(bb, Lb) {
      var Qb;
      let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      fb.set(Yb, (null !== (Qb = fb.get(Yb)) && void 0 !== Qb ? Qb : 0) & ~bb | Lb & bb);
      let Hb = 0;
      for (const Vb of fb.values()) Hb |= Vb;
      return (0, Vb.x)(bb, Hb & bb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);