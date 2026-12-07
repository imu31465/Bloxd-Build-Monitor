export const id = 195;
export const ids = [195];
export const modules = {
  37068: (xx, px, gx) => {
    gx.d(px, {
      b: () => Dx,
      f: () => Jx,
      i: () => Kx,
      l: () => Qx
    });
    var Zx = gx(74),
      Px = gx(475),
      Ux = gx(3876),
      bx = gx(1770),
      Fx = gx(1693),
      fx = gx(1429),
      zx = gx(24),
      kx = gx(37072),
      sx = gx(37076),
      ax = gx(37105);
    const wx = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Nx(xx, px) {
      const gx = 0 === xx.kills ? null : px(1 === xx.kills && xx.finalKill ? "postMatch:potgFinalKill" : wx[Math.min(xx.kills, wx.length - 1)]);
      if (0 === xx.beds) return null !== gx && void 0 !== gx ? gx : "";
      if (null === gx) return 1 === xx.beds ? px("postMatch:potgBedBreak") : px("postMatch:potgBedBreaks", {
        count: String(xx.beds)
      });
      const Zx = 1 === xx.beds ? px("postMatch:potgBedBreakJoined") : px("postMatch:potgBedBreaks", {
        count: String(xx.beds)
      });
      return px("postMatch:potgKillsAndBeds", {
        kills: gx,
        beds: Zx
      })
    }
    var lx = gx(37107),
      Ix = gx(1764),
      cx = gx(37116),
      vx = gx(3995),
      dx = gx(5741),
      Yx = gx(32);
    const qx = "--below-hud",
      hx = `.InGameUi .${cx.i}`,
      nx = [`${hx} .UiRequests`, `${hx} .${dx.d}`, `body > .${dx.f}`, ".InGameUi .ChatInputWrapper"],
      ox = [".InGameUi .Chat"],
      Lx = "data-hidden-under-hud";

    function Tx(xx, px) {
      (0, Zx.useLayoutEffect)((() => {
        const gx = xx.current;
        if (!px || null === gx) return;
        const Zx = new ResizeObserver((() => {
          bx()
        }));
        let Px = [];

        function Ux(xx) {
          return xx.map((xx => document.querySelector(xx))).filter((xx => null !== xx))
        }

        function bx() {
          var xx;
          const px = function() {
              const xx = Ux(nx),
                px = [...xx, ...Ux(ox)];
              for (const gx of px) Px.includes(gx) || Zx.observe(gx);
              for (const gx of Px) px.includes(gx) || Zx.unobserve(gx);
              return Px = px, xx
            }(),
            bx = gx.offsetParent;
          if (gx.style.removeProperty(qx), gx.removeAttribute(Lx), null === bx) return;
          const Fx = gx.getBoundingClientRect(),
            fx = bx.getBoundingClientRect(),
            zx = function(xx, px, gx) {
              const Zx = px.filter((px => px.height > 0 && px.left < xx.right && px.right > xx.left));
              let Px = xx.top,
                Ux = !1;
              for (let bx = 0; bx <= Zx.length; bx++) {
                const px = Px + xx.height,
                  gx = Zx.filter((xx => xx.top < px && xx.bottom + cx.c > Px));
                if (0 === gx.length) break;
                Px = Math.max(...gx.map((xx => xx.bottom + cx.c))), Ux = !0
              }
              return Ux ? Math.ceil(Px - gx.top) : null
            }(Fx, px.map((xx => xx.getBoundingClientRect())), fx);
          if (null === zx) return;
          gx.style.setProperty(qx, `${zx}px`);
          const kx = null === (xx = document.querySelector(".InGameUi .JoystickBase")) || void 0 === xx ? void 0 : xx.getBoundingClientRect(),
            sx = fx.top + zx;
          (void 0 !== kx && kx.height > 0 && kx.left < Fx.right && kx.right > Fx.left && kx.top < sx + Fx.height && kx.bottom > sx || zx + Fx.height > .5 * fx.height + cx.c) && gx.setAttribute(Lx, "")
        }
        Zx.observe(gx);
        for (const xx of document.querySelectorAll(`${hx}, ${hx} .${cx.m}`)) Zx.observe(xx);
        bx();
        const Fx = setInterval(bx, 1e3);
        window.addEventListener("resize", bx);
        const fx = (0, Yx.n)(vx.h, bx);
        return () => {
          Zx.disconnect(), clearInterval(Fx), window.removeEventListener("resize", bx), fx(), gx.style.removeProperty(qx), gx.removeAttribute(Lx)
        }
      }), [xx, px])
    }
    gx(2371);
    var Cx = gx(1526);
    let Hx = null;
    const Bx = new Set;

    function ex(xx) {
      Hx = xx;
      for (const px of Bx) px()
    }

    function Xx() {
      const xx = Qx(),
        px = function() {
          const [xx, px] = (0, Zx.useState)(Hx);
          return (0, Zx.useEffect)((() => {
            const xx = () => {
              px(Hx)
            };
            return Bx.add(xx), xx(), () => {
              Bx.delete(xx)
            }
          }), []), xx
        }(),
        gx = (0, lx.e)(),
        Px = (0, kx.d)(),
        {
          isUiHidden: Ux
        } = (0, zx.p)(["isUiHidden"]);
      return null === xx || px === xx.key || gx || Px || Ux ? null : xx
    }

    function yx() {
      const {
        isTouchScreen: xx,
        openEverythingMenuName: px
      } = (0, zx.p)(["isTouchScreen", "openEverythingMenuName"]);
      return !xx && null !== px && px !== Px.k.SHOP
    }
    const Dx = (0, Zx.memo)((function() {
      const xx = Xx(),
        px = yx(),
        gx = null !== xx && !px,
        Px = (0, Zx.useRef)(null);
      return Tx(Px, gx), gx ? (0, Cx.jsx)("div", {
        ref: Px,
        className: "MatchReplayCardStandalone",
        children: (0, Cx.jsx)(Kx, {
          offer: xx,
          escHint: !0,
          close: () => {
            ex(xx.key)
          }
        })
      }) : null
    }));

    function Jx() {
      const xx = Xx(),
        px = yx(),
        {
          crosshairGameView: gx
        } = (0, zx.p)(["crosshairGameView"]);
      return null === xx || !px || gx ? null : (0, Cx.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Cx.jsx)(Kx, {
          offer: xx,
          close: () => {
            ex(xx.key)
          }
        })
      })
    }

    function Qx() {
      const xx = (0, Ux.p)("matchReplay");
      return null !== xx && (0, sx.e)(xx.key) ? null : xx
    }

    function Kx(xx) {
      let {
        offer: px,
        close: gx,
        escHint: Zx = !1
      } = xx;
      const {
        t: Px
      } = (0, fx.D)(), Ux = (0, Ix.h)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: kx
      } = (0, zx.p)(["isTouchScreen"]);
      return (0, Cx.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== px.play && (0, Cx.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Cx.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Px("postMatch:playOfTheGame", {
              name: px.play.name
            })
          }), (0, Cx.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Nx(px.play, Px)
          })]
        }), (0, Cx.jsxs)(bx.j, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, sx.k)(px.key).catch(ax.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [Zx && Ux && !kx && (0, Cx.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, Cx.jsx)(Fx.b, {
            name: "play"
          }), " ", null !== px.play ? Px("postMatch:watch") : Px("postMatch:watchMatch")]
        }), void 0 !== gx && (0, Cx.jsx)(bx.m, {
          className: "MatchReplayCardClose",
          onClick: gx,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  37107: (xx, px, gx) => {
    gx.d(px, {
      b: () => Nx,
      c: () => lx,
      e: () => fx,
      g: () => kx,
      k: () => wx
    });
    var Zx = gx(74),
      Px = gx(1544),
      Ux = gx(24);
    let bx = !1;
    const Fx = new Px.d;

    function fx() {
      const [xx, px] = (0, Zx.useState)(bx);
      return (0, Zx.useEffect)((() => (px(bx), Fx.add(px))), []), xx
    }
    const zx = 800;

    function kx(xx) {
      return function(xx) {
        const [px, gx] = (0, Zx.useState)((() => performance.now() >= xx));
        return (0, Zx.useEffect)((() => {
          const px = xx - performance.now();
          if (px <= 0) return void gx(!0);
          const Zx = window.setTimeout((() => {
            gx(!0)
          }), px);
          return () => {
            window.clearTimeout(Zx)
          }
        }), [xx]), px
      }(xx + zx)
    }
    let sx = 0,
      ax = 0;

    function wx(xx) {
      (0, Zx.useEffect)((() => {
        if (xx) return Ix(sx + 1, ax), () => {
          Ix(sx - 1, ax)
        }
      }), [xx])
    }

    function Nx(xx) {
      (0, Zx.useEffect)((() => {
        if (xx) return Ux.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Ux.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [xx])
    }

    function lx(xx) {
      (0, Zx.useEffect)((() => {
        if (xx) return Ix(sx, ax + 1), () => {
          Ix(sx, ax - 1)
        }
      }), [xx])
    }

    function Ix(xx, px) {
      sx = xx, ax = px, Ux.e.set({
        isUiHiddenByPostMatch: xx > 0
      });
      const gx = xx + px > 0;
      gx !== bx && (bx = gx, Fx.forEach((xx => {
        xx(gx)
      })))
    }
  },
  37089: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(37095);

    function Px() {
      return (0, Zx.d)("Leave current game and play recording?")
    }
  },
  37105: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      d: () => Fx,
      f: () => bx
    });
    var Zx = gx(1648),
      Px = gx(11341);
    const Ux = "Failed to load recording";

    function bx(xx, px, gx) {
      var Ux;
      console.error(px), Zx.NotificationProvider.showAlertPopup({
        title: xx,
        subtitle: null !== (Ux = (0, Px.m)(px)) && void 0 !== Ux ? Ux : gx,
        confirmText: "OK"
      })
    }

    function Fx(xx) {
      bx(Ux, xx, Px.c.cantOpen.text)
    }
  },
  37083: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      g: () => sx,
      j: () => wx
    });
    var Zx = gx(74),
      Px = gx(2406),
      Ux = gx(37087),
      bx = gx(488);
    const Fx = "Someone";
    class fx {
      constructor(xx, px) {
        this.found = xx, this.scope = px, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = xx.me, this.myTeam = null === xx.me ? void 0 : xx.teams.get(xx.me), this.subject = xx.ownRecording || "me" === px ? xx.me : null
      }
      shows(xx) {
        const {
          me: px,
          myTeam: gx
        } = this, Zx = "me" === this.scope;
        switch (xx.kind) {
          case "kill":
            return !Zx || xx.killer === px || xx.victim === px;
          case "death":
            return !Zx || xx.victim === px;
          case "bed":
            return !Zx || xx.breaker === px || xx.team === gx;
          case "feed":
            return !Zx || xx.actor === px || xx.targetId === px;
          case "armour":
            return !Zx && !this.found.ownRecording || xx.player === px;
          case "upgrade":
            return !Zx && !this.found.ownRecording || xx.team === gx
        }
      }
      marker(xx) {
        const {
          subject: px
        } = this, gx = null === px ? void 0 : this.myTeam;
        switch (xx.kind) {
          case "kill": {
            const gx = xx.streak > 0 ? ` \xb7 ${xx.streak} kill streak` : "",
              Zx = `${xx.finalKill?"Final kill: ":""}${this.name(xx.killer)} eliminated ${this.name(xx.victim,"you")}${gx}`;
            if (xx.victim === px) return {
              Hs: xx.Hs,
              icon: "skull",
              tone: "bad",
              label: Zx
            };
            const Px = xx.finalKill ? "star" : xx.streak > 0 ? "fire" : "swords";
            return {
              Hs: xx.Hs,
              icon: Px,
              tone: xx.killer === px ? "good" : "neutral",
              label: Zx
            }
          }
          case "death":
            return {
              Hs: xx.Hs, icon: "skull", tone: xx.victim === px ? "bad" : "neutral", label: `${this.name(xx.victim)} died`
            };
          case "bed": {
            var Zx;
            const Px = null === xx.breaker ? null !== (Zx = xx.breakerName) && void 0 !== Zx ? Zx : "Something" : this.name(xx.breaker),
              Ux = xx.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,bx.N)(xx.team)} bed`,
              Fx = xx.team === gx ? "bad" : xx.breaker === px && null !== px ? "good" : "neutral";
            return {
              Hs: xx.Hs,
              icon: "hammer",
              tone: Fx,
              label: `${Px} broke ${Ux}`
            }
          }
          case "feed": {
            const px = null === xx.targetId ? xx.targetName : this.name(xx.targetId, "you"),
              gx = null === px ? "" : ` \u2192 ${px}`,
              Zx = "" === xx.withItem ? "" : ` (${xx.withItem})`;
            return {
              Hs: xx.Hs,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(xx.actor)}${gx}${Zx}`
            }
          }
          case "armour":
            return {
              Hs: xx.Hs, icon: "shield", tone: xx.player === px ? "good" : "neutral", label: `${this.name(xx.player)} got ${xx.material} armour`
            };
          case "upgrade": {
            const px = xx.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,bx.N)(xx.team)} team`;
            return {
              Hs: xx.Hs,
              icon: "angles-up",
              tone: xx.team === gx ? "good" : "neutral",
              label: `${px} upgraded armour to ${xx.tier}`
            }
          }
        }
      }
      name(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return xx === this.me && this.found.ownRecording ? px : this.found.names.get(xx) || Fx
      }
    }
    var zx = gx(1544);
    const kx = new class {
      constructor(xx, px, gx) {
        this.scan = xx, this.replayId = px, this.playbackMark = gx, this.listeners = new zx.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(xx, px) {
        var gx, Zx;
        const Px = ++this.opens;
        this.opening.add(Px), this.crop = null;
        const Ux = this.startScan(xx, Px);
        try {
          await px()
        } catch (zx) {
          var bx;
          throw this.opening.delete(Px), null === (bx = this.scanning.get(Px)) || void 0 === bx || bx.abort(), this.showSettled(), zx
        }
        this.opening.delete(Px);
        const Fx = this.replayId(),
          fx = this.playbackMark();
        null !== Fx && Px > (null !== (gx = null === (Zx = this.settled) || void 0 === Zx ? void 0 : Zx.open) && void 0 !== gx ? gx : this.shownOpen) && (this.settled = {
          open: Px,
          replayId: Fx,
          scan: Ux,
          openedMark: fx
        }), this.showSettled()
      }
      noteCrop(xx, px, gx) {
        var Zx;
        const Px = (null === (Zx = this.shown) || void 0 === Zx ? void 0 : Zx.replayId) === xx ? this.shown : null;
        this.crop = Px && {
          fromId: xx,
          scan: Px.scan,
          crops: [...Px.crops, {
            start: px,
            end: gx
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(xx) {
        const {
          crop: px
        } = this;
        null !== px && null !== xx && xx !== px.fromId && (this.crop = null, this.show(xx, px.scan, px.crops, null))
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
      chooseScope(xx, px) {
        var gx;
        (null === (gx = this.shown) || void 0 === gx ? void 0 : gx.replayId) === xx && (this.shown.scan.scope = px, this.changed())
      }
      subscribe(xx) {
        return this.listeners.add(xx)
      }
      startScan(xx, px) {
        const gx = {
            found: null,
            scope: null
          },
          Zx = new AbortController;
        return this.scanning.set(px, Zx), this.scan(xx, Zx.signal).then((xx => {
          var px;
          gx.found = xx, (null === (px = this.shown) || void 0 === px ? void 0 : px.scan) === gx && this.show(this.shown.replayId, gx, this.shown.crops, this.shown.openedMark)
        }), (xx => {
          console.error(xx)
        })).finally((() => {
          this.scanning.delete(px)
        })), gx
      }
      showSettled() {
        const {
          settled: xx
        } = this;
        if (null !== xx && ![...this.opening].some((px => px > xx.open)) && (this.settled = null, this.replayId() === xx.replayId)) {
          for (const [px, gx] of this.scanning) px < xx.open && gx.abort();
          this.shownOpen = xx.open, this.show(xx.replayId, xx.scan, [], xx.openedMark)
        }
      }
      show(xx, px, gx, Zx) {
        const Px = px.found && gx.reduce(((xx, px) => function(xx, px, gx) {
          const Zx = xx.moments.filter((xx => xx.Hs >= px && xx.Hs <= gx)).map((xx => ({
            ...xx,
            Hs: xx.Hs - px
          })));
          return {
            ...xx,
            moments: Zx
          }
        }(xx, px.start, px.end)), px.found);
        this.shown = {
          replayId: xx,
          scan: px,
          crops: gx,
          moments: Px,
          openedMark: Zx
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((xx => {
          xx()
        }))
      }
    }((async function(xx, px) {
      var Zx;
      if (xx.byteLength > (null !== (Zx = (0, Ux.b)().maxBytes) && void 0 !== Zx ? Zx : 1 / 0)) return null;
      const Px = xx.slice(),
        bx = await gx.e(265).then((() => gx(45278)));
      if (px.aborted) return null;
      const Fx = new bx.default;
      return new Promise(((xx, gx) => {
        px.addEventListener("abort", (() => {
          Fx.terminate(), xx(null)
        })), Fx.onmessage = px => {
          Fx.terminate(), xx(px.data)
        }, Fx.onerror = xx => {
          Fx.terminate(), gx(new Error(`Reading the replay's moments failed: ${xx.message}`))
        }, Fx.postMessage(Px, [Px.buffer])
      }))
    }), (() => {
      var xx, px;
      return null !== (xx = null === (px = Px.gameBridge.latest("replay")) || void 0 === px ? void 0 : px.id) && void 0 !== xx ? xx : null
    }), (() => {
      var xx, px;
      return null !== (xx = null === (px = Px.gameBridge.latest("replayEdits")) || void 0 === px ? void 0 : px.playbackMark) && void 0 !== xx ? xx : null
    }));

    function sx(xx, px) {
      return kx.open(xx, (() => (0, Ux.b)().open(xx, px)))
    }

    function ax(xx, px, gx) {
      kx.noteCrop(xx, px, gx)
    }

    function wx(xx) {
      const [, px] = (0, Zx.useReducer)((xx => xx + 1), 0);
      (0, Zx.useEffect)((() => (px(), kx.subscribe(px))), []), (0, Zx.useEffect)((() => {
        kx.noteReplayId(xx)
      }), [xx]);
      const gx = kx.momentsFor(xx),
        Px = kx.openedMarkFor(xx),
        Ux = kx.scopeFor(xx),
        bx = null === gx || null === gx.me ? "all" : null !== Ux && void 0 !== Ux ? Ux : gx.ownRecording ? "me" : "all",
        zx = (0, Zx.useMemo)((() => null === gx ? [] : function(xx, px) {
          const gx = new fx(xx, null === xx.me ? "all" : px);
          return xx.moments.filter((xx => gx.shows(xx))).map((xx => gx.marker(xx)))
        }(gx, bx)), [gx, bx]),
        sx = (0, Zx.useCallback)((px => {
          null !== xx && kx.chooseScope(xx, px)
        }), [xx]);
      return (0, Zx.useMemo)((() => {
        if (null === gx || 0 === gx.moments.length) return null;
        const xx = null === gx.me ? null : gx.ownRecording ? "Me" : gx.names.get(gx.me) || Fx,
          px = gx.ownRecording ? null : Px;
        return {
          markers: zx,
          followed: xx,
          scope: bx,
          onScopeChange: sx,
          gameMark: px
        }
      }), [gx, zx, sx, Px, bx])
    }
  },
  37072: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(2473),
      Px = gx(5723);

    function Ux() {
      const xx = (0, Px.l)(),
        px = (0, Zx.f)("replay", (xx => null !== xx));
      return xx || px
    }
  },
  37076: (xx, px, gx) => {
    gx.d(px, {
      e: () => Nx,
      h: () => lx,
      k: () => Ix
    });
    var Zx = gx(2406),
      Px = gx(2431),
      Ux = gx(11332),
      bx = gx(11341),
      Fx = gx(5723),
      fx = gx(37083),
      zx = gx(37089),
      kx = gx(37102),
      sx = gx(1980);
    let ax = !1;
    const wx = new Set;

    function Nx(xx) {
      return wx.has(xx)
    }
    async function lx(xx) {
      await dx(await (0, Ux.e)(xx))
    }
    async function Ix(xx) {
      if (!ax && cx(xx)) {
        ax = !0;
        try {
          if (!await (0, zx.d)() || !cx(xx)) return;
          const gx = await (0, Ux.e)(xx).catch((px => {
            var gx;
            px instanceof Error && px.message === bx.c.matchNotKept.text && (wx.add(xx), (null === (gx = Px.d.values.matchReplay) || void 0 === gx ? void 0 : gx.key) === xx && Px.d.apply({
              matchReplay: null
            }));
            throw px
          }));
          if (!cx(xx)) return;
          (0, sx.g)();
          const {
            pathname: Zx,
            search: Fx
          } = window.location;
          Zx.startsWith("/play/") && (0, kx.f)(Zx + Fx);
          try {
            await dx(gx)
          } catch (px) {
            throw vx() && (0, kx.f)("/"), px
          }
        } finally {
          ax = !1
        }
      }
    }

    function cx(xx) {
      var px;
      return (null === (px = Px.d.values.matchReplay) || void 0 === px ? void 0 : px.key) === xx && vx() && !(0, Fx.g)()
    }

    function vx() {
      const {
        websocketUrl: xx,
        replay: px
      } = Zx.gameBridge.latest("connectedGame");
      return null !== xx && !px
    }
    async function dx(xx) {
      (0, Fx.i)(!0), await (0, fx.g)(xx.bytes, xx.source), Zx.gameBridge.send("setReplayPlaying", !0)
    }
  },
  36926: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(6098),
      Px = gx(6105);

    function Ux(xx) {
      let {
        children: px,
        showing: gx,
        globallyUniqueKey: Ux,
        alwaysMountChildren: bx = !1,
        doGameplayStartStopOnShow: Fx = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, Px.b)(!0, gx, Ux, fx), (0, Zx.c)(Fx, gx), gx || bx ? px : null
    }
  },
  37116: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      f: () => zx,
      i: () => kx,
      m: () => sx,
      p: () => ax,
      q: () => dx
    });
    var Zx = gx(74),
      Px = gx(4462),
      Ux = gx(3995),
      bx = gx(32),
      Fx = gx(5741);
    const fx = 8,
      zx = "InGameHeaderContainer",
      kx = "TopRightElements",
      sx = "TopRightAlerts";

    function ax(xx) {
      const [px] = (0, Px.c)(), [gx, Ux] = (0, Zx.useState)(!1);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const px = document.querySelector(`.${zx}`),
          gx = document.querySelector(`.${kx}`),
          Zx = () => {
            const Zx = xx.getBoundingClientRect(),
              Px = px ? px.getBoundingClientRect().right : 0,
              bx = gx ? gx.getBoundingClientRect().left : window.innerWidth,
              Fx = Zx.left < Px + fx,
              zx = Zx.right > bx - fx;
            Ux(Fx || zx)
          };
        Zx();
        const Px = new ResizeObserver(Zx);
        return Px.observe(xx), px && Px.observe(px), gx && Px.observe(gx), () => {
          Px.disconnect()
        }
      }), [xx, px]), gx
    }
    const wx = `.InGameUi .${zx}`,
      Nx = [wx, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      lx = `.InGameUi .${kx}`,
      Ix = `${lx} .${Fx.d}`,
      cx = 1e3,
      vx = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function dx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Fx, zx] = (0, Zx.useState)(vx), kx = (0, Zx.useRef)(null);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const Zx = new ResizeObserver((() => {
          Yx()
        }));
        Zx.observe(xx), px && px !== xx && Zx.observe(px);
        let Fx = [],
          ax = null;

        function vx(xx, px, gx) {
          zx((Zx => Zx.top === xx && Zx.bottom === px && Zx.belowToasts === gx ? Zx : {
            top: xx,
            bottom: px,
            belowToasts: gx
          }))
        }

        function dx(xx) {
          var gx, Zx;
          const Px = null !== (gx = null === px || void 0 === px || null === (Zx = px.offsetParent) || void 0 === Zx ? void 0 : Zx.getBoundingClientRect().top) && void 0 !== gx ? gx : 0;
          return Math.ceil(xx + fx / 2) - Math.round(Px)
        }

        function Yx() {
          var px;
          const Ux = xx.getBoundingClientRect(),
            bx = Math.ceil(Ux.bottom),
            zx = function() {
              var xx, px;
              const gx = Nx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              ax = Px ? document.querySelector(Ix) : null;
              const Ux = null === (xx = ax) || void 0 === xx ? void 0 : xx.closest(lx),
                bx = null === (px = ax) || void 0 === px ? void 0 : px.closest(`.${sx}`),
                fx = ax && Ux && bx ? [...gx, ax, Ux, bx] : gx;
              for (const Px of fx) Fx.includes(Px) || Zx.observe(Px);
              for (const Px of Fx) fx.includes(Px) || Zx.unobserve(Px);
              return Fx = fx, gx
            }(),
            kx = function(xx) {
              if (!ax) return null;
              const px = ax.getBoundingClientRect();
              return px.height <= 0 ? null : Array.from(ax.querySelectorAll(".NotificationToast")).some((px => {
                const gx = px.getBoundingClientRect();
                return gx.width > 0 && xx.left < gx.right + fx && xx.right > gx.left - fx
              })) ? dx(px.bottom) : null
            }(Ux),
            cx = zx.filter((xx => {
              const px = xx.getBoundingClientRect();
              return px.width > 0 && px.height > 0 && Ux.left < px.right + fx && Ux.right > px.left - fx
            }));
          if (0 === cx.length && !gx) return void vx(null, bx, kx);
          const Yx = zx.find((xx => xx.matches(wx)));
          vx(dx(Math.max(null !== (px = null === Yx || void 0 === Yx ? void 0 : Yx.getBoundingClientRect().bottom) && void 0 !== px ? px : 0, ...cx.map((xx => xx.getBoundingClientRect().bottom)))), bx, kx)
        }
        kx.current = Yx;
        const qx = setInterval(Yx, cx);
        Yx(), window.addEventListener("resize", Yx);
        const hx = (0, bx.n)(Ux.h, Yx);
        return () => {
          kx.current = null, Zx.disconnect(), clearInterval(qx), window.removeEventListener("resize", Yx), hx()
        }
      }), [xx, px, gx, Px]), (0, Zx.useLayoutEffect)((() => {
        var xx;
        null === (xx = kx.current) || void 0 === xx || xx.call(kx)
      }), [Fx.top, Fx.belowToasts]), Fx
    }
  },
  11332: (xx, px, gx) => {
    gx.d(px, {
      e: () => lx,
      g: () => Nx,
      h: () => wx,
      l: () => ax
    });
    const Zx = {
      reason: "matchNotKept"
    };
    const Px = "replays/m/",
      Ux = "A-Za-z0-9_",
      bx = new RegExp(`^${Px.replace(/\//g,"\\/")}\\d{8}\\/[${Ux}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Fx = gx(739),
      fx = gx(1834),
      zx = gx(127),
      kx = gx(1376),
      sx = gx(11341);

    function ax() {
      const xx = zx.currentUrl.getSearchParam(zx.MATCH_REPLAY_PARAM);
      return null === xx ? null : (zx.currentUrl.removeSearchParam(zx.MATCH_REPLAY_PARAM), function(xx) {
        return "string" === typeof xx && bx.test(xx)
      }(xx) ? xx : null)
    }

    function wx() {
      return zx.currentUrl.getSearchParam(zx.MATCH_REPLAY_PARAM)
    }

    function Nx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wx();
      if (null === px) return xx;
      const gx = new URL(xx, window.location.origin);
      return gx.searchParams.set(zx.MATCH_REPLAY_PARAM, px), gx.pathname + gx.search + gx.hash
    }
    async function lx(xx) {
      (0, sx.j)(sx.c.matchDownloading);
      try {
        return {
          bytes: await fx.e.getMatchReplay(await kx.userContextManager.getCurrentUserContext(), xx),
          source: {
            fileName: xx.slice(xx.lastIndexOf("/") + 1)
          }
        }
      } catch (gx) {
        const xx = gx instanceof Fx.b && 435 === gx.httpCode && ("object" === typeof(px = gx.responseBody) && null !== px && px.reason === Zx.reason) ? sx.c.matchNotKept : sx.c.matchDownloadFailed;
        throw new Error(xx.text, {
          cause: gx
        })
      } finally {
        (0, sx.f)(sx.c.matchDownloading)
      }
      var px
    }
  },
  37102: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      e: () => Ux,
      f: () => Px
    });
    let Zx = "/";

    function Px(xx) {
      Zx = xx
    }

    function Ux() {
      return Zx
    }
    let bx = !1;
    async function Fx(xx, px) {
      if (!bx) {
        bx = !0;
        try {
          const [{
            reloadBloxd: Zx
          }, {
            NotificationProvider: Px
          }] = await Promise.all([Promise.resolve().then((() => gx(2157))), Promise.resolve().then((() => gx(1648)))]);
          if (!xx || !0 === await Px.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Zx(px)
        } catch (Zx) {
          console.error("Leaving the replay failed", Zx)
        }
        bx = !1
      }
    }
  },
  37095: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      d: () => bx
    });
    var Zx = gx(2406),
      Px = gx(1648);
    async function Ux(xx) {
      return !0 === await Px.NotificationProvider.showPromptPopup({
        title: xx,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function bx(xx) {
      return null === Zx.gameBridge.latest("connectedGame").websocketUrl || Ux(xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);