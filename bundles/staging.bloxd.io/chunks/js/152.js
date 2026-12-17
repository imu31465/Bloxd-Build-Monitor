export const id = 152;
export const ids = [152];
export const modules = {
  39203: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => xO,
      h: () => XO,
      l: () => kO,
      n: () => QO,
      q: () => gO,
      t: () => PO
    });
    var TO = MO(63),
      SO = MO(1615),
      HO = MO(13);
    let IO = !1;
    const uO = new SO.e;

    function kO() {
      const [OO, DO] = (0, TO.useState)(IO);
      return (0, TO.useEffect)((() => (DO(IO), uO.add(DO))), []), OO
    }
    const aO = 800;

    function QO(OO) {
      return wO(OO + aO)
    }
    const LO = 600;

    function gO(OO) {
      return wO(OO + LO)
    }
    let zO = 0,
      EO = 0;

    function PO(OO) {
      (0, TO.useEffect)((() => {
        if (OO) return pO(zO + 1, EO), () => {
          pO(zO - 1, EO)
        }
      }), [OO])
    }

    function xO(OO) {
      (0, TO.useEffect)((() => {
        if (OO) return HO.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          HO.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [OO])
    }

    function XO(OO) {
      (0, TO.useEffect)((() => {
        if (OO) return pO(zO, EO + 1), () => {
          pO(zO, EO - 1)
        }
      }), [OO])
    }

    function pO(OO, DO) {
      zO = OO, EO = DO, HO.e.set({
        isUiHiddenByPostMatch: OO > 0
      });
      const MO = OO + DO > 0;
      MO !== IO && (IO = MO, uO.forEach((OO => {
        OO(MO)
      })))
    }

    function wO(OO) {
      const [DO, MO] = (0, TO.useState)(null);
      return (0, TO.useEffect)((() => {
        const DO = OO - performance.now();
        if (DO <= 0) return void MO(OO);
        const TO = window.setTimeout((() => {
          MO(OO)
        }), DO);
        return () => {
          window.clearTimeout(TO)
        }
      }), [OO]), DO === OO || performance.now() >= OO
    }
  },
  39184: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    var TO = MO(39190);

    function SO() {
      return (0, TO.e)("Leave current game and play recording?")
    }
  },
  39197: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      g: () => uO,
      i: () => IO
    });
    var TO = MO(1804),
      SO = MO(12899);
    const HO = "Failed to load recording";

    function IO(OO, DO, MO) {
      var HO;
      console.error(DO), TO.NotificationProvider.showAlertPopup({
        title: OO,
        subtitle: null !== (HO = (0, SO.p)(DO)) && void 0 !== HO ? HO : MO,
        confirmText: "OK"
      })
    }

    function uO(OO) {
      IO(HO, OO, SO.e.cantOpen.text)
    }
  },
  39173: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => gO,
      e: () => LO,
      g: () => zO
    });
    var TO = MO(63),
      SO = MO(2601),
      HO = MO(39177),
      IO = MO(390);
    const uO = "Someone";
    class kO {
      constructor(OO, DO) {
        this.found = OO, this.scope = DO, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = OO.me, this.myTeam = null === OO.me ? void 0 : OO.teams.get(OO.me), this.subject = OO.ownRecording || "me" === DO ? OO.me : null
      }
      shows(OO) {
        const {
          me: DO,
          myTeam: MO
        } = this, TO = "me" === this.scope;
        switch (OO.kind) {
          case "kill":
            return !TO || OO.killer === DO || OO.victim === DO;
          case "death":
            return !TO || OO.victim === DO;
          case "bed":
            return !TO || OO.breaker === DO || OO.team === MO;
          case "feed":
            return !TO || OO.actor === DO || OO.targetId === DO;
          case "armour":
            return !TO && !this.found.ownRecording || OO.player === DO;
          case "upgrade":
            return !TO && !this.found.ownRecording || OO.team === MO
        }
      }
      marker(OO) {
        const {
          subject: DO
        } = this, MO = null === DO ? void 0 : this.myTeam;
        switch (OO.kind) {
          case "kill": {
            const MO = OO.streak > 0 ? ` \xb7 ${OO.streak} kill streak` : "",
              TO = `${OO.finalKill?"Final kill: ":""}${this.name(OO.killer)} eliminated ${this.name(OO.victim,"you")}${MO}`;
            if (OO.victim === DO) return {
              fL: OO.fL,
              icon: "skull",
              tone: "bad",
              label: TO
            };
            const SO = OO.finalKill ? "star" : OO.streak > 0 ? "fire" : "swords";
            return {
              fL: OO.fL,
              icon: SO,
              tone: OO.killer === DO ? "good" : "neutral",
              label: TO
            }
          }
          case "death":
            return {
              fL: OO.fL, icon: "skull", tone: OO.victim === DO ? "bad" : "neutral", label: `${this.name(OO.victim)} died`
            };
          case "bed": {
            var TO;
            const SO = null === OO.breaker ? null !== (TO = OO.breakerName) && void 0 !== TO ? TO : "Something" : this.name(OO.breaker),
              HO = OO.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,IO.N)(OO.team)} bed`,
              uO = OO.team === MO ? "bad" : OO.breaker === DO && null !== DO ? "good" : "neutral";
            return {
              fL: OO.fL,
              icon: "hammer",
              tone: uO,
              label: `${SO} broke ${HO}`
            }
          }
          case "feed": {
            const DO = null === OO.targetId ? OO.targetName : this.name(OO.targetId, "you"),
              MO = null === DO ? "" : ` \u2192 ${DO}`,
              TO = "" === OO.withItem ? "" : ` (${OO.withItem})`;
            return {
              fL: OO.fL,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(OO.actor)}${MO}${TO}`
            }
          }
          case "armour":
            return {
              fL: OO.fL, icon: "shield", tone: OO.player === DO ? "good" : "neutral", label: `${this.name(OO.player)} got ${OO.material} armour`
            };
          case "upgrade": {
            const DO = OO.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,IO.N)(OO.team)} team`;
            return {
              fL: OO.fL,
              icon: "angles-up",
              tone: OO.team === MO ? "good" : "neutral",
              label: `${DO} upgraded armour to ${OO.tier}`
            }
          }
        }
      }
      name(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return OO === this.me && this.found.ownRecording ? DO : this.found.names.get(OO) || uO
      }
    }
    var aO = MO(1615);
    const QO = new class {
      constructor(OO, DO, MO) {
        this.scan = OO, this.replayId = DO, this.playbackMark = MO, this.listeners = new aO.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(OO, DO) {
        var MO, TO;
        const SO = ++this.opens;
        this.opening.add(SO), this.crop = null;
        const HO = this.startScan(OO, SO);
        try {
          await DO()
        } catch (aO) {
          var IO;
          throw this.opening.delete(SO), null === (IO = this.scanning.get(SO)) || void 0 === IO || IO.abort(), this.showSettled(), aO
        }
        this.opening.delete(SO);
        const uO = this.replayId(),
          kO = this.playbackMark();
        null !== uO && SO > (null !== (MO = null === (TO = this.settled) || void 0 === TO ? void 0 : TO.open) && void 0 !== MO ? MO : this.shownOpen) && (this.settled = {
          open: SO,
          replayId: uO,
          scan: HO,
          openedMark: kO
        }), this.showSettled()
      }
      noteCrop(OO, DO, MO) {
        var TO;
        const SO = (null === (TO = this.shown) || void 0 === TO ? void 0 : TO.replayId) === OO ? this.shown : null;
        this.crop = SO && {
          fromId: OO,
          scan: SO.scan,
          crops: [...SO.crops, {
            start: DO,
            end: MO
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(OO) {
        const {
          crop: DO
        } = this;
        null !== DO && null !== OO && OO !== DO.fromId && (this.crop = null, this.show(OO, DO.scan, DO.crops, null))
      }
      momentsFor(OO) {
        return null !== this.shown && this.shown.replayId === OO ? this.shown.moments : null
      }
      scopeFor(OO) {
        return null !== this.shown && this.shown.replayId === OO ? this.shown.scan.scope : null
      }
      openedMarkFor(OO) {
        return null !== this.shown && this.shown.replayId === OO ? this.shown.openedMark : null
      }
      chooseScope(OO, DO) {
        var MO;
        (null === (MO = this.shown) || void 0 === MO ? void 0 : MO.replayId) === OO && (this.shown.scan.scope = DO, this.changed())
      }
      subscribe(OO) {
        return this.listeners.add(OO)
      }
      startScan(OO, DO) {
        const MO = {
            found: null,
            scope: null
          },
          TO = new AbortController;
        return this.scanning.set(DO, TO), this.scan(OO, TO.signal).then((OO => {
          var DO;
          MO.found = OO, (null === (DO = this.shown) || void 0 === DO ? void 0 : DO.scan) === MO && this.show(this.shown.replayId, MO, this.shown.crops, this.shown.openedMark)
        }), (OO => {
          console.error(OO)
        })).finally((() => {
          this.scanning.delete(DO)
        })), MO
      }
      showSettled() {
        const {
          settled: OO
        } = this;
        if (null !== OO && ![...this.opening].some((DO => DO > OO.open)) && (this.settled = null, this.replayId() === OO.replayId)) {
          for (const [DO, MO] of this.scanning) DO < OO.open && MO.abort();
          this.shownOpen = OO.open, this.show(OO.replayId, OO.scan, [], OO.openedMark)
        }
      }
      show(OO, DO, MO, TO) {
        const SO = DO.found && MO.reduce(((OO, DO) => function(OO, DO, MO) {
          const TO = OO.moments.filter((OO => OO.fL >= DO && OO.fL <= MO)).map((OO => ({
            ...OO,
            fL: OO.fL - DO
          })));
          return {
            ...OO,
            moments: TO
          }
        }(OO, DO.start, DO.end)), DO.found);
        this.shown = {
          replayId: OO,
          scan: DO,
          crops: MO,
          moments: SO,
          openedMark: TO
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((OO => {
          OO()
        }))
      }
    }((async function(OO, DO) {
      var TO;
      if (OO.byteLength > (null !== (TO = (0, HO.c)().maxBytes) && void 0 !== TO ? TO : 1 / 0)) return null;
      const SO = OO.slice(),
        IO = await MO.e(311).then((() => MO(45753)));
      if (DO.aborted) return null;
      const uO = new IO.default;
      return new Promise(((OO, MO) => {
        DO.addEventListener("abort", (() => {
          uO.terminate(), OO(null)
        })), uO.onmessage = DO => {
          uO.terminate(), OO(DO.data)
        }, uO.onerror = OO => {
          uO.terminate(), MO(new Error(`Reading the replay's moments failed: ${OO.message}`))
        }, uO.postMessage(SO, [SO.buffer])
      }))
    }), (() => {
      var OO, DO;
      return null !== (OO = null === (DO = SO.gameBridge.latest("replay")) || void 0 === DO ? void 0 : DO.id) && void 0 !== OO ? OO : null
    }), (() => {
      var OO, DO;
      return null !== (OO = null === (DO = SO.gameBridge.latest("replayEdits")) || void 0 === DO ? void 0 : DO.playbackMark) && void 0 !== OO ? OO : null
    }));

    function LO(OO, DO) {
      return QO.open(OO, (() => (0, HO.c)().open(OO, DO)))
    }

    function gO(OO, DO, MO) {
      QO.noteCrop(OO, DO, MO)
    }

    function zO(OO) {
      const [, DO] = (0, TO.useReducer)((OO => OO + 1), 0);
      (0, TO.useEffect)((() => (DO(), QO.subscribe(DO))), []), (0, TO.useEffect)((() => {
        QO.noteReplayId(OO)
      }), [OO]);
      const MO = QO.momentsFor(OO),
        SO = QO.openedMarkFor(OO),
        HO = QO.scopeFor(OO),
        IO = null === MO || null === MO.me ? "all" : null !== HO && void 0 !== HO ? HO : MO.ownRecording ? "me" : "all",
        aO = (0, TO.useMemo)((() => null === MO ? [] : function(OO, DO) {
          const MO = new kO(OO, null === OO.me ? "all" : DO);
          return OO.moments.filter((OO => MO.shows(OO))).map((OO => MO.marker(OO)))
        }(MO, IO)), [MO, IO]),
        LO = (0, TO.useCallback)((DO => {
          null !== OO && QO.chooseScope(OO, DO)
        }), [OO]);
      return (0, TO.useMemo)((() => {
        if (null === MO || 0 === MO.moments.length) return null;
        const OO = null === MO.me ? null : MO.ownRecording ? "Me" : MO.names.get(MO.me) || uO,
          DO = MO.ownRecording ? null : SO;
        return {
          markers: aO,
          followed: OO,
          scope: IO,
          onScopeChange: LO,
          gameMark: DO
        }
      }), [MO, aO, LO, SO, IO])
    }
  },
  39166: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO
    });
    var TO = MO(2654),
      SO = MO(6610);

    function HO() {
      const OO = (0, SO.k)(),
        DO = (0, TO.e)("replay", (OO => null !== OO));
      return OO || DO
    }
  },
  39171: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => EO,
      g: () => PO,
      k: () => xO
    });
    var TO = MO(2601),
      SO = MO(2627),
      HO = MO(12892),
      IO = MO(12899),
      uO = MO(6610),
      kO = MO(39173),
      aO = MO(39184),
      QO = MO(39193),
      LO = MO(2146);
    let gO = !1;
    const zO = new Set;

    function EO(OO) {
      return zO.has(OO)
    }
    async function PO(OO) {
      await wO(await (0, HO.b)(OO))
    }
    async function xO(OO, DO) {
      if (!gO && XO(OO)) {
        gO = !0;
        try {
          if (!await (0, aO.c)() || !XO(OO)) return;
          const TO = await (0, HO.b)(OO).catch((DO => {
            var MO;
            DO instanceof Error && DO.message === IO.e.matchNotKept.text && (zO.add(OO), (null === (MO = SO.c.values.matchReplay) || void 0 === MO ? void 0 : MO.key) === OO && SO.c.apply({
              matchReplay: null
            }));
            throw DO
          }));
          if (!XO(OO)) return;
          (0, LO.i)();
          const {
            pathname: uO,
            search: kO
          } = window.location;
          uO.startsWith("/play/") && (0, QO.g)(uO + kO);
          try {
            await wO({
              bytes: TO.bytes,
              source: {
                ...TO.source,
                followEntityId: DO
              }
            })
          } catch (MO) {
            throw pO() && (0, QO.g)("/"), MO
          }
        } finally {
          gO = !1
        }
      }
    }

    function XO(OO) {
      var DO;
      return (null === (DO = SO.c.values.matchReplay) || void 0 === DO ? void 0 : DO.key) === OO && pO() && !(0, uO.h)()
    }

    function pO() {
      const {
        websocketUrl: OO,
        replay: DO
      } = TO.gameBridge.latest("connectedGame");
      return null !== OO && !DO
    }
    async function wO(OO) {
      (0, uO.j)(!0), await (0, kO.e)(OO.bytes, OO.source), TO.gameBridge.send("setReplayPlaying", !0)
    }
  },
  7848: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1844),
      IO = MO(1951),
      uO = MO(5102),
      kO = MO(761),
      aO = MO(5038),
      QO = MO(6510),
      LO = MO(1386);

    function gO(OO) {
      let {
        game: DO
      } = OO;
      const MO = (0, kO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        TO = (0, aO.f)(DO, MO),
        gO = (0, uO.h)(TO),
        zO = void 0 !== gO.blurhash;
      return (0, LO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
          loaderType: "Secondary"
        }), !gO.failed && (null !== gO.src || zO) && (0, LO.jsx)("div", {
          className: SO()("SchematicImage", QO.i, {
            SchematicImageFadeIn: gO.fadeIn && !zO
          }),
          style: (0, QO.e)(gO),
          children: (0, LO.jsx)(QO.d, {
            image: gO
          })
        }), gO.failed && (0, LO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, LO.jsx)(HO.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  38945: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(6977),
      SO = MO(6963);

    function HO(OO) {
      let {
        children: DO,
        showing: MO,
        globallyUniqueKey: HO,
        alwaysMountChildren: IO = !1,
        doGameplayStartStopOnShow: uO = !0,
        keepsMovement: kO = !1
      } = OO;
      return (0, SO.e)(!0, MO, HO, kO), (0, TO.d)(uO, MO), MO || IO ? DO : null
    }
  },
  12892: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => PO,
      c: () => EO,
      f: () => zO,
      i: () => gO
    });
    const TO = {
      reason: "matchNotKept"
    };
    const SO = "replays/m/",
      HO = "A-Za-z0-9_",
      IO = new RegExp(`^${SO.replace(/\//g,"\\/")}\\d{8}\\/[${HO}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var uO = MO(662),
      kO = MO(1989),
      aO = MO(102),
      QO = MO(1415),
      LO = MO(12899);

    function gO() {
      const OO = aO.currentUrl.getSearchParam(aO.MATCH_REPLAY_PARAM);
      return null === OO ? null : (aO.currentUrl.removeSearchParam(aO.MATCH_REPLAY_PARAM), function(OO) {
        return "string" === typeof OO && IO.test(OO)
      }(OO) ? OO : null)
    }

    function zO() {
      return aO.currentUrl.getSearchParam(aO.MATCH_REPLAY_PARAM)
    }

    function EO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO();
      if (null === DO) return OO;
      const MO = new URL(OO, window.location.origin);
      return MO.searchParams.set(aO.MATCH_REPLAY_PARAM, DO), MO.pathname + MO.search + MO.hash
    }
    async function PO(OO) {
      (0, LO.l)(LO.e.matchDownloading);
      try {
        return {
          bytes: await kO.d.getMatchReplay(await QO.userContextManager.getCurrentUserContext(), OO),
          source: {
            fileName: OO.slice(OO.lastIndexOf("/") + 1)
          }
        }
      } catch (MO) {
        const OO = MO instanceof uO.b && 435 === MO.httpCode && ("object" === typeof(DO = MO.responseBody) && null !== DO && DO.reason === TO.reason) ? LO.e.matchNotKept : LO.e.matchDownloadFailed;
        throw new Error(OO.text, {
          cause: MO
        })
      } finally {
        (0, LO.h)(LO.e.matchDownloading)
      }
      var DO
    }
  },
  12731: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO
    });
    var TO = MO(13),
      SO = MO(2969),
      HO = MO(1804),
      IO = MO(1856),
      uO = MO(6666);
    const kO = async () => {
      if ((0, IO.m)()) {
        if (!0 !== await HO.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== TO.e.get("gameState")) return
      }
      const OO = await (0, uO.c)();
      "stay" !== OO && "inGame" === TO.e.get("gameState") && ("save" === OO && (0, uO.j)(), (0, SO.f)())
    }
  },
  39193: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      e: () => HO,
      g: () => SO
    });
    let TO = "/";

    function SO(OO) {
      TO = OO
    }

    function HO() {
      return TO
    }
    let IO = !1;
    async function uO(OO, DO) {
      if (!IO) {
        IO = !0;
        try {
          const [{
            reloadBloxd: TO
          }, {
            NotificationProvider: SO
          }] = await Promise.all([Promise.resolve().then((() => MO(2341))), Promise.resolve().then((() => MO(1804)))]);
          if (!OO || !0 === await SO.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void TO(DO)
        } catch (TO) {
          console.error("Leaving the replay failed", TO)
        }
        IO = !1
      }
    }
  },
  39190: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      e: () => IO
    });
    var TO = MO(2601),
      SO = MO(1804);
    async function HO(OO) {
      return !0 === await SO.NotificationProvider.showPromptPopup({
        title: OO,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function IO(OO) {
      return null === TO.gameBridge.latest("connectedGame").websocketUrl || HO(OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);