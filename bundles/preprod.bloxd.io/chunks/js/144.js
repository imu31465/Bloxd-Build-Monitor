export const id = 144;
export const ids = [144];
export const modules = {
  39782: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      g: () => Gs
    });
    var fs = xs(2102);
    let Bs = !1;

    function Gs(ss) {
      Bs = ss
    }

    function Ys() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Bs || (0, fs.isTextEntry)(ss)
    }
  },
  10800: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      h: () => Gs
    });
    var fs = xs(2342);
    const Bs = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Gs = ss => "string" === typeof ss.icon && "" !== ss.icon && "string" === typeof ss.keycode && Bs.test(ss.keycode),
      Ys = ss => "Space" === ss ? "_" : fs.j[ss]
  },
  39662: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      e: () => Gs
    });
    let fs = !1;

    function Bs() {
      return fs
    }

    function Gs(ss) {
      return fs !== ss && (fs = ss, !0)
    }
  },
  43263: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor(ss) {
        this.events = ss, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ss, ds) {
        if (null === ss) return this.recent.length = 0, void this.endEpisode(ds);
        if (this.sampleSum += ss, this.sampleCount++, this.recent.push(ss), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ss), this.episode.sum += ss, this.episode.count++), this.recent.length < 5) return;
        const xs = function(ss) {
          let ds = 0;
          for (const xs of ss) ds += xs;
          return ds / ss.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? xs : Math.min(this.minWindowAvg, xs), null === this.episode && xs < 20 ? (this.episode = {
          startedAtMs: ds - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * xs,
          count: 5
        }, this.events.onEpisodeStarted(xs)) : null !== this.episode && xs >= 25 && this.endEpisode(ds)
      }
      endEpisode(ss) {
        if (null === this.episode) return;
        const {
          startedAtMs: ds,
          minFps: xs,
          sum: fs,
          count: Bs
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: ds,
          durationMs: ss - ds,
          minFps: Gs(xs),
          avgFps: Gs(fs / Bs)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Bs(this.minWindowAvg),
          fps_avg_bucket: Bs(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Bs(ss) {
      return ss < 15 ? "<15" : ss < 30 ? "15-30" : ss < 50 ? "30-50" : "50+"
    }

    function Gs(ss) {
      return Math.round(10 * ss) / 10
    }
  },
  43251: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    var fs = xs(1541);

    function Bs(ss) {
      if ("error" === ss.type) {
        const {
          error: ds,
          filename: xs
        } = ss;
        return ds instanceof Error && (xs.startsWith(window.location.origin) || xs.startsWith("wasm://"))
      }
      const ds = ss.reason;
      if (ds instanceof Error) {
        var xs;
        const ss = `${ds.name}: ${ds.message}`;
        return !(0, fs.k)(null !== (xs = ds.stack) && void 0 !== xs ? xs : "") && !(0, fs.g)(ss) && !(0, fs.h)(ss)
      }
      return "string" === typeof ds && !(0, fs.g)(ds)
    }
  },
  43259: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => cs
    });
    var fs = xs(16),
      Bs = xs(2396),
      Gs = xs(39662),
      Ys = xs(19),
      Xs = xs(1956),
      rs = xs(42977),
      Es = xs(39782),
      qs = xs(10800),
      Ns = xs(2330),
      Ks = xs(31),
      ws = xs(43206),
      Ls = xs(2335),
      Vs = xs(8283),
      Fs = xs(4434);
    const is = [...Object.values(Ls.f).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Os = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      ps = {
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
    class us {
      constructor(ss) {
        this.source = ss, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.er = new Uint8Array(Vs.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.buttonsDownWhileTyping = 0, this.pointersDown = new Map, this.keyTable = null, ss.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(ss) {
        return es(this.keyListeners, ss)
      }
      onUnboundKey(ss) {
        return this.onKey(((ds, xs, fs, Bs, Gs, Ys) => {
          xs && Bs && !fs && ss(ds, Ys)
        }))
      }
      onActions(ss) {
        return es(this.actionsListeners, ss)
      }
      onPointerLock(ss) {
        return es(this.pointerLockListeners, ss)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const ss = this.source.now();
        for (const [ds, xs] of this.pointersDown) {
          if (ss - xs < Fs.j) return !0;
          this.pointersDown.delete(ds)
        }
        return !1
      }
      listen(ss, ds) {
        this.typingTarget = ds.activeElement, this.typing = this.source.isTyping(ds.activeElement), this.pointerLocked = null !== ds.pointerLockElement;
        const xs = {
          capture: !0,
          passive: !0
        };
        ss.addEventListener("keydown", (ss => {
          this.updateTyping(gs(ss)), ss.isComposing || this.typing || this.keyDown(ss.code, ss.altKey || ss.ctrlKey || ss.metaKey)
        }), xs), ss.addEventListener("keyup", (ss => {
          this.typing || ("MetaLeft" === ss.code || "MetaRight" === ss.code ? this.releaseAll() : this.keyUp((0, Vs.h)(ss.code)))
        }), xs);
        const fs = ss => {
          "pointerdown" === ss.type ? this.pointersDown.set(ss.pointerId, this.source.now()) : "pointerup" === ss.type && this.pointersDown.delete(ss.pointerId), "mouse" === ss.pointerType && ss.isTrusted && (this.typing && this.updateTyping(this.typingTarget), this.setMouseButtons(ss.buttons, ss.altKey || ss.ctrlKey || ss.metaKey))
        };
        ss.addEventListener("pointerdown", fs, xs), ss.addEventListener("pointermove", fs, xs), ss.addEventListener("pointerup", fs, xs), ss.addEventListener("pointercancel", (ss => {
          this.pointersDown.delete(ss.pointerId)
        }), xs), ss.addEventListener("focusin", (ss => {
          this.updateTyping(gs(ss))
        }), xs), ss.addEventListener("focusout", (ss => {
          this.updateTyping(ss.relatedTarget)
        }), xs), ss.addEventListener("blur", (ds => {
          ds.target === ss && this.releaseAll()
        }), xs), ds.addEventListener("visibilitychange", (() => {
          ds.hidden && this.releaseAll()
        })), ds.addEventListener("pointerlockchange", (() => {
          const ss = null !== ds.pointerLockElement;
          if (ss !== this.pointerLocked) {
            this.pointerLocked = ss;
            const ds = this.source.now();
            for (const xs of this.pointerLockListeners) xs(ss, ds)
          }
        }))
      }
      keyDown(ss, ds) {
        const xs = (0, Vs.h)(ss);
        if (0 !== this.er[xs]) return;
        const fs = this.source.isInPlay(),
          Bs = fs ? this.getKeyTable() : null,
          Gs = null === Bs || ds || 1 === Bs.bound[xs],
          Ys = null !== Bs && 0 !== Bs.actionBits[xs];
        this.er[xs] = 1 + (Gs ? 1 : 0) + (fs ? 2 : 0) + (Ys ? 4 : 0), this.heldCount++, this.emit(xs, !0, Gs, fs, Ys), Ys && this.updateActionBits()
      }
      keyUp(ss) {
        this.release(ss) && this.updateActionBits()
      }
      setMouseButtons(ss, ds) {
        const xs = this.typing ? 0 : this.buttonsDownWhileTyping & ss;
        this.buttonsDownWhileTyping &= this.typing ? ss : 0;
        const fs = ss ^ this.mouseButtons | xs;
        if (0 !== fs) {
          this.mouseButtons = ss;
          for (const [xs, Bs] of Os) 0 !== (fs & xs) && (0 === (ss & xs) ? this.keyUp((0, Vs.h)(Bs)) : this.typing ? this.buttonsDownWhileTyping |= xs : this.source.isInPlay() && this.keyDown(Bs, ds))
        }
      }
      releaseAll() {
        this.pointersDown.clear();
        let ss = !1;
        for (let ds = 0; this.heldCount > 0 && ds < this.er.length; ds++) ss = this.release(ds) || ss;
        this.mouseButtons = 0, this.buttonsDownWhileTyping = 0, ss && this.updateActionBits()
      }
      release(ss) {
        const ds = this.er[ss];
        if (0 === ds) return !1;
        this.er[ss] = 0, this.heldCount--;
        const xs = 0 !== (ds - 1 & 2);
        return this.emit(ss, !1, 0 !== (ds - 1 & 1), xs, 0 !== (ds - 1 & 4)), xs
      }
      updateActionBits() {
        let ss = 0;
        if (this.heldCount > 0) {
          const ds = this.getKeyTable().actionBits;
          for (let xs = 0; xs < this.er.length; xs++) {
            const fs = this.er[xs];
            0 !== fs && 0 !== (fs - 1 & 2) && (ss |= ds[xs])
          }
        }
        if (ss === this.actionBits) return;
        this.actionBits = ss;
        const ds = this.source.now();
        for (const xs of this.actionsListeners) xs(ss, ds)
      }
      getKeyTable() {
        return this.keyTable ??= function(ss, ds) {
          const xs = new Uint8Array(Vs.d.length),
            fs = new Uint16Array(Vs.d.length);
          xs[0] = 1;
          for (const Bs of is) xs[(0, Vs.h)(Bs)] = 1;
          for (const [Bs, Gs] of Object.entries(ss)) {
            if (ds.has(Bs)) continue;
            const ss = ps[Bs],
              Ys = void 0 === ss ? 0 : (0, Vs.m)(ss);
            for (const ds of Gs) {
              const ss = (0, Vs.h)(ds);
              xs[ss] = 1, 0 !== ss && (fs[ss] |= Ys)
            }
          }
          return {
            bound: xs,
            actionBits: fs
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(ss) {
        this.typingTarget = ss, this.setTyping(this.source.isTyping(ss))
      }
      setTyping(ss) {
        ss && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = ss
      }
      emit(ss, ds, xs, fs, Bs) {
        const Gs = Vs.d[ss],
          Ys = this.source.now();
        for (const Xs of this.keyListeners) Xs(Gs, ds, xs, fs, Bs, Ys)
      }
    }

    function gs(ss) {
      var ds;
      return null !== (ds = ss.composedPath()[0]) && void 0 !== ds ? ds : ss.target
    }

    function es(ss, ds) {
      return ss.push(ds), () => {
        const xs = ss.indexOf(ds); - 1 !== xs && ss.splice(xs, 1)
      }
    }
    const Rs = "replayInput",
      Ss = new Set([...Ns.F, ...Ns.o].filter((ss => "replayViewerOpen" !== ss && "toggleFreeCam" !== ss)));
    let bs = null;

    function Ws() {
      var ss;
      return (null !== (ss = Bs.c.get("customButtons")) && void 0 !== ss ? ss : []).filter(qs.h).map((ss => ss.keycode))
    }

    function cs() {
      return null === bs && "0" !== String(Ks.i.getItem(Rs)) && (bs = new us({
        isInPlay: () => "inGame" === fs.c.get("gameState") && !(0, Xs.s)() && !(0, Gs.b)(),
        isTyping: Es.e,
        getBindings: () => ({
          ...Ns.v,
          customButtons: Ws(),
          pageKeys: (0, rs.f)()
        }),
        ignoredActions: Ss,
        onBindingsChanged: ss => {
          Ys.k.subscribe("customBindingsChanged", ss), Bs.c.subscribe("customButtons", ss), Bs.c.subscribeReset(ss), (0, rs.j)(ss)
        },
        now: ws.b
      }), bs.listen(window, document)), bs
    }
  },
  42977: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      f: () => Xs,
      j: () => rs
    });
    const fs = new Map,
      Bs = [];

    function Gs() {
      for (const ss of Bs) ss()
    }

    function Ys(ss) {
      var ds;
      return fs.set(ss, (null !== (ds = fs.get(ss)) && void 0 !== ds ? ds : 0) + 1), Gs(), () => {
        const ds = fs.get(ss) - 1;
        0 === ds ? fs.delete(ss) : fs.set(ss, ds), Gs()
      }
    }

    function Xs() {
      return [...fs.keys()]
    }

    function rs(ss) {
      Bs.push(ss)
    }
  },
  8272: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs,
      e: () => Gs,
      f: () => Bs,
      i: () => Ys,
      m: () => rs,
      q: () => Xs
    });
    const fs = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Bs = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Gs = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Ys = 3;

    function Xs(ss) {
      return void 0 === ss ? -1 : Bs.indexOf(ss)
    }

    function rs(ss, ds) {
      return Xs(ds) > Xs(ss) ? ds : ss
    }
  },
  8283: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs,
      h: () => Gs,
      k: () => Xs,
      m: () => Es
    });
    const fs = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ss => `Key${ss}`)), ...Array.from({
        length: 10
      }, ((ss, ds) => `Digit${ds}`)), ...Array.from({
        length: 12
      }, ((ss, ds) => `F${ds+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ss, ds) => `Numpad${ds}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Bs = new Map(fs.map(((ss, ds) => [ss, ds])));

    function Gs(ss) {
      var ds;
      return null !== (ds = Bs.get(ss)) && void 0 !== ds ? ds : 0
    }
    const Ys = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Xs(ss) {
      return /^Key[A-Z]$/.test(ss) ? "letter" : /^(Digit|Numpad)\d$/.test(ss) ? "digit" : Ys.has(ss) ? "symbol" : null
    }
    const rs = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Es(ss) {
      return 1 << rs.indexOf(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);