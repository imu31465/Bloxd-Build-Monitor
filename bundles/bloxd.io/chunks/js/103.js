export const id = 103;
export const ids = [103];
export const modules = {
  5905: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ns,
      d: () => ys
    });
    var Ts = fs(1448),
      ws = fs(28);
    var Ds = fs(351);
    var Ks = fs(641);
    var ls = fs(3480),
      Fs = fs(5913),
      vs = fs(5937),
      Us = fs(5950);
    class Hs {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        this.id = ss, this.type = Qs, this.parameters = fs, this.tearDownNotification = Ts, this.onDonePromise = ws, this.resolveRequest = Ds
      }
    }
    const as = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Bs {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        this.id = ss, this.type = Qs, this.parameters = fs, this.resolveRequest = Ts, this.onDonePromise = ws, this.tearDownNotification = Ds, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Ks = ys[Qs];
        if (!Ks) throw console.error(`No QTE implementation registered for type: ${Qs}`), new Error(`No QTE implementation registered for type: ${Qs}`);
        this.implementation = new Ks(fs, (ss => {
          this.isCompleted = !0, this.resolveRequest(ss)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = ws.k.subscribe("QTEMouseState", (ss => {
          let {
            isDown: Qs
          } = ss;
          this.isCompleted || this.implementation.handleMouseInput(Qs)
        })), this.stopInputActions = (0, vs.i)((ss => {
          this.isCompleted || !as.has(ss.action) && !(0, vs.f)(ss) || this.implementation.handleMouseInput(ss.down)
        })), this.tickSub = ws.k.subscribe("noaTick", (ss => {
          if (this.isCompleted) return;
          const Qs = ss / 1e3;
          this.implementation.handleTick(Qs)
        })), this.stopShellTicks = (0, Fs.v)((() => {
          this.isCompleted || this.implementation.handleTick(ls.t / 1e3)
        }))
      }
      cleanup() {
        var ss, Qs;
        this.mouseSub && (ws.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ss = this.stopInputActions) || void 0 === ss || ss.call(this), this.stopInputActions = null, null === (Qs = this.stopShellTicks) || void 0 === Qs || Qs.call(this), this.stopShellTicks = null, this.tickSub && (ws.k.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Os = new Ts.e,
      As = new Map;
    let Ms = null;
    const ys = {
      progressBar: class {
        constructor(ss, Qs, fs) {
          var Ts, ws, Ds, Ks;
          this.resolveRequest = Qs, this.tearDownNotification = fs, this.progress = 0, this.Xf = void 0, this.Rf = void 0, this.Pf = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const ls = ss;
          this.Xf = null !== (Ts = ls.Xf) && void 0 !== Ts ? Ts : .075, this.Rf = null !== (ws = ls.Rf) && void 0 !== ws ? ws : 1, this.progress = null !== (Ds = ls.Wf) && void 0 !== Ds ? Ds : 30, this.Pf = null !== (Ks = ls.Pf) && void 0 !== Ks && Ks, this.parameters = ls
        }
        handleMouseInput(ss) {
          ss && !this.isCompleted && (this.clickCount++, this.progress += this.Rf, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Xf, this.Pf && this.progress <= 0) this.complete(!1);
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
        constructor(ss, Qs, fs) {
          var Ts;
          this.resolveRequest = Qs, this.tearDownNotification = fs, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ss, this.timeWindowMs = null !== (Ts = this.parameters.QT) && void 0 !== Ts ? Ts : 3e3, this.startTime = Date.now()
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
            Qs = Math.max(0, this.timeWindowMs - ss);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Qs,
              QT: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ss, Qs, fs) {
          var Ts;
          this.resolveRequest = Qs, this.tearDownNotification = fs, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const ws = ss;
          this.parameters = {
            ...ws,
            DT: Ds.b.clamp(ws.DT, .05, 1)
          }, this.progress = null !== (Ts = ws.Wf) && void 0 !== Ts ? Ts : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += ss * this.parameters.KT * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ss = Ds.b.clamp(1 - .7 * this.parameters.lT, 0, 1.4);
          return Math.floor(60 * ss + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.FT : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Ds.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ss = this.parameters.DT / 2,
            Qs = ss,
            fs = 1 - ss;
          this.catchZonePosition <= Qs ? (this.catchZonePosition = Qs, this.catchZoneVelocity = 0) : this.catchZonePosition >= fs && (this.catchZonePosition = fs, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ss = this.parameters.DT / 2;
          return this.moverPosition >= this.catchZonePosition - ss && this.moverPosition <= this.catchZonePosition + ss
        }
        updateProgress(ss) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.vT * ss : this.progress -= this.parameters.UT * ss, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Pf && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              DT: this.parameters.DT,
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
        constructor(ss, Qs, fs) {
          var Ts, ws, Ks, ls, Fs;
          this.resolveRequest = Qs, this.tearDownNotification = fs, this.startTime = void 0, this.speed = void 0, this.aT = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const vs = ss;
          this.parameters = {
            ...vs,
            speed: null !== (Ts = vs.speed) && void 0 !== Ts ? Ts : .5,
            aT: Ds.b.clamp(vs.aT, .05, 1),
            label: null !== (ws = vs.label) && void 0 !== ws ? ws : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Ks = vs.icon) && void 0 !== Ks ? Ks : null,
            scale: null !== (ls = vs.scale) && void 0 !== ls ? ls : 1,
            rotation: null !== (Fs = vs.rotation) && void 0 !== Fs ? Fs : 0
          }, this.speed = this.parameters.speed, this.aT = this.parameters.aT, this.startTime = Date.now()
        }
        handleMouseInput(ss) {
          if (ss) {
            this.updateMarkerPosition();
            const ss = Math.abs(this.markerPosition - .5) <= this.aT / 2;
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
        constructor(ss, Qs, fs) {
          this.resolveRequest = Qs, this.tearDownNotification = fs, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ss, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ss) {
          if (!ss || this.isCompleted) return;
          const Qs = this.getOuterCircleProgress();
          if (Qs <= this.parameters.yT && Qs >= -this.parameters.yT) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.AT) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Ks.O)(this.parameters.eT) && this.misses > this.parameters.eT ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.yT && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.MT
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
              AT: this.parameters.AT,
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

    function es() {
      (0, Us.h)(ls.A.Qte, Ms ? ls.A.Qte : 0), Ms ? ws.k.oU("qteStateUpdated", Ms.getState()) : ws.k.oU("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class ns {
      constructor(ss, Qs) {
        this.resultPromise = ss, this.tearDownQTE = Qs
      }
      static create(ss, Qs, fs) {
        const Ts = Promise.race([ss, Qs]);
        return new ns(Ts, fs)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Ns {
      static queueQTE(ss, Qs, fs) {
        let Ts, ws;
        const Ds = new Promise((ss => {
            Ts = ss
          })),
          Ks = new Promise((ss => {
            ws = () => {
              ss("qteTornDown")
            }
          })),
          ls = Promise.race([Ds, Ks]).then((() => {})),
          Fs = new Hs(ss, Qs, fs, ws, ls, Ts);
        return As.set(ss, Fs), Os.enqueue(Fs), Ms || this.processNextQTE(), ns.create(Ds, Ks, ws)
      }
      static async processNextQTE() {
        if (Ms || Os.yH()) return void(Os.yH() && Ms && (Ms = null, es()));
        const ss = await Os.dequeue();
        if (!As.has(ss.id)) return void await this.processNextQTE();
        As.delete(ss.id);
        const Qs = new Bs(ss.id, ss.type, ss.parameters, ss.resolveRequest, ss.onDonePromise, ss.tearDownNotification);
        Ms = Qs, es();
        try {
          await Qs.waitUntilDone()
        } catch (fs) {
          console.error("Error while waiting for QTE to resolve:", fs.stack)
        }
        Ms === Qs && (Ms.cleanup(), Ms = null, es()), await this.processNextQTE()
      }
      static cancelQTE(ss) {
        if (Ms && Ms.id === ss) return Ms.tearDown(), Ms = null, es(), void this.processNextQTE();
        const Qs = As.get(ss);
        Qs && (As.delete(ss), Qs.tearDownNotification())
      }
      static getCurrentState() {
        return Ms ? Ms.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Ms && (Ms.tearDown(), Ms = null), As.forEach(((ss, Qs) => {
          this.cancelQTE(Qs)
        })), Os.emptyQueue(), As.clear(), es()
      }
    }
  },
  5913: (ss, Qs, fs) => {
    fs.d(Qs, {
      C: () => ds,
      D: () => es,
      F: () => Ks,
      G: () => ls,
      J: () => hs,
      c: () => ks,
      f: () => Ns,
      g: () => rs,
      j: () => ts,
      k: () => ys,
      o: () => Gs,
      r: () => ns,
      t: () => cs,
      v: () => Zs,
      y: () => Ls
    });
    var Ts = fs(5918);
    const ws = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Ds = ws;

    function Ks(ss) {
      Ds = null !== ss && void 0 !== ss ? ss : ws
    }

    function ls() {
      return Ds
    }
    const Fs = new Set,
      vs = new Set;
    let Us = -1;
    const Hs = new Set,
      as = new Set;
    let Bs = 0,
      Os = 0;
    const As = new Set,
      Ms = new Set;

    function ys(ss) {
      return Fs.add(ss), () => {
        Fs.delete(ss)
      }
    }

    function es(ss, Qs) {
      for (const Ts of Fs) try {
        Ts(ss)
      } catch (fs) {
        Qs(fs)
      }
    }

    function ns(ss) {
      return vs.add(ss), () => {
        vs.delete(ss)
      }
    }

    function Ns(ss, Qs) {
      const fs = Us < 0 ? 0 : ss - Us;
      Us = ss;
      for (const ws of vs) try {
        ws(fs)
      } catch (Ts) {
        Qs(Ts)
      }
    }

    function cs(ss) {
      return Hs.add(ss), () => {
        Hs.delete(ss)
      }
    }

    function Gs(ss) {
      return as.add(ss), () => {
        as.delete(ss)
      }
    }
    let Cs = 0;

    function ks(ss) {
      Cs += ss
    }

    function hs() {
      const ss = Cs;
      return Cs = 0, ss
    }

    function Zs(ss) {
      return As.add(ss), () => {
        As.delete(ss)
      }
    }

    function Ls(ss) {
      return Ms.add(ss), () => {
        Ms.delete(ss)
      }
    }

    function ds() {
      Bs = 0, Os = 0, Us = -1
    }

    function ts(ss, Qs) {
      if ("paced" === ss) return Os += Qs, null;
      if ("drawn" !== ss && "skipped" !== ss) return null;
      const fs = Qs + Os;
      return Os = 0, fs
    }

    function rs(ss, Qs, fs, ws) {
      const Ds = (0, Ts.f)(Qs),
        Ks = ss > 0 ? performance.now() : 0;
      for (let Ts = 0; Ts < ss; Ts++)
        for (const ss of As) try {
          ss()
        } catch (ls) {
          ws(ls)
        }
      if (ss > 0 && ks(performance.now() - Ks), null !== fs) {
        for (const ss of Hs) try {
          ss(fs)
        } catch (ls) {
          ws(ls)
        }
        Bs += fs
      }
      if ("drawn" === Qs) {
        const ss = Bs;
        Bs = 0;
        for (const Qs of as) try {
          Qs(ss)
        } catch (ls) {
          ws(ls)
        }
      }
      for (const Ts of Ms) try {
        Ts(ss, Ds)
      } catch (ls) {
        ws(ls)
      }
    }
  },
  5937: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Fs,
      f: () => Ds,
      i: () => ls
    });
    var Ts = fs(3480),
      ws = fs(5945);

    function Ds(ss) {
      let {
        action: Qs,
        flags: fs
      } = ss;
      return "mid-fire" === Qs && 0 !== (fs & Ts.d.AltLeftClick)
    }
    const Ks = new Set;

    function ls(ss) {
      return Ks.add(ss), () => {
        Ks.delete(ss)
      }
    }

    function Fs(ss) {
      const Qs = ws.d[255 & ss];
      if (void 0 === Qs) return;
      const fs = ss >>> 8 & 255,
        Ds = {
          action: Qs,
          down: 0 !== (fs & Ts.d.Down),
          flags: fs,
          press: ss >>> 16
        };
      for (const Ts of Ks) Ts(Ds)
    }
  },
  5945: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      g: () => Ds,
      k: () => Ks,
      o: () => Ts,
      q: () => ls
    });
    const Ts = {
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
      ws = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Ds = {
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
      Ks = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      ls = [16]
  },
  5950: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      d: () => Ks,
      h: () => vs
    });
    var Ts = fs(3480),
      ws = fs(3487);
    const Ds = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ks(ss) {
      return ss instanceof HTMLElement && (!!(ss.isContentEditable || ss instanceof HTMLTextAreaElement || ss instanceof HTMLSelectElement) || ss instanceof HTMLInputElement && !Ds.has(ss.type))
    }

    function ls(ss) {
      let Qs = null;
      const fs = fs => {
          const ws = Ks(fs);
          ws !== Qs && (Qs = ws, ss(Ts.g.UiCapture, Ts.A.Keyboard, 0, 0, ws ? Ts.A.Keyboard : 0))
        },
        ws = ss => {
          fs(ss.target)
        },
        Ds = ss => {
          fs(ss.relatedTarget)
        },
        ls = () => {
          fs(document.activeElement)
        },
        Fs = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", ws, Fs), document.addEventListener("focusout", Ds, Fs), document.addEventListener("keydown", ls, Fs), fs(document.activeElement), () => {
        document.removeEventListener("focusin", ws, Fs), document.removeEventListener("focusout", Ds, Fs), document.removeEventListener("keydown", ls, Fs)
      }
    }
    const Fs = new Map;

    function vs(ss, Qs) {
      var fs;
      let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Fs.set(Ts, (null !== (fs = Fs.get(Ts)) && void 0 !== fs ? fs : 0) & ~ss | Qs & ss);
      let Ds = 0;
      for (const ws of Fs.values()) Ds |= ws;
      return (0, ws.C)(ss, Ds & ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);