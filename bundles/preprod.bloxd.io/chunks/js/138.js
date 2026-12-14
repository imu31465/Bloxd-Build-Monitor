export const id = 138;
export const ids = [138];
export const modules = {
  38531: (pp, op, gp) => {
    gp.d(op, {
      e: () => Wp,
      g: () => cp,
      j: () => wp,
      l: () => Gp
    });
    var Zp = gp(64),
      Tp = gp(432),
      zp = gp(4239),
      Op = gp(1607),
      Dp = gp(1954),
      ap = gp(1875),
      Bp = gp(1521),
      Ip = gp(18),
      lp = gp(1415),
      bp = gp(38536),
      jp = gp(38543),
      qp = gp(38577);
    const Cp = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function ip(pp, op) {
      const gp = 0 === pp.kills ? null : op(1 === pp.kills && pp.finalKill ? "postMatch:potgFinalKill" : Cp[Math.min(pp.kills, Cp.length - 1)]);
      if (0 === pp.beds) return null !== gp && void 0 !== gp ? gp : "";
      if (null === gp) return 1 === pp.beds ? op("postMatch:potgBedBreak") : op("postMatch:potgBedBreaks", {
        count: String(pp.beds)
      });
      const Zp = 1 === pp.beds ? op("postMatch:potgBedBreakJoined") : op("postMatch:potgBedBreaks", {
        count: String(pp.beds)
      });
      return op("postMatch:potgKillsAndBeds", {
        kills: gp,
        beds: Zp
      })
    }
    var Up = gp(38586),
      rp = gp(1946),
      dp = gp(38592),
      Vp = gp(4344),
      vp = gp(6386),
      Sp = gp(20);
    const Rp = "--below-hud",
      Fp = `.InGameUi .${dp.q}`,
      Ap = [`${Fp} .UiRequests`, `${Fp} .${vp.b}`, `body > .${vp.d}`, ".InGameUi .ChatInputWrapper"],
      yp = [".InGameUi .Chat"],
      sp = "data-hidden-under-hud";

    function Jp(pp, op) {
      (0, Zp.useLayoutEffect)((() => {
        const gp = pp.current;
        if (!op || null === gp) return;
        const Zp = new ResizeObserver((() => {
          Op()
        }));
        let Tp = [];

        function zp(pp) {
          return pp.map((pp => document.querySelector(pp))).filter((pp => null !== pp))
        }

        function Op() {
          var pp;
          const op = function() {
              const pp = zp(Ap),
                op = [...pp, ...zp(yp)];
              for (const gp of op) Tp.includes(gp) || Zp.observe(gp);
              for (const gp of Tp) op.includes(gp) || Zp.unobserve(gp);
              return Tp = op, pp
            }(),
            Op = gp.offsetParent;
          if (gp.style.removeProperty(Rp), gp.removeAttribute(sp), null === Op) return;
          const Dp = gp.getBoundingClientRect(),
            ap = Op.getBoundingClientRect(),
            Bp = function(pp, op, gp) {
              const Zp = op.filter((op => op.height > 0 && op.left < pp.right && op.right > pp.left));
              let Tp = pp.top,
                zp = !1;
              for (let Op = 0; Op <= Zp.length; Op++) {
                const op = Tp + pp.height,
                  gp = Zp.filter((pp => pp.top < op && pp.bottom + dp.n > Tp));
                if (0 === gp.length) break;
                Tp = Math.max(...gp.map((pp => pp.bottom + dp.n))), zp = !0
              }
              return zp ? Math.ceil(Tp - gp.top) : null
            }(Dp, op.map((pp => pp.getBoundingClientRect())), ap);
          if (null === Bp) return;
          gp.style.setProperty(Rp, `${Bp}px`);
          const Ip = null === (pp = document.querySelector(".InGameUi .JoystickBase")) || void 0 === pp ? void 0 : pp.getBoundingClientRect(),
            lp = ap.top + Bp;
          (void 0 !== Ip && Ip.height > 0 && Ip.left < Dp.right && Ip.right > Dp.left && Ip.top < lp + Dp.height && Ip.bottom > lp || Bp + Dp.height > .5 * ap.height + dp.n) && gp.setAttribute(sp, "")
        }
        Zp.observe(gp);
        for (const pp of document.querySelectorAll(`${Fp}, ${Fp} .${dp.u}`)) Zp.observe(pp);
        Op();
        const Dp = setInterval(Op, 1e3);
        window.addEventListener("resize", Op);
        const ap = (0, Sp.f)(Vp.f, Op);
        return () => {
          Zp.disconnect(), clearInterval(Dp), window.removeEventListener("resize", Op), ap(), gp.style.removeProperty(Rp), gp.removeAttribute(sp)
        }
      }), [pp, op])
    }
    gp(2564);
    var Lp = gp(1620);
    let kp = null;
    const Mp = new Set;

    function np(pp) {
      kp = pp;
      for (const op of Mp) op()
    }

    function Xp() {
      const pp = Gp(),
        op = function() {
          const [pp, op] = (0, Zp.useState)(kp);
          return (0, Zp.useEffect)((() => {
            const pp = () => {
              op(kp)
            };
            return Mp.add(pp), pp(), () => {
              Mp.delete(pp)
            }
          }), []), pp
        }(),
        gp = (0, Up.i)(),
        Tp = (0, bp.c)(),
        {
          isUiHidden: zp
        } = (0, Ip.m)(["isUiHidden"]);
      return null === pp || op === pp.key || gp || Tp || zp ? null : pp
    }

    function mp() {
      const {
        isTouchScreen: pp,
        menuStack: op
      } = (0, Ip.m)(["isTouchScreen", "menuStack"]);
      return !pp && (0, lp.j)(op) && !(0, lp.m)(op, Tp.t.SHOP) && !(0, lp.m)(op, Tp.t.WORLD_CODE)
    }
    const Wp = (0, Zp.memo)((function() {
      const pp = Xp(),
        op = mp(),
        gp = null !== pp && !op,
        Tp = (0, Zp.useRef)(null);
      return Jp(Tp, gp), gp ? (0, Lp.jsx)("div", {
        ref: Tp,
        className: "MatchReplayCardStandalone",
        children: (0, Lp.jsx)(wp, {
          offer: pp,
          escHint: !0,
          close: () => {
            np(pp.key)
          }
        })
      }) : null
    }));

    function cp() {
      const pp = Xp(),
        op = mp(),
        {
          crosshairGameView: gp
        } = (0, Ip.m)(["crosshairGameView"]);
      return null === pp || !op || gp ? null : (0, Lp.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Lp.jsx)(wp, {
          offer: pp,
          close: () => {
            np(pp.key)
          }
        })
      })
    }

    function Gp() {
      const pp = (0, zp.h)("matchReplay");
      return null !== pp && (0, jp.c)(pp.key) ? null : pp
    }

    function wp(pp) {
      let {
        offer: op,
        close: gp,
        escHint: Zp = !1
      } = pp;
      const {
        t: Tp
      } = (0, Bp.D)(), zp = (0, rp.h)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: lp
      } = (0, Ip.m)(["isTouchScreen"]);
      return (0, Lp.jsxs)(Op.b, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== op.play && (0, Lp.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Lp.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Tp("postMatch:playOfTheGame", {
              name: op.play.name
            })
          }), (0, Lp.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: ip(op.play, Tp)
          })]
        }), (0, Lp.jsxs)(Dp.f, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var pp, gp;
            (0, jp.i)(op.key, null !== (pp = null === (gp = op.play) || void 0 === gp ? void 0 : gp.playerEntityId) && void 0 !== pp ? pp : null).catch(qp.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [Zp && zp && !lp && (0, Lp.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, Lp.jsx)(ap.e, {
            name: "play"
          }), " ", null !== op.play ? Tp("postMatch:watch") : Tp("postMatch:watchMatch")]
        }), void 0 !== gp && (0, Lp.jsx)(Dp.i, {
          className: "MatchReplayCardClose",
          onClick: gp,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38586: (pp, op, gp) => {
    gp.d(op, {
      d: () => qp,
      g: () => Cp,
      i: () => ap,
      j: () => Ip,
      l: () => jp
    });
    var Zp = gp(64),
      Tp = gp(1670),
      zp = gp(18);
    let Op = !1;
    const Dp = new Tp.b;

    function ap() {
      const [pp, op] = (0, Zp.useState)(Op);
      return (0, Zp.useEffect)((() => (op(Op), Dp.add(op))), []), pp
    }
    const Bp = 800;

    function Ip(pp) {
      return function(pp) {
        const [op, gp] = (0, Zp.useState)((() => performance.now() >= pp));
        return (0, Zp.useEffect)((() => {
          const op = pp - performance.now();
          if (op <= 0) return void gp(!0);
          const Zp = window.setTimeout((() => {
            gp(!0)
          }), op);
          return () => {
            window.clearTimeout(Zp)
          }
        }), [pp]), op
      }(pp + Bp)
    }
    let lp = 0,
      bp = 0;

    function jp(pp) {
      (0, Zp.useEffect)((() => {
        if (pp) return ip(lp + 1, bp), () => {
          ip(lp - 1, bp)
        }
      }), [pp])
    }

    function qp(pp) {
      (0, Zp.useEffect)((() => {
        if (pp) return zp.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          zp.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [pp])
    }

    function Cp(pp) {
      (0, Zp.useEffect)((() => {
        if (pp) return ip(lp, bp + 1), () => {
          ip(lp, bp - 1)
        }
      }), [pp])
    }

    function ip(pp, op) {
      lp = pp, bp = op, zp.b.set({
        isUiHiddenByPostMatch: pp > 0
      });
      const gp = pp + op > 0;
      gp !== Op && (Op = gp, Dp.forEach((pp => {
        pp(gp)
      })))
    }
  },
  38558: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp
    });
    var Zp = gp(38565);

    function Tp() {
      return (0, Zp.e)("Leave current game and play recording?")
    }
  },
  38577: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      f: () => Dp,
      i: () => Op
    });
    var Zp = gp(1840),
      Tp = gp(11990);
    const zp = "Failed to load recording";

    function Op(pp, op, gp) {
      var zp;
      console.error(op), Zp.NotificationProvider.showAlertPopup({
        title: pp,
        subtitle: null !== (zp = (0, Tp.k)(op)) && void 0 !== zp ? zp : gp,
        confirmText: "OK"
      })
    }

    function Dp(pp) {
      Op(zp, pp, Tp.c.cantOpen.text)
    }
  },
  38547: (pp, op, gp) => {
    gp.d(op, {
      c: () => bp,
      e: () => lp,
      g: () => jp
    });
    var Zp = gp(64),
      Tp = gp(2611),
      zp = gp(38556),
      Op = gp(441);
    const Dp = "Someone";
    class ap {
      constructor(pp, op) {
        this.found = pp, this.scope = op, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = pp.me, this.myTeam = null === pp.me ? void 0 : pp.teams.get(pp.me), this.subject = pp.ownRecording || "me" === op ? pp.me : null
      }
      shows(pp) {
        const {
          me: op,
          myTeam: gp
        } = this, Zp = "me" === this.scope;
        switch (pp.kind) {
          case "kill":
            return !Zp || pp.killer === op || pp.victim === op;
          case "death":
            return !Zp || pp.victim === op;
          case "bed":
            return !Zp || pp.breaker === op || pp.team === gp;
          case "feed":
            return !Zp || pp.actor === op || pp.targetId === op;
          case "armour":
            return !Zp && !this.found.ownRecording || pp.player === op;
          case "upgrade":
            return !Zp && !this.found.ownRecording || pp.team === gp
        }
      }
      marker(pp) {
        const {
          subject: op
        } = this, gp = null === op ? void 0 : this.myTeam;
        switch (pp.kind) {
          case "kill": {
            const gp = pp.streak > 0 ? ` \xb7 ${pp.streak} kill streak` : "",
              Zp = `${pp.finalKill?"Final kill: ":""}${this.name(pp.killer)} eliminated ${this.name(pp.victim,"you")}${gp}`;
            if (pp.victim === op) return {
              Ll: pp.Ll,
              icon: "skull",
              tone: "bad",
              label: Zp
            };
            const Tp = pp.finalKill ? "star" : pp.streak > 0 ? "fire" : "swords";
            return {
              Ll: pp.Ll,
              icon: Tp,
              tone: pp.killer === op ? "good" : "neutral",
              label: Zp
            }
          }
          case "death":
            return {
              Ll: pp.Ll, icon: "skull", tone: pp.victim === op ? "bad" : "neutral", label: `${this.name(pp.victim)} died`
            };
          case "bed": {
            var Zp;
            const Tp = null === pp.breaker ? null !== (Zp = pp.breakerName) && void 0 !== Zp ? Zp : "Something" : this.name(pp.breaker),
              zp = pp.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Op.L)(pp.team)} bed`,
              Dp = pp.team === gp ? "bad" : pp.breaker === op && null !== op ? "good" : "neutral";
            return {
              Ll: pp.Ll,
              icon: "hammer",
              tone: Dp,
              label: `${Tp} broke ${zp}`
            }
          }
          case "feed": {
            const op = null === pp.targetId ? pp.targetName : this.name(pp.targetId, "you"),
              gp = null === op ? "" : ` \u2192 ${op}`,
              Zp = "" === pp.withItem ? "" : ` (${pp.withItem})`;
            return {
              Ll: pp.Ll,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(pp.actor)}${gp}${Zp}`
            }
          }
          case "armour":
            return {
              Ll: pp.Ll, icon: "shield", tone: pp.player === op ? "good" : "neutral", label: `${this.name(pp.player)} got ${pp.material} armour`
            };
          case "upgrade": {
            const op = pp.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Op.L)(pp.team)} team`;
            return {
              Ll: pp.Ll,
              icon: "angles-up",
              tone: pp.team === gp ? "good" : "neutral",
              label: `${op} upgraded armour to ${pp.tier}`
            }
          }
        }
      }
      name(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return pp === this.me && this.found.ownRecording ? op : this.found.names.get(pp) || Dp
      }
    }
    var Bp = gp(1670);
    const Ip = new class {
      constructor(pp, op, gp) {
        this.scan = pp, this.replayId = op, this.playbackMark = gp, this.listeners = new Bp.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(pp, op) {
        var gp, Zp;
        const Tp = ++this.opens;
        this.opening.add(Tp), this.crop = null;
        const zp = this.startScan(pp, Tp);
        try {
          await op()
        } catch (Bp) {
          var Op;
          throw this.opening.delete(Tp), null === (Op = this.scanning.get(Tp)) || void 0 === Op || Op.abort(), this.showSettled(), Bp
        }
        this.opening.delete(Tp);
        const Dp = this.replayId(),
          ap = this.playbackMark();
        null !== Dp && Tp > (null !== (gp = null === (Zp = this.settled) || void 0 === Zp ? void 0 : Zp.open) && void 0 !== gp ? gp : this.shownOpen) && (this.settled = {
          open: Tp,
          replayId: Dp,
          scan: zp,
          openedMark: ap
        }), this.showSettled()
      }
      noteCrop(pp, op, gp) {
        var Zp;
        const Tp = (null === (Zp = this.shown) || void 0 === Zp ? void 0 : Zp.replayId) === pp ? this.shown : null;
        this.crop = Tp && {
          fromId: pp,
          scan: Tp.scan,
          crops: [...Tp.crops, {
            start: op,
            end: gp
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(pp) {
        const {
          crop: op
        } = this;
        null !== op && null !== pp && pp !== op.fromId && (this.crop = null, this.show(pp, op.scan, op.crops, null))
      }
      momentsFor(pp) {
        return null !== this.shown && this.shown.replayId === pp ? this.shown.moments : null
      }
      scopeFor(pp) {
        return null !== this.shown && this.shown.replayId === pp ? this.shown.scan.scope : null
      }
      openedMarkFor(pp) {
        return null !== this.shown && this.shown.replayId === pp ? this.shown.openedMark : null
      }
      chooseScope(pp, op) {
        var gp;
        (null === (gp = this.shown) || void 0 === gp ? void 0 : gp.replayId) === pp && (this.shown.scan.scope = op, this.changed())
      }
      subscribe(pp) {
        return this.listeners.add(pp)
      }
      startScan(pp, op) {
        const gp = {
            found: null,
            scope: null
          },
          Zp = new AbortController;
        return this.scanning.set(op, Zp), this.scan(pp, Zp.signal).then((pp => {
          var op;
          gp.found = pp, (null === (op = this.shown) || void 0 === op ? void 0 : op.scan) === gp && this.show(this.shown.replayId, gp, this.shown.crops, this.shown.openedMark)
        }), (pp => {
          console.error(pp)
        })).finally((() => {
          this.scanning.delete(op)
        })), gp
      }
      showSettled() {
        const {
          settled: pp
        } = this;
        if (null !== pp && ![...this.opening].some((op => op > pp.open)) && (this.settled = null, this.replayId() === pp.replayId)) {
          for (const [op, gp] of this.scanning) op < pp.open && gp.abort();
          this.shownOpen = pp.open, this.show(pp.replayId, pp.scan, [], pp.openedMark)
        }
      }
      show(pp, op, gp, Zp) {
        const Tp = op.found && gp.reduce(((pp, op) => function(pp, op, gp) {
          const Zp = pp.moments.filter((pp => pp.Ll >= op && pp.Ll <= gp)).map((pp => ({
            ...pp,
            Ll: pp.Ll - op
          })));
          return {
            ...pp,
            moments: Zp
          }
        }(pp, op.start, op.end)), op.found);
        this.shown = {
          replayId: pp,
          scan: op,
          crops: gp,
          moments: Tp,
          openedMark: Zp
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((pp => {
          pp()
        }))
      }
    }((async function(pp, op) {
      var Zp;
      if (pp.byteLength > (null !== (Zp = (0, zp.d)().maxBytes) && void 0 !== Zp ? Zp : 1 / 0)) return null;
      const Tp = pp.slice(),
        Op = await gp.e(289).then((() => gp(44581)));
      if (op.aborted) return null;
      const Dp = new Op.default;
      return new Promise(((pp, gp) => {
        op.addEventListener("abort", (() => {
          Dp.terminate(), pp(null)
        })), Dp.onmessage = op => {
          Dp.terminate(), pp(op.data)
        }, Dp.onerror = pp => {
          Dp.terminate(), gp(new Error(`Reading the replay's moments failed: ${pp.message}`))
        }, Dp.postMessage(Tp, [Tp.buffer])
      }))
    }), (() => {
      var pp, op;
      return null !== (pp = null === (op = Tp.gameBridge.latest("replay")) || void 0 === op ? void 0 : op.id) && void 0 !== pp ? pp : null
    }), (() => {
      var pp, op;
      return null !== (pp = null === (op = Tp.gameBridge.latest("replayEdits")) || void 0 === op ? void 0 : op.playbackMark) && void 0 !== pp ? pp : null
    }));

    function lp(pp, op) {
      return Ip.open(pp, (() => (0, zp.d)().open(pp, op)))
    }

    function bp(pp, op, gp) {
      Ip.noteCrop(pp, op, gp)
    }

    function jp(pp) {
      const [, op] = (0, Zp.useReducer)((pp => pp + 1), 0);
      (0, Zp.useEffect)((() => (op(), Ip.subscribe(op))), []), (0, Zp.useEffect)((() => {
        Ip.noteReplayId(pp)
      }), [pp]);
      const gp = Ip.momentsFor(pp),
        Tp = Ip.openedMarkFor(pp),
        zp = Ip.scopeFor(pp),
        Op = null === gp || null === gp.me ? "all" : null !== zp && void 0 !== zp ? zp : gp.ownRecording ? "me" : "all",
        Bp = (0, Zp.useMemo)((() => null === gp ? [] : function(pp, op) {
          const gp = new ap(pp, null === pp.me ? "all" : op);
          return pp.moments.filter((pp => gp.shows(pp))).map((pp => gp.marker(pp)))
        }(gp, Op)), [gp, Op]),
        lp = (0, Zp.useCallback)((op => {
          null !== pp && Ip.chooseScope(pp, op)
        }), [pp]);
      return (0, Zp.useMemo)((() => {
        if (null === gp || 0 === gp.moments.length) return null;
        const pp = null === gp.me ? null : gp.ownRecording ? "Me" : gp.names.get(gp.me) || Dp,
          op = gp.ownRecording ? null : Tp;
        return {
          markers: Bp,
          followed: pp,
          scope: Op,
          onScopeChange: lp,
          gameMark: op
        }
      }), [gp, Bp, lp, Tp, Op])
    }
  },
  38536: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = gp(2670),
      Tp = gp(6370);

    function zp() {
      const pp = (0, Tp.o)(),
        op = (0, Zp.h)("replay", (pp => null !== pp));
      return pp || op
    }
  },
  38543: (pp, op, gp) => {
    gp.d(op, {
      c: () => qp,
      f: () => Cp,
      i: () => ip
    });
    var Zp = gp(2611),
      Tp = gp(2637),
      zp = gp(11983),
      Op = gp(11990),
      Dp = gp(6370),
      ap = gp(38547),
      Bp = gp(38558),
      Ip = gp(38568),
      lp = gp(2147);
    let bp = !1;
    const jp = new Set;

    function qp(pp) {
      return jp.has(pp)
    }
    async function Cp(pp) {
      await dp(await (0, zp.e)(pp))
    }
    async function ip(pp, op) {
      if (!bp && Up(pp)) {
        bp = !0;
        try {
          if (!await (0, Bp.d)() || !Up(pp)) return;
          const Zp = await (0, zp.e)(pp).catch((op => {
            var gp;
            op instanceof Error && op.message === Op.c.matchNotKept.text && (jp.add(pp), (null === (gp = Tp.d.values.matchReplay) || void 0 === gp ? void 0 : gp.key) === pp && Tp.d.apply({
              matchReplay: null
            }));
            throw op
          }));
          if (!Up(pp)) return;
          (0, lp.j)();
          const {
            pathname: Dp,
            search: ap
          } = window.location;
          Dp.startsWith("/play/") && (0, Ip.f)(Dp + ap);
          try {
            await dp({
              bytes: Zp.bytes,
              source: {
                ...Zp.source,
                followEntityId: op
              }
            })
          } catch (gp) {
            throw rp() && (0, Ip.f)("/"), gp
          }
        } finally {
          bp = !1
        }
      }
    }

    function Up(pp) {
      var op;
      return (null === (op = Tp.d.values.matchReplay) || void 0 === op ? void 0 : op.key) === pp && rp() && !(0, Dp.h)()
    }

    function rp() {
      const {
        websocketUrl: pp,
        replay: op
      } = Zp.gameBridge.latest("connectedGame");
      return null !== pp && !op
    }
    async function dp(pp) {
      (0, Dp.k)(!0), await (0, ap.e)(pp.bytes, pp.source), Zp.gameBridge.send("setReplayPlaying", !0)
    }
  },
  7537: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1875),
      Op = gp(1962),
      Dp = gp(5043),
      ap = gp(848),
      Bp = gp(4986),
      Ip = gp(6288),
      lp = gp(1620);

    function bp(pp) {
      let {
        game: op
      } = pp;
      const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Zp = (0, Bp.f)(op, gp),
        bp = (0, Dp.c)(Zp),
        jp = void 0 !== bp.blurhash;
      return (0, lp.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
          loaderType: "Secondary"
        }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
          className: Tp()("SchematicImage", Ip.j, {
            SchematicImageFadeIn: bp.fadeIn && !jp
          }),
          style: (0, Ip.f)(bp),
          children: (0, lp.jsx)(Ip.c, {
            image: bp
          })
        }), bp.failed && (0, lp.jsx)("div", {
          className: "SchematicImageError",
          children: (0, lp.jsx)(zp.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  38201: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp
    });
    var Zp = gp(6657),
      Tp = gp(6651);

    function zp(pp) {
      let {
        children: op,
        showing: gp,
        globallyUniqueKey: zp,
        alwaysMountChildren: Op = !1,
        doGameplayStartStopOnShow: Dp = !0,
        keepsMovement: ap = !1
      } = pp;
      return (0, Tp.d)(!0, gp, zp, ap), (0, Zp.e)(Dp, gp), gp || Op ? op : null
    }
  },
  38592: (pp, op, gp) => {
    gp.d(op, {
      D: () => vp,
      G: () => bp,
      I: () => Ap,
      d: () => rp,
      e: () => Up,
      i: () => Cp,
      j: () => ip,
      n: () => ap,
      o: () => Bp,
      q: () => Ip,
      u: () => lp,
      y: () => dp,
      z: () => Vp
    });
    var Zp = gp(64),
      Tp = gp(4870),
      zp = gp(4344),
      Op = gp(20),
      Dp = gp(6386);
    const ap = 8,
      Bp = "InGameHeaderContainer",
      Ip = "TopRightElements",
      lp = "TopRightAlerts";

    function bp(pp) {
      const [op] = (0, Tp.c)(), [gp, zp] = (0, Zp.useState)(!1);
      return (0, Zp.useLayoutEffect)((() => {
        if (!pp) return;
        const op = document.querySelector(`.${Bp}`),
          gp = document.querySelector(`.${Ip}`),
          Zp = () => {
            const Zp = pp.getBoundingClientRect(),
              Tp = op ? op.getBoundingClientRect().right : 0,
              Op = gp ? gp.getBoundingClientRect().left : window.innerWidth,
              Dp = Zp.left < Tp + ap,
              Bp = Zp.right > Op - ap;
            zp(Dp || Bp)
          };
        Zp();
        const Tp = new ResizeObserver(Zp);
        return Tp.observe(pp), op && Tp.observe(op), gp && Tp.observe(gp), () => {
          Tp.disconnect()
        }
      }), [pp, op]), gp
    }
    const jp = `.InGameUi .${Bp}`,
      qp = [jp, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Cp = `.InGameUi .${Ip}`,
      ip = `${Cp} .${Dp.b}`,
      Up = "cornerPushed",
      rp = 1e3;

    function dp(pp, op, gp) {
      for (const Zp of gp) op.includes(Zp) || pp.observe(Zp);
      for (const Zp of op) gp.includes(Zp) || pp.unobserve(Zp);
      return gp
    }

    function Vp(pp, op) {
      return Sp(pp).some((pp => Rp(pp, op)))
    }

    function vp(pp, op) {
      return Sp(pp).some((pp => {
        var gp;
        return pp.getBoundingClientRect().bottom > op.top && 0 !== (null === (gp = pp.closest(`.${Dp.g}-exit`)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().height) && Rp(pp, op)
      }))
    }

    function Sp(pp) {
      return Array.from(pp.querySelectorAll(`:scope > .${Dp.g} .NotificationToast`))
    }

    function Rp(pp, op) {
      const gp = pp.getBoundingClientRect(),
        Zp = new DOMMatrixReadOnly(getComputedStyle(pp).transform).m41;
      return gp.width > 0 && op.left < gp.right - Zp + ap && op.right > gp.left - Zp - ap
    }
    const Fp = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Ap(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp,
        gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Tp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Dp, Bp] = (0, Zp.useState)(Fp), Ip = (0, Zp.useRef)(null);
      return (0, Zp.useLayoutEffect)((() => {
        if (!pp) return;
        const Zp = new ResizeObserver((() => {
          Sp()
        }));
        Zp.observe(pp), op && op !== pp && Zp.observe(op);
        let Dp = [],
          bp = null;

        function Up(pp, op, gp) {
          Bp((Zp => Zp.top === pp && Zp.bottom === op && Zp.belowToasts === gp ? Zp : {
            top: pp,
            bottom: op,
            belowToasts: gp
          }))
        }

        function vp(pp) {
          var gp, Zp;
          const Tp = null !== (gp = null === op || void 0 === op || null === (Zp = op.offsetParent) || void 0 === Zp ? void 0 : Zp.getBoundingClientRect().top) && void 0 !== gp ? gp : 0;
          return Math.ceil(pp + ap / 2) - Math.round(Tp)
        }

        function Sp() {
          var op;
          const zp = pp.getBoundingClientRect(),
            Op = Math.ceil(zp.bottom),
            Bp = function() {
              var pp, op;
              const gp = qp.map((pp => document.querySelector(pp))).filter((pp => null !== pp));
              bp = Tp ? document.querySelector(ip) : null;
              const zp = null === (pp = bp) || void 0 === pp ? void 0 : pp.closest(Cp),
                Op = null === (op = bp) || void 0 === op ? void 0 : op.closest(`.${lp}`);
              return Dp = dp(Zp, Dp, bp && zp && Op ? [...gp, bp, zp, Op] : gp), gp
            }(),
            Ip = function(pp) {
              if (!bp) return null;
              const op = bp.getBoundingClientRect();
              return op.height <= 0 ? null : Vp(bp, pp) ? vp(op.bottom) : null
            }(zp),
            rp = Bp.filter((pp => {
              const op = pp.getBoundingClientRect();
              return op.width > 0 && op.height > 0 && zp.left < op.right + ap && zp.right > op.left - ap
            }));
          if (0 === rp.length && !gp) return void Up(null, Op, Ip);
          const Sp = Bp.find((pp => pp.matches(jp)));
          Up(vp(Math.max(null !== (op = null === Sp || void 0 === Sp ? void 0 : Sp.getBoundingClientRect().bottom) && void 0 !== op ? op : 0, ...rp.map((pp => pp.getBoundingClientRect().bottom)))), Op, Ip)
        }
        Ip.current = Sp;
        const Rp = setInterval(Sp, rp);
        Sp(), window.addEventListener("resize", Sp);
        const Fp = (0, Op.f)(zp.f, Sp);
        return () => {
          Ip.current = null, Zp.disconnect(), clearInterval(Rp), window.removeEventListener("resize", Sp), Fp()
        }
      }), [pp, op, gp, Tp]), (0, Zp.useLayoutEffect)((() => {
        var pp;
        null === (pp = Ip.current) || void 0 === pp || pp.call(Ip)
      }), [Dp.top, Dp.belowToasts]), Dp
    }
  },
  11983: (pp, op, gp) => {
    gp.d(op, {
      e: () => Cp,
      h: () => qp,
      j: () => jp,
      k: () => bp
    });
    const Zp = {
      reason: "matchNotKept"
    };
    const Tp = "replays/m/",
      zp = "A-Za-z0-9_",
      Op = new RegExp(`^${Tp.replace(/\//g,"\\/")}\\d{8}\\/[${zp}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Dp = gp(762),
      ap = gp(2011),
      Bp = gp(120),
      Ip = gp(1446),
      lp = gp(11990);

    function bp() {
      const pp = Bp.currentUrl.getSearchParam(Bp.MATCH_REPLAY_PARAM);
      return null === pp ? null : (Bp.currentUrl.removeSearchParam(Bp.MATCH_REPLAY_PARAM), function(pp) {
        return "string" === typeof pp && Op.test(pp)
      }(pp) ? pp : null)
    }

    function jp() {
      return Bp.currentUrl.getSearchParam(Bp.MATCH_REPLAY_PARAM)
    }

    function qp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jp();
      if (null === op) return pp;
      const gp = new URL(pp, window.location.origin);
      return gp.searchParams.set(Bp.MATCH_REPLAY_PARAM, op), gp.pathname + gp.search + gp.hash
    }
    async function Cp(pp) {
      (0, lp.h)(lp.c.matchDownloading);
      try {
        return {
          bytes: await ap.d.getMatchReplay(await Ip.userContextManager.getCurrentUserContext(), pp),
          source: {
            fileName: pp.slice(pp.lastIndexOf("/") + 1)
          }
        }
      } catch (gp) {
        const pp = gp instanceof Dp.b && 435 === gp.httpCode && ("object" === typeof(op = gp.responseBody) && null !== op && op.reason === Zp.reason) ? lp.c.matchNotKept : lp.c.matchDownloadFailed;
        throw new Error(pp.text, {
          cause: gp
        })
      } finally {
        (0, lp.d)(lp.c.matchDownloading)
      }
      var op
    }
  },
  38568: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      d: () => zp,
      f: () => Tp
    });
    let Zp = "/";

    function Tp(pp) {
      Zp = pp
    }

    function zp() {
      return Zp
    }
    let Op = !1;
    async function Dp(pp, op) {
      if (!Op) {
        Op = !0;
        try {
          const [{
            reloadBloxd: Zp
          }, {
            NotificationProvider: Tp
          }] = await Promise.all([Promise.resolve().then((() => gp(2348))), Promise.resolve().then((() => gp(1840)))]);
          if (!pp || !0 === await Tp.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Zp(op)
        } catch (Zp) {
          console.error("Leaving the replay failed", Zp)
        }
        Op = !1
      }
    }
  },
  38565: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      e: () => Op
    });
    var Zp = gp(2611),
      Tp = gp(1840);
    async function zp(pp) {
      return !0 === await Tp.NotificationProvider.showPromptPopup({
        title: pp,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function Op(pp) {
      return null === Zp.gameBridge.latest("connectedGame").websocketUrl || zp(pp)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);