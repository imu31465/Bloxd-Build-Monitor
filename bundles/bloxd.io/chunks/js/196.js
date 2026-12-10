export const id = 196;
export const ids = [196];
export const modules = {
  37462: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => hs,
      i: () => Ss,
      l: () => Rs,
      m: () => ts
    });
    var us = Gs(67),
      ns = Gs(405),
      cs = Gs(3882),
      Es = Gs(1733),
      Ks = Gs(1656),
      bs = Gs(1389),
      os = Gs(22),
      Zs = Gs(37471),
      Us = Gs(37480),
      Ps = Gs(37516);
    const xs = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function qs(ss, ws) {
      const Gs = 0 === ss.kills ? null : ws(1 === ss.kills && ss.finalKill ? "postMatch:potgFinalKill" : xs[Math.min(ss.kills, xs.length - 1)]);
      if (0 === ss.beds) return null !== Gs && void 0 !== Gs ? Gs : "";
      if (null === Gs) return 1 === ss.beds ? ws("postMatch:potgBedBreak") : ws("postMatch:potgBedBreaks", {
        count: String(ss.beds)
      });
      const us = 1 === ss.beds ? ws("postMatch:potgBedBreakJoined") : ws("postMatch:potgBedBreaks", {
        count: String(ss.beds)
      });
      return ws("postMatch:potgKillsAndBeds", {
        kills: Gs,
        beds: us
      })
    }
    var ks = Gs(37522),
      Qs = Gs(1730),
      Ms = Gs(37527),
      ls = Gs(4020),
      Cs = Gs(5979),
      ms = Gs(25);
    const gs = "--below-hud",
      rs = `.InGameUi .${Ms.i}`,
      Ds = [`${rs} .UiRequests`, `${rs} .${Cs.b}`, `body > .${Cs.f}`, ".InGameUi .ChatInputWrapper"],
      ys = [".InGameUi .Chat"],
      Fs = "data-hidden-under-hud";

    function zs(ss, ws) {
      (0, us.useLayoutEffect)((() => {
        const Gs = ss.current;
        if (!ws || null === Gs) return;
        const us = new ResizeObserver((() => {
          Es()
        }));
        let ns = [];

        function cs(ss) {
          return ss.map((ss => document.querySelector(ss))).filter((ss => null !== ss))
        }

        function Es() {
          var ss;
          const ws = function() {
              const ss = cs(Ds),
                ws = [...ss, ...cs(ys)];
              for (const Gs of ws) ns.includes(Gs) || us.observe(Gs);
              for (const Gs of ns) ws.includes(Gs) || us.unobserve(Gs);
              return ns = ws, ss
            }(),
            Es = Gs.offsetParent;
          if (Gs.style.removeProperty(gs), Gs.removeAttribute(Fs), null === Es) return;
          const Ks = Gs.getBoundingClientRect(),
            bs = Es.getBoundingClientRect(),
            os = function(ss, ws, Gs) {
              const us = ws.filter((ws => ws.height > 0 && ws.left < ss.right && ws.right > ss.left));
              let ns = ss.top,
                cs = !1;
              for (let Es = 0; Es <= us.length; Es++) {
                const ws = ns + ss.height,
                  Gs = us.filter((ss => ss.top < ws && ss.bottom + Ms.d > ns));
                if (0 === Gs.length) break;
                ns = Math.max(...Gs.map((ss => ss.bottom + Ms.d))), cs = !0
              }
              return cs ? Math.ceil(ns - Gs.top) : null
            }(Ks, ws.map((ss => ss.getBoundingClientRect())), bs);
          if (null === os) return;
          Gs.style.setProperty(gs, `${os}px`);
          const Zs = null === (ss = document.querySelector(".InGameUi .JoystickBase")) || void 0 === ss ? void 0 : ss.getBoundingClientRect(),
            Us = bs.top + os;
          (void 0 !== Zs && Zs.height > 0 && Zs.left < Ks.right && Zs.right > Ks.left && Zs.top < Us + Ks.height && Zs.bottom > Us || os + Ks.height > .5 * bs.height + Ms.d) && Gs.setAttribute(Fs, "")
        }
        us.observe(Gs);
        for (const ss of document.querySelectorAll(`${rs}, ${rs} .${Ms.l}`)) us.observe(ss);
        Es();
        const Ks = setInterval(Es, 1e3);
        window.addEventListener("resize", Es);
        const bs = (0, ms.n)(ls.f, Es);
        return () => {
          us.disconnect(), clearInterval(Ks), window.removeEventListener("resize", Es), bs(), Gs.style.removeProperty(gs), Gs.removeAttribute(Fs)
        }
      }), [ss, ws])
    }
    Gs(2284);
    var Os = Gs(1481);
    let Is = null;
    const es = new Set;

    function Bs(ss) {
      Is = ss;
      for (const ws of es) ws()
    }

    function Hs() {
      const ss = ts(),
        ws = function() {
          const [ss, ws] = (0, us.useState)(Is);
          return (0, us.useEffect)((() => {
            const ss = () => {
              ws(Is)
            };
            return es.add(ss), ss(), () => {
              es.delete(ss)
            }
          }), []), ss
        }(),
        Gs = (0, ks.j)(),
        ns = (0, Zs.b)(),
        {
          isUiHidden: cs
        } = (0, os.t)(["isUiHidden"]);
      return null === ss || ws === ss.key || Gs || ns || cs ? null : ss
    }

    function Ts() {
      const {
        isTouchScreen: ss,
        openEverythingMenuName: ws
      } = (0, os.t)(["isTouchScreen", "openEverythingMenuName"]);
      return !ss && null !== ws && ws !== ns.u.SHOP
    }
    const hs = (0, us.memo)((function() {
      const ss = Hs(),
        ws = Ts(),
        Gs = null !== ss && !ws,
        ns = (0, us.useRef)(null);
      return zs(ns, Gs), Gs ? (0, Os.jsx)("div", {
        ref: ns,
        className: "MatchReplayCardStandalone",
        children: (0, Os.jsx)(Rs, {
          offer: ss,
          escHint: !0,
          close: () => {
            Bs(ss.key)
          }
        })
      }) : null
    }));

    function Ss() {
      const ss = Hs(),
        ws = Ts(),
        {
          crosshairGameView: Gs
        } = (0, os.t)(["crosshairGameView"]);
      return null === ss || !ws || Gs ? null : (0, Os.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Os.jsx)(Rs, {
          offer: ss,
          close: () => {
            Bs(ss.key)
          }
        })
      })
    }

    function ts() {
      const ss = (0, cs.i)("matchReplay");
      return null !== ss && (0, Us.b)(ss.key) ? null : ss
    }

    function Rs(ss) {
      let {
        offer: ws,
        close: Gs,
        escHint: us = !1
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), cs = (0, Qs.k)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: Zs
      } = (0, os.t)(["isTouchScreen"]);
      return (0, Os.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== ws.play && (0, Os.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Os.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: ns("postMatch:playOfTheGame", {
              name: ws.play.name
            })
          }), (0, Os.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: qs(ws.play, ns)
          })]
        }), (0, Os.jsxs)(Es.k, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, Us.f)(ws.key).catch(Ps.h)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [us && cs && !Zs && (0, Os.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, Os.jsx)(Ks.e, {
            name: "play"
          }), " ", null !== ws.play ? ns("postMatch:watch") : ns("postMatch:watchMatch")]
        }), void 0 !== Gs && (0, Os.jsx)(Es.n, {
          className: "MatchReplayCardClose",
          onClick: Gs,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  37522: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => qs,
      g: () => ks,
      j: () => bs,
      n: () => Zs,
      p: () => xs
    });
    var us = Gs(67),
      ns = Gs(1496),
      cs = Gs(22);
    let Es = !1;
    const Ks = new ns.c;

    function bs() {
      const [ss, ws] = (0, us.useState)(Es);
      return (0, us.useEffect)((() => (ws(Es), Ks.add(ws))), []), ss
    }
    const os = 800;

    function Zs(ss) {
      return function(ss) {
        const [ws, Gs] = (0, us.useState)((() => performance.now() >= ss));
        return (0, us.useEffect)((() => {
          const ws = ss - performance.now();
          if (ws <= 0) return void Gs(!0);
          const us = window.setTimeout((() => {
            Gs(!0)
          }), ws);
          return () => {
            window.clearTimeout(us)
          }
        }), [ss]), ws
      }(ss + os)
    }
    let Us = 0,
      Ps = 0;

    function xs(ss) {
      (0, us.useEffect)((() => {
        if (ss) return Qs(Us + 1, Ps), () => {
          Qs(Us - 1, Ps)
        }
      }), [ss])
    }

    function qs(ss) {
      (0, us.useEffect)((() => {
        if (ss) return cs.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          cs.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ss])
    }

    function ks(ss) {
      (0, us.useEffect)((() => {
        if (ss) return Qs(Us, Ps + 1), () => {
          Qs(Us, Ps - 1)
        }
      }), [ss])
    }

    function Qs(ss, ws) {
      Us = ss, Ps = ws, cs.e.set({
        isUiHiddenByPostMatch: ss > 0
      });
      const Gs = ss + ws > 0;
      Gs !== Es && (Es = Gs, Ks.forEach((ss => {
        ss(Gs)
      })))
    }
  },
  37499: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    var us = Gs(37503);

    function ns() {
      return (0, us.g)("Leave current game and play recording?")
    }
  },
  37516: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      h: () => Ks,
      k: () => Es
    });
    var us = Gs(1618),
      ns = Gs(11531);
    const cs = "Failed to load recording";

    function Es(ss, ws, Gs) {
      var cs;
      console.error(ws), us.NotificationProvider.showAlertPopup({
        title: ss,
        subtitle: null !== (cs = (0, ns.n)(ws)) && void 0 !== cs ? cs : Gs,
        confirmText: "OK"
      })
    }

    function Ks(ss) {
      Es(cs, ss, ns.e.cantOpen.text)
    }
  },
  37484: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ps,
      f: () => Us,
      i: () => xs
    });
    var us = Gs(67),
      ns = Gs(2309),
      cs = Gs(37492),
      Es = Gs(418);
    const Ks = "Someone";
    class bs {
      constructor(ss, ws) {
        this.found = ss, this.scope = ws, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ss.me, this.myTeam = null === ss.me ? void 0 : ss.teams.get(ss.me), this.subject = ss.ownRecording || "me" === ws ? ss.me : null
      }
      shows(ss) {
        const {
          me: ws,
          myTeam: Gs
        } = this, us = "me" === this.scope;
        switch (ss.kind) {
          case "kill":
            return !us || ss.killer === ws || ss.victim === ws;
          case "death":
            return !us || ss.victim === ws;
          case "bed":
            return !us || ss.breaker === ws || ss.team === Gs;
          case "feed":
            return !us || ss.actor === ws || ss.targetId === ws;
          case "armour":
            return !us && !this.found.ownRecording || ss.player === ws;
          case "upgrade":
            return !us && !this.found.ownRecording || ss.team === Gs
        }
      }
      marker(ss) {
        const {
          subject: ws
        } = this, Gs = null === ws ? void 0 : this.myTeam;
        switch (ss.kind) {
          case "kill": {
            const Gs = ss.streak > 0 ? ` \xb7 ${ss.streak} kill streak` : "",
              us = `${ss.finalKill?"Final kill: ":""}${this.name(ss.killer)} eliminated ${this.name(ss.victim,"you")}${Gs}`;
            if (ss.victim === ws) return {
              vo: ss.vo,
              icon: "skull",
              tone: "bad",
              label: us
            };
            const ns = ss.finalKill ? "star" : ss.streak > 0 ? "fire" : "swords";
            return {
              vo: ss.vo,
              icon: ns,
              tone: ss.killer === ws ? "good" : "neutral",
              label: us
            }
          }
          case "death":
            return {
              vo: ss.vo, icon: "skull", tone: ss.victim === ws ? "bad" : "neutral", label: `${this.name(ss.victim)} died`
            };
          case "bed": {
            var us;
            const ns = null === ss.breaker ? null !== (us = ss.breakerName) && void 0 !== us ? us : "Something" : this.name(ss.breaker),
              cs = ss.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Es.Q)(ss.team)} bed`,
              Ks = ss.team === Gs ? "bad" : ss.breaker === ws && null !== ws ? "good" : "neutral";
            return {
              vo: ss.vo,
              icon: "hammer",
              tone: Ks,
              label: `${ns} broke ${cs}`
            }
          }
          case "feed": {
            const ws = null === ss.targetId ? ss.targetName : this.name(ss.targetId, "you"),
              Gs = null === ws ? "" : ` \u2192 ${ws}`,
              us = "" === ss.withItem ? "" : ` (${ss.withItem})`;
            return {
              vo: ss.vo,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ss.actor)}${Gs}${us}`
            }
          }
          case "armour":
            return {
              vo: ss.vo, icon: "shield", tone: ss.player === ws ? "good" : "neutral", label: `${this.name(ss.player)} got ${ss.material} armour`
            };
          case "upgrade": {
            const ws = ss.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Es.Q)(ss.team)} team`;
            return {
              vo: ss.vo,
              icon: "angles-up",
              tone: ss.team === Gs ? "good" : "neutral",
              label: `${ws} upgraded armour to ${ss.tier}`
            }
          }
        }
      }
      name(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ss === this.me && this.found.ownRecording ? ws : this.found.names.get(ss) || Ks
      }
    }
    var os = Gs(1496);
    const Zs = new class {
      constructor(ss, ws, Gs) {
        this.scan = ss, this.replayId = ws, this.playbackMark = Gs, this.listeners = new os.c, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ss, ws) {
        var Gs, us;
        const ns = ++this.opens;
        this.opening.add(ns), this.crop = null;
        const cs = this.startScan(ss, ns);
        try {
          await ws()
        } catch (os) {
          var Es;
          throw this.opening.delete(ns), null === (Es = this.scanning.get(ns)) || void 0 === Es || Es.abort(), this.showSettled(), os
        }
        this.opening.delete(ns);
        const Ks = this.replayId(),
          bs = this.playbackMark();
        null !== Ks && ns > (null !== (Gs = null === (us = this.settled) || void 0 === us ? void 0 : us.open) && void 0 !== Gs ? Gs : this.shownOpen) && (this.settled = {
          open: ns,
          replayId: Ks,
          scan: cs,
          openedMark: bs
        }), this.showSettled()
      }
      noteCrop(ss, ws, Gs) {
        var us;
        const ns = (null === (us = this.shown) || void 0 === us ? void 0 : us.replayId) === ss ? this.shown : null;
        this.crop = ns && {
          fromId: ss,
          scan: ns.scan,
          crops: [...ns.crops, {
            start: ws,
            end: Gs
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ss) {
        const {
          crop: ws
        } = this;
        null !== ws && null !== ss && ss !== ws.fromId && (this.crop = null, this.show(ss, ws.scan, ws.crops, null))
      }
      momentsFor(ss) {
        return null !== this.shown && this.shown.replayId === ss ? this.shown.moments : null
      }
      scopeFor(ss) {
        return null !== this.shown && this.shown.replayId === ss ? this.shown.scan.scope : null
      }
      openedMarkFor(ss) {
        return null !== this.shown && this.shown.replayId === ss ? this.shown.openedMark : null
      }
      chooseScope(ss, ws) {
        var Gs;
        (null === (Gs = this.shown) || void 0 === Gs ? void 0 : Gs.replayId) === ss && (this.shown.scan.scope = ws, this.changed())
      }
      subscribe(ss) {
        return this.listeners.add(ss)
      }
      startScan(ss, ws) {
        const Gs = {
            found: null,
            scope: null
          },
          us = new AbortController;
        return this.scanning.set(ws, us), this.scan(ss, us.signal).then((ss => {
          var ws;
          Gs.found = ss, (null === (ws = this.shown) || void 0 === ws ? void 0 : ws.scan) === Gs && this.show(this.shown.replayId, Gs, this.shown.crops, this.shown.openedMark)
        }), (ss => {
          console.error(ss)
        })).finally((() => {
          this.scanning.delete(ws)
        })), Gs
      }
      showSettled() {
        const {
          settled: ss
        } = this;
        if (null !== ss && ![...this.opening].some((ws => ws > ss.open)) && (this.settled = null, this.replayId() === ss.replayId)) {
          for (const [ws, Gs] of this.scanning) ws < ss.open && Gs.abort();
          this.shownOpen = ss.open, this.show(ss.replayId, ss.scan, [], ss.openedMark)
        }
      }
      show(ss, ws, Gs, us) {
        const ns = ws.found && Gs.reduce(((ss, ws) => function(ss, ws, Gs) {
          const us = ss.moments.filter((ss => ss.vo >= ws && ss.vo <= Gs)).map((ss => ({
            ...ss,
            vo: ss.vo - ws
          })));
          return {
            ...ss,
            moments: us
          }
        }(ss, ws.start, ws.end)), ws.found);
        this.shown = {
          replayId: ss,
          scan: ws,
          crops: Gs,
          moments: ns,
          openedMark: us
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ss => {
          ss()
        }))
      }
    }((async function(ss, ws) {
      var us;
      if (ss.byteLength > (null !== (us = (0, cs.e)().maxBytes) && void 0 !== us ? us : 1 / 0)) return null;
      const ns = ss.slice(),
        Es = await Gs.e(271).then((() => Gs(45632)));
      if (ws.aborted) return null;
      const Ks = new Es.default;
      return new Promise(((ss, Gs) => {
        ws.addEventListener("abort", (() => {
          Ks.terminate(), ss(null)
        })), Ks.onmessage = ws => {
          Ks.terminate(), ss(ws.data)
        }, Ks.onerror = ss => {
          Ks.terminate(), Gs(new Error(`Reading the replay's moments failed: ${ss.message}`))
        }, Ks.postMessage(ns, [ns.buffer])
      }))
    }), (() => {
      var ss, ws;
      return null !== (ss = null === (ws = ns.gameBridge.latest("replay")) || void 0 === ws ? void 0 : ws.id) && void 0 !== ss ? ss : null
    }), (() => {
      var ss, ws;
      return null !== (ss = null === (ws = ns.gameBridge.latest("replayEdits")) || void 0 === ws ? void 0 : ws.playbackMark) && void 0 !== ss ? ss : null
    }));

    function Us(ss, ws) {
      return Zs.open(ss, (() => (0, cs.e)().open(ss, ws)))
    }

    function Ps(ss, ws, Gs) {
      Zs.noteCrop(ss, ws, Gs)
    }

    function xs(ss) {
      const [, ws] = (0, us.useReducer)((ss => ss + 1), 0);
      (0, us.useEffect)((() => (ws(), Zs.subscribe(ws))), []), (0, us.useEffect)((() => {
        Zs.noteReplayId(ss)
      }), [ss]);
      const Gs = Zs.momentsFor(ss),
        ns = Zs.openedMarkFor(ss),
        cs = Zs.scopeFor(ss),
        Es = null === Gs || null === Gs.me ? "all" : null !== cs && void 0 !== cs ? cs : Gs.ownRecording ? "me" : "all",
        os = (0, us.useMemo)((() => null === Gs ? [] : function(ss, ws) {
          const Gs = new bs(ss, null === ss.me ? "all" : ws);
          return ss.moments.filter((ss => Gs.shows(ss))).map((ss => Gs.marker(ss)))
        }(Gs, Es)), [Gs, Es]),
        Us = (0, us.useCallback)((ws => {
          null !== ss && Zs.chooseScope(ss, ws)
        }), [ss]);
      return (0, us.useMemo)((() => {
        if (null === Gs || 0 === Gs.moments.length) return null;
        const ss = null === Gs.me ? null : Gs.ownRecording ? "Me" : Gs.names.get(Gs.me) || Ks,
          ws = Gs.ownRecording ? null : ns;
        return {
          markers: os,
          followed: ss,
          scope: Es,
          onScopeChange: Us,
          gameMark: ws
        }
      }), [Gs, os, Us, ns, Es])
    }
  },
  37471: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(2365),
      ns = Gs(5969);

    function cs() {
      const ss = (0, ns.k)(),
        ws = (0, us.e)("replay", (ss => null !== ss));
      return ss || ws
    }
  },
  37480: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => qs,
      e: () => ks,
      f: () => Qs
    });
    var us = Gs(2309),
      ns = Gs(2335),
      cs = Gs(11527),
      Es = Gs(11531),
      Ks = Gs(5969),
      bs = Gs(37484),
      os = Gs(37499),
      Zs = Gs(37508),
      Us = Gs(1935);
    let Ps = !1;
    const xs = new Set;

    function qs(ss) {
      return xs.has(ss)
    }
    async function ks(ss) {
      await Cs(await (0, cs.d)(ss))
    }
    async function Qs(ss) {
      if (!Ps && Ms(ss)) {
        Ps = !0;
        try {
          if (!await (0, os.c)() || !Ms(ss)) return;
          const Gs = await (0, cs.d)(ss).catch((ws => {
            var Gs;
            ws instanceof Error && ws.message === Es.e.matchNotKept.text && (xs.add(ss), (null === (Gs = ns.e.values.matchReplay) || void 0 === Gs ? void 0 : Gs.key) === ss && ns.e.apply({
              matchReplay: null
            }));
            throw ws
          }));
          if (!Ms(ss)) return;
          (0, Us.c)();
          const {
            pathname: us,
            search: Ks
          } = window.location;
          us.startsWith("/play/") && (0, Zs.h)(us + Ks);
          try {
            await Cs(Gs)
          } catch (ws) {
            throw ls() && (0, Zs.h)("/"), ws
          }
        } finally {
          Ps = !1
        }
      }
    }

    function Ms(ss) {
      var ws;
      return (null === (ws = ns.e.values.matchReplay) || void 0 === ws ? void 0 : ws.key) === ss && ls() && !(0, Ks.f)()
    }

    function ls() {
      const {
        websocketUrl: ss,
        replay: ws
      } = us.gameBridge.latest("connectedGame");
      return null !== ss && !ws
    }
    async function Cs(ss) {
      (0, Ks.j)(!0), await (0, bs.f)(ss.bytes, ss.source), us.gameBridge.send("setReplayPlaying", !0)
    }
  },
  37308: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(6339),
      ns = Gs(6342);

    function cs(ss) {
      let {
        children: ws,
        showing: Gs,
        globallyUniqueKey: cs,
        alwaysMountChildren: Es = !1,
        doGameplayStartStopOnShow: Ks = !0,
        keepsMovement: bs = !1
      } = ss;
      return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
    }
  },
  37527: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      g: () => os,
      i: () => Zs,
      l: () => Us,
      p: () => Ps,
      q: () => Cs
    });
    var us = Gs(67),
      ns = Gs(4504),
      cs = Gs(4020),
      Es = Gs(25),
      Ks = Gs(5979);
    const bs = 8,
      os = "InGameHeaderContainer",
      Zs = "TopRightElements",
      Us = "TopRightAlerts";

    function Ps(ss) {
      const [ws] = (0, ns.e)(), [Gs, cs] = (0, us.useState)(!1);
      return (0, us.useLayoutEffect)((() => {
        if (!ss) return;
        const ws = document.querySelector(`.${os}`),
          Gs = document.querySelector(`.${Zs}`),
          us = () => {
            const us = ss.getBoundingClientRect(),
              ns = ws ? ws.getBoundingClientRect().right : 0,
              Es = Gs ? Gs.getBoundingClientRect().left : window.innerWidth,
              Ks = us.left < ns + bs,
              os = us.right > Es - bs;
            cs(Ks || os)
          };
        us();
        const ns = new ResizeObserver(us);
        return ns.observe(ss), ws && ns.observe(ws), Gs && ns.observe(Gs), () => {
          ns.disconnect()
        }
      }), [ss, ws]), Gs
    }
    const xs = `.InGameUi .${os}`,
      qs = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ks = `.InGameUi .${Zs}`,
      Qs = `${ks} .${Ks.b}`,
      Ms = 1e3,
      ls = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function Cs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ks, os] = (0, us.useState)(ls), Zs = (0, us.useRef)(null);
      return (0, us.useLayoutEffect)((() => {
        if (!ss) return;
        const us = new ResizeObserver((() => {
          ms()
        }));
        us.observe(ss), ws && ws !== ss && us.observe(ws);
        let Ks = [],
          Ps = null;

        function ls(ss, ws, Gs) {
          os((us => us.top === ss && us.bottom === ws && us.belowToasts === Gs ? us : {
            top: ss,
            bottom: ws,
            belowToasts: Gs
          }))
        }

        function Cs(ss) {
          var Gs, us;
          const ns = null !== (Gs = null === ws || void 0 === ws || null === (us = ws.offsetParent) || void 0 === us ? void 0 : us.getBoundingClientRect().top) && void 0 !== Gs ? Gs : 0;
          return Math.ceil(ss + bs / 2) - Math.round(ns)
        }

        function ms() {
          var ws;
          const cs = ss.getBoundingClientRect(),
            Es = Math.ceil(cs.bottom),
            os = function() {
              var ss, ws;
              const Gs = qs.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              Ps = ns ? document.querySelector(Qs) : null;
              const cs = null === (ss = Ps) || void 0 === ss ? void 0 : ss.closest(ks),
                Es = null === (ws = Ps) || void 0 === ws ? void 0 : ws.closest(`.${Us}`),
                bs = Ps && cs && Es ? [...Gs, Ps, cs, Es] : Gs;
              for (const ns of bs) Ks.includes(ns) || us.observe(ns);
              for (const ns of Ks) bs.includes(ns) || us.unobserve(ns);
              return Ks = bs, Gs
            }(),
            Zs = function(ss) {
              if (!Ps) return null;
              const ws = Ps.getBoundingClientRect();
              return ws.height <= 0 ? null : Array.from(Ps.querySelectorAll(".NotificationToast")).some((ws => {
                const Gs = ws.getBoundingClientRect();
                return Gs.width > 0 && ss.left < Gs.right + bs && ss.right > Gs.left - bs
              })) ? Cs(ws.bottom) : null
            }(cs),
            Ms = os.filter((ss => {
              const ws = ss.getBoundingClientRect();
              return ws.width > 0 && ws.height > 0 && cs.left < ws.right + bs && cs.right > ws.left - bs
            }));
          if (0 === Ms.length && !Gs) return void ls(null, Es, Zs);
          const ms = os.find((ss => ss.matches(xs)));
          ls(Cs(Math.max(null !== (ws = null === ms || void 0 === ms ? void 0 : ms.getBoundingClientRect().bottom) && void 0 !== ws ? ws : 0, ...Ms.map((ss => ss.getBoundingClientRect().bottom)))), Es, Zs)
        }
        Zs.current = ms;
        const gs = setInterval(ms, Ms);
        ms(), window.addEventListener("resize", ms);
        const rs = (0, Es.n)(cs.f, ms);
        return () => {
          Zs.current = null, us.disconnect(), clearInterval(gs), window.removeEventListener("resize", ms), rs()
        }
      }), [ss, ws, Gs, ns]), (0, us.useLayoutEffect)((() => {
        var ss;
        null === (ss = Zs.current) || void 0 === ss || ss.call(Zs)
      }), [Ks.top, Ks.belowToasts]), Ks
    }
  },
  11527: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ks,
      h: () => qs,
      l: () => xs,
      n: () => Ps
    });
    const us = {
      reason: "matchNotKept"
    };
    const ns = "replays/m/",
      cs = "A-Za-z0-9_",
      Es = new RegExp(`^${ns.replace(/\//g,"\\/")}\\d{8}\\/[${cs}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Ks = Gs(676),
      bs = Gs(1798),
      os = Gs(110),
      Zs = Gs(1315),
      Us = Gs(11531);

    function Ps() {
      const ss = os.currentUrl.getSearchParam(os.MATCH_REPLAY_PARAM);
      return null === ss ? null : (os.currentUrl.removeSearchParam(os.MATCH_REPLAY_PARAM), function(ss) {
        return "string" === typeof ss && Es.test(ss)
      }(ss) ? ss : null)
    }

    function xs() {
      return os.currentUrl.getSearchParam(os.MATCH_REPLAY_PARAM)
    }

    function qs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xs();
      if (null === ws) return ss;
      const Gs = new URL(ss, window.location.origin);
      return Gs.searchParams.set(os.MATCH_REPLAY_PARAM, ws), Gs.pathname + Gs.search + Gs.hash
    }
    async function ks(ss) {
      (0, Us.j)(Us.e.matchDownloading);
      try {
        return {
          bytes: await bs.e.getMatchReplay(await Zs.userContextManager.getCurrentUserContext(), ss),
          source: {
            fileName: ss.slice(ss.lastIndexOf("/") + 1)
          }
        }
      } catch (Gs) {
        const ss = Gs instanceof Ks.c && 435 === Gs.httpCode && ("object" === typeof(ws = Gs.responseBody) && null !== ws && ws.reason === us.reason) ? Us.e.matchNotKept : Us.e.matchDownloadFailed;
        throw new Error(ss.text, {
          cause: Gs
        })
      } finally {
        (0, Us.g)(Us.e.matchDownloading)
      }
      var ws
    }
  },
  37508: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      f: () => cs,
      h: () => ns
    });
    let us = "/";

    function ns(ss) {
      us = ss
    }

    function cs() {
      return us
    }
    let Es = !1;
    async function Ks(ss, ws) {
      if (!Es) {
        Es = !0;
        try {
          const [{
            reloadBloxd: us
          }, {
            NotificationProvider: ns
          }] = await Promise.all([Promise.resolve().then((() => Gs(2090))), Promise.resolve().then((() => Gs(1618)))]);
          if (!ss || !0 === await ns.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void us(ws)
        } catch (us) {
          console.error("Leaving the replay failed", us)
        }
        Es = !1
      }
    }
  },
  37503: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      g: () => Es
    });
    var us = Gs(2309),
      ns = Gs(1618);
    async function cs(ss) {
      return !0 === await ns.NotificationProvider.showPromptPopup({
        title: ss,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function Es(ss) {
      return null === us.gameBridge.latest("connectedGame").websocketUrl || cs(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);