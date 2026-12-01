export const id = 140;
export const ids = [140];
export const modules = {
  10167: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      h: () => Kr
    });
    var pr = tr(2318);
    const sr = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Kr = rr => "string" === typeof rr.icon && "" !== rr.icon && "string" === typeof rr.keycode && sr.test(rr.keycode),
      Cr = rr => "Space" === rr ? "_" : pr.i[rr]
  },
  38707: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr,
      d: () => Kr
    });
    let pr = !1;

    function sr() {
      return pr
    }

    function Kr(rr) {
      return pr !== rr && (pr = rr, !0)
    }
  },
  42314: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      constructor(rr) {
        this.events = rr, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(rr, Lr) {
        if (null === rr) return this.recent.length = 0, void this.endEpisode(Lr);
        if (this.sampleSum += rr, this.sampleCount++, this.recent.push(rr), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, rr), this.episode.sum += rr, this.episode.count++), this.recent.length < 5) return;
        const tr = function(rr) {
          let Lr = 0;
          for (const tr of rr) Lr += tr;
          return Lr / rr.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? tr : Math.min(this.minWindowAvg, tr), null === this.episode && tr < 20 ? (this.episode = {
          startedAtMs: Lr - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * tr,
          count: 5
        }, this.events.onEpisodeStarted(tr)) : null !== this.episode && tr >= 25 && this.endEpisode(Lr)
      }
      endEpisode(rr) {
        if (null === this.episode) return;
        const {
          startedAtMs: Lr,
          minFps: tr,
          sum: pr,
          count: sr
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Lr,
          durationMs: rr - Lr,
          minFps: Kr(tr),
          avgFps: Kr(pr / sr)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: sr(this.minWindowAvg),
          fps_avg_bucket: sr(this.sampleSum / this.sampleCount)
        }
      }
    }

    function sr(rr) {
      return rr < 15 ? "<15" : rr < 30 ? "15-30" : rr < 50 ? "30-50" : "50+"
    }

    function Kr(rr) {
      return Math.round(10 * rr) / 10
    }
  },
  42300: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr
    });
    var pr = tr(1454);

    function sr(rr) {
      if ("error" === rr.type) {
        const {
          error: Lr,
          filename: tr
        } = rr;
        return Lr instanceof Error && (tr.startsWith(window.location.origin) || tr.startsWith("wasm://"))
      }
      const Lr = rr.reason;
      if (Lr instanceof Error) {
        var tr;
        const rr = `${Lr.name}: ${Lr.message}`;
        return !(0, pr.l)(null !== (tr = Lr.stack) && void 0 !== tr ? tr : "") && !(0, pr.g)(rr) && !(0, pr.k)(rr)
      }
      return "string" === typeof Lr && !(0, pr.g)(Lr)
    }
  },
  42303: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => ur
    });
    var pr = tr(26),
      sr = tr(2266),
      Kr = tr(38707),
      Cr = tr(33),
      br = tr(1864),
      kr = tr(42050),
      Sr = tr(10167),
      Rr = tr(1995),
      Nr = tr(2309),
      yr = tr(50),
      qr = tr(42252),
      Br = tr(2313),
      ar = tr(7779);
    const er = [...Object.values(Br.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Zr = [
        [1, "Mouse1"],
        [4, "Mouse2"],
        [2, "Mouse3"],
        [8, "Mouse4"],
        [16, "Mouse5"]
      ],
      vr = {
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
    class wr {
      constructor(rr) {
        this.source = rr, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.QS = new Uint8Array(ar.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, rr.onBindingsChanged((() => {
          this.keyTable = null
        }))
      }
      onKey(rr) {
        return jr(this.keyListeners, rr)
      }
      onUnboundKey(rr) {
        return this.onKey(((Lr, tr, pr, sr, Kr, Cr) => {
          tr && sr && !pr && rr(Lr, Cr)
        }))
      }
      onActions(rr) {
        return jr(this.actionsListeners, rr)
      }
      onPointerLock(rr) {
        return jr(this.pointerLockListeners, rr)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      listen(rr, Lr) {
        this.typing = this.source.isTyping(Lr.activeElement), this.pointerLocked = null !== Lr.pointerLockElement;
        const tr = {
          capture: !0,
          passive: !0
        };
        rr.addEventListener("keydown", (rr => {
          this.setTyping(this.source.isTyping(xr(rr))), rr.isComposing || this.typing || this.keyDown(rr.code, rr.altKey || rr.ctrlKey || rr.metaKey)
        }), tr), rr.addEventListener("keyup", (rr => {
          this.typing || ("MetaLeft" === rr.code || "MetaRight" === rr.code ? this.releaseAll() : this.keyUp((0, ar.g)(rr.code)))
        }), tr);
        const pr = rr => {
          "mouse" === rr.pointerType && rr.isTrusted && this.setMouseButtons(rr.buttons, rr.altKey || rr.ctrlKey || rr.metaKey)
        };
        rr.addEventListener("pointerdown", pr, tr), rr.addEventListener("pointermove", pr, tr), rr.addEventListener("pointerup", pr, tr), rr.addEventListener("focusin", (rr => {
          this.setTyping(this.source.isTyping(xr(rr)))
        }), tr), rr.addEventListener("focusout", (rr => {
          this.setTyping(this.source.isTyping(rr.relatedTarget))
        }), tr), rr.addEventListener("blur", (Lr => {
          Lr.target === rr && this.releaseAll()
        }), tr), Lr.addEventListener("visibilitychange", (() => {
          Lr.hidden && this.releaseAll()
        })), Lr.addEventListener("pointerlockchange", (() => {
          const rr = null !== Lr.pointerLockElement;
          if (rr !== this.pointerLocked) {
            this.pointerLocked = rr;
            const Lr = this.source.now();
            for (const tr of this.pointerLockListeners) tr(rr, Lr)
          }
        }))
      }
      keyDown(rr, Lr) {
        const tr = (0, ar.g)(rr);
        if (0 !== this.QS[tr]) return;
        const pr = this.source.isInPlay(),
          sr = pr ? this.getKeyTable() : null,
          Kr = null === sr || Lr || 1 === sr.bound[tr],
          Cr = null !== sr && 0 !== sr.actionBits[tr];
        this.QS[tr] = 1 + (Kr ? 1 : 0) + (pr ? 2 : 0) + (Cr ? 4 : 0), this.heldCount++, this.emit(tr, !0, Kr, pr, Cr), Cr && this.updateActionBits()
      }
      keyUp(rr) {
        this.release(rr) && this.updateActionBits()
      }
      setMouseButtons(rr, Lr) {
        const tr = rr ^ this.mouseButtons;
        if (0 !== tr) {
          this.mouseButtons = rr;
          for (const [pr, sr] of Zr) 0 !== (tr & pr) && (0 === (rr & pr) ? this.keyUp((0, ar.g)(sr)) : !this.typing && this.source.isInPlay() && this.keyDown(sr, Lr))
        }
      }
      releaseAll() {
        let rr = !1;
        for (let Lr = 0; this.heldCount > 0 && Lr < this.QS.length; Lr++) rr = this.release(Lr) || rr;
        this.mouseButtons = 0, rr && this.updateActionBits()
      }
      release(rr) {
        const Lr = this.QS[rr];
        if (0 === Lr) return !1;
        this.QS[rr] = 0, this.heldCount--;
        const tr = 0 !== (Lr - 1 & 2);
        return this.emit(rr, !1, 0 !== (Lr - 1 & 1), tr, 0 !== (Lr - 1 & 4)), tr
      }
      updateActionBits() {
        let rr = 0;
        if (this.heldCount > 0) {
          const Lr = this.getKeyTable().actionBits;
          for (let tr = 0; tr < this.QS.length; tr++) {
            const pr = this.QS[tr];
            0 !== pr && 0 !== (pr - 1 & 2) && (rr |= Lr[tr])
          }
        }
        if (rr === this.actionBits) return;
        this.actionBits = rr;
        const Lr = this.source.now();
        for (const tr of this.actionsListeners) tr(rr, Lr)
      }
      getKeyTable() {
        return this.keyTable ??= function(rr, Lr) {
          const tr = new Uint8Array(ar.d.length),
            pr = new Uint16Array(ar.d.length);
          tr[0] = 1;
          for (const sr of er) tr[(0, ar.g)(sr)] = 1;
          for (const [sr, Kr] of Object.entries(rr)) {
            if (Lr.has(sr)) continue;
            const rr = vr[sr],
              Cr = void 0 === rr ? 0 : (0, ar.m)(rr);
            for (const Lr of Kr) {
              const rr = (0, ar.g)(Lr);
              tr[rr] = 1, 0 !== rr && (pr[rr] |= Cr)
            }
          }
          return {
            bound: tr,
            actionBits: pr
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      setTyping(rr) {
        rr && !this.typing && (this.typing = !0, this.releaseAll()), this.typing = rr
      }
      emit(rr, Lr, tr, pr, sr) {
        const Kr = ar.d[rr],
          Cr = this.source.now();
        for (const br of this.keyListeners) br(Kr, Lr, tr, pr, sr, Cr)
      }
    }

    function xr(rr) {
      var Lr;
      return null !== (Lr = rr.composedPath()[0]) && void 0 !== Lr ? Lr : rr.target
    }

    function jr(rr, Lr) {
      return rr.push(Lr), () => {
        const tr = rr.indexOf(Lr); - 1 !== tr && rr.splice(tr, 1)
      }
    }
    const gr = "replayInput",
      cr = new Set([...Nr.z, ...Nr.l].filter((rr => "replayViewerOpen" !== rr && "toggleFreeCam" !== rr)));
    let lr = null;

    function fr() {
      var rr;
      return (null !== (rr = sr.e.get("customButtons")) && void 0 !== rr ? rr : []).filter(Sr.h).map((rr => rr.keycode))
    }

    function ur() {
      return null === lr && "0" !== String(yr.h.getItem(gr)) && (lr = new wr({
        isInPlay: () => "inGame" === pr.d.get("gameState") && !(0, br.s)() && !(0, Kr.c)(),
        isTyping: Rr.isTextEntry,
        getBindings: () => ({
          ...Nr.u,
          customButtons: fr(),
          pageKeys: (0, kr.d)()
        }),
        ignoredActions: cr,
        onBindingsChanged: rr => {
          Cr.l.subscribe("customBindingsChanged", rr), sr.e.subscribe("customButtons", rr), sr.e.subscribeReset(rr), (0, kr.e)(rr)
        },
        now: qr.c
      }), lr.listen(window, document)), lr
    }
  },
  42050: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      d: () => br,
      e: () => kr
    });
    const pr = new Map,
      sr = [];

    function Kr() {
      for (const rr of sr) rr()
    }

    function Cr(rr) {
      var Lr;
      return pr.set(rr, (null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : 0) + 1), Kr(), () => {
        const Lr = pr.get(rr) - 1;
        0 === Lr ? pr.delete(rr) : pr.set(rr, Lr), Kr()
      }
    }

    function br() {
      return [...pr.keys()]
    }

    function kr(rr) {
      sr.push(rr)
    }
  },
  7772: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr,
      e: () => Kr,
      i: () => sr,
      l: () => Cr,
      o: () => kr,
      q: () => br
    });
    const pr = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      sr = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      Kr = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Cr = 3;

    function br(rr) {
      return void 0 === rr ? -1 : sr.indexOf(rr)
    }

    function kr(rr, Lr) {
      return br(Lr) > br(rr) ? Lr : rr
    }
  },
  7779: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr,
      g: () => Kr,
      k: () => br,
      m: () => Sr
    });
    const pr = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((rr => `Key${rr}`)), ...Array.from({
        length: 10
      }, ((rr, Lr) => `Digit${Lr}`)), ...Array.from({
        length: 12
      }, ((rr, Lr) => `F${Lr+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((rr, Lr) => `Numpad${Lr}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      sr = new Map(pr.map(((rr, Lr) => [rr, Lr])));

    function Kr(rr) {
      var Lr;
      return null !== (Lr = sr.get(rr)) && void 0 !== Lr ? Lr : 0
    }
    const Cr = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function br(rr) {
      return /^Key[A-Z]$/.test(rr) ? "letter" : /^(Digit|Numpad)\d$/.test(rr) ? "digit" : Cr.has(rr) ? "symbol" : null
    }
    const kr = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function Sr(rr) {
      return 1 << kr.indexOf(rr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);