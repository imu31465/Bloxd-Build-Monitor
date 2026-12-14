export const id = 160;
export const ids = [160];
export const modules = {
  37971: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      e: () => fY,
      f: () => pY,
      i: () => BY,
      j: () => ZY,
      l: () => qY
    });
    var lY = bY(2297);
    let HY = !1;
    const vY = [];

    function qY(YY) {
      if (YY !== HY) {
        HY = YY;
        for (const YY of vY) YY()
      }
    }

    function BY(YY) {
      vY.push(YY)
    }

    function VY() {
      return HY
    }
    const yY = [];

    function pY() {
      for (const YY of yY) YY()
    }

    function ZY(YY) {
      yY.push(YY)
    }

    function fY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return HY || (0, lY.isTextEntry)(YY)
    }
  },
  11876: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      g: () => vY
    });
    var lY = bY(2525);
    const HY = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      vY = YY => "string" === typeof YY.icon && "" !== YY.icon && "string" === typeof YY.keycode && HY.test(YY.keycode),
      qY = YY => "Space" === YY ? "_" : lY.j[YY]
  },
  41476: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      h: () => qY,
      j: () => BY
    });
    let lY = !1;
    const HY = [];

    function vY() {
      return lY
    }

    function qY(YY) {
      if (lY === YY) return !1;
      lY = YY;
      for (const QY of HY) QY();
      return !0
    }

    function BY(YY) {
      HY.push(YY)
    }
  },
  42171: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    class lY {
      constructor(YY) {
        this.events = YY, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(YY, QY) {
        if (null === YY) return this.recent.length = 0, void this.endEpisode(QY);
        if (this.sampleSum += YY, this.sampleCount++, this.recent.push(YY), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, YY), this.episode.sum += YY, this.episode.count++), this.recent.length < 5) return;
        const bY = function(YY) {
          let QY = 0;
          for (const bY of YY) QY += bY;
          return QY / YY.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? bY : Math.min(this.minWindowAvg, bY), null === this.episode && bY < 20 ? (this.episode = {
          startedAtMs: QY - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * bY,
          count: 5
        }, this.events.onEpisodeStarted(bY)) : null !== this.episode && bY >= 25 && this.endEpisode(QY)
      }
      endEpisode(YY) {
        if (null === this.episode) return;
        const {
          startedAtMs: QY,
          minFps: bY,
          sum: lY,
          count: HY
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: QY,
          durationMs: YY - QY,
          minFps: vY(bY),
          avgFps: vY(lY / HY)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: HY(this.minWindowAvg),
          fps_avg_bucket: HY(this.sampleSum / this.sampleCount)
        }
      }
    }

    function HY(YY) {
      return YY < 15 ? "<15" : YY < 30 ? "15-30" : YY < 50 ? "30-50" : "50+"
    }

    function vY(YY) {
      return Math.round(10 * YY) / 10
    }
  },
  42149: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY
    });
    var lY = bY(1676);

    function HY(YY) {
      if ("error" === YY.type) {
        const {
          error: QY,
          filename: bY
        } = YY;
        return QY instanceof Error && (bY.startsWith(window.location.origin) || bY.startsWith("wasm://"))
      }
      const QY = YY.reason;
      if (QY instanceof Error) {
        var bY;
        const YY = `${QY.name}: ${QY.message}`;
        return !(0, lY.r)(null !== (bY = QY.stack) && void 0 !== bY ? bY : "") && !(0, lY.k)(YY) && !(0, lY.n)(YY)
      }
      return "string" === typeof QY && !(0, lY.k)(QY)
    }
  },
  42152: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => gY
    });
    var lY = bY(16),
      HY = bY(2569),
      vY = bY(41476),
      qY = bY(18),
      BY = bY(2092),
      VY = bY(42154),
      yY = bY(37971),
      pY = bY(11876),
      ZY = bY(2193),
      fY = bY(41558),
      CY = bY(3213),
      oY = bY(42157),
      FY = bY(2520),
      xY = bY(29),
      KY = bY(42085),
      eY = bY(9307),
      DY = bY(5418),
      GY = bY(55);
    const AY = [...Object.values(GY.g).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      LY = {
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
    const mY = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class PY {
      constructor(YY) {
        this.source = YY, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(eY.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, YY.onBindingsChanged((() => {
          this.keyTable = null
        })), YY.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(YY) {
        return jY(this.keyListeners, YY)
      }
      onUnboundKey(YY) {
        return this.onKey(((QY, bY, lY, HY, vY, qY) => {
          bY && HY && !lY && YY(QY, qY)
        }))
      }
      onActions(YY) {
        return jY(this.actionsListeners, YY)
      }
      onPointerLock(YY) {
        return jY(this.pointerLockListeners, YY)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const YY = this.source.now();
        for (const [QY, bY] of this.pointersDown) {
          if (YY - bY < DY.i) return !0;
          this.pointersDown.delete(QY)
        }
        return !1
      }
      listen(YY, QY) {
        this.doc = QY, this.typingTarget = QY.activeElement, this.typing = this.source.isTyping(QY.activeElement), this.pointerLocked = null !== QY.pointerLockElement;
        const bY = {
          capture: !0,
          passive: !0
        };
        YY.addEventListener("keydown", (YY => {
          this.updateTyping(rY(YY)), YY.isComposing || this.typing || this.keyDown(YY.code, YY.altKey || YY.ctrlKey || YY.metaKey)
        }), bY), YY.addEventListener("keyup", (YY => {
          this.typing || ("MetaLeft" === YY.code || "MetaRight" === YY.code ? this.releaseAll() : this.keyUp((0, eY.g)(YY.code)))
        }), bY);
        const lY = YY => {
          if ("pointerdown" === YY.type ? this.pointersDown.set(YY.pointerId, this.source.now()) : "pointerup" === YY.type && this.pointersDown.delete(YY.pointerId), "mouse" === YY.pointerType && YY.isTrusted) {
            const QY = ("pointerdown" === YY.type || 0 !== this.gameButtons) && this.source.isOnGame(rY(YY));
            this.setMouseButtons(YY.buttons, YY.altKey || YY.ctrlKey || YY.metaKey, QY)
          }
        };
        YY.addEventListener("pointerdown", lY, bY), YY.addEventListener("pointermove", lY, bY), YY.addEventListener("pointerup", lY, bY), YY.addEventListener("pointercancel", (YY => {
          this.pointersDown.delete(YY.pointerId)
        }), bY), YY.addEventListener("focusin", (YY => {
          this.updateTyping(rY(YY))
        }), bY), YY.addEventListener("focusout", (YY => {
          this.updateTyping(YY.relatedTarget)
        }), bY), YY.addEventListener("blur", (QY => {
          QY.target === YY && this.releaseAll()
        }), bY), QY.addEventListener("visibilitychange", (() => {
          QY.hidden && this.releaseAll()
        })), QY.addEventListener("pointerlockchange", (() => {
          const YY = null !== QY.pointerLockElement;
          if (YY !== this.pointerLocked) {
            this.pointerLocked = YY;
            const QY = this.source.now();
            for (const bY of this.pointerLockListeners) bY(YY, QY)
          }
        }))
      }
      keyDown(YY, QY) {
        const bY = (0, eY.g)(YY);
        if (0 === this.held[bY]) {
          const YY = this.source.now();
          this.press(bY, QY, YY) && this.updateActionBits(YY)
        }
      }
      keyUp(YY) {
        const QY = this.source.now();
        this.release(YY, QY) && this.updateActionBits(QY)
      }
      setMouseButtons(YY, QY, bY) {
        const lY = YY ^ this.mouseButtons;
        if (0 === lY) return;
        const HY = lY & YY;
        this.gameButtons = this.gameButtons & ~HY & YY | (bY ? HY : 0), this.mouseButtons = YY, this.mouseShortcut = QY;
        for (const [vY, qY] of mY) 0 !== (lY & vY) && (0 === (YY & vY) ? this.keyUp((0, eY.g)(qY)) : !this.typing && this.source.isInPlay() && this.keyDown(qY, QY))
      }
      reconcile() {
        const YY = this.playStateChangedAtMs,
          QY = this.typingTarget;
        if (this.updateTyping(function(YY) {
            return !1 === (null === YY || void 0 === YY ? void 0 : YY.isConnected)
          }(QY) && null !== this.doc ? this.doc.activeElement : QY), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const bY = Math.max(YY, this.lastRecordMs);
        for (let lY = 0; lY < this.held.length; lY++) {
          const YY = this.held[lY] - 1;
          YY >= 0 && 0 === (2 & YY) && (this.held[lY] = 1 + (8 | YY))
        }
        for (const [lY, HY] of mY) {
          const YY = (0, eY.g)(HY);
          0 !== (this.gameButtons & lY) && 0 === this.held[YY] && this.press(YY, this.mouseShortcut, bY)
        }
        this.updateActionBits(bY)
      }
      releaseAll() {
        this.pointersDown.clear();
        const YY = this.source.now();
        let QY = !1;
        for (let bY = 0; this.heldCount > 0 && bY < this.held.length; bY++) QY = this.release(bY, YY) || QY;
        this.mouseButtons = 0, this.gameButtons = 0, QY && this.updateActionBits(YY)
      }
      press(YY, QY, bY) {
        const lY = this.source.isInPlay(),
          HY = lY ? this.getKeyTable() : null,
          vY = null === HY || QY || 1 === HY.bound[YY],
          qY = null !== HY && 0 !== HY.actionBits[YY];
        return this.held[YY] = 1 + (vY ? 1 : 0) + (lY ? 2 : 0) + (qY ? 4 : 0), this.heldCount++, this.emit(YY, !0, vY, lY, qY, bY), qY
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(YY, QY) {
        const bY = this.held[YY];
        return 0 !== bY && (this.held[YY] = 0, this.heldCount--, this.emit(YY, !1, 0 !== (bY - 1 & 1), 0 !== (bY - 1 & 2), 0 !== (bY - 1 & 4), QY), 0 !== (bY - 1 & 10))
      }
      updateActionBits(YY) {
        let QY = 0;
        if (this.heldCount > 0) {
          const YY = this.getKeyTable().actionBits;
          for (let bY = 0; bY < this.held.length; bY++) {
            const lY = this.held[bY];
            0 !== lY && 0 !== (lY - 1 & 10) && (QY |= YY[bY])
          }
        }
        if (QY !== this.actionBits) {
          this.actionBits = QY, this.lastRecordMs = Math.max(this.lastRecordMs, YY);
          for (const bY of this.actionsListeners) bY(QY, YY)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(YY, QY) {
          const bY = new Uint8Array(eY.c.length),
            lY = new Uint16Array(eY.c.length);
          bY[0] = 1;
          for (const HY of AY) bY[(0, eY.g)(HY)] = 1;
          for (const [HY, vY] of Object.entries(YY)) {
            if (QY.has(HY)) continue;
            const YY = LY[HY],
              qY = void 0 === YY ? 0 : (0, eY.m)(YY);
            for (const QY of vY) {
              const YY = (0, eY.g)(QY);
              bY[YY] = 1, 0 !== YY && (lY[YY] |= qY)
            }
          }
          return {
            bound: bY,
            actionBits: lY
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(YY) {
        this.typingTarget = YY, this.setTyping(this.source.isTyping(YY))
      }
      setTyping(YY) {
        YY && !this.typing ? (this.typing = !0, this.releaseAll()) : !YY && this.typing && this.playStateChanged(), this.typing = YY
      }
      emit(YY, QY, bY, lY, HY, vY) {
        const qY = eY.c[YY];
        this.lastRecordMs = Math.max(this.lastRecordMs, vY);
        for (const BY of this.keyListeners) BY(qY, QY, bY, lY, HY, vY)
      }
    }

    function rY(YY) {
      var QY;
      return null !== (QY = YY.composedPath()[0]) && void 0 !== QY ? QY : YY.target
    }

    function jY(YY, QY) {
      return YY.push(QY), () => {
        const bY = YY.indexOf(QY); - 1 !== bY && YY.splice(bY, 1)
      }
    }
    const cY = "replayInput",
      hY = new Set([...FY.F, ...FY.j].filter((YY => "replayViewerOpen" !== YY && "toggleFreeCam" !== YY)));
    let wY = null;

    function dY() {
      var YY;
      return (null !== (YY = HY.c.get("customButtons")) && void 0 !== YY ? YY : []).filter(pY.g).map((YY => YY.keycode))
    }

    function gY() {
      return null === wY && "0" !== String(xY.k.getItem(cY)) && (wY = new PY({
        isInPlay: () => "inGame" === lY.d.get("gameState") && !(0, BY.w)() && !(0, vY.e)() && ! function() {
          var YY, QY;
          return !0 === (null === (YY = (0, CY.c)()) || void 0 === YY || null === (QY = YY.client) || void 0 === QY ? void 0 : QY.isReplayMode()) || (0, oY.e)()
        }(),
        isTyping: yY.e,
        getBindings: () => ({
          ...FY.v,
          customButtons: dY(),
          pageKeys: (0, VY.f)()
        }),
        ignoredActions: hY,
        onBindingsChanged: YY => {
          qY.n.subscribe("customBindingsChanged", YY), HY.c.subscribe("customButtons", YY), HY.c.subscribeReset(YY), (0, VY.h)(YY)
        },
        onPlayStateChanged: YY => {
          (0, yY.i)(YY), (0, vY.j)(YY), (0, BY.H)(YY), qY.n.subscribe("appManagerUpdated|gameState", YY)
        },
        isOnGame: YY => YY instanceof Element && (0, ZY.i)(YY) && !(0, fY.m)(YY),
        now: KY.c
      }), wY.listen(window, document)), wY
    }
  },
  41558: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      g: () => FY,
      k: () => HY,
      m: () => BY,
      p: () => yY,
      s: () => fY
    });
    var lY = bY(41562);
    const HY = "data-camera-fade",
      vY = "data-catches-game-presses",
      qY = "data-camera-fade-layer";

    function BY(YY) {
      return YY instanceof Element && YY.hasAttribute(vY)
    }
    let VY = null;

    function yY(YY) {
      VY = YY
    }

    function pY() {
      const YY = document.createElement("div"),
        {
          style: QY
        } = YY;
      return QY.position = "absolute", QY.left = "0", QY.right = "0", QY.pointerEvents = "none", YY
    }

    function ZY(YY) {
      const QY = pY();
      return QY.style[YY] = "0", QY.style.height = 100 * lY.d + "%", QY.style.background = "#000000", QY.style.pointerEvents = "auto", fY(QY), QY
    }

    function fY(YY) {
      YY.setAttribute(vY, "");
      const QY = ["touchstart", "touchmove", "touchend", "touchcancel"];
      YY.addEventListener("mousedown", oY), YY.addEventListener("contextmenu", CY);
      for (const bY of QY) YY.addEventListener(bY, CY);
      return () => {
        YY.removeAttribute(vY), YY.removeEventListener("mousedown", oY), YY.removeEventListener("contextmenu", CY);
        for (const bY of QY) YY.removeEventListener(bY, CY)
      }
    }

    function CY(YY) {
      YY.preventDefault(), YY.stopPropagation()
    }

    function oY(YY) {
      CY(YY);
      const QY = document.activeElement;
      QY instanceof HTMLElement && QY !== document.body && QY.blur()
    }
    class FY {
      constructor(YY) {
        this.getContainer = YY, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(YY, QY) {
        var bY;
        if (!this.elements && QY <= 0) return;
        const {
          fade: lY
        } = this.getElements(), HY = null !== (bY = VY) && void 0 !== bY ? bY : this.getContainer();
        lY.parentElement !== HY && HY.appendChild(lY);
        const vY = this.markHost(QY > 0 ? VY : null, QY >= 1);
        (YY !== this.colour || QY !== this.alpha || vY) && (YY !== this.colour && (lY.style.background = YY), lY.style.opacity = String(QY), lY.style.display = QY > 0 ? "" : "none", this.fadeKeeperHosts(QY), this.colour = YY, this.alpha = QY)
      }
      fadeKeeperHosts(YY) {
        var QY;
        const bY = null === (QY = this.markedHost) || void 0 === QY ? void 0 : QY.parentElement;
        if (bY)
          for (const lY of bY.querySelectorAll("[data-camera-keeper-host]")) lY.style.setProperty("--camera-fade-alpha", String(YY))
      }
      setLetterbox(YY, QY) {
        if (YY === this.letterbox) return;
        if (!this.elements && !YY) return;
        const {
          top: bY,
          bottom: lY
        } = this.getElements();
        this.letterbox = YY;
        const HY = !QY || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        bY.style.transition = HY, lY.style.transition = HY, bY.style.transform = YY ? "translateY(0)" : "translateY(-100%)", lY.style.transform = YY ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: YY
        } = this;
        YY && (this.markHost(null, !1), YY.fade.remove(), YY.top.remove(), YY.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(YY, QY) {
        var bY;
        const lY = YY !== this.markedHost;
        if (!lY && QY === this.markedCovered) return !1;
        var vY, qY;
        lY && (null === (vY = this.markedHost) || void 0 === vY || null === (qY = vY.parentElement) || void 0 === qY || qY.removeAttribute(HY));
        return null === YY || void 0 === YY || null === (bY = YY.parentElement) || void 0 === bY || bY.setAttribute(HY, QY ? "covered" : ""), this.markedHost = YY, this.markedCovered = QY, lY
      }
      getElements() {
        if (this.elements) return this.elements;
        const YY = ZY("top"),
          QY = ZY("bottom");
        YY.style.transform = "translateY(-100%)", QY.style.transform = "translateY(100%)";
        const bY = pY();
        bY.style.top = "0", bY.style.bottom = "0", bY.style.display = "none", bY.setAttribute(qY, "");
        const lY = this.getContainer();
        return lY.appendChild(YY), lY.appendChild(QY), YY.getBoundingClientRect(), this.elements = {
          fade: bY,
          top: YY,
          bottom: QY
        }, this.elements
      }
    }
  },
  41562: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY,
      f: () => HY
    });
    const lY = .12,
      HY = 1 - 2 * lY
  },
  42154: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      f: () => BY,
      h: () => VY
    });
    const lY = new Map,
      HY = [];

    function vY() {
      for (const YY of HY) YY()
    }

    function qY(YY) {
      var QY;
      return lY.set(YY, (null !== (QY = lY.get(YY)) && void 0 !== QY ? QY : 0) + 1), vY(), () => {
        const QY = lY.get(YY) - 1;
        0 === QY ? lY.delete(YY) : lY.set(YY, QY), vY()
      }
    }

    function BY() {
      return [...lY.keys()]
    }

    function VY(YY) {
      HY.push(YY)
    }
  },
  42157: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => fY,
      f: () => BY,
      h: () => ZY,
      i: () => yY,
      l: () => qY,
      o: () => pY,
      p: () => VY
    });
    let lY = null,
      HY = null,
      vY = null;

    function qY(YY) {
      lY = YY
    }

    function BY() {
      return lY
    }

    function VY(YY) {
      HY = YY
    }

    function yY() {
      return HY
    }

    function pY(YY) {
      vY = YY
    }

    function ZY() {
      return vY
    }

    function fY() {
      var YY, QY;
      return !0 === (null === (YY = HY) || void 0 === YY || null === (QY = YY.currentViewer) || void 0 === QY ? void 0 : QY.inPlayback)
    }
  },
  9300: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY,
      f: () => vY,
      h: () => HY,
      i: () => qY,
      j: () => VY,
      m: () => BY
    });
    const lY = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      HY = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      vY = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      qY = 3;

    function BY(YY) {
      return void 0 === YY ? -1 : HY.indexOf(YY)
    }

    function VY(YY, QY) {
      return BY(QY) > BY(YY) ? QY : YY
    }
  },
  9307: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY,
      g: () => vY,
      i: () => BY,
      m: () => yY
    });
    const lY = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((YY => `Key${YY}`)), ...Array.from({
        length: 10
      }, ((YY, QY) => `Digit${QY}`)), ...Array.from({
        length: 12
      }, ((YY, QY) => `F${QY+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((YY, QY) => `Numpad${QY}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      HY = new Map(lY.map(((YY, QY) => [YY, QY])));

    function vY(YY) {
      var QY;
      return null !== (QY = HY.get(YY)) && void 0 !== QY ? QY : 0
    }
    const qY = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function BY(YY) {
      return /^Key[A-Z]$/.test(YY) ? "letter" : /^(Digit|Numpad)\d$/.test(YY) ? "digit" : qY.has(YY) ? "symbol" : null
    }
    const VY = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function yY(YY) {
      return 1 << VY.indexOf(YY)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);