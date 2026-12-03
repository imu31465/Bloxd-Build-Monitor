export const id = 190;
export const ids = [190];
export const modules = {
  36878: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => jU,
      h: () => QU,
      l: () => IU,
      p: () => rU
    });
    var tU = FU(55),
      aU = FU(371),
      gU = FU(3888),
      pU = FU(1796),
      nU = FU(1712),
      NU = FU(1424),
      dU = FU(22),
      AU = FU(36883),
      oU = FU(36891),
      WU = FU(36919);
    const KU = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function xU(UU, uU) {
      const FU = 0 === UU.kills ? null : uU(1 === UU.kills && UU.finalKill ? "postMatch:potgFinalKill" : KU[Math.min(UU.kills, KU.length - 1)]);
      if (0 === UU.beds) return null !== FU && void 0 !== FU ? FU : "";
      if (null === FU) return 1 === UU.beds ? uU("postMatch:potgBedBreak") : uU("postMatch:potgBedBreaks", {
        count: String(UU.beds)
      });
      const tU = 1 === UU.beds ? uU("postMatch:potgBedBreakJoined") : uU("postMatch:potgBedBreaks", {
        count: String(UU.beds)
      });
      return uU("postMatch:potgKillsAndBeds", {
        kills: FU,
        beds: tU
      })
    }
    var LU = FU(36925),
      eU = FU(1789),
      bU = FU(36932),
      qU = FU(4003),
      CU = FU(5721),
      vU = FU(25);
    const iU = "--below-hud",
      sU = `.InGameUi .${bU.f}`,
      GU = [`${sU} .UiRequests`, `${sU} .${CU.d}`, ".InGameUi .ChatInputWrapper"],
      PU = [".InGameUi .Chat"],
      hU = "data-hidden-under-hud";

    function EU(UU, uU) {
      (0, tU.useLayoutEffect)((() => {
        const FU = UU.current;
        if (!uU || null === FU) return;
        const tU = new ResizeObserver((() => {
          pU()
        }));
        let aU = [];

        function gU(UU) {
          return UU.map((UU => document.querySelector(UU))).filter((UU => null !== UU))
        }

        function pU() {
          var UU;
          const uU = function() {
              const UU = gU(GU),
                uU = [...UU, ...gU(PU)];
              for (const FU of uU) aU.includes(FU) || tU.observe(FU);
              for (const FU of aU) uU.includes(FU) || tU.unobserve(FU);
              return aU = uU, UU
            }(),
            pU = FU.offsetParent;
          if (FU.style.removeProperty(iU), FU.removeAttribute(hU), null === pU) return;
          const nU = FU.getBoundingClientRect(),
            NU = pU.getBoundingClientRect(),
            dU = function(UU, uU, FU) {
              const tU = uU.filter((uU => uU.height > 0 && uU.left < UU.right && uU.right > UU.left));
              let aU = UU.top,
                gU = !1;
              for (let pU = 0; pU <= tU.length; pU++) {
                const uU = aU + UU.height,
                  FU = tU.filter((UU => UU.top < uU && UU.bottom + bU.b > aU));
                if (0 === FU.length) break;
                aU = Math.max(...FU.map((UU => UU.bottom + bU.b))), gU = !0
              }
              return gU ? Math.ceil(aU - FU.top) : null
            }(nU, uU.map((UU => UU.getBoundingClientRect())), NU);
          if (null === dU) return;
          FU.style.setProperty(iU, `${dU}px`);
          const AU = null === (UU = document.querySelector(".InGameUi .JoystickBase")) || void 0 === UU ? void 0 : UU.getBoundingClientRect(),
            oU = NU.top + dU;
          (void 0 !== AU && AU.height > 0 && AU.left < nU.right && AU.right > nU.left && AU.top < oU + nU.height && AU.bottom > oU || dU + nU.height > .5 * NU.height + bU.b) && FU.setAttribute(hU, "")
        }
        tU.observe(FU);
        const nU = document.querySelector(sU);
        null !== nU && tU.observe(nU), pU();
        const NU = setInterval(pU, 1e3);
        window.addEventListener("resize", pU);
        const dU = (0, vU.j)(qU.e, pU);
        return () => {
          tU.disconnect(), clearInterval(NU), window.removeEventListener("resize", pU), dU(), FU.style.removeProperty(iU), FU.removeAttribute(hU)
        }
      }), [UU, uU])
    }
    FU(2367);
    var yU = FU(1548);
    let cU = null;
    const zU = new Set;

    function JU(UU) {
      cU = UU;
      for (const uU of zU) uU()
    }

    function SU() {
      const UU = rU(),
        uU = function() {
          const [UU, uU] = (0, tU.useState)(cU);
          return (0, tU.useEffect)((() => {
            const UU = () => {
              uU(cU)
            };
            return zU.add(UU), UU(), () => {
              zU.delete(UU)
            }
          }), []), UU
        }(),
        FU = (0, LU.i)(),
        aU = (0, AU.c)(),
        {
          isUiHidden: gU
        } = (0, dU.m)(["isUiHidden"]);
      return null === UU || uU === UU.key || FU || aU || gU ? null : UU
    }

    function ZU() {
      const {
        isTouchScreen: UU,
        openEverythingMenuName: uU
      } = (0, dU.m)(["isTouchScreen", "openEverythingMenuName"]);
      return !UU && null !== uU && uU !== aU.q.SHOP
    }
    const jU = (0, tU.memo)((function() {
      const UU = SU(),
        uU = ZU(),
        FU = null !== UU && !uU,
        aU = (0, tU.useRef)(null);
      return EU(aU, FU), FU ? (0, yU.jsx)("div", {
        ref: aU,
        className: "MatchReplayCardStandalone",
        children: (0, yU.jsx)(IU, {
          offer: UU,
          escHint: !0,
          close: () => {
            JU(UU.key)
          }
        })
      }) : null
    }));

    function QU() {
      const UU = SU(),
        uU = ZU(),
        {
          crosshairGameView: FU
        } = (0, dU.m)(["crosshairGameView"]);
      return null === UU || !uU || FU ? null : (0, yU.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, yU.jsx)(IU, {
          offer: UU,
          close: () => {
            JU(UU.key)
          }
        })
      })
    }

    function rU() {
      const UU = (0, gU.i)("matchReplay");
      return null !== UU && (0, oU.e)(UU.key) ? null : UU
    }

    function IU(UU) {
      let {
        offer: uU,
        close: FU,
        escHint: tU = !1
      } = UU;
      const {
        t: aU
      } = (0, NU.C)(), gU = (0, eU.h)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: AU
      } = (0, dU.m)(["isTouchScreen"]);
      return (0, yU.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== uU.play && (0, yU.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, yU.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: aU("postMatch:playOfTheGame", {
              name: uU.play.name
            })
          }), (0, yU.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: xU(uU.play, aU)
          })]
        }), (0, yU.jsxs)(pU.j, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, oU.l)(uU.key).catch(WU.e)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [tU && gU && !AU && (0, yU.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, yU.jsx)(nU.c, {
            name: "play"
          }), " ", null !== uU.play ? aU("postMatch:watch") : aU("postMatch:watchMatch")]
        }), void 0 !== FU && (0, yU.jsx)(pU.n, {
          className: "MatchReplayCardClose",
          onClick: FU,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  36925: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => xU,
      h: () => LU,
      i: () => NU,
      j: () => AU,
      l: () => KU
    });
    var tU = FU(55),
      aU = FU(1567),
      gU = FU(22);
    let pU = !1;
    const nU = new aU.d;

    function NU() {
      const [UU, uU] = (0, tU.useState)(pU);
      return (0, tU.useEffect)((() => (uU(pU), nU.add(uU))), []), UU
    }
    const dU = 800;

    function AU(UU) {
      return function(UU) {
        const [uU, FU] = (0, tU.useState)((() => performance.now() >= UU));
        return (0, tU.useEffect)((() => {
          const uU = UU - performance.now();
          if (uU <= 0) return void FU(!0);
          const tU = window.setTimeout((() => {
            FU(!0)
          }), uU);
          return () => {
            window.clearTimeout(tU)
          }
        }), [UU]), uU
      }(UU + dU)
    }
    let oU = 0,
      WU = 0;

    function KU(UU) {
      (0, tU.useEffect)((() => {
        if (UU) return eU(oU + 1, WU), () => {
          eU(oU - 1, WU)
        }
      }), [UU])
    }

    function xU(UU) {
      (0, tU.useEffect)((() => {
        if (UU) return gU.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          gU.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [UU])
    }

    function LU(UU) {
      (0, tU.useEffect)((() => {
        if (UU) return eU(oU, WU + 1), () => {
          eU(oU, WU - 1)
        }
      }), [UU])
    }

    function eU(UU, uU) {
      oU = UU, WU = uU, gU.d.set({
        isUiHiddenByPostMatch: UU > 0
      });
      const FU = UU + uU > 0;
      FU !== pU && (pU = FU, nU.forEach((UU => {
        UU(FU)
      })))
    }
  },
  36912: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    var tU = FU(2400),
      aU = FU(1667);
    async function gU() {
      if (null === tU.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await aU.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  36919: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      e: () => nU,
      f: () => pU
    });
    var tU = FU(1667),
      aU = FU(10960);
    const gU = "Failed to load recording";

    function pU(UU, uU, FU) {
      var gU;
      console.error(uU), tU.NotificationProvider.showAlertPopup({
        title: UU,
        subtitle: null !== (gU = (0, aU.i)(uU)) && void 0 !== gU ? gU : FU,
        confirmText: "OK"
      })
    }

    function nU(UU) {
      pU(gU, UU, aU.b.cantOpen.text)
    }
  },
  36900: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => WU,
      g: () => oU,
      j: () => KU
    });
    var tU = FU(55),
      aU = FU(2400),
      gU = FU(36903),
      pU = FU(384);
    const nU = "Someone";
    class NU {
      constructor(UU, uU) {
        this.found = UU, this.scope = uU, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = UU.me, this.myTeam = null === UU.me ? void 0 : UU.teams.get(UU.me), this.subject = UU.ownRecording || "me" === uU ? UU.me : null
      }
      shows(UU) {
        const {
          me: uU,
          myTeam: FU
        } = this, tU = "me" === this.scope;
        switch (UU.kind) {
          case "kill":
            return !tU || UU.killer === uU || UU.victim === uU;
          case "death":
            return !tU || UU.victim === uU;
          case "bed":
            return !tU || UU.breaker === uU || UU.team === FU;
          case "feed":
            return !tU || UU.actor === uU || UU.targetId === uU;
          case "armour":
            return !tU && !this.found.ownRecording || UU.player === uU;
          case "upgrade":
            return !tU && !this.found.ownRecording || UU.team === FU
        }
      }
      marker(UU) {
        const {
          subject: uU
        } = this, FU = null === uU ? void 0 : this.myTeam;
        switch (UU.kind) {
          case "kill": {
            const FU = UU.streak > 0 ? ` \xb7 ${UU.streak} kill streak` : "",
              tU = `${UU.finalKill?"Final kill: ":""}${this.name(UU.killer)} eliminated ${this.name(UU.victim,"you")}${FU}`;
            if (UU.victim === uU) return {
              Bo: UU.Bo,
              icon: "skull",
              tone: "bad",
              label: tU
            };
            const aU = UU.finalKill ? "star" : UU.streak > 0 ? "fire" : "swords";
            return {
              Bo: UU.Bo,
              icon: aU,
              tone: UU.killer === uU ? "good" : "neutral",
              label: tU
            }
          }
          case "death":
            return {
              Bo: UU.Bo, icon: "skull", tone: UU.victim === uU ? "bad" : "neutral", label: `${this.name(UU.victim)} died`
            };
          case "bed": {
            var tU;
            const aU = null === UU.breaker ? null !== (tU = UU.breakerName) && void 0 !== tU ? tU : "Something" : this.name(UU.breaker),
              gU = UU.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,pU.M)(UU.team)} bed`,
              nU = UU.team === FU ? "bad" : UU.breaker === uU && null !== uU ? "good" : "neutral";
            return {
              Bo: UU.Bo,
              icon: "hammer",
              tone: nU,
              label: `${aU} broke ${gU}`
            }
          }
          case "feed": {
            const uU = null === UU.targetId ? UU.targetName : this.name(UU.targetId, "you"),
              FU = null === uU ? "" : ` \u2192 ${uU}`,
              tU = "" === UU.withItem ? "" : ` (${UU.withItem})`;
            return {
              Bo: UU.Bo,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(UU.actor)}${FU}${tU}`
            }
          }
          case "armour":
            return {
              Bo: UU.Bo, icon: "shield", tone: UU.player === uU ? "good" : "neutral", label: `${this.name(UU.player)} got ${UU.material} armour`
            };
          case "upgrade": {
            const uU = UU.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,pU.M)(UU.team)} team`;
            return {
              Bo: UU.Bo,
              icon: "angles-up",
              tone: UU.team === FU ? "good" : "neutral",
              label: `${uU} upgraded armour to ${UU.tier}`
            }
          }
        }
      }
      name(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return UU === this.me && this.found.ownRecording ? uU : this.found.names.get(UU) || nU
      }
    }
    var dU = FU(1567);
    const AU = new class {
      constructor(UU, uU, FU) {
        this.scan = UU, this.replayId = uU, this.playbackMark = FU, this.listeners = new dU.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(UU, uU) {
        var FU, tU;
        const aU = ++this.opens;
        this.opening.add(aU), this.crop = null;
        const gU = this.startScan(UU, aU);
        try {
          await uU()
        } catch (dU) {
          var pU;
          throw this.opening.delete(aU), null === (pU = this.scanning.get(aU)) || void 0 === pU || pU.abort(), this.showSettled(), dU
        }
        this.opening.delete(aU);
        const nU = this.replayId(),
          NU = this.playbackMark();
        null !== nU && aU > (null !== (FU = null === (tU = this.settled) || void 0 === tU ? void 0 : tU.open) && void 0 !== FU ? FU : this.shownOpen) && (this.settled = {
          open: aU,
          replayId: nU,
          scan: gU,
          openedMark: NU
        }), this.showSettled()
      }
      noteCrop(UU, uU, FU) {
        var tU;
        const aU = (null === (tU = this.shown) || void 0 === tU ? void 0 : tU.replayId) === UU ? this.shown : null;
        this.crop = aU && {
          fromId: UU,
          scan: aU.scan,
          crops: [...aU.crops, {
            start: uU,
            end: FU
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(UU) {
        const {
          crop: uU
        } = this;
        null !== uU && null !== UU && UU !== uU.fromId && (this.crop = null, this.show(UU, uU.scan, uU.crops, null))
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
      chooseScope(UU, uU) {
        var FU;
        (null === (FU = this.shown) || void 0 === FU ? void 0 : FU.replayId) === UU && (this.shown.scan.scope = uU, this.changed())
      }
      subscribe(UU) {
        return this.listeners.add(UU)
      }
      startScan(UU, uU) {
        const FU = {
            found: null,
            scope: null
          },
          tU = new AbortController;
        return this.scanning.set(uU, tU), this.scan(UU, tU.signal).then((UU => {
          var uU;
          FU.found = UU, (null === (uU = this.shown) || void 0 === uU ? void 0 : uU.scan) === FU && this.show(this.shown.replayId, FU, this.shown.crops, this.shown.openedMark)
        }), (UU => {
          console.error(UU)
        })).finally((() => {
          this.scanning.delete(uU)
        })), FU
      }
      showSettled() {
        const {
          settled: UU
        } = this;
        if (null !== UU && ![...this.opening].some((uU => uU > UU.open)) && (this.settled = null, this.replayId() === UU.replayId)) {
          for (const [uU, FU] of this.scanning) uU < UU.open && FU.abort();
          this.shownOpen = UU.open, this.show(UU.replayId, UU.scan, [], UU.openedMark)
        }
      }
      show(UU, uU, FU, tU) {
        const aU = uU.found && FU.reduce(((UU, uU) => function(UU, uU, FU) {
          const tU = UU.moments.filter((UU => UU.Bo >= uU && UU.Bo <= FU)).map((UU => ({
            ...UU,
            Bo: UU.Bo - uU
          })));
          return {
            ...UU,
            moments: tU
          }
        }(UU, uU.start, uU.end)), uU.found);
        this.shown = {
          replayId: UU,
          scan: uU,
          crops: FU,
          moments: aU,
          openedMark: tU
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((UU => {
          UU()
        }))
      }
    }((async function(UU, uU) {
      var tU;
      if (UU.byteLength > (null !== (tU = (0, gU.e)().maxBytes) && void 0 !== tU ? tU : 1 / 0)) return null;
      const aU = UU.slice(),
        pU = await FU.e(262).then((() => FU(44941)));
      if (uU.aborted) return null;
      const nU = new pU.default;
      return new Promise(((UU, FU) => {
        uU.addEventListener("abort", (() => {
          nU.terminate(), UU(null)
        })), nU.onmessage = uU => {
          nU.terminate(), UU(uU.data)
        }, nU.onerror = UU => {
          nU.terminate(), FU(new Error(`Reading the replay's moments failed: ${UU.message}`))
        }, nU.postMessage(aU, [aU.buffer])
      }))
    }), (() => {
      var UU, uU;
      return null !== (UU = null === (uU = aU.gameBridge.latest("replay")) || void 0 === uU ? void 0 : uU.id) && void 0 !== UU ? UU : null
    }), (() => {
      var UU, uU;
      return null !== (UU = null === (uU = aU.gameBridge.latest("replayEdits")) || void 0 === uU ? void 0 : uU.playbackMark) && void 0 !== UU ? UU : null
    }));

    function oU(UU, uU) {
      return AU.open(UU, (() => (0, gU.e)().open(UU, uU)))
    }

    function WU(UU, uU, FU) {
      AU.noteCrop(UU, uU, FU)
    }

    function KU(UU) {
      const [, uU] = (0, tU.useReducer)((UU => UU + 1), 0);
      (0, tU.useEffect)((() => (uU(), AU.subscribe(uU))), []), (0, tU.useEffect)((() => {
        AU.noteReplayId(UU)
      }), [UU]);
      const FU = AU.momentsFor(UU),
        aU = AU.openedMarkFor(UU),
        gU = AU.scopeFor(UU),
        pU = null === FU || null === FU.me ? "all" : null !== gU && void 0 !== gU ? gU : FU.ownRecording ? "me" : "all",
        dU = (0, tU.useMemo)((() => null === FU ? [] : function(UU, uU) {
          const FU = new NU(UU, null === UU.me ? "all" : uU);
          return UU.moments.filter((UU => FU.shows(UU))).map((UU => FU.marker(UU)))
        }(FU, pU)), [FU, pU]),
        oU = (0, tU.useCallback)((uU => {
          null !== UU && AU.chooseScope(UU, uU)
        }), [UU]);
      return (0, tU.useMemo)((() => {
        if (null === FU || 0 === FU.moments.length) return null;
        const UU = null === FU.me ? null : FU.ownRecording ? "Me" : FU.names.get(FU.me) || nU,
          uU = FU.ownRecording ? null : aU;
        return {
          markers: dU,
          followed: UU,
          scope: pU,
          onScopeChange: oU,
          gameMark: uU
        }
      }), [FU, dU, oU, aU, pU])
    }
  },
  36883: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU
    });
    var tU = FU(2453),
      aU = FU(5677);

    function gU() {
      const UU = (0, aU.h)(),
        uU = (0, tU.g)("replay", (UU => null !== UU));
      return UU || uU
    }
  },
  36891: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => xU,
      h: () => LU,
      l: () => eU
    });
    var tU = FU(2400),
      aU = FU(2430),
      gU = FU(10953),
      pU = FU(10960),
      nU = FU(5677),
      NU = FU(36900),
      dU = FU(36912),
      AU = FU(36915),
      oU = FU(1999);
    let WU = !1;
    const KU = new Set;

    function xU(UU) {
      return KU.has(UU)
    }
    async function LU(UU) {
      await CU(await (0, gU.e)(UU))
    }
    async function eU(UU) {
      if (!WU && bU(UU)) {
        WU = !0;
        try {
          if (!await (0, dU.d)() || !bU(UU)) return;
          const FU = await (0, gU.e)(UU).catch((uU => {
            var FU;
            uU instanceof Error && uU.message === pU.b.matchNotKept.text && (KU.add(UU), (null === (FU = aU.d.values.matchReplay) || void 0 === FU ? void 0 : FU.key) === UU && aU.d.apply({
              matchReplay: null
            }));
            throw uU
          }));
          if (!bU(UU)) return;
          (0, oU.d)();
          const {
            pathname: tU,
            search: nU
          } = window.location;
          tU.startsWith("/play/") && (0, AU.m)(tU + nU);
          try {
            await CU(FU)
          } catch (uU) {
            throw qU() && (0, AU.m)("/"), uU
          }
        } finally {
          WU = !1
        }
      }
    }

    function bU(UU) {
      var uU;
      return (null === (uU = aU.d.values.matchReplay) || void 0 === uU ? void 0 : uU.key) === UU && qU() && !(0, nU.e)()
    }

    function qU() {
      const {
        websocketUrl: UU,
        replay: uU
      } = tU.gameBridge.latest("connectedGame");
      return null !== UU && !uU
    }
    async function CU(UU) {
      (0, nU.f)(!0), await (0, NU.g)(UU.bytes, UU.source), tU.gameBridge.send("setReplayPlaying", !0)
    }
  },
  36733: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(6046),
      aU = FU(6053);

    function gU(UU) {
      let {
        children: uU,
        showing: FU,
        globallyUniqueKey: gU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: nU = !0,
        keepsMovement: NU = !1
      } = UU;
      return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
    }
  },
  36932: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      e: () => NU,
      f: () => dU,
      j: () => AU,
      l: () => xU
    });
    var tU = FU(55),
      aU = FU(5075),
      gU = FU(4003),
      pU = FU(25);
    const nU = 8,
      NU = "InGameHeaderContainer",
      dU = "TopRightElements";

    function AU(UU) {
      const [uU] = (0, aU.c)(), [FU, gU] = (0, tU.useState)(!1);
      return (0, tU.useLayoutEffect)((() => {
        if (!UU) return;
        const uU = document.querySelector(`.${NU}`),
          FU = document.querySelector(`.${dU}`),
          tU = () => {
            const tU = UU.getBoundingClientRect(),
              aU = uU ? uU.getBoundingClientRect().right : 0,
              pU = FU ? FU.getBoundingClientRect().left : window.innerWidth,
              NU = tU.left < aU + nU,
              dU = tU.right > pU - nU;
            gU(NU || dU)
          };
        tU();
        const aU = new ResizeObserver(tU);
        return aU.observe(UU), uU && aU.observe(uU), FU && aU.observe(FU), () => {
          aU.disconnect()
        }
      }), [UU, uU]), FU
    }
    const oU = `.InGameUi .${NU}`,
      WU = [oU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      KU = 1e3;

    function xU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aU, NU] = (0, tU.useState)(null);
      return (0, tU.useLayoutEffect)((() => {
        if (!UU) return;
        const tU = new ResizeObserver((() => {
          dU()
        }));
        tU.observe(UU), uU && uU !== UU && tU.observe(uU);
        let aU = [];

        function dU() {
          var gU, pU, dU;
          const AU = UU.getBoundingClientRect(),
            KU = function() {
              const UU = WU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              for (const uU of UU) aU.includes(uU) || tU.observe(uU);
              for (const uU of aU) UU.includes(uU) || tU.unobserve(uU);
              return aU = UU, UU
            }(),
            xU = KU.filter((UU => {
              const uU = UU.getBoundingClientRect();
              return uU.width > 0 && uU.height > 0 && AU.left < uU.right + nU && AU.right > uU.left - nU
            }));
          if (0 === xU.length && !FU) return void NU(null);
          const LU = KU.find((UU => UU.matches(oU))),
            eU = Math.max(null !== (gU = null === LU || void 0 === LU ? void 0 : LU.getBoundingClientRect().bottom) && void 0 !== gU ? gU : 0, ...xU.map((UU => UU.getBoundingClientRect().bottom))),
            bU = null !== (pU = null === uU || void 0 === uU || null === (dU = uU.offsetParent) || void 0 === dU ? void 0 : dU.getBoundingClientRect().top) && void 0 !== pU ? pU : 0;
          NU(Math.ceil(eU + nU / 2) - Math.round(bU))
        }
        const AU = setInterval(dU, KU);
        dU(), window.addEventListener("resize", dU);
        const xU = (0, pU.j)(gU.e, dU);
        return () => {
          tU.disconnect(), clearInterval(AU), window.removeEventListener("resize", dU), xU()
        }
      }), [UU, uU, FU]), aU
    }
  },
  10953: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => LU,
      h: () => xU,
      i: () => KU,
      l: () => WU
    });
    const tU = {
      reason: "matchNotKept"
    };
    const aU = "replays/m/",
      gU = "A-Za-z0-9_",
      pU = new RegExp(`^${aU.replace(/\//g,"\\/")}\\d{8}\\/[${gU}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var nU = FU(177),
      NU = FU(1849),
      dU = FU(112),
      AU = FU(1345),
      oU = FU(10960);

    function WU() {
      const UU = dU.currentUrl.getSearchParam(dU.MATCH_REPLAY_PARAM);
      return null === UU ? null : (dU.currentUrl.removeSearchParam(dU.MATCH_REPLAY_PARAM), function(UU) {
        return "string" === typeof UU && pU.test(UU)
      }(UU) ? UU : null)
    }

    function KU() {
      return dU.currentUrl.getSearchParam(dU.MATCH_REPLAY_PARAM)
    }

    function xU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU();
      if (null === uU) return UU;
      const FU = new URL(UU, window.location.origin);
      return FU.searchParams.set(dU.MATCH_REPLAY_PARAM, uU), FU.pathname + FU.search + FU.hash
    }
    async function LU(UU) {
      (0, oU.f)(oU.b.matchDownloading);
      try {
        return {
          bytes: await NU.e.getMatchReplay(await AU.userContextManager.getCurrentUserContext(), UU),
          source: {
            fileName: UU.slice(UU.lastIndexOf("/") + 1)
          }
        }
      } catch (FU) {
        const UU = FU instanceof nU.c && 435 === FU.httpCode && ("object" === typeof(uU = FU.responseBody) && null !== uU && uU.reason === tU.reason) ? oU.b.matchNotKept : oU.b.matchDownloadFailed;
        throw new Error(UU.text, {
          cause: FU
        })
      } finally {
        (0, oU.c)(oU.b.matchDownloading)
      }
      var uU
    }
  },
  36915: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      i: () => gU,
      m: () => aU
    });
    let tU = "/";

    function aU(UU) {
      tU = UU
    }

    function gU() {
      return tU
    }
    let pU = !1;
    async function nU(UU, uU) {
      if (!pU) {
        pU = !0;
        try {
          const [{
            reloadBloxd: tU
          }, {
            NotificationProvider: aU
          }] = await Promise.all([Promise.resolve().then((() => FU(2155))), Promise.resolve().then((() => FU(1667)))]);
          if (!UU || !0 === await aU.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void tU(uU)
        } catch (tU) {
          console.error("Leaving the replay failed", tU)
        }
        pU = !1
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);