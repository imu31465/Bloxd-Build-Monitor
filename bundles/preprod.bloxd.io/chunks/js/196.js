export const id = 196;
export const ids = [196];
export const modules = {
  37552: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => ut,
      f: () => Pt,
      i: () => Ft,
      m: () => gt
    });
    var Lt = ht(64),
      Rt = ht(424),
      At = ht(3941),
      bt = ht(1762),
      Ut = ht(1679),
      Gt = ht(1418),
      et = ht(22),
      kt = ht(37559),
      mt = ht(37567),
      Tt = ht(37607);
    const Ot = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function rt(tt, pt) {
      const ht = 0 === tt.kills ? null : pt(1 === tt.kills && tt.finalKill ? "postMatch:potgFinalKill" : Ot[Math.min(tt.kills, Ot.length - 1)]);
      if (0 === tt.beds) return null !== ht && void 0 !== ht ? ht : "";
      if (null === ht) return 1 === tt.beds ? pt("postMatch:potgBedBreak") : pt("postMatch:potgBedBreaks", {
        count: String(tt.beds)
      });
      const Lt = 1 === tt.beds ? pt("postMatch:potgBedBreakJoined") : pt("postMatch:potgBedBreaks", {
        count: String(tt.beds)
      });
      return pt("postMatch:potgKillsAndBeds", {
        kills: ht,
        beds: Lt
      })
    }
    var ft = ht(37611),
      Kt = ht(1760),
      it = ht(37614),
      qt = ht(4079),
      ot = ht(6046),
      It = ht(26);
    const Qt = "--below-hud",
      Yt = `.InGameUi .${it.i}`,
      Bt = [`${Yt} .UiRequests`, `${Yt} .${ot.c}`, `body > .${ot.e}`, ".InGameUi .ChatInputWrapper"],
      Dt = [".InGameUi .Chat"],
      Mt = "data-hidden-under-hud";

    function Ct(tt, pt) {
      (0, Lt.useLayoutEffect)((() => {
        const ht = tt.current;
        if (!pt || null === ht) return;
        const Lt = new ResizeObserver((() => {
          bt()
        }));
        let Rt = [];

        function At(tt) {
          return tt.map((tt => document.querySelector(tt))).filter((tt => null !== tt))
        }

        function bt() {
          var tt;
          const pt = function() {
              const tt = At(Bt),
                pt = [...tt, ...At(Dt)];
              for (const ht of pt) Rt.includes(ht) || Lt.observe(ht);
              for (const ht of Rt) pt.includes(ht) || Lt.unobserve(ht);
              return Rt = pt, tt
            }(),
            bt = ht.offsetParent;
          if (ht.style.removeProperty(Qt), ht.removeAttribute(Mt), null === bt) return;
          const Ut = ht.getBoundingClientRect(),
            Gt = bt.getBoundingClientRect(),
            et = function(tt, pt, ht) {
              const Lt = pt.filter((pt => pt.height > 0 && pt.left < tt.right && pt.right > tt.left));
              let Rt = tt.top,
                At = !1;
              for (let bt = 0; bt <= Lt.length; bt++) {
                const pt = Rt + tt.height,
                  ht = Lt.filter((tt => tt.top < pt && tt.bottom + it.c > Rt));
                if (0 === ht.length) break;
                Rt = Math.max(...ht.map((tt => tt.bottom + it.c))), At = !0
              }
              return At ? Math.ceil(Rt - ht.top) : null
            }(Ut, pt.map((tt => tt.getBoundingClientRect())), Gt);
          if (null === et) return;
          ht.style.setProperty(Qt, `${et}px`);
          const kt = null === (tt = document.querySelector(".InGameUi .JoystickBase")) || void 0 === tt ? void 0 : tt.getBoundingClientRect(),
            mt = Gt.top + et;
          (void 0 !== kt && kt.height > 0 && kt.left < Ut.right && kt.right > Ut.left && kt.top < mt + Ut.height && kt.bottom > mt || et + Ut.height > .5 * Gt.height + it.c) && ht.setAttribute(Mt, "")
        }
        Lt.observe(ht);
        for (const tt of document.querySelectorAll(`${Yt}, ${Yt} .${it.k}`)) Lt.observe(tt);
        bt();
        const Ut = setInterval(bt, 1e3);
        window.addEventListener("resize", bt);
        const Gt = (0, It.o)(qt.f, bt);
        return () => {
          Lt.disconnect(), clearInterval(Ut), window.removeEventListener("resize", bt), Gt(), ht.style.removeProperty(Qt), ht.removeAttribute(Mt)
        }
      }), [tt, pt])
    }
    ht(2359);
    var jt = ht(1504);
    let lt = null;
    const Xt = new Set;

    function st(tt) {
      lt = tt;
      for (const pt of Xt) pt()
    }

    function dt() {
      const tt = gt(),
        pt = function() {
          const [tt, pt] = (0, Lt.useState)(lt);
          return (0, Lt.useEffect)((() => {
            const tt = () => {
              pt(lt)
            };
            return Xt.add(tt), tt(), () => {
              Xt.delete(tt)
            }
          }), []), tt
        }(),
        ht = (0, ft.h)(),
        Rt = (0, kt.b)(),
        {
          isUiHidden: At
        } = (0, et.l)(["isUiHidden"]);
      return null === tt || pt === tt.key || ht || Rt || At ? null : tt
    }

    function Wt() {
      const {
        isTouchScreen: tt,
        openEverythingMenuName: pt
      } = (0, et.l)(["isTouchScreen", "openEverythingMenuName"]);
      return !tt && null !== pt && pt !== Rt.q.SHOP
    }
    const ut = (0, Lt.memo)((function() {
      const tt = dt(),
        pt = Wt(),
        ht = null !== tt && !pt,
        Rt = (0, Lt.useRef)(null);
      return Ct(Rt, ht), ht ? (0, jt.jsx)("div", {
        ref: Rt,
        className: "MatchReplayCardStandalone",
        children: (0, jt.jsx)(Ft, {
          offer: tt,
          escHint: !0,
          close: () => {
            st(tt.key)
          }
        })
      }) : null
    }));

    function Pt() {
      const tt = dt(),
        pt = Wt(),
        {
          crosshairGameView: ht
        } = (0, et.l)(["crosshairGameView"]);
      return null === tt || !pt || ht ? null : (0, jt.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, jt.jsx)(Ft, {
          offer: tt,
          close: () => {
            st(tt.key)
          }
        })
      })
    }

    function gt() {
      const tt = (0, At.j)("matchReplay");
      return null !== tt && (0, mt.d)(tt.key) ? null : tt
    }

    function Ft(tt) {
      let {
        offer: pt,
        close: ht,
        escHint: Lt = !1
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), At = (0, Kt.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: kt
      } = (0, et.l)(["isTouchScreen"]);
      return (0, jt.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== pt.play && (0, jt.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, jt.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Rt("postMatch:playOfTheGame", {
              name: pt.play.name
            })
          }), (0, jt.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: rt(pt.play, Rt)
          })]
        }), (0, jt.jsxs)(bt.h, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, mt.h)(pt.key).catch(Tt.h)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [Lt && At && !kt && (0, jt.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, jt.jsx)(Ut.e, {
            name: "play"
          }), " ", null !== pt.play ? Rt("postMatch:watch") : Rt("postMatch:watchMatch")]
        }), void 0 !== ht && (0, jt.jsx)(bt.k, {
          className: "MatchReplayCardClose",
          onClick: ht,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  37611: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => rt,
      d: () => ft,
      h: () => Gt,
      k: () => kt,
      n: () => Ot
    });
    var Lt = ht(64),
      Rt = ht(1518),
      At = ht(22);
    let bt = !1;
    const Ut = new Rt.e;

    function Gt() {
      const [tt, pt] = (0, Lt.useState)(bt);
      return (0, Lt.useEffect)((() => (pt(bt), Ut.add(pt))), []), tt
    }
    const et = 800;

    function kt(tt) {
      return function(tt) {
        const [pt, ht] = (0, Lt.useState)((() => performance.now() >= tt));
        return (0, Lt.useEffect)((() => {
          const pt = tt - performance.now();
          if (pt <= 0) return void ht(!0);
          const Lt = window.setTimeout((() => {
            ht(!0)
          }), pt);
          return () => {
            window.clearTimeout(Lt)
          }
        }), [tt]), pt
      }(tt + et)
    }
    let mt = 0,
      Tt = 0;

    function Ot(tt) {
      (0, Lt.useEffect)((() => {
        if (tt) return Kt(mt + 1, Tt), () => {
          Kt(mt - 1, Tt)
        }
      }), [tt])
    }

    function rt(tt) {
      (0, Lt.useEffect)((() => {
        if (tt) return At.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          At.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [tt])
    }

    function ft(tt) {
      (0, Lt.useEffect)((() => {
        if (tt) return Kt(mt, Tt + 1), () => {
          Kt(mt, Tt - 1)
        }
      }), [tt])
    }

    function Kt(tt, pt) {
      mt = tt, Tt = pt, At.b.set({
        isUiHiddenByPostMatch: tt > 0
      });
      const ht = tt + pt > 0;
      ht !== bt && (bt = ht, Ut.forEach((tt => {
        tt(ht)
      })))
    }
  },
  37590: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt
    });
    var Lt = ht(37594);

    function Rt() {
      return (0, Lt.f)("Leave current game and play recording?")
    }
  },
  37607: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      h: () => Ut,
      i: () => bt
    });
    var Lt = ht(1631),
      Rt = ht(11620);
    const At = "Failed to load recording";

    function bt(tt, pt, ht) {
      var At;
      console.error(pt), Lt.NotificationProvider.showAlertPopup({
        title: tt,
        subtitle: null !== (At = (0, Rt.e)(pt)) && void 0 !== At ? At : ht,
        confirmText: "OK"
      })
    }

    function Ut(tt) {
      bt(At, tt, Rt.b.cantOpen.text)
    }
  },
  37575: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Tt,
      d: () => mt,
      g: () => Ot
    });
    var Lt = ht(64),
      Rt = ht(2391),
      At = ht(37581),
      bt = ht(432);
    const Ut = "Someone";
    class Gt {
      constructor(tt, pt) {
        this.found = tt, this.scope = pt, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = tt.me, this.myTeam = null === tt.me ? void 0 : tt.teams.get(tt.me), this.subject = tt.ownRecording || "me" === pt ? tt.me : null
      }
      shows(tt) {
        const {
          me: pt,
          myTeam: ht
        } = this, Lt = "me" === this.scope;
        switch (tt.kind) {
          case "kill":
            return !Lt || tt.killer === pt || tt.victim === pt;
          case "death":
            return !Lt || tt.victim === pt;
          case "bed":
            return !Lt || tt.breaker === pt || tt.team === ht;
          case "feed":
            return !Lt || tt.actor === pt || tt.targetId === pt;
          case "armour":
            return !Lt && !this.found.ownRecording || tt.player === pt;
          case "upgrade":
            return !Lt && !this.found.ownRecording || tt.team === ht
        }
      }
      marker(tt) {
        const {
          subject: pt
        } = this, ht = null === pt ? void 0 : this.myTeam;
        switch (tt.kind) {
          case "kill": {
            const ht = tt.streak > 0 ? ` \xb7 ${tt.streak} kill streak` : "",
              Lt = `${tt.finalKill?"Final kill: ":""}${this.name(tt.killer)} eliminated ${this.name(tt.victim,"you")}${ht}`;
            if (tt.victim === pt) return {
              Pm: tt.Pm,
              icon: "skull",
              tone: "bad",
              label: Lt
            };
            const Rt = tt.finalKill ? "star" : tt.streak > 0 ? "fire" : "swords";
            return {
              Pm: tt.Pm,
              icon: Rt,
              tone: tt.killer === pt ? "good" : "neutral",
              label: Lt
            }
          }
          case "death":
            return {
              Pm: tt.Pm, icon: "skull", tone: tt.victim === pt ? "bad" : "neutral", label: `${this.name(tt.victim)} died`
            };
          case "bed": {
            var Lt;
            const Rt = null === tt.breaker ? null !== (Lt = tt.breakerName) && void 0 !== Lt ? Lt : "Something" : this.name(tt.breaker),
              At = tt.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,bt.O)(tt.team)} bed`,
              Ut = tt.team === ht ? "bad" : tt.breaker === pt && null !== pt ? "good" : "neutral";
            return {
              Pm: tt.Pm,
              icon: "hammer",
              tone: Ut,
              label: `${Rt} broke ${At}`
            }
          }
          case "feed": {
            const pt = null === tt.targetId ? tt.targetName : this.name(tt.targetId, "you"),
              ht = null === pt ? "" : ` \u2192 ${pt}`,
              Lt = "" === tt.withItem ? "" : ` (${tt.withItem})`;
            return {
              Pm: tt.Pm,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(tt.actor)}${ht}${Lt}`
            }
          }
          case "armour":
            return {
              Pm: tt.Pm, icon: "shield", tone: tt.player === pt ? "good" : "neutral", label: `${this.name(tt.player)} got ${tt.material} armour`
            };
          case "upgrade": {
            const pt = tt.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,bt.O)(tt.team)} team`;
            return {
              Pm: tt.Pm,
              icon: "angles-up",
              tone: tt.team === ht ? "good" : "neutral",
              label: `${pt} upgraded armour to ${tt.tier}`
            }
          }
        }
      }
      name(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return tt === this.me && this.found.ownRecording ? pt : this.found.names.get(tt) || Ut
      }
    }
    var et = ht(1518);
    const kt = new class {
      constructor(tt, pt, ht) {
        this.scan = tt, this.replayId = pt, this.playbackMark = ht, this.listeners = new et.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(tt, pt) {
        var ht, Lt;
        const Rt = ++this.opens;
        this.opening.add(Rt), this.crop = null;
        const At = this.startScan(tt, Rt);
        try {
          await pt()
        } catch (et) {
          var bt;
          throw this.opening.delete(Rt), null === (bt = this.scanning.get(Rt)) || void 0 === bt || bt.abort(), this.showSettled(), et
        }
        this.opening.delete(Rt);
        const Ut = this.replayId(),
          Gt = this.playbackMark();
        null !== Ut && Rt > (null !== (ht = null === (Lt = this.settled) || void 0 === Lt ? void 0 : Lt.open) && void 0 !== ht ? ht : this.shownOpen) && (this.settled = {
          open: Rt,
          replayId: Ut,
          scan: At,
          openedMark: Gt
        }), this.showSettled()
      }
      noteCrop(tt, pt, ht) {
        var Lt;
        const Rt = (null === (Lt = this.shown) || void 0 === Lt ? void 0 : Lt.replayId) === tt ? this.shown : null;
        this.crop = Rt && {
          fromId: tt,
          scan: Rt.scan,
          crops: [...Rt.crops, {
            start: pt,
            end: ht
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(tt) {
        const {
          crop: pt
        } = this;
        null !== pt && null !== tt && tt !== pt.fromId && (this.crop = null, this.show(tt, pt.scan, pt.crops, null))
      }
      momentsFor(tt) {
        return null !== this.shown && this.shown.replayId === tt ? this.shown.moments : null
      }
      scopeFor(tt) {
        return null !== this.shown && this.shown.replayId === tt ? this.shown.scan.scope : null
      }
      openedMarkFor(tt) {
        return null !== this.shown && this.shown.replayId === tt ? this.shown.openedMark : null
      }
      chooseScope(tt, pt) {
        var ht;
        (null === (ht = this.shown) || void 0 === ht ? void 0 : ht.replayId) === tt && (this.shown.scan.scope = pt, this.changed())
      }
      subscribe(tt) {
        return this.listeners.add(tt)
      }
      startScan(tt, pt) {
        const ht = {
            found: null,
            scope: null
          },
          Lt = new AbortController;
        return this.scanning.set(pt, Lt), this.scan(tt, Lt.signal).then((tt => {
          var pt;
          ht.found = tt, (null === (pt = this.shown) || void 0 === pt ? void 0 : pt.scan) === ht && this.show(this.shown.replayId, ht, this.shown.crops, this.shown.openedMark)
        }), (tt => {
          console.error(tt)
        })).finally((() => {
          this.scanning.delete(pt)
        })), ht
      }
      showSettled() {
        const {
          settled: tt
        } = this;
        if (null !== tt && ![...this.opening].some((pt => pt > tt.open)) && (this.settled = null, this.replayId() === tt.replayId)) {
          for (const [pt, ht] of this.scanning) pt < tt.open && ht.abort();
          this.shownOpen = tt.open, this.show(tt.replayId, tt.scan, [], tt.openedMark)
        }
      }
      show(tt, pt, ht, Lt) {
        const Rt = pt.found && ht.reduce(((tt, pt) => function(tt, pt, ht) {
          const Lt = tt.moments.filter((tt => tt.Pm >= pt && tt.Pm <= ht)).map((tt => ({
            ...tt,
            Pm: tt.Pm - pt
          })));
          return {
            ...tt,
            moments: Lt
          }
        }(tt, pt.start, pt.end)), pt.found);
        this.shown = {
          replayId: tt,
          scan: pt,
          crops: ht,
          moments: Rt,
          openedMark: Lt
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((tt => {
          tt()
        }))
      }
    }((async function(tt, pt) {
      var Lt;
      if (tt.byteLength > (null !== (Lt = (0, At.c)().maxBytes) && void 0 !== Lt ? Lt : 1 / 0)) return null;
      const Rt = tt.slice(),
        bt = await ht.e(271).then((() => ht(45998)));
      if (pt.aborted) return null;
      const Ut = new bt.default;
      return new Promise(((tt, ht) => {
        pt.addEventListener("abort", (() => {
          Ut.terminate(), tt(null)
        })), Ut.onmessage = pt => {
          Ut.terminate(), tt(pt.data)
        }, Ut.onerror = tt => {
          Ut.terminate(), ht(new Error(`Reading the replay's moments failed: ${tt.message}`))
        }, Ut.postMessage(Rt, [Rt.buffer])
      }))
    }), (() => {
      var tt, pt;
      return null !== (tt = null === (pt = Rt.gameBridge.latest("replay")) || void 0 === pt ? void 0 : pt.id) && void 0 !== tt ? tt : null
    }), (() => {
      var tt, pt;
      return null !== (tt = null === (pt = Rt.gameBridge.latest("replayEdits")) || void 0 === pt ? void 0 : pt.playbackMark) && void 0 !== tt ? tt : null
    }));

    function mt(tt, pt) {
      return kt.open(tt, (() => (0, At.c)().open(tt, pt)))
    }

    function Tt(tt, pt, ht) {
      kt.noteCrop(tt, pt, ht)
    }

    function Ot(tt) {
      const [, pt] = (0, Lt.useReducer)((tt => tt + 1), 0);
      (0, Lt.useEffect)((() => (pt(), kt.subscribe(pt))), []), (0, Lt.useEffect)((() => {
        kt.noteReplayId(tt)
      }), [tt]);
      const ht = kt.momentsFor(tt),
        Rt = kt.openedMarkFor(tt),
        At = kt.scopeFor(tt),
        bt = null === ht || null === ht.me ? "all" : null !== At && void 0 !== At ? At : ht.ownRecording ? "me" : "all",
        et = (0, Lt.useMemo)((() => null === ht ? [] : function(tt, pt) {
          const ht = new Gt(tt, null === tt.me ? "all" : pt);
          return tt.moments.filter((tt => ht.shows(tt))).map((tt => ht.marker(tt)))
        }(ht, bt)), [ht, bt]),
        mt = (0, Lt.useCallback)((pt => {
          null !== tt && kt.chooseScope(tt, pt)
        }), [tt]);
      return (0, Lt.useMemo)((() => {
        if (null === ht || 0 === ht.moments.length) return null;
        const tt = null === ht.me ? null : ht.ownRecording ? "Me" : ht.names.get(ht.me) || Ut,
          pt = ht.ownRecording ? null : Rt;
        return {
          markers: et,
          followed: tt,
          scope: bt,
          onScopeChange: mt,
          gameMark: pt
        }
      }), [ht, et, mt, Rt, bt])
    }
  },
  37559: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(2444),
      Rt = ht(6026);

    function At() {
      const tt = (0, Rt.k)(),
        pt = (0, Lt.h)("replay", (tt => null !== tt));
      return tt || pt
    }
  },
  37567: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => rt,
      f: () => ft,
      h: () => Kt
    });
    var Lt = ht(2391),
      Rt = ht(2419),
      At = ht(11618),
      bt = ht(11620),
      Ut = ht(6026),
      Gt = ht(37575),
      et = ht(37590),
      kt = ht(37603),
      mt = ht(1982);
    let Tt = !1;
    const Ot = new Set;

    function rt(tt) {
      return Ot.has(tt)
    }
    async function ft(tt) {
      await ot(await (0, At.d)(tt))
    }
    async function Kt(tt) {
      if (!Tt && it(tt)) {
        Tt = !0;
        try {
          if (!await (0, et.e)() || !it(tt)) return;
          const ht = await (0, At.d)(tt).catch((pt => {
            var ht;
            pt instanceof Error && pt.message === bt.b.matchNotKept.text && (Ot.add(tt), (null === (ht = Rt.d.values.matchReplay) || void 0 === ht ? void 0 : ht.key) === tt && Rt.d.apply({
              matchReplay: null
            }));
            throw pt
          }));
          if (!it(tt)) return;
          (0, mt.d)();
          const {
            pathname: Lt,
            search: Ut
          } = window.location;
          Lt.startsWith("/play/") && (0, kt.i)(Lt + Ut);
          try {
            await ot(ht)
          } catch (pt) {
            throw qt() && (0, kt.i)("/"), pt
          }
        } finally {
          Tt = !1
        }
      }
    }

    function it(tt) {
      var pt;
      return (null === (pt = Rt.d.values.matchReplay) || void 0 === pt ? void 0 : pt.key) === tt && qt() && !(0, Ut.f)()
    }

    function qt() {
      const {
        websocketUrl: tt,
        replay: pt
      } = Lt.gameBridge.latest("connectedGame");
      return null !== tt && !pt
    }
    async function ot(tt) {
      (0, Ut.g)(!0), await (0, Gt.d)(tt.bytes, tt.source), Lt.gameBridge.send("setReplayPlaying", !0)
    }
  },
  37430: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(6443),
      Rt = ht(6450);

    function At(tt) {
      let {
        children: pt,
        showing: ht,
        globallyUniqueKey: At,
        alwaysMountChildren: bt = !1,
        doGameplayStartStopOnShow: Ut = !0,
        keepsMovement: Gt = !1
      } = tt;
      return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
    }
  },
  37614: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => et,
      i: () => kt,
      k: () => mt,
      o: () => Tt,
      r: () => ot
    });
    var Lt = ht(64),
      Rt = ht(4547),
      At = ht(4079),
      bt = ht(26),
      Ut = ht(6046);
    const Gt = 8,
      et = "InGameHeaderContainer",
      kt = "TopRightElements",
      mt = "TopRightAlerts";

    function Tt(tt) {
      const [pt] = (0, Rt.c)(), [ht, At] = (0, Lt.useState)(!1);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const pt = document.querySelector(`.${et}`),
          ht = document.querySelector(`.${kt}`),
          Lt = () => {
            const Lt = tt.getBoundingClientRect(),
              Rt = pt ? pt.getBoundingClientRect().right : 0,
              bt = ht ? ht.getBoundingClientRect().left : window.innerWidth,
              Ut = Lt.left < Rt + Gt,
              et = Lt.right > bt - Gt;
            At(Ut || et)
          };
        Lt();
        const Rt = new ResizeObserver(Lt);
        return Rt.observe(tt), pt && Rt.observe(pt), ht && Rt.observe(ht), () => {
          Rt.disconnect()
        }
      }), [tt, pt]), ht
    }
    const Ot = `.InGameUi .${et}`,
      rt = [Ot, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ft = `.InGameUi .${kt}`,
      Kt = `${ft} .${Ut.c}`,
      it = 1e3,
      qt = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ut, et] = (0, Lt.useState)(qt), kt = (0, Lt.useRef)(null);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const Lt = new ResizeObserver((() => {
          It()
        }));
        Lt.observe(tt), pt && pt !== tt && Lt.observe(pt);
        let Ut = [],
          Tt = null;

        function qt(tt, pt, ht) {
          et((Lt => Lt.top === tt && Lt.bottom === pt && Lt.belowToasts === ht ? Lt : {
            top: tt,
            bottom: pt,
            belowToasts: ht
          }))
        }

        function ot(tt) {
          var ht, Lt;
          const Rt = null !== (ht = null === pt || void 0 === pt || null === (Lt = pt.offsetParent) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : 0;
          return Math.ceil(tt + Gt / 2) - Math.round(Rt)
        }

        function It() {
          var pt;
          const At = tt.getBoundingClientRect(),
            bt = Math.ceil(At.bottom),
            et = function() {
              var tt, pt;
              const ht = rt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              Tt = Rt ? document.querySelector(Kt) : null;
              const At = null === (tt = Tt) || void 0 === tt ? void 0 : tt.closest(ft),
                bt = null === (pt = Tt) || void 0 === pt ? void 0 : pt.closest(`.${mt}`),
                Gt = Tt && At && bt ? [...ht, Tt, At, bt] : ht;
              for (const Rt of Gt) Ut.includes(Rt) || Lt.observe(Rt);
              for (const Rt of Ut) Gt.includes(Rt) || Lt.unobserve(Rt);
              return Ut = Gt, ht
            }(),
            kt = function(tt) {
              if (!Tt) return null;
              const pt = Tt.getBoundingClientRect();
              return pt.height <= 0 ? null : Array.from(Tt.querySelectorAll(".NotificationToast")).some((pt => {
                const ht = pt.getBoundingClientRect();
                return ht.width > 0 && tt.left < ht.right + Gt && tt.right > ht.left - Gt
              })) ? ot(pt.bottom) : null
            }(At),
            it = et.filter((tt => {
              const pt = tt.getBoundingClientRect();
              return pt.width > 0 && pt.height > 0 && At.left < pt.right + Gt && At.right > pt.left - Gt
            }));
          if (0 === it.length && !ht) return void qt(null, bt, kt);
          const It = et.find((tt => tt.matches(Ot)));
          qt(ot(Math.max(null !== (pt = null === It || void 0 === It ? void 0 : It.getBoundingClientRect().bottom) && void 0 !== pt ? pt : 0, ...it.map((tt => tt.getBoundingClientRect().bottom)))), bt, kt)
        }
        kt.current = It;
        const Qt = setInterval(It, it);
        It(), window.addEventListener("resize", It);
        const Yt = (0, bt.o)(At.f, It);
        return () => {
          kt.current = null, Lt.disconnect(), clearInterval(Qt), window.removeEventListener("resize", It), Yt()
        }
      }), [tt, pt, ht, Rt]), (0, Lt.useLayoutEffect)((() => {
        var tt;
        null === (tt = kt.current) || void 0 === tt || tt.call(kt)
      }), [Ut.top, Ut.belowToasts]), Ut
    }
  },
  11618: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => ft,
      e: () => rt,
      g: () => Ot,
      i: () => Tt
    });
    const Lt = {
      reason: "matchNotKept"
    };
    const Rt = "replays/m/",
      At = "A-Za-z0-9_",
      bt = new RegExp(`^${Rt.replace(/\//g,"\\/")}\\d{8}\\/[${At}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Ut = ht(707),
      Gt = ht(1823),
      et = ht(111),
      kt = ht(1348),
      mt = ht(11620);

    function Tt() {
      const tt = et.currentUrl.getSearchParam(et.MATCH_REPLAY_PARAM);
      return null === tt ? null : (et.currentUrl.removeSearchParam(et.MATCH_REPLAY_PARAM), function(tt) {
        return "string" === typeof tt && bt.test(tt)
      }(tt) ? tt : null)
    }

    function Ot() {
      return et.currentUrl.getSearchParam(et.MATCH_REPLAY_PARAM)
    }

    function rt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ot();
      if (null === pt) return tt;
      const ht = new URL(tt, window.location.origin);
      return ht.searchParams.set(et.MATCH_REPLAY_PARAM, pt), ht.pathname + ht.search + ht.hash
    }
    async function ft(tt) {
      (0, mt.d)(mt.b.matchDownloading);
      try {
        return {
          bytes: await Gt.d.getMatchReplay(await kt.userContextManager.getCurrentUserContext(), tt),
          source: {
            fileName: tt.slice(tt.lastIndexOf("/") + 1)
          }
        }
      } catch (ht) {
        const tt = ht instanceof Ut.b && 435 === ht.httpCode && ("object" === typeof(pt = ht.responseBody) && null !== pt && pt.reason === Lt.reason) ? mt.b.matchNotKept : mt.b.matchDownloadFailed;
        throw new Error(tt.text, {
          cause: ht
        })
      } finally {
        (0, mt.c)(mt.b.matchDownloading)
      }
      var pt
    }
  },
  37603: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      f: () => At,
      i: () => Rt
    });
    let Lt = "/";

    function Rt(tt) {
      Lt = tt
    }

    function At() {
      return Lt
    }
    let bt = !1;
    async function Ut(tt, pt) {
      if (!bt) {
        bt = !0;
        try {
          const [{
            reloadBloxd: Lt
          }, {
            NotificationProvider: Rt
          }] = await Promise.all([Promise.resolve().then((() => ht(2169))), Promise.resolve().then((() => ht(1631)))]);
          if (!tt || !0 === await Rt.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Lt(pt)
        } catch (Lt) {
          console.error("Leaving the replay failed", Lt)
        }
        bt = !1
      }
    }
  },
  37594: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      f: () => bt
    });
    var Lt = ht(2391),
      Rt = ht(1631);
    async function At(tt) {
      return !0 === await Rt.NotificationProvider.showPromptPopup({
        title: tt,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function bt(tt) {
      return null === Lt.gameBridge.latest("connectedGame").websocketUrl || At(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);