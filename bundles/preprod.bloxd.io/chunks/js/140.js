export const id = 140;
export const ids = [140];
export const modules = {
  10285: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      e: () => vF
    });
    var HF = pF(2281);
    const oF = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      vF = FF => "string" === typeof FF.icon && "" !== FF.icon && "string" === typeof FF.keycode && oF.test(FF.keycode),
      WF = FF => "Space" === FF ? "_" : HF.l[FF]
  },
  38874: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      e: () => vF
    });
    let HF = !1;

    function oF() {
      return HF
    }

    function vF(FF) {
      return HF !== FF && (HF = FF, !0)
    }
  },
  42334: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    class HF {
      constructor(FF) {
        this.events = FF, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(FF, jF) {
        if (null === FF) return this.recent.length = 0, void this.endEpisode(jF);
        if (this.sampleSum += FF, this.sampleCount++, this.recent.push(FF), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, FF), this.episode.sum += FF, this.episode.count++), this.recent.length < 5) return;
        const pF = function(FF) {
          let jF = 0;
          for (const pF of FF) jF += pF;
          return jF / FF.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? pF : Math.min(this.minWindowAvg, pF), null === this.episode && pF < 20 ? (this.episode = {
          startedAtMs: jF - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * pF,
          count: 5
        }, this.events.onEpisodeStarted(pF)) : null !== this.episode && pF >= 25 && this.endEpisode(jF)
      }
      endEpisode(FF) {
        if (null === this.episode) return;
        const {
          startedAtMs: jF,
          minFps: pF,
          sum: HF,
          count: oF
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: jF,
          durationMs: FF - jF,
          minFps: vF(pF),
          avgFps: vF(HF / oF)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: oF(this.minWindowAvg),
          fps_avg_bucket: oF(this.sampleSum / this.sampleCount)
        }
      }
    }

    function oF(FF) {
      return FF < 15 ? "<15" : FF < 30 ? "15-30" : FF < 50 ? "30-50" : "50+"
    }

    function vF(FF) {
      return Math.round(10 * FF) / 10
    }
  },
  42316: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(1453);

    function oF(FF) {
      if ("error" === FF.type) {
        const {
          error: jF,
          filename: pF
        } = FF;
        return jF instanceof Error && (pF.startsWith(window.location.origin) || pF.startsWith("wasm://"))
      }
      const jF = FF.reason;
      if (jF instanceof Error) {
        var pF;
        const FF = `${jF.name}: ${jF.message}`;
        return !(0, HF.l)(null !== (pF = jF.stack) && void 0 !== pF ? pF : "") && !(0, HF.g)(FF) && !(0, HF.k)(FF)
      }
      return "string" === typeof jF && !(0, HF.g)(jF)
    }
  },
  42322: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => QF
    });
    var HF = pF(20),
      oF = pF(2247),
      vF = pF(38874),
      WF = pF(23),
      tF = pF(1866),
      KF = pF(42037),
      zF = pF(10285),
      CF = pF(2007),
      qF = pF(2273),
      gF = pF(29),
      iF = pF(42271),
      lF = pF(2279),
      sF = pF(7829);
    const ZF = [...Object.values(lF.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      yF = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      JF = {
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
    class RF {
      constructor(FF) {
        this.source = FF, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.dz = new Uint8Array(sF.e.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, FF.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(FF) {
        return hF(this.keyListeners, FF)
      }
      onUnboundKey(FF) {
        return this.onKey(((jF, pF, HF, oF, vF, WF) => {
          pF && oF && !HF && FF(jF, WF)
        }))
      }
      onActions(FF) {
        return hF(this.actionsListeners, FF)
      }
      onPointerLock(FF) {
        return hF(this.pointerLockListeners, FF)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      listen(FF, jF) {
        this.typing = this.source.isTyping(jF.activeElement), this.pointerLocked = null !== jF.pointerLockElement;
        const pF = {
          capture: !0,
          passive: !0
        };
        FF.addEventListener("keydown", (FF => {
          this.setTyping(this.source.isTyping(DF(FF))), FF.isComposing || this.typing || this.keyDown(FF.code, FF.altKey || FF.ctrlKey || FF.metaKey)
        }), pF), FF.addEventListener("keyup", (FF => {
          this.typing || ("MetaLeft" === FF.code || "MetaRight" === FF.code ? this.releaseAll() : this.keyUp((0, sF.h)(FF.code)))
        }), pF);
        const HF = FF => {
          "mouse" === FF.pointerType && FF.isTrusted && this.setMouseButtons(FF.buttons, FF.altKey || FF.ctrlKey || FF.metaKey)
        };
        FF.addEventListener("pointerdown", HF, pF), FF.addEventListener("pointermove", HF, pF), FF.addEventListener("pointerup", HF, pF), FF.addEventListener("focusin", (FF => {
          this.setTyping(this.source.isTyping(DF(FF)))
        }), pF), FF.addEventListener("focusout", (FF => {
          this.setTyping(this.source.isTyping(FF.relatedTarget))
        }), pF), FF.addEventListener("blur", (jF => {
          jF.target === FF && this.releaseAll()
        }), pF), jF.addEventListener("visibilitychange", (() => {
          jF.hidden && this.releaseAll()
        })), jF.addEventListener("pointerlockchange", (() => {
          const FF = null !== jF.pointerLockElement;
          if (FF !== this.pointerLocked) {
            this.pointerLocked = FF;
            const jF = this.source.now();
            for (const pF of this.pointerLockListeners) pF(FF, jF)
          }
        }))
      }
      keyDown(FF, jF) {
        const pF = (0, sF.h)(FF);
        if (0 !== this.dz[pF]) return;
        const HF = this.source.isInPlay(),
          oF = HF ? this.getKeyTable() : null,
          vF = null === oF || jF || 1 === oF.bound[pF],
          WF = null !== oF && 0 !== oF.actionBits[pF];
        this.dz[pF] = 1 + (vF ? 1 : 0) + (HF ? 2 : 0) + (WF ? 4 : 0), this.heldCount++, this.emit(pF, !0, vF, HF, WF), WF && this.updateActionBits()
      }
      keyUp(FF) {
        this.release(FF) && this.updateActionBits()
      }
      setMouseButtons(FF, jF) {
        const pF = FF ^ this.mouseButtons;
        if (0 !== pF) {
          this.mouseButtons = FF;
          for (const [HF, oF] of yF) 0 !== (pF & HF) && (0 === (FF & HF) ? this.keyUp((0, sF.h)(oF)) : !this.typing && this.source.isInPlay() && this.keyDown(oF, jF))
        }
      }
      releaseAll() {
        let FF = !1;
        for (let jF = 0; this.heldCount > 0 && jF < this.dz.length; jF++) FF = this.release(jF) || FF;
        this.mouseButtons = 0, FF && this.updateActionBits()
      }
      release(FF) {
        const jF = this.dz[FF];
        if (0 === jF) return !1;
        this.dz[FF] = 0, this.heldCount--;
        const pF = 0 !== (jF - 1 & 2);
        return this.emit(FF, !1, 0 !== (jF - 1 & 1), pF, 0 !== (jF - 1 & 4)), pF
      }
      updateActionBits() {
        let FF = 0;
        if (this.heldCount > 0) {
          const jF = this.getKeyTable().actionBits;
          for (let pF = 0; pF < this.dz.length; pF++) {
            const HF = this.dz[pF];
            0 !== HF && 0 !== (HF - 1 & 2) && (FF |= jF[pF])
          }
        }
        if (FF === this.actionBits) return;
        this.actionBits = FF;
        const jF = this.source.now();
        for (const pF of this.actionsListeners) pF(FF, jF)
      }
      getKeyTable() {
        return this.keyTable ??= function(FF, jF) {
          const pF = new Uint8Array(sF.e.length),
            HF = new Uint16Array(sF.e.length);
          pF[0] = 1;
          for (const oF of ZF) pF[(0, sF.h)(oF)] = 1;
          for (const [oF, vF] of Object.entries(FF)) {
            if (jF.has(oF)) continue;
            const FF = JF[oF],
              WF = void 0 === FF ? 0 : (0, sF.l)(FF);
            for (const jF of vF) {
              const FF = (0, sF.h)(jF);
              pF[FF] = 1, 0 !== FF && (HF[FF] |= WF)
            }
          }
          return {
            bound: pF,
            actionBits: HF
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      setTyping(FF) {
        FF && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = FF
      }
      emit(FF, jF, pF, HF, oF) {
        const vF = sF.e[FF],
          WF = this.source.now();
        for (const tF of this.keyListeners) tF(vF, jF, pF, HF, oF, WF)
      }
    }

    function DF(FF) {
      var jF;
      return null !== (jF = FF.composedPath()[0]) && void 0 !== jF ? jF : FF.target
    }

    function hF(FF, jF) {
      return FF.push(jF), () => {
        const pF = FF.indexOf(jF); - 1 !== pF && FF.splice(pF, 1)
      }
    }
    const bF = "replayInput",
      OF = new Set([...qF.C, ...qF.j].filter((FF => "replayViewerOpen" !== FF && "toggleFreeCam" !== FF)));
    let YF = null;

    function XF() {
      var FF;
      return (null !== (FF = oF.c.get("customButtons")) && void 0 !== FF ? FF : []).filter(zF.e).map((FF => FF.keycode))
    }

    function QF() {
      return null === YF && "0" !== String(gF.j.getItem(bF)) && (YF = new RF({
        isInPlay: () => "inGame" === HF.e.get("gameState") && !(0, tF.i)() && !(0, vF.c)(),
        isTyping: CF.isTextEntry,
        getBindings: () => ({
          ...qF.v,
          customButtons: XF(),
          pageKeys: (0, KF.f)()
        }),
        ignoredActions: OF,
        onBindingsChanged: FF => {
          WF.l.subscribe("customBindingsChanged", FF), oF.c.subscribe("customButtons", FF), oF.c.subscribeReset(FF), (0, KF.g)(FF)
        },
        now: iF.b
      }), YF.listen(window, document)), YF
    }
  },
  42037: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      f: () => tF,
      g: () => KF
    });
    const HF = new Map,
      oF = [];

    function vF() {
      for (const FF of oF) FF()
    }

    function WF(FF) {
      var jF;
      return HF.set(FF, (null !== (jF = HF.get(FF)) && void 0 !== jF ? jF : 0) + 1), vF(), () => {
        const jF = HF.get(FF) - 1;
        0 === jF ? HF.delete(FF) : HF.set(FF, jF), vF()
      }
    }

    function tF() {
      return [...HF.keys()]
    }

    function KF(FF) {
      oF.push(FF)
    }
  },
  7817: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      g: () => vF,
      i: () => oF,
      m: () => WF,
      p: () => KF,
      s: () => tF
    });
    const HF = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      oF = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      vF = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      WF = 3;

    function tF(FF) {
      return void 0 === FF ? -1 : oF.indexOf(FF)
    }

    function KF(FF, jF) {
      return tF(jF) > tF(FF) ? jF : FF
    }
  },
  7829: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF,
      h: () => vF,
      k: () => tF,
      l: () => zF
    });
    const HF = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((FF => `Key${FF}`)), ...Array.from({
        length: 10
      }, ((FF, jF) => `Digit${jF}`)), ...Array.from({
        length: 12
      }, ((FF, jF) => `F${jF+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((FF, jF) => `Numpad${jF}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      oF = new Map(HF.map(((FF, jF) => [FF, jF])));

    function vF(FF) {
      var jF;
      return null !== (jF = oF.get(FF)) && void 0 !== jF ? jF : 0
    }
    const WF = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function tF(FF) {
      return /^Key[A-Z]$/.test(FF) ? "letter" : /^(Digit|Numpad)\d$/.test(FF) ? "digit" : WF.has(FF) ? "symbol" : null
    }
    const KF = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function zF(FF) {
      return 1 << KF.indexOf(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);