export const id = 140;
export const ids = [140];
export const modules = {
  10135: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      e: () => PC
    });
    var oC = lC(2296);
    const aC = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      PC = CC => "string" === typeof CC.icon && "" !== CC.icon && "string" === typeof CC.keycode && aC.test(CC.keycode),
      AC = CC => "Space" === CC ? "_" : oC.i[CC]
  },
  38638: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      g: () => PC
    });
    let oC = !1;

    function aC() {
      return oC
    }

    function PC(CC) {
      return oC !== CC && (oC = CC, !0)
    }
  },
  42034: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC
    });
    class oC {
      constructor(CC) {
        this.events = CC, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(CC, DC) {
        if (null === CC) return this.recent.length = 0, void this.endEpisode(DC);
        if (this.sampleSum += CC, this.sampleCount++, this.recent.push(CC), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, CC), this.episode.sum += CC, this.episode.count++), this.recent.length < 5) return;
        const lC = function(CC) {
          let DC = 0;
          for (const lC of CC) DC += lC;
          return DC / CC.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? lC : Math.min(this.minWindowAvg, lC), null === this.episode && lC < 20 ? (this.episode = {
          startedAtMs: DC - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * lC,
          count: 5
        }, this.events.onEpisodeStarted(lC)) : null !== this.episode && lC >= 25 && this.endEpisode(DC)
      }
      endEpisode(CC) {
        if (null === this.episode) return;
        const {
          startedAtMs: DC,
          minFps: lC,
          sum: oC,
          count: aC
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: DC,
          durationMs: CC - DC,
          minFps: PC(lC),
          avgFps: PC(oC / aC)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: aC(this.minWindowAvg),
          fps_avg_bucket: aC(this.sampleSum / this.sampleCount)
        }
      }
    }

    function aC(CC) {
      return CC < 15 ? "<15" : CC < 30 ? "15-30" : CC < 50 ? "30-50" : "50+"
    }

    function PC(CC) {
      return Math.round(10 * CC) / 10
    }
  },
  42021: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC
    });
    var oC = lC(1464);

    function aC(CC) {
      if ("error" === CC.type) {
        const {
          error: DC,
          filename: lC
        } = CC;
        return DC instanceof Error && (lC.startsWith(window.location.origin) || lC.startsWith("wasm://"))
      }
      const DC = CC.reason;
      if (DC instanceof Error) {
        var lC;
        const CC = `${DC.name}: ${DC.message}`;
        return !(0, oC.n)(null !== (lC = DC.stack) && void 0 !== lC ? lC : "") && !(0, oC.h)(CC) && !(0, oC.k)(CC)
      }
      return "string" === typeof DC && !(0, oC.h)(DC)
    }
  },
  42023: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => SC
    });
    var oC = lC(22),
      aC = lC(2238),
      PC = lC(38638),
      AC = lC(29),
      KC = lC(1885),
      LC = lC(41740),
      vC = lC(10135),
      bC = lC(2004),
      cC = lC(2282),
      hC = lC(46),
      kC = lC(41995),
      QC = lC(2291),
      rC = lC(7730);
    const yC = [...Object.values(QC.f).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      iC = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      XC = {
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
    class RC {
      constructor(CC) {
        this.source = CC, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.eK = new Uint8Array(rC.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, CC.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(CC) {
        return xC(this.keyListeners, CC)
      }
      onUnboundKey(CC) {
        return this.onKey(((DC, lC, oC, aC, PC, AC) => {
          lC && aC && !oC && CC(DC, AC)
        }))
      }
      onActions(CC) {
        return xC(this.actionsListeners, CC)
      }
      onPointerLock(CC) {
        return xC(this.pointerLockListeners, CC)
      }
      getActionBits() {
        return this.actionBits
      }
      listen(CC, DC) {
        this.typing = this.source.isTyping(DC.activeElement), this.pointerLocked = null !== DC.pointerLockElement;
        const lC = {
          capture: !0,
          passive: !0
        };
        CC.addEventListener("keydown", (CC => {
          this.setTyping(this.source.isTyping(EC(CC))), CC.isComposing || this.typing || this.keyDown(CC.code, CC.altKey || CC.ctrlKey || CC.metaKey)
        }), lC), CC.addEventListener("keyup", (CC => {
          this.typing || ("MetaLeft" === CC.code || "MetaRight" === CC.code ? this.releaseAll() : this.keyUp((0, rC.f)(CC.code)))
        }), lC);
        const oC = CC => {
          "mouse" === CC.pointerType && CC.isTrusted && this.setMouseButtons(CC.buttons, CC.altKey || CC.ctrlKey || CC.metaKey)
        };
        CC.addEventListener("pointerdown", oC, lC), CC.addEventListener("pointermove", oC, lC), CC.addEventListener("pointerup", oC, lC), CC.addEventListener("focusin", (CC => {
          this.setTyping(this.source.isTyping(EC(CC)))
        }), lC), CC.addEventListener("focusout", (CC => {
          this.setTyping(this.source.isTyping(CC.relatedTarget))
        }), lC), CC.addEventListener("blur", (DC => {
          DC.target === CC && this.releaseAll()
        }), lC), DC.addEventListener("visibilitychange", (() => {
          DC.hidden && this.releaseAll()
        })), DC.addEventListener("pointerlockchange", (() => {
          const CC = null !== DC.pointerLockElement;
          if (CC !== this.pointerLocked) {
            this.pointerLocked = CC;
            const DC = this.source.now();
            for (const lC of this.pointerLockListeners) lC(CC, DC)
          }
        }))
      }
      keyDown(CC, DC) {
        const lC = (0, rC.f)(CC);
        if (0 !== this.eK[lC]) return;
        const oC = this.source.isInPlay(),
          aC = oC ? this.getKeyTable() : null,
          PC = null === aC || DC || 1 === aC.bound[lC],
          AC = null !== aC && 0 !== aC.actionBits[lC];
        this.eK[lC] = 1 + (PC ? 1 : 0) + (oC ? 2 : 0) + (AC ? 4 : 0), this.heldCount++, this.emit(lC, !0, PC, oC, AC), AC && this.updateActionBits()
      }
      keyUp(CC) {
        this.release(CC) && this.updateActionBits()
      }
      setMouseButtons(CC, DC) {
        const lC = CC ^ this.mouseButtons;
        if (0 !== lC) {
          this.mouseButtons = CC;
          for (const [oC, aC] of iC) 0 !== (lC & oC) && (0 === (CC & oC) ? this.keyUp((0, rC.f)(aC)) : !this.typing && this.source.isInPlay() && this.keyDown(aC, DC))
        }
      }
      releaseAll() {
        let CC = !1;
        for (let DC = 0; this.heldCount > 0 && DC < this.eK.length; DC++) CC = this.release(DC) || CC;
        this.mouseButtons = 0, CC && this.updateActionBits()
      }
      release(CC) {
        const DC = this.eK[CC];
        if (0 === DC) return !1;
        this.eK[CC] = 0, this.heldCount--;
        const lC = 0 !== (DC - 1 & 2);
        return this.emit(CC, !1, 0 !== (DC - 1 & 1), lC, 0 !== (DC - 1 & 4)), lC
      }
      updateActionBits() {
        let CC = 0;
        if (this.heldCount > 0) {
          const DC = this.getKeyTable().actionBits;
          for (let lC = 0; lC < this.eK.length; lC++) {
            const oC = this.eK[lC];
            0 !== oC && 0 !== (oC - 1 & 2) && (CC |= DC[lC])
          }
        }
        if (CC === this.actionBits) return;
        this.actionBits = CC;
        const DC = this.source.now();
        for (const lC of this.actionsListeners) lC(CC, DC)
      }
      getKeyTable() {
        return this.keyTable ??= function(CC, DC) {
          const lC = new Uint8Array(rC.d.length),
            oC = new Uint16Array(rC.d.length);
          lC[0] = 1;
          for (const aC of yC) lC[(0, rC.f)(aC)] = 1;
          for (const [aC, PC] of Object.entries(CC)) {
            if (DC.has(aC)) continue;
            const CC = XC[aC],
              AC = void 0 === CC ? 0 : (0, rC.j)(CC);
            for (const DC of PC) {
              const CC = (0, rC.f)(DC);
              lC[CC] = 1, 0 !== CC && (oC[CC] |= AC)
            }
          }
          return {
            bound: lC,
            actionBits: oC
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      setTyping(CC) {
        CC && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = CC
      }
      emit(CC, DC, lC, oC, aC) {
        const PC = rC.d[CC],
          AC = this.source.now();
        for (const KC of this.keyListeners) KC(PC, DC, lC, oC, aC, AC)
      }
    }

    function EC(CC) {
      var DC;
      return null !== (DC = CC.composedPath()[0]) && void 0 !== DC ? DC : CC.target
    }

    function xC(CC, DC) {
      return CC.push(DC), () => {
        const lC = CC.indexOf(DC); - 1 !== lC && CC.splice(lC, 1)
      }
    }
    const nC = "replayInput",
      wC = new Set([...cC.G, ...cC.j].filter((CC => "replayViewerOpen" !== CC && "toggleFreeCam" !== CC)));
    let uC = null;

    function jC() {
      var CC;
      return (null !== (CC = aC.d.get("customButtons")) && void 0 !== CC ? CC : []).filter(vC.e).map((CC => CC.keycode))
    }

    function SC() {
      return null === uC && "0" !== String(hC.i.getItem(nC)) && (uC = new RC({
        isInPlay: () => "inGame" === oC.e.get("gameState") && !(0, KC.p)() && !(0, PC.d)(),
        isTyping: bC.isTextEntry,
        getBindings: () => ({
          ...cC.x,
          customButtons: jC(),
          pageKeys: (0, LC.e)()
        }),
        ignoredActions: wC,
        onBindingsChanged: CC => {
          AC.h.subscribe("customBindingsChanged", CC), aC.d.subscribe("customButtons", CC), aC.d.subscribeReset(CC), (0, LC.f)(CC)
        },
        now: kC.d
      }), uC.listen(window, document)), uC
    }
  },
  41740: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      e: () => KC,
      f: () => LC
    });
    const oC = new Map,
      aC = [];

    function PC() {
      for (const CC of aC) CC()
    }

    function AC(CC) {
      var DC;
      return oC.set(CC, (null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : 0) + 1), PC(), () => {
        const DC = oC.get(CC) - 1;
        0 === DC ? oC.delete(CC) : oC.set(CC, DC), PC()
      }
    }

    function KC() {
      return [...oC.keys()]
    }

    function LC(CC) {
      aC.push(CC)
    }
  },
  7713: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      f: () => PC,
      g: () => aC,
      k: () => AC,
      l: () => LC,
      p: () => KC
    });
    const oC = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      aC = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      PC = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      AC = 3;

    function KC(CC) {
      return void 0 === CC ? -1 : aC.indexOf(CC)
    }

    function LC(CC, DC) {
      return KC(DC) > KC(CC) ? DC : CC
    }
  },
  7730: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      f: () => PC,
      h: () => KC,
      j: () => vC
    });
    const oC = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((CC => `Key${CC}`)), ...Array.from({
        length: 10
      }, ((CC, DC) => `Digit${DC}`)), ...Array.from({
        length: 12
      }, ((CC, DC) => `F${DC+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((CC, DC) => `Numpad${DC}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      aC = new Map(oC.map(((CC, DC) => [CC, DC])));

    function PC(CC) {
      var DC;
      return null !== (DC = aC.get(CC)) && void 0 !== DC ? DC : 0
    }
    const AC = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function KC(CC) {
      return /^Key[A-Z]$/.test(CC) ? "letter" : /^(Digit|Numpad)\d$/.test(CC) ? "digit" : AC.has(CC) ? "symbol" : null
    }
    const LC = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function vC(CC) {
      return 1 << LC.indexOf(CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);