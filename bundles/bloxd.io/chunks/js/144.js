export const id = 144;
export const ids = [144];
export const modules = {
  10745: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      f: () => gU
    });
    var tU = FU(2383);
    const aU = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      gU = UU => "string" === typeof UU.icon && "" !== UU.icon && "string" === typeof UU.keycode && aU.test(UU.keycode),
      pU = UU => "Space" === UU ? "_" : tU.j[UU]
  },
  39814: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      e: () => gU
    });
    let tU = !1;

    function aU() {
      return tU
    }

    function gU(UU) {
      return tU !== UU && (tU = UU, !0)
    }
  },
  43320: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => tU
    });
    class tU {
      constructor(UU) {
        this.events = UU, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(UU, uU) {
        if (null === UU) return this.recent.length = 0, void this.endEpisode(uU);
        if (this.sampleSum += UU, this.sampleCount++, this.recent.push(UU), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, UU), this.episode.sum += UU, this.episode.count++), this.recent.length < 5) return;
        const FU = function(UU) {
          let uU = 0;
          for (const FU of UU) uU += FU;
          return uU / UU.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? FU : Math.min(this.minWindowAvg, FU), null === this.episode && FU < 20 ? (this.episode = {
          startedAtMs: uU - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * FU,
          count: 5
        }, this.events.onEpisodeStarted(FU)) : null !== this.episode && FU >= 25 && this.endEpisode(uU)
      }
      endEpisode(UU) {
        if (null === this.episode) return;
        const {
          startedAtMs: uU,
          minFps: FU,
          sum: tU,
          count: aU
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: uU,
          durationMs: UU - uU,
          minFps: gU(FU),
          avgFps: gU(tU / aU)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: aU(this.minWindowAvg),
          fps_avg_bucket: aU(this.sampleSum / this.sampleCount)
        }
      }
    }

    function aU(UU) {
      return UU < 15 ? "<15" : UU < 30 ? "15-30" : UU < 50 ? "30-50" : "50+"
    }

    function gU(UU) {
      return Math.round(10 * UU) / 10
    }
  },
  43309: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    var tU = FU(1589);

    function aU(UU) {
      if ("error" === UU.type) {
        const {
          error: uU,
          filename: FU
        } = UU;
        return uU instanceof Error && (FU.startsWith(window.location.origin) || FU.startsWith("wasm://"))
      }
      const uU = UU.reason;
      if (uU instanceof Error) {
        var FU;
        const UU = `${uU.name}: ${uU.message}`;
        return !(0, tU.m)(null !== (FU = uU.stack) && void 0 !== FU ? FU : "") && !(0, tU.i)(UU) && !(0, tU.k)(UU)
      }
      return "string" === typeof uU && !(0, tU.i)(uU)
    }
  },
  43312: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => EU
    });
    var tU = FU(22),
      aU = FU(2430),
      gU = FU(39814),
      pU = FU(25),
      nU = FU(1999),
      NU = FU(43042),
      dU = FU(10745),
      AU = FU(2155),
      oU = FU(2371),
      WU = FU(34),
      KU = FU(43258),
      xU = FU(2376),
      LU = FU(8195);
    const eU = [...Object.values(xU.l).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      bU = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      qU = {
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
    class CU {
      constructor(UU) {
        this.source = UU, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.ld = new Uint8Array(LU.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, UU.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(UU) {
        return iU(this.keyListeners, UU)
      }
      onUnboundKey(UU) {
        return this.onKey(((uU, FU, tU, aU, gU, pU) => {
          FU && aU && !tU && UU(uU, pU)
        }))
      }
      onActions(UU) {
        return iU(this.actionsListeners, UU)
      }
      onPointerLock(UU) {
        return iU(this.pointerLockListeners, UU)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      listen(UU, uU) {
        this.typing = this.source.isTyping(uU.activeElement), this.pointerLocked = null !== uU.pointerLockElement;
        const FU = {
          capture: !0,
          passive: !0
        };
        UU.addEventListener("keydown", (UU => {
          this.setTyping(this.source.isTyping(vU(UU))), UU.isComposing || this.typing || this.keyDown(UU.code, UU.altKey || UU.ctrlKey || UU.metaKey)
        }), FU), UU.addEventListener("keyup", (UU => {
          this.typing || ("MetaLeft" === UU.code || "MetaRight" === UU.code ? this.releaseAll() : this.keyUp((0, LU.g)(UU.code)))
        }), FU);
        const tU = UU => {
          "mouse" === UU.pointerType && UU.isTrusted && this.setMouseButtons(UU.buttons, UU.altKey || UU.ctrlKey || UU.metaKey)
        };
        UU.addEventListener("pointerdown", tU, FU), UU.addEventListener("pointermove", tU, FU), UU.addEventListener("pointerup", tU, FU), UU.addEventListener("focusin", (UU => {
          this.setTyping(this.source.isTyping(vU(UU)))
        }), FU), UU.addEventListener("focusout", (UU => {
          this.setTyping(this.source.isTyping(UU.relatedTarget))
        }), FU), UU.addEventListener("blur", (uU => {
          uU.target === UU && this.releaseAll()
        }), FU), uU.addEventListener("visibilitychange", (() => {
          uU.hidden && this.releaseAll()
        })), uU.addEventListener("pointerlockchange", (() => {
          const UU = null !== uU.pointerLockElement;
          if (UU !== this.pointerLocked) {
            this.pointerLocked = UU;
            const uU = this.source.now();
            for (const FU of this.pointerLockListeners) FU(UU, uU)
          }
        }))
      }
      keyDown(UU, uU) {
        const FU = (0, LU.g)(UU);
        if (0 !== this.ld[FU]) return;
        const tU = this.source.isInPlay(),
          aU = tU ? this.getKeyTable() : null,
          gU = null === aU || uU || 1 === aU.bound[FU],
          pU = null !== aU && 0 !== aU.actionBits[FU];
        this.ld[FU] = 1 + (gU ? 1 : 0) + (tU ? 2 : 0) + (pU ? 4 : 0), this.heldCount++, this.emit(FU, !0, gU, tU, pU), pU && this.updateActionBits()
      }
      keyUp(UU) {
        this.release(UU) && this.updateActionBits()
      }
      setMouseButtons(UU, uU) {
        const FU = UU ^ this.mouseButtons;
        if (0 !== FU) {
          this.mouseButtons = UU;
          for (const [tU, aU] of bU) 0 !== (FU & tU) && (0 === (UU & tU) ? this.keyUp((0, LU.g)(aU)) : !this.typing && this.source.isInPlay() && this.keyDown(aU, uU))
        }
      }
      releaseAll() {
        let UU = !1;
        for (let uU = 0; this.heldCount > 0 && uU < this.ld.length; uU++) UU = this.release(uU) || UU;
        this.mouseButtons = 0, UU && this.updateActionBits()
      }
      release(UU) {
        const uU = this.ld[UU];
        if (0 === uU) return !1;
        this.ld[UU] = 0, this.heldCount--;
        const FU = 0 !== (uU - 1 & 2);
        return this.emit(UU, !1, 0 !== (uU - 1 & 1), FU, 0 !== (uU - 1 & 4)), FU
      }
      updateActionBits() {
        let UU = 0;
        if (this.heldCount > 0) {
          const uU = this.getKeyTable().actionBits;
          for (let FU = 0; FU < this.ld.length; FU++) {
            const tU = this.ld[FU];
            0 !== tU && 0 !== (tU - 1 & 2) && (UU |= uU[FU])
          }
        }
        if (UU === this.actionBits) return;
        this.actionBits = UU;
        const uU = this.source.now();
        for (const FU of this.actionsListeners) FU(UU, uU)
      }
      getKeyTable() {
        return this.keyTable ??= function(UU, uU) {
          const FU = new Uint8Array(LU.d.length),
            tU = new Uint16Array(LU.d.length);
          FU[0] = 1;
          for (const aU of eU) FU[(0, LU.g)(aU)] = 1;
          for (const [aU, gU] of Object.entries(UU)) {
            if (uU.has(aU)) continue;
            const UU = qU[aU],
              pU = void 0 === UU ? 0 : (0, LU.m)(UU);
            for (const uU of gU) {
              const UU = (0, LU.g)(uU);
              FU[UU] = 1, 0 !== UU && (tU[UU] |= pU)
            }
          }
          return {
            bound: FU,
            actionBits: tU
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      setTyping(UU) {
        UU && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = UU
      }
      emit(UU, uU, FU, tU, aU) {
        const gU = LU.d[UU],
          pU = this.source.now();
        for (const nU of this.keyListeners) nU(gU, uU, FU, tU, aU, pU)
      }
    }

    function vU(UU) {
      var uU;
      return null !== (uU = UU.composedPath()[0]) && void 0 !== uU ? uU : UU.target
    }

    function iU(UU, uU) {
      return UU.push(uU), () => {
        const FU = UU.indexOf(uU); - 1 !== FU && UU.splice(FU, 1)
      }
    }
    const sU = "replayInput",
      GU = new Set([...oU.y, ...oU.f].filter((UU => "replayViewerOpen" !== UU && "toggleFreeCam" !== UU)));
    let PU = null;

    function hU() {
      var UU;
      return (null !== (UU = aU.d.get("customButtons")) && void 0 !== UU ? UU : []).filter(dU.f).map((UU => UU.keycode))
    }

    function EU() {
      return null === PU && "0" !== String(WU.g.getItem(sU)) && (PU = new CU({
        isInPlay: () => "inGame" === tU.d.get("gameState") && !(0, nU.n)() && !(0, gU.b)(),
        isTyping: AU.isTextEntry,
        getBindings: () => ({
          ...oU.s,
          customButtons: hU(),
          pageKeys: (0, NU.g)()
        }),
        ignoredActions: GU,
        onBindingsChanged: UU => {
          pU.h.subscribe("customBindingsChanged", UU), aU.d.subscribe("customButtons", UU), aU.d.subscribeReset(UU), (0, NU.i)(UU)
        },
        now: KU.d
      }), PU.listen(window, document)), PU
    }
  },
  43042: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      g: () => nU,
      i: () => NU
    });
    const tU = new Map,
      aU = [];

    function gU() {
      for (const UU of aU) UU()
    }

    function pU(UU) {
      var uU;
      return tU.set(UU, (null !== (uU = tU.get(UU)) && void 0 !== uU ? uU : 0) + 1), gU(), () => {
        const uU = tU.get(UU) - 1;
        0 === uU ? tU.delete(UU) : tU.set(UU, uU), gU()
      }
    }

    function nU() {
      return [...tU.keys()]
    }

    function NU(UU) {
      aU.push(UU)
    }
  },
  8186: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => gU,
      h: () => aU,
      i: () => pU,
      j: () => NU,
      l: () => nU
    });
    const tU = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      aU = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      gU = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      pU = 3;

    function nU(UU) {
      return void 0 === UU ? -1 : aU.indexOf(UU)
    }

    function NU(UU, uU) {
      return nU(uU) > nU(UU) ? uU : UU
    }
  },
  8195: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => tU,
      g: () => gU,
      j: () => nU,
      m: () => dU
    });
    const tU = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((UU => `Key${UU}`)), ...Array.from({
        length: 10
      }, ((UU, uU) => `Digit${uU}`)), ...Array.from({
        length: 12
      }, ((UU, uU) => `F${uU+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((UU, uU) => `Numpad${uU}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      aU = new Map(tU.map(((UU, uU) => [UU, uU])));

    function gU(UU) {
      var uU;
      return null !== (uU = aU.get(UU)) && void 0 !== uU ? uU : 0
    }
    const pU = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function nU(UU) {
      return /^Key[A-Z]$/.test(UU) ? "letter" : /^(Digit|Numpad)\d$/.test(UU) ? "digit" : pU.has(UU) ? "symbol" : null
    }
    const NU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function dU(UU) {
      return 1 << NU.indexOf(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);