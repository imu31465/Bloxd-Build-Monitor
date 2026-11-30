export const id = 140;
export const ids = [140];
export const modules = {
  10114: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      e: () => Ds
    });
    var Ts = fs(2216);
    const ws = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Ds = ss => "string" === typeof ss.icon && "" !== ss.icon && "string" === typeof ss.keycode && ws.test(ss.keycode),
      Ks = ss => "Space" === ss ? "_" : Ts.h[ss]
  },
  38584: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      f: () => Ds
    });
    let Ts = !1;

    function ws() {
      return Ts
    }

    function Ds(ss) {
      return Ts !== ss && (Ts = ss, !0)
    }
  },
  41912: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    class Ts {
      constructor(ss) {
        this.events = ss, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ss, Qs) {
        if (null === ss) return this.recent.length = 0, void this.endEpisode(Qs);
        if (this.sampleSum += ss, this.sampleCount++, this.recent.push(ss), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ss), this.episode.sum += ss, this.episode.count++), this.recent.length < 5) return;
        const fs = function(ss) {
          let Qs = 0;
          for (const fs of ss) Qs += fs;
          return Qs / ss.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? fs : Math.min(this.minWindowAvg, fs), null === this.episode && fs < 20 ? (this.episode = {
          startedAtMs: Qs - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * fs,
          count: 5
        }, this.events.onEpisodeStarted(fs)) : null !== this.episode && fs >= 25 && this.endEpisode(Qs)
      }
      endEpisode(ss) {
        if (null === this.episode) return;
        const {
          startedAtMs: Qs,
          minFps: fs,
          sum: Ts,
          count: ws
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Qs,
          durationMs: ss - Qs,
          minFps: Ds(fs),
          avgFps: Ds(Ts / ws)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: ws(this.minWindowAvg),
          fps_avg_bucket: ws(this.sampleSum / this.sampleCount)
        }
      }
    }

    function ws(ss) {
      return ss < 15 ? "<15" : ss < 30 ? "15-30" : ss < 50 ? "30-50" : "50+"
    }

    function Ds(ss) {
      return Math.round(10 * ss) / 10
    }
  },
  41892: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    var Ts = fs(1388);

    function ws(ss) {
      if ("error" === ss.type) {
        const {
          error: Qs,
          filename: fs
        } = ss;
        return Qs instanceof Error && (fs.startsWith(window.location.origin) || fs.startsWith("wasm://"))
      }
      const Qs = ss.reason;
      if (Qs instanceof Error) {
        var fs;
        const ss = `${Qs.name}: ${Qs.message}`;
        return !(0, Ts.q)(null !== (fs = Qs.stack) && void 0 !== fs ? fs : "") && !(0, Ts.i)(ss) && !(0, Ts.m)(ss)
      }
      return "string" === typeof Qs && !(0, Ts.i)(Qs)
    }
  },
  41900: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Zs
    });
    var Ts = fs(20),
      ws = fs(2169),
      Ds = fs(38584),
      Ks = fs(28),
      ls = fs(1794),
      Fs = fs(41603),
      vs = fs(10114),
      Us = fs(1921),
      Hs = fs(2207),
      as = fs(34),
      Bs = fs(41867),
      Os = fs(2209),
      As = fs(7671);
    const Ms = [...Object.values(Os.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      ys = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      es = {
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
    class ns {
      constructor(ss) {
        this.source = ss, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.Vl = new Uint8Array(As.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, ss.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(ss) {
        return cs(this.keyListeners, ss)
      }
      onUnboundKey(ss) {
        return this.onKey(((Qs, fs, Ts, ws, Ds, Ks) => {
          fs && ws && !Ts && ss(Qs, Ks)
        }))
      }
      onActions(ss) {
        return cs(this.actionsListeners, ss)
      }
      onPointerLock(ss) {
        return cs(this.pointerLockListeners, ss)
      }
      getActionBits() {
        return this.actionBits
      }
      listen(ss, Qs) {
        this.typing = this.source.isTyping(Qs.activeElement), this.pointerLocked = null !== Qs.pointerLockElement;
        const fs = {
          capture: !0,
          passive: !0
        };
        ss.addEventListener("keydown", (ss => {
          this.setTyping(this.source.isTyping(Ns(ss))), ss.isComposing || this.typing || this.keyDown(ss.code, ss.altKey || ss.ctrlKey || ss.metaKey)
        }), fs), ss.addEventListener("keyup", (ss => {
          this.typing || ("MetaLeft" === ss.code || "MetaRight" === ss.code ? this.releaseAll() : this.keyUp((0, As.g)(ss.code)))
        }), fs);
        const Ts = ss => {
          "mouse" === ss.pointerType && ss.isTrusted && this.setMouseButtons(ss.buttons, ss.altKey || ss.ctrlKey || ss.metaKey)
        };
        ss.addEventListener("pointerdown", Ts, fs), ss.addEventListener("pointermove", Ts, fs), ss.addEventListener("pointerup", Ts, fs), ss.addEventListener("focusin", (ss => {
          this.setTyping(this.source.isTyping(Ns(ss)))
        }), fs), ss.addEventListener("focusout", (ss => {
          this.setTyping(this.source.isTyping(ss.relatedTarget))
        }), fs), ss.addEventListener("blur", (Qs => {
          Qs.target === ss && this.releaseAll()
        }), fs), Qs.addEventListener("visibilitychange", (() => {
          Qs.hidden && this.releaseAll()
        })), Qs.addEventListener("pointerlockchange", (() => {
          const ss = null !== Qs.pointerLockElement;
          if (ss !== this.pointerLocked) {
            this.pointerLocked = ss;
            const Qs = this.source.now();
            for (const fs of this.pointerLockListeners) fs(ss, Qs)
          }
        }))
      }
      keyDown(ss, Qs) {
        const fs = (0, As.g)(ss);
        if (0 !== this.Vl[fs]) return;
        const Ts = this.source.isInPlay(),
          ws = Ts ? this.getKeyTable() : null,
          Ds = null === ws || Qs || 1 === ws.bound[fs],
          Ks = null !== ws && 0 !== ws.actionBits[fs];
        this.Vl[fs] = 1 + (Ds ? 1 : 0) + (Ts ? 2 : 0) + (Ks ? 4 : 0), this.heldCount++, this.emit(fs, !0, Ds, Ts, Ks), Ks && this.updateActionBits()
      }
      keyUp(ss) {
        this.release(ss) && this.updateActionBits()
      }
      setMouseButtons(ss, Qs) {
        const fs = ss ^ this.mouseButtons;
        if (0 !== fs) {
          this.mouseButtons = ss;
          for (const [Ts, ws] of ys) 0 !== (fs & Ts) && (0 === (ss & Ts) ? this.keyUp((0, As.g)(ws)) : !this.typing && this.source.isInPlay() && this.keyDown(ws, Qs))
        }
      }
      releaseAll() {
        let ss = !1;
        for (let Qs = 0; this.heldCount > 0 && Qs < this.Vl.length; Qs++) ss = this.release(Qs) || ss;
        this.mouseButtons = 0, ss && this.updateActionBits()
      }
      release(ss) {
        const Qs = this.Vl[ss];
        if (0 === Qs) return !1;
        this.Vl[ss] = 0, this.heldCount--;
        const fs = 0 !== (Qs - 1 & 2);
        return this.emit(ss, !1, 0 !== (Qs - 1 & 1), fs, 0 !== (Qs - 1 & 4)), fs
      }
      updateActionBits() {
        let ss = 0;
        if (this.heldCount > 0) {
          const Qs = this.getKeyTable().actionBits;
          for (let fs = 0; fs < this.Vl.length; fs++) {
            const Ts = this.Vl[fs];
            0 !== Ts && 0 !== (Ts - 1 & 2) && (ss |= Qs[fs])
          }
        }
        if (ss === this.actionBits) return;
        this.actionBits = ss;
        const Qs = this.source.now();
        for (const fs of this.actionsListeners) fs(ss, Qs)
      }
      getKeyTable() {
        return this.keyTable ??= function(ss, Qs) {
          const fs = new Uint8Array(As.d.length),
            Ts = new Uint16Array(As.d.length);
          fs[0] = 1;
          for (const ws of Ms) fs[(0, As.g)(ws)] = 1;
          for (const [ws, Ds] of Object.entries(ss)) {
            if (Qs.has(ws)) continue;
            const ss = es[ws],
              Ks = void 0 === ss ? 0 : (0, As.m)(ss);
            for (const Qs of Ds) {
              const ss = (0, As.g)(Qs);
              fs[ss] = 1, 0 !== ss && (Ts[ss] |= Ks)
            }
          }
          return {
            bound: fs,
            actionBits: Ts
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      setTyping(ss) {
        ss && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = ss
      }
      emit(ss, Qs, fs, Ts, ws) {
        const Ds = As.d[ss],
          Ks = this.source.now();
        for (const ls of this.keyListeners) ls(Ds, Qs, fs, Ts, ws, Ks)
      }
    }

    function Ns(ss) {
      var Qs;
      return null !== (Qs = ss.composedPath()[0]) && void 0 !== Qs ? Qs : ss.target
    }

    function cs(ss, Qs) {
      return ss.push(Qs), () => {
        const fs = ss.indexOf(Qs); - 1 !== fs && ss.splice(fs, 1)
      }
    }
    const Gs = "replayInput",
      Cs = new Set([...Hs.D, ...Hs.k].filter((ss => "replayViewerOpen" !== ss && "toggleFreeCam" !== ss)));
    let ks = null;

    function hs() {
      var ss;
      return (null !== (ss = ws.b.get("customButtons")) && void 0 !== ss ? ss : []).filter(vs.e).map((ss => ss.keycode))
    }

    function Zs() {
      return null === ks && "0" !== String(as.k.getItem(Gs)) && (ks = new ns({
        isInPlay: () => "inGame" === Ts.d.get("gameState") && !(0, ls.j)() && !(0, Ds.c)(),
        isTyping: Us.isTextEntry,
        getBindings: () => ({
          ...Hs.s,
          customButtons: hs(),
          pageKeys: (0, Fs.i)()
        }),
        ignoredActions: Cs,
        onBindingsChanged: ss => {
          Ks.k.subscribe("customBindingsChanged", ss), ws.b.subscribe("customButtons", ss), ws.b.subscribeReset(ss), (0, Fs.k)(ss)
        },
        now: Bs.e
      }), ks.listen(window, document)), ks
    }
  },
  41603: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks,
      i: () => ls,
      k: () => Fs
    });
    const Ts = new Map,
      ws = [];

    function Ds() {
      for (const ss of ws) ss()
    }

    function Ks(ss) {
      var Qs;
      return Ts.set(ss, (null !== (Qs = Ts.get(ss)) && void 0 !== Qs ? Qs : 0) + 1), Ds(), () => {
        const Qs = Ts.get(ss) - 1;
        0 === Qs ? Ts.delete(ss) : Ts.set(ss, Qs), Ds()
      }
    }

    function ls() {
      return [...Ts.keys()]
    }

    function Fs(ss) {
      ws.push(ss)
    }
  },
  7662: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      c: () => Ds,
      f: () => ws,
      j: () => Ks,
      n: () => Fs,
      p: () => ls
    });
    const Ts = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      ws = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Ds = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Ks = 3;

    function ls(ss) {
      return void 0 === ss ? -1 : ws.indexOf(ss)
    }

    function Fs(ss, Qs) {
      return ls(Qs) > ls(ss) ? Qs : ss
    }
  },
  7671: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      g: () => Ds,
      i: () => ls,
      m: () => vs
    });
    const Ts = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ss => `Key${ss}`)), ...Array.from({
        length: 10
      }, ((ss, Qs) => `Digit${Qs}`)), ...Array.from({
        length: 12
      }, ((ss, Qs) => `F${Qs+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ss, Qs) => `Numpad${Qs}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      ws = new Map(Ts.map(((ss, Qs) => [ss, Qs])));

    function Ds(ss) {
      var Qs;
      return null !== (Qs = ws.get(ss)) && void 0 !== Qs ? Qs : 0
    }
    const Ks = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function ls(ss) {
      return /^Key[A-Z]$/.test(ss) ? "letter" : /^(Digit|Numpad)\d$/.test(ss) ? "digit" : Ks.has(ss) ? "symbol" : null
    }
    const Fs = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function vs(ss) {
      return 1 << Fs.indexOf(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);