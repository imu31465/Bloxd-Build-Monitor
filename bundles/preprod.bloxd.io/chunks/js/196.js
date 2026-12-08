export const id = 196;
export const ids = [196];
export const modules = {
  37250: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => oP,
      h: () => NP,
      k: () => FP,
      m: () => cP
    });
    var AP = RP(71),
      fP = RP(445),
      sP = RP(3867),
      SP = RP(1784),
      GP = RP(1706),
      lP = RP(1442),
      wP = RP(16),
      IP = RP(37254),
      gP = RP(37263),
      jP = RP(37292);
    const vP = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function yP(PP, JP) {
      const RP = 0 === PP.kills ? null : JP(1 === PP.kills && PP.finalKill ? "postMatch:potgFinalKill" : vP[Math.min(PP.kills, vP.length - 1)]);
      if (0 === PP.beds) return null !== RP && void 0 !== RP ? RP : "";
      if (null === RP) return 1 === PP.beds ? JP("postMatch:potgBedBreak") : JP("postMatch:potgBedBreaks", {
        count: String(PP.beds)
      });
      const AP = 1 === PP.beds ? JP("postMatch:potgBedBreakJoined") : JP("postMatch:potgBedBreaks", {
        count: String(PP.beds)
      });
      return JP("postMatch:potgKillsAndBeds", {
        kills: RP,
        beds: AP
      })
    }
    var zP = RP(37296),
      pP = RP(1781),
      xP = RP(37305),
      LP = RP(4003),
      HP = RP(5817),
      ZP = RP(23);
    const nP = "--below-hud",
      DP = `.InGameUi .${xP.l}`,
      TP = [`${DP} .UiRequests`, `${DP} .${HP.c}`, `body > .${HP.f}`, ".InGameUi .ChatInputWrapper"],
      hP = [".InGameUi .Chat"],
      aP = "data-hidden-under-hud";

    function YP(PP, JP) {
      (0, AP.useLayoutEffect)((() => {
        const RP = PP.current;
        if (!JP || null === RP) return;
        const AP = new ResizeObserver((() => {
          SP()
        }));
        let fP = [];

        function sP(PP) {
          return PP.map((PP => document.querySelector(PP))).filter((PP => null !== PP))
        }

        function SP() {
          var PP;
          const JP = function() {
              const PP = sP(TP),
                JP = [...PP, ...sP(hP)];
              for (const RP of JP) fP.includes(RP) || AP.observe(RP);
              for (const RP of fP) JP.includes(RP) || AP.unobserve(RP);
              return fP = JP, PP
            }(),
            SP = RP.offsetParent;
          if (RP.style.removeProperty(nP), RP.removeAttribute(aP), null === SP) return;
          const GP = RP.getBoundingClientRect(),
            lP = SP.getBoundingClientRect(),
            wP = function(PP, JP, RP) {
              const AP = JP.filter((JP => JP.height > 0 && JP.left < PP.right && JP.right > PP.left));
              let fP = PP.top,
                sP = !1;
              for (let SP = 0; SP <= AP.length; SP++) {
                const JP = fP + PP.height,
                  RP = AP.filter((PP => PP.top < JP && PP.bottom + xP.e > fP));
                if (0 === RP.length) break;
                fP = Math.max(...RP.map((PP => PP.bottom + xP.e))), sP = !0
              }
              return sP ? Math.ceil(fP - RP.top) : null
            }(GP, JP.map((PP => PP.getBoundingClientRect())), lP);
          if (null === wP) return;
          RP.style.setProperty(nP, `${wP}px`);
          const IP = null === (PP = document.querySelector(".InGameUi .JoystickBase")) || void 0 === PP ? void 0 : PP.getBoundingClientRect(),
            gP = lP.top + wP;
          (void 0 !== IP && IP.height > 0 && IP.left < GP.right && IP.right > GP.left && IP.top < gP + GP.height && IP.bottom > gP || wP + GP.height > .5 * lP.height + xP.e) && RP.setAttribute(aP, "")
        }
        AP.observe(RP);
        for (const PP of document.querySelectorAll(`${DP}, ${DP} .${xP.o}`)) AP.observe(PP);
        SP();
        const GP = setInterval(SP, 1e3);
        window.addEventListener("resize", SP);
        const lP = (0, ZP.o)(LP.f, SP);
        return () => {
          AP.disconnect(), clearInterval(GP), window.removeEventListener("resize", SP), lP(), RP.style.removeProperty(nP), RP.removeAttribute(aP)
        }
      }), [PP, JP])
    }
    RP(2375);
    var iP = RP(1536);
    let WP = null;
    const mP = new Set;

    function OP(PP) {
      WP = PP;
      for (const JP of mP) JP()
    }

    function rP() {
      const PP = cP(),
        JP = function() {
          const [PP, JP] = (0, AP.useState)(WP);
          return (0, AP.useEffect)((() => {
            const PP = () => {
              JP(WP)
            };
            return mP.add(PP), PP(), () => {
              mP.delete(PP)
            }
          }), []), PP
        }(),
        RP = (0, zP.f)(),
        fP = (0, IP.d)(),
        {
          isUiHidden: sP
        } = (0, wP.q)(["isUiHidden"]);
      return null === PP || JP === PP.key || RP || fP || sP ? null : PP
    }

    function XP() {
      const {
        isTouchScreen: PP,
        openEverythingMenuName: JP
      } = (0, wP.q)(["isTouchScreen", "openEverythingMenuName"]);
      return !PP && null !== JP && JP !== fP.r.SHOP
    }
    const oP = (0, AP.memo)((function() {
      const PP = rP(),
        JP = XP(),
        RP = null !== PP && !JP,
        fP = (0, AP.useRef)(null);
      return YP(fP, RP), RP ? (0, iP.jsx)("div", {
        ref: fP,
        className: "MatchReplayCardStandalone",
        children: (0, iP.jsx)(FP, {
          offer: PP,
          escHint: !0,
          close: () => {
            OP(PP.key)
          }
        })
      }) : null
    }));

    function NP() {
      const PP = rP(),
        JP = XP(),
        {
          crosshairGameView: RP
        } = (0, wP.q)(["crosshairGameView"]);
      return null === PP || !JP || RP ? null : (0, iP.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, iP.jsx)(FP, {
          offer: PP,
          close: () => {
            OP(PP.key)
          }
        })
      })
    }

    function cP() {
      const PP = (0, sP.j)("matchReplay");
      return null !== PP && (0, gP.e)(PP.key) ? null : PP
    }

    function FP(PP) {
      let {
        offer: JP,
        close: RP,
        escHint: AP = !1
      } = PP;
      const {
        t: fP
      } = (0, lP.A)(), sP = (0, pP.l)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: IP
      } = (0, wP.q)(["isTouchScreen"]);
      return (0, iP.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== JP.play && (0, iP.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, iP.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: fP("postMatch:playOfTheGame", {
              name: JP.play.name
            })
          }), (0, iP.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: yP(JP.play, fP)
          })]
        }), (0, iP.jsxs)(SP.f, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, gP.l)(JP.key).catch(jP.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [AP && sP && !IP && (0, iP.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, iP.jsx)(GP.b, {
            name: "play"
          }), " ", null !== JP.play ? fP("postMatch:watch") : fP("postMatch:watchMatch")]
        }), void 0 !== RP && (0, iP.jsx)(SP.g, {
          className: "MatchReplayCardClose",
          onClick: RP,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  37296: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => yP,
      c: () => zP,
      f: () => lP,
      h: () => IP,
      j: () => vP
    });
    var AP = RP(71),
      fP = RP(1551),
      sP = RP(16);
    let SP = !1;
    const GP = new fP.e;

    function lP() {
      const [PP, JP] = (0, AP.useState)(SP);
      return (0, AP.useEffect)((() => (JP(SP), GP.add(JP))), []), PP
    }
    const wP = 800;

    function IP(PP) {
      return function(PP) {
        const [JP, RP] = (0, AP.useState)((() => performance.now() >= PP));
        return (0, AP.useEffect)((() => {
          const JP = PP - performance.now();
          if (JP <= 0) return void RP(!0);
          const AP = window.setTimeout((() => {
            RP(!0)
          }), JP);
          return () => {
            window.clearTimeout(AP)
          }
        }), [PP]), JP
      }(PP + wP)
    }
    let gP = 0,
      jP = 0;

    function vP(PP) {
      (0, AP.useEffect)((() => {
        if (PP) return pP(gP + 1, jP), () => {
          pP(gP - 1, jP)
        }
      }), [PP])
    }

    function yP(PP) {
      (0, AP.useEffect)((() => {
        if (PP) return sP.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          sP.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [PP])
    }

    function zP(PP) {
      (0, AP.useEffect)((() => {
        if (PP) return pP(gP, jP + 1), () => {
          pP(gP, jP - 1)
        }
      }), [PP])
    }

    function pP(PP, JP) {
      gP = PP, jP = JP, sP.e.set({
        isUiHiddenByPostMatch: PP > 0
      });
      const RP = PP + JP > 0;
      RP !== SP && (SP = RP, GP.forEach((PP => {
        PP(RP)
      })))
    }
  },
  37277: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(37281);

    function fP() {
      return (0, AP.h)("Leave current game and play recording?")
    }
  },
  37292: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      f: () => GP,
      h: () => SP
    });
    var AP = RP(1658),
      fP = RP(11319);
    const sP = "Failed to load recording";

    function SP(PP, JP, RP) {
      var sP;
      console.error(JP), AP.NotificationProvider.showAlertPopup({
        title: PP,
        subtitle: null !== (sP = (0, fP.l)(JP)) && void 0 !== sP ? sP : RP,
        confirmText: "OK"
      })
    }

    function GP(PP) {
      SP(sP, PP, fP.d.cantOpen.text)
    }
  },
  37267: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => jP,
      e: () => gP,
      f: () => vP
    });
    var AP = RP(71),
      fP = RP(2404),
      sP = RP(37270),
      SP = RP(457);
    const GP = "Someone";
    class lP {
      constructor(PP, JP) {
        this.found = PP, this.scope = JP, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = PP.me, this.myTeam = null === PP.me ? void 0 : PP.teams.get(PP.me), this.subject = PP.ownRecording || "me" === JP ? PP.me : null
      }
      shows(PP) {
        const {
          me: JP,
          myTeam: RP
        } = this, AP = "me" === this.scope;
        switch (PP.kind) {
          case "kill":
            return !AP || PP.killer === JP || PP.victim === JP;
          case "death":
            return !AP || PP.victim === JP;
          case "bed":
            return !AP || PP.breaker === JP || PP.team === RP;
          case "feed":
            return !AP || PP.actor === JP || PP.targetId === JP;
          case "armour":
            return !AP && !this.found.ownRecording || PP.player === JP;
          case "upgrade":
            return !AP && !this.found.ownRecording || PP.team === RP
        }
      }
      marker(PP) {
        const {
          subject: JP
        } = this, RP = null === JP ? void 0 : this.myTeam;
        switch (PP.kind) {
          case "kill": {
            const RP = PP.streak > 0 ? ` \xb7 ${PP.streak} kill streak` : "",
              AP = `${PP.finalKill?"Final kill: ":""}${this.name(PP.killer)} eliminated ${this.name(PP.victim,"you")}${RP}`;
            if (PP.victim === JP) return {
              cg: PP.cg,
              icon: "skull",
              tone: "bad",
              label: AP
            };
            const fP = PP.finalKill ? "star" : PP.streak > 0 ? "fire" : "swords";
            return {
              cg: PP.cg,
              icon: fP,
              tone: PP.killer === JP ? "good" : "neutral",
              label: AP
            }
          }
          case "death":
            return {
              cg: PP.cg, icon: "skull", tone: PP.victim === JP ? "bad" : "neutral", label: `${this.name(PP.victim)} died`
            };
          case "bed": {
            var AP;
            const fP = null === PP.breaker ? null !== (AP = PP.breakerName) && void 0 !== AP ? AP : "Something" : this.name(PP.breaker),
              sP = PP.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,SP.T)(PP.team)} bed`,
              GP = PP.team === RP ? "bad" : PP.breaker === JP && null !== JP ? "good" : "neutral";
            return {
              cg: PP.cg,
              icon: "hammer",
              tone: GP,
              label: `${fP} broke ${sP}`
            }
          }
          case "feed": {
            const JP = null === PP.targetId ? PP.targetName : this.name(PP.targetId, "you"),
              RP = null === JP ? "" : ` \u2192 ${JP}`,
              AP = "" === PP.withItem ? "" : ` (${PP.withItem})`;
            return {
              cg: PP.cg,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(PP.actor)}${RP}${AP}`
            }
          }
          case "armour":
            return {
              cg: PP.cg, icon: "shield", tone: PP.player === JP ? "good" : "neutral", label: `${this.name(PP.player)} got ${PP.material} armour`
            };
          case "upgrade": {
            const JP = PP.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,SP.T)(PP.team)} team`;
            return {
              cg: PP.cg,
              icon: "angles-up",
              tone: PP.team === RP ? "good" : "neutral",
              label: `${JP} upgraded armour to ${PP.tier}`
            }
          }
        }
      }
      name(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return PP === this.me && this.found.ownRecording ? JP : this.found.names.get(PP) || GP
      }
    }
    var wP = RP(1551);
    const IP = new class {
      constructor(PP, JP, RP) {
        this.scan = PP, this.replayId = JP, this.playbackMark = RP, this.listeners = new wP.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(PP, JP) {
        var RP, AP;
        const fP = ++this.opens;
        this.opening.add(fP), this.crop = null;
        const sP = this.startScan(PP, fP);
        try {
          await JP()
        } catch (wP) {
          var SP;
          throw this.opening.delete(fP), null === (SP = this.scanning.get(fP)) || void 0 === SP || SP.abort(), this.showSettled(), wP
        }
        this.opening.delete(fP);
        const GP = this.replayId(),
          lP = this.playbackMark();
        null !== GP && fP > (null !== (RP = null === (AP = this.settled) || void 0 === AP ? void 0 : AP.open) && void 0 !== RP ? RP : this.shownOpen) && (this.settled = {
          open: fP,
          replayId: GP,
          scan: sP,
          openedMark: lP
        }), this.showSettled()
      }
      noteCrop(PP, JP, RP) {
        var AP;
        const fP = (null === (AP = this.shown) || void 0 === AP ? void 0 : AP.replayId) === PP ? this.shown : null;
        this.crop = fP && {
          fromId: PP,
          scan: fP.scan,
          crops: [...fP.crops, {
            start: JP,
            end: RP
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(PP) {
        const {
          crop: JP
        } = this;
        null !== JP && null !== PP && PP !== JP.fromId && (this.crop = null, this.show(PP, JP.scan, JP.crops, null))
      }
      momentsFor(PP) {
        return null !== this.shown && this.shown.replayId === PP ? this.shown.moments : null
      }
      scopeFor(PP) {
        return null !== this.shown && this.shown.replayId === PP ? this.shown.scan.scope : null
      }
      openedMarkFor(PP) {
        return null !== this.shown && this.shown.replayId === PP ? this.shown.openedMark : null
      }
      chooseScope(PP, JP) {
        var RP;
        (null === (RP = this.shown) || void 0 === RP ? void 0 : RP.replayId) === PP && (this.shown.scan.scope = JP, this.changed())
      }
      subscribe(PP) {
        return this.listeners.add(PP)
      }
      startScan(PP, JP) {
        const RP = {
            found: null,
            scope: null
          },
          AP = new AbortController;
        return this.scanning.set(JP, AP), this.scan(PP, AP.signal).then((PP => {
          var JP;
          RP.found = PP, (null === (JP = this.shown) || void 0 === JP ? void 0 : JP.scan) === RP && this.show(this.shown.replayId, RP, this.shown.crops, this.shown.openedMark)
        }), (PP => {
          console.error(PP)
        })).finally((() => {
          this.scanning.delete(JP)
        })), RP
      }
      showSettled() {
        const {
          settled: PP
        } = this;
        if (null !== PP && ![...this.opening].some((JP => JP > PP.open)) && (this.settled = null, this.replayId() === PP.replayId)) {
          for (const [JP, RP] of this.scanning) JP < PP.open && RP.abort();
          this.shownOpen = PP.open, this.show(PP.replayId, PP.scan, [], PP.openedMark)
        }
      }
      show(PP, JP, RP, AP) {
        const fP = JP.found && RP.reduce(((PP, JP) => function(PP, JP, RP) {
          const AP = PP.moments.filter((PP => PP.cg >= JP && PP.cg <= RP)).map((PP => ({
            ...PP,
            cg: PP.cg - JP
          })));
          return {
            ...PP,
            moments: AP
          }
        }(PP, JP.start, JP.end)), JP.found);
        this.shown = {
          replayId: PP,
          scan: JP,
          crops: RP,
          moments: fP,
          openedMark: AP
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((PP => {
          PP()
        }))
      }
    }((async function(PP, JP) {
      var AP;
      if (PP.byteLength > (null !== (AP = (0, sP.b)().maxBytes) && void 0 !== AP ? AP : 1 / 0)) return null;
      const fP = PP.slice(),
        SP = await RP.e(266).then((() => RP(45713)));
      if (JP.aborted) return null;
      const GP = new SP.default;
      return new Promise(((PP, RP) => {
        JP.addEventListener("abort", (() => {
          GP.terminate(), PP(null)
        })), GP.onmessage = JP => {
          GP.terminate(), PP(JP.data)
        }, GP.onerror = PP => {
          GP.terminate(), RP(new Error(`Reading the replay's moments failed: ${PP.message}`))
        }, GP.postMessage(fP, [fP.buffer])
      }))
    }), (() => {
      var PP, JP;
      return null !== (PP = null === (JP = fP.gameBridge.latest("replay")) || void 0 === JP ? void 0 : JP.id) && void 0 !== PP ? PP : null
    }), (() => {
      var PP, JP;
      return null !== (PP = null === (JP = fP.gameBridge.latest("replayEdits")) || void 0 === JP ? void 0 : JP.playbackMark) && void 0 !== PP ? PP : null
    }));

    function gP(PP, JP) {
      return IP.open(PP, (() => (0, sP.b)().open(PP, JP)))
    }

    function jP(PP, JP, RP) {
      IP.noteCrop(PP, JP, RP)
    }

    function vP(PP) {
      const [, JP] = (0, AP.useReducer)((PP => PP + 1), 0);
      (0, AP.useEffect)((() => (JP(), IP.subscribe(JP))), []), (0, AP.useEffect)((() => {
        IP.noteReplayId(PP)
      }), [PP]);
      const RP = IP.momentsFor(PP),
        fP = IP.openedMarkFor(PP),
        sP = IP.scopeFor(PP),
        SP = null === RP || null === RP.me ? "all" : null !== sP && void 0 !== sP ? sP : RP.ownRecording ? "me" : "all",
        wP = (0, AP.useMemo)((() => null === RP ? [] : function(PP, JP) {
          const RP = new lP(PP, null === PP.me ? "all" : JP);
          return PP.moments.filter((PP => RP.shows(PP))).map((PP => RP.marker(PP)))
        }(RP, SP)), [RP, SP]),
        gP = (0, AP.useCallback)((JP => {
          null !== PP && IP.chooseScope(PP, JP)
        }), [PP]);
      return (0, AP.useMemo)((() => {
        if (null === RP || 0 === RP.moments.length) return null;
        const PP = null === RP.me ? null : RP.ownRecording ? "Me" : RP.names.get(RP.me) || GP,
          JP = RP.ownRecording ? null : fP;
        return {
          markers: wP,
          followed: PP,
          scope: SP,
          onScopeChange: gP,
          gameMark: JP
        }
      }), [RP, wP, gP, fP, SP])
    }
  },
  37254: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    var AP = RP(2460),
      fP = RP(5797);

    function sP() {
      const PP = (0, fP.l)(),
        JP = (0, AP.i)("replay", (PP => null !== PP));
      return PP || JP
    }
  },
  37263: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => yP,
      i: () => zP,
      l: () => pP
    });
    var AP = RP(2404),
      fP = RP(2437),
      sP = RP(11317),
      SP = RP(11319),
      GP = RP(5797),
      lP = RP(37267),
      wP = RP(37277),
      IP = RP(37289),
      gP = RP(1993);
    let jP = !1;
    const vP = new Set;

    function yP(PP) {
      return vP.has(PP)
    }
    async function zP(PP) {
      await HP(await (0, sP.c)(PP))
    }
    async function pP(PP) {
      if (!jP && xP(PP)) {
        jP = !0;
        try {
          if (!await (0, wP.d)() || !xP(PP)) return;
          const RP = await (0, sP.c)(PP).catch((JP => {
            var RP;
            JP instanceof Error && JP.message === SP.d.matchNotKept.text && (vP.add(PP), (null === (RP = fP.b.values.matchReplay) || void 0 === RP ? void 0 : RP.key) === PP && fP.b.apply({
              matchReplay: null
            }));
            throw JP
          }));
          if (!xP(PP)) return;
          (0, gP.f)();
          const {
            pathname: AP,
            search: GP
          } = window.location;
          AP.startsWith("/play/") && (0, IP.i)(AP + GP);
          try {
            await HP(RP)
          } catch (JP) {
            throw LP() && (0, IP.i)("/"), JP
          }
        } finally {
          jP = !1
        }
      }
    }

    function xP(PP) {
      var JP;
      return (null === (JP = fP.b.values.matchReplay) || void 0 === JP ? void 0 : JP.key) === PP && LP() && !(0, GP.e)()
    }

    function LP() {
      const {
        websocketUrl: PP,
        replay: JP
      } = AP.gameBridge.latest("connectedGame");
      return null !== PP && !JP
    }
    async function HP(PP) {
      (0, GP.i)(!0), await (0, lP.e)(PP.bytes, PP.source), AP.gameBridge.send("setReplayPlaying", !0)
    }
  },
  37095: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(6171),
      fP = RP(6177);

    function sP(PP) {
      let {
        children: JP,
        showing: RP,
        globallyUniqueKey: sP,
        alwaysMountChildren: SP = !1,
        doGameplayStartStopOnShow: GP = !0,
        keepsMovement: lP = !1
      } = PP;
      return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
    }
  },
  37305: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      h: () => wP,
      l: () => IP,
      o: () => gP,
      r: () => jP,
      s: () => HP
    });
    var AP = RP(71),
      fP = RP(4486),
      sP = RP(4003),
      SP = RP(23),
      GP = RP(5817);
    const lP = 8,
      wP = "InGameHeaderContainer",
      IP = "TopRightElements",
      gP = "TopRightAlerts";

    function jP(PP) {
      const [JP] = (0, fP.d)(), [RP, sP] = (0, AP.useState)(!1);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const JP = document.querySelector(`.${wP}`),
          RP = document.querySelector(`.${IP}`),
          AP = () => {
            const AP = PP.getBoundingClientRect(),
              fP = JP ? JP.getBoundingClientRect().right : 0,
              SP = RP ? RP.getBoundingClientRect().left : window.innerWidth,
              GP = AP.left < fP + lP,
              wP = AP.right > SP - lP;
            sP(GP || wP)
          };
        AP();
        const fP = new ResizeObserver(AP);
        return fP.observe(PP), JP && fP.observe(JP), RP && fP.observe(RP), () => {
          fP.disconnect()
        }
      }), [PP, JP]), RP
    }
    const vP = `.InGameUi .${wP}`,
      yP = [vP, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zP = `.InGameUi .${IP}`,
      pP = `${zP} .${GP.c}`,
      xP = 1e3,
      LP = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function HP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP,
        RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [GP, wP] = (0, AP.useState)(LP), IP = (0, AP.useRef)(null);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const AP = new ResizeObserver((() => {
          ZP()
        }));
        AP.observe(PP), JP && JP !== PP && AP.observe(JP);
        let GP = [],
          jP = null;

        function LP(PP, JP, RP) {
          wP((AP => AP.top === PP && AP.bottom === JP && AP.belowToasts === RP ? AP : {
            top: PP,
            bottom: JP,
            belowToasts: RP
          }))
        }

        function HP(PP) {
          var RP, AP;
          const fP = null !== (RP = null === JP || void 0 === JP || null === (AP = JP.offsetParent) || void 0 === AP ? void 0 : AP.getBoundingClientRect().top) && void 0 !== RP ? RP : 0;
          return Math.ceil(PP + lP / 2) - Math.round(fP)
        }

        function ZP() {
          var JP;
          const sP = PP.getBoundingClientRect(),
            SP = Math.ceil(sP.bottom),
            wP = function() {
              var PP, JP;
              const RP = yP.map((PP => document.querySelector(PP))).filter((PP => null !== PP));
              jP = fP ? document.querySelector(pP) : null;
              const sP = null === (PP = jP) || void 0 === PP ? void 0 : PP.closest(zP),
                SP = null === (JP = jP) || void 0 === JP ? void 0 : JP.closest(`.${gP}`),
                lP = jP && sP && SP ? [...RP, jP, sP, SP] : RP;
              for (const fP of lP) GP.includes(fP) || AP.observe(fP);
              for (const fP of GP) lP.includes(fP) || AP.unobserve(fP);
              return GP = lP, RP
            }(),
            IP = function(PP) {
              if (!jP) return null;
              const JP = jP.getBoundingClientRect();
              return JP.height <= 0 ? null : Array.from(jP.querySelectorAll(".NotificationToast")).some((JP => {
                const RP = JP.getBoundingClientRect();
                return RP.width > 0 && PP.left < RP.right + lP && PP.right > RP.left - lP
              })) ? HP(JP.bottom) : null
            }(sP),
            xP = wP.filter((PP => {
              const JP = PP.getBoundingClientRect();
              return JP.width > 0 && JP.height > 0 && sP.left < JP.right + lP && sP.right > JP.left - lP
            }));
          if (0 === xP.length && !RP) return void LP(null, SP, IP);
          const ZP = wP.find((PP => PP.matches(vP)));
          LP(HP(Math.max(null !== (JP = null === ZP || void 0 === ZP ? void 0 : ZP.getBoundingClientRect().bottom) && void 0 !== JP ? JP : 0, ...xP.map((PP => PP.getBoundingClientRect().bottom)))), SP, IP)
        }
        IP.current = ZP;
        const nP = setInterval(ZP, xP);
        ZP(), window.addEventListener("resize", ZP);
        const DP = (0, SP.o)(sP.f, ZP);
        return () => {
          IP.current = null, AP.disconnect(), clearInterval(nP), window.removeEventListener("resize", ZP), DP()
        }
      }), [PP, JP, RP, fP]), (0, AP.useLayoutEffect)((() => {
        var PP;
        null === (PP = IP.current) || void 0 === PP || PP.call(IP)
      }), [GP.top, GP.belowToasts]), GP
    }
  },
  11317: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => zP,
      f: () => yP,
      g: () => vP,
      h: () => jP
    });
    const AP = {
      reason: "matchNotKept"
    };
    const fP = "replays/m/",
      sP = "A-Za-z0-9_",
      SP = new RegExp(`^${fP.replace(/\//g,"\\/")}\\d{8}\\/[${sP}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var GP = RP(756),
      lP = RP(1843),
      wP = RP(127),
      IP = RP(1364),
      gP = RP(11319);

    function jP() {
      const PP = wP.currentUrl.getSearchParam(wP.MATCH_REPLAY_PARAM);
      return null === PP ? null : (wP.currentUrl.removeSearchParam(wP.MATCH_REPLAY_PARAM), function(PP) {
        return "string" === typeof PP && SP.test(PP)
      }(PP) ? PP : null)
    }

    function vP() {
      return wP.currentUrl.getSearchParam(wP.MATCH_REPLAY_PARAM)
    }

    function yP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vP();
      if (null === JP) return PP;
      const RP = new URL(PP, window.location.origin);
      return RP.searchParams.set(wP.MATCH_REPLAY_PARAM, JP), RP.pathname + RP.search + RP.hash
    }
    async function zP(PP) {
      (0, gP.k)(gP.d.matchDownloading);
      try {
        return {
          bytes: await lP.e.getMatchReplay(await IP.userContextManager.getCurrentUserContext(), PP),
          source: {
            fileName: PP.slice(PP.lastIndexOf("/") + 1)
          }
        }
      } catch (RP) {
        const PP = RP instanceof GP.d && 435 === RP.httpCode && ("object" === typeof(JP = RP.responseBody) && null !== JP && JP.reason === AP.reason) ? gP.d.matchNotKept : gP.d.matchDownloadFailed;
        throw new Error(PP.text, {
          cause: RP
        })
      } finally {
        (0, gP.g)(gP.d.matchDownloading)
      }
      var JP
    }
  },
  37289: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      f: () => sP,
      i: () => fP
    });
    let AP = "/";

    function fP(PP) {
      AP = PP
    }

    function sP() {
      return AP
    }
    let SP = !1;
    async function GP(PP, JP) {
      if (!SP) {
        SP = !0;
        try {
          const [{
            reloadBloxd: AP
          }, {
            NotificationProvider: fP
          }] = await Promise.all([Promise.resolve().then((() => RP(2160))), Promise.resolve().then((() => RP(1658)))]);
          if (!PP || !0 === await fP.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void AP(JP)
        } catch (AP) {
          console.error("Leaving the replay failed", AP)
        }
        SP = !1
      }
    }
  },
  37281: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      h: () => SP
    });
    var AP = RP(2404),
      fP = RP(1658);
    async function sP(PP) {
      return !0 === await fP.NotificationProvider.showPromptPopup({
        title: PP,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function SP(PP) {
      return null === AP.gameBridge.latest("connectedGame").websocketUrl || sP(PP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);