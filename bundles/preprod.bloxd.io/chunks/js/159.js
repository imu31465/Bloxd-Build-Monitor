export const id = 159;
export const ids = [159];
export const modules = {
  37167: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => GT,
      g: () => mT,
      k: () => VT,
      l: () => YT,
      o: () => hT,
      r: () => xT
    });
    var dT = NT(2230);
    let yT = !1;
    const rT = [];

    function xT(TT) {
      if (TT !== yT) {
        yT = TT;
        for (const TT of rT) TT()
      }
    }

    function YT(TT) {
      rT.push(TT)
    }

    function GT() {
      return yT
    }
    const oT = [];

    function VT() {
      for (const TT of oT) TT()
    }

    function hT(TT) {
      oT.push(TT)
    }

    function mT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return yT || (0, dT.isTextEntry)(TT)
    }
  },
  11424: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      d: () => rT
    });
    var dT = NT(2470);
    const yT = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      rT = TT => "string" === typeof TT.icon && "" !== TT.icon && "string" === typeof TT.keycode && yT.test(TT.keycode),
      xT = TT => "Space" === TT ? "_" : dT.j[TT]
  },
  40239: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      e: () => xT,
      h: () => YT
    });
    let dT = !1;
    const yT = [];

    function rT() {
      return dT
    }

    function xT(TT) {
      if (dT === TT) return !1;
      dT = TT;
      for (const wT of yT) wT();
      return !0
    }

    function YT(TT) {
      yT.push(TT)
    }
  },
  40903: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT
    });
    class dT {
      constructor(TT) {
        this.events = TT, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(TT, wT) {
        if (null === TT) return this.recent.length = 0, void this.endEpisode(wT);
        if (this.sampleSum += TT, this.sampleCount++, this.recent.push(TT), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, TT), this.episode.sum += TT, this.episode.count++), this.recent.length < 5) return;
        const NT = function(TT) {
          let wT = 0;
          for (const NT of TT) wT += NT;
          return wT / TT.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? NT : Math.min(this.minWindowAvg, NT), null === this.episode && NT < 20 ? (this.episode = {
          startedAtMs: wT - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * NT,
          count: 5
        }, this.events.onEpisodeStarted(NT)) : null !== this.episode && NT >= 25 && this.endEpisode(wT)
      }
      endEpisode(TT) {
        if (null === this.episode) return;
        const {
          startedAtMs: wT,
          minFps: NT,
          sum: dT,
          count: yT
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: wT,
          durationMs: TT - wT,
          minFps: rT(NT),
          avgFps: rT(dT / yT)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: yT(this.minWindowAvg),
          fps_avg_bucket: yT(this.sampleSum / this.sampleCount)
        }
      }
    }

    function yT(TT) {
      return TT < 15 ? "<15" : TT < 30 ? "15-30" : TT < 50 ? "30-50" : "50+"
    }

    function rT(TT) {
      return Math.round(10 * TT) / 10
    }
  },
  40877: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT
    });
    var dT = NT(1597);

    function yT(TT) {
      if ("error" === TT.type) {
        const {
          error: wT,
          filename: NT
        } = TT;
        return wT instanceof Error && (NT.startsWith(window.location.origin) || NT.startsWith("wasm://"))
      }
      const wT = TT.reason;
      if (wT instanceof Error) {
        var NT;
        const TT = `${wT.name}: ${wT.message}`;
        return !(0, dT.r)(null !== (NT = wT.stack) && void 0 !== NT ? NT : "") && !(0, dT.l)(TT) && !(0, dT.p)(TT)
      }
      return "string" === typeof wT && !(0, dT.l)(wT)
    }
  },
  40886: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => ET
    });
    var dT = NT(26),
      yT = NT(2517),
      rT = NT(40239),
      xT = NT(32),
      YT = NT(2026),
      GT = NT(40890),
      oT = NT(37167),
      VT = NT(11424),
      hT = NT(2117),
      mT = NT(40319),
      WT = NT(3200),
      BT = NT(40894),
      FT = NT(2466),
      RT = NT(46),
      ST = NT(40817),
      AT = NT(8892),
      DT = NT(5312),
      MT = NT(68);
    const uT = [...Object.values(MT.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      fT = {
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
    const kT = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class XT {
      constructor(TT) {
        this.source = TT, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(AT.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, TT.onBindingsChanged((() => {
          this.keyTable = null
        })), TT.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(TT) {
        return lT(this.keyListeners, TT)
      }
      onUnboundKey(TT) {
        return this.onKey(((wT, NT, dT, yT, rT, xT) => {
          NT && yT && !dT && TT(wT, xT)
        }))
      }
      onActions(TT) {
        return lT(this.actionsListeners, TT)
      }
      onPointerLock(TT) {
        return lT(this.pointerLockListeners, TT)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const TT = this.source.now();
        for (const [wT, NT] of this.pointersDown) {
          if (TT - NT < DT.l) return !0;
          this.pointersDown.delete(wT)
        }
        return !1
      }
      listen(TT, wT) {
        this.doc = wT, this.typingTarget = wT.activeElement, this.typing = this.source.isTyping(wT.activeElement), this.pointerLocked = null !== wT.pointerLockElement;
        const NT = {
          capture: !0,
          passive: !0
        };
        TT.addEventListener("keydown", (TT => {
          this.updateTyping(UT(TT)), TT.isComposing || this.typing || this.keyDown(TT.code, TT.altKey || TT.ctrlKey || TT.metaKey)
        }), NT), TT.addEventListener("keyup", (TT => {
          this.typing || ("MetaLeft" === TT.code || "MetaRight" === TT.code ? this.releaseAll() : this.keyUp((0, AT.d)(TT.code)))
        }), NT);
        const dT = TT => {
          if ("pointerdown" === TT.type ? this.pointersDown.set(TT.pointerId, this.source.now()) : "pointerup" === TT.type && this.pointersDown.delete(TT.pointerId), "mouse" === TT.pointerType && TT.isTrusted) {
            const wT = ("pointerdown" === TT.type || 0 !== this.gameButtons) && this.source.isOnGame(UT(TT));
            this.setMouseButtons(TT.buttons, TT.altKey || TT.ctrlKey || TT.metaKey, wT)
          }
        };
        TT.addEventListener("pointerdown", dT, NT), TT.addEventListener("pointermove", dT, NT), TT.addEventListener("pointerup", dT, NT), TT.addEventListener("pointercancel", (TT => {
          this.pointersDown.delete(TT.pointerId)
        }), NT), TT.addEventListener("focusin", (TT => {
          this.updateTyping(UT(TT))
        }), NT), TT.addEventListener("focusout", (TT => {
          this.updateTyping(TT.relatedTarget)
        }), NT), TT.addEventListener("blur", (wT => {
          wT.target === TT && this.releaseAll()
        }), NT), wT.addEventListener("visibilitychange", (() => {
          wT.hidden && this.releaseAll()
        })), wT.addEventListener("pointerlockchange", (() => {
          const TT = null !== wT.pointerLockElement;
          if (TT !== this.pointerLocked) {
            this.pointerLocked = TT;
            const wT = this.source.now();
            for (const NT of this.pointerLockListeners) NT(TT, wT)
          }
        }))
      }
      keyDown(TT, wT) {
        const NT = (0, AT.d)(TT);
        if (0 === this.held[NT]) {
          const TT = this.source.now();
          this.press(NT, wT, TT) && this.updateActionBits(TT)
        }
      }
      keyUp(TT) {
        const wT = this.source.now();
        this.release(TT, wT) && this.updateActionBits(wT)
      }
      setMouseButtons(TT, wT, NT) {
        const dT = TT ^ this.mouseButtons;
        if (0 === dT) return;
        const yT = dT & TT;
        this.gameButtons = this.gameButtons & ~yT & TT | (NT ? yT : 0), this.mouseButtons = TT, this.mouseShortcut = wT;
        for (const [rT, xT] of kT) 0 !== (dT & rT) && (0 === (TT & rT) ? this.keyUp((0, AT.d)(xT)) : !this.typing && this.source.isInPlay() && this.keyDown(xT, wT))
      }
      reconcile() {
        const TT = this.playStateChangedAtMs,
          wT = this.typingTarget;
        if (this.updateTyping(function(TT) {
            return !1 === (null === TT || void 0 === TT ? void 0 : TT.isConnected)
          }(wT) && null !== this.doc ? this.doc.activeElement : wT), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const NT = Math.max(TT, this.lastRecordMs);
        for (let dT = 0; dT < this.held.length; dT++) {
          const TT = this.held[dT] - 1;
          TT >= 0 && 0 === (2 & TT) && (this.held[dT] = 1 + (8 | TT))
        }
        for (const [dT, yT] of kT) {
          const TT = (0, AT.d)(yT);
          0 !== (this.gameButtons & dT) && 0 === this.held[TT] && this.press(TT, this.mouseShortcut, NT)
        }
        this.updateActionBits(NT)
      }
      releaseAll() {
        this.pointersDown.clear();
        const TT = this.source.now();
        let wT = !1;
        for (let NT = 0; this.heldCount > 0 && NT < this.held.length; NT++) wT = this.release(NT, TT) || wT;
        this.mouseButtons = 0, this.gameButtons = 0, wT && this.updateActionBits(TT)
      }
      press(TT, wT, NT) {
        const dT = this.source.isInPlay(),
          yT = dT ? this.getKeyTable() : null,
          rT = null === yT || wT || 1 === yT.bound[TT],
          xT = null !== yT && 0 !== yT.actionBits[TT];
        return this.held[TT] = 1 + (rT ? 1 : 0) + (dT ? 2 : 0) + (xT ? 4 : 0), this.heldCount++, this.emit(TT, !0, rT, dT, xT, NT), xT
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(TT, wT) {
        const NT = this.held[TT];
        return 0 !== NT && (this.held[TT] = 0, this.heldCount--, this.emit(TT, !1, 0 !== (NT - 1 & 1), 0 !== (NT - 1 & 2), 0 !== (NT - 1 & 4), wT), 0 !== (NT - 1 & 10))
      }
      updateActionBits(TT) {
        let wT = 0;
        if (this.heldCount > 0) {
          const TT = this.getKeyTable().actionBits;
          for (let NT = 0; NT < this.held.length; NT++) {
            const dT = this.held[NT];
            0 !== dT && 0 !== (dT - 1 & 10) && (wT |= TT[NT])
          }
        }
        if (wT !== this.actionBits) {
          this.actionBits = wT, this.lastRecordMs = Math.max(this.lastRecordMs, TT);
          for (const NT of this.actionsListeners) NT(wT, TT)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(TT, wT) {
          const NT = new Uint8Array(AT.c.length),
            dT = new Uint16Array(AT.c.length);
          NT[0] = 1;
          for (const yT of uT) NT[(0, AT.d)(yT)] = 1;
          for (const [yT, rT] of Object.entries(TT)) {
            if (wT.has(yT)) continue;
            const TT = fT[yT],
              xT = void 0 === TT ? 0 : (0, AT.g)(TT);
            for (const wT of rT) {
              const TT = (0, AT.d)(wT);
              NT[TT] = 1, 0 !== TT && (dT[TT] |= xT)
            }
          }
          return {
            bound: NT,
            actionBits: dT
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(TT) {
        this.typingTarget = TT, this.setTyping(this.source.isTyping(TT))
      }
      setTyping(TT) {
        TT && !this.typing ? (this.typing = !0, this.releaseAll()) : !TT && this.typing && this.playStateChanged(), this.typing = TT
      }
      emit(TT, wT, NT, dT, yT, rT) {
        const xT = AT.c[TT];
        this.lastRecordMs = Math.max(this.lastRecordMs, rT);
        for (const YT of this.keyListeners) YT(xT, wT, NT, dT, yT, rT)
      }
    }

    function UT(TT) {
      var wT;
      return null !== (wT = TT.composedPath()[0]) && void 0 !== wT ? wT : TT.target
    }

    function lT(TT, wT) {
      return TT.push(wT), () => {
        const NT = TT.indexOf(wT); - 1 !== NT && TT.splice(NT, 1)
      }
    }
    const bT = "replayInput",
      gT = new Set([...FT.F, ...FT.j].filter((TT => "replayViewerOpen" !== TT && "toggleFreeCam" !== TT)));
    let eT = null;

    function LT() {
      var TT;
      return (null !== (TT = yT.b.get("customButtons")) && void 0 !== TT ? TT : []).filter(VT.d).map((TT => TT.keycode))
    }

    function ET() {
      return null === eT && "0" !== String(RT.i.getItem(bT)) && (eT = new XT({
        isInPlay: () => "inGame" === dT.b.get("gameState") && !(0, YT.u)() && !(0, rT.b)() && ! function() {
          var TT, wT;
          return !0 === (null === (TT = (0, WT.d)()) || void 0 === TT || null === (wT = TT.client) || void 0 === wT ? void 0 : wT.isReplayMode()) || (0, BT.e)()
        }(),
        isTyping: oT.g,
        getBindings: () => ({
          ...FT.z,
          customButtons: LT(),
          pageKeys: (0, GT.e)()
        }),
        ignoredActions: gT,
        onBindingsChanged: TT => {
          xT.h.subscribe("customBindingsChanged", TT), yT.b.subscribe("customButtons", TT), yT.b.subscribeReset(TT), (0, GT.g)(TT)
        },
        onPlayStateChanged: TT => {
          (0, oT.l)(TT), (0, rT.h)(TT), (0, YT.I)(TT), xT.h.subscribe("appManagerUpdated|gameState", TT)
        },
        isOnGame: TT => TT instanceof Element && (0, hT.n)(TT) && !(0, mT.j)(TT),
        now: ST.e
      }), eT.listen(window, document)), eT
    }
  },
  40319: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      f: () => FT,
      i: () => yT,
      j: () => YT,
      k: () => oT,
      n: () => mT
    });
    var dT = NT(40322);
    const yT = "data-camera-fade",
      rT = "data-catches-game-presses",
      xT = "data-camera-fade-layer";

    function YT(TT) {
      return TT instanceof Element && TT.hasAttribute(rT)
    }
    let GT = null;

    function oT(TT) {
      GT = TT
    }

    function VT() {
      const TT = document.createElement("div"),
        {
          style: wT
        } = TT;
      return wT.position = "absolute", wT.left = "0", wT.right = "0", wT.pointerEvents = "none", TT
    }

    function hT(TT) {
      const wT = VT();
      return wT.style[TT] = "0", wT.style.height = 100 * dT.b + "%", wT.style.background = "#000000", wT.style.pointerEvents = "auto", mT(wT), wT
    }

    function mT(TT) {
      TT.setAttribute(rT, "");
      const wT = ["touchstart", "touchmove", "touchend", "touchcancel"];
      TT.addEventListener("mousedown", BT), TT.addEventListener("contextmenu", WT);
      for (const NT of wT) TT.addEventListener(NT, WT);
      return () => {
        TT.removeAttribute(rT), TT.removeEventListener("mousedown", BT), TT.removeEventListener("contextmenu", WT);
        for (const NT of wT) TT.removeEventListener(NT, WT)
      }
    }

    function WT(TT) {
      TT.preventDefault(), TT.stopPropagation()
    }

    function BT(TT) {
      WT(TT);
      const wT = document.activeElement;
      wT instanceof HTMLElement && wT !== document.body && wT.blur()
    }
    class FT {
      constructor(TT) {
        this.getContainer = TT, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(TT, wT) {
        var NT;
        if (!this.elements && wT <= 0) return;
        const {
          fade: dT
        } = this.getElements(), yT = null !== (NT = GT) && void 0 !== NT ? NT : this.getContainer();
        dT.parentElement !== yT && yT.appendChild(dT);
        const rT = this.markHost(wT > 0 ? GT : null, wT >= 1);
        (TT !== this.colour || wT !== this.alpha || rT) && (TT !== this.colour && (dT.style.background = TT), dT.style.opacity = String(wT), dT.style.display = wT > 0 ? "" : "none", this.fadeKeeperHosts(wT), this.colour = TT, this.alpha = wT)
      }
      fadeKeeperHosts(TT) {
        var wT;
        const NT = null === (wT = this.markedHost) || void 0 === wT ? void 0 : wT.parentElement;
        if (NT)
          for (const dT of NT.querySelectorAll("[data-camera-keeper-host]")) dT.style.setProperty("--camera-fade-alpha", String(TT))
      }
      setLetterbox(TT, wT) {
        if (TT === this.letterbox) return;
        if (!this.elements && !TT) return;
        const {
          top: NT,
          bottom: dT
        } = this.getElements();
        this.letterbox = TT;
        const yT = !wT || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        NT.style.transition = yT, dT.style.transition = yT, NT.style.transform = TT ? "translateY(0)" : "translateY(-100%)", dT.style.transform = TT ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: TT
        } = this;
        TT && (this.markHost(null, !1), TT.fade.remove(), TT.top.remove(), TT.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(TT, wT) {
        var NT;
        const dT = TT !== this.markedHost;
        if (!dT && wT === this.markedCovered) return !1;
        var rT, xT;
        dT && (null === (rT = this.markedHost) || void 0 === rT || null === (xT = rT.parentElement) || void 0 === xT || xT.removeAttribute(yT));
        return null === TT || void 0 === TT || null === (NT = TT.parentElement) || void 0 === NT || NT.setAttribute(yT, wT ? "covered" : ""), this.markedHost = TT, this.markedCovered = wT, dT
      }
      getElements() {
        if (this.elements) return this.elements;
        const TT = hT("top"),
          wT = hT("bottom");
        TT.style.transform = "translateY(-100%)", wT.style.transform = "translateY(100%)";
        const NT = VT();
        NT.style.top = "0", NT.style.bottom = "0", NT.style.display = "none", NT.setAttribute(xT, "");
        const dT = this.getContainer();
        return dT.appendChild(TT), dT.appendChild(wT), TT.getBoundingClientRect(), this.elements = {
          fade: NT,
          top: TT,
          bottom: wT
        }, this.elements
      }
    }
  },
  40322: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT,
      d: () => yT
    });
    const dT = .12,
      yT = 1 - 2 * dT
  },
  40890: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT,
      e: () => YT,
      g: () => GT
    });
    const dT = new Map,
      yT = [];

    function rT() {
      for (const TT of yT) TT()
    }

    function xT(TT) {
      var wT;
      return dT.set(TT, (null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : 0) + 1), rT(), () => {
        const wT = dT.get(TT) - 1;
        0 === wT ? dT.delete(TT) : dT.set(TT, wT), rT()
      }
    }

    function YT() {
      return [...dT.keys()]
    }

    function GT(TT) {
      yT.push(TT)
    }
  },
  40894: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => mT,
      i: () => YT,
      k: () => hT,
      n: () => oT,
      o: () => xT,
      p: () => VT,
      r: () => GT
    });
    let dT = null,
      yT = null,
      rT = null;

    function xT(TT) {
      dT = TT
    }

    function YT() {
      return dT
    }

    function GT(TT) {
      yT = TT
    }

    function oT() {
      return yT
    }

    function VT(TT) {
      rT = TT
    }

    function hT() {
      return rT
    }

    function mT() {
      var TT, wT;
      return !0 === (null === (TT = yT) || void 0 === TT || null === (wT = TT.currentViewer) || void 0 === wT ? void 0 : wT.inPlayback)
    }
  },
  8880: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT,
      h: () => rT,
      i: () => yT,
      m: () => xT,
      p: () => GT,
      s: () => YT
    });
    const dT = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      yT = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      rT = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      xT = 3;

    function YT(TT) {
      return void 0 === TT ? -1 : yT.indexOf(TT)
    }

    function GT(TT, wT) {
      return YT(wT) > YT(TT) ? wT : TT
    }
  },
  8892: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      d: () => rT,
      f: () => YT,
      g: () => oT
    });
    const dT = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((TT => `Key${TT}`)), ...Array.from({
        length: 10
      }, ((TT, wT) => `Digit${wT}`)), ...Array.from({
        length: 12
      }, ((TT, wT) => `F${wT+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((TT, wT) => `Numpad${wT}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      yT = new Map(dT.map(((TT, wT) => [TT, wT])));

    function rT(TT) {
      var wT;
      return null !== (wT = yT.get(TT)) && void 0 !== wT ? wT : 0
    }
    const xT = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function YT(TT) {
      return /^Key[A-Z]$/.test(TT) ? "letter" : /^(Digit|Numpad)\d$/.test(TT) ? "digit" : xT.has(TT) ? "symbol" : null
    }
    const GT = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function oT(TT) {
      return 1 << GT.indexOf(TT)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);