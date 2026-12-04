export const id = 190;
export const ids = [190];
export const modules = {
  36814: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Zs,
      f: () => Cs,
      i: () => zs,
      j: () => As
    });
    var fs = xs(66),
      Bs = xs(447),
      Gs = xs(3847),
      Ys = xs(1774),
      Xs = xs(1676),
      rs = xs(1418),
      Es = xs(16),
      qs = xs(36819),
      Ns = xs(36827),
      Ks = xs(36861);
    const ws = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Ls(ss, ds) {
      const xs = 0 === ss.kills ? null : ds(1 === ss.kills && ss.finalKill ? "postMatch:potgFinalKill" : ws[Math.min(ss.kills, ws.length - 1)]);
      if (0 === ss.beds) return null !== xs && void 0 !== xs ? xs : "";
      if (null === xs) return 1 === ss.beds ? ds("postMatch:potgBedBreak") : ds("postMatch:potgBedBreaks", {
        count: String(ss.beds)
      });
      const fs = 1 === ss.beds ? ds("postMatch:potgBedBreakJoined") : ds("postMatch:potgBedBreaks", {
        count: String(ss.beds)
      });
      return ds("postMatch:potgKillsAndBeds", {
        kills: xs,
        beds: fs
      })
    }
    var Vs = xs(36869),
      Fs = xs(1765),
      is = xs(36875),
      Os = xs(3953),
      ps = xs(5552),
      us = xs(19);
    const gs = "--below-hud",
      es = `.InGameUi .${is.k}`,
      Rs = [`${es} .UiRequests`, `${es} .${ps.e}`, ".InGameUi .ChatInputWrapper"],
      Ss = [".InGameUi .Chat"],
      bs = "data-hidden-under-hud";

    function Ws(ss, ds) {
      (0, fs.useLayoutEffect)((() => {
        const xs = ss.current;
        if (!ds || null === xs) return;
        const fs = new ResizeObserver((() => {
          Ys()
        }));
        let Bs = [];

        function Gs(ss) {
          return ss.map((ss => document.querySelector(ss))).filter((ss => null !== ss))
        }

        function Ys() {
          var ss;
          const ds = function() {
              const ss = Gs(Rs),
                ds = [...ss, ...Gs(Ss)];
              for (const xs of ds) Bs.includes(xs) || fs.observe(xs);
              for (const xs of Bs) ds.includes(xs) || fs.unobserve(xs);
              return Bs = ds, ss
            }(),
            Ys = xs.offsetParent;
          if (xs.style.removeProperty(gs), xs.removeAttribute(bs), null === Ys) return;
          const Xs = xs.getBoundingClientRect(),
            rs = Ys.getBoundingClientRect(),
            Es = function(ss, ds, xs) {
              const fs = ds.filter((ds => ds.height > 0 && ds.left < ss.right && ds.right > ss.left));
              let Bs = ss.top,
                Gs = !1;
              for (let Ys = 0; Ys <= fs.length; Ys++) {
                const ds = Bs + ss.height,
                  xs = fs.filter((ss => ss.top < ds && ss.bottom + is.c > Bs));
                if (0 === xs.length) break;
                Bs = Math.max(...xs.map((ss => ss.bottom + is.c))), Gs = !0
              }
              return Gs ? Math.ceil(Bs - xs.top) : null
            }(Xs, ds.map((ss => ss.getBoundingClientRect())), rs);
          if (null === Es) return;
          xs.style.setProperty(gs, `${Es}px`);
          const qs = null === (ss = document.querySelector(".InGameUi .JoystickBase")) || void 0 === ss ? void 0 : ss.getBoundingClientRect(),
            Ns = rs.top + Es;
          (void 0 !== qs && qs.height > 0 && qs.left < Xs.right && qs.right > Xs.left && qs.top < Ns + Xs.height && qs.bottom > Ns || Es + Xs.height > .5 * rs.height + is.c) && xs.setAttribute(bs, "")
        }
        fs.observe(xs);
        const Xs = document.querySelector(es);
        null !== Xs && fs.observe(Xs), Ys();
        const rs = setInterval(Ys, 1e3);
        window.addEventListener("resize", Ys);
        const Es = (0, us.m)(Os.e, Ys);
        return () => {
          fs.disconnect(), clearInterval(rs), window.removeEventListener("resize", Ys), Es(), xs.style.removeProperty(gs), xs.removeAttribute(bs)
        }
      }), [ss, ds])
    }
    xs(2322);
    var cs = xs(1518);
    let Hs = null;
    const vs = new Set;

    function Us(ss) {
      Hs = ss;
      for (const ds of vs) ds()
    }

    function Ts() {
      const ss = As(),
        ds = function() {
          const [ss, ds] = (0, fs.useState)(Hs);
          return (0, fs.useEffect)((() => {
            const ss = () => {
              ds(Hs)
            };
            return vs.add(ss), ss(), () => {
              vs.delete(ss)
            }
          }), []), ss
        }(),
        xs = (0, Vs.m)(),
        Bs = (0, qs.e)(),
        {
          isUiHidden: Gs
        } = (0, Es.o)(["isUiHidden"]);
      return null === ss || ds === ss.key || xs || Bs || Gs ? null : ss
    }

    function ys() {
      const {
        isTouchScreen: ss,
        openEverythingMenuName: ds
      } = (0, Es.o)(["isTouchScreen", "openEverythingMenuName"]);
      return !ss && null !== ds && ds !== Bs.u.SHOP
    }
    const Zs = (0, fs.memo)((function() {
      const ss = Ts(),
        ds = ys(),
        xs = null !== ss && !ds,
        Bs = (0, fs.useRef)(null);
      return Ws(Bs, xs), xs ? (0, cs.jsx)("div", {
        ref: Bs,
        className: "MatchReplayCardStandalone",
        children: (0, cs.jsx)(zs, {
          offer: ss,
          escHint: !0,
          close: () => {
            Us(ss.key)
          }
        })
      }) : null
    }));

    function Cs() {
      const ss = Ts(),
        ds = ys(),
        {
          crosshairGameView: xs
        } = (0, Es.o)(["crosshairGameView"]);
      return null === ss || !ds || xs ? null : (0, cs.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, cs.jsx)(zs, {
          offer: ss,
          close: () => {
            Us(ss.key)
          }
        })
      })
    }

    function As() {
      const ss = (0, Gs.g)("matchReplay");
      return null !== ss && (0, Ns.c)(ss.key) ? null : ss
    }

    function zs(ss) {
      let {
        offer: ds,
        close: xs,
        escHint: fs = !1
      } = ss;
      const {
        t: Bs
      } = (0, rs.I)(), Gs = (0, Fs.f)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: qs
      } = (0, Es.o)(["isTouchScreen"]);
      return (0, cs.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== ds.play && (0, cs.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, cs.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Bs("postMatch:playOfTheGame", {
              name: ds.play.name
            })
          }), (0, cs.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Ls(ds.play, Bs)
          })]
        }), (0, cs.jsxs)(Ys.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, Ns.h)(ds.key).catch(Ks.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [fs && Gs && !qs && (0, cs.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, cs.jsx)(Xs.e, {
            name: "play"
          }), " ", null !== ds.play ? Bs("postMatch:watch") : Bs("postMatch:watchMatch")]
        }), void 0 !== xs && (0, cs.jsx)(Ys.i, {
          className: "MatchReplayCardClose",
          onClick: xs,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  36869: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ls,
      i: () => Vs,
      m: () => rs,
      n: () => qs,
      r: () => ws
    });
    var fs = xs(66),
      Bs = xs(1533),
      Gs = xs(16);
    let Ys = !1;
    const Xs = new Bs.e;

    function rs() {
      const [ss, ds] = (0, fs.useState)(Ys);
      return (0, fs.useEffect)((() => (ds(Ys), Xs.add(ds))), []), ss
    }
    const Es = 800;

    function qs(ss) {
      return function(ss) {
        const [ds, xs] = (0, fs.useState)((() => performance.now() >= ss));
        return (0, fs.useEffect)((() => {
          const ds = ss - performance.now();
          if (ds <= 0) return void xs(!0);
          const fs = window.setTimeout((() => {
            xs(!0)
          }), ds);
          return () => {
            window.clearTimeout(fs)
          }
        }), [ss]), ds
      }(ss + Es)
    }
    let Ns = 0,
      Ks = 0;

    function ws(ss) {
      (0, fs.useEffect)((() => {
        if (ss) return Fs(Ns + 1, Ks), () => {
          Fs(Ns - 1, Ks)
        }
      }), [ss])
    }

    function Ls(ss) {
      (0, fs.useEffect)((() => {
        if (ss) return Gs.c.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Gs.c.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ss])
    }

    function Vs(ss) {
      (0, fs.useEffect)((() => {
        if (ss) return Fs(Ns, Ks + 1), () => {
          Fs(Ns, Ks - 1)
        }
      }), [ss])
    }

    function Fs(ss, ds) {
      Ns = ss, Ks = ds, Gs.c.set({
        isUiHiddenByPostMatch: ss > 0
      });
      const xs = ss + ds > 0;
      xs !== Ys && (Ys = xs, Xs.forEach((ss => {
        ss(xs)
      })))
    }
  },
  36851: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(2367),
      Bs = xs(1636);
    async function Gs() {
      if (null === fs.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await Bs.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  36861: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs,
      g: () => Xs,
      k: () => Ys
    });
    var fs = xs(1636),
      Bs = xs(10999);
    const Gs = "Failed to load recording";

    function Ys(ss, ds, xs) {
      var Gs;
      console.error(ds), fs.NotificationProvider.showAlertPopup({
        title: ss,
        subtitle: null !== (Gs = (0, Bs.k)(ds)) && void 0 !== Gs ? Gs : xs,
        confirmText: "OK"
      })
    }

    function Xs(ss) {
      Ys(Gs, ss, Bs.c.cantOpen.text)
    }
  },
  36834: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      f: () => Ns,
      h: () => ws
    });
    var fs = xs(66),
      Bs = xs(2367),
      Gs = xs(36843),
      Ys = xs(456);
    const Xs = "Someone";
    class rs {
      constructor(ss, ds) {
        this.found = ss, this.scope = ds, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ss.me, this.myTeam = null === ss.me ? void 0 : ss.teams.get(ss.me), this.subject = ss.ownRecording || "me" === ds ? ss.me : null
      }
      shows(ss) {
        const {
          me: ds,
          myTeam: xs
        } = this, fs = "me" === this.scope;
        switch (ss.kind) {
          case "kill":
            return !fs || ss.killer === ds || ss.victim === ds;
          case "death":
            return !fs || ss.victim === ds;
          case "bed":
            return !fs || ss.breaker === ds || ss.team === xs;
          case "feed":
            return !fs || ss.actor === ds || ss.targetId === ds;
          case "armour":
            return !fs && !this.found.ownRecording || ss.player === ds;
          case "upgrade":
            return !fs && !this.found.ownRecording || ss.team === xs
        }
      }
      marker(ss) {
        const {
          subject: ds
        } = this, xs = null === ds ? void 0 : this.myTeam;
        switch (ss.kind) {
          case "kill": {
            const xs = ss.streak > 0 ? ` \xb7 ${ss.streak} kill streak` : "",
              fs = `${ss.finalKill?"Final kill: ":""}${this.name(ss.killer)} eliminated ${this.name(ss.victim,"you")}${xs}`;
            if (ss.victim === ds) return {
              zE: ss.zE,
              icon: "skull",
              tone: "bad",
              label: fs
            };
            const Bs = ss.finalKill ? "star" : ss.streak > 0 ? "fire" : "swords";
            return {
              zE: ss.zE,
              icon: Bs,
              tone: ss.killer === ds ? "good" : "neutral",
              label: fs
            }
          }
          case "death":
            return {
              zE: ss.zE, icon: "skull", tone: ss.victim === ds ? "bad" : "neutral", label: `${this.name(ss.victim)} died`
            };
          case "bed": {
            var fs;
            const Bs = null === ss.breaker ? null !== (fs = ss.breakerName) && void 0 !== fs ? fs : "Something" : this.name(ss.breaker),
              Gs = ss.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Ys.V)(ss.team)} bed`,
              Xs = ss.team === xs ? "bad" : ss.breaker === ds && null !== ds ? "good" : "neutral";
            return {
              zE: ss.zE,
              icon: "hammer",
              tone: Xs,
              label: `${Bs} broke ${Gs}`
            }
          }
          case "feed": {
            const ds = null === ss.targetId ? ss.targetName : this.name(ss.targetId, "you"),
              xs = null === ds ? "" : ` \u2192 ${ds}`,
              fs = "" === ss.withItem ? "" : ` (${ss.withItem})`;
            return {
              zE: ss.zE,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ss.actor)}${xs}${fs}`
            }
          }
          case "armour":
            return {
              zE: ss.zE, icon: "shield", tone: ss.player === ds ? "good" : "neutral", label: `${this.name(ss.player)} got ${ss.material} armour`
            };
          case "upgrade": {
            const ds = ss.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Ys.V)(ss.team)} team`;
            return {
              zE: ss.zE,
              icon: "angles-up",
              tone: ss.team === xs ? "good" : "neutral",
              label: `${ds} upgraded armour to ${ss.tier}`
            }
          }
        }
      }
      name(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ss === this.me && this.found.ownRecording ? ds : this.found.names.get(ss) || Xs
      }
    }
    var Es = xs(1533);
    const qs = new class {
      constructor(ss, ds, xs) {
        this.scan = ss, this.replayId = ds, this.playbackMark = xs, this.listeners = new Es.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ss, ds) {
        var xs, fs;
        const Bs = ++this.opens;
        this.opening.add(Bs), this.crop = null;
        const Gs = this.startScan(ss, Bs);
        try {
          await ds()
        } catch (Es) {
          var Ys;
          throw this.opening.delete(Bs), null === (Ys = this.scanning.get(Bs)) || void 0 === Ys || Ys.abort(), this.showSettled(), Es
        }
        this.opening.delete(Bs);
        const Xs = this.replayId(),
          rs = this.playbackMark();
        null !== Xs && Bs > (null !== (xs = null === (fs = this.settled) || void 0 === fs ? void 0 : fs.open) && void 0 !== xs ? xs : this.shownOpen) && (this.settled = {
          open: Bs,
          replayId: Xs,
          scan: Gs,
          openedMark: rs
        }), this.showSettled()
      }
      noteCrop(ss, ds, xs) {
        var fs;
        const Bs = (null === (fs = this.shown) || void 0 === fs ? void 0 : fs.replayId) === ss ? this.shown : null;
        this.crop = Bs && {
          fromId: ss,
          scan: Bs.scan,
          crops: [...Bs.crops, {
            start: ds,
            end: xs
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ss) {
        const {
          crop: ds
        } = this;
        null !== ds && null !== ss && ss !== ds.fromId && (this.crop = null, this.show(ss, ds.scan, ds.crops, null))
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
      chooseScope(ss, ds) {
        var xs;
        (null === (xs = this.shown) || void 0 === xs ? void 0 : xs.replayId) === ss && (this.shown.scan.scope = ds, this.changed())
      }
      subscribe(ss) {
        return this.listeners.add(ss)
      }
      startScan(ss, ds) {
        const xs = {
            found: null,
            scope: null
          },
          fs = new AbortController;
        return this.scanning.set(ds, fs), this.scan(ss, fs.signal).then((ss => {
          var ds;
          xs.found = ss, (null === (ds = this.shown) || void 0 === ds ? void 0 : ds.scan) === xs && this.show(this.shown.replayId, xs, this.shown.crops, this.shown.openedMark)
        }), (ss => {
          console.error(ss)
        })).finally((() => {
          this.scanning.delete(ds)
        })), xs
      }
      showSettled() {
        const {
          settled: ss
        } = this;
        if (null !== ss && ![...this.opening].some((ds => ds > ss.open)) && (this.settled = null, this.replayId() === ss.replayId)) {
          for (const [ds, xs] of this.scanning) ds < ss.open && xs.abort();
          this.shownOpen = ss.open, this.show(ss.replayId, ss.scan, [], ss.openedMark)
        }
      }
      show(ss, ds, xs, fs) {
        const Bs = ds.found && xs.reduce(((ss, ds) => function(ss, ds, xs) {
          const fs = ss.moments.filter((ss => ss.zE >= ds && ss.zE <= xs)).map((ss => ({
            ...ss,
            zE: ss.zE - ds
          })));
          return {
            ...ss,
            moments: fs
          }
        }(ss, ds.start, ds.end)), ds.found);
        this.shown = {
          replayId: ss,
          scan: ds,
          crops: xs,
          moments: Bs,
          openedMark: fs
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ss => {
          ss()
        }))
      }
    }((async function(ss, ds) {
      var fs;
      if (ss.byteLength > (null !== (fs = (0, Gs.e)().maxBytes) && void 0 !== fs ? fs : 1 / 0)) return null;
      const Bs = ss.slice(),
        Ys = await xs.e(262).then((() => xs(44931)));
      if (ds.aborted) return null;
      const Xs = new Ys.default;
      return new Promise(((ss, xs) => {
        ds.addEventListener("abort", (() => {
          Xs.terminate(), ss(null)
        })), Xs.onmessage = ds => {
          Xs.terminate(), ss(ds.data)
        }, Xs.onerror = ss => {
          Xs.terminate(), xs(new Error(`Reading the replay's moments failed: ${ss.message}`))
        }, Xs.postMessage(Bs, [Bs.buffer])
      }))
    }), (() => {
      var ss, ds;
      return null !== (ss = null === (ds = Bs.gameBridge.latest("replay")) || void 0 === ds ? void 0 : ds.id) && void 0 !== ss ? ss : null
    }), (() => {
      var ss, ds;
      return null !== (ss = null === (ds = Bs.gameBridge.latest("replayEdits")) || void 0 === ds ? void 0 : ds.playbackMark) && void 0 !== ss ? ss : null
    }));

    function Ns(ss, ds) {
      return qs.open(ss, (() => (0, Gs.e)().open(ss, ds)))
    }

    function Ks(ss, ds, xs) {
      qs.noteCrop(ss, ds, xs)
    }

    function ws(ss) {
      const [, ds] = (0, fs.useReducer)((ss => ss + 1), 0);
      (0, fs.useEffect)((() => (ds(), qs.subscribe(ds))), []), (0, fs.useEffect)((() => {
        qs.noteReplayId(ss)
      }), [ss]);
      const xs = qs.momentsFor(ss),
        Bs = qs.openedMarkFor(ss),
        Gs = qs.scopeFor(ss),
        Ys = null === xs || null === xs.me ? "all" : null !== Gs && void 0 !== Gs ? Gs : xs.ownRecording ? "me" : "all",
        Es = (0, fs.useMemo)((() => null === xs ? [] : function(ss, ds) {
          const xs = new rs(ss, null === ss.me ? "all" : ds);
          return ss.moments.filter((ss => xs.shows(ss))).map((ss => xs.marker(ss)))
        }(xs, Ys)), [xs, Ys]),
        Ns = (0, fs.useCallback)((ds => {
          null !== ss && qs.chooseScope(ss, ds)
        }), [ss]);
      return (0, fs.useMemo)((() => {
        if (null === xs || 0 === xs.moments.length) return null;
        const ss = null === xs.me ? null : xs.ownRecording ? "Me" : xs.names.get(xs.me) || Xs,
          ds = xs.ownRecording ? null : Bs;
        return {
          markers: Es,
          followed: ss,
          scope: Ys,
          onScopeChange: Ns,
          gameMark: ds
        }
      }), [xs, Es, Ns, Bs, Ys])
    }
  },
  36819: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(2421),
      Bs = xs(5516);

    function Gs() {
      const ss = (0, Bs.l)(),
        ds = (0, fs.h)("replay", (ss => null !== ss));
      return ss || ds
    }
  },
  36827: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ls,
      d: () => Vs,
      h: () => Fs
    });
    var fs = xs(2367),
      Bs = xs(2396),
      Gs = xs(10994),
      Ys = xs(10999),
      Xs = xs(5516),
      rs = xs(36834),
      Es = xs(36851),
      qs = xs(36859),
      Ns = xs(1956);
    let Ks = !1;
    const ws = new Set;

    function Ls(ss) {
      return ws.has(ss)
    }
    async function Vs(ss) {
      await ps(await (0, Gs.e)(ss))
    }
    async function Fs(ss) {
      if (!Ks && is(ss)) {
        Ks = !0;
        try {
          if (!await (0, Es.d)() || !is(ss)) return;
          const xs = await (0, Gs.e)(ss).catch((ds => {
            var xs;
            ds instanceof Error && ds.message === Ys.c.matchNotKept.text && (ws.add(ss), (null === (xs = Bs.c.values.matchReplay) || void 0 === xs ? void 0 : xs.key) === ss && Bs.c.apply({
              matchReplay: null
            }));
            throw ds
          }));
          if (!is(ss)) return;
          (0, Ns.f)();
          const {
            pathname: fs,
            search: Xs
          } = window.location;
          fs.startsWith("/play/") && (0, qs.h)(fs + Xs);
          try {
            await ps(xs)
          } catch (ds) {
            throw Os() && (0, qs.h)("/"), ds
          }
        } finally {
          Ks = !1
        }
      }
    }

    function is(ss) {
      var ds;
      return (null === (ds = Bs.c.values.matchReplay) || void 0 === ds ? void 0 : ds.key) === ss && Os() && !(0, Xs.f)()
    }

    function Os() {
      const {
        websocketUrl: ss,
        replay: ds
      } = fs.gameBridge.latest("connectedGame");
      return null !== ss && !ds
    }
    async function ps(ss) {
      (0, Xs.h)(!0), await (0, rs.f)(ss.bytes, ss.source), fs.gameBridge.send("setReplayPlaying", !0)
    }
  },
  36659: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(5946),
      Bs = xs(5948);

    function Gs(ss) {
      let {
        children: ds,
        showing: xs,
        globallyUniqueKey: Gs,
        alwaysMountChildren: Ys = !1,
        doGameplayStartStopOnShow: Xs = !0,
        keepsMovement: rs = !1
      } = ss;
      return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
    }
  },
  36875: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      g: () => rs,
      k: () => Es,
      o: () => qs,
      s: () => Ls
    });
    var fs = xs(66),
      Bs = xs(4986),
      Gs = xs(3953),
      Ys = xs(19);
    const Xs = 8,
      rs = "InGameHeaderContainer",
      Es = "TopRightElements";

    function qs(ss) {
      const [ds] = (0, Bs.b)(), [xs, Gs] = (0, fs.useState)(!1);
      return (0, fs.useLayoutEffect)((() => {
        if (!ss) return;
        const ds = document.querySelector(`.${rs}`),
          xs = document.querySelector(`.${Es}`),
          fs = () => {
            const fs = ss.getBoundingClientRect(),
              Bs = ds ? ds.getBoundingClientRect().right : 0,
              Ys = xs ? xs.getBoundingClientRect().left : window.innerWidth,
              rs = fs.left < Bs + Xs,
              Es = fs.right > Ys - Xs;
            Gs(rs || Es)
          };
        fs();
        const Bs = new ResizeObserver(fs);
        return Bs.observe(ss), ds && Bs.observe(ds), xs && Bs.observe(xs), () => {
          Bs.disconnect()
        }
      }), [ss, ds]), xs
    }
    const Ns = `.InGameUi .${rs}`,
      Ks = [Ns, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ws = 1e3;

    function Ls(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [Bs, rs] = (0, fs.useState)(null);
      return (0, fs.useLayoutEffect)((() => {
        if (!ss) return;
        const fs = new ResizeObserver((() => {
          Es()
        }));
        fs.observe(ss), ds && ds !== ss && fs.observe(ds);
        let Bs = [];

        function Es() {
          var Gs, Ys, Es;
          const qs = ss.getBoundingClientRect(),
            ws = function() {
              const ss = Ks.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const ds of ss) Bs.includes(ds) || fs.observe(ds);
              for (const ds of Bs) ss.includes(ds) || fs.unobserve(ds);
              return Bs = ss, ss
            }(),
            Ls = ws.filter((ss => {
              const ds = ss.getBoundingClientRect();
              return ds.width > 0 && ds.height > 0 && qs.left < ds.right + Xs && qs.right > ds.left - Xs
            }));
          if (0 === Ls.length && !xs) return void rs(null);
          const Vs = ws.find((ss => ss.matches(Ns))),
            Fs = Math.max(null !== (Gs = null === Vs || void 0 === Vs ? void 0 : Vs.getBoundingClientRect().bottom) && void 0 !== Gs ? Gs : 0, ...Ls.map((ss => ss.getBoundingClientRect().bottom))),
            is = null !== (Ys = null === ds || void 0 === ds || null === (Es = ds.offsetParent) || void 0 === Es ? void 0 : Es.getBoundingClientRect().top) && void 0 !== Ys ? Ys : 0;
          rs(Math.ceil(Fs + Xs / 2) - Math.round(is))
        }
        const qs = setInterval(Es, ws);
        Es(), window.addEventListener("resize", Es);
        const Ls = (0, Ys.m)(Gs.e, Es);
        return () => {
          fs.disconnect(), clearInterval(qs), window.removeEventListener("resize", Es), Ls()
        }
      }), [ss, ds, xs]), Bs
    }
  },
  10994: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Vs,
      g: () => Ls,
      j: () => ws,
      k: () => Ks
    });
    const fs = {
      reason: "matchNotKept"
    };
    const Bs = "replays/m/",
      Gs = "A-Za-z0-9_",
      Ys = new RegExp(`^${Bs.replace(/\//g,"\\/")}\\d{8}\\/[${Gs}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Xs = xs(724),
      rs = xs(1831),
      Es = xs(131),
      qs = xs(1339),
      Ns = xs(10999);

    function Ks() {
      const ss = Es.currentUrl.getSearchParam(Es.MATCH_REPLAY_PARAM);
      return null === ss ? null : (Es.currentUrl.removeSearchParam(Es.MATCH_REPLAY_PARAM), function(ss) {
        return "string" === typeof ss && Ys.test(ss)
      }(ss) ? ss : null)
    }

    function ws() {
      return Es.currentUrl.getSearchParam(Es.MATCH_REPLAY_PARAM)
    }

    function Ls(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws();
      if (null === ds) return ss;
      const xs = new URL(ss, window.location.origin);
      return xs.searchParams.set(Es.MATCH_REPLAY_PARAM, ds), xs.pathname + xs.search + xs.hash
    }
    async function Vs(ss) {
      (0, Ns.h)(Ns.c.matchDownloading);
      try {
        return {
          bytes: await rs.b.getMatchReplay(await qs.userContextManager.getCurrentUserContext(), ss),
          source: {
            fileName: ss.slice(ss.lastIndexOf("/") + 1)
          }
        }
      } catch (xs) {
        const ss = xs instanceof Xs.e && 435 === xs.httpCode && ("object" === typeof(ds = xs.responseBody) && null !== ds && ds.reason === fs.reason) ? Ns.c.matchNotKept : Ns.c.matchDownloadFailed;
        throw new Error(ss.text, {
          cause: xs
        })
      } finally {
        (0, Ns.e)(Ns.c.matchDownloading)
      }
      var ds
    }
  },
  36859: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      e: () => Gs,
      h: () => Bs
    });
    let fs = "/";

    function Bs(ss) {
      fs = ss
    }

    function Gs() {
      return fs
    }
    let Ys = !1;
    async function Xs(ss, ds) {
      if (!Ys) {
        Ys = !0;
        try {
          const [{
            reloadBloxd: fs
          }, {
            NotificationProvider: Bs
          }] = await Promise.all([Promise.resolve().then((() => xs(2102))), Promise.resolve().then((() => xs(1636)))]);
          if (!ss || !0 === await Bs.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void fs(ds)
        } catch (fs) {
          console.error("Leaving the replay failed", fs)
        }
        Ys = !1
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);