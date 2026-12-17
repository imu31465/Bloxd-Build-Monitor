export const id = 175;
export const ids = [175];
export const modules = {
  38667: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      d: () => gO,
      e: () => QO,
      h: () => uO,
      i: () => LO,
      j: () => IO
    });
    var TO = MO(2341);
    let SO = !1;
    const HO = [];

    function IO(OO) {
      if (OO !== SO) {
        SO = OO;
        for (const OO of HO) OO()
      }
    }

    function uO(OO) {
      HO.push(OO)
    }

    function kO() {
      return SO
    }
    const aO = [];

    function QO() {
      for (const OO of aO) OO()
    }

    function LO(OO) {
      aO.push(OO)
    }

    function gO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return SO || (0, TO.isTextEntry)(OO)
    }
  },
  12580: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      i: () => HO
    });
    var TO = MO(2576);
    const SO = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      HO = OO => "string" === typeof OO.icon && "" !== OO.icon && "string" === typeof OO.keycode && SO.test(OO.keycode),
      IO = OO => "Space" === OO ? "_" : TO.d[OO]
  },
  41819: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      h: () => IO,
      i: () => uO
    });
    let TO = !1;
    const SO = [];

    function HO() {
      return TO
    }

    function IO(OO) {
      if (TO === OO) return !1;
      TO = OO;
      for (const DO of SO) DO();
      return !0
    }

    function uO(OO) {
      SO.push(OO)
    }
  },
  42568: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    class TO {
      constructor(OO) {
        this.events = OO, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(OO, DO) {
        if (null === OO) return this.recent.length = 0, void this.endEpisode(DO);
        if (this.sampleSum += OO, this.sampleCount++, this.recent.push(OO), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, OO), this.episode.sum += OO, this.episode.count++), this.recent.length < 5) return;
        const MO = function(OO) {
          let DO = 0;
          for (const MO of OO) DO += MO;
          return DO / OO.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? MO : Math.min(this.minWindowAvg, MO), null === this.episode && MO < 20 ? (this.episode = {
          startedAtMs: DO - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * MO,
          count: 5
        }, this.events.onEpisodeStarted(MO)) : null !== this.episode && MO >= 25 && this.endEpisode(DO)
      }
      endEpisode(OO) {
        if (null === this.episode) return;
        const {
          startedAtMs: DO,
          minFps: MO,
          sum: TO,
          count: SO
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: DO,
          durationMs: OO - DO,
          minFps: HO(MO),
          avgFps: HO(TO / SO)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: SO(this.minWindowAvg),
          fps_avg_bucket: SO(this.sampleSum / this.sampleCount)
        }
      }
    }

    function SO(OO) {
      return OO < 15 ? "<15" : OO < 30 ? "15-30" : OO < 50 ? "30-50" : "50+"
    }

    function HO(OO) {
      return Math.round(10 * OO) / 10
    }
  },
  42541: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    var TO = MO(1665);

    function SO(OO) {
      if ("error" === OO.type) {
        const {
          error: DO,
          filename: MO
        } = OO;
        return DO instanceof Error && (MO.startsWith(window.location.origin) || MO.startsWith("wasm://"))
      }
      const DO = OO.reason;
      if (DO instanceof Error) {
        var MO;
        const OO = `${DO.name}: ${DO.message}`;
        return !(0, TO.n)(null !== (MO = DO.stack) && void 0 !== MO ? MO : "") && !(0, TO.j)(OO) && !(0, TO.m)(OO)
      }
      return "string" === typeof DO && !(0, TO.j)(DO)
    }
  },
  42545: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => YO
    });
    var TO = MO(13),
      SO = MO(2627),
      HO = MO(41819),
      IO = MO(18),
      uO = MO(2146),
      kO = MO(42550),
      aO = MO(38667),
      QO = MO(12580),
      LO = MO(2222),
      gO = MO(41918),
      zO = MO(3320),
      EO = MO(42557),
      PO = MO(2573),
      xO = MO(27),
      XO = MO(42485),
      pO = MO(9505),
      wO = MO(5573),
      CO = MO(50);
    const ZO = [...Object.values(CO.f).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      KO = {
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
    const UO = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class sO {
      constructor(OO) {
        this.source = OO, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(pO.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, OO.onBindingsChanged((() => {
          this.keyTable = null
        })), OO.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(OO) {
        return RO(this.keyListeners, OO)
      }
      onUnboundKey(OO) {
        return this.onKey(((DO, MO, TO, SO, HO, IO) => {
          MO && SO && !TO && OO(DO, IO)
        }))
      }
      onActions(OO) {
        return RO(this.actionsListeners, OO)
      }
      onPointerLock(OO) {
        return RO(this.pointerLockListeners, OO)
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
        for (const [DO, MO] of this.pointersDown) {
          if (OO - MO < wO.j) return !0;
          this.pointersDown.delete(DO)
        }
        return !1
      }
      listen(OO, DO) {
        this.doc = DO, this.typingTarget = DO.activeElement, this.typing = this.source.isTyping(DO.activeElement), this.pointerLocked = null !== DO.pointerLockElement;
        const MO = {
          capture: !0,
          passive: !0
        };
        OO.addEventListener("keydown", (OO => {
          this.updateTyping(AO(OO)), OO.isComposing || this.typing || this.keyDown(OO.code, OO.altKey || OO.ctrlKey || OO.metaKey)
        }), MO), OO.addEventListener("keyup", (OO => {
          this.typing || ("MetaLeft" === OO.code || "MetaRight" === OO.code ? this.releaseAll() : this.keyUp((0, pO.f)(OO.code)))
        }), MO);
        const TO = OO => {
          if ("pointerdown" === OO.type ? this.pointersDown.set(OO.pointerId, this.source.now()) : "pointerup" === OO.type && this.pointersDown.delete(OO.pointerId), "mouse" === OO.pointerType && OO.isTrusted) {
            const DO = ("pointerdown" === OO.type || 0 !== this.gameButtons) && this.source.isOnGame(AO(OO));
            this.setMouseButtons(OO.buttons, OO.altKey || OO.ctrlKey || OO.metaKey, DO)
          }
        };
        OO.addEventListener("pointerdown", TO, MO), OO.addEventListener("pointermove", TO, MO), OO.addEventListener("pointerup", TO, MO), OO.addEventListener("pointercancel", (OO => {
          this.pointersDown.delete(OO.pointerId)
        }), MO), OO.addEventListener("focusin", (OO => {
          this.updateTyping(AO(OO))
        }), MO), OO.addEventListener("focusout", (OO => {
          this.updateTyping(OO.relatedTarget)
        }), MO), OO.addEventListener("blur", (DO => {
          DO.target === OO && this.releaseAll()
        }), MO), DO.addEventListener("visibilitychange", (() => {
          DO.hidden && this.releaseAll()
        })), DO.addEventListener("pointerlockchange", (() => {
          const OO = null !== DO.pointerLockElement;
          if (OO !== this.pointerLocked) {
            this.pointerLocked = OO;
            const DO = this.source.now();
            for (const MO of this.pointerLockListeners) MO(OO, DO)
          }
        }))
      }
      keyDown(OO, DO) {
        const MO = (0, pO.f)(OO);
        if (0 === this.held[MO]) {
          const OO = this.source.now();
          this.press(MO, DO, OO) && this.updateActionBits(OO)
        }
      }
      keyUp(OO) {
        const DO = this.source.now();
        this.release(OO, DO) && this.updateActionBits(DO)
      }
      setMouseButtons(OO, DO, MO) {
        const TO = OO ^ this.mouseButtons;
        if (0 === TO) return;
        const SO = TO & OO;
        this.gameButtons = this.gameButtons & ~SO & OO | (MO ? SO : 0), this.mouseButtons = OO, this.mouseShortcut = DO;
        for (const [HO, IO] of UO) 0 !== (TO & HO) && (0 === (OO & HO) ? this.keyUp((0, pO.f)(IO)) : !this.typing && this.source.isInPlay() && this.keyDown(IO, DO))
      }
      reconcile() {
        const OO = this.playStateChangedAtMs,
          DO = this.typingTarget;
        if (this.updateTyping(function(OO) {
            return !1 === (null === OO || void 0 === OO ? void 0 : OO.isConnected)
          }(DO) && null !== this.doc ? this.doc.activeElement : DO), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const MO = Math.max(OO, this.lastRecordMs);
        for (let TO = 0; TO < this.held.length; TO++) {
          const OO = this.held[TO] - 1;
          OO >= 0 && 0 === (2 & OO) && (this.held[TO] = 1 + (8 | OO))
        }
        for (const [TO, SO] of UO) {
          const OO = (0, pO.f)(SO);
          0 !== (this.gameButtons & TO) && 0 === this.held[OO] && this.press(OO, this.mouseShortcut, MO)
        }
        this.updateActionBits(MO)
      }
      releaseAll() {
        this.pointersDown.clear();
        const OO = this.source.now();
        let DO = !1;
        for (let MO = 0; this.heldCount > 0 && MO < this.held.length; MO++) DO = this.release(MO, OO) || DO;
        this.mouseButtons = 0, this.gameButtons = 0, DO && this.updateActionBits(OO)
      }
      press(OO, DO, MO) {
        const TO = this.source.isInPlay(),
          SO = TO ? this.getKeyTable() : null,
          HO = null === SO || DO || 1 === SO.bound[OO],
          IO = null !== SO && 0 !== SO.actionBits[OO];
        return this.held[OO] = 1 + (HO ? 1 : 0) + (TO ? 2 : 0) + (IO ? 4 : 0), this.heldCount++, this.emit(OO, !0, HO, TO, IO, MO), IO
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(OO, DO) {
        const MO = this.held[OO];
        return 0 !== MO && (this.held[OO] = 0, this.heldCount--, this.emit(OO, !1, 0 !== (MO - 1 & 1), 0 !== (MO - 1 & 2), 0 !== (MO - 1 & 4), DO), 0 !== (MO - 1 & 10))
      }
      updateActionBits(OO) {
        let DO = 0;
        if (this.heldCount > 0) {
          const OO = this.getKeyTable().actionBits;
          for (let MO = 0; MO < this.held.length; MO++) {
            const TO = this.held[MO];
            0 !== TO && 0 !== (TO - 1 & 10) && (DO |= OO[MO])
          }
        }
        if (DO !== this.actionBits) {
          this.actionBits = DO, this.lastRecordMs = Math.max(this.lastRecordMs, OO);
          for (const MO of this.actionsListeners) MO(DO, OO)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(OO, DO) {
          const MO = new Uint8Array(pO.b.length),
            TO = new Uint16Array(pO.b.length);
          MO[0] = 1;
          for (const SO of ZO) MO[(0, pO.f)(SO)] = 1;
          for (const [SO, HO] of Object.entries(OO)) {
            if (DO.has(SO)) continue;
            const OO = KO[SO],
              IO = void 0 === OO ? 0 : (0, pO.j)(OO);
            for (const DO of HO) {
              const OO = (0, pO.f)(DO);
              MO[OO] = 1, 0 !== OO && (TO[OO] |= IO)
            }
          }
          return {
            bound: MO,
            actionBits: TO
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(OO) {
        this.typingTarget = OO, this.setTyping(this.source.isTyping(OO))
      }
      setTyping(OO) {
        OO && !this.typing ? (this.typing = !0, this.releaseAll()) : !OO && this.typing && this.playStateChanged(), this.typing = OO
      }
      emit(OO, DO, MO, TO, SO, HO) {
        const IO = pO.b[OO];
        this.lastRecordMs = Math.max(this.lastRecordMs, HO);
        for (const uO of this.keyListeners) uO(IO, DO, MO, TO, SO, HO)
      }
    }

    function AO(OO) {
      var DO;
      return null !== (DO = OO.composedPath()[0]) && void 0 !== DO ? DO : OO.target
    }

    function RO(OO, DO) {
      return OO.push(DO), () => {
        const MO = OO.indexOf(DO); - 1 !== MO && OO.splice(MO, 1)
      }
    }
    const jO = "replayInput",
      eO = new Set([...PO.D, ...PO.l].filter((OO => "replayViewerOpen" !== OO && "toggleFreeCam" !== OO)));
    let yO = null;

    function iO() {
      var OO;
      return (null !== (OO = SO.c.get("customButtons")) && void 0 !== OO ? OO : []).filter(QO.i).map((OO => OO.keycode))
    }

    function YO() {
      return null === yO && "0" !== String(xO.g.getItem(jO)) && (yO = new sO({
        isInPlay: () => "inGame" === TO.e.get("gameState") && !(0, uO.v)() && !(0, HO.e)() && ! function() {
          var OO, DO;
          return !0 === (null === (OO = (0, zO.e)()) || void 0 === OO || null === (DO = OO.client) || void 0 === DO ? void 0 : DO.isReplayMode()) || (0, EO.b)()
        }(),
        isTyping: aO.d,
        getBindings: () => ({
          ...PO.w,
          customButtons: iO(),
          pageKeys: (0, kO.h)()
        }),
        ignoredActions: eO,
        onBindingsChanged: OO => {
          IO.k.subscribe("customBindingsChanged", OO), SO.c.subscribe("customButtons", OO), SO.c.subscribeReset(OO), (0, kO.i)(OO)
        },
        onPlayStateChanged: OO => {
          (0, aO.h)(OO), (0, HO.i)(OO), (0, uO.F)(OO), IO.k.subscribe("appManagerUpdated|gameState", OO)
        },
        isOnGame: OO => OO instanceof Element && (0, LO.o)(OO) && !(0, gO.j)(OO),
        now: XO.b
      }), yO.listen(window, document)), yO
    }
  },
  41918: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      g: () => PO,
      i: () => SO,
      j: () => uO,
      k: () => aO,
      l: () => gO
    });
    var TO = MO(41927);
    const SO = "data-camera-fade",
      HO = "data-catches-game-presses",
      IO = "data-camera-fade-layer";

    function uO(OO) {
      return OO instanceof Element && OO.hasAttribute(HO)
    }
    let kO = null;

    function aO(OO) {
      kO = OO
    }

    function QO() {
      const OO = document.createElement("div"),
        {
          style: DO
        } = OO;
      return DO.position = "absolute", DO.left = "0", DO.right = "0", DO.pointerEvents = "none", OO
    }

    function LO(OO) {
      const DO = QO();
      return DO.style[OO] = "0", DO.style.height = 100 * TO.c + "%", DO.style.background = "#000000", DO.style.pointerEvents = "auto", gO(DO), DO
    }

    function gO(OO) {
      OO.setAttribute(HO, "");
      const DO = ["touchstart", "touchmove", "touchend", "touchcancel"];
      OO.addEventListener("mousedown", EO), OO.addEventListener("contextmenu", zO);
      for (const MO of DO) OO.addEventListener(MO, zO);
      return () => {
        OO.removeAttribute(HO), OO.removeEventListener("mousedown", EO), OO.removeEventListener("contextmenu", zO);
        for (const MO of DO) OO.removeEventListener(MO, zO)
      }
    }

    function zO(OO) {
      OO.preventDefault(), OO.stopPropagation()
    }

    function EO(OO) {
      zO(OO);
      const DO = document.activeElement;
      DO instanceof HTMLElement && DO !== document.body && DO.blur()
    }
    class PO {
      constructor(OO) {
        this.getContainer = OO, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(OO, DO) {
        var MO;
        if (!this.elements && DO <= 0) return;
        const {
          fade: TO
        } = this.getElements(), SO = null !== (MO = kO) && void 0 !== MO ? MO : this.getContainer();
        TO.parentElement !== SO && SO.appendChild(TO);
        const HO = this.markHost(DO > 0 ? kO : null, DO >= 1);
        (OO !== this.colour || DO !== this.alpha || HO) && (OO !== this.colour && (TO.style.background = OO), TO.style.opacity = String(DO), TO.style.display = DO > 0 ? "" : "none", this.fadeKeeperHosts(DO), this.colour = OO, this.alpha = DO)
      }
      fadeKeeperHosts(OO) {
        var DO;
        const MO = null === (DO = this.markedHost) || void 0 === DO ? void 0 : DO.parentElement;
        if (MO)
          for (const TO of MO.querySelectorAll("[data-camera-keeper-host]")) TO.style.setProperty("--camera-fade-alpha", String(OO))
      }
      setLetterbox(OO, DO) {
        if (OO === this.letterbox) return;
        if (!this.elements && !OO) return;
        const {
          top: MO,
          bottom: TO
        } = this.getElements();
        this.letterbox = OO;
        const SO = !DO || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        MO.style.transition = SO, TO.style.transition = SO, MO.style.transform = OO ? "translateY(0)" : "translateY(-100%)", TO.style.transform = OO ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: OO
        } = this;
        OO && (this.markHost(null, !1), OO.fade.remove(), OO.top.remove(), OO.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(OO, DO) {
        var MO;
        const TO = OO !== this.markedHost;
        if (!TO && DO === this.markedCovered) return !1;
        var HO, IO;
        TO && (null === (HO = this.markedHost) || void 0 === HO || null === (IO = HO.parentElement) || void 0 === IO || IO.removeAttribute(SO));
        return null === OO || void 0 === OO || null === (MO = OO.parentElement) || void 0 === MO || MO.setAttribute(SO, DO ? "covered" : ""), this.markedHost = OO, this.markedCovered = DO, TO
      }
      getElements() {
        if (this.elements) return this.elements;
        const OO = LO("top"),
          DO = LO("bottom");
        OO.style.transform = "translateY(-100%)", DO.style.transform = "translateY(100%)";
        const MO = QO();
        MO.style.top = "0", MO.style.bottom = "0", MO.style.display = "none", MO.setAttribute(IO, "");
        const TO = this.getContainer();
        return TO.appendChild(OO), TO.appendChild(DO), OO.getBoundingClientRect(), this.elements = {
          fade: MO,
          top: OO,
          bottom: DO
        }, this.elements
      }
    }
  },
  41927: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      d: () => SO
    });
    const TO = .12,
      SO = 1 - 2 * TO
  },
  42550: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      h: () => uO,
      i: () => kO
    });
    const TO = new Map,
      SO = [];

    function HO() {
      for (const OO of SO) OO()
    }

    function IO(OO) {
      var DO;
      return TO.set(OO, (null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : 0) + 1), HO(), () => {
        const DO = TO.get(OO) - 1;
        0 === DO ? TO.delete(OO) : TO.set(OO, DO), HO()
      }
    }

    function uO() {
      return [...TO.keys()]
    }

    function kO(OO) {
      SO.push(OO)
    }
  },
  42557: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => PO,
      c: () => xO,
      f: () => XO,
      j: () => QO,
      l: () => EO,
      p: () => gO,
      s: () => aO,
      u: () => zO,
      x: () => LO
    });
    var TO = MO(41160);
    const SO = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let HO = null,
      IO = null,
      uO = null,
      kO = SO;

    function aO(OO) {
      HO = OO
    }

    function QO() {
      return HO
    }

    function LO(OO) {
      IO = OO, kO = null === OO ? SO : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO
    }

    function gO() {
      return IO
    }

    function zO(OO) {
      uO = OO
    }

    function EO() {
      return uO
    }

    function PO() {
      var OO, DO;
      return !0 === (null === (OO = IO) || void 0 === OO || null === (DO = OO.currentViewer) || void 0 === DO ? void 0 : DO.inPlayback)
    }

    function xO(OO, DO, MO) {
      let SO = "off";
      return !0 === (null === OO || void 0 === OO ? void 0 : OO.recording) ? SO = "rec" : DO ? SO = "busy" : !0 === (null === OO || void 0 === OO ? void 0 : OO.clipping) && (SO = "clip"), "off" === SO && 0 === MO ? null : {
        recState: SO,
        recorderMiB: Math.round(MO / TO.d)
      }
    }

    function XO() {
      var OO, DO;
      return xO(null !== (OO = null === (DO = IO) || void 0 === DO ? void 0 : DO.recorder.current) && void 0 !== OO ? OO : null, kO.busy(), kO.memoryBytes())
    }
  },
  41160: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      d: () => SO,
      f: () => HO
    });
    const TO = 1024,
      SO = 1024 * TO;

    function HO(OO) {
      return (OO / SO).toFixed(1)
    }
  },
  9499: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO,
      g: () => HO,
      h: () => SO,
      k: () => IO,
      o: () => kO,
      r: () => uO
    });
    const TO = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      SO = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      HO = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      IO = 3;

    function uO(OO) {
      return void 0 === OO ? -1 : SO.indexOf(OO)
    }

    function kO(OO, DO) {
      return uO(DO) > uO(OO) ? DO : OO
    }
  },
  9505: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO,
      f: () => HO,
      i: () => uO,
      j: () => aO
    });
    const TO = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((OO => `Key${OO}`)), ...Array.from({
        length: 10
      }, ((OO, DO) => `Digit${DO}`)), ...Array.from({
        length: 12
      }, ((OO, DO) => `F${DO+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((OO, DO) => `Numpad${DO}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      SO = new Map(TO.map(((OO, DO) => [OO, DO])));

    function HO(OO) {
      var DO;
      return null !== (DO = SO.get(OO)) && void 0 !== DO ? DO : 0
    }
    const IO = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function uO(OO) {
      return /^Key[A-Z]$/.test(OO) ? "letter" : /^(Digit|Numpad)\d$/.test(OO) ? "digit" : IO.has(OO) ? "symbol" : null
    }
    const kO = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function aO(OO) {
      return 1 << kO.indexOf(OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);