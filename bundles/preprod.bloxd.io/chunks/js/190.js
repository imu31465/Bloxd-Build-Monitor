export const id = 190;
export const ids = [190];
export const modules = {
  36740: (II, RI, sI) => {
    sI.d(RI, {
      e: () => CI,
      i: () => FI,
      l: () => mI,
      m: () => iI
    });
    var WI = sI(73),
      QI = sI(406),
      TI = sI(3850),
      eI = sI(1829),
      gI = sI(1747),
      MI = sI(1468),
      OI = sI(30),
      lI = sI(36744),
      AI = sI(36746),
      cI = sI(36777);
    const zI = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function JI(II, RI) {
      const sI = 0 === II.kills ? null : RI(1 === II.kills && II.finalKill ? "postMatch:potgFinalKill" : zI[Math.min(II.kills, zI.length - 1)]);
      if (0 === II.beds) return null !== sI && void 0 !== sI ? sI : "";
      if (null === sI) return 1 === II.beds ? RI("postMatch:potgBedBreak") : RI("postMatch:potgBedBreaks", {
        count: String(II.beds)
      });
      const WI = 1 === II.beds ? RI("postMatch:potgBedBreakJoined") : RI("postMatch:potgBedBreaks", {
        count: String(II.beds)
      });
      return RI("postMatch:potgKillsAndBeds", {
        kills: sI,
        beds: WI
      })
    }
    var qI = sI(36784),
      XI = sI(1825),
      wI = sI(36787),
      EI = sI(3969),
      kI = sI(5672),
      bI = sI(35);
    const xI = "--below-hud",
      SI = `.InGameUi .${wI.i}`,
      HI = [`${SI} .UiRequests`, `${SI} .${kI.b}`, ".InGameUi .ChatInputWrapper"],
      pI = [".InGameUi .Chat"],
      vI = "data-hidden-under-hud";

    function KI(II, RI) {
      (0, WI.useLayoutEffect)((() => {
        const sI = II.current;
        if (!RI || null === sI) return;
        const WI = new ResizeObserver((() => {
          eI()
        }));
        let QI = [];

        function TI(II) {
          return II.map((II => document.querySelector(II))).filter((II => null !== II))
        }

        function eI() {
          var II;
          const RI = function() {
              const II = TI(HI),
                RI = [...II, ...TI(pI)];
              for (const sI of RI) QI.includes(sI) || WI.observe(sI);
              for (const sI of QI) RI.includes(sI) || WI.unobserve(sI);
              return QI = RI, II
            }(),
            eI = sI.offsetParent;
          if (sI.style.removeProperty(xI), sI.removeAttribute(vI), null === eI) return;
          const gI = sI.getBoundingClientRect(),
            MI = eI.getBoundingClientRect(),
            OI = function(II, RI, sI) {
              const WI = RI.filter((RI => RI.height > 0 && RI.left < II.right && RI.right > II.left));
              let QI = II.top,
                TI = !1;
              for (let eI = 0; eI <= WI.length; eI++) {
                const RI = QI + II.height,
                  sI = WI.filter((II => II.top < RI && II.bottom + wI.d > QI));
                if (0 === sI.length) break;
                QI = Math.max(...sI.map((II => II.bottom + wI.d))), TI = !0
              }
              return TI ? Math.ceil(QI - sI.top) : null
            }(gI, RI.map((II => II.getBoundingClientRect())), MI);
          if (null === OI) return;
          sI.style.setProperty(xI, `${OI}px`);
          const lI = null === (II = document.querySelector(".InGameUi .JoystickBase")) || void 0 === II ? void 0 : II.getBoundingClientRect(),
            AI = MI.top + OI;
          (void 0 !== lI && lI.height > 0 && lI.left < gI.right && lI.right > gI.left && lI.top < AI + gI.height && lI.bottom > AI || OI + gI.height > .5 * MI.height + wI.d) && sI.setAttribute(vI, "")
        }
        WI.observe(sI);
        const gI = document.querySelector(SI);
        null !== gI && WI.observe(gI), eI();
        const MI = setInterval(eI, 1e3);
        window.addEventListener("resize", eI);
        const OI = (0, bI.o)(EI.c, eI);
        return () => {
          WI.disconnect(), clearInterval(MI), window.removeEventListener("resize", eI), OI(), sI.style.removeProperty(xI), sI.removeAttribute(vI)
        }
      }), [II, RI])
    }
    sI(2419);
    var rI = sI(1575);
    let dI = null;
    const jI = new Set;

    function nI(II) {
      dI = II;
      for (const RI of jI) RI()
    }

    function ZI() {
      const II = iI(),
        RI = function() {
          const [II, RI] = (0, WI.useState)(dI);
          return (0, WI.useEffect)((() => {
            const II = () => {
              RI(dI)
            };
            return jI.add(II), II(), () => {
              jI.delete(II)
            }
          }), []), II
        }(),
        sI = (0, qI.h)(),
        QI = (0, lI.c)(),
        {
          isUiHidden: TI
        } = (0, OI.n)(["isUiHidden"]);
      return null === II || RI === II.key || sI || QI || TI ? null : II
    }

    function LI() {
      const {
        isTouchScreen: II,
        openEverythingMenuName: RI
      } = (0, OI.n)(["isTouchScreen", "openEverythingMenuName"]);
      return !II && null !== RI && RI !== QI.p.SHOP
    }
    const CI = (0, WI.memo)((function() {
      const II = ZI(),
        RI = LI(),
        sI = null !== II && !RI,
        QI = (0, WI.useRef)(null);
      return KI(QI, sI), sI ? (0, rI.jsx)("div", {
        ref: QI,
        className: "MatchReplayCardStandalone",
        children: (0, rI.jsx)(mI, {
          offer: II,
          escHint: !0,
          close: () => {
            nI(II.key)
          }
        })
      }) : null
    }));

    function FI() {
      const II = ZI(),
        RI = LI(),
        {
          crosshairGameView: sI
        } = (0, OI.n)(["crosshairGameView"]);
      return null === II || !RI || sI ? null : (0, rI.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, rI.jsx)(mI, {
          offer: II,
          close: () => {
            nI(II.key)
          }
        })
      })
    }

    function iI() {
      const II = (0, TI.f)("matchReplay");
      return null !== II && (0, AI.e)(II.key) ? null : II
    }

    function mI(II) {
      let {
        offer: RI,
        close: sI,
        escHint: WI = !1
      } = II;
      const {
        t: QI
      } = (0, MI.H)(), TI = (0, XI.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: lI
      } = (0, OI.n)(["isTouchScreen"]);
      return (0, rI.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== RI.play && (0, rI.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, rI.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: QI("postMatch:playOfTheGame", {
              name: RI.play.name
            })
          }), (0, rI.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: JI(RI.play, QI)
          })]
        }), (0, rI.jsxs)(eI.k, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, AI.i)(RI.key).catch(cI.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [WI && TI && !lI && (0, rI.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, rI.jsx)(gI.b, {
            name: "play"
          }), " ", null !== RI.play ? QI("postMatch:watch") : QI("postMatch:watchMatch")]
        }), void 0 !== sI && (0, rI.jsx)(eI.o, {
          className: "MatchReplayCardClose",
          onClick: sI,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  36784: (II, RI, sI) => {
    sI.d(RI, {
      d: () => JI,
      f: () => qI,
      h: () => MI,
      l: () => lI,
      p: () => zI
    });
    var WI = sI(73),
      QI = sI(1596),
      TI = sI(30);
    let eI = !1;
    const gI = new QI.d;

    function MI() {
      const [II, RI] = (0, WI.useState)(eI);
      return (0, WI.useEffect)((() => (RI(eI), gI.add(RI))), []), II
    }
    const OI = 800;

    function lI(II) {
      return function(II) {
        const [RI, sI] = (0, WI.useState)((() => performance.now() >= II));
        return (0, WI.useEffect)((() => {
          const RI = II - performance.now();
          if (RI <= 0) return void sI(!0);
          const WI = window.setTimeout((() => {
            sI(!0)
          }), RI);
          return () => {
            window.clearTimeout(WI)
          }
        }), [II]), RI
      }(II + OI)
    }
    let AI = 0,
      cI = 0;

    function zI(II) {
      (0, WI.useEffect)((() => {
        if (II) return XI(AI + 1, cI), () => {
          XI(AI - 1, cI)
        }
      }), [II])
    }

    function JI(II) {
      (0, WI.useEffect)((() => {
        if (II) return TI.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          TI.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [II])
    }

    function qI(II) {
      (0, WI.useEffect)((() => {
        if (II) return XI(AI, cI + 1), () => {
          XI(AI, cI - 1)
        }
      }), [II])
    }

    function XI(II, RI) {
      AI = II, cI = RI, TI.b.set({
        isUiHiddenByPostMatch: II > 0
      });
      const sI = II + RI > 0;
      sI !== eI && (eI = sI, gI.forEach((II => {
        II(sI)
      })))
    }
  },
  36766: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI = sI(2452),
      QI = sI(1703);
    async function TI() {
      if (null === WI.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await QI.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  36777: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      f: () => gI,
      g: () => eI
    });
    var WI = sI(1703),
      QI = sI(10966);
    const TI = "Failed to load recording";

    function eI(II, RI, sI) {
      var TI;
      console.error(RI), WI.NotificationProvider.showAlertPopup({
        title: II,
        subtitle: null !== (TI = (0, QI.k)(RI)) && void 0 !== TI ? TI : sI,
        confirmText: "OK"
      })
    }

    function gI(II) {
      eI(TI, II, QI.d.cantOpen.text)
    }
  },
  36755: (II, RI, sI) => {
    sI.d(RI, {
      b: () => cI,
      d: () => AI,
      e: () => zI
    });
    var WI = sI(73),
      QI = sI(2452),
      TI = sI(36759),
      eI = sI(421);
    const gI = "Someone";
    class MI {
      constructor(II, RI) {
        this.found = II, this.scope = RI, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = II.me, this.myTeam = null === II.me ? void 0 : II.teams.get(II.me), this.subject = II.ownRecording || "me" === RI ? II.me : null
      }
      shows(II) {
        const {
          me: RI,
          myTeam: sI
        } = this, WI = "me" === this.scope;
        switch (II.kind) {
          case "kill":
            return !WI || II.killer === RI || II.victim === RI;
          case "death":
            return !WI || II.victim === RI;
          case "bed":
            return !WI || II.breaker === RI || II.team === sI;
          case "feed":
            return !WI || II.actor === RI || II.targetId === RI;
          case "armour":
            return !WI && !this.found.ownRecording || II.player === RI;
          case "upgrade":
            return !WI && !this.found.ownRecording || II.team === sI
        }
      }
      marker(II) {
        const {
          subject: RI
        } = this, sI = null === RI ? void 0 : this.myTeam;
        switch (II.kind) {
          case "kill": {
            const sI = II.streak > 0 ? ` \xb7 ${II.streak} kill streak` : "",
              WI = `${II.finalKill?"Final kill: ":""}${this.name(II.killer)} eliminated ${this.name(II.victim,"you")}${sI}`;
            if (II.victim === RI) return {
              nA: II.nA,
              icon: "skull",
              tone: "bad",
              label: WI
            };
            const QI = II.finalKill ? "star" : II.streak > 0 ? "fire" : "swords";
            return {
              nA: II.nA,
              icon: QI,
              tone: II.killer === RI ? "good" : "neutral",
              label: WI
            }
          }
          case "death":
            return {
              nA: II.nA, icon: "skull", tone: II.victim === RI ? "bad" : "neutral", label: `${this.name(II.victim)} died`
            };
          case "bed": {
            var WI;
            const QI = null === II.breaker ? null !== (WI = II.breakerName) && void 0 !== WI ? WI : "Something" : this.name(II.breaker),
              TI = II.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,eI.V)(II.team)} bed`,
              gI = II.team === sI ? "bad" : II.breaker === RI && null !== RI ? "good" : "neutral";
            return {
              nA: II.nA,
              icon: "hammer",
              tone: gI,
              label: `${QI} broke ${TI}`
            }
          }
          case "feed": {
            const RI = null === II.targetId ? II.targetName : this.name(II.targetId, "you"),
              sI = null === RI ? "" : ` \u2192 ${RI}`,
              WI = "" === II.withItem ? "" : ` (${II.withItem})`;
            return {
              nA: II.nA,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(II.actor)}${sI}${WI}`
            }
          }
          case "armour":
            return {
              nA: II.nA, icon: "shield", tone: II.player === RI ? "good" : "neutral", label: `${this.name(II.player)} got ${II.material} armour`
            };
          case "upgrade": {
            const RI = II.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,eI.V)(II.team)} team`;
            return {
              nA: II.nA,
              icon: "angles-up",
              tone: II.team === sI ? "good" : "neutral",
              label: `${RI} upgraded armour to ${II.tier}`
            }
          }
        }
      }
      name(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return II === this.me && this.found.ownRecording ? RI : this.found.names.get(II) || gI
      }
    }
    var OI = sI(1596);
    const lI = new class {
      constructor(II, RI, sI) {
        this.scan = II, this.replayId = RI, this.playbackMark = sI, this.listeners = new OI.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(II, RI) {
        var sI, WI;
        const QI = ++this.opens;
        this.opening.add(QI), this.crop = null;
        const TI = this.startScan(II, QI);
        try {
          await RI()
        } catch (OI) {
          var eI;
          throw this.opening.delete(QI), null === (eI = this.scanning.get(QI)) || void 0 === eI || eI.abort(), this.showSettled(), OI
        }
        this.opening.delete(QI);
        const gI = this.replayId(),
          MI = this.playbackMark();
        null !== gI && QI > (null !== (sI = null === (WI = this.settled) || void 0 === WI ? void 0 : WI.open) && void 0 !== sI ? sI : this.shownOpen) && (this.settled = {
          open: QI,
          replayId: gI,
          scan: TI,
          openedMark: MI
        }), this.showSettled()
      }
      noteCrop(II, RI, sI) {
        var WI;
        const QI = (null === (WI = this.shown) || void 0 === WI ? void 0 : WI.replayId) === II ? this.shown : null;
        this.crop = QI && {
          fromId: II,
          scan: QI.scan,
          crops: [...QI.crops, {
            start: RI,
            end: sI
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(II) {
        const {
          crop: RI
        } = this;
        null !== RI && null !== II && II !== RI.fromId && (this.crop = null, this.show(II, RI.scan, RI.crops, null))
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
      chooseScope(II, RI) {
        var sI;
        (null === (sI = this.shown) || void 0 === sI ? void 0 : sI.replayId) === II && (this.shown.scan.scope = RI, this.changed())
      }
      subscribe(II) {
        return this.listeners.add(II)
      }
      startScan(II, RI) {
        const sI = {
            found: null,
            scope: null
          },
          WI = new AbortController;
        return this.scanning.set(RI, WI), this.scan(II, WI.signal).then((II => {
          var RI;
          sI.found = II, (null === (RI = this.shown) || void 0 === RI ? void 0 : RI.scan) === sI && this.show(this.shown.replayId, sI, this.shown.crops, this.shown.openedMark)
        }), (II => {
          console.error(II)
        })).finally((() => {
          this.scanning.delete(RI)
        })), sI
      }
      showSettled() {
        const {
          settled: II
        } = this;
        if (null !== II && ![...this.opening].some((RI => RI > II.open)) && (this.settled = null, this.replayId() === II.replayId)) {
          for (const [RI, sI] of this.scanning) RI < II.open && sI.abort();
          this.shownOpen = II.open, this.show(II.replayId, II.scan, [], II.openedMark)
        }
      }
      show(II, RI, sI, WI) {
        const QI = RI.found && sI.reduce(((II, RI) => function(II, RI, sI) {
          const WI = II.moments.filter((II => II.nA >= RI && II.nA <= sI)).map((II => ({
            ...II,
            nA: II.nA - RI
          })));
          return {
            ...II,
            moments: WI
          }
        }(II, RI.start, RI.end)), RI.found);
        this.shown = {
          replayId: II,
          scan: RI,
          crops: sI,
          moments: QI,
          openedMark: WI
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((II => {
          II()
        }))
      }
    }((async function(II, RI) {
      var WI;
      if (II.byteLength > (null !== (WI = (0, TI.d)().maxBytes) && void 0 !== WI ? WI : 1 / 0)) return null;
      const QI = II.slice(),
        eI = await sI.e(262).then((() => sI(44801)));
      if (RI.aborted) return null;
      const gI = new eI.default;
      return new Promise(((II, sI) => {
        RI.addEventListener("abort", (() => {
          gI.terminate(), II(null)
        })), gI.onmessage = RI => {
          gI.terminate(), II(RI.data)
        }, gI.onerror = II => {
          gI.terminate(), sI(new Error(`Reading the replay's moments failed: ${II.message}`))
        }, gI.postMessage(QI, [QI.buffer])
      }))
    }), (() => {
      var II, RI;
      return null !== (II = null === (RI = QI.gameBridge.latest("replay")) || void 0 === RI ? void 0 : RI.id) && void 0 !== II ? II : null
    }), (() => {
      var II, RI;
      return null !== (II = null === (RI = QI.gameBridge.latest("replayEdits")) || void 0 === RI ? void 0 : RI.playbackMark) && void 0 !== II ? II : null
    }));

    function AI(II, RI) {
      return lI.open(II, (() => (0, TI.d)().open(II, RI)))
    }

    function cI(II, RI, sI) {
      lI.noteCrop(II, RI, sI)
    }

    function zI(II) {
      const [, RI] = (0, WI.useReducer)((II => II + 1), 0);
      (0, WI.useEffect)((() => (RI(), lI.subscribe(RI))), []), (0, WI.useEffect)((() => {
        lI.noteReplayId(II)
      }), [II]);
      const sI = lI.momentsFor(II),
        QI = lI.openedMarkFor(II),
        TI = lI.scopeFor(II),
        eI = null === sI || null === sI.me ? "all" : null !== TI && void 0 !== TI ? TI : sI.ownRecording ? "me" : "all",
        OI = (0, WI.useMemo)((() => null === sI ? [] : function(II, RI) {
          const sI = new MI(II, null === II.me ? "all" : RI);
          return II.moments.filter((II => sI.shows(II))).map((II => sI.marker(II)))
        }(sI, eI)), [sI, eI]),
        AI = (0, WI.useCallback)((RI => {
          null !== II && lI.chooseScope(II, RI)
        }), [II]);
      return (0, WI.useMemo)((() => {
        if (null === sI || 0 === sI.moments.length) return null;
        const II = null === sI.me ? null : sI.ownRecording ? "Me" : sI.names.get(sI.me) || gI,
          RI = sI.ownRecording ? null : QI;
        return {
          markers: OI,
          followed: II,
          scope: eI,
          onScopeChange: AI,
          gameMark: RI
        }
      }), [sI, OI, AI, QI, eI])
    }
  },
  36744: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(2488),
      QI = sI(5626);

    function TI() {
      const II = (0, QI.k)(),
        RI = (0, WI.e)("replay", (II => null !== II));
      return II || RI
    }
  },
  36746: (II, RI, sI) => {
    sI.d(RI, {
      e: () => JI,
      f: () => qI,
      i: () => XI
    });
    var WI = sI(2452),
      QI = sI(2473),
      TI = sI(10964),
      eI = sI(10966),
      gI = sI(5626),
      MI = sI(36755),
      OI = sI(36766),
      lI = sI(36768),
      AI = sI(2068);
    let cI = !1;
    const zI = new Set;

    function JI(II) {
      return zI.has(II)
    }
    async function qI(II) {
      await kI(await (0, TI.b)(II))
    }
    async function XI(II) {
      if (!cI && wI(II)) {
        cI = !0;
        try {
          if (!await (0, OI.e)() || !wI(II)) return;
          const sI = await (0, TI.b)(II).catch((RI => {
            var sI;
            RI instanceof Error && RI.message === eI.d.matchNotKept.text && (zI.add(II), (null === (sI = QI.c.values.matchReplay) || void 0 === sI ? void 0 : sI.key) === II && QI.c.apply({
              matchReplay: null
            }));
            throw RI
          }));
          if (!wI(II)) return;
          (0, AI.c)();
          const {
            pathname: WI,
            search: gI
          } = window.location;
          WI.startsWith("/play/") && (0, lI.e)(WI + gI);
          try {
            await kI(sI)
          } catch (RI) {
            throw EI() && (0, lI.e)("/"), RI
          }
        } finally {
          cI = !1
        }
      }
    }

    function wI(II) {
      var RI;
      return (null === (RI = QI.c.values.matchReplay) || void 0 === RI ? void 0 : RI.key) === II && EI() && !(0, gI.e)()
    }

    function EI() {
      const {
        websocketUrl: II,
        replay: RI
      } = WI.gameBridge.latest("connectedGame");
      return null !== II && !RI
    }
    async function kI(II) {
      (0, gI.h)(!0), await (0, MI.d)(II.bytes, II.source), WI.gameBridge.send("setReplayPlaying", !0)
    }
  },
  36594: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(6034),
      QI = sI(6036);

    function TI(II) {
      let {
        children: RI,
        showing: sI,
        globallyUniqueKey: TI,
        alwaysMountChildren: eI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: MI = !1
      } = II;
      return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
    }
  },
  36787: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      f: () => MI,
      i: () => OI,
      j: () => lI,
      l: () => JI
    });
    var WI = sI(73),
      QI = sI(5031),
      TI = sI(3969),
      eI = sI(35);
    const gI = 8,
      MI = "InGameHeaderContainer",
      OI = "TopRightElements";

    function lI(II) {
      const [RI] = (0, QI.c)(), [sI, TI] = (0, WI.useState)(!1);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const RI = document.querySelector(`.${MI}`),
          sI = document.querySelector(`.${OI}`),
          WI = () => {
            const WI = II.getBoundingClientRect(),
              QI = RI ? RI.getBoundingClientRect().right : 0,
              eI = sI ? sI.getBoundingClientRect().left : window.innerWidth,
              MI = WI.left < QI + gI,
              OI = WI.right > eI - gI;
            TI(MI || OI)
          };
        WI();
        const QI = new ResizeObserver(WI);
        return QI.observe(II), RI && QI.observe(RI), sI && QI.observe(sI), () => {
          QI.disconnect()
        }
      }), [II, RI]), sI
    }
    const AI = `.InGameUi .${MI}`,
      cI = [AI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zI = 1e3;

    function JI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [QI, MI] = (0, WI.useState)(null);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const WI = new ResizeObserver((() => {
          OI()
        }));
        WI.observe(II), RI && RI !== II && WI.observe(RI);
        let QI = [];

        function OI() {
          var TI, eI, OI;
          const lI = II.getBoundingClientRect(),
            zI = function() {
              const II = cI.map((II => document.querySelector(II))).filter((II => null !== II));
              for (const RI of II) QI.includes(RI) || WI.observe(RI);
              for (const RI of QI) II.includes(RI) || WI.unobserve(RI);
              return QI = II, II
            }(),
            JI = zI.filter((II => {
              const RI = II.getBoundingClientRect();
              return RI.width > 0 && RI.height > 0 && lI.left < RI.right + gI && lI.right > RI.left - gI
            }));
          if (0 === JI.length && !sI) return void MI(null);
          const qI = zI.find((II => II.matches(AI))),
            XI = Math.max(null !== (TI = null === qI || void 0 === qI ? void 0 : qI.getBoundingClientRect().bottom) && void 0 !== TI ? TI : 0, ...JI.map((II => II.getBoundingClientRect().bottom))),
            wI = null !== (eI = null === RI || void 0 === RI || null === (OI = RI.offsetParent) || void 0 === OI ? void 0 : OI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
          MI(Math.ceil(XI + gI / 2) - Math.round(wI))
        }
        const lI = setInterval(OI, zI);
        OI(), window.addEventListener("resize", OI);
        const JI = (0, eI.o)(TI.c, OI);
        return () => {
          WI.disconnect(), clearInterval(lI), window.removeEventListener("resize", OI), JI()
        }
      }), [II, RI, sI]), QI
    }
  },
  10964: (II, RI, sI) => {
    sI.d(RI, {
      b: () => qI,
      f: () => JI,
      i: () => zI,
      m: () => cI
    });
    const WI = {
      reason: "matchNotKept"
    };
    const QI = "replays/m/",
      TI = "A-Za-z0-9_",
      eI = new RegExp(`^${QI.replace(/\//g,"\\/")}\\d{8}\\/[${TI}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var gI = sI(197),
      MI = sI(1895),
      OI = sI(133),
      lI = sI(1394),
      AI = sI(10966);

    function cI() {
      const II = OI.currentUrl.getSearchParam(OI.MATCH_REPLAY_PARAM);
      return null === II ? null : (OI.currentUrl.removeSearchParam(OI.MATCH_REPLAY_PARAM), function(II) {
        return "string" === typeof II && eI.test(II)
      }(II) ? II : null)
    }

    function zI() {
      return OI.currentUrl.getSearchParam(OI.MATCH_REPLAY_PARAM)
    }

    function JI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zI();
      if (null === RI) return II;
      const sI = new URL(II, window.location.origin);
      return sI.searchParams.set(OI.MATCH_REPLAY_PARAM, RI), sI.pathname + sI.search + sI.hash
    }
    async function qI(II) {
      (0, AI.h)(AI.d.matchDownloading);
      try {
        return {
          bytes: await MI.c.getMatchReplay(await lI.userContextManager.getCurrentUserContext(), II),
          source: {
            fileName: II.slice(II.lastIndexOf("/") + 1)
          }
        }
      } catch (sI) {
        const II = sI instanceof gI.c && 435 === sI.httpCode && ("object" === typeof(RI = sI.responseBody) && null !== RI && RI.reason === WI.reason) ? AI.d.matchNotKept : AI.d.matchDownloadFailed;
        throw new Error(II.text, {
          cause: sI
        })
      } finally {
        (0, AI.g)(AI.d.matchDownloading)
      }
      var RI
    }
  },
  36768: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      c: () => TI,
      e: () => QI
    });
    let WI = "/";

    function QI(II) {
      WI = II
    }

    function TI() {
      return WI
    }
    let eI = !1;
    async function gI(II, RI) {
      if (!eI) {
        eI = !0;
        try {
          const [{
            reloadBloxd: WI
          }, {
            NotificationProvider: QI
          }] = await Promise.all([Promise.resolve().then((() => sI(2200))), Promise.resolve().then((() => sI(1703)))]);
          if (!II || !0 === await QI.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void WI(RI)
        } catch (WI) {
          console.error("Leaving the replay failed", WI)
        }
        eI = !1
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);