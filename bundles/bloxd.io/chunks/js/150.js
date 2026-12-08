export const id = 150;
export const ids = [150];
export const modules = {
  40332: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      f: () => GP,
      g: () => SP
    });
    var AP = RP(2160);
    let fP = !1;
    const sP = [];

    function SP(PP) {
      if (PP !== fP) {
        fP = PP;
        for (const PP of sP) PP()
      }
    }

    function GP(PP) {
      sP.push(PP)
    }

    function lP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return fP || (0, AP.isTextEntry)(PP)
    }
  },
  11085: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      f: () => sP
    });
    var AP = RP(2383);
    const fP = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      sP = PP => "string" === typeof PP.icon && "" !== PP.icon && "string" === typeof PP.keycode && fP.test(PP.keycode),
      SP = PP => "Space" === PP ? "_" : AP.d[PP]
  },
  40203: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      h: () => SP,
      k: () => GP
    });
    let AP = !1;
    const fP = [];

    function sP() {
      return AP
    }

    function SP(PP) {
      if (AP === PP) return !1;
      AP = PP;
      for (const JP of fP) JP();
      return !0
    }

    function GP(PP) {
      fP.push(PP)
    }
  },
  44052: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      constructor(PP) {
        this.events = PP, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(PP, JP) {
        if (null === PP) return this.recent.length = 0, void this.endEpisode(JP);
        if (this.sampleSum += PP, this.sampleCount++, this.recent.push(PP), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, PP), this.episode.sum += PP, this.episode.count++), this.recent.length < 5) return;
        const RP = function(PP) {
          let JP = 0;
          for (const RP of PP) JP += RP;
          return JP / PP.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? RP : Math.min(this.minWindowAvg, RP), null === this.episode && RP < 20 ? (this.episode = {
          startedAtMs: JP - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * RP,
          count: 5
        }, this.events.onEpisodeStarted(RP)) : null !== this.episode && RP >= 25 && this.endEpisode(JP)
      }
      endEpisode(PP) {
        if (null === this.episode) return;
        const {
          startedAtMs: JP,
          minFps: RP,
          sum: AP,
          count: fP
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: JP,
          durationMs: PP - JP,
          minFps: sP(RP),
          avgFps: sP(AP / fP)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: fP(this.minWindowAvg),
          fps_avg_bucket: fP(this.sampleSum / this.sampleCount)
        }
      }
    }

    function fP(PP) {
      return PP < 15 ? "<15" : PP < 30 ? "15-30" : PP < 50 ? "30-50" : "50+"
    }

    function sP(PP) {
      return Math.round(10 * PP) / 10
    }
  },
  44033: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP
    });
    var AP = RP(1559);

    function fP(PP) {
      if ("error" === PP.type) {
        const {
          error: JP,
          filename: RP
        } = PP;
        return JP instanceof Error && (RP.startsWith(window.location.origin) || RP.startsWith("wasm://"))
      }
      const JP = PP.reason;
      if (JP instanceof Error) {
        var RP;
        const PP = `${JP.name}: ${JP.message}`;
        return !(0, AP.s)(null !== (RP = JP.stack) && void 0 !== RP ? RP : "") && !(0, AP.m)(PP) && !(0, AP.p)(PP)
      }
      return "string" === typeof JP && !(0, AP.m)(JP)
    }
  },
  44039: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => rP
    });
    var AP = RP(16),
      fP = RP(2437),
      sP = RP(40203),
      SP = RP(23),
      GP = RP(1993),
      lP = RP(43710),
      wP = RP(40332),
      IP = RP(11085),
      gP = RP(2064),
      jP = RP(40312),
      vP = RP(3016),
      yP = RP(44041),
      zP = RP(2378),
      pP = RP(36),
      xP = RP(43972),
      LP = RP(8600),
      HP = RP(4920),
      ZP = RP(2380);
    const nP = [...Object.values(ZP.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      DP = {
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
    const TP = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class hP {
      constructor(PP) {
        this.source = PP, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(LP.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, PP.onBindingsChanged((() => {
          this.keyTable = null
        })), PP.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(PP) {
        return YP(this.keyListeners, PP)
      }
      onUnboundKey(PP) {
        return this.onKey(((JP, RP, AP, fP, sP, SP) => {
          RP && fP && !AP && PP(JP, SP)
        }))
      }
      onActions(PP) {
        return YP(this.actionsListeners, PP)
      }
      onPointerLock(PP) {
        return YP(this.pointerLockListeners, PP)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const PP = this.source.now();
        for (const [JP, RP] of this.pointersDown) {
          if (PP - RP < HP.n) return !0;
          this.pointersDown.delete(JP)
        }
        return !1
      }
      listen(PP, JP) {
        this.doc = JP, this.typingTarget = JP.activeElement, this.typing = this.source.isTyping(JP.activeElement), this.pointerLocked = null !== JP.pointerLockElement;
        const RP = {
          capture: !0,
          passive: !0
        };
        PP.addEventListener("keydown", (PP => {
          this.updateTyping(aP(PP)), PP.isComposing || this.typing || this.keyDown(PP.code, PP.altKey || PP.ctrlKey || PP.metaKey)
        }), RP), PP.addEventListener("keyup", (PP => {
          this.typing || ("MetaLeft" === PP.code || "MetaRight" === PP.code ? this.releaseAll() : this.keyUp((0, LP.e)(PP.code)))
        }), RP);
        const AP = PP => {
          if ("pointerdown" === PP.type ? this.pointersDown.set(PP.pointerId, this.source.now()) : "pointerup" === PP.type && this.pointersDown.delete(PP.pointerId), "mouse" === PP.pointerType && PP.isTrusted) {
            const JP = ("pointerdown" === PP.type || 0 !== this.gameButtons) && this.source.isOnGame(aP(PP));
            this.setMouseButtons(PP.buttons, PP.altKey || PP.ctrlKey || PP.metaKey, JP)
          }
        };
        PP.addEventListener("pointerdown", AP, RP), PP.addEventListener("pointermove", AP, RP), PP.addEventListener("pointerup", AP, RP), PP.addEventListener("pointercancel", (PP => {
          this.pointersDown.delete(PP.pointerId)
        }), RP), PP.addEventListener("focusin", (PP => {
          this.updateTyping(aP(PP))
        }), RP), PP.addEventListener("focusout", (PP => {
          this.updateTyping(PP.relatedTarget)
        }), RP), PP.addEventListener("blur", (JP => {
          JP.target === PP && this.releaseAll()
        }), RP), JP.addEventListener("visibilitychange", (() => {
          JP.hidden && this.releaseAll()
        })), JP.addEventListener("pointerlockchange", (() => {
          const PP = null !== JP.pointerLockElement;
          if (PP !== this.pointerLocked) {
            this.pointerLocked = PP;
            const JP = this.source.now();
            for (const RP of this.pointerLockListeners) RP(PP, JP)
          }
        }))
      }
      keyDown(PP, JP) {
        const RP = (0, LP.e)(PP);
        if (0 === this.held[RP]) {
          const PP = this.source.now();
          this.press(RP, JP, PP) && this.updateActionBits(PP)
        }
      }
      keyUp(PP) {
        const JP = this.source.now();
        this.release(PP, JP) && this.updateActionBits(JP)
      }
      setMouseButtons(PP, JP, RP) {
        const AP = PP ^ this.mouseButtons;
        if (0 === AP) return;
        const fP = AP & PP;
        this.gameButtons = this.gameButtons & ~fP & PP | (RP ? fP : 0), this.mouseButtons = PP, this.mouseShortcut = JP;
        for (const [sP, SP] of TP) 0 !== (AP & sP) && (0 === (PP & sP) ? this.keyUp((0, LP.e)(SP)) : !this.typing && this.source.isInPlay() && this.keyDown(SP, JP))
      }
      reconcile() {
        const PP = this.playStateChangedAtMs,
          JP = this.typingTarget;
        if (this.updateTyping(function(PP) {
            return !1 === (null === PP || void 0 === PP ? void 0 : PP.isConnected)
          }(JP) && null !== this.doc ? this.doc.activeElement : JP), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const RP = Math.max(PP, this.lastRecordMs);
        for (let AP = 0; AP < this.held.length; AP++) {
          const PP = this.held[AP] - 1;
          PP >= 0 && 0 === (2 & PP) && (this.held[AP] = 1 + (8 | PP))
        }
        for (const [AP, fP] of TP) {
          const PP = (0, LP.e)(fP);
          0 !== (this.gameButtons & AP) && 0 === this.held[PP] && this.press(PP, this.mouseShortcut, RP)
        }
        this.updateActionBits(RP)
      }
      releaseAll() {
        this.pointersDown.clear();
        const PP = this.source.now();
        let JP = !1;
        for (let RP = 0; this.heldCount > 0 && RP < this.held.length; RP++) JP = this.release(RP, PP) || JP;
        this.mouseButtons = 0, this.gameButtons = 0, JP && this.updateActionBits(PP)
      }
      press(PP, JP, RP) {
        const AP = this.source.isInPlay(),
          fP = AP ? this.getKeyTable() : null,
          sP = null === fP || JP || 1 === fP.bound[PP],
          SP = null !== fP && 0 !== fP.actionBits[PP];
        return this.held[PP] = 1 + (sP ? 1 : 0) + (AP ? 2 : 0) + (SP ? 4 : 0), this.heldCount++, this.emit(PP, !0, sP, AP, SP, RP), SP
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(PP, JP) {
        const RP = this.held[PP];
        return 0 !== RP && (this.held[PP] = 0, this.heldCount--, this.emit(PP, !1, 0 !== (RP - 1 & 1), 0 !== (RP - 1 & 2), 0 !== (RP - 1 & 4), JP), 0 !== (RP - 1 & 10))
      }
      updateActionBits(PP) {
        let JP = 0;
        if (this.heldCount > 0) {
          const PP = this.getKeyTable().actionBits;
          for (let RP = 0; RP < this.held.length; RP++) {
            const AP = this.held[RP];
            0 !== AP && 0 !== (AP - 1 & 10) && (JP |= PP[RP])
          }
        }
        if (JP !== this.actionBits) {
          this.actionBits = JP, this.lastRecordMs = Math.max(this.lastRecordMs, PP);
          for (const RP of this.actionsListeners) RP(JP, PP)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(PP, JP) {
          const RP = new Uint8Array(LP.d.length),
            AP = new Uint16Array(LP.d.length);
          RP[0] = 1;
          for (const fP of nP) RP[(0, LP.e)(fP)] = 1;
          for (const [fP, sP] of Object.entries(PP)) {
            if (JP.has(fP)) continue;
            const PP = DP[fP],
              SP = void 0 === PP ? 0 : (0, LP.k)(PP);
            for (const JP of sP) {
              const PP = (0, LP.e)(JP);
              RP[PP] = 1, 0 !== PP && (AP[PP] |= SP)
            }
          }
          return {
            bound: RP,
            actionBits: AP
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(PP) {
        this.typingTarget = PP, this.setTyping(this.source.isTyping(PP))
      }
      setTyping(PP) {
        PP && !this.typing ? (this.typing = !0, this.releaseAll()) : !PP && this.typing && this.playStateChanged(), this.typing = PP
      }
      emit(PP, JP, RP, AP, fP, sP) {
        const SP = LP.d[PP];
        this.lastRecordMs = Math.max(this.lastRecordMs, sP);
        for (const GP of this.keyListeners) GP(SP, JP, RP, AP, fP, sP)
      }
    }

    function aP(PP) {
      var JP;
      return null !== (JP = PP.composedPath()[0]) && void 0 !== JP ? JP : PP.target
    }

    function YP(PP, JP) {
      return PP.push(JP), () => {
        const RP = PP.indexOf(JP); - 1 !== RP && PP.splice(RP, 1)
      }
    }
    const iP = "replayInput",
      WP = new Set([...zP.A, ...zP.j].filter((PP => "replayViewerOpen" !== PP && "toggleFreeCam" !== PP)));
    let mP = null;

    function OP() {
      var PP;
      return (null !== (PP = fP.b.get("customButtons")) && void 0 !== PP ? PP : []).filter(IP.f).map((PP => PP.keycode))
    }

    function rP() {
      return null === mP && "0" !== String(pP.h.getItem(iP)) && (mP = new hP({
        isInPlay: () => "inGame" === AP.e.get("gameState") && !(0, GP.n)() && !(0, sP.d)() && ! function() {
          var PP, JP;
          return !0 === (null === (PP = (0, vP.d)()) || void 0 === PP || null === (JP = PP.client) || void 0 === JP ? void 0 : JP.isReplayMode()) || (0, yP.e)()
        }(),
        isTyping: wP.e,
        getBindings: () => ({
          ...zP.s,
          customButtons: OP(),
          pageKeys: (0, lP.d)()
        }),
        ignoredActions: WP,
        onBindingsChanged: PP => {
          SP.m.subscribe("customBindingsChanged", PP), fP.b.subscribe("customButtons", PP), fP.b.subscribeReset(PP), (0, lP.h)(PP)
        },
        onPlayStateChanged: PP => {
          (0, wP.f)(PP), (0, sP.k)(PP), (0, GP.x)(PP), SP.m.subscribe("appManagerUpdated|gameState", PP)
        },
        isOnGame: PP => PP instanceof Element && (0, gP.p)(PP) && !(0, jP.i)(PP),
        now: xP.e
      }), mP.listen(window, document)), mP
    }
  },
  40312: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      d: () => zP,
      h: () => fP,
      i: () => GP,
      m: () => wP,
      o: () => jP
    });
    var AP = RP(40321);
    const fP = "data-camera-fade",
      sP = "data-catches-game-presses",
      SP = "data-camera-fade-layer";

    function GP(PP) {
      return PP instanceof Element && PP.hasAttribute(sP)
    }
    let lP = null;

    function wP(PP) {
      lP = PP
    }

    function IP() {
      const PP = document.createElement("div"),
        {
          style: JP
        } = PP;
      return JP.position = "absolute", JP.left = "0", JP.right = "0", JP.pointerEvents = "none", PP
    }

    function gP(PP) {
      const JP = IP();
      return JP.style[PP] = "0", JP.style.height = 100 * AP.e + "%", JP.style.background = "#000000", JP.style.pointerEvents = "auto", jP(JP), JP
    }

    function jP(PP) {
      PP.setAttribute(sP, "");
      const JP = ["touchstart", "touchmove", "touchend", "touchcancel"];
      PP.addEventListener("mousedown", yP), PP.addEventListener("contextmenu", vP);
      for (const RP of JP) PP.addEventListener(RP, vP);
      return () => {
        PP.removeAttribute(sP), PP.removeEventListener("mousedown", yP), PP.removeEventListener("contextmenu", vP);
        for (const RP of JP) PP.removeEventListener(RP, vP)
      }
    }

    function vP(PP) {
      PP.preventDefault(), PP.stopPropagation()
    }

    function yP(PP) {
      vP(PP);
      const JP = document.activeElement;
      JP instanceof HTMLElement && JP !== document.body && JP.blur()
    }
    class zP {
      constructor(PP) {
        this.getContainer = PP, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(PP, JP) {
        var RP;
        if (!this.elements && JP <= 0) return;
        const {
          fade: AP
        } = this.getElements(), fP = null !== (RP = lP) && void 0 !== RP ? RP : this.getContainer();
        AP.parentElement !== fP && fP.appendChild(AP);
        const sP = this.markHost(JP > 0 ? lP : null, JP >= 1);
        (PP !== this.colour || JP !== this.alpha || sP) && (PP !== this.colour && (AP.style.background = PP), AP.style.opacity = String(JP), AP.style.display = JP > 0 ? "" : "none", this.fadeKeeperHosts(JP), this.colour = PP, this.alpha = JP)
      }
      fadeKeeperHosts(PP) {
        var JP;
        const RP = null === (JP = this.markedHost) || void 0 === JP ? void 0 : JP.parentElement;
        if (RP)
          for (const AP of RP.querySelectorAll("[data-camera-keeper-host]")) AP.style.setProperty("--camera-fade-alpha", String(PP))
      }
      setLetterbox(PP, JP) {
        if (PP === this.letterbox) return;
        if (!this.elements && !PP) return;
        const {
          top: RP,
          bottom: AP
        } = this.getElements();
        this.letterbox = PP;
        const fP = !JP || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        RP.style.transition = fP, AP.style.transition = fP, RP.style.transform = PP ? "translateY(0)" : "translateY(-100%)", AP.style.transform = PP ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: PP
        } = this;
        PP && (this.markHost(null, !1), PP.fade.remove(), PP.top.remove(), PP.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(PP, JP) {
        var RP;
        const AP = PP !== this.markedHost;
        if (!AP && JP === this.markedCovered) return !1;
        var sP, SP;
        AP && (null === (sP = this.markedHost) || void 0 === sP || null === (SP = sP.parentElement) || void 0 === SP || SP.removeAttribute(fP));
        return null === PP || void 0 === PP || null === (RP = PP.parentElement) || void 0 === RP || RP.setAttribute(fP, JP ? "covered" : ""), this.markedHost = PP, this.markedCovered = JP, AP
      }
      getElements() {
        if (this.elements) return this.elements;
        const PP = gP("top"),
          JP = gP("bottom");
        PP.style.transform = "translateY(-100%)", JP.style.transform = "translateY(100%)";
        const RP = IP();
        RP.style.top = "0", RP.style.bottom = "0", RP.style.display = "none", RP.setAttribute(SP, "");
        const AP = this.getContainer();
        return AP.appendChild(PP), AP.appendChild(JP), PP.getBoundingClientRect(), this.elements = {
          fade: RP,
          top: PP,
          bottom: JP
        }, this.elements
      }
    }
  },
  40321: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      h: () => fP,
      j: () => sP
    });
    const AP = .12,
      fP = 1 - 2 * AP;

    function sP(PP) {
      return Math.abs(PP) > fP
    }
  },
  43710: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      d: () => GP,
      h: () => lP
    });
    const AP = new Map,
      fP = [];

    function sP() {
      for (const PP of fP) PP()
    }

    function SP(PP) {
      var JP;
      return AP.set(PP, (null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : 0) + 1), sP(), () => {
        const JP = AP.get(PP) - 1;
        0 === JP ? AP.delete(PP) : AP.set(PP, JP), sP()
      }
    }

    function GP() {
      return [...AP.keys()]
    }

    function lP(PP) {
      fP.push(PP)
    }
  },
  44041: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP,
      h: () => GP,
      i: () => gP,
      k: () => wP,
      o: () => SP,
      p: () => IP,
      t: () => lP
    });
    let AP = null,
      fP = null,
      sP = null;

    function SP(PP) {
      AP = PP
    }

    function GP() {
      return AP
    }

    function lP(PP) {
      fP = PP
    }

    function wP() {
      return fP
    }

    function IP(PP) {
      sP = PP
    }

    function gP() {
      return sP
    }

    function jP() {
      var PP, JP;
      return !0 === (null === (PP = fP) || void 0 === PP || null === (JP = PP.currentViewer) || void 0 === JP ? void 0 : JP.inPlayback)
    }
  },
  8584: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      f: () => sP,
      g: () => fP,
      h: () => SP,
      l: () => lP,
      n: () => GP
    });
    const AP = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      fP = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      sP = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      SP = 3;

    function GP(PP) {
      return void 0 === PP ? -1 : fP.indexOf(PP)
    }

    function lP(PP, JP) {
      return GP(JP) > GP(PP) ? JP : PP
    }
  },
  8600: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      e: () => sP,
      g: () => GP,
      k: () => wP
    });
    const AP = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((PP => `Key${PP}`)), ...Array.from({
        length: 10
      }, ((PP, JP) => `Digit${JP}`)), ...Array.from({
        length: 12
      }, ((PP, JP) => `F${JP+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((PP, JP) => `Numpad${JP}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      fP = new Map(AP.map(((PP, JP) => [PP, JP])));

    function sP(PP) {
      var JP;
      return null !== (JP = fP.get(PP)) && void 0 !== JP ? JP : 0
    }
    const SP = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function GP(PP) {
      return /^Key[A-Z]$/.test(PP) ? "letter" : /^(Digit|Numpad)\d$/.test(PP) ? "digit" : SP.has(PP) ? "symbol" : null
    }
    const lP = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function wP(PP) {
      return 1 << lP.indexOf(PP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);