export const id = 113;
export const ids = [113];
export const modules = {
  6492: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Zs,
      f: () => Ds
    });
    var Ps = qs(1637),
      as = qs(28);
    var Ys = qs(450);
    var bs = qs(766);
    var gs = qs(3785),
      vs = qs(6501),
      Fs = qs(6520),
      zs = qs(6537);
    class Xs {
      constructor(ss, Ms, qs, Ps, as, Ys) {
        this.id = ss, this.type = Ms, this.parameters = qs, this.tearDownNotification = Ps, this.onDonePromise = as, this.resolveRequest = Ys
      }
    }
    const ds = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class os {
      constructor(ss, Ms, qs, Ps, as, Ys) {
        this.id = ss, this.type = Ms, this.parameters = qs, this.resolveRequest = Ps, this.onDonePromise = as, this.tearDownNotification = Ys, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const bs = Ds[Ms];
        if (!bs) throw console.error(`No QTE implementation registered for type: ${Ms}`), new Error(`No QTE implementation registered for type: ${Ms}`);
        this.implementation = new bs(qs, (ss => {
          this.isCompleted = !0, this.resolveRequest(ss)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = as.l.subscribe("QTEMouseState", (ss => {
          let {
            isDown: Ms
          } = ss;
          this.isCompleted || this.implementation.handleMouseInput(Ms)
        })), this.stopInputActions = (0, Fs.j)((ss => {
          this.isCompleted || !ds.has(ss.action) && !(0, Fs.f)(ss) || this.implementation.handleMouseInput(ss.down)
        })), this.tickSub = as.l.subscribe("noaTick", (ss => {
          if (this.isCompleted) return;
          const Ms = ss / 1e3;
          this.implementation.handleTick(Ms)
        })), this.stopShellTicks = (0, vs.D)((() => {
          this.isCompleted || this.implementation.handleTick(gs.o / 1e3)
        }))
      }
      cleanup() {
        var ss, Ms;
        this.mouseSub && (as.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ss = this.stopInputActions) || void 0 === ss || ss.call(this), this.stopInputActions = null, null === (Ms = this.stopShellTicks) || void 0 === Ms || Ms.call(this), this.stopShellTicks = null, this.tickSub && (as.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Bs = new Ps.b,
      Os = new Map;
    let is = null;
    const Ds = {
      progressBar: class {
        constructor(ss, Ms, qs) {
          var Ps, as, Ys, bs;
          this.resolveRequest = Ms, this.tearDownNotification = qs, this.progress = 0, this.Dq = void 0, this.tq = void 0, this.Gq = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const gs = ss;
          this.Dq = null !== (Ps = gs.Dq) && void 0 !== Ps ? Ps : .075, this.tq = null !== (as = gs.tq) && void 0 !== as ? as : 1, this.progress = null !== (Ys = gs.iq) && void 0 !== Ys ? Ys : 30, this.Gq = null !== (bs = gs.Gq) && void 0 !== bs && bs, this.parameters = gs
        }
        handleMouseInput(ss) {
          ss && !this.isCompleted && (this.clickCount++, this.progress += this.tq, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Dq, this.Gq && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ss) {
          this.isCompleted = !0, this.resolveRequest(ss)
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
        constructor(ss, Ms, qs) {
          var Ps;
          this.resolveRequest = Ms, this.tearDownNotification = qs, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ss, this.timeWindowMs = null !== (Ps = this.parameters.Qq) && void 0 !== Ps ? Ps : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ss) {
          if (!ss || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ss) {
          this.isCompleted = !0, this.resolveRequest(ss)
        }
        getState() {
          const ss = Date.now() - this.startTime,
            Ms = Math.max(0, this.timeWindowMs - ss);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Ms,
              Qq: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ss, Ms, qs) {
          var Ps;
          this.resolveRequest = Ms, this.tearDownNotification = qs, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const as = ss;
          this.parameters = {
            ...as,
            Sq: Ys.e.clamp(as.Sq, .05, 1)
          }, this.progress = null !== (Ps = as.iq) && void 0 !== Ps ? Ps : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ss) {
          this.isMouseDown = ss
        }
        handleTick(ss) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ss))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ss = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ss * this.parameters.Hq * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ss = Ys.e.clamp(1 - .7 * this.parameters.Kq, 0, 1.4);
          return Math.floor(60 * ss + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.nq : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Ys.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ss = this.parameters.Sq / 2,
            Ms = ss,
            qs = 1 - ss;
          this.catchZonePosition <= Ms ? (this.catchZonePosition = Ms, this.catchZoneVelocity = 0) : this.catchZonePosition >= qs && (this.catchZonePosition = qs, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ss = this.parameters.Sq / 2;
          return this.moverPosition >= this.catchZonePosition - ss && this.moverPosition <= this.catchZonePosition + ss
        }
        updateProgress(ss) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Iq * ss : this.progress -= this.parameters.kq * ss, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Gq && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ss) {
          this.isCompleted = !0, this.resolveRequest(ss)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Sq: this.parameters.Sq,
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
        constructor(ss, Ms, qs) {
          var Ps, as, bs, gs, vs;
          this.resolveRequest = Ms, this.tearDownNotification = qs, this.startTime = void 0, this.speed = void 0, this.Lq = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Fs = ss;
          this.parameters = {
            ...Fs,
            speed: null !== (Ps = Fs.speed) && void 0 !== Ps ? Ps : .5,
            Lq: Ys.e.clamp(Fs.Lq, .05, 1),
            label: null !== (as = Fs.label) && void 0 !== as ? as : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (bs = Fs.icon) && void 0 !== bs ? bs : null,
            scale: null !== (gs = Fs.scale) && void 0 !== gs ? gs : 1,
            rotation: null !== (vs = Fs.rotation) && void 0 !== vs ? vs : 0
          }, this.speed = this.parameters.speed, this.Lq = this.parameters.Lq, this.startTime = Date.now()
        }
        handleMouseInput(ss) {
          if (ss) {
            this.updateMarkerPosition();
            const ss = Math.abs(this.markerPosition - .5) <= this.Lq / 2;
            this.complete(ss)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ss = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ss <= .5 ? 2 * ss : 2 - 2 * ss
        }
        complete(ss) {
          this.isCompleted = !0, this.resolveRequest(ss)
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
        constructor(ss, Ms, qs) {
          this.resolveRequest = Ms, this.tearDownNotification = qs, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ss, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ss) {
          if (!ss || this.isCompleted) return;
          const Ms = this.getOuterCircleProgress();
          if (Ms <= this.parameters.fq && Ms >= -this.parameters.fq) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.lq) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, bs.F)(this.parameters.Rq) && this.misses > this.parameters.Rq ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.fq && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Aq
        }
        complete(ss) {
          this.isCompleted = !0, this.resolveRequest(ss)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              lq: this.parameters.lq,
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

    function ts() {
      (0, zs.e)(gs.t.Qte, is ? gs.t.Qte : 0), is ? as.l.ez("qteStateUpdated", is.getState()) : as.l.ez("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Gs {
      constructor(ss, Ms) {
        this.resultPromise = ss, this.tearDownQTE = Ms
      }
      static create(ss, Ms, qs) {
        const Ps = Promise.race([ss, Ms]);
        return new Gs(Ps, qs)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Zs {
      static queueQTE(ss, Ms, qs) {
        let Ps, as;
        const Ys = new Promise((ss => {
            Ps = ss
          })),
          bs = new Promise((ss => {
            as = () => {
              ss("qteTornDown")
            }
          })),
          gs = Promise.race([Ys, bs]).then((() => {})),
          vs = new Xs(ss, Ms, qs, as, gs, Ps);
        return Os.set(ss, vs), Bs.enqueue(vs), is || this.processNextQTE(), Gs.create(Ys, bs, as)
      }
      static async processNextQTE() {
        if (is || Bs.FX()) return void(Bs.FX() && is && (is = null, ts()));
        const ss = await Bs.dequeue();
        if (!Os.has(ss.id)) return void await this.processNextQTE();
        Os.delete(ss.id);
        const Ms = new os(ss.id, ss.type, ss.parameters, ss.resolveRequest, ss.onDonePromise, ss.tearDownNotification);
        is = Ms, ts();
        try {
          await Ms.waitUntilDone()
        } catch (qs) {
          console.error("Error while waiting for QTE to resolve:", qs.stack)
        }
        is === Ms && (is.cleanup(), is = null, ts()), await this.processNextQTE()
      }
      static cancelQTE(ss) {
        if (is && is.id === ss) return is.tearDown(), is = null, ts(), void this.processNextQTE();
        const Ms = Os.get(ss);
        Ms && (Os.delete(ss), Ms.tearDownNotification())
      }
      static getCurrentState() {
        return is ? is.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        is && (is.tearDown(), is = null), Os.forEach(((ss, Ms) => {
          this.cancelQTE(Ms)
        })), Bs.emptyQueue(), Os.clear(), ts()
      }
    }
  },
  6501: (ss, Ms, qs) => {
    qs.d(Ms, {
      D: () => Ss,
      G: () => ps,
      I: () => Hs,
      K: () => ts,
      N: () => bs,
      Q: () => gs,
      T: () => cs,
      c: () => Es,
      e: () => Zs,
      i: () => ns,
      l: () => Ks,
      p: () => Ds,
      s: () => Qs,
      v: () => Gs,
      z: () => Us
    });
    var Ps = qs(6504);
    const as = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Ys = as;

    function bs(ss) {
      Ys = null !== ss && void 0 !== ss ? ss : as
    }

    function gs() {
      return Ys
    }
    const vs = new Set,
      Fs = new Set;
    let zs = -1;
    const Xs = new Set,
      ds = new Set;
    let os = 0,
      Bs = 0;
    const Os = new Set,
      is = new Set;

    function Ds(ss) {
      return vs.add(ss), () => {
        vs.delete(ss)
      }
    }

    function ts(ss, Ms) {
      for (const Ps of vs) try {
        Ps(ss)
      } catch (qs) {
        Ms(qs)
      }
    }

    function Gs(ss) {
      return Fs.add(ss), () => {
        Fs.delete(ss)
      }
    }

    function Zs(ss, Ms) {
      const qs = zs < 0 ? 0 : ss - zs;
      zs = ss;
      for (const as of Fs) try {
        as(qs)
      } catch (Ps) {
        Ms(Ps)
      }
    }

    function Us(ss) {
      return Xs.add(ss), () => {
        Xs.delete(ss)
      }
    }

    function Qs(ss) {
      return ds.add(ss), () => {
        ds.delete(ss)
      }
    }
    let Ws = 0;

    function Es(ss) {
      Ws += ss
    }

    function cs() {
      const ss = Ws;
      return Ws = 0, ss
    }

    function Ss(ss) {
      return Os.add(ss), () => {
        Os.delete(ss)
      }
    }

    function ps(ss) {
      return is.add(ss), () => {
        is.delete(ss)
      }
    }

    function Hs() {
      os = 0, Bs = 0, zs = -1
    }

    function Ks(ss, Ms) {
      if ("paced" === ss) return Bs += Ms, null;
      if ("drawn" !== ss && "skipped" !== ss) return null;
      const qs = Ms + Bs;
      return Bs = 0, qs
    }

    function ns(ss, Ms, qs, as) {
      const Ys = (0, Ps.k)(Ms),
        bs = ss > 0 ? performance.now() : 0;
      for (let Ps = 0; Ps < ss; Ps++)
        for (const ss of Os) try {
          ss()
        } catch (gs) {
          as(gs)
        }
      if (ss > 0 && Es(performance.now() - bs), null !== qs) {
        for (const ss of Xs) try {
          ss(qs)
        } catch (gs) {
          as(gs)
        }
        os += qs
      }
      if ("drawn" === Ms) {
        const ss = os;
        os = 0;
        for (const Ms of ds) try {
          Ms(ss)
        } catch (gs) {
          as(gs)
        }
      }
      for (const Ps of is) try {
        Ps(ss, Ys)
      } catch (gs) {
        as(gs)
      }
    }
  },
  6520: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs,
      f: () => Ys,
      j: () => gs
    });
    var Ps = qs(3785),
      as = qs(6529);

    function Ys(ss) {
      let {
        action: Ms,
        flags: qs
      } = ss;
      return "mid-fire" === Ms && 0 !== (qs & Ps.b.AltLeftClick)
    }
    const bs = new Set;

    function gs(ss) {
      return bs.add(ss), () => {
        bs.delete(ss)
      }
    }

    function vs(ss) {
      const Ms = as.c[255 & ss];
      if (void 0 === Ms) return;
      const qs = ss >>> 8 & 255,
        Ys = {
          action: Ms,
          down: 0 !== (qs & Ps.b.Down),
          flags: qs,
          press: ss >>> 16
        };
      for (const Ps of bs) Ps(Ys)
    }
  },
  6529: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      f: () => Ys,
      j: () => bs,
      k: () => Ps,
      l: () => gs
    });
    const Ps = {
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
      as = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Ys = {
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
      bs = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      gs = [16]
  },
  6537: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      d: () => bs,
      e: () => Fs
    });
    var Ps = qs(3785),
      as = qs(3793);
    const Ys = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function bs(ss) {
      return ss instanceof HTMLElement && (!!(ss.isContentEditable || ss instanceof HTMLTextAreaElement || ss instanceof HTMLSelectElement) || ss instanceof HTMLInputElement && !Ys.has(ss.type))
    }

    function gs(ss) {
      let Ms = null;
      const qs = qs => {
          const as = bs(qs);
          as !== Ms && (Ms = as, ss(Ps.f.UiCapture, Ps.t.Keyboard, 0, 0, as ? Ps.t.Keyboard : 0))
        },
        as = ss => {
          qs(ss.target)
        },
        Ys = ss => {
          qs(ss.relatedTarget)
        },
        gs = () => {
          qs(document.activeElement)
        },
        vs = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", as, vs), document.addEventListener("focusout", Ys, vs), document.addEventListener("keydown", gs, vs), qs(document.activeElement), () => {
        document.removeEventListener("focusin", as, vs), document.removeEventListener("focusout", Ys, vs), document.removeEventListener("keydown", gs, vs)
      }
    }
    const vs = new Map;

    function Fs(ss, Ms) {
      var qs;
      let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      vs.set(Ps, (null !== (qs = vs.get(Ps)) && void 0 !== qs ? qs : 0) & ~ss | Ms & ss);
      let Ys = 0;
      for (const as of vs.values()) Ys |= as;
      return (0, as.F)(ss, Ys & ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);