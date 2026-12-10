export const id = 150;
export const ids = [150];
export const modules = {
  37129: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      f: () => Ps,
      i: () => Zs,
      k: () => Ks,
      m: () => Us,
      p: () => Es
    });
    var us = Gs(2090);
    let ns = !1;
    const cs = [];

    function Es(ss) {
      if (ss !== ns) {
        ns = ss;
        for (const ss of cs) ss()
      }
    }

    function Ks(ss) {
      cs.push(ss)
    }

    function bs() {
      return ns
    }
    const os = [];

    function Zs() {
      for (const ss of os) ss()
    }

    function Us(ss) {
      os.push(ss)
    }

    function Ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return ns || (0, us.isTextEntry)(ss)
    }
  },
  11273: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      d: () => cs
    });
    var us = Gs(2289);
    const ns = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      cs = ss => "string" === typeof ss.icon && "" !== ss.icon && "string" === typeof ss.keycode && ns.test(ss.keycode),
      Es = ss => "Space" === ss ? "_" : us.j[ss]
  },
  40385: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => Es,
      g: () => Ks
    });
    let us = !1;
    const ns = [];

    function cs() {
      return us
    }

    function Es(ss) {
      if (us === ss) return !1;
      us = ss;
      for (const ws of ns) ws();
      return !0
    }

    function Ks(ss) {
      ns.push(ss)
    }
  },
  44034: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    class us {
      constructor(ss) {
        this.events = ss, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ss, ws) {
        if (null === ss) return this.recent.length = 0, void this.endEpisode(ws);
        if (this.sampleSum += ss, this.sampleCount++, this.recent.push(ss), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ss), this.episode.sum += ss, this.episode.count++), this.recent.length < 5) return;
        const Gs = function(ss) {
          let ws = 0;
          for (const Gs of ss) ws += Gs;
          return ws / ss.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Gs : Math.min(this.minWindowAvg, Gs), null === this.episode && Gs < 20 ? (this.episode = {
          startedAtMs: ws - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Gs,
          count: 5
        }, this.events.onEpisodeStarted(Gs)) : null !== this.episode && Gs >= 25 && this.endEpisode(ws)
      }
      endEpisode(ss) {
        if (null === this.episode) return;
        const {
          startedAtMs: ws,
          minFps: Gs,
          sum: us,
          count: ns
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: ws,
          durationMs: ss - ws,
          minFps: cs(Gs),
          avgFps: cs(us / ns)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: ns(this.minWindowAvg),
          fps_avg_bucket: ns(this.sampleSum / this.sampleCount)
        }
      }
    }

    function ns(ss) {
      return ss < 15 ? "<15" : ss < 30 ? "15-30" : ss < 50 ? "30-50" : "50+"
    }

    function cs(ss) {
      return Math.round(10 * ss) / 10
    }
  },
  44009: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    var us = Gs(1513);

    function ns(ss) {
      if ("error" === ss.type) {
        const {
          error: ws,
          filename: Gs
        } = ss;
        return ws instanceof Error && (Gs.startsWith(window.location.origin) || Gs.startsWith("wasm://"))
      }
      const ws = ss.reason;
      if (ws instanceof Error) {
        var Gs;
        const ss = `${ws.name}: ${ws.message}`;
        return !(0, us.m)(null !== (Gs = ws.stack) && void 0 !== Gs ? Gs : "") && !(0, us.h)(ss) && !(0, us.l)(ss)
      }
      return "string" === typeof ws && !(0, us.h)(ws)
    }
  },
  44017: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Hs
    });
    var us = Gs(22),
      ns = Gs(2335),
      cs = Gs(40385),
      Es = Gs(25),
      Ks = Gs(1935),
      bs = Gs(43721),
      os = Gs(37129),
      Zs = Gs(11273),
      Us = Gs(2016),
      Ps = Gs(40508),
      xs = Gs(2998),
      qs = Gs(44022),
      ks = Gs(2287),
      Qs = Gs(41),
      Ms = Gs(43947),
      ls = Gs(8762),
      Cs = Gs(5088),
      ms = Gs(61);
    const gs = [...Object.values(ms.k).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      rs = {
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
    const Ds = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class ys {
      constructor(ss) {
        this.source = ss, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(ls.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, ss.onBindingsChanged((() => {
          this.keyTable = null
        })), ss.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(ss) {
        return zs(this.keyListeners, ss)
      }
      onUnboundKey(ss) {
        return this.onKey(((ws, Gs, us, ns, cs, Es) => {
          Gs && ns && !us && ss(ws, Es)
        }))
      }
      onActions(ss) {
        return zs(this.actionsListeners, ss)
      }
      onPointerLock(ss) {
        return zs(this.pointerLockListeners, ss)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const ss = this.source.now();
        for (const [ws, Gs] of this.pointersDown) {
          if (ss - Gs < Cs.k) return !0;
          this.pointersDown.delete(ws)
        }
        return !1
      }
      listen(ss, ws) {
        this.doc = ws, this.typingTarget = ws.activeElement, this.typing = this.source.isTyping(ws.activeElement), this.pointerLocked = null !== ws.pointerLockElement;
        const Gs = {
          capture: !0,
          passive: !0
        };
        ss.addEventListener("keydown", (ss => {
          this.updateTyping(Fs(ss)), ss.isComposing || this.typing || this.keyDown(ss.code, ss.altKey || ss.ctrlKey || ss.metaKey)
        }), Gs), ss.addEventListener("keyup", (ss => {
          this.typing || ("MetaLeft" === ss.code || "MetaRight" === ss.code ? this.releaseAll() : this.keyUp((0, ls.c)(ss.code)))
        }), Gs);
        const us = ss => {
          if ("pointerdown" === ss.type ? this.pointersDown.set(ss.pointerId, this.source.now()) : "pointerup" === ss.type && this.pointersDown.delete(ss.pointerId), "mouse" === ss.pointerType && ss.isTrusted) {
            const ws = ("pointerdown" === ss.type || 0 !== this.gameButtons) && this.source.isOnGame(Fs(ss));
            this.setMouseButtons(ss.buttons, ss.altKey || ss.ctrlKey || ss.metaKey, ws)
          }
        };
        ss.addEventListener("pointerdown", us, Gs), ss.addEventListener("pointermove", us, Gs), ss.addEventListener("pointerup", us, Gs), ss.addEventListener("pointercancel", (ss => {
          this.pointersDown.delete(ss.pointerId)
        }), Gs), ss.addEventListener("focusin", (ss => {
          this.updateTyping(Fs(ss))
        }), Gs), ss.addEventListener("focusout", (ss => {
          this.updateTyping(ss.relatedTarget)
        }), Gs), ss.addEventListener("blur", (ws => {
          ws.target === ss && this.releaseAll()
        }), Gs), ws.addEventListener("visibilitychange", (() => {
          ws.hidden && this.releaseAll()
        })), ws.addEventListener("pointerlockchange", (() => {
          const ss = null !== ws.pointerLockElement;
          if (ss !== this.pointerLocked) {
            this.pointerLocked = ss;
            const ws = this.source.now();
            for (const Gs of this.pointerLockListeners) Gs(ss, ws)
          }
        }))
      }
      keyDown(ss, ws) {
        const Gs = (0, ls.c)(ss);
        if (0 === this.held[Gs]) {
          const ss = this.source.now();
          this.press(Gs, ws, ss) && this.updateActionBits(ss)
        }
      }
      keyUp(ss) {
        const ws = this.source.now();
        this.release(ss, ws) && this.updateActionBits(ws)
      }
      setMouseButtons(ss, ws, Gs) {
        const us = ss ^ this.mouseButtons;
        if (0 === us) return;
        const ns = us & ss;
        this.gameButtons = this.gameButtons & ~ns & ss | (Gs ? ns : 0), this.mouseButtons = ss, this.mouseShortcut = ws;
        for (const [cs, Es] of Ds) 0 !== (us & cs) && (0 === (ss & cs) ? this.keyUp((0, ls.c)(Es)) : !this.typing && this.source.isInPlay() && this.keyDown(Es, ws))
      }
      reconcile() {
        const ss = this.playStateChangedAtMs,
          ws = this.typingTarget;
        if (this.updateTyping(function(ss) {
            return !1 === (null === ss || void 0 === ss ? void 0 : ss.isConnected)
          }(ws) && null !== this.doc ? this.doc.activeElement : ws), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const Gs = Math.max(ss, this.lastRecordMs);
        for (let us = 0; us < this.held.length; us++) {
          const ss = this.held[us] - 1;
          ss >= 0 && 0 === (2 & ss) && (this.held[us] = 1 + (8 | ss))
        }
        for (const [us, ns] of Ds) {
          const ss = (0, ls.c)(ns);
          0 !== (this.gameButtons & us) && 0 === this.held[ss] && this.press(ss, this.mouseShortcut, Gs)
        }
        this.updateActionBits(Gs)
      }
      releaseAll() {
        this.pointersDown.clear();
        const ss = this.source.now();
        let ws = !1;
        for (let Gs = 0; this.heldCount > 0 && Gs < this.held.length; Gs++) ws = this.release(Gs, ss) || ws;
        this.mouseButtons = 0, this.gameButtons = 0, ws && this.updateActionBits(ss)
      }
      press(ss, ws, Gs) {
        const us = this.source.isInPlay(),
          ns = us ? this.getKeyTable() : null,
          cs = null === ns || ws || 1 === ns.bound[ss],
          Es = null !== ns && 0 !== ns.actionBits[ss];
        return this.held[ss] = 1 + (cs ? 1 : 0) + (us ? 2 : 0) + (Es ? 4 : 0), this.heldCount++, this.emit(ss, !0, cs, us, Es, Gs), Es
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(ss, ws) {
        const Gs = this.held[ss];
        return 0 !== Gs && (this.held[ss] = 0, this.heldCount--, this.emit(ss, !1, 0 !== (Gs - 1 & 1), 0 !== (Gs - 1 & 2), 0 !== (Gs - 1 & 4), ws), 0 !== (Gs - 1 & 10))
      }
      updateActionBits(ss) {
        let ws = 0;
        if (this.heldCount > 0) {
          const ss = this.getKeyTable().actionBits;
          for (let Gs = 0; Gs < this.held.length; Gs++) {
            const us = this.held[Gs];
            0 !== us && 0 !== (us - 1 & 10) && (ws |= ss[Gs])
          }
        }
        if (ws !== this.actionBits) {
          this.actionBits = ws, this.lastRecordMs = Math.max(this.lastRecordMs, ss);
          for (const Gs of this.actionsListeners) Gs(ws, ss)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(ss, ws) {
          const Gs = new Uint8Array(ls.b.length),
            us = new Uint16Array(ls.b.length);
          Gs[0] = 1;
          for (const ns of gs) Gs[(0, ls.c)(ns)] = 1;
          for (const [ns, cs] of Object.entries(ss)) {
            if (ws.has(ns)) continue;
            const ss = rs[ns],
              Es = void 0 === ss ? 0 : (0, ls.j)(ss);
            for (const ws of cs) {
              const ss = (0, ls.c)(ws);
              Gs[ss] = 1, 0 !== ss && (us[ss] |= Es)
            }
          }
          return {
            bound: Gs,
            actionBits: us
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(ss) {
        this.typingTarget = ss, this.setTyping(this.source.isTyping(ss))
      }
      setTyping(ss) {
        ss && !this.typing ? (this.typing = !0, this.releaseAll()) : !ss && this.typing && this.playStateChanged(), this.typing = ss
      }
      emit(ss, ws, Gs, us, ns, cs) {
        const Es = ls.b[ss];
        this.lastRecordMs = Math.max(this.lastRecordMs, cs);
        for (const Ks of this.keyListeners) Ks(Es, ws, Gs, us, ns, cs)
      }
    }

    function Fs(ss) {
      var ws;
      return null !== (ws = ss.composedPath()[0]) && void 0 !== ws ? ws : ss.target
    }

    function zs(ss, ws) {
      return ss.push(ws), () => {
        const Gs = ss.indexOf(ws); - 1 !== Gs && ss.splice(Gs, 1)
      }
    }
    const Os = "replayInput",
      Is = new Set([...ks.z, ...ks.j].filter((ss => "replayViewerOpen" !== ss && "toggleFreeCam" !== ss)));
    let es = null;

    function Bs() {
      var ss;
      return (null !== (ss = ns.e.get("customButtons")) && void 0 !== ss ? ss : []).filter(Zs.d).map((ss => ss.keycode))
    }

    function Hs() {
      return null === es && "0" !== String(Qs.f.getItem(Os)) && (es = new ys({
        isInPlay: () => "inGame" === us.e.get("gameState") && !(0, Ks.j)() && !(0, cs.c)() && ! function() {
          var ss, ws;
          return !0 === (null === (ss = (0, xs.e)()) || void 0 === ss || null === (ws = ss.client) || void 0 === ws ? void 0 : ws.isReplayMode()) || (0, qs.d)()
        }(),
        isTyping: os.f,
        getBindings: () => ({
          ...ks.q,
          customButtons: Bs(),
          pageKeys: (0, bs.g)()
        }),
        ignoredActions: Is,
        onBindingsChanged: ss => {
          Es.j.subscribe("customBindingsChanged", ss), ns.e.subscribe("customButtons", ss), ns.e.subscribeReset(ss), (0, bs.k)(ss)
        },
        onPlayStateChanged: ss => {
          (0, os.k)(ss), (0, cs.g)(ss), (0, Ks.A)(ss), Es.j.subscribe("appManagerUpdated|gameState", ss)
        },
        isOnGame: ss => ss instanceof Element && (0, Us.p)(ss) && !(0, Ps.j)(ss),
        now: Ms.c
      }), es.listen(window, document)), es
    }
  },
  40508: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      e: () => ks,
      f: () => ns,
      j: () => Ks,
      l: () => os,
      m: () => Ps
    });
    var us = Gs(40510);
    const ns = "data-camera-fade",
      cs = "data-catches-game-presses",
      Es = "data-camera-fade-layer";

    function Ks(ss) {
      return ss instanceof Element && ss.hasAttribute(cs)
    }
    let bs = null;

    function os(ss) {
      bs = ss
    }

    function Zs() {
      const ss = document.createElement("div"),
        {
          style: ws
        } = ss;
      return ws.position = "absolute", ws.left = "0", ws.right = "0", ws.pointerEvents = "none", ss
    }

    function Us(ss) {
      const ws = Zs();
      return ws.style[ss] = "0", ws.style.height = 100 * us.b + "%", ws.style.background = "#000000", ws.style.pointerEvents = "auto", Ps(ws), ws
    }

    function Ps(ss) {
      ss.setAttribute(cs, "");
      const ws = ["touchstart", "touchmove", "touchend", "touchcancel"];
      ss.addEventListener("mousedown", qs), ss.addEventListener("contextmenu", xs);
      for (const Gs of ws) ss.addEventListener(Gs, xs);
      return () => {
        ss.removeAttribute(cs), ss.removeEventListener("mousedown", qs), ss.removeEventListener("contextmenu", xs);
        for (const Gs of ws) ss.removeEventListener(Gs, xs)
      }
    }

    function xs(ss) {
      ss.preventDefault(), ss.stopPropagation()
    }

    function qs(ss) {
      xs(ss);
      const ws = document.activeElement;
      ws instanceof HTMLElement && ws !== document.body && ws.blur()
    }
    class ks {
      constructor(ss) {
        this.getContainer = ss, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(ss, ws) {
        var Gs;
        if (!this.elements && ws <= 0) return;
        const {
          fade: us
        } = this.getElements(), ns = null !== (Gs = bs) && void 0 !== Gs ? Gs : this.getContainer();
        us.parentElement !== ns && ns.appendChild(us);
        const cs = this.markHost(ws > 0 ? bs : null, ws >= 1);
        (ss !== this.colour || ws !== this.alpha || cs) && (ss !== this.colour && (us.style.background = ss), us.style.opacity = String(ws), us.style.display = ws > 0 ? "" : "none", this.fadeKeeperHosts(ws), this.colour = ss, this.alpha = ws)
      }
      fadeKeeperHosts(ss) {
        var ws;
        const Gs = null === (ws = this.markedHost) || void 0 === ws ? void 0 : ws.parentElement;
        if (Gs)
          for (const us of Gs.querySelectorAll("[data-camera-keeper-host]")) us.style.setProperty("--camera-fade-alpha", String(ss))
      }
      setLetterbox(ss, ws) {
        if (ss === this.letterbox) return;
        if (!this.elements && !ss) return;
        const {
          top: Gs,
          bottom: us
        } = this.getElements();
        this.letterbox = ss;
        const ns = !ws || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        Gs.style.transition = ns, us.style.transition = ns, Gs.style.transform = ss ? "translateY(0)" : "translateY(-100%)", us.style.transform = ss ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: ss
        } = this;
        ss && (this.markHost(null, !1), ss.fade.remove(), ss.top.remove(), ss.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(ss, ws) {
        var Gs;
        const us = ss !== this.markedHost;
        if (!us && ws === this.markedCovered) return !1;
        var cs, Es;
        us && (null === (cs = this.markedHost) || void 0 === cs || null === (Es = cs.parentElement) || void 0 === Es || Es.removeAttribute(ns));
        return null === ss || void 0 === ss || null === (Gs = ss.parentElement) || void 0 === Gs || Gs.setAttribute(ns, ws ? "covered" : ""), this.markedHost = ss, this.markedCovered = ws, us
      }
      getElements() {
        if (this.elements) return this.elements;
        const ss = Us("top"),
          ws = Us("bottom");
        ss.style.transform = "translateY(-100%)", ws.style.transform = "translateY(100%)";
        const Gs = Zs();
        Gs.style.top = "0", Gs.style.bottom = "0", Gs.style.display = "none", Gs.setAttribute(Es, "");
        const us = this.getContainer();
        return us.appendChild(ss), us.appendChild(ws), ss.getBoundingClientRect(), this.elements = {
          fade: Gs,
          top: ss,
          bottom: ws
        }, this.elements
      }
    }
  },
  40510: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      e: () => ns,
      h: () => cs
    });
    const us = .12,
      ns = 1 - 2 * us;

    function cs(ss) {
      return Math.abs(ss) > ns
    }
  },
  43721: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      g: () => Ks,
      k: () => bs
    });
    const us = new Map,
      ns = [];

    function cs() {
      for (const ss of ns) ss()
    }

    function Es(ss) {
      var ws;
      return us.set(ss, (null !== (ws = us.get(ss)) && void 0 !== ws ? ws : 0) + 1), cs(), () => {
        const ws = us.get(ss) - 1;
        0 === ws ? us.delete(ss) : us.set(ss, ws), cs()
      }
    }

    function Ks() {
      return [...us.keys()]
    }

    function bs(ss) {
      ns.push(ss)
    }
  },
  44022: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ps,
      f: () => Ks,
      h: () => Us,
      k: () => os,
      m: () => Es,
      n: () => Zs,
      r: () => bs
    });
    let us = null,
      ns = null,
      cs = null;

    function Es(ss) {
      us = ss
    }

    function Ks() {
      return us
    }

    function bs(ss) {
      ns = ss
    }

    function os() {
      return ns
    }

    function Zs(ss) {
      cs = ss
    }

    function Us() {
      return cs
    }

    function Ps() {
      var ss, ws;
      return !0 === (null === (ss = ns) || void 0 === ss || null === (ws = ss.currentViewer) || void 0 === ws ? void 0 : ws.inPlayback)
    }
  },
  8754: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      f: () => cs,
      i: () => ns,
      j: () => Es,
      k: () => bs,
      o: () => Ks
    });
    const us = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      ns = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      cs = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Es = 3;

    function Ks(ss) {
      return void 0 === ss ? -1 : ns.indexOf(ss)
    }

    function bs(ss, ws) {
      return Ks(ws) > Ks(ss) ? ws : ss
    }
  },
  8762: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      c: () => cs,
      g: () => Ks,
      j: () => os
    });
    const us = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ss => `Key${ss}`)), ...Array.from({
        length: 10
      }, ((ss, ws) => `Digit${ws}`)), ...Array.from({
        length: 12
      }, ((ss, ws) => `F${ws+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ss, ws) => `Numpad${ws}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      ns = new Map(us.map(((ss, ws) => [ss, ws])));

    function cs(ss) {
      var ws;
      return null !== (ws = ns.get(ss)) && void 0 !== ws ? ws : 0
    }
    const Es = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function Ks(ss) {
      return /^Key[A-Z]$/.test(ss) ? "letter" : /^(Digit|Numpad)\d$/.test(ss) ? "digit" : Es.has(ss) ? "symbol" : null
    }
    const bs = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function os(ss) {
      return 1 << bs.indexOf(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);