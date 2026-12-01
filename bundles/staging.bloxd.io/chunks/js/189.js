export const id = 189;
export const ids = [189];
export const modules = {
  36260: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ve,
      f: () => ye,
      h: () => Ce,
      i: () => Le
    });
    var Be = Pe(59),
      fe = Pe(340),
      Ee = Pe(3529),
      Ne = Pe(1702),
      Qe = Pe(1585),
      Fe = Pe(1355),
      ge = Pe(24),
      Ue = Pe(2306),
      Ke = Pe(5148),
      ke = Pe(36263),
      ie = Pe(36290);
    const de = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function me(ee, Me) {
      const Pe = 0 === ee.kills ? null : Me(1 === ee.kills && ee.finalKill ? "postMatch:potgFinalKill" : de[Math.min(ee.kills, de.length - 1)]);
      if (0 === ee.beds) return null !== Pe && void 0 !== Pe ? Pe : "";
      if (null === Pe) return 1 === ee.beds ? Me("postMatch:potgBedBreak") : Me("postMatch:potgBedBreaks", {
        count: String(ee.beds)
      });
      const Be = 1 === ee.beds ? Me("postMatch:potgBedBreakJoined") : Me("postMatch:potgBedBreaks", {
        count: String(ee.beds)
      });
      return Me("postMatch:potgKillsAndBeds", {
        kills: Pe,
        beds: Be
      })
    }
    var Oe = Pe(36294),
      Re = Pe(1697),
      ue = Pe(36302),
      Ze = Pe(3645),
      Se = Pe(5182),
      re = Pe(26);
    const Ie = "--below-hud",
      De = `.InGameUi .${ue.k}`,
      be = [`${De} .UiRequests`, `${De} .${Se.b}`, ".InGameUi .ChatInputWrapper"],
      ve = [".InGameUi .Chat"],
      ne = "data-hidden-under-hud";

    function Ae(ee, Me) {
      (0, Be.useLayoutEffect)((() => {
        const Pe = ee.current;
        if (!Me || null === Pe) return;
        const Be = new ResizeObserver((() => {
          Ne()
        }));
        let fe = [];

        function Ee(ee) {
          return ee.map((ee => document.querySelector(ee))).filter((ee => null !== ee))
        }

        function Ne() {
          var ee;
          const Me = function() {
              const ee = Ee(be),
                Me = [...ee, ...Ee(ve)];
              for (const Pe of Me) fe.includes(Pe) || Be.observe(Pe);
              for (const Pe of fe) Me.includes(Pe) || Be.unobserve(Pe);
              return fe = Me, ee
            }(),
            Ne = Pe.offsetParent;
          if (Pe.style.removeProperty(Ie), Pe.removeAttribute(ne), null === Ne) return;
          const Qe = Pe.getBoundingClientRect(),
            Fe = Ne.getBoundingClientRect(),
            ge = function(ee, Me, Pe) {
              const Be = Me.filter((Me => Me.height > 0 && Me.left < ee.right && Me.right > ee.left));
              let fe = ee.top,
                Ee = !1;
              for (let Ne = 0; Ne <= Be.length; Ne++) {
                const Me = fe + ee.height,
                  Pe = Be.filter((ee => ee.top < Me && ee.bottom + ue.e > fe));
                if (0 === Pe.length) break;
                fe = Math.max(...Pe.map((ee => ee.bottom + ue.e))), Ee = !0
              }
              return Ee ? Math.ceil(fe - Pe.top) : null
            }(Qe, Me.map((ee => ee.getBoundingClientRect())), Fe);
          if (null === ge) return;
          Pe.style.setProperty(Ie, `${ge}px`);
          const Ue = null === (ee = document.querySelector(".InGameUi .JoystickBase")) || void 0 === ee ? void 0 : ee.getBoundingClientRect(),
            Ke = Fe.top + ge;
          (void 0 !== Ue && Ue.height > 0 && Ue.left < Qe.right && Ue.right > Qe.left && Ue.top < Ke + Qe.height && Ue.bottom > Ke || ge + Qe.height > .5 * Fe.height + ue.e) && Pe.setAttribute(ne, "")
        }
        Be.observe(Pe);
        const Qe = document.querySelector(De);
        null !== Qe && Be.observe(Qe), Ne();
        const Fe = setInterval(Ne, 1e3);
        window.addEventListener("resize", Ne);
        const ge = (0, re.j)(Ze.h, Ne);
        return () => {
          Be.disconnect(), clearInterval(Fe), window.removeEventListener("resize", Ne), ge(), Pe.style.removeProperty(Ie), Pe.removeAttribute(ne)
        }
      }), [ee, Me])
    }
    var ae = Pe(2452),
      oe = (Pe(2325), Pe(1456));
    let we = null;
    const Je = new Set;

    function Xe(ee) {
      we = ee;
      for (const Me of Je) Me()
    }

    function le() {
      const ee = Le(),
        Me = function() {
          const [ee, Me] = (0, Be.useState)(we);
          return (0, Be.useEffect)((() => {
            const ee = () => {
              Me(we)
            };
            return Je.add(ee), ee(), () => {
              Je.delete(ee)
            }
          }), []), ee
        }(),
        Pe = (0, Oe.g)(),
        fe = (0, Ke.h)(),
        Ee = null !== (0, Ue.h)("replay"),
        {
          isUiHidden: Ne
        } = (0, ge.o)(["isUiHidden"]);
      return null === ee || Me === ee.key || Pe || fe || Ee || Ne ? null : ee
    }

    function Ge() {
      const {
        isTouchScreen: ee,
        openEverythingMenuName: Me
      } = (0, ge.o)(["isTouchScreen", "openEverythingMenuName"]);
      return !ee && null !== Me && Me !== fe.r.SHOP
    }
    const Ve = (0, Be.memo)((function() {
      const ee = le(),
        Me = Ge(),
        Pe = null !== ee && !Me,
        fe = (0, Be.useRef)(null);
      Ae(fe, Pe);
      const [Ee, Ne] = (0, Be.useState)(null);
      (0, ae.f)(Ee);
      const Qe = (0, Be.useCallback)((ee => {
        fe.current = ee, Ne(ee)
      }), []);
      return Pe ? (0, oe.jsx)("div", {
        ref: Qe,
        className: "MatchReplayCardStandalone",
        children: (0, oe.jsx)(Ce, {
          offer: ee,
          escHint: !0,
          close: () => {
            Xe(ee.key)
          }
        })
      }) : null
    }));

    function ye() {
      const ee = le(),
        Me = Ge(),
        {
          crosshairGameView: Pe
        } = (0, ge.o)(["crosshairGameView"]);
      return null === ee || !Me || Pe ? null : (0, oe.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, oe.jsx)(Ce, {
          offer: ee,
          close: () => {
            Xe(ee.key)
          }
        })
      })
    }

    function Le() {
      const ee = (0, Ee.k)("matchReplay");
      return null !== ee && (0, ke.e)(ee.key) ? null : ee
    }

    function Ce(ee) {
      let {
        offer: Me,
        close: Pe,
        escHint: Be = !1,
        wrapTitle: fe = !1
      } = ee;
      const {
        t: Ee
      } = (0, Fe.A)(), Ue = (0, Re.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: Ke
      } = (0, ge.o)(["isTouchScreen"]);
      return (0, oe.jsxs)("div", {
        className: fe ? "MatchReplayCard MatchReplayCardWraps" : "MatchReplayCard",
        children: [null !== Me.play && (0, oe.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, oe.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Ee("postMatch:playOfTheGame", {
              name: Me.play.name
            })
          }), (0, oe.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: me(Me.play, Ee)
          })]
        }), (0, oe.jsxs)(Ne.k, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, ke.j)(Me.key).catch(ie.e)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [Be && Ue && !Ke && (0, oe.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, oe.jsx)(Qe.c, {
            name: "play"
          }), " ", null !== Me.play ? Ee("postMatch:watch") : Ee("postMatch:watchMatch")]
        }), void 0 !== Pe && (0, oe.jsx)(Ne.n, {
          className: "MatchReplayCardClose",
          onClick: Pe,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  36294: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => de,
      g: () => Fe,
      j: () => Ue,
      k: () => ie
    });
    var Be = Pe(59),
      fe = Pe(1467),
      Ee = Pe(24);
    let Ne = !1;
    const Qe = new fe.c;

    function Fe() {
      const [ee, Me] = (0, Be.useState)(Ne);
      return (0, Be.useEffect)((() => (Me(Ne), Qe.add(Me))), []), ee
    }
    const ge = 800;

    function Ue(ee) {
      return function(ee) {
        const [Me, Pe] = (0, Be.useState)((() => performance.now() >= ee));
        return (0, Be.useEffect)((() => {
          const Me = ee - performance.now();
          if (Me <= 0) return void Pe(!0);
          const Be = window.setTimeout((() => {
            Pe(!0)
          }), Me);
          return () => {
            window.clearTimeout(Be)
          }
        }), [ee]), Me
      }(ee + ge)
    }
    let Ke = 0,
      ke = 0;

    function ie(ee) {
      (0, Be.useEffect)((() => {
        if (ee) return me(Ke + 1, ke), () => {
          me(Ke - 1, ke)
        }
      }), [ee])
    }

    function de(ee) {
      (0, Be.useEffect)((() => {
        if (ee) return me(Ke, ke + 1), () => {
          me(Ke, ke - 1)
        }
      }), [ee])
    }

    function me(ee, Me) {
      Ke = ee, ke = Me, Ee.d.set({
        isUiHiddenByPostMatch: ee > 0
      });
      const Pe = ee + Me > 0;
      Pe !== Ne && (Ne = Pe, Qe.forEach((ee => {
        ee(Pe)
      })))
    }
  },
  36279: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(2269),
      fe = Pe(1605);
    async function Ee() {
      if (null === Be.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await fe.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  36290: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      e: () => Qe,
      i: () => Ne
    });
    var Be = Pe(1605),
      fe = Pe(10410);
    const Ee = "Failed to load recording";

    function Ne(ee, Me, Pe) {
      var Ee;
      console.error(Me), Be.NotificationProvider.showAlertPopup({
        title: ee,
        subtitle: null !== (Ee = (0, fe.j)(Me)) && void 0 !== Ee ? Ee : Pe,
        confirmText: "OK"
      })
    }

    function Qe(ee) {
      Ne(Ee, ee, fe.b.cantOpen.text)
    }
  },
  36265: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ke,
      i: () => Ke,
      m: () => ie
    });
    var Be = Pe(59),
      fe = Pe(2269),
      Ee = Pe(36271),
      Ne = Pe(349);
    const Qe = "Someone";
    class Fe {
      constructor(ee, Me) {
        this.found = ee, this.scope = Me, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ee.me, this.myTeam = null === ee.me ? void 0 : ee.teams.get(ee.me), this.subject = ee.ownRecording || "me" === Me ? ee.me : null
      }
      shows(ee) {
        const {
          me: Me,
          myTeam: Pe
        } = this, Be = "me" === this.scope;
        switch (ee.kind) {
          case "kill":
            return !Be || ee.killer === Me || ee.victim === Me;
          case "death":
            return !Be || ee.victim === Me;
          case "bed":
            return !Be || ee.breaker === Me || ee.team === Pe;
          case "feed":
            return !Be || ee.actor === Me || ee.targetId === Me;
          case "armour":
            return !Be && !this.found.ownRecording || ee.player === Me;
          case "upgrade":
            return !Be && !this.found.ownRecording || ee.team === Pe
        }
      }
      marker(ee) {
        const {
          subject: Me
        } = this, Pe = null === Me ? void 0 : this.myTeam;
        switch (ee.kind) {
          case "kill": {
            const Pe = ee.streak > 0 ? ` \xb7 ${ee.streak} kill streak` : "",
              Be = `${ee.finalKill?"Final kill: ":""}${this.name(ee.killer)} eliminated ${this.name(ee.victim,"you")}${Pe}`;
            if (ee.victim === Me) return {
              IK: ee.IK,
              icon: "skull",
              tone: "bad",
              label: Be
            };
            const fe = ee.finalKill ? "star" : ee.streak > 0 ? "fire" : "swords";
            return {
              IK: ee.IK,
              icon: fe,
              tone: ee.killer === Me ? "good" : "neutral",
              label: Be
            }
          }
          case "death":
            return {
              IK: ee.IK, icon: "skull", tone: ee.victim === Me ? "bad" : "neutral", label: `${this.name(ee.victim)} died`
            };
          case "bed": {
            var Be;
            const fe = null === ee.breaker ? null !== (Be = ee.breakerName) && void 0 !== Be ? Be : "Something" : this.name(ee.breaker),
              Ee = ee.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Ne.L)(ee.team)} bed`,
              Qe = ee.team === Pe ? "bad" : ee.breaker === Me && null !== Me ? "good" : "neutral";
            return {
              IK: ee.IK,
              icon: "hammer",
              tone: Qe,
              label: `${fe} broke ${Ee}`
            }
          }
          case "feed": {
            const Me = null === ee.targetId ? ee.targetName : this.name(ee.targetId, "you"),
              Pe = null === Me ? "" : ` \u2192 ${Me}`,
              Be = "" === ee.withItem ? "" : ` (${ee.withItem})`;
            return {
              IK: ee.IK,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ee.actor)}${Pe}${Be}`
            }
          }
          case "armour":
            return {
              IK: ee.IK, icon: "shield", tone: ee.player === Me ? "good" : "neutral", label: `${this.name(ee.player)} got ${ee.material} armour`
            };
          case "upgrade": {
            const Me = ee.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Ne.L)(ee.team)} team`;
            return {
              IK: ee.IK,
              icon: "angles-up",
              tone: ee.team === Pe ? "good" : "neutral",
              label: `${Me} upgraded armour to ${ee.tier}`
            }
          }
        }
      }
      name(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ee === this.me && this.found.ownRecording ? Me : this.found.names.get(ee) || Qe
      }
    }
    var ge = Pe(1467);
    const Ue = new class {
      constructor(ee, Me, Pe) {
        this.scan = ee, this.replayId = Me, this.playbackMark = Pe, this.listeners = new ge.c, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ee, Me) {
        var Pe, Be;
        const fe = ++this.opens;
        this.opening.add(fe), this.crop = null;
        const Ee = this.startScan(ee, fe);
        try {
          await Me()
        } catch (ge) {
          var Ne;
          throw this.opening.delete(fe), null === (Ne = this.scanning.get(fe)) || void 0 === Ne || Ne.abort(), this.showSettled(), ge
        }
        this.opening.delete(fe);
        const Qe = this.replayId(),
          Fe = this.playbackMark();
        null !== Qe && fe > (null !== (Pe = null === (Be = this.settled) || void 0 === Be ? void 0 : Be.open) && void 0 !== Pe ? Pe : this.shownOpen) && (this.settled = {
          open: fe,
          replayId: Qe,
          scan: Ee,
          openedMark: Fe
        }), this.showSettled()
      }
      noteCrop(ee, Me, Pe) {
        var Be;
        const fe = (null === (Be = this.shown) || void 0 === Be ? void 0 : Be.replayId) === ee ? this.shown : null;
        this.crop = fe && {
          fromId: ee,
          scan: fe.scan,
          crops: [...fe.crops, {
            start: Me,
            end: Pe
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ee) {
        const {
          crop: Me
        } = this;
        null !== Me && null !== ee && ee !== Me.fromId && (this.crop = null, this.show(ee, Me.scan, Me.crops, null))
      }
      momentsFor(ee) {
        return null !== this.shown && this.shown.replayId === ee ? this.shown.moments : null
      }
      scopeFor(ee) {
        return null !== this.shown && this.shown.replayId === ee ? this.shown.scan.scope : null
      }
      openedMarkFor(ee) {
        return null !== this.shown && this.shown.replayId === ee ? this.shown.openedMark : null
      }
      chooseScope(ee, Me) {
        var Pe;
        (null === (Pe = this.shown) || void 0 === Pe ? void 0 : Pe.replayId) === ee && (this.shown.scan.scope = Me, this.changed())
      }
      subscribe(ee) {
        return this.listeners.add(ee)
      }
      startScan(ee, Me) {
        const Pe = {
            found: null,
            scope: null
          },
          Be = new AbortController;
        return this.scanning.set(Me, Be), this.scan(ee, Be.signal).then((ee => {
          var Me;
          Pe.found = ee, (null === (Me = this.shown) || void 0 === Me ? void 0 : Me.scan) === Pe && this.show(this.shown.replayId, Pe, this.shown.crops, this.shown.openedMark)
        }), (ee => {
          console.error(ee)
        })).finally((() => {
          this.scanning.delete(Me)
        })), Pe
      }
      showSettled() {
        const {
          settled: ee
        } = this;
        if (null !== ee && ![...this.opening].some((Me => Me > ee.open)) && (this.settled = null, this.replayId() === ee.replayId)) {
          for (const [Me, Pe] of this.scanning) Me < ee.open && Pe.abort();
          this.shownOpen = ee.open, this.show(ee.replayId, ee.scan, [], ee.openedMark)
        }
      }
      show(ee, Me, Pe, Be) {
        const fe = Me.found && Pe.reduce(((ee, Me) => function(ee, Me, Pe) {
          const Be = ee.moments.filter((ee => ee.IK >= Me && ee.IK <= Pe)).map((ee => ({
            ...ee,
            IK: ee.IK - Me
          })));
          return {
            ...ee,
            moments: Be
          }
        }(ee, Me.start, Me.end)), Me.found);
        this.shown = {
          replayId: ee,
          scan: Me,
          crops: Pe,
          moments: fe,
          openedMark: Be
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ee => {
          ee()
        }))
      }
    }((async function(ee, Me) {
      var Be;
      if (ee.byteLength > (null !== (Be = (0, Ee.e)().maxBytes) && void 0 !== Be ? Be : 1 / 0)) return null;
      const fe = ee.slice(),
        Ne = await Pe.e(252).then((() => Pe(43987)));
      if (Me.aborted) return null;
      const Qe = new Ne.default;
      return new Promise(((ee, Pe) => {
        Me.addEventListener("abort", (() => {
          Qe.terminate(), ee(null)
        })), Qe.onmessage = Me => {
          Qe.terminate(), ee(Me.data)
        }, Qe.onerror = ee => {
          Qe.terminate(), Pe(new Error(`Reading the replay's moments failed: ${ee.message}`))
        }, Qe.postMessage(fe, [fe.buffer])
      }))
    }), (() => {
      var ee, Me;
      return null !== (ee = null === (Me = fe.gameBridge.latest("replay")) || void 0 === Me ? void 0 : Me.id) && void 0 !== ee ? ee : null
    }), (() => {
      var ee, Me;
      return null !== (ee = null === (Me = fe.gameBridge.latest("replayEdits")) || void 0 === Me ? void 0 : Me.playbackMark) && void 0 !== ee ? ee : null
    }));

    function Ke(ee, Me) {
      return Ue.open(ee, (() => (0, Ee.e)().open(ee, Me)))
    }

    function ke(ee, Me, Pe) {
      Ue.noteCrop(ee, Me, Pe)
    }

    function ie(ee) {
      const [, Me] = (0, Be.useReducer)((ee => ee + 1), 0);
      (0, Be.useEffect)((() => (Me(), Ue.subscribe(Me))), []), (0, Be.useEffect)((() => {
        Ue.noteReplayId(ee)
      }), [ee]);
      const Pe = Ue.momentsFor(ee),
        fe = Ue.openedMarkFor(ee),
        Ee = Ue.scopeFor(ee),
        Ne = null === Pe || null === Pe.me ? "all" : null !== Ee && void 0 !== Ee ? Ee : Pe.ownRecording ? "me" : "all",
        ge = (0, Be.useMemo)((() => null === Pe ? [] : function(ee, Me) {
          const Pe = new Fe(ee, null === ee.me ? "all" : Me);
          return ee.moments.filter((ee => Pe.shows(ee))).map((ee => Pe.marker(ee)))
        }(Pe, Ne)), [Pe, Ne]),
        Ke = (0, Be.useCallback)((Me => {
          null !== ee && Ue.chooseScope(ee, Me)
        }), [ee]);
      return (0, Be.useMemo)((() => {
        if (null === Pe || 0 === Pe.moments.length) return null;
        const ee = null === Pe.me ? null : Pe.ownRecording ? "Me" : Pe.names.get(Pe.me) || Qe,
          Me = Pe.ownRecording ? null : fe;
        return {
          markers: ge,
          followed: ee,
          scope: Ne,
          onScopeChange: Ke,
          gameMark: Me
        }
      }), [Pe, ge, Ke, fe, Ne])
    }
  },
  36263: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => de,
      h: () => me,
      j: () => Oe
    });
    var Be = Pe(2269),
      fe = Pe(2293),
      Ee = Pe(10408),
      Ne = Pe(10410),
      Qe = Pe(5148),
      Fe = Pe(36265),
      ge = Pe(36279),
      Ue = Pe(36286),
      Ke = Pe(1901);
    let ke = !1;
    const ie = new Set;

    function de(ee) {
      return ie.has(ee)
    }
    async function me(ee) {
      await Ze(await (0, Ee.c)(ee))
    }
    async function Oe(ee) {
      if (!ke && Re(ee)) {
        ke = !0;
        try {
          if (!await (0, ge.c)() || !Re(ee)) return;
          const Pe = await (0, Ee.c)(ee).catch((Me => {
            var Pe;
            Me instanceof Error && Me.message === Ne.b.matchNotKept.text && (ie.add(ee), (null === (Pe = fe.e.values.matchReplay) || void 0 === Pe ? void 0 : Pe.key) === ee && fe.e.apply({
              matchReplay: null
            }));
            throw Me
          }));
          if (!Re(ee)) return;
          (0, Ke.g)();
          const {
            pathname: Be,
            search: Qe
          } = window.location;
          Be.startsWith("/play/") && (0, Ue.h)(Be + Qe);
          try {
            await Ze(Pe)
          } catch (Me) {
            throw ue() && (0, Ue.h)("/"), Me
          }
        } finally {
          ke = !1
        }
      }
    }

    function Re(ee) {
      var Me;
      return (null === (Me = fe.e.values.matchReplay) || void 0 === Me ? void 0 : Me.key) === ee && ue() && !(0, Qe.e)()
    }

    function ue() {
      const {
        websocketUrl: ee,
        replay: Me
      } = Be.gameBridge.latest("connectedGame");
      return null !== ee && !Me
    }
    async function Ze(ee) {
      (0, Qe.f)(!0), await (0, Fe.i)(ee.bytes, ee.source), Be.gameBridge.send("setReplayPlaying", !0)
    }
  },
  36108: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(5525),
      fe = Pe(5533);

    function Ee(ee) {
      let {
        children: Me,
        showing: Pe,
        globallyUniqueKey: Ee,
        alwaysMountChildren: Ne = !1,
        doGameplayStartStopOnShow: Qe = !0,
        keepsMovement: Fe = !1
      } = ee;
      return (0, fe.b)(!0, Pe, Ee, Fe), (0, Be.b)(Qe, Pe), Pe || Ne ? Me : null
    }
  },
  36302: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      g: () => ge,
      k: () => Ue,
      n: () => Ke,
      p: () => me
    });
    var Be = Pe(59),
      fe = Pe(4539),
      Ee = Pe(2452),
      Ne = Pe(3645),
      Qe = Pe(26);
    const Fe = 8,
      ge = "InGameHeaderContainer",
      Ue = "TopRightElements";

    function Ke(ee) {
      const [Me] = (0, fe.c)(), [Pe, Ne] = (0, Be.useState)(!1);
      return (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Me = document.querySelector(`.${ge}`),
          Pe = document.querySelector(`.${Ue}`),
          Be = () => {
            const Be = ee.getBoundingClientRect(),
              fe = Me ? Me.getBoundingClientRect().right : 0,
              Ee = Pe ? Pe.getBoundingClientRect().left : window.innerWidth,
              Qe = Be.left < fe + Fe,
              ge = Be.right > Ee - Fe;
            Ne(Qe || ge)
          };
        Be();
        const fe = new ResizeObserver(Be);
        return fe.observe(ee), Me && fe.observe(Me), Pe && fe.observe(Pe), () => {
          fe.disconnect()
        }
      }), [ee, Me]), (0, Ee.f)(ee, {
        placement: Pe
      }), Pe
    }
    const ke = `.InGameUi .${ge}`,
      ie = [ke, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      de = 1e3;

    function me(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [fe, ge] = (0, Be.useState)(null);
      return (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Be = new ResizeObserver((() => {
          Ee()
        }));
        Be.observe(ee), Me && Me !== ee && Be.observe(Me);
        let fe = [];

        function Ee() {
          var Ee, Ne, Qe;
          const Ue = ee.getBoundingClientRect(),
            Ke = function() {
              const ee = ie.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              for (const Me of ee) fe.includes(Me) || Be.observe(Me);
              for (const Me of fe) ee.includes(Me) || Be.unobserve(Me);
              return fe = ee, ee
            }(),
            de = Ke.filter((ee => {
              const Me = ee.getBoundingClientRect();
              return Me.width > 0 && Me.height > 0 && Ue.left < Me.right + Fe && Ue.right > Me.left - Fe
            }));
          if (0 === de.length && !Pe) return void ge(null);
          const me = Ke.find((ee => ee.matches(ke))),
            Oe = Math.max(null !== (Ee = null === me || void 0 === me ? void 0 : me.getBoundingClientRect().bottom) && void 0 !== Ee ? Ee : 0, ...de.map((ee => ee.getBoundingClientRect().bottom))),
            Re = null !== (Ne = null === Me || void 0 === Me || null === (Qe = Me.offsetParent) || void 0 === Qe ? void 0 : Qe.getBoundingClientRect().top) && void 0 !== Ne ? Ne : 0;
          ge(Math.ceil(Oe + Fe / 2) - Math.round(Re))
        }
        const Ue = setInterval(Ee, de);
        Ee(), window.addEventListener("resize", Ee);
        const Ke = (0, Qe.j)(Ne.h, Ee);
        return () => {
          Be.disconnect(), clearInterval(Ue), window.removeEventListener("resize", Ee), Ke()
        }
      }), [ee, Me, Pe]), (0, Ee.f)(ee, {
        placement: fe
      }), fe
    }
  },
  10408: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => me,
      d: () => de,
      g: () => ie,
      h: () => ke
    });
    const Be = {
      reason: "matchNotKept"
    };
    const fe = "replays/m/",
      Ee = "A-Za-z0-9_",
      Ne = new RegExp(`^${fe.replace(/\//g,"\\/")}\\d{8}\\/[${Ee}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Qe = Pe(177),
      Fe = Pe(1754),
      ge = Pe(121),
      Ue = Pe(1276),
      Ke = Pe(10410);

    function ke() {
      const ee = ge.currentUrl.getSearchParam(ge.MATCH_REPLAY_PARAM);
      return null === ee ? null : (ge.currentUrl.removeSearchParam(ge.MATCH_REPLAY_PARAM), function(ee) {
        return "string" === typeof ee && Ne.test(ee)
      }(ee) ? ee : null)
    }

    function ie() {
      return ge.currentUrl.getSearchParam(ge.MATCH_REPLAY_PARAM)
    }

    function de(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ie();
      if (null === Me) return ee;
      const Pe = new URL(ee, window.location.origin);
      return Pe.searchParams.set(ge.MATCH_REPLAY_PARAM, Me), Pe.pathname + Pe.search + Pe.hash
    }
    async function me(ee) {
      (0, Ke.g)(Ke.b.matchDownloading);
      try {
        return {
          bytes: await Fe.e.getMatchReplay(await Ue.userContextManager.getCurrentUserContext(), ee),
          source: {
            fileName: ee.slice(ee.lastIndexOf("/") + 1)
          }
        }
      } catch (Pe) {
        const ee = Pe instanceof Qe.e && 435 === Pe.httpCode && ("object" === typeof(Me = Pe.responseBody) && null !== Me && Me.reason === Be.reason) ? Ke.b.matchNotKept : Ke.b.matchDownloadFailed;
        throw new Error(ee.text, {
          cause: Pe
        })
      } finally {
        (0, Ke.c)(Ke.b.matchDownloading)
      }
      var Me
    }
  },
  36286: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      e: () => Ee,
      h: () => fe
    });
    let Be = "/";

    function fe(ee) {
      Be = ee
    }

    function Ee() {
      return Be
    }
    let Ne = !1;
    async function Qe(ee, Me) {
      if (!Ne) {
        Ne = !0;
        try {
          const [{
            reloadBloxd: Be
          }, {
            NotificationProvider: fe
          }] = await Promise.all([Promise.resolve().then((() => Pe(2034))), Promise.resolve().then((() => Pe(1605)))]);
          if (!ee || !0 === await fe.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Be(Me)
        } catch (Be) {
          console.error("Leaving the replay failed", Be)
        }
        Ne = !1
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);