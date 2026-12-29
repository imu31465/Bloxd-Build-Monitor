export const id = 174;
export const ids = [174];
export const modules = {
  43027: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk,
      h: () => Jk,
      i: () => Yk,
      k: () => ik,
      m: () => dk,
      p: () => Qk,
      r: () => wk,
      v: () => Kk
    });
    var Xk = Ck(7623);
    let Sk = !1;
    const Tk = new Set;

    function wk(kk) {
      if (kk !== Sk) {
        Sk = kk;
        for (const kk of Tk) kk()
      }
    }

    function ik(kk) {
      return Tk.add(kk), () => {
        Tk.delete(kk)
      }
    }

    function Gk() {
      return Sk
    }
    const Vk = new Set;

    function Yk() {
      for (const kk of Vk) kk()
    }

    function dk(kk) {
      return Vk.add(kk), () => {
        Vk.delete(kk)
      }
    }
    let uk = null;

    function Kk(kk) {
      uk = kk
    }

    function Qk() {
      null !== uk ? uk() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Jk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Sk || (0, Xk.j)(kk)
    }
  },
  13649: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      h: () => Tk
    });
    var Xk = Ck(2736);
    const Sk = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Tk = kk => "string" === typeof kk.icon && "" !== kk.icon && "string" === typeof kk.keycode && Sk.test(kk.keycode),
      wk = kk => "Space" === kk ? "_" : Xk.h[kk]
  },
  42937: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      d: () => wk,
      g: () => ik
    });
    let Xk = !1;
    const Sk = [];

    function Tk() {
      return Xk
    }

    function wk(kk) {
      if (Xk === kk) return !1;
      Xk = kk;
      for (const ek of Sk) ek();
      return !0
    }

    function ik(kk) {
      Sk.push(kk)
    }
  },
  43567: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    class Xk {
      constructor(kk) {
        this.events = kk, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(kk, ek) {
        if (null === kk) return this.recent.length = 0, void this.endEpisode(ek);
        if (this.sampleSum += kk, this.sampleCount++, this.recent.push(kk), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, kk), this.episode.sum += kk, this.episode.count++), this.recent.length < 5) return;
        const Ck = function(kk) {
          let ek = 0;
          for (const Ck of kk) ek += Ck;
          return ek / kk.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Ck : Math.min(this.minWindowAvg, Ck), null === this.episode && Ck < 20 ? (this.episode = {
          startedAtMs: ek - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Ck,
          count: 5
        }, this.events.onEpisodeStarted(Ck)) : null !== this.episode && Ck >= 25 && this.endEpisode(ek)
      }
      endEpisode(kk) {
        if (null === this.episode) return;
        const {
          startedAtMs: ek,
          minFps: Ck,
          sum: Xk,
          count: Sk
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: ek,
          durationMs: kk - ek,
          minFps: Tk(Ck),
          avgFps: Tk(Xk / Sk)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Sk(this.minWindowAvg),
          fps_avg_bucket: Sk(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Sk(kk) {
      return kk < 15 ? "<15" : kk < 30 ? "15-30" : kk < 50 ? "30-50" : "50+"
    }

    function Tk(kk) {
      return Math.round(10 * kk) / 10
    }
  },
  43539: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk
    });
    var Xk = Ck(1681);

    function Sk(kk) {
      if ("error" === kk.type) {
        const {
          error: ek,
          filename: Ck
        } = kk;
        return ek instanceof Error && (Ck.startsWith(window.location.origin) || Ck.startsWith("wasm://"))
      }
      const ek = kk.reason;
      if (ek instanceof Error) {
        var Ck;
        const kk = `${ek.name}: ${ek.message}`;
        return !(0, Xk.t)(null !== (Ck = ek.stack) && void 0 !== Ck ? Ck : "") && !(0, Xk.l)(kk) && !(0, Xk.p)(kk)
      }
      return "string" === typeof ek && !(0, Xk.l)(ek)
    }
  },
  43545: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => bk
    });
    var Xk = Ck(21),
      Sk = Ck(2792),
      Tk = Ck(42937),
      wk = Ck(26),
      ik = Ck(2251),
      Gk = Ck(43549),
      Vk = Ck(43027),
      Yk = Ck(13649),
      dk = Ck(2372),
      uk = Ck(4191),
      Kk = Ck(43558),
      Qk = Ck(2728),
      Jk = Ck(34),
      Pk = Ck(43482),
      xk = Ck(10447),
      ck = Ck(6347),
      Ak = Ck(50);
    const yk = [...Object.values(Ak.f).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Uk = {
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
    const Rk = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class lk {
      constructor(kk) {
        this.source = kk, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(xk.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, kk.onBindingsChanged((() => {
          this.keyTable = null
        })), kk.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(kk) {
        return nk(this.keyListeners, kk)
      }
      onUnboundKey(kk) {
        return this.onKey(((ek, Ck, Xk, Sk, Tk, wk) => {
          Ck && Sk && !Xk && kk(ek, wk)
        }))
      }
      onActions(kk) {
        return nk(this.actionsListeners, kk)
      }
      onPointerLock(kk) {
        return nk(this.pointerLockListeners, kk)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const kk = this.source.now();
        for (const [ek, Ck] of this.pointersDown) {
          if (kk - Ck < ck.n) return !0;
          this.pointersDown.delete(ek)
        }
        return !1
      }
      listen(kk, ek) {
        this.doc = ek, this.typingTarget = ek.activeElement, this.typing = this.source.isTyping(ek.activeElement), this.pointerLocked = null !== ek.pointerLockElement;
        const Ck = {
          capture: !0,
          passive: !0
        };
        kk.addEventListener("keydown", (kk => {
          this.updateTyping(pk(kk)), kk.isComposing || this.typing || this.keyDown(kk.code, kk.altKey || kk.ctrlKey || kk.metaKey)
        }), Ck), kk.addEventListener("keyup", (kk => {
          this.typing || ("MetaLeft" === kk.code || "MetaRight" === kk.code ? this.releaseAll() : this.keyUp((0, xk.g)(kk.code)))
        }), Ck);
        const Xk = kk => {
          if ("pointerdown" === kk.type ? this.pointersDown.set(kk.pointerId, this.source.now()) : "pointerup" === kk.type && this.pointersDown.delete(kk.pointerId), "mouse" === kk.pointerType && kk.isTrusted) {
            const ek = ("pointerdown" === kk.type || 0 !== this.gameButtons) && this.source.isOnGame(pk(kk));
            this.setMouseButtons(kk.buttons, kk.altKey || kk.ctrlKey || kk.metaKey, ek)
          }
        };
        kk.addEventListener("pointerdown", Xk, Ck), kk.addEventListener("pointermove", Xk, Ck), kk.addEventListener("pointerup", Xk, Ck), kk.addEventListener("pointercancel", (kk => {
          this.pointersDown.delete(kk.pointerId)
        }), Ck), kk.addEventListener("focusin", (kk => {
          this.updateTyping(pk(kk))
        }), Ck), kk.addEventListener("focusout", (kk => {
          this.updateTyping(kk.relatedTarget)
        }), Ck), kk.addEventListener("blur", (ek => {
          ek.target === kk && this.releaseAll()
        }), Ck), ek.addEventListener("visibilitychange", (() => {
          ek.hidden && this.releaseAll()
        })), ek.addEventListener("pointerlockchange", (() => {
          const kk = null !== ek.pointerLockElement;
          if (kk !== this.pointerLocked) {
            this.pointerLocked = kk;
            const ek = this.source.now();
            for (const Ck of this.pointerLockListeners) Ck(kk, ek)
          }
        }))
      }
      keyDown(kk, ek) {
        const Ck = (0, xk.g)(kk);
        if (0 === this.held[Ck]) {
          const kk = this.source.now();
          this.press(Ck, ek, kk) && this.updateActionBits(kk)
        }
      }
      keyUp(kk) {
        const ek = this.source.now();
        this.release(kk, ek) && this.updateActionBits(ek)
      }
      setMouseButtons(kk, ek, Ck) {
        const Xk = kk ^ this.mouseButtons;
        if (0 === Xk) return;
        const Sk = Xk & kk;
        this.gameButtons = this.gameButtons & ~Sk & kk | (Ck ? Sk : 0), this.mouseButtons = kk, this.mouseShortcut = ek;
        for (const [Tk, wk] of Rk) 0 !== (Xk & Tk) && (0 === (kk & Tk) ? this.keyUp((0, xk.g)(wk)) : !this.typing && this.source.isInPlay() && this.keyDown(wk, ek))
      }
      reconcile() {
        const kk = this.playStateChangedAtMs,
          ek = this.typingTarget;
        if (this.updateTyping(function(kk) {
            return !1 === (null === kk || void 0 === kk ? void 0 : kk.isConnected)
          }(ek) && null !== this.doc ? this.doc.activeElement : ek), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const Ck = Math.max(kk, this.lastRecordMs);
        for (let Xk = 0; Xk < this.held.length; Xk++) {
          const kk = this.held[Xk] - 1;
          kk >= 0 && 0 === (2 & kk) && (this.held[Xk] = 1 + (8 | kk))
        }
        for (const [Xk, Sk] of Rk) {
          const kk = (0, xk.g)(Sk);
          0 !== (this.gameButtons & Xk) && 0 === this.held[kk] && this.press(kk, this.mouseShortcut, Ck)
        }
        this.updateActionBits(Ck)
      }
      releaseAll() {
        this.pointersDown.clear();
        const kk = this.source.now();
        let ek = !1;
        for (let Ck = 0; this.heldCount > 0 && Ck < this.held.length; Ck++) ek = this.release(Ck, kk) || ek;
        this.mouseButtons = 0, this.gameButtons = 0, ek && this.updateActionBits(kk)
      }
      press(kk, ek, Ck) {
        const Xk = this.source.isInPlay(),
          Sk = Xk ? this.getKeyTable() : null,
          Tk = null === Sk || ek || 1 === Sk.bound[kk],
          wk = null !== Sk && 0 !== Sk.actionBits[kk];
        return this.held[kk] = 1 + (Tk ? 1 : 0) + (Xk ? 2 : 0) + (wk ? 4 : 0), this.heldCount++, this.emit(kk, !0, Tk, Xk, wk, Ck), wk
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(kk, ek) {
        const Ck = this.held[kk];
        return 0 !== Ck && (this.held[kk] = 0, this.heldCount--, this.emit(kk, !1, 0 !== (Ck - 1 & 1), 0 !== (Ck - 1 & 2), 0 !== (Ck - 1 & 4), ek), 0 !== (Ck - 1 & 10))
      }
      updateActionBits(kk) {
        let ek = 0;
        if (this.heldCount > 0) {
          const kk = this.getKeyTable().actionBits;
          for (let Ck = 0; Ck < this.held.length; Ck++) {
            const Xk = this.held[Ck];
            0 !== Xk && 0 !== (Xk - 1 & 10) && (ek |= kk[Ck])
          }
        }
        if (ek !== this.actionBits) {
          this.actionBits = ek, this.lastRecordMs = Math.max(this.lastRecordMs, kk);
          for (const Ck of this.actionsListeners) Ck(ek, kk)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(kk, ek) {
          const Ck = new Uint8Array(xk.c.length),
            Xk = new Uint16Array(xk.c.length);
          Ck[0] = 1;
          for (const Sk of yk) Ck[(0, xk.g)(Sk)] = 1;
          for (const [Sk, Tk] of Object.entries(kk)) {
            if (ek.has(Sk)) continue;
            const kk = Uk[Sk],
              wk = void 0 === kk ? 0 : (0, xk.m)(kk);
            for (const ek of Tk) {
              const kk = (0, xk.g)(ek);
              Ck[kk] = 1, 0 !== kk && (Xk[kk] |= wk)
            }
          }
          return {
            bound: Ck,
            actionBits: Xk
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(kk) {
        this.typingTarget = kk, this.setTyping(this.source.isTyping(kk))
      }
      setTyping(kk) {
        kk && !this.typing ? (this.typing = !0, this.releaseAll()) : !kk && this.typing && this.playStateChanged(), this.typing = kk
      }
      emit(kk, ek, Ck, Xk, Sk, Tk) {
        const wk = xk.c[kk];
        this.lastRecordMs = Math.max(this.lastRecordMs, Tk);
        for (const ik of this.keyListeners) ik(wk, ek, Ck, Xk, Sk, Tk)
      }
    }

    function pk(kk) {
      var ek;
      return null !== (ek = kk.composedPath()[0]) && void 0 !== ek ? ek : kk.target
    }

    function nk(kk, ek) {
      return kk.push(ek), () => {
        const Ck = kk.indexOf(ek); - 1 !== Ck && kk.splice(Ck, 1)
      }
    }
    const fk = "replayInput",
      Zk = new Set([...Qk.z, ...Qk.j].filter((kk => "replayViewerOpen" !== kk && "toggleFreeCam" !== kk)));
    let ak = null;

    function qk() {
      var kk;
      return (null !== (kk = Sk.c.get("customButtons")) && void 0 !== kk ? kk : []).filter(Yk.h).map((kk => kk.keycode))
    }

    function bk() {
      return null === ak && "0" !== String(Jk.f.getItem(fk)) && (ak = new lk({
        isInPlay: () => "inGame" === Xk.b.get("gameState") && !(0, ik.t)() && !(0, Tk.b)() && !(0, Kk.b)(),
        isTyping: Vk.h,
        getBindings: () => ({
          ...Qk.t,
          customButtons: qk(),
          pageKeys: (0, Gk.g)()
        }),
        ignoredActions: Zk,
        onBindingsChanged: kk => {
          wk.k.subscribe("customBindingsChanged", kk), Sk.c.subscribe("customButtons", kk), Sk.c.subscribeReset(kk), (0, Gk.h)(kk)
        },
        onPlayStateChanged: kk => {
          (0, Vk.k)(kk), (0, Tk.g)(kk), (0, ik.E)(kk), wk.k.subscribe("appManagerUpdated|gameState", kk)
        },
        isOnGame: kk => kk instanceof Element && (0, dk.p)(kk) && !(0, uk.m)(kk),
        now: Pk.c
      }), ak.listen(window, document)), ak
    }
  },
  43549: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      g: () => ik,
      h: () => Gk
    });
    const Xk = new Map,
      Sk = [];

    function Tk() {
      for (const kk of Sk) kk()
    }

    function wk(kk) {
      var ek;
      return Xk.set(kk, (null !== (ek = Xk.get(kk)) && void 0 !== ek ? ek : 0) + 1), Tk(), () => {
        const ek = Xk.get(kk) - 1;
        0 === ek ? Xk.delete(kk) : Xk.set(kk, ek), Tk()
      }
    }

    function ik() {
      return [...Xk.keys()]
    }

    function Gk(kk) {
      Sk.push(kk)
    }
  },
  43558: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk,
      e: () => Pk,
      g: () => xk,
      j: () => Yk,
      k: () => Qk,
      l: () => uk,
      o: () => Vk,
      q: () => Kk,
      r: () => dk
    });
    var Xk = Ck(42255);
    const Sk = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let Tk = null,
      wk = null,
      ik = null,
      Gk = Sk;

    function Vk(kk) {
      Tk = kk
    }

    function Yk() {
      return Tk
    }

    function dk(kk) {
      wk = kk, Gk = null === kk ? Sk : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk
    }

    function uk() {
      return wk
    }

    function Kk(kk) {
      ik = kk
    }

    function Qk() {
      return ik
    }

    function Jk() {
      var kk, ek;
      return !0 === (null === (kk = wk) || void 0 === kk || null === (ek = kk.currentViewer) || void 0 === ek ? void 0 : ek.inPlayback)
    }

    function Pk(kk, ek, Ck) {
      let Sk = "off";
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.recording) ? Sk = "rec" : ek ? Sk = "busy" : !0 === (null === kk || void 0 === kk ? void 0 : kk.clipping) && (Sk = "clip"), "off" === Sk && 0 === Ck ? null : {
        recState: Sk,
        recorderMiB: Math.round(Ck / Xk.g)
      }
    }

    function xk() {
      var kk, ek;
      return Pk(null !== (kk = null === (ek = wk) || void 0 === ek ? void 0 : ek.recorder.current) && void 0 !== kk ? kk : null, Gk.busy(), Gk.memoryBytes())
    }
  },
  42255: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      g: () => Sk,
      j: () => Tk
    });
    const Xk = 1024,
      Sk = 1024 * Xk;

    function Tk(kk) {
      return (kk / Sk).toFixed(1)
    }
  },
  10433: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk,
      d: () => Tk,
      e: () => Sk,
      i: () => wk,
      l: () => Gk,
      m: () => ik
    });
    const Xk = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Sk = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Tk = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      wk = 3;

    function ik(kk) {
      return void 0 === kk ? -1 : Sk.indexOf(kk)
    }

    function Gk(kk, ek) {
      return ik(ek) > ik(kk) ? ek : kk
    }
  },
  10447: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      g: () => Tk,
      j: () => ik,
      m: () => Vk
    });
    const Xk = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((kk => `Key${kk}`)), ...Array.from({
        length: 10
      }, ((kk, ek) => `Digit${ek}`)), ...Array.from({
        length: 12
      }, ((kk, ek) => `F${ek+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((kk, ek) => `Numpad${ek}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Sk = new Map(Xk.map(((kk, ek) => [kk, ek])));

    function Tk(kk) {
      var ek;
      return null !== (ek = Sk.get(kk)) && void 0 !== ek ? ek : 0
    }
    const wk = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function ik(kk) {
      return /^Key[A-Z]$/.test(kk) ? "letter" : /^(Digit|Numpad)\d$/.test(kk) ? "digit" : wk.has(kk) ? "symbol" : null
    }
    const Gk = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Vk(kk) {
      return 1 << Gk.indexOf(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);