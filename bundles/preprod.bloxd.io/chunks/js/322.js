export const id = 322;
export const ids = [322];
export const modules = {
  44871: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk
    });
    var Xk = Ck(1964),
      Sk = Ck(852);

    function Tk() {
      return Date.now() - performance.now()
    }
    class wk {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = Tk(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, Sk.f)(), this.webView = "undefined" !== typeof navigator && (0, Xk.i)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = kk => {
          for (const ek of kk) this.viewChanges.push([ek.time, ek.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const kk = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, kk - this.lastTimerMs), this.lastTimerMs = kk
        }, this.onBlur = () => {
          this.focused = !1, this.blurred = !0
        }, this.onFocus = () => {
          this.focused = !0
        }, this.onLifecycle = () => {
          this.resumed = !0
        }
      }
      watch() {
        if (!this.watching && (this.watching = !0, this.focused = document.hasFocus(), window.addEventListener("blur", this.onBlur), window.addEventListener("focus", this.onFocus), document.addEventListener("freeze", this.onLifecycle), document.addEventListener("resume", this.onLifecycle), "undefined" !== typeof IntersectionObserver)) {
          const kk = document.createElement("div");
          kk.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", kk.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(kk), this.viewSentinel = kk, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(kk)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Sk = kk ? this.rafs - 1 : this.rafs;
        return function(kk) {
          let ek = 0 === kk.rafs ? "raf:none" : "raf:some";
          return ek += kk.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", kk.held > 0 && (ek += " pace:held"), kk.heldRunMs > 1e4 && (ek += " pace:stalled"), kk.blurred && (ek += " blur"), kk.resumed && (ek += " resumed"), kk.embedded && (ek += " embedded"), kk.offscreen && (ek += " offscreen"), kk.clockGainMs > 2e3 && (ek += " clockjump"), kk.webView && (ek += " wv"), kk.linkRead && (ek += " links:read"), kk.joinEarly && (ek += " join:early"), ek
        }({
          clockGainMs: Tk() - this.startClockOffsetMs,
          rafs: Sk,
          longestTimerGapMs: this.seenTimers(ek).longestGapMs,
          held: this.held,
          heldRunMs: this.held > 0 && this.heldAtRaf === Sk ? performance.now() - this.heldRunStartMs : 0,
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(ek),
          webView: this.webView,
          linkRead: Ck >= this.startMs && Ck <= ek,
          joinEarly: Xk
        })
      }
      seenTimers(kk) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, kk - this.lastTimerMs)
        }
      }
      seen(kk) {
        return {
          spanMs: Math.max(kk - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(kk)
        }
      }
      restart(kk) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = kk, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.startMs = kk, this.startClockOffsetMs = Tk(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var kk, ek;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (kk = this.viewObserver) || void 0 === kk || kk.disconnect(), this.viewObserver = null, null === (ek = this.viewSentinel) || void 0 === ek || ek.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(kk) {
        let ek = !0;
        for (const [Ck, Xk] of this.viewChanges)
          if (Ck <= this.startMs + 1e3) ek = Xk;
          else if (Ck <= kk - 1e3 && !Xk) return !0;
        return !ek
      }
    }
  },
  42797: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      g: () => ik,
      j: () => Vk,
      m: () => Gk,
      q: () => Ak
    });
    var Xk = Ck(438),
      Sk = Ck(2504),
      Tk = Ck(8612);
    class wk {
      constructor(kk, ek) {
        this.width = kk, this.capacity = ek, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(kk * ek)
      }
      push(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ck = this.data,
          Xk = this.next * this.width;
        for (let Sk = 0; Sk < this.width; Sk++) Ck[Xk + Sk] = kk[ek + Sk];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Ck = [],
          Xk = (this.next - this.size + this.capacity) % this.capacity;
        for (let Sk = 0; Sk < this.size; Sk++) {
          const Tk = (Xk + Sk) % this.capacity * this.width;
          this.data[Tk + kk] >= ek && Ck.push(Array.from(this.data.subarray(Tk, Tk + this.width)))
        }
        return Ck
      }
      lines() {
        return this.rows().map((kk => kk.join(",")))
      }
    }
    const ik = 16,
      Gk = {
        idle: 0,
        od: 1,
        vI: 2,
        mI: 3,
        xK: 4
      },
      Vk = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Yk = {
        lockGained: 1,
        lockLost: 2,
        lockError: 3,
        visible: 4,
        hidden: 5,
        focus: 6,
        blur: 7,
        jsClient: 8,
        wasmClient: 9,
        droppedCopies: 10,
        stepsLost: 11,
        cameraSetsLost: 12
      },
      dk = 12e3,
      uk = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Kk = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Qk = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Jk = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Pk = ["nowMs", "change", "count"];

    function xk(kk) {
      return "js" === kk ? Yk.jsClient : Yk.wasmClient
    }
    class ck {
      constructor() {
        this.steps = new wk(ik, dk), this.events = new wk(Kk.length, dk), this.frames = new wk(Qk.length, dk), this.cameraSets = new wk(Tk.B, 256), this.changes = new wk(Pk.length, 256)
      }
    }
    const Ak = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Kk.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(kk, ek) {
        this.startedClient = kk, this.startedAtMs = performance.now(), null !== this.rings ? this.change(xk(kk)) : ek && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Yk.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ck, null !== this.startedClient && this.changeAt(this.startedAtMs, xk(this.startedClient), 1))
      }
      step(kk, ek) {
        var Ck;
        kk[ek + 6] !== Gk.xK && (null === (Ck = this.rings) || void 0 === Ck || Ck.steps.push(kk, ek))
      }
      cameraSet(kk, ek) {
        var Ck;
        null === (Ck = this.rings) || void 0 === Ck || Ck.cameraSets.push(kk, ek)
      }
      mouseMove(kk, ek) {
        const Ck = this.rings;
        if (null === Ck) return;
        const Xk = this.sample;
        Xk[0] = kk.timeStamp, Xk[1] = performance.now(), Xk[2] = kk.movementX, Xk[3] = kk.movementY, Xk[4] = ek ? 1 : 0, Ck.events.push(Xk)
      }
      frame(kk, ek, Ck, Xk) {
        const Sk = this.rings;
        if (null === Sk || Xk === Vk.none) return;
        const Tk = this.sample;
        Tk[0] = performance.now(), Tk[1] = kk, Tk[2] = ek, Tk[3] = Ck, Tk[4] = Xk, Sk.frames.push(Tk)
      }
      change(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), kk, ek)
      }
      changeAt(kk, ek, Ck) {
        const Xk = this.rings;
        if (null === Xk) return;
        const Sk = this.sample;
        Sk[0] = kk, Sk[1] = ek, Sk[2] = Ck, Xk.changes.push(Sk)
      }
      dumpText() {
        var kk, ek;
        const Ck = this.rings;
        return [`look records (${this.startedClient}): ${uk.join(",")}`, ...null !== (kk = null === Ck || void 0 === Ck ? void 0 : Ck.steps.lines()) && void 0 !== kk ? kk : [], `mousemove events: ${Kk.join(",")}`, ...null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.events.lines()) && void 0 !== ek ? ek : []].join("\n")
      }
      toJson(kk, ek) {
        var Ck;
        const Sk = kk - 6e4,
          Tk = this.rings,
          wk = function(kk, ek) {
            var Ck;
            let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Tk = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.rows(Xk, Sk)) && void 0 !== Ck ? Ck : [];
            return {
              columns: ek,
              fromMs: 0 === Tk.length ? null : Tk[0][Xk],
              rows: Tk
            }
          };
        return {
          version: Xk.b,
          client: null !== (Ck = this.startedClient) && void 0 !== Ck ? Ck : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: kk,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          uK: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ek,
          outcomes: Gk,
          frameKinds: Vk,
          changes: Yk,
          lookSteps: wk(null === Tk || void 0 === Tk ? void 0 : Tk.steps, uk),
          mouseMoves: wk(null === Tk || void 0 === Tk ? void 0 : Tk.events, Kk, 1),
          frames: wk(null === Tk || void 0 === Tk ? void 0 : Tk.frames, Qk),
          cameraSets: wk(null === Tk || void 0 === Tk ? void 0 : Tk.cameraSets, Jk),
          pageChanges: wk(null === Tk || void 0 === Tk ? void 0 : Tk.changes, Pk)
        }
      }
      save(kk) {
        const ek = JSON.stringify(this.toJson(performance.now(), kk));
        (0, Sk.c)(new Blob([ek], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44913: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      g: () => Tk
    });
    let Xk = Number.NEGATIVE_INFINITY;

    function Sk() {
      Xk = performance.now()
    }

    function Tk(kk, ek) {
      return ek - Xk <= kk
    }
  },
  44867: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk
    });
    const Xk = {
      stop: () => Xk,
      fade: () => Xk,
      rate: () => Xk,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Xk,
      setPannerAttr: () => Xk,
      setPosition: () => Xk,
      setMuffle: () => Xk
    }
  },
  44816: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Kk
    });
    var Xk = Ck(2792),
      Sk = Ck(8602),
      Tk = Ck(42602),
      wk = Ck(44703),
      ik = Ck(44638);
    const Gk = {
      states: {
        health: !0,
        aura: !0,
        hotbar: !0,
        heldItemAim: !0,
        crouching: !0,
        flight: !0,
        gliderBoostFuel: !0,
        crosshairTarget: !0,
        inventory: !0,
        crafting: !0,
        stationItems: !0,
        itemInfo: !0,
        creativeVisibility: !0,
        fullInventory: !0,
        replay: !0,
        replayEdits: !0,
        replayRecorder: !0,
        replayVideoExporting: !0,
        players: !0,
        lobbyLeaderboardRows: !0,
        freeCamera: !0
      },
      events: {
        hotbarSlotRequested: !0,
        hotbarScrolled: !0,
        numberKeyPressed: !0,
        shotDamageToShow: !0,
        chatReceived: !0,
        chatRemoved: !0,
        chestToggled: !0,
        chestRefreshed: !0,
        inventorySynced: !0,
        inventoryDropRequested: !0,
        enchantingTableOpened: !0,
        localEffectUpdated: !0,
        kill: !0,
        replayUiActionRequested: !0,
        replayViewerRequested: !0,
        cosmeticsUpdated: !0,
        boardEditRequested: !0,
        ironChestOpenRequested: !0
      },
      commands: {
        clickCodeBlock: !0,
        selectHotbarSlot: !0,
        setCrosshairInteractPrompt: !0,
        sendChatMessage: !0,
        removeInventoryItem: !0,
        swapInventorySlots: !0,
        moveInventoryItem: !0,
        quickMoveInventoryItem: !0,
        setInventoryOpen: !0,
        closeChest: !0,
        focusCrafting: !0,
        craftRecipe: !0,
        salvageItem: !0,
        enchantItem: !0,
        changeIronChestPasskey: !0,
        openIronChest: !0,
        completeTask: !0,
        setServerCookie: !0,
        achievementRequest: !0,
        answerUiRequest: !0,
        requestLeaderboard: !0,
        chooseRewardedAd: !0,
        answerCreatorPurchase: !0,
        ignorePlayer: !0,
        reportPlayer: !0,
        reportWorldCodeChat: !0,
        requestDiscordReportKey: !0,
        reportLobbyOrGame: !0,
        updateMyCosmetic: !0,
        holdEmoteWheel: !0,
        writeOnBoard: !0,
        writeBook: !0,
        writeNameTag: !0,
        setCustomLobbyBlock: !0,
        sendCodeCollab: !0,
        replayAction: !0,
        setReplayPlaying: !0,
        seekReplay: !0,
        setReplayCameraMode: !0,
        syncReplayCameraMode: !0,
        setReplayCameraKeyframe: !0,
        moveReplayCameraKeyframe: !0,
        deleteReplayCameraKeyframes: !0,
        setReplayPlaybackMark: !0,
        playReplayFromStart: !0,
        cropReplay: !0,
        holdReplayForShaderPackFailure: !0,
        exportReplayVideo: !0,
        toggleRecording: !0,
        saveClip: !0,
        setRecorderPrefs: !0,
        setReplayViewerOpen: !0,
        recordFlyingMiddleText: !0,
        dragReplayCamera: !0,
        moveReplayFreecam: !0,
        holdReplayFreecamVertical: !0,
        setShopOpen: !0,
        buyShopItem: !0,
        saveBedwarsQuickBuy: !0,
        setLobbyPromoShown: !0,
        setFreeCameraMovesFly: !0,
        setBlockHighlight: !0,
        lobbyManage: !0
      },
      queries: {
        enchantingOffer: !0,
        worldCodeAiChunk: !0,
        worldCodeAiGameState: !0
      },
      lookups: {
        momentumFrac: !0,
        localPos: !0,
        targetedBlockPos: !0,
        blockAtViewPoint: !0,
        screenPos: !0,
        codeBlockClickable: !0,
        blocksStandingOn: !0,
        dropAhead: !0,
        replayCamera: !0,
        leaveGameReloadsPage: !0,
        freeCameraPos: !0
      }
    };

    function Vk(kk) {
      const ek = {
        ...wk.d[kk]
      };
      for (const Ck of Object.keys(Gk[kk])) delete ek[Ck];
      return ek
    }

    function Yk() {
      var kk, ek;
      return null === (kk = null === (ek = (0, Tk.f)()) || void 0 === ek ? void 0 : ek.localPlayerAlive()) || void 0 === kk || kk
    }

    function dk() {
      var kk, ek;
      return null !== (kk = null === (ek = (0, Tk.f)()) || void 0 === ek ? void 0 : ek.localDeaths()) && void 0 !== kk ? kk : null
    }
    const uk = {
        current: Yk,
        watch: kk => {
          let ek = Yk(),
            Ck = dk();
          return (0, Sk.w)((() => {
            const Xk = Yk(),
              Sk = dk(),
              Tk = null !== Sk && null !== Ck && Sk !== Ck;
            Ck = Sk, Tk ? (ek || kk(!0), kk(!1), Xk && kk(!0), ek = Xk) : Xk !== ek && (ek = Xk, kk(Xk))
          }))
        }
      },
      Kk = {
        states: {
          ...Vk("states"),
          localPlayerAlive: uk
        },
        events: {
          ...Vk("events"),
          localPlayerAliveSet: {
            watch: uk.watch
          }
        },
        commands: {
          ...Vk("commands"),
          respawn: () => {
            var kk;
            null === (kk = (0, Tk.f)()) || void 0 === kk || kk.respawn()
          },
          playEmote: kk => {
            var ek;
            null === (ek = (0, Tk.f)()) || void 0 === ek || ek.send(ik.c.PlayEmote, (0, ik.G)({
              QG: kk
            }))
          },
          applyTemporaryThirdPerson: kk => {
            var ek;
            let {
              durationMs: Ck
            } = kk;
            null === (ek = (0, Tk.f)()) || void 0 === ek || ek.thirdPersonFor(Ck)
          },
          bindCustomButtonKeys: kk => {
            var ek;
            null === (ek = (0, Tk.f)()) || void 0 === ek || ek.bindCustomButtonKeys(kk)
          },
          pressCustomButton: kk => {
            let {
              id: ek,
              down: Ck
            } = kk;
            const Sk = (0, Tk.f)();
            !0 === (null === Sk || void 0 === Sk ? void 0 : Sk.pressCustomButton(ek, Ck)) && Ck && Sk.predictSpectatorSwitch(ek, Xk.c.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: kk => {
            const ek = (0, ik.P)({
                BY: kk
              }),
              Ck = () => {
                const kk = (0, Tk.f)();
                return !(null !== kk && void 0 !== kk && kk.isSessionLive) || kk.send(ik.c.StopSleeping, ek)
              };
            if (!Ck()) {
              const kk = (0, Sk.w)((() => {
                Ck() && kk()
              }))
            }
          },
          setCameraZoom: kk => {
            var ek;
            null === (ek = (0, Tk.f)()) || void 0 === ek || ek.setCameraZoom(kk)
          }
        },
        queries: Vk("queries"),
        lookups: {
          ...Vk("lookups"),
          cameraZoom: () => {
            var kk, ek;
            return null !== (kk = null === (ek = (0, Tk.f)()) || void 0 === ek ? void 0 : ek.cameraZoom()) && void 0 !== kk ? kk : 0
          }
        }
      }
  },
  44917: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      c: () => Vk,
      e: () => Gk
    });
    var Xk = Ck(8612),
      Sk = Ck(4728),
      Tk = Ck(8398);
    let wk = !1,
      ik = !1;

    function Gk(kk) {
      wk = !0;
      try {
        kk()
      } finally {
        wk = !1
      }
    }

    function Vk(kk, ek) {
      if (wk) return !1;
      switch (kk) {
        case Xk.sb.MouseDown:
        case Xk.sb.MouseUp:
        case Xk.sb.TouchStart:
        case Xk.sb.TouchEnd:
        case Xk.sb.TouchCancel:
        case Xk.sb.TouchButton:
          return !0;
        case Xk.sb.KeyDown:
        case Xk.sb.KeyUp:
          return 0 === (ek & Sk.c.Repeat) && !(0, Tk.f)(document.activeElement);
        default:
          return !1
      }
    }

    function Yk(kk) {
      ik || (ik = !0, queueMicrotask((() => {
        ik = !1, kk()
      })))
    }
  },
  45052: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk
    });
    const Xk = 2e3
  },
  45056: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      d: () => Tk,
      e: () => Sk
    });
    let Xk = null;

    function Sk(kk) {
      Xk = kk
    }

    function Tk(kk) {
      Xk === kk && (Xk = null)
    }

    function wk() {
      var kk;
      null === (kk = Xk) || void 0 === kk || kk()
    }
  },
  44880: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      if (!Object.prototype.hasOwnProperty.call(kk, ek)) throw new TypeError("attempted to use private field on non-instance");
      return kk
    }
    Ck.d(ek, {
      d: () => Xk
    })
  },
  44883: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk
    });
    var Xk = 0;

    function Sk(kk) {
      return "__private_" + Xk++ + "_" + kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);