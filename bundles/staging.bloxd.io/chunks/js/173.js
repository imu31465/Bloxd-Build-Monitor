export const id = 173;
export const ids = [173];
export const modules = {
  38212: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      i: () => ew,
      l: () => Kw,
      p: () => pw,
      q: () => tw,
      u: () => jw
    });
    var Fw = Uw(2360);
    let Dw = !1;
    const uw = [];

    function jw(ww) {
      if (ww !== Dw) {
        Dw = ww;
        for (const ww of uw) ww()
      }
    }

    function pw(ww) {
      uw.push(ww)
    }

    function ow() {
      return Dw
    }
    const Lw = [];

    function Kw() {
      for (const ww of Lw) ww()
    }

    function tw(ww) {
      Lw.push(ww)
    }

    function ew() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Dw || (0, Fw.isTextEntry)(ww)
    }
  },
  12105: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      h: () => uw
    });
    var Fw = Uw(2605);
    const Dw = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      uw = ww => "string" === typeof ww.icon && "" !== ww.icon && "string" === typeof ww.keycode && Dw.test(ww.keycode),
      jw = ww => "Space" === ww ? "_" : Fw.j[ww]
  },
  41767: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => jw,
      g: () => pw
    });
    let Fw = !1;
    const Dw = [];

    function uw() {
      return Fw
    }

    function jw(ww) {
      if (Fw === ww) return !1;
      Fw = ww;
      for (const Pw of Dw) Pw();
      return !0
    }

    function pw(ww) {
      Dw.push(ww)
    }
  },
  42476: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw
    });
    class Fw {
      constructor(ww) {
        this.events = ww, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ww, Pw) {
        if (null === ww) return this.recent.length = 0, void this.endEpisode(Pw);
        if (this.sampleSum += ww, this.sampleCount++, this.recent.push(ww), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ww), this.episode.sum += ww, this.episode.count++), this.recent.length < 5) return;
        const Uw = function(ww) {
          let Pw = 0;
          for (const Uw of ww) Pw += Uw;
          return Pw / ww.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Uw : Math.min(this.minWindowAvg, Uw), null === this.episode && Uw < 20 ? (this.episode = {
          startedAtMs: Pw - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Uw,
          count: 5
        }, this.events.onEpisodeStarted(Uw)) : null !== this.episode && Uw >= 25 && this.endEpisode(Pw)
      }
      endEpisode(ww) {
        if (null === this.episode) return;
        const {
          startedAtMs: Pw,
          minFps: Uw,
          sum: Fw,
          count: Dw
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Pw,
          durationMs: ww - Pw,
          minFps: uw(Uw),
          avgFps: uw(Fw / Dw)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Dw(this.minWindowAvg),
          fps_avg_bucket: Dw(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Dw(ww) {
      return ww < 15 ? "<15" : ww < 30 ? "15-30" : ww < 50 ? "30-50" : "50+"
    }

    function uw(ww) {
      return Math.round(10 * ww) / 10
    }
  },
  42458: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw
    });
    var Fw = Uw(1674);

    function Dw(ww) {
      if ("error" === ww.type) {
        const {
          error: Pw,
          filename: Uw
        } = ww;
        return Pw instanceof Error && (Uw.startsWith(window.location.origin) || Uw.startsWith("wasm://"))
      }
      const Pw = ww.reason;
      if (Pw instanceof Error) {
        var Uw;
        const ww = `${Pw.name}: ${Pw.message}`;
        return !(0, Fw.o)(null !== (Uw = Pw.stack) && void 0 !== Uw ? Uw : "") && !(0, Fw.j)(ww) && !(0, Fw.k)(ww)
      }
      return "string" === typeof Pw && !(0, Fw.j)(Pw)
    }
  },
  42460: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => zw
    });
    var Fw = Uw(18),
      Dw = Uw(2654),
      uw = Uw(41767),
      jw = Uw(25),
      pw = Uw(2162),
      ow = Uw(42462),
      Lw = Uw(38212),
      Kw = Uw(12105),
      tw = Uw(2274),
      ew = Uw(41848),
      Qw = Uw(3381),
      hw = Uw(42466),
      Ew = Uw(2597),
      Zw = Uw(36),
      gw = Uw(42399),
      Ww = Uw(9469),
      nw = Uw(5631),
      sw = Uw(63);
    const aw = [...Object.values(sw.g).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Aw = {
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
    const lw = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class dw {
      constructor(ww) {
        this.source = ww, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(Ww.e.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, ww.onBindingsChanged((() => {
          this.keyTable = null
        })), ww.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(ww) {
        return qw(this.keyListeners, ww)
      }
      onUnboundKey(ww) {
        return this.onKey(((Pw, Uw, Fw, Dw, uw, jw) => {
          Uw && Dw && !Fw && ww(Pw, jw)
        }))
      }
      onActions(ww) {
        return qw(this.actionsListeners, ww)
      }
      onPointerLock(ww) {
        return qw(this.pointerLockListeners, ww)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const ww = this.source.now();
        for (const [Pw, Uw] of this.pointersDown) {
          if (ww - Uw < nw.k) return !0;
          this.pointersDown.delete(Pw)
        }
        return !1
      }
      listen(ww, Pw) {
        this.doc = Pw, this.typingTarget = Pw.activeElement, this.typing = this.source.isTyping(Pw.activeElement), this.pointerLocked = null !== Pw.pointerLockElement;
        const Uw = {
          capture: !0,
          passive: !0
        };
        ww.addEventListener("keydown", (ww => {
          this.updateTyping(Hw(ww)), ww.isComposing || this.typing || this.keyDown(ww.code, ww.altKey || ww.ctrlKey || ww.metaKey)
        }), Uw), ww.addEventListener("keyup", (ww => {
          this.typing || ("MetaLeft" === ww.code || "MetaRight" === ww.code ? this.releaseAll() : this.keyUp((0, Ww.i)(ww.code)))
        }), Uw);
        const Fw = ww => {
          if ("pointerdown" === ww.type ? this.pointersDown.set(ww.pointerId, this.source.now()) : "pointerup" === ww.type && this.pointersDown.delete(ww.pointerId), "mouse" === ww.pointerType && ww.isTrusted) {
            const Pw = ("pointerdown" === ww.type || 0 !== this.gameButtons) && this.source.isOnGame(Hw(ww));
            this.setMouseButtons(ww.buttons, ww.altKey || ww.ctrlKey || ww.metaKey, Pw)
          }
        };
        ww.addEventListener("pointerdown", Fw, Uw), ww.addEventListener("pointermove", Fw, Uw), ww.addEventListener("pointerup", Fw, Uw), ww.addEventListener("pointercancel", (ww => {
          this.pointersDown.delete(ww.pointerId)
        }), Uw), ww.addEventListener("focusin", (ww => {
          this.updateTyping(Hw(ww))
        }), Uw), ww.addEventListener("focusout", (ww => {
          this.updateTyping(ww.relatedTarget)
        }), Uw), ww.addEventListener("blur", (Pw => {
          Pw.target === ww && this.releaseAll()
        }), Uw), Pw.addEventListener("visibilitychange", (() => {
          Pw.hidden && this.releaseAll()
        })), Pw.addEventListener("pointerlockchange", (() => {
          const ww = null !== Pw.pointerLockElement;
          if (ww !== this.pointerLocked) {
            this.pointerLocked = ww;
            const Pw = this.source.now();
            for (const Uw of this.pointerLockListeners) Uw(ww, Pw)
          }
        }))
      }
      keyDown(ww, Pw) {
        const Uw = (0, Ww.i)(ww);
        if (0 === this.held[Uw]) {
          const ww = this.source.now();
          this.press(Uw, Pw, ww) && this.updateActionBits(ww)
        }
      }
      keyUp(ww) {
        const Pw = this.source.now();
        this.release(ww, Pw) && this.updateActionBits(Pw)
      }
      setMouseButtons(ww, Pw, Uw) {
        const Fw = ww ^ this.mouseButtons;
        if (0 === Fw) return;
        const Dw = Fw & ww;
        this.gameButtons = this.gameButtons & ~Dw & ww | (Uw ? Dw : 0), this.mouseButtons = ww, this.mouseShortcut = Pw;
        for (const [uw, jw] of lw) 0 !== (Fw & uw) && (0 === (ww & uw) ? this.keyUp((0, Ww.i)(jw)) : !this.typing && this.source.isInPlay() && this.keyDown(jw, Pw))
      }
      reconcile() {
        const ww = this.playStateChangedAtMs,
          Pw = this.typingTarget;
        if (this.updateTyping(function(ww) {
            return !1 === (null === ww || void 0 === ww ? void 0 : ww.isConnected)
          }(Pw) && null !== this.doc ? this.doc.activeElement : Pw), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const Uw = Math.max(ww, this.lastRecordMs);
        for (let Fw = 0; Fw < this.held.length; Fw++) {
          const ww = this.held[Fw] - 1;
          ww >= 0 && 0 === (2 & ww) && (this.held[Fw] = 1 + (8 | ww))
        }
        for (const [Fw, Dw] of lw) {
          const ww = (0, Ww.i)(Dw);
          0 !== (this.gameButtons & Fw) && 0 === this.held[ww] && this.press(ww, this.mouseShortcut, Uw)
        }
        this.updateActionBits(Uw)
      }
      releaseAll() {
        this.pointersDown.clear();
        const ww = this.source.now();
        let Pw = !1;
        for (let Uw = 0; this.heldCount > 0 && Uw < this.held.length; Uw++) Pw = this.release(Uw, ww) || Pw;
        this.mouseButtons = 0, this.gameButtons = 0, Pw && this.updateActionBits(ww)
      }
      press(ww, Pw, Uw) {
        const Fw = this.source.isInPlay(),
          Dw = Fw ? this.getKeyTable() : null,
          uw = null === Dw || Pw || 1 === Dw.bound[ww],
          jw = null !== Dw && 0 !== Dw.actionBits[ww];
        return this.held[ww] = 1 + (uw ? 1 : 0) + (Fw ? 2 : 0) + (jw ? 4 : 0), this.heldCount++, this.emit(ww, !0, uw, Fw, jw, Uw), jw
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(ww, Pw) {
        const Uw = this.held[ww];
        return 0 !== Uw && (this.held[ww] = 0, this.heldCount--, this.emit(ww, !1, 0 !== (Uw - 1 & 1), 0 !== (Uw - 1 & 2), 0 !== (Uw - 1 & 4), Pw), 0 !== (Uw - 1 & 10))
      }
      updateActionBits(ww) {
        let Pw = 0;
        if (this.heldCount > 0) {
          const ww = this.getKeyTable().actionBits;
          for (let Uw = 0; Uw < this.held.length; Uw++) {
            const Fw = this.held[Uw];
            0 !== Fw && 0 !== (Fw - 1 & 10) && (Pw |= ww[Uw])
          }
        }
        if (Pw !== this.actionBits) {
          this.actionBits = Pw, this.lastRecordMs = Math.max(this.lastRecordMs, ww);
          for (const Uw of this.actionsListeners) Uw(Pw, ww)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(ww, Pw) {
          const Uw = new Uint8Array(Ww.e.length),
            Fw = new Uint16Array(Ww.e.length);
          Uw[0] = 1;
          for (const Dw of aw) Uw[(0, Ww.i)(Dw)] = 1;
          for (const [Dw, uw] of Object.entries(ww)) {
            if (Pw.has(Dw)) continue;
            const ww = Aw[Dw],
              jw = void 0 === ww ? 0 : (0, Ww.m)(ww);
            for (const Pw of uw) {
              const ww = (0, Ww.i)(Pw);
              Uw[ww] = 1, 0 !== ww && (Fw[ww] |= jw)
            }
          }
          return {
            bound: Uw,
            actionBits: Fw
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(ww) {
        this.typingTarget = ww, this.setTyping(this.source.isTyping(ww))
      }
      setTyping(ww) {
        ww && !this.typing ? (this.typing = !0, this.releaseAll()) : !ww && this.typing && this.playStateChanged(), this.typing = ww
      }
      emit(ww, Pw, Uw, Fw, Dw, uw) {
        const jw = Ww.e[ww];
        this.lastRecordMs = Math.max(this.lastRecordMs, uw);
        for (const pw of this.keyListeners) pw(jw, Pw, Uw, Fw, Dw, uw)
      }
    }

    function Hw(ww) {
      var Pw;
      return null !== (Pw = ww.composedPath()[0]) && void 0 !== Pw ? Pw : ww.target
    }

    function qw(ww, Pw) {
      return ww.push(Pw), () => {
        const Uw = ww.indexOf(Pw); - 1 !== Uw && ww.splice(Uw, 1)
      }
    }
    const Mw = "replayInput",
      mw = new Set([...Ew.I, ...Ew.l].filter((ww => "replayViewerOpen" !== ww && "toggleFreeCam" !== ww)));
    let fw = null;

    function Bw() {
      var ww;
      return (null !== (ww = Dw.b.get("customButtons")) && void 0 !== ww ? ww : []).filter(Kw.h).map((ww => ww.keycode))
    }

    function zw() {
      return null === fw && "0" !== String(Zw.h.getItem(Mw)) && (fw = new dw({
        isInPlay: () => "inGame" === Fw.d.get("gameState") && !(0, pw.q)() && !(0, uw.b)() && ! function() {
          var ww, Pw;
          return !0 === (null === (ww = (0, Qw.e)()) || void 0 === ww || null === (Pw = ww.client) || void 0 === Pw ? void 0 : Pw.isReplayMode()) || (0, hw.c)()
        }(),
        isTyping: Lw.i,
        getBindings: () => ({
          ...Ew.A,
          customButtons: Bw(),
          pageKeys: (0, ow.c)()
        }),
        ignoredActions: mw,
        onBindingsChanged: ww => {
          jw.l.subscribe("customBindingsChanged", ww), Dw.b.subscribe("customButtons", ww), Dw.b.subscribeReset(ww), (0, ow.e)(ww)
        },
        onPlayStateChanged: ww => {
          (0, Lw.p)(ww), (0, uw.g)(ww), (0, pw.E)(ww), jw.l.subscribe("appManagerUpdated|gameState", ww)
        },
        isOnGame: ww => ww instanceof Element && (0, tw.p)(ww) && !(0, ew.i)(ww),
        now: gw.b
      }), fw.listen(window, document)), fw
    }
  },
  41848: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      d: () => Ew,
      g: () => Dw,
      i: () => pw,
      l: () => Lw,
      p: () => ew
    });
    var Fw = Uw(41853);
    const Dw = "data-camera-fade",
      uw = "data-catches-game-presses",
      jw = "data-camera-fade-layer";

    function pw(ww) {
      return ww instanceof Element && ww.hasAttribute(uw)
    }
    let ow = null;

    function Lw(ww) {
      ow = ww
    }

    function Kw() {
      const ww = document.createElement("div"),
        {
          style: Pw
        } = ww;
      return Pw.position = "absolute", Pw.left = "0", Pw.right = "0", Pw.pointerEvents = "none", ww
    }

    function tw(ww) {
      const Pw = Kw();
      return Pw.style[ww] = "0", Pw.style.height = 100 * Fw.c + "%", Pw.style.background = "#000000", Pw.style.pointerEvents = "auto", ew(Pw), Pw
    }

    function ew(ww) {
      ww.setAttribute(uw, "");
      const Pw = ["touchstart", "touchmove", "touchend", "touchcancel"];
      ww.addEventListener("mousedown", hw), ww.addEventListener("contextmenu", Qw);
      for (const Uw of Pw) ww.addEventListener(Uw, Qw);
      return () => {
        ww.removeAttribute(uw), ww.removeEventListener("mousedown", hw), ww.removeEventListener("contextmenu", Qw);
        for (const Uw of Pw) ww.removeEventListener(Uw, Qw)
      }
    }

    function Qw(ww) {
      ww.preventDefault(), ww.stopPropagation()
    }

    function hw(ww) {
      Qw(ww);
      const Pw = document.activeElement;
      Pw instanceof HTMLElement && Pw !== document.body && Pw.blur()
    }
    class Ew {
      constructor(ww) {
        this.getContainer = ww, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(ww, Pw) {
        var Uw;
        if (!this.elements && Pw <= 0) return;
        const {
          fade: Fw
        } = this.getElements(), Dw = null !== (Uw = ow) && void 0 !== Uw ? Uw : this.getContainer();
        Fw.parentElement !== Dw && Dw.appendChild(Fw);
        const uw = this.markHost(Pw > 0 ? ow : null, Pw >= 1);
        (ww !== this.colour || Pw !== this.alpha || uw) && (ww !== this.colour && (Fw.style.background = ww), Fw.style.opacity = String(Pw), Fw.style.display = Pw > 0 ? "" : "none", this.fadeKeeperHosts(Pw), this.colour = ww, this.alpha = Pw)
      }
      fadeKeeperHosts(ww) {
        var Pw;
        const Uw = null === (Pw = this.markedHost) || void 0 === Pw ? void 0 : Pw.parentElement;
        if (Uw)
          for (const Fw of Uw.querySelectorAll("[data-camera-keeper-host]")) Fw.style.setProperty("--camera-fade-alpha", String(ww))
      }
      setLetterbox(ww, Pw) {
        if (ww === this.letterbox) return;
        if (!this.elements && !ww) return;
        const {
          top: Uw,
          bottom: Fw
        } = this.getElements();
        this.letterbox = ww;
        const Dw = !Pw || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        Uw.style.transition = Dw, Fw.style.transition = Dw, Uw.style.transform = ww ? "translateY(0)" : "translateY(-100%)", Fw.style.transform = ww ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: ww
        } = this;
        ww && (this.markHost(null, !1), ww.fade.remove(), ww.top.remove(), ww.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(ww, Pw) {
        var Uw;
        const Fw = ww !== this.markedHost;
        if (!Fw && Pw === this.markedCovered) return !1;
        var uw, jw;
        Fw && (null === (uw = this.markedHost) || void 0 === uw || null === (jw = uw.parentElement) || void 0 === jw || jw.removeAttribute(Dw));
        return null === ww || void 0 === ww || null === (Uw = ww.parentElement) || void 0 === Uw || Uw.setAttribute(Dw, Pw ? "covered" : ""), this.markedHost = ww, this.markedCovered = Pw, Fw
      }
      getElements() {
        if (this.elements) return this.elements;
        const ww = tw("top"),
          Pw = tw("bottom");
        ww.style.transform = "translateY(-100%)", Pw.style.transform = "translateY(100%)";
        const Uw = Kw();
        Uw.style.top = "0", Uw.style.bottom = "0", Uw.style.display = "none", Uw.setAttribute(jw, "");
        const Fw = this.getContainer();
        return Fw.appendChild(ww), Fw.appendChild(Pw), ww.getBoundingClientRect(), this.elements = {
          fade: Uw,
          top: ww,
          bottom: Pw
        }, this.elements
      }
    }
  },
  41853: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw,
      e: () => Dw
    });
    const Fw = .12,
      Dw = 1 - 2 * Fw
  },
  42462: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      c: () => pw,
      e: () => ow
    });
    const Fw = new Map,
      Dw = [];

    function uw() {
      for (const ww of Dw) ww()
    }

    function jw(ww) {
      var Pw;
      return Fw.set(ww, (null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : 0) + 1), uw(), () => {
        const Pw = Fw.get(ww) - 1;
        0 === Pw ? Fw.delete(ww) : Fw.set(ww, Pw), uw()
      }
    }

    function pw() {
      return [...Fw.keys()]
    }

    function ow(ww) {
      Dw.push(ww)
    }
  },
  42466: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ew,
      g: () => pw,
      k: () => tw,
      m: () => Lw,
      q: () => jw,
      r: () => Kw,
      u: () => ow
    });
    let Fw = null,
      Dw = null,
      uw = null;

    function jw(ww) {
      Fw = ww
    }

    function pw() {
      return Fw
    }

    function ow(ww) {
      Dw = ww
    }

    function Lw() {
      return Dw
    }

    function Kw(ww) {
      uw = ww
    }

    function tw() {
      return uw
    }

    function ew() {
      var ww, Pw;
      return !0 === (null === (ww = Dw) || void 0 === ww || null === (Pw = ww.currentViewer) || void 0 === Pw ? void 0 : Pw.inPlayback)
    }
  },
  9457: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      i: () => uw,
      j: () => Dw,
      k: () => jw,
      l: () => ow,
      p: () => pw
    });
    const Fw = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Dw = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      uw = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      jw = 3;

    function pw(ww) {
      return void 0 === ww ? -1 : Dw.indexOf(ww)
    }

    function ow(ww, Pw) {
      return pw(Pw) > pw(ww) ? Pw : ww
    }
  },
  9469: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      i: () => uw,
      k: () => pw,
      m: () => Lw
    });
    const Fw = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ww => `Key${ww}`)), ...Array.from({
        length: 10
      }, ((ww, Pw) => `Digit${Pw}`)), ...Array.from({
        length: 12
      }, ((ww, Pw) => `F${Pw+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ww, Pw) => `Numpad${Pw}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Dw = new Map(Fw.map(((ww, Pw) => [ww, Pw])));

    function uw(ww) {
      var Pw;
      return null !== (Pw = Dw.get(ww)) && void 0 !== Pw ? Pw : 0
    }
    const jw = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function pw(ww) {
      return /^Key[A-Z]$/.test(ww) ? "letter" : /^(Digit|Numpad)\d$/.test(ww) ? "digit" : jw.has(ww) ? "symbol" : null
    }
    const ow = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Lw(ww) {
      return 1 << ow.indexOf(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);