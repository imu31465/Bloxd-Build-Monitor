export const id = 160;
export const ids = [160];
export const modules = {
  37654: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      h: () => VO,
      i: () => QO,
      m: () => dO,
      p: () => hO,
      s: () => nO
    });
    var kO = EO(2158);
    let LO = !1;
    const zO = [];

    function nO(OO) {
      if (OO !== LO) {
        LO = OO;
        for (const OO of zO) OO()
      }
    }

    function dO(OO) {
      zO.push(OO)
    }

    function BO() {
      return LO
    }
    const HO = [];

    function QO() {
      for (const OO of HO) OO()
    }

    function hO(OO) {
      HO.push(OO)
    }

    function VO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return LO || (0, kO.isTextEntry)(OO)
    }
  },
  11625: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      e: () => zO
    });
    var kO = EO(2411);
    const LO = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      zO = OO => "string" === typeof OO.icon && "" !== OO.icon && "string" === typeof OO.keycode && LO.test(OO.keycode),
      nO = OO => "Space" === OO ? "_" : kO.i[OO]
  },
  41137: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      g: () => nO,
      j: () => dO
    });
    let kO = !1;
    const LO = [];

    function zO() {
      return kO
    }

    function nO(OO) {
      if (kO === OO) return !1;
      kO = OO;
      for (const yO of LO) yO();
      return !0
    }

    function dO(OO) {
      LO.push(OO)
    }
  },
  41814: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    class kO {
      constructor(OO) {
        this.events = OO, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(OO, yO) {
        if (null === OO) return this.recent.length = 0, void this.endEpisode(yO);
        if (this.sampleSum += OO, this.sampleCount++, this.recent.push(OO), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, OO), this.episode.sum += OO, this.episode.count++), this.recent.length < 5) return;
        const EO = function(OO) {
          let yO = 0;
          for (const EO of OO) yO += EO;
          return yO / OO.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? EO : Math.min(this.minWindowAvg, EO), null === this.episode && EO < 20 ? (this.episode = {
          startedAtMs: yO - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * EO,
          count: 5
        }, this.events.onEpisodeStarted(EO)) : null !== this.episode && EO >= 25 && this.endEpisode(yO)
      }
      endEpisode(OO) {
        if (null === this.episode) return;
        const {
          startedAtMs: yO,
          minFps: EO,
          sum: kO,
          count: LO
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: yO,
          durationMs: OO - yO,
          minFps: zO(EO),
          avgFps: zO(kO / LO)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: LO(this.minWindowAvg),
          fps_avg_bucket: LO(this.sampleSum / this.sampleCount)
        }
      }
    }

    function LO(OO) {
      return OO < 15 ? "<15" : OO < 30 ? "15-30" : OO < 50 ? "30-50" : "50+"
    }

    function zO(OO) {
      return Math.round(10 * OO) / 10
    }
  },
  41781: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO
    });
    var kO = EO(1516);

    function LO(OO) {
      if ("error" === OO.type) {
        const {
          error: yO,
          filename: EO
        } = OO;
        return yO instanceof Error && (EO.startsWith(window.location.origin) || EO.startsWith("wasm://"))
      }
      const yO = OO.reason;
      if (yO instanceof Error) {
        var EO;
        const OO = `${yO.name}: ${yO.message}`;
        return !(0, kO.q)(null !== (EO = yO.stack) && void 0 !== EO ? EO : "") && !(0, kO.i)(OO) && !(0, kO.m)(OO)
      }
      return "string" === typeof yO && !(0, kO.i)(yO)
    }
  },
  41790: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => sO
    });
    var kO = EO(21),
      LO = EO(2463),
      zO = EO(41137),
      nO = EO(24),
      dO = EO(1962),
      BO = EO(41797),
      HO = EO(37654),
      QO = EO(11625),
      hO = EO(2070),
      VO = EO(41225),
      tO = EO(3154),
      gO = EO(41804),
      wO = EO(2407),
      bO = EO(32),
      DO = EO(41735),
      UO = EO(9021),
      RO = EO(5292),
      KO = EO(50);
    const cO = [...Object.values(KO.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      FO = {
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
    const fO = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class GO {
      constructor(OO) {
        this.source = OO, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(UO.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, OO.onBindingsChanged((() => {
          this.keyTable = null
        })), OO.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(OO) {
        return vO(this.keyListeners, OO)
      }
      onUnboundKey(OO) {
        return this.onKey(((yO, EO, kO, LO, zO, nO) => {
          EO && LO && !kO && OO(yO, nO)
        }))
      }
      onActions(OO) {
        return vO(this.actionsListeners, OO)
      }
      onPointerLock(OO) {
        return vO(this.pointerLockListeners, OO)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const OO = this.source.now();
        for (const [yO, EO] of this.pointersDown) {
          if (OO - EO < RO.i) return !0;
          this.pointersDown.delete(yO)
        }
        return !1
      }
      listen(OO, yO) {
        this.doc = yO, this.typingTarget = yO.activeElement, this.typing = this.source.isTyping(yO.activeElement), this.pointerLocked = null !== yO.pointerLockElement;
        const EO = {
          capture: !0,
          passive: !0
        };
        OO.addEventListener("keydown", (OO => {
          this.updateTyping(ZO(OO)), OO.isComposing || this.typing || this.keyDown(OO.code, OO.altKey || OO.ctrlKey || OO.metaKey)
        }), EO), OO.addEventListener("keyup", (OO => {
          this.typing || ("MetaLeft" === OO.code || "MetaRight" === OO.code ? this.releaseAll() : this.keyUp((0, UO.f)(OO.code)))
        }), EO);
        const kO = OO => {
          if ("pointerdown" === OO.type ? this.pointersDown.set(OO.pointerId, this.source.now()) : "pointerup" === OO.type && this.pointersDown.delete(OO.pointerId), "mouse" === OO.pointerType && OO.isTrusted) {
            const yO = ("pointerdown" === OO.type || 0 !== this.gameButtons) && this.source.isOnGame(ZO(OO));
            this.setMouseButtons(OO.buttons, OO.altKey || OO.ctrlKey || OO.metaKey, yO)
          }
        };
        OO.addEventListener("pointerdown", kO, EO), OO.addEventListener("pointermove", kO, EO), OO.addEventListener("pointerup", kO, EO), OO.addEventListener("pointercancel", (OO => {
          this.pointersDown.delete(OO.pointerId)
        }), EO), OO.addEventListener("focusin", (OO => {
          this.updateTyping(ZO(OO))
        }), EO), OO.addEventListener("focusout", (OO => {
          this.updateTyping(OO.relatedTarget)
        }), EO), OO.addEventListener("blur", (yO => {
          yO.target === OO && this.releaseAll()
        }), EO), yO.addEventListener("visibilitychange", (() => {
          yO.hidden && this.releaseAll()
        })), yO.addEventListener("pointerlockchange", (() => {
          const OO = null !== yO.pointerLockElement;
          if (OO !== this.pointerLocked) {
            this.pointerLocked = OO;
            const yO = this.source.now();
            for (const EO of this.pointerLockListeners) EO(OO, yO)
          }
        }))
      }
      keyDown(OO, yO) {
        const EO = (0, UO.f)(OO);
        if (0 === this.held[EO]) {
          const OO = this.source.now();
          this.press(EO, yO, OO) && this.updateActionBits(OO)
        }
      }
      keyUp(OO) {
        const yO = this.source.now();
        this.release(OO, yO) && this.updateActionBits(yO)
      }
      setMouseButtons(OO, yO, EO) {
        const kO = OO ^ this.mouseButtons;
        if (0 === kO) return;
        const LO = kO & OO;
        this.gameButtons = this.gameButtons & ~LO & OO | (EO ? LO : 0), this.mouseButtons = OO, this.mouseShortcut = yO;
        for (const [zO, nO] of fO) 0 !== (kO & zO) && (0 === (OO & zO) ? this.keyUp((0, UO.f)(nO)) : !this.typing && this.source.isInPlay() && this.keyDown(nO, yO))
      }
      reconcile() {
        const OO = this.playStateChangedAtMs,
          yO = this.typingTarget;
        if (this.updateTyping(function(OO) {
            return !1 === (null === OO || void 0 === OO ? void 0 : OO.isConnected)
          }(yO) && null !== this.doc ? this.doc.activeElement : yO), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const EO = Math.max(OO, this.lastRecordMs);
        for (let kO = 0; kO < this.held.length; kO++) {
          const OO = this.held[kO] - 1;
          OO >= 0 && 0 === (2 & OO) && (this.held[kO] = 1 + (8 | OO))
        }
        for (const [kO, LO] of fO) {
          const OO = (0, UO.f)(LO);
          0 !== (this.gameButtons & kO) && 0 === this.held[OO] && this.press(OO, this.mouseShortcut, EO)
        }
        this.updateActionBits(EO)
      }
      releaseAll() {
        this.pointersDown.clear();
        const OO = this.source.now();
        let yO = !1;
        for (let EO = 0; this.heldCount > 0 && EO < this.held.length; EO++) yO = this.release(EO, OO) || yO;
        this.mouseButtons = 0, this.gameButtons = 0, yO && this.updateActionBits(OO)
      }
      press(OO, yO, EO) {
        const kO = this.source.isInPlay(),
          LO = kO ? this.getKeyTable() : null,
          zO = null === LO || yO || 1 === LO.bound[OO],
          nO = null !== LO && 0 !== LO.actionBits[OO];
        return this.held[OO] = 1 + (zO ? 1 : 0) + (kO ? 2 : 0) + (nO ? 4 : 0), this.heldCount++, this.emit(OO, !0, zO, kO, nO, EO), nO
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(OO, yO) {
        const EO = this.held[OO];
        return 0 !== EO && (this.held[OO] = 0, this.heldCount--, this.emit(OO, !1, 0 !== (EO - 1 & 1), 0 !== (EO - 1 & 2), 0 !== (EO - 1 & 4), yO), 0 !== (EO - 1 & 10))
      }
      updateActionBits(OO) {
        let yO = 0;
        if (this.heldCount > 0) {
          const OO = this.getKeyTable().actionBits;
          for (let EO = 0; EO < this.held.length; EO++) {
            const kO = this.held[EO];
            0 !== kO && 0 !== (kO - 1 & 10) && (yO |= OO[EO])
          }
        }
        if (yO !== this.actionBits) {
          this.actionBits = yO, this.lastRecordMs = Math.max(this.lastRecordMs, OO);
          for (const EO of this.actionsListeners) EO(yO, OO)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(OO, yO) {
          const EO = new Uint8Array(UO.c.length),
            kO = new Uint16Array(UO.c.length);
          EO[0] = 1;
          for (const LO of cO) EO[(0, UO.f)(LO)] = 1;
          for (const [LO, zO] of Object.entries(OO)) {
            if (yO.has(LO)) continue;
            const OO = FO[LO],
              nO = void 0 === OO ? 0 : (0, UO.k)(OO);
            for (const yO of zO) {
              const OO = (0, UO.f)(yO);
              EO[OO] = 1, 0 !== OO && (kO[OO] |= nO)
            }
          }
          return {
            bound: EO,
            actionBits: kO
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(OO) {
        this.typingTarget = OO, this.setTyping(this.source.isTyping(OO))
      }
      setTyping(OO) {
        OO && !this.typing ? (this.typing = !0, this.releaseAll()) : !OO && this.typing && this.playStateChanged(), this.typing = OO
      }
      emit(OO, yO, EO, kO, LO, zO) {
        const nO = UO.c[OO];
        this.lastRecordMs = Math.max(this.lastRecordMs, zO);
        for (const dO of this.keyListeners) dO(nO, yO, EO, kO, LO, zO)
      }
    }

    function ZO(OO) {
      var yO;
      return null !== (yO = OO.composedPath()[0]) && void 0 !== yO ? yO : OO.target
    }

    function vO(OO, yO) {
      return OO.push(yO), () => {
        const EO = OO.indexOf(yO); - 1 !== EO && OO.splice(EO, 1)
      }
    }
    const JO = "replayInput",
      pO = new Set([...wO.C, ...wO.k].filter((OO => "replayViewerOpen" !== OO && "toggleFreeCam" !== OO)));
    let mO = null;

    function jO() {
      var OO;
      return (null !== (OO = LO.e.get("customButtons")) && void 0 !== OO ? OO : []).filter(QO.e).map((OO => OO.keycode))
    }

    function sO() {
      return null === mO && "0" !== String(bO.i.getItem(JO)) && (mO = new GO({
        isInPlay: () => "inGame" === kO.e.get("gameState") && !(0, dO.o)() && !(0, zO.c)() && ! function() {
          var OO, yO;
          return !0 === (null === (OO = (0, tO.e)()) || void 0 === OO || null === (yO = OO.client) || void 0 === yO ? void 0 : yO.isReplayMode()) || (0, gO.c)()
        }(),
        isTyping: HO.h,
        getBindings: () => ({
          ...wO.w,
          customButtons: jO(),
          pageKeys: (0, BO.e)()
        }),
        ignoredActions: pO,
        onBindingsChanged: OO => {
          nO.l.subscribe("customBindingsChanged", OO), LO.e.subscribe("customButtons", OO), LO.e.subscribeReset(OO), (0, BO.i)(OO)
        },
        onPlayStateChanged: OO => {
          (0, HO.m)(OO), (0, zO.j)(OO), (0, dO.D)(OO), nO.l.subscribe("appManagerUpdated|gameState", OO)
        },
        isOnGame: OO => OO instanceof Element && (0, hO.i)(OO) && !(0, VO.j)(OO),
        now: DO.c
      }), mO.listen(window, document)), mO
    }
  },
  41225: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      f: () => wO,
      g: () => LO,
      j: () => dO,
      n: () => HO,
      q: () => VO
    });
    var kO = EO(41229);
    const LO = "data-camera-fade",
      zO = "data-catches-game-presses",
      nO = "data-camera-fade-layer";

    function dO(OO) {
      return OO instanceof Element && OO.hasAttribute(zO)
    }
    let BO = null;

    function HO(OO) {
      BO = OO
    }

    function QO() {
      const OO = document.createElement("div"),
        {
          style: yO
        } = OO;
      return yO.position = "absolute", yO.left = "0", yO.right = "0", yO.pointerEvents = "none", OO
    }

    function hO(OO) {
      const yO = QO();
      return yO.style[OO] = "0", yO.style.height = 100 * kO.c + "%", yO.style.background = "#000000", yO.style.pointerEvents = "auto", VO(yO), yO
    }

    function VO(OO) {
      OO.setAttribute(zO, "");
      const yO = ["touchstart", "touchmove", "touchend", "touchcancel"];
      OO.addEventListener("mousedown", gO), OO.addEventListener("contextmenu", tO);
      for (const EO of yO) OO.addEventListener(EO, tO);
      return () => {
        OO.removeAttribute(zO), OO.removeEventListener("mousedown", gO), OO.removeEventListener("contextmenu", tO);
        for (const EO of yO) OO.removeEventListener(EO, tO)
      }
    }

    function tO(OO) {
      OO.preventDefault(), OO.stopPropagation()
    }

    function gO(OO) {
      tO(OO);
      const yO = document.activeElement;
      yO instanceof HTMLElement && yO !== document.body && yO.blur()
    }
    class wO {
      constructor(OO) {
        this.getContainer = OO, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(OO, yO) {
        var EO;
        if (!this.elements && yO <= 0) return;
        const {
          fade: kO
        } = this.getElements(), LO = null !== (EO = BO) && void 0 !== EO ? EO : this.getContainer();
        kO.parentElement !== LO && LO.appendChild(kO);
        const zO = this.markHost(yO > 0 ? BO : null, yO >= 1);
        (OO !== this.colour || yO !== this.alpha || zO) && (OO !== this.colour && (kO.style.background = OO), kO.style.opacity = String(yO), kO.style.display = yO > 0 ? "" : "none", this.fadeKeeperHosts(yO), this.colour = OO, this.alpha = yO)
      }
      fadeKeeperHosts(OO) {
        var yO;
        const EO = null === (yO = this.markedHost) || void 0 === yO ? void 0 : yO.parentElement;
        if (EO)
          for (const kO of EO.querySelectorAll("[data-camera-keeper-host]")) kO.style.setProperty("--camera-fade-alpha", String(OO))
      }
      setLetterbox(OO, yO) {
        if (OO === this.letterbox) return;
        if (!this.elements && !OO) return;
        const {
          top: EO,
          bottom: kO
        } = this.getElements();
        this.letterbox = OO;
        const LO = !yO || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        EO.style.transition = LO, kO.style.transition = LO, EO.style.transform = OO ? "translateY(0)" : "translateY(-100%)", kO.style.transform = OO ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: OO
        } = this;
        OO && (this.markHost(null, !1), OO.fade.remove(), OO.top.remove(), OO.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(OO, yO) {
        var EO;
        const kO = OO !== this.markedHost;
        if (!kO && yO === this.markedCovered) return !1;
        var zO, nO;
        kO && (null === (zO = this.markedHost) || void 0 === zO || null === (nO = zO.parentElement) || void 0 === nO || nO.removeAttribute(LO));
        return null === OO || void 0 === OO || null === (EO = OO.parentElement) || void 0 === EO || EO.setAttribute(LO, yO ? "covered" : ""), this.markedHost = OO, this.markedCovered = yO, kO
      }
      getElements() {
        if (this.elements) return this.elements;
        const OO = hO("top"),
          yO = hO("bottom");
        OO.style.transform = "translateY(-100%)", yO.style.transform = "translateY(100%)";
        const EO = QO();
        EO.style.top = "0", EO.style.bottom = "0", EO.style.display = "none", EO.setAttribute(nO, "");
        const kO = this.getContainer();
        return kO.appendChild(OO), kO.appendChild(yO), OO.getBoundingClientRect(), this.elements = {
          fade: EO,
          top: OO,
          bottom: yO
        }, this.elements
      }
    }
  },
  41229: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      f: () => LO
    });
    const kO = .12,
      LO = 1 - 2 * kO
  },
  41797: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      e: () => dO,
      i: () => BO
    });
    const kO = new Map,
      LO = [];

    function zO() {
      for (const OO of LO) OO()
    }

    function nO(OO) {
      var yO;
      return kO.set(OO, (null !== (yO = kO.get(OO)) && void 0 !== yO ? yO : 0) + 1), zO(), () => {
        const yO = kO.get(OO) - 1;
        0 === yO ? kO.delete(OO) : kO.set(OO, yO), zO()
      }
    }

    function dO() {
      return [...kO.keys()]
    }

    function BO(OO) {
      LO.push(OO)
    }
  },
  41804: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      d: () => dO,
      g: () => hO,
      h: () => HO,
      k: () => nO,
      o: () => QO,
      r: () => BO
    });
    let kO = null,
      LO = null,
      zO = null;

    function nO(OO) {
      kO = OO
    }

    function dO() {
      return kO
    }

    function BO(OO) {
      LO = OO
    }

    function HO() {
      return LO
    }

    function QO(OO) {
      zO = OO
    }

    function hO() {
      return zO
    }

    function VO() {
      var OO, yO;
      return !0 === (null === (OO = LO) || void 0 === OO || null === (yO = OO.currentViewer) || void 0 === yO ? void 0 : yO.inPlayback)
    }
  },
  9006: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO,
      i: () => zO,
      l: () => LO,
      o: () => nO,
      p: () => BO,
      r: () => dO
    });
    const kO = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      LO = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      zO = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      nO = 3;

    function dO(OO) {
      return void 0 === OO ? -1 : LO.indexOf(OO)
    }

    function BO(OO, yO) {
      return dO(yO) > dO(OO) ? yO : OO
    }
  },
  9021: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      f: () => zO,
      h: () => dO,
      k: () => HO
    });
    const kO = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((OO => `Key${OO}`)), ...Array.from({
        length: 10
      }, ((OO, yO) => `Digit${yO}`)), ...Array.from({
        length: 12
      }, ((OO, yO) => `F${yO+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((OO, yO) => `Numpad${yO}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      LO = new Map(kO.map(((OO, yO) => [OO, yO])));

    function zO(OO) {
      var yO;
      return null !== (yO = LO.get(OO)) && void 0 !== yO ? yO : 0
    }
    const nO = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function dO(OO) {
      return /^Key[A-Z]$/.test(OO) ? "letter" : /^(Digit|Numpad)\d$/.test(OO) ? "digit" : nO.has(OO) ? "symbol" : null
    }
    const BO = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function HO(OO) {
      return 1 << BO.indexOf(OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);