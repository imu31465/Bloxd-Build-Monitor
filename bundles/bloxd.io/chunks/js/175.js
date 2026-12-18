export const id = 175;
export const ids = [175];
export const modules = {
  38618: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => le,
      g: () => Re,
      i: () => Qe,
      j: () => te,
      m: () => xe,
      p: () => Ye
    });
    var Me = Ne(2398);
    let qe = !1;
    const ye = [];

    function Ye(ee) {
      if (ee !== qe) {
        qe = ee;
        for (const ee of ye) ee()
      }
    }

    function te(ee) {
      ye.push(ee)
    }

    function le() {
      return qe
    }
    const se = [];

    function Qe() {
      for (const ee of se) ee()
    }

    function xe(ee) {
      se.push(ee)
    }

    function Re() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return qe || (0, Me.isTextEntry)(ee)
    }
  },
  12741: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => ye
    });
    var Me = Ne(2624);
    const qe = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      ye = ee => "string" === typeof ee.icon && "" !== ee.icon && "string" === typeof ee.keycode && qe.test(ee.keycode),
      Ye = ee => "Space" === ee ? "_" : Me.i[ee]
  },
  41778: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      d: () => Ye,
      h: () => te
    });
    let Me = !1;
    const qe = [];

    function ye() {
      return Me
    }

    function Ye(ee) {
      if (Me === ee) return !1;
      Me = ee;
      for (const Pe of qe) Pe();
      return !0
    }

    function te(ee) {
      qe.push(ee)
    }
  },
  42516: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me
    });
    class Me {
      constructor(ee) {
        this.events = ee, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
      }
      addSample(ee, Pe) {
        if (null === ee) return this.recent.length = 0, void this.endEpisode(Pe);
        if (this.sampleSum += ee, this.sampleCount++, this.recent.push(ee), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ee), this.episode.sum += ee, this.episode.count++), this.recent.length < 5) return;
        const Ne = function(ee) {
          let Pe = 0;
          for (const Ne of ee) Pe += Ne;
          return Pe / ee.length
        }(this.recent);
        this.minWindowAvg = null === this.minWindowAvg ? Ne : Math.min(this.minWindowAvg, Ne), null === this.episode && Ne < 20 ? (this.episode = {
          startedAtMs: Pe - 5e3,
          minFps: Math.min(...this.recent),
          sum: 5 * Ne,
          count: 5
        }, this.events.onEpisodeStarted(Ne)) : null !== this.episode && Ne >= 25 && this.endEpisode(Pe)
      }
      endEpisode(ee) {
        if (null === this.episode) return;
        const {
          startedAtMs: Pe,
          minFps: Ne,
          sum: Me,
          count: qe
        } = this.episode;
        this.episode = null, this.events.onEpisodeEnded({
          startedAtMs: Pe,
          durationMs: ee - Pe,
          minFps: ye(Ne),
          avgFps: ye(Me / qe)
        })
      }
      getTags() {
        return null === this.minWindowAvg ? null : {
          fps_min_bucket: qe(this.minWindowAvg),
          fps_avg_bucket: qe(this.sampleSum / this.sampleCount)
        }
      }
    }

    function qe(ee) {
      return ee < 15 ? "<15" : ee < 30 ? "15-30" : ee < 50 ? "30-50" : "50+"
    }

    function ye(ee) {
      return Math.round(10 * ee) / 10
    }
  },
  42491: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    var Me = Ne(1708);

    function qe(ee) {
      if ("error" === ee.type) {
        const {
          error: Pe,
          filename: Ne
        } = ee;
        return Pe instanceof Error && (Ne.startsWith(window.location.origin) || Ne.startsWith("wasm://"))
      }
      const Pe = ee.reason;
      if (Pe instanceof Error) {
        var Ne;
        const ee = `${Pe.name}: ${Pe.message}`;
        return !(0, Me.q)(null !== (Ne = Pe.stack) && void 0 !== Ne ? Ne : "") && !(0, Me.m)(ee) && !(0, Me.o)(ee)
      }
      return "string" === typeof Pe && !(0, Me.m)(Pe)
    }
  },
  42493: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ve
    });
    var Me = Ne(23),
      qe = Ne(2676),
      ye = Ne(41778),
      Ye = Ne(29),
      te = Ne(2197),
      le = Ne(42497),
      se = Ne(38618),
      Qe = Ne(12741),
      xe = Ne(2315),
      Re = Ne(41855),
      Le = Ne(3377),
      me = Ne(42504),
      he = Ne(2617),
      ue = Ne(37),
      He = Ne(42429),
      Xe = Ne(9647),
      de = Ne(5695),
      Ve = Ne(55);
    const Fe = [...Object.values(Ve.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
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
    const Ze = [
      [1, "Mouse1"],
      [4, "Mouse2"],
      [2, "Mouse3"],
      [8, "Mouse4"],
      [16, "Mouse5"]
    ];
    class je {
      constructor(ee) {
        this.source = ee, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(Xe.e.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = 0, this.mouseShortcut = !1, this.gameButtons = 0, this.doc = null, this.playStateChangedAtMs = null, this.lastRecordMs = -1 / 0, this.pointersDown = new Map, this.keyTable = null, ee.onBindingsChanged((() => {
          this.keyTable = null
        })), ee.onPlayStateChanged((() => {
          this.playStateChanged()
        }))
      }
      onKey(ee) {
        return ze(this.keyListeners, ee)
      }
      onUnboundKey(ee) {
        return this.onKey(((Pe, Ne, Me, qe, ye, Ye) => {
          Ne && qe && !Me && ee(Pe, Ye)
        }))
      }
      onActions(ee) {
        return ze(this.actionsListeners, ee)
      }
      onPointerLock(ee) {
        return ze(this.pointerLockListeners, ee)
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
        for (const [Pe, Ne] of this.pointersDown) {
          if (ee - Ne < de.k) return !0;
          this.pointersDown.delete(Pe)
        }
        return !1
      }
      listen(ee, Pe) {
        this.doc = Pe, this.typingTarget = Pe.activeElement, this.typing = this.source.isTyping(Pe.activeElement), this.pointerLocked = null !== Pe.pointerLockElement;
        const Ne = {
          capture: !0,
          passive: !0
        };
        ee.addEventListener("keydown", (ee => {
          this.updateTyping(Ke(ee)), ee.isComposing || this.typing || this.keyDown(ee.code, ee.altKey || ee.ctrlKey || ee.metaKey)
        }), Ne), ee.addEventListener("keyup", (ee => {
          this.typing || ("MetaLeft" === ee.code || "MetaRight" === ee.code ? this.releaseAll() : this.keyUp((0, Xe.f)(ee.code)))
        }), Ne);
        const Me = ee => {
          if ("pointerdown" === ee.type ? this.pointersDown.set(ee.pointerId, this.source.now()) : "pointerup" === ee.type && this.pointersDown.delete(ee.pointerId), "mouse" === ee.pointerType && ee.isTrusted) {
            const Pe = ("pointerdown" === ee.type || 0 !== this.gameButtons) && this.source.isOnGame(Ke(ee));
            this.setMouseButtons(ee.buttons, ee.altKey || ee.ctrlKey || ee.metaKey, Pe)
          }
        };
        ee.addEventListener("pointerdown", Me, Ne), ee.addEventListener("pointermove", Me, Ne), ee.addEventListener("pointerup", Me, Ne), ee.addEventListener("pointercancel", (ee => {
          this.pointersDown.delete(ee.pointerId)
        }), Ne), ee.addEventListener("focusin", (ee => {
          this.updateTyping(Ke(ee))
        }), Ne), ee.addEventListener("focusout", (ee => {
          this.updateTyping(ee.relatedTarget)
        }), Ne), ee.addEventListener("blur", (Pe => {
          Pe.target === ee && this.releaseAll()
        }), Ne), Pe.addEventListener("visibilitychange", (() => {
          Pe.hidden && this.releaseAll()
        })), Pe.addEventListener("pointerlockchange", (() => {
          const ee = null !== Pe.pointerLockElement;
          if (ee !== this.pointerLocked) {
            this.pointerLocked = ee;
            const Pe = this.source.now();
            for (const Ne of this.pointerLockListeners) Ne(ee, Pe)
          }
        }))
      }
      keyDown(ee, Pe) {
        const Ne = (0, Xe.f)(ee);
        if (0 === this.held[Ne]) {
          const ee = this.source.now();
          this.press(Ne, Pe, ee) && this.updateActionBits(ee)
        }
      }
      keyUp(ee) {
        const Pe = this.source.now();
        this.release(ee, Pe) && this.updateActionBits(Pe)
      }
      setMouseButtons(ee, Pe, Ne) {
        const Me = ee ^ this.mouseButtons;
        if (0 === Me) return;
        const qe = Me & ee;
        this.gameButtons = this.gameButtons & ~qe & ee | (Ne ? qe : 0), this.mouseButtons = ee, this.mouseShortcut = Pe;
        for (const [ye, Ye] of Ze) 0 !== (Me & ye) && (0 === (ee & ye) ? this.keyUp((0, Xe.f)(Ye)) : !this.typing && this.source.isInPlay() && this.keyDown(Ye, Pe))
      }
      reconcile() {
        const ee = this.playStateChangedAtMs,
          Pe = this.typingTarget;
        if (this.updateTyping(function(ee) {
            return !1 === (null === ee || void 0 === ee ? void 0 : ee.isConnected)
          }(Pe) && null !== this.doc ? this.doc.activeElement : Pe), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
        const Ne = Math.max(ee, this.lastRecordMs);
        for (let Me = 0; Me < this.held.length; Me++) {
          const ee = this.held[Me] - 1;
          ee >= 0 && 0 === (2 & ee) && (this.held[Me] = 1 + (8 | ee))
        }
        for (const [Me, qe] of Ze) {
          const ee = (0, Xe.f)(qe);
          0 !== (this.gameButtons & Me) && 0 === this.held[ee] && this.press(ee, this.mouseShortcut, Ne)
        }
        this.updateActionBits(Ne)
      }
      releaseAll() {
        this.pointersDown.clear();
        const ee = this.source.now();
        let Pe = !1;
        for (let Ne = 0; this.heldCount > 0 && Ne < this.held.length; Ne++) Pe = this.release(Ne, ee) || Pe;
        this.mouseButtons = 0, this.gameButtons = 0, Pe && this.updateActionBits(ee)
      }
      press(ee, Pe, Ne) {
        const Me = this.source.isInPlay(),
          qe = Me ? this.getKeyTable() : null,
          ye = null === qe || Pe || 1 === qe.bound[ee],
          Ye = null !== qe && 0 !== qe.actionBits[ee];
        return this.held[ee] = 1 + (ye ? 1 : 0) + (Me ? 2 : 0) + (Ye ? 4 : 0), this.heldCount++, this.emit(ee, !0, ye, Me, Ye, Ne), Ye
      }
      playStateChanged() {
        null === this.playStateChangedAtMs && setTimeout((() => {
          this.reconcile()
        }), 0), this.playStateChangedAtMs = this.source.now()
      }
      release(ee, Pe) {
        const Ne = this.held[ee];
        return 0 !== Ne && (this.held[ee] = 0, this.heldCount--, this.emit(ee, !1, 0 !== (Ne - 1 & 1), 0 !== (Ne - 1 & 2), 0 !== (Ne - 1 & 4), Pe), 0 !== (Ne - 1 & 10))
      }
      updateActionBits(ee) {
        let Pe = 0;
        if (this.heldCount > 0) {
          const ee = this.getKeyTable().actionBits;
          for (let Ne = 0; Ne < this.held.length; Ne++) {
            const Me = this.held[Ne];
            0 !== Me && 0 !== (Me - 1 & 10) && (Pe |= ee[Ne])
          }
        }
        if (Pe !== this.actionBits) {
          this.actionBits = Pe, this.lastRecordMs = Math.max(this.lastRecordMs, ee);
          for (const Ne of this.actionsListeners) Ne(Pe, ee)
        }
      }
      getKeyTable() {
        return this.keyTable ??= function(ee, Pe) {
          const Ne = new Uint8Array(Xe.e.length),
            Me = new Uint16Array(Xe.e.length);
          Ne[0] = 1;
          for (const qe of Fe) Ne[(0, Xe.f)(qe)] = 1;
          for (const [qe, ye] of Object.entries(ee)) {
            if (Pe.has(qe)) continue;
            const ee = Se[qe],
              Ye = void 0 === ee ? 0 : (0, Xe.l)(ee);
            for (const Pe of ye) {
              const ee = (0, Xe.f)(Pe);
              Ne[ee] = 1, 0 !== ee && (Me[ee] |= Ye)
            }
          }
          return {
            bound: Ne,
            actionBits: Me
          }
        }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
      }
      updateTyping(ee) {
        this.typingTarget = ee, this.setTyping(this.source.isTyping(ee))
      }
      setTyping(ee) {
        ee && !this.typing ? (this.typing = !0, this.releaseAll()) : !ee && this.typing && this.playStateChanged(), this.typing = ee
      }
      emit(ee, Pe, Ne, Me, qe, ye) {
        const Ye = Xe.e[ee];
        this.lastRecordMs = Math.max(this.lastRecordMs, ye);
        for (const te of this.keyListeners) te(Ye, Pe, Ne, Me, qe, ye)
      }
    }

    function Ke(ee) {
      var Pe;
      return null !== (Pe = ee.composedPath()[0]) && void 0 !== Pe ? Pe : ee.target
    }

    function ze(ee, Pe) {
      return ee.push(Pe), () => {
        const Ne = ee.indexOf(Pe); - 1 !== Ne && ee.splice(Ne, 1)
      }
    }
    const We = "replayInput",
      ke = new Set([...he.M, ...he.o].filter((ee => "replayViewerOpen" !== ee && "toggleFreeCam" !== ee)));
    let De = null;

    function Je() {
      var ee;
      return (null !== (ee = qe.b.get("customButtons")) && void 0 !== ee ? ee : []).filter(Qe.g).map((ee => ee.keycode))
    }

    function ve() {
      return null === De && "0" !== String(ue.k.getItem(We)) && (De = new je({
        isInPlay: () => "inGame" === Me.d.get("gameState") && !(0, te.r)() && !(0, ye.c)() && ! function() {
          var ee, Pe;
          return !0 === (null === (ee = (0, Le.d)()) || void 0 === ee || null === (Pe = ee.client) || void 0 === Pe ? void 0 : Pe.isReplayMode()) || (0, me.d)()
        }(),
        isTyping: se.g,
        getBindings: () => ({
          ...he.D,
          customButtons: Je(),
          pageKeys: (0, le.g)()
        }),
        ignoredActions: ke,
        onBindingsChanged: ee => {
          Ye.l.subscribe("customBindingsChanged", ee), qe.b.subscribe("customButtons", ee), qe.b.subscribeReset(ee), (0, le.k)(ee)
        },
        onPlayStateChanged: ee => {
          (0, se.j)(ee), (0, ye.h)(ee), (0, te.E)(ee), Ye.l.subscribe("appManagerUpdated|gameState", ee)
        },
        isOnGame: ee => ee instanceof Element && (0, xe.m)(ee) && !(0, Re.k)(ee),
        now: He.b
      }), De.listen(window, document)), De
    }
  },
  41855: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      f: () => he,
      h: () => qe,
      k: () => te,
      n: () => se,
      o: () => Re
    });
    var Me = Ne(41863);
    const qe = "data-camera-fade",
      ye = "data-catches-game-presses",
      Ye = "data-camera-fade-layer";

    function te(ee) {
      return ee instanceof Element && ee.hasAttribute(ye)
    }
    let le = null;

    function se(ee) {
      le = ee
    }

    function Qe() {
      const ee = document.createElement("div"),
        {
          style: Pe
        } = ee;
      return Pe.position = "absolute", Pe.left = "0", Pe.right = "0", Pe.pointerEvents = "none", ee
    }

    function xe(ee) {
      const Pe = Qe();
      return Pe.style[ee] = "0", Pe.style.height = 100 * Me.c + "%", Pe.style.background = "#000000", Pe.style.pointerEvents = "auto", Re(Pe), Pe
    }

    function Re(ee) {
      ee.setAttribute(ye, "");
      const Pe = ["touchstart", "touchmove", "touchend", "touchcancel"];
      ee.addEventListener("mousedown", me), ee.addEventListener("contextmenu", Le);
      for (const Ne of Pe) ee.addEventListener(Ne, Le);
      return () => {
        ee.removeAttribute(ye), ee.removeEventListener("mousedown", me), ee.removeEventListener("contextmenu", Le);
        for (const Ne of Pe) ee.removeEventListener(Ne, Le)
      }
    }

    function Le(ee) {
      ee.preventDefault(), ee.stopPropagation()
    }

    function me(ee) {
      Le(ee);
      const Pe = document.activeElement;
      Pe instanceof HTMLElement && Pe !== document.body && Pe.blur()
    }
    class he {
      constructor(ee) {
        this.getContainer = ee, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
      }
      setFade(ee, Pe) {
        var Ne;
        if (!this.elements && Pe <= 0) return;
        const {
          fade: Me
        } = this.getElements(), qe = null !== (Ne = le) && void 0 !== Ne ? Ne : this.getContainer();
        Me.parentElement !== qe && qe.appendChild(Me);
        const ye = this.markHost(Pe > 0 ? le : null, Pe >= 1);
        (ee !== this.colour || Pe !== this.alpha || ye) && (ee !== this.colour && (Me.style.background = ee), Me.style.opacity = String(Pe), Me.style.display = Pe > 0 ? "" : "none", this.fadeKeeperHosts(Pe), this.colour = ee, this.alpha = Pe)
      }
      fadeKeeperHosts(ee) {
        var Pe;
        const Ne = null === (Pe = this.markedHost) || void 0 === Pe ? void 0 : Pe.parentElement;
        if (Ne)
          for (const Me of Ne.querySelectorAll("[data-camera-keeper-host]")) Me.style.setProperty("--camera-fade-alpha", String(ee))
      }
      setLetterbox(ee, Pe) {
        if (ee === this.letterbox) return;
        if (!this.elements && !ee) return;
        const {
          top: Ne,
          bottom: Me
        } = this.getElements();
        this.letterbox = ee;
        const qe = !Pe || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
        Ne.style.transition = qe, Me.style.transition = qe, Ne.style.transform = ee ? "translateY(0)" : "translateY(-100%)", Me.style.transform = ee ? "translateY(0)" : "translateY(100%)"
      }
      clear() {
        const {
          elements: ee
        } = this;
        ee && (this.markHost(null, !1), ee.fade.remove(), ee.top.remove(), ee.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
      }
      markHost(ee, Pe) {
        var Ne;
        const Me = ee !== this.markedHost;
        if (!Me && Pe === this.markedCovered) return !1;
        var ye, Ye;
        Me && (null === (ye = this.markedHost) || void 0 === ye || null === (Ye = ye.parentElement) || void 0 === Ye || Ye.removeAttribute(qe));
        return null === ee || void 0 === ee || null === (Ne = ee.parentElement) || void 0 === Ne || Ne.setAttribute(qe, Pe ? "covered" : ""), this.markedHost = ee, this.markedCovered = Pe, Me
      }
      getElements() {
        if (this.elements) return this.elements;
        const ee = xe("top"),
          Pe = xe("bottom");
        ee.style.transform = "translateY(-100%)", Pe.style.transform = "translateY(100%)";
        const Ne = Qe();
        Ne.style.top = "0", Ne.style.bottom = "0", Ne.style.display = "none", Ne.setAttribute(Ye, "");
        const Me = this.getContainer();
        return Me.appendChild(ee), Me.appendChild(Pe), ee.getBoundingClientRect(), this.elements = {
          fade: Ne,
          top: ee,
          bottom: Pe
        }, this.elements
      }
    }
  },
  41863: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me,
      d: () => qe
    });
    const Me = .12,
      qe = 1 - 2 * Me
  },
  42497: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => te,
      k: () => le
    });
    const Me = new Map,
      qe = [];

    function ye() {
      for (const ee of qe) ee()
    }

    function Ye(ee) {
      var Pe;
      return Me.set(ee, (null !== (Pe = Me.get(ee)) && void 0 !== Pe ? Pe : 0) + 1), ye(), () => {
        const Pe = Me.get(ee) - 1;
        0 === Pe ? Me.delete(ee) : Me.set(ee, Pe), ye()
      }
    }

    function te() {
      return [...Me.keys()]
    }

    function le(ee) {
      qe.push(ee)
    }
  },
  42504: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => he,
      e: () => ue,
      i: () => He,
      m: () => Qe,
      o: () => me,
      p: () => Re,
      q: () => se,
      r: () => Le,
      v: () => xe
    });
    var Me = Ne(41098);
    const qe = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let ye = null,
      Ye = null,
      te = null,
      le = qe;

    function se(ee) {
      ye = ee
    }

    function Qe() {
      return ye
    }

    function xe(ee) {
      Ye = ee, le = null === ee ? qe : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe
    }

    function Re() {
      return Ye
    }

    function Le(ee) {
      te = ee
    }

    function me() {
      return te
    }

    function he() {
      var ee, Pe;
      return !0 === (null === (ee = Ye) || void 0 === ee || null === (Pe = ee.currentViewer) || void 0 === Pe ? void 0 : Pe.inPlayback)
    }

    function ue(ee, Pe, Ne) {
      let qe = "off";
      return !0 === (null === ee || void 0 === ee ? void 0 : ee.recording) ? qe = "rec" : Pe ? qe = "busy" : !0 === (null === ee || void 0 === ee ? void 0 : ee.clipping) && (qe = "clip"), "off" === qe && 0 === Ne ? null : {
        recState: qe,
        recorderMiB: Math.round(Ne / Me.d)
      }
    }

    function He() {
      var ee, Pe;
      return ue(null !== (ee = null === (Pe = Ye) || void 0 === Pe ? void 0 : Pe.recorder.current) && void 0 !== ee ? ee : null, le.busy(), le.memoryBytes())
    }
  },
  41098: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      d: () => qe,
      f: () => ye
    });
    const Me = 1024,
      qe = 1024 * Me;

    function ye(ee) {
      return (ee / qe).toFixed(1)
    }
  },
  9641: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me,
      g: () => ye,
      j: () => qe,
      k: () => Ye,
      n: () => le,
      p: () => te
    });
    const Me = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
      qe = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
      ye = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
      Ye = 3;

    function te(ee) {
      return void 0 === ee ? -1 : qe.indexOf(ee)
    }

    function le(ee, Pe) {
      return te(Pe) > te(ee) ? Pe : ee
    }
  },
  9647: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      f: () => ye,
      h: () => te,
      l: () => se
    });
    const Me = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ee => `Key${ee}`)), ...Array.from({
        length: 10
      }, ((ee, Pe) => `Digit${Pe}`)), ...Array.from({
        length: 12
      }, ((ee, Pe) => `F${Pe+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", ...Array.from({
        length: 10
      }, ((ee, Pe) => `Numpad${Pe}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
      qe = new Map(Me.map(((ee, Pe) => [ee, Pe])));

    function ye(ee) {
      var Pe;
      return null !== (Pe = qe.get(ee)) && void 0 !== Pe ? Pe : 0
    }
    const Ye = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);

    function te(ee) {
      return /^Key[A-Z]$/.test(ee) ? "letter" : /^(Digit|Numpad)\d$/.test(ee) ? "digit" : Ye.has(ee) ? "symbol" : null
    }
    const le = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];

    function se(ee) {
      return 1 << le.indexOf(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);