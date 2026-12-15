export const id = 170;
export const ids = [170];
export const modules = {
  38193: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      e: () => tD,
      i: () => zD,
      l: () => dD,
      o: () => jD,
      r: () => xD
    });
    var kD = FD(2481);
    let sD = !1;
    const UD = [];

    function xD(DD) {
      if (DD !== sD) {
        sD = DD;
        for (const DD of UD) DD()
      }
    }

    function dD(DD) {
      UD.push(DD)
    }

    function uD() {
      return sD
    }
    const pD = [];

    function zD() {
      for (const DD of pD) DD()
    }

    function jD(DD) {
      pD.push(DD)
    }

    function tD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return sD || (0, kD.isTextEntry)(DD)
    }
  },
  11966: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      d: () => UD
    });
    var kD = FD(2688);
    const sD = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      UD = DD => "string" === typeof DD.icon && "" !== DD.icon && "string" === typeof DD.keycode && sD.test(DD.keycode),
      xD = DD => "Space" === DD ? "_" : kD.i[DD]
  },
  41869: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      e: () => xD,
      i: () => dD
    });
    let kD = !1;
    const sD = [];

    function UD() {
      return kD
    }

    function xD(DD) {
      if (kD === DD) return !1;
      kD = DD;
      for (const JD of sD) JD();
      return !0
    }

    function dD(DD) {
      sD.push(DD)
    }
  },
  42604: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    class kD {
      constructor(DD) {
        this.events = DD, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(DD, JD) {
        if (null === DD) return this.recent.length = 0, void this.endEpisode(JD);
        if (this.sampleSum += DD, this.sampleCount++, this.recent.push(DD), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, DD), this.episode.sum += DD, this.episode.count++), this.recent.length < 5) return;
        const FD = function(DD) {
          let JD = 0;
          for (const FD of DD) JD += FD;
          return JD / DD.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? FD : Math.min(this.minWindowAvg, FD), null === this.episode && FD < 20 ? (this.episode = {
          startedAtMs: JD - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * FD,
          count: 5
        }, this.events.onEpisodeStarted(FD)) : null !== this.episode && FD >= 25 && this.endEpisode(JD)
      }
      endEpisode(DD) {
        if (null === this.episode) return;
        const {
          startedAtMs: JD,
          minFps: FD,
          sum: kD,
          count: sD
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: JD,
          durationMs: DD - JD,
          minFps: UD(FD),
          avgFps: UD(kD / sD)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: sD(this.minWindowAvg),
          fps_avg_bucket: sD(this.sampleSum / this.sampleCount)
        }
      }
    }

    function sD(DD) {
      return DD < 15 ? "<15" : DD < 30 ? "15-30" : DD < 50 ? "30-50" : "50+"
    }

    function UD(DD) {
      return Math.round(10 * DD) / 10
    }
  },
  42578: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(1625);

    function sD(DD) {
      if ("error" === DD.type) {
        const {
          error: JD,
          filename: FD
        } = DD;
        return JD instanceof Error && (FD.startsWith(window.location.origin) || FD.startsWith("wasm://"))
      }
      const JD = DD.reason;
      if (JD instanceof Error) {
        var FD;
        const DD = `${JD.name}: ${JD.message}`;
        return !(0, kD.o)(null !== (FD = JD.stack) && void 0 !== FD ? FD : "") && !(0, kD.k)(DD) && !(0, kD.n)(DD)
      }
      return "string" === typeof JD && !(0, kD.k)(JD)
    }
  },
  42581: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => iD
    });
    var kD = FD(18),
      sD = FD(2742),
      UD = FD(41869),
      xD = FD(22),
      dD = FD(2088),
      uD = FD(42584),
      pD = FD(38193),
      zD = FD(11966),
      jD = FD(2192),
      tD = FD(41976),
      eD = FD(3278),
      yD = FD(42593),
      hD = FD(2686),
      rD = FD(27),
      GD = FD(42517),
      BD = FD(9349),
      LD = FD(5495),
      SD = FD(48);
    const fD = [...Object.values(SD.j).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      nD = {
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
    const qD = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class ID {
      constructor(DD) {
        this.source = DD, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(BD.e.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, DD.onBindingsChanged((() => {
          this.keyTable = null
        })), DD.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(DD) {
        return CD(this.keyListeners, DD)
      }
      onUnboundKey(DD) {
        return this.onKey(((JD, FD, kD, sD, UD, xD) => {
          FD && sD && !kD && DD(JD, xD)
        }))
      }
      onActions(DD) {
        return CD(this.actionsListeners, DD)
      }
      onPointerLock(DD) {
        return CD(this.pointerLockListeners, DD)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const DD = this.source.now();
        for (const [JD, FD] of this.pointersDown) {
          if (DD - FD < LD.e) return !0;
          this.pointersDown.delete(JD)
        }
        return !1
      }
      listen(DD, JD) {
        this.doc = JD, this.typingTarget = JD.activeElement, this.typing = this.source.isTyping(JD.activeElement), this.pointerLocked = null !== JD.pointerLockElement;
        const FD = {
          capture: !0,
          passive: !0
        };
        DD.addEventListener("keydown", (DD => {
          this.updateTyping(cD(DD)), DD.isComposing || this.typing || this.keyDown(DD.code, DD.altKey || DD.ctrlKey || DD.metaKey)
        }), FD), DD.addEventListener("keyup", (DD => {
          this.typing || ("MetaLeft" === DD.code || "MetaRight" === DD.code ? this.releaseAll() : this.keyUp((0, BD.i)(DD.code)))
        }), FD);
        const kD = DD => {
          if ("pointerdown" === DD.type ? this.pointersDown.set(DD.pointerId, this.source.now()) : "pointerup" === DD.type && this.pointersDown.delete(DD.pointerId), "mouse" === DD.pointerType && DD.isTrusted) {
            const JD = ("pointerdown" === DD.type || 0 !== this.gameButtons) && this.source.isOnGame(cD(DD));
            this.setMouseButtons(DD.buttons, DD.altKey || DD.ctrlKey || DD.metaKey, JD)
          }
        };
        DD.addEventListener("pointerdown", kD, FD), DD.addEventListener("pointermove", kD, FD), DD.addEventListener("pointerup", kD, FD), DD.addEventListener("pointercancel", (DD => {
          this.pointersDown.delete(DD.pointerId)
        }), FD), DD.addEventListener("focusin", (DD => {
          this.updateTyping(cD(DD))
        }), FD), DD.addEventListener("focusout", (DD => {
          this.updateTyping(DD.relatedTarget)
        }), FD), DD.addEventListener("blur", (JD => {
          JD.target === DD && this.releaseAll()
        }), FD), JD.addEventListener("visibilitychange", (() => {
          JD.hidden && this.releaseAll()
        })), JD.addEventListener("pointerlockchange", (() => {
          const DD = null !== JD.pointerLockElement;
          if (DD !== this.pointerLocked) {
            this.pointerLocked = DD;
            const JD = this.source.now();
            for (const FD of this.pointerLockListeners) FD(DD, JD)
          }
        }))
      }
      keyDown(DD, JD) {
        const FD = (0, BD.i)(DD);
        if (0 === this.held[FD]) {
          const DD = this.source.now();
          this.press(FD, JD, DD) && this.updateActionBits(DD)
        }
      }
      keyUp(DD) {
        const JD = this.source.now();
        this.release(DD, JD) && this.updateActionBits(JD)
      }
      setMouseButtons(DD, JD, FD) {
        const kD = DD ^ this.mouseButtons;
        if (0 === kD) return;
        const sD = kD & DD;
        this.gameButtons = this.gameButtons & ~sD & DD | (FD ? sD : 0), this.mouseButtons = DD, this.mouseShortcut = JD;
        for (const [UD, xD] of qD) 0 !== (kD & UD) && (0 === (DD & UD) ? this.keyUp((0, BD.i)(xD)) : !this.typing && this.source.isInPlay() && this.keyDown(xD, JD))
      }
      reconcile() {
        const DD = this.playStateChangedAtMs,
          JD = this.typingTarget;
        if (this.updateTyping(function(DD) {
            return !1 === (null === DD || void 0 === DD ? void 0 : DD.isConnected)
          }(JD) && null !== this.doc ? this.doc.activeElement : JD), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const FD = Math.max(DD, this.lastRecordMs);
        for (let kD = 0; kD < this.held.length; kD++) {
          const DD = this.held[kD] - 1;
          DD >= 0 && 0 === (2 & DD) && (this.held[kD] = 1 + (8 | DD))
        }
        for (const [kD, sD] of qD) {
          const DD = (0, BD.i)(sD);
          0 !== (this.gameButtons & kD) && 0 === this.held[DD] && this.press(DD, this.mouseShortcut, FD)
        }
        this.updateActionBits(FD)
      }
      releaseAll() {
        this.pointersDown.clear();
        const DD = this.source.now();
        let JD = !1;
        for (let FD = 0; this.heldCount > 0 && FD < this.held.length; FD++) JD = this.release(FD, DD) || JD;
        this.mouseButtons = 0, this.gameButtons = 0, JD && this.updateActionBits(DD)
      }
      press(DD, JD, FD) {
        const kD = this.source.isInPlay(),
          sD = kD ? this.getKeyTable() : null,
          UD = null === sD || JD || 1 === sD.bound[DD],
          xD = null !== sD && 0 !== sD.actionBits[DD];
        return this.held[DD] = 1 + (UD ? 1 : 0) + (kD ? 2 : 0) + (xD ? 4 : 0), this.heldCount++, this.emit(DD, !0, UD, kD, xD, FD), xD
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(DD, JD) {
        const FD = this.held[DD];
        return 0 !== FD && (this.held[DD] = 0, this.heldCount--, this.emit(DD, !1, 0 !== (FD - 1 & 1), 0 !== (FD - 1 & 2), 0 !== (FD - 1 & 4), JD), 0 !== (FD - 1 & 10))
      }
      updateActionBits(DD) {
        let JD = 0;
        if (this.heldCount > 0) {
          const DD = this.getKeyTable().actionBits;
          for (let FD = 0; FD < this.held.length; FD++) {
            const kD = this.held[FD];
            0 !== kD && 0 !== (kD - 1 & 10) && (JD |= DD[FD])
          }
        }
        if (JD !== this.actionBits) {
          this.actionBits = JD, this.lastRecordMs = Math.max(this.lastRecordMs, DD);
          for (const FD of this.actionsListeners) FD(JD, DD)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(DD, JD) {
          const FD = new Uint8Array(BD.e.length),
            kD = new Uint16Array(BD.e.length);
          FD[0] = 1;
          for (const sD of fD) FD[(0, BD.i)(sD)] = 1;
          for (const [sD, UD] of Object.entries(DD)) {
            if (JD.has(sD)) continue;
            const DD = nD[sD],
              xD = void 0 === DD ? 0 : (0, BD.l)(DD);
            for (const JD of UD) {
              const DD = (0, BD.i)(JD);
              FD[DD] = 1, 0 !== DD && (kD[DD] |= xD)
            }
          }
          return {
            bound: FD,
            actionBits: kD
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(DD) {
        this.typingTarget = DD, this.setTyping(this.source.isTyping(DD))
      }
      setTyping(DD) {
        DD && !this.typing ? (this.typing = !0, this.releaseAll()) : !DD && this.typing && this.playStateChanged(), this.typing = DD
      }
      emit(DD, JD, FD, kD, sD, UD) {
        const xD = BD.e[DD];
        this.lastRecordMs = Math.max(this.lastRecordMs, UD);
        for (const dD of this.keyListeners) dD(xD, JD, FD, kD, sD, UD)
      }
    }

    function cD(DD) {
      var JD;
      return null !== (JD = DD.composedPath()[0]) && void 0 !== JD ? JD : DD.target
    }

    function CD(DD, JD) {
      return DD.push(JD), () => {
        const FD = DD.indexOf(JD); - 1 !== FD && DD.splice(FD, 1)
      }
    }
    const ZD = "replayInput",
      VD = new Set([...hD.A, ...hD.i].filter((DD => "replayViewerOpen" !== DD && "toggleFreeCam" !== DD)));
    let bD = null;

    function TD() {
      var DD;
      return (null !== (DD = sD.e.get("customButtons")) && void 0 !== DD ? DD : []).filter(zD.d).map((DD => DD.keycode))
    }

    function iD() {
      return null === bD && "0" !== String(rD.h.getItem(ZD)) && (bD = new ID({
        isInPlay: () => "inGame" === kD.e.get("gameState") && !(0, dD.t)() && !(0, UD.b)() && ! function() {
          var DD, JD;
          return !0 === (null === (DD = (0, eD.d)()) || void 0 === DD || null === (JD = DD.client) || void 0 === JD ? void 0 : JD.isReplayMode()) || (0, yD.c)()
        }(),
        isTyping: pD.e,
        getBindings: () => ({
          ...hD.t,
          customButtons: TD(),
          pageKeys: (0, uD.g)()
        }),
        ignoredActions: VD,
        onBindingsChanged: DD => {
          xD.h.subscribe("customBindingsChanged", DD), sD.e.subscribe("customButtons", DD), sD.e.subscribeReset(DD), (0, uD.h)(DD)
        },
        onPlayStateChanged: DD => {
          (0, pD.l)(DD), (0, UD.i)(DD), (0, dD.G)(DD), xD.h.subscribe("appManagerUpdated|gameState", DD)
        },
        isOnGame: DD => DD instanceof Element && (0, jD.k)(DD) && !(0, tD.l)(DD),
        now: GD.e
      }), bD.listen(window, document)), bD
    }
  },
  41976: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      e: () => hD,
      h: () => sD,
      l: () => dD,
      n: () => pD,
      o: () => tD
    });
    var kD = FD(41981);
    const sD = "data-camera-fade",
      UD = "data-catches-game-presses",
      xD = "data-camera-fade-layer";

    function dD(DD) {
      return DD instanceof Element && DD.hasAttribute(UD)
    }
    let uD = null;

    function pD(DD) {
      uD = DD
    }

    function zD() {
      const DD = document.createElement("div"),
        {
          style: JD
        } = DD;
      return JD.position = "absolute", JD.left = "0", JD.right = "0", JD.pointerEvents = "none", DD
    }

    function jD(DD) {
      const JD = zD();
      return JD.style[DD] = "0", JD.style.height = 100 * kD.e + "%", JD.style.background = "#000000", JD.style.pointerEvents = "auto", tD(JD), JD
    }

    function tD(DD) {
      DD.setAttribute(UD, "");
      const JD = ["touchstart", "touchmove", "touchend", "touchcancel"];
      DD.addEventListener("mousedown", yD), DD.addEventListener("contextmenu", eD);
      for (const FD of JD) DD.addEventListener(FD, eD);
      return () => {
        DD.removeAttribute(UD), DD.removeEventListener("mousedown", yD), DD.removeEventListener("contextmenu", eD);
        for (const FD of JD) DD.removeEventListener(FD, eD)
      }
    }

    function eD(DD) {
      DD.preventDefault(), DD.stopPropagation()
    }

    function yD(DD) {
      eD(DD);
      const JD = document.activeElement;
      JD instanceof HTMLElement && JD !== document.body && JD.blur()
    }
    class hD {
      constructor(DD) {
        this.getContainer = DD, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(DD, JD) {
        var FD;
        if (!this.elements && JD <= 0) return;
        const {
          fade: kD
        } = this.getElements(), sD = null !== (FD = uD) && void 0 !== FD ? FD : this.getContainer();
        kD.parentElement !== sD && sD.appendChild(kD);
        const UD = this.markHost(JD > 0 ? uD : null, JD >= 1);
        (DD !== this.colour || JD !== this.alpha || UD) && (DD !== this.colour && (kD.style.background = DD), kD.style.opacity = String(JD), kD.style.display = JD > 0 ? "" : "none", this.fadeKeeperHosts(JD), this.colour = DD, this.alpha = JD)
      }
      fadeKeeperHosts(DD) {
        var JD;
        const FD = null === (JD = this.markedHost) || void 0 === JD ? void 0 : JD.parentElement;
        if (FD)
          for (const kD of FD.querySelectorAll("[data-camera-keeper-host]")) kD.style.setProperty("--camera-fade-alpha", String(DD))
      }
      setLetterbox(DD, JD) {
        if (DD === this.letterbox) return;
        if (!this.elements && !DD) return;
        const {
          top: FD,
          bottom: kD
        } = this.getElements();
        this.letterbox = DD;
        const sD = !JD || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        FD.style.transition = sD, kD.style.transition = sD, FD.style.transform = DD ? "translateY(0)" : "translateY(-100%)", kD.style.transform = DD ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: DD
        } = this;
        DD && (this.markHost(null, !1), DD.fade.remove(), DD.top.remove(), DD.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(DD, JD) {
        var FD;
        const kD = DD !== this.markedHost;
        if (!kD && JD === this.markedCovered) return !1;
        var UD, xD;
        kD && (null === (UD = this.markedHost) || void 0 === UD || null === (xD = UD.parentElement) || void 0 === xD || xD.removeAttribute(sD));
        return null === DD || void 0 === DD || null === (FD = DD.parentElement) || void 0 === FD || FD.setAttribute(sD, JD ? "covered" : ""), this.markedHost = DD, this.markedCovered = JD, kD
      }
      getElements() {
        if (this.elements) return this.elements;
        const DD = jD("top"),
          JD = jD("bottom");
        DD.style.transform = "translateY(-100%)", JD.style.transform = "translateY(100%)";
        const FD = zD();
        FD.style.top = "0", FD.style.bottom = "0", FD.style.display = "none", FD.setAttribute(xD, "");
        const kD = this.getContainer();
        return kD.appendChild(DD), kD.appendChild(JD), DD.getBoundingClientRect(), this.elements = {
          fade: FD,
          top: DD,
          bottom: JD
        }, this.elements
      }
    }
  },
  41981: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD,
      f: () => sD
    });
    const kD = .12,
      sD = 1 - 2 * kD
  },
  42584: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      g: () => dD,
      h: () => uD
    });
    const kD = new Map,
      sD = [];

    function UD() {
      for (const DD of sD) DD()
    }

    function xD(DD) {
      var JD;
      return kD.set(DD, (null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : 0) + 1), UD(), () => {
        const JD = kD.get(DD) - 1;
        0 === JD ? kD.delete(DD) : kD.set(DD, JD), UD()
      }
    }

    function dD() {
      return [...kD.keys()]
    }

    function uD(DD) {
      sD.push(DD)
    }
  },
  42593: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => tD,
      e: () => dD,
      h: () => jD,
      k: () => pD,
      o: () => xD,
      q: () => zD,
      t: () => uD
    });
    let kD = null,
      sD = null,
      UD = null;

    function xD(DD) {
      kD = DD
    }

    function dD() {
      return kD
    }

    function uD(DD) {
      sD = DD
    }

    function pD() {
      return sD
    }

    function zD(DD) {
      UD = DD
    }

    function jD() {
      return UD
    }

    function tD() {
      var DD, JD;
      return !0 === (null === (DD = sD) || void 0 === DD || null === (JD = DD.currentViewer) || void 0 === JD ? void 0 : JD.inPlayback)
    }
  },
  9339: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD,
      e: () => UD,
      g: () => sD,
      j: () => xD,
      l: () => uD,
      o: () => dD
    });
    const kD = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      sD = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      UD = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      xD = 3;

    function dD(DD) {
      return void 0 === DD ? -1 : sD.indexOf(DD)
    }

    function uD(DD, JD) {
      return dD(JD) > dD(DD) ? JD : DD
    }
  },
  9349: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD,
      i: () => UD,
      j: () => dD,
      l: () => pD
    });
    const kD = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((DD => `Key${DD}`)), ...Array.from({
        length: 10
      }, ((DD, JD) => `Digit${JD}`)), ...Array.from({
        length: 12
      }, ((DD, JD) => `F${JD+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((DD, JD) => `Numpad${JD}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      sD = new Map(kD.map(((DD, JD) => [DD, JD])));

    function UD(DD) {
      var JD;
      return null !== (JD = sD.get(DD)) && void 0 !== JD ? JD : 0
    }
    const xD = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function dD(DD) {
      return /^Key[A-Z]$/.test(DD) ? "letter" : /^(Digit|Numpad)\d$/.test(DD) ? "digit" : xD.has(DD) ? "symbol" : null
    }
    const uD = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function pD(DD) {
      return 1 << uD.indexOf(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);