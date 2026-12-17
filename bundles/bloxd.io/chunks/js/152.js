export const id = 152;
export const ids = [152];
export const modules = {
  39640: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => aU,
      f: () => zU,
      g: () => TU,
      i: () => qU,
      l: () => AU,
      o: () => WU
    });
    var nU = eU(70),
      FU = eU(1670),
      OU = eU(15);
    let pU = !1;
    const KU = new FU.e;

    function TU() {
      const [UU, jU] = (0, nU.useState)(pU);
      return (0, nU.useEffect)((() => (jU(pU), KU.add(jU))), []), UU
    }
    const wU = 800;

    function qU(UU) {
      return tU(UU + wU)
    }
    const uU = 600;

    function AU(UU) {
      return tU(UU + uU)
    }
    let lU = 0,
      JU = 0;

    function WU(UU) {
      (0, nU.useEffect)((() => {
        if (UU) return fU(lU + 1, JU), () => {
          fU(lU - 1, JU)
        }
      }), [UU])
    }

    function aU(UU) {
      (0, nU.useEffect)((() => {
        if (UU) return OU.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          OU.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [UU])
    }

    function zU(UU) {
      (0, nU.useEffect)((() => {
        if (UU) return fU(lU, JU + 1), () => {
          fU(lU, JU - 1)
        }
      }), [UU])
    }

    function fU(UU, jU) {
      lU = UU, JU = jU, OU.e.set({
        isUiHiddenByPostMatch: UU > 0
      });
      const eU = UU + jU > 0;
      eU !== pU && (pU = eU, KU.forEach((UU => {
        UU(eU)
      })))
    }

    function tU(UU) {
      const [jU, eU] = (0, nU.useState)(null);
      return (0, nU.useEffect)((() => {
        const jU = UU - performance.now();
        if (jU <= 0) return void eU(UU);
        const nU = window.setTimeout((() => {
          eU(UU)
        }), jU);
        return () => {
          window.clearTimeout(nU)
        }
      }), [UU]), jU === UU || performance.now() >= UU
    }
  },
  39621: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(39628);

    function FU() {
      return (0, nU.h)("Leave current game and play recording?")
    }
  },
  39637: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      d: () => KU,
      e: () => pU
    });
    var nU = eU(1853),
      FU = eU(13204);
    const OU = "Failed to load recording";

    function pU(UU, jU, eU) {
      var OU;
      console.error(jU), nU.NotificationProvider.showAlertPopup({
        title: UU,
        subtitle: null !== (OU = (0, FU.h)(jU)) && void 0 !== OU ? OU : eU,
        confirmText: "OK"
      })
    }

    function KU(UU) {
      pU(OU, UU, FU.c.cantOpen.text)
    }
  },
  39606: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU,
      g: () => uU,
      k: () => lU
    });
    var nU = eU(70),
      FU = eU(2690),
      OU = eU(39615),
      pU = eU(474);
    const KU = "Someone";
    class TU {
      constructor(UU, jU) {
        this.found = UU, this.scope = jU, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = UU.me, this.myTeam = null === UU.me ? void 0 : UU.teams.get(UU.me), this.subject = UU.ownRecording || "me" === jU ? UU.me : null
      }
      shows(UU) {
        const {
          me: jU,
          myTeam: eU
        } = this, nU = "me" === this.scope;
        switch (UU.kind) {
          case "kill":
            return !nU || UU.killer === jU || UU.victim === jU;
          case "death":
            return !nU || UU.victim === jU;
          case "bed":
            return !nU || UU.breaker === jU || UU.team === eU;
          case "feed":
            return !nU || UU.actor === jU || UU.targetId === jU;
          case "armour":
            return !nU && !this.found.ownRecording || UU.player === jU;
          case "upgrade":
            return !nU && !this.found.ownRecording || UU.team === eU
        }
      }
      marker(UU) {
        const {
          subject: jU
        } = this, eU = null === jU ? void 0 : this.myTeam;
        switch (UU.kind) {
          case "kill": {
            const eU = UU.streak > 0 ? ` \xb7 ${UU.streak} kill streak` : "",
              nU = `${UU.finalKill?"Final kill: ":""}${this.name(UU.killer)} eliminated ${this.name(UU.victim,"you")}${eU}`;
            if (UU.victim === jU) return {
              yu: UU.yu,
              icon: "skull",
              tone: "bad",
              label: nU
            };
            const FU = UU.finalKill ? "star" : UU.streak > 0 ? "fire" : "swords";
            return {
              yu: UU.yu,
              icon: FU,
              tone: UU.killer === jU ? "good" : "neutral",
              label: nU
            }
          }
          case "death":
            return {
              yu: UU.yu, icon: "skull", tone: UU.victim === jU ? "bad" : "neutral", label: `${this.name(UU.victim)} died`
            };
          case "bed": {
            var nU;
            const FU = null === UU.breaker ? null !== (nU = UU.breakerName) && void 0 !== nU ? nU : "Something" : this.name(UU.breaker),
              OU = UU.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,pU.K)(UU.team)} bed`,
              KU = UU.team === eU ? "bad" : UU.breaker === jU && null !== jU ? "good" : "neutral";
            return {
              yu: UU.yu,
              icon: "hammer",
              tone: KU,
              label: `${FU} broke ${OU}`
            }
          }
          case "feed": {
            const jU = null === UU.targetId ? UU.targetName : this.name(UU.targetId, "you"),
              eU = null === jU ? "" : ` \u2192 ${jU}`,
              nU = "" === UU.withItem ? "" : ` (${UU.withItem})`;
            return {
              yu: UU.yu,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(UU.actor)}${eU}${nU}`
            }
          }
          case "armour":
            return {
              yu: UU.yu, icon: "shield", tone: UU.player === jU ? "good" : "neutral", label: `${this.name(UU.player)} got ${UU.material} armour`
            };
          case "upgrade": {
            const jU = UU.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,pU.K)(UU.team)} team`;
            return {
              yu: UU.yu,
              icon: "angles-up",
              tone: UU.team === eU ? "good" : "neutral",
              label: `${jU} upgraded armour to ${UU.tier}`
            }
          }
        }
      }
      name(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return UU === this.me && this.found.ownRecording ? jU : this.found.names.get(UU) || KU
      }
    }
    var wU = eU(1670);
    const qU = new class {
      constructor(UU, jU, eU) {
        this.scan = UU, this.replayId = jU, this.playbackMark = eU, this.listeners = new wU.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(UU, jU) {
        var eU, nU;
        const FU = ++this.opens;
        this.opening.add(FU), this.crop = null;
        const OU = this.startScan(UU, FU);
        try {
          await jU()
        } catch (wU) {
          var pU;
          throw this.opening.delete(FU), null === (pU = this.scanning.get(FU)) || void 0 === pU || pU.abort(), this.showSettled(), wU
        }
        this.opening.delete(FU);
        const KU = this.replayId(),
          TU = this.playbackMark();
        null !== KU && FU > (null !== (eU = null === (nU = this.settled) || void 0 === nU ? void 0 : nU.open) && void 0 !== eU ? eU : this.shownOpen) && (this.settled = {
          open: FU,
          replayId: KU,
          scan: OU,
          openedMark: TU
        }), this.showSettled()
      }
      noteCrop(UU, jU, eU) {
        var nU;
        const FU = (null === (nU = this.shown) || void 0 === nU ? void 0 : nU.replayId) === UU ? this.shown : null;
        this.crop = FU && {
          fromId: UU,
          scan: FU.scan,
          crops: [...FU.crops, {
            start: jU,
            end: eU
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(UU) {
        const {
          crop: jU
        } = this;
        null !== jU && null !== UU && UU !== jU.fromId && (this.crop = null, this.show(UU, jU.scan, jU.crops, null))
      }
      momentsFor(UU) {
        return null !== this.shown && this.shown.replayId === UU ? this.shown.moments : null
      }
      scopeFor(UU) {
        return null !== this.shown && this.shown.replayId === UU ? this.shown.scan.scope : null
      }
      openedMarkFor(UU) {
        return null !== this.shown && this.shown.replayId === UU ? this.shown.openedMark : null
      }
      chooseScope(UU, jU) {
        var eU;
        (null === (eU = this.shown) || void 0 === eU ? void 0 : eU.replayId) === UU && (this.shown.scan.scope = jU, this.changed())
      }
      subscribe(UU) {
        return this.listeners.add(UU)
      }
      startScan(UU, jU) {
        const eU = {
            found: null,
            scope: null
          },
          nU = new AbortController;
        return this.scanning.set(jU, nU), this.scan(UU, nU.signal).then((UU => {
          var jU;
          eU.found = UU, (null === (jU = this.shown) || void 0 === jU ? void 0 : jU.scan) === eU && this.show(this.shown.replayId, eU, this.shown.crops, this.shown.openedMark)
        }), (UU => {
          console.error(UU)
        })).finally((() => {
          this.scanning.delete(jU)
        })), eU
      }
      showSettled() {
        const {
          settled: UU
        } = this;
        if (null !== UU && ![...this.opening].some((jU => jU > UU.open)) && (this.settled = null, this.replayId() === UU.replayId)) {
          for (const [jU, eU] of this.scanning) jU < UU.open && eU.abort();
          this.shownOpen = UU.open, this.show(UU.replayId, UU.scan, [], UU.openedMark)
        }
      }
      show(UU, jU, eU, nU) {
        const FU = jU.found && eU.reduce(((UU, jU) => function(UU, jU, eU) {
          const nU = UU.moments.filter((UU => UU.yu >= jU && UU.yu <= eU)).map((UU => ({
            ...UU,
            yu: UU.yu - jU
          })));
          return {
            ...UU,
            moments: nU
          }
        }(UU, jU.start, jU.end)), jU.found);
        this.shown = {
          replayId: UU,
          scan: jU,
          crops: eU,
          moments: FU,
          openedMark: nU
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((UU => {
          UU()
        }))
      }
    }((async function(UU, jU) {
      var nU;
      if (UU.byteLength > (null !== (nU = (0, OU.d)().maxBytes) && void 0 !== nU ? nU : 1 / 0)) return null;
      const FU = UU.slice(),
        pU = await eU.e(311).then((() => eU(46047)));
      if (jU.aborted) return null;
      const KU = new pU.default;
      return new Promise(((UU, eU) => {
        jU.addEventListener("abort", (() => {
          KU.terminate(), UU(null)
        })), KU.onmessage = jU => {
          KU.terminate(), UU(jU.data)
        }, KU.onerror = UU => {
          KU.terminate(), eU(new Error(`Reading the replay's moments failed: ${UU.message}`))
        }, KU.postMessage(FU, [FU.buffer])
      }))
    }), (() => {
      var UU, jU;
      return null !== (UU = null === (jU = FU.gameBridge.latest("replay")) || void 0 === jU ? void 0 : jU.id) && void 0 !== UU ? UU : null
    }), (() => {
      var UU, jU;
      return null !== (UU = null === (jU = FU.gameBridge.latest("replayEdits")) || void 0 === jU ? void 0 : jU.playbackMark) && void 0 !== UU ? UU : null
    }));

    function uU(UU, jU) {
      return qU.open(UU, (() => (0, OU.d)().open(UU, jU)))
    }

    function AU(UU, jU, eU) {
      qU.noteCrop(UU, jU, eU)
    }

    function lU(UU) {
      const [, jU] = (0, nU.useReducer)((UU => UU + 1), 0);
      (0, nU.useEffect)((() => (jU(), qU.subscribe(jU))), []), (0, nU.useEffect)((() => {
        qU.noteReplayId(UU)
      }), [UU]);
      const eU = qU.momentsFor(UU),
        FU = qU.openedMarkFor(UU),
        OU = qU.scopeFor(UU),
        pU = null === eU || null === eU.me ? "all" : null !== OU && void 0 !== OU ? OU : eU.ownRecording ? "me" : "all",
        wU = (0, nU.useMemo)((() => null === eU ? [] : function(UU, jU) {
          const eU = new TU(UU, null === UU.me ? "all" : jU);
          return UU.moments.filter((UU => eU.shows(UU))).map((UU => eU.marker(UU)))
        }(eU, pU)), [eU, pU]),
        uU = (0, nU.useCallback)((jU => {
          null !== UU && qU.chooseScope(UU, jU)
        }), [UU]);
      return (0, nU.useMemo)((() => {
        if (null === eU || 0 === eU.moments.length) return null;
        const UU = null === eU.me ? null : eU.ownRecording ? "Me" : eU.names.get(eU.me) || KU,
          jU = eU.ownRecording ? null : FU;
        return {
          markers: wU,
          followed: UU,
          scope: pU,
          onScopeChange: uU,
          gameMark: jU
        }
      }), [eU, wU, uU, FU, pU])
    }
  },
  39597: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU
    });
    var nU = eU(2742),
      FU = eU(6778);

    function OU() {
      const UU = (0, FU.j)(),
        jU = (0, nU.h)("replay", (UU => null !== UU));
      return UU || jU
    }
  },
  39601: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => JU,
      d: () => WU,
      h: () => aU
    });
    var nU = eU(2690),
      FU = eU(2719),
      OU = eU(13196),
      pU = eU(13204),
      KU = eU(6778),
      TU = eU(39606),
      wU = eU(39621),
      qU = eU(39633),
      uU = eU(2228);
    let AU = !1;
    const lU = new Set;

    function JU(UU) {
      return lU.has(UU)
    }
    async function WU(UU) {
      await tU(await (0, OU.e)(UU))
    }
    async function aU(UU, jU) {
      if (!AU && zU(UU)) {
        AU = !0;
        try {
          if (!await (0, wU.b)() || !zU(UU)) return;
          const nU = await (0, OU.e)(UU).catch((jU => {
            var eU;
            jU instanceof Error && jU.message === pU.c.matchNotKept.text && (lU.add(UU), (null === (eU = FU.e.values.matchReplay) || void 0 === eU ? void 0 : eU.key) === UU && FU.e.apply({
              matchReplay: null
            }));
            throw jU
          }));
          if (!zU(UU)) return;
          (0, uU.h)();
          const {
            pathname: KU,
            search: TU
          } = window.location;
          KU.startsWith("/play/") && (0, qU.k)(KU + TU);
          try {
            await tU({
              bytes: nU.bytes,
              source: {
                ...nU.source,
                followEntityId: jU
              }
            })
          } catch (eU) {
            throw fU() && (0, qU.k)("/"), eU
          }
        } finally {
          AU = !1
        }
      }
    }

    function zU(UU) {
      var jU;
      return (null === (jU = FU.e.values.matchReplay) || void 0 === jU ? void 0 : jU.key) === UU && fU() && !(0, KU.e)()
    }

    function fU() {
      const {
        websocketUrl: UU,
        replay: jU
      } = nU.gameBridge.latest("connectedGame");
      return null !== UU && !jU
    }
    async function tU(UU) {
      (0, KU.g)(!0), await (0, TU.g)(UU.bytes, UU.source), nU.gameBridge.send("setReplayPlaying", !0)
    }
  },
  8109: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1899),
      pU = eU(1985),
      KU = eU(5281),
      TU = eU(858),
      wU = eU(5236),
      qU = eU(6697),
      uU = eU(1435);

    function AU(UU) {
      let {
        game: jU
      } = UU;
      const eU = (0, TU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nU = (0, wU.e)(jU, eU),
        AU = (0, KU.i)(nU),
        lU = void 0 !== AU.blurhash;
      return (0, uU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [AU.isLoading && !lU && (0, uU.jsx)(pU.e, {
          loaderType: "Secondary"
        }), !AU.failed && (null !== AU.src || lU) && (0, uU.jsx)("div", {
          className: FU()("SchematicImage", qU.i, {
            SchematicImageFadeIn: AU.fadeIn && !lU
          }),
          style: (0, qU.f)(AU),
          children: (0, uU.jsx)(qU.c, {
            image: AU
          })
        }), AU.failed && (0, uU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uU.jsx)(OU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39368: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(7148),
      FU = eU(7132);

    function OU(UU) {
      let {
        children: jU,
        showing: eU,
        globallyUniqueKey: OU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: KU = !0,
        keepsMovement: TU = !1
      } = UU;
      return (0, FU.c)(!0, eU, OU, TU), (0, nU.b)(KU, eU), eU || pU ? jU : null
    }
  },
  13196: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => WU,
      f: () => JU,
      j: () => lU,
      k: () => AU
    });
    const nU = {
      reason: "matchNotKept"
    };
    const FU = "replays/m/",
      OU = "A-Za-z0-9_",
      pU = new RegExp(`^${FU.replace(/\//g,"\\/")}\\d{8}\\/[${OU}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var KU = eU(769),
      TU = eU(2020),
      wU = eU(123),
      qU = eU(1475),
      uU = eU(13204);

    function AU() {
      const UU = wU.currentUrl.getSearchParam(wU.MATCH_REPLAY_PARAM);
      return null === UU ? null : (wU.currentUrl.removeSearchParam(wU.MATCH_REPLAY_PARAM), function(UU) {
        return "string" === typeof UU && pU.test(UU)
      }(UU) ? UU : null)
    }

    function lU() {
      return wU.currentUrl.getSearchParam(wU.MATCH_REPLAY_PARAM)
    }

    function JU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lU();
      if (null === jU) return UU;
      const eU = new URL(UU, window.location.origin);
      return eU.searchParams.set(wU.MATCH_REPLAY_PARAM, jU), eU.pathname + eU.search + eU.hash
    }
    async function WU(UU) {
      (0, uU.f)(uU.c.matchDownloading);
      try {
        return {
          bytes: await TU.e.getMatchReplay(await qU.userContextManager.getCurrentUserContext(), UU),
          source: {
            fileName: UU.slice(UU.lastIndexOf("/") + 1)
          }
        }
      } catch (eU) {
        const UU = eU instanceof KU.e && 435 === eU.httpCode && ("object" === typeof(jU = eU.responseBody) && null !== jU && jU.reason === nU.reason) ? uU.c.matchNotKept : uU.c.matchDownloadFailed;
        throw new Error(UU.text, {
          cause: eU
        })
      } finally {
        (0, uU.e)(uU.c.matchDownloading)
      }
      var jU
    }
  },
  13052: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU
    });
    var nU = eU(15),
      FU = eU(3087),
      OU = eU(1853),
      pU = eU(1908),
      KU = eU(6840);
    const TU = async () => {
      if ((0, pU.m)()) {
        if (!0 !== await OU.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== nU.e.get("gameState")) return
      }
      const UU = await (0, KU.d)();
      "stay" !== UU && "inGame" === nU.e.get("gameState") && ("save" === UU && (0, KU.g)(), (0, FU.f)())
    }
  },
  39633: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      i: () => OU,
      k: () => FU
    });
    let nU = "/";

    function FU(UU) {
      nU = UU
    }

    function OU() {
      return nU
    }
    let pU = !1;
    async function KU(UU, jU) {
      if (!pU) {
        pU = !0;
        try {
          const [{
            reloadBloxd: nU
          }, {
            NotificationProvider: FU
          }] = await Promise.all([Promise.resolve().then((() => eU(2427))), Promise.resolve().then((() => eU(1853)))]);
          if (!UU || !0 === await FU.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void nU(jU)
        } catch (nU) {
          console.error("Leaving the replay failed", nU)
        }
        pU = !1
      }
    }
  },
  39628: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      h: () => pU
    });
    var nU = eU(2690),
      FU = eU(1853);
    async function OU(UU) {
      return !0 === await FU.NotificationProvider.showPromptPopup({
        title: UU,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function pU(UU) {
      return null === nU.gameBridge.latest("connectedGame").websocketUrl || OU(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);