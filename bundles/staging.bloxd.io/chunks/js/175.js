export const id = 175;
export const ids = [175];
export const modules = {
  38847: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      d: () => Ck,
      h: () => Uk,
      j: () => Tk,
      n: () => Ak,
      o: () => wk
    });
    var rk = jk(2375);
    let Yk = !1;
    const Qk = [];

    function wk(kk) {
      if (kk !== Yk) {
        Yk = kk;
        for (const kk of Qk) kk()
      }
    }

    function Tk(kk) {
      Qk.push(kk)
    }

    function ck() {
      return Yk
    }
    const yk = [];

    function Uk() {
      for (const kk of yk) kk()
    }

    function Ak(kk) {
      yk.push(kk)
    }

    function Ck() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Yk || (0, rk.isTextEntry)(kk)
    }
  },
  12613: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      f: () => Qk
    });
    var rk = jk(2588);
    const Yk = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Qk = kk => "string" === typeof kk.icon && "" !== kk.icon && "string" === typeof kk.keycode && Yk.test(kk.keycode),
      wk = kk => "Space" === kk ? "_" : rk.h[kk]
  },
  42003: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      d: () => wk,
      g: () => Tk
    });
    let rk = !1;
    const Yk = [];

    function Qk() {
      return rk
    }

    function wk(kk) {
      if (rk === kk) return !1;
      rk = kk;
      for (const Rk of Yk) Rk();
      return !0
    }

    function Tk(kk) {
      Yk.push(kk)
    }
  },
  42751: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk
    });
    class rk {
      constructor(kk) {
        this.events = kk, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(kk, Rk) {
        if (null === kk) return this.recent.length = 0, void this.endEpisode(Rk);
        if (this.sampleSum += kk, this.sampleCount++, this.recent.push(kk), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, kk), this.episode.sum += kk, this.episode.count++), this.recent.length < 5) return;
        const jk = function(kk) {
          let Rk = 0;
          for (const jk of kk) Rk += jk;
          return Rk / kk.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? jk : Math.min(this.minWindowAvg, jk), null === this.episode && jk < 20 ? (this.episode = {
          startedAtMs: Rk - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * jk,
          count: 5
        }, this.events.onEpisodeStarted(jk)) : null !== this.episode && jk >= 25 && this.endEpisode(Rk)
      }
      endEpisode(kk) {
        if (null === this.episode) return;
        const {
          startedAtMs: Rk,
          minFps: jk,
          sum: rk,
          count: Yk
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Rk,
          durationMs: kk - Rk,
          minFps: Qk(jk),
          avgFps: Qk(rk / Yk)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Yk(this.minWindowAvg),
          fps_avg_bucket: Yk(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Yk(kk) {
      return kk < 15 ? "<15" : kk < 30 ? "15-30" : kk < 50 ? "30-50" : "50+"
    }

    function Qk(kk) {
      return Math.round(10 * kk) / 10
    }
  },
  42727: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk
    });
    var rk = jk(1700);

    function Yk(kk) {
      if ("error" === kk.type) {
        const {
          error: Rk,
          filename: jk
        } = kk;
        return Rk instanceof Error && (jk.startsWith(window.location.origin) || jk.startsWith("wasm://"))
      }
      const Rk = kk.reason;
      if (Rk instanceof Error) {
        var jk;
        const kk = `${Rk.name}: ${Rk.message}`;
        return !(0, rk.t)(null !== (jk = Rk.stack) && void 0 !== jk ? jk : "") && !(0, rk.l)(kk) && !(0, rk.p)(kk)
      }
      return "string" === typeof Rk && !(0, rk.l)(Rk)
    }
  },
  42736: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Zk
    });
    var rk = jk(21),
      Yk = jk(2633),
      Qk = jk(42003),
      wk = jk(29),
      Tk = jk(2194),
      ck = jk(42739),
      yk = jk(38847),
      Uk = jk(12613),
      Ak = jk(2293),
      Ck = jk(42088),
      Ek = jk(3354),
      Gk = jk(42742),
      Lk = jk(2584),
      Dk = jk(39),
      bk = jk(42659),
      Bk = jk(9602),
      Ik = jk(5652),
      dk = jk(62);
    const lk = [...Object.values(dk.h).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Sk = {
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
    const qk = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class nk {
      constructor(kk) {
        this.source = kk, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(Bk.e.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, kk.onBindingsChanged((() => {
          this.keyTable = null
        })), kk.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(kk) {
        return ak(this.keyListeners, kk)
      }
      onUnboundKey(kk) {
        return this.onKey(((Rk, jk, rk, Yk, Qk, wk) => {
          jk && Yk && !rk && kk(Rk, wk)
        }))
      }
      onActions(kk) {
        return ak(this.actionsListeners, kk)
      }
      onPointerLock(kk) {
        return ak(this.pointerLockListeners, kk)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const kk = this.source.now();
        for (const [Rk, jk] of this.pointersDown) {
          if (kk - jk < Ik.m) return !0;
          this.pointersDown.delete(Rk)
        }
        return !1
      }
      listen(kk, Rk) {
        this.doc = Rk, this.typingTarget = Rk.activeElement, this.typing = this.source.isTyping(Rk.activeElement), this.pointerLocked = null !== Rk.pointerLockElement;
        const jk = {
          capture: !0,
          passive: !0
        };
        kk.addEventListener("keydown", (kk => {
          this.updateTyping(Kk(kk)), kk.isComposing || this.typing || this.keyDown(kk.code, kk.altKey || kk.ctrlKey || kk.metaKey)
        }), jk), kk.addEventListener("keyup", (kk => {
          this.typing || ("MetaLeft" === kk.code || "MetaRight" === kk.code ? this.releaseAll() : this.keyUp((0, Bk.f)(kk.code)))
        }), jk);
        const rk = kk => {
          if ("pointerdown" === kk.type ? this.pointersDown.set(kk.pointerId, this.source.now()) : "pointerup" === kk.type && this.pointersDown.delete(kk.pointerId), "mouse" === kk.pointerType && kk.isTrusted) {
            const Rk = ("pointerdown" === kk.type || 0 !== this.gameButtons) && this.source.isOnGame(Kk(kk));
            this.setMouseButtons(kk.buttons, kk.altKey || kk.ctrlKey || kk.metaKey, Rk)
          }
        };
        kk.addEventListener("pointerdown", rk, jk), kk.addEventListener("pointermove", rk, jk), kk.addEventListener("pointerup", rk, jk), kk.addEventListener("pointercancel", (kk => {
          this.pointersDown.delete(kk.pointerId)
        }), jk), kk.addEventListener("focusin", (kk => {
          this.updateTyping(Kk(kk))
        }), jk), kk.addEventListener("focusout", (kk => {
          this.updateTyping(kk.relatedTarget)
        }), jk), kk.addEventListener("blur", (Rk => {
          Rk.target === kk && this.releaseAll()
        }), jk), Rk.addEventListener("visibilitychange", (() => {
          Rk.hidden && this.releaseAll()
        })), Rk.addEventListener("pointerlockchange", (() => {
          const kk = null !== Rk.pointerLockElement;
          if (kk !== this.pointerLocked) {
            this.pointerLocked = kk;
            const Rk = this.source.now();
            for (const jk of this.pointerLockListeners) jk(kk, Rk)
          }
        }))
      }
      keyDown(kk, Rk) {
        const jk = (0, Bk.f)(kk);
        if (0 === this.held[jk]) {
          const kk = this.source.now();
          this.press(jk, Rk, kk) && this.updateActionBits(kk)
        }
      }
      keyUp(kk) {
        const Rk = this.source.now();
        this.release(kk, Rk) && this.updateActionBits(Rk)
      }
      setMouseButtons(kk, Rk, jk) {
        const rk = kk ^ this.mouseButtons;
        if (0 === rk) return;
        const Yk = rk & kk;
        this.gameButtons = this.gameButtons & ~Yk & kk | (jk ? Yk : 0), this.mouseButtons = kk, this.mouseShortcut = Rk;
        for (const [Qk, wk] of qk) 0 !== (rk & Qk) && (0 === (kk & Qk) ? this.keyUp((0, Bk.f)(wk)) : !this.typing && this.source.isInPlay() && this.keyDown(wk, Rk))
      }
      reconcile() {
        const kk = this.playStateChangedAtMs,
          Rk = this.typingTarget;
        if (this.updateTyping(function(kk) {
            return !1 === (null === kk || void 0 === kk ? void 0 : kk.isConnected)
          }(Rk) && null !== this.doc ? this.doc.activeElement : Rk), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const jk = Math.max(kk, this.lastRecordMs);
        for (let rk = 0; rk < this.held.length; rk++) {
          const kk = this.held[rk] - 1;
          kk >= 0 && 0 === (2 & kk) && (this.held[rk] = 1 + (8 | kk))
        }
        for (const [rk, Yk] of qk) {
          const kk = (0, Bk.f)(Yk);
          0 !== (this.gameButtons & rk) && 0 === this.held[kk] && this.press(kk, this.mouseShortcut, jk)
        }
        this.updateActionBits(jk)
      }
      releaseAll() {
        this.pointersDown.clear();
        const kk = this.source.now();
        let Rk = !1;
        for (let jk = 0; this.heldCount > 0 && jk < this.held.length; jk++) Rk = this.release(jk, kk) || Rk;
        this.mouseButtons = 0, this.gameButtons = 0, Rk && this.updateActionBits(kk)
      }
      press(kk, Rk, jk) {
        const rk = this.source.isInPlay(),
          Yk = rk ? this.getKeyTable() : null,
          Qk = null === Yk || Rk || 1 === Yk.bound[kk],
          wk = null !== Yk && 0 !== Yk.actionBits[kk];
        return this.held[kk] = 1 + (Qk ? 1 : 0) + (rk ? 2 : 0) + (wk ? 4 : 0), this.heldCount++, this.emit(kk, !0, Qk, rk, wk, jk), wk
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(kk, Rk) {
        const jk = this.held[kk];
        return 0 !== jk && (this.held[kk] = 0, this.heldCount--, this.emit(kk, !1, 0 !== (jk - 1 & 1), 0 !== (jk - 1 & 2), 0 !== (jk - 1 & 4), Rk), 0 !== (jk - 1 & 10))
      }
      updateActionBits(kk) {
        let Rk = 0;
        if (this.heldCount > 0) {
          const kk = this.getKeyTable().actionBits;
          for (let jk = 0; jk < this.held.length; jk++) {
            const rk = this.held[jk];
            0 !== rk && 0 !== (rk - 1 & 10) && (Rk |= kk[jk])
          }
        }
        if (Rk !== this.actionBits) {
          this.actionBits = Rk, this.lastRecordMs = Math.max(this.lastRecordMs, kk);
          for (const jk of this.actionsListeners) jk(Rk, kk)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(kk, Rk) {
          const jk = new Uint8Array(Bk.e.length),
            rk = new Uint16Array(Bk.e.length);
          jk[0] = 1;
          for (const Yk of lk) jk[(0, Bk.f)(Yk)] = 1;
          for (const [Yk, Qk] of Object.entries(kk)) {
            if (Rk.has(Yk)) continue;
            const kk = Sk[Yk],
              wk = void 0 === kk ? 0 : (0, Bk.k)(kk);
            for (const Rk of Qk) {
              const kk = (0, Bk.f)(Rk);
              jk[kk] = 1, 0 !== kk && (rk[kk] |= wk)
            }
          }
          return {
            bound: jk,
            actionBits: rk
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(kk) {
        this.typingTarget = kk, this.setTyping(this.source.isTyping(kk))
      }
      setTyping(kk) {
        kk && !this.typing ? (this.typing = !0, this.releaseAll()) : !kk && this.typing && this.playStateChanged(), this.typing = kk
      }
      emit(kk, Rk, jk, rk, Yk, Qk) {
        const wk = Bk.e[kk];
        this.lastRecordMs = Math.max(this.lastRecordMs, Qk);
        for (const Tk of this.keyListeners) Tk(wk, Rk, jk, rk, Yk, Qk)
      }
    }

    function Kk(kk) {
      var Rk;
      return null !== (Rk = kk.composedPath()[0]) && void 0 !== Rk ? Rk : kk.target
    }

    function ak(kk, Rk) {
      return kk.push(Rk), () => {
        const jk = kk.indexOf(Rk); - 1 !== jk && kk.splice(jk, 1)
      }
    }
    const pk = "replayInput",
      zk = new Set([...Lk.C, ...Lk.m].filter((kk => "replayViewerOpen" !== kk && "toggleFreeCam" !== kk)));
    let Fk = null;

    function Hk() {
      var kk;
      return (null !== (kk = Yk.c.get("customButtons")) && void 0 !== kk ? kk : []).filter(Uk.f).map((kk => kk.keycode))
    }

    function Zk() {
      return null === Fk && "0" !== String(Dk.k.getItem(pk)) && (Fk = new nk({
        isInPlay: () => "inGame" === rk.c.get("gameState") && !(0, Tk.w)() && !(0, Qk.b)() && ! function() {
          var kk, Rk;
          return !0 === (null === (kk = (0, Ek.c)()) || void 0 === kk || null === (Rk = kk.client) || void 0 === Rk ? void 0 : Rk.isReplayMode()) || (0, Gk.e)()
        }(),
        isTyping: yk.d,
        getBindings: () => ({
          ...Lk.x,
          customButtons: Hk(),
          pageKeys: (0, ck.g)()
        }),
        ignoredActions: zk,
        onBindingsChanged: kk => {
          wk.l.subscribe("customBindingsChanged", kk), Yk.c.subscribe("customButtons", kk), Yk.c.subscribeReset(kk), (0, ck.h)(kk)
        },
        onPlayStateChanged: kk => {
          (0, yk.j)(kk), (0, Qk.g)(kk), (0, Tk.L)(kk), wk.l.subscribe("appManagerUpdated|gameState", kk)
        },
        isOnGame: kk => kk instanceof Element && (0, Ak.m)(kk) && !(0, Ck.i)(kk),
        now: bk.d
      }), Fk.listen(window, document)), Fk
    }
  },
  42088: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Lk,
      h: () => Yk,
      i: () => Tk,
      j: () => yk,
      n: () => Ck
    });
    var rk = jk(42090);
    const Yk = "data-camera-fade",
      Qk = "data-catches-game-presses",
      wk = "data-camera-fade-layer";

    function Tk(kk) {
      return kk instanceof Element && kk.hasAttribute(Qk)
    }
    let ck = null;

    function yk(kk) {
      ck = kk
    }

    function Uk() {
      const kk = document.createElement("div"),
        {
          style: Rk
        } = kk;
      return Rk.position = "absolute", Rk.left = "0", Rk.right = "0", Rk.pointerEvents = "none", kk
    }

    function Ak(kk) {
      const Rk = Uk();
      return Rk.style[kk] = "0", Rk.style.height = 100 * rk.b + "%", Rk.style.background = "#000000", Rk.style.pointerEvents = "auto", Ck(Rk), Rk
    }

    function Ck(kk) {
      kk.setAttribute(Qk, "");
      const Rk = ["touchstart", "touchmove", "touchend", "touchcancel"];
      kk.addEventListener("mousedown", Gk), kk.addEventListener("contextmenu", Ek);
      for (const jk of Rk) kk.addEventListener(jk, Ek);
      return () => {
        kk.removeAttribute(Qk), kk.removeEventListener("mousedown", Gk), kk.removeEventListener("contextmenu", Ek);
        for (const jk of Rk) kk.removeEventListener(jk, Ek)
      }
    }

    function Ek(kk) {
      kk.preventDefault(), kk.stopPropagation()
    }

    function Gk(kk) {
      Ek(kk);
      const Rk = document.activeElement;
      Rk instanceof HTMLElement && Rk !== document.body && Rk.blur()
    }
    class Lk {
      constructor(kk) {
        this.getContainer = kk, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(kk, Rk) {
        var jk;
        if (!this.elements && Rk <= 0) return;
        const {
          fade: rk
        } = this.getElements(), Yk = null !== (jk = ck) && void 0 !== jk ? jk : this.getContainer();
        rk.parentElement !== Yk && Yk.appendChild(rk);
        const Qk = this.markHost(Rk > 0 ? ck : null, Rk >= 1);
        (kk !== this.colour || Rk !== this.alpha || Qk) && (kk !== this.colour && (rk.style.background = kk), rk.style.opacity = String(Rk), rk.style.display = Rk > 0 ? "" : "none", this.fadeKeeperHosts(Rk), this.colour = kk, this.alpha = Rk)
      }
      fadeKeeperHosts(kk) {
        var Rk;
        const jk = null === (Rk = this.markedHost) || void 0 === Rk ? void 0 : Rk.parentElement;
        if (jk)
          for (const rk of jk.querySelectorAll("[data-camera-keeper-host]")) rk.style.setProperty("--camera-fade-alpha", String(kk))
      }
      setLetterbox(kk, Rk) {
        if (kk === this.letterbox) return;
        if (!this.elements && !kk) return;
        const {
          top: jk,
          bottom: rk
        } = this.getElements();
        this.letterbox = kk;
        const Yk = !Rk || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        jk.style.transition = Yk, rk.style.transition = Yk, jk.style.transform = kk ? "translateY(0)" : "translateY(-100%)", rk.style.transform = kk ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: kk
        } = this;
        kk && (this.markHost(null, !1), kk.fade.remove(), kk.top.remove(), kk.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(kk, Rk) {
        var jk;
        const rk = kk !== this.markedHost;
        if (!rk && Rk === this.markedCovered) return !1;
        var Qk, wk;
        rk && (null === (Qk = this.markedHost) || void 0 === Qk || null === (wk = Qk.parentElement) || void 0 === wk || wk.removeAttribute(Yk));
        return null === kk || void 0 === kk || null === (jk = kk.parentElement) || void 0 === jk || jk.setAttribute(Yk, Rk ? "covered" : ""), this.markedHost = kk, this.markedCovered = Rk, rk
      }
      getElements() {
        if (this.elements) return this.elements;
        const kk = Ak("top"),
          Rk = Ak("bottom");
        kk.style.transform = "translateY(-100%)", Rk.style.transform = "translateY(100%)";
        const jk = Uk();
        jk.style.top = "0", jk.style.bottom = "0", jk.style.display = "none", jk.setAttribute(wk, "");
        const rk = this.getContainer();
        return rk.appendChild(kk), rk.appendChild(Rk), kk.getBoundingClientRect(), this.elements = {
          fade: jk,
          top: kk,
          bottom: Rk
        }, this.elements
      }
    }
  },
  42090: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk,
      f: () => Yk
    });
    const rk = .12,
      Yk = 1 - 2 * rk
  },
  42739: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      g: () => Tk,
      h: () => ck
    });
    const rk = new Map,
      Yk = [];

    function Qk() {
      for (const kk of Yk) kk()
    }

    function wk(kk) {
      var Rk;
      return rk.set(kk, (null !== (Rk = rk.get(kk)) && void 0 !== Rk ? Rk : 0) + 1), Qk(), () => {
        const Rk = rk.get(kk) - 1;
        0 === Rk ? rk.delete(kk) : rk.set(kk, Rk), Qk()
      }
    }

    function Tk() {
      return [...rk.keys()]
    }

    function ck(kk) {
      Yk.push(kk)
    }
  },
  42742: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => Ak,
      e: () => Lk,
      i: () => Dk,
      l: () => bk,
      n: () => Uk,
      r: () => Gk,
      t: () => Ck,
      w: () => yk,
      y: () => Ek
    });
    var rk = jk(41349);
    const Yk = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let Qk = null,
      wk = null,
      Tk = null,
      ck = Yk;

    function yk(kk) {
      Qk = kk
    }

    function Uk() {
      return Qk
    }

    function Ak(kk) {
      wk = kk, ck = null === kk ? Yk : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk
    }

    function Ck() {
      return wk
    }

    function Ek(kk) {
      Tk = kk
    }

    function Gk() {
      return Tk
    }

    function Lk() {
      var kk, Rk;
      return !0 === (null === (kk = wk) || void 0 === kk || null === (Rk = kk.currentViewer) || void 0 === Rk ? void 0 : Rk.inPlayback)
    }

    function Dk(kk, Rk, jk) {
      let Yk = "off";
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.recording) ? Yk = "rec" : Rk ? Yk = "busy" : !0 === (null === kk || void 0 === kk ? void 0 : kk.clipping) && (Yk = "clip"), "off" === Yk && 0 === jk ? null : {
        recState: Yk,
        recorderMiB: Math.round(jk / rk.d)
      }
    }

    function bk() {
      var kk, Rk;
      return Dk(null !== (kk = null === (Rk = wk) || void 0 === Rk ? void 0 : Rk.recorder.current) && void 0 !== kk ? kk : null, ck.busy(), ck.memoryBytes())
    }
  },
  41349: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk,
      d: () => Yk,
      f: () => Qk
    });
    const rk = 1024,
      Yk = 1024 * rk;

    function Qk(kk) {
      return (kk / Yk).toFixed(1)
    }
  },
  9588: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      f: () => Qk,
      j: () => Yk,
      l: () => wk,
      m: () => ck,
      p: () => Tk
    });
    const rk = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Yk = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Qk = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      wk = 3;

    function Tk(kk) {
      return void 0 === kk ? -1 : Yk.indexOf(kk)
    }

    function ck(kk, Rk) {
      return Tk(Rk) > Tk(kk) ? Rk : kk
    }
  },
  9602: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      f: () => Qk,
      h: () => Tk,
      k: () => yk
    });
    const rk = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((kk => `Key${kk}`)), ...Array.from({
        length: 10
      }, ((kk, Rk) => `Digit${Rk}`)), ...Array.from({
        length: 12
      }, ((kk, Rk) => `F${Rk+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((kk, Rk) => `Numpad${Rk}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Yk = new Map(rk.map(((kk, Rk) => [kk, Rk])));

    function Qk(kk) {
      var Rk;
      return null !== (Rk = Yk.get(kk)) && void 0 !== Rk ? Rk : 0
    }
    const wk = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Tk(kk) {
      return /^Key[A-Z]$/.test(kk) ? "letter" : /^(Digit|Numpad)\d$/.test(kk) ? "digit" : wk.has(kk) ? "symbol" : null
    }
    const ck = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function yk(kk) {
      return 1 << ck.indexOf(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);