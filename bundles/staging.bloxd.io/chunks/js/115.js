export const id = 115;
export const ids = [115];
export const modules = {
  6805: (xx, px, gx) => {
    gx.d(px, {
      e: () => Yx,
      i: () => cx
    });
    var Zx = gx(1616),
      Px = gx(32);
    var Ux = gx(488);
    var bx = gx(757);
    var Fx = gx(3846),
      fx = gx(6814),
      zx = gx(6832),
      kx = gx(6843);
    class sx {
      constructor(xx, px, gx, Zx, Px, Ux) {
        this.id = xx, this.type = px, this.parameters = gx, this.tearDownNotification = Zx, this.onDonePromise = Px, this.resolveRequest = Ux
      }
    }
    const ax = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class wx {
      constructor(xx, px, gx, Zx, Px, Ux) {
        this.id = xx, this.type = px, this.parameters = gx, this.resolveRequest = Zx, this.onDonePromise = Px, this.tearDownNotification = Ux, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const bx = cx[px];
        if (!bx) throw console.error(`No QTE implementation registered for type: ${px}`), new Error(`No QTE implementation registered for type: ${px}`);
        this.implementation = new bx(gx, (xx => {
          this.isCompleted = !0, this.resolveRequest(xx)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Px.m.subscribe("QTEMouseState", (xx => {
          let {
            isDown: px
          } = xx;
          this.isCompleted || this.implementation.handleMouseInput(px)
        })), this.stopInputActions = (0, zx.j)((xx => {
          this.isCompleted || !ax.has(xx.action) && !(0, zx.g)(xx) || this.implementation.handleMouseInput(xx.down)
        })), this.tickSub = Px.m.subscribe("noaTick", (xx => {
          if (this.isCompleted) return;
          const px = xx / 1e3;
          this.implementation.handleTick(px)
        })), this.stopShellTicks = (0, fx.A)((() => {
          this.isCompleted || this.implementation.handleTick(Fx.q / 1e3)
        }))
      }
      cleanup() {
        var xx, px;
        this.mouseSub && (Px.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (xx = this.stopInputActions) || void 0 === xx || xx.call(this), this.stopInputActions = null, null === (px = this.stopShellTicks) || void 0 === px || px.call(this), this.stopShellTicks = null, this.tickSub && (Px.m.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Nx = new Zx.b,
      lx = new Map;
    let Ix = null;
    const cx = {
      progressBar: class {
        constructor(xx, px, gx) {
          var Zx, Px, Ux, bx;
          this.resolveRequest = px, this.tearDownNotification = gx, this.progress = 0, this.lg = void 0, this.Ig = void 0, this.cg = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Fx = xx;
          this.lg = null !== (Zx = Fx.lg) && void 0 !== Zx ? Zx : .075, this.Ig = null !== (Px = Fx.Ig) && void 0 !== Px ? Px : 1, this.progress = null !== (Ux = Fx.Ng) && void 0 !== Ux ? Ux : 30, this.cg = null !== (bx = Fx.cg) && void 0 !== bx && bx, this.parameters = Fx
        }
        handleMouseInput(xx) {
          xx && !this.isCompleted && (this.clickCount++, this.progress += this.Ig, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.lg, this.cg && this.progress <= 0) this.complete(!1);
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
        constructor(xx, px, gx) {
          var Zx;
          this.resolveRequest = px, this.tearDownNotification = gx, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = xx, this.timeWindowMs = null !== (Zx = this.parameters.Yg) && void 0 !== Zx ? Zx : 3e3, this.startTime = Date.now()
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
            px = Math.max(0, this.timeWindowMs - xx);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: px,
              Yg: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(xx, px, gx) {
          var Zx;
          this.resolveRequest = px, this.tearDownNotification = gx, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Px = xx;
          this.parameters = {
            ...Px,
            og: Ux.d.clamp(Px.og, .05, 1)
          }, this.progress = null !== (Zx = Px.Ng) && void 0 !== Zx ? Zx : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += xx * this.parameters.Lg * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const xx = Ux.d.clamp(1 - .7 * this.parameters.Tg, 0, 1.4);
          return Math.floor(60 * xx + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Cg : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Ux.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const xx = this.parameters.og / 2,
            px = xx,
            gx = 1 - xx;
          this.catchZonePosition <= px ? (this.catchZonePosition = px, this.catchZoneVelocity = 0) : this.catchZonePosition >= gx && (this.catchZonePosition = gx, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const xx = this.parameters.og / 2;
          return this.moverPosition >= this.catchZonePosition - xx && this.moverPosition <= this.catchZonePosition + xx
        }
        updateProgress(xx) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Hg * xx : this.progress -= this.parameters.Bg * xx, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.cg && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              og: this.parameters.og,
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
        constructor(xx, px, gx) {
          var Zx, Px, bx, Fx, fx;
          this.resolveRequest = px, this.tearDownNotification = gx, this.startTime = void 0, this.speed = void 0, this.yg = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const zx = xx;
          this.parameters = {
            ...zx,
            speed: null !== (Zx = zx.speed) && void 0 !== Zx ? Zx : .5,
            yg: Ux.d.clamp(zx.yg, .05, 1),
            label: null !== (Px = zx.label) && void 0 !== Px ? Px : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (bx = zx.icon) && void 0 !== bx ? bx : null,
            scale: null !== (Fx = zx.scale) && void 0 !== Fx ? Fx : 1,
            rotation: null !== (fx = zx.rotation) && void 0 !== fx ? fx : 0
          }, this.speed = this.parameters.speed, this.yg = this.parameters.yg, this.startTime = Date.now()
        }
        handleMouseInput(xx) {
          if (xx) {
            this.updateMarkerPosition();
            const xx = Math.abs(this.markerPosition - .5) <= this.yg / 2;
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
        constructor(xx, px, gx) {
          this.resolveRequest = px, this.tearDownNotification = gx, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = xx, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(xx) {
          if (!xx || this.isCompleted) return;
          const px = this.getOuterCircleProgress();
          if (px <= this.parameters.Kg && px >= -this.parameters.Kg) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Jg) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, bx.P)(this.parameters.Wg) && this.misses > this.parameters.Wg ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Kg && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Qg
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
              Jg: this.parameters.Jg,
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

    function vx() {
      (0, kx.i)(Fx.y.Qte, Ix ? Fx.y.Qte : 0), Ix ? Px.m.Ak("qteStateUpdated", Ix.getState()) : Px.m.Ak("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class dx {
      constructor(xx, px) {
        this.resultPromise = xx, this.tearDownQTE = px
      }
      static create(xx, px, gx) {
        const Zx = Promise.race([xx, px]);
        return new dx(Zx, gx)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Yx {
      static queueQTE(xx, px, gx) {
        let Zx, Px;
        const Ux = new Promise((xx => {
            Zx = xx
          })),
          bx = new Promise((xx => {
            Px = () => {
              xx("qteTornDown")
            }
          })),
          Fx = Promise.race([Ux, bx]).then((() => {})),
          fx = new sx(xx, px, gx, Px, Fx, Zx);
        return lx.set(xx, fx), Nx.enqueue(fx), Ix || this.processNextQTE(), dx.create(Ux, bx, Px)
      }
      static async processNextQTE() {
        if (Ix || Nx.ds()) return void(Nx.ds() && Ix && (Ix = null, vx()));
        const xx = await Nx.dequeue();
        if (!lx.has(xx.id)) return void await this.processNextQTE();
        lx.delete(xx.id);
        const px = new wx(xx.id, xx.type, xx.parameters, xx.resolveRequest, xx.onDonePromise, xx.tearDownNotification);
        Ix = px, vx();
        try {
          await px.waitUntilDone()
        } catch (gx) {
          console.error("Error while waiting for QTE to resolve:", gx.stack)
        }
        Ix === px && (Ix.cleanup(), Ix = null, vx()), await this.processNextQTE()
      }
      static cancelQTE(xx) {
        if (Ix && Ix.id === xx) return Ix.tearDown(), Ix = null, vx(), void this.processNextQTE();
        const px = lx.get(xx);
        px && (lx.delete(xx), px.tearDownNotification())
      }
      static getCurrentState() {
        return Ix ? Ix.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Ix && (Ix.tearDown(), Ix = null), lx.forEach(((xx, px) => {
          this.cancelQTE(px)
        })), Nx.emptyQueue(), lx.clear(), vx()
      }
    }
  },
  6814: (xx, px, gx) => {
    gx.d(px, {
      A: () => Tx,
      B: () => Cx,
      E: () => Hx,
      I: () => vx,
      K: () => bx,
      L: () => Fx,
      N: () => Lx,
      c: () => ox,
      f: () => Yx,
      h: () => ex,
      l: () => Bx,
      p: () => cx,
      r: () => hx,
      t: () => dx,
      x: () => qx
    });
    var Zx = gx(6816);
    const Px = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Ux = Px;

    function bx(xx) {
      Ux = null !== xx && void 0 !== xx ? xx : Px
    }

    function Fx() {
      return Ux
    }
    const fx = new Set,
      zx = new Set;
    let kx = -1;
    const sx = new Set,
      ax = new Set;
    let wx = 0,
      Nx = 0;
    const lx = new Set,
      Ix = new Set;

    function cx(xx) {
      return fx.add(xx), () => {
        fx.delete(xx)
      }
    }

    function vx(xx, px) {
      for (const Zx of fx) try {
        Zx(xx)
      } catch (gx) {
        px(gx)
      }
    }

    function dx(xx) {
      return zx.add(xx), () => {
        zx.delete(xx)
      }
    }

    function Yx(xx, px) {
      const gx = kx < 0 ? 0 : xx - kx;
      kx = xx;
      for (const Px of zx) try {
        Px(gx)
      } catch (Zx) {
        px(Zx)
      }
    }

    function qx(xx) {
      return sx.add(xx), () => {
        sx.delete(xx)
      }
    }

    function hx(xx) {
      return ax.add(xx), () => {
        ax.delete(xx)
      }
    }
    let nx = 0;

    function ox(xx) {
      nx += xx
    }

    function Lx() {
      const xx = nx;
      return nx = 0, xx
    }

    function Tx(xx) {
      return lx.add(xx), () => {
        lx.delete(xx)
      }
    }

    function Cx(xx) {
      return Ix.add(xx), () => {
        Ix.delete(xx)
      }
    }

    function Hx() {
      wx = 0, Nx = 0, kx = -1
    }

    function Bx(xx, px) {
      if ("paced" === xx) return Nx += px, null;
      if ("drawn" !== xx && "skipped" !== xx) return null;
      const gx = px + Nx;
      return Nx = 0, gx
    }

    function ex(xx, px, gx, Px) {
      const Ux = (0, Zx.g)(px),
        bx = xx > 0 ? performance.now() : 0;
      for (let Zx = 0; Zx < xx; Zx++)
        for (const xx of lx) try {
          xx()
        } catch (Fx) {
          Px(Fx)
        }
      if (xx > 0 && ox(performance.now() - bx), null !== gx) {
        for (const xx of sx) try {
          xx(gx)
        } catch (Fx) {
          Px(Fx)
        }
        wx += gx
      }
      if ("drawn" === px) {
        const xx = wx;
        wx = 0;
        for (const px of ax) try {
          px(xx)
        } catch (Fx) {
          Px(Fx)
        }
      }
      for (const Zx of Ix) try {
        Zx(xx, Ux)
      } catch (Fx) {
        Px(Fx)
      }
    }
  },
  6832: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      g: () => Ux,
      j: () => Fx
    });
    var Zx = gx(3846),
      Px = gx(6839);

    function Ux(xx) {
      let {
        action: px,
        flags: gx
      } = xx;
      return "mid-fire" === px && 0 !== (gx & Zx.c.AltLeftClick)
    }
    const bx = new Set;

    function Fx(xx) {
      return bx.add(xx), () => {
        bx.delete(xx)
      }
    }

    function fx(xx) {
      const px = Px.d[255 & xx];
      if (void 0 === px) return;
      const gx = xx >>> 8 & 255,
        Ux = {
          action: px,
          down: 0 !== (gx & Zx.c.Down),
          flags: gx,
          press: xx >>> 16
        };
      for (const Zx of bx) Zx(Ux)
    }
  },
  6839: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      h: () => Ux,
      j: () => bx,
      k: () => Zx,
      n: () => Fx
    });
    const Zx = {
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
      Px = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Ux = {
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
      bx = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Fx = [16]
  },
  6843: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      f: () => bx,
      i: () => zx
    });
    var Zx = gx(3846),
      Px = gx(3851);
    const Ux = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function bx(xx) {
      return xx instanceof HTMLElement && (!!(xx.isContentEditable || xx instanceof HTMLTextAreaElement || xx instanceof HTMLSelectElement) || xx instanceof HTMLInputElement && !Ux.has(xx.type))
    }

    function Fx(xx) {
      let px = null;
      const gx = gx => {
          const Px = bx(gx);
          Px !== px && (px = Px, xx(Zx.i.UiCapture, Zx.y.Keyboard, 0, 0, Px ? Zx.y.Keyboard : 0))
        },
        Px = xx => {
          gx(xx.target)
        },
        Ux = xx => {
          gx(xx.relatedTarget)
        },
        Fx = () => {
          gx(document.activeElement)
        },
        fx = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Px, fx), document.addEventListener("focusout", Ux, fx), document.addEventListener("keydown", Fx, fx), gx(document.activeElement), () => {
        document.removeEventListener("focusin", Px, fx), document.removeEventListener("focusout", Ux, fx), document.removeEventListener("keydown", Fx, fx)
      }
    }
    const fx = new Map;

    function zx(xx, px) {
      var gx;
      let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      fx.set(Zx, (null !== (gx = fx.get(Zx)) && void 0 !== gx ? gx : 0) & ~xx | px & xx);
      let Ux = 0;
      for (const Px of fx.values()) Ux |= Px;
      return (0, Px.J)(xx, Ux & xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);