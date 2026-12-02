export const id = 140;
export const ids = [140];
export const modules = {
  10477: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      f: () => fV
    });
    var tV = PV(2370);
    const pV = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      fV = VV => "string" === typeof VV.icon && "" !== VV.icon && "string" === typeof VV.keycode && pV.test(VV.keycode),
      IV = VV => "Space" === VV ? "_" : tV.l[VV]
  },
  39382: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      g: () => fV
    });
    let tV = !1;

    function pV() {
      return tV
    }

    function fV(VV) {
      return tV !== VV && (tV = VV, !0)
    }
  },
  42853: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    class tV {
      constructor(VV) {
        this.events = VV, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(VV, XV) {
        if (null === VV) return this.recent.length = 0, void this.endEpisode(XV);
        if (this.sampleSum += VV, this.sampleCount++, this.recent.push(VV), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, VV), this.episode.sum += VV, this.episode.count++), this.recent.length < 5) return;
        const PV = function(VV) {
          let XV = 0;
          for (const PV of VV) XV += PV;
          return XV / VV.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? PV : Math.min(this.minWindowAvg, PV), null === this.episode && PV < 20 ? (this.episode = {
          startedAtMs: XV - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * PV,
          count: 5
        }, this.events.onEpisodeStarted(PV)) : null !== this.episode && PV >= 25 && this.endEpisode(XV)
      }
      endEpisode(VV) {
        if (null === this.episode) return;
        const {
          startedAtMs: XV,
          minFps: PV,
          sum: tV,
          count: pV
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: XV,
          durationMs: VV - XV,
          minFps: fV(PV),
          avgFps: fV(tV / pV)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: pV(this.minWindowAvg),
          fps_avg_bucket: pV(this.sampleSum / this.sampleCount)
        }
      }
    }

    function pV(VV) {
      return VV < 15 ? "<15" : VV < 30 ? "15-30" : VV < 50 ? "30-50" : "50+"
    }

    function fV(VV) {
      return Math.round(10 * VV) / 10
    }
  },
  42842: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV
    });
    var tV = PV(1483);

    function pV(VV) {
      if ("error" === VV.type) {
        const {
          error: XV,
          filename: PV
        } = VV;
        return XV instanceof Error && (PV.startsWith(window.location.origin) || PV.startsWith("wasm://"))
      }
      const XV = VV.reason;
      if (XV instanceof Error) {
        var PV;
        const VV = `${XV.name}: ${XV.message}`;
        return !(0, tV.j)(null !== (PV = XV.stack) && void 0 !== PV ? PV : "") && !(0, tV.h)(VV) && !(0, tV.i)(VV)
      }
      return "string" === typeof XV && !(0, tV.h)(XV)
    }
  },
  42845: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => FV
    });
    var tV = PV(24),
      pV = PV(2323),
      fV = PV(39382),
      IV = PV(32),
      SV = PV(1949),
      gV = PV(42599),
      jV = PV(10477),
      ZV = PV(2068),
      cV = PV(2363),
      bV = PV(42),
      kV = PV(42796),
      LV = PV(2365),
      TV = PV(8003);
    const wV = [...Object.values(LV.j).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      nV = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      eV = {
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
    class sV {
      constructor(VV) {
        this.source = VV, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.Zg = new Uint8Array(TV.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, VV.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(VV) {
        return UV(this.keyListeners, VV)
      }
      onUnboundKey(VV) {
        return this.onKey(((XV, PV, tV, pV, fV, IV) => {
          PV && pV && !tV && VV(XV, IV)
        }))
      }
      onActions(VV) {
        return UV(this.actionsListeners, VV)
      }
      onPointerLock(VV) {
        return UV(this.pointerLockListeners, VV)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      listen(VV, XV) {
        this.typing = this.source.isTyping(XV.activeElement), this.pointerLocked = null !== XV.pointerLockElement;
        const PV = {
          capture: !0,
          passive: !0
        };
        VV.addEventListener("keydown", (VV => {
          this.setTyping(this.source.isTyping(YV(VV))), VV.isComposing || this.typing || this.keyDown(VV.code, VV.altKey || VV.ctrlKey || VV.metaKey)
        }), PV), VV.addEventListener("keyup", (VV => {
          this.typing || ("MetaLeft" === VV.code || "MetaRight" === VV.code ? this.releaseAll() : this.keyUp((0, TV.h)(VV.code)))
        }), PV);
        const tV = VV => {
          "mouse" === VV.pointerType && VV.isTrusted && this.setMouseButtons(VV.buttons, VV.altKey || VV.ctrlKey || VV.metaKey)
        };
        VV.addEventListener("pointerdown", tV, PV), VV.addEventListener("pointermove", tV, PV), VV.addEventListener("pointerup", tV, PV), VV.addEventListener("focusin", (VV => {
          this.setTyping(this.source.isTyping(YV(VV)))
        }), PV), VV.addEventListener("focusout", (VV => {
          this.setTyping(this.source.isTyping(VV.relatedTarget))
        }), PV), VV.addEventListener("blur", (XV => {
          XV.target === VV && this.releaseAll()
        }), PV), XV.addEventListener("visibilitychange", (() => {
          XV.hidden && this.releaseAll()
        })), XV.addEventListener("pointerlockchange", (() => {
          const VV = null !== XV.pointerLockElement;
          if (VV !== this.pointerLocked) {
            this.pointerLocked = VV;
            const XV = this.source.now();
            for (const PV of this.pointerLockListeners) PV(VV, XV)
          }
        }))
      }
      keyDown(VV, XV) {
        const PV = (0, TV.h)(VV);
        if (0 !== this.Zg[PV]) return;
        const tV = this.source.isInPlay(),
          pV = tV ? this.getKeyTable() : null,
          fV = null === pV || XV || 1 === pV.bound[PV],
          IV = null !== pV && 0 !== pV.actionBits[PV];
        this.Zg[PV] = 1 + (fV ? 1 : 0) + (tV ? 2 : 0) + (IV ? 4 : 0), this.heldCount++, this.emit(PV, !0, fV, tV, IV), IV && this.updateActionBits()
      }
      keyUp(VV) {
        this.release(VV) && this.updateActionBits()
      }
      setMouseButtons(VV, XV) {
        const PV = VV ^ this.mouseButtons;
        if (0 !== PV) {
          this.mouseButtons = VV;
          for (const [tV, pV] of nV) 0 !== (PV & tV) && (0 === (VV & tV) ? this.keyUp((0, TV.h)(pV)) : !this.typing && this.source.isInPlay() && this.keyDown(pV, XV))
        }
      }
      releaseAll() {
        let VV = !1;
        for (let XV = 0; this.heldCount > 0 && XV < this.Zg.length; XV++) VV = this.release(XV) || VV;
        this.mouseButtons = 0, VV && this.updateActionBits()
      }
      release(VV) {
        const XV = this.Zg[VV];
        if (0 === XV) return !1;
        this.Zg[VV] = 0, this.heldCount--;
        const PV = 0 !== (XV - 1 & 2);
        return this.emit(VV, !1, 0 !== (XV - 1 & 1), PV, 0 !== (XV - 1 & 4)), PV
      }
      updateActionBits() {
        let VV = 0;
        if (this.heldCount > 0) {
          const XV = this.getKeyTable().actionBits;
          for (let PV = 0; PV < this.Zg.length; PV++) {
            const tV = this.Zg[PV];
            0 !== tV && 0 !== (tV - 1 & 2) && (VV |= XV[PV])
          }
        }
        if (VV === this.actionBits) return;
        this.actionBits = VV;
        const XV = this.source.now();
        for (const PV of this.actionsListeners) PV(VV, XV)
      }
      getKeyTable() {
        return this.keyTable ??= function(VV, XV) {
          const PV = new Uint8Array(TV.d.length),
            tV = new Uint16Array(TV.d.length);
          PV[0] = 1;
          for (const pV of wV) PV[(0, TV.h)(pV)] = 1;
          for (const [pV, fV] of Object.entries(VV)) {
            if (XV.has(pV)) continue;
            const VV = eV[pV],
              IV = void 0 === VV ? 0 : (0, TV.n)(VV);
            for (const XV of fV) {
              const VV = (0, TV.h)(XV);
              PV[VV] = 1, 0 !== VV && (tV[VV] |= IV)
            }
          }
          return {
            bound: PV,
            actionBits: tV
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      setTyping(VV) {
        VV && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = VV
      }
      emit(VV, XV, PV, tV, pV) {
        const fV = TV.d[VV],
          IV = this.source.now();
        for (const SV of this.keyListeners) SV(fV, XV, PV, tV, pV, IV)
      }
    }

    function YV(VV) {
      var XV;
      return null !== (XV = VV.composedPath()[0]) && void 0 !== XV ? XV : VV.target
    }

    function UV(VV, XV) {
      return VV.push(XV), () => {
        const PV = VV.indexOf(XV); - 1 !== PV && VV.splice(PV, 1)
      }
    }
    const CV = "replayInput",
      lV = new Set([...cV.x, ...cV.m].filter((VV => "replayViewerOpen" !== VV && "toggleFreeCam" !== VV)));
    let EV = null;

    function OV() {
      var VV;
      return (null !== (VV = pV.c.get("customButtons")) && void 0 !== VV ? VV : []).filter(jV.f).map((VV => VV.keycode))
    }

    function FV() {
      return null === EV && "0" !== String(bV.l.getItem(CV)) && (EV = new sV({
        isInPlay: () => "inGame" === tV.b.get("gameState") && !(0, SV.l)() && !(0, fV.c)(),
        isTyping: ZV.isTextEntry,
        getBindings: () => ({
          ...cV.t,
          customButtons: OV(),
          pageKeys: (0, gV.e)()
        }),
        ignoredActions: lV,
        onBindingsChanged: VV => {
          IV.j.subscribe("customBindingsChanged", VV), pV.c.subscribe("customButtons", VV), pV.c.subscribeReset(VV), (0, gV.i)(VV)
        },
        now: kV.d
      }), EV.listen(window, document)), EV
    }
  },
  42599: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      e: () => SV,
      i: () => gV
    });
    const tV = new Map,
      pV = [];

    function fV() {
      for (const VV of pV) VV()
    }

    function IV(VV) {
      var XV;
      return tV.set(VV, (null !== (XV = tV.get(VV)) && void 0 !== XV ? XV : 0) + 1), fV(), () => {
        const XV = tV.get(VV) - 1;
        0 === XV ? tV.delete(VV) : tV.set(VV, XV), fV()
      }
    }

    function SV() {
      return [...tV.keys()]
    }

    function gV(VV) {
      pV.push(VV)
    }
  },
  7988: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV,
      e: () => fV,
      i: () => pV,
      m: () => IV,
      n: () => gV,
      o: () => SV
    });
    const tV = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      pV = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      fV = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      IV = 3;

    function SV(VV) {
      return void 0 === VV ? -1 : pV.indexOf(VV)
    }

    function gV(VV, XV) {
      return SV(XV) > SV(VV) ? XV : VV
    }
  },
  8003: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      h: () => fV,
      l: () => SV,
      n: () => jV
    });
    const tV = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((VV => `Key${VV}`)), ...Array.from({
        length: 10
      }, ((VV, XV) => `Digit${XV}`)), ...Array.from({
        length: 12
      }, ((VV, XV) => `F${XV+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((VV, XV) => `Numpad${XV}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      pV = new Map(tV.map(((VV, XV) => [VV, XV])));

    function fV(VV) {
      var XV;
      return null !== (XV = pV.get(VV)) && void 0 !== XV ? XV : 0
    }
    const IV = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function SV(VV) {
      return /^Key[A-Z]$/.test(VV) ? "letter" : /^(Digit|Numpad)\d$/.test(VV) ? "digit" : IV.has(VV) ? "symbol" : null
    }
    const gV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function jV(VV) {
      return 1 << gV.indexOf(VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);