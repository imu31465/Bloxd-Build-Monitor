export const id = 145;
export const ids = [145];
export const modules = {
  9916: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      e: () => nX
    });
    var fX = CX(2214);
    const aX = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      nX = XX => "string" === typeof XX.icon && "" !== XX.icon && "string" === typeof XX.keycode && aX.test(XX.keycode),
      AX = XX => "Space" === XX ? "_" : fX.g[XX]
  },
  38018: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      h: () => nX
    });
    let fX = !1;

    function aX() {
      return fX
    }

    function nX(XX) {
      return fX !== XX && (fX = XX, !0)
    }
  },
  41488: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    class fX {
      constructor(XX) {
        this.events = XX, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(XX, RX) {
        if (null === XX) return this.recent.length = 0, void this.endEpisode(RX);
        if (this.sampleSum += XX, this.sampleCount++, this.recent.push(XX), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, XX), this.episode.sum += XX, this.episode.count++), this.recent.length < 5) return;
        const CX = function(XX) {
          let RX = 0;
          for (const CX of XX) RX += CX;
          return RX / XX.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? CX : Math.min(this.minWindowAvg, CX), null === this.episode && CX < 20 ? (this.episode = {
          startedAtMs: RX - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * CX,
          count: 5
        }, this.events.onEpisodeStarted(CX)) : null !== this.episode && CX >= 25 && this.endEpisode(RX)
      }
      endEpisode(XX) {
        if (null === this.episode) return;
        const {
          startedAtMs: RX,
          minFps: CX,
          sum: fX,
          count: aX
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: RX,
          durationMs: XX - RX,
          minFps: nX(CX),
          avgFps: nX(fX / aX)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: aX(this.minWindowAvg),
          fps_avg_bucket: aX(this.sampleSum / this.sampleCount)
        }
      }
    }

    function aX(XX) {
      return XX < 15 ? "<15" : XX < 30 ? "15-30" : XX < 50 ? "30-50" : "50+"
    }

    function nX(XX) {
      return Math.round(10 * XX) / 10
    }
  },
  41475: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    var fX = CX(1408);

    function aX(XX) {
      if ("error" === XX.type) {
        const {
          error: RX,
          filename: CX
        } = XX;
        return RX instanceof Error && (CX.startsWith(window.location.origin) || CX.startsWith("wasm://"))
      }
      const RX = XX.reason;
      if (RX instanceof Error) {
        var CX;
        const XX = `${RX.name}: ${RX.message}`;
        return !(0, fX.k)(null !== (CX = RX.stack) && void 0 !== CX ? CX : "") && !(0, fX.e)(XX) && !(0, fX.i)(XX)
      }
      return "string" === typeof RX && !(0, fX.e)(RX)
    }
  },
  41482: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => JX
    });
    var fX = CX(23),
      aX = CX(2165),
      nX = CX(38018),
      AX = CX(27),
      oX = CX(1803),
      iX = CX(41221),
      LX = CX(9916),
      cX = CX(1926),
      dX = CX(2206),
      hX = CX(34),
      PX = CX(41463),
      GX = CX(2210),
      NX = CX(7463);
    const eX = [...Object.values(GX.j).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      bX = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      QX = {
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
    class TX {
      constructor(XX) {
        this.source = XX, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.ii = new Uint8Array(NX.e.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, XX.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(XX) {
        return jX(this.keyListeners, XX)
      }
      onUnboundKey(XX) {
        return this.onKey(((RX, CX, fX, aX, nX, AX) => {
          CX && aX && !fX && XX(RX, AX)
        }))
      }
      onActions(XX) {
        return jX(this.actionsListeners, XX)
      }
      onPointerLock(XX) {
        return jX(this.pointerLockListeners, XX)
      }
      getActionBits() {
        return this.actionBits
      }
      listen(XX, RX) {
        this.typing = this.source.isTyping(RX.activeElement), this.pointerLocked = null !== RX.pointerLockElement;
        const CX = {
          capture: !0,
          passive: !0
        };
        XX.addEventListener("keydown", (XX => {
          this.setTyping(this.source.isTyping(uX(XX))), XX.isComposing || this.typing || this.keyDown(XX.code, XX.altKey || XX.ctrlKey || XX.metaKey)
        }), CX), XX.addEventListener("keyup", (XX => {
          this.typing || ("MetaLeft" === XX.code || "MetaRight" === XX.code ? this.releaseAll() : this.keyUp((0, NX.g)(XX.code)))
        }), CX);
        const fX = XX => {
          "mouse" === XX.pointerType && XX.isTrusted && this.setMouseButtons(XX.buttons, XX.altKey || XX.ctrlKey || XX.metaKey)
        };
        XX.addEventListener("pointerdown", fX, CX), XX.addEventListener("pointermove", fX, CX), XX.addEventListener("pointerup", fX, CX), XX.addEventListener("focusin", (XX => {
          this.setTyping(this.source.isTyping(uX(XX)))
        }), CX), XX.addEventListener("focusout", (XX => {
          this.setTyping(this.source.isTyping(XX.relatedTarget))
        }), CX), XX.addEventListener("blur", (RX => {
          RX.target === XX && this.releaseAll()
        }), CX), RX.addEventListener("visibilitychange", (() => {
          RX.hidden && this.releaseAll()
        })), RX.addEventListener("pointerlockchange", (() => {
          const XX = null !== RX.pointerLockElement;
          if (XX !== this.pointerLocked) {
            this.pointerLocked = XX;
            const RX = this.source.now();
            for (const CX of this.pointerLockListeners) CX(XX, RX)
          }
        }))
      }
      keyDown(XX, RX) {
        const CX = (0, NX.g)(XX);
        if (0 !== this.ii[CX]) return;
        const fX = this.source.isInPlay(),
          aX = fX ? this.getKeyTable() : null,
          nX = null === aX || RX || 1 === aX.bound[CX],
          AX = null !== aX && 0 !== aX.actionBits[CX];
        this.ii[CX] = 1 + (nX ? 1 : 0) + (fX ? 2 : 0) + (AX ? 4 : 0), this.heldCount++, this.emit(CX, !0, nX, fX, AX), AX && this.updateActionBits()
      }
      keyUp(XX) {
        this.release(XX) && this.updateActionBits()
      }
      setMouseButtons(XX, RX) {
        const CX = XX ^ this.mouseButtons;
        if (0 !== CX) {
          this.mouseButtons = XX;
          for (const [fX, aX] of bX) 0 !== (CX & fX) && (0 === (XX & fX) ? this.keyUp((0, NX.g)(aX)) : !this.typing && this.source.isInPlay() && this.keyDown(aX, RX))
        }
      }
      releaseAll() {
        let XX = !1;
        for (let RX = 0; this.heldCount > 0 && RX < this.ii.length; RX++) XX = this.release(RX) || XX;
        this.mouseButtons = 0, XX && this.updateActionBits()
      }
      release(XX) {
        const RX = this.ii[XX];
        if (0 === RX) return !1;
        this.ii[XX] = 0, this.heldCount--;
        const CX = 0 !== (RX - 1 & 2);
        return this.emit(XX, !1, 0 !== (RX - 1 & 1), CX, 0 !== (RX - 1 & 4)), CX
      }
      updateActionBits() {
        let XX = 0;
        if (this.heldCount > 0) {
          const RX = this.getKeyTable().actionBits;
          for (let CX = 0; CX < this.ii.length; CX++) {
            const fX = this.ii[CX];
            0 !== fX && 0 !== (fX - 1 & 2) && (XX |= RX[CX])
          }
        }
        if (XX === this.actionBits) return;
        this.actionBits = XX;
        const RX = this.source.now();
        for (const CX of this.actionsListeners) CX(XX, RX)
      }
      getKeyTable() {
        return this.keyTable ??= function(XX, RX) {
          const CX = new Uint8Array(NX.e.length),
            fX = new Uint16Array(NX.e.length);
          CX[0] = 1;
          for (const aX of eX) CX[(0, NX.g)(aX)] = 1;
          for (const [aX, nX] of Object.entries(XX)) {
            if (RX.has(aX)) continue;
            const XX = QX[aX],
              AX = void 0 === XX ? 0 : (0, NX.m)(XX);
            for (const RX of nX) {
              const XX = (0, NX.g)(RX);
              CX[XX] = 1, 0 !== XX && (fX[XX] |= AX)
            }
          }
          return {
            bound: CX,
            actionBits: fX
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      setTyping(XX) {
        XX && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = XX
      }
      emit(XX, RX, CX, fX, aX) {
        const nX = NX.e[XX],
          AX = this.source.now();
        for (const oX of this.keyListeners) oX(nX, RX, CX, fX, aX, AX)
      }
    }

    function uX(XX) {
      var RX;
      return null !== (RX = XX.composedPath()[0]) && void 0 !== RX ? RX : XX.target
    }

    function jX(XX, RX) {
      return XX.push(RX), () => {
        const CX = XX.indexOf(RX); - 1 !== CX && XX.splice(CX, 1)
      }
    }
    const SX = "replayInput",
      zX = new Set([...dX.F, ...dX.o].filter((XX => "replayViewerOpen" !== XX && "toggleFreeCam" !== XX)));
    let WX = null;

    function ZX() {
      var XX;
      return (null !== (XX = aX.d.get("customButtons")) && void 0 !== XX ? XX : []).filter(LX.e).map((XX => XX.keycode))
    }

    function JX() {
      return null === WX && "0" !== String(hX.k.getItem(SX)) && (WX = new TX({
        isInPlay: () => "inGame" === fX.d.get("gameState") && !(0, oX.p)() && !(0, nX.d)(),
        isTyping: cX.isTextEntry,
        getBindings: () => ({
          ...dX.A,
          customButtons: ZX(),
          pageKeys: (0, iX.g)()
        }),
        ignoredActions: zX,
        onBindingsChanged: XX => {
          AX.j.subscribe("customBindingsChanged", XX), aX.d.subscribe("customButtons", XX), aX.d.subscribeReset(XX), (0, iX.h)(XX)
        },
        now: PX.c
      }), WX.listen(window, document)), WX
    }
  },
  41221: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      g: () => oX,
      h: () => iX
    });
    const fX = new Map,
      aX = [];

    function nX() {
      for (const XX of aX) XX()
    }

    function AX(XX) {
      var RX;
      return fX.set(XX, (null !== (RX = fX.get(XX)) && void 0 !== RX ? RX : 0) + 1), nX(), () => {
        const RX = fX.get(XX) - 1;
        0 === RX ? fX.delete(XX) : fX.set(XX, RX), nX()
      }
    }

    function oX() {
      return [...fX.keys()]
    }

    function iX(XX) {
      aX.push(XX)
    }
  },
  7448: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      d: () => nX,
      h: () => aX,
      k: () => AX,
      m: () => iX,
      q: () => oX
    });
    const fX = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      aX = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      nX = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      AX = 3;

    function oX(XX) {
      return void 0 === XX ? -1 : aX.indexOf(XX)
    }

    function iX(XX, RX) {
      return oX(RX) > oX(XX) ? RX : XX
    }
  },
  7463: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX,
      g: () => nX,
      k: () => oX,
      m: () => LX
    });
    const fX = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((XX => `Key${XX}`)), ...Array.from({
        length: 10
      }, ((XX, RX) => `Digit${RX}`)), ...Array.from({
        length: 12
      }, ((XX, RX) => `F${RX+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((XX, RX) => `Numpad${RX}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      aX = new Map(fX.map(((XX, RX) => [XX, RX])));

    function nX(XX) {
      var RX;
      return null !== (RX = aX.get(XX)) && void 0 !== RX ? RX : 0
    }
    const AX = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function oX(XX) {
      return /^Key[A-Z]$/.test(XX) ? "letter" : /^(Digit|Numpad)\d$/.test(XX) ? "digit" : AX.has(XX) ? "symbol" : null
    }
    const iX = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function LX(XX) {
      return 1 << iX.indexOf(XX)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);