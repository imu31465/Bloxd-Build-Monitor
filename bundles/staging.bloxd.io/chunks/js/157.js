export const id = 157;
export const ids = [157];
export const modules = {
  37193: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      e: () => Sr,
      g: () => Xr,
      j: () => dr,
      l: () => nr,
      n: () => Zr
    });
    var mr = or(2083);
    let xr = !1;
    const Vr = [];

    function Zr(rr) {
      if (rr !== xr) {
        xr = rr;
        for (const rr of Vr) rr()
      }
    }

    function dr(rr) {
      Vr.push(rr)
    }

    function Rr() {
      return xr
    }
    const gr = [];

    function Xr() {
      for (const rr of gr) rr()
    }

    function nr(rr) {
      gr.push(rr)
    }

    function Sr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return xr || (0, mr.isTextEntry)(rr)
    }
  },
  11263: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      d: () => Vr
    });
    var mr = or(2304);
    const xr = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Vr = rr => "string" === typeof rr.icon && "" !== rr.icon && "string" === typeof rr.keycode && xr.test(rr.keycode),
      Zr = rr => "Space" === rr ? "_" : mr.f[rr]
  },
  40270: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      f: () => Zr,
      h: () => dr
    });
    let mr = !1;
    const xr = [];

    function Vr() {
      return mr
    }

    function Zr(rr) {
      if (mr === rr) return !1;
      mr = rr;
      for (const Wr of xr) Wr();
      return !0
    }

    function dr(rr) {
      xr.push(rr)
    }
  },
  40950: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    class mr {
      constructor(rr) {
        this.events = rr, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(rr, Wr) {
        if (null === rr) return this.recent.length = 0, void this.endEpisode(Wr);
        if (this.sampleSum += rr, this.sampleCount++, this.recent.push(rr), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, rr), this.episode.sum += rr, this.episode.count++), this.recent.length < 5) return;
        const or = function(rr) {
          let Wr = 0;
          for (const or of rr) Wr += or;
          return Wr / rr.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? or : Math.min(this.minWindowAvg, or), null === this.episode && or < 20 ? (this.episode = {
          startedAtMs: Wr - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * or,
          count: 5
        }, this.events.onEpisodeStarted(or)) : null !== this.episode && or >= 25 && this.endEpisode(Wr)
      }
      endEpisode(rr) {
        if (null === this.episode) return;
        const {
          startedAtMs: Wr,
          minFps: or,
          sum: mr,
          count: xr
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Wr,
          durationMs: rr - Wr,
          minFps: Vr(or),
          avgFps: Vr(mr / xr)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: xr(this.minWindowAvg),
          fps_avg_bucket: xr(this.sampleSum / this.sampleCount)
        }
      }
    }

    function xr(rr) {
      return rr < 15 ? "<15" : rr < 30 ? "15-30" : rr < 50 ? "30-50" : "50+"
    }

    function Vr(rr) {
      return Math.round(10 * rr) / 10
    }
  },
  40922: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr
    });
    var mr = or(1489);

    function xr(rr) {
      if ("error" === rr.type) {
        const {
          error: Wr,
          filename: or
        } = rr;
        return Wr instanceof Error && (or.startsWith(window.location.origin) || or.startsWith("wasm://"))
      }
      const Wr = rr.reason;
      if (Wr instanceof Error) {
        var or;
        const rr = `${Wr.name}: ${Wr.message}`;
        return !(0, mr.o)(null !== (or = Wr.stack) && void 0 !== or ? or : "") && !(0, mr.j)(rr) && !(0, mr.m)(rr)
      }
      return "string" === typeof Wr && !(0, mr.j)(Wr)
    }
  },
  40927: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => kr
    });
    var mr = or(20),
      xr = or(2347),
      Vr = or(40270),
      Zr = or(25),
      dr = or(1920),
      Rr = or(40933),
      gr = or(37193),
      Xr = or(11263),
      nr = or(2e3),
      Sr = or(40341),
      Er = or(3030),
      Br = or(40936),
      Nr = or(2298),
      Ur = or(37),
      zr = or(40862),
      Dr = or(8738),
      pr = or(5144),
      Kr = or(60);
    const Lr = [...Object.values(Kr.h).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      lr = {
        forward: "forward",
        backward: "backward",
        left: "left",
        right: "right",
        jump: "jump",
        sprint: "sprint",
        crouch: "crouch",
        "primary-fire": "primary",
        "alt-fire": "secondary",
        "mid-fire": "middle"
      };
    const Qr = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class Fr {
      constructor(rr) {
        this.source = rr, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(Dr.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, rr.onBindingsChanged((() => {
          this.keyTable = null
        })), rr.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(rr) {
        return Cr(this.keyListeners, rr)
      }
      onUnboundKey(rr) {
        return this.onKey(((Wr, or, mr, xr, Vr, Zr) => {
          or && xr && !mr && rr(Wr, Zr)
        }))
      }
      onActions(rr) {
        return Cr(this.actionsListeners, rr)
      }
      onPointerLock(rr) {
        return Cr(this.pointerLockListeners, rr)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const rr = this.source.now();
        for (const [Wr, or] of this.pointersDown) {
          if (rr - or < pr.n) return !0;
          this.pointersDown.delete(Wr)
        }
        return !1
      }
      listen(rr, Wr) {
        this.doc = Wr, this.typingTarget = Wr.activeElement, this.typing = this.source.isTyping(Wr.activeElement), this.pointerLocked = null !== Wr.pointerLockElement;
        const or = {
          capture: !0,
          passive: !0
        };
        rr.addEventListener("keydown", (rr => {
          this.updateTyping(ar(rr)), rr.isComposing || this.typing || this.keyDown(rr.code, rr.altKey || rr.ctrlKey || rr.metaKey)
        }), or), rr.addEventListener("keyup", (rr => {
          this.typing || ("MetaLeft" === rr.code || "MetaRight" === rr.code ? this.releaseAll() : this.keyUp((0, Dr.c)(rr.code)))
        }), or);
        const mr = rr => {
          if ("pointerdown" === rr.type ? this.pointersDown.set(rr.pointerId, this.source.now()) : "pointerup" === rr.type && this.pointersDown.delete(rr.pointerId), "mouse" === rr.pointerType && rr.isTrusted) {
            const Wr = ("pointerdown" === rr.type || 0 !== this.gameButtons) && this.source.isOnGame(ar(rr));
            this.setMouseButtons(rr.buttons, rr.altKey || rr.ctrlKey || rr.metaKey, Wr)
          }
        };
        rr.addEventListener("pointerdown", mr, or), rr.addEventListener("pointermove", mr, or), rr.addEventListener("pointerup", mr, or), rr.addEventListener("pointercancel", (rr => {
          this.pointersDown.delete(rr.pointerId)
        }), or), rr.addEventListener("focusin", (rr => {
          this.updateTyping(ar(rr))
        }), or), rr.addEventListener("focusout", (rr => {
          this.updateTyping(rr.relatedTarget)
        }), or), rr.addEventListener("blur", (Wr => {
          Wr.target === rr && this.releaseAll()
        }), or), Wr.addEventListener("visibilitychange", (() => {
          Wr.hidden && this.releaseAll()
        })), Wr.addEventListener("pointerlockchange", (() => {
          const rr = null !== Wr.pointerLockElement;
          if (rr !== this.pointerLocked) {
            this.pointerLocked = rr;
            const Wr = this.source.now();
            for (const or of this.pointerLockListeners) or(rr, Wr)
          }
        }))
      }
      keyDown(rr, Wr) {
        const or = (0, Dr.c)(rr);
        if (0 === this.held[or]) {
          const rr = this.source.now();
          this.press(or, Wr, rr) && this.updateActionBits(rr)
        }
      }
      keyUp(rr) {
        const Wr = this.source.now();
        this.release(rr, Wr) && this.updateActionBits(Wr)
      }
      setMouseButtons(rr, Wr, or) {
        const mr = rr ^ this.mouseButtons;
        if (0 === mr) return;
        const xr = mr & rr;
        this.gameButtons = this.gameButtons & ~xr & rr | (or ? xr : 0), this.mouseButtons = rr, this.mouseShortcut = Wr;
        for (const [Vr, Zr] of Qr) 0 !== (mr & Vr) && (0 === (rr & Vr) ? this.keyUp((0, Dr.c)(Zr)) : !this.typing && this.source.isInPlay() && this.keyDown(Zr, Wr))
      }
      reconcile() {
        const rr = this.playStateChangedAtMs,
          Wr = this.typingTarget;
        if (this.updateTyping(function(rr) {
            return !1 === (null === rr || void 0 === rr ? void 0 : rr.isConnected)
          }(Wr) && null !== this.doc ? this.doc.activeElement : Wr), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const or = Math.max(rr, this.lastRecordMs);
        for (let mr = 0; mr < this.held.length; mr++) {
          const rr = this.held[mr] - 1;
          rr >= 0 && 0 === (2 & rr) && (this.held[mr] = 1 + (8 | rr))
        }
        for (const [mr, xr] of Qr) {
          const rr = (0, Dr.c)(xr);
          0 !== (this.gameButtons & mr) && 0 === this.held[rr] && this.press(rr, this.mouseShortcut, or)
        }
        this.updateActionBits(or)
      }
      releaseAll() {
        this.pointersDown.clear();
        const rr = this.source.now();
        let Wr = !1;
        for (let or = 0; this.heldCount > 0 && or < this.held.length; or++) Wr = this.release(or, rr) || Wr;
        this.mouseButtons = 0, this.gameButtons = 0, Wr && this.updateActionBits(rr)
      }
      press(rr, Wr, or) {
        const mr = this.source.isInPlay(),
          xr = mr ? this.getKeyTable() : null,
          Vr = null === xr || Wr || 1 === xr.bound[rr],
          Zr = null !== xr && 0 !== xr.actionBits[rr];
        return this.held[rr] = 1 + (Vr ? 1 : 0) + (mr ? 2 : 0) + (Zr ? 4 : 0), this.heldCount++, this.emit(rr, !0, Vr, mr, Zr, or), Zr
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(rr, Wr) {
        const or = this.held[rr];
        return 0 !== or && (this.held[rr] = 0, this.heldCount--, this.emit(rr, !1, 0 !== (or - 1 & 1), 0 !== (or - 1 & 2), 0 !== (or - 1 & 4), Wr), 0 !== (or - 1 & 10))
      }
      updateActionBits(rr) {
        let Wr = 0;
        if (this.heldCount > 0) {
          const rr = this.getKeyTable().actionBits;
          for (let or = 0; or < this.held.length; or++) {
            const mr = this.held[or];
            0 !== mr && 0 !== (mr - 1 & 10) && (Wr |= rr[or])
          }
        }
        if (Wr !== this.actionBits) {
          this.actionBits = Wr, this.lastRecordMs = Math.max(this.lastRecordMs, rr);
          for (const or of this.actionsListeners) or(Wr, rr)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(rr, Wr) {
          const or = new Uint8Array(Dr.b.length),
            mr = new Uint16Array(Dr.b.length);
          or[0] = 1;
          for (const xr of Lr) or[(0, Dr.c)(xr)] = 1;
          for (const [xr, Vr] of Object.entries(rr)) {
            if (Wr.has(xr)) continue;
            const rr = lr[xr],
              Zr = void 0 === rr ? 0 : (0, Dr.g)(rr);
            for (const Wr of Vr) {
              const rr = (0, Dr.c)(Wr);
              or[rr] = 1, 0 !== rr && (mr[rr] |= Zr)
            }
          }
          return {
            bound: or,
            actionBits: mr
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(rr) {
        this.typingTarget = rr, this.setTyping(this.source.isTyping(rr))
      }
      setTyping(rr) {
        rr && !this.typing ? (this.typing = !0, this.releaseAll()) : !rr && this.typing && this.playStateChanged(), this.typing = rr
      }
      emit(rr, Wr, or, mr, xr, Vr) {
        const Zr = Dr.b[rr];
        this.lastRecordMs = Math.max(this.lastRecordMs, Vr);
        for (const dr of this.keyListeners) dr(Zr, Wr, or, mr, xr, Vr)
      }
    }

    function ar(rr) {
      var Wr;
      return null !== (Wr = rr.composedPath()[0]) && void 0 !== Wr ? Wr : rr.target
    }

    function Cr(rr, Wr) {
      return rr.push(Wr), () => {
        const or = rr.indexOf(Wr); - 1 !== or && rr.splice(or, 1)
      }
    }
    const Ar = "replayInput",
      fr = new Set([...Nr.J, ...Nr.o].filter((rr => "replayViewerOpen" !== rr && "toggleFreeCam" !== rr)));
    let wr = null;

    function Or() {
      var rr;
      return (null !== (rr = xr.c.get("customButtons")) && void 0 !== rr ? rr : []).filter(Xr.d).map((rr => rr.keycode))
    }

    function kr() {
      return null === wr && "0" !== String(Ur.g.getItem(Ar)) && (wr = new Fr({
        isInPlay: () => "inGame" === mr.d.get("gameState") && !(0, dr.p)() && !(0, Vr.d)() && ! function() {
          var rr, Wr;
          return !0 === (null === (rr = (0, Er.e)()) || void 0 === rr || null === (Wr = rr.client) || void 0 === Wr ? void 0 : Wr.isReplayMode()) || (0, Br.c)()
        }(),
        isTyping: gr.e,
        getBindings: () => ({
          ...Nr.B,
          customButtons: Or(),
          pageKeys: (0, Rr.g)()
        }),
        ignoredActions: fr,
        onBindingsChanged: rr => {
          Zr.l.subscribe("customBindingsChanged", rr), xr.c.subscribe("customButtons", rr), xr.c.subscribeReset(rr), (0, Rr.k)(rr)
        },
        onPlayStateChanged: rr => {
          (0, gr.j)(rr), (0, Vr.h)(rr), (0, dr.A)(rr), Zr.l.subscribe("appManagerUpdated|gameState", rr)
        },
        isOnGame: rr => rr instanceof Element && (0, nr.n)(rr) && !(0, Sr.i)(rr),
        now: zr.b
      }), wr.listen(window, document)), wr
    }
  },
  40341: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr,
      g: () => Nr,
      h: () => xr,
      i: () => dr,
      k: () => gr,
      n: () => Sr
    });
    var mr = or(40347);
    const xr = "data-camera-fade",
      Vr = "data-catches-game-presses",
      Zr = "data-camera-fade-layer";

    function dr(rr) {
      return rr instanceof Element && rr.hasAttribute(Vr)
    }
    let Rr = null;

    function gr(rr) {
      Rr = rr
    }

    function Xr() {
      const rr = document.createElement("div"),
        {
          style: Wr
        } = rr;
      return Wr.position = "absolute", Wr.left = "0", Wr.right = "0", Wr.pointerEvents = "none", rr
    }

    function nr(rr) {
      const Wr = Xr();
      return Wr.style[rr] = "0", Wr.style.height = 100 * mr.b + "%", Wr.style.background = "#000000", Wr.style.pointerEvents = "auto", Sr(Wr), Wr
    }

    function Sr(rr) {
      rr.setAttribute(Vr, "");
      const Wr = ["touchstart", "touchmove", "touchend", "touchcancel"];
      rr.addEventListener("mousedown", Br), rr.addEventListener("contextmenu", Er);
      for (const or of Wr) rr.addEventListener(or, Er);
      return () => {
        rr.removeAttribute(Vr), rr.removeEventListener("mousedown", Br), rr.removeEventListener("contextmenu", Er);
        for (const or of Wr) rr.removeEventListener(or, Er)
      }
    }

    function Er(rr) {
      rr.preventDefault(), rr.stopPropagation()
    }

    function Br(rr) {
      Er(rr);
      const Wr = document.activeElement;
      Wr instanceof HTMLElement && Wr !== document.body && Wr.blur()
    }
    class Nr {
      constructor(rr) {
        this.getContainer = rr, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(rr, Wr) {
        var or;
        if (!this.elements && Wr <= 0) return;
        const {
          fade: mr
        } = this.getElements(), xr = null !== (or = Rr) && void 0 !== or ? or : this.getContainer();
        mr.parentElement !== xr && xr.appendChild(mr);
        const Vr = this.markHost(Wr > 0 ? Rr : null, Wr >= 1);
        (rr !== this.colour || Wr !== this.alpha || Vr) && (rr !== this.colour && (mr.style.background = rr), mr.style.opacity = String(Wr), mr.style.display = Wr > 0 ? "" : "none", this.fadeKeeperHosts(Wr), this.colour = rr, this.alpha = Wr)
      }
      fadeKeeperHosts(rr) {
        var Wr;
        const or = null === (Wr = this.markedHost) || void 0 === Wr ? void 0 : Wr.parentElement;
        if (or)
          for (const mr of or.querySelectorAll("[data-camera-keeper-host]")) mr.style.setProperty("--camera-fade-alpha", String(rr))
      }
      setLetterbox(rr, Wr) {
        if (rr === this.letterbox) return;
        if (!this.elements && !rr) return;
        const {
          top: or,
          bottom: mr
        } = this.getElements();
        this.letterbox = rr;
        const xr = !Wr || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        or.style.transition = xr, mr.style.transition = xr, or.style.transform = rr ? "translateY(0)" : "translateY(-100%)", mr.style.transform = rr ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: rr
        } = this;
        rr && (this.markHost(null, !1), rr.fade.remove(), rr.top.remove(), rr.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(rr, Wr) {
        var or;
        const mr = rr !== this.markedHost;
        if (!mr && Wr === this.markedCovered) return !1;
        var Vr, Zr;
        mr && (null === (Vr = this.markedHost) || void 0 === Vr || null === (Zr = Vr.parentElement) || void 0 === Zr || Zr.removeAttribute(xr));
        return null === rr || void 0 === rr || null === (or = rr.parentElement) || void 0 === or || or.setAttribute(xr, Wr ? "covered" : ""), this.markedHost = rr, this.markedCovered = Wr, mr
      }
      getElements() {
        if (this.elements) return this.elements;
        const rr = nr("top"),
          Wr = nr("bottom");
        rr.style.transform = "translateY(-100%)", Wr.style.transform = "translateY(100%)";
        const or = Xr();
        or.style.top = "0", or.style.bottom = "0", or.style.display = "none", or.setAttribute(Zr, "");
        const mr = this.getContainer();
        return mr.appendChild(rr), mr.appendChild(Wr), rr.getBoundingClientRect(), this.elements = {
          fade: or,
          top: rr,
          bottom: Wr
        }, this.elements
      }
    }
  },
  40347: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr,
      c: () => xr
    });
    const mr = .12,
      xr = 1 - 2 * mr
  },
  40933: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      g: () => dr,
      k: () => Rr
    });
    const mr = new Map,
      xr = [];

    function Vr() {
      for (const rr of xr) rr()
    }

    function Zr(rr) {
      var Wr;
      return mr.set(rr, (null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : 0) + 1), Vr(), () => {
        const Wr = mr.get(rr) - 1;
        0 === Wr ? mr.delete(rr) : mr.set(rr, Wr), Vr()
      }
    }

    function dr() {
      return [...mr.keys()]
    }

    function Rr(rr) {
      xr.push(rr)
    }
  },
  40936: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Sr,
      e: () => dr,
      h: () => nr,
      i: () => gr,
      k: () => Zr,
      o: () => Xr,
      p: () => Rr
    });
    let mr = null,
      xr = null,
      Vr = null;

    function Zr(rr) {
      mr = rr
    }

    function dr() {
      return mr
    }

    function Rr(rr) {
      xr = rr
    }

    function gr() {
      return xr
    }

    function Xr(rr) {
      Vr = rr
    }

    function nr() {
      return Vr
    }

    function Sr() {
      var rr, Wr;
      return !0 === (null === (rr = xr) || void 0 === rr || null === (Wr = rr.currentViewer) || void 0 === Wr ? void 0 : Wr.inPlayback)
    }
  },
  8722: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr,
      d: () => Vr,
      e: () => xr,
      i: () => Zr,
      m: () => Rr,
      p: () => dr
    });
    const mr = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      xr = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Vr = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Zr = 3;

    function dr(rr) {
      return void 0 === rr ? -1 : xr.indexOf(rr)
    }

    function Rr(rr, Wr) {
      return dr(Wr) > dr(rr) ? Wr : rr
    }
  },
  8738: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr,
      c: () => Vr,
      d: () => dr,
      g: () => gr
    });
    const mr = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((rr => `Key${rr}`)), ...Array.from({
        length: 10
      }, ((rr, Wr) => `Digit${Wr}`)), ...Array.from({
        length: 12
      }, ((rr, Wr) => `F${Wr+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((rr, Wr) => `Numpad${Wr}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      xr = new Map(mr.map(((rr, Wr) => [rr, Wr])));

    function Vr(rr) {
      var Wr;
      return null !== (Wr = xr.get(rr)) && void 0 !== Wr ? Wr : 0
    }
    const Zr = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function dr(rr) {
      return /^Key[A-Z]$/.test(rr) ? "letter" : /^(Digit|Numpad)\d$/.test(rr) ? "digit" : Zr.has(rr) ? "symbol" : null
    }
    const Rr = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function gr(rr) {
      return 1 << Rr.indexOf(rr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);