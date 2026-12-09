export const id = 150;
export const ids = [150];
export const modules = {
  37245: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt,
      f: () => Tt,
      j: () => kt,
      m: () => Ut,
      q: () => mt,
      r: () => bt
    });
    var Lt = ht(2169);
    let Rt = !1;
    const At = [];

    function bt(tt) {
      if (tt !== Rt) {
        Rt = tt;
        for (const tt of At) tt()
      }
    }

    function Ut(tt) {
      At.push(tt)
    }

    function Gt() {
      return Rt
    }
    const et = [];

    function kt() {
      for (const tt of et) tt()
    }

    function mt(tt) {
      et.push(tt)
    }

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Rt || (0, Lt.isTextEntry)(tt)
    }
  },
  11358: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      c: () => At
    });
    var Lt = ht(2370);
    const Rt = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      At = tt => "string" === typeof tt.icon && "" !== tt.icon && "string" === typeof tt.keycode && Rt.test(tt.keycode),
      bt = tt => "Space" === tt ? "_" : Lt.g[tt]
  },
  40530: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      e: () => bt,
      h: () => Ut
    });
    let Lt = !1;
    const Rt = [];

    function At() {
      return Lt
    }

    function bt(tt) {
      if (Lt === tt) return !1;
      Lt = tt;
      for (const pt of Rt) pt();
      return !0
    }

    function Ut(tt) {
      Rt.push(tt)
    }
  },
  44353: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt {
      constructor(tt) {
        this.events = tt, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(tt, pt) {
        if (null === tt) return this.recent.length = 0, void this.endEpisode(pt);
        if (this.sampleSum += tt, this.sampleCount++, this.recent.push(tt), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, tt), this.episode.sum += tt, this.episode.count++), this.recent.length < 5) return;
        const ht = function(tt) {
          let pt = 0;
          for (const ht of tt) pt += ht;
          return pt / tt.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? ht : Math.min(this.minWindowAvg, ht), null === this.episode && ht < 20 ? (this.episode = {
          startedAtMs: pt - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * ht,
          count: 5
        }, this.events.onEpisodeStarted(ht)) : null !== this.episode && ht >= 25 && this.endEpisode(pt)
      }
      endEpisode(tt) {
        if (null === this.episode) return;
        const {
          startedAtMs: pt,
          minFps: ht,
          sum: Lt,
          count: Rt
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: pt,
          durationMs: tt - pt,
          minFps: At(ht),
          avgFps: At(Lt / Rt)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Rt(this.minWindowAvg),
          fps_avg_bucket: Rt(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Rt(tt) {
      return tt < 15 ? "<15" : tt < 30 ? "15-30" : tt < 50 ? "30-50" : "50+"
    }

    function At(tt) {
      return Math.round(10 * tt) / 10
    }
  },
  44333: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt
    });
    var Lt = ht(1534);

    function Rt(tt) {
      if ("error" === tt.type) {
        const {
          error: pt,
          filename: ht
        } = tt;
        return pt instanceof Error && (ht.startsWith(window.location.origin) || ht.startsWith("wasm://"))
      }
      const pt = tt.reason;
      if (pt instanceof Error) {
        var ht;
        const tt = `${pt.name}: ${pt.message}`;
        return !(0, Lt.o)(null !== (ht = pt.stack) && void 0 !== ht ? ht : "") && !(0, Lt.k)(tt) && !(0, Lt.n)(tt)
      }
      return "string" === typeof pt && !(0, Lt.k)(pt)
    }
  },
  44336: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => dt
    });
    var Lt = ht(22),
      Rt = ht(2419),
      At = ht(40530),
      bt = ht(26),
      Ut = ht(1982),
      Gt = ht(44025),
      et = ht(37245),
      kt = ht(11358),
      mt = ht(2071),
      Tt = ht(40628),
      Ot = ht(3028),
      rt = ht(44344),
      ft = ht(2363),
      Kt = ht(39),
      it = ht(44270),
      qt = ht(8896),
      ot = ht(5120),
      It = ht(57);
    const Qt = [...Object.values(It.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Yt = {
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
    const Bt = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class Dt {
      constructor(tt) {
        this.source = tt, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(qt.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, tt.onBindingsChanged((() => {
          this.keyTable = null
        })), tt.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(tt) {
        return Ct(this.keyListeners, tt)
      }
      onUnboundKey(tt) {
        return this.onKey(((pt, ht, Lt, Rt, At, bt) => {
          ht && Rt && !Lt && tt(pt, bt)
        }))
      }
      onActions(tt) {
        return Ct(this.actionsListeners, tt)
      }
      onPointerLock(tt) {
        return Ct(this.pointerLockListeners, tt)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const tt = this.source.now();
        for (const [pt, ht] of this.pointersDown) {
          if (tt - ht < ot.i) return !0;
          this.pointersDown.delete(pt)
        }
        return !1
      }
      listen(tt, pt) {
        this.doc = pt, this.typingTarget = pt.activeElement, this.typing = this.source.isTyping(pt.activeElement), this.pointerLocked = null !== pt.pointerLockElement;
        const ht = {
          capture: !0,
          passive: !0
        };
        tt.addEventListener("keydown", (tt => {
          this.updateTyping(Mt(tt)), tt.isComposing || this.typing || this.keyDown(tt.code, tt.altKey || tt.ctrlKey || tt.metaKey)
        }), ht), tt.addEventListener("keyup", (tt => {
          this.typing || ("MetaLeft" === tt.code || "MetaRight" === tt.code ? this.releaseAll() : this.keyUp((0, qt.e)(tt.code)))
        }), ht);
        const Lt = tt => {
          if ("pointerdown" === tt.type ? this.pointersDown.set(tt.pointerId, this.source.now()) : "pointerup" === tt.type && this.pointersDown.delete(tt.pointerId), "mouse" === tt.pointerType && tt.isTrusted) {
            const pt = ("pointerdown" === tt.type || 0 !== this.gameButtons) && this.source.isOnGame(Mt(tt));
            this.setMouseButtons(tt.buttons, tt.altKey || tt.ctrlKey || tt.metaKey, pt)
          }
        };
        tt.addEventListener("pointerdown", Lt, ht), tt.addEventListener("pointermove", Lt, ht), tt.addEventListener("pointerup", Lt, ht), tt.addEventListener("pointercancel", (tt => {
          this.pointersDown.delete(tt.pointerId)
        }), ht), tt.addEventListener("focusin", (tt => {
          this.updateTyping(Mt(tt))
        }), ht), tt.addEventListener("focusout", (tt => {
          this.updateTyping(tt.relatedTarget)
        }), ht), tt.addEventListener("blur", (pt => {
          pt.target === tt && this.releaseAll()
        }), ht), pt.addEventListener("visibilitychange", (() => {
          pt.hidden && this.releaseAll()
        })), pt.addEventListener("pointerlockchange", (() => {
          const tt = null !== pt.pointerLockElement;
          if (tt !== this.pointerLocked) {
            this.pointerLocked = tt;
            const pt = this.source.now();
            for (const ht of this.pointerLockListeners) ht(tt, pt)
          }
        }))
      }
      keyDown(tt, pt) {
        const ht = (0, qt.e)(tt);
        if (0 === this.held[ht]) {
          const tt = this.source.now();
          this.press(ht, pt, tt) && this.updateActionBits(tt)
        }
      }
      keyUp(tt) {
        const pt = this.source.now();
        this.release(tt, pt) && this.updateActionBits(pt)
      }
      setMouseButtons(tt, pt, ht) {
        const Lt = tt ^ this.mouseButtons;
        if (0 === Lt) return;
        const Rt = Lt & tt;
        this.gameButtons = this.gameButtons & ~Rt & tt | (ht ? Rt : 0), this.mouseButtons = tt, this.mouseShortcut = pt;
        for (const [At, bt] of Bt) 0 !== (Lt & At) && (0 === (tt & At) ? this.keyUp((0, qt.e)(bt)) : !this.typing && this.source.isInPlay() && this.keyDown(bt, pt))
      }
      reconcile() {
        const tt = this.playStateChangedAtMs,
          pt = this.typingTarget;
        if (this.updateTyping(function(tt) {
            return !1 === (null === tt || void 0 === tt ? void 0 : tt.isConnected)
          }(pt) && null !== this.doc ? this.doc.activeElement : pt), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const ht = Math.max(tt, this.lastRecordMs);
        for (let Lt = 0; Lt < this.held.length; Lt++) {
          const tt = this.held[Lt] - 1;
          tt >= 0 && 0 === (2 & tt) && (this.held[Lt] = 1 + (8 | tt))
        }
        for (const [Lt, Rt] of Bt) {
          const tt = (0, qt.e)(Rt);
          0 !== (this.gameButtons & Lt) && 0 === this.held[tt] && this.press(tt, this.mouseShortcut, ht)
        }
        this.updateActionBits(ht)
      }
      releaseAll() {
        this.pointersDown.clear();
        const tt = this.source.now();
        let pt = !1;
        for (let ht = 0; this.heldCount > 0 && ht < this.held.length; ht++) pt = this.release(ht, tt) || pt;
        this.mouseButtons = 0, this.gameButtons = 0, pt && this.updateActionBits(tt)
      }
      press(tt, pt, ht) {
        const Lt = this.source.isInPlay(),
          Rt = Lt ? this.getKeyTable() : null,
          At = null === Rt || pt || 1 === Rt.bound[tt],
          bt = null !== Rt && 0 !== Rt.actionBits[tt];
        return this.held[tt] = 1 + (At ? 1 : 0) + (Lt ? 2 : 0) + (bt ? 4 : 0), this.heldCount++, this.emit(tt, !0, At, Lt, bt, ht), bt
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(tt, pt) {
        const ht = this.held[tt];
        return 0 !== ht && (this.held[tt] = 0, this.heldCount--, this.emit(tt, !1, 0 !== (ht - 1 & 1), 0 !== (ht - 1 & 2), 0 !== (ht - 1 & 4), pt), 0 !== (ht - 1 & 10))
      }
      updateActionBits(tt) {
        let pt = 0;
        if (this.heldCount > 0) {
          const tt = this.getKeyTable().actionBits;
          for (let ht = 0; ht < this.held.length; ht++) {
            const Lt = this.held[ht];
            0 !== Lt && 0 !== (Lt - 1 & 10) && (pt |= tt[ht])
          }
        }
        if (pt !== this.actionBits) {
          this.actionBits = pt, this.lastRecordMs = Math.max(this.lastRecordMs, tt);
          for (const ht of this.actionsListeners) ht(pt, tt)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(tt, pt) {
          const ht = new Uint8Array(qt.c.length),
            Lt = new Uint16Array(qt.c.length);
          ht[0] = 1;
          for (const Rt of Qt) ht[(0, qt.e)(Rt)] = 1;
          for (const [Rt, At] of Object.entries(tt)) {
            if (pt.has(Rt)) continue;
            const tt = Yt[Rt],
              bt = void 0 === tt ? 0 : (0, qt.i)(tt);
            for (const pt of At) {
              const tt = (0, qt.e)(pt);
              ht[tt] = 1, 0 !== tt && (Lt[tt] |= bt)
            }
          }
          return {
            bound: ht,
            actionBits: Lt
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(tt) {
        this.typingTarget = tt, this.setTyping(this.source.isTyping(tt))
      }
      setTyping(tt) {
        tt && !this.typing ? (this.typing = !0, this.releaseAll()) : !tt && this.typing && this.playStateChanged(), this.typing = tt
      }
      emit(tt, pt, ht, Lt, Rt, At) {
        const bt = qt.c[tt];
        this.lastRecordMs = Math.max(this.lastRecordMs, At);
        for (const Ut of this.keyListeners) Ut(bt, pt, ht, Lt, Rt, At)
      }
    }

    function Mt(tt) {
      var pt;
      return null !== (pt = tt.composedPath()[0]) && void 0 !== pt ? pt : tt.target
    }

    function Ct(tt, pt) {
      return tt.push(pt), () => {
        const ht = tt.indexOf(pt); - 1 !== ht && tt.splice(ht, 1)
      }
    }
    const jt = "replayInput",
      lt = new Set([...ft.B, ...ft.k].filter((tt => "replayViewerOpen" !== tt && "toggleFreeCam" !== tt)));
    let Xt = null;

    function st() {
      var tt;
      return (null !== (tt = Rt.d.get("customButtons")) && void 0 !== tt ? tt : []).filter(kt.c).map((tt => tt.keycode))
    }

    function dt() {
      return null === Xt && "0" !== String(Kt.g.getItem(jt)) && (Xt = new Dt({
        isInPlay: () => "inGame" === Lt.b.get("gameState") && !(0, Ut.q)() && !(0, At.b)() && ! function() {
          var tt, pt;
          return !0 === (null === (tt = (0, Ot.b)()) || void 0 === tt || null === (pt = tt.client) || void 0 === pt ? void 0 : pt.isReplayMode()) || (0, rt.e)()
        }(),
        isTyping: et.f,
        getBindings: () => ({
          ...ft.v,
          customButtons: st(),
          pageKeys: (0, Gt.e)()
        }),
        ignoredActions: lt,
        onBindingsChanged: tt => {
          bt.m.subscribe("customBindingsChanged", tt), Rt.d.subscribe("customButtons", tt), Rt.d.subscribeReset(tt), (0, Gt.i)(tt)
        },
        onPlayStateChanged: tt => {
          (0, et.m)(tt), (0, At.h)(tt), (0, Ut.z)(tt), bt.m.subscribe("appManagerUpdated|gameState", tt)
        },
        isOnGame: tt => tt instanceof Element && (0, mt.l)(tt) && !(0, Tt.h)(tt),
        now: it.b
      }), Xt.listen(window, document)), Xt
    }
  },
  40628: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      d: () => ft,
      g: () => Rt,
      h: () => Ut,
      l: () => et,
      m: () => Tt
    });
    var Lt = ht(40636);
    const Rt = "data-camera-fade",
      At = "data-catches-game-presses",
      bt = "data-camera-fade-layer";

    function Ut(tt) {
      return tt instanceof Element && tt.hasAttribute(At)
    }
    let Gt = null;

    function et(tt) {
      Gt = tt
    }

    function kt() {
      const tt = document.createElement("div"),
        {
          style: pt
        } = tt;
      return pt.position = "absolute", pt.left = "0", pt.right = "0", pt.pointerEvents = "none", tt
    }

    function mt(tt) {
      const pt = kt();
      return pt.style[tt] = "0", pt.style.height = 100 * Lt.c + "%", pt.style.background = "#000000", pt.style.pointerEvents = "auto", Tt(pt), pt
    }

    function Tt(tt) {
      tt.setAttribute(At, "");
      const pt = ["touchstart", "touchmove", "touchend", "touchcancel"];
      tt.addEventListener("mousedown", rt), tt.addEventListener("contextmenu", Ot);
      for (const ht of pt) tt.addEventListener(ht, Ot);
      return () => {
        tt.removeAttribute(At), tt.removeEventListener("mousedown", rt), tt.removeEventListener("contextmenu", Ot);
        for (const ht of pt) tt.removeEventListener(ht, Ot)
      }
    }

    function Ot(tt) {
      tt.preventDefault(), tt.stopPropagation()
    }

    function rt(tt) {
      Ot(tt);
      const pt = document.activeElement;
      pt instanceof HTMLElement && pt !== document.body && pt.blur()
    }
    class ft {
      constructor(tt) {
        this.getContainer = tt, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(tt, pt) {
        var ht;
        if (!this.elements && pt <= 0) return;
        const {
          fade: Lt
        } = this.getElements(), Rt = null !== (ht = Gt) && void 0 !== ht ? ht : this.getContainer();
        Lt.parentElement !== Rt && Rt.appendChild(Lt);
        const At = this.markHost(pt > 0 ? Gt : null, pt >= 1);
        (tt !== this.colour || pt !== this.alpha || At) && (tt !== this.colour && (Lt.style.background = tt), Lt.style.opacity = String(pt), Lt.style.display = pt > 0 ? "" : "none", this.fadeKeeperHosts(pt), this.colour = tt, this.alpha = pt)
      }
      fadeKeeperHosts(tt) {
        var pt;
        const ht = null === (pt = this.markedHost) || void 0 === pt ? void 0 : pt.parentElement;
        if (ht)
          for (const Lt of ht.querySelectorAll("[data-camera-keeper-host]")) Lt.style.setProperty("--camera-fade-alpha", String(tt))
      }
      setLetterbox(tt, pt) {
        if (tt === this.letterbox) return;
        if (!this.elements && !tt) return;
        const {
          top: ht,
          bottom: Lt
        } = this.getElements();
        this.letterbox = tt;
        const Rt = !pt || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        ht.style.transition = Rt, Lt.style.transition = Rt, ht.style.transform = tt ? "translateY(0)" : "translateY(-100%)", Lt.style.transform = tt ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: tt
        } = this;
        tt && (this.markHost(null, !1), tt.fade.remove(), tt.top.remove(), tt.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(tt, pt) {
        var ht;
        const Lt = tt !== this.markedHost;
        if (!Lt && pt === this.markedCovered) return !1;
        var At, bt;
        Lt && (null === (At = this.markedHost) || void 0 === At || null === (bt = At.parentElement) || void 0 === bt || bt.removeAttribute(Rt));
        return null === tt || void 0 === tt || null === (ht = tt.parentElement) || void 0 === ht || ht.setAttribute(Rt, pt ? "covered" : ""), this.markedHost = tt, this.markedCovered = pt, Lt
      }
      getElements() {
        if (this.elements) return this.elements;
        const tt = mt("top"),
          pt = mt("bottom");
        tt.style.transform = "translateY(-100%)", pt.style.transform = "translateY(100%)";
        const ht = kt();
        ht.style.top = "0", ht.style.bottom = "0", ht.style.display = "none", ht.setAttribute(bt, "");
        const Lt = this.getContainer();
        return Lt.appendChild(tt), Lt.appendChild(pt), tt.getBoundingClientRect(), this.elements = {
          fade: ht,
          top: tt,
          bottom: pt
        }, this.elements
      }
    }
  },
  40636: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      d: () => Rt,
      g: () => At
    });
    const Lt = .12,
      Rt = 1 - 2 * Lt;

    function At(tt) {
      return Math.abs(tt) > Rt
    }
  },
  44025: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      e: () => Ut,
      i: () => Gt
    });
    const Lt = new Map,
      Rt = [];

    function At() {
      for (const tt of Rt) tt()
    }

    function bt(tt) {
      var pt;
      return Lt.set(tt, (null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : 0) + 1), At(), () => {
        const pt = Lt.get(tt) - 1;
        0 === pt ? Lt.delete(tt) : Lt.set(tt, pt), At()
      }
    }

    function Ut() {
      return [...Lt.keys()]
    }

    function Gt(tt) {
      Rt.push(tt)
    }
  },
  44344: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Tt,
      h: () => Ut,
      k: () => mt,
      m: () => et,
      n: () => bt,
      q: () => kt,
      s: () => Gt
    });
    let Lt = null,
      Rt = null,
      At = null;

    function bt(tt) {
      Lt = tt
    }

    function Ut() {
      return Lt
    }

    function Gt(tt) {
      Rt = tt
    }

    function et() {
      return Rt
    }

    function kt(tt) {
      At = tt
    }

    function mt() {
      return At
    }

    function Tt() {
      var tt, pt;
      return !0 === (null === (tt = Rt) || void 0 === tt || null === (pt = tt.currentViewer) || void 0 === pt ? void 0 : pt.inPlayback)
    }
  },
  8889: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      d: () => At,
      g: () => Rt,
      i: () => bt,
      m: () => Gt,
      n: () => Ut
    });
    const Lt = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Rt = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      At = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      bt = 3;

    function Ut(tt) {
      return void 0 === tt ? -1 : Rt.indexOf(tt)
    }

    function Gt(tt, pt) {
      return Ut(pt) > Ut(tt) ? pt : tt
    }
  },
  8896: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      e: () => At,
      h: () => Ut,
      i: () => et
    });
    const Lt = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((tt => `Key${tt}`)), ...Array.from({
        length: 10
      }, ((tt, pt) => `Digit${pt}`)), ...Array.from({
        length: 12
      }, ((tt, pt) => `F${pt+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((tt, pt) => `Numpad${pt}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Rt = new Map(Lt.map(((tt, pt) => [tt, pt])));

    function At(tt) {
      var pt;
      return null !== (pt = Rt.get(tt)) && void 0 !== pt ? pt : 0
    }
    const bt = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Ut(tt) {
      return /^Key[A-Z]$/.test(tt) ? "letter" : /^(Digit|Numpad)\d$/.test(tt) ? "digit" : bt.has(tt) ? "symbol" : null
    }
    const Gt = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function et(tt) {
      return 1 << Gt.indexOf(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);