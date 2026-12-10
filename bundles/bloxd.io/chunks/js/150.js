export const id = 150;
export const ids = [150];
export const modules = {
  37258: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      d: () => dN,
      e: () => fN,
      h: () => KN,
      j: () => rN,
      n: () => uN
    });
    var tN = eN(2152);
    let ON = !1;
    const VN = [];

    function uN(NN) {
      if (NN !== ON) {
        ON = NN;
        for (const NN of VN) NN()
      }
    }

    function KN(NN) {
      VN.push(NN)
    }

    function HN() {
      return ON
    }
    const FN = [];

    function fN() {
      for (const NN of FN) NN()
    }

    function rN(NN) {
      FN.push(NN)
    }

    function dN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return ON || (0, tN.isTextEntry)(NN)
    }
  },
  11545: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      c: () => VN
    });
    var tN = eN(2409);
    const ON = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      VN = NN => "string" === typeof NN.icon && "" !== NN.icon && "string" === typeof NN.keycode && ON.test(NN.keycode),
      uN = NN => "Space" === NN ? "_" : tN.i[NN]
  },
  40561: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      g: () => uN,
      h: () => KN
    });
    let tN = !1;
    const ON = [];

    function VN() {
      return tN
    }

    function uN(NN) {
      if (tN === NN) return !1;
      tN = NN;
      for (const nN of ON) nN();
      return !0
    }

    function KN(NN) {
      ON.push(NN)
    }
  },
  44315: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN
    });
    class tN {
      constructor(NN) {
        this.events = NN, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(NN, nN) {
        if (null === NN) return this.recent.length = 0, void this.endEpisode(nN);
        if (this.sampleSum += NN, this.sampleCount++, this.recent.push(NN), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, NN), this.episode.sum += NN, this.episode.count++), this.recent.length < 5) return;
        const eN = function(NN) {
          let nN = 0;
          for (const eN of NN) nN += eN;
          return nN / NN.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? eN : Math.min(this.minWindowAvg, eN), null === this.episode && eN < 20 ? (this.episode = {
          startedAtMs: nN - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * eN,
          count: 5
        }, this.events.onEpisodeStarted(eN)) : null !== this.episode && eN >= 25 && this.endEpisode(nN)
      }
      endEpisode(NN) {
        if (null === this.episode) return;
        const {
          startedAtMs: nN,
          minFps: eN,
          sum: tN,
          count: ON
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: nN,
          durationMs: NN - nN,
          minFps: VN(eN),
          avgFps: VN(tN / ON)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: ON(this.minWindowAvg),
          fps_avg_bucket: ON(this.sampleSum / this.sampleCount)
        }
      }
    }

    function ON(NN) {
      return NN < 15 ? "<15" : NN < 30 ? "15-30" : NN < 50 ? "30-50" : "50+"
    }

    function VN(NN) {
      return Math.round(10 * NN) / 10
    }
  },
  44289: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    var tN = eN(1553);

    function ON(NN) {
      if ("error" === NN.type) {
        const {
          error: nN,
          filename: eN
        } = NN;
        return nN instanceof Error && (eN.startsWith(window.location.origin) || eN.startsWith("wasm://"))
      }
      const nN = NN.reason;
      if (nN instanceof Error) {
        var eN;
        const NN = `${nN.name}: ${nN.message}`;
        return !(0, tN.m)(null !== (eN = nN.stack) && void 0 !== eN ? eN : "") && !(0, tN.g)(NN) && !(0, tN.j)(NN)
      }
      return "string" === typeof nN && !(0, tN.g)(nN)
    }
  },
  44294: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => yN
    });
    var tN = eN(21),
      ON = eN(2468),
      VN = eN(40561),
      uN = eN(27),
      KN = eN(2004),
      HN = eN(43992),
      FN = eN(37258),
      fN = eN(11545),
      rN = eN(2082),
      dN = eN(40653),
      LN = eN(3125),
      BN = eN(44303),
      jN = eN(2400),
      TN = eN(40),
      hN = eN(44236),
      RN = eN(9001),
      XN = eN(5211),
      YN = eN(65);
    const gN = [...Object.values(YN.h).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      JN = {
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
    const iN = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class wN {
      constructor(NN) {
        this.source = NN, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(RN.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, NN.onBindingsChanged((() => {
          this.keyTable = null
        })), NN.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(NN) {
        return bN(this.keyListeners, NN)
      }
      onUnboundKey(NN) {
        return this.onKey(((nN, eN, tN, ON, VN, uN) => {
          eN && ON && !tN && NN(nN, uN)
        }))
      }
      onActions(NN) {
        return bN(this.actionsListeners, NN)
      }
      onPointerLock(NN) {
        return bN(this.pointerLockListeners, NN)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const NN = this.source.now();
        for (const [nN, eN] of this.pointersDown) {
          if (NN - eN < XN.j) return !0;
          this.pointersDown.delete(nN)
        }
        return !1
      }
      listen(NN, nN) {
        this.doc = nN, this.typingTarget = nN.activeElement, this.typing = this.source.isTyping(nN.activeElement), this.pointerLocked = null !== nN.pointerLockElement;
        const eN = {
          capture: !0,
          passive: !0
        };
        NN.addEventListener("keydown", (NN => {
          this.updateTyping(ZN(NN)), NN.isComposing || this.typing || this.keyDown(NN.code, NN.altKey || NN.ctrlKey || NN.metaKey)
        }), eN), NN.addEventListener("keyup", (NN => {
          this.typing || ("MetaLeft" === NN.code || "MetaRight" === NN.code ? this.releaseAll() : this.keyUp((0, RN.c)(NN.code)))
        }), eN);
        const tN = NN => {
          if ("pointerdown" === NN.type ? this.pointersDown.set(NN.pointerId, this.source.now()) : "pointerup" === NN.type && this.pointersDown.delete(NN.pointerId), "mouse" === NN.pointerType && NN.isTrusted) {
            const nN = ("pointerdown" === NN.type || 0 !== this.gameButtons) && this.source.isOnGame(ZN(NN));
            this.setMouseButtons(NN.buttons, NN.altKey || NN.ctrlKey || NN.metaKey, nN)
          }
        };
        NN.addEventListener("pointerdown", tN, eN), NN.addEventListener("pointermove", tN, eN), NN.addEventListener("pointerup", tN, eN), NN.addEventListener("pointercancel", (NN => {
          this.pointersDown.delete(NN.pointerId)
        }), eN), NN.addEventListener("focusin", (NN => {
          this.updateTyping(ZN(NN))
        }), eN), NN.addEventListener("focusout", (NN => {
          this.updateTyping(NN.relatedTarget)
        }), eN), NN.addEventListener("blur", (nN => {
          nN.target === NN && this.releaseAll()
        }), eN), nN.addEventListener("visibilitychange", (() => {
          nN.hidden && this.releaseAll()
        })), nN.addEventListener("pointerlockchange", (() => {
          const NN = null !== nN.pointerLockElement;
          if (NN !== this.pointerLocked) {
            this.pointerLocked = NN;
            const nN = this.source.now();
            for (const eN of this.pointerLockListeners) eN(NN, nN)
          }
        }))
      }
      keyDown(NN, nN) {
        const eN = (0, RN.c)(NN);
        if (0 === this.held[eN]) {
          const NN = this.source.now();
          this.press(eN, nN, NN) && this.updateActionBits(NN)
        }
      }
      keyUp(NN) {
        const nN = this.source.now();
        this.release(NN, nN) && this.updateActionBits(nN)
      }
      setMouseButtons(NN, nN, eN) {
        const tN = NN ^ this.mouseButtons;
        if (0 === tN) return;
        const ON = tN & NN;
        this.gameButtons = this.gameButtons & ~ON & NN | (eN ? ON : 0), this.mouseButtons = NN, this.mouseShortcut = nN;
        for (const [VN, uN] of iN) 0 !== (tN & VN) && (0 === (NN & VN) ? this.keyUp((0, RN.c)(uN)) : !this.typing && this.source.isInPlay() && this.keyDown(uN, nN))
      }
      reconcile() {
        const NN = this.playStateChangedAtMs,
          nN = this.typingTarget;
        if (this.updateTyping(function(NN) {
            return !1 === (null === NN || void 0 === NN ? void 0 : NN.isConnected)
          }(nN) && null !== this.doc ? this.doc.activeElement : nN), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const eN = Math.max(NN, this.lastRecordMs);
        for (let tN = 0; tN < this.held.length; tN++) {
          const NN = this.held[tN] - 1;
          NN >= 0 && 0 === (2 & NN) && (this.held[tN] = 1 + (8 | NN))
        }
        for (const [tN, ON] of iN) {
          const NN = (0, RN.c)(ON);
          0 !== (this.gameButtons & tN) && 0 === this.held[NN] && this.press(NN, this.mouseShortcut, eN)
        }
        this.updateActionBits(eN)
      }
      releaseAll() {
        this.pointersDown.clear();
        const NN = this.source.now();
        let nN = !1;
        for (let eN = 0; this.heldCount > 0 && eN < this.held.length; eN++) nN = this.release(eN, NN) || nN;
        this.mouseButtons = 0, this.gameButtons = 0, nN && this.updateActionBits(NN)
      }
      press(NN, nN, eN) {
        const tN = this.source.isInPlay(),
          ON = tN ? this.getKeyTable() : null,
          VN = null === ON || nN || 1 === ON.bound[NN],
          uN = null !== ON && 0 !== ON.actionBits[NN];
        return this.held[NN] = 1 + (VN ? 1 : 0) + (tN ? 2 : 0) + (uN ? 4 : 0), this.heldCount++, this.emit(NN, !0, VN, tN, uN, eN), uN
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(NN, nN) {
        const eN = this.held[NN];
        return 0 !== eN && (this.held[NN] = 0, this.heldCount--, this.emit(NN, !1, 0 !== (eN - 1 & 1), 0 !== (eN - 1 & 2), 0 !== (eN - 1 & 4), nN), 0 !== (eN - 1 & 10))
      }
      updateActionBits(NN) {
        let nN = 0;
        if (this.heldCount > 0) {
          const NN = this.getKeyTable().actionBits;
          for (let eN = 0; eN < this.held.length; eN++) {
            const tN = this.held[eN];
            0 !== tN && 0 !== (tN - 1 & 10) && (nN |= NN[eN])
          }
        }
        if (nN !== this.actionBits) {
          this.actionBits = nN, this.lastRecordMs = Math.max(this.lastRecordMs, NN);
          for (const eN of this.actionsListeners) eN(nN, NN)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(NN, nN) {
          const eN = new Uint8Array(RN.b.length),
            tN = new Uint16Array(RN.b.length);
          eN[0] = 1;
          for (const ON of gN) eN[(0, RN.c)(ON)] = 1;
          for (const [ON, VN] of Object.entries(NN)) {
            if (nN.has(ON)) continue;
            const NN = JN[ON],
              uN = void 0 === NN ? 0 : (0, RN.e)(NN);
            for (const nN of VN) {
              const NN = (0, RN.c)(nN);
              eN[NN] = 1, 0 !== NN && (tN[NN] |= uN)
            }
          }
          return {
            bound: eN,
            actionBits: tN
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(NN) {
        this.typingTarget = NN, this.setTyping(this.source.isTyping(NN))
      }
      setTyping(NN) {
        NN && !this.typing ? (this.typing = !0, this.releaseAll()) : !NN && this.typing && this.playStateChanged(), this.typing = NN
      }
      emit(NN, nN, eN, tN, ON, VN) {
        const uN = RN.b[NN];
        this.lastRecordMs = Math.max(this.lastRecordMs, VN);
        for (const KN of this.keyListeners) KN(uN, nN, eN, tN, ON, VN)
      }
    }

    function ZN(NN) {
      var nN;
      return null !== (nN = NN.composedPath()[0]) && void 0 !== nN ? nN : NN.target
    }

    function bN(NN, nN) {
      return NN.push(nN), () => {
        const eN = NN.indexOf(nN); - 1 !== eN && NN.splice(eN, 1)
      }
    }
    const GN = "replayInput",
      sN = new Set([...jN.z, ...jN.k].filter((NN => "replayViewerOpen" !== NN && "toggleFreeCam" !== NN)));
    let cN = null;

    function oN() {
      var NN;
      return (null !== (NN = ON.e.get("customButtons")) && void 0 !== NN ? NN : []).filter(fN.c).map((NN => NN.keycode))
    }

    function yN() {
      return null === cN && "0" !== String(TN.h.getItem(GN)) && (cN = new wN({
        isInPlay: () => "inGame" === tN.d.get("gameState") && !(0, KN.s)() && !(0, VN.c)() && ! function() {
          var NN, nN;
          return !0 === (null === (NN = (0, LN.c)()) || void 0 === NN || null === (nN = NN.client) || void 0 === nN ? void 0 : nN.isReplayMode()) || (0, BN.c)()
        }(),
        isTyping: FN.d,
        getBindings: () => ({
          ...jN.s,
          customButtons: oN(),
          pageKeys: (0, HN.e)()
        }),
        ignoredActions: sN,
        onBindingsChanged: NN => {
          uN.k.subscribe("customBindingsChanged", NN), ON.e.subscribe("customButtons", NN), ON.e.subscribeReset(NN), (0, HN.g)(NN)
        },
        onPlayStateChanged: NN => {
          (0, FN.h)(NN), (0, VN.h)(NN), (0, KN.H)(NN), uN.k.subscribe("appManagerUpdated|gameState", NN)
        },
        isOnGame: NN => NN instanceof Element && (0, rN.p)(NN) && !(0, dN.o)(NN),
        now: hN.c
      }), cN.listen(window, document)), cN
    }
  },
  40653: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN,
      h: () => jN,
      l: () => ON,
      o: () => KN,
      s: () => FN,
      w: () => dN
    });
    var tN = eN(40660);
    const ON = "data-camera-fade",
      VN = "data-catches-game-presses",
      uN = "data-camera-fade-layer";

    function KN(NN) {
      return NN instanceof Element && NN.hasAttribute(VN)
    }
    let HN = null;

    function FN(NN) {
      HN = NN
    }

    function fN() {
      const NN = document.createElement("div"),
        {
          style: nN
        } = NN;
      return nN.position = "absolute", nN.left = "0", nN.right = "0", nN.pointerEvents = "none", NN
    }

    function rN(NN) {
      const nN = fN();
      return nN.style[NN] = "0", nN.style.height = 100 * tN.d + "%", nN.style.background = "#000000", nN.style.pointerEvents = "auto", dN(nN), nN
    }

    function dN(NN) {
      NN.setAttribute(VN, "");
      const nN = ["touchstart", "touchmove", "touchend", "touchcancel"];
      NN.addEventListener("mousedown", BN), NN.addEventListener("contextmenu", LN);
      for (const eN of nN) NN.addEventListener(eN, LN);
      return () => {
        NN.removeAttribute(VN), NN.removeEventListener("mousedown", BN), NN.removeEventListener("contextmenu", LN);
        for (const eN of nN) NN.removeEventListener(eN, LN)
      }
    }

    function LN(NN) {
      NN.preventDefault(), NN.stopPropagation()
    }

    function BN(NN) {
      LN(NN);
      const nN = document.activeElement;
      nN instanceof HTMLElement && nN !== document.body && nN.blur()
    }
    class jN {
      constructor(NN) {
        this.getContainer = NN, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(NN, nN) {
        var eN;
        if (!this.elements && nN <= 0) return;
        const {
          fade: tN
        } = this.getElements(), ON = null !== (eN = HN) && void 0 !== eN ? eN : this.getContainer();
        tN.parentElement !== ON && ON.appendChild(tN);
        const VN = this.markHost(nN > 0 ? HN : null, nN >= 1);
        (NN !== this.colour || nN !== this.alpha || VN) && (NN !== this.colour && (tN.style.background = NN), tN.style.opacity = String(nN), tN.style.display = nN > 0 ? "" : "none", this.fadeKeeperHosts(nN), this.colour = NN, this.alpha = nN)
      }
      fadeKeeperHosts(NN) {
        var nN;
        const eN = null === (nN = this.markedHost) || void 0 === nN ? void 0 : nN.parentElement;
        if (eN)
          for (const tN of eN.querySelectorAll("[data-camera-keeper-host]")) tN.style.setProperty("--camera-fade-alpha", String(NN))
      }
      setLetterbox(NN, nN) {
        if (NN === this.letterbox) return;
        if (!this.elements && !NN) return;
        const {
          top: eN,
          bottom: tN
        } = this.getElements();
        this.letterbox = NN;
        const ON = !nN || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        eN.style.transition = ON, tN.style.transition = ON, eN.style.transform = NN ? "translateY(0)" : "translateY(-100%)", tN.style.transform = NN ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: NN
        } = this;
        NN && (this.markHost(null, !1), NN.fade.remove(), NN.top.remove(), NN.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(NN, nN) {
        var eN;
        const tN = NN !== this.markedHost;
        if (!tN && nN === this.markedCovered) return !1;
        var VN, uN;
        tN && (null === (VN = this.markedHost) || void 0 === VN || null === (uN = VN.parentElement) || void 0 === uN || uN.removeAttribute(ON));
        return null === NN || void 0 === NN || null === (eN = NN.parentElement) || void 0 === eN || eN.setAttribute(ON, nN ? "covered" : ""), this.markedHost = NN, this.markedCovered = nN, tN
      }
      getElements() {
        if (this.elements) return this.elements;
        const NN = rN("top"),
          nN = rN("bottom");
        NN.style.transform = "translateY(-100%)", nN.style.transform = "translateY(100%)";
        const eN = fN();
        eN.style.top = "0", eN.style.bottom = "0", eN.style.display = "none", eN.setAttribute(uN, "");
        const tN = this.getContainer();
        return tN.appendChild(NN), tN.appendChild(nN), NN.getBoundingClientRect(), this.elements = {
          fade: eN,
          top: NN,
          bottom: nN
        }, this.elements
      }
    }
  },
  40660: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      f: () => ON,
      g: () => VN
    });
    const tN = .12,
      ON = 1 - 2 * tN;

    function VN(NN) {
      return Math.abs(NN) > ON
    }
  },
  43992: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      e: () => KN,
      g: () => HN
    });
    const tN = new Map,
      ON = [];

    function VN() {
      for (const NN of ON) NN()
    }

    function uN(NN) {
      var nN;
      return tN.set(NN, (null !== (nN = tN.get(NN)) && void 0 !== nN ? nN : 0) + 1), VN(), () => {
        const nN = tN.get(NN) - 1;
        0 === nN ? tN.delete(NN) : tN.set(NN, nN), VN()
      }
    }

    function KN() {
      return [...tN.keys()]
    }

    function HN(NN) {
      ON.push(NN)
    }
  },
  44303: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      f: () => KN,
      g: () => rN,
      h: () => FN,
      j: () => uN,
      k: () => fN,
      l: () => HN
    });
    let tN = null,
      ON = null,
      VN = null;

    function uN(NN) {
      tN = NN
    }

    function KN() {
      return tN
    }

    function HN(NN) {
      ON = NN
    }

    function FN() {
      return ON
    }

    function fN(NN) {
      VN = NN
    }

    function rN() {
      return VN
    }

    function dN() {
      var NN, nN;
      return !0 === (null === (NN = ON) || void 0 === NN || null === (nN = NN.currentViewer) || void 0 === nN ? void 0 : nN.inPlayback)
    }
  },
  8989: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN,
      c: () => VN,
      d: () => ON,
      g: () => uN,
      j: () => HN,
      l: () => KN
    });
    const tN = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      ON = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      VN = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      uN = 3;

    function KN(NN) {
      return void 0 === NN ? -1 : ON.indexOf(NN)
    }

    function HN(NN, nN) {
      return KN(nN) > KN(NN) ? nN : NN
    }
  },
  9001: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN,
      c: () => VN,
      d: () => KN,
      e: () => FN
    });
    const tN = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((NN => `Key${NN}`)), ...Array.from({
        length: 10
      }, ((NN, nN) => `Digit${nN}`)), ...Array.from({
        length: 12
      }, ((NN, nN) => `F${nN+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((NN, nN) => `Numpad${nN}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      ON = new Map(tN.map(((NN, nN) => [NN, nN])));

    function VN(NN) {
      var nN;
      return null !== (nN = ON.get(NN)) && void 0 !== nN ? nN : 0
    }
    const uN = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function KN(NN) {
      return /^Key[A-Z]$/.test(NN) ? "letter" : /^(Digit|Numpad)\d$/.test(NN) ? "digit" : uN.has(NN) ? "symbol" : null
    }
    const HN = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function FN(NN) {
      return 1 << HN.indexOf(NN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);