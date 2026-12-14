export const id = 138;
export const ids = [138];
export const modules = {
  38665: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => OY,
      g: () => WY,
      i: () => EY,
      m: () => tY
    });
    var lY = bY(64),
      HY = bY(438),
      vY = bY(4158),
      qY = bY(1587),
      BY = bY(1900),
      VY = bY(1813),
      yY = bY(1517),
      pY = bY(16),
      ZY = bY(1406),
      fY = bY(38667),
      CY = bY(38673),
      oY = bY(38713);
    const FY = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function xY(YY, QY) {
      const bY = 0 === YY.kills ? null : QY(1 === YY.kills && YY.finalKill ? "postMatch:potgFinalKill" : FY[Math.min(YY.kills, FY.length - 1)]);
      if (0 === YY.beds) return null !== bY && void 0 !== bY ? bY : "";
      if (null === bY) return 1 === YY.beds ? QY("postMatch:potgBedBreak") : QY("postMatch:potgBedBreaks", {
        count: String(YY.beds)
      });
      const lY = 1 === YY.beds ? QY("postMatch:potgBedBreakJoined") : QY("postMatch:potgBedBreaks", {
        count: String(YY.beds)
      });
      return QY("postMatch:potgKillsAndBeds", {
        kills: bY,
        beds: lY
      })
    }
    var KY = bY(38718),
      eY = bY(1897),
      DY = bY(38720),
      GY = bY(4293),
      AY = bY(6335),
      LY = bY(18);
    const mY = "--below-hud",
      PY = `.InGameUi .${DY.x}`,
      rY = [`${PY} .UiRequests`, `${PY} .${AY.b}`, `body > .${AY.c}`, ".InGameUi .ChatInputWrapper"],
      jY = [".InGameUi .Chat"],
      cY = "data-hidden-under-hud";

    function hY(YY, QY) {
      (0, lY.useLayoutEffect)((() => {
        const bY = YY.current;
        if (!QY || null === bY) return;
        const lY = new ResizeObserver((() => {
          qY()
        }));
        let HY = [];

        function vY(YY) {
          return YY.map((YY => document.querySelector(YY))).filter((YY => null !== YY))
        }

        function qY() {
          var YY;
          const QY = function() {
              const YY = vY(rY),
                QY = [...YY, ...vY(jY)];
              for (const bY of QY) HY.includes(bY) || lY.observe(bY);
              for (const bY of HY) QY.includes(bY) || lY.unobserve(bY);
              return HY = QY, YY
            }(),
            qY = bY.offsetParent;
          if (bY.style.removeProperty(mY), bY.removeAttribute(cY), null === qY) return;
          const BY = bY.getBoundingClientRect(),
            VY = qY.getBoundingClientRect(),
            yY = function(YY, QY, bY) {
              const lY = QY.filter((QY => QY.height > 0 && QY.left < YY.right && QY.right > YY.left));
              let HY = YY.top,
                vY = !1;
              for (let qY = 0; qY <= lY.length; qY++) {
                const QY = HY + YY.height,
                  bY = lY.filter((YY => YY.top < QY && YY.bottom + DY.p > HY));
                if (0 === bY.length) break;
                HY = Math.max(...bY.map((YY => YY.bottom + DY.p))), vY = !0
              }
              return vY ? Math.ceil(HY - bY.top) : null
            }(BY, QY.map((YY => YY.getBoundingClientRect())), VY);
          if (null === yY) return;
          bY.style.setProperty(mY, `${yY}px`);
          const pY = null === (YY = document.querySelector(".InGameUi .JoystickBase")) || void 0 === YY ? void 0 : YY.getBoundingClientRect(),
            ZY = VY.top + yY;
          (void 0 !== pY && pY.height > 0 && pY.left < BY.right && pY.right > BY.left && pY.top < ZY + BY.height && pY.bottom > ZY || yY + BY.height > .5 * VY.height + DY.p) && bY.setAttribute(cY, "")
        }
        lY.observe(bY);
        for (const YY of document.querySelectorAll(`${PY}, ${PY} .${DY.y}`)) lY.observe(YY);
        qY();
        const BY = setInterval(qY, 1e3);
        window.addEventListener("resize", qY);
        const VY = (0, LY.p)(GY.f, qY);
        return () => {
          lY.disconnect(), clearInterval(BY), window.removeEventListener("resize", qY), VY(), bY.style.removeProperty(mY), bY.removeAttribute(cY)
        }
      }), [YY, QY])
    }
    bY(2512);
    var wY = bY(1418);
    let dY = null;
    const gY = new Set;

    function zY(YY) {
      dY = YY;
      for (const QY of gY) QY()
    }

    function iY() {
      const YY = tY(),
        QY = function() {
          const [YY, QY] = (0, lY.useState)(dY);
          return (0, lY.useEffect)((() => {
            const YY = () => {
              QY(dY)
            };
            return gY.add(YY), YY(), () => {
              gY.delete(YY)
            }
          }), []), YY
        }(),
        bY = (0, KY.k)(),
        HY = (0, fY.c)(),
        {
          isUiHidden: vY
        } = (0, pY.o)(["isUiHidden"]);
      return null === YY || QY === YY.key || bY || HY || vY ? null : YY
    }

    function uY() {
      const {
        isTouchScreen: YY,
        menuStack: QY
      } = (0, pY.o)(["isTouchScreen", "menuStack"]);
      return !YY && (0, ZY.j)(QY) && !(0, ZY.k)(QY, HY.n.SHOP) && !(0, ZY.k)(QY, HY.n.WORLD_CODE)
    }
    const OY = (0, lY.memo)((function() {
      const YY = iY(),
        QY = uY(),
        bY = null !== YY && !QY,
        HY = (0, lY.useRef)(null);
      return hY(HY, bY), bY ? (0, wY.jsx)("div", {
        ref: HY,
        className: "MatchReplayCardStandalone",
        children: (0, wY.jsx)(EY, {
          offer: YY,
          escHint: !0,
          close: () => {
            zY(YY.key)
          }
        })
      }) : null
    }));

    function WY() {
      const YY = iY(),
        QY = uY(),
        {
          crosshairGameView: bY
        } = (0, pY.o)(["crosshairGameView"]);
      return null === YY || !QY || bY ? null : (0, wY.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, wY.jsx)(EY, {
          offer: YY,
          close: () => {
            zY(YY.key)
          }
        })
      })
    }

    function tY() {
      const YY = (0, vY.k)("matchReplay");
      return null !== YY && (0, CY.d)(YY.key) ? null : YY
    }

    function EY(YY) {
      let {
        offer: QY,
        close: bY,
        escHint: lY = !1
      } = YY;
      const {
        t: HY
      } = (0, yY.B)(), vY = (0, eY.f)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: ZY
      } = (0, pY.o)(["isTouchScreen"]);
      return (0, wY.jsxs)(qY.c, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== QY.play && (0, wY.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, wY.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: HY("postMatch:playOfTheGame", {
              name: QY.play.name
            })
          }), (0, wY.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: xY(QY.play, HY)
          })]
        }), (0, wY.jsxs)(BY.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var YY, bY;
            (0, CY.j)(QY.key, null !== (YY = null === (bY = QY.play) || void 0 === bY ? void 0 : bY.playerEntityId) && void 0 !== YY ? YY : null).catch(oY.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [lY && vY && !ZY && (0, wY.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, wY.jsx)(VY.e, {
            name: "play"
          }), " ", null !== QY.play ? HY("postMatch:watch") : HY("postMatch:watchMatch")]
        }), void 0 !== bY && (0, wY.jsx)(BY.j, {
          className: "MatchReplayCardClose",
          onClick: bY,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38718: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => oY,
      g: () => FY,
      k: () => VY,
      o: () => pY,
      r: () => CY
    });
    var lY = bY(64),
      HY = bY(1628),
      vY = bY(16);
    let qY = !1;
    const BY = new HY.d;

    function VY() {
      const [YY, QY] = (0, lY.useState)(qY);
      return (0, lY.useEffect)((() => (QY(qY), BY.add(QY))), []), YY
    }
    const yY = 800;

    function pY(YY) {
      return function(YY) {
        const [QY, bY] = (0, lY.useState)((() => performance.now() >= YY));
        return (0, lY.useEffect)((() => {
          const QY = YY - performance.now();
          if (QY <= 0) return void bY(!0);
          const lY = window.setTimeout((() => {
            bY(!0)
          }), QY);
          return () => {
            window.clearTimeout(lY)
          }
        }), [YY]), QY
      }(YY + yY)
    }
    let ZY = 0,
      fY = 0;

    function CY(YY) {
      (0, lY.useEffect)((() => {
        if (YY) return xY(ZY + 1, fY), () => {
          xY(ZY - 1, fY)
        }
      }), [YY])
    }

    function oY(YY) {
      (0, lY.useEffect)((() => {
        if (YY) return vY.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          vY.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [YY])
    }

    function FY(YY) {
      (0, lY.useEffect)((() => {
        if (YY) return xY(ZY, fY + 1), () => {
          xY(ZY, fY - 1)
        }
      }), [YY])
    }

    function xY(YY, QY) {
      ZY = YY, fY = QY, vY.d.set({
        isUiHiddenByPostMatch: YY > 0
      });
      const bY = YY + QY > 0;
      bY !== qY && (qY = bY, BY.forEach((YY => {
        YY(bY)
      })))
    }
  },
  38690: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY
    });
    var lY = bY(38699);

    function HY() {
      return (0, lY.i)("Leave current game and play recording?")
    }
  },
  38713: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      d: () => BY,
      f: () => qY
    });
    var lY = bY(1776),
      HY = bY(12191);
    const vY = "Failed to load recording";

    function qY(YY, QY, bY) {
      var vY;
      console.error(QY), lY.NotificationProvider.showAlertPopup({
        title: YY,
        subtitle: null !== (vY = (0, HY.l)(QY)) && void 0 !== vY ? vY : bY,
        confirmText: "OK"
      })
    }

    function BY(YY) {
      qY(vY, YY, HY.e.cantOpen.text)
    }
  },
  38678: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => fY,
      e: () => ZY,
      f: () => CY
    });
    var lY = bY(64),
      HY = bY(2547),
      vY = bY(38686),
      qY = bY(446);
    const BY = "Someone";
    class VY {
      constructor(YY, QY) {
        this.found = YY, this.scope = QY, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = YY.me, this.myTeam = null === YY.me ? void 0 : YY.teams.get(YY.me), this.subject = YY.ownRecording || "me" === QY ? YY.me : null
      }
      shows(YY) {
        const {
          me: QY,
          myTeam: bY
        } = this, lY = "me" === this.scope;
        switch (YY.kind) {
          case "kill":
            return !lY || YY.killer === QY || YY.victim === QY;
          case "death":
            return !lY || YY.victim === QY;
          case "bed":
            return !lY || YY.breaker === QY || YY.team === bY;
          case "feed":
            return !lY || YY.actor === QY || YY.targetId === QY;
          case "armour":
            return !lY && !this.found.ownRecording || YY.player === QY;
          case "upgrade":
            return !lY && !this.found.ownRecording || YY.team === bY
        }
      }
      marker(YY) {
        const {
          subject: QY
        } = this, bY = null === QY ? void 0 : this.myTeam;
        switch (YY.kind) {
          case "kill": {
            const bY = YY.streak > 0 ? ` \xb7 ${YY.streak} kill streak` : "",
              lY = `${YY.finalKill?"Final kill: ":""}${this.name(YY.killer)} eliminated ${this.name(YY.victim,"you")}${bY}`;
            if (YY.victim === QY) return {
              AZ: YY.AZ,
              icon: "skull",
              tone: "bad",
              label: lY
            };
            const HY = YY.finalKill ? "star" : YY.streak > 0 ? "fire" : "swords";
            return {
              AZ: YY.AZ,
              icon: HY,
              tone: YY.killer === QY ? "good" : "neutral",
              label: lY
            }
          }
          case "death":
            return {
              AZ: YY.AZ, icon: "skull", tone: YY.victim === QY ? "bad" : "neutral", label: `${this.name(YY.victim)} died`
            };
          case "bed": {
            var lY;
            const HY = null === YY.breaker ? null !== (lY = YY.breakerName) && void 0 !== lY ? lY : "Something" : this.name(YY.breaker),
              vY = YY.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,qY.J)(YY.team)} bed`,
              BY = YY.team === bY ? "bad" : YY.breaker === QY && null !== QY ? "good" : "neutral";
            return {
              AZ: YY.AZ,
              icon: "hammer",
              tone: BY,
              label: `${HY} broke ${vY}`
            }
          }
          case "feed": {
            const QY = null === YY.targetId ? YY.targetName : this.name(YY.targetId, "you"),
              bY = null === QY ? "" : ` \u2192 ${QY}`,
              lY = "" === YY.withItem ? "" : ` (${YY.withItem})`;
            return {
              AZ: YY.AZ,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(YY.actor)}${bY}${lY}`
            }
          }
          case "armour":
            return {
              AZ: YY.AZ, icon: "shield", tone: YY.player === QY ? "good" : "neutral", label: `${this.name(YY.player)} got ${YY.material} armour`
            };
          case "upgrade": {
            const QY = YY.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,qY.J)(YY.team)} team`;
            return {
              AZ: YY.AZ,
              icon: "angles-up",
              tone: YY.team === bY ? "good" : "neutral",
              label: `${QY} upgraded armour to ${YY.tier}`
            }
          }
        }
      }
      name(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return YY === this.me && this.found.ownRecording ? QY : this.found.names.get(YY) || BY
      }
    }
    var yY = bY(1628);
    const pY = new class {
      constructor(YY, QY, bY) {
        this.scan = YY, this.replayId = QY, this.playbackMark = bY, this.listeners = new yY.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(YY, QY) {
        var bY, lY;
        const HY = ++this.opens;
        this.opening.add(HY), this.crop = null;
        const vY = this.startScan(YY, HY);
        try {
          await QY()
        } catch (yY) {
          var qY;
          throw this.opening.delete(HY), null === (qY = this.scanning.get(HY)) || void 0 === qY || qY.abort(), this.showSettled(), yY
        }
        this.opening.delete(HY);
        const BY = this.replayId(),
          VY = this.playbackMark();
        null !== BY && HY > (null !== (bY = null === (lY = this.settled) || void 0 === lY ? void 0 : lY.open) && void 0 !== bY ? bY : this.shownOpen) && (this.settled = {
          open: HY,
          replayId: BY,
          scan: vY,
          openedMark: VY
        }), this.showSettled()
      }
      noteCrop(YY, QY, bY) {
        var lY;
        const HY = (null === (lY = this.shown) || void 0 === lY ? void 0 : lY.replayId) === YY ? this.shown : null;
        this.crop = HY && {
          fromId: YY,
          scan: HY.scan,
          crops: [...HY.crops, {
            start: QY,
            end: bY
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(YY) {
        const {
          crop: QY
        } = this;
        null !== QY && null !== YY && YY !== QY.fromId && (this.crop = null, this.show(YY, QY.scan, QY.crops, null))
      }
      momentsFor(YY) {
        return null !== this.shown && this.shown.replayId === YY ? this.shown.moments : null
      }
      scopeFor(YY) {
        return null !== this.shown && this.shown.replayId === YY ? this.shown.scan.scope : null
      }
      openedMarkFor(YY) {
        return null !== this.shown && this.shown.replayId === YY ? this.shown.openedMark : null
      }
      chooseScope(YY, QY) {
        var bY;
        (null === (bY = this.shown) || void 0 === bY ? void 0 : bY.replayId) === YY && (this.shown.scan.scope = QY, this.changed())
      }
      subscribe(YY) {
        return this.listeners.add(YY)
      }
      startScan(YY, QY) {
        const bY = {
            found: null,
            scope: null
          },
          lY = new AbortController;
        return this.scanning.set(QY, lY), this.scan(YY, lY.signal).then((YY => {
          var QY;
          bY.found = YY, (null === (QY = this.shown) || void 0 === QY ? void 0 : QY.scan) === bY && this.show(this.shown.replayId, bY, this.shown.crops, this.shown.openedMark)
        }), (YY => {
          console.error(YY)
        })).finally((() => {
          this.scanning.delete(QY)
        })), bY
      }
      showSettled() {
        const {
          settled: YY
        } = this;
        if (null !== YY && ![...this.opening].some((QY => QY > YY.open)) && (this.settled = null, this.replayId() === YY.replayId)) {
          for (const [QY, bY] of this.scanning) QY < YY.open && bY.abort();
          this.shownOpen = YY.open, this.show(YY.replayId, YY.scan, [], YY.openedMark)
        }
      }
      show(YY, QY, bY, lY) {
        const HY = QY.found && bY.reduce(((YY, QY) => function(YY, QY, bY) {
          const lY = YY.moments.filter((YY => YY.AZ >= QY && YY.AZ <= bY)).map((YY => ({
            ...YY,
            AZ: YY.AZ - QY
          })));
          return {
            ...YY,
            moments: lY
          }
        }(YY, QY.start, QY.end)), QY.found);
        this.shown = {
          replayId: YY,
          scan: QY,
          crops: bY,
          moments: HY,
          openedMark: lY
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((YY => {
          YY()
        }))
      }
    }((async function(YY, QY) {
      var lY;
      if (YY.byteLength > (null !== (lY = (0, vY.e)().maxBytes) && void 0 !== lY ? lY : 1 / 0)) return null;
      const HY = YY.slice(),
        qY = await bY.e(289).then((() => bY(44818)));
      if (QY.aborted) return null;
      const BY = new qY.default;
      return new Promise(((YY, bY) => {
        QY.addEventListener("abort", (() => {
          BY.terminate(), YY(null)
        })), BY.onmessage = QY => {
          BY.terminate(), YY(QY.data)
        }, BY.onerror = YY => {
          BY.terminate(), bY(new Error(`Reading the replay's moments failed: ${YY.message}`))
        }, BY.postMessage(HY, [HY.buffer])
      }))
    }), (() => {
      var YY, QY;
      return null !== (YY = null === (QY = HY.gameBridge.latest("replay")) || void 0 === QY ? void 0 : QY.id) && void 0 !== YY ? YY : null
    }), (() => {
      var YY, QY;
      return null !== (YY = null === (QY = HY.gameBridge.latest("replayEdits")) || void 0 === QY ? void 0 : QY.playbackMark) && void 0 !== YY ? YY : null
    }));

    function ZY(YY, QY) {
      return pY.open(YY, (() => (0, vY.e)().open(YY, QY)))
    }

    function fY(YY, QY, bY) {
      pY.noteCrop(YY, QY, bY)
    }

    function CY(YY) {
      const [, QY] = (0, lY.useReducer)((YY => YY + 1), 0);
      (0, lY.useEffect)((() => (QY(), pY.subscribe(QY))), []), (0, lY.useEffect)((() => {
        pY.noteReplayId(YY)
      }), [YY]);
      const bY = pY.momentsFor(YY),
        HY = pY.openedMarkFor(YY),
        vY = pY.scopeFor(YY),
        qY = null === bY || null === bY.me ? "all" : null !== vY && void 0 !== vY ? vY : bY.ownRecording ? "me" : "all",
        yY = (0, lY.useMemo)((() => null === bY ? [] : function(YY, QY) {
          const bY = new VY(YY, null === YY.me ? "all" : QY);
          return YY.moments.filter((YY => bY.shows(YY))).map((YY => bY.marker(YY)))
        }(bY, qY)), [bY, qY]),
        ZY = (0, lY.useCallback)((QY => {
          null !== YY && pY.chooseScope(YY, QY)
        }), [YY]);
      return (0, lY.useMemo)((() => {
        if (null === bY || 0 === bY.moments.length) return null;
        const YY = null === bY.me ? null : bY.ownRecording ? "Me" : bY.names.get(bY.me) || BY,
          QY = bY.ownRecording ? null : HY;
        return {
          markers: yY,
          followed: YY,
          scope: qY,
          onScopeChange: ZY,
          gameMark: QY
        }
      }), [bY, yY, ZY, HY, qY])
    }
  },
  38667: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY
    });
    var lY = bY(2596),
      HY = bY(6310);

    function vY() {
      const YY = (0, HY.j)(),
        QY = (0, lY.h)("replay", (YY => null !== YY));
      return YY || QY
    }
  },
  38673: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => oY,
      h: () => FY,
      j: () => xY
    });
    var lY = bY(2547),
      HY = bY(2569),
      vY = bY(12185),
      qY = bY(12191),
      BY = bY(6310),
      VY = bY(38678),
      yY = bY(38690),
      pY = bY(38704),
      ZY = bY(2092);
    let fY = !1;
    const CY = new Set;

    function oY(YY) {
      return CY.has(YY)
    }
    async function FY(YY) {
      await DY(await (0, vY.b)(YY))
    }
    async function xY(YY, QY) {
      if (!fY && KY(YY)) {
        fY = !0;
        try {
          if (!await (0, yY.b)() || !KY(YY)) return;
          const lY = await (0, vY.b)(YY).catch((QY => {
            var bY;
            QY instanceof Error && QY.message === qY.e.matchNotKept.text && (CY.add(YY), (null === (bY = HY.c.values.matchReplay) || void 0 === bY ? void 0 : bY.key) === YY && HY.c.apply({
              matchReplay: null
            }));
            throw QY
          }));
          if (!KY(YY)) return;
          (0, ZY.l)();
          const {
            pathname: BY,
            search: VY
          } = window.location;
          BY.startsWith("/play/") && (0, pY.h)(BY + VY);
          try {
            await DY({
              bytes: lY.bytes,
              source: {
                ...lY.source,
                followEntityId: QY
              }
            })
          } catch (bY) {
            throw eY() && (0, pY.h)("/"), bY
          }
        } finally {
          fY = !1
        }
      }
    }

    function KY(YY) {
      var QY;
      return (null === (QY = HY.c.values.matchReplay) || void 0 === QY ? void 0 : QY.key) === YY && eY() && !(0, BY.e)()
    }

    function eY() {
      const {
        websocketUrl: YY,
        replay: QY
      } = lY.gameBridge.latest("connectedGame");
      return null !== YY && !QY
    }
    async function DY(YY) {
      (0, BY.h)(!0), await (0, VY.e)(YY.bytes, YY.source), lY.gameBridge.send("setReplayPlaying", !0)
    }
  },
  7568: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1813),
      qY = bY(1914),
      BY = bY(4969),
      VY = bY(802),
      yY = bY(4918),
      pY = bY(6216),
      ZY = bY(1418);

    function fY(YY) {
      let {
        game: QY
      } = YY;
      const bY = (0, VY.is99NightsCrazyGamesBundle)() ? "large" : "small",
        lY = (0, yY.f)(QY, bY),
        fY = (0, BY.e)(lY),
        CY = void 0 !== fY.blurhash;
      return (0, ZY.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [fY.isLoading && !CY && (0, ZY.jsx)(qY.d, {
          loaderType: "Secondary"
        }), !fY.failed && (null !== fY.src || CY) && (0, ZY.jsx)("div", {
          className: HY()("SchematicImage", pY.j, {
            SchematicImageFadeIn: fY.fadeIn && !CY
          }),
          style: (0, pY.h)(fY),
          children: (0, ZY.jsx)(pY.d, {
            image: fY
          })
        }), fY.failed && (0, ZY.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ZY.jsx)(vY.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  38365: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    var lY = bY(6691),
      HY = bY(6673);

    function vY(YY) {
      let {
        children: QY,
        showing: bY,
        globallyUniqueKey: vY,
        alwaysMountChildren: qY = !1,
        doGameplayStartStopOnShow: BY = !0,
        keepsMovement: VY = !1
      } = YY;
      return (0, HY.d)(!0, bY, vY, VY), (0, lY.b)(BY, bY), bY || qY ? QY : null
    }
  },
  38720: (YY, QY, bY) => {
    bY.d(QY, {
      B: () => DY,
      D: () => GY,
      H: () => AY,
      J: () => fY,
      N: () => rY,
      d: () => eY,
      e: () => KY,
      h: () => FY,
      l: () => xY,
      p: () => VY,
      t: () => yY,
      x: () => pY,
      y: () => ZY
    });
    var lY = bY(64),
      HY = bY(4809),
      vY = bY(4293),
      qY = bY(18),
      BY = bY(6335);
    const VY = 8,
      yY = "InGameHeaderContainer",
      pY = "TopRightElements",
      ZY = "TopRightAlerts";

    function fY(YY) {
      const [QY] = (0, HY.c)(), [bY, vY] = (0, lY.useState)(!1);
      return (0, lY.useLayoutEffect)((() => {
        if (!YY) return;
        const QY = document.querySelector(`.${yY}`),
          bY = document.querySelector(`.${pY}`),
          lY = () => {
            const lY = YY.getBoundingClientRect(),
              HY = QY ? QY.getBoundingClientRect().right : 0,
              qY = bY ? bY.getBoundingClientRect().left : window.innerWidth,
              BY = lY.left < HY + VY,
              yY = lY.right > qY - VY;
            vY(BY || yY)
          };
        lY();
        const HY = new ResizeObserver(lY);
        return HY.observe(YY), QY && HY.observe(QY), bY && HY.observe(bY), () => {
          HY.disconnect()
        }
      }), [YY, QY]), bY
    }
    const CY = `.InGameUi .${yY}`,
      oY = [CY, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      FY = `.InGameUi .${pY}`,
      xY = `${FY} .${BY.b}`,
      KY = "cornerPushed",
      eY = 1e3;

    function DY(YY, QY, bY) {
      for (const lY of bY) QY.includes(lY) || YY.observe(lY);
      for (const lY of QY) bY.includes(lY) || YY.unobserve(lY);
      return bY
    }

    function GY(YY, QY) {
      return LY(YY).some((YY => mY(YY, QY)))
    }

    function AY(YY, QY) {
      return LY(YY).some((YY => {
        var bY;
        return YY.getBoundingClientRect().bottom > QY.top && 0 !== (null === (bY = YY.closest(`.${BY.f}-exit`)) || void 0 === bY ? void 0 : bY.getBoundingClientRect().height) && mY(YY, QY)
      }))
    }

    function LY(YY) {
      return Array.from(YY.querySelectorAll(`:scope > .${BY.f} .NotificationToast`))
    }

    function mY(YY, QY) {
      const bY = YY.getBoundingClientRect(),
        lY = new DOMMatrixReadOnly(getComputedStyle(YY).transform).m41;
      return bY.width > 0 && QY.left < bY.right - lY + VY && QY.right > bY.left - lY - VY
    }
    const PY = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function rY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY,
        bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        HY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [BY, yY] = (0, lY.useState)(PY), pY = (0, lY.useRef)(null);
      return (0, lY.useLayoutEffect)((() => {
        if (!YY) return;
        const lY = new ResizeObserver((() => {
          LY()
        }));
        lY.observe(YY), QY && QY !== YY && lY.observe(QY);
        let BY = [],
          fY = null;

        function KY(YY, QY, bY) {
          yY((lY => lY.top === YY && lY.bottom === QY && lY.belowToasts === bY ? lY : {
            top: YY,
            bottom: QY,
            belowToasts: bY
          }))
        }

        function AY(YY) {
          var bY, lY;
          const HY = null !== (bY = null === QY || void 0 === QY || null === (lY = QY.offsetParent) || void 0 === lY ? void 0 : lY.getBoundingClientRect().top) && void 0 !== bY ? bY : 0;
          return Math.ceil(YY + VY / 2) - Math.round(HY)
        }

        function LY() {
          var QY;
          const vY = YY.getBoundingClientRect(),
            qY = Math.ceil(vY.bottom),
            yY = function() {
              var YY, QY;
              const bY = oY.map((YY => document.querySelector(YY))).filter((YY => null !== YY));
              fY = HY ? document.querySelector(xY) : null;
              const vY = null === (YY = fY) || void 0 === YY ? void 0 : YY.closest(FY),
                qY = null === (QY = fY) || void 0 === QY ? void 0 : QY.closest(`.${ZY}`);
              return BY = DY(lY, BY, fY && vY && qY ? [...bY, fY, vY, qY] : bY), bY
            }(),
            pY = function(YY) {
              if (!fY) return null;
              const QY = fY.getBoundingClientRect();
              return QY.height <= 0 ? null : GY(fY, YY) ? AY(QY.bottom) : null
            }(vY),
            eY = yY.filter((YY => {
              const QY = YY.getBoundingClientRect();
              return QY.width > 0 && QY.height > 0 && vY.left < QY.right + VY && vY.right > QY.left - VY
            }));
          if (0 === eY.length && !bY) return void KY(null, qY, pY);
          const LY = yY.find((YY => YY.matches(CY)));
          KY(AY(Math.max(null !== (QY = null === LY || void 0 === LY ? void 0 : LY.getBoundingClientRect().bottom) && void 0 !== QY ? QY : 0, ...eY.map((YY => YY.getBoundingClientRect().bottom)))), qY, pY)
        }
        pY.current = LY;
        const mY = setInterval(LY, eY);
        LY(), window.addEventListener("resize", LY);
        const PY = (0, qY.p)(vY.f, LY);
        return () => {
          pY.current = null, lY.disconnect(), clearInterval(mY), window.removeEventListener("resize", LY), PY()
        }
      }), [YY, QY, bY, HY]), (0, lY.useLayoutEffect)((() => {
        var YY;
        null === (YY = pY.current) || void 0 === YY || YY.call(pY)
      }), [BY.top, BY.belowToasts]), BY
    }
  },
  12185: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => FY,
      e: () => oY,
      h: () => CY,
      j: () => fY
    });
    const lY = {
      reason: "matchNotKept"
    };
    const HY = "replays/m/",
      vY = "A-Za-z0-9_",
      qY = new RegExp(`^${HY.replace(/\//g,"\\/")}\\d{8}\\/[${vY}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var BY = bY(720),
      VY = bY(1956),
      yY = bY(118),
      pY = bY(1447),
      ZY = bY(12191);

    function fY() {
      const YY = yY.currentUrl.getSearchParam(yY.MATCH_REPLAY_PARAM);
      return null === YY ? null : (yY.currentUrl.removeSearchParam(yY.MATCH_REPLAY_PARAM), function(YY) {
        return "string" === typeof YY && qY.test(YY)
      }(YY) ? YY : null)
    }

    function CY() {
      return yY.currentUrl.getSearchParam(yY.MATCH_REPLAY_PARAM)
    }

    function oY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CY();
      if (null === QY) return YY;
      const bY = new URL(YY, window.location.origin);
      return bY.searchParams.set(yY.MATCH_REPLAY_PARAM, QY), bY.pathname + bY.search + bY.hash
    }
    async function FY(YY) {
      (0, ZY.k)(ZY.e.matchDownloading);
      try {
        return {
          bytes: await VY.c.getMatchReplay(await pY.userContextManager.getCurrentUserContext(), YY),
          source: {
            fileName: YY.slice(YY.lastIndexOf("/") + 1)
          }
        }
      } catch (bY) {
        const YY = bY instanceof BY.d && 435 === bY.httpCode && ("object" === typeof(QY = bY.responseBody) && null !== QY && QY.reason === lY.reason) ? ZY.e.matchNotKept : ZY.e.matchDownloadFailed;
        throw new Error(YY.text, {
          cause: bY
        })
      } finally {
        (0, ZY.i)(ZY.e.matchDownloading)
      }
      var QY
    }
  },
  38704: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      g: () => vY,
      h: () => HY
    });
    let lY = "/";

    function HY(YY) {
      lY = YY
    }

    function vY() {
      return lY
    }
    let qY = !1;
    async function BY(YY, QY) {
      if (!qY) {
        qY = !0;
        try {
          const [{
            reloadBloxd: lY
          }, {
            NotificationProvider: HY
          }] = await Promise.all([Promise.resolve().then((() => bY(2297))), Promise.resolve().then((() => bY(1776)))]);
          if (!YY || !0 === await HY.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void lY(QY)
        } catch (lY) {
          console.error("Leaving the replay failed", lY)
        }
        qY = !1
      }
    }
  },
  38699: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      i: () => qY
    });
    var lY = bY(2547),
      HY = bY(1776);
    async function vY(YY) {
      return !0 === await HY.NotificationProvider.showPromptPopup({
        title: YY,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function qY(YY) {
      return null === lY.gameBridge.latest("connectedGame").websocketUrl || vY(YY)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);