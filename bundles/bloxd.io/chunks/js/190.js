export const id = 190;
export const ids = [190];
export const modules = {
  36563: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => xs,
      f: () => Ls,
      g: () => ls,
      k: () => Ts
    });
    var Ps = qs(60),
      as = qs(436),
      Ys = qs(3819),
      bs = qs(1785),
      gs = qs(1713),
      vs = qs(1467),
      Fs = qs(25),
      zs = qs(36568),
      Xs = qs(36571),
      ds = qs(36595);
    const os = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Bs(ss, Ms) {
      const qs = 0 === ss.kills ? null : Ms(1 === ss.kills && ss.finalKill ? "postMatch:potgFinalKill" : os[Math.min(ss.kills, os.length - 1)]);
      if (0 === ss.beds) return null !== qs && void 0 !== qs ? qs : "";
      if (null === qs) return 1 === ss.beds ? Ms("postMatch:potgBedBreak") : Ms("postMatch:potgBedBreaks", {
        count: String(ss.beds)
      });
      const Ps = 1 === ss.beds ? Ms("postMatch:potgBedBreakJoined") : Ms("postMatch:potgBedBreaks", {
        count: String(ss.beds)
      });
      return Ms("postMatch:potgKillsAndBeds", {
        kills: qs,
        beds: Ps
      })
    }
    var Os = qs(36599),
      is = qs(1777),
      Ds = qs(36604),
      ts = qs(3933),
      Gs = qs(5537),
      Zs = qs(28);
    const Us = "--below-hud",
      Qs = `.InGameUi .${Ds.g}`,
      Ws = [`${Qs} .UiRequests`, `${Qs} .${Gs.c}`, ".InGameUi .ChatInputWrapper"],
      Es = [".InGameUi .Chat"],
      cs = "data-hidden-under-hud";

    function Ss(ss, Ms) {
      (0, Ps.useLayoutEffect)((() => {
        const qs = ss.current;
        if (!Ms || null === qs) return;
        const Ps = new ResizeObserver((() => {
          bs()
        }));
        let as = [];

        function Ys(ss) {
          return ss.map((ss => document.querySelector(ss))).filter((ss => null !== ss))
        }

        function bs() {
          var ss;
          const Ms = function() {
              const ss = Ys(Ws),
                Ms = [...ss, ...Ys(Es)];
              for (const qs of Ms) as.includes(qs) || Ps.observe(qs);
              for (const qs of as) Ms.includes(qs) || Ps.unobserve(qs);
              return as = Ms, ss
            }(),
            bs = qs.offsetParent;
          if (qs.style.removeProperty(Us), qs.removeAttribute(cs), null === bs) return;
          const gs = qs.getBoundingClientRect(),
            vs = bs.getBoundingClientRect(),
            Fs = function(ss, Ms, qs) {
              const Ps = Ms.filter((Ms => Ms.height > 0 && Ms.left < ss.right && Ms.right > ss.left));
              let as = ss.top,
                Ys = !1;
              for (let bs = 0; bs <= Ps.length; bs++) {
                const Ms = as + ss.height,
                  qs = Ps.filter((ss => ss.top < Ms && ss.bottom + Ds.c > as));
                if (0 === qs.length) break;
                as = Math.max(...qs.map((ss => ss.bottom + Ds.c))), Ys = !0
              }
              return Ys ? Math.ceil(as - qs.top) : null
            }(gs, Ms.map((ss => ss.getBoundingClientRect())), vs);
          if (null === Fs) return;
          qs.style.setProperty(Us, `${Fs}px`);
          const zs = null === (ss = document.querySelector(".InGameUi .JoystickBase")) || void 0 === ss ? void 0 : ss.getBoundingClientRect(),
            Xs = vs.top + Fs;
          (void 0 !== zs && zs.height > 0 && zs.left < gs.right && zs.right > gs.left && zs.top < Xs + gs.height && zs.bottom > Xs || Fs + gs.height > .5 * vs.height + Ds.c) && qs.setAttribute(cs, "")
        }
        Ps.observe(qs);
        const gs = document.querySelector(Qs);
        null !== gs && Ps.observe(gs), bs();
        const vs = setInterval(bs, 1e3);
        window.addEventListener("resize", bs);
        const Fs = (0, Zs.o)(ts.c, bs);
        return () => {
          Ps.disconnect(), clearInterval(vs), window.removeEventListener("resize", bs), Fs(), qs.style.removeProperty(Us), qs.removeAttribute(cs)
        }
      }), [ss, Ms])
    }
    qs(2345);
    var ps = qs(1552);
    let Hs = null;
    const Ks = new Set;

    function ns(ss) {
      Hs = ss;
      for (const Ms of Ks) Ms()
    }

    function Is() {
      const ss = Ts(),
        Ms = function() {
          const [ss, Ms] = (0, Ps.useState)(Hs);
          return (0, Ps.useEffect)((() => {
            const ss = () => {
              Ms(Hs)
            };
            return Ks.add(ss), ss(), () => {
              Ks.delete(ss)
            }
          }), []), ss
        }(),
        qs = (0, Os.g)(),
        as = (0, zs.d)(),
        {
          isUiHidden: Ys
        } = (0, Fs.p)(["isUiHidden"]);
      return null === ss || Ms === ss.key || qs || as || Ys ? null : ss
    }

    function ks() {
      const {
        isTouchScreen: ss,
        openEverythingMenuName: Ms
      } = (0, Fs.p)(["isTouchScreen", "openEverythingMenuName"]);
      return !ss && null !== Ms && Ms !== as.q.SHOP
    }
    const xs = (0, Ps.memo)((function() {
      const ss = Is(),
        Ms = ks(),
        qs = null !== ss && !Ms,
        as = (0, Ps.useRef)(null);
      return Ss(as, qs), qs ? (0, ps.jsx)("div", {
        ref: as,
        className: "MatchReplayCardStandalone",
        children: (0, ps.jsx)(ls, {
          offer: ss,
          escHint: !0,
          close: () => {
            ns(ss.key)
          }
        })
      }) : null
    }));

    function Ls() {
      const ss = Is(),
        Ms = ks(),
        {
          crosshairGameView: qs
        } = (0, Fs.p)(["crosshairGameView"]);
      return null === ss || !Ms || qs ? null : (0, ps.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, ps.jsx)(ls, {
          offer: ss,
          close: () => {
            ns(ss.key)
          }
        })
      })
    }

    function Ts() {
      const ss = (0, Ys.i)("matchReplay");
      return null !== ss && (0, Xs.e)(ss.key) ? null : ss
    }

    function ls(ss) {
      let {
        offer: Ms,
        close: qs,
        escHint: Ps = !1
      } = ss;
      const {
        t: as
      } = (0, vs.H)(), Ys = (0, is.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: zs
      } = (0, Fs.p)(["isTouchScreen"]);
      return (0, ps.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== Ms.play && (0, ps.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, ps.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: as("postMatch:playOfTheGame", {
              name: Ms.play.name
            })
          }), (0, ps.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Bs(Ms.play, as)
          })]
        }), (0, ps.jsxs)(bs.d, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, Xs.g)(Ms.key).catch(ds.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [Ps && Ys && !zs && (0, ps.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, ps.jsx)(gs.c, {
            name: "play"
          }), " ", null !== Ms.play ? as("postMatch:watch") : as("postMatch:watchMatch")]
        }), void 0 !== qs && (0, ps.jsx)(bs.f, {
          className: "MatchReplayCardClose",
          onClick: qs,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  36599: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Bs,
      f: () => Os,
      g: () => vs,
      k: () => zs,
      o: () => os
    });
    var Ps = qs(60),
      as = qs(1572),
      Ys = qs(25);
    let bs = !1;
    const gs = new as.c;

    function vs() {
      const [ss, Ms] = (0, Ps.useState)(bs);
      return (0, Ps.useEffect)((() => (Ms(bs), gs.add(Ms))), []), ss
    }
    const Fs = 800;

    function zs(ss) {
      return function(ss) {
        const [Ms, qs] = (0, Ps.useState)((() => performance.now() >= ss));
        return (0, Ps.useEffect)((() => {
          const Ms = ss - performance.now();
          if (Ms <= 0) return void qs(!0);
          const Ps = window.setTimeout((() => {
            qs(!0)
          }), Ms);
          return () => {
            window.clearTimeout(Ps)
          }
        }), [ss]), Ms
      }(ss + Fs)
    }
    let Xs = 0,
      ds = 0;

    function os(ss) {
      (0, Ps.useEffect)((() => {
        if (ss) return is(Xs + 1, ds), () => {
          is(Xs - 1, ds)
        }
      }), [ss])
    }

    function Bs(ss) {
      (0, Ps.useEffect)((() => {
        if (ss) return Ys.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Ys.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ss])
    }

    function Os(ss) {
      (0, Ps.useEffect)((() => {
        if (ss) return is(Xs, ds + 1), () => {
          is(Xs, ds - 1)
        }
      }), [ss])
    }

    function is(ss, Ms) {
      Xs = ss, ds = Ms, Ys.d.set({
        isUiHiddenByPostMatch: ss > 0
      });
      const qs = ss + Ms > 0;
      qs !== bs && (bs = qs, gs.forEach((ss => {
        ss(qs)
      })))
    }
  },
  36584: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(2375),
      as = qs(1666);
    async function Ys() {
      if (null === Ps.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await as.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  36595: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      f: () => gs,
      h: () => bs
    });
    var Ps = qs(1666),
      as = qs(10933);
    const Ys = "Failed to load recording";

    function bs(ss, Ms, qs) {
      var Ys;
      console.error(Ms), Ps.NotificationProvider.showAlertPopup({
        title: ss,
        subtitle: null !== (Ys = (0, as.j)(Ms)) && void 0 !== Ys ? Ys : qs,
        confirmText: "OK"
      })
    }

    function gs(ss) {
      bs(Ys, ss, as.b.cantOpen.text)
    }
  },
  36576: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => ds,
      e: () => Xs,
      g: () => os
    });
    var Ps = qs(60),
      as = qs(2375),
      Ys = qs(36582),
      bs = qs(450);
    const gs = "Someone";
    class vs {
      constructor(ss, Ms) {
        this.found = ss, this.scope = Ms, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ss.me, this.myTeam = null === ss.me ? void 0 : ss.teams.get(ss.me), this.subject = ss.ownRecording || "me" === Ms ? ss.me : null
      }
      shows(ss) {
        const {
          me: Ms,
          myTeam: qs
        } = this, Ps = "me" === this.scope;
        switch (ss.kind) {
          case "kill":
            return !Ps || ss.killer === Ms || ss.victim === Ms;
          case "death":
            return !Ps || ss.victim === Ms;
          case "bed":
            return !Ps || ss.breaker === Ms || ss.team === qs;
          case "feed":
            return !Ps || ss.actor === Ms || ss.targetId === Ms;
          case "armour":
            return !Ps && !this.found.ownRecording || ss.player === Ms;
          case "upgrade":
            return !Ps && !this.found.ownRecording || ss.team === qs
        }
      }
      marker(ss) {
        const {
          subject: Ms
        } = this, qs = null === Ms ? void 0 : this.myTeam;
        switch (ss.kind) {
          case "kill": {
            const qs = ss.streak > 0 ? ` \xb7 ${ss.streak} kill streak` : "",
              Ps = `${ss.finalKill?"Final kill: ":""}${this.name(ss.killer)} eliminated ${this.name(ss.victim,"you")}${qs}`;
            if (ss.victim === Ms) return {
              iX: ss.iX,
              icon: "skull",
              tone: "bad",
              label: Ps
            };
            const as = ss.finalKill ? "star" : ss.streak > 0 ? "fire" : "swords";
            return {
              iX: ss.iX,
              icon: as,
              tone: ss.killer === Ms ? "good" : "neutral",
              label: Ps
            }
          }
          case "death":
            return {
              iX: ss.iX, icon: "skull", tone: ss.victim === Ms ? "bad" : "neutral", label: `${this.name(ss.victim)} died`
            };
          case "bed": {
            var Ps;
            const as = null === ss.breaker ? null !== (Ps = ss.breakerName) && void 0 !== Ps ? Ps : "Something" : this.name(ss.breaker),
              Ys = ss.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,bs.O)(ss.team)} bed`,
              gs = ss.team === qs ? "bad" : ss.breaker === Ms && null !== Ms ? "good" : "neutral";
            return {
              iX: ss.iX,
              icon: "hammer",
              tone: gs,
              label: `${as} broke ${Ys}`
            }
          }
          case "feed": {
            const Ms = null === ss.targetId ? ss.targetName : this.name(ss.targetId, "you"),
              qs = null === Ms ? "" : ` \u2192 ${Ms}`,
              Ps = "" === ss.withItem ? "" : ` (${ss.withItem})`;
            return {
              iX: ss.iX,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ss.actor)}${qs}${Ps}`
            }
          }
          case "armour":
            return {
              iX: ss.iX, icon: "shield", tone: ss.player === Ms ? "good" : "neutral", label: `${this.name(ss.player)} got ${ss.material} armour`
            };
          case "upgrade": {
            const Ms = ss.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,bs.O)(ss.team)} team`;
            return {
              iX: ss.iX,
              icon: "angles-up",
              tone: ss.team === qs ? "good" : "neutral",
              label: `${Ms} upgraded armour to ${ss.tier}`
            }
          }
        }
      }
      name(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ss === this.me && this.found.ownRecording ? Ms : this.found.names.get(ss) || gs
      }
    }
    var Fs = qs(1572);
    const zs = new class {
      constructor(ss, Ms, qs) {
        this.scan = ss, this.replayId = Ms, this.playbackMark = qs, this.listeners = new Fs.c, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ss, Ms) {
        var qs, Ps;
        const as = ++this.opens;
        this.opening.add(as), this.crop = null;
        const Ys = this.startScan(ss, as);
        try {
          await Ms()
        } catch (Fs) {
          var bs;
          throw this.opening.delete(as), null === (bs = this.scanning.get(as)) || void 0 === bs || bs.abort(), this.showSettled(), Fs
        }
        this.opening.delete(as);
        const gs = this.replayId(),
          vs = this.playbackMark();
        null !== gs && as > (null !== (qs = null === (Ps = this.settled) || void 0 === Ps ? void 0 : Ps.open) && void 0 !== qs ? qs : this.shownOpen) && (this.settled = {
          open: as,
          replayId: gs,
          scan: Ys,
          openedMark: vs
        }), this.showSettled()
      }
      noteCrop(ss, Ms, qs) {
        var Ps;
        const as = (null === (Ps = this.shown) || void 0 === Ps ? void 0 : Ps.replayId) === ss ? this.shown : null;
        this.crop = as && {
          fromId: ss,
          scan: as.scan,
          crops: [...as.crops, {
            start: Ms,
            end: qs
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ss) {
        const {
          crop: Ms
        } = this;
        null !== Ms && null !== ss && ss !== Ms.fromId && (this.crop = null, this.show(ss, Ms.scan, Ms.crops, null))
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
      chooseScope(ss, Ms) {
        var qs;
        (null === (qs = this.shown) || void 0 === qs ? void 0 : qs.replayId) === ss && (this.shown.scan.scope = Ms, this.changed())
      }
      subscribe(ss) {
        return this.listeners.add(ss)
      }
      startScan(ss, Ms) {
        const qs = {
            found: null,
            scope: null
          },
          Ps = new AbortController;
        return this.scanning.set(Ms, Ps), this.scan(ss, Ps.signal).then((ss => {
          var Ms;
          qs.found = ss, (null === (Ms = this.shown) || void 0 === Ms ? void 0 : Ms.scan) === qs && this.show(this.shown.replayId, qs, this.shown.crops, this.shown.openedMark)
        }), (ss => {
          console.error(ss)
        })).finally((() => {
          this.scanning.delete(Ms)
        })), qs
      }
      showSettled() {
        const {
          settled: ss
        } = this;
        if (null !== ss && ![...this.opening].some((Ms => Ms > ss.open)) && (this.settled = null, this.replayId() === ss.replayId)) {
          for (const [Ms, qs] of this.scanning) Ms < ss.open && qs.abort();
          this.shownOpen = ss.open, this.show(ss.replayId, ss.scan, [], ss.openedMark)
        }
      }
      show(ss, Ms, qs, Ps) {
        const as = Ms.found && qs.reduce(((ss, Ms) => function(ss, Ms, qs) {
          const Ps = ss.moments.filter((ss => ss.iX >= Ms && ss.iX <= qs)).map((ss => ({
            ...ss,
            iX: ss.iX - Ms
          })));
          return {
            ...ss,
            moments: Ps
          }
        }(ss, Ms.start, Ms.end)), Ms.found);
        this.shown = {
          replayId: ss,
          scan: Ms,
          crops: qs,
          moments: as,
          openedMark: Ps
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ss => {
          ss()
        }))
      }
    }((async function(ss, Ms) {
      var Ps;
      if (ss.byteLength > (null !== (Ps = (0, Ys.c)().maxBytes) && void 0 !== Ps ? Ps : 1 / 0)) return null;
      const as = ss.slice(),
        bs = await qs.e(262).then((() => qs(44667)));
      if (Ms.aborted) return null;
      const gs = new bs.default;
      return new Promise(((ss, qs) => {
        Ms.addEventListener("abort", (() => {
          gs.terminate(), ss(null)
        })), gs.onmessage = Ms => {
          gs.terminate(), ss(Ms.data)
        }, gs.onerror = ss => {
          gs.terminate(), qs(new Error(`Reading the replay's moments failed: ${ss.message}`))
        }, gs.postMessage(as, [as.buffer])
      }))
    }), (() => {
      var ss, Ms;
      return null !== (ss = null === (Ms = as.gameBridge.latest("replay")) || void 0 === Ms ? void 0 : Ms.id) && void 0 !== ss ? ss : null
    }), (() => {
      var ss, Ms;
      return null !== (ss = null === (Ms = as.gameBridge.latest("replayEdits")) || void 0 === Ms ? void 0 : Ms.playbackMark) && void 0 !== ss ? ss : null
    }));

    function Xs(ss, Ms) {
      return zs.open(ss, (() => (0, Ys.c)().open(ss, Ms)))
    }

    function ds(ss, Ms, qs) {
      zs.noteCrop(ss, Ms, qs)
    }

    function os(ss) {
      const [, Ms] = (0, Ps.useReducer)((ss => ss + 1), 0);
      (0, Ps.useEffect)((() => (Ms(), zs.subscribe(Ms))), []), (0, Ps.useEffect)((() => {
        zs.noteReplayId(ss)
      }), [ss]);
      const qs = zs.momentsFor(ss),
        as = zs.openedMarkFor(ss),
        Ys = zs.scopeFor(ss),
        bs = null === qs || null === qs.me ? "all" : null !== Ys && void 0 !== Ys ? Ys : qs.ownRecording ? "me" : "all",
        Fs = (0, Ps.useMemo)((() => null === qs ? [] : function(ss, Ms) {
          const qs = new vs(ss, null === ss.me ? "all" : Ms);
          return ss.moments.filter((ss => qs.shows(ss))).map((ss => qs.marker(ss)))
        }(qs, bs)), [qs, bs]),
        Xs = (0, Ps.useCallback)((Ms => {
          null !== ss && zs.chooseScope(ss, Ms)
        }), [ss]);
      return (0, Ps.useMemo)((() => {
        if (null === qs || 0 === qs.moments.length) return null;
        const ss = null === qs.me ? null : qs.ownRecording ? "Me" : qs.names.get(qs.me) || gs,
          Ms = qs.ownRecording ? null : as;
        return {
          markers: Fs,
          followed: ss,
          scope: bs,
          onScopeChange: Xs,
          gameMark: Ms
        }
      }), [qs, Fs, Xs, as, bs])
    }
  },
  36568: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(2431),
      as = qs(5506);

    function Ys() {
      const ss = (0, as.m)(),
        Ms = (0, Ps.f)("replay", (ss => null !== ss));
      return ss || Ms
    }
  },
  36571: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Bs,
      f: () => Os,
      g: () => is
    });
    var Ps = qs(2375),
      as = qs(2402),
      Ys = qs(10926),
      bs = qs(10933),
      gs = qs(5506),
      vs = qs(36576),
      Fs = qs(36584),
      zs = qs(36589),
      Xs = qs(1985);
    let ds = !1;
    const os = new Set;

    function Bs(ss) {
      return os.has(ss)
    }
    async function Os(ss) {
      await Gs(await (0, Ys.d)(ss))
    }
    async function is(ss) {
      if (!ds && Ds(ss)) {
        ds = !0;
        try {
          if (!await (0, Fs.b)() || !Ds(ss)) return;
          const qs = await (0, Ys.d)(ss).catch((Ms => {
            var qs;
            Ms instanceof Error && Ms.message === bs.b.matchNotKept.text && (os.add(ss), (null === (qs = as.d.values.matchReplay) || void 0 === qs ? void 0 : qs.key) === ss && as.d.apply({
              matchReplay: null
            }));
            throw Ms
          }));
          if (!Ds(ss)) return;
          (0, Xs.f)();
          const {
            pathname: Ps,
            search: gs
          } = window.location;
          Ps.startsWith("/play/") && (0, zs.m)(Ps + gs);
          try {
            await Gs(qs)
          } catch (Ms) {
            throw ts() && (0, zs.m)("/"), Ms
          }
        } finally {
          ds = !1
        }
      }
    }

    function Ds(ss) {
      var Ms;
      return (null === (Ms = as.d.values.matchReplay) || void 0 === Ms ? void 0 : Ms.key) === ss && ts() && !(0, gs.e)()
    }

    function ts() {
      const {
        websocketUrl: ss,
        replay: Ms
      } = Ps.gameBridge.latest("connectedGame");
      return null !== ss && !Ms
    }
    async function Gs(ss) {
      (0, gs.i)(!0), await (0, vs.e)(ss.bytes, ss.source), Ps.gameBridge.send("setReplayPlaying", !0)
    }
  },
  36418: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(5879),
      as = qs(5881);

    function Ys(ss) {
      let {
        children: Ms,
        showing: qs,
        globallyUniqueKey: Ys,
        alwaysMountChildren: bs = !1,
        doGameplayStartStopOnShow: gs = !0,
        keepsMovement: vs = !1
      } = ss;
      return (0, as.c)(!0, qs, Ys, vs), (0, Ps.d)(gs, qs), qs || bs ? Ms : null
    }
  },
  36604: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => vs,
      g: () => Fs,
      k: () => zs,
      o: () => Os
    });
    var Ps = qs(60),
      as = qs(4921),
      Ys = qs(3933),
      bs = qs(28);
    const gs = 8,
      vs = "InGameHeaderContainer",
      Fs = "TopRightElements";

    function zs(ss) {
      const [Ms] = (0, as.d)(), [qs, Ys] = (0, Ps.useState)(!1);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ms = document.querySelector(`.${vs}`),
          qs = document.querySelector(`.${Fs}`),
          Ps = () => {
            const Ps = ss.getBoundingClientRect(),
              as = Ms ? Ms.getBoundingClientRect().right : 0,
              bs = qs ? qs.getBoundingClientRect().left : window.innerWidth,
              vs = Ps.left < as + gs,
              Fs = Ps.right > bs - gs;
            Ys(vs || Fs)
          };
        Ps();
        const as = new ResizeObserver(Ps);
        return as.observe(ss), Ms && as.observe(Ms), qs && as.observe(qs), () => {
          as.disconnect()
        }
      }), [ss, Ms]), qs
    }
    const Xs = `.InGameUi .${vs}`,
      ds = [Xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      os = 1e3,
      Bs = {
        top: null,
        bottom: null
      };

    function Os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [as, vs] = (0, Ps.useState)(Bs), Fs = (0, Ps.useRef)(null);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ps = new ResizeObserver((() => {
          Bs()
        }));
        Ps.observe(ss), Ms && Ms !== ss && Ps.observe(Ms);
        let as = [];

        function zs(ss, Ms) {
          vs((qs => qs.top === ss && qs.bottom === Ms ? qs : {
            top: ss,
            bottom: Ms
          }))
        }

        function Bs() {
          var Ys, bs, vs;
          const Fs = ss.getBoundingClientRect(),
            os = Math.ceil(Fs.bottom),
            Bs = function() {
              const ss = ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Ms of ss) as.includes(Ms) || Ps.observe(Ms);
              for (const Ms of as) ss.includes(Ms) || Ps.unobserve(Ms);
              return as = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Ms = ss.getBoundingClientRect();
              return Ms.width > 0 && Ms.height > 0 && Fs.left < Ms.right + gs && Fs.right > Ms.left - gs
            }));
          if (0 === Os.length && !qs) return void zs(null, os);
          const is = Bs.find((ss => ss.matches(Xs))),
            Ds = Math.max(null !== (Ys = null === is || void 0 === is ? void 0 : is.getBoundingClientRect().bottom) && void 0 !== Ys ? Ys : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ts = null !== (bs = null === Ms || void 0 === Ms || null === (vs = Ms.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== bs ? bs : 0;
          zs(Math.ceil(Ds + gs / 2) - Math.round(ts), os)
        }
        Fs.current = Bs;
        const Os = setInterval(Bs, os);
        Bs(), window.addEventListener("resize", Bs);
        const is = (0, bs.o)(Ys.c, Bs);
        return () => {
          Fs.current = null, Ps.disconnect(), clearInterval(Os), window.removeEventListener("resize", Bs), is()
        }
      }), [ss, Ms, qs]), (0, Ps.useLayoutEffect)((() => {
        var ss;
        null === (ss = Fs.current) || void 0 === ss || ss.call(Fs)
      }), [as.top]), as
    }
  },
  10926: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Os,
      h: () => Bs,
      j: () => os,
      l: () => ds
    });
    const Ps = {
      reason: "matchNotKept"
    };
    const as = "replays/m/",
      Ys = "A-Za-z0-9_",
      bs = new RegExp(`^${as.replace(/\//g,"\\/")}\\d{8}\\/[${Ys}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var gs = qs(753),
      vs = qs(1831),
      Fs = qs(103),
      zs = qs(1377),
      Xs = qs(10933);

    function ds() {
      const ss = Fs.currentUrl.getSearchParam(Fs.MATCH_REPLAY_PARAM);
      return null === ss ? null : (Fs.currentUrl.removeSearchParam(Fs.MATCH_REPLAY_PARAM), function(ss) {
        return "string" === typeof ss && bs.test(ss)
      }(ss) ? ss : null)
    }

    function os() {
      return Fs.currentUrl.getSearchParam(Fs.MATCH_REPLAY_PARAM)
    }

    function Bs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os();
      if (null === Ms) return ss;
      const qs = new URL(ss, window.location.origin);
      return qs.searchParams.set(Fs.MATCH_REPLAY_PARAM, Ms), qs.pathname + qs.search + qs.hash
    }
    async function Os(ss) {
      (0, Xs.i)(Xs.b.matchDownloading);
      try {
        return {
          bytes: await vs.e.getMatchReplay(await zs.userContextManager.getCurrentUserContext(), ss),
          source: {
            fileName: ss.slice(ss.lastIndexOf("/") + 1)
          }
        }
      } catch (qs) {
        const ss = qs instanceof gs.b && 435 === qs.httpCode && ("object" === typeof(Ms = qs.responseBody) && null !== Ms && Ms.reason === Ps.reason) ? Xs.b.matchNotKept : Xs.b.matchDownloadFailed;
        throw new Error(ss.text, {
          cause: qs
        })
      } finally {
        (0, Xs.e)(Xs.b.matchDownloading)
      }
      var Ms
    }
  },
  36589: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      i: () => Ys,
      m: () => as
    });
    let Ps = "/";

    function as(ss) {
      Ps = ss
    }

    function Ys() {
      return Ps
    }
    let bs = !1;
    async function gs(ss, Ms) {
      if (!bs) {
        bs = !0;
        try {
          const [{
            reloadBloxd: Ps
          }, {
            NotificationProvider: as
          }] = await Promise.all([Promise.resolve().then((() => qs(2114))), Promise.resolve().then((() => qs(1666)))]);
          if (!ss || !0 === await as.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Ps(Ms)
        } catch (Ps) {
          console.error("Leaving the replay failed", Ps)
        }
        bs = !1
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);