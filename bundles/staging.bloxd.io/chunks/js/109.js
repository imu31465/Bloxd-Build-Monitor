export const id = 109;
export const ids = [109];
export const modules = {
  6062: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => xr,
      c: () => Zr
    });
    var pr = tr(1496),
      sr = tr(33);
    var Kr = tr(388);
    var Cr = tr(674);
    var br = tr(3609),
      kr = tr(6067),
      Sr = tr(6089),
      Rr = tr(6096);
    class Nr {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        this.id = rr, this.type = Lr, this.parameters = tr, this.tearDownNotification = pr, this.onDonePromise = sr, this.resolveRequest = Kr
      }
    }
    const yr = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class qr {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        this.id = rr, this.type = Lr, this.parameters = tr, this.resolveRequest = pr, this.onDonePromise = sr, this.tearDownNotification = Kr, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Cr = Zr[Lr];
        if (!Cr) throw console.error(`No QTE implementation registered for type: ${Lr}`), new Error(`No QTE implementation registered for type: ${Lr}`);
        this.implementation = new Cr(tr, (rr => {
          this.isCompleted = !0, this.resolveRequest(rr)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = sr.l.subscribe("QTEMouseState", (rr => {
          let {
            isDown: Lr
          } = rr;
          this.isCompleted || this.implementation.handleMouseInput(Lr)
        })), this.stopInputActions = (0, Sr.h)((rr => {
          this.isCompleted || !yr.has(rr.action) && !(0, Sr.f)(rr) || this.implementation.handleMouseInput(rr.down)
        })), this.tickSub = sr.l.subscribe("noaTick", (rr => {
          if (this.isCompleted) return;
          const Lr = rr / 1e3;
          this.implementation.handleTick(Lr)
        })), this.stopShellTicks = (0, kr.y)((() => {
          this.isCompleted || this.implementation.handleTick(br.p / 1e3)
        }))
      }
      cleanup() {
        var rr, Lr;
        this.mouseSub && (sr.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (rr = this.stopInputActions) || void 0 === rr || rr.call(this), this.stopInputActions = null, null === (Lr = this.stopShellTicks) || void 0 === Lr || Lr.call(this), this.stopShellTicks = null, this.tickSub && (sr.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Br = new pr.d,
      ar = new Map;
    let er = null;
    const Zr = {
      progressBar: class {
        constructor(rr, Lr, tr) {
          var pr, sr, Kr, Cr;
          this.resolveRequest = Lr, this.tearDownNotification = tr, this.progress = 0, this.fp = void 0, this.Hp = void 0, this.Ep = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const br = rr;
          this.fp = null !== (pr = br.fp) && void 0 !== pr ? pr : .075, this.Hp = null !== (sr = br.Hp) && void 0 !== sr ? sr : 1, this.progress = null !== (Kr = br.lp) && void 0 !== Kr ? Kr : 30, this.Ep = null !== (Cr = br.Ep) && void 0 !== Cr && Cr, this.parameters = br
        }
        handleMouseInput(rr) {
          rr && !this.isCompleted && (this.clickCount++, this.progress += this.Hp, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.fp, this.Ep && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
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
        constructor(rr, Lr, tr) {
          var pr;
          this.resolveRequest = Lr, this.tearDownNotification = tr, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = rr, this.timeWindowMs = null !== (pr = this.parameters.np) && void 0 !== pr ? pr : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(rr) {
          if (!rr || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
        }
        getState() {
          const rr = Date.now() - this.startTime,
            Lr = Math.max(0, this.timeWindowMs - rr);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Lr,
              np: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(rr, Lr, tr) {
          var pr;
          this.resolveRequest = Lr, this.tearDownNotification = tr, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const sr = rr;
          this.parameters = {
            ...sr,
            Wp: Kr.d.clamp(sr.Wp, .05, 1)
          }, this.progress = null !== (pr = sr.lp) && void 0 !== pr ? pr : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(rr) {
          this.isMouseDown = rr
        }
        handleTick(rr) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(rr))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const rr = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += rr * this.parameters.Pp * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const rr = Kr.d.clamp(1 - .7 * this.parameters.Op, 0, 1.4);
          return Math.floor(60 * rr + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Ap : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Kr.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const rr = this.parameters.Wp / 2,
            Lr = rr,
            tr = 1 - rr;
          this.catchZonePosition <= Lr ? (this.catchZonePosition = Lr, this.catchZoneVelocity = 0) : this.catchZonePosition >= tr && (this.catchZonePosition = tr, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const rr = this.parameters.Wp / 2;
          return this.moverPosition >= this.catchZonePosition - rr && this.moverPosition <= this.catchZonePosition + rr
        }
        updateProgress(rr) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.dp * rr : this.progress -= this.parameters.Ip * rr, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Ep && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Wp: this.parameters.Wp,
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
        constructor(rr, Lr, tr) {
          var pr, sr, Cr, br, kr;
          this.resolveRequest = Lr, this.tearDownNotification = tr, this.startTime = void 0, this.speed = void 0, this.Mp = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Sr = rr;
          this.parameters = {
            ...Sr,
            speed: null !== (pr = Sr.speed) && void 0 !== pr ? pr : .5,
            Mp: Kr.d.clamp(Sr.Mp, .05, 1),
            label: null !== (sr = Sr.label) && void 0 !== sr ? sr : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Cr = Sr.icon) && void 0 !== Cr ? Cr : null,
            scale: null !== (br = Sr.scale) && void 0 !== br ? br : 1,
            rotation: null !== (kr = Sr.rotation) && void 0 !== kr ? kr : 0
          }, this.speed = this.parameters.speed, this.Mp = this.parameters.Mp, this.startTime = Date.now()
        }
        handleMouseInput(rr) {
          if (rr) {
            this.updateMarkerPosition();
            const rr = Math.abs(this.markerPosition - .5) <= this.Mp / 2;
            this.complete(rr)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const rr = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = rr <= .5 ? 2 * rr : 2 - 2 * rr
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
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
        constructor(rr, Lr, tr) {
          this.resolveRequest = Lr, this.tearDownNotification = tr, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = rr, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(rr) {
          if (!rr || this.isCompleted) return;
          const Lr = this.getOuterCircleProgress();
          if (Lr <= this.parameters.Qp && Lr >= -this.parameters.Qp) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.mp) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Cr.R)(this.parameters.Vp) && this.misses > this.parameters.Vp ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Qp && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Gp
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              mp: this.parameters.mp,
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

    function vr() {
      (0, Rr.i)(br.v.Qte, er ? br.v.Qte : 0), er ? sr.l.qN("qteStateUpdated", er.getState()) : sr.l.qN("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class wr {
      constructor(rr, Lr) {
        this.resultPromise = rr, this.tearDownQTE = Lr
      }
      static create(rr, Lr, tr) {
        const pr = Promise.race([rr, Lr]);
        return new wr(pr, tr)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class xr {
      static queueQTE(rr, Lr, tr) {
        let pr, sr;
        const Kr = new Promise((rr => {
            pr = rr
          })),
          Cr = new Promise((rr => {
            sr = () => {
              rr("qteTornDown")
            }
          })),
          br = Promise.race([Kr, Cr]).then((() => {})),
          kr = new Nr(rr, Lr, tr, sr, br, pr);
        return ar.set(rr, kr), Br.enqueue(kr), er || this.processNextQTE(), wr.create(Kr, Cr, sr)
      }
      static async processNextQTE() {
        if (er || Br.iN()) return void(Br.iN() && er && (er = null, vr()));
        const rr = await Br.dequeue();
        if (!ar.has(rr.id)) return void await this.processNextQTE();
        ar.delete(rr.id);
        const Lr = new qr(rr.id, rr.type, rr.parameters, rr.resolveRequest, rr.onDonePromise, rr.tearDownNotification);
        er = Lr, vr();
        try {
          await Lr.waitUntilDone()
        } catch (tr) {
          console.error("Error while waiting for QTE to resolve:", tr.stack)
        }
        er === Lr && (er.cleanup(), er = null, vr()), await this.processNextQTE()
      }
      static cancelQTE(rr) {
        if (er && er.id === rr) return er.tearDown(), er = null, vr(), void this.processNextQTE();
        const Lr = ar.get(rr);
        Lr && (ar.delete(rr), Lr.tearDownNotification())
      }
      static getCurrentState() {
        return er ? er.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        er && (er.tearDown(), er = null), ar.forEach(((rr, Lr) => {
          this.cancelQTE(Lr)
        })), Br.emptyQueue(), ar.clear(), vr()
      }
    }
  },
  6067: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => Hr,
      C: () => Er,
      D: () => vr,
      E: () => Cr,
      H: () => br,
      L: () => fr,
      d: () => lr,
      h: () => xr,
      k: () => Fr,
      o: () => Yr,
      q: () => Zr,
      t: () => gr,
      v: () => wr,
      w: () => jr,
      y: () => ur
    });
    var pr = tr(6074);
    const sr = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Kr = sr;

    function Cr(rr) {
      Kr = null !== rr && void 0 !== rr ? rr : sr
    }

    function br() {
      return Kr
    }
    const kr = new Set,
      Sr = new Set;
    let Rr = -1;
    const Nr = new Set,
      yr = new Set;
    let qr = 0,
      Br = 0;
    const ar = new Set,
      er = new Set;

    function Zr(rr) {
      return kr.add(rr), () => {
        kr.delete(rr)
      }
    }

    function vr(rr, Lr) {
      for (const pr of kr) try {
        pr(rr)
      } catch (tr) {
        Lr(tr)
      }
    }

    function wr(rr) {
      return Sr.add(rr), () => {
        Sr.delete(rr)
      }
    }

    function xr(rr, Lr) {
      const tr = Rr < 0 ? 0 : rr - Rr;
      Rr = rr;
      for (const sr of Sr) try {
        sr(tr)
      } catch (pr) {
        Lr(pr)
      }
    }

    function jr(rr) {
      return Nr.add(rr), () => {
        Nr.delete(rr)
      }
    }

    function gr(rr) {
      return yr.add(rr), () => {
        yr.delete(rr)
      }
    }
    let cr = 0;

    function lr(rr) {
      cr += rr
    }

    function fr() {
      const rr = cr;
      return cr = 0, rr
    }

    function ur(rr) {
      return ar.add(rr), () => {
        ar.delete(rr)
      }
    }

    function Hr(rr) {
      return er.add(rr), () => {
        er.delete(rr)
      }
    }

    function Er() {
      qr = 0, Br = 0, Rr = -1
    }

    function Yr(rr, Lr) {
      if ("paced" === rr) return Br += Lr, null;
      if ("drawn" !== rr && "skipped" !== rr) return null;
      const tr = Lr + Br;
      return Br = 0, tr
    }

    function Fr(rr, Lr, tr, sr) {
      const Kr = (0, pr.e)(Lr),
        Cr = rr > 0 ? performance.now() : 0;
      for (let pr = 0; pr < rr; pr++)
        for (const rr of ar) try {
          rr()
        } catch (br) {
          sr(br)
        }
      if (rr > 0 && lr(performance.now() - Cr), null !== tr) {
        for (const rr of Nr) try {
          rr(tr)
        } catch (br) {
          sr(br)
        }
        qr += tr
      }
      if ("drawn" === Lr) {
        const rr = qr;
        qr = 0;
        for (const Lr of yr) try {
          Lr(rr)
        } catch (br) {
          sr(br)
        }
      }
      for (const pr of er) try {
        pr(rr, Kr)
      } catch (br) {
        sr(br)
      }
    }
  },
  6089: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr,
      f: () => Kr,
      h: () => br
    });
    var pr = tr(3609),
      sr = tr(6093);

    function Kr(rr) {
      let {
        action: Lr,
        flags: tr
      } = rr;
      return "mid-fire" === Lr && 0 !== (tr & pr.c.AltLeftClick)
    }
    const Cr = new Set;

    function br(rr) {
      return Cr.add(rr), () => {
        Cr.delete(rr)
      }
    }

    function kr(rr) {
      const Lr = sr.e[255 & rr];
      if (void 0 === Lr) return;
      const tr = rr >>> 8 & 255,
        Kr = {
          action: Lr,
          down: 0 !== (tr & pr.c.Down),
          flags: tr,
          press: rr >>> 16
        };
      for (const pr of Cr) pr(Kr)
    }
  },
  6093: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      f: () => Kr,
      i: () => Cr,
      l: () => pr,
      o: () => br
    });
    const pr = {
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
      sr = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Kr = {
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
      Cr = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      br = [16]
  },
  6096: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      g: () => Cr,
      i: () => Sr
    });
    var pr = tr(3609),
      sr = tr(3617);
    const Kr = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Cr(rr) {
      return rr instanceof HTMLElement && (!!(rr.isContentEditable || rr instanceof HTMLTextAreaElement || rr instanceof HTMLSelectElement) || rr instanceof HTMLInputElement && !Kr.has(rr.type))
    }

    function br(rr) {
      let Lr = null;
      const tr = tr => {
          const sr = Cr(tr);
          sr !== Lr && (Lr = sr, rr(pr.f.UiCapture, pr.v.Keyboard, 0, 0, sr ? pr.v.Keyboard : 0))
        },
        sr = rr => {
          tr(rr.target)
        },
        Kr = rr => {
          tr(rr.relatedTarget)
        },
        br = () => {
          tr(document.activeElement)
        },
        kr = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", sr, kr), document.addEventListener("focusout", Kr, kr), document.addEventListener("keydown", br, kr), tr(document.activeElement), () => {
        document.removeEventListener("focusin", sr, kr), document.removeEventListener("focusout", Kr, kr), document.removeEventListener("keydown", br, kr)
      }
    }
    const kr = new Map;

    function Sr(rr, Lr) {
      var tr;
      let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      kr.set(pr, (null !== (tr = kr.get(pr)) && void 0 !== tr ? tr : 0) & ~rr | Lr & rr);
      let Kr = 0;
      for (const sr of kr.values()) Kr |= sr;
      return (0, sr.D)(rr, Kr & rr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);