export const id = 113;
export const ids = [113];
export const modules = {
  6583: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => us,
      h: () => is
    });
    var fs = xs(1604),
      Bs = xs(19);
    var Gs = xs(456);
    var Ys = xs(744);
    var Xs = xs(3820),
      rs = xs(6592),
      Es = xs(6620),
      qs = xs(6629);
    class Ns {
      constructor(ss, ds, xs, fs, Bs, Gs) {
        this.id = ss, this.type = ds, this.parameters = xs, this.tearDownNotification = fs, this.onDonePromise = Bs, this.resolveRequest = Gs
      }
    }
    const Ks = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class ws {
      constructor(ss, ds, xs, fs, Bs, Gs) {
        this.id = ss, this.type = ds, this.parameters = xs, this.resolveRequest = fs, this.onDonePromise = Bs, this.tearDownNotification = Gs, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Ys = is[ds];
        if (!Ys) throw console.error(`No QTE implementation registered for type: ${ds}`), new Error(`No QTE implementation registered for type: ${ds}`);
        this.implementation = new Ys(xs, (ss => {
          this.isCompleted = !0, this.resolveRequest(ss)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Bs.k.subscribe("QTEMouseState", (ss => {
          let {
            isDown: ds
          } = ss;
          this.isCompleted || this.implementation.handleMouseInput(ds)
        })), this.stopInputActions = (0, Es.g)((ss => {
          this.isCompleted || !Ks.has(ss.action) && !(0, Es.d)(ss) || this.implementation.handleMouseInput(ss.down)
        })), this.tickSub = Bs.k.subscribe("noaTick", (ss => {
          if (this.isCompleted) return;
          const ds = ss / 1e3;
          this.implementation.handleTick(ds)
        })), this.stopShellTicks = (0, rs.u)((() => {
          this.isCompleted || this.implementation.handleTick(Xs.r / 1e3)
        }))
      }
      cleanup() {
        var ss, ds;
        this.mouseSub && (Bs.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ss = this.stopInputActions) || void 0 === ss || ss.call(this), this.stopInputActions = null, null === (ds = this.stopShellTicks) || void 0 === ds || ds.call(this), this.stopShellTicks = null, this.tickSub && (Bs.k.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Ls = new fs.e,
      Vs = new Map;
    let Fs = null;
    const is = {
      progressBar: class {
        constructor(ss, ds, xs) {
          var fs, Bs, Gs, Ys;
          this.resolveRequest = ds, this.tearDownNotification = xs, this.progress = 0, this.Zf = void 0, this.Cf = void 0, this.Af = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Xs = ss;
          this.Zf = null !== (fs = Xs.Zf) && void 0 !== fs ? fs : .075, this.Cf = null !== (Bs = Xs.Cf) && void 0 !== Bs ? Bs : 1, this.progress = null !== (Gs = Xs.yf) && void 0 !== Gs ? Gs : 30, this.Af = null !== (Ys = Xs.Af) && void 0 !== Ys && Ys, this.parameters = Xs
        }
        handleMouseInput(ss) {
          ss && !this.isCompleted && (this.clickCount++, this.progress += this.Cf, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Zf, this.Af && this.progress <= 0) this.complete(!1);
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
        constructor(ss, ds, xs) {
          var fs;
          this.resolveRequest = ds, this.tearDownNotification = xs, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ss, this.timeWindowMs = null !== (fs = this.parameters.Qf) && void 0 !== fs ? fs : 3e3, this.startTime = Date.now()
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
            ds = Math.max(0, this.timeWindowMs - ss);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: ds,
              Qf: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ss, ds, xs) {
          var fs;
          this.resolveRequest = ds, this.tearDownNotification = xs, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Bs = ss;
          this.parameters = {
            ...Bs,
            Mf: Gs.e.clamp(Bs.Mf, .05, 1)
          }, this.progress = null !== (fs = Bs.yf) && void 0 !== fs ? fs : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += ss * this.parameters.tf * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ss = Gs.e.clamp(1 - .7 * this.parameters.hf, 0, 1.4);
          return Math.floor(60 * ss + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Df : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Gs.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ss = this.parameters.Mf / 2,
            ds = ss,
            xs = 1 - ss;
          this.catchZonePosition <= ds ? (this.catchZonePosition = ds, this.catchZoneVelocity = 0) : this.catchZonePosition >= xs && (this.catchZonePosition = xs, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ss = this.parameters.Mf / 2;
          return this.moverPosition >= this.catchZonePosition - ss && this.moverPosition <= this.catchZonePosition + ss
        }
        updateProgress(ss) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.sJ * ss : this.progress -= this.parameters.jJ * ss, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Af && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              Mf: this.parameters.Mf,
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
        constructor(ss, ds, xs) {
          var fs, Bs, Ys, Xs, rs;
          this.resolveRequest = ds, this.tearDownNotification = xs, this.startTime = void 0, this.speed = void 0, this.xJ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Es = ss;
          this.parameters = {
            ...Es,
            speed: null !== (fs = Es.speed) && void 0 !== fs ? fs : .5,
            xJ: Gs.e.clamp(Es.xJ, .05, 1),
            label: null !== (Bs = Es.label) && void 0 !== Bs ? Bs : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Ys = Es.icon) && void 0 !== Ys ? Ys : null,
            scale: null !== (Xs = Es.scale) && void 0 !== Xs ? Xs : 1,
            rotation: null !== (rs = Es.rotation) && void 0 !== rs ? rs : 0
          }, this.speed = this.parameters.speed, this.xJ = this.parameters.xJ, this.startTime = Date.now()
        }
        handleMouseInput(ss) {
          if (ss) {
            this.updateMarkerPosition();
            const ss = Math.abs(this.markerPosition - .5) <= this.xJ / 2;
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
        constructor(ss, ds, xs) {
          this.resolveRequest = ds, this.tearDownNotification = xs, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ss, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ss) {
          if (!ss || this.isCompleted) return;
          const ds = this.getOuterCircleProgress();
          if (ds <= this.parameters.GJ && ds >= -this.parameters.GJ) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.JJ) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Ys.P)(this.parameters.YJ) && this.misses > this.parameters.YJ ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.GJ && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.BJ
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
              JJ: this.parameters.JJ,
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

    function Os() {
      (0, qs.j)(Xs.u.Qte, Fs ? Xs.u.Qte : 0), Fs ? Bs.k.EE("qteStateUpdated", Fs.getState()) : Bs.k.EE("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class ps {
      constructor(ss, ds) {
        this.resultPromise = ss, this.tearDownQTE = ds
      }
      static create(ss, ds, xs) {
        const fs = Promise.race([ss, ds]);
        return new ps(fs, xs)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class us {
      static queueQTE(ss, ds, xs) {
        let fs, Bs;
        const Gs = new Promise((ss => {
            fs = ss
          })),
          Ys = new Promise((ss => {
            Bs = () => {
              ss("qteTornDown")
            }
          })),
          Xs = Promise.race([Gs, Ys]).then((() => {})),
          rs = new Ns(ss, ds, xs, Bs, Xs, fs);
        return Vs.set(ss, rs), Ls.enqueue(rs), Fs || this.processNextQTE(), ps.create(Gs, Ys, Bs)
      }
      static async processNextQTE() {
        if (Fs || Ls.cE()) return void(Ls.cE() && Fs && (Fs = null, Os()));
        const ss = await Ls.dequeue();
        if (!Vs.has(ss.id)) return void await this.processNextQTE();
        Vs.delete(ss.id);
        const ds = new ws(ss.id, ss.type, ss.parameters, ss.resolveRequest, ss.onDonePromise, ss.tearDownNotification);
        Fs = ds, Os();
        try {
          await ds.waitUntilDone()
        } catch (xs) {
          console.error("Error while waiting for QTE to resolve:", xs.stack)
        }
        Fs === ds && (Fs.cleanup(), Fs = null, Os()), await this.processNextQTE()
      }
      static cancelQTE(ss) {
        if (Fs && Fs.id === ss) return Fs.tearDown(), Fs = null, Os(), void this.processNextQTE();
        const ds = Vs.get(ss);
        ds && (Vs.delete(ss), ds.tearDownNotification())
      }
      static getCurrentState() {
        return Fs ? Fs.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Fs && (Fs.tearDown(), Fs = null), Vs.forEach(((ss, ds) => {
          this.cancelQTE(ds)
        })), Ls.emptyQueue(), Vs.clear(), Os()
      }
    }
  },
  6592: (ss, ds, xs) => {
    xs.d(ds, {
      B: () => Os,
      E: () => Ys,
      G: () => Xs,
      J: () => bs,
      d: () => Ss,
      h: () => us,
      i: () => Us,
      j: () => vs,
      l: () => is,
      m: () => es,
      p: () => ps,
      t: () => gs,
      u: () => Ws,
      w: () => cs,
      x: () => Hs
    });
    var fs = xs(6595);
    const Bs = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Gs = Bs;

    function Ys(ss) {
      Gs = null !== ss && void 0 !== ss ? ss : Bs
    }

    function Xs() {
      return Gs
    }
    const rs = new Set,
      Es = new Set;
    let qs = -1;
    const Ns = new Set,
      Ks = new Set;
    let ws = 0,
      Ls = 0;
    const Vs = new Set,
      Fs = new Set;

    function is(ss) {
      return rs.add(ss), () => {
        rs.delete(ss)
      }
    }

    function Os(ss, ds) {
      for (const fs of rs) try {
        fs(ss)
      } catch (xs) {
        ds(xs)
      }
    }

    function ps(ss) {
      return Es.add(ss), () => {
        Es.delete(ss)
      }
    }

    function us(ss, ds) {
      const xs = qs < 0 ? 0 : ss - qs;
      qs = ss;
      for (const Bs of Es) try {
        Bs(xs)
      } catch (fs) {
        ds(fs)
      }
    }

    function gs(ss) {
      return Ns.add(ss), () => {
        Ns.delete(ss)
      }
    }

    function es(ss) {
      return Ks.add(ss), () => {
        Ks.delete(ss)
      }
    }
    let Rs = 0;

    function Ss(ss) {
      Rs += ss
    }

    function bs() {
      const ss = Rs;
      return Rs = 0, ss
    }

    function Ws(ss) {
      return Vs.add(ss), () => {
        Vs.delete(ss)
      }
    }

    function cs(ss) {
      return Fs.add(ss), () => {
        Fs.delete(ss)
      }
    }

    function Hs() {
      ws = 0, Ls = 0, qs = -1
    }

    function vs(ss, ds) {
      if ("paced" === ss) return Ls += ds, null;
      if ("drawn" !== ss && "skipped" !== ss) return null;
      const xs = ds + Ls;
      return Ls = 0, xs
    }

    function Us(ss, ds, xs, Bs) {
      const Gs = (0, fs.l)(ds),
        Ys = ss > 0 ? performance.now() : 0;
      for (let fs = 0; fs < ss; fs++)
        for (const ss of Vs) try {
          ss()
        } catch (Xs) {
          Bs(Xs)
        }
      if (ss > 0 && Ss(performance.now() - Ys), null !== xs) {
        for (const ss of Ns) try {
          ss(xs)
        } catch (Xs) {
          Bs(Xs)
        }
        ws += xs
      }
      if ("drawn" === ds) {
        const ss = ws;
        ws = 0;
        for (const ds of Ks) try {
          ds(ss)
        } catch (Xs) {
          Bs(Xs)
        }
      }
      for (const fs of Fs) try {
        fs(ss, Gs)
      } catch (Xs) {
        Bs(Xs)
      }
    }
  },
  6620: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs,
      d: () => Gs,
      g: () => Xs
    });
    var fs = xs(3820),
      Bs = xs(6624);

    function Gs(ss) {
      let {
        action: ds,
        flags: xs
      } = ss;
      return "mid-fire" === ds && 0 !== (xs & fs.b.AltLeftClick)
    }
    const Ys = new Set;

    function Xs(ss) {
      return Ys.add(ss), () => {
        Ys.delete(ss)
      }
    }

    function rs(ss) {
      const ds = Bs.b[255 & ss];
      if (void 0 === ds) return;
      const xs = ss >>> 8 & 255,
        Gs = {
          action: ds,
          down: 0 !== (xs & fs.b.Down),
          flags: xs,
          press: ss >>> 16
        };
      for (const fs of Ys) fs(Gs)
    }
  },
  6624: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      e: () => Gs,
      h: () => Ys,
      i: () => fs,
      m: () => Xs
    });
    const fs = {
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
      Bs = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Gs = {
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
      Ys = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Xs = [16]
  },
  6629: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      h: () => Ys,
      j: () => Es
    });
    var fs = xs(3820),
      Bs = xs(3825);
    const Gs = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ys(ss) {
      return ss instanceof HTMLElement && (!!(ss.isContentEditable || ss instanceof HTMLTextAreaElement || ss instanceof HTMLSelectElement) || ss instanceof HTMLInputElement && !Gs.has(ss.type))
    }

    function Xs(ss) {
      let ds = null;
      const xs = xs => {
          const Bs = Ys(xs);
          Bs !== ds && (ds = Bs, ss(fs.j.UiCapture, fs.u.Keyboard, 0, 0, Bs ? fs.u.Keyboard : 0))
        },
        Bs = ss => {
          xs(ss.target)
        },
        Gs = ss => {
          xs(ss.relatedTarget)
        },
        Xs = () => {
          xs(document.activeElement)
        },
        rs = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Bs, rs), document.addEventListener("focusout", Gs, rs), document.addEventListener("keydown", Xs, rs), xs(document.activeElement), () => {
        document.removeEventListener("focusin", Bs, rs), document.removeEventListener("focusout", Gs, rs), document.removeEventListener("keydown", Xs, rs)
      }
    }
    const rs = new Map;

    function Es(ss, ds) {
      var xs;
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      rs.set(fs, (null !== (xs = rs.get(fs)) && void 0 !== xs ? xs : 0) & ~ss | ds & ss);
      let Gs = 0;
      for (const Bs of rs.values()) Gs |= Bs;
      return (0, Bs.x)(ss, Gs & ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);