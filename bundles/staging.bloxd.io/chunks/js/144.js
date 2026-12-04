export const id = 144;
export const ids = [144];
export const modules = {
  39561: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      c: () => Ys
    });
    var Ps = qs(2114);
    let as = !1;

    function Ys(ss) {
      as = ss
    }

    function bs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return as || (0, Ps.isTextEntry)(ss)
    }
  },
  10691: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      f: () => Ys
    });
    var Ps = qs(2359);
    const as = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Ys = ss => "string" === typeof ss.icon && "" !== ss.icon && "string" === typeof ss.keycode && as.test(ss.keycode),
      bs = ss => "Space" === ss ? "_" : Ps.g[ss]
  },
  39474: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      f: () => Ys
    });
    let Ps = !1;

    function as() {
      return Ps
    }

    function Ys(ss) {
      return Ps !== ss && (Ps = ss, !0)
    }
  },
  43044: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    class Ps {
      constructor(ss) {
        this.events = ss, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ss, Ms) {
        if (null === ss) return this.recent.length = 0, void this.endEpisode(Ms);
        if (this.sampleSum += ss, this.sampleCount++, this.recent.push(ss), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ss), this.episode.sum += ss, this.episode.count++), this.recent.length < 5) return;
        const qs = function(ss) {
          let Ms = 0;
          for (const qs of ss) Ms += qs;
          return Ms / ss.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? qs : Math.min(this.minWindowAvg, qs), null === this.episode && qs < 20 ? (this.episode = {
          startedAtMs: Ms - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * qs,
          count: 5
        }, this.events.onEpisodeStarted(qs)) : null !== this.episode && qs >= 25 && this.endEpisode(Ms)
      }
      endEpisode(ss) {
        if (null === this.episode) return;
        const {
          startedAtMs: Ms,
          minFps: qs,
          sum: Ps,
          count: as
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Ms,
          durationMs: ss - Ms,
          minFps: Ys(qs),
          avgFps: Ys(Ps / as)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: as(this.minWindowAvg),
          fps_avg_bucket: as(this.sampleSum / this.sampleCount)
        }
      }
    }

    function as(ss) {
      return ss < 15 ? "<15" : ss < 30 ? "15-30" : ss < 50 ? "30-50" : "50+"
    }

    function Ys(ss) {
      return Math.round(10 * ss) / 10
    }
  },
  43034: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(1585);

    function as(ss) {
      if ("error" === ss.type) {
        const {
          error: Ms,
          filename: qs
        } = ss;
        return Ms instanceof Error && (qs.startsWith(window.location.origin) || qs.startsWith("wasm://"))
      }
      const Ms = ss.reason;
      if (Ms instanceof Error) {
        var qs;
        const ss = `${Ms.name}: ${Ms.message}`;
        return !(0, Ps.m)(null !== (qs = Ms.stack) && void 0 !== qs ? qs : "") && !(0, Ps.i)(ss) && !(0, Ps.l)(ss)
      }
      return "string" === typeof Ms && !(0, Ps.i)(Ms)
    }
  },
  43036: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => ps
    });
    var Ps = qs(25),
      as = qs(2402),
      Ys = qs(39474),
      bs = qs(28),
      gs = qs(1985),
      vs = qs(42757),
      Fs = qs(39561),
      zs = qs(10691),
      Xs = qs(2348),
      ds = qs(36),
      os = qs(42985),
      Bs = qs(2355),
      Os = qs(8226),
      is = qs(4394);
    const Ds = [...Object.values(Bs.h).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      ts = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      Gs = {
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
    class Zs {
      constructor(ss) {
        this.source = ss, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.fb = new Uint8Array(Os.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.buttonsDownWhileTyping = 0, this.pointersDown = new Map, this.keyTable = null, ss.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(ss) {
        return Qs(this.keyListeners, ss)
      }
      onUnboundKey(ss) {
        return this.onKey(((Ms, qs, Ps, as, Ys, bs) => {
          qs && as && !Ps && ss(Ms, bs)
        }))
      }
      onActions(ss) {
        return Qs(this.actionsListeners, ss)
      }
      onPointerLock(ss) {
        return Qs(this.pointerLockListeners, ss)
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
        for (const [Ms, qs] of this.pointersDown) {
          if (ss - qs < is.f) return !0;
          this.pointersDown.delete(Ms)
        }
        return !1
      }
      listen(ss, Ms) {
        this.typingTarget = Ms.activeElement, this.typing = this.source.isTyping(Ms.activeElement), this.pointerLocked = null !== Ms.pointerLockElement;
        const qs = {
          capture: !0,
          passive: !0
        };
        ss.addEventListener("keydown", (ss => {
          this.updateTyping(Us(ss)), ss.isComposing || this.typing || this.keyDown(ss.code, ss.altKey || ss.ctrlKey || ss.metaKey)
        }), qs), ss.addEventListener("keyup", (ss => {
          this.typing || ("MetaLeft" === ss.code || "MetaRight" === ss.code ? this.releaseAll() : this.keyUp((0, Os.d)(ss.code)))
        }), qs);
        const Ps = ss => {
          "pointerdown" === ss.type ? this.pointersDown.set(ss.pointerId, this.source.now()) : "pointerup" === ss.type && this.pointersDown.delete(ss.pointerId), "mouse" === ss.pointerType && ss.isTrusted && (this.typing && this.updateTyping(this.typingTarget), this.setMouseButtons(ss.buttons, ss.altKey || ss.ctrlKey || ss.metaKey))
        };
        ss.addEventListener("pointerdown", Ps, qs), ss.addEventListener("pointermove", Ps, qs), ss.addEventListener("pointerup", Ps, qs), ss.addEventListener("pointercancel", (ss => {
          this.pointersDown.delete(ss.pointerId)
        }), qs), ss.addEventListener("focusin", (ss => {
          this.updateTyping(Us(ss))
        }), qs), ss.addEventListener("focusout", (ss => {
          this.updateTyping(ss.relatedTarget)
        }), qs), ss.addEventListener("blur", (Ms => {
          Ms.target === ss && this.releaseAll()
        }), qs), Ms.addEventListener("visibilitychange", (() => {
          Ms.hidden && this.releaseAll()
        })), Ms.addEventListener("pointerlockchange", (() => {
          const ss = null !== Ms.pointerLockElement;
          if (ss !== this.pointerLocked) {
            this.pointerLocked = ss;
            const Ms = this.source.now();
            for (const qs of this.pointerLockListeners) qs(ss, Ms)
          }
        }))
      }
      keyDown(ss, Ms) {
        const qs = (0, Os.d)(ss);
        if (0 !== this.fb[qs]) return;
        const Ps = this.source.isInPlay(),
          as = Ps ? this.getKeyTable() : null,
          Ys = null === as || Ms || 1 === as.bound[qs],
          bs = null !== as && 0 !== as.actionBits[qs];
        this.fb[qs] = 1 + (Ys ? 1 : 0) + (Ps ? 2 : 0) + (bs ? 4 : 0), this.heldCount++, this.emit(qs, !0, Ys, Ps, bs), bs && this.updateActionBits()
      }
      keyUp(ss) {
        this.release(ss) && this.updateActionBits()
      }
      setMouseButtons(ss, Ms) {
        const qs = this.typing ? 0 : this.buttonsDownWhileTyping & ss;
        this.buttonsDownWhileTyping &= this.typing ? ss : 0;
        const Ps = ss ^ this.mouseButtons | qs;
        if (0 !== Ps) {
          this.mouseButtons = ss;
          for (const [qs, as] of ts) 0 !== (Ps & qs) && (0 === (ss & qs) ? this.keyUp((0, Os.d)(as)) : this.typing ? this.buttonsDownWhileTyping |= qs : this.source.isInPlay() && this.keyDown(as, Ms))
        }
      }
      releaseAll() {
        this.pointersDown.clear();
        let ss = !1;
        for (let Ms = 0; this.heldCount > 0 && Ms < this.fb.length; Ms++) ss = this.release(Ms) || ss;
        this.mouseButtons = 0, this.buttonsDownWhileTyping = 0, ss && this.updateActionBits()
      }
      release(ss) {
        const Ms = this.fb[ss];
        if (0 === Ms) return !1;
        this.fb[ss] = 0, this.heldCount--;
        const qs = 0 !== (Ms - 1 & 2);
        return this.emit(ss, !1, 0 !== (Ms - 1 & 1), qs, 0 !== (Ms - 1 & 4)), qs
      }
      updateActionBits() {
        let ss = 0;
        if (this.heldCount > 0) {
          const Ms = this.getKeyTable().actionBits;
          for (let qs = 0; qs < this.fb.length; qs++) {
            const Ps = this.fb[qs];
            0 !== Ps && 0 !== (Ps - 1 & 2) && (ss |= Ms[qs])
          }
        }
        if (ss === this.actionBits) return;
        this.actionBits = ss;
        const Ms = this.source.now();
        for (const qs of this.actionsListeners) qs(ss, Ms)
      }
      getKeyTable() {
        return this.keyTable ??= function(ss, Ms) {
          const qs = new Uint8Array(Os.c.length),
            Ps = new Uint16Array(Os.c.length);
          qs[0] = 1;
          for (const as of Ds) qs[(0, Os.d)(as)] = 1;
          for (const [as, Ys] of Object.entries(ss)) {
            if (Ms.has(as)) continue;
            const ss = Gs[as],
              bs = void 0 === ss ? 0 : (0, Os.i)(ss);
            for (const Ms of Ys) {
              const ss = (0, Os.d)(Ms);
              qs[ss] = 1, 0 !== ss && (Ps[ss] |= bs)
            }
          }
          return {
            bound: qs,
            actionBits: Ps
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(ss) {
        this.typingTarget = ss, this.setTyping(this.source.isTyping(ss))
      }
      setTyping(ss) {
        ss && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = ss
      }
      emit(ss, Ms, qs, Ps, as) {
        const Ys = Os.c[ss],
          bs = this.source.now();
        for (const gs of this.keyListeners) gs(Ys, Ms, qs, Ps, as, bs)
      }
    }

    function Us(ss) {
      var Ms;
      return null !== (Ms = ss.composedPath()[0]) && void 0 !== Ms ? Ms : ss.target
    }

    function Qs(ss, Ms) {
      return ss.push(Ms), () => {
        const qs = ss.indexOf(Ms); - 1 !== qs && ss.splice(qs, 1)
      }
    }
    const Ws = "replayInput",
      Es = new Set([...Xs.E, ...Xs.p].filter((ss => "replayViewerOpen" !== ss && "toggleFreeCam" !== ss)));
    let cs = null;

    function Ss() {
      var ss;
      return (null !== (ss = as.d.get("customButtons")) && void 0 !== ss ? ss : []).filter(zs.f).map((ss => ss.keycode))
    }

    function ps() {
      return null === cs && "0" !== String(ds.h.getItem(Ws)) && (cs = new Zs({
        isInPlay: () => "inGame" === Ps.d.get("gameState") && !(0, gs.p)() && !(0, Ys.e)(),
        isTyping: Fs.b,
        getBindings: () => ({
          ...Xs.z,
          customButtons: Ss(),
          pageKeys: (0, vs.g)()
        }),
        ignoredActions: Es,
        onBindingsChanged: ss => {
          bs.l.subscribe("customBindingsChanged", ss), as.d.subscribe("customButtons", ss), as.d.subscribeReset(ss), (0, vs.j)(ss)
        },
        now: os.c
      }), cs.listen(window, document)), cs
    }
  },
  42757: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => gs,
      j: () => vs
    });
    const Ps = new Map,
      as = [];

    function Ys() {
      for (const ss of as) ss()
    }

    function bs(ss) {
      var Ms;
      return Ps.set(ss, (null !== (Ms = Ps.get(ss)) && void 0 !== Ms ? Ms : 0) + 1), Ys(), () => {
        const Ms = Ps.get(ss) - 1;
        0 === Ms ? Ps.delete(ss) : Ps.set(ss, Ms), Ys()
      }
    }

    function gs() {
      return [...Ps.keys()]
    }

    function vs(ss) {
      as.push(ss)
    }
  },
  8214: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps,
      g: () => Ys,
      h: () => as,
      j: () => bs,
      l: () => vs,
      m: () => gs
    });
    const Ps = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      as = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Ys = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      bs = 3;

    function gs(ss) {
      return void 0 === ss ? -1 : as.indexOf(ss)
    }

    function vs(ss, Ms) {
      return gs(Ms) > gs(ss) ? Ms : ss
    }
  },
  8226: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      d: () => Ys,
      g: () => gs,
      i: () => Fs
    });
    const Ps = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ss => `Key${ss}`)), ...Array.from({
        length: 10
      }, ((ss, Ms) => `Digit${Ms}`)), ...Array.from({
        length: 12
      }, ((ss, Ms) => `F${Ms+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ss, Ms) => `Numpad${Ms}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      as = new Map(Ps.map(((ss, Ms) => [ss, Ms])));

    function Ys(ss) {
      var Ms;
      return null !== (Ms = as.get(ss)) && void 0 !== Ms ? Ms : 0
    }
    const bs = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function gs(ss) {
      return /^Key[A-Z]$/.test(ss) ? "letter" : /^(Digit|Numpad)\d$/.test(ss) ? "digit" : bs.has(ss) ? "symbol" : null
    }
    const vs = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Fs(ss) {
      return 1 << vs.indexOf(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);