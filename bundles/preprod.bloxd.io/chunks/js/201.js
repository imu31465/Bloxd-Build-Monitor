export const id = 201;
export const ids = [201];
export const modules = {
  37536: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => cr,
      g: () => br,
      k: () => tr,
      n: () => Gr
    });
    var mr = or(68),
      xr = or(412),
      Vr = or(3951),
      Zr = or(1733),
      dr = or(1644),
      Rr = or(1329),
      gr = or(20),
      Xr = or(37543),
      nr = or(37548),
      Sr = or(37586);
    const Er = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Br(rr, Wr) {
      const or = 0 === rr.kills ? null : Wr(1 === rr.kills && rr.finalKill ? "postMatch:potgFinalKill" : Er[Math.min(rr.kills, Er.length - 1)]);
      if (0 === rr.beds) return null !== or && void 0 !== or ? or : "";
      if (null === or) return 1 === rr.beds ? Wr("postMatch:potgBedBreak") : Wr("postMatch:potgBedBreaks", {
        count: String(rr.beds)
      });
      const mr = 1 === rr.beds ? Wr("postMatch:potgBedBreakJoined") : Wr("postMatch:potgBedBreaks", {
        count: String(rr.beds)
      });
      return Wr("postMatch:potgKillsAndBeds", {
        kills: or,
        beds: mr
      })
    }
    var Nr = or(37590),
      Ur = or(1725),
      zr = or(37595),
      Dr = or(4074),
      pr = or(5974),
      Kr = or(25);
    const Lr = "--below-hud",
      lr = `.InGameUi .${zr.r}`,
      Qr = [`${lr} .UiRequests`, `${lr} .${pr.c}`, `body > .${pr.f}`, ".InGameUi .ChatInputWrapper"],
      Fr = [".InGameUi .Chat"],
      ar = "data-hidden-under-hud";

    function Cr(rr, Wr) {
      (0, mr.useLayoutEffect)((() => {
        const or = rr.current;
        if (!Wr || null === or) return;
        const mr = new ResizeObserver((() => {
          Zr()
        }));
        let xr = [];

        function Vr(rr) {
          return rr.map((rr => document.querySelector(rr))).filter((rr => null !== rr))
        }

        function Zr() {
          var rr;
          const Wr = function() {
              const rr = Vr(Qr),
                Wr = [...rr, ...Vr(Fr)];
              for (const or of Wr) xr.includes(or) || mr.observe(or);
              for (const or of xr) Wr.includes(or) || mr.unobserve(or);
              return xr = Wr, rr
            }(),
            Zr = or.offsetParent;
          if (or.style.removeProperty(Lr), or.removeAttribute(ar), null === Zr) return;
          const dr = or.getBoundingClientRect(),
            Rr = Zr.getBoundingClientRect(),
            gr = function(rr, Wr, or) {
              const mr = Wr.filter((Wr => Wr.height > 0 && Wr.left < rr.right && Wr.right > rr.left));
              let xr = rr.top,
                Vr = !1;
              for (let Zr = 0; Zr <= mr.length; Zr++) {
                const Wr = xr + rr.height,
                  or = mr.filter((rr => rr.top < Wr && rr.bottom + zr.p > xr));
                if (0 === or.length) break;
                xr = Math.max(...or.map((rr => rr.bottom + zr.p))), Vr = !0
              }
              return Vr ? Math.ceil(xr - or.top) : null
            }(dr, Wr.map((rr => rr.getBoundingClientRect())), Rr);
          if (null === gr) return;
          or.style.setProperty(Lr, `${gr}px`);
          const Xr = null === (rr = document.querySelector(".InGameUi .JoystickBase")) || void 0 === rr ? void 0 : rr.getBoundingClientRect(),
            nr = Rr.top + gr;
          (void 0 !== Xr && Xr.height > 0 && Xr.left < dr.right && Xr.right > dr.left && Xr.top < nr + dr.height && Xr.bottom > nr || gr + dr.height > .5 * Rr.height + zr.p) && or.setAttribute(ar, "")
        }
        mr.observe(or);
        for (const rr of document.querySelectorAll(`${lr}, ${lr} .${zr.u}`)) mr.observe(rr);
        Zr();
        const dr = setInterval(Zr, 1e3);
        window.addEventListener("resize", Zr);
        const Rr = (0, Kr.m)(Dr.c, Zr);
        return () => {
          mr.disconnect(), clearInterval(dr), window.removeEventListener("resize", Zr), Rr(), or.style.removeProperty(Lr), or.removeAttribute(ar)
        }
      }), [rr, Wr])
    }
    or(2291);
    var Ar = or(1425);
    let fr = null;
    const wr = new Set;

    function Or(rr) {
      fr = rr;
      for (const Wr of wr) Wr()
    }

    function kr() {
      const rr = Gr(),
        Wr = function() {
          const [rr, Wr] = (0, mr.useState)(fr);
          return (0, mr.useEffect)((() => {
            const rr = () => {
              Wr(fr)
            };
            return wr.add(rr), rr(), () => {
              wr.delete(rr)
            }
          }), []), rr
        }(),
        or = (0, Nr.i)(),
        xr = (0, Xr.c)(),
        {
          isUiHidden: Vr
        } = (0, gr.s)(["isUiHidden"]);
      return null === rr || Wr === rr.key || or || xr || Vr ? null : rr
    }

    function hr() {
      const {
        isTouchScreen: rr,
        openEverythingMenuName: Wr
      } = (0, gr.s)(["isTouchScreen", "openEverythingMenuName"]);
      return !rr && null !== Wr && Wr !== xr.o.SHOP
    }
    const cr = (0, mr.memo)((function() {
      const rr = kr(),
        Wr = hr(),
        or = null !== rr && !Wr,
        xr = (0, mr.useRef)(null);
      return Cr(xr, or), or ? (0, Ar.jsx)("div", {
        ref: xr,
        className: "MatchReplayCardStandalone",
        children: (0, Ar.jsx)(tr, {
          offer: rr,
          escHint: !0,
          close: () => {
            Or(rr.key)
          }
        })
      }) : null
    }));

    function br() {
      const rr = kr(),
        Wr = hr(),
        {
          crosshairGameView: or
        } = (0, gr.s)(["crosshairGameView"]);
      return null === rr || !Wr || or ? null : (0, Ar.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Ar.jsx)(tr, {
          offer: rr,
          close: () => {
            Or(rr.key)
          }
        })
      })
    }

    function Gr() {
      const rr = (0, Vr.n)("matchReplay");
      return null !== rr && (0, nr.c)(rr.key) ? null : rr
    }

    function tr(rr) {
      let {
        offer: Wr,
        close: or,
        escHint: mr = !1
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), Vr = (0, Ur.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: Xr
      } = (0, gr.s)(["isTouchScreen"]);
      return (0, Ar.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== Wr.play && (0, Ar.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Ar.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: xr("postMatch:playOfTheGame", {
              name: Wr.play.name
            })
          }), (0, Ar.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Br(Wr.play, xr)
          })]
        }), (0, Ar.jsxs)(Zr.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, nr.f)(Wr.key).catch(Sr.e)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [mr && Vr && !Xr && (0, Ar.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, Ar.jsx)(dr.e, {
            name: "play"
          }), " ", null !== Wr.play ? xr("postMatch:watch") : xr("postMatch:watchMatch")]
        }), void 0 !== or && (0, Ar.jsx)(Zr.k, {
          className: "MatchReplayCardClose",
          onClick: or,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  37590: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Br,
      g: () => Nr,
      i: () => Rr,
      k: () => Xr,
      l: () => Er
    });
    var mr = or(68),
      xr = or(1435),
      Vr = or(20);
    let Zr = !1;
    const dr = new xr.e;

    function Rr() {
      const [rr, Wr] = (0, mr.useState)(Zr);
      return (0, mr.useEffect)((() => (Wr(Zr), dr.add(Wr))), []), rr
    }
    const gr = 800;

    function Xr(rr) {
      return function(rr) {
        const [Wr, or] = (0, mr.useState)((() => performance.now() >= rr));
        return (0, mr.useEffect)((() => {
          const Wr = rr - performance.now();
          if (Wr <= 0) return void or(!0);
          const mr = window.setTimeout((() => {
            or(!0)
          }), Wr);
          return () => {
            window.clearTimeout(mr)
          }
        }), [rr]), Wr
      }(rr + gr)
    }
    let nr = 0,
      Sr = 0;

    function Er(rr) {
      (0, mr.useEffect)((() => {
        if (rr) return Ur(nr + 1, Sr), () => {
          Ur(nr - 1, Sr)
        }
      }), [rr])
    }

    function Br(rr) {
      (0, mr.useEffect)((() => {
        if (rr) return Vr.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Vr.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [rr])
    }

    function Nr(rr) {
      (0, mr.useEffect)((() => {
        if (rr) return Ur(nr, Sr + 1), () => {
          Ur(nr, Sr - 1)
        }
      }), [rr])
    }

    function Ur(rr, Wr) {
      nr = rr, Sr = Wr, Vr.d.set({
        isUiHiddenByPostMatch: rr > 0
      });
      const or = rr + Wr > 0;
      or !== Zr && (Zr = or, dr.forEach((rr => {
        rr(or)
      })))
    }
  },
  37569: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr
    });
    var mr = or(37571);

    function xr() {
      return (0, mr.h)("Leave current game and play recording?")
    }
  },
  37586: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      e: () => dr,
      g: () => Zr
    });
    var mr = or(1604),
      xr = or(11536);
    const Vr = "Failed to load recording";

    function Zr(rr, Wr, or) {
      var Vr;
      console.error(Wr), mr.NotificationProvider.showAlertPopup({
        title: rr,
        subtitle: null !== (Vr = (0, xr.i)(Wr)) && void 0 !== Vr ? Vr : or,
        confirmText: "OK"
      })
    }

    function dr(rr) {
      Zr(Vr, rr, xr.c.cantOpen.text)
    }
  },
  37554: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Sr,
      e: () => nr,
      g: () => Er
    });
    var mr = or(68),
      xr = or(2321),
      Vr = or(37560),
      Zr = or(423);
    const dr = "Someone";
    class Rr {
      constructor(rr, Wr) {
        this.found = rr, this.scope = Wr, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = rr.me, this.myTeam = null === rr.me ? void 0 : rr.teams.get(rr.me), this.subject = rr.ownRecording || "me" === Wr ? rr.me : null
      }
      shows(rr) {
        const {
          me: Wr,
          myTeam: or
        } = this, mr = "me" === this.scope;
        switch (rr.kind) {
          case "kill":
            return !mr || rr.killer === Wr || rr.victim === Wr;
          case "death":
            return !mr || rr.victim === Wr;
          case "bed":
            return !mr || rr.breaker === Wr || rr.team === or;
          case "feed":
            return !mr || rr.actor === Wr || rr.targetId === Wr;
          case "armour":
            return !mr && !this.found.ownRecording || rr.player === Wr;
          case "upgrade":
            return !mr && !this.found.ownRecording || rr.team === or
        }
      }
      marker(rr) {
        const {
          subject: Wr
        } = this, or = null === Wr ? void 0 : this.myTeam;
        switch (rr.kind) {
          case "kill": {
            const or = rr.streak > 0 ? ` \xb7 ${rr.streak} kill streak` : "",
              mr = `${rr.finalKill?"Final kill: ":""}${this.name(rr.killer)} eliminated ${this.name(rr.victim,"you")}${or}`;
            if (rr.victim === Wr) return {
              yn: rr.yn,
              icon: "skull",
              tone: "bad",
              label: mr
            };
            const xr = rr.finalKill ? "star" : rr.streak > 0 ? "fire" : "swords";
            return {
              yn: rr.yn,
              icon: xr,
              tone: rr.killer === Wr ? "good" : "neutral",
              label: mr
            }
          }
          case "death":
            return {
              yn: rr.yn, icon: "skull", tone: rr.victim === Wr ? "bad" : "neutral", label: `${this.name(rr.victim)} died`
            };
          case "bed": {
            var mr;
            const xr = null === rr.breaker ? null !== (mr = rr.breakerName) && void 0 !== mr ? mr : "Something" : this.name(rr.breaker),
              Vr = rr.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Zr.O)(rr.team)} bed`,
              dr = rr.team === or ? "bad" : rr.breaker === Wr && null !== Wr ? "good" : "neutral";
            return {
              yn: rr.yn,
              icon: "hammer",
              tone: dr,
              label: `${xr} broke ${Vr}`
            }
          }
          case "feed": {
            const Wr = null === rr.targetId ? rr.targetName : this.name(rr.targetId, "you"),
              or = null === Wr ? "" : ` \u2192 ${Wr}`,
              mr = "" === rr.withItem ? "" : ` (${rr.withItem})`;
            return {
              yn: rr.yn,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(rr.actor)}${or}${mr}`
            }
          }
          case "armour":
            return {
              yn: rr.yn, icon: "shield", tone: rr.player === Wr ? "good" : "neutral", label: `${this.name(rr.player)} got ${rr.material} armour`
            };
          case "upgrade": {
            const Wr = rr.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Zr.O)(rr.team)} team`;
            return {
              yn: rr.yn,
              icon: "angles-up",
              tone: rr.team === or ? "good" : "neutral",
              label: `${Wr} upgraded armour to ${rr.tier}`
            }
          }
        }
      }
      name(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return rr === this.me && this.found.ownRecording ? Wr : this.found.names.get(rr) || dr
      }
    }
    var gr = or(1435);
    const Xr = new class {
      constructor(rr, Wr, or) {
        this.scan = rr, this.replayId = Wr, this.playbackMark = or, this.listeners = new gr.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(rr, Wr) {
        var or, mr;
        const xr = ++this.opens;
        this.opening.add(xr), this.crop = null;
        const Vr = this.startScan(rr, xr);
        try {
          await Wr()
        } catch (gr) {
          var Zr;
          throw this.opening.delete(xr), null === (Zr = this.scanning.get(xr)) || void 0 === Zr || Zr.abort(), this.showSettled(), gr
        }
        this.opening.delete(xr);
        const dr = this.replayId(),
          Rr = this.playbackMark();
        null !== dr && xr > (null !== (or = null === (mr = this.settled) || void 0 === mr ? void 0 : mr.open) && void 0 !== or ? or : this.shownOpen) && (this.settled = {
          open: xr,
          replayId: dr,
          scan: Vr,
          openedMark: Rr
        }), this.showSettled()
      }
      noteCrop(rr, Wr, or) {
        var mr;
        const xr = (null === (mr = this.shown) || void 0 === mr ? void 0 : mr.replayId) === rr ? this.shown : null;
        this.crop = xr && {
          fromId: rr,
          scan: xr.scan,
          crops: [...xr.crops, {
            start: Wr,
            end: or
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(rr) {
        const {
          crop: Wr
        } = this;
        null !== Wr && null !== rr && rr !== Wr.fromId && (this.crop = null, this.show(rr, Wr.scan, Wr.crops, null))
      }
      momentsFor(rr) {
        return null !== this.shown && this.shown.replayId === rr ? this.shown.moments : null
      }
      scopeFor(rr) {
        return null !== this.shown && this.shown.replayId === rr ? this.shown.scan.scope : null
      }
      openedMarkFor(rr) {
        return null !== this.shown && this.shown.replayId === rr ? this.shown.openedMark : null
      }
      chooseScope(rr, Wr) {
        var or;
        (null === (or = this.shown) || void 0 === or ? void 0 : or.replayId) === rr && (this.shown.scan.scope = Wr, this.changed())
      }
      subscribe(rr) {
        return this.listeners.add(rr)
      }
      startScan(rr, Wr) {
        const or = {
            found: null,
            scope: null
          },
          mr = new AbortController;
        return this.scanning.set(Wr, mr), this.scan(rr, mr.signal).then((rr => {
          var Wr;
          or.found = rr, (null === (Wr = this.shown) || void 0 === Wr ? void 0 : Wr.scan) === or && this.show(this.shown.replayId, or, this.shown.crops, this.shown.openedMark)
        }), (rr => {
          console.error(rr)
        })).finally((() => {
          this.scanning.delete(Wr)
        })), or
      }
      showSettled() {
        const {
          settled: rr
        } = this;
        if (null !== rr && ![...this.opening].some((Wr => Wr > rr.open)) && (this.settled = null, this.replayId() === rr.replayId)) {
          for (const [Wr, or] of this.scanning) Wr < rr.open && or.abort();
          this.shownOpen = rr.open, this.show(rr.replayId, rr.scan, [], rr.openedMark)
        }
      }
      show(rr, Wr, or, mr) {
        const xr = Wr.found && or.reduce(((rr, Wr) => function(rr, Wr, or) {
          const mr = rr.moments.filter((rr => rr.yn >= Wr && rr.yn <= or)).map((rr => ({
            ...rr,
            yn: rr.yn - Wr
          })));
          return {
            ...rr,
            moments: mr
          }
        }(rr, Wr.start, Wr.end)), Wr.found);
        this.shown = {
          replayId: rr,
          scan: Wr,
          crops: or,
          moments: xr,
          openedMark: mr
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((rr => {
          rr()
        }))
      }
    }((async function(rr, Wr) {
      var mr;
      if (rr.byteLength > (null !== (mr = (0, Vr.b)().maxBytes) && void 0 !== mr ? mr : 1 / 0)) return null;
      const xr = rr.slice(),
        Zr = await or.e(269).then((() => or(43467)));
      if (Wr.aborted) return null;
      const dr = new Zr.default;
      return new Promise(((rr, or) => {
        Wr.addEventListener("abort", (() => {
          dr.terminate(), rr(null)
        })), dr.onmessage = Wr => {
          dr.terminate(), rr(Wr.data)
        }, dr.onerror = rr => {
          dr.terminate(), or(new Error(`Reading the replay's moments failed: ${rr.message}`))
        }, dr.postMessage(xr, [xr.buffer])
      }))
    }), (() => {
      var rr, Wr;
      return null !== (rr = null === (Wr = xr.gameBridge.latest("replay")) || void 0 === Wr ? void 0 : Wr.id) && void 0 !== rr ? rr : null
    }), (() => {
      var rr, Wr;
      return null !== (rr = null === (Wr = xr.gameBridge.latest("replayEdits")) || void 0 === Wr ? void 0 : Wr.playbackMark) && void 0 !== rr ? rr : null
    }));

    function nr(rr, Wr) {
      return Xr.open(rr, (() => (0, Vr.b)().open(rr, Wr)))
    }

    function Sr(rr, Wr, or) {
      Xr.noteCrop(rr, Wr, or)
    }

    function Er(rr) {
      const [, Wr] = (0, mr.useReducer)((rr => rr + 1), 0);
      (0, mr.useEffect)((() => (Wr(), Xr.subscribe(Wr))), []), (0, mr.useEffect)((() => {
        Xr.noteReplayId(rr)
      }), [rr]);
      const or = Xr.momentsFor(rr),
        xr = Xr.openedMarkFor(rr),
        Vr = Xr.scopeFor(rr),
        Zr = null === or || null === or.me ? "all" : null !== Vr && void 0 !== Vr ? Vr : or.ownRecording ? "me" : "all",
        gr = (0, mr.useMemo)((() => null === or ? [] : function(rr, Wr) {
          const or = new Rr(rr, null === rr.me ? "all" : Wr);
          return rr.moments.filter((rr => or.shows(rr))).map((rr => or.marker(rr)))
        }(or, Zr)), [or, Zr]),
        nr = (0, mr.useCallback)((Wr => {
          null !== rr && Xr.chooseScope(rr, Wr)
        }), [rr]);
      return (0, mr.useMemo)((() => {
        if (null === or || 0 === or.moments.length) return null;
        const rr = null === or.me ? null : or.ownRecording ? "Me" : or.names.get(or.me) || dr,
          Wr = or.ownRecording ? null : xr;
        return {
          markers: gr,
          followed: rr,
          scope: Zr,
          onScopeChange: nr,
          gameMark: Wr
        }
      }), [or, gr, nr, xr, Zr])
    }
  },
  37543: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr
    });
    var mr = or(2376),
      xr = or(5953);

    function Vr() {
      const rr = (0, xr.m)(),
        Wr = (0, mr.h)("replay", (rr => null !== rr));
      return rr || Wr
    }
  },
  37548: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Br,
      e: () => Nr,
      f: () => Ur
    });
    var mr = or(2321),
      xr = or(2347),
      Vr = or(11529),
      Zr = or(11536),
      dr = or(5953),
      Rr = or(37554),
      gr = or(37569),
      Xr = or(37577),
      nr = or(1920);
    let Sr = !1;
    const Er = new Set;

    function Br(rr) {
      return Er.has(rr)
    }
    async function Nr(rr) {
      await pr(await (0, Vr.d)(rr))
    }
    async function Ur(rr) {
      if (!Sr && zr(rr)) {
        Sr = !0;
        try {
          if (!await (0, gr.b)() || !zr(rr)) return;
          const or = await (0, Vr.d)(rr).catch((Wr => {
            var or;
            Wr instanceof Error && Wr.message === Zr.c.matchNotKept.text && (Er.add(rr), (null === (or = xr.c.values.matchReplay) || void 0 === or ? void 0 : or.key) === rr && xr.c.apply({
              matchReplay: null
            }));
            throw Wr
          }));
          if (!zr(rr)) return;
          (0, nr.f)();
          const {
            pathname: mr,
            search: dr
          } = window.location;
          mr.startsWith("/play/") && (0, Xr.i)(mr + dr);
          try {
            await pr(or)
          } catch (Wr) {
            throw Dr() && (0, Xr.i)("/"), Wr
          }
        } finally {
          Sr = !1
        }
      }
    }

    function zr(rr) {
      var Wr;
      return (null === (Wr = xr.c.values.matchReplay) || void 0 === Wr ? void 0 : Wr.key) === rr && Dr() && !(0, dr.i)()
    }

    function Dr() {
      const {
        websocketUrl: rr,
        replay: Wr
      } = mr.gameBridge.latest("connectedGame");
      return null !== rr && !Wr
    }
    async function pr(rr) {
      (0, dr.k)(!0), await (0, Rr.e)(rr.bytes, rr.source), mr.gameBridge.send("setReplayPlaying", !0)
    }
  },
  37380: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr
    });
    var mr = or(6273),
      xr = or(6278);

    function Vr(rr) {
      let {
        children: Wr,
        showing: or,
        globallyUniqueKey: Vr,
        alwaysMountChildren: Zr = !1,
        doGameplayStartStopOnShow: dr = !0,
        keepsMovement: Rr = !1
      } = rr;
      return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
    }
  },
  37595: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => Lr,
      E: () => Sr,
      G: () => ar,
      e: () => Dr,
      h: () => zr,
      k: () => Nr,
      o: () => Ur,
      p: () => Rr,
      q: () => gr,
      r: () => Xr,
      u: () => nr,
      x: () => pr,
      z: () => Kr
    });
    var mr = or(68),
      xr = or(4571),
      Vr = or(4074),
      Zr = or(25),
      dr = or(5974);
    const Rr = 8,
      gr = "InGameHeaderContainer",
      Xr = "TopRightElements",
      nr = "TopRightAlerts";

    function Sr(rr) {
      const [Wr] = (0, xr.e)(), [or, Vr] = (0, mr.useState)(!1);
      return (0, mr.useLayoutEffect)((() => {
        if (!rr) return;
        const Wr = document.querySelector(`.${gr}`),
          or = document.querySelector(`.${Xr}`),
          mr = () => {
            const mr = rr.getBoundingClientRect(),
              xr = Wr ? Wr.getBoundingClientRect().right : 0,
              Zr = or ? or.getBoundingClientRect().left : window.innerWidth,
              dr = mr.left < xr + Rr,
              gr = mr.right > Zr - Rr;
            Vr(dr || gr)
          };
        mr();
        const xr = new ResizeObserver(mr);
        return xr.observe(rr), Wr && xr.observe(Wr), or && xr.observe(or), () => {
          xr.disconnect()
        }
      }), [rr, Wr]), or
    }
    const Er = `.InGameUi .${gr}`,
      Br = [Er, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Nr = `.InGameUi .${Xr}`,
      Ur = `${Nr} .${dr.c}`,
      zr = "cornerPushed",
      Dr = 1e3;

    function pr(rr, Wr, or) {
      for (const mr of or) Wr.includes(mr) || rr.observe(mr);
      for (const mr of Wr) or.includes(mr) || rr.unobserve(mr);
      return or
    }

    function Kr(rr, Wr) {
      return lr(rr).some((rr => Qr(rr, Wr)))
    }

    function Lr(rr, Wr) {
      return lr(rr).some((rr => {
        var or;
        return rr.getBoundingClientRect().bottom > Wr.top && 0 !== (null === (or = rr.closest(`.${dr.h}-exit`)) || void 0 === or ? void 0 : or.getBoundingClientRect().height) && Qr(rr, Wr)
      }))
    }

    function lr(rr) {
      return Array.from(rr.querySelectorAll(`:scope > .${dr.h} .NotificationToast`))
    }

    function Qr(rr, Wr) {
      const or = rr.getBoundingClientRect(),
        mr = new DOMMatrixReadOnly(getComputedStyle(rr).transform).m41;
      return or.width > 0 && Wr.left < or.right - mr + Rr && Wr.right > or.left - mr - Rr
    }
    const Fr = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function ar(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
        or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dr, gr] = (0, mr.useState)(Fr), Xr = (0, mr.useRef)(null);
      return (0, mr.useLayoutEffect)((() => {
        if (!rr) return;
        const mr = new ResizeObserver((() => {
          lr()
        }));
        mr.observe(rr), Wr && Wr !== rr && mr.observe(Wr);
        let dr = [],
          Sr = null;

        function zr(rr, Wr, or) {
          gr((mr => mr.top === rr && mr.bottom === Wr && mr.belowToasts === or ? mr : {
            top: rr,
            bottom: Wr,
            belowToasts: or
          }))
        }

        function Lr(rr) {
          var or, mr;
          const xr = null !== (or = null === Wr || void 0 === Wr || null === (mr = Wr.offsetParent) || void 0 === mr ? void 0 : mr.getBoundingClientRect().top) && void 0 !== or ? or : 0;
          return Math.ceil(rr + Rr / 2) - Math.round(xr)
        }

        function lr() {
          var Wr;
          const Vr = rr.getBoundingClientRect(),
            Zr = Math.ceil(Vr.bottom),
            gr = function() {
              var rr, Wr;
              const or = Br.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
              Sr = xr ? document.querySelector(Ur) : null;
              const Vr = null === (rr = Sr) || void 0 === rr ? void 0 : rr.closest(Nr),
                Zr = null === (Wr = Sr) || void 0 === Wr ? void 0 : Wr.closest(`.${nr}`);
              return dr = pr(mr, dr, Sr && Vr && Zr ? [...or, Sr, Vr, Zr] : or), or
            }(),
            Xr = function(rr) {
              if (!Sr) return null;
              const Wr = Sr.getBoundingClientRect();
              return Wr.height <= 0 ? null : Kr(Sr, rr) ? Lr(Wr.bottom) : null
            }(Vr),
            Dr = gr.filter((rr => {
              const Wr = rr.getBoundingClientRect();
              return Wr.width > 0 && Wr.height > 0 && Vr.left < Wr.right + Rr && Vr.right > Wr.left - Rr
            }));
          if (0 === Dr.length && !or) return void zr(null, Zr, Xr);
          const lr = gr.find((rr => rr.matches(Er)));
          zr(Lr(Math.max(null !== (Wr = null === lr || void 0 === lr ? void 0 : lr.getBoundingClientRect().bottom) && void 0 !== Wr ? Wr : 0, ...Dr.map((rr => rr.getBoundingClientRect().bottom)))), Zr, Xr)
        }
        Xr.current = lr;
        const Qr = setInterval(lr, Dr);
        lr(), window.addEventListener("resize", lr);
        const Fr = (0, Zr.m)(Vr.c, lr);
        return () => {
          Xr.current = null, mr.disconnect(), clearInterval(Qr), window.removeEventListener("resize", lr), Fr()
        }
      }), [rr, Wr, or, xr]), (0, mr.useLayoutEffect)((() => {
        var rr;
        null === (rr = Xr.current) || void 0 === rr || rr.call(Xr)
      }), [dr.top, dr.belowToasts]), dr
    }
  },
  11529: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Nr,
      f: () => Br,
      h: () => Er,
      j: () => Sr
    });
    const mr = {
      reason: "matchNotKept"
    };
    const xr = "replays/m/",
      Vr = "A-Za-z0-9_",
      Zr = new RegExp(`^${xr.replace(/\//g,"\\/")}\\d{8}\\/[${Vr}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var dr = or(684),
      Rr = or(1793),
      gr = or(113),
      Xr = or(1270),
      nr = or(11536);

    function Sr() {
      const rr = gr.currentUrl.getSearchParam(gr.MATCH_REPLAY_PARAM);
      return null === rr ? null : (gr.currentUrl.removeSearchParam(gr.MATCH_REPLAY_PARAM), function(rr) {
        return "string" === typeof rr && Zr.test(rr)
      }(rr) ? rr : null)
    }

    function Er() {
      return gr.currentUrl.getSearchParam(gr.MATCH_REPLAY_PARAM)
    }

    function Br(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Er();
      if (null === Wr) return rr;
      const or = new URL(rr, window.location.origin);
      return or.searchParams.set(gr.MATCH_REPLAY_PARAM, Wr), or.pathname + or.search + or.hash
    }
    async function Nr(rr) {
      (0, nr.g)(nr.c.matchDownloading);
      try {
        return {
          bytes: await Rr.e.getMatchReplay(await Xr.userContextManager.getCurrentUserContext(), rr),
          source: {
            fileName: rr.slice(rr.lastIndexOf("/") + 1)
          }
        }
      } catch (or) {
        const rr = or instanceof dr.e && 435 === or.httpCode && ("object" === typeof(Wr = or.responseBody) && null !== Wr && Wr.reason === mr.reason) ? nr.c.matchNotKept : nr.c.matchDownloadFailed;
        throw new Error(rr.text, {
          cause: or
        })
      } finally {
        (0, nr.e)(nr.c.matchDownloading)
      }
      var Wr
    }
  },
  37577: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr,
      f: () => Vr,
      i: () => xr
    });
    let mr = "/";

    function xr(rr) {
      mr = rr
    }

    function Vr() {
      return mr
    }
    let Zr = !1;
    async function dr(rr, Wr) {
      if (!Zr) {
        Zr = !0;
        try {
          const [{
            reloadBloxd: mr
          }, {
            NotificationProvider: xr
          }] = await Promise.all([Promise.resolve().then((() => or(2083))), Promise.resolve().then((() => or(1604)))]);
          if (!rr || !0 === await xr.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void mr(Wr)
        } catch (mr) {
          console.error("Leaving the replay failed", mr)
        }
        Zr = !1
      }
    }
  },
  37571: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      h: () => Zr
    });
    var mr = or(2321),
      xr = or(1604);
    async function Vr(rr) {
      return !0 === await xr.NotificationProvider.showPromptPopup({
        title: rr,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function Zr(rr) {
      return null === mr.gameBridge.latest("connectedGame").websocketUrl || Vr(rr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);