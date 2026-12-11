export const id = 207;
export const ids = [207];
export const modules = {
  37620: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Vx,
      e: () => Ix,
      h: () => yx,
      l: () => lx
    });
    var Kx = Hx(76),
      rx = Hx(452),
      vx = Hx(4028),
      Bx = Hx(1475),
      ox = Hx(1772),
      fx = Hx(1700),
      cx = Hx(1391),
      Tx = Hx(25),
      px = Hx(37629),
      hx = Hx(37636),
      Px = Hx(37666);
    const Zx = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function jx(xx, Ex) {
      const Hx = 0 === xx.kills ? null : Ex(1 === xx.kills && xx.finalKill ? "postMatch:potgFinalKill" : Zx[Math.min(xx.kills, Zx.length - 1)]);
      if (0 === xx.beds) return null !== Hx && void 0 !== Hx ? Hx : "";
      if (null === Hx) return 1 === xx.beds ? Ex("postMatch:potgBedBreak") : Ex("postMatch:potgBedBreaks", {
        count: String(xx.beds)
      });
      const Kx = 1 === xx.beds ? Ex("postMatch:potgBedBreakJoined") : Ex("postMatch:potgBedBreaks", {
        count: String(xx.beds)
      });
      return Ex("postMatch:potgKillsAndBeds", {
        kills: Hx,
        beds: Kx
      })
    }
    var Yx = Hx(37670),
      Sx = Hx(1766),
      dx = Hx(37679),
      Gx = Hx(4149),
      ux = Hx(6116),
      ax = Hx(30);
    const Rx = "--below-hud",
      tx = `.InGameUi .${dx.o}`,
      Ax = [`${tx} .UiRequests`, `${tx} .${ux.d}`, `body > .${ux.e}`, ".InGameUi .ChatInputWrapper"],
      bx = [".InGameUi .Chat"],
      Qx = "data-hidden-under-hud";

    function nx(xx, Ex) {
      (0, Kx.useLayoutEffect)((() => {
        const Hx = xx.current;
        if (!Ex || null === Hx) return;
        const Kx = new ResizeObserver((() => {
          Bx()
        }));
        let rx = [];

        function vx(xx) {
          return xx.map((xx => document.querySelector(xx))).filter((xx => null !== xx))
        }

        function Bx() {
          var xx;
          const Ex = function() {
              const xx = vx(Ax),
                Ex = [...xx, ...vx(bx)];
              for (const Hx of Ex) rx.includes(Hx) || Kx.observe(Hx);
              for (const Hx of rx) Ex.includes(Hx) || Kx.unobserve(Hx);
              return rx = Ex, xx
            }(),
            Bx = Hx.offsetParent;
          if (Hx.style.removeProperty(Rx), Hx.removeAttribute(Qx), null === Bx) return;
          const ox = Hx.getBoundingClientRect(),
            fx = Bx.getBoundingClientRect(),
            cx = function(xx, Ex, Hx) {
              const Kx = Ex.filter((Ex => Ex.height > 0 && Ex.left < xx.right && Ex.right > xx.left));
              let rx = xx.top,
                vx = !1;
              for (let Bx = 0; Bx <= Kx.length; Bx++) {
                const Ex = rx + xx.height,
                  Hx = Kx.filter((xx => xx.top < Ex && xx.bottom + dx.j > rx));
                if (0 === Hx.length) break;
                rx = Math.max(...Hx.map((xx => xx.bottom + dx.j))), vx = !0
              }
              return vx ? Math.ceil(rx - Hx.top) : null
            }(ox, Ex.map((xx => xx.getBoundingClientRect())), fx);
          if (null === cx) return;
          Hx.style.setProperty(Rx, `${cx}px`);
          const Tx = null === (xx = document.querySelector(".InGameUi .JoystickBase")) || void 0 === xx ? void 0 : xx.getBoundingClientRect(),
            px = fx.top + cx;
          (void 0 !== Tx && Tx.height > 0 && Tx.left < ox.right && Tx.right > ox.left && Tx.top < px + ox.height && Tx.bottom > px || cx + ox.height > .5 * fx.height + dx.j) && Hx.setAttribute(Qx, "")
        }
        Kx.observe(Hx);
        for (const xx of document.querySelectorAll(`${tx}, ${tx} .${dx.q}`)) Kx.observe(xx);
        Bx();
        const ox = setInterval(Bx, 1e3);
        window.addEventListener("resize", Bx);
        const fx = (0, ax.p)(Gx.h, Bx);
        return () => {
          Kx.disconnect(), clearInterval(ox), window.removeEventListener("resize", Bx), fx(), Hx.style.removeProperty(Rx), Hx.removeAttribute(Qx)
        }
      }), [xx, Ex])
    }
    Hx(2403);
    var wx = Hx(1482);
    let Dx = null;
    const Fx = new Set;

    function Xx(xx) {
      Dx = xx;
      for (const Ex of Fx) Ex()
    }

    function qx() {
      const xx = lx(),
        Ex = function() {
          const [xx, Ex] = (0, Kx.useState)(Dx);
          return (0, Kx.useEffect)((() => {
            const xx = () => {
              Ex(Dx)
            };
            return Fx.add(xx), xx(), () => {
              Fx.delete(xx)
            }
          }), []), xx
        }(),
        Hx = (0, Yx.g)(),
        rx = (0, px.e)(),
        {
          isUiHidden: vx
        } = (0, Tx.j)(["isUiHidden"]);
      return null === xx || Ex === xx.key || Hx || rx || vx ? null : xx
    }

    function gx() {
      const {
        isTouchScreen: xx,
        openEverythingMenuName: Ex
      } = (0, Tx.j)(["isTouchScreen", "openEverythingMenuName"]);
      return !xx && null !== Ex && Ex !== rx.l.SHOP
    }
    const Vx = (0, Kx.memo)((function() {
      const xx = qx(),
        Ex = gx(),
        Hx = null !== xx && !Ex,
        rx = (0, Kx.useRef)(null);
      return nx(rx, Hx), Hx ? (0, wx.jsx)("div", {
        ref: rx,
        className: "MatchReplayCardStandalone",
        children: (0, wx.jsx)(yx, {
          offer: xx,
          escHint: !0,
          close: () => {
            Xx(xx.key)
          }
        })
      }) : null
    }));

    function Ix() {
      const xx = qx(),
        Ex = gx(),
        {
          crosshairGameView: Hx
        } = (0, Tx.j)(["crosshairGameView"]);
      return null === xx || !Ex || Hx ? null : (0, wx.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, wx.jsx)(yx, {
          offer: xx,
          close: () => {
            Xx(xx.key)
          }
        })
      })
    }

    function lx() {
      const xx = (0, vx.l)("matchReplay");
      return null !== xx && (0, hx.d)(xx.key) ? null : xx
    }

    function yx(xx) {
      let {
        offer: Ex,
        close: Hx,
        escHint: Kx = !1
      } = xx;
      const {
        t: rx
      } = (0, cx.J)(), vx = (0, Sx.j)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: px
      } = (0, Tx.j)(["isTouchScreen"]);
      return (0, wx.jsxs)(Bx.b, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== Ex.play && (0, wx.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, wx.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: rx("postMatch:playOfTheGame", {
              name: Ex.play.name
            })
          }), (0, wx.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: jx(Ex.play, rx)
          })]
        }), (0, wx.jsxs)(ox.i, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, hx.j)(Ex.key).catch(Px.e)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [Kx && vx && !px && (0, wx.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, wx.jsx)(fx.c, {
            name: "play"
          }), " ", null !== Ex.play ? rx("postMatch:watch") : rx("postMatch:watchMatch")]
        }), void 0 !== Hx && (0, wx.jsx)(ox.k, {
          className: "MatchReplayCardClose",
          onClick: Hx,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  37670: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Zx,
      f: () => jx,
      g: () => fx,
      h: () => Tx,
      j: () => Px
    });
    var Kx = Hx(76),
      rx = Hx(1518),
      vx = Hx(25);
    let Bx = !1;
    const ox = new rx.e;

    function fx() {
      const [xx, Ex] = (0, Kx.useState)(Bx);
      return (0, Kx.useEffect)((() => (Ex(Bx), ox.add(Ex))), []), xx
    }
    const cx = 800;

    function Tx(xx) {
      return function(xx) {
        const [Ex, Hx] = (0, Kx.useState)((() => performance.now() >= xx));
        return (0, Kx.useEffect)((() => {
          const Ex = xx - performance.now();
          if (Ex <= 0) return void Hx(!0);
          const Kx = window.setTimeout((() => {
            Hx(!0)
          }), Ex);
          return () => {
            window.clearTimeout(Kx)
          }
        }), [xx]), Ex
      }(xx + cx)
    }
    let px = 0,
      hx = 0;

    function Px(xx) {
      (0, Kx.useEffect)((() => {
        if (xx) return Yx(px + 1, hx), () => {
          Yx(px - 1, hx)
        }
      }), [xx])
    }

    function Zx(xx) {
      (0, Kx.useEffect)((() => {
        if (xx) return vx.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          vx.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [xx])
    }

    function jx(xx) {
      (0, Kx.useEffect)((() => {
        if (xx) return Yx(px, hx + 1), () => {
          Yx(px, hx - 1)
        }
      }), [xx])
    }

    function Yx(xx, Ex) {
      px = xx, hx = Ex, vx.d.set({
        isUiHiddenByPostMatch: xx > 0
      });
      const Hx = xx + Ex > 0;
      Hx !== Bx && (Bx = Hx, ox.forEach((xx => {
        xx(Hx)
      })))
    }
  },
  37654: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx
    });
    var Kx = Hx(37659);

    function rx() {
      return (0, Kx.f)("Leave current game and play recording?")
    }
  },
  37666: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      e: () => ox,
      i: () => Bx
    });
    var Kx = Hx(1662),
      rx = Hx(11706);
    const vx = "Failed to load recording";

    function Bx(xx, Ex, Hx) {
      var vx;
      console.error(Ex), Kx.NotificationProvider.showAlertPopup({
        title: xx,
        subtitle: null !== (vx = (0, rx.l)(Ex)) && void 0 !== vx ? vx : Hx,
        confirmText: "OK"
      })
    }

    function ox(xx) {
      Bx(vx, xx, rx.e.cantOpen.text)
    }
  },
  37639: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => hx,
      e: () => px,
      f: () => Px
    });
    var Kx = Hx(76),
      rx = Hx(2437),
      vx = Hx(37645),
      Bx = Hx(468);
    const ox = "Someone";
    class fx {
      constructor(xx, Ex) {
        this.found = xx, this.scope = Ex, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = xx.me, this.myTeam = null === xx.me ? void 0 : xx.teams.get(xx.me), this.subject = xx.ownRecording || "me" === Ex ? xx.me : null
      }
      shows(xx) {
        const {
          me: Ex,
          myTeam: Hx
        } = this, Kx = "me" === this.scope;
        switch (xx.kind) {
          case "kill":
            return !Kx || xx.killer === Ex || xx.victim === Ex;
          case "death":
            return !Kx || xx.victim === Ex;
          case "bed":
            return !Kx || xx.breaker === Ex || xx.team === Hx;
          case "feed":
            return !Kx || xx.actor === Ex || xx.targetId === Ex;
          case "armour":
            return !Kx && !this.found.ownRecording || xx.player === Ex;
          case "upgrade":
            return !Kx && !this.found.ownRecording || xx.team === Hx
        }
      }
      marker(xx) {
        const {
          subject: Ex
        } = this, Hx = null === Ex ? void 0 : this.myTeam;
        switch (xx.kind) {
          case "kill": {
            const Hx = xx.streak > 0 ? ` \xb7 ${xx.streak} kill streak` : "",
              Kx = `${xx.finalKill?"Final kill: ":""}${this.name(xx.killer)} eliminated ${this.name(xx.victim,"you")}${Hx}`;
            if (xx.victim === Ex) return {
              zp: xx.zp,
              icon: "skull",
              tone: "bad",
              label: Kx
            };
            const rx = xx.finalKill ? "star" : xx.streak > 0 ? "fire" : "swords";
            return {
              zp: xx.zp,
              icon: rx,
              tone: xx.killer === Ex ? "good" : "neutral",
              label: Kx
            }
          }
          case "death":
            return {
              zp: xx.zp, icon: "skull", tone: xx.victim === Ex ? "bad" : "neutral", label: `${this.name(xx.victim)} died`
            };
          case "bed": {
            var Kx;
            const rx = null === xx.breaker ? null !== (Kx = xx.breakerName) && void 0 !== Kx ? Kx : "Something" : this.name(xx.breaker),
              vx = xx.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Bx.J)(xx.team)} bed`,
              ox = xx.team === Hx ? "bad" : xx.breaker === Ex && null !== Ex ? "good" : "neutral";
            return {
              zp: xx.zp,
              icon: "hammer",
              tone: ox,
              label: `${rx} broke ${vx}`
            }
          }
          case "feed": {
            const Ex = null === xx.targetId ? xx.targetName : this.name(xx.targetId, "you"),
              Hx = null === Ex ? "" : ` \u2192 ${Ex}`,
              Kx = "" === xx.withItem ? "" : ` (${xx.withItem})`;
            return {
              zp: xx.zp,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(xx.actor)}${Hx}${Kx}`
            }
          }
          case "armour":
            return {
              zp: xx.zp, icon: "shield", tone: xx.player === Ex ? "good" : "neutral", label: `${this.name(xx.player)} got ${xx.material} armour`
            };
          case "upgrade": {
            const Ex = xx.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Bx.J)(xx.team)} team`;
            return {
              zp: xx.zp,
              icon: "angles-up",
              tone: xx.team === Hx ? "good" : "neutral",
              label: `${Ex} upgraded armour to ${xx.tier}`
            }
          }
        }
      }
      name(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return xx === this.me && this.found.ownRecording ? Ex : this.found.names.get(xx) || ox
      }
    }
    var cx = Hx(1518);
    const Tx = new class {
      constructor(xx, Ex, Hx) {
        this.scan = xx, this.replayId = Ex, this.playbackMark = Hx, this.listeners = new cx.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(xx, Ex) {
        var Hx, Kx;
        const rx = ++this.opens;
        this.opening.add(rx), this.crop = null;
        const vx = this.startScan(xx, rx);
        try {
          await Ex()
        } catch (cx) {
          var Bx;
          throw this.opening.delete(rx), null === (Bx = this.scanning.get(rx)) || void 0 === Bx || Bx.abort(), this.showSettled(), cx
        }
        this.opening.delete(rx);
        const ox = this.replayId(),
          fx = this.playbackMark();
        null !== ox && rx > (null !== (Hx = null === (Kx = this.settled) || void 0 === Kx ? void 0 : Kx.open) && void 0 !== Hx ? Hx : this.shownOpen) && (this.settled = {
          open: rx,
          replayId: ox,
          scan: vx,
          openedMark: fx
        }), this.showSettled()
      }
      noteCrop(xx, Ex, Hx) {
        var Kx;
        const rx = (null === (Kx = this.shown) || void 0 === Kx ? void 0 : Kx.replayId) === xx ? this.shown : null;
        this.crop = rx && {
          fromId: xx,
          scan: rx.scan,
          crops: [...rx.crops, {
            start: Ex,
            end: Hx
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(xx) {
        const {
          crop: Ex
        } = this;
        null !== Ex && null !== xx && xx !== Ex.fromId && (this.crop = null, this.show(xx, Ex.scan, Ex.crops, null))
      }
      momentsFor(xx) {
        return null !== this.shown && this.shown.replayId === xx ? this.shown.moments : null
      }
      scopeFor(xx) {
        return null !== this.shown && this.shown.replayId === xx ? this.shown.scan.scope : null
      }
      openedMarkFor(xx) {
        return null !== this.shown && this.shown.replayId === xx ? this.shown.openedMark : null
      }
      chooseScope(xx, Ex) {
        var Hx;
        (null === (Hx = this.shown) || void 0 === Hx ? void 0 : Hx.replayId) === xx && (this.shown.scan.scope = Ex, this.changed())
      }
      subscribe(xx) {
        return this.listeners.add(xx)
      }
      startScan(xx, Ex) {
        const Hx = {
            found: null,
            scope: null
          },
          Kx = new AbortController;
        return this.scanning.set(Ex, Kx), this.scan(xx, Kx.signal).then((xx => {
          var Ex;
          Hx.found = xx, (null === (Ex = this.shown) || void 0 === Ex ? void 0 : Ex.scan) === Hx && this.show(this.shown.replayId, Hx, this.shown.crops, this.shown.openedMark)
        }), (xx => {
          console.error(xx)
        })).finally((() => {
          this.scanning.delete(Ex)
        })), Hx
      }
      showSettled() {
        const {
          settled: xx
        } = this;
        if (null !== xx && ![...this.opening].some((Ex => Ex > xx.open)) && (this.settled = null, this.replayId() === xx.replayId)) {
          for (const [Ex, Hx] of this.scanning) Ex < xx.open && Hx.abort();
          this.shownOpen = xx.open, this.show(xx.replayId, xx.scan, [], xx.openedMark)
        }
      }
      show(xx, Ex, Hx, Kx) {
        const rx = Ex.found && Hx.reduce(((xx, Ex) => function(xx, Ex, Hx) {
          const Kx = xx.moments.filter((xx => xx.zp >= Ex && xx.zp <= Hx)).map((xx => ({
            ...xx,
            zp: xx.zp - Ex
          })));
          return {
            ...xx,
            moments: Kx
          }
        }(xx, Ex.start, Ex.end)), Ex.found);
        this.shown = {
          replayId: xx,
          scan: Ex,
          crops: Hx,
          moments: rx,
          openedMark: Kx
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((xx => {
          xx()
        }))
      }
    }((async function(xx, Ex) {
      var Kx;
      if (xx.byteLength > (null !== (Kx = (0, vx.b)().maxBytes) && void 0 !== Kx ? Kx : 1 / 0)) return null;
      const rx = xx.slice(),
        Bx = await Hx.e(276).then((() => Hx(43653)));
      if (Ex.aborted) return null;
      const ox = new Bx.default;
      return new Promise(((xx, Hx) => {
        Ex.addEventListener("abort", (() => {
          ox.terminate(), xx(null)
        })), ox.onmessage = Ex => {
          ox.terminate(), xx(Ex.data)
        }, ox.onerror = xx => {
          ox.terminate(), Hx(new Error(`Reading the replay's moments failed: ${xx.message}`))
        }, ox.postMessage(rx, [rx.buffer])
      }))
    }), (() => {
      var xx, Ex;
      return null !== (xx = null === (Ex = rx.gameBridge.latest("replay")) || void 0 === Ex ? void 0 : Ex.id) && void 0 !== xx ? xx : null
    }), (() => {
      var xx, Ex;
      return null !== (xx = null === (Ex = rx.gameBridge.latest("replayEdits")) || void 0 === Ex ? void 0 : Ex.playbackMark) && void 0 !== xx ? xx : null
    }));

    function px(xx, Ex) {
      return Tx.open(xx, (() => (0, vx.b)().open(xx, Ex)))
    }

    function hx(xx, Ex, Hx) {
      Tx.noteCrop(xx, Ex, Hx)
    }

    function Px(xx) {
      const [, Ex] = (0, Kx.useReducer)((xx => xx + 1), 0);
      (0, Kx.useEffect)((() => (Ex(), Tx.subscribe(Ex))), []), (0, Kx.useEffect)((() => {
        Tx.noteReplayId(xx)
      }), [xx]);
      const Hx = Tx.momentsFor(xx),
        rx = Tx.openedMarkFor(xx),
        vx = Tx.scopeFor(xx),
        Bx = null === Hx || null === Hx.me ? "all" : null !== vx && void 0 !== vx ? vx : Hx.ownRecording ? "me" : "all",
        cx = (0, Kx.useMemo)((() => null === Hx ? [] : function(xx, Ex) {
          const Hx = new fx(xx, null === xx.me ? "all" : Ex);
          return xx.moments.filter((xx => Hx.shows(xx))).map((xx => Hx.marker(xx)))
        }(Hx, Bx)), [Hx, Bx]),
        px = (0, Kx.useCallback)((Ex => {
          null !== xx && Tx.chooseScope(xx, Ex)
        }), [xx]);
      return (0, Kx.useMemo)((() => {
        if (null === Hx || 0 === Hx.moments.length) return null;
        const xx = null === Hx.me ? null : Hx.ownRecording ? "Me" : Hx.names.get(Hx.me) || ox,
          Ex = Hx.ownRecording ? null : rx;
        return {
          markers: cx,
          followed: xx,
          scope: Bx,
          onScopeChange: px,
          gameMark: Ex
        }
      }), [Hx, cx, px, rx, Bx])
    }
  },
  37629: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx
    });
    var Kx = Hx(2487),
      rx = Hx(6100);

    function vx() {
      const xx = (0, rx.j)(),
        Ex = (0, Kx.l)("replay", (xx => null !== xx));
      return xx || Ex
    }
  },
  37636: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Zx,
      g: () => jx,
      j: () => Yx
    });
    var Kx = Hx(2437),
      rx = Hx(2460),
      vx = Hx(11703),
      Bx = Hx(11706),
      ox = Hx(6100),
      fx = Hx(37639),
      cx = Hx(37654),
      Tx = Hx(37661),
      px = Hx(1987);
    let hx = !1;
    const Px = new Set;

    function Zx(xx) {
      return Px.has(xx)
    }
    async function jx(xx) {
      await Gx(await (0, vx.e)(xx))
    }
    async function Yx(xx) {
      if (!hx && Sx(xx)) {
        hx = !0;
        try {
          if (!await (0, cx.e)() || !Sx(xx)) return;
          const Hx = await (0, vx.e)(xx).catch((Ex => {
            var Hx;
            Ex instanceof Error && Ex.message === Bx.e.matchNotKept.text && (Px.add(xx), (null === (Hx = rx.d.values.matchReplay) || void 0 === Hx ? void 0 : Hx.key) === xx && rx.d.apply({
              matchReplay: null
            }));
            throw Ex
          }));
          if (!Sx(xx)) return;
          (0, px.i)();
          const {
            pathname: Kx,
            search: ox
          } = window.location;
          Kx.startsWith("/play/") && (0, Tx.f)(Kx + ox);
          try {
            await Gx(Hx)
          } catch (Ex) {
            throw dx() && (0, Tx.f)("/"), Ex
          }
        } finally {
          hx = !1
        }
      }
    }

    function Sx(xx) {
      var Ex;
      return (null === (Ex = rx.d.values.matchReplay) || void 0 === Ex ? void 0 : Ex.key) === xx && dx() && !(0, ox.c)()
    }

    function dx() {
      const {
        websocketUrl: xx,
        replay: Ex
      } = Kx.gameBridge.latest("connectedGame");
      return null !== xx && !Ex
    }
    async function Gx(xx) {
      (0, ox.g)(!0), await (0, fx.e)(xx.bytes, xx.source), Kx.gameBridge.send("setReplayPlaying", !0)
    }
  },
  37471: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx
    });
    var Kx = Hx(6418),
      rx = Hx(6404);

    function vx(xx) {
      let {
        children: Ex,
        showing: Hx,
        globallyUniqueKey: vx,
        alwaysMountChildren: Bx = !1,
        doGameplayStartStopOnShow: ox = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
    }
  },
  37679: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => bx,
      c: () => dx,
      f: () => Sx,
      g: () => jx,
      h: () => Yx,
      j: () => fx,
      m: () => cx,
      o: () => Tx,
      q: () => px,
      t: () => Gx,
      u: () => ux,
      v: () => ax,
      z: () => hx
    });
    var Kx = Hx(76),
      rx = Hx(4629),
      vx = Hx(4149),
      Bx = Hx(30),
      ox = Hx(6116);
    const fx = 8,
      cx = "InGameHeaderContainer",
      Tx = "TopRightElements",
      px = "TopRightAlerts";

    function hx(xx) {
      const [Ex] = (0, rx.d)(), [Hx, vx] = (0, Kx.useState)(!1);
      return (0, Kx.useLayoutEffect)((() => {
        if (!xx) return;
        const Ex = document.querySelector(`.${cx}`),
          Hx = document.querySelector(`.${Tx}`),
          Kx = () => {
            const Kx = xx.getBoundingClientRect(),
              rx = Ex ? Ex.getBoundingClientRect().right : 0,
              Bx = Hx ? Hx.getBoundingClientRect().left : window.innerWidth,
              ox = Kx.left < rx + fx,
              cx = Kx.right > Bx - fx;
            vx(ox || cx)
          };
        Kx();
        const rx = new ResizeObserver(Kx);
        return rx.observe(xx), Ex && rx.observe(Ex), Hx && rx.observe(Hx), () => {
          rx.disconnect()
        }
      }), [xx, Ex]), Hx
    }
    const Px = `.InGameUi .${cx}`,
      Zx = [Px, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jx = `.InGameUi .${Tx}`,
      Yx = `${jx} .${ox.d}`,
      Sx = "cornerPushed",
      dx = 1e3;

    function Gx(xx, Ex, Hx) {
      for (const Kx of Hx) Ex.includes(Kx) || xx.observe(Kx);
      for (const Kx of Ex) Hx.includes(Kx) || xx.unobserve(Kx);
      return Hx
    }

    function ux(xx, Ex) {
      return Rx(xx).some((xx => tx(xx, Ex)))
    }

    function ax(xx, Ex) {
      return Rx(xx).some((xx => {
        var Hx;
        return xx.getBoundingClientRect().bottom > Ex.top && 0 !== (null === (Hx = xx.closest(`.${ox.h}-exit`)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().height) && tx(xx, Ex)
      }))
    }

    function Rx(xx) {
      return Array.from(xx.querySelectorAll(`:scope > .${ox.h} .NotificationToast`))
    }

    function tx(xx, Ex) {
      const Hx = xx.getBoundingClientRect(),
        Kx = new DOMMatrixReadOnly(getComputedStyle(xx).transform).m41;
      return Hx.width > 0 && Ex.left < Hx.right - Kx + fx && Ex.right > Hx.left - Kx - fx
    }
    const Ax = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function bx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [ox, cx] = (0, Kx.useState)(Ax), Tx = (0, Kx.useRef)(null);
      return (0, Kx.useLayoutEffect)((() => {
        if (!xx) return;
        const Kx = new ResizeObserver((() => {
          Rx()
        }));
        Kx.observe(xx), Ex && Ex !== xx && Kx.observe(Ex);
        let ox = [],
          hx = null;

        function Sx(xx, Ex, Hx) {
          cx((Kx => Kx.top === xx && Kx.bottom === Ex && Kx.belowToasts === Hx ? Kx : {
            top: xx,
            bottom: Ex,
            belowToasts: Hx
          }))
        }

        function ax(xx) {
          var Hx, Kx;
          const rx = null !== (Hx = null === Ex || void 0 === Ex || null === (Kx = Ex.offsetParent) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().top) && void 0 !== Hx ? Hx : 0;
          return Math.ceil(xx + fx / 2) - Math.round(rx)
        }

        function Rx() {
          var Ex;
          const vx = xx.getBoundingClientRect(),
            Bx = Math.ceil(vx.bottom),
            cx = function() {
              var xx, Ex;
              const Hx = Zx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              hx = rx ? document.querySelector(Yx) : null;
              const vx = null === (xx = hx) || void 0 === xx ? void 0 : xx.closest(jx),
                Bx = null === (Ex = hx) || void 0 === Ex ? void 0 : Ex.closest(`.${px}`);
              return ox = Gx(Kx, ox, hx && vx && Bx ? [...Hx, hx, vx, Bx] : Hx), Hx
            }(),
            Tx = function(xx) {
              if (!hx) return null;
              const Ex = hx.getBoundingClientRect();
              return Ex.height <= 0 ? null : ux(hx, xx) ? ax(Ex.bottom) : null
            }(vx),
            dx = cx.filter((xx => {
              const Ex = xx.getBoundingClientRect();
              return Ex.width > 0 && Ex.height > 0 && vx.left < Ex.right + fx && vx.right > Ex.left - fx
            }));
          if (0 === dx.length && !Hx) return void Sx(null, Bx, Tx);
          const Rx = cx.find((xx => xx.matches(Px)));
          Sx(ax(Math.max(null !== (Ex = null === Rx || void 0 === Rx ? void 0 : Rx.getBoundingClientRect().bottom) && void 0 !== Ex ? Ex : 0, ...dx.map((xx => xx.getBoundingClientRect().bottom)))), Bx, Tx)
        }
        Tx.current = Rx;
        const tx = setInterval(Rx, dx);
        Rx(), window.addEventListener("resize", Rx);
        const Ax = (0, Bx.p)(vx.h, Rx);
        return () => {
          Tx.current = null, Kx.disconnect(), clearInterval(tx), window.removeEventListener("resize", Rx), Ax()
        }
      }), [xx, Ex, Hx, rx]), (0, Kx.useLayoutEffect)((() => {
        var xx;
        null === (xx = Tx.current) || void 0 === xx || xx.call(Tx)
      }), [ox.top, ox.belowToasts]), ox
    }
  },
  11703: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => jx,
      h: () => Zx,
      i: () => Px,
      m: () => hx
    });
    const Kx = {
      reason: "matchNotKept"
    };
    const rx = "replays/m/",
      vx = "A-Za-z0-9_",
      Bx = new RegExp(`^${rx.replace(/\//g,"\\/")}\\d{8}\\/[${vx}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var ox = Hx(727),
      fx = Hx(1834),
      cx = Hx(127),
      Tx = Hx(1331),
      px = Hx(11706);

    function hx() {
      const xx = cx.currentUrl.getSearchParam(cx.MATCH_REPLAY_PARAM);
      return null === xx ? null : (cx.currentUrl.removeSearchParam(cx.MATCH_REPLAY_PARAM), function(xx) {
        return "string" === typeof xx && Bx.test(xx)
      }(xx) ? xx : null)
    }

    function Px() {
      return cx.currentUrl.getSearchParam(cx.MATCH_REPLAY_PARAM)
    }

    function Zx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px();
      if (null === Ex) return xx;
      const Hx = new URL(xx, window.location.origin);
      return Hx.searchParams.set(cx.MATCH_REPLAY_PARAM, Ex), Hx.pathname + Hx.search + Hx.hash
    }
    async function jx(xx) {
      (0, px.h)(px.e.matchDownloading);
      try {
        return {
          bytes: await fx.d.getMatchReplay(await Tx.userContextManager.getCurrentUserContext(), xx),
          source: {
            fileName: xx.slice(xx.lastIndexOf("/") + 1)
          }
        }
      } catch (Hx) {
        const xx = Hx instanceof ox.c && 435 === Hx.httpCode && ("object" === typeof(Ex = Hx.responseBody) && null !== Ex && Ex.reason === Kx.reason) ? px.e.matchNotKept : px.e.matchDownloadFailed;
        throw new Error(xx.text, {
          cause: Hx
        })
      } finally {
        (0, px.g)(px.e.matchDownloading)
      }
      var Ex
    }
  },
  37661: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox,
      c: () => vx,
      f: () => rx
    });
    let Kx = "/";

    function rx(xx) {
      Kx = xx
    }

    function vx() {
      return Kx
    }
    let Bx = !1;
    async function ox(xx, Ex) {
      if (!Bx) {
        Bx = !0;
        try {
          const [{
            reloadBloxd: Kx
          }, {
            NotificationProvider: rx
          }] = await Promise.all([Promise.resolve().then((() => Hx(2185))), Promise.resolve().then((() => Hx(1662)))]);
          if (!xx || !0 === await rx.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Kx(Ex)
        } catch (Kx) {
          console.error("Leaving the replay failed", Kx)
        }
        Bx = !1
      }
    }
  },
  37659: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      f: () => Bx
    });
    var Kx = Hx(2437),
      rx = Hx(1662);
    async function vx(xx) {
      return !0 === await rx.NotificationProvider.showPromptPopup({
        title: xx,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function Bx(xx) {
      return null === Kx.gameBridge.latest("connectedGame").websocketUrl || vx(xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);