export const id = 157;
export const ids = [157];
export const modules = {
  37198: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      f: () => zf,
      j: () => sf,
      n: () => Ef,
      o: () => Df,
      s: () => nf
    });
    var bf = If(2142);
    let ef = !1;
    const Lf = [];

    function nf(ff) {
      if (ff !== ef) {
        ef = ff;
        for (const ff of Lf) ff()
      }
    }

    function Ef(ff) {
      Lf.push(ff)
    }

    function af() {
      return ef
    }
    const df = [];

    function sf() {
      for (const ff of df) ff()
    }

    function Df(ff) {
      df.push(ff)
    }

    function zf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return ef || (0, bf.isTextEntry)(ff)
    }
  },
  11236: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      e: () => Lf
    });
    var bf = If(2389);
    const ef = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Lf = ff => "string" === typeof ff.icon && "" !== ff.icon && "string" === typeof ff.keycode && ef.test(ff.keycode),
      nf = ff => "Space" === ff ? "_" : bf.g[ff]
  },
  40284: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      f: () => nf,
      i: () => Ef
    });
    let bf = !1;
    const ef = [];

    function Lf() {
      return bf
    }

    function nf(ff) {
      if (bf === ff) return !1;
      bf = ff;
      for (const tf of ef) tf();
      return !0
    }

    function Ef(ff) {
      ef.push(ff)
    }
  },
  40933: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf
    });
    class bf {
      constructor(ff) {
        this.events = ff, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ff, tf) {
        if (null === ff) return this.recent.length = 0, void this.endEpisode(tf);
        if (this.sampleSum += ff, this.sampleCount++, this.recent.push(ff), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ff), this.episode.sum += ff, this.episode.count++), this.recent.length < 5) return;
        const If = function(ff) {
          let tf = 0;
          for (const If of ff) tf += If;
          return tf / ff.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? If : Math.min(this.minWindowAvg, If), null === this.episode && If < 20 ? (this.episode = {
          startedAtMs: tf - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * If,
          count: 5
        }, this.events.onEpisodeStarted(If)) : null !== this.episode && If >= 25 && this.endEpisode(tf)
      }
      endEpisode(ff) {
        if (null === this.episode) return;
        const {
          startedAtMs: tf,
          minFps: If,
          sum: bf,
          count: ef
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: tf,
          durationMs: ff - tf,
          minFps: Lf(If),
          avgFps: Lf(bf / ef)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: ef(this.minWindowAvg),
          fps_avg_bucket: ef(this.sampleSum / this.sampleCount)
        }
      }
    }

    function ef(ff) {
      return ff < 15 ? "<15" : ff < 30 ? "15-30" : ff < 50 ? "30-50" : "50+"
    }

    function Lf(ff) {
      return Math.round(10 * ff) / 10
    }
  },
  40910: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef
    });
    var bf = If(1538);

    function ef(ff) {
      if ("error" === ff.type) {
        const {
          error: tf,
          filename: If
        } = ff;
        return tf instanceof Error && (If.startsWith(window.location.origin) || If.startsWith("wasm://"))
      }
      const tf = ff.reason;
      if (tf instanceof Error) {
        var If;
        const ff = `${tf.name}: ${tf.message}`;
        return !(0, bf.u)(null !== (If = tf.stack) && void 0 !== If ? If : "") && !(0, bf.n)(ff) && !(0, bf.r)(ff)
      }
      return "string" === typeof tf && !(0, bf.n)(tf)
    }
  },
  40912: (ff, tf, If) => {
    If.d(tf, {
      c: () => Vf
    });
    var bf = If(22),
      ef = If(2439),
      Lf = If(40284),
      nf = If(28),
      Ef = If(1975),
      af = If(40920),
      df = If(37198),
      sf = If(11236),
      Df = If(2047),
      zf = If(40357),
      uf = If(3082),
      Xf = If(40924),
      of = If(2387),
      Cf = If(36),
      wf = If(40850),
      Uf = If(8642),
      Jf = If(5114),
      rf = If(65);
    const Tf = [...Object.values(rf.k).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Of = {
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
    const kf = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class Kf {
      constructor(ff) {
        this.source = ff, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(Uf.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, ff.onBindingsChanged((() => {
          this.keyTable = null
        })), ff.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(ff) {
        return Bf(this.keyListeners, ff)
      }
      onUnboundKey(ff) {
        return this.onKey(((tf, If, bf, ef, Lf, nf) => {
          If && ef && !bf && ff(tf, nf)
        }))
      }
      onActions(ff) {
        return Bf(this.actionsListeners, ff)
      }
      onPointerLock(ff) {
        return Bf(this.pointerLockListeners, ff)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const ff = this.source.now();
        for (const [tf, If] of this.pointersDown) {
          if (ff - If < Jf.m) return !0;
          this.pointersDown.delete(tf)
        }
        return !1
      }
      listen(ff, tf) {
        this.doc = tf, this.typingTarget = tf.activeElement, this.typing = this.source.isTyping(tf.activeElement), this.pointerLocked = null !== tf.pointerLockElement;
        const If = {
          capture: !0,
          passive: !0
        };
        ff.addEventListener("keydown", (ff => {
          this.updateTyping(lf(ff)), ff.isComposing || this.typing || this.keyDown(ff.code, ff.altKey || ff.ctrlKey || ff.metaKey)
        }), If), ff.addEventListener("keyup", (ff => {
          this.typing || ("MetaLeft" === ff.code || "MetaRight" === ff.code ? this.releaseAll() : this.keyUp((0, Uf.f)(ff.code)))
        }), If);
        const bf = ff => {
          if ("pointerdown" === ff.type ? this.pointersDown.set(ff.pointerId, this.source.now()) : "pointerup" === ff.type && this.pointersDown.delete(ff.pointerId), "mouse" === ff.pointerType && ff.isTrusted) {
            const tf = ("pointerdown" === ff.type || 0 !== this.gameButtons) && this.source.isOnGame(lf(ff));
            this.setMouseButtons(ff.buttons, ff.altKey || ff.ctrlKey || ff.metaKey, tf)
          }
        };
        ff.addEventListener("pointerdown", bf, If), ff.addEventListener("pointermove", bf, If), ff.addEventListener("pointerup", bf, If), ff.addEventListener("pointercancel", (ff => {
          this.pointersDown.delete(ff.pointerId)
        }), If), ff.addEventListener("focusin", (ff => {
          this.updateTyping(lf(ff))
        }), If), ff.addEventListener("focusout", (ff => {
          this.updateTyping(ff.relatedTarget)
        }), If), ff.addEventListener("blur", (tf => {
          tf.target === ff && this.releaseAll()
        }), If), tf.addEventListener("visibilitychange", (() => {
          tf.hidden && this.releaseAll()
        })), tf.addEventListener("pointerlockchange", (() => {
          const ff = null !== tf.pointerLockElement;
          if (ff !== this.pointerLocked) {
            this.pointerLocked = ff;
            const tf = this.source.now();
            for (const If of this.pointerLockListeners) If(ff, tf)
          }
        }))
      }
      keyDown(ff, tf) {
        const If = (0, Uf.f)(ff);
        if (0 === this.held[If]) {
          const ff = this.source.now();
          this.press(If, tf, ff) && this.updateActionBits(ff)
        }
      }
      keyUp(ff) {
        const tf = this.source.now();
        this.release(ff, tf) && this.updateActionBits(tf)
      }
      setMouseButtons(ff, tf, If) {
        const bf = ff ^ this.mouseButtons;
        if (0 === bf) return;
        const ef = bf & ff;
        this.gameButtons = this.gameButtons & ~ef & ff | (If ? ef : 0), this.mouseButtons = ff, this.mouseShortcut = tf;
        for (const [Lf, nf] of kf) 0 !== (bf & Lf) && (0 === (ff & Lf) ? this.keyUp((0, Uf.f)(nf)) : !this.typing && this.source.isInPlay() && this.keyDown(nf, tf))
      }
      reconcile() {
        const ff = this.playStateChangedAtMs,
          tf = this.typingTarget;
        if (this.updateTyping(function(ff) {
            return !1 === (null === ff || void 0 === ff ? void 0 : ff.isConnected)
          }(tf) && null !== this.doc ? this.doc.activeElement : tf), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const If = Math.max(ff, this.lastRecordMs);
        for (let bf = 0; bf < this.held.length; bf++) {
          const ff = this.held[bf] - 1;
          ff >= 0 && 0 === (2 & ff) && (this.held[bf] = 1 + (8 | ff))
        }
        for (const [bf, ef] of kf) {
          const ff = (0, Uf.f)(ef);
          0 !== (this.gameButtons & bf) && 0 === this.held[ff] && this.press(ff, this.mouseShortcut, If)
        }
        this.updateActionBits(If)
      }
      releaseAll() {
        this.pointersDown.clear();
        const ff = this.source.now();
        let tf = !1;
        for (let If = 0; this.heldCount > 0 && If < this.held.length; If++) tf = this.release(If, ff) || tf;
        this.mouseButtons = 0, this.gameButtons = 0, tf && this.updateActionBits(ff)
      }
      press(ff, tf, If) {
        const bf = this.source.isInPlay(),
          ef = bf ? this.getKeyTable() : null,
          Lf = null === ef || tf || 1 === ef.bound[ff],
          nf = null !== ef && 0 !== ef.actionBits[ff];
        return this.held[ff] = 1 + (Lf ? 1 : 0) + (bf ? 2 : 0) + (nf ? 4 : 0), this.heldCount++, this.emit(ff, !0, Lf, bf, nf, If), nf
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(ff, tf) {
        const If = this.held[ff];
        return 0 !== If && (this.held[ff] = 0, this.heldCount--, this.emit(ff, !1, 0 !== (If - 1 & 1), 0 !== (If - 1 & 2), 0 !== (If - 1 & 4), tf), 0 !== (If - 1 & 10))
      }
      updateActionBits(ff) {
        let tf = 0;
        if (this.heldCount > 0) {
          const ff = this.getKeyTable().actionBits;
          for (let If = 0; If < this.held.length; If++) {
            const bf = this.held[If];
            0 !== bf && 0 !== (bf - 1 & 10) && (tf |= ff[If])
          }
        }
        if (tf !== this.actionBits) {
          this.actionBits = tf, this.lastRecordMs = Math.max(this.lastRecordMs, ff);
          for (const If of this.actionsListeners) If(tf, ff)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(ff, tf) {
          const If = new Uint8Array(Uf.b.length),
            bf = new Uint16Array(Uf.b.length);
          If[0] = 1;
          for (const ef of Tf) If[(0, Uf.f)(ef)] = 1;
          for (const [ef, Lf] of Object.entries(ff)) {
            if (tf.has(ef)) continue;
            const ff = Of[ef],
              nf = void 0 === ff ? 0 : (0, Uf.m)(ff);
            for (const tf of Lf) {
              const ff = (0, Uf.f)(tf);
              If[ff] = 1, 0 !== ff && (bf[ff] |= nf)
            }
          }
          return {
            bound: If,
            actionBits: bf
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(ff) {
        this.typingTarget = ff, this.setTyping(this.source.isTyping(ff))
      }
      setTyping(ff) {
        ff && !this.typing ? (this.typing = !0, this.releaseAll()) : !ff && this.typing && this.playStateChanged(), this.typing = ff
      }
      emit(ff, tf, If, bf, ef, Lf) {
        const nf = Uf.b[ff];
        this.lastRecordMs = Math.max(this.lastRecordMs, Lf);
        for (const Ef of this.keyListeners) Ef(nf, tf, If, bf, ef, Lf)
      }
    }

    function lf(ff) {
      var tf;
      return null !== (tf = ff.composedPath()[0]) && void 0 !== tf ? tf : ff.target
    }

    function Bf(ff, tf) {
      return ff.push(tf), () => {
        const If = ff.indexOf(tf); - 1 !== If && ff.splice(If, 1)
      }
    }
    const Qf = "replayInput",
      Yf = new Set([...of.A, ...of.m].filter((ff => "replayViewerOpen" !== ff && "toggleFreeCam" !== ff)));
    let Af = null;

    function Sf() {
      var ff;
      return (null !== (ff = ef.d.get("customButtons")) && void 0 !== ff ? ff : []).filter(sf.e).map((ff => ff.keycode))
    }

    function Vf() {
      return null === Af && "0" !== String(Cf.l.getItem(Qf)) && (Af = new Kf({
        isInPlay: () => "inGame" === bf.c.get("gameState") && !(0, Ef.l)() && !(0, Lf.b)() && ! function() {
          var ff, tf;
          return !0 === (null === (ff = (0, uf.e)()) || void 0 === ff || null === (tf = ff.client) || void 0 === tf ? void 0 : tf.isReplayMode()) || (0, Xf.e)()
        }(),
        isTyping: df.f,
        getBindings: () => ({
          ...of.v,
          customButtons: Sf(),
          pageKeys: (0, af.e)()
        }),
        ignoredActions: Yf,
        onBindingsChanged: ff => {
          nf.f.subscribe("customBindingsChanged", ff), ef.d.subscribe("customButtons", ff), ef.d.subscribeReset(ff), (0, af.h)(ff)
        },
        onPlayStateChanged: ff => {
          (0, df.n)(ff), (0, Lf.i)(ff), (0, Ef.w)(ff), nf.f.subscribe("appManagerUpdated|gameState", ff)
        },
        isOnGame: ff => ff instanceof Element && (0, Df.m)(ff) && !(0, zf.l)(ff),
        now: wf.d
      }), Af.listen(window, document)), Af
    }
  },
  40357: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      g: () => of,
      h: () => ef,
      l: () => Ef,
      p: () => df,
      t: () => zf
    });
    var bf = If(40366);
    const ef = "data-camera-fade",
      Lf = "data-catches-game-presses",
      nf = "data-camera-fade-layer";

    function Ef(ff) {
      return ff instanceof Element && ff.hasAttribute(Lf)
    }
    let af = null;

    function df(ff) {
      af = ff
    }

    function sf() {
      const ff = document.createElement("div"),
        {
          style: tf
        } = ff;
      return tf.position = "absolute", tf.left = "0", tf.right = "0", tf.pointerEvents = "none", ff
    }

    function Df(ff) {
      const tf = sf();
      return tf.style[ff] = "0", tf.style.height = 100 * bf.c + "%", tf.style.background = "#000000", tf.style.pointerEvents = "auto", zf(tf), tf
    }

    function zf(ff) {
      ff.setAttribute(Lf, "");
      const tf = ["touchstart", "touchmove", "touchend", "touchcancel"];
      ff.addEventListener("mousedown", Xf), ff.addEventListener("contextmenu", uf);
      for (const If of tf) ff.addEventListener(If, uf);
      return () => {
        ff.removeAttribute(Lf), ff.removeEventListener("mousedown", Xf), ff.removeEventListener("contextmenu", uf);
        for (const If of tf) ff.removeEventListener(If, uf)
      }
    }

    function uf(ff) {
      ff.preventDefault(), ff.stopPropagation()
    }

    function Xf(ff) {
      uf(ff);
      const tf = document.activeElement;
      tf instanceof HTMLElement && tf !== document.body && tf.blur()
    }
    class of {
      constructor(ff) {
        this.getContainer = ff, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(ff, tf) {
        var If;
        if (!this.elements && tf <= 0) return;
        const {
          fade: bf
        } = this.getElements(), ef = null !== (If = af) && void 0 !== If ? If : this.getContainer();
        bf.parentElement !== ef && ef.appendChild(bf);
        const Lf = this.markHost(tf > 0 ? af : null, tf >= 1);
        (ff !== this.colour || tf !== this.alpha || Lf) && (ff !== this.colour && (bf.style.background = ff), bf.style.opacity = String(tf), bf.style.display = tf > 0 ? "" : "none", this.fadeKeeperHosts(tf), this.colour = ff, this.alpha = tf)
      }
      fadeKeeperHosts(ff) {
        var tf;
        const If = null === (tf = this.markedHost) || void 0 === tf ? void 0 : tf.parentElement;
        if (If)
          for (const bf of If.querySelectorAll("[data-camera-keeper-host]")) bf.style.setProperty("--camera-fade-alpha", String(ff))
      }
      setLetterbox(ff, tf) {
        if (ff === this.letterbox) return;
        if (!this.elements && !ff) return;
        const {
          top: If,
          bottom: bf
        } = this.getElements();
        this.letterbox = ff;
        const ef = !tf || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        If.style.transition = ef, bf.style.transition = ef, If.style.transform = ff ? "translateY(0)" : "translateY(-100%)", bf.style.transform = ff ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: ff
        } = this;
        ff && (this.markHost(null, !1), ff.fade.remove(), ff.top.remove(), ff.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(ff, tf) {
        var If;
        const bf = ff !== this.markedHost;
        if (!bf && tf === this.markedCovered) return !1;
        var Lf, nf;
        bf && (null === (Lf = this.markedHost) || void 0 === Lf || null === (nf = Lf.parentElement) || void 0 === nf || nf.removeAttribute(ef));
        return null === ff || void 0 === ff || null === (If = ff.parentElement) || void 0 === If || If.setAttribute(ef, tf ? "covered" : ""), this.markedHost = ff, this.markedCovered = tf, bf
      }
      getElements() {
        if (this.elements) return this.elements;
        const ff = Df("top"),
          tf = Df("bottom");
        ff.style.transform = "translateY(-100%)", tf.style.transform = "translateY(100%)";
        const If = sf();
        If.style.top = "0", If.style.bottom = "0", If.style.display = "none", If.setAttribute(nf, "");
        const bf = this.getContainer();
        return bf.appendChild(ff), bf.appendChild(tf), ff.getBoundingClientRect(), this.elements = {
          fade: If,
          top: ff,
          bottom: tf
        }, this.elements
      }
    }
  },
  40366: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      f: () => ef
    });
    const bf = .12,
      ef = 1 - 2 * bf
  },
  40920: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      e: () => Ef,
      h: () => af
    });
    const bf = new Map,
      ef = [];

    function Lf() {
      for (const ff of ef) ff()
    }

    function nf(ff) {
      var tf;
      return bf.set(ff, (null !== (tf = bf.get(ff)) && void 0 !== tf ? tf : 0) + 1), Lf(), () => {
        const tf = bf.get(ff) - 1;
        0 === tf ? bf.delete(ff) : bf.set(ff, tf), Lf()
      }
    }

    function Ef() {
      return [...bf.keys()]
    }

    function af(ff) {
      ef.push(ff)
    }
  },
  40924: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf,
      f: () => Ef,
      g: () => Df,
      i: () => df,
      m: () => nf,
      q: () => sf,
      s: () => af
    });
    let bf = null,
      ef = null,
      Lf = null;

    function nf(ff) {
      bf = ff
    }

    function Ef() {
      return bf
    }

    function af(ff) {
      ef = ff
    }

    function df() {
      return ef
    }

    function sf(ff) {
      Lf = ff
    }

    function Df() {
      return Lf
    }

    function zf() {
      var ff, tf;
      return !0 === (null === (ff = ef) || void 0 === ff || null === (tf = ff.currentViewer) || void 0 === tf ? void 0 : tf.inPlayback)
    }
  },
  8626: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf,
      g: () => Lf,
      k: () => ef,
      l: () => nf,
      o: () => af,
      p: () => Ef
    });
    const bf = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      ef = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Lf = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      nf = 3;

    function Ef(ff) {
      return void 0 === ff ? -1 : ef.indexOf(ff)
    }

    function af(ff, tf) {
      return Ef(tf) > Ef(ff) ? tf : ff
    }
  },
  8642: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf,
      f: () => Lf,
      j: () => Ef,
      m: () => df
    });
    const bf = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ff => `Key${ff}`)), ...Array.from({
        length: 10
      }, ((ff, tf) => `Digit${tf}`)), ...Array.from({
        length: 12
      }, ((ff, tf) => `F${tf+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ff, tf) => `Numpad${tf}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      ef = new Map(bf.map(((ff, tf) => [ff, tf])));

    function Lf(ff) {
      var tf;
      return null !== (tf = ef.get(ff)) && void 0 !== tf ? tf : 0
    }
    const nf = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Ef(ff) {
      return /^Key[A-Z]$/.test(ff) ? "letter" : /^(Digit|Numpad)\d$/.test(ff) ? "digit" : nf.has(ff) ? "symbol" : null
    }
    const af = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function df(ff) {
      return 1 << af.indexOf(ff)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);