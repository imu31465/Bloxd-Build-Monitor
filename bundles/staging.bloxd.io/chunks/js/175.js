export const id = 175;
export const ids = [175];
export const modules = {
  39101: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      e: () => AU,
      g: () => qU,
      k: () => KU,
      o: () => uU,
      s: () => pU
    });
    var nU = eU(2427);
    let FU = !1;
    const OU = [];

    function pU(UU) {
      if (UU !== FU) {
        FU = UU;
        for (const UU of OU) UU()
      }
    }

    function KU(UU) {
      OU.push(UU)
    }

    function TU() {
      return FU
    }
    const wU = [];

    function qU() {
      for (const UU of wU) UU()
    }

    function uU(UU) {
      wU.push(UU)
    }

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return FU || (0, nU.isTextEntry)(UU)
    }
  },
  12917: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => OU
    });
    var nU = eU(2664);
    const FU = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      OU = UU => "string" === typeof UU.icon && "" !== UU.icon && "string" === typeof UU.keycode && FU.test(UU.keycode),
      pU = UU => "Space" === UU ? "_" : nU.f[UU]
  },
  42220: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      e: () => pU,
      i: () => KU
    });
    let nU = !1;
    const FU = [];

    function OU() {
      return nU
    }

    function pU(UU) {
      if (nU === UU) return !1;
      nU = UU;
      for (const jU of FU) jU();
      return !0
    }

    function KU(UU) {
      FU.push(UU)
    }
  },
  42921: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    class nU {
      constructor(UU) {
        this.events = UU, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(UU, jU) {
        if (null === UU) return this.recent.length = 0, void this.endEpisode(jU);
        if (this.sampleSum += UU, this.sampleCount++, this.recent.push(UU), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, UU), this.episode.sum += UU, this.episode.count++), this.recent.length < 5) return;
        const eU = function(UU) {
          let jU = 0;
          for (const eU of UU) jU += eU;
          return jU / UU.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? eU : Math.min(this.minWindowAvg, eU), null === this.episode && eU < 20 ? (this.episode = {
          startedAtMs: jU - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * eU,
          count: 5
        }, this.events.onEpisodeStarted(eU)) : null !== this.episode && eU >= 25 && this.endEpisode(jU)
      }
      endEpisode(UU) {
        if (null === this.episode) return;
        const {
          startedAtMs: jU,
          minFps: eU,
          sum: nU,
          count: FU
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: jU,
          durationMs: UU - jU,
          minFps: OU(eU),
          avgFps: OU(nU / FU)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: FU(this.minWindowAvg),
          fps_avg_bucket: FU(this.sampleSum / this.sampleCount)
        }
      }
    }

    function FU(UU) {
      return UU < 15 ? "<15" : UU < 30 ? "15-30" : UU < 50 ? "30-50" : "50+"
    }

    function OU(UU) {
      return Math.round(10 * UU) / 10
    }
  },
  42889: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU
    });
    var nU = eU(1718);

    function FU(UU) {
      if ("error" === UU.type) {
        const {
          error: jU,
          filename: eU
        } = UU;
        return jU instanceof Error && (eU.startsWith(window.location.origin) || eU.startsWith("wasm://"))
      }
      const jU = UU.reason;
      if (jU instanceof Error) {
        var eU;
        const UU = `${jU.name}: ${jU.message}`;
        return !(0, nU.o)(null !== (eU = jU.stack) && void 0 !== eU ? eU : "") && !(0, nU.i)(UU) && !(0, nU.m)(UU)
      }
      return "string" === typeof jU && !(0, nU.i)(jU)
    }
  },
  42895: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => ZU
    });
    var nU = eU(15),
      FU = eU(2719),
      OU = eU(42220),
      pU = eU(22),
      KU = eU(2228),
      TU = eU(42903),
      wU = eU(39101),
      qU = eU(12917),
      uU = eU(2332),
      AU = eU(42298),
      lU = eU(3454),
      JU = eU(42910),
      WU = eU(2656),
      aU = eU(32),
      zU = eU(42839),
      fU = eU(9865),
      tU = eU(5778),
      HU = eU(65);
    const DU = [...Object.values(HU.h).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      RU = {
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
    const LU = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class SU {
      constructor(UU) {
        this.source = UU, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(fU.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, UU.onBindingsChanged((() => {
          this.keyTable = null
        })), UU.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(UU) {
        return NU(this.keyListeners, UU)
      }
      onUnboundKey(UU) {
        return this.onKey(((jU, eU, nU, FU, OU, pU) => {
          eU && FU && !nU && UU(jU, pU)
        }))
      }
      onActions(UU) {
        return NU(this.actionsListeners, UU)
      }
      onPointerLock(UU) {
        return NU(this.pointerLockListeners, UU)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const UU = this.source.now();
        for (const [jU, eU] of this.pointersDown) {
          if (UU - eU < tU.i) return !0;
          this.pointersDown.delete(jU)
        }
        return !1
      }
      listen(UU, jU) {
        this.doc = jU, this.typingTarget = jU.activeElement, this.typing = this.source.isTyping(jU.activeElement), this.pointerLocked = null !== jU.pointerLockElement;
        const eU = {
          capture: !0,
          passive: !0
        };
        UU.addEventListener("keydown", (UU => {
          this.updateTyping(cU(UU)), UU.isComposing || this.typing || this.keyDown(UU.code, UU.altKey || UU.ctrlKey || UU.metaKey)
        }), eU), UU.addEventListener("keyup", (UU => {
          this.typing || ("MetaLeft" === UU.code || "MetaRight" === UU.code ? this.releaseAll() : this.keyUp((0, fU.e)(UU.code)))
        }), eU);
        const nU = UU => {
          if ("pointerdown" === UU.type ? this.pointersDown.set(UU.pointerId, this.source.now()) : "pointerup" === UU.type && this.pointersDown.delete(UU.pointerId), "mouse" === UU.pointerType && UU.isTrusted) {
            const jU = ("pointerdown" === UU.type || 0 !== this.gameButtons) && this.source.isOnGame(cU(UU));
            this.setMouseButtons(UU.buttons, UU.altKey || UU.ctrlKey || UU.metaKey, jU)
          }
        };
        UU.addEventListener("pointerdown", nU, eU), UU.addEventListener("pointermove", nU, eU), UU.addEventListener("pointerup", nU, eU), UU.addEventListener("pointercancel", (UU => {
          this.pointersDown.delete(UU.pointerId)
        }), eU), UU.addEventListener("focusin", (UU => {
          this.updateTyping(cU(UU))
        }), eU), UU.addEventListener("focusout", (UU => {
          this.updateTyping(UU.relatedTarget)
        }), eU), UU.addEventListener("blur", (jU => {
          jU.target === UU && this.releaseAll()
        }), eU), jU.addEventListener("visibilitychange", (() => {
          jU.hidden && this.releaseAll()
        })), jU.addEventListener("pointerlockchange", (() => {
          const UU = null !== jU.pointerLockElement;
          if (UU !== this.pointerLocked) {
            this.pointerLocked = UU;
            const jU = this.source.now();
            for (const eU of this.pointerLockListeners) eU(UU, jU)
          }
        }))
      }
      keyDown(UU, jU) {
        const eU = (0, fU.e)(UU);
        if (0 === this.held[eU]) {
          const UU = this.source.now();
          this.press(eU, jU, UU) && this.updateActionBits(UU)
        }
      }
      keyUp(UU) {
        const jU = this.source.now();
        this.release(UU, jU) && this.updateActionBits(jU)
      }
      setMouseButtons(UU, jU, eU) {
        const nU = UU ^ this.mouseButtons;
        if (0 === nU) return;
        const FU = nU & UU;
        this.gameButtons = this.gameButtons & ~FU & UU | (eU ? FU : 0), this.mouseButtons = UU, this.mouseShortcut = jU;
        for (const [OU, pU] of LU) 0 !== (nU & OU) && (0 === (UU & OU) ? this.keyUp((0, fU.e)(pU)) : !this.typing && this.source.isInPlay() && this.keyDown(pU, jU))
      }
      reconcile() {
        const UU = this.playStateChangedAtMs,
          jU = this.typingTarget;
        if (this.updateTyping(function(UU) {
            return !1 === (null === UU || void 0 === UU ? void 0 : UU.isConnected)
          }(jU) && null !== this.doc ? this.doc.activeElement : jU), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const eU = Math.max(UU, this.lastRecordMs);
        for (let nU = 0; nU < this.held.length; nU++) {
          const UU = this.held[nU] - 1;
          UU >= 0 && 0 === (2 & UU) && (this.held[nU] = 1 + (8 | UU))
        }
        for (const [nU, FU] of LU) {
          const UU = (0, fU.e)(FU);
          0 !== (this.gameButtons & nU) && 0 === this.held[UU] && this.press(UU, this.mouseShortcut, eU)
        }
        this.updateActionBits(eU)
      }
      releaseAll() {
        this.pointersDown.clear();
        const UU = this.source.now();
        let jU = !1;
        for (let eU = 0; this.heldCount > 0 && eU < this.held.length; eU++) jU = this.release(eU, UU) || jU;
        this.mouseButtons = 0, this.gameButtons = 0, jU && this.updateActionBits(UU)
      }
      press(UU, jU, eU) {
        const nU = this.source.isInPlay(),
          FU = nU ? this.getKeyTable() : null,
          OU = null === FU || jU || 1 === FU.bound[UU],
          pU = null !== FU && 0 !== FU.actionBits[UU];
        return this.held[UU] = 1 + (OU ? 1 : 0) + (nU ? 2 : 0) + (pU ? 4 : 0), this.heldCount++, this.emit(UU, !0, OU, nU, pU, eU), pU
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(UU, jU) {
        const eU = this.held[UU];
        return 0 !== eU && (this.held[UU] = 0, this.heldCount--, this.emit(UU, !1, 0 !== (eU - 1 & 1), 0 !== (eU - 1 & 2), 0 !== (eU - 1 & 4), jU), 0 !== (eU - 1 & 10))
      }
      updateActionBits(UU) {
        let jU = 0;
        if (this.heldCount > 0) {
          const UU = this.getKeyTable().actionBits;
          for (let eU = 0; eU < this.held.length; eU++) {
            const nU = this.held[eU];
            0 !== nU && 0 !== (nU - 1 & 10) && (jU |= UU[eU])
          }
        }
        if (jU !== this.actionBits) {
          this.actionBits = jU, this.lastRecordMs = Math.max(this.lastRecordMs, UU);
          for (const eU of this.actionsListeners) eU(jU, UU)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(UU, jU) {
          const eU = new Uint8Array(fU.b.length),
            nU = new Uint16Array(fU.b.length);
          eU[0] = 1;
          for (const FU of DU) eU[(0, fU.e)(FU)] = 1;
          for (const [FU, OU] of Object.entries(UU)) {
            if (jU.has(FU)) continue;
            const UU = RU[FU],
              pU = void 0 === UU ? 0 : (0, fU.g)(UU);
            for (const jU of OU) {
              const UU = (0, fU.e)(jU);
              eU[UU] = 1, 0 !== UU && (nU[UU] |= pU)
            }
          }
          return {
            bound: eU,
            actionBits: nU
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(UU) {
        this.typingTarget = UU, this.setTyping(this.source.isTyping(UU))
      }
      setTyping(UU) {
        UU && !this.typing ? (this.typing = !0, this.releaseAll()) : !UU && this.typing && this.playStateChanged(), this.typing = UU
      }
      emit(UU, jU, eU, nU, FU, OU) {
        const pU = fU.b[UU];
        this.lastRecordMs = Math.max(this.lastRecordMs, OU);
        for (const KU of this.keyListeners) KU(pU, jU, eU, nU, FU, OU)
      }
    }

    function cU(UU) {
      var jU;
      return null !== (jU = UU.composedPath()[0]) && void 0 !== jU ? jU : UU.target
    }

    function NU(UU, jU) {
      return UU.push(jU), () => {
        const eU = UU.indexOf(jU); - 1 !== eU && UU.splice(eU, 1)
      }
    }
    const XU = "replayInput",
      oU = new Set([...WU.D, ...WU.l].filter((UU => "replayViewerOpen" !== UU && "toggleFreeCam" !== UU)));
    let EU = null;

    function BU() {
      var UU;
      return (null !== (UU = FU.e.get("customButtons")) && void 0 !== UU ? UU : []).filter(qU.e).map((UU => UU.keycode))
    }

    function ZU() {
      return null === EU && "0" !== String(aU.g.getItem(XU)) && (EU = new SU({
        isInPlay: () => "inGame" === nU.e.get("gameState") && !(0, KU.s)() && !(0, OU.d)() && ! function() {
          var UU, jU;
          return !0 === (null === (UU = (0, lU.d)()) || void 0 === UU || null === (jU = UU.client) || void 0 === jU ? void 0 : jU.isReplayMode()) || (0, JU.d)()
        }(),
        isTyping: wU.e,
        getBindings: () => ({
          ...WU.x,
          customButtons: BU(),
          pageKeys: (0, TU.e)()
        }),
        ignoredActions: oU,
        onBindingsChanged: UU => {
          pU.m.subscribe("customBindingsChanged", UU), FU.e.subscribe("customButtons", UU), FU.e.subscribeReset(UU), (0, TU.i)(UU)
        },
        onPlayStateChanged: UU => {
          (0, wU.k)(UU), (0, OU.i)(UU), (0, KU.B)(UU), pU.m.subscribe("appManagerUpdated|gameState", UU)
        },
        isOnGame: UU => UU instanceof Element && (0, uU.m)(UU) && !(0, AU.o)(UU),
        now: zU.b
      }), EU.listen(window, document)), EU
    }
  },
  42298: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      h: () => WU,
      k: () => FU,
      o: () => KU,
      p: () => wU,
      t: () => AU
    });
    var nU = eU(42306);
    const FU = "data-camera-fade",
      OU = "data-catches-game-presses",
      pU = "data-camera-fade-layer";

    function KU(UU) {
      return UU instanceof Element && UU.hasAttribute(OU)
    }
    let TU = null;

    function wU(UU) {
      TU = UU
    }

    function qU() {
      const UU = document.createElement("div"),
        {
          style: jU
        } = UU;
      return jU.position = "absolute", jU.left = "0", jU.right = "0", jU.pointerEvents = "none", UU
    }

    function uU(UU) {
      const jU = qU();
      return jU.style[UU] = "0", jU.style.height = 100 * nU.d + "%", jU.style.background = "#000000", jU.style.pointerEvents = "auto", AU(jU), jU
    }

    function AU(UU) {
      UU.setAttribute(OU, "");
      const jU = ["touchstart", "touchmove", "touchend", "touchcancel"];
      UU.addEventListener("mousedown", JU), UU.addEventListener("contextmenu", lU);
      for (const eU of jU) UU.addEventListener(eU, lU);
      return () => {
        UU.removeAttribute(OU), UU.removeEventListener("mousedown", JU), UU.removeEventListener("contextmenu", lU);
        for (const eU of jU) UU.removeEventListener(eU, lU)
      }
    }

    function lU(UU) {
      UU.preventDefault(), UU.stopPropagation()
    }

    function JU(UU) {
      lU(UU);
      const jU = document.activeElement;
      jU instanceof HTMLElement && jU !== document.body && jU.blur()
    }
    class WU {
      constructor(UU) {
        this.getContainer = UU, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(UU, jU) {
        var eU;
        if (!this.elements && jU <= 0) return;
        const {
          fade: nU
        } = this.getElements(), FU = null !== (eU = TU) && void 0 !== eU ? eU : this.getContainer();
        nU.parentElement !== FU && FU.appendChild(nU);
        const OU = this.markHost(jU > 0 ? TU : null, jU >= 1);
        (UU !== this.colour || jU !== this.alpha || OU) && (UU !== this.colour && (nU.style.background = UU), nU.style.opacity = String(jU), nU.style.display = jU > 0 ? "" : "none", this.fadeKeeperHosts(jU), this.colour = UU, this.alpha = jU)
      }
      fadeKeeperHosts(UU) {
        var jU;
        const eU = null === (jU = this.markedHost) || void 0 === jU ? void 0 : jU.parentElement;
        if (eU)
          for (const nU of eU.querySelectorAll("[data-camera-keeper-host]")) nU.style.setProperty("--camera-fade-alpha", String(UU))
      }
      setLetterbox(UU, jU) {
        if (UU === this.letterbox) return;
        if (!this.elements && !UU) return;
        const {
          top: eU,
          bottom: nU
        } = this.getElements();
        this.letterbox = UU;
        const FU = !jU || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        eU.style.transition = FU, nU.style.transition = FU, eU.style.transform = UU ? "translateY(0)" : "translateY(-100%)", nU.style.transform = UU ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: UU
        } = this;
        UU && (this.markHost(null, !1), UU.fade.remove(), UU.top.remove(), UU.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(UU, jU) {
        var eU;
        const nU = UU !== this.markedHost;
        if (!nU && jU === this.markedCovered) return !1;
        var OU, pU;
        nU && (null === (OU = this.markedHost) || void 0 === OU || null === (pU = OU.parentElement) || void 0 === pU || pU.removeAttribute(FU));
        return null === UU || void 0 === UU || null === (eU = UU.parentElement) || void 0 === eU || eU.setAttribute(FU, jU ? "covered" : ""), this.markedHost = UU, this.markedCovered = jU, nU
      }
      getElements() {
        if (this.elements) return this.elements;
        const UU = uU("top"),
          jU = uU("bottom");
        UU.style.transform = "translateY(-100%)", jU.style.transform = "translateY(100%)";
        const eU = qU();
        eU.style.top = "0", eU.style.bottom = "0", eU.style.display = "none", eU.setAttribute(pU, "");
        const nU = this.getContainer();
        return nU.appendChild(UU), nU.appendChild(jU), UU.getBoundingClientRect(), this.elements = {
          fade: eU,
          top: UU,
          bottom: jU
        }, this.elements
      }
    }
  },
  42306: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU,
      h: () => FU
    });
    const nU = .12,
      FU = 1 - 2 * nU
  },
  42903: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      e: () => KU,
      i: () => TU
    });
    const nU = new Map,
      FU = [];

    function OU() {
      for (const UU of FU) UU()
    }

    function pU(UU) {
      var jU;
      return nU.set(UU, (null !== (jU = nU.get(UU)) && void 0 !== jU ? jU : 0) + 1), OU(), () => {
        const jU = nU.get(UU) - 1;
        0 === jU ? nU.delete(UU) : nU.set(UU, jU), OU()
      }
    }

    function KU() {
      return [...nU.keys()]
    }

    function TU(UU) {
      FU.push(UU)
    }
  },
  42910: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => WU,
      g: () => aU,
      j: () => zU,
      m: () => qU,
      p: () => JU,
      q: () => AU,
      s: () => wU,
      v: () => lU,
      x: () => uU
    });
    var nU = eU(41587);
    const FU = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let OU = null,
      pU = null,
      KU = null,
      TU = FU;

    function wU(UU) {
      OU = UU
    }

    function qU() {
      return OU
    }

    function uU(UU) {
      pU = UU, TU = null === UU ? FU : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU
    }

    function AU() {
      return pU
    }

    function lU(UU) {
      KU = UU
    }

    function JU() {
      return KU
    }

    function WU() {
      var UU, jU;
      return !0 === (null === (UU = pU) || void 0 === UU || null === (jU = UU.currentViewer) || void 0 === jU ? void 0 : jU.inPlayback)
    }

    function aU(UU, jU, eU) {
      let FU = "off";
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.recording) ? FU = "rec" : jU ? FU = "busy" : !0 === (null === UU || void 0 === UU ? void 0 : UU.clipping) && (FU = "clip"), "off" === FU && 0 === eU ? null : {
        recState: FU,
        recorderMiB: Math.round(eU / nU.g)
      }
    }

    function zU() {
      var UU, jU;
      return aU(null !== (UU = null === (jU = pU) || void 0 === jU ? void 0 : jU.recorder.current) && void 0 !== UU ? UU : null, TU.busy(), TU.memoryBytes())
    }
  },
  41587: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      g: () => FU,
      i: () => OU
    });
    const nU = 1024,
      FU = 1024 * nU;

    function OU(UU) {
      return (UU / FU).toFixed(1)
    }
  },
  9859: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      f: () => OU,
      h: () => FU,
      l: () => pU,
      n: () => TU,
      o: () => KU
    });
    const nU = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      FU = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      OU = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      pU = 3;

    function KU(UU) {
      return void 0 === UU ? -1 : FU.indexOf(UU)
    }

    function TU(UU, jU) {
      return KU(jU) > KU(UU) ? jU : UU
    }
  },
  9865: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU,
      e: () => OU,
      f: () => KU,
      g: () => wU
    });
    const nU = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((UU => `Key${UU}`)), ...Array.from({
        length: 10
      }, ((UU, jU) => `Digit${jU}`)), ...Array.from({
        length: 12
      }, ((UU, jU) => `F${jU+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((UU, jU) => `Numpad${jU}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      FU = new Map(nU.map(((UU, jU) => [UU, jU])));

    function OU(UU) {
      var jU;
      return null !== (jU = FU.get(UU)) && void 0 !== jU ? jU : 0
    }
    const pU = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function KU(UU) {
      return /^Key[A-Z]$/.test(UU) ? "letter" : /^(Digit|Numpad)\d$/.test(UU) ? "digit" : pU.has(UU) ? "symbol" : null
    }
    const TU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function wU(UU) {
      return 1 << TU.indexOf(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);