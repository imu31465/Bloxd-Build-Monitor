export const id = 195;
export const ids = [195];
export const modules = {
  36951: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ib,
      f: () => Eb,
      i: () => Bb,
      l: () => Ob
    });
    var Yb = Qb(73),
      Vb = Qb(430),
      Hb = Qb(3813),
      Sb = Qb(1811),
      rb = Qb(1729),
      fb = Qb(1477),
      mb = Qb(23),
      Ab = Qb(36960),
      Fb = Qb(36966),
      wb = Qb(36995);
    const Xb = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Gb(bb, Lb) {
      const Qb = 0 === bb.kills ? null : Lb(1 === bb.kills && bb.finalKill ? "postMatch:potgFinalKill" : Xb[Math.min(bb.kills, Xb.length - 1)]);
      if (0 === bb.beds) return null !== Qb && void 0 !== Qb ? Qb : "";
      if (null === Qb) return 1 === bb.beds ? Lb("postMatch:potgBedBreak") : Lb("postMatch:potgBedBreaks", {
        count: String(bb.beds)
      });
      const Yb = 1 === bb.beds ? Lb("postMatch:potgBedBreakJoined") : Lb("postMatch:potgBedBreaks", {
        count: String(bb.beds)
      });
      return Lb("postMatch:potgKillsAndBeds", {
        kills: Qb,
        beds: Yb
      })
    }
    var Tb = Qb(37e3),
      kb = Qb(1804),
      ib = Qb(37009),
      ab = Qb(3961),
      lb = Qb(5724),
      Nb = Qb(30);
    const sb = "--below-hud",
      xb = `.InGameUi .${ib.i}`,
      zb = [`${xb} .UiRequests`, `${xb} .${lb.e}`, `body > .${lb.f}`, ".InGameUi .ChatInputWrapper"],
      Pb = [".InGameUi .Chat"],
      gb = "data-hidden-under-hud";

    function Jb(bb, Lb) {
      (0, Yb.useLayoutEffect)((() => {
        const Qb = bb.current;
        if (!Lb || null === Qb) return;
        const Yb = new ResizeObserver((() => {
          Sb()
        }));
        let Vb = [];

        function Hb(bb) {
          return bb.map((bb => document.querySelector(bb))).filter((bb => null !== bb))
        }

        function Sb() {
          var bb;
          const Lb = function() {
              const bb = Hb(zb),
                Lb = [...bb, ...Hb(Pb)];
              for (const Qb of Lb) Vb.includes(Qb) || Yb.observe(Qb);
              for (const Qb of Vb) Lb.includes(Qb) || Yb.unobserve(Qb);
              return Vb = Lb, bb
            }(),
            Sb = Qb.offsetParent;
          if (Qb.style.removeProperty(sb), Qb.removeAttribute(gb), null === Sb) return;
          const rb = Qb.getBoundingClientRect(),
            fb = Sb.getBoundingClientRect(),
            mb = function(bb, Lb, Qb) {
              const Yb = Lb.filter((Lb => Lb.height > 0 && Lb.left < bb.right && Lb.right > bb.left));
              let Vb = bb.top,
                Hb = !1;
              for (let Sb = 0; Sb <= Yb.length; Sb++) {
                const Lb = Vb + bb.height,
                  Qb = Yb.filter((bb => bb.top < Lb && bb.bottom + ib.d > Vb));
                if (0 === Qb.length) break;
                Vb = Math.max(...Qb.map((bb => bb.bottom + ib.d))), Hb = !0
              }
              return Hb ? Math.ceil(Vb - Qb.top) : null
            }(rb, Lb.map((bb => bb.getBoundingClientRect())), fb);
          if (null === mb) return;
          Qb.style.setProperty(sb, `${mb}px`);
          const Ab = null === (bb = document.querySelector(".InGameUi .JoystickBase")) || void 0 === bb ? void 0 : bb.getBoundingClientRect(),
            Fb = fb.top + mb;
          (void 0 !== Ab && Ab.height > 0 && Ab.left < rb.right && Ab.right > rb.left && Ab.top < Fb + rb.height && Ab.bottom > Fb || mb + rb.height > .5 * fb.height + ib.d) && Qb.setAttribute(gb, "")
        }
        Yb.observe(Qb);
        for (const bb of document.querySelectorAll(`${xb}, ${xb} .${ib.k}`)) Yb.observe(bb);
        Sb();
        const rb = setInterval(Sb, 1e3);
        window.addEventListener("resize", Sb);
        const fb = (0, Nb.j)(ab.f, Sb);
        return () => {
          Yb.disconnect(), clearInterval(rb), window.removeEventListener("resize", Sb), fb(), Qb.style.removeProperty(sb), Qb.removeAttribute(gb)
        }
      }), [bb, Lb])
    }
    Qb(2378);
    var eb = Qb(1569);
    let Kb = null;
    const pb = new Set;

    function Mb(bb) {
      Kb = bb;
      for (const Lb of pb) Lb()
    }

    function ob() {
      const bb = Ob(),
        Lb = function() {
          const [bb, Lb] = (0, Yb.useState)(Kb);
          return (0, Yb.useEffect)((() => {
            const bb = () => {
              Lb(Kb)
            };
            return pb.add(bb), bb(), () => {
              pb.delete(bb)
            }
          }), []), bb
        }(),
        Qb = (0, Tb.j)(),
        Vb = (0, Ab.e)(),
        {
          isUiHidden: Hb
        } = (0, mb.m)(["isUiHidden"]);
      return null === bb || Lb === bb.key || Qb || Vb || Hb ? null : bb
    }

    function jb() {
      const {
        isTouchScreen: bb,
        openEverythingMenuName: Lb
      } = (0, mb.m)(["isTouchScreen", "openEverythingMenuName"]);
      return !bb && null !== Lb && Lb !== Vb.p.SHOP
    }
    const Ib = (0, Yb.memo)((function() {
      const bb = ob(),
        Lb = jb(),
        Qb = null !== bb && !Lb,
        Vb = (0, Yb.useRef)(null);
      return Jb(Vb, Qb), Qb ? (0, eb.jsx)("div", {
        ref: Vb,
        className: "MatchReplayCardStandalone",
        children: (0, eb.jsx)(Bb, {
          offer: bb,
          escHint: !0,
          close: () => {
            Mb(bb.key)
          }
        })
      }) : null
    }));

    function Eb() {
      const bb = ob(),
        Lb = jb(),
        {
          crosshairGameView: Qb
        } = (0, mb.m)(["crosshairGameView"]);
      return null === bb || !Lb || Qb ? null : (0, eb.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, eb.jsx)(Bb, {
          offer: bb,
          close: () => {
            Mb(bb.key)
          }
        })
      })
    }

    function Ob() {
      const bb = (0, Hb.j)("matchReplay");
      return null !== bb && (0, Fb.d)(bb.key) ? null : bb
    }

    function Bb(bb) {
      let {
        offer: Lb,
        close: Qb,
        escHint: Yb = !1
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)(), Hb = (0, kb.h)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: Ab
      } = (0, mb.m)(["isTouchScreen"]);
      return (0, eb.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== Lb.play && (0, eb.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, eb.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Vb("postMatch:playOfTheGame", {
              name: Lb.play.name
            })
          }), (0, eb.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Gb(Lb.play, Vb)
          })]
        }), (0, eb.jsxs)(Sb.f, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, Fb.k)(Lb.key).catch(wb.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [Yb && Hb && !Ab && (0, eb.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, eb.jsx)(rb.b, {
            name: "play"
          }), " ", null !== Lb.play ? Vb("postMatch:watch") : Vb("postMatch:watchMatch")]
        }), void 0 !== Qb && (0, eb.jsx)(Sb.j, {
          className: "MatchReplayCardClose",
          onClick: Qb,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  37e3: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Gb,
      f: () => Tb,
      j: () => fb,
      m: () => Ab,
      p: () => Xb
    });
    var Yb = Qb(73),
      Vb = Qb(1583),
      Hb = Qb(23);
    let Sb = !1;
    const rb = new Vb.e;

    function fb() {
      const [bb, Lb] = (0, Yb.useState)(Sb);
      return (0, Yb.useEffect)((() => (Lb(Sb), rb.add(Lb))), []), bb
    }
    const mb = 800;

    function Ab(bb) {
      return function(bb) {
        const [Lb, Qb] = (0, Yb.useState)((() => performance.now() >= bb));
        return (0, Yb.useEffect)((() => {
          const Lb = bb - performance.now();
          if (Lb <= 0) return void Qb(!0);
          const Yb = window.setTimeout((() => {
            Qb(!0)
          }), Lb);
          return () => {
            window.clearTimeout(Yb)
          }
        }), [bb]), Lb
      }(bb + mb)
    }
    let Fb = 0,
      wb = 0;

    function Xb(bb) {
      (0, Yb.useEffect)((() => {
        if (bb) return kb(Fb + 1, wb), () => {
          kb(Fb - 1, wb)
        }
      }), [bb])
    }

    function Gb(bb) {
      (0, Yb.useEffect)((() => {
        if (bb) return Hb.c.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Hb.c.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [bb])
    }

    function Tb(bb) {
      (0, Yb.useEffect)((() => {
        if (bb) return kb(Fb, wb + 1), () => {
          kb(Fb, wb - 1)
        }
      }), [bb])
    }

    function kb(bb, Lb) {
      Fb = bb, wb = Lb, Hb.c.set({
        isUiHiddenByPostMatch: bb > 0
      });
      const Qb = bb + Lb > 0;
      Qb !== Sb && (Sb = Qb, rb.forEach((bb => {
        bb(Qb)
      })))
    }
  },
  36980: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    var Yb = Qb(36987);

    function Vb() {
      return (0, Yb.c)("Leave current game and play recording?")
    }
  },
  36995: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => rb,
      i: () => Sb
    });
    var Yb = Qb(1694),
      Vb = Qb(11163);
    const Hb = "Failed to load recording";

    function Sb(bb, Lb, Qb) {
      var Hb;
      console.error(Lb), Yb.NotificationProvider.showAlertPopup({
        title: bb,
        subtitle: null !== (Hb = (0, Vb.j)(Lb)) && void 0 !== Hb ? Hb : Qb,
        confirmText: "OK"
      })
    }

    function rb(bb) {
      Sb(Hb, bb, Vb.e.cantOpen.text)
    }
  },
  36971: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => wb,
      f: () => Fb,
      g: () => Xb
    });
    var Yb = Qb(73),
      Vb = Qb(2415),
      Hb = Qb(36973),
      Sb = Qb(445);
    const rb = "Someone";
    class fb {
      constructor(bb, Lb) {
        this.found = bb, this.scope = Lb, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = bb.me, this.myTeam = null === bb.me ? void 0 : bb.teams.get(bb.me), this.subject = bb.ownRecording || "me" === Lb ? bb.me : null
      }
      shows(bb) {
        const {
          me: Lb,
          myTeam: Qb
        } = this, Yb = "me" === this.scope;
        switch (bb.kind) {
          case "kill":
            return !Yb || bb.killer === Lb || bb.victim === Lb;
          case "death":
            return !Yb || bb.victim === Lb;
          case "bed":
            return !Yb || bb.breaker === Lb || bb.team === Qb;
          case "feed":
            return !Yb || bb.actor === Lb || bb.targetId === Lb;
          case "armour":
            return !Yb && !this.found.ownRecording || bb.player === Lb;
          case "upgrade":
            return !Yb && !this.found.ownRecording || bb.team === Qb
        }
      }
      marker(bb) {
        const {
          subject: Lb
        } = this, Qb = null === Lb ? void 0 : this.myTeam;
        switch (bb.kind) {
          case "kill": {
            const Qb = bb.streak > 0 ? ` \xb7 ${bb.streak} kill streak` : "",
              Yb = `${bb.finalKill?"Final kill: ":""}${this.name(bb.killer)} eliminated ${this.name(bb.victim,"you")}${Qb}`;
            if (bb.victim === Lb) return {
              pF: bb.pF,
              icon: "skull",
              tone: "bad",
              label: Yb
            };
            const Vb = bb.finalKill ? "star" : bb.streak > 0 ? "fire" : "swords";
            return {
              pF: bb.pF,
              icon: Vb,
              tone: bb.killer === Lb ? "good" : "neutral",
              label: Yb
            }
          }
          case "death":
            return {
              pF: bb.pF, icon: "skull", tone: bb.victim === Lb ? "bad" : "neutral", label: `${this.name(bb.victim)} died`
            };
          case "bed": {
            var Yb;
            const Vb = null === bb.breaker ? null !== (Yb = bb.breakerName) && void 0 !== Yb ? Yb : "Something" : this.name(bb.breaker),
              Hb = bb.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Sb.N)(bb.team)} bed`,
              rb = bb.team === Qb ? "bad" : bb.breaker === Lb && null !== Lb ? "good" : "neutral";
            return {
              pF: bb.pF,
              icon: "hammer",
              tone: rb,
              label: `${Vb} broke ${Hb}`
            }
          }
          case "feed": {
            const Lb = null === bb.targetId ? bb.targetName : this.name(bb.targetId, "you"),
              Qb = null === Lb ? "" : ` \u2192 ${Lb}`,
              Yb = "" === bb.withItem ? "" : ` (${bb.withItem})`;
            return {
              pF: bb.pF,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(bb.actor)}${Qb}${Yb}`
            }
          }
          case "armour":
            return {
              pF: bb.pF, icon: "shield", tone: bb.player === Lb ? "good" : "neutral", label: `${this.name(bb.player)} got ${bb.material} armour`
            };
          case "upgrade": {
            const Lb = bb.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Sb.N)(bb.team)} team`;
            return {
              pF: bb.pF,
              icon: "angles-up",
              tone: bb.team === Qb ? "good" : "neutral",
              label: `${Lb} upgraded armour to ${bb.tier}`
            }
          }
        }
      }
      name(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return bb === this.me && this.found.ownRecording ? Lb : this.found.names.get(bb) || rb
      }
    }
    var mb = Qb(1583);
    const Ab = new class {
      constructor(bb, Lb, Qb) {
        this.scan = bb, this.replayId = Lb, this.playbackMark = Qb, this.listeners = new mb.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(bb, Lb) {
        var Qb, Yb;
        const Vb = ++this.opens;
        this.opening.add(Vb), this.crop = null;
        const Hb = this.startScan(bb, Vb);
        try {
          await Lb()
        } catch (mb) {
          var Sb;
          throw this.opening.delete(Vb), null === (Sb = this.scanning.get(Vb)) || void 0 === Sb || Sb.abort(), this.showSettled(), mb
        }
        this.opening.delete(Vb);
        const rb = this.replayId(),
          fb = this.playbackMark();
        null !== rb && Vb > (null !== (Qb = null === (Yb = this.settled) || void 0 === Yb ? void 0 : Yb.open) && void 0 !== Qb ? Qb : this.shownOpen) && (this.settled = {
          open: Vb,
          replayId: rb,
          scan: Hb,
          openedMark: fb
        }), this.showSettled()
      }
      noteCrop(bb, Lb, Qb) {
        var Yb;
        const Vb = (null === (Yb = this.shown) || void 0 === Yb ? void 0 : Yb.replayId) === bb ? this.shown : null;
        this.crop = Vb && {
          fromId: bb,
          scan: Vb.scan,
          crops: [...Vb.crops, {
            start: Lb,
            end: Qb
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(bb) {
        const {
          crop: Lb
        } = this;
        null !== Lb && null !== bb && bb !== Lb.fromId && (this.crop = null, this.show(bb, Lb.scan, Lb.crops, null))
      }
      momentsFor(bb) {
        return null !== this.shown && this.shown.replayId === bb ? this.shown.moments : null
      }
      scopeFor(bb) {
        return null !== this.shown && this.shown.replayId === bb ? this.shown.scan.scope : null
      }
      openedMarkFor(bb) {
        return null !== this.shown && this.shown.replayId === bb ? this.shown.openedMark : null
      }
      chooseScope(bb, Lb) {
        var Qb;
        (null === (Qb = this.shown) || void 0 === Qb ? void 0 : Qb.replayId) === bb && (this.shown.scan.scope = Lb, this.changed())
      }
      subscribe(bb) {
        return this.listeners.add(bb)
      }
      startScan(bb, Lb) {
        const Qb = {
            found: null,
            scope: null
          },
          Yb = new AbortController;
        return this.scanning.set(Lb, Yb), this.scan(bb, Yb.signal).then((bb => {
          var Lb;
          Qb.found = bb, (null === (Lb = this.shown) || void 0 === Lb ? void 0 : Lb.scan) === Qb && this.show(this.shown.replayId, Qb, this.shown.crops, this.shown.openedMark)
        }), (bb => {
          console.error(bb)
        })).finally((() => {
          this.scanning.delete(Lb)
        })), Qb
      }
      showSettled() {
        const {
          settled: bb
        } = this;
        if (null !== bb && ![...this.opening].some((Lb => Lb > bb.open)) && (this.settled = null, this.replayId() === bb.replayId)) {
          for (const [Lb, Qb] of this.scanning) Lb < bb.open && Qb.abort();
          this.shownOpen = bb.open, this.show(bb.replayId, bb.scan, [], bb.openedMark)
        }
      }
      show(bb, Lb, Qb, Yb) {
        const Vb = Lb.found && Qb.reduce(((bb, Lb) => function(bb, Lb, Qb) {
          const Yb = bb.moments.filter((bb => bb.pF >= Lb && bb.pF <= Qb)).map((bb => ({
            ...bb,
            pF: bb.pF - Lb
          })));
          return {
            ...bb,
            moments: Yb
          }
        }(bb, Lb.start, Lb.end)), Lb.found);
        this.shown = {
          replayId: bb,
          scan: Lb,
          crops: Qb,
          moments: Vb,
          openedMark: Yb
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((bb => {
          bb()
        }))
      }
    }((async function(bb, Lb) {
      var Yb;
      if (bb.byteLength > (null !== (Yb = (0, Hb.b)().maxBytes) && void 0 !== Yb ? Yb : 1 / 0)) return null;
      const Vb = bb.slice(),
        Sb = await Qb.e(265).then((() => Qb(45299)));
      if (Lb.aborted) return null;
      const rb = new Sb.default;
      return new Promise(((bb, Qb) => {
        Lb.addEventListener("abort", (() => {
          rb.terminate(), bb(null)
        })), rb.onmessage = Lb => {
          rb.terminate(), bb(Lb.data)
        }, rb.onerror = bb => {
          rb.terminate(), Qb(new Error(`Reading the replay's moments failed: ${bb.message}`))
        }, rb.postMessage(Vb, [Vb.buffer])
      }))
    }), (() => {
      var bb, Lb;
      return null !== (bb = null === (Lb = Vb.gameBridge.latest("replay")) || void 0 === Lb ? void 0 : Lb.id) && void 0 !== bb ? bb : null
    }), (() => {
      var bb, Lb;
      return null !== (bb = null === (Lb = Vb.gameBridge.latest("replayEdits")) || void 0 === Lb ? void 0 : Lb.playbackMark) && void 0 !== bb ? bb : null
    }));

    function Fb(bb, Lb) {
      return Ab.open(bb, (() => (0, Hb.b)().open(bb, Lb)))
    }

    function wb(bb, Lb, Qb) {
      Ab.noteCrop(bb, Lb, Qb)
    }

    function Xb(bb) {
      const [, Lb] = (0, Yb.useReducer)((bb => bb + 1), 0);
      (0, Yb.useEffect)((() => (Lb(), Ab.subscribe(Lb))), []), (0, Yb.useEffect)((() => {
        Ab.noteReplayId(bb)
      }), [bb]);
      const Qb = Ab.momentsFor(bb),
        Vb = Ab.openedMarkFor(bb),
        Hb = Ab.scopeFor(bb),
        Sb = null === Qb || null === Qb.me ? "all" : null !== Hb && void 0 !== Hb ? Hb : Qb.ownRecording ? "me" : "all",
        mb = (0, Yb.useMemo)((() => null === Qb ? [] : function(bb, Lb) {
          const Qb = new fb(bb, null === bb.me ? "all" : Lb);
          return bb.moments.filter((bb => Qb.shows(bb))).map((bb => Qb.marker(bb)))
        }(Qb, Sb)), [Qb, Sb]),
        Fb = (0, Yb.useCallback)((Lb => {
          null !== bb && Ab.chooseScope(bb, Lb)
        }), [bb]);
      return (0, Yb.useMemo)((() => {
        if (null === Qb || 0 === Qb.moments.length) return null;
        const bb = null === Qb.me ? null : Qb.ownRecording ? "Me" : Qb.names.get(Qb.me) || rb,
          Lb = Qb.ownRecording ? null : Vb;
        return {
          markers: mb,
          followed: bb,
          scope: Sb,
          onScopeChange: Fb,
          gameMark: Lb
        }
      }), [Qb, mb, Fb, Vb, Sb])
    }
  },
  36960: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb
    });
    var Yb = Qb(2476),
      Vb = Qb(5713);

    function Hb() {
      const bb = (0, Vb.g)(),
        Lb = (0, Yb.f)("replay", (bb => null !== bb));
      return bb || Lb
    }
  },
  36966: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Gb,
      g: () => Tb,
      k: () => kb
    });
    var Yb = Qb(2415),
      Vb = Qb(2454),
      Hb = Qb(11156),
      Sb = Qb(11163),
      rb = Qb(5713),
      fb = Qb(36971),
      mb = Qb(36980),
      Ab = Qb(36990),
      Fb = Qb(2025);
    let wb = !1;
    const Xb = new Set;

    function Gb(bb) {
      return Xb.has(bb)
    }
    async function Tb(bb) {
      await lb(await (0, Hb.b)(bb))
    }
    async function kb(bb) {
      if (!wb && ib(bb)) {
        wb = !0;
        try {
          if (!await (0, mb.b)() || !ib(bb)) return;
          const Qb = await (0, Hb.b)(bb).catch((Lb => {
            var Qb;
            Lb instanceof Error && Lb.message === Sb.e.matchNotKept.text && (Xb.add(bb), (null === (Qb = Vb.b.values.matchReplay) || void 0 === Qb ? void 0 : Qb.key) === bb && Vb.b.apply({
              matchReplay: null
            }));
            throw Lb
          }));
          if (!ib(bb)) return;
          (0, Fb.f)();
          const {
            pathname: Yb,
            search: rb
          } = window.location;
          Yb.startsWith("/play/") && (0, Ab.j)(Yb + rb);
          try {
            await lb(Qb)
          } catch (Lb) {
            throw ab() && (0, Ab.j)("/"), Lb
          }
        } finally {
          wb = !1
        }
      }
    }

    function ib(bb) {
      var Lb;
      return (null === (Lb = Vb.b.values.matchReplay) || void 0 === Lb ? void 0 : Lb.key) === bb && ab() && !(0, rb.c)()
    }

    function ab() {
      const {
        websocketUrl: bb,
        replay: Lb
      } = Yb.gameBridge.latest("connectedGame");
      return null !== bb && !Lb
    }
    async function lb(bb) {
      (0, rb.d)(!0), await (0, fb.f)(bb.bytes, bb.source), Yb.gameBridge.send("setReplayPlaying", !0)
    }
  },
  36801: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(6108),
      Vb = Qb(6116);

    function Hb(bb) {
      let {
        children: Lb,
        showing: Qb,
        globallyUniqueKey: Hb,
        alwaysMountChildren: Sb = !1,
        doGameplayStartStopOnShow: rb = !0,
        keepsMovement: fb = !1
      } = bb;
      return (0, Vb.c)(!0, Qb, Hb, fb), (0, Yb.b)(rb, Qb), Qb || Sb ? Lb : null
    }
  },
  37009: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      h: () => mb,
      i: () => Ab,
      k: () => Fb,
      l: () => wb,
      m: () => lb
    });
    var Yb = Qb(73),
      Vb = Qb(4409),
      Hb = Qb(3961),
      Sb = Qb(30),
      rb = Qb(5724);
    const fb = 8,
      mb = "InGameHeaderContainer",
      Ab = "TopRightElements",
      Fb = "TopRightAlerts";

    function wb(bb) {
      const [Lb] = (0, Vb.e)(), [Qb, Hb] = (0, Yb.useState)(!1);
      return (0, Yb.useLayoutEffect)((() => {
        if (!bb) return;
        const Lb = document.querySelector(`.${mb}`),
          Qb = document.querySelector(`.${Ab}`),
          Yb = () => {
            const Yb = bb.getBoundingClientRect(),
              Vb = Lb ? Lb.getBoundingClientRect().right : 0,
              Sb = Qb ? Qb.getBoundingClientRect().left : window.innerWidth,
              rb = Yb.left < Vb + fb,
              mb = Yb.right > Sb - fb;
            Hb(rb || mb)
          };
        Yb();
        const Vb = new ResizeObserver(Yb);
        return Vb.observe(bb), Lb && Vb.observe(Lb), Qb && Vb.observe(Qb), () => {
          Vb.disconnect()
        }
      }), [bb, Lb]), Qb
    }
    const Xb = `.InGameUi .${mb}`,
      Gb = [Xb, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Tb = `.InGameUi .${Ab}`,
      kb = `${Tb} .${rb.e}`,
      ib = 1e3,
      ab = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function lb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb,
        Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [rb, mb] = (0, Yb.useState)(ab), Ab = (0, Yb.useRef)(null);
      return (0, Yb.useLayoutEffect)((() => {
        if (!bb) return;
        const Yb = new ResizeObserver((() => {
          Nb()
        }));
        Yb.observe(bb), Lb && Lb !== bb && Yb.observe(Lb);
        let rb = [],
          wb = null;

        function ab(bb, Lb, Qb) {
          mb((Yb => Yb.top === bb && Yb.bottom === Lb && Yb.belowToasts === Qb ? Yb : {
            top: bb,
            bottom: Lb,
            belowToasts: Qb
          }))
        }

        function lb(bb) {
          var Qb, Yb;
          const Vb = null !== (Qb = null === Lb || void 0 === Lb || null === (Yb = Lb.offsetParent) || void 0 === Yb ? void 0 : Yb.getBoundingClientRect().top) && void 0 !== Qb ? Qb : 0;
          return Math.ceil(bb + fb / 2) - Math.round(Vb)
        }

        function Nb() {
          var Lb;
          const Hb = bb.getBoundingClientRect(),
            Sb = Math.ceil(Hb.bottom),
            mb = function() {
              var bb, Lb;
              const Qb = Gb.map((bb => document.querySelector(bb))).filter((bb => null !== bb));
              wb = Vb ? document.querySelector(kb) : null;
              const Hb = null === (bb = wb) || void 0 === bb ? void 0 : bb.closest(Tb),
                Sb = null === (Lb = wb) || void 0 === Lb ? void 0 : Lb.closest(`.${Fb}`),
                fb = wb && Hb && Sb ? [...Qb, wb, Hb, Sb] : Qb;
              for (const Vb of fb) rb.includes(Vb) || Yb.observe(Vb);
              for (const Vb of rb) fb.includes(Vb) || Yb.unobserve(Vb);
              return rb = fb, Qb
            }(),
            Ab = function(bb) {
              if (!wb) return null;
              const Lb = wb.getBoundingClientRect();
              return Lb.height <= 0 ? null : Array.from(wb.querySelectorAll(".NotificationToast")).some((Lb => {
                const Qb = Lb.getBoundingClientRect();
                return Qb.width > 0 && bb.left < Qb.right + fb && bb.right > Qb.left - fb
              })) ? lb(Lb.bottom) : null
            }(Hb),
            ib = mb.filter((bb => {
              const Lb = bb.getBoundingClientRect();
              return Lb.width > 0 && Lb.height > 0 && Hb.left < Lb.right + fb && Hb.right > Lb.left - fb
            }));
          if (0 === ib.length && !Qb) return void ab(null, Sb, Ab);
          const Nb = mb.find((bb => bb.matches(Xb)));
          ab(lb(Math.max(null !== (Lb = null === Nb || void 0 === Nb ? void 0 : Nb.getBoundingClientRect().bottom) && void 0 !== Lb ? Lb : 0, ...ib.map((bb => bb.getBoundingClientRect().bottom)))), Sb, Ab)
        }
        Ab.current = Nb;
        const sb = setInterval(Nb, ib);
        Nb(), window.addEventListener("resize", Nb);
        const xb = (0, Sb.j)(Hb.f, Nb);
        return () => {
          Ab.current = null, Yb.disconnect(), clearInterval(sb), window.removeEventListener("resize", Nb), xb()
        }
      }), [bb, Lb, Qb, Vb]), (0, Yb.useLayoutEffect)((() => {
        var bb;
        null === (bb = Ab.current) || void 0 === bb || bb.call(Ab)
      }), [rb.top, rb.belowToasts]), rb
    }
  },
  11156: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Tb,
      c: () => Gb,
      f: () => Xb,
      g: () => wb
    });
    const Yb = {
      reason: "matchNotKept"
    };
    const Vb = "replays/m/",
      Hb = "A-Za-z0-9_",
      Sb = new RegExp(`^${Vb.replace(/\//g,"\\/")}\\d{8}\\/[${Hb}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var rb = Qb(725),
      fb = Qb(1868),
      mb = Qb(116),
      Ab = Qb(1403),
      Fb = Qb(11163);

    function wb() {
      const bb = mb.currentUrl.getSearchParam(mb.MATCH_REPLAY_PARAM);
      return null === bb ? null : (mb.currentUrl.removeSearchParam(mb.MATCH_REPLAY_PARAM), function(bb) {
        return "string" === typeof bb && Sb.test(bb)
      }(bb) ? bb : null)
    }

    function Xb() {
      return mb.currentUrl.getSearchParam(mb.MATCH_REPLAY_PARAM)
    }

    function Gb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xb();
      if (null === Lb) return bb;
      const Qb = new URL(bb, window.location.origin);
      return Qb.searchParams.set(mb.MATCH_REPLAY_PARAM, Lb), Qb.pathname + Qb.search + Qb.hash
    }
    async function Tb(bb) {
      (0, Fb.h)(Fb.e.matchDownloading);
      try {
        return {
          bytes: await fb.c.getMatchReplay(await Ab.userContextManager.getCurrentUserContext(), bb),
          source: {
            fileName: bb.slice(bb.lastIndexOf("/") + 1)
          }
        }
      } catch (Qb) {
        const bb = Qb instanceof rb.c && 435 === Qb.httpCode && ("object" === typeof(Lb = Qb.responseBody) && null !== Lb && Lb.reason === Yb.reason) ? Fb.e.matchNotKept : Fb.e.matchDownloadFailed;
        throw new Error(bb.text, {
          cause: Qb
        })
      } finally {
        (0, Fb.g)(Fb.e.matchDownloading)
      }
      var Lb
    }
  },
  36990: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      g: () => Hb,
      j: () => Vb
    });
    let Yb = "/";

    function Vb(bb) {
      Yb = bb
    }

    function Hb() {
      return Yb
    }
    let Sb = !1;
    async function rb(bb, Lb) {
      if (!Sb) {
        Sb = !0;
        try {
          const [{
            reloadBloxd: Yb
          }, {
            NotificationProvider: Vb
          }] = await Promise.all([Promise.resolve().then((() => Qb(2169))), Promise.resolve().then((() => Qb(1694)))]);
          if (!bb || !0 === await Vb.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Yb(Lb)
        } catch (Yb) {
          console.error("Leaving the replay failed", Yb)
        }
        Sb = !1
      }
    }
  },
  36987: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      c: () => Sb
    });
    var Yb = Qb(2415),
      Vb = Qb(1694);
    async function Hb(bb) {
      return !0 === await Vb.NotificationProvider.showPromptPopup({
        title: bb,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function Sb(bb) {
      return null === Yb.gameBridge.latest("connectedGame").websocketUrl || Hb(bb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);