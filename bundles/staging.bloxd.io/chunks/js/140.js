export const id = 140;
export const ids = [140];
export const modules = {
  10183: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      d: () => Ee
    });
    var Be = Pe(2341);
    const fe = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Ee = ee => "string" === typeof ee.icon && "" !== ee.icon && "string" === typeof ee.keycode && fe.test(ee.keycode),
      Ne = ee => "Space" === ee ? "_" : Be.k[ee]
  },
  39017: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      d: () => Ee
    });
    let Be = !1;

    function fe() {
      return Be
    }

    function Ee(ee) {
      return Be !== ee && (Be = ee, !0)
    }
  },
  42537: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be
    });
    class Be {
      constructor(ee) {
        this.events = ee, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ee, Me) {
        if (null === ee) return this.recent.length = 0, void this.endEpisode(Me);
        if (this.sampleSum += ee, this.sampleCount++, this.recent.push(ee), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ee), this.episode.sum += ee, this.episode.count++), this.recent.length < 5) return;
        const Pe = function(ee) {
          let Me = 0;
          for (const Pe of ee) Me += Pe;
          return Me / ee.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Pe : Math.min(this.minWindowAvg, Pe), null === this.episode && Pe < 20 ? (this.episode = {
          startedAtMs: Me - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Pe,
          count: 5
        }, this.events.onEpisodeStarted(Pe)) : null !== this.episode && Pe >= 25 && this.endEpisode(Me)
      }
      endEpisode(ee) {
        if (null === this.episode) return;
        const {
          startedAtMs: Me,
          minFps: Pe,
          sum: Be,
          count: fe
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Me,
          durationMs: ee - Me,
          minFps: Ee(Pe),
          avgFps: Ee(Be / fe)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: fe(this.minWindowAvg),
          fps_avg_bucket: fe(this.sampleSum / this.sampleCount)
        }
      }
    }

    function fe(ee) {
      return ee < 15 ? "<15" : ee < 30 ? "15-30" : ee < 50 ? "30-50" : "50+"
    }

    function Ee(ee) {
      return Math.round(10 * ee) / 10
    }
  },
  42515: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(1480);

    function fe(ee) {
      if ("error" === ee.type) {
        const {
          error: Me,
          filename: Pe
        } = ee;
        return Me instanceof Error && (Pe.startsWith(window.location.origin) || Pe.startsWith("wasm://"))
      }
      const Me = ee.reason;
      if (Me instanceof Error) {
        var Pe;
        const ee = `${Me.name}: ${Me.message}`;
        return !(0, Be.o)(null !== (Pe = Me.stack) && void 0 !== Pe ? Pe : "") && !(0, Be.i)(ee) && !(0, Be.k)(ee)
      }
      return "string" === typeof Me && !(0, Be.i)(Me)
    }
  },
  42522: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ne
    });
    var Be = Pe(24),
      fe = Pe(2293),
      Ee = Pe(39017),
      Ne = Pe(26),
      Qe = Pe(1901),
      Fe = Pe(42217),
      ge = Pe(10183),
      Ue = Pe(2034),
      Ke = Pe(2329),
      ke = Pe(36),
      ie = Pe(42466),
      de = Pe(2333),
      me = Pe(7694);
    const Oe = [...Object.values(de.h).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Re = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      ue = {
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
    class Ze {
      constructor(ee) {
        this.source = ee, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.Gg = new Uint8Array(me.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, ee.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(ee) {
        return re(this.keyListeners, ee)
      }
      onUnboundKey(ee) {
        return this.onKey(((Me, Pe, Be, fe, Ee, Ne) => {
          Pe && fe && !Be && ee(Me, Ne)
        }))
      }
      onActions(ee) {
        return re(this.actionsListeners, ee)
      }
      onPointerLock(ee) {
        return re(this.pointerLockListeners, ee)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      listen(ee, Me) {
        this.typing = this.source.isTyping(Me.activeElement), this.pointerLocked = null !== Me.pointerLockElement;
        const Pe = {
          capture: !0,
          passive: !0
        };
        ee.addEventListener("keydown", (ee => {
          this.setTyping(this.source.isTyping(Se(ee))), ee.isComposing || this.typing || this.keyDown(ee.code, ee.altKey || ee.ctrlKey || ee.metaKey)
        }), Pe), ee.addEventListener("keyup", (ee => {
          this.typing || ("MetaLeft" === ee.code || "MetaRight" === ee.code ? this.releaseAll() : this.keyUp((0, me.e)(ee.code)))
        }), Pe);
        const Be = ee => {
          "mouse" === ee.pointerType && ee.isTrusted && this.setMouseButtons(ee.buttons, ee.altKey || ee.ctrlKey || ee.metaKey)
        };
        ee.addEventListener("pointerdown", Be, Pe), ee.addEventListener("pointermove", Be, Pe), ee.addEventListener("pointerup", Be, Pe), ee.addEventListener("focusin", (ee => {
          this.setTyping(this.source.isTyping(Se(ee)))
        }), Pe), ee.addEventListener("focusout", (ee => {
          this.setTyping(this.source.isTyping(ee.relatedTarget))
        }), Pe), ee.addEventListener("blur", (Me => {
          Me.target === ee && this.releaseAll()
        }), Pe), Me.addEventListener("visibilitychange", (() => {
          Me.hidden && this.releaseAll()
        })), Me.addEventListener("pointerlockchange", (() => {
          const ee = null !== Me.pointerLockElement;
          if (ee !== this.pointerLocked) {
            this.pointerLocked = ee;
            const Me = this.source.now();
            for (const Pe of this.pointerLockListeners) Pe(ee, Me)
          }
        }))
      }
      keyDown(ee, Me) {
        const Pe = (0, me.e)(ee);
        if (0 !== this.Gg[Pe]) return;
        const Be = this.source.isInPlay(),
          fe = Be ? this.getKeyTable() : null,
          Ee = null === fe || Me || 1 === fe.bound[Pe],
          Ne = null !== fe && 0 !== fe.actionBits[Pe];
        this.Gg[Pe] = 1 + (Ee ? 1 : 0) + (Be ? 2 : 0) + (Ne ? 4 : 0), this.heldCount++, this.emit(Pe, !0, Ee, Be, Ne), Ne && this.updateActionBits()
      }
      keyUp(ee) {
        this.release(ee) && this.updateActionBits()
      }
      setMouseButtons(ee, Me) {
        const Pe = ee ^ this.mouseButtons;
        if (0 !== Pe) {
          this.mouseButtons = ee;
          for (const [Be, fe] of Re) 0 !== (Pe & Be) && (0 === (ee & Be) ? this.keyUp((0, me.e)(fe)) : !this.typing && this.source.isInPlay() && this.keyDown(fe, Me))
        }
      }
      releaseAll() {
        let ee = !1;
        for (let Me = 0; this.heldCount > 0 && Me < this.Gg.length; Me++) ee = this.release(Me) || ee;
        this.mouseButtons = 0, ee && this.updateActionBits()
      }
      release(ee) {
        const Me = this.Gg[ee];
        if (0 === Me) return !1;
        this.Gg[ee] = 0, this.heldCount--;
        const Pe = 0 !== (Me - 1 & 2);
        return this.emit(ee, !1, 0 !== (Me - 1 & 1), Pe, 0 !== (Me - 1 & 4)), Pe
      }
      updateActionBits() {
        let ee = 0;
        if (this.heldCount > 0) {
          const Me = this.getKeyTable().actionBits;
          for (let Pe = 0; Pe < this.Gg.length; Pe++) {
            const Be = this.Gg[Pe];
            0 !== Be && 0 !== (Be - 1 & 2) && (ee |= Me[Pe])
          }
        }
        if (ee === this.actionBits) return;
        this.actionBits = ee;
        const Me = this.source.now();
        for (const Pe of this.actionsListeners) Pe(ee, Me)
      }
      getKeyTable() {
        return this.keyTable ??= function(ee, Me) {
          const Pe = new Uint8Array(me.c.length),
            Be = new Uint16Array(me.c.length);
          Pe[0] = 1;
          for (const fe of Oe) Pe[(0, me.e)(fe)] = 1;
          for (const [fe, Ee] of Object.entries(ee)) {
            if (Me.has(fe)) continue;
            const ee = ue[fe],
              Ne = void 0 === ee ? 0 : (0, me.j)(ee);
            for (const Me of Ee) {
              const ee = (0, me.e)(Me);
              Pe[ee] = 1, 0 !== ee && (Be[ee] |= Ne)
            }
          }
          return {
            bound: Pe,
            actionBits: Be
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      setTyping(ee) {
        ee && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = ee
      }
      emit(ee, Me, Pe, Be, fe) {
        const Ee = me.c[ee],
          Ne = this.source.now();
        for (const Qe of this.keyListeners) Qe(Ee, Me, Pe, Be, fe, Ne)
      }
    }

    function Se(ee) {
      var Me;
      return null !== (Me = ee.composedPath()[0]) && void 0 !== Me ? Me : ee.target
    }

    function re(ee, Me) {
      return ee.push(Me), () => {
        const Pe = ee.indexOf(Me); - 1 !== Pe && ee.splice(Pe, 1)
      }
    }
    const Ie = "replayInput",
      De = new Set([...Ke.B, ...Ke.j].filter((ee => "replayViewerOpen" !== ee && "toggleFreeCam" !== ee)));
    let be = null;

    function ve() {
      var ee;
      return (null !== (ee = fe.e.get("customButtons")) && void 0 !== ee ? ee : []).filter(ge.d).map((ee => ee.keycode))
    }

    function ne() {
      return null === be && "0" !== String(ke.k.getItem(Ie)) && (be = new Ze({
        isInPlay: () => "inGame" === Be.d.get("gameState") && !(0, Qe.s)() && !(0, Ee.c)(),
        isTyping: Ue.isTextEntry,
        getBindings: () => ({
          ...Ke.s,
          customButtons: ve(),
          pageKeys: (0, Fe.h)()
        }),
        ignoredActions: De,
        onBindingsChanged: ee => {
          Ne.i.subscribe("customBindingsChanged", ee), fe.e.subscribe("customButtons", ee), fe.e.subscribeReset(ee), (0, Fe.l)(ee)
        },
        now: ie.b
      }), be.listen(window, document)), be
    }
  },
  42217: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      h: () => Qe,
      l: () => Fe
    });
    const Be = new Map,
      fe = [];

    function Ee() {
      for (const ee of fe) ee()
    }

    function Ne(ee) {
      var Me;
      return Be.set(ee, (null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : 0) + 1), Ee(), () => {
        const Me = Be.get(ee) - 1;
        0 === Me ? Be.delete(ee) : Be.set(ee, Me), Ee()
      }
    }

    function Qe() {
      return [...Be.keys()]
    }

    function Fe(ee) {
      fe.push(ee)
    }
  },
  7688: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be,
      e: () => Ee,
      i: () => fe,
      l: () => Ne,
      m: () => Fe,
      p: () => Qe
    });
    const Be = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      fe = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Ee = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Ne = 3;

    function Qe(ee) {
      return void 0 === ee ? -1 : fe.indexOf(ee)
    }

    function Fe(ee, Me) {
      return Qe(Me) > Qe(ee) ? Me : ee
    }
  },
  7694: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be,
      e: () => Ee,
      f: () => Qe,
      j: () => ge
    });
    const Be = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ee => `Key${ee}`)), ...Array.from({
        length: 10
      }, ((ee, Me) => `Digit${Me}`)), ...Array.from({
        length: 12
      }, ((ee, Me) => `F${Me+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ee, Me) => `Numpad${Me}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      fe = new Map(Be.map(((ee, Me) => [ee, Me])));

    function Ee(ee) {
      var Me;
      return null !== (Me = fe.get(ee)) && void 0 !== Me ? Me : 0
    }
    const Ne = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Qe(ee) {
      return /^Key[A-Z]$/.test(ee) ? "letter" : /^(Digit|Numpad)\d$/.test(ee) ? "digit" : Ne.has(ee) ? "symbol" : null
    }
    const Fe = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function ge(ee) {
      return 1 << Fe.indexOf(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);