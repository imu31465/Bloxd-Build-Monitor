export const id = 173;
export const ids = [173];
export const modules = {
  38552: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      e: () => kI,
      f: () => uI,
      h: () => gI,
      i: () => xI,
      k: () => EI
    });
    var pI = iI(2421);
    let rI = !1;
    const mI = [];

    function EI(II) {
      if (II !== rI) {
        rI = II;
        for (const II of mI) II()
      }
    }

    function gI(II) {
      mI.push(II)
    }

    function wI() {
      return rI
    }
    const MI = [];

    function uI() {
      for (const II of MI) II()
    }

    function xI(II) {
      MI.push(II)
    }

    function kI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return rI || (0, pI.isTextEntry)(II)
    }
  },
  12309: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      d: () => mI
    });
    var pI = iI(2658);
    const rI = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      mI = II => "string" === typeof II.icon && "" !== II.icon && "string" === typeof II.keycode && rI.test(II.keycode),
      EI = II => "Space" === II ? "_" : pI.g[II]
  },
  42223: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      i: () => EI,
      m: () => gI
    });
    let pI = !1;
    const rI = [];

    function mI() {
      return pI
    }

    function EI(II) {
      if (pI === II) return !1;
      pI = II;
      for (const JI of rI) JI();
      return !0
    }

    function gI(II) {
      rI.push(II)
    }
  },
  42950: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI
    });
    class pI {
      constructor(II) {
        this.events = II, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(II, JI) {
        if (null === II) return this.recent.length = 0, void this.endEpisode(JI);
        if (this.sampleSum += II, this.sampleCount++, this.recent.push(II), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, II), this.episode.sum += II, this.episode.count++), this.recent.length < 5) return;
        const iI = function(II) {
          let JI = 0;
          for (const iI of II) JI += iI;
          return JI / II.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? iI : Math.min(this.minWindowAvg, iI), null === this.episode && iI < 20 ? (this.episode = {
          startedAtMs: JI - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * iI,
          count: 5
        }, this.events.onEpisodeStarted(iI)) : null !== this.episode && iI >= 25 && this.endEpisode(JI)
      }
      endEpisode(II) {
        if (null === this.episode) return;
        const {
          startedAtMs: JI,
          minFps: iI,
          sum: pI,
          count: rI
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: JI,
          durationMs: II - JI,
          minFps: mI(iI),
          avgFps: mI(pI / rI)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: rI(this.minWindowAvg),
          fps_avg_bucket: rI(this.sampleSum / this.sampleCount)
        }
      }
    }

    function rI(II) {
      return II < 15 ? "<15" : II < 30 ? "15-30" : II < 50 ? "30-50" : "50+"
    }

    function mI(II) {
      return Math.round(10 * II) / 10
    }
  },
  42910: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    var pI = iI(1722);

    function rI(II) {
      if ("error" === II.type) {
        const {
          error: JI,
          filename: iI
        } = II;
        return JI instanceof Error && (iI.startsWith(window.location.origin) || iI.startsWith("wasm://"))
      }
      const JI = II.reason;
      if (JI instanceof Error) {
        var iI;
        const II = `${JI.name}: ${JI.message}`;
        return !(0, pI.j)(null !== (iI = JI.stack) && void 0 !== iI ? iI : "") && !(0, pI.h)(II) && !(0, pI.i)(II)
      }
      return "string" === typeof JI && !(0, pI.h)(JI)
    }
  },
  42918: (II, JI, iI) => {
    iI.d(JI, {
      d: () => bI
    });
    var pI = iI(12),
      rI = iI(2706),
      mI = iI(42223),
      EI = iI(19),
      gI = iI(2228),
      wI = iI(42927),
      MI = iI(38552),
      uI = iI(12309),
      xI = iI(2327),
      kI = iI(42316),
      eI = iI(3445),
      PI = iI(42936),
      DI = iI(2651),
      LI = iI(32),
      XI = iI(42865),
      HI = iI(9704),
      qI = iI(5765),
      hI = iI(55);
    const ZI = [...Object.values(hI.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      KI = {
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
    const yI = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class cI {
      constructor(II) {
        this.source = II, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(HI.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, II.onBindingsChanged((() => {
          this.keyTable = null
        })), II.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(II) {
        return CI(this.keyListeners, II)
      }
      onUnboundKey(II) {
        return this.onKey(((JI, iI, pI, rI, mI, EI) => {
          iI && rI && !pI && II(JI, EI)
        }))
      }
      onActions(II) {
        return CI(this.actionsListeners, II)
      }
      onPointerLock(II) {
        return CI(this.pointerLockListeners, II)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const II = this.source.now();
        for (const [JI, iI] of this.pointersDown) {
          if (II - iI < qI.m) return !0;
          this.pointersDown.delete(JI)
        }
        return !1
      }
      listen(II, JI) {
        this.doc = JI, this.typingTarget = JI.activeElement, this.typing = this.source.isTyping(JI.activeElement), this.pointerLocked = null !== JI.pointerLockElement;
        const iI = {
          capture: !0,
          passive: !0
        };
        II.addEventListener("keydown", (II => {
          this.updateTyping(nI(II)), II.isComposing || this.typing || this.keyDown(II.code, II.altKey || II.ctrlKey || II.metaKey)
        }), iI), II.addEventListener("keyup", (II => {
          this.typing || ("MetaLeft" === II.code || "MetaRight" === II.code ? this.releaseAll() : this.keyUp((0, HI.d)(II.code)))
        }), iI);
        const pI = II => {
          if ("pointerdown" === II.type ? this.pointersDown.set(II.pointerId, this.source.now()) : "pointerup" === II.type && this.pointersDown.delete(II.pointerId), "mouse" === II.pointerType && II.isTrusted) {
            const JI = ("pointerdown" === II.type || 0 !== this.gameButtons) && this.source.isOnGame(nI(II));
            this.setMouseButtons(II.buttons, II.altKey || II.ctrlKey || II.metaKey, JI)
          }
        };
        II.addEventListener("pointerdown", pI, iI), II.addEventListener("pointermove", pI, iI), II.addEventListener("pointerup", pI, iI), II.addEventListener("pointercancel", (II => {
          this.pointersDown.delete(II.pointerId)
        }), iI), II.addEventListener("focusin", (II => {
          this.updateTyping(nI(II))
        }), iI), II.addEventListener("focusout", (II => {
          this.updateTyping(II.relatedTarget)
        }), iI), II.addEventListener("blur", (JI => {
          JI.target === II && this.releaseAll()
        }), iI), JI.addEventListener("visibilitychange", (() => {
          JI.hidden && this.releaseAll()
        })), JI.addEventListener("pointerlockchange", (() => {
          const II = null !== JI.pointerLockElement;
          if (II !== this.pointerLocked) {
            this.pointerLocked = II;
            const JI = this.source.now();
            for (const iI of this.pointerLockListeners) iI(II, JI)
          }
        }))
      }
      keyDown(II, JI) {
        const iI = (0, HI.d)(II);
        if (0 === this.held[iI]) {
          const II = this.source.now();
          this.press(iI, JI, II) && this.updateActionBits(II)
        }
      }
      keyUp(II) {
        const JI = this.source.now();
        this.release(II, JI) && this.updateActionBits(JI)
      }
      setMouseButtons(II, JI, iI) {
        const pI = II ^ this.mouseButtons;
        if (0 === pI) return;
        const rI = pI & II;
        this.gameButtons = this.gameButtons & ~rI & II | (iI ? rI : 0), this.mouseButtons = II, this.mouseShortcut = JI;
        for (const [mI, EI] of yI) 0 !== (pI & mI) && (0 === (II & mI) ? this.keyUp((0, HI.d)(EI)) : !this.typing && this.source.isInPlay() && this.keyDown(EI, JI))
      }
      reconcile() {
        const II = this.playStateChangedAtMs,
          JI = this.typingTarget;
        if (this.updateTyping(function(II) {
            return !1 === (null === II || void 0 === II ? void 0 : II.isConnected)
          }(JI) && null !== this.doc ? this.doc.activeElement : JI), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const iI = Math.max(II, this.lastRecordMs);
        for (let pI = 0; pI < this.held.length; pI++) {
          const II = this.held[pI] - 1;
          II >= 0 && 0 === (2 & II) && (this.held[pI] = 1 + (8 | II))
        }
        for (const [pI, rI] of yI) {
          const II = (0, HI.d)(rI);
          0 !== (this.gameButtons & pI) && 0 === this.held[II] && this.press(II, this.mouseShortcut, iI)
        }
        this.updateActionBits(iI)
      }
      releaseAll() {
        this.pointersDown.clear();
        const II = this.source.now();
        let JI = !1;
        for (let iI = 0; this.heldCount > 0 && iI < this.held.length; iI++) JI = this.release(iI, II) || JI;
        this.mouseButtons = 0, this.gameButtons = 0, JI && this.updateActionBits(II)
      }
      press(II, JI, iI) {
        const pI = this.source.isInPlay(),
          rI = pI ? this.getKeyTable() : null,
          mI = null === rI || JI || 1 === rI.bound[II],
          EI = null !== rI && 0 !== rI.actionBits[II];
        return this.held[II] = 1 + (mI ? 1 : 0) + (pI ? 2 : 0) + (EI ? 4 : 0), this.heldCount++, this.emit(II, !0, mI, pI, EI, iI), EI
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(II, JI) {
        const iI = this.held[II];
        return 0 !== iI && (this.held[II] = 0, this.heldCount--, this.emit(II, !1, 0 !== (iI - 1 & 1), 0 !== (iI - 1 & 2), 0 !== (iI - 1 & 4), JI), 0 !== (iI - 1 & 10))
      }
      updateActionBits(II) {
        let JI = 0;
        if (this.heldCount > 0) {
          const II = this.getKeyTable().actionBits;
          for (let iI = 0; iI < this.held.length; iI++) {
            const pI = this.held[iI];
            0 !== pI && 0 !== (pI - 1 & 10) && (JI |= II[iI])
          }
        }
        if (JI !== this.actionBits) {
          this.actionBits = JI, this.lastRecordMs = Math.max(this.lastRecordMs, II);
          for (const iI of this.actionsListeners) iI(JI, II)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(II, JI) {
          const iI = new Uint8Array(HI.c.length),
            pI = new Uint16Array(HI.c.length);
          iI[0] = 1;
          for (const rI of ZI) iI[(0, HI.d)(rI)] = 1;
          for (const [rI, mI] of Object.entries(II)) {
            if (JI.has(rI)) continue;
            const II = KI[rI],
              EI = void 0 === II ? 0 : (0, HI.h)(II);
            for (const JI of mI) {
              const II = (0, HI.d)(JI);
              iI[II] = 1, 0 !== II && (pI[II] |= EI)
            }
          }
          return {
            bound: iI,
            actionBits: pI
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(II) {
        this.typingTarget = II, this.setTyping(this.source.isTyping(II))
      }
      setTyping(II) {
        II && !this.typing ? (this.typing = !0, this.releaseAll()) : !II && this.typing && this.playStateChanged(), this.typing = II
      }
      emit(II, JI, iI, pI, rI, mI) {
        const EI = HI.c[II];
        this.lastRecordMs = Math.max(this.lastRecordMs, mI);
        for (const gI of this.keyListeners) gI(EI, JI, iI, pI, rI, mI)
      }
    }

    function nI(II) {
      var JI;
      return null !== (JI = II.composedPath()[0]) && void 0 !== JI ? JI : II.target
    }

    function CI(II, JI) {
      return II.push(JI), () => {
        const iI = II.indexOf(JI); - 1 !== iI && II.splice(iI, 1)
      }
    }
    const FI = "replayInput",
      NI = new Set([...DI.F, ...DI.j].filter((II => "replayViewerOpen" !== II && "toggleFreeCam" !== II)));
    let AI = null;

    function VI() {
      var II;
      return (null !== (II = rI.d.get("customButtons")) && void 0 !== II ? II : []).filter(uI.d).map((II => II.keycode))
    }

    function bI() {
      return null === AI && "0" !== String(LI.g.getItem(FI)) && (AI = new cI({
        isInPlay: () => "inGame" === pI.d.get("gameState") && !(0, gI.v)() && !(0, mI.e)() && ! function() {
          var II, JI;
          return !0 === (null === (II = (0, eI.e)()) || void 0 === II || null === (JI = II.client) || void 0 === JI ? void 0 : JI.isReplayMode()) || (0, PI.b)()
        }(),
        isTyping: MI.e,
        getBindings: () => ({
          ...DI.B,
          customButtons: VI(),
          pageKeys: (0, wI.h)()
        }),
        ignoredActions: NI,
        onBindingsChanged: II => {
          EI.p.subscribe("customBindingsChanged", II), rI.d.subscribe("customButtons", II), rI.d.subscribeReset(II), (0, wI.j)(II)
        },
        onPlayStateChanged: II => {
          (0, MI.h)(II), (0, mI.m)(II), (0, gI.G)(II), EI.p.subscribe("appManagerUpdated|gameState", II)
        },
        isOnGame: II => II instanceof Element && (0, xI.p)(II) && !(0, kI.k)(II),
        now: XI.b
      }), AI.listen(window, document)), AI
    }
  },
  42316: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      g: () => DI,
      h: () => rI,
      k: () => gI,
      l: () => MI,
      n: () => kI
    });
    var pI = iI(42324);
    const rI = "data-camera-fade",
      mI = "data-catches-game-presses",
      EI = "data-camera-fade-layer";

    function gI(II) {
      return II instanceof Element && II.hasAttribute(mI)
    }
    let wI = null;

    function MI(II) {
      wI = II
    }

    function uI() {
      const II = document.createElement("div"),
        {
          style: JI
        } = II;
      return JI.position = "absolute", JI.left = "0", JI.right = "0", JI.pointerEvents = "none", II
    }

    function xI(II) {
      const JI = uI();
      return JI.style[II] = "0", JI.style.height = 100 * pI.d + "%", JI.style.background = "#000000", JI.style.pointerEvents = "auto", kI(JI), JI
    }

    function kI(II) {
      II.setAttribute(mI, "");
      const JI = ["touchstart", "touchmove", "touchend", "touchcancel"];
      II.addEventListener("mousedown", PI), II.addEventListener("contextmenu", eI);
      for (const iI of JI) II.addEventListener(iI, eI);
      return () => {
        II.removeAttribute(mI), II.removeEventListener("mousedown", PI), II.removeEventListener("contextmenu", eI);
        for (const iI of JI) II.removeEventListener(iI, eI)
      }
    }

    function eI(II) {
      II.preventDefault(), II.stopPropagation()
    }

    function PI(II) {
      eI(II);
      const JI = document.activeElement;
      JI instanceof HTMLElement && JI !== document.body && JI.blur()
    }
    class DI {
      constructor(II) {
        this.getContainer = II, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(II, JI) {
        var iI;
        if (!this.elements && JI <= 0) return;
        const {
          fade: pI
        } = this.getElements(), rI = null !== (iI = wI) && void 0 !== iI ? iI : this.getContainer();
        pI.parentElement !== rI && rI.appendChild(pI);
        const mI = this.markHost(JI > 0 ? wI : null, JI >= 1);
        (II !== this.colour || JI !== this.alpha || mI) && (II !== this.colour && (pI.style.background = II), pI.style.opacity = String(JI), pI.style.display = JI > 0 ? "" : "none", this.fadeKeeperHosts(JI), this.colour = II, this.alpha = JI)
      }
      fadeKeeperHosts(II) {
        var JI;
        const iI = null === (JI = this.markedHost) || void 0 === JI ? void 0 : JI.parentElement;
        if (iI)
          for (const pI of iI.querySelectorAll("[data-camera-keeper-host]")) pI.style.setProperty("--camera-fade-alpha", String(II))
      }
      setLetterbox(II, JI) {
        if (II === this.letterbox) return;
        if (!this.elements && !II) return;
        const {
          top: iI,
          bottom: pI
        } = this.getElements();
        this.letterbox = II;
        const rI = !JI || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        iI.style.transition = rI, pI.style.transition = rI, iI.style.transform = II ? "translateY(0)" : "translateY(-100%)", pI.style.transform = II ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: II
        } = this;
        II && (this.markHost(null, !1), II.fade.remove(), II.top.remove(), II.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(II, JI) {
        var iI;
        const pI = II !== this.markedHost;
        if (!pI && JI === this.markedCovered) return !1;
        var mI, EI;
        pI && (null === (mI = this.markedHost) || void 0 === mI || null === (EI = mI.parentElement) || void 0 === EI || EI.removeAttribute(rI));
        return null === II || void 0 === II || null === (iI = II.parentElement) || void 0 === iI || iI.setAttribute(rI, JI ? "covered" : ""), this.markedHost = II, this.markedCovered = JI, pI
      }
      getElements() {
        if (this.elements) return this.elements;
        const II = xI("top"),
          JI = xI("bottom");
        II.style.transform = "translateY(-100%)", JI.style.transform = "translateY(100%)";
        const iI = uI();
        iI.style.top = "0", iI.style.bottom = "0", iI.style.display = "none", iI.setAttribute(EI, "");
        const pI = this.getContainer();
        return pI.appendChild(II), pI.appendChild(JI), II.getBoundingClientRect(), this.elements = {
          fade: iI,
          top: II,
          bottom: JI
        }, this.elements
      }
    }
  },
  42324: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      f: () => rI
    });
    const pI = .12,
      rI = 1 - 2 * pI
  },
  42927: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      h: () => gI,
      j: () => wI
    });
    const pI = new Map,
      rI = [];

    function mI() {
      for (const II of rI) II()
    }

    function EI(II) {
      var JI;
      return pI.set(II, (null !== (JI = pI.get(II)) && void 0 !== JI ? JI : 0) + 1), mI(), () => {
        const JI = pI.get(II) - 1;
        0 === JI ? pI.delete(II) : pI.set(II, JI), mI()
      }
    }

    function gI() {
      return [...pI.keys()]
    }

    function wI(II) {
      rI.push(II)
    }
  },
  42936: (II, JI, iI) => {
    iI.d(JI, {
      b: () => kI,
      f: () => gI,
      i: () => xI,
      k: () => MI,
      o: () => EI,
      q: () => uI,
      u: () => wI
    });
    let pI = null,
      rI = null,
      mI = null;

    function EI(II) {
      pI = II
    }

    function gI() {
      return pI
    }

    function wI(II) {
      rI = II
    }

    function MI() {
      return rI
    }

    function uI(II) {
      mI = II
    }

    function xI() {
      return mI
    }

    function kI() {
      var II, JI;
      return !0 === (null === (II = rI) || void 0 === II || null === (JI = II.currentViewer) || void 0 === JI ? void 0 : JI.inPlayback)
    }
  },
  9698: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI,
      d: () => mI,
      e: () => rI,
      i: () => EI,
      j: () => wI,
      n: () => gI
    });
    const pI = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      rI = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      mI = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      EI = 3;

    function gI(II) {
      return void 0 === II ? -1 : rI.indexOf(II)
    }

    function wI(II, JI) {
      return gI(JI) > gI(II) ? JI : II
    }
  },
  9704: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI,
      d: () => mI,
      f: () => gI,
      h: () => MI
    });
    const pI = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((II => `Key${II}`)), ...Array.from({
        length: 10
      }, ((II, JI) => `Digit${JI}`)), ...Array.from({
        length: 12
      }, ((II, JI) => `F${JI+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((II, JI) => `Numpad${JI}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      rI = new Map(pI.map(((II, JI) => [II, JI])));

    function mI(II) {
      var JI;
      return null !== (JI = rI.get(II)) && void 0 !== JI ? JI : 0
    }
    const EI = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function gI(II) {
      return /^Key[A-Z]$/.test(II) ? "letter" : /^(Digit|Numpad)\d$/.test(II) ? "digit" : EI.has(II) ? "symbol" : null
    }
    const wI = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function MI(II) {
      return 1 << wI.indexOf(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);