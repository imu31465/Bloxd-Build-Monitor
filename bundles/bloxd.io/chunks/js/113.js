export const id = 113;
export const ids = [113];
export const modules = {
  6638: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => As,
      d: () => Ms
    });
    var ks = ts(1605),
      os = ts(14);
    var Es = ts(404);
    var Ps = ts(707);
    var Os = ts(3811),
      zs = ts(6644),
      hs = ts(6674),
      ps = ts(6691);
    class xs {
      constructor(ss, Cs, ts, ks, os, Es) {
        this.id = ss, this.type = Cs, this.parameters = ts, this.tearDownNotification = ks, this.onDonePromise = os, this.resolveRequest = Es
      }
    }
    const Ds = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class qs {
      constructor(ss, Cs, ts, ks, os, Es) {
        this.id = ss, this.type = Cs, this.parameters = ts, this.resolveRequest = ks, this.onDonePromise = os, this.tearDownNotification = Es, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Ps = Ms[Cs];
        if (!Ps) throw console.error(`No QTE implementation registered for type: ${Cs}`), new Error(`No QTE implementation registered for type: ${Cs}`);
        this.implementation = new Ps(ts, (ss => {
          this.isCompleted = !0, this.resolveRequest(ss)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = os.j.subscribe("QTEMouseState", (ss => {
          let {
            isDown: Cs
          } = ss;
          this.isCompleted || this.implementation.handleMouseInput(Cs)
        })), this.stopInputActions = (0, hs.h)((ss => {
          this.isCompleted || !Ds.has(ss.action) && !(0, hs.d)(ss) || this.implementation.handleMouseInput(ss.down)
        })), this.tickSub = os.j.subscribe("noaTick", (ss => {
          if (this.isCompleted) return;
          const Cs = ss / 1e3;
          this.implementation.handleTick(Cs)
        })), this.stopShellTicks = (0, zs.z)((() => {
          this.isCompleted || this.implementation.handleTick(Os.o / 1e3)
        }))
      }
      cleanup() {
        var ss, Cs;
        this.mouseSub && (os.j.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ss = this.stopInputActions) || void 0 === ss || ss.call(this), this.stopInputActions = null, null === (Cs = this.stopShellTicks) || void 0 === Cs || Cs.call(this), this.stopShellTicks = null, this.tickSub && (os.j.unsubscribe(this.tickSub), this.tickSub = null)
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
    const fs = new ks.c,
      Hs = new Map;
    let Ts = null;
    const Ms = {
      progressBar: class {
        constructor(ss, Cs, ts) {
          var ks, os, Es, Ps;
          this.resolveRequest = Cs, this.tearDownNotification = ts, this.progress = 0, this.lt = void 0, this.Vt = void 0, this.Gt = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Os = ss;
          this.lt = null !== (ks = Os.lt) && void 0 !== ks ? ks : .075, this.Vt = null !== (os = Os.Vt) && void 0 !== os ? os : 1, this.progress = null !== (Es = Os.vt) && void 0 !== Es ? Es : 30, this.Gt = null !== (Ps = Os.Gt) && void 0 !== Ps && Ps, this.parameters = Os
        }
        handleMouseInput(ss) {
          ss && !this.isCompleted && (this.clickCount++, this.progress += this.Vt, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.lt, this.Gt && this.progress <= 0) this.complete(!1);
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
        constructor(ss, Cs, ts) {
          var ks;
          this.resolveRequest = Cs, this.tearDownNotification = ts, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ss, this.timeWindowMs = null !== (ks = this.parameters.bt) && void 0 !== ks ? ks : 3e3, this.startTime = Date.now()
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
            Cs = Math.max(0, this.timeWindowMs - ss);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Cs,
              bt: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ss, Cs, ts) {
          var ks;
          this.resolveRequest = Cs, this.tearDownNotification = ts, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const os = ss;
          this.parameters = {
            ...os,
            Lt: Es.d.clamp(os.Lt, .05, 1)
          }, this.progress = null !== (ks = os.vt) && void 0 !== ks ? ks : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += ss * this.parameters.gt * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ss = Es.d.clamp(1 - .7 * this.parameters.Ut, 0, 1.4);
          return Math.floor(60 * ss + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.yt : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Es.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ss = this.parameters.Lt / 2,
            Cs = ss,
            ts = 1 - ss;
          this.catchZonePosition <= Cs ? (this.catchZonePosition = Cs, this.catchZoneVelocity = 0) : this.catchZonePosition >= ts && (this.catchZonePosition = ts, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ss = this.parameters.Lt / 2;
          return this.moverPosition >= this.catchZonePosition - ss && this.moverPosition <= this.catchZonePosition + ss
        }
        updateProgress(ss) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Wt * ss : this.progress -= this.parameters.rt * ss, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Gt && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              Lt: this.parameters.Lt,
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
        constructor(ss, Cs, ts) {
          var ks, os, Ps, Os, zs;
          this.resolveRequest = Cs, this.tearDownNotification = ts, this.startTime = void 0, this.speed = void 0, this.Qt = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const hs = ss;
          this.parameters = {
            ...hs,
            speed: null !== (ks = hs.speed) && void 0 !== ks ? ks : .5,
            Qt: Es.d.clamp(hs.Qt, .05, 1),
            label: null !== (os = hs.label) && void 0 !== os ? os : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Ps = hs.icon) && void 0 !== Ps ? Ps : null,
            scale: null !== (Os = hs.scale) && void 0 !== Os ? Os : 1,
            rotation: null !== (zs = hs.rotation) && void 0 !== zs ? zs : 0
          }, this.speed = this.parameters.speed, this.Qt = this.parameters.Qt, this.startTime = Date.now()
        }
        handleMouseInput(ss) {
          if (ss) {
            this.updateMarkerPosition();
            const ss = Math.abs(this.markerPosition - .5) <= this.Qt / 2;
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
        constructor(ss, Cs, ts) {
          this.resolveRequest = Cs, this.tearDownNotification = ts, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ss, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ss) {
          if (!ss || this.isCompleted) return;
          const Cs = this.getOuterCircleProgress();
          if (Cs <= this.parameters.et && Cs >= -this.parameters.et) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Yt) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Ps.N)(this.parameters.Nt) && this.misses > this.parameters.Nt ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.et && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.dt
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
              Yt: this.parameters.Yt,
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

    function ws() {
      (0, ps.j)(Os.v.Qte, Ts ? Os.v.Qte : 0), Ts ? os.j.vx("qteStateUpdated", Ts.getState()) : os.j.vx("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Xs {
      constructor(ss, Cs) {
        this.resultPromise = ss, this.tearDownQTE = Cs
      }
      static create(ss, Cs, ts) {
        const ks = Promise.race([ss, Cs]);
        return new Xs(ks, ts)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class As {
      static queueQTE(ss, Cs, ts) {
        let ks, os;
        const Es = new Promise((ss => {
            ks = ss
          })),
          Ps = new Promise((ss => {
            os = () => {
              ss("qteTornDown")
            }
          })),
          Os = Promise.race([Es, Ps]).then((() => {})),
          zs = new xs(ss, Cs, ts, os, Os, ks);
        return Hs.set(ss, zs), fs.enqueue(zs), Ts || this.processNextQTE(), Xs.create(Es, Ps, os)
      }
      static async processNextQTE() {
        if (Ts || fs.Ix()) return void(fs.Ix() && Ts && (Ts = null, ws()));
        const ss = await fs.dequeue();
        if (!Hs.has(ss.id)) return void await this.processNextQTE();
        Hs.delete(ss.id);
        const Cs = new qs(ss.id, ss.type, ss.parameters, ss.resolveRequest, ss.onDonePromise, ss.tearDownNotification);
        Ts = Cs, ws();
        try {
          await Cs.waitUntilDone()
        } catch (ts) {
          console.error("Error while waiting for QTE to resolve:", ts.stack)
        }
        Ts === Cs && (Ts.cleanup(), Ts = null, ws()), await this.processNextQTE()
      }
      static cancelQTE(ss) {
        if (Ts && Ts.id === ss) return Ts.tearDown(), Ts = null, ws(), void this.processNextQTE();
        const Cs = Hs.get(ss);
        Cs && (Hs.delete(ss), Cs.tearDownNotification())
      }
      static getCurrentState() {
        return Ts ? Ts.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Ts && (Ts.tearDown(), Ts = null), Hs.forEach(((ss, Cs) => {
          this.cancelQTE(Cs)
        })), fs.emptyQueue(), Hs.clear(), ws()
      }
    }
  },
  6644: (ss, Cs, ts) => {
    ts.d(Cs, {
      D: () => Gs,
      H: () => as,
      J: () => ws,
      K: () => Ps,
      L: () => Os,
      N: () => ls,
      e: () => vs,
      i: () => As,
      l: () => Bs,
      n: () => Fs,
      p: () => Ms,
      s: () => us,
      u: () => Xs,
      y: () => Ss,
      z: () => Vs
    });
    var ks = ts(6651);
    const os = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Es = os;

    function Ps(ss) {
      Es = null !== ss && void 0 !== ss ? ss : os
    }

    function Os() {
      return Es
    }
    const zs = new Set,
      hs = new Set;
    let ps = -1;
    const xs = new Set,
      Ds = new Set;
    let qs = 0,
      fs = 0;
    const Hs = new Set,
      Ts = new Set;

    function Ms(ss) {
      return zs.add(ss), () => {
        zs.delete(ss)
      }
    }

    function ws(ss, Cs) {
      for (const ks of zs) try {
        ks(ss)
      } catch (ts) {
        Cs(ts)
      }
    }

    function Xs(ss) {
      return hs.add(ss), () => {
        hs.delete(ss)
      }
    }

    function As(ss, Cs) {
      const ts = ps < 0 ? 0 : ss - ps;
      ps = ss;
      for (const os of hs) try {
        os(ts)
      } catch (ks) {
        Cs(ks)
      }
    }

    function Ss(ss) {
      return xs.add(ss), () => {
        xs.delete(ss)
      }
    }

    function us(ss) {
      return Ds.add(ss), () => {
        Ds.delete(ss)
      }
    }
    let ns = 0;

    function vs(ss) {
      ns += ss
    }

    function ls() {
      const ss = ns;
      return ns = 0, ss
    }

    function Vs(ss) {
      return Hs.add(ss), () => {
        Hs.delete(ss)
      }
    }

    function Gs(ss) {
      return Ts.add(ss), () => {
        Ts.delete(ss)
      }
    }

    function as() {
      qs = 0, fs = 0, ps = -1
    }

    function Fs(ss, Cs) {
      if ("paced" === ss) return fs += Cs, null;
      if ("drawn" !== ss && "skipped" !== ss) return null;
      const ts = Cs + fs;
      return fs = 0, ts
    }

    function Bs(ss, Cs, ts, os) {
      const Es = (0, ks.f)(Cs),
        Ps = ss > 0 ? performance.now() : 0;
      for (let ks = 0; ks < ss; ks++)
        for (const ss of Hs) try {
          ss()
        } catch (Os) {
          os(Os)
        }
      if (ss > 0 && vs(performance.now() - Ps), null !== ts) {
        for (const ss of xs) try {
          ss(ts)
        } catch (Os) {
          os(Os)
        }
        qs += ts
      }
      if ("drawn" === Cs) {
        const ss = qs;
        qs = 0;
        for (const Cs of Ds) try {
          Cs(ss)
        } catch (Os) {
          os(Os)
        }
      }
      for (const ks of Ts) try {
        ks(ss, Es)
      } catch (Os) {
        os(Os)
      }
    }
  },
  6674: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs,
      d: () => Es,
      h: () => Os
    });
    var ks = ts(3811),
      os = ts(6683);

    function Es(ss) {
      let {
        action: Cs,
        flags: ts
      } = ss;
      return "mid-fire" === Cs && 0 !== (ts & ks.b.AltLeftClick)
    }
    const Ps = new Set;

    function Os(ss) {
      return Ps.add(ss), () => {
        Ps.delete(ss)
      }
    }

    function zs(ss) {
      const Cs = os.e[255 & ss];
      if (void 0 === Cs) return;
      const ts = ss >>> 8 & 255,
        Es = {
          action: Cs,
          down: 0 !== (ts & ks.b.Down),
          flags: ts,
          press: ss >>> 16
        };
      for (const ks of Ps) ks(Es)
    }
  },
  6683: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      g: () => Es,
      k: () => Ps,
      l: () => ks,
      p: () => Os
    });
    const ks = {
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
      os = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Es = {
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
      Ps = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Os = [16]
  },
  6691: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      f: () => Ps,
      j: () => hs
    });
    var ks = ts(3811),
      os = ts(3816);
    const Es = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ps(ss) {
      return ss instanceof HTMLElement && (!!(ss.isContentEditable || ss instanceof HTMLTextAreaElement || ss instanceof HTMLSelectElement) || ss instanceof HTMLInputElement && !Es.has(ss.type))
    }

    function Os(ss) {
      let Cs = null;
      const ts = ts => {
          const os = Ps(ts);
          os !== Cs && (Cs = os, ss(ks.e.UiCapture, ks.v.Keyboard, 0, 0, os ? ks.v.Keyboard : 0))
        },
        os = ss => {
          ts(ss.target)
        },
        Es = ss => {
          ts(ss.relatedTarget)
        },
        Os = () => {
          ts(document.activeElement)
        },
        zs = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", os, zs), document.addEventListener("focusout", Es, zs), document.addEventListener("keydown", Os, zs), ts(document.activeElement), () => {
        document.removeEventListener("focusin", os, zs), document.removeEventListener("focusout", Es, zs), document.removeEventListener("keydown", Os, zs)
      }
    }
    const zs = new Map;

    function hs(ss, Cs) {
      var ts;
      let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      zs.set(ks, (null !== (ts = zs.get(ks)) && void 0 !== ts ? ts : 0) & ~ss | Cs & ss);
      let Es = 0;
      for (const os of zs.values()) Es |= os;
      return (0, os.H)(ss, Es & ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);