export const id = 196;
export const ids = [196];
export const modules = {
  37548: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => MN,
      c: () => DN,
      d: () => vN,
      f: () => pN
    });
    var tN = eN(77),
      ON = eN(435),
      VN = eN(4004),
      uN = eN(1797),
      KN = eN(1709),
      HN = eN(1441),
      FN = eN(21),
      fN = eN(37557),
      rN = eN(37566),
      dN = eN(37595);
    const LN = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function BN(NN, nN) {
      const eN = 0 === NN.kills ? null : nN(1 === NN.kills && NN.finalKill ? "postMatch:potgFinalKill" : LN[Math.min(NN.kills, LN.length - 1)]);
      if (0 === NN.beds) return null !== eN && void 0 !== eN ? eN : "";
      if (null === eN) return 1 === NN.beds ? nN("postMatch:potgBedBreak") : nN("postMatch:potgBedBreaks", {
        count: String(NN.beds)
      });
      const tN = 1 === NN.beds ? nN("postMatch:potgBedBreakJoined") : nN("postMatch:potgBedBreaks", {
        count: String(NN.beds)
      });
      return nN("postMatch:potgKillsAndBeds", {
        kills: eN,
        beds: tN
      })
    }
    var jN = eN(37599),
      TN = eN(1791),
      hN = eN(37602),
      RN = eN(4130),
      XN = eN(6145),
      YN = eN(27);
    const gN = "--below-hud",
      JN = `.InGameUi .${hN.j}`,
      iN = [`${JN} .UiRequests`, `${JN} .${XN.b}`, `body > .${XN.e}`, ".InGameUi .ChatInputWrapper"],
      wN = [".InGameUi .Chat"],
      ZN = "data-hidden-under-hud";

    function bN(NN, nN) {
      (0, tN.useLayoutEffect)((() => {
        const eN = NN.current;
        if (!nN || null === eN) return;
        const tN = new ResizeObserver((() => {
          uN()
        }));
        let ON = [];

        function VN(NN) {
          return NN.map((NN => document.querySelector(NN))).filter((NN => null !== NN))
        }

        function uN() {
          var NN;
          const nN = function() {
              const NN = VN(iN),
                nN = [...NN, ...VN(wN)];
              for (const eN of nN) ON.includes(eN) || tN.observe(eN);
              for (const eN of ON) nN.includes(eN) || tN.unobserve(eN);
              return ON = nN, NN
            }(),
            uN = eN.offsetParent;
          if (eN.style.removeProperty(gN), eN.removeAttribute(ZN), null === uN) return;
          const KN = eN.getBoundingClientRect(),
            HN = uN.getBoundingClientRect(),
            FN = function(NN, nN, eN) {
              const tN = nN.filter((nN => nN.height > 0 && nN.left < NN.right && nN.right > NN.left));
              let ON = NN.top,
                VN = !1;
              for (let uN = 0; uN <= tN.length; uN++) {
                const nN = ON + NN.height,
                  eN = tN.filter((NN => NN.top < nN && NN.bottom + hN.b > ON));
                if (0 === eN.length) break;
                ON = Math.max(...eN.map((NN => NN.bottom + hN.b))), VN = !0
              }
              return VN ? Math.ceil(ON - eN.top) : null
            }(KN, nN.map((NN => NN.getBoundingClientRect())), HN);
          if (null === FN) return;
          eN.style.setProperty(gN, `${FN}px`);
          const fN = null === (NN = document.querySelector(".InGameUi .JoystickBase")) || void 0 === NN ? void 0 : NN.getBoundingClientRect(),
            rN = HN.top + FN;
          (void 0 !== fN && fN.height > 0 && fN.left < KN.right && fN.right > KN.left && fN.top < rN + KN.height && fN.bottom > rN || FN + KN.height > .5 * HN.height + hN.b) && eN.setAttribute(ZN, "")
        }
        tN.observe(eN);
        for (const NN of document.querySelectorAll(`${JN}, ${JN} .${hN.n}`)) tN.observe(NN);
        uN();
        const KN = setInterval(uN, 1e3);
        window.addEventListener("resize", uN);
        const HN = (0, YN.l)(RN.f, uN);
        return () => {
          tN.disconnect(), clearInterval(KN), window.removeEventListener("resize", uN), HN(), eN.style.removeProperty(gN), eN.removeAttribute(ZN)
        }
      }), [NN, nN])
    }
    eN(2397);
    var GN = eN(1521);
    let sN = null;
    const cN = new Set;

    function oN(NN) {
      sN = NN;
      for (const nN of cN) nN()
    }

    function yN() {
      const NN = pN(),
        nN = function() {
          const [NN, nN] = (0, tN.useState)(sN);
          return (0, tN.useEffect)((() => {
            const NN = () => {
              nN(sN)
            };
            return cN.add(NN), NN(), () => {
              cN.delete(NN)
            }
          }), []), NN
        }(),
        eN = (0, jN.f)(),
        ON = (0, fN.e)(),
        {
          isUiHidden: VN
        } = (0, FN.s)(["isUiHidden"]);
      return null === NN || nN === NN.key || eN || ON || VN ? null : NN
    }

    function CN() {
      const {
        isTouchScreen: NN,
        openEverythingMenuName: nN
      } = (0, FN.s)(["isTouchScreen", "openEverythingMenuName"]);
      return !NN && null !== nN && nN !== ON.o.SHOP
    }
    const MN = (0, tN.memo)((function() {
      const NN = yN(),
        nN = CN(),
        eN = null !== NN && !nN,
        ON = (0, tN.useRef)(null);
      return bN(ON, eN), eN ? (0, GN.jsx)("div", {
        ref: ON,
        className: "MatchReplayCardStandalone",
        children: (0, GN.jsx)(vN, {
          offer: NN,
          escHint: !0,
          close: () => {
            oN(NN.key)
          }
        })
      }) : null
    }));

    function DN() {
      const NN = yN(),
        nN = CN(),
        {
          crosshairGameView: eN
        } = (0, FN.s)(["crosshairGameView"]);
      return null === NN || !nN || eN ? null : (0, GN.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, GN.jsx)(vN, {
          offer: NN,
          close: () => {
            oN(NN.key)
          }
        })
      })
    }

    function pN() {
      const NN = (0, VN.k)("matchReplay");
      return null !== NN && (0, rN.d)(NN.key) ? null : NN
    }

    function vN(NN) {
      let {
        offer: nN,
        close: eN,
        escHint: tN = !1
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), VN = (0, TN.f)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: fN
      } = (0, FN.s)(["isTouchScreen"]);
      return (0, GN.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== nN.play && (0, GN.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, GN.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: ON("postMatch:playOfTheGame", {
              name: nN.play.name
            })
          }), (0, GN.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: BN(nN.play, ON)
          })]
        }), (0, GN.jsxs)(uN.h, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, rN.h)(nN.key).catch(dN.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [tN && VN && !fN && (0, GN.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, GN.jsx)(KN.d, {
            name: "play"
          }), " ", null !== nN.play ? ON("postMatch:watch") : ON("postMatch:watchMatch")]
        }), void 0 !== eN && (0, GN.jsx)(uN.i, {
          className: "MatchReplayCardClose",
          onClick: eN,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  37599: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => BN,
      c: () => jN,
      f: () => HN,
      g: () => fN,
      k: () => LN
    });
    var tN = eN(77),
      ON = eN(1534),
      VN = eN(21);
    let uN = !1;
    const KN = new ON.d;

    function HN() {
      const [NN, nN] = (0, tN.useState)(uN);
      return (0, tN.useEffect)((() => (nN(uN), KN.add(nN))), []), NN
    }
    const FN = 800;

    function fN(NN) {
      return function(NN) {
        const [nN, eN] = (0, tN.useState)((() => performance.now() >= NN));
        return (0, tN.useEffect)((() => {
          const nN = NN - performance.now();
          if (nN <= 0) return void eN(!0);
          const tN = window.setTimeout((() => {
            eN(!0)
          }), nN);
          return () => {
            window.clearTimeout(tN)
          }
        }), [NN]), nN
      }(NN + FN)
    }
    let rN = 0,
      dN = 0;

    function LN(NN) {
      (0, tN.useEffect)((() => {
        if (NN) return TN(rN + 1, dN), () => {
          TN(rN - 1, dN)
        }
      }), [NN])
    }

    function BN(NN) {
      (0, tN.useEffect)((() => {
        if (NN) return VN.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          VN.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [NN])
    }

    function jN(NN) {
      (0, tN.useEffect)((() => {
        if (NN) return TN(rN, dN + 1), () => {
          TN(rN, dN - 1)
        }
      }), [NN])
    }

    function TN(NN, nN) {
      rN = NN, dN = nN, VN.d.set({
        isUiHiddenByPostMatch: NN > 0
      });
      const eN = NN + nN > 0;
      eN !== uN && (uN = eN, KN.forEach((NN => {
        NN(eN)
      })))
    }
  },
  37578: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    var tN = eN(37581);

    function ON() {
      return (0, tN.e)("Leave current game and play recording?")
    }
  },
  37595: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      d: () => KN,
      g: () => uN
    });
    var tN = eN(1666),
      ON = eN(11812);
    const VN = "Failed to load recording";

    function uN(NN, nN, eN) {
      var VN;
      console.error(nN), tN.NotificationProvider.showAlertPopup({
        title: NN,
        subtitle: null !== (VN = (0, ON.i)(nN)) && void 0 !== VN ? VN : eN,
        confirmText: "OK"
      })
    }

    function KN(NN) {
      uN(VN, NN, ON.e.cantOpen.text)
    }
  },
  37572: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN,
      h: () => rN,
      j: () => LN
    });
    var tN = eN(77),
      ON = eN(2428),
      VN = eN(37575),
      uN = eN(448);
    const KN = "Someone";
    class HN {
      constructor(NN, nN) {
        this.found = NN, this.scope = nN, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = NN.me, this.myTeam = null === NN.me ? void 0 : NN.teams.get(NN.me), this.subject = NN.ownRecording || "me" === nN ? NN.me : null
      }
      shows(NN) {
        const {
          me: nN,
          myTeam: eN
        } = this, tN = "me" === this.scope;
        switch (NN.kind) {
          case "kill":
            return !tN || NN.killer === nN || NN.victim === nN;
          case "death":
            return !tN || NN.victim === nN;
          case "bed":
            return !tN || NN.breaker === nN || NN.team === eN;
          case "feed":
            return !tN || NN.actor === nN || NN.targetId === nN;
          case "armour":
            return !tN && !this.found.ownRecording || NN.player === nN;
          case "upgrade":
            return !tN && !this.found.ownRecording || NN.team === eN
        }
      }
      marker(NN) {
        const {
          subject: nN
        } = this, eN = null === nN ? void 0 : this.myTeam;
        switch (NN.kind) {
          case "kill": {
            const eN = NN.streak > 0 ? ` \xb7 ${NN.streak} kill streak` : "",
              tN = `${NN.finalKill?"Final kill: ":""}${this.name(NN.killer)} eliminated ${this.name(NN.victim,"you")}${eN}`;
            if (NN.victim === nN) return {
              kr: NN.kr,
              icon: "skull",
              tone: "bad",
              label: tN
            };
            const ON = NN.finalKill ? "star" : NN.streak > 0 ? "fire" : "swords";
            return {
              kr: NN.kr,
              icon: ON,
              tone: NN.killer === nN ? "good" : "neutral",
              label: tN
            }
          }
          case "death":
            return {
              kr: NN.kr, icon: "skull", tone: NN.victim === nN ? "bad" : "neutral", label: `${this.name(NN.victim)} died`
            };
          case "bed": {
            var tN;
            const ON = null === NN.breaker ? null !== (tN = NN.breakerName) && void 0 !== tN ? tN : "Something" : this.name(NN.breaker),
              VN = NN.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,uN.W)(NN.team)} bed`,
              KN = NN.team === eN ? "bad" : NN.breaker === nN && null !== nN ? "good" : "neutral";
            return {
              kr: NN.kr,
              icon: "hammer",
              tone: KN,
              label: `${ON} broke ${VN}`
            }
          }
          case "feed": {
            const nN = null === NN.targetId ? NN.targetName : this.name(NN.targetId, "you"),
              eN = null === nN ? "" : ` \u2192 ${nN}`,
              tN = "" === NN.withItem ? "" : ` (${NN.withItem})`;
            return {
              kr: NN.kr,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(NN.actor)}${eN}${tN}`
            }
          }
          case "armour":
            return {
              kr: NN.kr, icon: "shield", tone: NN.player === nN ? "good" : "neutral", label: `${this.name(NN.player)} got ${NN.material} armour`
            };
          case "upgrade": {
            const nN = NN.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,uN.W)(NN.team)} team`;
            return {
              kr: NN.kr,
              icon: "angles-up",
              tone: NN.team === eN ? "good" : "neutral",
              label: `${nN} upgraded armour to ${NN.tier}`
            }
          }
        }
      }
      name(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return NN === this.me && this.found.ownRecording ? nN : this.found.names.get(NN) || KN
      }
    }
    var FN = eN(1534);
    const fN = new class {
      constructor(NN, nN, eN) {
        this.scan = NN, this.replayId = nN, this.playbackMark = eN, this.listeners = new FN.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(NN, nN) {
        var eN, tN;
        const ON = ++this.opens;
        this.opening.add(ON), this.crop = null;
        const VN = this.startScan(NN, ON);
        try {
          await nN()
        } catch (FN) {
          var uN;
          throw this.opening.delete(ON), null === (uN = this.scanning.get(ON)) || void 0 === uN || uN.abort(), this.showSettled(), FN
        }
        this.opening.delete(ON);
        const KN = this.replayId(),
          HN = this.playbackMark();
        null !== KN && ON > (null !== (eN = null === (tN = this.settled) || void 0 === tN ? void 0 : tN.open) && void 0 !== eN ? eN : this.shownOpen) && (this.settled = {
          open: ON,
          replayId: KN,
          scan: VN,
          openedMark: HN
        }), this.showSettled()
      }
      noteCrop(NN, nN, eN) {
        var tN;
        const ON = (null === (tN = this.shown) || void 0 === tN ? void 0 : tN.replayId) === NN ? this.shown : null;
        this.crop = ON && {
          fromId: NN,
          scan: ON.scan,
          crops: [...ON.crops, {
            start: nN,
            end: eN
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(NN) {
        const {
          crop: nN
        } = this;
        null !== nN && null !== NN && NN !== nN.fromId && (this.crop = null, this.show(NN, nN.scan, nN.crops, null))
      }
      momentsFor(NN) {
        return null !== this.shown && this.shown.replayId === NN ? this.shown.moments : null
      }
      scopeFor(NN) {
        return null !== this.shown && this.shown.replayId === NN ? this.shown.scan.scope : null
      }
      openedMarkFor(NN) {
        return null !== this.shown && this.shown.replayId === NN ? this.shown.openedMark : null
      }
      chooseScope(NN, nN) {
        var eN;
        (null === (eN = this.shown) || void 0 === eN ? void 0 : eN.replayId) === NN && (this.shown.scan.scope = nN, this.changed())
      }
      subscribe(NN) {
        return this.listeners.add(NN)
      }
      startScan(NN, nN) {
        const eN = {
            found: null,
            scope: null
          },
          tN = new AbortController;
        return this.scanning.set(nN, tN), this.scan(NN, tN.signal).then((NN => {
          var nN;
          eN.found = NN, (null === (nN = this.shown) || void 0 === nN ? void 0 : nN.scan) === eN && this.show(this.shown.replayId, eN, this.shown.crops, this.shown.openedMark)
        }), (NN => {
          console.error(NN)
        })).finally((() => {
          this.scanning.delete(nN)
        })), eN
      }
      showSettled() {
        const {
          settled: NN
        } = this;
        if (null !== NN && ![...this.opening].some((nN => nN > NN.open)) && (this.settled = null, this.replayId() === NN.replayId)) {
          for (const [nN, eN] of this.scanning) nN < NN.open && eN.abort();
          this.shownOpen = NN.open, this.show(NN.replayId, NN.scan, [], NN.openedMark)
        }
      }
      show(NN, nN, eN, tN) {
        const ON = nN.found && eN.reduce(((NN, nN) => function(NN, nN, eN) {
          const tN = NN.moments.filter((NN => NN.kr >= nN && NN.kr <= eN)).map((NN => ({
            ...NN,
            kr: NN.kr - nN
          })));
          return {
            ...NN,
            moments: tN
          }
        }(NN, nN.start, nN.end)), nN.found);
        this.shown = {
          replayId: NN,
          scan: nN,
          crops: eN,
          moments: ON,
          openedMark: tN
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((NN => {
          NN()
        }))
      }
    }((async function(NN, nN) {
      var tN;
      if (NN.byteLength > (null !== (tN = (0, VN.c)().maxBytes) && void 0 !== tN ? tN : 1 / 0)) return null;
      const ON = NN.slice(),
        uN = await eN.e(271).then((() => eN(45910)));
      if (nN.aborted) return null;
      const KN = new uN.default;
      return new Promise(((NN, eN) => {
        nN.addEventListener("abort", (() => {
          KN.terminate(), NN(null)
        })), KN.onmessage = nN => {
          KN.terminate(), NN(nN.data)
        }, KN.onerror = NN => {
          KN.terminate(), eN(new Error(`Reading the replay's moments failed: ${NN.message}`))
        }, KN.postMessage(ON, [ON.buffer])
      }))
    }), (() => {
      var NN, nN;
      return null !== (NN = null === (nN = ON.gameBridge.latest("replay")) || void 0 === nN ? void 0 : nN.id) && void 0 !== NN ? NN : null
    }), (() => {
      var NN, nN;
      return null !== (NN = null === (nN = ON.gameBridge.latest("replayEdits")) || void 0 === nN ? void 0 : nN.playbackMark) && void 0 !== NN ? NN : null
    }));

    function rN(NN, nN) {
      return fN.open(NN, (() => (0, VN.c)().open(NN, nN)))
    }

    function dN(NN, nN, eN) {
      fN.noteCrop(NN, nN, eN)
    }

    function LN(NN) {
      const [, nN] = (0, tN.useReducer)((NN => NN + 1), 0);
      (0, tN.useEffect)((() => (nN(), fN.subscribe(nN))), []), (0, tN.useEffect)((() => {
        fN.noteReplayId(NN)
      }), [NN]);
      const eN = fN.momentsFor(NN),
        ON = fN.openedMarkFor(NN),
        VN = fN.scopeFor(NN),
        uN = null === eN || null === eN.me ? "all" : null !== VN && void 0 !== VN ? VN : eN.ownRecording ? "me" : "all",
        FN = (0, tN.useMemo)((() => null === eN ? [] : function(NN, nN) {
          const eN = new HN(NN, null === NN.me ? "all" : nN);
          return NN.moments.filter((NN => eN.shows(NN))).map((NN => eN.marker(NN)))
        }(eN, uN)), [eN, uN]),
        rN = (0, tN.useCallback)((nN => {
          null !== NN && fN.chooseScope(NN, nN)
        }), [NN]);
      return (0, tN.useMemo)((() => {
        if (null === eN || 0 === eN.moments.length) return null;
        const NN = null === eN.me ? null : eN.ownRecording ? "Me" : eN.names.get(eN.me) || KN,
          nN = eN.ownRecording ? null : ON;
        return {
          markers: FN,
          followed: NN,
          scope: uN,
          onScopeChange: rN,
          gameMark: nN
        }
      }), [eN, FN, rN, ON, uN])
    }
  },
  37557: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(2502),
      ON = eN(6131);

    function VN() {
      const NN = (0, ON.k)(),
        nN = (0, tN.g)("replay", (NN => null !== NN));
      return NN || nN
    }
  },
  37566: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => BN,
      e: () => jN,
      h: () => TN
    });
    var tN = eN(2428),
      ON = eN(2468),
      VN = eN(11803),
      uN = eN(11812),
      KN = eN(6131),
      HN = eN(37572),
      FN = eN(37578),
      fN = eN(37587),
      rN = eN(2004);
    let dN = !1;
    const LN = new Set;

    function BN(NN) {
      return LN.has(NN)
    }
    async function jN(NN) {
      await XN(await (0, VN.d)(NN))
    }
    async function TN(NN) {
      if (!dN && hN(NN)) {
        dN = !0;
        try {
          if (!await (0, FN.b)() || !hN(NN)) return;
          const eN = await (0, VN.d)(NN).catch((nN => {
            var eN;
            nN instanceof Error && nN.message === uN.e.matchNotKept.text && (LN.add(NN), (null === (eN = ON.e.values.matchReplay) || void 0 === eN ? void 0 : eN.key) === NN && ON.e.apply({
              matchReplay: null
            }));
            throw nN
          }));
          if (!hN(NN)) return;
          (0, rN.g)();
          const {
            pathname: tN,
            search: KN
          } = window.location;
          tN.startsWith("/play/") && (0, fN.h)(tN + KN);
          try {
            await XN(eN)
          } catch (nN) {
            throw RN() && (0, fN.h)("/"), nN
          }
        } finally {
          dN = !1
        }
      }
    }

    function hN(NN) {
      var nN;
      return (null === (nN = ON.e.values.matchReplay) || void 0 === nN ? void 0 : nN.key) === NN && RN() && !(0, KN.f)()
    }

    function RN() {
      const {
        websocketUrl: NN,
        replay: nN
      } = tN.gameBridge.latest("connectedGame");
      return null !== NN && !nN
    }
    async function XN(NN) {
      (0, KN.g)(!0), await (0, HN.h)(NN.bytes, NN.source), tN.gameBridge.send("setReplayPlaying", !0)
    }
  },
  37406: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(6491),
      ON = eN(6499);

    function VN(NN) {
      let {
        children: nN,
        showing: eN,
        globallyUniqueKey: VN,
        alwaysMountChildren: uN = !1,
        doGameplayStartStopOnShow: KN = !0,
        keepsMovement: HN = !1
      } = NN;
      return (0, ON.e)(!0, eN, VN, HN), (0, tN.e)(KN, eN), eN || uN ? nN : null
    }
  },
  37602: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      f: () => FN,
      j: () => fN,
      n: () => rN,
      q: () => dN,
      s: () => XN
    });
    var tN = eN(77),
      ON = eN(4651),
      VN = eN(4130),
      uN = eN(27),
      KN = eN(6145);
    const HN = 8,
      FN = "InGameHeaderContainer",
      fN = "TopRightElements",
      rN = "TopRightAlerts";

    function dN(NN) {
      const [nN] = (0, ON.b)(), [eN, VN] = (0, tN.useState)(!1);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const nN = document.querySelector(`.${FN}`),
          eN = document.querySelector(`.${fN}`),
          tN = () => {
            const tN = NN.getBoundingClientRect(),
              ON = nN ? nN.getBoundingClientRect().right : 0,
              uN = eN ? eN.getBoundingClientRect().left : window.innerWidth,
              KN = tN.left < ON + HN,
              FN = tN.right > uN - HN;
            VN(KN || FN)
          };
        tN();
        const ON = new ResizeObserver(tN);
        return ON.observe(NN), nN && ON.observe(nN), eN && ON.observe(eN), () => {
          ON.disconnect()
        }
      }), [NN, nN]), eN
    }
    const LN = `.InGameUi .${FN}`,
      BN = [LN, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jN = `.InGameUi .${fN}`,
      TN = `${jN} .${KN.b}`,
      hN = 1e3,
      RN = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function XN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN,
        eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KN, FN] = (0, tN.useState)(RN), fN = (0, tN.useRef)(null);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const tN = new ResizeObserver((() => {
          YN()
        }));
        tN.observe(NN), nN && nN !== NN && tN.observe(nN);
        let KN = [],
          dN = null;

        function RN(NN, nN, eN) {
          FN((tN => tN.top === NN && tN.bottom === nN && tN.belowToasts === eN ? tN : {
            top: NN,
            bottom: nN,
            belowToasts: eN
          }))
        }

        function XN(NN) {
          var eN, tN;
          const ON = null !== (eN = null === nN || void 0 === nN || null === (tN = nN.offsetParent) || void 0 === tN ? void 0 : tN.getBoundingClientRect().top) && void 0 !== eN ? eN : 0;
          return Math.ceil(NN + HN / 2) - Math.round(ON)
        }

        function YN() {
          var nN;
          const VN = NN.getBoundingClientRect(),
            uN = Math.ceil(VN.bottom),
            FN = function() {
              var NN, nN;
              const eN = BN.map((NN => document.querySelector(NN))).filter((NN => null !== NN));
              dN = ON ? document.querySelector(TN) : null;
              const VN = null === (NN = dN) || void 0 === NN ? void 0 : NN.closest(jN),
                uN = null === (nN = dN) || void 0 === nN ? void 0 : nN.closest(`.${rN}`),
                HN = dN && VN && uN ? [...eN, dN, VN, uN] : eN;
              for (const ON of HN) KN.includes(ON) || tN.observe(ON);
              for (const ON of KN) HN.includes(ON) || tN.unobserve(ON);
              return KN = HN, eN
            }(),
            fN = function(NN) {
              if (!dN) return null;
              const nN = dN.getBoundingClientRect();
              return nN.height <= 0 ? null : Array.from(dN.querySelectorAll(".NotificationToast")).some((nN => {
                const eN = nN.getBoundingClientRect();
                return eN.width > 0 && NN.left < eN.right + HN && NN.right > eN.left - HN
              })) ? XN(nN.bottom) : null
            }(VN),
            hN = FN.filter((NN => {
              const nN = NN.getBoundingClientRect();
              return nN.width > 0 && nN.height > 0 && VN.left < nN.right + HN && VN.right > nN.left - HN
            }));
          if (0 === hN.length && !eN) return void RN(null, uN, fN);
          const YN = FN.find((NN => NN.matches(LN)));
          RN(XN(Math.max(null !== (nN = null === YN || void 0 === YN ? void 0 : YN.getBoundingClientRect().bottom) && void 0 !== nN ? nN : 0, ...hN.map((NN => NN.getBoundingClientRect().bottom)))), uN, fN)
        }
        fN.current = YN;
        const gN = setInterval(YN, hN);
        YN(), window.addEventListener("resize", YN);
        const JN = (0, uN.l)(VN.f, YN);
        return () => {
          fN.current = null, tN.disconnect(), clearInterval(gN), window.removeEventListener("resize", YN), JN()
        }
      }), [NN, nN, eN, ON]), (0, tN.useLayoutEffect)((() => {
        var NN;
        null === (NN = fN.current) || void 0 === NN || NN.call(fN)
      }), [KN.top, KN.belowToasts]), KN
    }
  },
  11803: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => jN,
      h: () => BN,
      k: () => LN,
      l: () => dN
    });
    const tN = {
      reason: "matchNotKept"
    };
    const ON = "replays/m/",
      VN = "A-Za-z0-9_",
      uN = new RegExp(`^${ON.replace(/\//g,"\\/")}\\d{8}\\/[${VN}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var KN = eN(730),
      HN = eN(1862),
      FN = eN(133),
      fN = eN(1375),
      rN = eN(11812);

    function dN() {
      const NN = FN.currentUrl.getSearchParam(FN.MATCH_REPLAY_PARAM);
      return null === NN ? null : (FN.currentUrl.removeSearchParam(FN.MATCH_REPLAY_PARAM), function(NN) {
        return "string" === typeof NN && uN.test(NN)
      }(NN) ? NN : null)
    }

    function LN() {
      return FN.currentUrl.getSearchParam(FN.MATCH_REPLAY_PARAM)
    }

    function BN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LN();
      if (null === nN) return NN;
      const eN = new URL(NN, window.location.origin);
      return eN.searchParams.set(FN.MATCH_REPLAY_PARAM, nN), eN.pathname + eN.search + eN.hash
    }
    async function jN(NN) {
      (0, rN.h)(rN.e.matchDownloading);
      try {
        return {
          bytes: await HN.d.getMatchReplay(await fN.userContextManager.getCurrentUserContext(), NN),
          source: {
            fileName: NN.slice(NN.lastIndexOf("/") + 1)
          }
        }
      } catch (eN) {
        const NN = eN instanceof KN.e && 435 === eN.httpCode && ("object" === typeof(nN = eN.responseBody) && null !== nN && nN.reason === tN.reason) ? rN.e.matchNotKept : rN.e.matchDownloadFailed;
        throw new Error(NN.text, {
          cause: eN
        })
      } finally {
        (0, rN.f)(rN.e.matchDownloading)
      }
      var nN
    }
  },
  37587: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      f: () => VN,
      h: () => ON
    });
    let tN = "/";

    function ON(NN) {
      tN = NN
    }

    function VN() {
      return tN
    }
    let uN = !1;
    async function KN(NN, nN) {
      if (!uN) {
        uN = !0;
        try {
          const [{
            reloadBloxd: tN
          }, {
            NotificationProvider: ON
          }] = await Promise.all([Promise.resolve().then((() => eN(2152))), Promise.resolve().then((() => eN(1666)))]);
          if (!NN || !0 === await ON.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void tN(nN)
        } catch (tN) {
          console.error("Leaving the replay failed", tN)
        }
        uN = !1
      }
    }
  },
  37581: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      e: () => uN
    });
    var tN = eN(2428),
      ON = eN(1666);
    async function VN(NN) {
      return !0 === await ON.NotificationProvider.showPromptPopup({
        title: NN,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function uN(NN) {
      return null === tN.gameBridge.latest("connectedGame").websocketUrl || VN(NN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);