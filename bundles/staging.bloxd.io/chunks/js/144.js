export const id = 144;
export const ids = [144];
export const modules = {
  39667: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      i: () => Es
    });
    var ks = ts(2083);
    let os = !1;

    function Es(ss) {
      os = ss
    }

    function Ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return os || (0, ks.isTextEntry)(ss)
    }
  },
  10930: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      e: () => Es
    });
    var ks = ts(2324);
    const os = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Es = ss => "string" === typeof ss.icon && "" !== ss.icon && "string" === typeof ss.keycode && os.test(ss.keycode),
      Ps = ss => "Space" === ss ? "_" : ks.f[ss]
  },
  39584: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      c: () => Es
    });
    let ks = !1;

    function os() {
      return ks
    }

    function Es(ss) {
      return ks !== ss && (ks = ss, !0)
    }
  },
  43125: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    class ks {
      constructor(ss) {
        this.events = ss, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ss, Cs) {
        if (null === ss) return this.recent.length = 0, void this.endEpisode(Cs);
        if (this.sampleSum += ss, this.sampleCount++, this.recent.push(ss), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ss), this.episode.sum += ss, this.episode.count++), this.recent.length < 5) return;
        const ts = function(ss) {
          let Cs = 0;
          for (const ts of ss) Cs += ts;
          return Cs / ss.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? ts : Math.min(this.minWindowAvg, ts), null === this.episode && ts < 20 ? (this.episode = {
          startedAtMs: Cs - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * ts,
          count: 5
        }, this.events.onEpisodeStarted(ts)) : null !== this.episode && ts >= 25 && this.endEpisode(Cs)
      }
      endEpisode(ss) {
        if (null === this.episode) return;
        const {
          startedAtMs: Cs,
          minFps: ts,
          sum: ks,
          count: os
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Cs,
          durationMs: ss - Cs,
          minFps: Es(ts),
          avgFps: Es(ks / os)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: os(this.minWindowAvg),
          fps_avg_bucket: os(this.sampleSum / this.sampleCount)
        }
      }
    }

    function os(ss) {
      return ss < 15 ? "<15" : ss < 30 ? "15-30" : ss < 50 ? "30-50" : "50+"
    }

    function Es(ss) {
      return Math.round(10 * ss) / 10
    }
  },
  43107: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    var ks = ts(1551);

    function os(ss) {
      if ("error" === ss.type) {
        const {
          error: Cs,
          filename: ts
        } = ss;
        return Cs instanceof Error && (ts.startsWith(window.location.origin) || ts.startsWith("wasm://"))
      }
      const Cs = ss.reason;
      if (Cs instanceof Error) {
        var ts;
        const ss = `${Cs.name}: ${Cs.message}`;
        return !(0, ks.m)(null !== (ts = Cs.stack) && void 0 !== ts ? ts : "") && !(0, ks.j)(ss) && !(0, ks.l)(ss)
      }
      return "string" === typeof Cs && !(0, ks.j)(Cs)
    }
  },
  43114: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Gs
    });
    var ks = ts(12),
      os = ts(2380),
      Es = ts(39584),
      Ps = ts(14),
      Os = ts(1974),
      zs = ts(42832),
      hs = ts(39667),
      ps = ts(10930),
      xs = ts(2312),
      Ds = ts(21),
      qs = ts(43043),
      fs = ts(2319),
      Hs = ts(8435),
      Ts = ts(4482);
    const Ms = [...Object.values(fs.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      ws = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      Xs = {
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
    class As {
      constructor(ss) {
        this.source = ss, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.hO = new Uint8Array(Hs.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.buttonsDownWhileTyping = 0, this.pointersDown = new Map, this.keyTable = null, ss.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(ss) {
        return us(this.keyListeners, ss)
      }
      onUnboundKey(ss) {
        return this.onKey(((Cs, ts, ks, os, Es, Ps) => {
          ts && os && !ks && ss(Cs, Ps)
        }))
      }
      onActions(ss) {
        return us(this.actionsListeners, ss)
      }
      onPointerLock(ss) {
        return us(this.pointerLockListeners, ss)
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
        for (const [Cs, ts] of this.pointersDown) {
          if (ss - ts < Ts.n) return !0;
          this.pointersDown.delete(Cs)
        }
        return !1
      }
      listen(ss, Cs) {
        this.typingTarget = Cs.activeElement, this.typing = this.source.isTyping(Cs.activeElement), this.pointerLocked = null !== Cs.pointerLockElement;
        const ts = {
          capture: !0,
          passive: !0
        };
        ss.addEventListener("keydown", (ss => {
          this.updateTyping(Ss(ss)), ss.isComposing || this.typing || this.keyDown(ss.code, ss.altKey || ss.ctrlKey || ss.metaKey)
        }), ts), ss.addEventListener("keyup", (ss => {
          this.typing || ("MetaLeft" === ss.code || "MetaRight" === ss.code ? this.releaseAll() : this.keyUp((0, Hs.f)(ss.code)))
        }), ts);
        const ks = ss => {
          "pointerdown" === ss.type ? this.pointersDown.set(ss.pointerId, this.source.now()) : "pointerup" === ss.type && this.pointersDown.delete(ss.pointerId), "mouse" === ss.pointerType && ss.isTrusted && (this.typing && this.updateTyping(this.typingTarget), this.setMouseButtons(ss.buttons, ss.altKey || ss.ctrlKey || ss.metaKey))
        };
        ss.addEventListener("pointerdown", ks, ts), ss.addEventListener("pointermove", ks, ts), ss.addEventListener("pointerup", ks, ts), ss.addEventListener("pointercancel", (ss => {
          this.pointersDown.delete(ss.pointerId)
        }), ts), ss.addEventListener("focusin", (ss => {
          this.updateTyping(Ss(ss))
        }), ts), ss.addEventListener("focusout", (ss => {
          this.updateTyping(ss.relatedTarget)
        }), ts), ss.addEventListener("blur", (Cs => {
          Cs.target === ss && this.releaseAll()
        }), ts), Cs.addEventListener("visibilitychange", (() => {
          Cs.hidden && this.releaseAll()
        })), Cs.addEventListener("pointerlockchange", (() => {
          const ss = null !== Cs.pointerLockElement;
          if (ss !== this.pointerLocked) {
            this.pointerLocked = ss;
            const Cs = this.source.now();
            for (const ts of this.pointerLockListeners) ts(ss, Cs)
          }
        }))
      }
      keyDown(ss, Cs) {
        const ts = (0, Hs.f)(ss);
        if (0 !== this.hO[ts]) return;
        const ks = this.source.isInPlay(),
          os = ks ? this.getKeyTable() : null,
          Es = null === os || Cs || 1 === os.bound[ts],
          Ps = null !== os && 0 !== os.actionBits[ts];
        this.hO[ts] = 1 + (Es ? 1 : 0) + (ks ? 2 : 0) + (Ps ? 4 : 0), this.heldCount++, this.emit(ts, !0, Es, ks, Ps), Ps && this.updateActionBits()
      }
      keyUp(ss) {
        this.release(ss) && this.updateActionBits()
      }
      setMouseButtons(ss, Cs) {
        const ts = this.typing ? 0 : this.buttonsDownWhileTyping & ss;
        this.buttonsDownWhileTyping &= this.typing ? ss : 0;
        const ks = ss ^ this.mouseButtons | ts;
        if (0 !== ks) {
          this.mouseButtons = ss;
          for (const [ts, os] of ws) 0 !== (ks & ts) && (0 === (ss & ts) ? this.keyUp((0, Hs.f)(os)) : this.typing ? this.buttonsDownWhileTyping |= ts : this.source.isInPlay() && this.keyDown(os, Cs))
        }
      }
      releaseAll() {
        this.pointersDown.clear();
        let ss = !1;
        for (let Cs = 0; this.heldCount > 0 && Cs < this.hO.length; Cs++) ss = this.release(Cs) || ss;
        this.mouseButtons = 0, this.buttonsDownWhileTyping = 0, ss && this.updateActionBits()
      }
      release(ss) {
        const Cs = this.hO[ss];
        if (0 === Cs) return !1;
        this.hO[ss] = 0, this.heldCount--;
        const ts = 0 !== (Cs - 1 & 2);
        return this.emit(ss, !1, 0 !== (Cs - 1 & 1), ts, 0 !== (Cs - 1 & 4)), ts
      }
      updateActionBits() {
        let ss = 0;
        if (this.heldCount > 0) {
          const Cs = this.getKeyTable().actionBits;
          for (let ts = 0; ts < this.hO.length; ts++) {
            const ks = this.hO[ts];
            0 !== ks && 0 !== (ks - 1 & 2) && (ss |= Cs[ts])
          }
        }
        if (ss === this.actionBits) return;
        this.actionBits = ss;
        const Cs = this.source.now();
        for (const ts of this.actionsListeners) ts(ss, Cs)
      }
      getKeyTable() {
        return this.keyTable ??= function(ss, Cs) {
          const ts = new Uint8Array(Hs.c.length),
            ks = new Uint16Array(Hs.c.length);
          ts[0] = 1;
          for (const os of Ms) ts[(0, Hs.f)(os)] = 1;
          for (const [os, Es] of Object.entries(ss)) {
            if (Cs.has(os)) continue;
            const ss = Xs[os],
              Ps = void 0 === ss ? 0 : (0, Hs.m)(ss);
            for (const Cs of Es) {
              const ss = (0, Hs.f)(Cs);
              ts[ss] = 1, 0 !== ss && (ks[ss] |= Ps)
            }
          }
          return {
            bound: ts,
            actionBits: ks
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(ss) {
        this.typingTarget = ss, this.setTyping(this.source.isTyping(ss))
      }
      setTyping(ss) {
        ss && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = ss
      }
      emit(ss, Cs, ts, ks, os) {
        const Es = Hs.c[ss],
          Ps = this.source.now();
        for (const Os of this.keyListeners) Os(Es, Cs, ts, ks, os, Ps)
      }
    }

    function Ss(ss) {
      var Cs;
      return null !== (Cs = ss.composedPath()[0]) && void 0 !== Cs ? Cs : ss.target
    }

    function us(ss, Cs) {
      return ss.push(Cs), () => {
        const ts = ss.indexOf(Cs); - 1 !== ts && ss.splice(ts, 1)
      }
    }
    const ns = "replayInput",
      vs = new Set([...xs.z, ...xs.j].filter((ss => "replayViewerOpen" !== ss && "toggleFreeCam" !== ss)));
    let ls = null;

    function Vs() {
      var ss;
      return (null !== (ss = os.e.get("customButtons")) && void 0 !== ss ? ss : []).filter(ps.e).map((ss => ss.keycode))
    }

    function Gs() {
      return null === ls && "0" !== String(Ds.i.getItem(ns)) && (ls = new As({
        isInPlay: () => "inGame" === ks.c.get("gameState") && !(0, Os.p)() && !(0, Es.b)(),
        isTyping: hs.e,
        getBindings: () => ({
          ...xs.p,
          customButtons: Vs(),
          pageKeys: (0, zs.h)()
        }),
        ignoredActions: vs,
        onBindingsChanged: ss => {
          Ps.j.subscribe("customBindingsChanged", ss), os.e.subscribe("customButtons", ss), os.e.subscribeReset(ss), (0, zs.j)(ss)
        },
        now: qs.d
      }), ls.listen(window, document)), ls
    }
  },
  42832: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      h: () => Os,
      j: () => zs
    });
    const ks = new Map,
      os = [];

    function Es() {
      for (const ss of os) ss()
    }

    function Ps(ss) {
      var Cs;
      return ks.set(ss, (null !== (Cs = ks.get(ss)) && void 0 !== Cs ? Cs : 0) + 1), Es(), () => {
        const Cs = ks.get(ss) - 1;
        0 === Cs ? ks.delete(ss) : ks.set(ss, Cs), Es()
      }
    }

    function Os() {
      return [...ks.keys()]
    }

    function zs(ss) {
      os.push(ss)
    }
  },
  8422: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks,
      e: () => Es,
      h: () => os,
      k: () => Ps,
      o: () => zs,
      q: () => Os
    });
    const ks = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      os = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Es = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Ps = 3;

    function Os(ss) {
      return void 0 === ss ? -1 : os.indexOf(ss)
    }

    function zs(ss, Cs) {
      return Os(Cs) > Os(ss) ? Cs : ss
    }
  },
  8435: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      f: () => Es,
      j: () => Os,
      m: () => hs
    });
    const ks = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ss => `Key${ss}`)), ...Array.from({
        length: 10
      }, ((ss, Cs) => `Digit${Cs}`)), ...Array.from({
        length: 12
      }, ((ss, Cs) => `F${Cs+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ss, Cs) => `Numpad${Cs}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      os = new Map(ks.map(((ss, Cs) => [ss, Cs])));

    function Es(ss) {
      var Cs;
      return null !== (Cs = os.get(ss)) && void 0 !== Cs ? Cs : 0
    }
    const Ps = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Os(ss) {
      return /^Key[A-Z]$/.test(ss) ? "letter" : /^(Digit|Numpad)\d$/.test(ss) ? "digit" : Ps.has(ss) ? "symbol" : null
    }
    const zs = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function hs(ss) {
      return 1 << zs.indexOf(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);