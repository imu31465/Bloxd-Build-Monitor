export const id = 144;
export const ids = [144];
export const modules = {
  39618: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      c: () => AF
    });
    var KF = IF(2029);
    let sF = !1;

    function AF(FF) {
      sF = FF
    }

    function uF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return sF || (0, KF.isTextEntry)(FF)
    }
  },
  10734: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      g: () => AF
    });
    var KF = IF(2276);
    const sF = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      AF = FF => "string" === typeof FF.icon && "" !== FF.icon && "string" === typeof FF.keycode && sF.test(FF.keycode),
      uF = FF => "Space" === FF ? "_" : KF.k[FF]
  },
  39515: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      f: () => AF
    });
    let KF = !1;

    function sF() {
      return KF
    }

    function AF(FF) {
      return KF !== FF && (KF = FF, !0)
    }
  },
  42981: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    class KF {
      constructor(FF) {
        this.events = FF, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(FF, cF) {
        if (null === FF) return this.recent.length = 0, void this.endEpisode(cF);
        if (this.sampleSum += FF, this.sampleCount++, this.recent.push(FF), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, FF), this.episode.sum += FF, this.episode.count++), this.recent.length < 5) return;
        const IF = function(FF) {
          let cF = 0;
          for (const IF of FF) cF += IF;
          return cF / FF.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? IF : Math.min(this.minWindowAvg, IF), null === this.episode && IF < 20 ? (this.episode = {
          startedAtMs: cF - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * IF,
          count: 5
        }, this.events.onEpisodeStarted(IF)) : null !== this.episode && IF >= 25 && this.endEpisode(cF)
      }
      endEpisode(FF) {
        if (null === this.episode) return;
        const {
          startedAtMs: cF,
          minFps: IF,
          sum: KF,
          count: sF
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: cF,
          durationMs: FF - cF,
          minFps: AF(IF),
          avgFps: AF(KF / sF)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: sF(this.minWindowAvg),
          fps_avg_bucket: sF(this.sampleSum / this.sampleCount)
        }
      }
    }

    function sF(FF) {
      return FF < 15 ? "<15" : FF < 30 ? "15-30" : FF < 50 ? "30-50" : "50+"
    }

    function AF(FF) {
      return Math.round(10 * FF) / 10
    }
  },
  42959: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(1524);

    function sF(FF) {
      if ("error" === FF.type) {
        const {
          error: cF,
          filename: IF
        } = FF;
        return cF instanceof Error && (IF.startsWith(window.location.origin) || IF.startsWith("wasm://"))
      }
      const cF = FF.reason;
      if (cF instanceof Error) {
        var IF;
        const FF = `${cF.name}: ${cF.message}`;
        return !(0, KF.q)(null !== (IF = cF.stack) && void 0 !== IF ? IF : "") && !(0, KF.l)(FF) && !(0, KF.m)(FF)
      }
      return "string" === typeof cF && !(0, KF.l)(cF)
    }
  },
  42965: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => LF
    });
    var KF = IF(26),
      sF = IF(2331),
      AF = IF(39515),
      uF = IF(34),
      iF = IF(1905),
      bF = IF(42677),
      oF = IF(39618),
      rF = IF(10734),
      GF = IF(2266),
      kF = IF(49),
      QF = IF(42909),
      YF = IF(2272),
      zF = IF(8335),
      BF = IF(4374);
    const JF = [...Object.values(YF.k).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      SF = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      VF = {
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
    class tF {
      constructor(FF) {
        this.source = FF, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.nu = new Uint8Array(zF.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.buttonsDownWhileTyping = 0, this.pointersDown = new Map, this.keyTable = null, FF.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(FF) {
        return pF(this.keyListeners, FF)
      }
      onUnboundKey(FF) {
        return this.onKey(((cF, IF, KF, sF, AF, uF) => {
          IF && sF && !KF && FF(cF, uF)
        }))
      }
      onActions(FF) {
        return pF(this.actionsListeners, FF)
      }
      onPointerLock(FF) {
        return pF(this.pointerLockListeners, FF)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const FF = this.source.now();
        for (const [cF, IF] of this.pointersDown) {
          if (FF - IF < BF.l) return !0;
          this.pointersDown.delete(cF)
        }
        return !1
      }
      listen(FF, cF) {
        this.typingTarget = cF.activeElement, this.typing = this.source.isTyping(cF.activeElement), this.pointerLocked = null !== cF.pointerLockElement;
        const IF = {
          capture: !0,
          passive: !0
        };
        FF.addEventListener("keydown", (FF => {
          this.updateTyping(RF(FF)), FF.isComposing || this.typing || this.keyDown(FF.code, FF.altKey || FF.ctrlKey || FF.metaKey)
        }), IF), FF.addEventListener("keyup", (FF => {
          this.typing || ("MetaLeft" === FF.code || "MetaRight" === FF.code ? this.releaseAll() : this.keyUp((0, zF.h)(FF.code)))
        }), IF);
        const KF = FF => {
          "pointerdown" === FF.type ? this.pointersDown.set(FF.pointerId, this.source.now()) : "pointerup" === FF.type && this.pointersDown.delete(FF.pointerId), "mouse" === FF.pointerType && FF.isTrusted && (this.typing && this.updateTyping(this.typingTarget), this.setMouseButtons(FF.buttons, FF.altKey || FF.ctrlKey || FF.metaKey))
        };
        FF.addEventListener("pointerdown", KF, IF), FF.addEventListener("pointermove", KF, IF), FF.addEventListener("pointerup", KF, IF), FF.addEventListener("pointercancel", (FF => {
          this.pointersDown.delete(FF.pointerId)
        }), IF), FF.addEventListener("focusin", (FF => {
          this.updateTyping(RF(FF))
        }), IF), FF.addEventListener("focusout", (FF => {
          this.updateTyping(FF.relatedTarget)
        }), IF), FF.addEventListener("blur", (cF => {
          cF.target === FF && this.releaseAll()
        }), IF), cF.addEventListener("visibilitychange", (() => {
          cF.hidden && this.releaseAll()
        })), cF.addEventListener("pointerlockchange", (() => {
          const FF = null !== cF.pointerLockElement;
          if (FF !== this.pointerLocked) {
            this.pointerLocked = FF;
            const cF = this.source.now();
            for (const IF of this.pointerLockListeners) IF(FF, cF)
          }
        }))
      }
      keyDown(FF, cF) {
        const IF = (0, zF.h)(FF);
        if (0 !== this.nu[IF]) return;
        const KF = this.source.isInPlay(),
          sF = KF ? this.getKeyTable() : null,
          AF = null === sF || cF || 1 === sF.bound[IF],
          uF = null !== sF && 0 !== sF.actionBits[IF];
        this.nu[IF] = 1 + (AF ? 1 : 0) + (KF ? 2 : 0) + (uF ? 4 : 0), this.heldCount++, this.emit(IF, !0, AF, KF, uF), uF && this.updateActionBits()
      }
      keyUp(FF) {
        this.release(FF) && this.updateActionBits()
      }
      setMouseButtons(FF, cF) {
        const IF = this.typing ? 0 : this.buttonsDownWhileTyping & FF;
        this.buttonsDownWhileTyping &= this.typing ? FF : 0;
        const KF = FF ^ this.mouseButtons | IF;
        if (0 !== KF) {
          this.mouseButtons = FF;
          for (const [IF, sF] of SF) 0 !== (KF & IF) && (0 === (FF & IF) ? this.keyUp((0, zF.h)(sF)) : this.typing ? this.buttonsDownWhileTyping |= IF : this.source.isInPlay() && this.keyDown(sF, cF))
        }
      }
      releaseAll() {
        this.pointersDown.clear();
        let FF = !1;
        for (let cF = 0; this.heldCount > 0 && cF < this.nu.length; cF++) FF = this.release(cF) || FF;
        this.mouseButtons = 0, this.buttonsDownWhileTyping = 0, FF && this.updateActionBits()
      }
      release(FF) {
        const cF = this.nu[FF];
        if (0 === cF) return !1;
        this.nu[FF] = 0, this.heldCount--;
        const IF = 0 !== (cF - 1 & 2);
        return this.emit(FF, !1, 0 !== (cF - 1 & 1), IF, 0 !== (cF - 1 & 4)), IF
      }
      updateActionBits() {
        let FF = 0;
        if (this.heldCount > 0) {
          const cF = this.getKeyTable().actionBits;
          for (let IF = 0; IF < this.nu.length; IF++) {
            const KF = this.nu[IF];
            0 !== KF && 0 !== (KF - 1 & 2) && (FF |= cF[IF])
          }
        }
        if (FF === this.actionBits) return;
        this.actionBits = FF;
        const cF = this.source.now();
        for (const IF of this.actionsListeners) IF(FF, cF)
      }
      getKeyTable() {
        return this.keyTable ??= function(FF, cF) {
          const IF = new Uint8Array(zF.d.length),
            KF = new Uint16Array(zF.d.length);
          IF[0] = 1;
          for (const sF of JF) IF[(0, zF.h)(sF)] = 1;
          for (const [sF, AF] of Object.entries(FF)) {
            if (cF.has(sF)) continue;
            const FF = VF[sF],
              uF = void 0 === FF ? 0 : (0, zF.n)(FF);
            for (const cF of AF) {
              const FF = (0, zF.h)(cF);
              IF[FF] = 1, 0 !== FF && (KF[FF] |= uF)
            }
          }
          return {
            bound: IF,
            actionBits: KF
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(FF) {
        this.typingTarget = FF, this.setTyping(this.source.isTyping(FF))
      }
      setTyping(FF) {
        FF && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = FF
      }
      emit(FF, cF, IF, KF, sF) {
        const AF = zF.d[FF],
          uF = this.source.now();
        for (const iF of this.keyListeners) iF(AF, cF, IF, KF, sF, uF)
      }
    }

    function RF(FF) {
      var cF;
      return null !== (cF = FF.composedPath()[0]) && void 0 !== cF ? cF : FF.target
    }

    function pF(FF, cF) {
      return FF.push(cF), () => {
        const IF = FF.indexOf(cF); - 1 !== IF && FF.splice(IF, 1)
      }
    }
    const fF = "replayInput",
      MF = new Set([...GF.y, ...GF.k].filter((FF => "replayViewerOpen" !== FF && "toggleFreeCam" !== FF)));
    let eF = null;

    function DF() {
      var FF;
      return (null !== (FF = sF.b.get("customButtons")) && void 0 !== FF ? FF : []).filter(rF.g).map((FF => FF.keycode))
    }

    function LF() {
      return null === eF && "0" !== String(kF.g.getItem(fF)) && (eF = new tF({
        isInPlay: () => "inGame" === KF.c.get("gameState") && !(0, iF.n)() && !(0, AF.e)(),
        isTyping: oF.b,
        getBindings: () => ({
          ...GF.u,
          customButtons: DF(),
          pageKeys: (0, bF.e)()
        }),
        ignoredActions: MF,
        onBindingsChanged: FF => {
          uF.k.subscribe("customBindingsChanged", FF), sF.b.subscribe("customButtons", FF), sF.b.subscribeReset(FF), (0, bF.f)(FF)
        },
        now: QF.d
      }), eF.listen(window, document)), eF
    }
  },
  42677: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      e: () => iF,
      f: () => bF
    });
    const KF = new Map,
      sF = [];

    function AF() {
      for (const FF of sF) FF()
    }

    function uF(FF) {
      var cF;
      return KF.set(FF, (null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : 0) + 1), AF(), () => {
        const cF = KF.get(FF) - 1;
        0 === cF ? KF.delete(FF) : KF.set(FF, cF), AF()
      }
    }

    function iF() {
      return [...KF.keys()]
    }

    function bF(FF) {
      sF.push(FF)
    }
  },
  8326: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF,
      c: () => AF,
      g: () => sF,
      k: () => uF,
      o: () => bF,
      p: () => iF
    });
    const KF = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      sF = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      AF = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      uF = 3;

    function iF(FF) {
      return void 0 === FF ? -1 : sF.indexOf(FF)
    }

    function bF(FF, cF) {
      return iF(cF) > iF(FF) ? cF : FF
    }
  },
  8335: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      h: () => AF,
      l: () => iF,
      n: () => oF
    });
    const KF = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((FF => `Key${FF}`)), ...Array.from({
        length: 10
      }, ((FF, cF) => `Digit${cF}`)), ...Array.from({
        length: 12
      }, ((FF, cF) => `F${cF+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((FF, cF) => `Numpad${cF}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      sF = new Map(KF.map(((FF, cF) => [FF, cF])));

    function AF(FF) {
      var cF;
      return null !== (cF = sF.get(FF)) && void 0 !== cF ? cF : 0
    }
    const uF = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function iF(FF) {
      return /^Key[A-Z]$/.test(FF) ? "letter" : /^(Digit|Numpad)\d$/.test(FF) ? "digit" : uF.has(FF) ? "symbol" : null
    }
    const bF = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function oF(FF) {
      return 1 << bF.indexOf(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);