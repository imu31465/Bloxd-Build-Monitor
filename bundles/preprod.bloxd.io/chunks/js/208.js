export const id = 208;
export const ids = [208];
export const modules = {
  37516: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => KT,
      h: () => jT,
      i: () => qT,
      k: () => PT
    });
    var dT = NT(78),
      yT = NT(425),
      rT = NT(4081),
      xT = NT(1501),
      YT = NT(1828),
      GT = NT(1763),
      oT = NT(1414),
      VT = NT(26),
      hT = NT(37525),
      mT = NT(37534),
      WT = NT(37576);
    const BT = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function FT(TT, wT) {
      const NT = 0 === TT.kills ? null : wT(1 === TT.kills && TT.finalKill ? "postMatch:potgFinalKill" : BT[Math.min(TT.kills, BT.length - 1)]);
      if (0 === TT.beds) return null !== NT && void 0 !== NT ? NT : "";
      if (null === NT) return 1 === TT.beds ? wT("postMatch:potgBedBreak") : wT("postMatch:potgBedBreaks", {
        count: String(TT.beds)
      });
      const dT = 1 === TT.beds ? wT("postMatch:potgBedBreakJoined") : wT("postMatch:potgBedBreaks", {
        count: String(TT.beds)
      });
      return wT("postMatch:potgKillsAndBeds", {
        kills: NT,
        beds: dT
      })
    }
    var RT = NT(37580),
      ST = NT(1826),
      AT = NT(37589),
      DT = NT(4203),
      MT = NT(6174),
      uT = NT(32);
    const fT = "--below-hud",
      kT = `.InGameUi .${AT.r}`,
      XT = [`${kT} .UiRequests`, `${kT} .${MT.c}`, `body > .${MT.e}`, ".InGameUi .ChatInputWrapper"],
      UT = [".InGameUi .Chat"],
      lT = "data-hidden-under-hud";

    function bT(TT, wT) {
      (0, dT.useLayoutEffect)((() => {
        const NT = TT.current;
        if (!wT || null === NT) return;
        const dT = new ResizeObserver((() => {
          xT()
        }));
        let yT = [];

        function rT(TT) {
          return TT.map((TT => document.querySelector(TT))).filter((TT => null !== TT))
        }

        function xT() {
          var TT;
          const wT = function() {
              const TT = rT(XT),
                wT = [...TT, ...rT(UT)];
              for (const NT of wT) yT.includes(NT) || dT.observe(NT);
              for (const NT of yT) wT.includes(NT) || dT.unobserve(NT);
              return yT = wT, TT
            }(),
            xT = NT.offsetParent;
          if (NT.style.removeProperty(fT), NT.removeAttribute(lT), null === xT) return;
          const YT = NT.getBoundingClientRect(),
            GT = xT.getBoundingClientRect(),
            oT = function(TT, wT, NT) {
              const dT = wT.filter((wT => wT.height > 0 && wT.left < TT.right && wT.right > TT.left));
              let yT = TT.top,
                rT = !1;
              for (let xT = 0; xT <= dT.length; xT++) {
                const wT = yT + TT.height,
                  NT = dT.filter((TT => TT.top < wT && TT.bottom + AT.m > yT));
                if (0 === NT.length) break;
                yT = Math.max(...NT.map((TT => TT.bottom + AT.m))), rT = !0
              }
              return rT ? Math.ceil(yT - NT.top) : null
            }(YT, wT.map((TT => TT.getBoundingClientRect())), GT);
          if (null === oT) return;
          NT.style.setProperty(fT, `${oT}px`);
          const VT = null === (TT = document.querySelector(".InGameUi .JoystickBase")) || void 0 === TT ? void 0 : TT.getBoundingClientRect(),
            hT = GT.top + oT;
          (void 0 !== VT && VT.height > 0 && VT.left < YT.right && VT.right > YT.left && VT.top < hT + YT.height && VT.bottom > hT || oT + YT.height > .5 * GT.height + AT.m) && NT.setAttribute(lT, "")
        }
        dT.observe(NT);
        for (const TT of document.querySelectorAll(`${kT}, ${kT} .${AT.u}`)) dT.observe(TT);
        xT();
        const YT = setInterval(xT, 1e3);
        window.addEventListener("resize", xT);
        const GT = (0, uT.i)(DT.f, xT);
        return () => {
          dT.disconnect(), clearInterval(YT), window.removeEventListener("resize", xT), GT(), NT.style.removeProperty(fT), NT.removeAttribute(lT)
        }
      }), [TT, wT])
    }
    NT(2461);
    var gT = NT(1513);
    let eT = null;
    const LT = new Set;

    function ET(TT) {
      eT = TT;
      for (const wT of LT) wT()
    }

    function iT() {
      const TT = PT(),
        wT = function() {
          const [TT, wT] = (0, dT.useState)(eT);
          return (0, dT.useEffect)((() => {
            const TT = () => {
              wT(eT)
            };
            return LT.add(TT), TT(), () => {
              LT.delete(TT)
            }
          }), []), TT
        }(),
        NT = (0, RT.g)(),
        yT = (0, hT.b)(),
        {
          isUiHidden: rT
        } = (0, VT.i)(["isUiHidden"]);
      return null === TT || wT === TT.key || NT || yT || rT ? null : TT
    }

    function cT() {
      const {
        isTouchScreen: TT,
        openEverythingMenuName: wT
      } = (0, VT.i)(["isTouchScreen", "openEverythingMenuName"]);
      return !TT && null !== wT && wT !== yT.i.SHOP
    }
    const KT = (0, dT.memo)((function() {
      const TT = iT(),
        wT = cT(),
        NT = null !== TT && !wT,
        yT = (0, dT.useRef)(null);
      return bT(yT, NT), NT ? (0, gT.jsx)("div", {
        ref: yT,
        className: "MatchReplayCardStandalone",
        children: (0, gT.jsx)(qT, {
          offer: TT,
          escHint: !0,
          close: () => {
            ET(TT.key)
          }
        })
      }) : null
    }));

    function jT() {
      const TT = iT(),
        wT = cT(),
        {
          crosshairGameView: NT
        } = (0, VT.i)(["crosshairGameView"]);
      return null === TT || !wT || NT ? null : (0, gT.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, gT.jsx)(qT, {
          offer: TT,
          close: () => {
            ET(TT.key)
          }
        })
      })
    }

    function PT() {
      const TT = (0, rT.l)("matchReplay");
      return null !== TT && (0, mT.c)(TT.key) ? null : TT
    }

    function qT(TT) {
      let {
        offer: wT,
        close: NT,
        escHint: dT = !1
      } = TT;
      const {
        t: yT
      } = (0, oT.G)(), rT = (0, ST.j)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: hT
      } = (0, VT.i)(["isTouchScreen"]);
      return (0, gT.jsxs)(xT.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== wT.play && (0, gT.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, gT.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: yT("postMatch:playOfTheGame", {
              name: wT.play.name
            })
          }), (0, gT.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: FT(wT.play, yT)
          })]
        }), (0, gT.jsxs)(YT.j, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var TT, NT;
            (0, mT.i)(wT.key, null !== (TT = null === (NT = wT.play) || void 0 === NT ? void 0 : NT.playerEntityId) && void 0 !== TT ? TT : null).catch(WT.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [dT && rT && !hT && (0, gT.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, gT.jsx)(GT.d, {
            name: "play"
          }), " ", null !== wT.play ? yT("postMatch:watch") : yT("postMatch:watchMatch")]
        }), void 0 !== NT && (0, gT.jsx)(YT.k, {
          className: "MatchReplayCardClose",
          onClick: NT,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  37580: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => BT,
      c: () => FT,
      g: () => GT,
      j: () => VT,
      n: () => WT
    });
    var dT = NT(78),
      yT = NT(1544),
      rT = NT(26);
    let xT = !1;
    const YT = new yT.b;

    function GT() {
      const [TT, wT] = (0, dT.useState)(xT);
      return (0, dT.useEffect)((() => (wT(xT), YT.add(wT))), []), TT
    }
    const oT = 800;

    function VT(TT) {
      return function(TT) {
        const [wT, NT] = (0, dT.useState)((() => performance.now() >= TT));
        return (0, dT.useEffect)((() => {
          const wT = TT - performance.now();
          if (wT <= 0) return void NT(!0);
          const dT = window.setTimeout((() => {
            NT(!0)
          }), wT);
          return () => {
            window.clearTimeout(dT)
          }
        }), [TT]), wT
      }(TT + oT)
    }
    let hT = 0,
      mT = 0;

    function WT(TT) {
      (0, dT.useEffect)((() => {
        if (TT) return RT(hT + 1, mT), () => {
          RT(hT - 1, mT)
        }
      }), [TT])
    }

    function BT(TT) {
      (0, dT.useEffect)((() => {
        if (TT) return rT.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          rT.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [TT])
    }

    function FT(TT) {
      (0, dT.useEffect)((() => {
        if (TT) return RT(hT, mT + 1), () => {
          RT(hT, mT - 1)
        }
      }), [TT])
    }

    function RT(TT, wT) {
      hT = TT, mT = wT, rT.b.set({
        isUiHiddenByPostMatch: TT > 0
      });
      const NT = TT + wT > 0;
      NT !== xT && (xT = NT, YT.forEach((TT => {
        TT(NT)
      })))
    }
  },
  37553: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT
    });
    var dT = NT(37559);

    function yT() {
      return (0, dT.f)("Leave current game and play recording?")
    }
  },
  37576: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT,
      g: () => YT,
      j: () => xT
    });
    var dT = NT(1720),
      yT = NT(11707);
    const rT = "Failed to load recording";

    function xT(TT, wT, NT) {
      var rT;
      console.error(wT), dT.NotificationProvider.showAlertPopup({
        title: TT,
        subtitle: null !== (rT = (0, yT.j)(wT)) && void 0 !== rT ? rT : NT,
        confirmText: "OK"
      })
    }

    function YT(TT) {
      xT(rT, TT, yT.e.cantOpen.text)
    }
  },
  37542: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => mT,
      f: () => hT,
      i: () => WT
    });
    var dT = NT(78),
      yT = NT(2496),
      rT = NT(37548),
      xT = NT(433);
    const YT = "Someone";
    class GT {
      constructor(TT, wT) {
        this.found = TT, this.scope = wT, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = TT.me, this.myTeam = null === TT.me ? void 0 : TT.teams.get(TT.me), this.subject = TT.ownRecording || "me" === wT ? TT.me : null
      }
      shows(TT) {
        const {
          me: wT,
          myTeam: NT
        } = this, dT = "me" === this.scope;
        switch (TT.kind) {
          case "kill":
            return !dT || TT.killer === wT || TT.victim === wT;
          case "death":
            return !dT || TT.victim === wT;
          case "bed":
            return !dT || TT.breaker === wT || TT.team === NT;
          case "feed":
            return !dT || TT.actor === wT || TT.targetId === wT;
          case "armour":
            return !dT && !this.found.ownRecording || TT.player === wT;
          case "upgrade":
            return !dT && !this.found.ownRecording || TT.team === NT
        }
      }
      marker(TT) {
        const {
          subject: wT
        } = this, NT = null === wT ? void 0 : this.myTeam;
        switch (TT.kind) {
          case "kill": {
            const NT = TT.streak > 0 ? ` \xb7 ${TT.streak} kill streak` : "",
              dT = `${TT.finalKill?"Final kill: ":""}${this.name(TT.killer)} eliminated ${this.name(TT.victim,"you")}${NT}`;
            if (TT.victim === wT) return {
              wm: TT.wm,
              icon: "skull",
              tone: "bad",
              label: dT
            };
            const yT = TT.finalKill ? "star" : TT.streak > 0 ? "fire" : "swords";
            return {
              wm: TT.wm,
              icon: yT,
              tone: TT.killer === wT ? "good" : "neutral",
              label: dT
            }
          }
          case "death":
            return {
              wm: TT.wm, icon: "skull", tone: TT.victim === wT ? "bad" : "neutral", label: `${this.name(TT.victim)} died`
            };
          case "bed": {
            var dT;
            const yT = null === TT.breaker ? null !== (dT = TT.breakerName) && void 0 !== dT ? dT : "Something" : this.name(TT.breaker),
              rT = TT.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,xT.J)(TT.team)} bed`,
              YT = TT.team === NT ? "bad" : TT.breaker === wT && null !== wT ? "good" : "neutral";
            return {
              wm: TT.wm,
              icon: "hammer",
              tone: YT,
              label: `${yT} broke ${rT}`
            }
          }
          case "feed": {
            const wT = null === TT.targetId ? TT.targetName : this.name(TT.targetId, "you"),
              NT = null === wT ? "" : ` \u2192 ${wT}`,
              dT = "" === TT.withItem ? "" : ` (${TT.withItem})`;
            return {
              wm: TT.wm,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(TT.actor)}${NT}${dT}`
            }
          }
          case "armour":
            return {
              wm: TT.wm, icon: "shield", tone: TT.player === wT ? "good" : "neutral", label: `${this.name(TT.player)} got ${TT.material} armour`
            };
          case "upgrade": {
            const wT = TT.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,xT.J)(TT.team)} team`;
            return {
              wm: TT.wm,
              icon: "angles-up",
              tone: TT.team === NT ? "good" : "neutral",
              label: `${wT} upgraded armour to ${TT.tier}`
            }
          }
        }
      }
      name(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return TT === this.me && this.found.ownRecording ? wT : this.found.names.get(TT) || YT
      }
    }
    var oT = NT(1544);
    const VT = new class {
      constructor(TT, wT, NT) {
        this.scan = TT, this.replayId = wT, this.playbackMark = NT, this.listeners = new oT.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(TT, wT) {
        var NT, dT;
        const yT = ++this.opens;
        this.opening.add(yT), this.crop = null;
        const rT = this.startScan(TT, yT);
        try {
          await wT()
        } catch (oT) {
          var xT;
          throw this.opening.delete(yT), null === (xT = this.scanning.get(yT)) || void 0 === xT || xT.abort(), this.showSettled(), oT
        }
        this.opening.delete(yT);
        const YT = this.replayId(),
          GT = this.playbackMark();
        null !== YT && yT > (null !== (NT = null === (dT = this.settled) || void 0 === dT ? void 0 : dT.open) && void 0 !== NT ? NT : this.shownOpen) && (this.settled = {
          open: yT,
          replayId: YT,
          scan: rT,
          openedMark: GT
        }), this.showSettled()
      }
      noteCrop(TT, wT, NT) {
        var dT;
        const yT = (null === (dT = this.shown) || void 0 === dT ? void 0 : dT.replayId) === TT ? this.shown : null;
        this.crop = yT && {
          fromId: TT,
          scan: yT.scan,
          crops: [...yT.crops, {
            start: wT,
            end: NT
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(TT) {
        const {
          crop: wT
        } = this;
        null !== wT && null !== TT && TT !== wT.fromId && (this.crop = null, this.show(TT, wT.scan, wT.crops, null))
      }
      momentsFor(TT) {
        return null !== this.shown && this.shown.replayId === TT ? this.shown.moments : null
      }
      scopeFor(TT) {
        return null !== this.shown && this.shown.replayId === TT ? this.shown.scan.scope : null
      }
      openedMarkFor(TT) {
        return null !== this.shown && this.shown.replayId === TT ? this.shown.openedMark : null
      }
      chooseScope(TT, wT) {
        var NT;
        (null === (NT = this.shown) || void 0 === NT ? void 0 : NT.replayId) === TT && (this.shown.scan.scope = wT, this.changed())
      }
      subscribe(TT) {
        return this.listeners.add(TT)
      }
      startScan(TT, wT) {
        const NT = {
            found: null,
            scope: null
          },
          dT = new AbortController;
        return this.scanning.set(wT, dT), this.scan(TT, dT.signal).then((TT => {
          var wT;
          NT.found = TT, (null === (wT = this.shown) || void 0 === wT ? void 0 : wT.scan) === NT && this.show(this.shown.replayId, NT, this.shown.crops, this.shown.openedMark)
        }), (TT => {
          console.error(TT)
        })).finally((() => {
          this.scanning.delete(wT)
        })), NT
      }
      showSettled() {
        const {
          settled: TT
        } = this;
        if (null !== TT && ![...this.opening].some((wT => wT > TT.open)) && (this.settled = null, this.replayId() === TT.replayId)) {
          for (const [wT, NT] of this.scanning) wT < TT.open && NT.abort();
          this.shownOpen = TT.open, this.show(TT.replayId, TT.scan, [], TT.openedMark)
        }
      }
      show(TT, wT, NT, dT) {
        const yT = wT.found && NT.reduce(((TT, wT) => function(TT, wT, NT) {
          const dT = TT.moments.filter((TT => TT.wm >= wT && TT.wm <= NT)).map((TT => ({
            ...TT,
            wm: TT.wm - wT
          })));
          return {
            ...TT,
            moments: dT
          }
        }(TT, wT.start, wT.end)), wT.found);
        this.shown = {
          replayId: TT,
          scan: wT,
          crops: NT,
          moments: yT,
          openedMark: dT
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((TT => {
          TT()
        }))
      }
    }((async function(TT, wT) {
      var dT;
      if (TT.byteLength > (null !== (dT = (0, rT.d)().maxBytes) && void 0 !== dT ? dT : 1 / 0)) return null;
      const yT = TT.slice(),
        xT = await NT.e(282).then((() => NT(43354)));
      if (wT.aborted) return null;
      const YT = new xT.default;
      return new Promise(((TT, NT) => {
        wT.addEventListener("abort", (() => {
          YT.terminate(), TT(null)
        })), YT.onmessage = wT => {
          YT.terminate(), TT(wT.data)
        }, YT.onerror = TT => {
          YT.terminate(), NT(new Error(`Reading the replay's moments failed: ${TT.message}`))
        }, YT.postMessage(yT, [yT.buffer])
      }))
    }), (() => {
      var TT, wT;
      return null !== (TT = null === (wT = yT.gameBridge.latest("replay")) || void 0 === wT ? void 0 : wT.id) && void 0 !== TT ? TT : null
    }), (() => {
      var TT, wT;
      return null !== (TT = null === (wT = yT.gameBridge.latest("replayEdits")) || void 0 === wT ? void 0 : wT.playbackMark) && void 0 !== TT ? TT : null
    }));

    function hT(TT, wT) {
      return VT.open(TT, (() => (0, rT.d)().open(TT, wT)))
    }

    function mT(TT, wT, NT) {
      VT.noteCrop(TT, wT, NT)
    }

    function WT(TT) {
      const [, wT] = (0, dT.useReducer)((TT => TT + 1), 0);
      (0, dT.useEffect)((() => (wT(), VT.subscribe(wT))), []), (0, dT.useEffect)((() => {
        VT.noteReplayId(TT)
      }), [TT]);
      const NT = VT.momentsFor(TT),
        yT = VT.openedMarkFor(TT),
        rT = VT.scopeFor(TT),
        xT = null === NT || null === NT.me ? "all" : null !== rT && void 0 !== rT ? rT : NT.ownRecording ? "me" : "all",
        oT = (0, dT.useMemo)((() => null === NT ? [] : function(TT, wT) {
          const NT = new GT(TT, null === TT.me ? "all" : wT);
          return TT.moments.filter((TT => NT.shows(TT))).map((TT => NT.marker(TT)))
        }(NT, xT)), [NT, xT]),
        hT = (0, dT.useCallback)((wT => {
          null !== TT && VT.chooseScope(TT, wT)
        }), [TT]);
      return (0, dT.useMemo)((() => {
        if (null === NT || 0 === NT.moments.length) return null;
        const TT = null === NT.me ? null : NT.ownRecording ? "Me" : NT.names.get(NT.me) || YT,
          wT = NT.ownRecording ? null : yT;
        return {
          markers: oT,
          followed: TT,
          scope: xT,
          onScopeChange: hT,
          gameMark: wT
        }
      }), [NT, oT, hT, yT, xT])
    }
  },
  37525: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT
    });
    var dT = NT(2541),
      yT = NT(6150);

    function rT() {
      const TT = (0, yT.l)(),
        wT = (0, dT.i)("replay", (TT => null !== TT));
      return TT || wT
    }
  },
  37534: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => BT,
      f: () => FT,
      i: () => RT
    });
    var dT = NT(2496),
      yT = NT(2517),
      rT = NT(11699),
      xT = NT(11707),
      YT = NT(6150),
      GT = NT(37542),
      oT = NT(37553),
      VT = NT(37567),
      hT = NT(2026);
    let mT = !1;
    const WT = new Set;

    function BT(TT) {
      return WT.has(TT)
    }
    async function FT(TT) {
      await DT(await (0, rT.d)(TT))
    }
    async function RT(TT, wT) {
      if (!mT && ST(TT)) {
        mT = !0;
        try {
          if (!await (0, oT.c)() || !ST(TT)) return;
          const dT = await (0, rT.d)(TT).catch((wT => {
            var NT;
            wT instanceof Error && wT.message === xT.e.matchNotKept.text && (WT.add(TT), (null === (NT = yT.b.values.matchReplay) || void 0 === NT ? void 0 : NT.key) === TT && yT.b.apply({
              matchReplay: null
            }));
            throw wT
          }));
          if (!ST(TT)) return;
          (0, hT.i)();
          const {
            pathname: YT,
            search: GT
          } = window.location;
          YT.startsWith("/play/") && (0, VT.i)(YT + GT);
          try {
            await DT({
              bytes: dT.bytes,
              source: {
                ...dT.source,
                followEntityId: wT
              }
            })
          } catch (NT) {
            throw AT() && (0, VT.i)("/"), NT
          }
        } finally {
          mT = !1
        }
      }
    }

    function ST(TT) {
      var wT;
      return (null === (wT = yT.b.values.matchReplay) || void 0 === wT ? void 0 : wT.key) === TT && AT() && !(0, YT.f)()
    }

    function AT() {
      const {
        websocketUrl: TT,
        replay: wT
      } = dT.gameBridge.latest("connectedGame");
      return null !== TT && !wT
    }
    async function DT(TT) {
      (0, YT.i)(!0), await (0, GT.f)(TT.bytes, TT.source), dT.gameBridge.send("setReplayPlaying", !0)
    }
  },
  37346: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    var dT = NT(6498),
      yT = NT(6485);

    function rT(TT) {
      let {
        children: wT,
        showing: NT,
        globallyUniqueKey: rT,
        alwaysMountChildren: xT = !1,
        doGameplayStartStopOnShow: YT = !0,
        keepsMovement: GT = !1
      } = TT;
      return (0, yT.b)(!0, NT, rT, GT), (0, dT.e)(YT, NT), NT || xT ? wT : null
    }
  },
  37589: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => MT,
      B: () => uT,
      E: () => mT,
      F: () => UT,
      c: () => AT,
      e: () => ST,
      g: () => FT,
      i: () => RT,
      m: () => GT,
      n: () => oT,
      r: () => VT,
      u: () => hT,
      w: () => DT
    });
    var dT = NT(78),
      yT = NT(4720),
      rT = NT(4203),
      xT = NT(32),
      YT = NT(6174);
    const GT = 8,
      oT = "InGameHeaderContainer",
      VT = "TopRightElements",
      hT = "TopRightAlerts";

    function mT(TT) {
      const [wT] = (0, yT.e)(), [NT, rT] = (0, dT.useState)(!1);
      return (0, dT.useLayoutEffect)((() => {
        if (!TT) return;
        const wT = document.querySelector(`.${oT}`),
          NT = document.querySelector(`.${VT}`),
          dT = () => {
            const dT = TT.getBoundingClientRect(),
              yT = wT ? wT.getBoundingClientRect().right : 0,
              xT = NT ? NT.getBoundingClientRect().left : window.innerWidth,
              YT = dT.left < yT + GT,
              oT = dT.right > xT - GT;
            rT(YT || oT)
          };
        dT();
        const yT = new ResizeObserver(dT);
        return yT.observe(TT), wT && yT.observe(wT), NT && yT.observe(NT), () => {
          yT.disconnect()
        }
      }), [TT, wT]), NT
    }
    const WT = `.InGameUi .${oT}`,
      BT = [WT, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      FT = `.InGameUi .${VT}`,
      RT = `${FT} .${YT.c}`,
      ST = "cornerPushed",
      AT = 1e3;

    function DT(TT, wT, NT) {
      for (const dT of NT) wT.includes(dT) || TT.observe(dT);
      for (const dT of wT) NT.includes(dT) || TT.unobserve(dT);
      return NT
    }

    function MT(TT, wT) {
      return fT(TT).some((TT => kT(TT, wT)))
    }

    function uT(TT, wT) {
      return fT(TT).some((TT => {
        var NT;
        return TT.getBoundingClientRect().bottom > wT.top && 0 !== (null === (NT = TT.closest(`.${YT.h}-exit`)) || void 0 === NT ? void 0 : NT.getBoundingClientRect().height) && kT(TT, wT)
      }))
    }

    function fT(TT) {
      return Array.from(TT.querySelectorAll(`:scope > .${YT.h} .NotificationToast`))
    }

    function kT(TT, wT) {
      const NT = TT.getBoundingClientRect(),
        dT = new DOMMatrixReadOnly(getComputedStyle(TT).transform).m41;
      return NT.width > 0 && wT.left < NT.right - dT + GT && wT.right > NT.left - dT - GT
    }
    const XT = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function UT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT,
        NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        yT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [YT, oT] = (0, dT.useState)(XT), VT = (0, dT.useRef)(null);
      return (0, dT.useLayoutEffect)((() => {
        if (!TT) return;
        const dT = new ResizeObserver((() => {
          fT()
        }));
        dT.observe(TT), wT && wT !== TT && dT.observe(wT);
        let YT = [],
          mT = null;

        function ST(TT, wT, NT) {
          oT((dT => dT.top === TT && dT.bottom === wT && dT.belowToasts === NT ? dT : {
            top: TT,
            bottom: wT,
            belowToasts: NT
          }))
        }

        function uT(TT) {
          var NT, dT;
          const yT = null !== (NT = null === wT || void 0 === wT || null === (dT = wT.offsetParent) || void 0 === dT ? void 0 : dT.getBoundingClientRect().top) && void 0 !== NT ? NT : 0;
          return Math.ceil(TT + GT / 2) - Math.round(yT)
        }

        function fT() {
          var wT;
          const rT = TT.getBoundingClientRect(),
            xT = Math.ceil(rT.bottom),
            oT = function() {
              var TT, wT;
              const NT = BT.map((TT => document.querySelector(TT))).filter((TT => null !== TT));
              mT = yT ? document.querySelector(RT) : null;
              const rT = null === (TT = mT) || void 0 === TT ? void 0 : TT.closest(FT),
                xT = null === (wT = mT) || void 0 === wT ? void 0 : wT.closest(`.${hT}`);
              return YT = DT(dT, YT, mT && rT && xT ? [...NT, mT, rT, xT] : NT), NT
            }(),
            VT = function(TT) {
              if (!mT) return null;
              const wT = mT.getBoundingClientRect();
              return wT.height <= 0 ? null : MT(mT, TT) ? uT(wT.bottom) : null
            }(rT),
            AT = oT.filter((TT => {
              const wT = TT.getBoundingClientRect();
              return wT.width > 0 && wT.height > 0 && rT.left < wT.right + GT && rT.right > wT.left - GT
            }));
          if (0 === AT.length && !NT) return void ST(null, xT, VT);
          const fT = oT.find((TT => TT.matches(WT)));
          ST(uT(Math.max(null !== (wT = null === fT || void 0 === fT ? void 0 : fT.getBoundingClientRect().bottom) && void 0 !== wT ? wT : 0, ...AT.map((TT => TT.getBoundingClientRect().bottom)))), xT, VT)
        }
        VT.current = fT;
        const kT = setInterval(fT, AT);
        fT(), window.addEventListener("resize", fT);
        const XT = (0, xT.i)(rT.f, fT);
        return () => {
          VT.current = null, dT.disconnect(), clearInterval(kT), window.removeEventListener("resize", fT), XT()
        }
      }), [TT, wT, NT, yT]), (0, dT.useLayoutEffect)((() => {
        var TT;
        null === (TT = VT.current) || void 0 === TT || TT.call(VT)
      }), [YT.top, YT.belowToasts]), YT
    }
  },
  11699: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => FT,
      f: () => BT,
      i: () => WT,
      l: () => mT
    });
    const dT = {
      reason: "matchNotKept"
    };
    const yT = "replays/m/",
      rT = "A-Za-z0-9_",
      xT = new RegExp(`^${yT.replace(/\//g,"\\/")}\\d{8}\\/[${rT}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var YT = NT(714),
      GT = NT(1876),
      oT = NT(129),
      VT = NT(1345),
      hT = NT(11707);

    function mT() {
      const TT = oT.currentUrl.getSearchParam(oT.MATCH_REPLAY_PARAM);
      return null === TT ? null : (oT.currentUrl.removeSearchParam(oT.MATCH_REPLAY_PARAM), function(TT) {
        return "string" === typeof TT && xT.test(TT)
      }(TT) ? TT : null)
    }

    function WT() {
      return oT.currentUrl.getSearchParam(oT.MATCH_REPLAY_PARAM)
    }

    function BT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WT();
      if (null === wT) return TT;
      const NT = new URL(TT, window.location.origin);
      return NT.searchParams.set(oT.MATCH_REPLAY_PARAM, wT), NT.pathname + NT.search + NT.hash
    }
    async function FT(TT) {
      (0, hT.i)(hT.e.matchDownloading);
      try {
        return {
          bytes: await GT.e.getMatchReplay(await VT.userContextManager.getCurrentUserContext(), TT),
          source: {
            fileName: TT.slice(TT.lastIndexOf("/") + 1)
          }
        }
      } catch (NT) {
        const TT = NT instanceof YT.e && 435 === NT.httpCode && ("object" === typeof(wT = NT.responseBody) && null !== wT && wT.reason === dT.reason) ? hT.e.matchNotKept : hT.e.matchDownloadFailed;
        throw new Error(TT.text, {
          cause: NT
        })
      } finally {
        (0, hT.h)(hT.e.matchDownloading)
      }
      var wT
    }
  },
  37567: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      g: () => rT,
      i: () => yT
    });
    let dT = "/";

    function yT(TT) {
      dT = TT
    }

    function rT() {
      return dT
    }
    let xT = !1;
    async function YT(TT, wT) {
      if (!xT) {
        xT = !0;
        try {
          const [{
            reloadBloxd: dT
          }, {
            NotificationProvider: yT
          }] = await Promise.all([Promise.resolve().then((() => NT(2230))), Promise.resolve().then((() => NT(1720)))]);
          if (!TT || !0 === await yT.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void dT(wT)
        } catch (dT) {
          console.error("Leaving the replay failed", dT)
        }
        xT = !1
      }
    }
  },
  37559: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      f: () => xT
    });
    var dT = NT(2496),
      yT = NT(1720);
    async function rT(TT) {
      return !0 === await yT.NotificationProvider.showPromptPopup({
        title: TT,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function xT(TT) {
      return null === dT.gameBridge.latest("connectedGame").websocketUrl || rT(TT)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);