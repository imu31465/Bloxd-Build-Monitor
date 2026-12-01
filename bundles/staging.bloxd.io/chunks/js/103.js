export const id = 103;
export const ids = [103];
export const modules = {
  5930: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ax,
      f: () => Ax
    });
    var rx = Ox(1590),
      Kx = Ox(21);
    var hx = Ox(409);
    var cx = Ox(730);
    var Jx = Ox(3594),
      tx = Ox(5939),
      Sx = Ox(5969),
      Dx = Ox(5983);
    class ox {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        this.id = xx, this.type = Hx, this.parameters = Ox, this.tearDownNotification = rx, this.onDonePromise = Kx, this.resolveRequest = hx
      }
    }
    const ix = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Xx {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        this.id = xx, this.type = Hx, this.parameters = Ox, this.resolveRequest = rx, this.onDonePromise = Kx, this.tearDownNotification = hx, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const cx = Ax[Hx];
        if (!cx) throw console.error(`No QTE implementation registered for type: ${Hx}`), new Error(`No QTE implementation registered for type: ${Hx}`);
        this.implementation = new cx(Ox, (xx => {
          this.isCompleted = !0, this.resolveRequest(xx)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Kx.j.subscribe("QTEMouseState", (xx => {
          let {
            isDown: Hx
          } = xx;
          this.isCompleted || this.implementation.handleMouseInput(Hx)
        })), this.stopInputActions = (0, Sx.k)((xx => {
          this.isCompleted || !ix.has(xx.action) && !(0, Sx.g)(xx) || this.implementation.handleMouseInput(xx.down)
        })), this.tickSub = Kx.j.subscribe("noaTick", (xx => {
          if (this.isCompleted) return;
          const Hx = xx / 1e3;
          this.implementation.handleTick(Hx)
        })), this.stopShellTicks = (0, tx.r)((() => {
          this.isCompleted || this.implementation.handleTick(Jx.r / 1e3)
        }))
      }
      cleanup() {
        var xx, Hx;
        this.mouseSub && (Kx.j.unsubscribe(this.mouseSub), this.mouseSub = null), null === (xx = this.stopInputActions) || void 0 === xx || xx.call(this), this.stopInputActions = null, null === (Hx = this.stopShellTicks) || void 0 === Hx || Hx.call(this), this.stopShellTicks = null, this.tickSub && (Kx.j.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Ix = new rx.c,
      jx = new Map;
    let Nx = null;
    const Ax = {
      progressBar: class {
        constructor(xx, Hx, Ox) {
          var rx, Kx, hx, cx;
          this.resolveRequest = Hx, this.tearDownNotification = Ox, this.progress = 0, this.VO = void 0, this.wO = void 0, this.BO = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Jx = xx;
          this.VO = null !== (rx = Jx.VO) && void 0 !== rx ? rx : .075, this.wO = null !== (Kx = Jx.wO) && void 0 !== Kx ? Kx : 1, this.progress = null !== (hx = Jx.LO) && void 0 !== hx ? hx : 30, this.BO = null !== (cx = Jx.BO) && void 0 !== cx && cx, this.parameters = Jx
        }
        handleMouseInput(xx) {
          xx && !this.isCompleted && (this.clickCount++, this.progress += this.wO, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.VO, this.BO && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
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
        constructor(xx, Hx, Ox) {
          var rx;
          this.resolveRequest = Hx, this.tearDownNotification = Ox, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = xx, this.timeWindowMs = null !== (rx = this.parameters.CO) && void 0 !== rx ? rx : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(xx) {
          if (!xx || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
        }
        getState() {
          const xx = Date.now() - this.startTime,
            Hx = Math.max(0, this.timeWindowMs - xx);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Hx,
              CO: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(xx, Hx, Ox) {
          var rx;
          this.resolveRequest = Hx, this.tearDownNotification = Ox, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Kx = xx;
          this.parameters = {
            ...Kx,
            Hr: hx.b.clamp(Kx.Hr, .05, 1)
          }, this.progress = null !== (rx = Kx.LO) && void 0 !== rx ? rx : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(xx) {
          this.isMouseDown = xx
        }
        handleTick(xx) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(xx))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const xx = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += xx * this.parameters.rr * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const xx = hx.b.clamp(1 - .7 * this.parameters.Kr, 0, 1.4);
          return Math.floor(60 * xx + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.hr : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = hx.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const xx = this.parameters.Hr / 2,
            Hx = xx,
            Ox = 1 - xx;
          this.catchZonePosition <= Hx ? (this.catchZonePosition = Hx, this.catchZoneVelocity = 0) : this.catchZonePosition >= Ox && (this.catchZonePosition = Ox, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const xx = this.parameters.Hr / 2;
          return this.moverPosition >= this.catchZonePosition - xx && this.moverPosition <= this.catchZonePosition + xx
        }
        updateProgress(xx) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.cr * xx : this.progress -= this.parameters.Jr * xx, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.BO && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Hr: this.parameters.Hr,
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
        constructor(xx, Hx, Ox) {
          var rx, Kx, cx, Jx, tx;
          this.resolveRequest = Hx, this.tearDownNotification = Ox, this.startTime = void 0, this.speed = void 0, this.Sr = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Sx = xx;
          this.parameters = {
            ...Sx,
            speed: null !== (rx = Sx.speed) && void 0 !== rx ? rx : .5,
            Sr: hx.b.clamp(Sx.Sr, .05, 1),
            label: null !== (Kx = Sx.label) && void 0 !== Kx ? Kx : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (cx = Sx.icon) && void 0 !== cx ? cx : null,
            scale: null !== (Jx = Sx.scale) && void 0 !== Jx ? Jx : 1,
            rotation: null !== (tx = Sx.rotation) && void 0 !== tx ? tx : 0
          }, this.speed = this.parameters.speed, this.Sr = this.parameters.Sr, this.startTime = Date.now()
        }
        handleMouseInput(xx) {
          if (xx) {
            this.updateMarkerPosition();
            const xx = Math.abs(this.markerPosition - .5) <= this.Sr / 2;
            this.complete(xx)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const xx = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = xx <= .5 ? 2 * xx : 2 - 2 * xx
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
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
        constructor(xx, Hx, Ox) {
          this.resolveRequest = Hx, this.tearDownNotification = Ox, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = xx, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(xx) {
          if (!xx || this.isCompleted) return;
          const Hx = this.getOuterCircleProgress();
          if (Hx <= this.parameters.Ir && Hx >= -this.parameters.Ir) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.ir) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, cx.O)(this.parameters.jr) && this.misses > this.parameters.jr ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Ir && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Xr
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              ir: this.parameters.ir,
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

    function fx() {
      (0, Dx.l)(Jx.z.Qte, Nx ? Jx.z.Qte : 0), Nx ? Kx.j.ao("qteStateUpdated", Nx.getState()) : Kx.j.ao("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Tx {
      constructor(xx, Hx) {
        this.resultPromise = xx, this.tearDownQTE = Hx
      }
      static create(xx, Hx, Ox) {
        const rx = Promise.race([xx, Hx]);
        return new Tx(rx, Ox)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class ax {
      static queueQTE(xx, Hx, Ox) {
        let rx, Kx;
        const hx = new Promise((xx => {
            rx = xx
          })),
          cx = new Promise((xx => {
            Kx = () => {
              xx("qteTornDown")
            }
          })),
          Jx = Promise.race([hx, cx]).then((() => {})),
          tx = new ox(xx, Hx, Ox, Kx, Jx, rx);
        return jx.set(xx, tx), Ix.enqueue(tx), Nx || this.processNextQTE(), Tx.create(hx, cx, Kx)
      }
      static async processNextQTE() {
        if (Nx || Ix.Vo()) return void(Ix.Vo() && Nx && (Nx = null, fx()));
        const xx = await Ix.dequeue();
        if (!jx.has(xx.id)) return void await this.processNextQTE();
        jx.delete(xx.id);
        const Hx = new Xx(xx.id, xx.type, xx.parameters, xx.resolveRequest, xx.onDonePromise, xx.tearDownNotification);
        Nx = Hx, fx();
        try {
          await Hx.waitUntilDone()
        } catch (Ox) {
          console.error("Error while waiting for QTE to resolve:", Ox.stack)
        }
        Nx === Hx && (Nx.cleanup(), Nx = null, fx()), await this.processNextQTE()
      }
      static cancelQTE(xx) {
        if (Nx && Nx.id === xx) return Nx.tearDown(), Nx = null, fx(), void this.processNextQTE();
        const Hx = jx.get(xx);
        Hx && (jx.delete(xx), Hx.tearDownNotification())
      }
      static getCurrentState() {
        return Nx ? Nx.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Nx && (Nx.tearDown(), Nx = null), jx.forEach(((xx, Hx) => {
          this.cancelQTE(Hx)
        })), Ix.emptyQueue(), jx.clear(), fx()
      }
    }
  },
  5939: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      B: () => fx,
      F: () => cx,
      J: () => Jx,
      M: () => Fx,
      c: () => Yx,
      e: () => ax,
      h: () => Mx,
      j: () => bx,
      l: () => Ax,
      n: () => zx,
      o: () => Tx,
      q: () => Px,
      r: () => ux,
      v: () => dx,
      x: () => Gx
    });
    var rx = Ox(5948);
    const Kx = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let hx = Kx;

    function cx(xx) {
      hx = null !== xx && void 0 !== xx ? xx : Kx
    }

    function Jx() {
      return hx
    }
    const tx = new Set,
      Sx = new Set;
    let Dx = -1;
    const ox = new Set,
      ix = new Set;
    let Xx = 0,
      Ix = 0;
    const jx = new Set,
      Nx = new Set;

    function Ax(xx) {
      return tx.add(xx), () => {
        tx.delete(xx)
      }
    }

    function fx(xx, Hx) {
      for (const rx of tx) try {
        rx(xx)
      } catch (Ox) {
        Hx(Ox)
      }
    }

    function Tx(xx) {
      return Sx.add(xx), () => {
        Sx.delete(xx)
      }
    }

    function ax(xx, Hx) {
      const Ox = Dx < 0 ? 0 : xx - Dx;
      Dx = xx;
      for (const Kx of Sx) try {
        Kx(Ox)
      } catch (rx) {
        Hx(rx)
      }
    }

    function Px(xx) {
      return ox.add(xx), () => {
        ox.delete(xx)
      }
    }

    function zx(xx) {
      return ix.add(xx), () => {
        ix.delete(xx)
      }
    }
    let Wx = 0;

    function Yx(xx) {
      Wx += xx
    }

    function Fx() {
      const xx = Wx;
      return Wx = 0, xx
    }

    function ux(xx) {
      return jx.add(xx), () => {
        jx.delete(xx)
      }
    }

    function dx(xx) {
      return Nx.add(xx), () => {
        Nx.delete(xx)
      }
    }

    function Gx() {
      Xx = 0, Ix = 0, Dx = -1
    }

    function bx(xx, Hx) {
      if ("paced" === xx) return Ix += Hx, null;
      if ("drawn" !== xx && "skipped" !== xx) return null;
      const Ox = Hx + Ix;
      return Ix = 0, Ox
    }

    function Mx(xx, Hx, Ox, Kx) {
      const hx = (0, rx.i)(Hx),
        cx = xx > 0 ? performance.now() : 0;
      for (let rx = 0; rx < xx; rx++)
        for (const xx of jx) try {
          xx()
        } catch (Jx) {
          Kx(Jx)
        }
      if (xx > 0 && Yx(performance.now() - cx), null !== Ox) {
        for (const xx of ox) try {
          xx(Ox)
        } catch (Jx) {
          Kx(Jx)
        }
        Xx += Ox
      }
      if ("drawn" === Hx) {
        const xx = Xx;
        Xx = 0;
        for (const Hx of ix) try {
          Hx(xx)
        } catch (Jx) {
          Kx(Jx)
        }
      }
      for (const rx of Nx) try {
        rx(xx, hx)
      } catch (Jx) {
        Kx(Jx)
      }
    }
  },
  5969: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => tx,
      g: () => hx,
      k: () => Jx
    });
    var rx = Ox(3594),
      Kx = Ox(5978);

    function hx(xx) {
      let {
        action: Hx,
        flags: Ox
      } = xx;
      return "mid-fire" === Hx && 0 !== (Ox & rx.c.AltLeftClick)
    }
    const cx = new Set;

    function Jx(xx) {
      return cx.add(xx), () => {
        cx.delete(xx)
      }
    }

    function tx(xx) {
      const Hx = Kx.b[255 & xx];
      if (void 0 === Hx) return;
      const Ox = xx >>> 8 & 255,
        hx = {
          action: Hx,
          down: 0 !== (Ox & rx.c.Down),
          flags: Ox,
          press: xx >>> 16
        };
      for (const rx of cx) rx(hx)
    }
  },
  5978: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      f: () => hx,
      g: () => cx,
      j: () => rx,
      l: () => Jx
    });
    const rx = {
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
      Kx = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      hx = {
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
      cx = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Jx = [16]
  },
  5983: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      i: () => cx,
      l: () => Sx
    });
    var rx = Ox(3594),
      Kx = Ox(3602);
    const hx = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function cx(xx) {
      return xx instanceof HTMLElement && (!!(xx.isContentEditable || xx instanceof HTMLTextAreaElement || xx instanceof HTMLSelectElement) || xx instanceof HTMLInputElement && !hx.has(xx.type))
    }

    function Jx(xx) {
      let Hx = null;
      const Ox = Ox => {
          const Kx = cx(Ox);
          Kx !== Hx && (Hx = Kx, xx(rx.f.UiCapture, rx.z.Keyboard, 0, 0, Kx ? rx.z.Keyboard : 0))
        },
        Kx = xx => {
          Ox(xx.target)
        },
        hx = xx => {
          Ox(xx.relatedTarget)
        },
        Jx = () => {
          Ox(document.activeElement)
        },
        tx = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Kx, tx), document.addEventListener("focusout", hx, tx), document.addEventListener("keydown", Jx, tx), Ox(document.activeElement), () => {
        document.removeEventListener("focusin", Kx, tx), document.removeEventListener("focusout", hx, tx), document.removeEventListener("keydown", Jx, tx)
      }
    }
    const tx = new Map;

    function Sx(xx, Hx) {
      var Ox;
      let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      tx.set(rx, (null !== (Ox = tx.get(rx)) && void 0 !== Ox ? Ox : 0) & ~xx | Hx & xx);
      let hx = 0;
      for (const Kx of tx.values()) hx |= Kx;
      return (0, Kx.D)(xx, hx & xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);