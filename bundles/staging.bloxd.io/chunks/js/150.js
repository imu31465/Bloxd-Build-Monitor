export const id = 150;
export const ids = [150];
export const modules = {
  40328: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye,
      d: () => ne,
      h: () => Re
    });
    var le = je(2119);
    let Me = !1;
    const ae = [];

    function Re(ee) {
      if (ee !== Me) {
        Me = ee;
        for (const ee of ae) ee()
      }
    }

    function ne(ee) {
      ae.push(ee)
    }

    function Ye() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Me || (0, le.isTextEntry)(ee)
    }
  },
  11066: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      f: () => ae
    });
    var le = je(2354);
    const Me = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      ae = ee => "string" === typeof ee.icon && "" !== ee.icon && "string" === typeof ee.keycode && Me.test(ee.keycode),
      Re = ee => "Space" === ee ? "_" : le.l[ee]
  },
  40200: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      e: () => Re,
      h: () => ne
    });
    let le = !1;
    const Me = [];

    function ae() {
      return le
    }

    function Re(ee) {
      if (le === ee) return !1;
      le = ee;
      for (const Qe of Me) Qe();
      return !0
    }

    function ne(ee) {
      Me.push(ee)
    }
  },
  43984: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    class le {
      constructor(ee) {
        this.events = ee, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ee, Qe) {
        if (null === ee) return this.recent.length = 0, void this.endEpisode(Qe);
        if (this.sampleSum += ee, this.sampleCount++, this.recent.push(ee), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ee), this.episode.sum += ee, this.episode.count++), this.recent.length < 5) return;
        const je = function(ee) {
          let Qe = 0;
          for (const je of ee) Qe += je;
          return Qe / ee.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? je : Math.min(this.minWindowAvg, je), null === this.episode && je < 20 ? (this.episode = {
          startedAtMs: Qe - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * je,
          count: 5
        }, this.events.onEpisodeStarted(je)) : null !== this.episode && je >= 25 && this.endEpisode(Qe)
      }
      endEpisode(ee) {
        if (null === this.episode) return;
        const {
          startedAtMs: Qe,
          minFps: je,
          sum: le,
          count: Me
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Qe,
          durationMs: ee - Qe,
          minFps: ae(je),
          avgFps: ae(le / Me)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: Me(this.minWindowAvg),
          fps_avg_bucket: Me(this.sampleSum / this.sampleCount)
        }
      }
    }

    function Me(ee) {
      return ee < 15 ? "<15" : ee < 30 ? "15-30" : ee < 50 ? "30-50" : "50+"
    }

    function ae(ee) {
      return Math.round(10 * ee) / 10
    }
  },
  43955: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    var le = je(1543);

    function Me(ee) {
      if ("error" === ee.type) {
        const {
          error: Qe,
          filename: je
        } = ee;
        return Qe instanceof Error && (je.startsWith(window.location.origin) || je.startsWith("wasm://"))
      }
      const Qe = ee.reason;
      if (Qe instanceof Error) {
        var je;
        const ee = `${Qe.name}: ${Qe.message}`;
        return !(0, le.v)(null !== (je = Qe.stack) && void 0 !== je ? je : "") && !(0, le.p)(ee) && !(0, le.r)(ee)
      }
      return "string" === typeof Qe && !(0, le.p)(Qe)
    }
  },
  43958: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Te
    });
    var le = je(20),
      Me = je(2407),
      ae = je(40200),
      Re = je(28),
      ne = je(1974),
      Ye = je(43669),
      re = je(40328),
      oe = je(11066),
      Ke = je(2043),
      ie = je(40311),
      Ae = je(2981),
      we = je(43967),
      fe = je(2342),
      Ne = je(42),
      Pe = je(43900),
      me = je(8543),
      pe = je(4930),
      ce = je(2350);
    const ve = [...Object.values(ce.j).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
      Se = {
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
    const he = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class Ge {
      constructor(ee) {
        this.source = ee, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(me.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, ee.onBindingsChanged((() => {
          this.keyTable = null
        })), ee.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(ee) {
        return ge(this.keyListeners, ee)
      }
      onUnboundKey(ee) {
        return this.onKey(((Qe, je, le, Me, ae, Re) => {
          je && Me && !le && ee(Qe, Re)
        }))
      }
      onActions(ee) {
        return ge(this.actionsListeners, ee)
      }
      onPointerLock(ee) {
        return ge(this.pointerLockListeners, ee)
      }
      getActionBits() {
        return this.actionBits
      }
      isPointerLocked() {
        return this.pointerLocked
      }
      isHeld() {
        if (0 !== this.actionBits) return !0;
        const ee = this.source.now();
        for (const [Qe, je] of this.pointersDown) {
          if (ee - je < pe.i) return !0;
          this.pointersDown.delete(Qe)
        }
        return !1
      }
      listen(ee, Qe) {
        this.doc = Qe, this.typingTarget = Qe.activeElement, this.typing = this.source.isTyping(Qe.activeElement), this.pointerLocked = null !== Qe.pointerLockElement;
        const je = {
          capture: !0,
          passive: !0
        };
        ee.addEventListener("keydown", (ee => {
          this.updateTyping(Fe(ee)), ee.isComposing || this.typing || this.keyDown(ee.code, ee.altKey || ee.ctrlKey || ee.metaKey)
        }), je), ee.addEventListener("keyup", (ee => {
          this.typing || ("MetaLeft" === ee.code || "MetaRight" === ee.code ? this.releaseAll() : this.keyUp((0, me.d)(ee.code)))
        }), je);
        const le = ee => {
          if ("pointerdown" === ee.type ? this.pointersDown.set(ee.pointerId, this.source.now()) : "pointerup" === ee.type && this.pointersDown.delete(ee.pointerId), "mouse" === ee.pointerType && ee.isTrusted) {
            const Qe = ("pointerdown" === ee.type || 0 !== this.gameButtons) && this.source.isOnGame(Fe(ee));
            this.setMouseButtons(ee.buttons, ee.altKey || ee.ctrlKey || ee.metaKey, Qe)
          }
        };
        ee.addEventListener("pointerdown", le, je), ee.addEventListener("pointermove", le, je), ee.addEventListener("pointerup", le, je), ee.addEventListener("pointercancel", (ee => {
          this.pointersDown.delete(ee.pointerId)
        }), je), ee.addEventListener("focusin", (ee => {
          this.updateTyping(Fe(ee))
        }), je), ee.addEventListener("focusout", (ee => {
          this.updateTyping(ee.relatedTarget)
        }), je), ee.addEventListener("blur", (Qe => {
          Qe.target === ee && this.releaseAll()
        }), je), Qe.addEventListener("visibilitychange", (() => {
          Qe.hidden && this.releaseAll()
        })), Qe.addEventListener("pointerlockchange", (() => {
          const ee = null !== Qe.pointerLockElement;
          if (ee !== this.pointerLocked) {
            this.pointerLocked = ee;
            const Qe = this.source.now();
            for (const je of this.pointerLockListeners) je(ee, Qe)
          }
        }))
      }
      keyDown(ee, Qe) {
        const je = (0, me.d)(ee);
        if (0 === this.held[je]) {
          const ee = this.source.now();
          this.press(je, Qe, ee) && this.updateActionBits(ee)
        }
      }
      keyUp(ee) {
        const Qe = this.source.now();
        this.release(ee, Qe) && this.updateActionBits(Qe)
      }
      setMouseButtons(ee, Qe, je) {
        const le = ee ^ this.mouseButtons;
        if (0 === le) return;
        const Me = le & ee;
        this.gameButtons = this.gameButtons & ~Me & ee | (je ? Me : 0), this.mouseButtons = ee, this.mouseShortcut = Qe;
        for (const [ae, Re] of he) 0 !== (le & ae) && (0 === (ee & ae) ? this.keyUp((0, me.d)(Re)) : !this.typing && this.source.isInPlay() && this.keyDown(Re, Qe))
      }
      reconcile() {
        const ee = this.playStateChangedAtMs,
          Qe = this.typingTarget;
        if (this.updateTyping(function(ee) {
            return !1 === (null === ee || void 0 === ee ? void 0 : ee.isConnected)
          }(Qe) && null !== this.doc ? this.doc.activeElement : Qe), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const je = Math.max(ee, this.lastRecordMs);
        for (let le = 0; le < this.held.length; le++) {
          const ee = this.held[le] - 1;
          ee >= 0 && 0 === (2 & ee) && (this.held[le] = 1 + (8 | ee))
        }
        for (const [le, Me] of he) {
          const ee = (0, me.d)(Me);
          0 !== (this.gameButtons & le) && 0 === this.held[ee] && this.press(ee, this.mouseShortcut, je)
        }
        this.updateActionBits(je)
      }
      releaseAll() {
        this.pointersDown.clear();
        const ee = this.source.now();
        let Qe = !1;
        for (let je = 0; this.heldCount > 0 && je < this.held.length; je++) Qe = this.release(je, ee) || Qe;
        this.mouseButtons = 0, this.gameButtons = 0, Qe && this.updateActionBits(ee)
      }
      press(ee, Qe, je) {
        const le = this.source.isInPlay(),
          Me = le ? this.getKeyTable() : null,
          ae = null === Me || Qe || 1 === Me.bound[ee],
          Re = null !== Me && 0 !== Me.actionBits[ee];
        return this.held[ee] = 1 + (ae ? 1 : 0) + (le ? 2 : 0) + (Re ? 4 : 0), this.heldCount++, this.emit(ee, !0, ae, le, Re, je), Re
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(ee, Qe) {
        const je = this.held[ee];
        return 0 !== je && (this.held[ee] = 0, this.heldCount--, this.emit(ee, !1, 0 !== (je - 1 & 1), 0 !== (je - 1 & 2), 0 !== (je - 1 & 4), Qe), 0 !== (je - 1 & 10))
      }
      updateActionBits(ee) {
        let Qe = 0;
        if (this.heldCount > 0) {
          const ee = this.getKeyTable().actionBits;
          for (let je = 0; je < this.held.length; je++) {
            const le = this.held[je];
            0 !== le && 0 !== (le - 1 & 10) && (Qe |= ee[je])
          }
        }
        if (Qe !== this.actionBits) {
          this.actionBits = Qe, this.lastRecordMs = Math.max(this.lastRecordMs, ee);
          for (const je of this.actionsListeners) je(Qe, ee)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(ee, Qe) {
          const je = new Uint8Array(me.c.length),
            le = new Uint16Array(me.c.length);
          je[0] = 1;
          for (const Me of ve) je[(0, me.d)(Me)] = 1;
          for (const [Me, ae] of Object.entries(ee)) {
            if (Qe.has(Me)) continue;
            const ee = Se[Me],
              Re = void 0 === ee ? 0 : (0, me.l)(ee);
            for (const Qe of ae) {
              const ee = (0, me.d)(Qe);
              je[ee] = 1, 0 !== ee && (le[ee] |= Re)
            }
          }
          return {
            bound: je,
            actionBits: le
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(ee) {
        this.typingTarget = ee, this.setTyping(this.source.isTyping(ee))
      }
      setTyping(ee) {
        ee && !this.typing ? (this.typing = !0, this.releaseAll()) : !ee && this.typing && this.playStateChanged(), this.typing = ee
      }
      emit(ee, Qe, je, le, Me, ae) {
        const Re = me.c[ee];
        this.lastRecordMs = Math.max(this.lastRecordMs, ae);
        for (const ne of this.keyListeners) ne(Re, Qe, je, le, Me, ae)
      }
    }

    function Fe(ee) {
      var Qe;
      return null !== (Qe = ee.composedPath()[0]) && void 0 !== Qe ? Qe : ee.target
    }

    function ge(ee, Qe) {
      return ee.push(Qe), () => {
        const je = ee.indexOf(Qe); - 1 !== je && ee.splice(je, 1)
      }
    }
    const te = "replayInput",
      Be = new Set([...fe.x, ...fe.j].filter((ee => "replayViewerOpen" !== ee && "toggleFreeCam" !== ee)));
    let ze = null;

    function Le() {
      var ee;
      return (null !== (ee = Me.e.get("customButtons")) && void 0 !== ee ? ee : []).filter(oe.f).map((ee => ee.keycode))
    }

    function Te() {
      return null === ze && "0" !== String(Ne.i.getItem(te)) && (ze = new Ge({
        isInPlay: () => "inGame" === le.d.get("gameState") && !(0, ne.q)() && !(0, ae.d)() && ! function() {
          var ee, Qe;
          return !0 === (null === (ee = (0, Ae.e)()) || void 0 === ee || null === (Qe = ee.client) || void 0 === Qe ? void 0 : Qe.isReplayMode()) || (0, we.c)()
        }(),
        isTyping: re.c,
        getBindings: () => ({
          ...fe.r,
          customButtons: Le(),
          pageKeys: (0, Ye.h)()
        }),
        ignoredActions: Be,
        onBindingsChanged: ee => {
          Re.i.subscribe("customBindingsChanged", ee), Me.e.subscribe("customButtons", ee), Me.e.subscribeReset(ee), (0, Ye.j)(ee)
        },
        onPlayStateChanged: ee => {
          (0, re.d)(ee), (0, ae.h)(ee), (0, ne.G)(ee), Re.i.subscribe("appManagerUpdated|gameState", ee)
        },
        isOnGame: ee => ee instanceof Element && (0, Ke.p)(ee) && !(0, ie.k)(ee),
        now: Pe.c
      }), ze.listen(window, document)), ze
    }
  },
  40311: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      e: () => fe,
      i: () => Me,
      k: () => ne,
      l: () => re,
      m: () => ie
    });
    var le = je(40320);
    const Me = "data-camera-fade",
      ae = "data-catches-game-presses",
      Re = "data-camera-fade-layer";

    function ne(ee) {
      return ee instanceof Element && ee.hasAttribute(ae)
    }
    let Ye = null;

    function re(ee) {
      Ye = ee
    }

    function oe() {
      const ee = document.createElement("div"),
        {
          style: Qe
        } = ee;
      return Qe.position = "absolute", Qe.left = "0", Qe.right = "0", Qe.pointerEvents = "none", ee
    }

    function Ke(ee) {
      const Qe = oe();
      return Qe.style[ee] = "0", Qe.style.height = 100 * le.c + "%", Qe.style.background = "#000000", Qe.style.pointerEvents = "auto", ie(Qe), Qe
    }

    function ie(ee) {
      ee.setAttribute(ae, "");
      const Qe = ["touchstart", "touchmove", "touchend", "touchcancel"];
      ee.addEventListener("mousedown", we), ee.addEventListener("contextmenu", Ae);
      for (const je of Qe) ee.addEventListener(je, Ae);
      return () => {
        ee.removeAttribute(ae), ee.removeEventListener("mousedown", we), ee.removeEventListener("contextmenu", Ae);
        for (const je of Qe) ee.removeEventListener(je, Ae)
      }
    }

    function Ae(ee) {
      ee.preventDefault(), ee.stopPropagation()
    }

    function we(ee) {
      Ae(ee);
      const Qe = document.activeElement;
      Qe instanceof HTMLElement && Qe !== document.body && Qe.blur()
    }
    class fe {
      constructor(ee) {
        this.getContainer = ee, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(ee, Qe) {
        var je;
        if (!this.elements && Qe <= 0) return;
        const {
          fade: le
        } = this.getElements(), Me = null !== (je = Ye) && void 0 !== je ? je : this.getContainer();
        le.parentElement !== Me && Me.appendChild(le);
        const ae = this.markHost(Qe > 0 ? Ye : null, Qe >= 1);
        (ee !== this.colour || Qe !== this.alpha || ae) && (ee !== this.colour && (le.style.background = ee), le.style.opacity = String(Qe), le.style.display = Qe > 0 ? "" : "none", this.fadeKeeperHosts(Qe), this.colour = ee, this.alpha = Qe)
      }
      fadeKeeperHosts(ee) {
        var Qe;
        const je = null === (Qe = this.markedHost) || void 0 === Qe ? void 0 : Qe.parentElement;
        if (je)
          for (const le of je.querySelectorAll("[data-camera-keeper-host]")) le.style.setProperty("--camera-fade-alpha", String(ee))
      }
      setLetterbox(ee, Qe) {
        if (ee === this.letterbox) return;
        if (!this.elements && !ee) return;
        const {
          top: je,
          bottom: le
        } = this.getElements();
        this.letterbox = ee;
        const Me = !Qe || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        je.style.transition = Me, le.style.transition = Me, je.style.transform = ee ? "translateY(0)" : "translateY(-100%)", le.style.transform = ee ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: ee
        } = this;
        ee && (this.markHost(null, !1), ee.fade.remove(), ee.top.remove(), ee.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(ee, Qe) {
        var je;
        const le = ee !== this.markedHost;
        if (!le && Qe === this.markedCovered) return !1;
        var ae, Re;
        le && (null === (ae = this.markedHost) || void 0 === ae || null === (Re = ae.parentElement) || void 0 === Re || Re.removeAttribute(Me));
        return null === ee || void 0 === ee || null === (je = ee.parentElement) || void 0 === je || je.setAttribute(Me, Qe ? "covered" : ""), this.markedHost = ee, this.markedCovered = Qe, le
      }
      getElements() {
        if (this.elements) return this.elements;
        const ee = Ke("top"),
          Qe = Ke("bottom");
        ee.style.transform = "translateY(-100%)", Qe.style.transform = "translateY(100%)";
        const je = oe();
        je.style.top = "0", je.style.bottom = "0", je.style.display = "none", je.setAttribute(Re, "");
        const le = this.getContainer();
        return le.appendChild(ee), le.appendChild(Qe), ee.getBoundingClientRect(), this.elements = {
          fade: je,
          top: ee,
          bottom: Qe
        }, this.elements
      }
    }
  },
  40320: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      e: () => Me,
      g: () => ae
    });
    const le = .12,
      Me = 1 - 2 * le;

    function ae(ee) {
      return Math.abs(ee) > Me
    }
  },
  43669: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      h: () => ne,
      j: () => Ye
    });
    const le = new Map,
      Me = [];

    function ae() {
      for (const ee of Me) ee()
    }

    function Re(ee) {
      var Qe;
      return le.set(ee, (null !== (Qe = le.get(ee)) && void 0 !== Qe ? Qe : 0) + 1), ae(), () => {
        const Qe = le.get(ee) - 1;
        0 === Qe ? le.delete(ee) : le.set(ee, Qe), ae()
      }
    }

    function ne() {
      return [...le.keys()]
    }

    function Ye(ee) {
      Me.push(ee)
    }
  },
  43967: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ie,
      d: () => ne,
      f: () => Ke,
      i: () => re,
      j: () => Re,
      m: () => oe,
      p: () => Ye
    });
    let le = null,
      Me = null,
      ae = null;

    function Re(ee) {
      le = ee
    }

    function ne() {
      return le
    }

    function Ye(ee) {
      Me = ee
    }

    function re() {
      return Me
    }

    function oe(ee) {
      ae = ee
    }

    function Ke() {
      return ae
    }

    function ie() {
      var ee, Qe;
      return !0 === (null === (ee = Me) || void 0 === ee || null === (Qe = ee.currentViewer) || void 0 === Qe ? void 0 : Qe.inPlayback)
    }
  },
  8538: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le,
      e: () => ae,
      i: () => Me,
      k: () => Re,
      m: () => Ye,
      q: () => ne
    });
    const le = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      Me = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      ae = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Re = 3;

    function ne(ee) {
      return void 0 === ee ? -1 : Me.indexOf(ee)
    }

    function Ye(ee, Qe) {
      return ne(Qe) > ne(ee) ? Qe : ee
    }
  },
  8543: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      d: () => ae,
      h: () => ne,
      l: () => re
    });
    const le = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ee => `Key${ee}`)), ...Array.from({
        length: 10
      }, ((ee, Qe) => `Digit${Qe}`)), ...Array.from({
        length: 12
      }, ((ee, Qe) => `F${Qe+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ee, Qe) => `Numpad${Qe}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      Me = new Map(le.map(((ee, Qe) => [ee, Qe])));

    function ae(ee) {
      var Qe;
      return null !== (Qe = Me.get(ee)) && void 0 !== Qe ? Qe : 0
    }
    const Re = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function ne(ee) {
      return /^Key[A-Z]$/.test(ee) ? "letter" : /^(Digit|Numpad)\d$/.test(ee) ? "digit" : Re.has(ee) ? "symbol" : null
    }
    const Ye = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function re(ee) {
      return 1 << Ye.indexOf(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);