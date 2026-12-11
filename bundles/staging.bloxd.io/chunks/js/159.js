export const id = 159;
export const ids = [159];
export const modules = {
  37297: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx,
      h: () => hx,
      i: () => Tx,
      j: () => ox,
      m: () => px,
      q: () => Bx
    });
    var Kx = Hx(2185);
    let rx = !1;
    const vx = [];

    function Bx(xx) {
      if (xx !== rx) {
        rx = xx;
        for (const xx of vx) xx()
      }
    }

    function ox(xx) {
      vx.push(xx)
    }

    function fx() {
      return rx
    }
    const cx = [];

    function Tx() {
      for (const xx of cx) xx()
    }

    function px(xx) {
      cx.push(xx)
    }

    function hx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return rx || (0, Kx.isTextEntry)(xx)
    }
  },
  11421: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx,
      f: () => vx
    });
    var Kx = Hx(2413);
    const rx = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      vx = xx => "string" === typeof xx.icon && "" !== xx.icon && "string" === typeof xx.keycode && rx.test(xx.keycode),
      Bx = xx => "Space" === xx ? "_" : Kx.j[xx]
  },
  40465: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      f: () => Bx,
      g: () => ox
    });
    let Kx = !1;
    const rx = [];

    function vx() {
      return Kx
    }

    function Bx(xx) {
      if (Kx === xx) return !1;
      Kx = xx;
      for (const Ex of rx) Ex();
      return !0
    }

    function ox(xx) {
      rx.push(xx)
    }
  },
  41131: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx
    });
    class Kx {
      constructor(xx) {
        this.events = xx, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(xx, Ex) {
        if (null === xx) return this.recent.length = 0, void this.endEpisode(Ex);
        if (this.sampleSum += xx, this.sampleCount++, this.recent.push(xx), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, xx), this.episode.sum += xx, this.episode.count++), this.recent.length < 5) return;
        const Hx = function(xx) {
          let Ex = 0;
          for (const Hx of xx) Ex += Hx;
          return Ex / xx.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Hx : Math.min(this.minWindowAvg, Hx), null === this.episode && Hx < 20 ? (this.episode = {
          startedAtMs: Ex - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Hx,
          count: 5
        }, this.events.onEpisodeStarted(Hx)) : null !== this.episode && Hx >= 25 && this.endEpisode(Ex)
      }
      endEpisode(xx) {
        if (null === this.episode) return;
        const {
          startedAtMs: Ex,
          minFps: Hx,
          sum: Kx,
          count: rx
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Ex,
          durationMs: xx - Ex,
          minFps: vx(Hx),
          avgFps: vx(Kx / rx)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: rx(this.minWindowAvg),
          fps_avg_bucket: rx(this.sampleSum / this.sampleCount)
        }
      }
    }

    function rx(xx) {
      return xx < 15 ? "<15" : xx < 30 ? "15-30" : xx < 50 ? "30-50" : "50+"
    }

    function vx(xx) {
      return Math.round(10 * xx) / 10
    }
  },
  41099: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx
    });
    var Kx = Hx(1558);

    function rx(xx) {
      if ("error" === xx.type) {
        const {
          error: Ex,
          filename: Hx
        } = xx;
        return Ex instanceof Error && (Hx.startsWith(window.location.origin) || Hx.startsWith("wasm://"))
      }
      const Ex = xx.reason;
      if (Ex instanceof Error) {
        var Hx;
        const xx = `${Ex.name}: ${Ex.message}`;
        return !(0, Kx.t)(null !== (Hx = Ex.stack) && void 0 !== Hx ? Hx : "") && !(0, Kx.l)(xx) && !(0, Kx.p)(xx)
      }
      return "string" === typeof Ex && !(0, Kx.l)(Ex)
    }
  },
  41107: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Xx
    });
    var Kx = Hx(25),
      rx = Hx(2460),
      vx = Hx(40465),
      Bx = Hx(30),
      ox = Hx(1987),
      fx = Hx(41114),
      cx = Hx(37297),
      Tx = Hx(11421),
      px = Hx(2090),
      hx = Hx(40546),
      Px = Hx(3130),
      Zx = Hx(41121),
      jx = Hx(2407),
      Yx = Hx(42),
      Sx = Hx(41036),
      dx = Hx(8905),
      Gx = Hx(5214),
      ux = Hx(68);
    const ax = [...Object.values(ux.j).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Rx = {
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
    const tx = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class Ax {
      constructor(xx) {
        this.source = xx, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(dx.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, xx.onBindingsChanged((() => {
          this.keyTable = null
        })), xx.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(xx) {
        return Qx(this.keyListeners, xx)
      }
      onUnboundKey(xx) {
        return this.onKey(((Ex, Hx, Kx, rx, vx, Bx) => {
          Hx && rx && !Kx && xx(Ex, Bx)
        }))
      }
      onActions(xx) {
        return Qx(this.actionsListeners, xx)
      }
      onPointerLock(xx) {
        return Qx(this.pointerLockListeners, xx)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const xx = this.source.now();
        for (const [Ex, Hx] of this.pointersDown) {
          if (xx - Hx < Gx.l) return !0;
          this.pointersDown.delete(Ex)
        }
        return !1
      }
      listen(xx, Ex) {
        this.doc = Ex, this.typingTarget = Ex.activeElement, this.typing = this.source.isTyping(Ex.activeElement), this.pointerLocked = null !== Ex.pointerLockElement;
        const Hx = {
          capture: !0,
          passive: !0
        };
        xx.addEventListener("keydown", (xx => {
          this.updateTyping(bx(xx)), xx.isComposing || this.typing || this.keyDown(xx.code, xx.altKey || xx.ctrlKey || xx.metaKey)
        }), Hx), xx.addEventListener("keyup", (xx => {
          this.typing || ("MetaLeft" === xx.code || "MetaRight" === xx.code ? this.releaseAll() : this.keyUp((0, dx.d)(xx.code)))
        }), Hx);
        const Kx = xx => {
          if ("pointerdown" === xx.type ? this.pointersDown.set(xx.pointerId, this.source.now()) : "pointerup" === xx.type && this.pointersDown.delete(xx.pointerId), "mouse" === xx.pointerType && xx.isTrusted) {
            const Ex = ("pointerdown" === xx.type || 0 !== this.gameButtons) && this.source.isOnGame(bx(xx));
            this.setMouseButtons(xx.buttons, xx.altKey || xx.ctrlKey || xx.metaKey, Ex)
          }
        };
        xx.addEventListener("pointerdown", Kx, Hx), xx.addEventListener("pointermove", Kx, Hx), xx.addEventListener("pointerup", Kx, Hx), xx.addEventListener("pointercancel", (xx => {
          this.pointersDown.delete(xx.pointerId)
        }), Hx), xx.addEventListener("focusin", (xx => {
          this.updateTyping(bx(xx))
        }), Hx), xx.addEventListener("focusout", (xx => {
          this.updateTyping(xx.relatedTarget)
        }), Hx), xx.addEventListener("blur", (Ex => {
          Ex.target === xx && this.releaseAll()
        }), Hx), Ex.addEventListener("visibilitychange", (() => {
          Ex.hidden && this.releaseAll()
        })), Ex.addEventListener("pointerlockchange", (() => {
          const xx = null !== Ex.pointerLockElement;
          if (xx !== this.pointerLocked) {
            this.pointerLocked = xx;
            const Ex = this.source.now();
            for (const Hx of this.pointerLockListeners) Hx(xx, Ex)
          }
        }))
      }
      keyDown(xx, Ex) {
        const Hx = (0, dx.d)(xx);
        if (0 === this.held[Hx]) {
          const xx = this.source.now();
          this.press(Hx, Ex, xx) && this.updateActionBits(xx)
        }
      }
      keyUp(xx) {
        const Ex = this.source.now();
        this.release(xx, Ex) && this.updateActionBits(Ex)
      }
      setMouseButtons(xx, Ex, Hx) {
        const Kx = xx ^ this.mouseButtons;
        if (0 === Kx) return;
        const rx = Kx & xx;
        this.gameButtons = this.gameButtons & ~rx & xx | (Hx ? rx : 0), this.mouseButtons = xx, this.mouseShortcut = Ex;
        for (const [vx, Bx] of tx) 0 !== (Kx & vx) && (0 === (xx & vx) ? this.keyUp((0, dx.d)(Bx)) : !this.typing && this.source.isInPlay() && this.keyDown(Bx, Ex))
      }
      reconcile() {
        const xx = this.playStateChangedAtMs,
          Ex = this.typingTarget;
        if (this.updateTyping(function(xx) {
            return !1 === (null === xx || void 0 === xx ? void 0 : xx.isConnected)
          }(Ex) && null !== this.doc ? this.doc.activeElement : Ex), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const Hx = Math.max(xx, this.lastRecordMs);
        for (let Kx = 0; Kx < this.held.length; Kx++) {
          const xx = this.held[Kx] - 1;
          xx >= 0 && 0 === (2 & xx) && (this.held[Kx] = 1 + (8 | xx))
        }
        for (const [Kx, rx] of tx) {
          const xx = (0, dx.d)(rx);
          0 !== (this.gameButtons & Kx) && 0 === this.held[xx] && this.press(xx, this.mouseShortcut, Hx)
        }
        this.updateActionBits(Hx)
      }
      releaseAll() {
        this.pointersDown.clear();
        const xx = this.source.now();
        let Ex = !1;
        for (let Hx = 0; this.heldCount > 0 && Hx < this.held.length; Hx++) Ex = this.release(Hx, xx) || Ex;
        this.mouseButtons = 0, this.gameButtons = 0, Ex && this.updateActionBits(xx)
      }
      press(xx, Ex, Hx) {
        const Kx = this.source.isInPlay(),
          rx = Kx ? this.getKeyTable() : null,
          vx = null === rx || Ex || 1 === rx.bound[xx],
          Bx = null !== rx && 0 !== rx.actionBits[xx];
        return this.held[xx] = 1 + (vx ? 1 : 0) + (Kx ? 2 : 0) + (Bx ? 4 : 0), this.heldCount++, this.emit(xx, !0, vx, Kx, Bx, Hx), Bx
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(xx, Ex) {
        const Hx = this.held[xx];
        return 0 !== Hx && (this.held[xx] = 0, this.heldCount--, this.emit(xx, !1, 0 !== (Hx - 1 & 1), 0 !== (Hx - 1 & 2), 0 !== (Hx - 1 & 4), Ex), 0 !== (Hx - 1 & 10))
      }
      updateActionBits(xx) {
        let Ex = 0;
        if (this.heldCount > 0) {
          const xx = this.getKeyTable().actionBits;
          for (let Hx = 0; Hx < this.held.length; Hx++) {
            const Kx = this.held[Hx];
            0 !== Kx && 0 !== (Kx - 1 & 10) && (Ex |= xx[Hx])
          }
        }
        if (Ex !== this.actionBits) {
          this.actionBits = Ex, this.lastRecordMs = Math.max(this.lastRecordMs, xx);
          for (const Hx of this.actionsListeners) Hx(Ex, xx)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(xx, Ex) {
          const Hx = new Uint8Array(dx.b.length),
            Kx = new Uint16Array(dx.b.length);
          Hx[0] = 1;
          for (const rx of ax) Hx[(0, dx.d)(rx)] = 1;
          for (const [rx, vx] of Object.entries(xx)) {
            if (Ex.has(rx)) continue;
            const xx = Rx[rx],
              Bx = void 0 === xx ? 0 : (0, dx.l)(xx);
            for (const Ex of vx) {
              const xx = (0, dx.d)(Ex);
              Hx[xx] = 1, 0 !== xx && (Kx[xx] |= Bx)
            }
          }
          return {
            bound: Hx,
            actionBits: Kx
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(xx) {
        this.typingTarget = xx, this.setTyping(this.source.isTyping(xx))
      }
      setTyping(xx) {
        xx && !this.typing ? (this.typing = !0, this.releaseAll()) : !xx && this.typing && this.playStateChanged(), this.typing = xx
      }
      emit(xx, Ex, Hx, Kx, rx, vx) {
        const Bx = dx.b[xx];
        this.lastRecordMs = Math.max(this.lastRecordMs, vx);
        for (const ox of this.keyListeners) ox(Bx, Ex, Hx, Kx, rx, vx)
      }
    }

    function bx(xx) {
      var Ex;
      return null !== (Ex = xx.composedPath()[0]) && void 0 !== Ex ? Ex : xx.target
    }

    function Qx(xx, Ex) {
      return xx.push(Ex), () => {
        const Hx = xx.indexOf(Ex); - 1 !== Hx && xx.splice(Hx, 1)
      }
    }
    const nx = "replayInput",
      wx = new Set([...jx.E, ...jx.k].filter((xx => "replayViewerOpen" !== xx && "toggleFreeCam" !== xx)));
    let Dx = null;

    function Fx() {
      var xx;
      return (null !== (xx = rx.d.get("customButtons")) && void 0 !== xx ? xx : []).filter(Tx.f).map((xx => xx.keycode))
    }

    function Xx() {
      return null === Dx && "0" !== String(Yx.j.getItem(nx)) && (Dx = new Ax({
        isInPlay: () => "inGame" === Kx.d.get("gameState") && !(0, ox.r)() && !(0, vx.c)() && ! function() {
          var xx, Ex;
          return !0 === (null === (xx = (0, Px.d)()) || void 0 === xx || null === (Ex = xx.client) || void 0 === Ex ? void 0 : Ex.isReplayMode()) || (0, Zx.c)()
        }(),
        isTyping: cx.h,
        getBindings: () => ({
          ...jx.v,
          customButtons: Fx(),
          pageKeys: (0, fx.g)()
        }),
        ignoredActions: wx,
        onBindingsChanged: xx => {
          Bx.l.subscribe("customBindingsChanged", xx), rx.d.subscribe("customButtons", xx), rx.d.subscribeReset(xx), (0, fx.j)(xx)
        },
        onPlayStateChanged: xx => {
          (0, cx.j)(xx), (0, vx.g)(xx), (0, ox.C)(xx), Bx.l.subscribe("appManagerUpdated|gameState", xx)
        },
        isOnGame: xx => xx instanceof Element && (0, px.o)(xx) && !(0, hx.k)(xx),
        now: Sx.d
      }), Dx.listen(window, document)), Dx
    }
  },
  40546: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      e: () => jx,
      g: () => rx,
      k: () => ox,
      l: () => cx,
      o: () => hx
    });
    var Kx = Hx(40553);
    const rx = "data-camera-fade",
      vx = "data-catches-game-presses",
      Bx = "data-camera-fade-layer";

    function ox(xx) {
      return xx instanceof Element && xx.hasAttribute(vx)
    }
    let fx = null;

    function cx(xx) {
      fx = xx
    }

    function Tx() {
      const xx = document.createElement("div"),
        {
          style: Ex
        } = xx;
      return Ex.position = "absolute", Ex.left = "0", Ex.right = "0", Ex.pointerEvents = "none", xx
    }

    function px(xx) {
      const Ex = Tx();
      return Ex.style[xx] = "0", Ex.style.height = 100 * Kx.e + "%", Ex.style.background = "#000000", Ex.style.pointerEvents = "auto", hx(Ex), Ex
    }

    function hx(xx) {
      xx.setAttribute(vx, "");
      const Ex = ["touchstart", "touchmove", "touchend", "touchcancel"];
      xx.addEventListener("mousedown", Zx), xx.addEventListener("contextmenu", Px);
      for (const Hx of Ex) xx.addEventListener(Hx, Px);
      return () => {
        xx.removeAttribute(vx), xx.removeEventListener("mousedown", Zx), xx.removeEventListener("contextmenu", Px);
        for (const Hx of Ex) xx.removeEventListener(Hx, Px)
      }
    }

    function Px(xx) {
      xx.preventDefault(), xx.stopPropagation()
    }

    function Zx(xx) {
      Px(xx);
      const Ex = document.activeElement;
      Ex instanceof HTMLElement && Ex !== document.body && Ex.blur()
    }
    class jx {
      constructor(xx) {
        this.getContainer = xx, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(xx, Ex) {
        var Hx;
        if (!this.elements && Ex <= 0) return;
        const {
          fade: Kx
        } = this.getElements(), rx = null !== (Hx = fx) && void 0 !== Hx ? Hx : this.getContainer();
        Kx.parentElement !== rx && rx.appendChild(Kx);
        const vx = this.markHost(Ex > 0 ? fx : null, Ex >= 1);
        (xx !== this.colour || Ex !== this.alpha || vx) && (xx !== this.colour && (Kx.style.background = xx), Kx.style.opacity = String(Ex), Kx.style.display = Ex > 0 ? "" : "none", this.fadeKeeperHosts(Ex), this.colour = xx, this.alpha = Ex)
      }
      fadeKeeperHosts(xx) {
        var Ex;
        const Hx = null === (Ex = this.markedHost) || void 0 === Ex ? void 0 : Ex.parentElement;
        if (Hx)
          for (const Kx of Hx.querySelectorAll("[data-camera-keeper-host]")) Kx.style.setProperty("--camera-fade-alpha", String(xx))
      }
      setLetterbox(xx, Ex) {
        if (xx === this.letterbox) return;
        if (!this.elements && !xx) return;
        const {
          top: Hx,
          bottom: Kx
        } = this.getElements();
        this.letterbox = xx;
        const rx = !Ex || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        Hx.style.transition = rx, Kx.style.transition = rx, Hx.style.transform = xx ? "translateY(0)" : "translateY(-100%)", Kx.style.transform = xx ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: xx
        } = this;
        xx && (this.markHost(null, !1), xx.fade.remove(), xx.top.remove(), xx.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(xx, Ex) {
        var Hx;
        const Kx = xx !== this.markedHost;
        if (!Kx && Ex === this.markedCovered) return !1;
        var vx, Bx;
        Kx && (null === (vx = this.markedHost) || void 0 === vx || null === (Bx = vx.parentElement) || void 0 === Bx || Bx.removeAttribute(rx));
        return null === xx || void 0 === xx || null === (Hx = xx.parentElement) || void 0 === Hx || Hx.setAttribute(rx, Ex ? "covered" : ""), this.markedHost = xx, this.markedCovered = Ex, Kx
      }
      getElements() {
        if (this.elements) return this.elements;
        const xx = px("top"),
          Ex = px("bottom");
        xx.style.transform = "translateY(-100%)", Ex.style.transform = "translateY(100%)";
        const Hx = Tx();
        Hx.style.top = "0", Hx.style.bottom = "0", Hx.style.display = "none", Hx.setAttribute(Bx, "");
        const Kx = this.getContainer();
        return Kx.appendChild(xx), Kx.appendChild(Ex), xx.getBoundingClientRect(), this.elements = {
          fade: Hx,
          top: xx,
          bottom: Ex
        }, this.elements
      }
    }
  },
  40553: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx,
      f: () => rx
    });
    const Kx = .12,
      rx = 1 - 2 * Kx
  },
  41114: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      g: () => ox,
      j: () => fx
    });
    const Kx = new Map,
      rx = [];

    function vx() {
      for (const xx of rx) xx()
    }

    function Bx(xx) {
      var Ex;
      return Kx.set(xx, (null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : 0) + 1), vx(), () => {
        const Ex = Kx.get(xx) - 1;
        0 === Ex ? Kx.delete(xx) : Kx.set(xx, Ex), vx()
      }
    }

    function ox() {
      return [...Kx.keys()]
    }

    function fx(xx) {
      rx.push(xx)
    }
  },
  41121: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx,
      f: () => ox,
      j: () => px,
      n: () => cx,
      p: () => Bx,
      t: () => Tx,
      u: () => fx
    });
    let Kx = null,
      rx = null,
      vx = null;

    function Bx(xx) {
      Kx = xx
    }

    function ox() {
      return Kx
    }

    function fx(xx) {
      rx = xx
    }

    function cx() {
      return rx
    }

    function Tx(xx) {
      vx = xx
    }

    function px() {
      return vx
    }

    function hx() {
      var xx, Ex;
      return !0 === (null === (xx = rx) || void 0 === xx || null === (Ex = xx.currentViewer) || void 0 === Ex ? void 0 : Ex.inPlayback)
    }
  },
  8889: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx,
      h: () => vx,
      i: () => rx,
      l: () => Bx,
      o: () => fx,
      p: () => ox
    });
    const Kx = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      rx = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      vx = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Bx = 3;

    function ox(xx) {
      return void 0 === xx ? -1 : rx.indexOf(xx)
    }

    function fx(xx, Ex) {
      return ox(Ex) > ox(xx) ? Ex : xx
    }
  },
  8905: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      d: () => vx,
      h: () => ox,
      l: () => cx
    });
    const Kx = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((xx => `Key${xx}`)), ...Array.from({
        length: 10
      }, ((xx, Ex) => `Digit${Ex}`)), ...Array.from({
        length: 12
      }, ((xx, Ex) => `F${Ex+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((xx, Ex) => `Numpad${Ex}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      rx = new Map(Kx.map(((xx, Ex) => [xx, Ex])));

    function vx(xx) {
      var Ex;
      return null !== (Ex = rx.get(xx)) && void 0 !== Ex ? Ex : 0
    }
    const Bx = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function ox(xx) {
      return /^Key[A-Z]$/.test(xx) ? "letter" : /^(Digit|Numpad)\d$/.test(xx) ? "digit" : Bx.has(xx) ? "symbol" : null
    }
    const fx = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function cx(xx) {
      return 1 << fx.indexOf(xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);