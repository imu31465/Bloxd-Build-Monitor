export const id = 144;
export const ids = [144];
export const modules = {
  10752: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      g: () => TI
    });
    var WI = sI(2432);
    const QI = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      TI = II => "string" === typeof II.icon && "" !== II.icon && "string" === typeof II.keycode && QI.test(II.keycode),
      eI = II => "Space" === II ? "_" : WI.i[II]
  },
  39618: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      f: () => TI
    });
    let WI = !1;

    function QI() {
      return WI
    }

    function TI(II) {
      return WI !== II && (WI = II, !0)
    }
  },
  43161: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI {
      constructor(II) {
        this.events = II, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(II, RI) {
        if (null === II) return this.recent.length = 0, void this.endEpisode(RI);
        if (this.sampleSum += II, this.sampleCount++, this.recent.push(II), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, II), this.episode.sum += II, this.episode.count++), this.recent.length < 5) return;
        const sI = function(II) {
          let RI = 0;
          for (const sI of II) RI += sI;
          return RI / II.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? sI : Math.min(this.minWindowAvg, sI), null === this.episode && sI < 20 ? (this.episode = {
          startedAtMs: RI - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * sI,
          count: 5
        }, this.events.onEpisodeStarted(sI)) : null !== this.episode && sI >= 25 && this.endEpisode(RI)
      }
      endEpisode(II) {
        if (null === this.episode) return;
        const {
          startedAtMs: RI,
          minFps: sI,
          sum: WI,
          count: QI
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: RI,
          durationMs: II - RI,
          minFps: TI(sI),
          avgFps: TI(WI / QI)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: QI(this.minWindowAvg),
          fps_avg_bucket: QI(this.sampleSum / this.sampleCount)
        }
      }
    }

    function QI(II) {
      return II < 15 ? "<15" : II < 30 ? "15-30" : II < 50 ? "30-50" : "50+"
    }

    function TI(II) {
      return Math.round(10 * II) / 10
    }
  },
  43146: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(1619);

    function QI(II) {
      if ("error" === II.type) {
        const {
          error: RI,
          filename: sI
        } = II;
        return RI instanceof Error && (sI.startsWith(window.location.origin) || sI.startsWith("wasm://"))
      }
      const RI = II.reason;
      if (RI instanceof Error) {
        var sI;
        const II = `${RI.name}: ${RI.message}`;
        return !(0, WI.l)(null !== (sI = RI.stack) && void 0 !== sI ? sI : "") && !(0, WI.h)(II) && !(0, WI.i)(II)
      }
      return "string" === typeof RI && !(0, WI.h)(RI)
    }
  },
  43153: (II, RI, sI) => {
    sI.d(RI, {
      d: () => KI
    });
    var WI = sI(30),
      QI = sI(2473),
      TI = sI(39618),
      eI = sI(35),
      gI = sI(2068),
      MI = sI(42879),
      OI = sI(10752),
      lI = sI(2200),
      AI = sI(2421),
      cI = sI(43),
      zI = sI(43102),
      JI = sI(2423),
      qI = sI(8278);
    const XI = [...Object.values(JI.k).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      wI = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      EI = {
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
    class kI {
      constructor(II) {
        this.source = II, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.GO = new Uint8Array(qI.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, II.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(II) {
        return xI(this.keyListeners, II)
      }
      onUnboundKey(II) {
        return this.onKey(((RI, sI, WI, QI, TI, eI) => {
          sI && QI && !WI && II(RI, eI)
        }))
      }
      onActions(II) {
        return xI(this.actionsListeners, II)
      }
      onPointerLock(II) {
        return xI(this.pointerLockListeners, II)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      listen(II, RI) {
        this.typing = this.source.isTyping(RI.activeElement), this.pointerLocked = null !== RI.pointerLockElement;
        const sI = {
          capture: !0,
          passive: !0
        };
        II.addEventListener("keydown", (II => {
          this.setTyping(this.source.isTyping(bI(II))), II.isComposing || this.typing || this.keyDown(II.code, II.altKey || II.ctrlKey || II.metaKey)
        }), sI), II.addEventListener("keyup", (II => {
          this.typing || ("MetaLeft" === II.code || "MetaRight" === II.code ? this.releaseAll() : this.keyUp((0, qI.g)(II.code)))
        }), sI);
        const WI = II => {
          "mouse" === II.pointerType && II.isTrusted && this.setMouseButtons(II.buttons, II.altKey || II.ctrlKey || II.metaKey)
        };
        II.addEventListener("pointerdown", WI, sI), II.addEventListener("pointermove", WI, sI), II.addEventListener("pointerup", WI, sI), II.addEventListener("focusin", (II => {
          this.setTyping(this.source.isTyping(bI(II)))
        }), sI), II.addEventListener("focusout", (II => {
          this.setTyping(this.source.isTyping(II.relatedTarget))
        }), sI), II.addEventListener("blur", (RI => {
          RI.target === II && this.releaseAll()
        }), sI), RI.addEventListener("visibilitychange", (() => {
          RI.hidden && this.releaseAll()
        })), RI.addEventListener("pointerlockchange", (() => {
          const II = null !== RI.pointerLockElement;
          if (II !== this.pointerLocked) {
            this.pointerLocked = II;
            const RI = this.source.now();
            for (const sI of this.pointerLockListeners) sI(II, RI)
          }
        }))
      }
      keyDown(II, RI) {
        const sI = (0, qI.g)(II);
        if (0 !== this.GO[sI]) return;
        const WI = this.source.isInPlay(),
          QI = WI ? this.getKeyTable() : null,
          TI = null === QI || RI || 1 === QI.bound[sI],
          eI = null !== QI && 0 !== QI.actionBits[sI];
        this.GO[sI] = 1 + (TI ? 1 : 0) + (WI ? 2 : 0) + (eI ? 4 : 0), this.heldCount++, this.emit(sI, !0, TI, WI, eI), eI && this.updateActionBits()
      }
      keyUp(II) {
        this.release(II) && this.updateActionBits()
      }
      setMouseButtons(II, RI) {
        const sI = II ^ this.mouseButtons;
        if (0 !== sI) {
          this.mouseButtons = II;
          for (const [WI, QI] of wI) 0 !== (sI & WI) && (0 === (II & WI) ? this.keyUp((0, qI.g)(QI)) : !this.typing && this.source.isInPlay() && this.keyDown(QI, RI))
        }
      }
      releaseAll() {
        let II = !1;
        for (let RI = 0; this.heldCount > 0 && RI < this.GO.length; RI++) II = this.release(RI) || II;
        this.mouseButtons = 0, II && this.updateActionBits()
      }
      release(II) {
        const RI = this.GO[II];
        if (0 === RI) return !1;
        this.GO[II] = 0, this.heldCount--;
        const sI = 0 !== (RI - 1 & 2);
        return this.emit(II, !1, 0 !== (RI - 1 & 1), sI, 0 !== (RI - 1 & 4)), sI
      }
      updateActionBits() {
        let II = 0;
        if (this.heldCount > 0) {
          const RI = this.getKeyTable().actionBits;
          for (let sI = 0; sI < this.GO.length; sI++) {
            const WI = this.GO[sI];
            0 !== WI && 0 !== (WI - 1 & 2) && (II |= RI[sI])
          }
        }
        if (II === this.actionBits) return;
        this.actionBits = II;
        const RI = this.source.now();
        for (const sI of this.actionsListeners) sI(II, RI)
      }
      getKeyTable() {
        return this.keyTable ??= function(II, RI) {
          const sI = new Uint8Array(qI.c.length),
            WI = new Uint16Array(qI.c.length);
          sI[0] = 1;
          for (const QI of XI) sI[(0, qI.g)(QI)] = 1;
          for (const [QI, TI] of Object.entries(II)) {
            if (RI.has(QI)) continue;
            const II = EI[QI],
              eI = void 0 === II ? 0 : (0, qI.n)(II);
            for (const RI of TI) {
              const II = (0, qI.g)(RI);
              sI[II] = 1, 0 !== II && (WI[II] |= eI)
            }
          }
          return {
            bound: sI,
            actionBits: WI
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      setTyping(II) {
        II && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = II
      }
      emit(II, RI, sI, WI, QI) {
        const TI = qI.c[II],
          eI = this.source.now();
        for (const gI of this.keyListeners) gI(TI, RI, sI, WI, QI, eI)
      }
    }

    function bI(II) {
      var RI;
      return null !== (RI = II.composedPath()[0]) && void 0 !== RI ? RI : II.target
    }

    function xI(II, RI) {
      return II.push(RI), () => {
        const sI = II.indexOf(RI); - 1 !== sI && II.splice(sI, 1)
      }
    }
    const SI = "replayInput",
      HI = new Set([...AI.G, ...AI.l].filter((II => "replayViewerOpen" !== II && "toggleFreeCam" !== II)));
    let pI = null;

    function vI() {
      var II;
      return (null !== (II = QI.c.get("customButtons")) && void 0 !== II ? II : []).filter(OI.g).map((II => II.keycode))
    }

    function KI() {
      return null === pI && "0" !== String(cI.j.getItem(SI)) && (pI = new kI({
        isInPlay: () => "inGame" === WI.b.get("gameState") && !(0, gI.k)() && !(0, TI.d)(),
        isTyping: lI.isTextEntry,
        getBindings: () => ({
          ...AI.w,
          customButtons: vI(),
          pageKeys: (0, MI.g)()
        }),
        ignoredActions: HI,
        onBindingsChanged: II => {
          eI.m.subscribe("customBindingsChanged", II), QI.c.subscribe("customButtons", II), QI.c.subscribeReset(II), (0, MI.j)(II)
        },
        now: zI.d
      }), pI.listen(window, document)), pI
    }
  },
  42879: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      g: () => gI,
      j: () => MI
    });
    const WI = new Map,
      QI = [];

    function TI() {
      for (const II of QI) II()
    }

    function eI(II) {
      var RI;
      return WI.set(II, (null !== (RI = WI.get(II)) && void 0 !== RI ? RI : 0) + 1), TI(), () => {
        const RI = WI.get(II) - 1;
        0 === RI ? WI.delete(II) : WI.set(II, RI), TI()
      }
    }

    function gI() {
      return [...WI.keys()]
    }

    function MI(II) {
      QI.push(II)
    }
  },
  8260: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI,
      d: () => TI,
      h: () => QI,
      i: () => eI,
      m: () => MI,
      q: () => gI
    });
    const WI = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      QI = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      TI = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      eI = 3;

    function gI(II) {
      return void 0 === II ? -1 : QI.indexOf(II)
    }

    function MI(II, RI) {
      return gI(RI) > gI(II) ? RI : II
    }
  },
  8278: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      g: () => TI,
      j: () => gI,
      n: () => OI
    });
    const WI = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((II => `Key${II}`)), ...Array.from({
        length: 10
      }, ((II, RI) => `Digit${RI}`)), ...Array.from({
        length: 12
      }, ((II, RI) => `F${RI+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((II, RI) => `Numpad${RI}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      QI = new Map(WI.map(((II, RI) => [II, RI])));

    function TI(II) {
      var RI;
      return null !== (RI = QI.get(II)) && void 0 !== RI ? RI : 0
    }
    const eI = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function gI(II) {
      return /^Key[A-Z]$/.test(II) ? "letter" : /^(Digit|Numpad)\d$/.test(II) ? "digit" : eI.has(II) ? "symbol" : null
    }
    const MI = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function OI(II) {
      return 1 << MI.indexOf(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);