export const id = 149;
export const ids = [149];
export const modules = {
  40041: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      f: () => rb,
      j: () => Sb
    });
    var Yb = Qb(2169);
    let Vb = !1;
    const Hb = [];

    function Sb(bb) {
      if (bb !== Vb) {
        Vb = bb;
        for (const bb of Hb) bb()
      }
    }

    function rb(bb) {
      Hb.push(bb)
    }

    function fb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Vb || (0, Yb.isTextEntry)(bb)
    }
  },
  10932: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      f: () => Hb
    });
    var Yb = Qb(2395);
    const Vb = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Hb = bb => "string" === typeof bb.icon && "" !== bb.icon && "string" === typeof bb.keycode && Vb.test(bb.keycode),
      Sb = bb => "Space" === bb ? "_" : Yb.i[bb]
  },
  39945: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => Sb,
      j: () => rb
    });
    let Yb = !1;
    const Vb = [];

    function Hb() {
      return Yb
    }

    function Sb(bb) {
      if (Yb === bb) return !1;
      Yb = bb;
      for (const Lb of Vb) Lb();
      return !0
    }

    function rb(bb) {
      Vb.push(bb)
    }
  },
  43672: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb
    });
    class Yb {
      constructor(bb) {
        this.events = bb, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(bb, Lb) {
        if (null === bb) return this.recent.length = 0, void this.endEpisode(Lb);
        if (this.sampleSum += bb, this.sampleCount++, this.recent.push(bb), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, bb), this.episode.sum += bb, this.episode.count++), this.recent.length < 5) return;
        const Qb = function(bb) {
          let Lb = 0;
          for (const Qb of bb) Lb += Qb;
          return Lb / bb.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Qb : Math.min(this.minWindowAvg, Qb), null === this.episode && Qb < 20 ? (this.episode = {
          startedAtMs: Lb - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Qb,
          count: 5
        }, this.events.onEpisodeStarted(Qb)) : null !== this.episode && Qb >= 25 && this.endEpisode(Lb)
      }
      endEpisode(bb) {
        if (null === this.episode) return;
        const {
          startedAtMs: Lb,
          minFps: Qb,
          sum: Yb,
          count: Vb
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Lb,
          durationMs: bb - Lb,
          minFps: Hb(Qb),
          avgFps: Hb(Yb / Vb)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Vb(this.minWindowAvg),
          fps_avg_bucket: Vb(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Vb(bb) {
      return bb < 15 ? "<15" : bb < 30 ? "15-30" : bb < 50 ? "30-50" : "50+"
    }

    function Hb(bb) {
      return Math.round(10 * bb) / 10
    }
  },
  43654: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(1602);

    function Vb(bb) {
      if ("error" === bb.type) {
        const {
          error: Lb,
          filename: Qb
        } = bb;
        return Lb instanceof Error && (Qb.startsWith(window.location.origin) || Qb.startsWith("wasm://"))
      }
      const Lb = bb.reason;
      if (Lb instanceof Error) {
        var Qb;
        const bb = `${Lb.name}: ${Lb.message}`;
        return !(0, Yb.p)(null !== (Qb = Lb.stack) && void 0 !== Qb ? Qb : "") && !(0, Yb.l)(bb) && !(0, Yb.n)(bb)
      }
      return "string" === typeof Lb && !(0, Yb.l)(Lb)
    }
  },
  43662: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => ob
    });
    var Yb = Qb(23),
      Vb = Qb(2454),
      Hb = Qb(39945),
      Sb = Qb(30),
      rb = Qb(2025),
      fb = Qb(43360),
      mb = Qb(40041),
      Ab = Qb(10932),
      Fb = Qb(2087),
      wb = Qb(40031),
      Xb = Qb(2962),
      Gb = Qb(43668),
      Tb = Qb(2383),
      kb = Qb(40),
      ib = Qb(43589),
      ab = Qb(8518),
      lb = Qb(4793),
      Nb = Qb(2390);
    const sb = [...Object.values(Nb.j).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      xb = {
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
    const zb = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class Pb {
      constructor(bb) {
        this.source = bb, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.zA = new Uint8Array(ab.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, bb.onBindingsChanged((() => {
          this.keyTable = null
        })), bb.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(bb) {
        return Jb(this.keyListeners, bb)
      }
      onUnboundKey(bb) {
        return this.onKey(((Lb, Qb, Yb, Vb, Hb, Sb) => {
          Qb && Vb && !Yb && bb(Lb, Sb)
        }))
      }
      onActions(bb) {
        return Jb(this.actionsListeners, bb)
      }
      onPointerLock(bb) {
        return Jb(this.pointerLockListeners, bb)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const bb = this.source.now();
        for (const [Lb, Qb] of this.pointersDown) {
          if (bb - Qb < lb.j) return !0;
          this.pointersDown.delete(Lb)
        }
        return !1
      }
      listen(bb, Lb) {
        this.doc = Lb, this.typingTarget = Lb.activeElement, this.typing = this.source.isTyping(Lb.activeElement), this.pointerLocked = null !== Lb.pointerLockElement;
        const Qb = {
          capture: !0,
          passive: !0
        };
        bb.addEventListener("keydown", (bb => {
          this.updateTyping(gb(bb)), bb.isComposing || this.typing || this.keyDown(bb.code, bb.altKey || bb.ctrlKey || bb.metaKey)
        }), Qb), bb.addEventListener("keyup", (bb => {
          this.typing || ("MetaLeft" === bb.code || "MetaRight" === bb.code ? this.releaseAll() : this.keyUp((0, ab.f)(bb.code)))
        }), Qb);
        const Yb = bb => {
          if ("pointerdown" === bb.type ? this.pointersDown.set(bb.pointerId, this.source.now()) : "pointerup" === bb.type && this.pointersDown.delete(bb.pointerId), "mouse" === bb.pointerType && bb.isTrusted) {
            const Lb = ("pointerdown" === bb.type || 0 !== this.gameButtons) && this.source.isOnGame(gb(bb));
            this.setMouseButtons(bb.buttons, bb.altKey || bb.ctrlKey || bb.metaKey, Lb)
          }
        };
        bb.addEventListener("pointerdown", Yb, Qb), bb.addEventListener("pointermove", Yb, Qb), bb.addEventListener("pointerup", Yb, Qb), bb.addEventListener("pointercancel", (bb => {
          this.pointersDown.delete(bb.pointerId)
        }), Qb), bb.addEventListener("focusin", (bb => {
          this.updateTyping(gb(bb))
        }), Qb), bb.addEventListener("focusout", (bb => {
          this.updateTyping(bb.relatedTarget)
        }), Qb), bb.addEventListener("blur", (Lb => {
          Lb.target === bb && this.releaseAll()
        }), Qb), Lb.addEventListener("visibilitychange", (() => {
          Lb.hidden && this.releaseAll()
        })), Lb.addEventListener("pointerlockchange", (() => {
          const bb = null !== Lb.pointerLockElement;
          if (bb !== this.pointerLocked) {
            this.pointerLocked = bb;
            const Lb = this.source.now();
            for (const Qb of this.pointerLockListeners) Qb(bb, Lb)
          }
        }))
      }
      keyDown(bb, Lb) {
        const Qb = (0, ab.f)(bb);
        if (0 === this.zA[Qb]) {
          const bb = this.source.now();
          this.press(Qb, Lb, bb) && this.updateActionBits(bb)
        }
      }
      keyUp(bb) {
        const Lb = this.source.now();
        this.release(bb, Lb) && this.updateActionBits(Lb)
      }
      setMouseButtons(bb, Lb, Qb) {
        const Yb = bb ^ this.mouseButtons;
        if (0 === Yb) return;
        const Vb = Yb & bb;
        this.gameButtons = this.gameButtons & ~Vb & bb | (Qb ? Vb : 0), this.mouseButtons = bb, this.mouseShortcut = Lb;
        for (const [Hb, Sb] of zb) 0 !== (Yb & Hb) && (0 === (bb & Hb) ? this.keyUp((0, ab.f)(Sb)) : !this.typing && this.source.isInPlay() && this.keyDown(Sb, Lb))
      }
      reconcile() {
        const bb = this.playStateChangedAtMs,
          Lb = this.typingTarget;
        if (this.updateTyping(function(bb) {
            return !1 === (null === bb || void 0 === bb ? void 0 : bb.isConnected)
          }(Lb) && null !== this.doc ? this.doc.activeElement : Lb), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const Qb = Math.max(bb, this.lastRecordMs);
        for (let Yb = 0; Yb < this.zA.length; Yb++) {
          const bb = this.zA[Yb] - 1;
          bb >= 0 && 0 === (2 & bb) && (this.zA[Yb] = 1 + (8 | bb))
        }
        for (const [Yb, Vb] of zb) {
          const bb = (0, ab.f)(Vb);
          0 !== (this.gameButtons & Yb) && 0 === this.zA[bb] && this.press(bb, this.mouseShortcut, Qb)
        }
        this.updateActionBits(Qb)
      }
      releaseAll() {
        this.pointersDown.clear();
        const bb = this.source.now();
        let Lb = !1;
        for (let Qb = 0; this.heldCount > 0 && Qb < this.zA.length; Qb++) Lb = this.release(Qb, bb) || Lb;
        this.mouseButtons = 0, this.gameButtons = 0, Lb && this.updateActionBits(bb)
      }
      press(bb, Lb, Qb) {
        const Yb = this.source.isInPlay(),
          Vb = Yb ? this.getKeyTable() : null,
          Hb = null === Vb || Lb || 1 === Vb.bound[bb],
          Sb = null !== Vb && 0 !== Vb.actionBits[bb];
        return this.zA[bb] = 1 + (Hb ? 1 : 0) + (Yb ? 2 : 0) + (Sb ? 4 : 0), this.heldCount++, this.emit(bb, !0, Hb, Yb, Sb, Qb), Sb
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(bb, Lb) {
        const Qb = this.zA[bb];
        return 0 !== Qb && (this.zA[bb] = 0, this.heldCount--, this.emit(bb, !1, 0 !== (Qb - 1 & 1), 0 !== (Qb - 1 & 2), 0 !== (Qb - 1 & 4), Lb), 0 !== (Qb - 1 & 10))
      }
      updateActionBits(bb) {
        let Lb = 0;
        if (this.heldCount > 0) {
          const bb = this.getKeyTable().actionBits;
          for (let Qb = 0; Qb < this.zA.length; Qb++) {
            const Yb = this.zA[Qb];
            0 !== Yb && 0 !== (Yb - 1 & 10) && (Lb |= bb[Qb])
          }
        }
        if (Lb !== this.actionBits) {
          this.actionBits = Lb, this.lastRecordMs = Math.max(this.lastRecordMs, bb);
          for (const Qb of this.actionsListeners) Qb(Lb, bb)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(bb, Lb) {
          const Qb = new Uint8Array(ab.d.length),
            Yb = new Uint16Array(ab.d.length);
          Qb[0] = 1;
          for (const Vb of sb) Qb[(0, ab.f)(Vb)] = 1;
          for (const [Vb, Hb] of Object.entries(bb)) {
            if (Lb.has(Vb)) continue;
            const bb = xb[Vb],
              Sb = void 0 === bb ? 0 : (0, ab.m)(bb);
            for (const Lb of Hb) {
              const bb = (0, ab.f)(Lb);
              Qb[bb] = 1, 0 !== bb && (Yb[bb] |= Sb)
            }
          }
          return {
            bound: Qb,
            actionBits: Yb
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(bb) {
        this.typingTarget = bb, this.setTyping(this.source.isTyping(bb))
      }
      setTyping(bb) {
        bb && !this.typing ? (this.typing = !0, this.releaseAll()) : !bb && this.typing && this.playStateChanged(), this.typing = bb
      }
      emit(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = ab.d[bb];
        this.lastRecordMs = Math.max(this.lastRecordMs, Hb);
        for (const rb of this.keyListeners) rb(Sb, Lb, Qb, Yb, Vb, Hb)
      }
    }

    function gb(bb) {
      var Lb;
      return null !== (Lb = bb.composedPath()[0]) && void 0 !== Lb ? Lb : bb.target
    }

    function Jb(bb, Lb) {
      return bb.push(Lb), () => {
        const Qb = bb.indexOf(Lb); - 1 !== Qb && bb.splice(Qb, 1)
      }
    }
    const eb = "replayInput",
      Kb = new Set([...Tb.y, ...Tb.i].filter((bb => "replayViewerOpen" !== bb && "toggleFreeCam" !== bb)));
    let pb = null;

    function Mb() {
      var bb;
      return (null !== (bb = Vb.b.get("customButtons")) && void 0 !== bb ? bb : []).filter(Ab.f).map((bb => bb.keycode))
    }

    function ob() {
      return null === pb && "0" !== String(kb.j.getItem(eb)) && (pb = new Pb({
        isInPlay: () => "inGame" === Yb.c.get("gameState") && !(0, rb.o)() && !(0, Hb.e)() && ! function() {
          var bb, Lb;
          return !0 === (null === (bb = (0, Xb.e)()) || void 0 === bb || null === (Lb = bb.client) || void 0 === Lb ? void 0 : Lb.isReplayMode()) || (0, Gb.c)()
        }(),
        isTyping: mb.e,
        getBindings: () => ({
          ...Tb.p,
          customButtons: Mb(),
          pageKeys: (0, fb.c)()
        }),
        ignoredActions: Kb,
        onBindingsChanged: bb => {
          Sb.i.subscribe("customBindingsChanged", bb), Vb.b.subscribe("customButtons", bb), Vb.b.subscribeReset(bb), (0, fb.f)(bb)
        },
        onPlayStateChanged: bb => {
          (0, mb.f)(bb), (0, Hb.j)(bb), (0, rb.v)(bb), Sb.i.subscribe("appManagerUpdated|gameState", bb)
        },
        isOnGame: bb => bb instanceof Element && (0, Fb.t)(bb) && !(0, wb.p)(bb),
        now: ib.b
      }), pb.listen(window, document)), pb
    }
  },
  40031: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      h: () => Tb,
      l: () => Vb,
      p: () => rb,
      t: () => mb,
      u: () => wb
    });
    var Yb = Qb(40033);
    const Vb = "data-camera-fade",
      Hb = "data-catches-game-presses",
      Sb = "data-camera-fade-layer";

    function rb(bb) {
      return bb instanceof Element && bb.hasAttribute(Hb)
    }
    let fb = null;

    function mb(bb) {
      fb = bb
    }

    function Ab() {
      const bb = document.createElement("div"),
        {
          style: Lb
        } = bb;
      return Lb.position = "absolute", Lb.left = "0", Lb.right = "0", Lb.pointerEvents = "none", bb
    }

    function Fb(bb) {
      const Lb = Ab();
      return Lb.style[bb] = "0", Lb.style.height = 100 * Yb.e + "%", Lb.style.background = "#000000", Lb.style.pointerEvents = "auto", wb(Lb), Lb
    }

    function wb(bb) {
      bb.setAttribute(Hb, "");
      const Lb = ["touchstart", "touchmove", "touchend", "touchcancel"];
      bb.addEventListener("mousedown", Gb), bb.addEventListener("contextmenu", Xb);
      for (const Qb of Lb) bb.addEventListener(Qb, Xb);
      return () => {
        bb.removeAttribute(Hb), bb.removeEventListener("mousedown", Gb), bb.removeEventListener("contextmenu", Xb);
        for (const Qb of Lb) bb.removeEventListener(Qb, Xb)
      }
    }

    function Xb(bb) {
      bb.preventDefault(), bb.stopPropagation()
    }

    function Gb(bb) {
      Xb(bb);
      const Lb = document.activeElement;
      Lb instanceof HTMLElement && Lb !== document.body && Lb.blur()
    }
    class Tb {
      constructor(bb) {
        this.getContainer = bb, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(bb, Lb) {
        var Qb;
        if (!this.elements && Lb <= 0) return;
        const {
          fade: Yb
        } = this.getElements(), Vb = null !== (Qb = fb) && void 0 !== Qb ? Qb : this.getContainer();
        Yb.parentElement !== Vb && Vb.appendChild(Yb);
        const Hb = this.markHost(Lb > 0 ? fb : null, Lb >= 1);
        (bb !== this.colour || Lb !== this.alpha || Hb) && (bb !== this.colour && (Yb.style.background = bb), Yb.style.opacity = String(Lb), Yb.style.display = Lb > 0 ? "" : "none", this.fadeKeeperHosts(Lb), this.colour = bb, this.alpha = Lb)
      }
      fadeKeeperHosts(bb) {
        var Lb;
        const Qb = null === (Lb = this.markedHost) || void 0 === Lb ? void 0 : Lb.parentElement;
        if (Qb)
          for (const Yb of Qb.querySelectorAll("[data-camera-keeper-host]")) Yb.style.setProperty("--camera-fade-alpha", String(bb))
      }
      setLetterbox(bb, Lb) {
        if (bb === this.letterbox) return;
        if (!this.elements && !bb) return;
        const {
          top: Qb,
          bottom: Yb
        } = this.getElements();
        this.letterbox = bb;
        const Vb = !Lb || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        Qb.style.transition = Vb, Yb.style.transition = Vb, Qb.style.transform = bb ? "translateY(0)" : "translateY(-100%)", Yb.style.transform = bb ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: bb
        } = this;
        bb && (this.markHost(null, !1), bb.fade.remove(), bb.top.remove(), bb.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(bb, Lb) {
        var Qb;
        const Yb = bb !== this.markedHost;
        if (!Yb && Lb === this.markedCovered) return !1;
        var Hb, Sb;
        Yb && (null === (Hb = this.markedHost) || void 0 === Hb || null === (Sb = Hb.parentElement) || void 0 === Sb || Sb.removeAttribute(Vb));
        return null === bb || void 0 === bb || null === (Qb = bb.parentElement) || void 0 === Qb || Qb.setAttribute(Vb, Lb ? "covered" : ""), this.markedHost = bb, this.markedCovered = Lb, Yb
      }
      getElements() {
        if (this.elements) return this.elements;
        const bb = Fb("top"),
          Lb = Fb("bottom");
        bb.style.transform = "translateY(-100%)", Lb.style.transform = "translateY(100%)";
        const Qb = Ab();
        Qb.style.top = "0", Qb.style.bottom = "0", Qb.style.display = "none", Qb.setAttribute(Sb, "");
        const Yb = this.getContainer();
        return Yb.appendChild(bb), Yb.appendChild(Lb), bb.getBoundingClientRect(), this.elements = {
          fade: Qb,
          top: bb,
          bottom: Lb
        }, this.elements
      }
    }
  },
  40033: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb,
      g: () => Vb,
      i: () => Hb
    });
    const Yb = .12,
      Vb = 1 - 2 * Yb;

    function Hb(bb) {
      return Math.abs(bb) > Vb
    }
  },
  43360: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      c: () => rb,
      f: () => fb
    });
    const Yb = new Map,
      Vb = [];

    function Hb() {
      for (const bb of Vb) bb()
    }

    function Sb(bb) {
      var Lb;
      return Yb.set(bb, (null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : 0) + 1), Hb(), () => {
        const Lb = Yb.get(bb) - 1;
        0 === Lb ? Yb.delete(bb) : Yb.set(bb, Lb), Hb()
      }
    }

    function rb() {
      return [...Yb.keys()]
    }

    function fb(bb) {
      Vb.push(bb)
    }
  },
  43668: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      d: () => rb,
      e: () => Fb,
      g: () => mb,
      h: () => Sb,
      i: () => Ab,
      l: () => fb
    });
    let Yb = null,
      Vb = null,
      Hb = null;

    function Sb(bb) {
      Yb = bb
    }

    function rb() {
      return Yb
    }

    function fb(bb) {
      Vb = bb
    }

    function mb() {
      return Vb
    }

    function Ab(bb) {
      Hb = bb
    }

    function Fb() {
      return Hb
    }

    function wb() {
      var bb, Lb;
      return !0 === (null === (bb = Vb) || void 0 === bb || null === (Lb = bb.currentViewer) || void 0 === Lb ? void 0 : Lb.inPlayback)
    }
  },
  8512: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      h: () => Hb,
      l: () => Vb,
      m: () => Sb,
      o: () => fb,
      s: () => rb
    });
    const Yb = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Vb = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Hb = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Sb = 3;

    function rb(bb) {
      return void 0 === bb ? -1 : Vb.indexOf(bb)
    }

    function fb(bb, Lb) {
      return rb(Lb) > rb(bb) ? Lb : bb
    }
  },
  8518: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      f: () => Hb,
      j: () => rb,
      m: () => mb
    });
    const Yb = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((bb => `Key${bb}`)), ...Array.from({
        length: 10
      }, ((bb, Lb) => `Digit${Lb}`)), ...Array.from({
        length: 12
      }, ((bb, Lb) => `F${Lb+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((bb, Lb) => `Numpad${Lb}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Vb = new Map(Yb.map(((bb, Lb) => [bb, Lb])));

    function Hb(bb) {
      var Lb;
      return null !== (Lb = Vb.get(bb)) && void 0 !== Lb ? Lb : 0
    }
    const Sb = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function rb(bb) {
      return /^Key[A-Z]$/.test(bb) ? "letter" : /^(Digit|Numpad)\d$/.test(bb) ? "digit" : Sb.has(bb) ? "symbol" : null
    }
    const fb = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function mb(bb) {
      return 1 << fb.indexOf(bb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);