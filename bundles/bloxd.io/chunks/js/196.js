export const id = 196;
export const ids = [196];
export const modules = {
  37240: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => qe,
      f: () => Je,
      j: () => Ce,
      m: () => We
    });
    var le = je(69),
      Me = je(439),
      ae = je(3888),
      Re = je(1768),
      ne = je(1676),
      Ye = je(1412),
      re = je(20),
      oe = je(37244),
      Ke = je(37249),
      ie = je(37285);
    const Ae = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function we(ee, Qe) {
      const je = 0 === ee.kills ? null : Qe(1 === ee.kills && ee.finalKill ? "postMatch:potgFinalKill" : Ae[Math.min(ee.kills, Ae.length - 1)]);
      if (0 === ee.beds) return null !== je && void 0 !== je ? je : "";
      if (null === je) return 1 === ee.beds ? Qe("postMatch:potgBedBreak") : Qe("postMatch:potgBedBreaks", {
        count: String(ee.beds)
      });
      const le = 1 === ee.beds ? Qe("postMatch:potgBedBreakJoined") : Qe("postMatch:potgBedBreaks", {
        count: String(ee.beds)
      });
      return Qe("postMatch:potgKillsAndBeds", {
        kills: je,
        beds: le
      })
    }
    var fe = je(37287),
      Ne = je(1765),
      Pe = je(37294),
      me = je(4005),
      pe = je(5784),
      ce = je(28);
    const ve = "--below-hud",
      Se = `.InGameUi .${Pe.j}`,
      he = [`${Se} .UiRequests`, `${Se} .${pe.e}`, `body > .${pe.i}`, ".InGameUi .ChatInputWrapper"],
      Ge = [".InGameUi .Chat"],
      Fe = "data-hidden-under-hud";

    function ge(ee, Qe) {
      (0, le.useLayoutEffect)((() => {
        const je = ee.current;
        if (!Qe || null === je) return;
        const le = new ResizeObserver((() => {
          Re()
        }));
        let Me = [];

        function ae(ee) {
          return ee.map((ee => document.querySelector(ee))).filter((ee => null !== ee))
        }

        function Re() {
          var ee;
          const Qe = function() {
              const ee = ae(he),
                Qe = [...ee, ...ae(Ge)];
              for (const je of Qe) Me.includes(je) || le.observe(je);
              for (const je of Me) Qe.includes(je) || le.unobserve(je);
              return Me = Qe, ee
            }(),
            Re = je.offsetParent;
          if (je.style.removeProperty(ve), je.removeAttribute(Fe), null === Re) return;
          const ne = je.getBoundingClientRect(),
            Ye = Re.getBoundingClientRect(),
            re = function(ee, Qe, je) {
              const le = Qe.filter((Qe => Qe.height > 0 && Qe.left < ee.right && Qe.right > ee.left));
              let Me = ee.top,
                ae = !1;
              for (let Re = 0; Re <= le.length; Re++) {
                const Qe = Me + ee.height,
                  je = le.filter((ee => ee.top < Qe && ee.bottom + Pe.d > Me));
                if (0 === je.length) break;
                Me = Math.max(...je.map((ee => ee.bottom + Pe.d))), ae = !0
              }
              return ae ? Math.ceil(Me - je.top) : null
            }(ne, Qe.map((ee => ee.getBoundingClientRect())), Ye);
          if (null === re) return;
          je.style.setProperty(ve, `${re}px`);
          const oe = null === (ee = document.querySelector(".InGameUi .JoystickBase")) || void 0 === ee ? void 0 : ee.getBoundingClientRect(),
            Ke = Ye.top + re;
          (void 0 !== oe && oe.height > 0 && oe.left < ne.right && oe.right > ne.left && oe.top < Ke + ne.height && oe.bottom > Ke || re + ne.height > .5 * Ye.height + Pe.d) && je.setAttribute(Fe, "")
        }
        le.observe(je);
        for (const ee of document.querySelectorAll(`${Se}, ${Se} .${Pe.k}`)) le.observe(ee);
        Re();
        const ne = setInterval(Re, 1e3);
        window.addEventListener("resize", Re);
        const Ye = (0, ce.k)(me.e, Re);
        return () => {
          le.disconnect(), clearInterval(ne), window.removeEventListener("resize", Re), Ye(), je.style.removeProperty(ve), je.removeAttribute(Fe)
        }
      }), [ee, Qe])
    }
    je(2337);
    var te = je(1515);
    let Be = null;
    const ze = new Set;

    function Le(ee) {
      Be = ee;
      for (const Qe of ze) Qe()
    }

    function Te() {
      const ee = We(),
        Qe = function() {
          const [ee, Qe] = (0, le.useState)(Be);
          return (0, le.useEffect)((() => {
            const ee = () => {
              Qe(Be)
            };
            return ze.add(ee), ee(), () => {
              ze.delete(ee)
            }
          }), []), ee
        }(),
        je = (0, fe.g)(),
        Me = (0, oe.b)(),
        {
          isUiHidden: ae
        } = (0, re.n)(["isUiHidden"]);
      return null === ee || Qe === ee.key || je || Me || ae ? null : ee
    }

    function Ue() {
      const {
        isTouchScreen: ee,
        openEverythingMenuName: Qe
      } = (0, re.n)(["isTouchScreen", "openEverythingMenuName"]);
      return !ee && null !== Qe && Qe !== Me.r.SHOP
    }
    const qe = (0, le.memo)((function() {
      const ee = Te(),
        Qe = Ue(),
        je = null !== ee && !Qe,
        Me = (0, le.useRef)(null);
      return ge(Me, je), je ? (0, te.jsx)("div", {
        ref: Me,
        className: "MatchReplayCardStandalone",
        children: (0, te.jsx)(Ce, {
          offer: ee,
          escHint: !0,
          close: () => {
            Le(ee.key)
          }
        })
      }) : null
    }));

    function Je() {
      const ee = Te(),
        Qe = Ue(),
        {
          crosshairGameView: je
        } = (0, re.n)(["crosshairGameView"]);
      return null === ee || !Qe || je ? null : (0, te.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, te.jsx)(Ce, {
          offer: ee,
          close: () => {
            Le(ee.key)
          }
        })
      })
    }

    function We() {
      const ee = (0, ae.k)("matchReplay");
      return null !== ee && (0, Ke.c)(ee.key) ? null : ee
    }

    function Ce(ee) {
      let {
        offer: Qe,
        close: je,
        escHint: le = !1
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)(), ae = (0, Ne.f)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: oe
      } = (0, re.n)(["isTouchScreen"]);
      return (0, te.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== Qe.play && (0, te.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, te.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Me("postMatch:playOfTheGame", {
              name: Qe.play.name
            })
          }), (0, te.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: we(Qe.play, Me)
          })]
        }), (0, te.jsxs)(Re.m, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, Ke.h)(Qe.key).catch(ie.i)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [le && ae && !oe && (0, te.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, te.jsx)(ne.e, {
            name: "play"
          }), " ", null !== Qe.play ? Me("postMatch:watch") : Me("postMatch:watchMatch")]
        }), void 0 !== je && (0, te.jsx)(Re.p, {
          className: "MatchReplayCardClose",
          onClick: je,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  37287: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => we,
      e: () => fe,
      g: () => Ye,
      j: () => oe,
      l: () => Ae
    });
    var le = je(69),
      Me = je(1529),
      ae = je(20);
    let Re = !1;
    const ne = new Me.b;

    function Ye() {
      const [ee, Qe] = (0, le.useState)(Re);
      return (0, le.useEffect)((() => (Qe(Re), ne.add(Qe))), []), ee
    }
    const re = 800;

    function oe(ee) {
      return function(ee) {
        const [Qe, je] = (0, le.useState)((() => performance.now() >= ee));
        return (0, le.useEffect)((() => {
          const Qe = ee - performance.now();
          if (Qe <= 0) return void je(!0);
          const le = window.setTimeout((() => {
            je(!0)
          }), Qe);
          return () => {
            window.clearTimeout(le)
          }
        }), [ee]), Qe
      }(ee + re)
    }
    let Ke = 0,
      ie = 0;

    function Ae(ee) {
      (0, le.useEffect)((() => {
        if (ee) return Ne(Ke + 1, ie), () => {
          Ne(Ke - 1, ie)
        }
      }), [ee])
    }

    function we(ee) {
      (0, le.useEffect)((() => {
        if (ee) return ae.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          ae.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ee])
    }

    function fe(ee) {
      (0, le.useEffect)((() => {
        if (ee) return Ne(Ke, ie + 1), () => {
          Ne(Ke, ie - 1)
        }
      }), [ee])
    }

    function Ne(ee, Qe) {
      Ke = ee, ie = Qe, ae.d.set({
        isUiHiddenByPostMatch: ee > 0
      });
      const je = ee + Qe > 0;
      je !== Re && (Re = je, ne.forEach((ee => {
        ee(je)
      })))
    }
  },
  37264: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    var le = je(37270);

    function Me() {
      return (0, le.h)("Leave current game and play recording?")
    }
  },
  37285: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      i: () => ne,
      k: () => Re
    });
    var le = je(1638),
      Me = je(11323);
    const ae = "Failed to load recording";

    function Re(ee, Qe, je) {
      var ae;
      console.error(Qe), le.NotificationProvider.showAlertPopup({
        title: ee,
        subtitle: null !== (ae = (0, Me.i)(Qe)) && void 0 !== ae ? ae : je,
        confirmText: "OK"
      })
    }

    function ne(ee) {
      Re(ae, ee, Me.e.cantOpen.text)
    }
  },
  37258: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ie,
      g: () => Ke,
      k: () => Ae
    });
    var le = je(69),
      Me = je(2379),
      ae = je(37260),
      Re = je(450);
    const ne = "Someone";
    class Ye {
      constructor(ee, Qe) {
        this.found = ee, this.scope = Qe, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ee.me, this.myTeam = null === ee.me ? void 0 : ee.teams.get(ee.me), this.subject = ee.ownRecording || "me" === Qe ? ee.me : null
      }
      shows(ee) {
        const {
          me: Qe,
          myTeam: je
        } = this, le = "me" === this.scope;
        switch (ee.kind) {
          case "kill":
            return !le || ee.killer === Qe || ee.victim === Qe;
          case "death":
            return !le || ee.victim === Qe;
          case "bed":
            return !le || ee.breaker === Qe || ee.team === je;
          case "feed":
            return !le || ee.actor === Qe || ee.targetId === Qe;
          case "armour":
            return !le && !this.found.ownRecording || ee.player === Qe;
          case "upgrade":
            return !le && !this.found.ownRecording || ee.team === je
        }
      }
      marker(ee) {
        const {
          subject: Qe
        } = this, je = null === Qe ? void 0 : this.myTeam;
        switch (ee.kind) {
          case "kill": {
            const je = ee.streak > 0 ? ` \xb7 ${ee.streak} kill streak` : "",
              le = `${ee.finalKill?"Final kill: ":""}${this.name(ee.killer)} eliminated ${this.name(ee.victim,"you")}${je}`;
            if (ee.victim === Qe) return {
              IK: ee.IK,
              icon: "skull",
              tone: "bad",
              label: le
            };
            const Me = ee.finalKill ? "star" : ee.streak > 0 ? "fire" : "swords";
            return {
              IK: ee.IK,
              icon: Me,
              tone: ee.killer === Qe ? "good" : "neutral",
              label: le
            }
          }
          case "death":
            return {
              IK: ee.IK, icon: "skull", tone: ee.victim === Qe ? "bad" : "neutral", label: `${this.name(ee.victim)} died`
            };
          case "bed": {
            var le;
            const Me = null === ee.breaker ? null !== (le = ee.breakerName) && void 0 !== le ? le : "Something" : this.name(ee.breaker),
              ae = ee.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Re.S)(ee.team)} bed`,
              ne = ee.team === je ? "bad" : ee.breaker === Qe && null !== Qe ? "good" : "neutral";
            return {
              IK: ee.IK,
              icon: "hammer",
              tone: ne,
              label: `${Me} broke ${ae}`
            }
          }
          case "feed": {
            const Qe = null === ee.targetId ? ee.targetName : this.name(ee.targetId, "you"),
              je = null === Qe ? "" : ` \u2192 ${Qe}`,
              le = "" === ee.withItem ? "" : ` (${ee.withItem})`;
            return {
              IK: ee.IK,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ee.actor)}${je}${le}`
            }
          }
          case "armour":
            return {
              IK: ee.IK, icon: "shield", tone: ee.player === Qe ? "good" : "neutral", label: `${this.name(ee.player)} got ${ee.material} armour`
            };
          case "upgrade": {
            const Qe = ee.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Re.S)(ee.team)} team`;
            return {
              IK: ee.IK,
              icon: "angles-up",
              tone: ee.team === je ? "good" : "neutral",
              label: `${Qe} upgraded armour to ${ee.tier}`
            }
          }
        }
      }
      name(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ee === this.me && this.found.ownRecording ? Qe : this.found.names.get(ee) || ne
      }
    }
    var re = je(1529);
    const oe = new class {
      constructor(ee, Qe, je) {
        this.scan = ee, this.replayId = Qe, this.playbackMark = je, this.listeners = new re.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ee, Qe) {
        var je, le;
        const Me = ++this.opens;
        this.opening.add(Me), this.crop = null;
        const ae = this.startScan(ee, Me);
        try {
          await Qe()
        } catch (re) {
          var Re;
          throw this.opening.delete(Me), null === (Re = this.scanning.get(Me)) || void 0 === Re || Re.abort(), this.showSettled(), re
        }
        this.opening.delete(Me);
        const ne = this.replayId(),
          Ye = this.playbackMark();
        null !== ne && Me > (null !== (je = null === (le = this.settled) || void 0 === le ? void 0 : le.open) && void 0 !== je ? je : this.shownOpen) && (this.settled = {
          open: Me,
          replayId: ne,
          scan: ae,
          openedMark: Ye
        }), this.showSettled()
      }
      noteCrop(ee, Qe, je) {
        var le;
        const Me = (null === (le = this.shown) || void 0 === le ? void 0 : le.replayId) === ee ? this.shown : null;
        this.crop = Me && {
          fromId: ee,
          scan: Me.scan,
          crops: [...Me.crops, {
            start: Qe,
            end: je
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ee) {
        const {
          crop: Qe
        } = this;
        null !== Qe && null !== ee && ee !== Qe.fromId && (this.crop = null, this.show(ee, Qe.scan, Qe.crops, null))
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
      chooseScope(ee, Qe) {
        var je;
        (null === (je = this.shown) || void 0 === je ? void 0 : je.replayId) === ee && (this.shown.scan.scope = Qe, this.changed())
      }
      subscribe(ee) {
        return this.listeners.add(ee)
      }
      startScan(ee, Qe) {
        const je = {
            found: null,
            scope: null
          },
          le = new AbortController;
        return this.scanning.set(Qe, le), this.scan(ee, le.signal).then((ee => {
          var Qe;
          je.found = ee, (null === (Qe = this.shown) || void 0 === Qe ? void 0 : Qe.scan) === je && this.show(this.shown.replayId, je, this.shown.crops, this.shown.openedMark)
        }), (ee => {
          console.error(ee)
        })).finally((() => {
          this.scanning.delete(Qe)
        })), je
      }
      showSettled() {
        const {
          settled: ee
        } = this;
        if (null !== ee && ![...this.opening].some((Qe => Qe > ee.open)) && (this.settled = null, this.replayId() === ee.replayId)) {
          for (const [Qe, je] of this.scanning) Qe < ee.open && je.abort();
          this.shownOpen = ee.open, this.show(ee.replayId, ee.scan, [], ee.openedMark)
        }
      }
      show(ee, Qe, je, le) {
        const Me = Qe.found && je.reduce(((ee, Qe) => function(ee, Qe, je) {
          const le = ee.moments.filter((ee => ee.IK >= Qe && ee.IK <= je)).map((ee => ({
            ...ee,
            IK: ee.IK - Qe
          })));
          return {
            ...ee,
            moments: le
          }
        }(ee, Qe.start, Qe.end)), Qe.found);
        this.shown = {
          replayId: ee,
          scan: Qe,
          crops: je,
          moments: Me,
          openedMark: le
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ee => {
          ee()
        }))
      }
    }((async function(ee, Qe) {
      var le;
      if (ee.byteLength > (null !== (le = (0, ae.c)().maxBytes) && void 0 !== le ? le : 1 / 0)) return null;
      const Me = ee.slice(),
        Re = await je.e(266).then((() => je(45601)));
      if (Qe.aborted) return null;
      const ne = new Re.default;
      return new Promise(((ee, je) => {
        Qe.addEventListener("abort", (() => {
          ne.terminate(), ee(null)
        })), ne.onmessage = Qe => {
          ne.terminate(), ee(Qe.data)
        }, ne.onerror = ee => {
          ne.terminate(), je(new Error(`Reading the replay's moments failed: ${ee.message}`))
        }, ne.postMessage(Me, [Me.buffer])
      }))
    }), (() => {
      var ee, Qe;
      return null !== (ee = null === (Qe = Me.gameBridge.latest("replay")) || void 0 === Qe ? void 0 : Qe.id) && void 0 !== ee ? ee : null
    }), (() => {
      var ee, Qe;
      return null !== (ee = null === (Qe = Me.gameBridge.latest("replayEdits")) || void 0 === Qe ? void 0 : Qe.playbackMark) && void 0 !== ee ? ee : null
    }));

    function Ke(ee, Qe) {
      return oe.open(ee, (() => (0, ae.c)().open(ee, Qe)))
    }

    function ie(ee, Qe, je) {
      oe.noteCrop(ee, Qe, je)
    }

    function Ae(ee) {
      const [, Qe] = (0, le.useReducer)((ee => ee + 1), 0);
      (0, le.useEffect)((() => (Qe(), oe.subscribe(Qe))), []), (0, le.useEffect)((() => {
        oe.noteReplayId(ee)
      }), [ee]);
      const je = oe.momentsFor(ee),
        Me = oe.openedMarkFor(ee),
        ae = oe.scopeFor(ee),
        Re = null === je || null === je.me ? "all" : null !== ae && void 0 !== ae ? ae : je.ownRecording ? "me" : "all",
        re = (0, le.useMemo)((() => null === je ? [] : function(ee, Qe) {
          const je = new Ye(ee, null === ee.me ? "all" : Qe);
          return ee.moments.filter((ee => je.shows(ee))).map((ee => je.marker(ee)))
        }(je, Re)), [je, Re]),
        Ke = (0, le.useCallback)((Qe => {
          null !== ee && oe.chooseScope(ee, Qe)
        }), [ee]);
      return (0, le.useMemo)((() => {
        if (null === je || 0 === je.moments.length) return null;
        const ee = null === je.me ? null : je.ownRecording ? "Me" : je.names.get(je.me) || ne,
          Qe = je.ownRecording ? null : Me;
        return {
          markers: re,
          followed: ee,
          scope: Re,
          onScopeChange: Ke,
          gameMark: Qe
        }
      }), [je, re, Ke, Me, Re])
    }
  },
  37244: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(2434),
      Me = je(5762);

    function ae() {
      const ee = (0, Me.k)(),
        Qe = (0, le.i)("replay", (ee => null !== ee));
      return ee || Qe
    }
  },
  37249: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => we,
      d: () => fe,
      h: () => Ne
    });
    var le = je(2379),
      Me = je(2407),
      ae = je(11320),
      Re = je(11323),
      ne = je(5762),
      Ye = je(37258),
      re = je(37264),
      oe = je(37277),
      Ke = je(1974);
    let ie = !1;
    const Ae = new Set;

    function we(ee) {
      return Ae.has(ee)
    }
    async function fe(ee) {
      await pe(await (0, ae.c)(ee))
    }
    async function Ne(ee) {
      if (!ie && Pe(ee)) {
        ie = !0;
        try {
          if (!await (0, re.d)() || !Pe(ee)) return;
          const je = await (0, ae.c)(ee).catch((Qe => {
            var je;
            Qe instanceof Error && Qe.message === Re.e.matchNotKept.text && (Ae.add(ee), (null === (je = Me.e.values.matchReplay) || void 0 === je ? void 0 : je.key) === ee && Me.e.apply({
              matchReplay: null
            }));
            throw Qe
          }));
          if (!Pe(ee)) return;
          (0, Ke.f)();
          const {
            pathname: le,
            search: ne
          } = window.location;
          le.startsWith("/play/") && (0, oe.k)(le + ne);
          try {
            await pe(je)
          } catch (Qe) {
            throw me() && (0, oe.k)("/"), Qe
          }
        } finally {
          ie = !1
        }
      }
    }

    function Pe(ee) {
      var Qe;
      return (null === (Qe = Me.e.values.matchReplay) || void 0 === Qe ? void 0 : Qe.key) === ee && me() && !(0, ne.f)()
    }

    function me() {
      const {
        websocketUrl: ee,
        replay: Qe
      } = le.gameBridge.latest("connectedGame");
      return null !== ee && !Qe
    }
    async function pe(ee) {
      (0, ne.h)(!0), await (0, Ye.g)(ee.bytes, ee.source), le.gameBridge.send("setReplayPlaying", !0)
    }
  },
  37090: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(6156),
      Me = je(6160);

    function ae(ee) {
      let {
        children: Qe,
        showing: je,
        globallyUniqueKey: ae,
        alwaysMountChildren: Re = !1,
        doGameplayStartStopOnShow: ne = !0,
        keepsMovement: Ye = !1
      } = ee;
      return (0, Me.b)(!0, je, ae, Ye), (0, le.d)(ne, je), je || Re ? Qe : null
    }
  },
  37294: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      g: () => re,
      j: () => oe,
      k: () => Ke,
      m: () => ie,
      q: () => pe
    });
    var le = je(69),
      Me = je(4449),
      ae = je(4005),
      Re = je(28),
      ne = je(5784);
    const Ye = 8,
      re = "InGameHeaderContainer",
      oe = "TopRightElements",
      Ke = "TopRightAlerts";

    function ie(ee) {
      const [Qe] = (0, Me.e)(), [je, ae] = (0, le.useState)(!1);
      return (0, le.useLayoutEffect)((() => {
        if (!ee) return;
        const Qe = document.querySelector(`.${re}`),
          je = document.querySelector(`.${oe}`),
          le = () => {
            const le = ee.getBoundingClientRect(),
              Me = Qe ? Qe.getBoundingClientRect().right : 0,
              Re = je ? je.getBoundingClientRect().left : window.innerWidth,
              ne = le.left < Me + Ye,
              re = le.right > Re - Ye;
            ae(ne || re)
          };
        le();
        const Me = new ResizeObserver(le);
        return Me.observe(ee), Qe && Me.observe(Qe), je && Me.observe(je), () => {
          Me.disconnect()
        }
      }), [ee, Qe]), je
    }
    const Ae = `.InGameUi .${re}`,
      we = [Ae, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      fe = `.InGameUi .${oe}`,
      Ne = `${fe} .${ne.e}`,
      Pe = 1e3,
      me = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function pe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [ne, re] = (0, le.useState)(me), oe = (0, le.useRef)(null);
      return (0, le.useLayoutEffect)((() => {
        if (!ee) return;
        const le = new ResizeObserver((() => {
          ce()
        }));
        le.observe(ee), Qe && Qe !== ee && le.observe(Qe);
        let ne = [],
          ie = null;

        function me(ee, Qe, je) {
          re((le => le.top === ee && le.bottom === Qe && le.belowToasts === je ? le : {
            top: ee,
            bottom: Qe,
            belowToasts: je
          }))
        }

        function pe(ee) {
          var je, le;
          const Me = null !== (je = null === Qe || void 0 === Qe || null === (le = Qe.offsetParent) || void 0 === le ? void 0 : le.getBoundingClientRect().top) && void 0 !== je ? je : 0;
          return Math.ceil(ee + Ye / 2) - Math.round(Me)
        }

        function ce() {
          var Qe;
          const ae = ee.getBoundingClientRect(),
            Re = Math.ceil(ae.bottom),
            re = function() {
              var ee, Qe;
              const je = we.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              ie = Me ? document.querySelector(Ne) : null;
              const ae = null === (ee = ie) || void 0 === ee ? void 0 : ee.closest(fe),
                Re = null === (Qe = ie) || void 0 === Qe ? void 0 : Qe.closest(`.${Ke}`),
                Ye = ie && ae && Re ? [...je, ie, ae, Re] : je;
              for (const Me of Ye) ne.includes(Me) || le.observe(Me);
              for (const Me of ne) Ye.includes(Me) || le.unobserve(Me);
              return ne = Ye, je
            }(),
            oe = function(ee) {
              if (!ie) return null;
              const Qe = ie.getBoundingClientRect();
              return Qe.height <= 0 ? null : Array.from(ie.querySelectorAll(".NotificationToast")).some((Qe => {
                const je = Qe.getBoundingClientRect();
                return je.width > 0 && ee.left < je.right + Ye && ee.right > je.left - Ye
              })) ? pe(Qe.bottom) : null
            }(ae),
            Pe = re.filter((ee => {
              const Qe = ee.getBoundingClientRect();
              return Qe.width > 0 && Qe.height > 0 && ae.left < Qe.right + Ye && ae.right > Qe.left - Ye
            }));
          if (0 === Pe.length && !je) return void me(null, Re, oe);
          const ce = re.find((ee => ee.matches(Ae)));
          me(pe(Math.max(null !== (Qe = null === ce || void 0 === ce ? void 0 : ce.getBoundingClientRect().bottom) && void 0 !== Qe ? Qe : 0, ...Pe.map((ee => ee.getBoundingClientRect().bottom)))), Re, oe)
        }
        oe.current = ce;
        const ve = setInterval(ce, Pe);
        ce(), window.addEventListener("resize", ce);
        const Se = (0, Re.k)(ae.e, ce);
        return () => {
          oe.current = null, le.disconnect(), clearInterval(ve), window.removeEventListener("resize", ce), Se()
        }
      }), [ee, Qe, je, Me]), (0, le.useLayoutEffect)((() => {
        var ee;
        null === (ee = oe.current) || void 0 === ee || ee.call(oe)
      }), [ne.top, ne.belowToasts]), ne
    }
  },
  11320: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => fe,
      g: () => we,
      i: () => Ae,
      l: () => ie
    });
    const le = {
      reason: "matchNotKept"
    };
    const Me = "replays/m/",
      ae = "A-Za-z0-9_",
      Re = new RegExp(`^${Me.replace(/\//g,"\\/")}\\d{8}\\/[${ae}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var ne = je(713),
      Ye = je(1837),
      re = je(127),
      oe = je(1336),
      Ke = je(11323);

    function ie() {
      const ee = re.currentUrl.getSearchParam(re.MATCH_REPLAY_PARAM);
      return null === ee ? null : (re.currentUrl.removeSearchParam(re.MATCH_REPLAY_PARAM), function(ee) {
        return "string" === typeof ee && Re.test(ee)
      }(ee) ? ee : null)
    }

    function Ae() {
      return re.currentUrl.getSearchParam(re.MATCH_REPLAY_PARAM)
    }

    function we(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ae();
      if (null === Qe) return ee;
      const je = new URL(ee, window.location.origin);
      return je.searchParams.set(re.MATCH_REPLAY_PARAM, Qe), je.pathname + je.search + je.hash
    }
    async function fe(ee) {
      (0, Ke.h)(Ke.e.matchDownloading);
      try {
        return {
          bytes: await Ye.b.getMatchReplay(await oe.userContextManager.getCurrentUserContext(), ee),
          source: {
            fileName: ee.slice(ee.lastIndexOf("/") + 1)
          }
        }
      } catch (je) {
        const ee = je instanceof ne.c && 435 === je.httpCode && ("object" === typeof(Qe = je.responseBody) && null !== Qe && Qe.reason === le.reason) ? Ke.e.matchNotKept : Ke.e.matchDownloadFailed;
        throw new Error(ee.text, {
          cause: je
        })
      } finally {
        (0, Ke.f)(Ke.e.matchDownloading)
      }
      var Qe
    }
  },
  37277: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne,
      g: () => ae,
      k: () => Me
    });
    let le = "/";

    function Me(ee) {
      le = ee
    }

    function ae() {
      return le
    }
    let Re = !1;
    async function ne(ee, Qe) {
      if (!Re) {
        Re = !0;
        try {
          const [{
            reloadBloxd: le
          }, {
            NotificationProvider: Me
          }] = await Promise.all([Promise.resolve().then((() => je(2119))), Promise.resolve().then((() => je(1638)))]);
          if (!ee || !0 === await Me.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void le(Qe)
        } catch (le) {
          console.error("Leaving the replay failed", le)
        }
        Re = !1
      }
    }
  },
  37270: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      h: () => Re
    });
    var le = je(2379),
      Me = je(1638);
    async function ae(ee) {
      return !0 === await Me.NotificationProvider.showPromptPopup({
        title: ee,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function Re(ee) {
      return null === le.gameBridge.latest("connectedGame").websocketUrl || ae(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);