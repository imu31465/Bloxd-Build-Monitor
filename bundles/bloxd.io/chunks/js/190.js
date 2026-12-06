export const id = 190;
export const ids = [190];
export const modules = {
  36664: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ks,
      h: () => Rs,
      i: () => gs,
      l: () => Ls
    });
    var ks = ts(49),
      os = ts(392),
      Es = ts(3846),
      Ps = ts(1766),
      Os = ts(1679),
      zs = ts(1428),
      hs = ts(12),
      ps = ts(36670),
      xs = ts(36679),
      Ds = ts(36706);
    const qs = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function fs(ss, Cs) {
      const ts = 0 === ss.kills ? null : Cs(1 === ss.kills && ss.finalKill ? "postMatch:potgFinalKill" : qs[Math.min(ss.kills, qs.length - 1)]);
      if (0 === ss.beds) return null !== ts && void 0 !== ts ? ts : "";
      if (null === ts) return 1 === ss.beds ? Cs("postMatch:potgBedBreak") : Cs("postMatch:potgBedBreaks", {
        count: String(ss.beds)
      });
      const ks = 1 === ss.beds ? Cs("postMatch:potgBedBreakJoined") : Cs("postMatch:potgBedBreaks", {
        count: String(ss.beds)
      });
      return Cs("postMatch:potgKillsAndBeds", {
        kills: ts,
        beds: ks
      })
    }
    var Hs = ts(36709),
      Ts = ts(1762),
      Ms = ts(36715),
      ws = ts(3959),
      Xs = ts(5611),
      As = ts(14);
    const Ss = "--below-hud",
      us = `.InGameUi .${Ms.f}`,
      ns = [`${us} .UiRequests`, `${us} .${Xs.c}`, ".InGameUi .ChatInputWrapper"],
      vs = [".InGameUi .Chat"],
      ls = "data-hidden-under-hud";

    function Vs(ss, Cs) {
      (0, ks.useLayoutEffect)((() => {
        const ts = ss.current;
        if (!Cs || null === ts) return;
        const ks = new ResizeObserver((() => {
          Ps()
        }));
        let os = [];

        function Es(ss) {
          return ss.map((ss => document.querySelector(ss))).filter((ss => null !== ss))
        }

        function Ps() {
          var ss;
          const Cs = function() {
              const ss = Es(ns),
                Cs = [...ss, ...Es(vs)];
              for (const ts of Cs) os.includes(ts) || ks.observe(ts);
              for (const ts of os) Cs.includes(ts) || ks.unobserve(ts);
              return os = Cs, ss
            }(),
            Ps = ts.offsetParent;
          if (ts.style.removeProperty(Ss), ts.removeAttribute(ls), null === Ps) return;
          const Os = ts.getBoundingClientRect(),
            zs = Ps.getBoundingClientRect(),
            hs = function(ss, Cs, ts) {
              const ks = Cs.filter((Cs => Cs.height > 0 && Cs.left < ss.right && Cs.right > ss.left));
              let os = ss.top,
                Es = !1;
              for (let Ps = 0; Ps <= ks.length; Ps++) {
                const Cs = os + ss.height,
                  ts = ks.filter((ss => ss.top < Cs && ss.bottom + Ms.d > os));
                if (0 === ts.length) break;
                os = Math.max(...ts.map((ss => ss.bottom + Ms.d))), Es = !0
              }
              return Es ? Math.ceil(os - ts.top) : null
            }(Os, Cs.map((ss => ss.getBoundingClientRect())), zs);
          if (null === hs) return;
          ts.style.setProperty(Ss, `${hs}px`);
          const ps = null === (ss = document.querySelector(".InGameUi .JoystickBase")) || void 0 === ss ? void 0 : ss.getBoundingClientRect(),
            xs = zs.top + hs;
          (void 0 !== ps && ps.height > 0 && ps.left < Os.right && ps.right > Os.left && ps.top < xs + Os.height && ps.bottom > xs || hs + Os.height > .5 * zs.height + Ms.d) && ts.setAttribute(ls, "")
        }
        ks.observe(ts);
        const Os = document.querySelector(us);
        null !== Os && ks.observe(Os), Ps();
        const zs = setInterval(Ps, 1e3);
        window.addEventListener("resize", Ps);
        const hs = (0, As.l)(ws.g, Ps);
        return () => {
          ks.disconnect(), clearInterval(zs), window.removeEventListener("resize", Ps), hs(), ts.style.removeProperty(Ss), ts.removeAttribute(ls)
        }
      }), [ss, Cs])
    }
    ts(2303);
    var Gs = ts(1516);
    let as = null;
    const Fs = new Set;

    function Bs(ss) {
      as = ss;
      for (const Cs of Fs) Cs()
    }

    function bs() {
      const ss = Ls(),
        Cs = function() {
          const [ss, Cs] = (0, ks.useState)(as);
          return (0, ks.useEffect)((() => {
            const ss = () => {
              Cs(as)
            };
            return Fs.add(ss), ss(), () => {
              Fs.delete(ss)
            }
          }), []), ss
        }(),
        ts = (0, Hs.k)(),
        os = (0, ps.c)(),
        {
          isUiHidden: Es
        } = (0, hs.j)(["isUiHidden"]);
      return null === ss || Cs === ss.key || ts || os || Es ? null : ss
    }

    function cs() {
      const {
        isTouchScreen: ss,
        openEverythingMenuName: Cs
      } = (0, hs.j)(["isTouchScreen", "openEverythingMenuName"]);
      return !ss && null !== Cs && Cs !== os.l.SHOP
    }
    const Ks = (0, ks.memo)((function() {
      const ss = bs(),
        Cs = cs(),
        ts = null !== ss && !Cs,
        os = (0, ks.useRef)(null);
      return Vs(os, ts), ts ? (0, Gs.jsx)("div", {
        ref: os,
        className: "MatchReplayCardStandalone",
        children: (0, Gs.jsx)(gs, {
          offer: ss,
          escHint: !0,
          close: () => {
            Bs(ss.key)
          }
        })
      }) : null
    }));

    function Rs() {
      const ss = bs(),
        Cs = cs(),
        {
          crosshairGameView: ts
        } = (0, hs.j)(["crosshairGameView"]);
      return null === ss || !Cs || ts ? null : (0, Gs.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Gs.jsx)(gs, {
          offer: ss,
          close: () => {
            Bs(ss.key)
          }
        })
      })
    }

    function Ls() {
      const ss = (0, Es.i)("matchReplay");
      return null !== ss && (0, xs.b)(ss.key) ? null : ss
    }

    function gs(ss) {
      let {
        offer: Cs,
        close: ts,
        escHint: ks = !1
      } = ss;
      const {
        t: os
      } = (0, zs.F)(), Es = (0, Ts.g)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: ps
      } = (0, hs.j)(["isTouchScreen"]);
      return (0, Gs.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== Cs.play && (0, Gs.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Gs.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: os("postMatch:playOfTheGame", {
              name: Cs.play.name
            })
          }), (0, Gs.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: fs(Cs.play, os)
          })]
        }), (0, Gs.jsxs)(Ps.d, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, xs.h)(Cs.key).catch(Ds.e)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [ks && Es && !ps && (0, Gs.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, Gs.jsx)(Os.c, {
            name: "play"
          }), " ", null !== Cs.play ? os("postMatch:watch") : os("postMatch:watchMatch")]
        }), void 0 !== ts && (0, Gs.jsx)(Ps.e, {
          className: "MatchReplayCardClose",
          onClick: ts,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  36709: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => fs,
      i: () => Hs,
      k: () => zs,
      n: () => ps,
      q: () => qs
    });
    var ks = ts(49),
      os = ts(1531),
      Es = ts(12);
    let Ps = !1;
    const Os = new os.b;

    function zs() {
      const [ss, Cs] = (0, ks.useState)(Ps);
      return (0, ks.useEffect)((() => (Cs(Ps), Os.add(Cs))), []), ss
    }
    const hs = 800;

    function ps(ss) {
      return function(ss) {
        const [Cs, ts] = (0, ks.useState)((() => performance.now() >= ss));
        return (0, ks.useEffect)((() => {
          const Cs = ss - performance.now();
          if (Cs <= 0) return void ts(!0);
          const ks = window.setTimeout((() => {
            ts(!0)
          }), Cs);
          return () => {
            window.clearTimeout(ks)
          }
        }), [ss]), Cs
      }(ss + hs)
    }
    let xs = 0,
      Ds = 0;

    function qs(ss) {
      (0, ks.useEffect)((() => {
        if (ss) return Ts(xs + 1, Ds), () => {
          Ts(xs - 1, Ds)
        }
      }), [ss])
    }

    function fs(ss) {
      (0, ks.useEffect)((() => {
        if (ss) return Es.c.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Es.c.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ss])
    }

    function Hs(ss) {
      (0, ks.useEffect)((() => {
        if (ss) return Ts(xs, Ds + 1), () => {
          Ts(xs, Ds - 1)
        }
      }), [ss])
    }

    function Ts(ss, Cs) {
      xs = ss, Ds = Cs, Es.c.set({
        isUiHiddenByPostMatch: ss > 0
      });
      const ts = ss + Cs > 0;
      ts !== Ps && (Ps = ts, Os.forEach((ss => {
        ss(ts)
      })))
    }
  },
  36697: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es
    });
    var ks = ts(2347),
      os = ts(1636);
    async function Es() {
      if (null === ks.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await os.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  36706: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      e: () => Os,
      i: () => Ps
    });
    var ks = ts(1636),
      os = ts(11169);
    const Es = "Failed to load recording";

    function Ps(ss, Cs, ts) {
      var Es;
      console.error(Cs), ks.NotificationProvider.showAlertPopup({
        title: ss,
        subtitle: null !== (Es = (0, os.h)(Cs)) && void 0 !== Es ? Es : ts,
        confirmText: "OK"
      })
    }

    function Os(ss) {
      Ps(Es, ss, os.b.cantOpen.text)
    }
  },
  36684: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ds,
      e: () => xs,
      i: () => qs
    });
    var ks = ts(49),
      os = ts(2347),
      Es = ts(36691),
      Ps = ts(404);
    const Os = "Someone";
    class zs {
      constructor(ss, Cs) {
        this.found = ss, this.scope = Cs, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ss.me, this.myTeam = null === ss.me ? void 0 : ss.teams.get(ss.me), this.subject = ss.ownRecording || "me" === Cs ? ss.me : null
      }
      shows(ss) {
        const {
          me: Cs,
          myTeam: ts
        } = this, ks = "me" === this.scope;
        switch (ss.kind) {
          case "kill":
            return !ks || ss.killer === Cs || ss.victim === Cs;
          case "death":
            return !ks || ss.victim === Cs;
          case "bed":
            return !ks || ss.breaker === Cs || ss.team === ts;
          case "feed":
            return !ks || ss.actor === Cs || ss.targetId === Cs;
          case "armour":
            return !ks && !this.found.ownRecording || ss.player === Cs;
          case "upgrade":
            return !ks && !this.found.ownRecording || ss.team === ts
        }
      }
      marker(ss) {
        const {
          subject: Cs
        } = this, ts = null === Cs ? void 0 : this.myTeam;
        switch (ss.kind) {
          case "kill": {
            const ts = ss.streak > 0 ? ` \xb7 ${ss.streak} kill streak` : "",
              ks = `${ss.finalKill?"Final kill: ":""}${this.name(ss.killer)} eliminated ${this.name(ss.victim,"you")}${ts}`;
            if (ss.victim === Cs) return {
              kD: ss.kD,
              icon: "skull",
              tone: "bad",
              label: ks
            };
            const os = ss.finalKill ? "star" : ss.streak > 0 ? "fire" : "swords";
            return {
              kD: ss.kD,
              icon: os,
              tone: ss.killer === Cs ? "good" : "neutral",
              label: ks
            }
          }
          case "death":
            return {
              kD: ss.kD, icon: "skull", tone: ss.victim === Cs ? "bad" : "neutral", label: `${this.name(ss.victim)} died`
            };
          case "bed": {
            var ks;
            const os = null === ss.breaker ? null !== (ks = ss.breakerName) && void 0 !== ks ? ks : "Something" : this.name(ss.breaker),
              Es = ss.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Ps.P)(ss.team)} bed`,
              Os = ss.team === ts ? "bad" : ss.breaker === Cs && null !== Cs ? "good" : "neutral";
            return {
              kD: ss.kD,
              icon: "hammer",
              tone: Os,
              label: `${os} broke ${Es}`
            }
          }
          case "feed": {
            const Cs = null === ss.targetId ? ss.targetName : this.name(ss.targetId, "you"),
              ts = null === Cs ? "" : ` \u2192 ${Cs}`,
              ks = "" === ss.withItem ? "" : ` (${ss.withItem})`;
            return {
              kD: ss.kD,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ss.actor)}${ts}${ks}`
            }
          }
          case "armour":
            return {
              kD: ss.kD, icon: "shield", tone: ss.player === Cs ? "good" : "neutral", label: `${this.name(ss.player)} got ${ss.material} armour`
            };
          case "upgrade": {
            const Cs = ss.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Ps.P)(ss.team)} team`;
            return {
              kD: ss.kD,
              icon: "angles-up",
              tone: ss.team === ts ? "good" : "neutral",
              label: `${Cs} upgraded armour to ${ss.tier}`
            }
          }
        }
      }
      name(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ss === this.me && this.found.ownRecording ? Cs : this.found.names.get(ss) || Os
      }
    }
    var hs = ts(1531);
    const ps = new class {
      constructor(ss, Cs, ts) {
        this.scan = ss, this.replayId = Cs, this.playbackMark = ts, this.listeners = new hs.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ss, Cs) {
        var ts, ks;
        const os = ++this.opens;
        this.opening.add(os), this.crop = null;
        const Es = this.startScan(ss, os);
        try {
          await Cs()
        } catch (hs) {
          var Ps;
          throw this.opening.delete(os), null === (Ps = this.scanning.get(os)) || void 0 === Ps || Ps.abort(), this.showSettled(), hs
        }
        this.opening.delete(os);
        const Os = this.replayId(),
          zs = this.playbackMark();
        null !== Os && os > (null !== (ts = null === (ks = this.settled) || void 0 === ks ? void 0 : ks.open) && void 0 !== ts ? ts : this.shownOpen) && (this.settled = {
          open: os,
          replayId: Os,
          scan: Es,
          openedMark: zs
        }), this.showSettled()
      }
      noteCrop(ss, Cs, ts) {
        var ks;
        const os = (null === (ks = this.shown) || void 0 === ks ? void 0 : ks.replayId) === ss ? this.shown : null;
        this.crop = os && {
          fromId: ss,
          scan: os.scan,
          crops: [...os.crops, {
            start: Cs,
            end: ts
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ss) {
        const {
          crop: Cs
        } = this;
        null !== Cs && null !== ss && ss !== Cs.fromId && (this.crop = null, this.show(ss, Cs.scan, Cs.crops, null))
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
      chooseScope(ss, Cs) {
        var ts;
        (null === (ts = this.shown) || void 0 === ts ? void 0 : ts.replayId) === ss && (this.shown.scan.scope = Cs, this.changed())
      }
      subscribe(ss) {
        return this.listeners.add(ss)
      }
      startScan(ss, Cs) {
        const ts = {
            found: null,
            scope: null
          },
          ks = new AbortController;
        return this.scanning.set(Cs, ks), this.scan(ss, ks.signal).then((ss => {
          var Cs;
          ts.found = ss, (null === (Cs = this.shown) || void 0 === Cs ? void 0 : Cs.scan) === ts && this.show(this.shown.replayId, ts, this.shown.crops, this.shown.openedMark)
        }), (ss => {
          console.error(ss)
        })).finally((() => {
          this.scanning.delete(Cs)
        })), ts
      }
      showSettled() {
        const {
          settled: ss
        } = this;
        if (null !== ss && ![...this.opening].some((Cs => Cs > ss.open)) && (this.settled = null, this.replayId() === ss.replayId)) {
          for (const [Cs, ts] of this.scanning) Cs < ss.open && ts.abort();
          this.shownOpen = ss.open, this.show(ss.replayId, ss.scan, [], ss.openedMark)
        }
      }
      show(ss, Cs, ts, ks) {
        const os = Cs.found && ts.reduce(((ss, Cs) => function(ss, Cs, ts) {
          const ks = ss.moments.filter((ss => ss.kD >= Cs && ss.kD <= ts)).map((ss => ({
            ...ss,
            kD: ss.kD - Cs
          })));
          return {
            ...ss,
            moments: ks
          }
        }(ss, Cs.start, Cs.end)), Cs.found);
        this.shown = {
          replayId: ss,
          scan: Cs,
          crops: ts,
          moments: os,
          openedMark: ks
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ss => {
          ss()
        }))
      }
    }((async function(ss, Cs) {
      var ks;
      if (ss.byteLength > (null !== (ks = (0, Es.e)().maxBytes) && void 0 !== ks ? ks : 1 / 0)) return null;
      const os = ss.slice(),
        Ps = await ts.e(262).then((() => ts(44725)));
      if (Cs.aborted) return null;
      const Os = new Ps.default;
      return new Promise(((ss, ts) => {
        Cs.addEventListener("abort", (() => {
          Os.terminate(), ss(null)
        })), Os.onmessage = Cs => {
          Os.terminate(), ss(Cs.data)
        }, Os.onerror = ss => {
          Os.terminate(), ts(new Error(`Reading the replay's moments failed: ${ss.message}`))
        }, Os.postMessage(os, [os.buffer])
      }))
    }), (() => {
      var ss, Cs;
      return null !== (ss = null === (Cs = os.gameBridge.latest("replay")) || void 0 === Cs ? void 0 : Cs.id) && void 0 !== ss ? ss : null
    }), (() => {
      var ss, Cs;
      return null !== (ss = null === (Cs = os.gameBridge.latest("replayEdits")) || void 0 === Cs ? void 0 : Cs.playbackMark) && void 0 !== ss ? ss : null
    }));

    function xs(ss, Cs) {
      return ps.open(ss, (() => (0, Es.e)().open(ss, Cs)))
    }

    function Ds(ss, Cs, ts) {
      ps.noteCrop(ss, Cs, ts)
    }

    function qs(ss) {
      const [, Cs] = (0, ks.useReducer)((ss => ss + 1), 0);
      (0, ks.useEffect)((() => (Cs(), ps.subscribe(Cs))), []), (0, ks.useEffect)((() => {
        ps.noteReplayId(ss)
      }), [ss]);
      const ts = ps.momentsFor(ss),
        os = ps.openedMarkFor(ss),
        Es = ps.scopeFor(ss),
        Ps = null === ts || null === ts.me ? "all" : null !== Es && void 0 !== Es ? Es : ts.ownRecording ? "me" : "all",
        hs = (0, ks.useMemo)((() => null === ts ? [] : function(ss, Cs) {
          const ts = new zs(ss, null === ss.me ? "all" : Cs);
          return ss.moments.filter((ss => ts.shows(ss))).map((ss => ts.marker(ss)))
        }(ts, Ps)), [ts, Ps]),
        xs = (0, ks.useCallback)((Cs => {
          null !== ss && ps.chooseScope(ss, Cs)
        }), [ss]);
      return (0, ks.useMemo)((() => {
        if (null === ts || 0 === ts.moments.length) return null;
        const ss = null === ts.me ? null : ts.ownRecording ? "Me" : ts.names.get(ts.me) || Os,
          Cs = ts.ownRecording ? null : os;
        return {
          markers: hs,
          followed: ss,
          scope: Ps,
          onScopeChange: xs,
          gameMark: Cs
        }
      }), [ts, hs, xs, os, Ps])
    }
  },
  36670: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(2418),
      os = ts(5568);

    function Es() {
      const ss = (0, os.m)(),
        Cs = (0, ks.d)("replay", (ss => null !== ss));
      return ss || Cs
    }
  },
  36679: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => fs,
      d: () => Hs,
      h: () => Ts
    });
    var ks = ts(2347),
      os = ts(2380),
      Es = ts(11166),
      Ps = ts(11169),
      Os = ts(5568),
      zs = ts(36684),
      hs = ts(36697),
      ps = ts(36704),
      xs = ts(1974);
    let Ds = !1;
    const qs = new Set;

    function fs(ss) {
      return qs.has(ss)
    }
    async function Hs(ss) {
      await Xs(await (0, Es.b)(ss))
    }
    async function Ts(ss) {
      if (!Ds && Ms(ss)) {
        Ds = !0;
        try {
          if (!await (0, hs.e)() || !Ms(ss)) return;
          const ts = await (0, Es.b)(ss).catch((Cs => {
            var ts;
            Cs instanceof Error && Cs.message === Ps.b.matchNotKept.text && (qs.add(ss), (null === (ts = os.e.values.matchReplay) || void 0 === ts ? void 0 : ts.key) === ss && os.e.apply({
              matchReplay: null
            }));
            throw Cs
          }));
          if (!Ms(ss)) return;
          (0, xs.e)();
          const {
            pathname: ks,
            search: Os
          } = window.location;
          ks.startsWith("/play/") && (0, ps.e)(ks + Os);
          try {
            await Xs(ts)
          } catch (Cs) {
            throw ws() && (0, ps.e)("/"), Cs
          }
        } finally {
          Ds = !1
        }
      }
    }

    function Ms(ss) {
      var Cs;
      return (null === (Cs = os.e.values.matchReplay) || void 0 === Cs ? void 0 : Cs.key) === ss && ws() && !(0, Os.g)()
    }

    function ws() {
      const {
        websocketUrl: ss,
        replay: Cs
      } = ks.gameBridge.latest("connectedGame");
      return null !== ss && !Cs
    }
    async function Xs(ss) {
      (0, Os.j)(!0), await (0, zs.e)(ss.bytes, ss.source), ks.gameBridge.send("setReplayPlaying", !0)
    }
  },
  36505: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(5974),
      os = ts(5982);

    function Es(ss) {
      let {
        children: Cs,
        showing: ts,
        globallyUniqueKey: Es,
        alwaysMountChildren: Ps = !1,
        doGameplayStartStopOnShow: Os = !0,
        keepsMovement: zs = !1
      } = ss;
      return (0, os.e)(!0, ts, Es, zs), (0, ks.b)(Os, ts), ts || Ps ? Cs : null
    }
  },
  36715: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      e: () => zs,
      f: () => hs,
      j: () => ps,
      l: () => Hs
    });
    var ks = ts(49),
      os = ts(5037),
      Es = ts(3959),
      Ps = ts(14);
    const Os = 8,
      zs = "InGameHeaderContainer",
      hs = "TopRightElements";

    function ps(ss) {
      const [Cs] = (0, os.b)(), [ts, Es] = (0, ks.useState)(!1);
      return (0, ks.useLayoutEffect)((() => {
        if (!ss) return;
        const Cs = document.querySelector(`.${zs}`),
          ts = document.querySelector(`.${hs}`),
          ks = () => {
            const ks = ss.getBoundingClientRect(),
              os = Cs ? Cs.getBoundingClientRect().right : 0,
              Ps = ts ? ts.getBoundingClientRect().left : window.innerWidth,
              zs = ks.left < os + Os,
              hs = ks.right > Ps - Os;
            Es(zs || hs)
          };
        ks();
        const os = new ResizeObserver(ks);
        return os.observe(ss), Cs && os.observe(Cs), ts && os.observe(ts), () => {
          os.disconnect()
        }
      }), [ss, Cs]), ts
    }
    const xs = `.InGameUi .${zs}`,
      Ds = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      qs = 1e3,
      fs = {
        top: null,
        bottom: null
      };

    function Hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [os, zs] = (0, ks.useState)(fs), hs = (0, ks.useRef)(null);
      return (0, ks.useLayoutEffect)((() => {
        if (!ss) return;
        const ks = new ResizeObserver((() => {
          fs()
        }));
        ks.observe(ss), Cs && Cs !== ss && ks.observe(Cs);
        let os = [];

        function ps(ss, Cs) {
          zs((ts => ts.top === ss && ts.bottom === Cs ? ts : {
            top: ss,
            bottom: Cs
          }))
        }

        function fs() {
          var Es, Ps, zs;
          const hs = ss.getBoundingClientRect(),
            qs = Math.ceil(hs.bottom),
            fs = function() {
              const ss = Ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Cs of ss) os.includes(Cs) || ks.observe(Cs);
              for (const Cs of os) ss.includes(Cs) || ks.unobserve(Cs);
              return os = ss, ss
            }(),
            Hs = fs.filter((ss => {
              const Cs = ss.getBoundingClientRect();
              return Cs.width > 0 && Cs.height > 0 && hs.left < Cs.right + Os && hs.right > Cs.left - Os
            }));
          if (0 === Hs.length && !ts) return void ps(null, qs);
          const Ts = fs.find((ss => ss.matches(xs))),
            Ms = Math.max(null !== (Es = null === Ts || void 0 === Ts ? void 0 : Ts.getBoundingClientRect().bottom) && void 0 !== Es ? Es : 0, ...Hs.map((ss => ss.getBoundingClientRect().bottom))),
            ws = null !== (Ps = null === Cs || void 0 === Cs || null === (zs = Cs.offsetParent) || void 0 === zs ? void 0 : zs.getBoundingClientRect().top) && void 0 !== Ps ? Ps : 0;
          ps(Math.ceil(Ms + Os / 2) - Math.round(ws), qs)
        }
        hs.current = fs;
        const Hs = setInterval(fs, qs);
        fs(), window.addEventListener("resize", fs);
        const Ts = (0, Ps.l)(Es.g, fs);
        return () => {
          hs.current = null, ks.disconnect(), clearInterval(Hs), window.removeEventListener("resize", fs), Ts()
        }
      }), [ss, Cs, ts]), (0, ks.useLayoutEffect)((() => {
        var ss;
        null === (ss = hs.current) || void 0 === ss || ss.call(hs)
      }), [os.top]), os
    }
  },
  11166: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Hs,
      d: () => fs,
      h: () => qs,
      k: () => Ds
    });
    const ks = {
      reason: "matchNotKept"
    };
    const os = "replays/m/",
      Es = "A-Za-z0-9_",
      Ps = new RegExp(`^${os.replace(/\//g,"\\/")}\\d{8}\\/[${Es}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Os = ts(692),
      zs = ts(1824),
      hs = ts(100),
      ps = ts(1350),
      xs = ts(11169);

    function Ds() {
      const ss = hs.currentUrl.getSearchParam(hs.MATCH_REPLAY_PARAM);
      return null === ss ? null : (hs.currentUrl.removeSearchParam(hs.MATCH_REPLAY_PARAM), function(ss) {
        return "string" === typeof ss && Ps.test(ss)
      }(ss) ? ss : null)
    }

    function qs() {
      return hs.currentUrl.getSearchParam(hs.MATCH_REPLAY_PARAM)
    }

    function fs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qs();
      if (null === Cs) return ss;
      const ts = new URL(ss, window.location.origin);
      return ts.searchParams.set(hs.MATCH_REPLAY_PARAM, Cs), ts.pathname + ts.search + ts.hash
    }
    async function Hs(ss) {
      (0, xs.g)(xs.b.matchDownloading);
      try {
        return {
          bytes: await zs.e.getMatchReplay(await ps.userContextManager.getCurrentUserContext(), ss),
          source: {
            fileName: ss.slice(ss.lastIndexOf("/") + 1)
          }
        }
      } catch (ts) {
        const ss = ts instanceof Os.b && 435 === ts.httpCode && ("object" === typeof(Cs = ts.responseBody) && null !== Cs && Cs.reason === ks.reason) ? xs.b.matchNotKept : xs.b.matchDownloadFailed;
        throw new Error(ss.text, {
          cause: ts
        })
      } finally {
        (0, xs.f)(xs.b.matchDownloading)
      }
      var Cs
    }
  },
  36704: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      d: () => Es,
      e: () => os
    });
    let ks = "/";

    function os(ss) {
      ks = ss
    }

    function Es() {
      return ks
    }
    let Ps = !1;
    async function Os(ss, Cs) {
      if (!Ps) {
        Ps = !0;
        try {
          const [{
            reloadBloxd: ks
          }, {
            NotificationProvider: os
          }] = await Promise.all([Promise.resolve().then((() => ts(2083))), Promise.resolve().then((() => ts(1636)))]);
          if (!ss || !0 === await os.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void ks(Cs)
        } catch (ks) {
          console.error("Leaving the replay failed", ks)
        }
        Ps = !1
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);