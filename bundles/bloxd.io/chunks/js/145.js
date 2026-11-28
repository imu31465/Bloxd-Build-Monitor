export const id = 145;
export const ids = [145];
export const modules = {
  9901: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      f: () => Kt
    });
    var dt = bt(2123);
    const qt = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Kt = tt => "string" === typeof tt.icon && "" !== tt.icon && "string" === typeof tt.keycode && qt.test(tt.keycode),
      Wt = tt => "Space" === tt ? "_" : dt.j[tt]
  },
  38003: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      g: () => Kt
    });
    let dt = !1;

    function qt() {
      return dt
    }

    function Kt(tt) {
      return dt !== tt && (dt = tt, !0)
    }
  },
  41335: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      constructor(tt) {
        this.events = tt, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(tt, jt) {
        if (null === tt) return this.recent.length = 0, void this.endEpisode(jt);
        if (this.sampleSum += tt, this.sampleCount++, this.recent.push(tt), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, tt), this.episode.sum += tt, this.episode.count++), this.recent.length < 5) return;
        const bt = function(tt) {
          let jt = 0;
          for (const bt of tt) jt += bt;
          return jt / tt.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? bt : Math.min(this.minWindowAvg, bt), null === this.episode && bt < 20 ? (this.episode = {
          startedAtMs: jt - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * bt,
          count: 5
        }, this.events.onEpisodeStarted(bt)) : null !== this.episode && bt >= 25 && this.endEpisode(jt)
      }
      endEpisode(tt) {
        if (null === this.episode) return;
        const {
          startedAtMs: jt,
          minFps: bt,
          sum: dt,
          count: qt
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: jt,
          durationMs: tt - jt,
          minFps: Kt(bt),
          avgFps: Kt(dt / qt)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: qt(this.minWindowAvg),
          fps_avg_bucket: qt(this.sampleSum / this.sampleCount)
        }
      }
    }

    function qt(tt) {
      return tt < 15 ? "<15" : tt < 30 ? "15-30" : tt < 50 ? "30-50" : "50+"
    }

    function Kt(tt) {
      return Math.round(10 * tt) / 10
    }
  },
  41314: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(1351);

    function qt(tt) {
      if ("error" === tt.type) {
        const {
          error: jt,
          filename: bt
        } = tt;
        return jt instanceof Error && (bt.startsWith(window.location.origin) || bt.startsWith("wasm://"))
      }
      const jt = tt.reason;
      if (jt instanceof Error) {
        var bt;
        const tt = `${jt.name}: ${jt.message}`;
        return !(0, dt.r)(null !== (bt = jt.stack) && void 0 !== bt ? bt : "") && !(0, dt.m)(tt) && !(0, dt.q)(tt)
      }
      return "string" === typeof jt && !(0, dt.m)(jt)
    }
  },
  41323: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ot
    });
    var dt = bt(16),
      qt = bt(2085),
      Kt = bt(38003),
      Wt = bt(19),
      Dt = bt(1745),
      Qt = bt(41051),
      Ct = bt(9901),
      Jt = bt(1880),
      Vt = bt(2116),
      pt = bt(27),
      It = bt(41291),
      Tt = bt(2121),
      nt = bt(7460);
    const ot = [...Object.values(Tt.g).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      rt = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      it = {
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
    class Rt {
      constructor(tt) {
        this.source = tt, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.ED = new Uint8Array(nt.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, tt.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(tt) {
        return lt(this.keyListeners, tt)
      }
      onUnboundKey(tt) {
        return this.onKey(((jt, bt, dt, qt, Kt, Wt) => {
          bt && qt && !dt && tt(jt, Wt)
        }))
      }
      onActions(tt) {
        return lt(this.actionsListeners, tt)
      }
      onPointerLock(tt) {
        return lt(this.pointerLockListeners, tt)
      }
      getActionBits() {
        return this.actionBits
      }
      listen(tt, jt) {
        this.typing = this.source.isTyping(jt.activeElement), this.pointerLocked = null !== jt.pointerLockElement;
        const bt = {
          capture: !0,
          passive: !0
        };
        tt.addEventListener("keydown", (tt => {
          this.setTyping(this.source.isTyping(zt(tt))), tt.isComposing || this.typing || this.keyDown(tt.code, tt.altKey || tt.ctrlKey || tt.metaKey)
        }), bt), tt.addEventListener("keyup", (tt => {
          this.typing || ("MetaLeft" === tt.code || "MetaRight" === tt.code ? this.releaseAll() : this.keyUp((0, nt.h)(tt.code)))
        }), bt);
        const dt = tt => {
          "mouse" === tt.pointerType && tt.isTrusted && this.setMouseButtons(tt.buttons, tt.altKey || tt.ctrlKey || tt.metaKey)
        };
        tt.addEventListener("pointerdown", dt, bt), tt.addEventListener("pointermove", dt, bt), tt.addEventListener("pointerup", dt, bt), tt.addEventListener("focusin", (tt => {
          this.setTyping(this.source.isTyping(zt(tt)))
        }), bt), tt.addEventListener("focusout", (tt => {
          this.setTyping(this.source.isTyping(tt.relatedTarget))
        }), bt), tt.addEventListener("blur", (jt => {
          jt.target === tt && this.releaseAll()
        }), bt), jt.addEventListener("visibilitychange", (() => {
          jt.hidden && this.releaseAll()
        })), jt.addEventListener("pointerlockchange", (() => {
          const tt = null !== jt.pointerLockElement;
          if (tt !== this.pointerLocked) {
            this.pointerLocked = tt;
            const jt = this.source.now();
            for (const bt of this.pointerLockListeners) bt(tt, jt)
          }
        }))
      }
      keyDown(tt, jt) {
        const bt = (0, nt.h)(tt);
        if (0 !== this.ED[bt]) return;
        const dt = this.source.isInPlay(),
          qt = dt ? this.getKeyTable() : null,
          Kt = null === qt || jt || 1 === qt.bound[bt],
          Wt = null !== qt && 0 !== qt.actionBits[bt];
        this.ED[bt] = 1 + (Kt ? 1 : 0) + (dt ? 2 : 0) + (Wt ? 4 : 0), this.heldCount++, this.emit(bt, !0, Kt, dt, Wt), Wt && this.updateActionBits()
      }
      keyUp(tt) {
        this.release(tt) && this.updateActionBits()
      }
      setMouseButtons(tt, jt) {
        const bt = tt ^ this.mouseButtons;
        if (0 !== bt) {
          this.mouseButtons = tt;
          for (const [dt, qt] of rt) 0 !== (bt & dt) && (0 === (tt & dt) ? this.keyUp((0, nt.h)(qt)) : !this.typing && this.source.isInPlay() && this.keyDown(qt, jt))
        }
      }
      releaseAll() {
        let tt = !1;
        for (let jt = 0; this.heldCount > 0 && jt < this.ED.length; jt++) tt = this.release(jt) || tt;
        this.mouseButtons = 0, tt && this.updateActionBits()
      }
      release(tt) {
        const jt = this.ED[tt];
        if (0 === jt) return !1;
        this.ED[tt] = 0, this.heldCount--;
        const bt = 0 !== (jt - 1 & 2);
        return this.emit(tt, !1, 0 !== (jt - 1 & 1), bt, 0 !== (jt - 1 & 4)), bt
      }
      updateActionBits() {
        let tt = 0;
        if (this.heldCount > 0) {
          const jt = this.getKeyTable().actionBits;
          for (let bt = 0; bt < this.ED.length; bt++) {
            const dt = this.ED[bt];
            0 !== dt && 0 !== (dt - 1 & 2) && (tt |= jt[bt])
          }
        }
        if (tt === this.actionBits) return;
        this.actionBits = tt;
        const jt = this.source.now();
        for (const bt of this.actionsListeners) bt(tt, jt)
      }
      getKeyTable() {
        return this.keyTable ??= function(tt, jt) {
          const bt = new Uint8Array(nt.d.length),
            dt = new Uint16Array(nt.d.length);
          bt[0] = 1;
          for (const qt of ot) bt[(0, nt.h)(qt)] = 1;
          for (const [qt, Kt] of Object.entries(tt)) {
            if (jt.has(qt)) continue;
            const tt = it[qt],
              Wt = void 0 === tt ? 0 : (0, nt.l)(tt);
            for (const jt of Kt) {
              const tt = (0, nt.h)(jt);
              bt[tt] = 1, 0 !== tt && (dt[tt] |= Wt)
            }
          }
          return {
            bound: bt,
            actionBits: dt
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      setTyping(tt) {
        tt && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = tt
      }
      emit(tt, jt, bt, dt, qt) {
        const Kt = nt.d[tt],
          Wt = this.source.now();
        for (const Dt of this.keyListeners) Dt(Kt, jt, bt, dt, qt, Wt)
      }
    }

    function zt(tt) {
      var jt;
      return null !== (jt = tt.composedPath()[0]) && void 0 !== jt ? jt : tt.target
    }

    function lt(tt, jt) {
      return tt.push(jt), () => {
        const bt = tt.indexOf(jt); - 1 !== bt && tt.splice(bt, 1)
      }
    }
    const Bt = "replayInput",
      Yt = new Set([...Vt.G, ...Vt.o].filter((tt => "replayViewerOpen" !== tt && "toggleFreeCam" !== tt)));
    let Nt = null;

    function vt() {
      var tt;
      return (null !== (tt = qt.e.get("customButtons")) && void 0 !== tt ? tt : []).filter(Ct.f).map((tt => tt.keycode))
    }

    function Ot() {
      return null === Nt && "0" !== String(pt.f.getItem(Bt)) && (Nt = new Rt({
        isInPlay: () => "inGame" === dt.e.get("gameState") && !(0, Dt.u)() && !(0, Kt.d)(),
        isTyping: Jt.isTextEntry,
        getBindings: () => ({
          ...Vt.y,
          customButtons: vt(),
          pageKeys: (0, Qt.e)()
        }),
        ignoredActions: Yt,
        onBindingsChanged: tt => {
          Wt.k.subscribe("customBindingsChanged", tt), qt.e.subscribe("customButtons", tt), qt.e.subscribeReset(tt), (0, Qt.g)(tt)
        },
        now: It.d
      }), Nt.listen(window, document)), Nt
    }
  },
  41051: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      e: () => Dt,
      g: () => Qt
    });
    const dt = new Map,
      qt = [];

    function Kt() {
      for (const tt of qt) tt()
    }

    function Wt(tt) {
      var jt;
      return dt.set(tt, (null !== (jt = dt.get(tt)) && void 0 !== jt ? jt : 0) + 1), Kt(), () => {
        const jt = dt.get(tt) - 1;
        0 === jt ? dt.delete(tt) : dt.set(tt, jt), Kt()
      }
    }

    function Dt() {
      return [...dt.keys()]
    }

    function Qt(tt) {
      qt.push(tt)
    }
  },
  7450: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt,
      g: () => Kt,
      k: () => qt,
      o: () => Wt,
      s: () => Qt,
      u: () => Dt
    });
    const dt = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      qt = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Kt = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Wt = 3;

    function Dt(tt) {
      return void 0 === tt ? -1 : qt.indexOf(tt)
    }

    function Qt(tt, jt) {
      return Dt(jt) > Dt(tt) ? jt : tt
    }
  },
  7460: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      h: () => Kt,
      k: () => Dt,
      l: () => Ct
    });
    const dt = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((tt => `Key${tt}`)), ...Array.from({
        length: 10
      }, ((tt, jt) => `Digit${jt}`)), ...Array.from({
        length: 12
      }, ((tt, jt) => `F${jt+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((tt, jt) => `Numpad${jt}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      qt = new Map(dt.map(((tt, jt) => [tt, jt])));

    function Kt(tt) {
      var jt;
      return null !== (jt = qt.get(tt)) && void 0 !== jt ? jt : 0
    }
    const Wt = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Dt(tt) {
      return /^Key[A-Z]$/.test(tt) ? "letter" : /^(Digit|Numpad)\d$/.test(tt) ? "digit" : Wt.has(tt) ? "symbol" : null
    }
    const Qt = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Ct(tt) {
      return 1 << Qt.indexOf(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);