export const id = 145;
export const ids = [145];
export const modules = {
  39011: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => YD,
      c: () => MD,
      f: () => aD,
      h: () => ND
    });
    var kD = FD(66),
      sD = FD(414),
      UD = FD(4150),
      xD = FD(1530),
      dD = FD(1862),
      uD = FD(1788),
      pD = FD(1447),
      zD = FD(18),
      jD = FD(1334),
      tD = FD(39018),
      eD = FD(39026),
      yD = FD(39057);
    const hD = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function rD(DD, JD) {
      const FD = 0 === DD.kills ? null : JD(1 === DD.kills && DD.finalKill ? "postMatch:potgFinalKill" : hD[Math.min(DD.kills, hD.length - 1)]);
      if (0 === DD.beds) return null !== FD && void 0 !== FD ? FD : "";
      if (null === FD) return 1 === DD.beds ? JD("postMatch:potgBedBreak") : JD("postMatch:potgBedBreaks", {
        count: String(DD.beds)
      });
      const kD = 1 === DD.beds ? JD("postMatch:potgBedBreakJoined") : JD("postMatch:potgBedBreaks", {
        count: String(DD.beds)
      });
      return JD("postMatch:potgKillsAndBeds", {
        kills: FD,
        beds: kD
      })
    }
    var GD = FD(39064),
      BD = FD(1855),
      LD = FD(39071),
      SD = FD(4261),
      fD = FD(6432),
      nD = FD(22);
    const qD = "--below-hud",
      ID = `.InGameUi .${LD.q}`,
      cD = [`${ID} .UiRequests`, `${ID} .${fD.d}`, `body > .${fD.g}`, ".InGameUi .ChatInputWrapper"],
      CD = [".InGameUi .Chat"],
      ZD = "data-hidden-under-hud";

    function VD(DD, JD) {
      (0, kD.useLayoutEffect)((() => {
        const FD = DD.current;
        if (!JD || null === FD) return;
        const kD = new ResizeObserver((() => {
          xD()
        }));
        let sD = [];

        function UD(DD) {
          return DD.map((DD => document.querySelector(DD))).filter((DD => null !== DD))
        }

        function xD() {
          var DD;
          const JD = function() {
              const DD = UD(cD),
                JD = [...DD, ...UD(CD)];
              for (const FD of JD) sD.includes(FD) || kD.observe(FD);
              for (const FD of sD) JD.includes(FD) || kD.unobserve(FD);
              return sD = JD, DD
            }(),
            xD = FD.offsetParent;
          if (FD.style.removeProperty(qD), FD.removeAttribute(ZD), null === xD) return;
          const dD = FD.getBoundingClientRect(),
            uD = xD.getBoundingClientRect(),
            pD = function(DD, JD, FD) {
              const kD = JD.filter((JD => JD.height > 0 && JD.left < DD.right && JD.right > DD.left));
              let sD = DD.top,
                UD = !1;
              for (let xD = 0; xD <= kD.length; xD++) {
                const JD = sD + DD.height,
                  FD = kD.filter((DD => DD.top < JD && DD.bottom + LD.k > sD));
                if (0 === FD.length) break;
                sD = Math.max(...FD.map((DD => DD.bottom + LD.k))), UD = !0
              }
              return UD ? Math.ceil(sD - FD.top) : null
            }(dD, JD.map((DD => DD.getBoundingClientRect())), uD);
          if (null === pD) return;
          FD.style.setProperty(qD, `${pD}px`);
          const zD = null === (DD = document.querySelector(".InGameUi .JoystickBase")) || void 0 === DD ? void 0 : DD.getBoundingClientRect(),
            jD = uD.top + pD;
          (void 0 !== zD && zD.height > 0 && zD.left < dD.right && zD.right > dD.left && zD.top < jD + dD.height && zD.bottom > jD || pD + dD.height > .5 * uD.height + LD.k) && FD.setAttribute(ZD, "")
        }
        kD.observe(FD);
        for (const DD of document.querySelectorAll(`${ID}, ${ID} .${LD.t}`)) kD.observe(DD);
        xD();
        const dD = setInterval(xD, 1e3);
        window.addEventListener("resize", xD);
        const uD = (0, nD.j)(SD.e, xD);
        return () => {
          kD.disconnect(), clearInterval(dD), window.removeEventListener("resize", xD), uD(), FD.style.removeProperty(qD), FD.removeAttribute(ZD)
        }
      }), [DD, JD])
    }
    FD(2683);
    var bD = FD(1349);
    let TD = null;
    const iD = new Set;

    function mD(DD) {
      TD = DD;
      for (const JD of iD) JD()
    }

    function KD() {
      const DD = ND(),
        JD = function() {
          const [DD, JD] = (0, kD.useState)(TD);
          return (0, kD.useEffect)((() => {
            const DD = () => {
              JD(TD)
            };
            return iD.add(DD), DD(), () => {
              iD.delete(DD)
            }
          }), []), DD
        }(),
        FD = (0, GD.i)(),
        sD = (0, tD.b)(),
        {
          isUiHidden: UD
        } = (0, zD.p)(["isUiHidden"]);
      return null === DD || JD === DD.key || FD || sD || UD ? null : DD
    }

    function ED() {
      const {
        isTouchScreen: DD,
        menuStack: JD
      } = (0, zD.p)(["isTouchScreen", "menuStack"]);
      return !DD && (0, jD.j)(JD) && !(0, jD.l)(JD, sD.n.SHOP) && !(0, jD.l)(JD, sD.n.WORLD_CODE)
    }
    const YD = (0, kD.memo)((function() {
      const DD = KD(),
        JD = ED(),
        FD = null !== DD && !JD,
        sD = (0, kD.useRef)(null);
      return VD(sD, FD), FD ? (0, bD.jsx)("div", {
        ref: sD,
        className: "MatchReplayCardStandalone",
        children: (0, bD.jsx)(aD, {
          offer: DD,
          escHint: !0,
          close: () => {
            mD(DD.key)
          }
        })
      }) : null
    }));

    function MD() {
      const DD = KD(),
        JD = ED(),
        {
          crosshairGameView: FD
        } = (0, zD.p)(["crosshairGameView"]);
      return null === DD || !JD || FD ? null : (0, bD.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, bD.jsx)(aD, {
          offer: DD,
          close: () => {
            mD(DD.key)
          }
        })
      })
    }

    function ND() {
      const DD = (0, UD.n)("matchReplay");
      return null !== DD && (0, eD.e)(DD.key) ? null : DD
    }

    function aD(DD) {
      let {
        offer: JD,
        close: FD,
        escHint: kD = !1
      } = DD;
      const {
        t: sD
      } = (0, pD.I)(), UD = (0, BD.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: jD
      } = (0, zD.p)(["isTouchScreen"]);
      return (0, bD.jsxs)(xD.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== JD.play && (0, bD.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, bD.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: sD("postMatch:playOfTheGame", {
              name: JD.play.name
            })
          }), (0, bD.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: rD(JD.play, sD)
          })]
        }), (0, bD.jsxs)(dD.l, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var DD, FD;
            (0, eD.k)(JD.key, null !== (DD = null === (FD = JD.play) || void 0 === FD ? void 0 : FD.playerEntityId) && void 0 !== DD ? DD : null).catch(yD.h)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [kD && UD && !jD && (0, bD.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, bD.jsx)(uD.e, {
            name: "play"
          }), " ", null !== JD.play ? sD("postMatch:watch") : sD("postMatch:watchMatch")]
        }), void 0 !== FD && (0, bD.jsx)(dD.m, {
          className: "MatchReplayCardClose",
          onClick: FD,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39064: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => yD,
      f: () => hD,
      i: () => uD,
      j: () => zD,
      l: () => eD
    });
    var kD = FD(66),
      sD = FD(1573),
      UD = FD(18);
    let xD = !1;
    const dD = new sD.c;

    function uD() {
      const [DD, JD] = (0, kD.useState)(xD);
      return (0, kD.useEffect)((() => (JD(xD), dD.add(JD))), []), DD
    }
    const pD = 800;

    function zD(DD) {
      return function(DD) {
        const [JD, FD] = (0, kD.useState)((() => performance.now() >= DD));
        return (0, kD.useEffect)((() => {
          const JD = DD - performance.now();
          if (JD <= 0) return void FD(!0);
          const kD = window.setTimeout((() => {
            FD(!0)
          }), JD);
          return () => {
            window.clearTimeout(kD)
          }
        }), [DD]), JD
      }(DD + pD)
    }
    let jD = 0,
      tD = 0;

    function eD(DD) {
      (0, kD.useEffect)((() => {
        if (DD) return rD(jD + 1, tD), () => {
          rD(jD - 1, tD)
        }
      }), [DD])
    }

    function yD(DD) {
      (0, kD.useEffect)((() => {
        if (DD) return UD.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          UD.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [DD])
    }

    function hD(DD) {
      (0, kD.useEffect)((() => {
        if (DD) return rD(jD, tD + 1), () => {
          rD(jD, tD - 1)
        }
      }), [DD])
    }

    function rD(DD, JD) {
      jD = DD, tD = JD, UD.e.set({
        isUiHiddenByPostMatch: DD > 0
      });
      const FD = DD + JD > 0;
      FD !== xD && (xD = FD, dD.forEach((DD => {
        DD(FD)
      })))
    }
  },
  39040: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = FD(39045);

    function sD() {
      return (0, kD.f)("Leave current game and play recording?")
    }
  },
  39057: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      h: () => dD,
      i: () => xD
    });
    var kD = FD(1748),
      sD = FD(12289);
    const UD = "Failed to load recording";

    function xD(DD, JD, FD) {
      var UD;
      console.error(JD), kD.NotificationProvider.showAlertPopup({
        title: DD,
        subtitle: null !== (UD = (0, sD.m)(JD)) && void 0 !== UD ? UD : FD,
        confirmText: "OK"
      })
    }

    function dD(DD) {
      xD(UD, DD, sD.e.cantOpen.text)
    }
  },
  39029: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => tD,
      e: () => jD,
      i: () => eD
    });
    var kD = FD(66),
      sD = FD(2711),
      UD = FD(39038),
      xD = FD(424);
    const dD = "Someone";
    class uD {
      constructor(DD, JD) {
        this.found = DD, this.scope = JD, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = DD.me, this.myTeam = null === DD.me ? void 0 : DD.teams.get(DD.me), this.subject = DD.ownRecording || "me" === JD ? DD.me : null
      }
      shows(DD) {
        const {
          me: JD,
          myTeam: FD
        } = this, kD = "me" === this.scope;
        switch (DD.kind) {
          case "kill":
            return !kD || DD.killer === JD || DD.victim === JD;
          case "death":
            return !kD || DD.victim === JD;
          case "bed":
            return !kD || DD.breaker === JD || DD.team === FD;
          case "feed":
            return !kD || DD.actor === JD || DD.targetId === JD;
          case "armour":
            return !kD && !this.found.ownRecording || DD.player === JD;
          case "upgrade":
            return !kD && !this.found.ownRecording || DD.team === FD
        }
      }
      marker(DD) {
        const {
          subject: JD
        } = this, FD = null === JD ? void 0 : this.myTeam;
        switch (DD.kind) {
          case "kill": {
            const FD = DD.streak > 0 ? ` \xb7 ${DD.streak} kill streak` : "",
              kD = `${DD.finalKill?"Final kill: ":""}${this.name(DD.killer)} eliminated ${this.name(DD.victim,"you")}${FD}`;
            if (DD.victim === JD) return {
              Yj: DD.Yj,
              icon: "skull",
              tone: "bad",
              label: kD
            };
            const sD = DD.finalKill ? "star" : DD.streak > 0 ? "fire" : "swords";
            return {
              Yj: DD.Yj,
              icon: sD,
              tone: DD.killer === JD ? "good" : "neutral",
              label: kD
            }
          }
          case "death":
            return {
              Yj: DD.Yj, icon: "skull", tone: DD.victim === JD ? "bad" : "neutral", label: `${this.name(DD.victim)} died`
            };
          case "bed": {
            var kD;
            const sD = null === DD.breaker ? null !== (kD = DD.breakerName) && void 0 !== kD ? kD : "Something" : this.name(DD.breaker),
              UD = DD.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,xD.K)(DD.team)} bed`,
              dD = DD.team === FD ? "bad" : DD.breaker === JD && null !== JD ? "good" : "neutral";
            return {
              Yj: DD.Yj,
              icon: "hammer",
              tone: dD,
              label: `${sD} broke ${UD}`
            }
          }
          case "feed": {
            const JD = null === DD.targetId ? DD.targetName : this.name(DD.targetId, "you"),
              FD = null === JD ? "" : ` \u2192 ${JD}`,
              kD = "" === DD.withItem ? "" : ` (${DD.withItem})`;
            return {
              Yj: DD.Yj,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(DD.actor)}${FD}${kD}`
            }
          }
          case "armour":
            return {
              Yj: DD.Yj, icon: "shield", tone: DD.player === JD ? "good" : "neutral", label: `${this.name(DD.player)} got ${DD.material} armour`
            };
          case "upgrade": {
            const JD = DD.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,xD.K)(DD.team)} team`;
            return {
              Yj: DD.Yj,
              icon: "angles-up",
              tone: DD.team === FD ? "good" : "neutral",
              label: `${JD} upgraded armour to ${DD.tier}`
            }
          }
        }
      }
      name(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return DD === this.me && this.found.ownRecording ? JD : this.found.names.get(DD) || dD
      }
    }
    var pD = FD(1573);
    const zD = new class {
      constructor(DD, JD, FD) {
        this.scan = DD, this.replayId = JD, this.playbackMark = FD, this.listeners = new pD.c, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(DD, JD) {
        var FD, kD;
        const sD = ++this.opens;
        this.opening.add(sD), this.crop = null;
        const UD = this.startScan(DD, sD);
        try {
          await JD()
        } catch (pD) {
          var xD;
          throw this.opening.delete(sD), null === (xD = this.scanning.get(sD)) || void 0 === xD || xD.abort(), this.showSettled(), pD
        }
        this.opening.delete(sD);
        const dD = this.replayId(),
          uD = this.playbackMark();
        null !== dD && sD > (null !== (FD = null === (kD = this.settled) || void 0 === kD ? void 0 : kD.open) && void 0 !== FD ? FD : this.shownOpen) && (this.settled = {
          open: sD,
          replayId: dD,
          scan: UD,
          openedMark: uD
        }), this.showSettled()
      }
      noteCrop(DD, JD, FD) {
        var kD;
        const sD = (null === (kD = this.shown) || void 0 === kD ? void 0 : kD.replayId) === DD ? this.shown : null;
        this.crop = sD && {
          fromId: DD,
          scan: sD.scan,
          crops: [...sD.crops, {
            start: JD,
            end: FD
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(DD) {
        const {
          crop: JD
        } = this;
        null !== JD && null !== DD && DD !== JD.fromId && (this.crop = null, this.show(DD, JD.scan, JD.crops, null))
      }
      momentsFor(DD) {
        return null !== this.shown && this.shown.replayId === DD ? this.shown.moments : null
      }
      scopeFor(DD) {
        return null !== this.shown && this.shown.replayId === DD ? this.shown.scan.scope : null
      }
      openedMarkFor(DD) {
        return null !== this.shown && this.shown.replayId === DD ? this.shown.openedMark : null
      }
      chooseScope(DD, JD) {
        var FD;
        (null === (FD = this.shown) || void 0 === FD ? void 0 : FD.replayId) === DD && (this.shown.scan.scope = JD, this.changed())
      }
      subscribe(DD) {
        return this.listeners.add(DD)
      }
      startScan(DD, JD) {
        const FD = {
            found: null,
            scope: null
          },
          kD = new AbortController;
        return this.scanning.set(JD, kD), this.scan(DD, kD.signal).then((DD => {
          var JD;
          FD.found = DD, (null === (JD = this.shown) || void 0 === JD ? void 0 : JD.scan) === FD && this.show(this.shown.replayId, FD, this.shown.crops, this.shown.openedMark)
        }), (DD => {
          console.error(DD)
        })).finally((() => {
          this.scanning.delete(JD)
        })), FD
      }
      showSettled() {
        const {
          settled: DD
        } = this;
        if (null !== DD && ![...this.opening].some((JD => JD > DD.open)) && (this.settled = null, this.replayId() === DD.replayId)) {
          for (const [JD, FD] of this.scanning) JD < DD.open && FD.abort();
          this.shownOpen = DD.open, this.show(DD.replayId, DD.scan, [], DD.openedMark)
        }
      }
      show(DD, JD, FD, kD) {
        const sD = JD.found && FD.reduce(((DD, JD) => function(DD, JD, FD) {
          const kD = DD.moments.filter((DD => DD.Yj >= JD && DD.Yj <= FD)).map((DD => ({
            ...DD,
            Yj: DD.Yj - JD
          })));
          return {
            ...DD,
            moments: kD
          }
        }(DD, JD.start, JD.end)), JD.found);
        this.shown = {
          replayId: DD,
          scan: JD,
          crops: FD,
          moments: sD,
          openedMark: kD
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((DD => {
          DD()
        }))
      }
    }((async function(DD, JD) {
      var kD;
      if (DD.byteLength > (null !== (kD = (0, UD.c)().maxBytes) && void 0 !== kD ? kD : 1 / 0)) return null;
      const sD = DD.slice(),
        xD = await FD.e(302).then((() => FD(45781)));
      if (JD.aborted) return null;
      const dD = new xD.default;
      return new Promise(((DD, FD) => {
        JD.addEventListener("abort", (() => {
          dD.terminate(), DD(null)
        })), dD.onmessage = JD => {
          dD.terminate(), DD(JD.data)
        }, dD.onerror = DD => {
          dD.terminate(), FD(new Error(`Reading the replay's moments failed: ${DD.message}`))
        }, dD.postMessage(sD, [sD.buffer])
      }))
    }), (() => {
      var DD, JD;
      return null !== (DD = null === (JD = sD.gameBridge.latest("replay")) || void 0 === JD ? void 0 : JD.id) && void 0 !== DD ? DD : null
    }), (() => {
      var DD, JD;
      return null !== (DD = null === (JD = sD.gameBridge.latest("replayEdits")) || void 0 === JD ? void 0 : JD.playbackMark) && void 0 !== DD ? DD : null
    }));

    function jD(DD, JD) {
      return zD.open(DD, (() => (0, UD.c)().open(DD, JD)))
    }

    function tD(DD, JD, FD) {
      zD.noteCrop(DD, JD, FD)
    }

    function eD(DD) {
      const [, JD] = (0, kD.useReducer)((DD => DD + 1), 0);
      (0, kD.useEffect)((() => (JD(), zD.subscribe(JD))), []), (0, kD.useEffect)((() => {
        zD.noteReplayId(DD)
      }), [DD]);
      const FD = zD.momentsFor(DD),
        sD = zD.openedMarkFor(DD),
        UD = zD.scopeFor(DD),
        xD = null === FD || null === FD.me ? "all" : null !== UD && void 0 !== UD ? UD : FD.ownRecording ? "me" : "all",
        pD = (0, kD.useMemo)((() => null === FD ? [] : function(DD, JD) {
          const FD = new uD(DD, null === DD.me ? "all" : JD);
          return DD.moments.filter((DD => FD.shows(DD))).map((DD => FD.marker(DD)))
        }(FD, xD)), [FD, xD]),
        jD = (0, kD.useCallback)((JD => {
          null !== DD && zD.chooseScope(DD, JD)
        }), [DD]);
      return (0, kD.useMemo)((() => {
        if (null === FD || 0 === FD.moments.length) return null;
        const DD = null === FD.me ? null : FD.ownRecording ? "Me" : FD.names.get(FD.me) || dD,
          JD = FD.ownRecording ? null : sD;
        return {
          markers: pD,
          followed: DD,
          scope: xD,
          onScopeChange: jD,
          gameMark: JD
        }
      }), [FD, pD, jD, sD, xD])
    }
  },
  39018: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD
    });
    var kD = FD(2772),
      sD = FD(6402);

    function UD() {
      const DD = (0, sD.n)(),
        JD = (0, kD.h)("replay", (DD => null !== DD));
      return DD || JD
    }
  },
  39026: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => yD,
      g: () => hD,
      k: () => rD
    });
    var kD = FD(2711),
      sD = FD(2742),
      UD = FD(12284),
      xD = FD(12289),
      dD = FD(6402),
      uD = FD(39029),
      pD = FD(39040),
      zD = FD(39050),
      jD = FD(2088);
    let tD = !1;
    const eD = new Set;

    function yD(DD) {
      return eD.has(DD)
    }
    async function hD(DD) {
      await LD(await (0, UD.e)(DD))
    }
    async function rD(DD, JD) {
      if (!tD && GD(DD)) {
        tD = !0;
        try {
          if (!await (0, pD.d)() || !GD(DD)) return;
          const kD = await (0, UD.e)(DD).catch((JD => {
            var FD;
            JD instanceof Error && JD.message === xD.e.matchNotKept.text && (eD.add(DD), (null === (FD = sD.e.values.matchReplay) || void 0 === FD ? void 0 : FD.key) === DD && sD.e.apply({
              matchReplay: null
            }));
            throw JD
          }));
          if (!GD(DD)) return;
          (0, jD.i)();
          const {
            pathname: dD,
            search: uD
          } = window.location;
          dD.startsWith("/play/") && (0, zD.g)(dD + uD);
          try {
            await LD({
              bytes: kD.bytes,
              source: {
                ...kD.source,
                followEntityId: JD
              }
            })
          } catch (FD) {
            throw BD() && (0, zD.g)("/"), FD
          }
        } finally {
          tD = !1
        }
      }
    }

    function GD(DD) {
      var JD;
      return (null === (JD = sD.e.values.matchReplay) || void 0 === JD ? void 0 : JD.key) === DD && BD() && !(0, dD.f)()
    }

    function BD() {
      const {
        websocketUrl: DD,
        replay: JD
      } = kD.gameBridge.latest("connectedGame");
      return null !== DD && !JD
    }
    async function LD(DD) {
      (0, dD.j)(!0), await (0, uD.e)(DD.bytes, DD.source), kD.gameBridge.send("setReplayPlaying", !0)
    }
  },
  7660: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1788),
      xD = FD(1875),
      dD = FD(4987),
      uD = FD(791),
      pD = FD(4928),
      zD = FD(6306),
      jD = FD(1349);

    function tD(DD) {
      let {
        game: JD
      } = DD;
      const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kD = (0, pD.f)(JD, FD),
        tD = (0, dD.e)(kD),
        eD = void 0 !== tD.blurhash;
      return (0, jD.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
          loaderType: "Secondary"
        }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
          className: sD()("SchematicImage", zD.i, {
            SchematicImageFadeIn: tD.fadeIn && !eD
          }),
          style: (0, zD.h)(tD),
          children: (0, jD.jsx)(zD.e, {
            image: tD
          })
        }), tD.failed && (0, jD.jsx)("div", {
          className: "SchematicImageError",
          children: (0, jD.jsx)(UD.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  38704: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(6745),
      sD = FD(6733);

    function UD(DD) {
      let {
        children: JD,
        showing: FD,
        globallyUniqueKey: UD,
        alwaysMountChildren: xD = !1,
        doGameplayStartStopOnShow: dD = !0,
        keepsMovement: uD = !1
      } = DD;
      return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
    }
  },
  39071: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => fD,
      F: () => tD,
      G: () => cD,
      d: () => BD,
      e: () => GD,
      f: () => hD,
      h: () => rD,
      k: () => uD,
      n: () => pD,
      q: () => zD,
      t: () => jD,
      x: () => LD,
      z: () => SD
    });
    var kD = FD(66),
      sD = FD(4812),
      UD = FD(4261),
      xD = FD(22),
      dD = FD(6432);
    const uD = 8,
      pD = "InGameHeaderContainer",
      zD = "TopRightElements",
      jD = "TopRightAlerts";

    function tD(DD) {
      const [JD] = (0, sD.b)(), [FD, UD] = (0, kD.useState)(!1);
      return (0, kD.useLayoutEffect)((() => {
        if (!DD) return;
        const JD = document.querySelector(`.${pD}`),
          FD = document.querySelector(`.${zD}`),
          kD = () => {
            const kD = DD.getBoundingClientRect(),
              sD = JD ? JD.getBoundingClientRect().right : 0,
              xD = FD ? FD.getBoundingClientRect().left : window.innerWidth,
              dD = kD.left < sD + uD,
              pD = kD.right > xD - uD;
            UD(dD || pD)
          };
        kD();
        const sD = new ResizeObserver(kD);
        return sD.observe(DD), JD && sD.observe(JD), FD && sD.observe(FD), () => {
          sD.disconnect()
        }
      }), [DD, JD]), FD
    }
    const eD = `.InGameUi .${pD}`,
      yD = [eD, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      hD = `.InGameUi .${zD}`,
      rD = `${hD} .${dD.d}`,
      GD = "cornerPushed",
      BD = 1e3;

    function LD(DD, JD, FD) {
      for (const kD of FD) JD.includes(kD) || DD.observe(kD);
      for (const kD of JD) FD.includes(kD) || DD.unobserve(kD);
      return FD
    }

    function SD(DD, JD) {
      return nD(DD).some((DD => qD(DD, JD)))
    }

    function fD(DD, JD) {
      return nD(DD).some((DD => {
        var FD;
        return DD.getBoundingClientRect().bottom > JD.top && 0 !== (null === (FD = DD.closest(`.${dD.i}-exit`)) || void 0 === FD ? void 0 : FD.getBoundingClientRect().height) && qD(DD, JD)
      }))
    }

    function nD(DD) {
      return Array.from(DD.querySelectorAll(`:scope > .${dD.i} .NotificationToast`))
    }

    function qD(DD, JD) {
      const FD = DD.getBoundingClientRect(),
        kD = new DOMMatrixReadOnly(getComputedStyle(DD).transform).m41;
      return FD.width > 0 && JD.left < FD.right - kD + uD && JD.right > FD.left - kD - uD
    }
    const ID = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function cD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
        FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        sD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dD, pD] = (0, kD.useState)(ID), zD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        if (!DD) return;
        const kD = new ResizeObserver((() => {
          nD()
        }));
        kD.observe(DD), JD && JD !== DD && kD.observe(JD);
        let dD = [],
          tD = null;

        function GD(DD, JD, FD) {
          pD((kD => kD.top === DD && kD.bottom === JD && kD.belowToasts === FD ? kD : {
            top: DD,
            bottom: JD,
            belowToasts: FD
          }))
        }

        function fD(DD) {
          var FD, kD;
          const sD = null !== (FD = null === JD || void 0 === JD || null === (kD = JD.offsetParent) || void 0 === kD ? void 0 : kD.getBoundingClientRect().top) && void 0 !== FD ? FD : 0;
          return Math.ceil(DD + uD / 2) - Math.round(sD)
        }

        function nD() {
          var JD;
          const UD = DD.getBoundingClientRect(),
            xD = Math.ceil(UD.bottom),
            pD = function() {
              var DD, JD;
              const FD = yD.map((DD => document.querySelector(DD))).filter((DD => null !== DD));
              tD = sD ? document.querySelector(rD) : null;
              const UD = null === (DD = tD) || void 0 === DD ? void 0 : DD.closest(hD),
                xD = null === (JD = tD) || void 0 === JD ? void 0 : JD.closest(`.${jD}`);
              return dD = LD(kD, dD, tD && UD && xD ? [...FD, tD, UD, xD] : FD), FD
            }(),
            zD = function(DD) {
              if (!tD) return null;
              const JD = tD.getBoundingClientRect();
              return JD.height <= 0 ? null : SD(tD, DD) ? fD(JD.bottom) : null
            }(UD),
            BD = pD.filter((DD => {
              const JD = DD.getBoundingClientRect();
              return JD.width > 0 && JD.height > 0 && UD.left < JD.right + uD && UD.right > JD.left - uD
            }));
          if (0 === BD.length && !FD) return void GD(null, xD, zD);
          const nD = pD.find((DD => DD.matches(eD)));
          GD(fD(Math.max(null !== (JD = null === nD || void 0 === nD ? void 0 : nD.getBoundingClientRect().bottom) && void 0 !== JD ? JD : 0, ...BD.map((DD => DD.getBoundingClientRect().bottom)))), xD, zD)
        }
        zD.current = nD;
        const qD = setInterval(nD, BD);
        nD(), window.addEventListener("resize", nD);
        const ID = (0, xD.j)(UD.e, nD);
        return () => {
          zD.current = null, kD.disconnect(), clearInterval(qD), window.removeEventListener("resize", nD), ID()
        }
      }), [DD, JD, FD, sD]), (0, kD.useLayoutEffect)((() => {
        var DD;
        null === (DD = zD.current) || void 0 === DD || DD.call(zD)
      }), [dD.top, dD.belowToasts]), dD
    }
  },
  12284: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => hD,
      i: () => yD,
      k: () => eD,
      l: () => tD
    });
    const kD = {
      reason: "matchNotKept"
    };
    const sD = "replays/m/",
      UD = "A-Za-z0-9_",
      xD = new RegExp(`^${sD.replace(/\//g,"\\/")}\\d{8}\\/[${UD}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var dD = FD(708),
      uD = FD(1927),
      pD = FD(121),
      zD = FD(1393),
      jD = FD(12289);

    function tD() {
      const DD = pD.currentUrl.getSearchParam(pD.MATCH_REPLAY_PARAM);
      return null === DD ? null : (pD.currentUrl.removeSearchParam(pD.MATCH_REPLAY_PARAM), function(DD) {
        return "string" === typeof DD && xD.test(DD)
      }(DD) ? DD : null)
    }

    function eD() {
      return pD.currentUrl.getSearchParam(pD.MATCH_REPLAY_PARAM)
    }

    function yD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eD();
      if (null === JD) return DD;
      const FD = new URL(DD, window.location.origin);
      return FD.searchParams.set(pD.MATCH_REPLAY_PARAM, JD), FD.pathname + FD.search + FD.hash
    }
    async function hD(DD) {
      (0, jD.i)(jD.e.matchDownloading);
      try {
        return {
          bytes: await uD.b.getMatchReplay(await zD.userContextManager.getCurrentUserContext(), DD),
          source: {
            fileName: DD.slice(DD.lastIndexOf("/") + 1)
          }
        }
      } catch (FD) {
        const DD = FD instanceof dD.c && 435 === FD.httpCode && ("object" === typeof(JD = FD.responseBody) && null !== JD && JD.reason === kD.reason) ? jD.e.matchNotKept : jD.e.matchDownloadFailed;
        throw new Error(DD.text, {
          cause: FD
        })
      } finally {
        (0, jD.g)(jD.e.matchDownloading)
      }
      var JD
    }
  },
  12098: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD
    });
    var kD = FD(18),
      sD = FD(3031),
      UD = FD(1748),
      xD = FD(1812),
      dD = FD(6457);
    const uD = async () => {
      if ((0, xD.j)()) {
        if (!0 !== await UD.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== kD.e.get("gameState")) return
      }
      const DD = await (0, dD.d)();
      "stay" !== DD && "inGame" === kD.e.get("gameState") && ("save" === DD && (0, dD.i)(), (0, sD.h)())
    }
  },
  39050: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      e: () => UD,
      g: () => sD
    });
    let kD = "/";

    function sD(DD) {
      kD = DD
    }

    function UD() {
      return kD
    }
    let xD = !1;
    async function dD(DD, JD) {
      if (!xD) {
        xD = !0;
        try {
          const [{
            reloadBloxd: kD
          }, {
            NotificationProvider: sD
          }] = await Promise.all([Promise.resolve().then((() => FD(2481))), Promise.resolve().then((() => FD(1748)))]);
          if (!DD || !0 === await sD.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void kD(JD)
        } catch (kD) {
          console.error("Leaving the replay failed", kD)
        }
        xD = !1
      }
    }
  },
  39045: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      f: () => xD
    });
    var kD = FD(2711),
      sD = FD(1748);
    async function UD(DD) {
      return !0 === await sD.NotificationProvider.showPromptPopup({
        title: DD,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function xD(DD) {
      return null === kD.gameBridge.latest("connectedGame").websocketUrl || UD(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);