export const id = 190;
export const ids = [190];
export const modules = {
  36600: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => TF,
      d: () => dF,
      f: () => yF,
      h: () => XF
    });
    var KF = IF(83),
      sF = IF(440),
      AF = IF(3761),
      uF = IF(1714),
      iF = IF(1625),
      bF = IF(1393),
      oF = IF(26),
      rF = IF(36609),
      GF = IF(36616),
      kF = IF(36646);
    const QF = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function YF(FF, cF) {
      const IF = 0 === FF.kills ? null : cF(1 === FF.kills && FF.finalKill ? "postMatch:potgFinalKill" : QF[Math.min(FF.kills, QF.length - 1)]);
      if (0 === FF.beds) return null !== IF && void 0 !== IF ? IF : "";
      if (null === IF) return 1 === FF.beds ? cF("postMatch:potgBedBreak") : cF("postMatch:potgBedBreaks", {
        count: String(FF.beds)
      });
      const KF = 1 === FF.beds ? cF("postMatch:potgBedBreakJoined") : cF("postMatch:potgBedBreaks", {
        count: String(FF.beds)
      });
      return cF("postMatch:potgKillsAndBeds", {
        kills: IF,
        beds: KF
      })
    }
    var zF = IF(36649),
      BF = IF(1710),
      JF = IF(36654),
      SF = IF(3874),
      VF = IF(5504),
      tF = IF(34);
    const RF = "--below-hud",
      pF = `.InGameUi .${JF.l}`,
      fF = [`${pF} .UiRequests`, `${pF} .${VF.d}`, ".InGameUi .ChatInputWrapper"],
      MF = [".InGameUi .Chat"],
      eF = "data-hidden-under-hud";

    function DF(FF, cF) {
      (0, KF.useLayoutEffect)((() => {
        const IF = FF.current;
        if (!cF || null === IF) return;
        const KF = new ResizeObserver((() => {
          uF()
        }));
        let sF = [];

        function AF(FF) {
          return FF.map((FF => document.querySelector(FF))).filter((FF => null !== FF))
        }

        function uF() {
          var FF;
          const cF = function() {
              const FF = AF(fF),
                cF = [...FF, ...AF(MF)];
              for (const IF of cF) sF.includes(IF) || KF.observe(IF);
              for (const IF of sF) cF.includes(IF) || KF.unobserve(IF);
              return sF = cF, FF
            }(),
            uF = IF.offsetParent;
          if (IF.style.removeProperty(RF), IF.removeAttribute(eF), null === uF) return;
          const iF = IF.getBoundingClientRect(),
            bF = uF.getBoundingClientRect(),
            oF = function(FF, cF, IF) {
              const KF = cF.filter((cF => cF.height > 0 && cF.left < FF.right && cF.right > FF.left));
              let sF = FF.top,
                AF = !1;
              for (let uF = 0; uF <= KF.length; uF++) {
                const cF = sF + FF.height,
                  IF = KF.filter((FF => FF.top < cF && FF.bottom + JF.e > sF));
                if (0 === IF.length) break;
                sF = Math.max(...IF.map((FF => FF.bottom + JF.e))), AF = !0
              }
              return AF ? Math.ceil(sF - IF.top) : null
            }(iF, cF.map((FF => FF.getBoundingClientRect())), bF);
          if (null === oF) return;
          IF.style.setProperty(RF, `${oF}px`);
          const rF = null === (FF = document.querySelector(".InGameUi .JoystickBase")) || void 0 === FF ? void 0 : FF.getBoundingClientRect(),
            GF = bF.top + oF;
          (void 0 !== rF && rF.height > 0 && rF.left < iF.right && rF.right > iF.left && rF.top < GF + iF.height && rF.bottom > GF || oF + iF.height > .5 * bF.height + JF.e) && IF.setAttribute(eF, "")
        }
        KF.observe(IF);
        const iF = document.querySelector(pF);
        null !== iF && KF.observe(iF), uF();
        const bF = setInterval(uF, 1e3);
        window.addEventListener("resize", uF);
        const oF = (0, tF.o)(SF.e, uF);
        return () => {
          KF.disconnect(), clearInterval(bF), window.removeEventListener("resize", uF), oF(), IF.style.removeProperty(RF), IF.removeAttribute(eF)
        }
      }), [FF, cF])
    }
    IF(2263);
    var LF = IF(1490);
    let CF = null;
    const xF = new Set;

    function aF(FF) {
      CF = FF;
      for (const cF of xF) cF()
    }

    function qF() {
      const FF = XF(),
        cF = function() {
          const [FF, cF] = (0, KF.useState)(CF);
          return (0, KF.useEffect)((() => {
            const FF = () => {
              cF(CF)
            };
            return xF.add(FF), FF(), () => {
              xF.delete(FF)
            }
          }), []), FF
        }(),
        IF = (0, zF.g)(),
        sF = (0, rF.b)(),
        {
          isUiHidden: AF
        } = (0, oF.n)(["isUiHidden"]);
      return null === FF || cF === FF.key || IF || sF || AF ? null : FF
    }

    function PF() {
      const {
        isTouchScreen: FF,
        openEverythingMenuName: cF
      } = (0, oF.n)(["isTouchScreen", "openEverythingMenuName"]);
      return !FF && null !== cF && cF !== sF.q.SHOP
    }
    const TF = (0, KF.memo)((function() {
      const FF = qF(),
        cF = PF(),
        IF = null !== FF && !cF,
        sF = (0, KF.useRef)(null);
      return DF(sF, IF), IF ? (0, LF.jsx)("div", {
        ref: sF,
        className: "MatchReplayCardStandalone",
        children: (0, LF.jsx)(yF, {
          offer: FF,
          escHint: !0,
          close: () => {
            aF(FF.key)
          }
        })
      }) : null
    }));

    function dF() {
      const FF = qF(),
        cF = PF(),
        {
          crosshairGameView: IF
        } = (0, oF.n)(["crosshairGameView"]);
      return null === FF || !cF || IF ? null : (0, LF.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, LF.jsx)(yF, {
          offer: FF,
          close: () => {
            aF(FF.key)
          }
        })
      })
    }

    function XF() {
      const FF = (0, AF.e)("matchReplay");
      return null !== FF && (0, GF.c)(FF.key) ? null : FF
    }

    function yF(FF) {
      let {
        offer: cF,
        close: IF,
        escHint: KF = !1
      } = FF;
      const {
        t: sF
      } = (0, bF.F)(), AF = (0, BF.g)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: rF
      } = (0, oF.n)(["isTouchScreen"]);
      return (0, LF.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== cF.play && (0, LF.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, LF.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: sF("postMatch:playOfTheGame", {
              name: cF.play.name
            })
          }), (0, LF.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: YF(cF.play, sF)
          })]
        }), (0, LF.jsxs)(uF.h, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, GF.i)(cF.key).catch(kF.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [KF && AF && !rF && (0, LF.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, LF.jsx)(iF.b, {
            name: "play"
          }), " ", null !== cF.play ? sF("postMatch:watch") : sF("postMatch:watchMatch")]
        }), void 0 !== IF && (0, LF.jsx)(uF.j, {
          className: "MatchReplayCardClose",
          onClick: IF,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  36649: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => YF,
      f: () => zF,
      g: () => bF,
      k: () => rF,
      o: () => QF
    });
    var KF = IF(83),
      sF = IF(1502),
      AF = IF(26);
    let uF = !1;
    const iF = new sF.b;

    function bF() {
      const [FF, cF] = (0, KF.useState)(uF);
      return (0, KF.useEffect)((() => (cF(uF), iF.add(cF))), []), FF
    }
    const oF = 800;

    function rF(FF) {
      return function(FF) {
        const [cF, IF] = (0, KF.useState)((() => performance.now() >= FF));
        return (0, KF.useEffect)((() => {
          const cF = FF - performance.now();
          if (cF <= 0) return void IF(!0);
          const KF = window.setTimeout((() => {
            IF(!0)
          }), cF);
          return () => {
            window.clearTimeout(KF)
          }
        }), [FF]), cF
      }(FF + oF)
    }
    let GF = 0,
      kF = 0;

    function QF(FF) {
      (0, KF.useEffect)((() => {
        if (FF) return BF(GF + 1, kF), () => {
          BF(GF - 1, kF)
        }
      }), [FF])
    }

    function YF(FF) {
      (0, KF.useEffect)((() => {
        if (FF) return AF.c.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          AF.c.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [FF])
    }

    function zF(FF) {
      (0, KF.useEffect)((() => {
        if (FF) return BF(GF, kF + 1), () => {
          BF(GF, kF - 1)
        }
      }), [FF])
    }

    function BF(FF, cF) {
      GF = FF, kF = cF, AF.c.set({
        isUiHiddenByPostMatch: FF > 0
      });
      const IF = FF + cF > 0;
      IF !== uF && (uF = IF, iF.forEach((FF => {
        FF(IF)
      })))
    }
  },
  36635: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(2300),
      sF = IF(1590);
    async function AF() {
      if (null === KF.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await sF.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  36646: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      g: () => iF,
      j: () => uF
    });
    var KF = IF(1590),
      sF = IF(10967);
    const AF = "Failed to load recording";

    function uF(FF, cF, IF) {
      var AF;
      console.error(cF), KF.NotificationProvider.showAlertPopup({
        title: FF,
        subtitle: null !== (AF = (0, sF.k)(cF)) && void 0 !== AF ? AF : IF,
        confirmText: "OK"
      })
    }

    function iF(FF) {
      uF(AF, FF, sF.b.cantOpen.text)
    }
  },
  36625: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF,
      i: () => GF,
      l: () => QF
    });
    var KF = IF(83),
      sF = IF(2300),
      AF = IF(36628),
      uF = IF(450);
    const iF = "Someone";
    class bF {
      constructor(FF, cF) {
        this.found = FF, this.scope = cF, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = FF.me, this.myTeam = null === FF.me ? void 0 : FF.teams.get(FF.me), this.subject = FF.ownRecording || "me" === cF ? FF.me : null
      }
      shows(FF) {
        const {
          me: cF,
          myTeam: IF
        } = this, KF = "me" === this.scope;
        switch (FF.kind) {
          case "kill":
            return !KF || FF.killer === cF || FF.victim === cF;
          case "death":
            return !KF || FF.victim === cF;
          case "bed":
            return !KF || FF.breaker === cF || FF.team === IF;
          case "feed":
            return !KF || FF.actor === cF || FF.targetId === cF;
          case "armour":
            return !KF && !this.found.ownRecording || FF.player === cF;
          case "upgrade":
            return !KF && !this.found.ownRecording || FF.team === IF
        }
      }
      marker(FF) {
        const {
          subject: cF
        } = this, IF = null === cF ? void 0 : this.myTeam;
        switch (FF.kind) {
          case "kill": {
            const IF = FF.streak > 0 ? ` \xb7 ${FF.streak} kill streak` : "",
              KF = `${FF.finalKill?"Final kill: ":""}${this.name(FF.killer)} eliminated ${this.name(FF.victim,"you")}${IF}`;
            if (FF.victim === cF) return {
              mG: FF.mG,
              icon: "skull",
              tone: "bad",
              label: KF
            };
            const sF = FF.finalKill ? "star" : FF.streak > 0 ? "fire" : "swords";
            return {
              mG: FF.mG,
              icon: sF,
              tone: FF.killer === cF ? "good" : "neutral",
              label: KF
            }
          }
          case "death":
            return {
              mG: FF.mG, icon: "skull", tone: FF.victim === cF ? "bad" : "neutral", label: `${this.name(FF.victim)} died`
            };
          case "bed": {
            var KF;
            const sF = null === FF.breaker ? null !== (KF = FF.breakerName) && void 0 !== KF ? KF : "Something" : this.name(FF.breaker),
              AF = FF.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,uF.Q)(FF.team)} bed`,
              iF = FF.team === IF ? "bad" : FF.breaker === cF && null !== cF ? "good" : "neutral";
            return {
              mG: FF.mG,
              icon: "hammer",
              tone: iF,
              label: `${sF} broke ${AF}`
            }
          }
          case "feed": {
            const cF = null === FF.targetId ? FF.targetName : this.name(FF.targetId, "you"),
              IF = null === cF ? "" : ` \u2192 ${cF}`,
              KF = "" === FF.withItem ? "" : ` (${FF.withItem})`;
            return {
              mG: FF.mG,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(FF.actor)}${IF}${KF}`
            }
          }
          case "armour":
            return {
              mG: FF.mG, icon: "shield", tone: FF.player === cF ? "good" : "neutral", label: `${this.name(FF.player)} got ${FF.material} armour`
            };
          case "upgrade": {
            const cF = FF.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,uF.Q)(FF.team)} team`;
            return {
              mG: FF.mG,
              icon: "angles-up",
              tone: FF.team === IF ? "good" : "neutral",
              label: `${cF} upgraded armour to ${FF.tier}`
            }
          }
        }
      }
      name(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return FF === this.me && this.found.ownRecording ? cF : this.found.names.get(FF) || iF
      }
    }
    var oF = IF(1502);
    const rF = new class {
      constructor(FF, cF, IF) {
        this.scan = FF, this.replayId = cF, this.playbackMark = IF, this.listeners = new oF.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(FF, cF) {
        var IF, KF;
        const sF = ++this.opens;
        this.opening.add(sF), this.crop = null;
        const AF = this.startScan(FF, sF);
        try {
          await cF()
        } catch (oF) {
          var uF;
          throw this.opening.delete(sF), null === (uF = this.scanning.get(sF)) || void 0 === uF || uF.abort(), this.showSettled(), oF
        }
        this.opening.delete(sF);
        const iF = this.replayId(),
          bF = this.playbackMark();
        null !== iF && sF > (null !== (IF = null === (KF = this.settled) || void 0 === KF ? void 0 : KF.open) && void 0 !== IF ? IF : this.shownOpen) && (this.settled = {
          open: sF,
          replayId: iF,
          scan: AF,
          openedMark: bF
        }), this.showSettled()
      }
      noteCrop(FF, cF, IF) {
        var KF;
        const sF = (null === (KF = this.shown) || void 0 === KF ? void 0 : KF.replayId) === FF ? this.shown : null;
        this.crop = sF && {
          fromId: FF,
          scan: sF.scan,
          crops: [...sF.crops, {
            start: cF,
            end: IF
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(FF) {
        const {
          crop: cF
        } = this;
        null !== cF && null !== FF && FF !== cF.fromId && (this.crop = null, this.show(FF, cF.scan, cF.crops, null))
      }
      momentsFor(FF) {
        return null !== this.shown && this.shown.replayId === FF ? this.shown.moments : null
      }
      scopeFor(FF) {
        return null !== this.shown && this.shown.replayId === FF ? this.shown.scan.scope : null
      }
      openedMarkFor(FF) {
        return null !== this.shown && this.shown.replayId === FF ? this.shown.openedMark : null
      }
      chooseScope(FF, cF) {
        var IF;
        (null === (IF = this.shown) || void 0 === IF ? void 0 : IF.replayId) === FF && (this.shown.scan.scope = cF, this.changed())
      }
      subscribe(FF) {
        return this.listeners.add(FF)
      }
      startScan(FF, cF) {
        const IF = {
            found: null,
            scope: null
          },
          KF = new AbortController;
        return this.scanning.set(cF, KF), this.scan(FF, KF.signal).then((FF => {
          var cF;
          IF.found = FF, (null === (cF = this.shown) || void 0 === cF ? void 0 : cF.scan) === IF && this.show(this.shown.replayId, IF, this.shown.crops, this.shown.openedMark)
        }), (FF => {
          console.error(FF)
        })).finally((() => {
          this.scanning.delete(cF)
        })), IF
      }
      showSettled() {
        const {
          settled: FF
        } = this;
        if (null !== FF && ![...this.opening].some((cF => cF > FF.open)) && (this.settled = null, this.replayId() === FF.replayId)) {
          for (const [cF, IF] of this.scanning) cF < FF.open && IF.abort();
          this.shownOpen = FF.open, this.show(FF.replayId, FF.scan, [], FF.openedMark)
        }
      }
      show(FF, cF, IF, KF) {
        const sF = cF.found && IF.reduce(((FF, cF) => function(FF, cF, IF) {
          const KF = FF.moments.filter((FF => FF.mG >= cF && FF.mG <= IF)).map((FF => ({
            ...FF,
            mG: FF.mG - cF
          })));
          return {
            ...FF,
            moments: KF
          }
        }(FF, cF.start, cF.end)), cF.found);
        this.shown = {
          replayId: FF,
          scan: cF,
          crops: IF,
          moments: sF,
          openedMark: KF
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((FF => {
          FF()
        }))
      }
    }((async function(FF, cF) {
      var KF;
      if (FF.byteLength > (null !== (KF = (0, AF.d)().maxBytes) && void 0 !== KF ? KF : 1 / 0)) return null;
      const sF = FF.slice(),
        uF = await IF.e(262).then((() => IF(44575)));
      if (cF.aborted) return null;
      const iF = new uF.default;
      return new Promise(((FF, IF) => {
        cF.addEventListener("abort", (() => {
          iF.terminate(), FF(null)
        })), iF.onmessage = cF => {
          iF.terminate(), FF(cF.data)
        }, iF.onerror = FF => {
          iF.terminate(), IF(new Error(`Reading the replay's moments failed: ${FF.message}`))
        }, iF.postMessage(sF, [sF.buffer])
      }))
    }), (() => {
      var FF, cF;
      return null !== (FF = null === (cF = sF.gameBridge.latest("replay")) || void 0 === cF ? void 0 : cF.id) && void 0 !== FF ? FF : null
    }), (() => {
      var FF, cF;
      return null !== (FF = null === (cF = sF.gameBridge.latest("replayEdits")) || void 0 === cF ? void 0 : cF.playbackMark) && void 0 !== FF ? FF : null
    }));

    function GF(FF, cF) {
      return rF.open(FF, (() => (0, AF.d)().open(FF, cF)))
    }

    function kF(FF, cF, IF) {
      rF.noteCrop(FF, cF, IF)
    }

    function QF(FF) {
      const [, cF] = (0, KF.useReducer)((FF => FF + 1), 0);
      (0, KF.useEffect)((() => (cF(), rF.subscribe(cF))), []), (0, KF.useEffect)((() => {
        rF.noteReplayId(FF)
      }), [FF]);
      const IF = rF.momentsFor(FF),
        sF = rF.openedMarkFor(FF),
        AF = rF.scopeFor(FF),
        uF = null === IF || null === IF.me ? "all" : null !== AF && void 0 !== AF ? AF : IF.ownRecording ? "me" : "all",
        oF = (0, KF.useMemo)((() => null === IF ? [] : function(FF, cF) {
          const IF = new bF(FF, null === FF.me ? "all" : cF);
          return FF.moments.filter((FF => IF.shows(FF))).map((FF => IF.marker(FF)))
        }(IF, uF)), [IF, uF]),
        GF = (0, KF.useCallback)((cF => {
          null !== FF && rF.chooseScope(FF, cF)
        }), [FF]);
      return (0, KF.useMemo)((() => {
        if (null === IF || 0 === IF.moments.length) return null;
        const FF = null === IF.me ? null : IF.ownRecording ? "Me" : IF.names.get(IF.me) || iF,
          cF = IF.ownRecording ? null : sF;
        return {
          markers: oF,
          followed: FF,
          scope: uF,
          onScopeChange: GF,
          gameMark: cF
        }
      }), [IF, oF, GF, sF, uF])
    }
  },
  36609: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(2361),
      sF = IF(5457);

    function AF() {
      const FF = (0, sF.l)(),
        cF = (0, KF.d)("replay", (FF => null !== FF));
      return FF || cF
    }
  },
  36616: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => YF,
      e: () => zF,
      i: () => BF
    });
    var KF = IF(2300),
      sF = IF(2331),
      AF = IF(10959),
      uF = IF(10967),
      iF = IF(5457),
      bF = IF(36625),
      oF = IF(36635),
      rF = IF(36639),
      GF = IF(1905);
    let kF = !1;
    const QF = new Set;

    function YF(FF) {
      return QF.has(FF)
    }
    async function zF(FF) {
      await VF(await (0, AF.d)(FF))
    }
    async function BF(FF) {
      if (!kF && JF(FF)) {
        kF = !0;
        try {
          if (!await (0, oF.b)() || !JF(FF)) return;
          const IF = await (0, AF.d)(FF).catch((cF => {
            var IF;
            cF instanceof Error && cF.message === uF.b.matchNotKept.text && (QF.add(FF), (null === (IF = sF.b.values.matchReplay) || void 0 === IF ? void 0 : IF.key) === FF && sF.b.apply({
              matchReplay: null
            }));
            throw cF
          }));
          if (!JF(FF)) return;
          (0, GF.d)();
          const {
            pathname: KF,
            search: iF
          } = window.location;
          KF.startsWith("/play/") && (0, rF.g)(KF + iF);
          try {
            await VF(IF)
          } catch (cF) {
            throw SF() && (0, rF.g)("/"), cF
          }
        } finally {
          kF = !1
        }
      }
    }

    function JF(FF) {
      var cF;
      return (null === (cF = sF.b.values.matchReplay) || void 0 === cF ? void 0 : cF.key) === FF && SF() && !(0, iF.g)()
    }

    function SF() {
      const {
        websocketUrl: FF,
        replay: cF
      } = KF.gameBridge.latest("connectedGame");
      return null !== FF && !cF
    }
    async function VF(FF) {
      (0, iF.k)(!0), await (0, bF.i)(FF.bytes, FF.source), KF.gameBridge.send("setReplayPlaying", !0)
    }
  },
  36439: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(5867),
      sF = IF(5869);

    function AF(FF) {
      let {
        children: cF,
        showing: IF,
        globallyUniqueKey: AF,
        alwaysMountChildren: uF = !1,
        doGameplayStartStopOnShow: iF = !0,
        keepsMovement: bF = !1
      } = FF;
      return (0, sF.e)(!0, IF, AF, bF), (0, KF.d)(iF, IF), IF || uF ? cF : null
    }
  },
  36654: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => bF,
      l: () => oF,
      n: () => rF,
      r: () => zF
    });
    var KF = IF(83),
      sF = IF(4905),
      AF = IF(3874),
      uF = IF(34);
    const iF = 8,
      bF = "InGameHeaderContainer",
      oF = "TopRightElements";

    function rF(FF) {
      const [cF] = (0, sF.e)(), [IF, AF] = (0, KF.useState)(!1);
      return (0, KF.useLayoutEffect)((() => {
        if (!FF) return;
        const cF = document.querySelector(`.${bF}`),
          IF = document.querySelector(`.${oF}`),
          KF = () => {
            const KF = FF.getBoundingClientRect(),
              sF = cF ? cF.getBoundingClientRect().right : 0,
              uF = IF ? IF.getBoundingClientRect().left : window.innerWidth,
              bF = KF.left < sF + iF,
              oF = KF.right > uF - iF;
            AF(bF || oF)
          };
        KF();
        const sF = new ResizeObserver(KF);
        return sF.observe(FF), cF && sF.observe(cF), IF && sF.observe(IF), () => {
          sF.disconnect()
        }
      }), [FF, cF]), IF
    }
    const GF = `.InGameUi .${bF}`,
      kF = [GF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      QF = 1e3,
      YF = {
        top: null,
        bottom: null
      };

    function zF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sF, bF] = (0, KF.useState)(YF), oF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        if (!FF) return;
        const KF = new ResizeObserver((() => {
          YF()
        }));
        KF.observe(FF), cF && cF !== FF && KF.observe(cF);
        let sF = [];

        function rF(FF, cF) {
          bF((IF => IF.top === FF && IF.bottom === cF ? IF : {
            top: FF,
            bottom: cF
          }))
        }

        function YF() {
          var AF, uF, bF;
          const oF = FF.getBoundingClientRect(),
            QF = Math.ceil(oF.bottom),
            YF = function() {
              const FF = kF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              for (const cF of FF) sF.includes(cF) || KF.observe(cF);
              for (const cF of sF) FF.includes(cF) || KF.unobserve(cF);
              return sF = FF, FF
            }(),
            zF = YF.filter((FF => {
              const cF = FF.getBoundingClientRect();
              return cF.width > 0 && cF.height > 0 && oF.left < cF.right + iF && oF.right > cF.left - iF
            }));
          if (0 === zF.length && !IF) return void rF(null, QF);
          const BF = YF.find((FF => FF.matches(GF))),
            JF = Math.max(null !== (AF = null === BF || void 0 === BF ? void 0 : BF.getBoundingClientRect().bottom) && void 0 !== AF ? AF : 0, ...zF.map((FF => FF.getBoundingClientRect().bottom))),
            SF = null !== (uF = null === cF || void 0 === cF || null === (bF = cF.offsetParent) || void 0 === bF ? void 0 : bF.getBoundingClientRect().top) && void 0 !== uF ? uF : 0;
          rF(Math.ceil(JF + iF / 2) - Math.round(SF), QF)
        }
        oF.current = YF;
        const zF = setInterval(YF, QF);
        YF(), window.addEventListener("resize", YF);
        const BF = (0, uF.o)(AF.e, YF);
        return () => {
          oF.current = null, KF.disconnect(), clearInterval(zF), window.removeEventListener("resize", YF), BF()
        }
      }), [FF, cF, IF]), (0, KF.useLayoutEffect)((() => {
        var FF;
        null === (FF = oF.current) || void 0 === FF || FF.call(oF)
      }), [sF.top]), sF
    }
  },
  10959: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => zF,
      e: () => YF,
      g: () => QF,
      k: () => kF
    });
    const KF = {
      reason: "matchNotKept"
    };
    const sF = "replays/m/",
      AF = "A-Za-z0-9_",
      uF = new RegExp(`^${sF.replace(/\//g,"\\/")}\\d{8}\\/[${AF}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var iF = IF(727),
      bF = IF(1756),
      oF = IF(128),
      rF = IF(1322),
      GF = IF(10967);

    function kF() {
      const FF = oF.currentUrl.getSearchParam(oF.MATCH_REPLAY_PARAM);
      return null === FF ? null : (oF.currentUrl.removeSearchParam(oF.MATCH_REPLAY_PARAM), function(FF) {
        return "string" === typeof FF && uF.test(FF)
      }(FF) ? FF : null)
    }

    function QF() {
      return oF.currentUrl.getSearchParam(oF.MATCH_REPLAY_PARAM)
    }

    function YF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QF();
      if (null === cF) return FF;
      const IF = new URL(FF, window.location.origin);
      return IF.searchParams.set(oF.MATCH_REPLAY_PARAM, cF), IF.pathname + IF.search + IF.hash
    }
    async function zF(FF) {
      (0, GF.j)(GF.b.matchDownloading);
      try {
        return {
          bytes: await bF.d.getMatchReplay(await rF.userContextManager.getCurrentUserContext(), FF),
          source: {
            fileName: FF.slice(FF.lastIndexOf("/") + 1)
          }
        }
      } catch (IF) {
        const FF = IF instanceof iF.d && 435 === IF.httpCode && ("object" === typeof(cF = IF.responseBody) && null !== cF && cF.reason === KF.reason) ? GF.b.matchNotKept : GF.b.matchDownloadFailed;
        throw new Error(FF.text, {
          cause: IF
        })
      } finally {
        (0, GF.f)(GF.b.matchDownloading)
      }
      var cF
    }
  },
  36639: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF,
      f: () => AF,
      g: () => sF
    });
    let KF = "/";

    function sF(FF) {
      KF = FF
    }

    function AF() {
      return KF
    }
    let uF = !1;
    async function iF(FF, cF) {
      if (!uF) {
        uF = !0;
        try {
          const [{
            reloadBloxd: KF
          }, {
            NotificationProvider: sF
          }] = await Promise.all([Promise.resolve().then((() => IF(2029))), Promise.resolve().then((() => IF(1590)))]);
          if (!FF || !0 === await sF.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void KF(cF)
        } catch (KF) {
          console.error("Leaving the replay failed", KF)
        }
        uF = !1
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);