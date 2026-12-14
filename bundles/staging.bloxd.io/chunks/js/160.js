export const id = 160;
export const ids = [160];
export const modules = {
  37774: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      g: () => bp,
      i: () => Ip,
      k: () => Dp,
      l: () => lp,
      n: () => Op
    });
    var Zp = gp(2348);
    let Tp = !1;
    const zp = [];

    function Op(pp) {
      if (pp !== Tp) {
        Tp = pp;
        for (const pp of zp) pp()
      }
    }

    function Dp(pp) {
      zp.push(pp)
    }

    function ap() {
      return Tp
    }
    const Bp = [];

    function Ip() {
      for (const pp of Bp) pp()
    }

    function lp(pp) {
      Bp.push(pp)
    }

    function bp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Tp || (0, Zp.isTextEntry)(pp)
    }
  },
  11696: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      d: () => zp
    });
    var Zp = gp(2581);
    const Tp = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      zp = pp => "string" === typeof pp.icon && "" !== pp.icon && "string" === typeof pp.keycode && Tp.test(pp.keycode),
      Op = pp => "Space" === pp ? "_" : Zp.g[pp]
  },
  41261: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      h: () => Op,
      l: () => Dp
    });
    let Zp = !1;
    const Tp = [];

    function zp() {
      return Zp
    }

    function Op(pp) {
      if (Zp === pp) return !1;
      Zp = pp;
      for (const op of Tp) op();
      return !0
    }

    function Dp(pp) {
      Tp.push(pp)
    }
  },
  41898: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp
    });
    class Zp {
      constructor(pp) {
        this.events = pp, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(pp, op) {
        if (null === pp) return this.recent.length = 0, void this.endEpisode(op);
        if (this.sampleSum += pp, this.sampleCount++, this.recent.push(pp), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, pp), this.episode.sum += pp, this.episode.count++), this.recent.length < 5) return;
        const gp = function(pp) {
          let op = 0;
          for (const gp of pp) op += gp;
          return op / pp.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? gp : Math.min(this.minWindowAvg, gp), null === this.episode && gp < 20 ? (this.episode = {
          startedAtMs: op - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * gp,
          count: 5
        }, this.events.onEpisodeStarted(gp)) : null !== this.episode && gp >= 25 && this.endEpisode(op)
      }
      endEpisode(pp) {
        if (null === this.episode) return;
        const {
          startedAtMs: op,
          minFps: gp,
          sum: Zp,
          count: Tp
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: op,
          durationMs: pp - op,
          minFps: zp(gp),
          avgFps: zp(Zp / Tp)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Tp(this.minWindowAvg),
          fps_avg_bucket: Tp(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Tp(pp) {
      return pp < 15 ? "<15" : pp < 30 ? "15-30" : pp < 50 ? "30-50" : "50+"
    }

    function zp(pp) {
      return Math.round(10 * pp) / 10
    }
  },
  41869: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(1722);

    function Tp(pp) {
      if ("error" === pp.type) {
        const {
          error: op,
          filename: gp
        } = pp;
        return op instanceof Error && (gp.startsWith(window.location.origin) || gp.startsWith("wasm://"))
      }
      const op = pp.reason;
      if (op instanceof Error) {
        var gp;
        const pp = `${op.name}: ${op.message}`;
        return !(0, Zp.t)(null !== (gp = op.stack) && void 0 !== gp ? gp : "") && !(0, Zp.o)(pp) && !(0, Zp.s)(pp)
      }
      return "string" === typeof op && !(0, Zp.o)(op)
    }
  },
  41871: (pp, op, gp) => {
    gp.d(op, {
      e: () => Mp
    });
    var Zp = gp(18),
      Tp = gp(2637),
      zp = gp(41261),
      Op = gp(20),
      Dp = gp(2147),
      ap = gp(41879),
      Bp = gp(37774),
      Ip = gp(11696),
      lp = gp(2255),
      bp = gp(41344),
      jp = gp(3329),
      qp = gp(41886),
      Cp = gp(2573),
      ip = gp(33),
      Up = gp(41825),
      rp = gp(9145),
      dp = gp(5524),
      Vp = gp(55);
    const vp = [...Object.values(Vp.h).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Sp = {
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
    const Rp = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class Fp {
      constructor(pp) {
        this.source = pp, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(rp.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, pp.onBindingsChanged((() => {
          this.keyTable = null
        })), pp.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(pp) {
        return yp(this.keyListeners, pp)
      }
      onUnboundKey(pp) {
        return this.onKey(((op, gp, Zp, Tp, zp, Op) => {
          gp && Tp && !Zp && pp(op, Op)
        }))
      }
      onActions(pp) {
        return yp(this.actionsListeners, pp)
      }
      onPointerLock(pp) {
        return yp(this.pointerLockListeners, pp)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const pp = this.source.now();
        for (const [op, gp] of this.pointersDown) {
          if (pp - gp < dp.h) return !0;
          this.pointersDown.delete(op)
        }
        return !1
      }
      listen(pp, op) {
        this.doc = op, this.typingTarget = op.activeElement, this.typing = this.source.isTyping(op.activeElement), this.pointerLocked = null !== op.pointerLockElement;
        const gp = {
          capture: !0,
          passive: !0
        };
        pp.addEventListener("keydown", (pp => {
          this.updateTyping(Ap(pp)), pp.isComposing || this.typing || this.keyDown(pp.code, pp.altKey || pp.ctrlKey || pp.metaKey)
        }), gp), pp.addEventListener("keyup", (pp => {
          this.typing || ("MetaLeft" === pp.code || "MetaRight" === pp.code ? this.releaseAll() : this.keyUp((0, rp.d)(pp.code)))
        }), gp);
        const Zp = pp => {
          if ("pointerdown" === pp.type ? this.pointersDown.set(pp.pointerId, this.source.now()) : "pointerup" === pp.type && this.pointersDown.delete(pp.pointerId), "mouse" === pp.pointerType && pp.isTrusted) {
            const op = ("pointerdown" === pp.type || 0 !== this.gameButtons) && this.source.isOnGame(Ap(pp));
            this.setMouseButtons(pp.buttons, pp.altKey || pp.ctrlKey || pp.metaKey, op)
          }
        };
        pp.addEventListener("pointerdown", Zp, gp), pp.addEventListener("pointermove", Zp, gp), pp.addEventListener("pointerup", Zp, gp), pp.addEventListener("pointercancel", (pp => {
          this.pointersDown.delete(pp.pointerId)
        }), gp), pp.addEventListener("focusin", (pp => {
          this.updateTyping(Ap(pp))
        }), gp), pp.addEventListener("focusout", (pp => {
          this.updateTyping(pp.relatedTarget)
        }), gp), pp.addEventListener("blur", (op => {
          op.target === pp && this.releaseAll()
        }), gp), op.addEventListener("visibilitychange", (() => {
          op.hidden && this.releaseAll()
        })), op.addEventListener("pointerlockchange", (() => {
          const pp = null !== op.pointerLockElement;
          if (pp !== this.pointerLocked) {
            this.pointerLocked = pp;
            const op = this.source.now();
            for (const gp of this.pointerLockListeners) gp(pp, op)
          }
        }))
      }
      keyDown(pp, op) {
        const gp = (0, rp.d)(pp);
        if (0 === this.held[gp]) {
          const pp = this.source.now();
          this.press(gp, op, pp) && this.updateActionBits(pp)
        }
      }
      keyUp(pp) {
        const op = this.source.now();
        this.release(pp, op) && this.updateActionBits(op)
      }
      setMouseButtons(pp, op, gp) {
        const Zp = pp ^ this.mouseButtons;
        if (0 === Zp) return;
        const Tp = Zp & pp;
        this.gameButtons = this.gameButtons & ~Tp & pp | (gp ? Tp : 0), this.mouseButtons = pp, this.mouseShortcut = op;
        for (const [zp, Op] of Rp) 0 !== (Zp & zp) && (0 === (pp & zp) ? this.keyUp((0, rp.d)(Op)) : !this.typing && this.source.isInPlay() && this.keyDown(Op, op))
      }
      reconcile() {
        const pp = this.playStateChangedAtMs,
          op = this.typingTarget;
        if (this.updateTyping(function(pp) {
            return !1 === (null === pp || void 0 === pp ? void 0 : pp.isConnected)
          }(op) && null !== this.doc ? this.doc.activeElement : op), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const gp = Math.max(pp, this.lastRecordMs);
        for (let Zp = 0; Zp < this.held.length; Zp++) {
          const pp = this.held[Zp] - 1;
          pp >= 0 && 0 === (2 & pp) && (this.held[Zp] = 1 + (8 | pp))
        }
        for (const [Zp, Tp] of Rp) {
          const pp = (0, rp.d)(Tp);
          0 !== (this.gameButtons & Zp) && 0 === this.held[pp] && this.press(pp, this.mouseShortcut, gp)
        }
        this.updateActionBits(gp)
      }
      releaseAll() {
        this.pointersDown.clear();
        const pp = this.source.now();
        let op = !1;
        for (let gp = 0; this.heldCount > 0 && gp < this.held.length; gp++) op = this.release(gp, pp) || op;
        this.mouseButtons = 0, this.gameButtons = 0, op && this.updateActionBits(pp)
      }
      press(pp, op, gp) {
        const Zp = this.source.isInPlay(),
          Tp = Zp ? this.getKeyTable() : null,
          zp = null === Tp || op || 1 === Tp.bound[pp],
          Op = null !== Tp && 0 !== Tp.actionBits[pp];
        return this.held[pp] = 1 + (zp ? 1 : 0) + (Zp ? 2 : 0) + (Op ? 4 : 0), this.heldCount++, this.emit(pp, !0, zp, Zp, Op, gp), Op
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(pp, op) {
        const gp = this.held[pp];
        return 0 !== gp && (this.held[pp] = 0, this.heldCount--, this.emit(pp, !1, 0 !== (gp - 1 & 1), 0 !== (gp - 1 & 2), 0 !== (gp - 1 & 4), op), 0 !== (gp - 1 & 10))
      }
      updateActionBits(pp) {
        let op = 0;
        if (this.heldCount > 0) {
          const pp = this.getKeyTable().actionBits;
          for (let gp = 0; gp < this.held.length; gp++) {
            const Zp = this.held[gp];
            0 !== Zp && 0 !== (Zp - 1 & 10) && (op |= pp[gp])
          }
        }
        if (op !== this.actionBits) {
          this.actionBits = op, this.lastRecordMs = Math.max(this.lastRecordMs, pp);
          for (const gp of this.actionsListeners) gp(op, pp)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(pp, op) {
          const gp = new Uint8Array(rp.c.length),
            Zp = new Uint16Array(rp.c.length);
          gp[0] = 1;
          for (const Tp of vp) gp[(0, rp.d)(Tp)] = 1;
          for (const [Tp, zp] of Object.entries(pp)) {
            if (op.has(Tp)) continue;
            const pp = Sp[Tp],
              Op = void 0 === pp ? 0 : (0, rp.i)(pp);
            for (const op of zp) {
              const pp = (0, rp.d)(op);
              gp[pp] = 1, 0 !== pp && (Zp[pp] |= Op)
            }
          }
          return {
            bound: gp,
            actionBits: Zp
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(pp) {
        this.typingTarget = pp, this.setTyping(this.source.isTyping(pp))
      }
      setTyping(pp) {
        pp && !this.typing ? (this.typing = !0, this.releaseAll()) : !pp && this.typing && this.playStateChanged(), this.typing = pp
      }
      emit(pp, op, gp, Zp, Tp, zp) {
        const Op = rp.c[pp];
        this.lastRecordMs = Math.max(this.lastRecordMs, zp);
        for (const Dp of this.keyListeners) Dp(Op, op, gp, Zp, Tp, zp)
      }
    }

    function Ap(pp) {
      var op;
      return null !== (op = pp.composedPath()[0]) && void 0 !== op ? op : pp.target
    }

    function yp(pp, op) {
      return pp.push(op), () => {
        const gp = pp.indexOf(op); - 1 !== gp && pp.splice(gp, 1)
      }
    }
    const sp = "replayInput",
      Jp = new Set([...Cp.E, ...Cp.j].filter((pp => "replayViewerOpen" !== pp && "toggleFreeCam" !== pp)));
    let Lp = null;

    function kp() {
      var pp;
      return (null !== (pp = Tp.d.get("customButtons")) && void 0 !== pp ? pp : []).filter(Ip.d).map((pp => pp.keycode))
    }

    function Mp() {
      return null === Lp && "0" !== String(ip.j.getItem(sp)) && (Lp = new Fp({
        isInPlay: () => "inGame" === Zp.b.get("gameState") && !(0, Dp.r)() && !(0, zp.e)() && ! function() {
          var pp, op;
          return !0 === (null === (pp = (0, jp.e)()) || void 0 === pp || null === (op = pp.client) || void 0 === op ? void 0 : op.isReplayMode()) || (0, qp.c)()
        }(),
        isTyping: Bp.g,
        getBindings: () => ({
          ...Cp.x,
          customButtons: kp(),
          pageKeys: (0, ap.f)()
        }),
        ignoredActions: Jp,
        onBindingsChanged: pp => {
          Op.e.subscribe("customBindingsChanged", pp), Tp.d.subscribe("customButtons", pp), Tp.d.subscribeReset(pp), (0, ap.i)(pp)
        },
        onPlayStateChanged: pp => {
          (0, Bp.k)(pp), (0, zp.l)(pp), (0, Dp.F)(pp), Op.e.subscribe("appManagerUpdated|gameState", pp)
        },
        isOnGame: pp => pp instanceof Element && (0, lp.n)(pp) && !(0, bp.o)(pp),
        now: Up.d
      }), Lp.listen(window, document)), Lp
    }
  },
  41344: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      g: () => Cp,
      k: () => Tp,
      o: () => Dp,
      s: () => Bp,
      t: () => bp
    });
    var Zp = gp(41347);
    const Tp = "data-camera-fade",
      zp = "data-catches-game-presses",
      Op = "data-camera-fade-layer";

    function Dp(pp) {
      return pp instanceof Element && pp.hasAttribute(zp)
    }
    let ap = null;

    function Bp(pp) {
      ap = pp
    }

    function Ip() {
      const pp = document.createElement("div"),
        {
          style: op
        } = pp;
      return op.position = "absolute", op.left = "0", op.right = "0", op.pointerEvents = "none", pp
    }

    function lp(pp) {
      const op = Ip();
      return op.style[pp] = "0", op.style.height = 100 * Zp.c + "%", op.style.background = "#000000", op.style.pointerEvents = "auto", bp(op), op
    }

    function bp(pp) {
      pp.setAttribute(zp, "");
      const op = ["touchstart", "touchmove", "touchend", "touchcancel"];
      pp.addEventListener("mousedown", qp), pp.addEventListener("contextmenu", jp);
      for (const gp of op) pp.addEventListener(gp, jp);
      return () => {
        pp.removeAttribute(zp), pp.removeEventListener("mousedown", qp), pp.removeEventListener("contextmenu", jp);
        for (const gp of op) pp.removeEventListener(gp, jp)
      }
    }

    function jp(pp) {
      pp.preventDefault(), pp.stopPropagation()
    }

    function qp(pp) {
      jp(pp);
      const op = document.activeElement;
      op instanceof HTMLElement && op !== document.body && op.blur()
    }
    class Cp {
      constructor(pp) {
        this.getContainer = pp, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(pp, op) {
        var gp;
        if (!this.elements && op <= 0) return;
        const {
          fade: Zp
        } = this.getElements(), Tp = null !== (gp = ap) && void 0 !== gp ? gp : this.getContainer();
        Zp.parentElement !== Tp && Tp.appendChild(Zp);
        const zp = this.markHost(op > 0 ? ap : null, op >= 1);
        (pp !== this.colour || op !== this.alpha || zp) && (pp !== this.colour && (Zp.style.background = pp), Zp.style.opacity = String(op), Zp.style.display = op > 0 ? "" : "none", this.fadeKeeperHosts(op), this.colour = pp, this.alpha = op)
      }
      fadeKeeperHosts(pp) {
        var op;
        const gp = null === (op = this.markedHost) || void 0 === op ? void 0 : op.parentElement;
        if (gp)
          for (const Zp of gp.querySelectorAll("[data-camera-keeper-host]")) Zp.style.setProperty("--camera-fade-alpha", String(pp))
      }
      setLetterbox(pp, op) {
        if (pp === this.letterbox) return;
        if (!this.elements && !pp) return;
        const {
          top: gp,
          bottom: Zp
        } = this.getElements();
        this.letterbox = pp;
        const Tp = !op || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        gp.style.transition = Tp, Zp.style.transition = Tp, gp.style.transform = pp ? "translateY(0)" : "translateY(-100%)", Zp.style.transform = pp ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: pp
        } = this;
        pp && (this.markHost(null, !1), pp.fade.remove(), pp.top.remove(), pp.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(pp, op) {
        var gp;
        const Zp = pp !== this.markedHost;
        if (!Zp && op === this.markedCovered) return !1;
        var zp, Op;
        Zp && (null === (zp = this.markedHost) || void 0 === zp || null === (Op = zp.parentElement) || void 0 === Op || Op.removeAttribute(Tp));
        return null === pp || void 0 === pp || null === (gp = pp.parentElement) || void 0 === gp || gp.setAttribute(Tp, op ? "covered" : ""), this.markedHost = pp, this.markedCovered = op, Zp
      }
      getElements() {
        if (this.elements) return this.elements;
        const pp = lp("top"),
          op = lp("bottom");
        pp.style.transform = "translateY(-100%)", op.style.transform = "translateY(100%)";
        const gp = Ip();
        gp.style.top = "0", gp.style.bottom = "0", gp.style.display = "none", gp.setAttribute(Op, "");
        const Zp = this.getContainer();
        return Zp.appendChild(pp), Zp.appendChild(op), pp.getBoundingClientRect(), this.elements = {
          fade: gp,
          top: pp,
          bottom: op
        }, this.elements
      }
    }
  },
  41347: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp,
      e: () => Tp
    });
    const Zp = .12,
      Tp = 1 - 2 * Zp
  },
  41879: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      f: () => Dp,
      i: () => ap
    });
    const Zp = new Map,
      Tp = [];

    function zp() {
      for (const pp of Tp) pp()
    }

    function Op(pp) {
      var op;
      return Zp.set(pp, (null !== (op = Zp.get(pp)) && void 0 !== op ? op : 0) + 1), zp(), () => {
        const op = Zp.get(pp) - 1;
        0 === op ? Zp.delete(pp) : Zp.set(pp, op), zp()
      }
    }

    function Dp() {
      return [...Zp.keys()]
    }

    function ap(pp) {
      Tp.push(pp)
    }
  },
  41886: (pp, op, gp) => {
    gp.d(op, {
      c: () => bp,
      d: () => Dp,
      e: () => lp,
      h: () => Bp,
      j: () => Op,
      k: () => Ip,
      o: () => ap
    });
    let Zp = null,
      Tp = null,
      zp = null;

    function Op(pp) {
      Zp = pp
    }

    function Dp() {
      return Zp
    }

    function ap(pp) {
      Tp = pp
    }

    function Bp() {
      return Tp
    }

    function Ip(pp) {
      zp = pp
    }

    function lp() {
      return zp
    }

    function bp() {
      var pp, op;
      return !0 === (null === (pp = Tp) || void 0 === pp || null === (op = pp.currentViewer) || void 0 === op ? void 0 : op.inPlayback)
    }
  },
  9129: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp,
      f: () => zp,
      i: () => Tp,
      l: () => Op,
      m: () => ap,
      q: () => Dp
    });
    const Zp = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Tp = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      zp = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Op = 3;

    function Dp(pp) {
      return void 0 === pp ? -1 : Tp.indexOf(pp)
    }

    function ap(pp, op) {
      return Dp(op) > Dp(pp) ? op : pp
    }
  },
  9145: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp,
      d: () => zp,
      h: () => Dp,
      i: () => Bp
    });
    const Zp = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((pp => `Key${pp}`)), ...Array.from({
        length: 10
      }, ((pp, op) => `Digit${op}`)), ...Array.from({
        length: 12
      }, ((pp, op) => `F${op+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((pp, op) => `Numpad${op}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Tp = new Map(Zp.map(((pp, op) => [pp, op])));

    function zp(pp) {
      var op;
      return null !== (op = Tp.get(pp)) && void 0 !== op ? op : 0
    }
    const Op = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Dp(pp) {
      return /^Key[A-Z]$/.test(pp) ? "letter" : /^(Digit|Numpad)\d$/.test(pp) ? "digit" : Op.has(pp) ? "symbol" : null
    }
    const ap = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Bp(pp) {
      return 1 << ap.indexOf(pp)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);