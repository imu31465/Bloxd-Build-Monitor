export const id = 145;
export const ids = [145];
export const modules = {
  10051: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      d: () => nJ
    });
    var eJ = cJ(2161);
    const sJ = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      nJ = JJ => "string" === typeof JJ.icon && "" !== JJ.icon && "string" === typeof JJ.keycode && sJ.test(JJ.keycode),
      WJ = JJ => "Space" === JJ ? "_" : eJ.i[JJ]
  },
  38062: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      g: () => nJ
    });
    let eJ = !1;

    function sJ() {
      return eJ
    }

    function nJ(JJ) {
      return eJ !== JJ && (eJ = JJ, !0)
    }
  },
  41488: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    class eJ {
      constructor(JJ) {
        this.events = JJ, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(JJ, ZJ) {
        if (null === JJ) return this.recent.length = 0, void this.endEpisode(ZJ);
        if (this.sampleSum += JJ, this.sampleCount++, this.recent.push(JJ), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, JJ), this.episode.sum += JJ, this.episode.count++), this.recent.length < 5) return;
        const cJ = function(JJ) {
          let ZJ = 0;
          for (const cJ of JJ) ZJ += cJ;
          return ZJ / JJ.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? cJ : Math.min(this.minWindowAvg, cJ), null === this.episode && cJ < 20 ? (this.episode = {
          startedAtMs: ZJ - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * cJ,
          count: 5
        }, this.events.onEpisodeStarted(cJ)) : null !== this.episode && cJ >= 25 && this.endEpisode(ZJ)
      }
      endEpisode(JJ) {
        if (null === this.episode) return;
        const {
          startedAtMs: ZJ,
          minFps: cJ,
          sum: eJ,
          count: sJ
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: ZJ,
          durationMs: JJ - ZJ,
          minFps: nJ(cJ),
          avgFps: nJ(eJ / sJ)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: sJ(this.minWindowAvg),
          fps_avg_bucket: sJ(this.sampleSum / this.sampleCount)
        }
      }
    }

    function sJ(JJ) {
      return JJ < 15 ? "<15" : JJ < 30 ? "15-30" : JJ < 50 ? "30-50" : "50+"
    }

    function nJ(JJ) {
      return Math.round(10 * JJ) / 10
    }
  },
  41476: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ
    });
    var eJ = cJ(1339);

    function sJ(JJ) {
      if ("error" === JJ.type) {
        const {
          error: ZJ,
          filename: cJ
        } = JJ;
        return ZJ instanceof Error && (cJ.startsWith(window.location.origin) || cJ.startsWith("wasm://"))
      }
      const ZJ = JJ.reason;
      if (ZJ instanceof Error) {
        var cJ;
        const JJ = `${ZJ.name}: ${ZJ.message}`;
        return !(0, eJ.r)(null !== (cJ = ZJ.stack) && void 0 !== cJ ? cJ : "") && !(0, eJ.j)(JJ) && !(0, eJ.n)(JJ)
      }
      return "string" === typeof ZJ && !(0, eJ.j)(ZJ)
    }
  },
  41481: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => HJ
    });
    var eJ = cJ(16),
      sJ = cJ(2113),
      nJ = cJ(38062),
      WJ = cJ(18),
      PJ = cJ(1748),
      xJ = cJ(41180),
      FJ = cJ(10051),
      iJ = cJ(1880),
      hJ = cJ(2149),
      SJ = cJ(31),
      RJ = cJ(41447),
      CJ = cJ(2156),
      tJ = cJ(7587);
    const gJ = [...Object.values(CJ.f).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      pJ = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      qJ = {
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
    class jJ {
      constructor(JJ) {
        this.source = JJ, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.xx = new Uint8Array(tJ.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, JJ.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(JJ) {
        return wJ(this.keyListeners, JJ)
      }
      onUnboundKey(JJ) {
        return this.onKey(((ZJ, cJ, eJ, sJ, nJ, WJ) => {
          cJ && sJ && !eJ && JJ(ZJ, WJ)
        }))
      }
      onActions(JJ) {
        return wJ(this.actionsListeners, JJ)
      }
      onPointerLock(JJ) {
        return wJ(this.pointerLockListeners, JJ)
      }
      getActionBits() {
        return this.actionBits
      }
      listen(JJ, ZJ) {
        this.typing = this.source.isTyping(ZJ.activeElement), this.pointerLocked = null !== ZJ.pointerLockElement;
        const cJ = {
          capture: !0,
          passive: !0
        };
        JJ.addEventListener("keydown", (JJ => {
          this.setTyping(this.source.isTyping(IJ(JJ))), JJ.isComposing || this.typing || this.keyDown(JJ.code, JJ.altKey || JJ.ctrlKey || JJ.metaKey)
        }), cJ), JJ.addEventListener("keyup", (JJ => {
          this.typing || ("MetaLeft" === JJ.code || "MetaRight" === JJ.code ? this.releaseAll() : this.keyUp((0, tJ.g)(JJ.code)))
        }), cJ);
        const eJ = JJ => {
          "mouse" === JJ.pointerType && JJ.isTrusted && this.setMouseButtons(JJ.buttons, JJ.altKey || JJ.ctrlKey || JJ.metaKey)
        };
        JJ.addEventListener("pointerdown", eJ, cJ), JJ.addEventListener("pointermove", eJ, cJ), JJ.addEventListener("pointerup", eJ, cJ), JJ.addEventListener("focusin", (JJ => {
          this.setTyping(this.source.isTyping(IJ(JJ)))
        }), cJ), JJ.addEventListener("focusout", (JJ => {
          this.setTyping(this.source.isTyping(JJ.relatedTarget))
        }), cJ), JJ.addEventListener("blur", (ZJ => {
          ZJ.target === JJ && this.releaseAll()
        }), cJ), ZJ.addEventListener("visibilitychange", (() => {
          ZJ.hidden && this.releaseAll()
        })), ZJ.addEventListener("pointerlockchange", (() => {
          const JJ = null !== ZJ.pointerLockElement;
          if (JJ !== this.pointerLocked) {
            this.pointerLocked = JJ;
            const ZJ = this.source.now();
            for (const cJ of this.pointerLockListeners) cJ(JJ, ZJ)
          }
        }))
      }
      keyDown(JJ, ZJ) {
        const cJ = (0, tJ.g)(JJ);
        if (0 !== this.xx[cJ]) return;
        const eJ = this.source.isInPlay(),
          sJ = eJ ? this.getKeyTable() : null,
          nJ = null === sJ || ZJ || 1 === sJ.bound[cJ],
          WJ = null !== sJ && 0 !== sJ.actionBits[cJ];
        this.xx[cJ] = 1 + (nJ ? 1 : 0) + (eJ ? 2 : 0) + (WJ ? 4 : 0), this.heldCount++, this.emit(cJ, !0, nJ, eJ, WJ), WJ && this.updateActionBits()
      }
      keyUp(JJ) {
        this.release(JJ) && this.updateActionBits()
      }
      setMouseButtons(JJ, ZJ) {
        const cJ = JJ ^ this.mouseButtons;
        if (0 !== cJ) {
          this.mouseButtons = JJ;
          for (const [eJ, sJ] of pJ) 0 !== (cJ & eJ) && (0 === (JJ & eJ) ? this.keyUp((0, tJ.g)(sJ)) : !this.typing && this.source.isInPlay() && this.keyDown(sJ, ZJ))
        }
      }
      releaseAll() {
        let JJ = !1;
        for (let ZJ = 0; this.heldCount > 0 && ZJ < this.xx.length; ZJ++) JJ = this.release(ZJ) || JJ;
        this.mouseButtons = 0, JJ && this.updateActionBits()
      }
      release(JJ) {
        const ZJ = this.xx[JJ];
        if (0 === ZJ) return !1;
        this.xx[JJ] = 0, this.heldCount--;
        const cJ = 0 !== (ZJ - 1 & 2);
        return this.emit(JJ, !1, 0 !== (ZJ - 1 & 1), cJ, 0 !== (ZJ - 1 & 4)), cJ
      }
      updateActionBits() {
        let JJ = 0;
        if (this.heldCount > 0) {
          const ZJ = this.getKeyTable().actionBits;
          for (let cJ = 0; cJ < this.xx.length; cJ++) {
            const eJ = this.xx[cJ];
            0 !== eJ && 0 !== (eJ - 1 & 2) && (JJ |= ZJ[cJ])
          }
        }
        if (JJ === this.actionBits) return;
        this.actionBits = JJ;
        const ZJ = this.source.now();
        for (const cJ of this.actionsListeners) cJ(JJ, ZJ)
      }
      getKeyTable() {
        return this.keyTable ??= function(JJ, ZJ) {
          const cJ = new Uint8Array(tJ.d.length),
            eJ = new Uint16Array(tJ.d.length);
          cJ[0] = 1;
          for (const sJ of gJ) cJ[(0, tJ.g)(sJ)] = 1;
          for (const [sJ, nJ] of Object.entries(JJ)) {
            if (ZJ.has(sJ)) continue;
            const JJ = qJ[sJ],
              WJ = void 0 === JJ ? 0 : (0, tJ.l)(JJ);
            for (const ZJ of nJ) {
              const JJ = (0, tJ.g)(ZJ);
              cJ[JJ] = 1, 0 !== JJ && (eJ[JJ] |= WJ)
            }
          }
          return {
            bound: cJ,
            actionBits: eJ
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      setTyping(JJ) {
        JJ && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = JJ
      }
      emit(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = tJ.d[JJ],
          WJ = this.source.now();
        for (const PJ of this.keyListeners) PJ(nJ, ZJ, cJ, eJ, sJ, WJ)
      }
    }

    function IJ(JJ) {
      var ZJ;
      return null !== (ZJ = JJ.composedPath()[0]) && void 0 !== ZJ ? ZJ : JJ.target
    }

    function wJ(JJ, ZJ) {
      return JJ.push(ZJ), () => {
        const cJ = JJ.indexOf(ZJ); - 1 !== cJ && JJ.splice(cJ, 1)
      }
    }
    const LJ = "replayInput",
      AJ = new Set([...hJ.C, ...hJ.m].filter((JJ => "replayViewerOpen" !== JJ && "toggleFreeCam" !== JJ)));
    let bJ = null;

    function EJ() {
      var JJ;
      return (null !== (JJ = sJ.b.get("customButtons")) && void 0 !== JJ ? JJ : []).filter(FJ.d).map((JJ => JJ.keycode))
    }

    function HJ() {
      return null === bJ && "0" !== String(SJ.k.getItem(LJ)) && (bJ = new jJ({
        isInPlay: () => "inGame" === eJ.d.get("gameState") && !(0, PJ.l)() && !(0, nJ.c)(),
        isTyping: iJ.isTextEntry,
        getBindings: () => ({
          ...hJ.u,
          customButtons: EJ(),
          pageKeys: (0, xJ.g)()
        }),
        ignoredActions: AJ,
        onBindingsChanged: JJ => {
          WJ.j.subscribe("customBindingsChanged", JJ), sJ.b.subscribe("customButtons", JJ), sJ.b.subscribeReset(JJ), (0, xJ.h)(JJ)
        },
        now: RJ.b
      }), bJ.listen(window, document)), bJ
    }
  },
  41180: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      g: () => PJ,
      h: () => xJ
    });
    const eJ = new Map,
      sJ = [];

    function nJ() {
      for (const JJ of sJ) JJ()
    }

    function WJ(JJ) {
      var ZJ;
      return eJ.set(JJ, (null !== (ZJ = eJ.get(JJ)) && void 0 !== ZJ ? ZJ : 0) + 1), nJ(), () => {
        const ZJ = eJ.get(JJ) - 1;
        0 === ZJ ? eJ.delete(JJ) : eJ.set(JJ, ZJ), nJ()
      }
    }

    function PJ() {
      return [...eJ.keys()]
    }

    function xJ(JJ) {
      sJ.push(JJ)
    }
  },
  7580: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      g: () => nJ,
      i: () => sJ,
      j: () => WJ,
      l: () => xJ,
      p: () => PJ
    });
    const eJ = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      sJ = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      nJ = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      WJ = 3;

    function PJ(JJ) {
      return void 0 === JJ ? -1 : sJ.indexOf(JJ)
    }

    function xJ(JJ, ZJ) {
      return PJ(ZJ) > PJ(JJ) ? ZJ : JJ
    }
  },
  7587: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ,
      g: () => nJ,
      h: () => PJ,
      l: () => FJ
    });
    const eJ = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((JJ => `Key${JJ}`)), ...Array.from({
        length: 10
      }, ((JJ, ZJ) => `Digit${ZJ}`)), ...Array.from({
        length: 12
      }, ((JJ, ZJ) => `F${ZJ+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((JJ, ZJ) => `Numpad${ZJ}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      sJ = new Map(eJ.map(((JJ, ZJ) => [JJ, ZJ])));

    function nJ(JJ) {
      var ZJ;
      return null !== (ZJ = sJ.get(JJ)) && void 0 !== ZJ ? ZJ : 0
    }
    const WJ = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function PJ(JJ) {
      return /^Key[A-Z]$/.test(JJ) ? "letter" : /^(Digit|Numpad)\d$/.test(JJ) ? "digit" : WJ.has(JJ) ? "symbol" : null
    }
    const xJ = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function FJ(JJ) {
      return 1 << xJ.indexOf(JJ)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);