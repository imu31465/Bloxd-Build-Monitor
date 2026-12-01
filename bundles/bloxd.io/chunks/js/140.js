export const id = 140;
export const ids = [140];
export const modules = {
  10215: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      c: () => hx
    });
    var rx = Ox(2389);
    const Kx = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      hx = xx => "string" === typeof xx.icon && "" !== xx.icon && "string" === typeof xx.keycode && Kx.test(xx.keycode),
      cx = xx => "Space" === xx ? "_" : rx.g[xx]
  },
  38934: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      h: () => hx
    });
    let rx = !1;

    function Kx() {
      return rx
    }

    function hx(xx) {
      return rx !== xx && (rx = xx, !0)
    }
  },
  42237: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor(xx) {
        this.events = xx, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(xx, Hx) {
        if (null === xx) return this.recent.length = 0, void this.endEpisode(Hx);
        if (this.sampleSum += xx, this.sampleCount++, this.recent.push(xx), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, xx), this.episode.sum += xx, this.episode.count++), this.recent.length < 5) return;
        const Ox = function(xx) {
          let Hx = 0;
          for (const Ox of xx) Hx += Ox;
          return Hx / xx.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Ox : Math.min(this.minWindowAvg, Ox), null === this.episode && Ox < 20 ? (this.episode = {
          startedAtMs: Hx - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Ox,
          count: 5
        }, this.events.onEpisodeStarted(Ox)) : null !== this.episode && Ox >= 25 && this.endEpisode(Hx)
      }
      endEpisode(xx) {
        if (null === this.episode) return;
        const {
          startedAtMs: Hx,
          minFps: Ox,
          sum: rx,
          count: Kx
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Hx,
          durationMs: xx - Hx,
          minFps: hx(Ox),
          avgFps: hx(rx / Kx)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Kx(this.minWindowAvg),
          fps_avg_bucket: Kx(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Kx(xx) {
      return xx < 15 ? "<15" : xx < 30 ? "15-30" : xx < 50 ? "30-50" : "50+"
    }

    function hx(xx) {
      return Math.round(10 * xx) / 10
    }
  },
  42222: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(1526);

    function Kx(xx) {
      if ("error" === xx.type) {
        const {
          error: Hx,
          filename: Ox
        } = xx;
        return Hx instanceof Error && (Ox.startsWith(window.location.origin) || Ox.startsWith("wasm://"))
      }
      const Hx = xx.reason;
      if (Hx instanceof Error) {
        var Ox;
        const xx = `${Hx.name}: ${Hx.message}`;
        return !(0, rx.j)(null !== (Ox = Hx.stack) && void 0 !== Ox ? Ox : "") && !(0, rx.h)(xx) && !(0, rx.i)(xx)
      }
      return "string" === typeof Hx && !(0, rx.h)(Hx)
    }
  },
  42230: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ux
    });
    var rx = Ox(17),
      Kx = Ox(2336),
      hx = Ox(38934),
      cx = Ox(21),
      Jx = Ox(1975),
      tx = Ox(41946),
      Sx = Ox(10215),
      Dx = Ox(2082),
      ox = Ox(2379),
      ix = Ox(29),
      Xx = Ox(42198),
      Ix = Ox(2385),
      jx = Ox(7833);
    const Nx = [...Object.values(Ix.g).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Ax = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      fx = {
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
    class Tx {
      constructor(xx) {
        this.source = xx, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.UJ = new Uint8Array(jx.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, xx.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(xx) {
        return Px(this.keyListeners, xx)
      }
      onUnboundKey(xx) {
        return this.onKey(((Hx, Ox, rx, Kx, hx, cx) => {
          Ox && Kx && !rx && xx(Hx, cx)
        }))
      }
      onActions(xx) {
        return Px(this.actionsListeners, xx)
      }
      onPointerLock(xx) {
        return Px(this.pointerLockListeners, xx)
      }
      getActionBits() {
        return this.actionBits
      }
      listen(xx, Hx) {
        this.typing = this.source.isTyping(Hx.activeElement), this.pointerLocked = null !== Hx.pointerLockElement;
        const Ox = {
          capture: !0,
          passive: !0
        };
        xx.addEventListener("keydown", (xx => {
          this.setTyping(this.source.isTyping(ax(xx))), xx.isComposing || this.typing || this.keyDown(xx.code, xx.altKey || xx.ctrlKey || xx.metaKey)
        }), Ox), xx.addEventListener("keyup", (xx => {
          this.typing || ("MetaLeft" === xx.code || "MetaRight" === xx.code ? this.releaseAll() : this.keyUp((0, jx.e)(xx.code)))
        }), Ox);
        const rx = xx => {
          "mouse" === xx.pointerType && xx.isTrusted && this.setMouseButtons(xx.buttons, xx.altKey || xx.ctrlKey || xx.metaKey)
        };
        xx.addEventListener("pointerdown", rx, Ox), xx.addEventListener("pointermove", rx, Ox), xx.addEventListener("pointerup", rx, Ox), xx.addEventListener("focusin", (xx => {
          this.setTyping(this.source.isTyping(ax(xx)))
        }), Ox), xx.addEventListener("focusout", (xx => {
          this.setTyping(this.source.isTyping(xx.relatedTarget))
        }), Ox), xx.addEventListener("blur", (Hx => {
          Hx.target === xx && this.releaseAll()
        }), Ox), Hx.addEventListener("visibilitychange", (() => {
          Hx.hidden && this.releaseAll()
        })), Hx.addEventListener("pointerlockchange", (() => {
          const xx = null !== Hx.pointerLockElement;
          if (xx !== this.pointerLocked) {
            this.pointerLocked = xx;
            const Hx = this.source.now();
            for (const Ox of this.pointerLockListeners) Ox(xx, Hx)
          }
        }))
      }
      keyDown(xx, Hx) {
        const Ox = (0, jx.e)(xx);
        if (0 !== this.UJ[Ox]) return;
        const rx = this.source.isInPlay(),
          Kx = rx ? this.getKeyTable() : null,
          hx = null === Kx || Hx || 1 === Kx.bound[Ox],
          cx = null !== Kx && 0 !== Kx.actionBits[Ox];
        this.UJ[Ox] = 1 + (hx ? 1 : 0) + (rx ? 2 : 0) + (cx ? 4 : 0), this.heldCount++, this.emit(Ox, !0, hx, rx, cx), cx && this.updateActionBits()
      }
      keyUp(xx) {
        this.release(xx) && this.updateActionBits()
      }
      setMouseButtons(xx, Hx) {
        const Ox = xx ^ this.mouseButtons;
        if (0 !== Ox) {
          this.mouseButtons = xx;
          for (const [rx, Kx] of Ax) 0 !== (Ox & rx) && (0 === (xx & rx) ? this.keyUp((0, jx.e)(Kx)) : !this.typing && this.source.isInPlay() && this.keyDown(Kx, Hx))
        }
      }
      releaseAll() {
        let xx = !1;
        for (let Hx = 0; this.heldCount > 0 && Hx < this.UJ.length; Hx++) xx = this.release(Hx) || xx;
        this.mouseButtons = 0, xx && this.updateActionBits()
      }
      release(xx) {
        const Hx = this.UJ[xx];
        if (0 === Hx) return !1;
        this.UJ[xx] = 0, this.heldCount--;
        const Ox = 0 !== (Hx - 1 & 2);
        return this.emit(xx, !1, 0 !== (Hx - 1 & 1), Ox, 0 !== (Hx - 1 & 4)), Ox
      }
      updateActionBits() {
        let xx = 0;
        if (this.heldCount > 0) {
          const Hx = this.getKeyTable().actionBits;
          for (let Ox = 0; Ox < this.UJ.length; Ox++) {
            const rx = this.UJ[Ox];
            0 !== rx && 0 !== (rx - 1 & 2) && (xx |= Hx[Ox])
          }
        }
        if (xx === this.actionBits) return;
        this.actionBits = xx;
        const Hx = this.source.now();
        for (const Ox of this.actionsListeners) Ox(xx, Hx)
      }
      getKeyTable() {
        return this.keyTable ??= function(xx, Hx) {
          const Ox = new Uint8Array(jx.d.length),
            rx = new Uint16Array(jx.d.length);
          Ox[0] = 1;
          for (const Kx of Nx) Ox[(0, jx.e)(Kx)] = 1;
          for (const [Kx, hx] of Object.entries(xx)) {
            if (Hx.has(Kx)) continue;
            const xx = fx[Kx],
              cx = void 0 === xx ? 0 : (0, jx.l)(xx);
            for (const Hx of hx) {
              const xx = (0, jx.e)(Hx);
              Ox[xx] = 1, 0 !== xx && (rx[xx] |= cx)
            }
          }
          return {
            bound: Ox,
            actionBits: rx
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      setTyping(xx) {
        xx && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = xx
      }
      emit(xx, Hx, Ox, rx, Kx) {
        const hx = jx.d[xx],
          cx = this.source.now();
        for (const Jx of this.keyListeners) Jx(hx, Hx, Ox, rx, Kx, cx)
      }
    }

    function ax(xx) {
      var Hx;
      return null !== (Hx = xx.composedPath()[0]) && void 0 !== Hx ? Hx : xx.target
    }

    function Px(xx, Hx) {
      return xx.push(Hx), () => {
        const Ox = xx.indexOf(Hx); - 1 !== Ox && xx.splice(Ox, 1)
      }
    }
    const zx = "replayInput",
      Wx = new Set([...ox.C, ...ox.n].filter((xx => "replayViewerOpen" !== xx && "toggleFreeCam" !== xx)));
    let Yx = null;

    function Fx() {
      var xx;
      return (null !== (xx = Kx.b.get("customButtons")) && void 0 !== xx ? xx : []).filter(Sx.c).map((xx => xx.keycode))
    }

    function ux() {
      return null === Yx && "0" !== String(ix.g.getItem(zx)) && (Yx = new Tx({
        isInPlay: () => "inGame" === rx.b.get("gameState") && !(0, Jx.j)() && !(0, hx.d)(),
        isTyping: Dx.isTextEntry,
        getBindings: () => ({
          ...ox.v,
          customButtons: Fx(),
          pageKeys: (0, tx.d)()
        }),
        ignoredActions: Wx,
        onBindingsChanged: xx => {
          cx.j.subscribe("customBindingsChanged", xx), Kx.b.subscribe("customButtons", xx), Kx.b.subscribeReset(xx), (0, tx.e)(xx)
        },
        now: Xx.c
      }), Yx.listen(window, document)), Yx
    }
  },
  41946: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      d: () => Jx,
      e: () => tx
    });
    const rx = new Map,
      Kx = [];

    function hx() {
      for (const xx of Kx) xx()
    }

    function cx(xx) {
      var Hx;
      return rx.set(xx, (null !== (Hx = rx.get(xx)) && void 0 !== Hx ? Hx : 0) + 1), hx(), () => {
        const Hx = rx.get(xx) - 1;
        0 === Hx ? rx.delete(xx) : rx.set(xx, Hx), hx()
      }
    }

    function Jx() {
      return [...rx.keys()]
    }

    function tx(xx) {
      Kx.push(xx)
    }
  },
  7826: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      d: () => hx,
      g: () => Kx,
      k: () => cx,
      n: () => tx,
      o: () => Jx
    });
    const rx = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Kx = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      hx = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      cx = 3;

    function Jx(xx) {
      return void 0 === xx ? -1 : Kx.indexOf(xx)
    }

    function tx(xx, Hx) {
      return Jx(Hx) > Jx(xx) ? Hx : xx
    }
  },
  7833: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx,
      e: () => hx,
      i: () => Jx,
      l: () => Sx
    });
    const rx = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((xx => `Key${xx}`)), ...Array.from({
        length: 10
      }, ((xx, Hx) => `Digit${Hx}`)), ...Array.from({
        length: 12
      }, ((xx, Hx) => `F${Hx+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((xx, Hx) => `Numpad${Hx}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Kx = new Map(rx.map(((xx, Hx) => [xx, Hx])));

    function hx(xx) {
      var Hx;
      return null !== (Hx = Kx.get(xx)) && void 0 !== Hx ? Hx : 0
    }
    const cx = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Jx(xx) {
      return /^Key[A-Z]$/.test(xx) ? "letter" : /^(Digit|Numpad)\d$/.test(xx) ? "digit" : cx.has(xx) ? "symbol" : null
    }
    const tx = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Sx(xx) {
      return 1 << tx.indexOf(xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);