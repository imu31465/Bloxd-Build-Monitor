export const id = 116;
export const ids = [116];
export const modules = {
  7055: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ms,
      g: () => Ms
    });
    var us = Gs(1575),
      ns = Gs(25);
    var cs = Gs(418);
    var Es = Gs(701);
    var Ks = Gs(3853),
      bs = Gs(7058),
      os = Gs(7083),
      Zs = Gs(7093);
    class Us {
      constructor(ss, ws, Gs, us, ns, cs) {
        this.id = ss, this.type = ws, this.parameters = Gs, this.tearDownNotification = us, this.onDonePromise = ns, this.resolveRequest = cs
      }
    }
    const Ps = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class xs {
      constructor(ss, ws, Gs, us, ns, cs) {
        this.id = ss, this.type = ws, this.parameters = Gs, this.resolveRequest = us, this.onDonePromise = ns, this.tearDownNotification = cs, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Es = Ms[ws];
        if (!Es) throw console.error(`No QTE implementation registered for type: ${ws}`), new Error(`No QTE implementation registered for type: ${ws}`);
        this.implementation = new Es(Gs, (ss => {
          this.isCompleted = !0, this.resolveRequest(ss)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = ns.j.subscribe("QTEMouseState", (ss => {
          let {
            isDown: ws
          } = ss;
          this.isCompleted || this.implementation.handleMouseInput(ws)
        })), this.stopInputActions = (0, os.i)((ss => {
          this.isCompleted || !Ps.has(ss.action) && !(0, os.e)(ss) || this.implementation.handleMouseInput(ss.down)
        })), this.tickSub = ns.j.subscribe("noaTick", (ss => {
          if (this.isCompleted) return;
          const ws = ss / 1e3;
          this.implementation.handleTick(ws)
        })), this.stopShellTicks = (0, bs.x)((() => {
          this.isCompleted || this.implementation.handleTick(Ks.z / 1e3)
        }))
      }
      cleanup() {
        var ss, ws;
        this.mouseSub && (ns.j.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ss = this.stopInputActions) || void 0 === ss || ss.call(this), this.stopInputActions = null, null === (ws = this.stopShellTicks) || void 0 === ws || ws.call(this), this.stopShellTicks = null, this.tickSub && (ns.j.unsubscribe(this.tickSub), this.tickSub = null)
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
    const qs = new us.e,
      ks = new Map;
    let Qs = null;
    const Ms = {
      progressBar: class {
        constructor(ss, ws, Gs) {
          var us, ns, cs, Es;
          this.resolveRequest = ws, this.tearDownNotification = Gs, this.progress = 0, this.Hn = void 0, this.Tn = void 0, this.hn = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Ks = ss;
          this.Hn = null !== (us = Ks.Hn) && void 0 !== us ? us : .075, this.Tn = null !== (ns = Ks.Tn) && void 0 !== ns ? ns : 1, this.progress = null !== (cs = Ks.Bn) && void 0 !== cs ? cs : 30, this.hn = null !== (Es = Ks.hn) && void 0 !== Es && Es, this.parameters = Ks
        }
        handleMouseInput(ss) {
          ss && !this.isCompleted && (this.clickCount++, this.progress += this.Tn, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Hn, this.hn && this.progress <= 0) this.complete(!1);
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
        constructor(ss, ws, Gs) {
          var us;
          this.resolveRequest = ws, this.tearDownNotification = Gs, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ss, this.timeWindowMs = null !== (us = this.parameters.Rn) && void 0 !== us ? us : 3e3, this.startTime = Date.now()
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
            ws = Math.max(0, this.timeWindowMs - ss);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: ws,
              Rn: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ss, ws, Gs) {
          var us;
          this.resolveRequest = ws, this.tearDownNotification = Gs, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const ns = ss;
          this.parameters = {
            ...ns,
            pn: cs.b.clamp(ns.pn, .05, 1)
          }, this.progress = null !== (us = ns.Bn) && void 0 !== us ? us : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += ss * this.parameters.vn * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ss = cs.b.clamp(1 - .7 * this.parameters.Yn, 0, 1.4);
          return Math.floor(60 * ss + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.fn : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = cs.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ss = this.parameters.pn / 2,
            ws = ss,
            Gs = 1 - ss;
          this.catchZonePosition <= ws ? (this.catchZonePosition = ws, this.catchZoneVelocity = 0) : this.catchZonePosition >= Gs && (this.catchZonePosition = Gs, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ss = this.parameters.pn / 2;
          return this.moverPosition >= this.catchZonePosition - ss && this.moverPosition <= this.catchZonePosition + ss
        }
        updateProgress(ss) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Nn * ss : this.progress -= this.parameters.Xn * ss, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.hn && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              pn: this.parameters.pn,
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
        constructor(ss, ws, Gs) {
          var us, ns, Es, Ks, bs;
          this.resolveRequest = ws, this.tearDownNotification = Gs, this.startTime = void 0, this.speed = void 0, this.sc = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const os = ss;
          this.parameters = {
            ...os,
            speed: null !== (us = os.speed) && void 0 !== us ? us : .5,
            sc: cs.b.clamp(os.sc, .05, 1),
            label: null !== (ns = os.label) && void 0 !== ns ? ns : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Es = os.icon) && void 0 !== Es ? Es : null,
            scale: null !== (Ks = os.scale) && void 0 !== Ks ? Ks : 1,
            rotation: null !== (bs = os.rotation) && void 0 !== bs ? bs : 0
          }, this.speed = this.parameters.speed, this.sc = this.parameters.sc, this.startTime = Date.now()
        }
        handleMouseInput(ss) {
          if (ss) {
            this.updateMarkerPosition();
            const ss = Math.abs(this.markerPosition - .5) <= this.sc / 2;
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
        constructor(ss, ws, Gs) {
          this.resolveRequest = ws, this.tearDownNotification = Gs, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ss, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ss) {
          if (!ss || this.isCompleted) return;
          const ws = this.getOuterCircleProgress();
          if (ws <= this.parameters.nc && ws >= -this.parameters.nc) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Gc) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Es.H)(this.parameters.Ec) && this.misses > this.parameters.Ec ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.nc && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.uc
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
              Gc: this.parameters.Gc,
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

    function ls() {
      (0, Zs.f)(Ks.D.Qte, Qs ? Ks.D.Qte : 0), Qs ? ns.j.bo("qteStateUpdated", Qs.getState()) : ns.j.bo("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Cs {
      constructor(ss, ws) {
        this.resultPromise = ss, this.tearDownQTE = ws
      }
      static create(ss, ws, Gs) {
        const us = Promise.race([ss, ws]);
        return new Cs(us, Gs)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class ms {
      static queueQTE(ss, ws, Gs) {
        let us, ns;
        const cs = new Promise((ss => {
            us = ss
          })),
          Es = new Promise((ss => {
            ns = () => {
              ss("qteTornDown")
            }
          })),
          Ks = Promise.race([cs, Es]).then((() => {})),
          bs = new Us(ss, ws, Gs, ns, Ks, us);
        return ks.set(ss, bs), qs.enqueue(bs), Qs || this.processNextQTE(), Cs.create(cs, Es, ns)
      }
      static async processNextQTE() {
        if (Qs || qs.eo()) return void(qs.eo() && Qs && (Qs = null, ls()));
        const ss = await qs.dequeue();
        if (!ks.has(ss.id)) return void await this.processNextQTE();
        ks.delete(ss.id);
        const ws = new xs(ss.id, ss.type, ss.parameters, ss.resolveRequest, ss.onDonePromise, ss.tearDownNotification);
        Qs = ws, ls();
        try {
          await ws.waitUntilDone()
        } catch (Gs) {
          console.error("Error while waiting for QTE to resolve:", Gs.stack)
        }
        Qs === ws && (Qs.cleanup(), Qs = null, ls()), await this.processNextQTE()
      }
      static cancelQTE(ss) {
        if (Qs && Qs.id === ss) return Qs.tearDown(), Qs = null, ls(), void this.processNextQTE();
        const ws = ks.get(ss);
        ws && (ks.delete(ss), ws.tearDownNotification())
      }
      static getCurrentState() {
        return Qs ? Qs.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Qs && (Qs.tearDown(), Qs = null), ks.forEach(((ss, ws) => {
          this.cancelQTE(ws)
        })), qs.emptyQueue(), ks.clear(), ls()
      }
    }
  },
  7058: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => Os,
      C: () => Is,
      G: () => ls,
      K: () => Es,
      N: () => Ks,
      P: () => Fs,
      d: () => ys,
      g: () => ms,
      j: () => Bs,
      k: () => es,
      m: () => Ms,
      q: () => rs,
      s: () => Cs,
      t: () => gs,
      x: () => zs
    });
    var us = Gs(7064);
    const ns = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let cs = ns;

    function Es(ss) {
      cs = null !== ss && void 0 !== ss ? ss : ns
    }

    function Ks() {
      return cs
    }
    const bs = new Set,
      os = new Set;
    let Zs = -1;
    const Us = new Set,
      Ps = new Set;
    let xs = 0,
      qs = 0;
    const ks = new Set,
      Qs = new Set;

    function Ms(ss) {
      return bs.add(ss), () => {
        bs.delete(ss)
      }
    }

    function ls(ss, ws) {
      for (const us of bs) try {
        us(ss)
      } catch (Gs) {
        ws(Gs)
      }
    }

    function Cs(ss) {
      return os.add(ss), () => {
        os.delete(ss)
      }
    }

    function ms(ss, ws) {
      const Gs = Zs < 0 ? 0 : ss - Zs;
      Zs = ss;
      for (const ns of os) try {
        ns(Gs)
      } catch (us) {
        ws(us)
      }
    }

    function gs(ss) {
      return Us.add(ss), () => {
        Us.delete(ss)
      }
    }

    function rs(ss) {
      return Ps.add(ss), () => {
        Ps.delete(ss)
      }
    }
    let Ds = 0;

    function ys(ss) {
      Ds += ss
    }

    function Fs() {
      const ss = Ds;
      return Ds = 0, ss
    }

    function zs(ss) {
      return ks.add(ss), () => {
        ks.delete(ss)
      }
    }

    function Os(ss) {
      return Qs.add(ss), () => {
        Qs.delete(ss)
      }
    }

    function Is() {
      xs = 0, qs = 0, Zs = -1
    }

    function es(ss, ws) {
      if ("paced" === ss) return qs += ws, null;
      if ("drawn" !== ss && "skipped" !== ss) return null;
      const Gs = ws + qs;
      return qs = 0, Gs
    }

    function Bs(ss, ws, Gs, ns) {
      const cs = (0, us.l)(ws),
        Es = ss > 0 ? performance.now() : 0;
      for (let us = 0; us < ss; us++)
        for (const ss of ks) try {
          ss()
        } catch (Ks) {
          ns(Ks)
        }
      if (ss > 0 && ys(performance.now() - Es), null !== Gs) {
        for (const ss of Us) try {
          ss(Gs)
        } catch (Ks) {
          ns(Ks)
        }
        xs += Gs
      }
      if ("drawn" === ws) {
        const ss = xs;
        xs = 0;
        for (const ws of Ps) try {
          ws(ss)
        } catch (Ks) {
          ns(Ks)
        }
      }
      for (const us of Qs) try {
        us(ss, cs)
      } catch (Ks) {
        ns(Ks)
      }
    }
  },
  7083: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      e: () => cs,
      i: () => Ks
    });
    var us = Gs(3853),
      ns = Gs(7089);

    function cs(ss) {
      let {
        action: ws,
        flags: Gs
      } = ss;
      return "mid-fire" === ws && 0 !== (Gs & us.e.AltLeftClick)
    }
    const Es = new Set;

    function Ks(ss) {
      return Es.add(ss), () => {
        Es.delete(ss)
      }
    }

    function bs(ss) {
      const ws = ns.b[255 & ss];
      if (void 0 === ws) return;
      const Gs = ss >>> 8 & 255,
        cs = {
          action: ws,
          down: 0 !== (Gs & us.e.Down),
          flags: Gs,
          press: ss >>> 16
        };
      for (const us of Es) us(cs)
    }
  },
  7089: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      d: () => cs,
      f: () => Es,
      h: () => us,
      j: () => Ks
    });
    const us = {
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
      ns = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      cs = {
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
      Es = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Ks = [16]
  },
  7093: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => Es,
      f: () => os
    });
    var us = Gs(3853),
      ns = Gs(3858);
    const cs = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Es(ss) {
      return ss instanceof HTMLElement && (!!(ss.isContentEditable || ss instanceof HTMLTextAreaElement || ss instanceof HTMLSelectElement) || ss instanceof HTMLInputElement && !cs.has(ss.type))
    }

    function Ks(ss) {
      let ws = null;
      const Gs = Gs => {
          const ns = Es(Gs);
          ns !== ws && (ws = ns, ss(us.l.UiCapture, us.D.Keyboard, 0, 0, ns ? us.D.Keyboard : 0))
        },
        ns = ss => {
          Gs(ss.target)
        },
        cs = ss => {
          Gs(ss.relatedTarget)
        },
        Ks = () => {
          Gs(document.activeElement)
        },
        bs = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", ns, bs), document.addEventListener("focusout", cs, bs), document.addEventListener("keydown", Ks, bs), Gs(document.activeElement), () => {
        document.removeEventListener("focusin", ns, bs), document.removeEventListener("focusout", cs, bs), document.removeEventListener("keydown", Ks, bs)
      }
    }
    const bs = new Map;

    function os(ss, ws) {
      var Gs;
      let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      bs.set(us, (null !== (Gs = bs.get(us)) && void 0 !== Gs ? Gs : 0) & ~ss | ws & ss);
      let cs = 0;
      for (const ns of bs.values()) cs |= ns;
      return (0, ns.I)(ss, cs & ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);