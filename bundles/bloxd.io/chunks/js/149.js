export const id = 149;
export const ids = [149];
export const modules = {
  40068: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      h: () => Fx,
      j: () => bx
    });
    var Zx = gx(2157);
    let Px = !1;
    const Ux = [];

    function bx(xx) {
      if (xx !== Px) {
        Px = xx;
        for (const xx of Ux) xx()
      }
    }

    function Fx(xx) {
      Ux.push(xx)
    }

    function fx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Px || (0, Zx.isTextEntry)(xx)
    }
  },
  11095: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      d: () => Ux
    });
    var Zx = gx(2386);
    const Px = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Ux = xx => "string" === typeof xx.icon && "" !== xx.icon && "string" === typeof xx.keycode && Px.test(xx.keycode),
      bx = xx => "Space" === xx ? "_" : Zx.h[xx]
  },
  39961: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      g: () => bx,
      i: () => Fx
    });
    let Zx = !1;
    const Px = [];

    function Ux() {
      return Zx
    }

    function bx(xx) {
      if (Zx === xx) return !1;
      Zx = xx;
      for (const px of Px) px();
      return !0
    }

    function Fx(xx) {
      Px.push(xx)
    }
  },
  43680: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    class Zx {
      constructor(xx) {
        this.events = xx, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(xx, px) {
        if (null === xx) return this.recent.length = 0, void this.endEpisode(px);
        if (this.sampleSum += xx, this.sampleCount++, this.recent.push(xx), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, xx), this.episode.sum += xx, this.episode.count++), this.recent.length < 5) return;
        const gx = function(xx) {
          let px = 0;
          for (const gx of xx) px += gx;
          return px / xx.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? gx : Math.min(this.minWindowAvg, gx), null === this.episode && gx < 20 ? (this.episode = {
          startedAtMs: px - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * gx,
          count: 5
        }, this.events.onEpisodeStarted(gx)) : null !== this.episode && gx >= 25 && this.endEpisode(px)
      }
      endEpisode(xx) {
        if (null === this.episode) return;
        const {
          startedAtMs: px,
          minFps: gx,
          sum: Zx,
          count: Px
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: px,
          durationMs: xx - px,
          minFps: Ux(gx),
          avgFps: Ux(Zx / Px)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Px(this.minWindowAvg),
          fps_avg_bucket: Px(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Px(xx) {
      return xx < 15 ? "<15" : xx < 30 ? "15-30" : xx < 50 ? "30-50" : "50+"
    }

    function Ux(xx) {
      return Math.round(10 * xx) / 10
    }
  },
  43661: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(1555);

    function Px(xx) {
      if ("error" === xx.type) {
        const {
          error: px,
          filename: gx
        } = xx;
        return px instanceof Error && (gx.startsWith(window.location.origin) || gx.startsWith("wasm://"))
      }
      const px = xx.reason;
      if (px instanceof Error) {
        var gx;
        const xx = `${px.name}: ${px.message}`;
        return !(0, Zx.u)(null !== (gx = px.stack) && void 0 !== gx ? gx : "") && !(0, Zx.n)(xx) && !(0, Zx.q)(xx)
      }
      return "string" === typeof px && !(0, Zx.n)(px)
    }
  },
  43666: (xx, px, gx) => {
    gx.d(px, {
      c: () => Xx
    });
    var Zx = gx(24),
      Px = gx(2431),
      Ux = gx(39961),
      bx = gx(32),
      Fx = gx(1980),
      fx = gx(43407),
      zx = gx(40068),
      kx = gx(11095),
      sx = gx(2064),
      ax = gx(40056),
      wx = gx(3009),
      Nx = gx(43670),
      lx = gx(2378),
      Ix = gx(47),
      cx = gx(43614),
      vx = gx(8598),
      dx = gx(4824),
      Yx = gx(2383);
    const qx = [...Object.values(Yx.g).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      hx = {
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
    const nx = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class ox {
      constructor(xx) {
        this.source = xx, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.vk = new Uint8Array(vx.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, xx.onBindingsChanged((() => {
          this.keyTable = null
        })), xx.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(xx) {
        return Tx(this.keyListeners, xx)
      }
      onUnboundKey(xx) {
        return this.onKey(((px, gx, Zx, Px, Ux, bx) => {
          gx && Px && !Zx && xx(px, bx)
        }))
      }
      onActions(xx) {
        return Tx(this.actionsListeners, xx)
      }
      onPointerLock(xx) {
        return Tx(this.pointerLockListeners, xx)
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
        for (const [px, gx] of this.pointersDown) {
          if (xx - gx < dx.m) return !0;
          this.pointersDown.delete(px)
        }
        return !1
      }
      listen(xx, px) {
        this.doc = px, this.typingTarget = px.activeElement, this.typing = this.source.isTyping(px.activeElement), this.pointerLocked = null !== px.pointerLockElement;
        const gx = {
          capture: !0,
          passive: !0
        };
        xx.addEventListener("keydown", (xx => {
          this.updateTyping(Lx(xx)), xx.isComposing || this.typing || this.keyDown(xx.code, xx.altKey || xx.ctrlKey || xx.metaKey)
        }), gx), xx.addEventListener("keyup", (xx => {
          this.typing || ("MetaLeft" === xx.code || "MetaRight" === xx.code ? this.releaseAll() : this.keyUp((0, vx.f)(xx.code)))
        }), gx);
        const Zx = xx => {
          if ("pointerdown" === xx.type ? this.pointersDown.set(xx.pointerId, this.source.now()) : "pointerup" === xx.type && this.pointersDown.delete(xx.pointerId), "mouse" === xx.pointerType && xx.isTrusted) {
            const px = ("pointerdown" === xx.type || 0 !== this.gameButtons) && this.source.isOnGame(Lx(xx));
            this.setMouseButtons(xx.buttons, xx.altKey || xx.ctrlKey || xx.metaKey, px)
          }
        };
        xx.addEventListener("pointerdown", Zx, gx), xx.addEventListener("pointermove", Zx, gx), xx.addEventListener("pointerup", Zx, gx), xx.addEventListener("pointercancel", (xx => {
          this.pointersDown.delete(xx.pointerId)
        }), gx), xx.addEventListener("focusin", (xx => {
          this.updateTyping(Lx(xx))
        }), gx), xx.addEventListener("focusout", (xx => {
          this.updateTyping(xx.relatedTarget)
        }), gx), xx.addEventListener("blur", (px => {
          px.target === xx && this.releaseAll()
        }), gx), px.addEventListener("visibilitychange", (() => {
          px.hidden && this.releaseAll()
        })), px.addEventListener("pointerlockchange", (() => {
          const xx = null !== px.pointerLockElement;
          if (xx !== this.pointerLocked) {
            this.pointerLocked = xx;
            const px = this.source.now();
            for (const gx of this.pointerLockListeners) gx(xx, px)
          }
        }))
      }
      keyDown(xx, px) {
        const gx = (0, vx.f)(xx);
        if (0 === this.vk[gx]) {
          const xx = this.source.now();
          this.press(gx, px, xx) && this.updateActionBits(xx)
        }
      }
      keyUp(xx) {
        const px = this.source.now();
        this.release(xx, px) && this.updateActionBits(px)
      }
      setMouseButtons(xx, px, gx) {
        const Zx = xx ^ this.mouseButtons;
        if (0 === Zx) return;
        const Px = Zx & xx;
        this.gameButtons = this.gameButtons & ~Px & xx | (gx ? Px : 0), this.mouseButtons = xx, this.mouseShortcut = px;
        for (const [Ux, bx] of nx) 0 !== (Zx & Ux) && (0 === (xx & Ux) ? this.keyUp((0, vx.f)(bx)) : !this.typing && this.source.isInPlay() && this.keyDown(bx, px))
      }
      reconcile() {
        const xx = this.playStateChangedAtMs,
          px = this.typingTarget;
        if (this.updateTyping(function(xx) {
            return !1 === (null === xx || void 0 === xx ? void 0 : xx.isConnected)
          }(px) && null !== this.doc ? this.doc.activeElement : px), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const gx = Math.max(xx, this.lastRecordMs);
        for (let Zx = 0; Zx < this.vk.length; Zx++) {
          const xx = this.vk[Zx] - 1;
          xx >= 0 && 0 === (2 & xx) && (this.vk[Zx] = 1 + (8 | xx))
        }
        for (const [Zx, Px] of nx) {
          const xx = (0, vx.f)(Px);
          0 !== (this.gameButtons & Zx) && 0 === this.vk[xx] && this.press(xx, this.mouseShortcut, gx)
        }
        this.updateActionBits(gx)
      }
      releaseAll() {
        this.pointersDown.clear();
        const xx = this.source.now();
        let px = !1;
        for (let gx = 0; this.heldCount > 0 && gx < this.vk.length; gx++) px = this.release(gx, xx) || px;
        this.mouseButtons = 0, this.gameButtons = 0, px && this.updateActionBits(xx)
      }
      press(xx, px, gx) {
        const Zx = this.source.isInPlay(),
          Px = Zx ? this.getKeyTable() : null,
          Ux = null === Px || px || 1 === Px.bound[xx],
          bx = null !== Px && 0 !== Px.actionBits[xx];
        return this.vk[xx] = 1 + (Ux ? 1 : 0) + (Zx ? 2 : 0) + (bx ? 4 : 0), this.heldCount++, this.emit(xx, !0, Ux, Zx, bx, gx), bx
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(xx, px) {
        const gx = this.vk[xx];
        return 0 !== gx && (this.vk[xx] = 0, this.heldCount--, this.emit(xx, !1, 0 !== (gx - 1 & 1), 0 !== (gx - 1 & 2), 0 !== (gx - 1 & 4), px), 0 !== (gx - 1 & 10))
      }
      updateActionBits(xx) {
        let px = 0;
        if (this.heldCount > 0) {
          const xx = this.getKeyTable().actionBits;
          for (let gx = 0; gx < this.vk.length; gx++) {
            const Zx = this.vk[gx];
            0 !== Zx && 0 !== (Zx - 1 & 10) && (px |= xx[gx])
          }
        }
        if (px !== this.actionBits) {
          this.actionBits = px, this.lastRecordMs = Math.max(this.lastRecordMs, xx);
          for (const gx of this.actionsListeners) gx(px, xx)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(xx, px) {
          const gx = new Uint8Array(vx.d.length),
            Zx = new Uint16Array(vx.d.length);
          gx[0] = 1;
          for (const Px of qx) gx[(0, vx.f)(Px)] = 1;
          for (const [Px, Ux] of Object.entries(xx)) {
            if (px.has(Px)) continue;
            const xx = hx[Px],
              bx = void 0 === xx ? 0 : (0, vx.l)(xx);
            for (const px of Ux) {
              const xx = (0, vx.f)(px);
              gx[xx] = 1, 0 !== xx && (Zx[xx] |= bx)
            }
          }
          return {
            bound: gx,
            actionBits: Zx
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(xx) {
        this.typingTarget = xx, this.setTyping(this.source.isTyping(xx))
      }
      setTyping(xx) {
        xx && !this.typing ? (this.typing = !0, this.releaseAll()) : !xx && this.typing && this.playStateChanged(), this.typing = xx
      }
      emit(xx, px, gx, Zx, Px, Ux) {
        const bx = vx.d[xx];
        this.lastRecordMs = Math.max(this.lastRecordMs, Ux);
        for (const Fx of this.keyListeners) Fx(bx, px, gx, Zx, Px, Ux)
      }
    }

    function Lx(xx) {
      var px;
      return null !== (px = xx.composedPath()[0]) && void 0 !== px ? px : xx.target
    }

    function Tx(xx, px) {
      return xx.push(px), () => {
        const gx = xx.indexOf(px); - 1 !== gx && xx.splice(gx, 1)
      }
    }
    const Cx = "replayInput",
      Hx = new Set([...lx.C, ...lx.j].filter((xx => "replayViewerOpen" !== xx && "toggleFreeCam" !== xx)));
    let Bx = null;

    function ex() {
      var xx;
      return (null !== (xx = Px.d.get("customButtons")) && void 0 !== xx ? xx : []).filter(kx.d).map((xx => xx.keycode))
    }

    function Xx() {
      return null === Bx && "0" !== String(Ix.e.getItem(Cx)) && (Bx = new ox({
        isInPlay: () => "inGame" === Zx.e.get("gameState") && !(0, Fx.r)() && !(0, Ux.d)() && ! function() {
          var xx, px;
          return !0 === (null === (xx = (0, wx.c)()) || void 0 === xx || null === (px = xx.client) || void 0 === px ? void 0 : px.isReplayMode()) || (0, Nx.d)()
        }(),
        isTyping: zx.d,
        getBindings: () => ({
          ...lx.r,
          customButtons: ex(),
          pageKeys: (0, fx.e)()
        }),
        ignoredActions: Hx,
        onBindingsChanged: xx => {
          bx.m.subscribe("customBindingsChanged", xx), Px.d.subscribe("customButtons", xx), Px.d.subscribeReset(xx), (0, fx.i)(xx)
        },
        onPlayStateChanged: xx => {
          (0, zx.h)(xx), (0, Ux.i)(xx), (0, Fx.G)(xx), bx.m.subscribe("appManagerUpdated|gameState", xx)
        },
        isOnGame: xx => xx instanceof Element && (0, sx.s)(xx) && !(0, ax.l)(xx),
        now: cx.b
      }), Bx.listen(window, document)), Bx
    }
  },
  40056: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      g: () => lx,
      i: () => Px,
      l: () => Fx,
      p: () => zx,
      s: () => ax
    });
    var Zx = gx(40058);
    const Px = "data-camera-fade",
      Ux = "data-catches-game-presses",
      bx = "data-camera-fade-layer";

    function Fx(xx) {
      return xx instanceof Element && xx.hasAttribute(Ux)
    }
    let fx = null;

    function zx(xx) {
      fx = xx
    }

    function kx() {
      const xx = document.createElement("div"),
        {
          style: px
        } = xx;
      return px.position = "absolute", px.left = "0", px.right = "0", px.pointerEvents = "none", xx
    }

    function sx(xx) {
      const px = kx();
      return px.style[xx] = "0", px.style.height = 100 * Zx.c + "%", px.style.background = "#000000", px.style.pointerEvents = "auto", ax(px), px
    }

    function ax(xx) {
      xx.setAttribute(Ux, "");
      const px = ["touchstart", "touchmove", "touchend", "touchcancel"];
      xx.addEventListener("mousedown", Nx), xx.addEventListener("contextmenu", wx);
      for (const gx of px) xx.addEventListener(gx, wx);
      return () => {
        xx.removeAttribute(Ux), xx.removeEventListener("mousedown", Nx), xx.removeEventListener("contextmenu", wx);
        for (const gx of px) xx.removeEventListener(gx, wx)
      }
    }

    function wx(xx) {
      xx.preventDefault(), xx.stopPropagation()
    }

    function Nx(xx) {
      wx(xx);
      const px = document.activeElement;
      px instanceof HTMLElement && px !== document.body && px.blur()
    }
    class lx {
      constructor(xx) {
        this.getContainer = xx, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(xx, px) {
        var gx;
        if (!this.elements && px <= 0) return;
        const {
          fade: Zx
        } = this.getElements(), Px = null !== (gx = fx) && void 0 !== gx ? gx : this.getContainer();
        Zx.parentElement !== Px && Px.appendChild(Zx);
        const Ux = this.markHost(px > 0 ? fx : null, px >= 1);
        (xx !== this.colour || px !== this.alpha || Ux) && (xx !== this.colour && (Zx.style.background = xx), Zx.style.opacity = String(px), Zx.style.display = px > 0 ? "" : "none", this.fadeKeeperHosts(px), this.colour = xx, this.alpha = px)
      }
      fadeKeeperHosts(xx) {
        var px;
        const gx = null === (px = this.markedHost) || void 0 === px ? void 0 : px.parentElement;
        if (gx)
          for (const Zx of gx.querySelectorAll("[data-camera-keeper-host]")) Zx.style.setProperty("--camera-fade-alpha", String(xx))
      }
      setLetterbox(xx, px) {
        if (xx === this.letterbox) return;
        if (!this.elements && !xx) return;
        const {
          top: gx,
          bottom: Zx
        } = this.getElements();
        this.letterbox = xx;
        const Px = !px || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        gx.style.transition = Px, Zx.style.transition = Px, gx.style.transform = xx ? "translateY(0)" : "translateY(-100%)", Zx.style.transform = xx ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: xx
        } = this;
        xx && (this.markHost(null, !1), xx.fade.remove(), xx.top.remove(), xx.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(xx, px) {
        var gx;
        const Zx = xx !== this.markedHost;
        if (!Zx && px === this.markedCovered) return !1;
        var Ux, bx;
        Zx && (null === (Ux = this.markedHost) || void 0 === Ux || null === (bx = Ux.parentElement) || void 0 === bx || bx.removeAttribute(Px));
        return null === xx || void 0 === xx || null === (gx = xx.parentElement) || void 0 === gx || gx.setAttribute(Px, px ? "covered" : ""), this.markedHost = xx, this.markedCovered = px, Zx
      }
      getElements() {
        if (this.elements) return this.elements;
        const xx = sx("top"),
          px = sx("bottom");
        xx.style.transform = "translateY(-100%)", px.style.transform = "translateY(100%)";
        const gx = kx();
        gx.style.top = "0", gx.style.bottom = "0", gx.style.display = "none", gx.setAttribute(bx, "");
        const Zx = this.getContainer();
        return Zx.appendChild(xx), Zx.appendChild(px), xx.getBoundingClientRect(), this.elements = {
          fade: gx,
          top: xx,
          bottom: px
        }, this.elements
      }
    }
  },
  40058: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      g: () => Px,
      h: () => Ux
    });
    const Zx = .12,
      Px = 1 - 2 * Zx;

    function Ux(xx) {
      return Math.abs(xx) > Px
    }
  },
  43407: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      e: () => Fx,
      i: () => fx
    });
    const Zx = new Map,
      Px = [];

    function Ux() {
      for (const xx of Px) xx()
    }

    function bx(xx) {
      var px;
      return Zx.set(xx, (null !== (px = Zx.get(xx)) && void 0 !== px ? px : 0) + 1), Ux(), () => {
        const px = Zx.get(xx) - 1;
        0 === px ? Zx.delete(xx) : Zx.set(xx, px), Ux()
      }
    }

    function Fx() {
      return [...Zx.keys()]
    }

    function fx(xx) {
      Px.push(xx)
    }
  },
  43670: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      f: () => Fx,
      j: () => sx,
      k: () => zx,
      m: () => bx,
      n: () => kx,
      r: () => fx
    });
    let Zx = null,
      Px = null,
      Ux = null;

    function bx(xx) {
      Zx = xx
    }

    function Fx() {
      return Zx
    }

    function fx(xx) {
      Px = xx
    }

    function zx() {
      return Px
    }

    function kx(xx) {
      Ux = xx
    }

    function sx() {
      return Ux
    }

    function ax() {
      var xx, px;
      return !0 === (null === (xx = Px) || void 0 === xx || null === (px = xx.currentViewer) || void 0 === px ? void 0 : px.inPlayback)
    }
  },
  8587: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx,
      i: () => Ux,
      k: () => Px,
      m: () => bx,
      p: () => fx,
      t: () => Fx
    });
    const Zx = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Px = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Ux = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      bx = 3;

    function Fx(xx) {
      return void 0 === xx ? -1 : Px.indexOf(xx)
    }

    function fx(xx, px) {
      return Fx(px) > Fx(xx) ? px : xx
    }
  },
  8598: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx,
      f: () => Ux,
      j: () => Fx,
      l: () => zx
    });
    const Zx = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((xx => `Key${xx}`)), ...Array.from({
        length: 10
      }, ((xx, px) => `Digit${px}`)), ...Array.from({
        length: 12
      }, ((xx, px) => `F${px+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((xx, px) => `Numpad${px}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Px = new Map(Zx.map(((xx, px) => [xx, px])));

    function Ux(xx) {
      var px;
      return null !== (px = Px.get(xx)) && void 0 !== px ? px : 0
    }
    const bx = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Fx(xx) {
      return /^Key[A-Z]$/.test(xx) ? "letter" : /^(Digit|Numpad)\d$/.test(xx) ? "digit" : bx.has(xx) ? "symbol" : null
    }
    const fx = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function zx(xx) {
      return 1 << fx.indexOf(xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);