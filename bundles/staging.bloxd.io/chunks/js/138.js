export const id = 138;
export const ids = [138];
export const modules = {
  38374: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => TO,
      h: () => uO,
      i: () => xO,
      l: () => qO
    });
    var kO = EO(58),
      LO = EO(399),
      zO = EO(4082),
      nO = EO(1431),
      dO = EO(1768),
      BO = EO(1674),
      HO = EO(1358),
      QO = EO(21),
      hO = EO(1245),
      VO = EO(38378),
      tO = EO(38386),
      gO = EO(38409);
    const wO = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function bO(OO, yO) {
      const EO = 0 === OO.kills ? null : yO(1 === OO.kills && OO.finalKill ? "postMatch:potgFinalKill" : wO[Math.min(OO.kills, wO.length - 1)]);
      if (0 === OO.beds) return null !== EO && void 0 !== EO ? EO : "";
      if (null === EO) return 1 === OO.beds ? yO("postMatch:potgBedBreak") : yO("postMatch:potgBedBreaks", {
        count: String(OO.beds)
      });
      const kO = 1 === OO.beds ? yO("postMatch:potgBedBreakJoined") : yO("postMatch:potgBedBreaks", {
        count: String(OO.beds)
      });
      return yO("postMatch:potgKillsAndBeds", {
        kills: EO,
        beds: kO
      })
    }
    var DO = EO(38411),
      UO = EO(1759),
      RO = EO(38415),
      KO = EO(4185),
      cO = EO(6173),
      FO = EO(24);
    const fO = "--below-hud",
      GO = `.InGameUi .${RO.s}`,
      ZO = [`${GO} .UiRequests`, `${GO} .${cO.b}`, `body > .${cO.c}`, ".InGameUi .ChatInputWrapper"],
      vO = [".InGameUi .Chat"],
      JO = "data-hidden-under-hud";

    function pO(OO, yO) {
      (0, kO.useLayoutEffect)((() => {
        const EO = OO.current;
        if (!yO || null === EO) return;
        const kO = new ResizeObserver((() => {
          nO()
        }));
        let LO = [];

        function zO(OO) {
          return OO.map((OO => document.querySelector(OO))).filter((OO => null !== OO))
        }

        function nO() {
          var OO;
          const yO = function() {
              const OO = zO(ZO),
                yO = [...OO, ...zO(vO)];
              for (const EO of yO) LO.includes(EO) || kO.observe(EO);
              for (const EO of LO) yO.includes(EO) || kO.unobserve(EO);
              return LO = yO, OO
            }(),
            nO = EO.offsetParent;
          if (EO.style.removeProperty(fO), EO.removeAttribute(JO), null === nO) return;
          const dO = EO.getBoundingClientRect(),
            BO = nO.getBoundingClientRect(),
            HO = function(OO, yO, EO) {
              const kO = yO.filter((yO => yO.height > 0 && yO.left < OO.right && yO.right > OO.left));
              let LO = OO.top,
                zO = !1;
              for (let nO = 0; nO <= kO.length; nO++) {
                const yO = LO + OO.height,
                  EO = kO.filter((OO => OO.top < yO && OO.bottom + RO.n > LO));
                if (0 === EO.length) break;
                LO = Math.max(...EO.map((OO => OO.bottom + RO.n))), zO = !0
              }
              return zO ? Math.ceil(LO - EO.top) : null
            }(dO, yO.map((OO => OO.getBoundingClientRect())), BO);
          if (null === HO) return;
          EO.style.setProperty(fO, `${HO}px`);
          const QO = null === (OO = document.querySelector(".InGameUi .JoystickBase")) || void 0 === OO ? void 0 : OO.getBoundingClientRect(),
            hO = BO.top + HO;
          (void 0 !== QO && QO.height > 0 && QO.left < dO.right && QO.right > dO.left && QO.top < hO + dO.height && QO.bottom > hO || HO + dO.height > .5 * BO.height + RO.n) && EO.setAttribute(JO, "")
        }
        kO.observe(EO);
        for (const OO of document.querySelectorAll(`${GO}, ${GO} .${RO.t}`)) kO.observe(OO);
        nO();
        const dO = setInterval(nO, 1e3);
        window.addEventListener("resize", nO);
        const BO = (0, FO.n)(KO.c, nO);
        return () => {
          kO.disconnect(), clearInterval(dO), window.removeEventListener("resize", nO), BO(), EO.style.removeProperty(fO), EO.removeAttribute(JO)
        }
      }), [OO, yO])
    }
    EO(2403);
    var mO = EO(1265);
    let jO = null;
    const sO = new Set;

    function oO(OO) {
      jO = OO;
      for (const yO of sO) yO()
    }

    function iO() {
      const OO = qO(),
        yO = function() {
          const [OO, yO] = (0, kO.useState)(jO);
          return (0, kO.useEffect)((() => {
            const OO = () => {
              yO(jO)
            };
            return sO.add(OO), OO(), () => {
              sO.delete(OO)
            }
          }), []), OO
        }(),
        EO = (0, DO.j)(),
        LO = (0, VO.b)(),
        {
          isUiHidden: zO
        } = (0, QO.r)(["isUiHidden"]);
      return null === OO || yO === OO.key || EO || LO || zO ? null : OO
    }

    function lO() {
      const {
        isTouchScreen: OO,
        menuStack: yO
      } = (0, QO.r)(["isTouchScreen", "menuStack"]);
      return !OO && (0, hO.h)(yO) && !(0, hO.l)(yO, LO.m.SHOP) && !(0, hO.l)(yO, LO.m.WORLD_CODE)
    }
    const TO = (0, kO.memo)((function() {
      const OO = iO(),
        yO = lO(),
        EO = null !== OO && !yO,
        LO = (0, kO.useRef)(null);
      return pO(LO, EO), EO ? (0, mO.jsx)("div", {
        ref: LO,
        className: "MatchReplayCardStandalone",
        children: (0, mO.jsx)(xO, {
          offer: OO,
          escHint: !0,
          close: () => {
            oO(OO.key)
          }
        })
      }) : null
    }));

    function uO() {
      const OO = iO(),
        yO = lO(),
        {
          crosshairGameView: EO
        } = (0, QO.r)(["crosshairGameView"]);
      return null === OO || !yO || EO ? null : (0, mO.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, mO.jsx)(xO, {
          offer: OO,
          close: () => {
            oO(OO.key)
          }
        })
      })
    }

    function qO() {
      const OO = (0, zO.k)("matchReplay");
      return null !== OO && (0, tO.c)(OO.key) ? null : OO
    }

    function xO(OO) {
      let {
        offer: yO,
        close: EO,
        escHint: kO = !1
      } = OO;
      const {
        t: LO
      } = (0, HO.B)(), zO = (0, UO.k)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: hO
      } = (0, QO.r)(["isTouchScreen"]);
      return (0, mO.jsxs)(nO.b, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== yO.play && (0, mO.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, mO.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: LO("postMatch:playOfTheGame", {
              name: yO.play.name
            })
          }), (0, mO.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: bO(yO.play, LO)
          })]
        }), (0, mO.jsxs)(dO.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var OO, EO;
            (0, tO.h)(yO.key, null !== (OO = null === (EO = yO.play) || void 0 === EO ? void 0 : EO.playerEntityId) && void 0 !== OO ? OO : null).catch(gO.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [kO && zO && !hO && (0, mO.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, mO.jsx)(BO.c, {
            name: "play"
          }), " ", null !== yO.play ? LO("postMatch:watch") : LO("postMatch:watchMatch")]
        }), void 0 !== EO && (0, mO.jsx)(dO.h, {
          className: "MatchReplayCardClose",
          onClick: EO,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38411: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => gO,
      f: () => wO,
      j: () => BO,
      k: () => QO,
      m: () => tO
    });
    var kO = EO(58),
      LO = EO(1475),
      zO = EO(21);
    let nO = !1;
    const dO = new LO.d;

    function BO() {
      const [OO, yO] = (0, kO.useState)(nO);
      return (0, kO.useEffect)((() => (yO(nO), dO.add(yO))), []), OO
    }
    const HO = 800;

    function QO(OO) {
      return function(OO) {
        const [yO, EO] = (0, kO.useState)((() => performance.now() >= OO));
        return (0, kO.useEffect)((() => {
          const yO = OO - performance.now();
          if (yO <= 0) return void EO(!0);
          const kO = window.setTimeout((() => {
            EO(!0)
          }), yO);
          return () => {
            window.clearTimeout(kO)
          }
        }), [OO]), yO
      }(OO + HO)
    }
    let hO = 0,
      VO = 0;

    function tO(OO) {
      (0, kO.useEffect)((() => {
        if (OO) return bO(hO + 1, VO), () => {
          bO(hO - 1, VO)
        }
      }), [OO])
    }

    function gO(OO) {
      (0, kO.useEffect)((() => {
        if (OO) return zO.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          zO.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [OO])
    }

    function wO(OO) {
      (0, kO.useEffect)((() => {
        if (OO) return bO(hO, VO + 1), () => {
          bO(hO, VO - 1)
        }
      }), [OO])
    }

    function bO(OO, yO) {
      hO = OO, VO = yO, zO.e.set({
        isUiHiddenByPostMatch: OO > 0
      });
      const EO = OO + yO > 0;
      EO !== nO && (nO = EO, dO.forEach((OO => {
        OO(EO)
      })))
    }
  },
  38400: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO
    });
    var kO = EO(38402);

    function LO() {
      return (0, kO.g)("Leave current game and play recording?")
    }
  },
  38409: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      g: () => dO,
      k: () => nO
    });
    var kO = EO(1631),
      LO = EO(11939);
    const zO = "Failed to load recording";

    function nO(OO, yO, EO) {
      var zO;
      console.error(yO), kO.NotificationProvider.showAlertPopup({
        title: OO,
        subtitle: null !== (zO = (0, LO.k)(yO)) && void 0 !== zO ? zO : EO,
        confirmText: "OK"
      })
    }

    function dO(OO) {
      nO(zO, OO, LO.c.cantOpen.text)
    }
  },
  38392: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => VO,
      h: () => hO,
      i: () => tO
    });
    var kO = EO(58),
      LO = EO(2436),
      zO = EO(38398),
      nO = EO(404);
    const dO = "Someone";
    class BO {
      constructor(OO, yO) {
        this.found = OO, this.scope = yO, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = OO.me, this.myTeam = null === OO.me ? void 0 : OO.teams.get(OO.me), this.subject = OO.ownRecording || "me" === yO ? OO.me : null
      }
      shows(OO) {
        const {
          me: yO,
          myTeam: EO
        } = this, kO = "me" === this.scope;
        switch (OO.kind) {
          case "kill":
            return !kO || OO.killer === yO || OO.victim === yO;
          case "death":
            return !kO || OO.victim === yO;
          case "bed":
            return !kO || OO.breaker === yO || OO.team === EO;
          case "feed":
            return !kO || OO.actor === yO || OO.targetId === yO;
          case "armour":
            return !kO && !this.found.ownRecording || OO.player === yO;
          case "upgrade":
            return !kO && !this.found.ownRecording || OO.team === EO
        }
      }
      marker(OO) {
        const {
          subject: yO
        } = this, EO = null === yO ? void 0 : this.myTeam;
        switch (OO.kind) {
          case "kill": {
            const EO = OO.streak > 0 ? ` \xb7 ${OO.streak} kill streak` : "",
              kO = `${OO.finalKill?"Final kill: ":""}${this.name(OO.killer)} eliminated ${this.name(OO.victim,"you")}${EO}`;
            if (OO.victim === yO) return {
              xh: OO.xh,
              icon: "skull",
              tone: "bad",
              label: kO
            };
            const LO = OO.finalKill ? "star" : OO.streak > 0 ? "fire" : "swords";
            return {
              xh: OO.xh,
              icon: LO,
              tone: OO.killer === yO ? "good" : "neutral",
              label: kO
            }
          }
          case "death":
            return {
              xh: OO.xh, icon: "skull", tone: OO.victim === yO ? "bad" : "neutral", label: `${this.name(OO.victim)} died`
            };
          case "bed": {
            var kO;
            const LO = null === OO.breaker ? null !== (kO = OO.breakerName) && void 0 !== kO ? kO : "Something" : this.name(OO.breaker),
              zO = OO.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,nO.D)(OO.team)} bed`,
              dO = OO.team === EO ? "bad" : OO.breaker === yO && null !== yO ? "good" : "neutral";
            return {
              xh: OO.xh,
              icon: "hammer",
              tone: dO,
              label: `${LO} broke ${zO}`
            }
          }
          case "feed": {
            const yO = null === OO.targetId ? OO.targetName : this.name(OO.targetId, "you"),
              EO = null === yO ? "" : ` \u2192 ${yO}`,
              kO = "" === OO.withItem ? "" : ` (${OO.withItem})`;
            return {
              xh: OO.xh,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(OO.actor)}${EO}${kO}`
            }
          }
          case "armour":
            return {
              xh: OO.xh, icon: "shield", tone: OO.player === yO ? "good" : "neutral", label: `${this.name(OO.player)} got ${OO.material} armour`
            };
          case "upgrade": {
            const yO = OO.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,nO.D)(OO.team)} team`;
            return {
              xh: OO.xh,
              icon: "angles-up",
              tone: OO.team === EO ? "good" : "neutral",
              label: `${yO} upgraded armour to ${OO.tier}`
            }
          }
        }
      }
      name(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return OO === this.me && this.found.ownRecording ? yO : this.found.names.get(OO) || dO
      }
    }
    var HO = EO(1475);
    const QO = new class {
      constructor(OO, yO, EO) {
        this.scan = OO, this.replayId = yO, this.playbackMark = EO, this.listeners = new HO.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(OO, yO) {
        var EO, kO;
        const LO = ++this.opens;
        this.opening.add(LO), this.crop = null;
        const zO = this.startScan(OO, LO);
        try {
          await yO()
        } catch (HO) {
          var nO;
          throw this.opening.delete(LO), null === (nO = this.scanning.get(LO)) || void 0 === nO || nO.abort(), this.showSettled(), HO
        }
        this.opening.delete(LO);
        const dO = this.replayId(),
          BO = this.playbackMark();
        null !== dO && LO > (null !== (EO = null === (kO = this.settled) || void 0 === kO ? void 0 : kO.open) && void 0 !== EO ? EO : this.shownOpen) && (this.settled = {
          open: LO,
          replayId: dO,
          scan: zO,
          openedMark: BO
        }), this.showSettled()
      }
      noteCrop(OO, yO, EO) {
        var kO;
        const LO = (null === (kO = this.shown) || void 0 === kO ? void 0 : kO.replayId) === OO ? this.shown : null;
        this.crop = LO && {
          fromId: OO,
          scan: LO.scan,
          crops: [...LO.crops, {
            start: yO,
            end: EO
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(OO) {
        const {
          crop: yO
        } = this;
        null !== yO && null !== OO && OO !== yO.fromId && (this.crop = null, this.show(OO, yO.scan, yO.crops, null))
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
      chooseScope(OO, yO) {
        var EO;
        (null === (EO = this.shown) || void 0 === EO ? void 0 : EO.replayId) === OO && (this.shown.scan.scope = yO, this.changed())
      }
      subscribe(OO) {
        return this.listeners.add(OO)
      }
      startScan(OO, yO) {
        const EO = {
            found: null,
            scope: null
          },
          kO = new AbortController;
        return this.scanning.set(yO, kO), this.scan(OO, kO.signal).then((OO => {
          var yO;
          EO.found = OO, (null === (yO = this.shown) || void 0 === yO ? void 0 : yO.scan) === EO && this.show(this.shown.replayId, EO, this.shown.crops, this.shown.openedMark)
        }), (OO => {
          console.error(OO)
        })).finally((() => {
          this.scanning.delete(yO)
        })), EO
      }
      showSettled() {
        const {
          settled: OO
        } = this;
        if (null !== OO && ![...this.opening].some((yO => yO > OO.open)) && (this.settled = null, this.replayId() === OO.replayId)) {
          for (const [yO, EO] of this.scanning) yO < OO.open && EO.abort();
          this.shownOpen = OO.open, this.show(OO.replayId, OO.scan, [], OO.openedMark)
        }
      }
      show(OO, yO, EO, kO) {
        const LO = yO.found && EO.reduce(((OO, yO) => function(OO, yO, EO) {
          const kO = OO.moments.filter((OO => OO.xh >= yO && OO.xh <= EO)).map((OO => ({
            ...OO,
            xh: OO.xh - yO
          })));
          return {
            ...OO,
            moments: kO
          }
        }(OO, yO.start, yO.end)), yO.found);
        this.shown = {
          replayId: OO,
          scan: yO,
          crops: EO,
          moments: LO,
          openedMark: kO
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((OO => {
          OO()
        }))
      }
    }((async function(OO, yO) {
      var kO;
      if (OO.byteLength > (null !== (kO = (0, zO.e)().maxBytes) && void 0 !== kO ? kO : 1 / 0)) return null;
      const LO = OO.slice(),
        nO = await EO.e(289).then((() => EO(44477)));
      if (yO.aborted) return null;
      const dO = new nO.default;
      return new Promise(((OO, EO) => {
        yO.addEventListener("abort", (() => {
          dO.terminate(), OO(null)
        })), dO.onmessage = yO => {
          dO.terminate(), OO(yO.data)
        }, dO.onerror = OO => {
          dO.terminate(), EO(new Error(`Reading the replay's moments failed: ${OO.message}`))
        }, dO.postMessage(LO, [LO.buffer])
      }))
    }), (() => {
      var OO, yO;
      return null !== (OO = null === (yO = LO.gameBridge.latest("replay")) || void 0 === yO ? void 0 : yO.id) && void 0 !== OO ? OO : null
    }), (() => {
      var OO, yO;
      return null !== (OO = null === (yO = LO.gameBridge.latest("replayEdits")) || void 0 === yO ? void 0 : yO.playbackMark) && void 0 !== OO ? OO : null
    }));

    function hO(OO, yO) {
      return QO.open(OO, (() => (0, zO.e)().open(OO, yO)))
    }

    function VO(OO, yO, EO) {
      QO.noteCrop(OO, yO, EO)
    }

    function tO(OO) {
      const [, yO] = (0, kO.useReducer)((OO => OO + 1), 0);
      (0, kO.useEffect)((() => (yO(), QO.subscribe(yO))), []), (0, kO.useEffect)((() => {
        QO.noteReplayId(OO)
      }), [OO]);
      const EO = QO.momentsFor(OO),
        LO = QO.openedMarkFor(OO),
        zO = QO.scopeFor(OO),
        nO = null === EO || null === EO.me ? "all" : null !== zO && void 0 !== zO ? zO : EO.ownRecording ? "me" : "all",
        HO = (0, kO.useMemo)((() => null === EO ? [] : function(OO, yO) {
          const EO = new BO(OO, null === OO.me ? "all" : yO);
          return OO.moments.filter((OO => EO.shows(OO))).map((OO => EO.marker(OO)))
        }(EO, nO)), [EO, nO]),
        hO = (0, kO.useCallback)((yO => {
          null !== OO && QO.chooseScope(OO, yO)
        }), [OO]);
      return (0, kO.useMemo)((() => {
        if (null === EO || 0 === EO.moments.length) return null;
        const OO = null === EO.me ? null : EO.ownRecording ? "Me" : EO.names.get(EO.me) || dO,
          yO = EO.ownRecording ? null : LO;
        return {
          markers: HO,
          followed: OO,
          scope: nO,
          onScopeChange: hO,
          gameMark: yO
        }
      }), [EO, HO, hO, LO, nO])
    }
  },
  38378: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO
    });
    var kO = EO(2498),
      LO = EO(6153);

    function zO() {
      const OO = (0, LO.l)(),
        yO = (0, kO.h)("replay", (OO => null !== OO));
      return OO || yO
    }
  },
  38386: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => gO,
      e: () => wO,
      h: () => bO
    });
    var kO = EO(2436),
      LO = EO(2463),
      zO = EO(11930),
      nO = EO(11939),
      dO = EO(6153),
      BO = EO(38392),
      HO = EO(38400),
      QO = EO(38404),
      hO = EO(1962);
    let VO = !1;
    const tO = new Set;

    function gO(OO) {
      return tO.has(OO)
    }
    async function wO(OO) {
      await RO(await (0, zO.d)(OO))
    }
    async function bO(OO, yO) {
      if (!VO && DO(OO)) {
        VO = !0;
        try {
          if (!await (0, HO.c)() || !DO(OO)) return;
          const kO = await (0, zO.d)(OO).catch((yO => {
            var EO;
            yO instanceof Error && yO.message === nO.c.matchNotKept.text && (tO.add(OO), (null === (EO = LO.e.values.matchReplay) || void 0 === EO ? void 0 : EO.key) === OO && LO.e.apply({
              matchReplay: null
            }));
            throw yO
          }));
          if (!DO(OO)) return;
          (0, hO.i)();
          const {
            pathname: dO,
            search: BO
          } = window.location;
          dO.startsWith("/play/") && (0, QO.h)(dO + BO);
          try {
            await RO({
              bytes: kO.bytes,
              source: {
                ...kO.source,
                followEntityId: yO
              }
            })
          } catch (EO) {
            throw UO() && (0, QO.h)("/"), EO
          }
        } finally {
          VO = !1
        }
      }
    }

    function DO(OO) {
      var yO;
      return (null === (yO = LO.e.values.matchReplay) || void 0 === yO ? void 0 : yO.key) === OO && UO() && !(0, dO.g)()
    }

    function UO() {
      const {
        websocketUrl: OO,
        replay: yO
      } = kO.gameBridge.latest("connectedGame");
      return null !== OO && !yO
    }
    async function RO(OO) {
      (0, dO.k)(!0), await (0, BO.h)(OO.bytes, OO.source), kO.gameBridge.send("setReplayPlaying", !0)
    }
  },
  7374: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => VO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1674),
      nO = EO(1772),
      dO = EO(4856),
      BO = EO(741),
      HO = EO(4804),
      QO = EO(6079),
      hO = EO(1265);

    function VO(OO) {
      let {
        game: yO
      } = OO;
      const EO = (0, BO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kO = (0, HO.g)(yO, EO),
        VO = (0, dO.f)(kO),
        tO = void 0 !== VO.blurhash;
      return (0, hO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [VO.isLoading && !tO && (0, hO.jsx)(nO.d, {
          loaderType: "Secondary"
        }), !VO.failed && (null !== VO.src || tO) && (0, hO.jsx)("div", {
          className: LO()("SchematicImage", QO.h, {
            SchematicImageFadeIn: VO.fadeIn && !tO
          }),
          style: (0, QO.e)(VO),
          children: (0, hO.jsx)(QO.b, {
            image: VO
          })
        }), VO.failed && (0, hO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hO.jsx)(zO.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  38069: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(6510),
      LO = EO(6496);

    function zO(OO) {
      let {
        children: yO,
        showing: EO,
        globallyUniqueKey: zO,
        alwaysMountChildren: nO = !1,
        doGameplayStartStopOnShow: dO = !0,
        keepsMovement: BO = !1
      } = OO;
      return (0, LO.b)(!0, EO, zO, BO), (0, kO.c)(dO, EO), EO || nO ? yO : null
    }
  },
  38415: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => cO,
      B: () => VO,
      F: () => ZO,
      d: () => UO,
      e: () => DO,
      h: () => wO,
      k: () => bO,
      n: () => BO,
      r: () => HO,
      s: () => QO,
      t: () => hO,
      w: () => RO,
      z: () => KO
    });
    var kO = EO(58),
      LO = EO(4692),
      zO = EO(4185),
      nO = EO(24),
      dO = EO(6173);
    const BO = 8,
      HO = "InGameHeaderContainer",
      QO = "TopRightElements",
      hO = "TopRightAlerts";

    function VO(OO) {
      const [yO] = (0, LO.c)(), [EO, zO] = (0, kO.useState)(!1);
      return (0, kO.useLayoutEffect)((() => {
        if (!OO) return;
        const yO = document.querySelector(`.${HO}`),
          EO = document.querySelector(`.${QO}`),
          kO = () => {
            const kO = OO.getBoundingClientRect(),
              LO = yO ? yO.getBoundingClientRect().right : 0,
              nO = EO ? EO.getBoundingClientRect().left : window.innerWidth,
              dO = kO.left < LO + BO,
              HO = kO.right > nO - BO;
            zO(dO || HO)
          };
        kO();
        const LO = new ResizeObserver(kO);
        return LO.observe(OO), yO && LO.observe(yO), EO && LO.observe(EO), () => {
          LO.disconnect()
        }
      }), [OO, yO]), EO
    }
    const tO = `.InGameUi .${HO}`,
      gO = [tO, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      wO = `.InGameUi .${QO}`,
      bO = `${wO} .${dO.b}`,
      DO = "cornerPushed",
      UO = 1e3;

    function RO(OO, yO, EO) {
      for (const kO of EO) yO.includes(kO) || OO.observe(kO);
      for (const kO of yO) EO.includes(kO) || OO.unobserve(kO);
      return EO
    }

    function KO(OO, yO) {
      return FO(OO).some((OO => fO(OO, yO)))
    }

    function cO(OO, yO) {
      return FO(OO).some((OO => {
        var EO;
        return OO.getBoundingClientRect().bottom > yO.top && 0 !== (null === (EO = OO.closest(`.${dO.e}-exit`)) || void 0 === EO ? void 0 : EO.getBoundingClientRect().height) && fO(OO, yO)
      }))
    }

    function FO(OO) {
      return Array.from(OO.querySelectorAll(`:scope > .${dO.e} .NotificationToast`))
    }

    function fO(OO, yO) {
      const EO = OO.getBoundingClientRect(),
        kO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
      return EO.width > 0 && yO.left < EO.right - kO + BO && yO.right > EO.left - kO - BO
    }
    const GO = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function ZO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
        EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        LO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dO, HO] = (0, kO.useState)(GO), QO = (0, kO.useRef)(null);
      return (0, kO.useLayoutEffect)((() => {
        if (!OO) return;
        const kO = new ResizeObserver((() => {
          FO()
        }));
        kO.observe(OO), yO && yO !== OO && kO.observe(yO);
        let dO = [],
          VO = null;

        function DO(OO, yO, EO) {
          HO((kO => kO.top === OO && kO.bottom === yO && kO.belowToasts === EO ? kO : {
            top: OO,
            bottom: yO,
            belowToasts: EO
          }))
        }

        function cO(OO) {
          var EO, kO;
          const LO = null !== (EO = null === yO || void 0 === yO || null === (kO = yO.offsetParent) || void 0 === kO ? void 0 : kO.getBoundingClientRect().top) && void 0 !== EO ? EO : 0;
          return Math.ceil(OO + BO / 2) - Math.round(LO)
        }

        function FO() {
          var yO;
          const zO = OO.getBoundingClientRect(),
            nO = Math.ceil(zO.bottom),
            HO = function() {
              var OO, yO;
              const EO = gO.map((OO => document.querySelector(OO))).filter((OO => null !== OO));
              VO = LO ? document.querySelector(bO) : null;
              const zO = null === (OO = VO) || void 0 === OO ? void 0 : OO.closest(wO),
                nO = null === (yO = VO) || void 0 === yO ? void 0 : yO.closest(`.${hO}`);
              return dO = RO(kO, dO, VO && zO && nO ? [...EO, VO, zO, nO] : EO), EO
            }(),
            QO = function(OO) {
              if (!VO) return null;
              const yO = VO.getBoundingClientRect();
              return yO.height <= 0 ? null : KO(VO, OO) ? cO(yO.bottom) : null
            }(zO),
            UO = HO.filter((OO => {
              const yO = OO.getBoundingClientRect();
              return yO.width > 0 && yO.height > 0 && zO.left < yO.right + BO && zO.right > yO.left - BO
            }));
          if (0 === UO.length && !EO) return void DO(null, nO, QO);
          const FO = HO.find((OO => OO.matches(tO)));
          DO(cO(Math.max(null !== (yO = null === FO || void 0 === FO ? void 0 : FO.getBoundingClientRect().bottom) && void 0 !== yO ? yO : 0, ...UO.map((OO => OO.getBoundingClientRect().bottom)))), nO, QO)
        }
        QO.current = FO;
        const fO = setInterval(FO, UO);
        FO(), window.addEventListener("resize", FO);
        const GO = (0, nO.n)(zO.c, FO);
        return () => {
          QO.current = null, kO.disconnect(), clearInterval(fO), window.removeEventListener("resize", FO), GO()
        }
      }), [OO, yO, EO, LO]), (0, kO.useLayoutEffect)((() => {
        var OO;
        null === (OO = QO.current) || void 0 === OO || OO.call(QO)
      }), [dO.top, dO.belowToasts]), dO
    }
  },
  11930: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => wO,
      f: () => gO,
      i: () => tO,
      j: () => VO
    });
    const kO = {
      reason: "matchNotKept"
    };
    const LO = "replays/m/",
      zO = "A-Za-z0-9_",
      nO = new RegExp(`^${LO.replace(/\//g,"\\/")}\\d{8}\\/[${zO}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var dO = EO(685),
      BO = EO(1812),
      HO = EO(104),
      QO = EO(1286),
      hO = EO(11939);

    function VO() {
      const OO = HO.currentUrl.getSearchParam(HO.MATCH_REPLAY_PARAM);
      return null === OO ? null : (HO.currentUrl.removeSearchParam(HO.MATCH_REPLAY_PARAM), function(OO) {
        return "string" === typeof OO && nO.test(OO)
      }(OO) ? OO : null)
    }

    function tO() {
      return HO.currentUrl.getSearchParam(HO.MATCH_REPLAY_PARAM)
    }

    function gO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tO();
      if (null === yO) return OO;
      const EO = new URL(OO, window.location.origin);
      return EO.searchParams.set(HO.MATCH_REPLAY_PARAM, yO), EO.pathname + EO.search + EO.hash
    }
    async function wO(OO) {
      (0, hO.i)(hO.c.matchDownloading);
      try {
        return {
          bytes: await BO.d.getMatchReplay(await QO.userContextManager.getCurrentUserContext(), OO),
          source: {
            fileName: OO.slice(OO.lastIndexOf("/") + 1)
          }
        }
      } catch (EO) {
        const OO = EO instanceof dO.b && 435 === EO.httpCode && ("object" === typeof(yO = EO.responseBody) && null !== yO && yO.reason === kO.reason) ? hO.c.matchNotKept : hO.c.matchDownloadFailed;
        throw new Error(OO.text, {
          cause: EO
        })
      } finally {
        (0, hO.f)(hO.c.matchDownloading)
      }
      var yO
    }
  },
  38404: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      f: () => zO,
      h: () => LO
    });
    let kO = "/";

    function LO(OO) {
      kO = OO
    }

    function zO() {
      return kO
    }
    let nO = !1;
    async function dO(OO, yO) {
      if (!nO) {
        nO = !0;
        try {
          const [{
            reloadBloxd: kO
          }, {
            NotificationProvider: LO
          }] = await Promise.all([Promise.resolve().then((() => EO(2158))), Promise.resolve().then((() => EO(1631)))]);
          if (!OO || !0 === await LO.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void kO(yO)
        } catch (kO) {
          console.error("Leaving the replay failed", kO)
        }
        nO = !1
      }
    }
  },
  38402: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      g: () => nO
    });
    var kO = EO(2436),
      LO = EO(1631);
    async function zO(OO) {
      return !0 === await LO.NotificationProvider.showPromptPopup({
        title: OO,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function nO(OO) {
      return null === kO.gameBridge.latest("connectedGame").websocketUrl || zO(OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);