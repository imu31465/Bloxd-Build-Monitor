export const id = 148;
export const ids = [148];
export const modules = {
  39471: (II, JI, iI) => {
    iI.d(JI, {
      e: () => LI,
      h: () => XI,
      j: () => wI,
      m: () => uI,
      p: () => kI,
      t: () => DI
    });
    var pI = iI(66),
      rI = iI(1683),
      mI = iI(12);
    let EI = !1;
    const gI = new rI.b;

    function wI() {
      const [II, JI] = (0, pI.useState)(EI);
      return (0, pI.useEffect)((() => (JI(EI), gI.add(JI))), []), II
    }
    const MI = 800;

    function uI(II) {
      return qI(II + MI)
    }
    const xI = 600;

    function kI(II) {
      return qI(II + xI)
    }
    let eI = 0,
      PI = 0;

    function DI(II) {
      (0, pI.useEffect)((() => {
        if (II) return HI(eI + 1, PI), () => {
          HI(eI - 1, PI)
        }
      }), [II])
    }

    function LI(II) {
      (0, pI.useEffect)((() => {
        if (II) return mI.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          mI.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [II])
    }

    function XI(II) {
      (0, pI.useEffect)((() => {
        if (II) return HI(eI, PI + 1), () => {
          HI(eI, PI - 1)
        }
      }), [II])
    }

    function HI(II, JI) {
      eI = II, PI = JI, mI.d.set({
        isUiHiddenByPostMatch: II > 0
      });
      const iI = II + JI > 0;
      iI !== EI && (EI = iI, gI.forEach((II => {
        II(iI)
      })))
    }

    function qI(II) {
      const [JI, iI] = (0, pI.useState)(null);
      return (0, pI.useEffect)((() => {
        const JI = II - performance.now();
        if (JI <= 0) return void iI(II);
        const pI = window.setTimeout((() => {
          iI(II)
        }), JI);
        return () => {
          window.clearTimeout(pI)
        }
      }), [II]), JI === II || performance.now() >= II
    }
  },
  39444: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    var pI = iI(39451);

    function rI() {
      return (0, pI.f)("Leave current game and play recording?")
    }
  },
  39464: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      d: () => gI,
      h: () => EI
    });
    var pI = iI(1857),
      rI = iI(12644);
    const mI = "Failed to load recording";

    function EI(II, JI, iI) {
      var mI;
      console.error(JI), pI.NotificationProvider.showAlertPopup({
        title: II,
        subtitle: null !== (mI = (0, rI.m)(JI)) && void 0 !== mI ? mI : iI,
        confirmText: "OK"
      })
    }

    function gI(II) {
      EI(mI, II, rI.b.cantOpen.text)
    }
  },
  39438: (II, JI, iI) => {
    iI.d(JI, {
      e: () => kI,
      i: () => xI,
      j: () => eI
    });
    var pI = iI(66),
      rI = iI(2679),
      mI = iI(39440),
      EI = iI(468);
    const gI = "Someone";
    class wI {
      constructor(II, JI) {
        this.found = II, this.scope = JI, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = II.me, this.myTeam = null === II.me ? void 0 : II.teams.get(II.me), this.subject = II.ownRecording || "me" === JI ? II.me : null
      }
      shows(II) {
        const {
          me: JI,
          myTeam: iI
        } = this, pI = "me" === this.scope;
        switch (II.kind) {
          case "kill":
            return !pI || II.killer === JI || II.victim === JI;
          case "death":
            return !pI || II.victim === JI;
          case "bed":
            return !pI || II.breaker === JI || II.team === iI;
          case "feed":
            return !pI || II.actor === JI || II.targetId === JI;
          case "armour":
            return !pI && !this.found.ownRecording || II.player === JI;
          case "upgrade":
            return !pI && !this.found.ownRecording || II.team === iI
        }
      }
      marker(II) {
        const {
          subject: JI
        } = this, iI = null === JI ? void 0 : this.myTeam;
        switch (II.kind) {
          case "kill": {
            const iI = II.streak > 0 ? ` \xb7 ${II.streak} kill streak` : "",
              pI = `${II.finalKill?"Final kill: ":""}${this.name(II.killer)} eliminated ${this.name(II.victim,"you")}${iI}`;
            if (II.victim === JI) return {
              Tx: II.Tx,
              icon: "skull",
              tone: "bad",
              label: pI
            };
            const rI = II.finalKill ? "star" : II.streak > 0 ? "fire" : "swords";
            return {
              Tx: II.Tx,
              icon: rI,
              tone: II.killer === JI ? "good" : "neutral",
              label: pI
            }
          }
          case "death":
            return {
              Tx: II.Tx, icon: "skull", tone: II.victim === JI ? "bad" : "neutral", label: `${this.name(II.victim)} died`
            };
          case "bed": {
            var pI;
            const rI = null === II.breaker ? null !== (pI = II.breakerName) && void 0 !== pI ? pI : "Something" : this.name(II.breaker),
              mI = II.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,EI.K)(II.team)} bed`,
              gI = II.team === iI ? "bad" : II.breaker === JI && null !== JI ? "good" : "neutral";
            return {
              Tx: II.Tx,
              icon: "hammer",
              tone: gI,
              label: `${rI} broke ${mI}`
            }
          }
          case "feed": {
            const JI = null === II.targetId ? II.targetName : this.name(II.targetId, "you"),
              iI = null === JI ? "" : ` \u2192 ${JI}`,
              pI = "" === II.withItem ? "" : ` (${II.withItem})`;
            return {
              Tx: II.Tx,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(II.actor)}${iI}${pI}`
            }
          }
          case "armour":
            return {
              Tx: II.Tx, icon: "shield", tone: II.player === JI ? "good" : "neutral", label: `${this.name(II.player)} got ${II.material} armour`
            };
          case "upgrade": {
            const JI = II.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,EI.K)(II.team)} team`;
            return {
              Tx: II.Tx,
              icon: "angles-up",
              tone: II.team === iI ? "good" : "neutral",
              label: `${JI} upgraded armour to ${II.tier}`
            }
          }
        }
      }
      name(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return II === this.me && this.found.ownRecording ? JI : this.found.names.get(II) || gI
      }
    }
    var MI = iI(1683);
    const uI = new class {
      constructor(II, JI, iI) {
        this.scan = II, this.replayId = JI, this.playbackMark = iI, this.listeners = new MI.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(II, JI) {
        var iI, pI;
        const rI = ++this.opens;
        this.opening.add(rI), this.crop = null;
        const mI = this.startScan(II, rI);
        try {
          await JI()
        } catch (MI) {
          var EI;
          throw this.opening.delete(rI), null === (EI = this.scanning.get(rI)) || void 0 === EI || EI.abort(), this.showSettled(), MI
        }
        this.opening.delete(rI);
        const gI = this.replayId(),
          wI = this.playbackMark();
        null !== gI && rI > (null !== (iI = null === (pI = this.settled) || void 0 === pI ? void 0 : pI.open) && void 0 !== iI ? iI : this.shownOpen) && (this.settled = {
          open: rI,
          replayId: gI,
          scan: mI,
          openedMark: wI
        }), this.showSettled()
      }
      noteCrop(II, JI, iI) {
        var pI;
        const rI = (null === (pI = this.shown) || void 0 === pI ? void 0 : pI.replayId) === II ? this.shown : null;
        this.crop = rI && {
          fromId: II,
          scan: rI.scan,
          crops: [...rI.crops, {
            start: JI,
            end: iI
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(II) {
        const {
          crop: JI
        } = this;
        null !== JI && null !== II && II !== JI.fromId && (this.crop = null, this.show(II, JI.scan, JI.crops, null))
      }
      momentsFor(II) {
        return null !== this.shown && this.shown.replayId === II ? this.shown.moments : null
      }
      scopeFor(II) {
        return null !== this.shown && this.shown.replayId === II ? this.shown.scan.scope : null
      }
      openedMarkFor(II) {
        return null !== this.shown && this.shown.replayId === II ? this.shown.openedMark : null
      }
      chooseScope(II, JI) {
        var iI;
        (null === (iI = this.shown) || void 0 === iI ? void 0 : iI.replayId) === II && (this.shown.scan.scope = JI, this.changed())
      }
      subscribe(II) {
        return this.listeners.add(II)
      }
      startScan(II, JI) {
        const iI = {
            found: null,
            scope: null
          },
          pI = new AbortController;
        return this.scanning.set(JI, pI), this.scan(II, pI.signal).then((II => {
          var JI;
          iI.found = II, (null === (JI = this.shown) || void 0 === JI ? void 0 : JI.scan) === iI && this.show(this.shown.replayId, iI, this.shown.crops, this.shown.openedMark)
        }), (II => {
          console.error(II)
        })).finally((() => {
          this.scanning.delete(JI)
        })), iI
      }
      showSettled() {
        const {
          settled: II
        } = this;
        if (null !== II && ![...this.opening].some((JI => JI > II.open)) && (this.settled = null, this.replayId() === II.replayId)) {
          for (const [JI, iI] of this.scanning) JI < II.open && iI.abort();
          this.shownOpen = II.open, this.show(II.replayId, II.scan, [], II.openedMark)
        }
      }
      show(II, JI, iI, pI) {
        const rI = JI.found && iI.reduce(((II, JI) => function(II, JI, iI) {
          const pI = II.moments.filter((II => II.Tx >= JI && II.Tx <= iI)).map((II => ({
            ...II,
            Tx: II.Tx - JI
          })));
          return {
            ...II,
            moments: pI
          }
        }(II, JI.start, JI.end)), JI.found);
        this.shown = {
          replayId: II,
          scan: JI,
          crops: iI,
          moments: rI,
          openedMark: pI
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((II => {
          II()
        }))
      }
    }((async function(II, JI) {
      var pI;
      if (II.byteLength > (null !== (pI = (0, mI.e)().maxBytes) && void 0 !== pI ? pI : 1 / 0)) return null;
      const rI = II.slice(),
        EI = await iI.e(307).then((() => iI(46250)));
      if (JI.aborted) return null;
      const gI = new EI.default;
      return new Promise(((II, iI) => {
        JI.addEventListener("abort", (() => {
          gI.terminate(), II(null)
        })), gI.onmessage = JI => {
          gI.terminate(), II(JI.data)
        }, gI.onerror = II => {
          gI.terminate(), iI(new Error(`Reading the replay's moments failed: ${II.message}`))
        }, gI.postMessage(rI, [rI.buffer])
      }))
    }), (() => {
      var II, JI;
      return null !== (II = null === (JI = rI.gameBridge.latest("replay")) || void 0 === JI ? void 0 : JI.id) && void 0 !== II ? II : null
    }), (() => {
      var II, JI;
      return null !== (II = null === (JI = rI.gameBridge.latest("replayEdits")) || void 0 === JI ? void 0 : JI.playbackMark) && void 0 !== II ? II : null
    }));

    function xI(II, JI) {
      return uI.open(II, (() => (0, mI.e)().open(II, JI)))
    }

    function kI(II, JI, iI) {
      uI.noteCrop(II, JI, iI)
    }

    function eI(II) {
      const [, JI] = (0, pI.useReducer)((II => II + 1), 0);
      (0, pI.useEffect)((() => (JI(), uI.subscribe(JI))), []), (0, pI.useEffect)((() => {
        uI.noteReplayId(II)
      }), [II]);
      const iI = uI.momentsFor(II),
        rI = uI.openedMarkFor(II),
        mI = uI.scopeFor(II),
        EI = null === iI || null === iI.me ? "all" : null !== mI && void 0 !== mI ? mI : iI.ownRecording ? "me" : "all",
        MI = (0, pI.useMemo)((() => null === iI ? [] : function(II, JI) {
          const iI = new wI(II, null === II.me ? "all" : JI);
          return II.moments.filter((II => iI.shows(II))).map((II => iI.marker(II)))
        }(iI, EI)), [iI, EI]),
        xI = (0, pI.useCallback)((JI => {
          null !== II && uI.chooseScope(II, JI)
        }), [II]);
      return (0, pI.useMemo)((() => {
        if (null === iI || 0 === iI.moments.length) return null;
        const II = null === iI.me ? null : iI.ownRecording ? "Me" : iI.names.get(iI.me) || gI,
          JI = iI.ownRecording ? null : rI;
        return {
          markers: MI,
          followed: II,
          scope: EI,
          onScopeChange: xI,
          gameMark: JI
        }
      }), [iI, MI, xI, rI, EI])
    }
  },
  39422: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI
    });
    var pI = iI(2734),
      rI = iI(6684);

    function mI() {
      const II = (0, rI.l)(),
        JI = (0, pI.l)("replay", (II => null !== II));
      return II || JI
    }
  },
  39431: (II, JI, iI) => {
    iI.d(JI, {
      d: () => PI,
      h: () => DI,
      i: () => LI
    });
    var pI = iI(2679),
      rI = iI(2706),
      mI = iI(12637),
      EI = iI(12644),
      gI = iI(6684),
      wI = iI(39438),
      MI = iI(39444),
      uI = iI(39455),
      xI = iI(2228);
    let kI = !1;
    const eI = new Set;

    function PI(II) {
      return eI.has(II)
    }
    async function DI(II) {
      await qI(await (0, mI.e)(II))
    }
    async function LI(II, JI) {
      if (!kI && XI(II)) {
        kI = !0;
        try {
          if (!await (0, MI.d)() || !XI(II)) return;
          const pI = await (0, mI.e)(II).catch((JI => {
            var iI;
            JI instanceof Error && JI.message === EI.b.matchNotKept.text && (eI.add(II), (null === (iI = rI.d.values.matchReplay) || void 0 === iI ? void 0 : iI.key) === II && rI.d.apply({
              matchReplay: null
            }));
            throw JI
          }));
          if (!XI(II)) return;
          (0, xI.e)();
          const {
            pathname: gI,
            search: wI
          } = window.location;
          gI.startsWith("/play/") && (0, uI.g)(gI + wI);
          try {
            await qI({
              bytes: pI.bytes,
              source: {
                ...pI.source,
                followEntityId: JI
              }
            })
          } catch (iI) {
            throw HI() && (0, uI.g)("/"), iI
          }
        } finally {
          kI = !1
        }
      }
    }

    function XI(II) {
      var JI;
      return (null === (JI = rI.d.values.matchReplay) || void 0 === JI ? void 0 : JI.key) === II && HI() && !(0, gI.g)()
    }

    function HI() {
      const {
        websocketUrl: II,
        replay: JI
      } = pI.gameBridge.latest("connectedGame");
      return null !== II && !JI
    }
    async function qI(II) {
      (0, gI.k)(!0), await (0, wI.i)(II.bytes, II.source), pI.gameBridge.send("setReplayPlaying", !0)
    }
  },
  7969: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1908),
      EI = iI(2021),
      gI = iI(5288),
      wI = iI(870),
      MI = iI(5222),
      uI = iI(6590),
      xI = iI(1453);

    function kI(II) {
      let {
        game: JI
      } = II;
      const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        pI = (0, MI.e)(JI, iI),
        kI = (0, gI.c)(pI),
        eI = void 0 !== kI.blurhash;
      return (0, xI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
          loaderType: "Secondary"
        }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
          className: rI()("SchematicImage", uI.g, {
            SchematicImageFadeIn: kI.fadeIn && !eI
          }),
          style: (0, uI.e)(kI),
          children: (0, xI.jsx)(uI.d, {
            image: kI
          })
        }), kI.failed && (0, xI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xI.jsx)(mI.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39038: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI
    });
    var pI = iI(7082),
      rI = iI(7064);

    function mI(II) {
      let {
        children: JI,
        showing: iI,
        globallyUniqueKey: mI,
        alwaysMountChildren: EI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: wI = !1
      } = II;
      return (0, rI.e)(!0, iI, mI, wI), (0, pI.b)(gI, iI), iI || EI ? JI : null
    }
  },
  12637: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      g: () => PI,
      j: () => eI,
      n: () => kI
    });
    const pI = {
      reason: "matchNotKept"
    };
    const rI = "replays/m/",
      mI = "A-Za-z0-9_",
      EI = new RegExp(`^${rI.replace(/\//g,"\\/")}\\d{8}\\/[${mI}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var gI = iI(765),
      wI = iI(2066),
      MI = iI(121),
      uI = iI(1488),
      xI = iI(12644);

    function kI() {
      const II = MI.currentUrl.getSearchParam(MI.MATCH_REPLAY_PARAM);
      return null === II ? null : (MI.currentUrl.removeSearchParam(MI.MATCH_REPLAY_PARAM), function(II) {
        return "string" === typeof II && EI.test(II)
      }(II) ? II : null)
    }

    function eI() {
      return MI.currentUrl.getSearchParam(MI.MATCH_REPLAY_PARAM)
    }

    function PI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI();
      if (null === JI) return II;
      const iI = new URL(II, window.location.origin);
      return iI.searchParams.set(MI.MATCH_REPLAY_PARAM, JI), iI.pathname + iI.search + iI.hash
    }
    async function DI(II) {
      (0, xI.i)(xI.b.matchDownloading);
      try {
        return {
          bytes: await wI.e.getMatchReplay(await uI.userContextManager.getCurrentUserContext(), II),
          source: {
            fileName: II.slice(II.lastIndexOf("/") + 1)
          }
        }
      } catch (iI) {
        const II = iI instanceof gI.b && 435 === iI.httpCode && ("object" === typeof(JI = iI.responseBody) && null !== JI && JI.reason === pI.reason) ? xI.b.matchNotKept : xI.b.matchDownloadFailed;
        throw new Error(II.text, {
          cause: iI
        })
      } finally {
        (0, xI.f)(xI.b.matchDownloading)
      }
      var JI
    }
  },
  12451: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI
    });
    var pI = iI(12),
      rI = iI(3044),
      mI = iI(1857),
      EI = iI(1928),
      gI = iI(6744);
    const wI = async () => {
      if ((0, EI.l)()) {
        if (!0 !== await mI.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== pI.d.get("gameState")) return
      }
      const II = await (0, gI.c)();
      "stay" !== II && "inGame" === pI.d.get("gameState") && ("save" === II && (0, gI.i)(), (0, rI.e)())
    }
  },
  39455: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      d: () => mI,
      g: () => rI
    });
    let pI = "/";

    function rI(II) {
      pI = II
    }

    function mI() {
      return pI
    }
    let EI = !1;
    async function gI(II, JI) {
      if (!EI) {
        EI = !0;
        try {
          const [{
            reloadBloxd: pI
          }, {
            NotificationProvider: rI
          }] = await Promise.all([Promise.resolve().then((() => iI(2421))), Promise.resolve().then((() => iI(1857)))]);
          if (!II || !0 === await rI.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void pI(JI)
        } catch (pI) {
          console.error("Leaving the replay failed", pI)
        }
        EI = !1
      }
    }
  },
  39451: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      f: () => EI
    });
    var pI = iI(2679),
      rI = iI(1857);
    async function mI(II) {
      return !0 === await rI.NotificationProvider.showPromptPopup({
        title: II,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function EI(II) {
      return null === pI.gameBridge.latest("connectedGame").websocketUrl || mI(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);