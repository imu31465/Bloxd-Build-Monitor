export const id = 201;
export const ids = [201];
export const modules = {
  37515: (ff, tf, If) => {
    If.d(tf, {
      d: () => Rf,
      e: () => Pf,
      g: () => mf,
      i: () => yf
    });
    var bf = If(77),
      ef = If(440),
      Lf = If(3952),
      nf = If(1768),
      Ef = If(1686),
      af = If(1379),
      df = If(22),
      sf = If(37517),
      Df = If(37519),
      zf = If(37553);
    const uf = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Xf(ff, tf) {
      const If = 0 === ff.kills ? null : tf(1 === ff.kills && ff.finalKill ? "postMatch:potgFinalKill" : uf[Math.min(ff.kills, uf.length - 1)]);
      if (0 === ff.beds) return null !== If && void 0 !== If ? If : "";
      if (null === If) return 1 === ff.beds ? tf("postMatch:potgBedBreak") : tf("postMatch:potgBedBreaks", {
        count: String(ff.beds)
      });
      const bf = 1 === ff.beds ? tf("postMatch:potgBedBreakJoined") : tf("postMatch:potgBedBreaks", {
        count: String(ff.beds)
      });
      return tf("postMatch:potgKillsAndBeds", {
        kills: If,
        beds: bf
      })
    }
    var of = If(37562), Cf = If(1761), wf = If(37571), Uf = If(4089), Jf = If(5975), rf = If(28);
    const Tf = "--below-hud",
      Of = `.InGameUi .${wf.q}`,
      kf = [`${Of} .UiRequests`, `${Of} .${Jf.d}`, `body > .${Jf.e}`, ".InGameUi .ChatInputWrapper"],
      Kf = [".InGameUi .Chat"],
      lf = "data-hidden-under-hud";

    function Bf(ff, tf) {
      (0, bf.useLayoutEffect)((() => {
        const If = ff.current;
        if (!tf || null === If) return;
        const bf = new ResizeObserver((() => {
          nf()
        }));
        let ef = [];

        function Lf(ff) {
          return ff.map((ff => document.querySelector(ff))).filter((ff => null !== ff))
        }

        function nf() {
          var ff;
          const tf = function() {
              const ff = Lf(kf),
                tf = [...ff, ...Lf(Kf)];
              for (const If of tf) ef.includes(If) || bf.observe(If);
              for (const If of ef) tf.includes(If) || bf.unobserve(If);
              return ef = tf, ff
            }(),
            nf = If.offsetParent;
          if (If.style.removeProperty(Tf), If.removeAttribute(lf), null === nf) return;
          const Ef = If.getBoundingClientRect(),
            af = nf.getBoundingClientRect(),
            df = function(ff, tf, If) {
              const bf = tf.filter((tf => tf.height > 0 && tf.left < ff.right && tf.right > ff.left));
              let ef = ff.top,
                Lf = !1;
              for (let nf = 0; nf <= bf.length; nf++) {
                const tf = ef + ff.height,
                  If = bf.filter((ff => ff.top < tf && ff.bottom + wf.m > ef));
                if (0 === If.length) break;
                ef = Math.max(...If.map((ff => ff.bottom + wf.m))), Lf = !0
              }
              return Lf ? Math.ceil(ef - If.top) : null
            }(Ef, tf.map((ff => ff.getBoundingClientRect())), af);
          if (null === df) return;
          If.style.setProperty(Tf, `${df}px`);
          const sf = null === (ff = document.querySelector(".InGameUi .JoystickBase")) || void 0 === ff ? void 0 : ff.getBoundingClientRect(),
            Df = af.top + df;
          (void 0 !== sf && sf.height > 0 && sf.left < Ef.right && sf.right > Ef.left && sf.top < Df + Ef.height && sf.bottom > Df || df + Ef.height > .5 * af.height + wf.m) && If.setAttribute(lf, "")
        }
        bf.observe(If);
        for (const ff of document.querySelectorAll(`${Of}, ${Of} .${wf.r}`)) bf.observe(ff);
        nf();
        const Ef = setInterval(nf, 1e3);
        window.addEventListener("resize", nf);
        const af = (0, rf.g)(Uf.i, nf);
        return () => {
          bf.disconnect(), clearInterval(Ef), window.removeEventListener("resize", nf), af(), If.style.removeProperty(Tf), If.removeAttribute(lf)
        }
      }), [ff, tf])
    }
    If(2381);
    var Qf = If(1474);
    let Yf = null;
    const Af = new Set;

    function Sf(ff) {
      Yf = ff;
      for (const tf of Af) tf()
    }

    function Vf() {
      const ff = yf(),
        tf = function() {
          const [ff, tf] = (0, bf.useState)(Yf);
          return (0, bf.useEffect)((() => {
            const ff = () => {
              tf(Yf)
            };
            return Af.add(ff), ff(), () => {
              Af.delete(ff)
            }
          }), []), ff
        }(),
        If = (0, of.h)(),
        ef = (0, sf.b)(),
        {
          isUiHidden: Lf
        } = (0, df.m)(["isUiHidden"]);
      return null === ff || tf === ff.key || If || ef || Lf ? null : ff
    }

    function jf() {
      const {
        isTouchScreen: ff,
        openEverythingMenuName: tf
      } = (0, df.m)(["isTouchScreen", "openEverythingMenuName"]);
      return !ff && null !== tf && tf !== ef.r.SHOP
    }
    const Rf = (0, bf.memo)((function() {
      const ff = Vf(),
        tf = jf(),
        If = null !== ff && !tf,
        ef = (0, bf.useRef)(null);
      return Bf(ef, If), If ? (0, Qf.jsx)("div", {
        ref: ef,
        className: "MatchReplayCardStandalone",
        children: (0, Qf.jsx)(mf, {
          offer: ff,
          escHint: !0,
          close: () => {
            Sf(ff.key)
          }
        })
      }) : null
    }));

    function Pf() {
      const ff = Vf(),
        tf = jf(),
        {
          crosshairGameView: If
        } = (0, df.m)(["crosshairGameView"]);
      return null === ff || !tf || If ? null : (0, Qf.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Qf.jsx)(mf, {
          offer: ff,
          close: () => {
            Sf(ff.key)
          }
        })
      })
    }

    function yf() {
      const ff = (0, Lf.j)("matchReplay");
      return null !== ff && (0, Df.c)(ff.key) ? null : ff
    }

    function mf(ff) {
      let {
        offer: tf,
        close: If,
        escHint: bf = !1
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), Lf = (0, Cf.f)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: sf
      } = (0, df.m)(["isTouchScreen"]);
      return (0, Qf.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== tf.play && (0, Qf.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Qf.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: ef("postMatch:playOfTheGame", {
              name: tf.play.name
            })
          }), (0, Qf.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Xf(tf.play, ef)
          })]
        }), (0, Qf.jsxs)(nf.k, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, Df.g)(tf.key).catch(zf.c)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [bf && Lf && !sf && (0, Qf.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, Qf.jsx)(Ef.b, {
            name: "play"
          }), " ", null !== tf.play ? ef("postMatch:watch") : ef("postMatch:watchMatch")]
        }), void 0 !== If && (0, Qf.jsx)(nf.o, {
          className: "MatchReplayCardClose",
          onClick: If,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  37562: (ff, tf, If) => {
    If.d(tf, {
      b: () => Xf,
      e: () => of,
      h: () => af,
      k: () => sf,
      o: () => uf
    });
    var bf = If(77),
      ef = If(1487),
      Lf = If(22);
    let nf = !1;
    const Ef = new ef.c;

    function af() {
      const [ff, tf] = (0, bf.useState)(nf);
      return (0, bf.useEffect)((() => (tf(nf), Ef.add(tf))), []), ff
    }
    const df = 800;

    function sf(ff) {
      return function(ff) {
        const [tf, If] = (0, bf.useState)((() => performance.now() >= ff));
        return (0, bf.useEffect)((() => {
          const tf = ff - performance.now();
          if (tf <= 0) return void If(!0);
          const bf = window.setTimeout((() => {
            If(!0)
          }), tf);
          return () => {
            window.clearTimeout(bf)
          }
        }), [ff]), tf
      }(ff + df)
    }
    let Df = 0,
      zf = 0;

    function uf(ff) {
      (0, bf.useEffect)((() => {
        if (ff) return Cf(Df + 1, zf), () => {
          Cf(Df - 1, zf)
        }
      }), [ff])
    }

    function Xf(ff) {
      (0, bf.useEffect)((() => {
        if (ff) return Lf.c.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Lf.c.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ff])
    }

    function of(ff) {
      (0, bf.useEffect)((() => {
        if (ff) return Cf(Df, zf + 1), () => {
          Cf(Df, zf - 1)
        }
      }), [ff])
    }

    function Cf(ff, tf) {
      Df = ff, zf = tf, Lf.c.set({
        isUiHiddenByPostMatch: ff > 0
      });
      const If = ff + tf > 0;
      If !== nf && (nf = If, Ef.forEach((ff => {
        ff(If)
      })))
    }
  },
  37538: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef
    });
    var bf = If(37541);

    function ef() {
      return (0, bf.d)("Leave current game and play recording?")
    }
  },
  37553: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      c: () => Ef,
      f: () => nf
    });
    var bf = If(1641),
      ef = If(11505);
    const Lf = "Failed to load recording";

    function nf(ff, tf, If) {
      var Lf;
      console.error(tf), bf.NotificationProvider.showAlertPopup({
        title: ff,
        subtitle: null !== (Lf = (0, ef.m)(tf)) && void 0 !== Lf ? Lf : If,
        confirmText: "OK"
      })
    }

    function Ef(ff) {
      nf(Lf, ff, ef.c.cantOpen.text)
    }
  },
  37528: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf,
      f: () => Df,
      h: () => uf
    });
    var bf = If(77),
      ef = If(2412),
      Lf = If(37531),
      nf = If(452);
    const Ef = "Someone";
    class af {
      constructor(ff, tf) {
        this.found = ff, this.scope = tf, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ff.me, this.myTeam = null === ff.me ? void 0 : ff.teams.get(ff.me), this.subject = ff.ownRecording || "me" === tf ? ff.me : null
      }
      shows(ff) {
        const {
          me: tf,
          myTeam: If
        } = this, bf = "me" === this.scope;
        switch (ff.kind) {
          case "kill":
            return !bf || ff.killer === tf || ff.victim === tf;
          case "death":
            return !bf || ff.victim === tf;
          case "bed":
            return !bf || ff.breaker === tf || ff.team === If;
          case "feed":
            return !bf || ff.actor === tf || ff.targetId === tf;
          case "armour":
            return !bf && !this.found.ownRecording || ff.player === tf;
          case "upgrade":
            return !bf && !this.found.ownRecording || ff.team === If
        }
      }
      marker(ff) {
        const {
          subject: tf
        } = this, If = null === tf ? void 0 : this.myTeam;
        switch (ff.kind) {
          case "kill": {
            const If = ff.streak > 0 ? ` \xb7 ${ff.streak} kill streak` : "",
              bf = `${ff.finalKill?"Final kill: ":""}${this.name(ff.killer)} eliminated ${this.name(ff.victim,"you")}${If}`;
            if (ff.victim === tf) return {
              tD: ff.tD,
              icon: "skull",
              tone: "bad",
              label: bf
            };
            const ef = ff.finalKill ? "star" : ff.streak > 0 ? "fire" : "swords";
            return {
              tD: ff.tD,
              icon: ef,
              tone: ff.killer === tf ? "good" : "neutral",
              label: bf
            }
          }
          case "death":
            return {
              tD: ff.tD, icon: "skull", tone: ff.victim === tf ? "bad" : "neutral", label: `${this.name(ff.victim)} died`
            };
          case "bed": {
            var bf;
            const ef = null === ff.breaker ? null !== (bf = ff.breakerName) && void 0 !== bf ? bf : "Something" : this.name(ff.breaker),
              Lf = ff.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,nf.H)(ff.team)} bed`,
              Ef = ff.team === If ? "bad" : ff.breaker === tf && null !== tf ? "good" : "neutral";
            return {
              tD: ff.tD,
              icon: "hammer",
              tone: Ef,
              label: `${ef} broke ${Lf}`
            }
          }
          case "feed": {
            const tf = null === ff.targetId ? ff.targetName : this.name(ff.targetId, "you"),
              If = null === tf ? "" : ` \u2192 ${tf}`,
              bf = "" === ff.withItem ? "" : ` (${ff.withItem})`;
            return {
              tD: ff.tD,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ff.actor)}${If}${bf}`
            }
          }
          case "armour":
            return {
              tD: ff.tD, icon: "shield", tone: ff.player === tf ? "good" : "neutral", label: `${this.name(ff.player)} got ${ff.material} armour`
            };
          case "upgrade": {
            const tf = ff.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,nf.H)(ff.team)} team`;
            return {
              tD: ff.tD,
              icon: "angles-up",
              tone: ff.team === If ? "good" : "neutral",
              label: `${tf} upgraded armour to ${ff.tier}`
            }
          }
        }
      }
      name(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ff === this.me && this.found.ownRecording ? tf : this.found.names.get(ff) || Ef
      }
    }
    var df = If(1487);
    const sf = new class {
      constructor(ff, tf, If) {
        this.scan = ff, this.replayId = tf, this.playbackMark = If, this.listeners = new df.c, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ff, tf) {
        var If, bf;
        const ef = ++this.opens;
        this.opening.add(ef), this.crop = null;
        const Lf = this.startScan(ff, ef);
        try {
          await tf()
        } catch (df) {
          var nf;
          throw this.opening.delete(ef), null === (nf = this.scanning.get(ef)) || void 0 === nf || nf.abort(), this.showSettled(), df
        }
        this.opening.delete(ef);
        const Ef = this.replayId(),
          af = this.playbackMark();
        null !== Ef && ef > (null !== (If = null === (bf = this.settled) || void 0 === bf ? void 0 : bf.open) && void 0 !== If ? If : this.shownOpen) && (this.settled = {
          open: ef,
          replayId: Ef,
          scan: Lf,
          openedMark: af
        }), this.showSettled()
      }
      noteCrop(ff, tf, If) {
        var bf;
        const ef = (null === (bf = this.shown) || void 0 === bf ? void 0 : bf.replayId) === ff ? this.shown : null;
        this.crop = ef && {
          fromId: ff,
          scan: ef.scan,
          crops: [...ef.crops, {
            start: tf,
            end: If
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ff) {
        const {
          crop: tf
        } = this;
        null !== tf && null !== ff && ff !== tf.fromId && (this.crop = null, this.show(ff, tf.scan, tf.crops, null))
      }
      momentsFor(ff) {
        return null !== this.shown && this.shown.replayId === ff ? this.shown.moments : null
      }
      scopeFor(ff) {
        return null !== this.shown && this.shown.replayId === ff ? this.shown.scan.scope : null
      }
      openedMarkFor(ff) {
        return null !== this.shown && this.shown.replayId === ff ? this.shown.openedMark : null
      }
      chooseScope(ff, tf) {
        var If;
        (null === (If = this.shown) || void 0 === If ? void 0 : If.replayId) === ff && (this.shown.scan.scope = tf, this.changed())
      }
      subscribe(ff) {
        return this.listeners.add(ff)
      }
      startScan(ff, tf) {
        const If = {
            found: null,
            scope: null
          },
          bf = new AbortController;
        return this.scanning.set(tf, bf), this.scan(ff, bf.signal).then((ff => {
          var tf;
          If.found = ff, (null === (tf = this.shown) || void 0 === tf ? void 0 : tf.scan) === If && this.show(this.shown.replayId, If, this.shown.crops, this.shown.openedMark)
        }), (ff => {
          console.error(ff)
        })).finally((() => {
          this.scanning.delete(tf)
        })), If
      }
      showSettled() {
        const {
          settled: ff
        } = this;
        if (null !== ff && ![...this.opening].some((tf => tf > ff.open)) && (this.settled = null, this.replayId() === ff.replayId)) {
          for (const [tf, If] of this.scanning) tf < ff.open && If.abort();
          this.shownOpen = ff.open, this.show(ff.replayId, ff.scan, [], ff.openedMark)
        }
      }
      show(ff, tf, If, bf) {
        const ef = tf.found && If.reduce(((ff, tf) => function(ff, tf, If) {
          const bf = ff.moments.filter((ff => ff.tD >= tf && ff.tD <= If)).map((ff => ({
            ...ff,
            tD: ff.tD - tf
          })));
          return {
            ...ff,
            moments: bf
          }
        }(ff, tf.start, tf.end)), tf.found);
        this.shown = {
          replayId: ff,
          scan: tf,
          crops: If,
          moments: ef,
          openedMark: bf
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ff => {
          ff()
        }))
      }
    }((async function(ff, tf) {
      var bf;
      if (ff.byteLength > (null !== (bf = (0, Lf.d)().maxBytes) && void 0 !== bf ? bf : 1 / 0)) return null;
      const ef = ff.slice(),
        nf = await If.e(269).then((() => If(43498)));
      if (tf.aborted) return null;
      const Ef = new nf.default;
      return new Promise(((ff, If) => {
        tf.addEventListener("abort", (() => {
          Ef.terminate(), ff(null)
        })), Ef.onmessage = tf => {
          Ef.terminate(), ff(tf.data)
        }, Ef.onerror = ff => {
          Ef.terminate(), If(new Error(`Reading the replay's moments failed: ${ff.message}`))
        }, Ef.postMessage(ef, [ef.buffer])
      }))
    }), (() => {
      var ff, tf;
      return null !== (ff = null === (tf = ef.gameBridge.latest("replay")) || void 0 === tf ? void 0 : tf.id) && void 0 !== ff ? ff : null
    }), (() => {
      var ff, tf;
      return null !== (ff = null === (tf = ef.gameBridge.latest("replayEdits")) || void 0 === tf ? void 0 : tf.playbackMark) && void 0 !== ff ? ff : null
    }));

    function Df(ff, tf) {
      return sf.open(ff, (() => (0, Lf.d)().open(ff, tf)))
    }

    function zf(ff, tf, If) {
      sf.noteCrop(ff, tf, If)
    }

    function uf(ff) {
      const [, tf] = (0, bf.useReducer)((ff => ff + 1), 0);
      (0, bf.useEffect)((() => (tf(), sf.subscribe(tf))), []), (0, bf.useEffect)((() => {
        sf.noteReplayId(ff)
      }), [ff]);
      const If = sf.momentsFor(ff),
        ef = sf.openedMarkFor(ff),
        Lf = sf.scopeFor(ff),
        nf = null === If || null === If.me ? "all" : null !== Lf && void 0 !== Lf ? Lf : If.ownRecording ? "me" : "all",
        df = (0, bf.useMemo)((() => null === If ? [] : function(ff, tf) {
          const If = new af(ff, null === ff.me ? "all" : tf);
          return ff.moments.filter((ff => If.shows(ff))).map((ff => If.marker(ff)))
        }(If, nf)), [If, nf]),
        Df = (0, bf.useCallback)((tf => {
          null !== ff && sf.chooseScope(ff, tf)
        }), [ff]);
      return (0, bf.useMemo)((() => {
        if (null === If || 0 === If.moments.length) return null;
        const ff = null === If.me ? null : If.ownRecording ? "Me" : If.names.get(If.me) || Ef,
          tf = If.ownRecording ? null : ef;
        return {
          markers: df,
          followed: ff,
          scope: nf,
          onScopeChange: Df,
          gameMark: tf
        }
      }), [If, df, Df, ef, nf])
    }
  },
  37517: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf
    });
    var bf = If(2455),
      ef = If(5946);

    function Lf() {
      const ff = (0, ef.o)(),
        tf = (0, bf.g)("replay", (ff => null !== ff));
      return ff || tf
    }
  },
  37519: (ff, tf, If) => {
    If.d(tf, {
      c: () => Xf,
      e: () => of,
      g: () => Cf
    });
    var bf = If(2412),
      ef = If(2439),
      Lf = If(11502),
      nf = If(11505),
      Ef = If(5946),
      af = If(37528),
      df = If(37538),
      sf = If(37548),
      Df = If(1975);
    let zf = !1;
    const uf = new Set;

    function Xf(ff) {
      return uf.has(ff)
    }
    async function of(ff) {
      await Jf(await (0, Lf.b)(ff))
    }
    async function Cf(ff) {
      if (!zf && wf(ff)) {
        zf = !0;
        try {
          if (!await (0, df.e)() || !wf(ff)) return;
          const If = await (0, Lf.b)(ff).catch((tf => {
            var If;
            tf instanceof Error && tf.message === nf.c.matchNotKept.text && (uf.add(ff), (null === (If = ef.d.values.matchReplay) || void 0 === If ? void 0 : If.key) === ff && ef.d.apply({
              matchReplay: null
            }));
            throw tf
          }));
          if (!wf(ff)) return;
          (0, Df.d)();
          const {
            pathname: bf,
            search: Ef
          } = window.location;
          bf.startsWith("/play/") && (0, sf.m)(bf + Ef);
          try {
            await Jf(If)
          } catch (tf) {
            throw Uf() && (0, sf.m)("/"), tf
          }
        } finally {
          zf = !1
        }
      }
    }

    function wf(ff) {
      var tf;
      return (null === (tf = ef.d.values.matchReplay) || void 0 === tf ? void 0 : tf.key) === ff && Uf() && !(0, Ef.h)()
    }

    function Uf() {
      const {
        websocketUrl: ff,
        replay: tf
      } = bf.gameBridge.latest("connectedGame");
      return null !== ff && !tf
    }
    async function Jf(ff) {
      (0, Ef.l)(!0), await (0, af.f)(ff.bytes, ff.source), bf.gameBridge.send("setReplayPlaying", !0)
    }
  },
  37375: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(6279),
      ef = If(6282);

    function Lf(ff) {
      let {
        children: tf,
        showing: If,
        globallyUniqueKey: Lf,
        alwaysMountChildren: nf = !1,
        doGameplayStartStopOnShow: Ef = !0,
        keepsMovement: af = !1
      } = ff;
      return (0, ef.d)(!0, If, Lf, af), (0, bf.b)(Ef, If), If || nf ? tf : null
    }
  },
  37571: (ff, tf, If) => {
    If.d(tf, {
      D: () => zf,
      G: () => lf,
      e: () => Uf,
      g: () => wf,
      k: () => of,
      l: () => Cf,
      m: () => af,
      n: () => df,
      q: () => sf,
      r: () => Df,
      s: () => Jf,
      v: () => rf,
      z: () => Tf
    });
    var bf = If(77),
      ef = If(4531),
      Lf = If(4089),
      nf = If(28),
      Ef = If(5975);
    const af = 8,
      df = "InGameHeaderContainer",
      sf = "TopRightElements",
      Df = "TopRightAlerts";

    function zf(ff) {
      const [tf] = (0, ef.b)(), [If, Lf] = (0, bf.useState)(!1);
      return (0, bf.useLayoutEffect)((() => {
        if (!ff) return;
        const tf = document.querySelector(`.${df}`),
          If = document.querySelector(`.${sf}`),
          bf = () => {
            const bf = ff.getBoundingClientRect(),
              ef = tf ? tf.getBoundingClientRect().right : 0,
              nf = If ? If.getBoundingClientRect().left : window.innerWidth,
              Ef = bf.left < ef + af,
              df = bf.right > nf - af;
            Lf(Ef || df)
          };
        bf();
        const ef = new ResizeObserver(bf);
        return ef.observe(ff), tf && ef.observe(tf), If && ef.observe(If), () => {
          ef.disconnect()
        }
      }), [ff, tf]), If
    }
    const uf = `.InGameUi .${df}`,
      Xf = [uf, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      of = `.InGameUi .${sf}`,
      Cf = `${of} .${Ef.d}`,
      wf = "cornerPushed",
      Uf = 1e3;

    function Jf(ff, tf, If) {
      for (const bf of If) tf.includes(bf) || ff.observe(bf);
      for (const bf of tf) If.includes(bf) || ff.unobserve(bf);
      return If
    }

    function rf(ff, tf) {
      return Of(ff).some((ff => kf(ff, tf)))
    }

    function Tf(ff, tf) {
      return Of(ff).some((ff => {
        var If;
        return ff.getBoundingClientRect().bottom > tf.top && 0 !== (null === (If = ff.closest(`.${Ef.g}-exit`)) || void 0 === If ? void 0 : If.getBoundingClientRect().height) && kf(ff, tf)
      }))
    }

    function Of(ff) {
      return Array.from(ff.querySelectorAll(`:scope > .${Ef.g} .NotificationToast`))
    }

    function kf(ff, tf) {
      const If = ff.getBoundingClientRect(),
        bf = new DOMMatrixReadOnly(getComputedStyle(ff).transform).m41;
      return If.width > 0 && tf.left < If.right - bf + af && tf.right > If.left - bf - af
    }
    const Kf = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function lf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff,
        If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ef = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ef, df] = (0, bf.useState)(Kf), sf = (0, bf.useRef)(null);
      return (0, bf.useLayoutEffect)((() => {
        if (!ff) return;
        const bf = new ResizeObserver((() => {
          Of()
        }));
        bf.observe(ff), tf && tf !== ff && bf.observe(tf);
        let Ef = [],
          zf = null;

        function wf(ff, tf, If) {
          df((bf => bf.top === ff && bf.bottom === tf && bf.belowToasts === If ? bf : {
            top: ff,
            bottom: tf,
            belowToasts: If
          }))
        }

        function Tf(ff) {
          var If, bf;
          const ef = null !== (If = null === tf || void 0 === tf || null === (bf = tf.offsetParent) || void 0 === bf ? void 0 : bf.getBoundingClientRect().top) && void 0 !== If ? If : 0;
          return Math.ceil(ff + af / 2) - Math.round(ef)
        }

        function Of() {
          var tf;
          const Lf = ff.getBoundingClientRect(),
            nf = Math.ceil(Lf.bottom),
            df = function() {
              var ff, tf;
              const If = Xf.map((ff => document.querySelector(ff))).filter((ff => null !== ff));
              zf = ef ? document.querySelector(Cf) : null;
              const Lf = null === (ff = zf) || void 0 === ff ? void 0 : ff.closest(of),
                nf = null === (tf = zf) || void 0 === tf ? void 0 : tf.closest(`.${Df}`);
              return Ef = Jf(bf, Ef, zf && Lf && nf ? [...If, zf, Lf, nf] : If), If
            }(),
            sf = function(ff) {
              if (!zf) return null;
              const tf = zf.getBoundingClientRect();
              return tf.height <= 0 ? null : rf(zf, ff) ? Tf(tf.bottom) : null
            }(Lf),
            Uf = df.filter((ff => {
              const tf = ff.getBoundingClientRect();
              return tf.width > 0 && tf.height > 0 && Lf.left < tf.right + af && Lf.right > tf.left - af
            }));
          if (0 === Uf.length && !If) return void wf(null, nf, sf);
          const Of = df.find((ff => ff.matches(uf)));
          wf(Tf(Math.max(null !== (tf = null === Of || void 0 === Of ? void 0 : Of.getBoundingClientRect().bottom) && void 0 !== tf ? tf : 0, ...Uf.map((ff => ff.getBoundingClientRect().bottom)))), nf, sf)
        }
        sf.current = Of;
        const kf = setInterval(Of, Uf);
        Of(), window.addEventListener("resize", Of);
        const Kf = (0, nf.g)(Lf.i, Of);
        return () => {
          sf.current = null, bf.disconnect(), clearInterval(kf), window.removeEventListener("resize", Of), Kf()
        }
      }), [ff, tf, If, ef]), (0, bf.useLayoutEffect)((() => {
        var ff;
        null === (ff = sf.current) || void 0 === ff || ff.call(sf)
      }), [Ef.top, Ef.belowToasts]), Ef
    }
  },
  11502: (ff, tf, If) => {
    If.d(tf, {
      b: () => of,
      e: () => Xf,
      i: () => uf,
      k: () => zf
    });
    const bf = {
      reason: "matchNotKept"
    };
    const ef = "replays/m/",
      Lf = "A-Za-z0-9_",
      nf = new RegExp(`^${ef.replace(/\//g,"\\/")}\\d{8}\\/[${Lf}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Ef = If(723),
      af = If(1827),
      df = If(109),
      sf = If(1303),
      Df = If(11505);

    function zf() {
      const ff = df.currentUrl.getSearchParam(df.MATCH_REPLAY_PARAM);
      return null === ff ? null : (df.currentUrl.removeSearchParam(df.MATCH_REPLAY_PARAM), function(ff) {
        return "string" === typeof ff && nf.test(ff)
      }(ff) ? ff : null)
    }

    function uf() {
      return df.currentUrl.getSearchParam(df.MATCH_REPLAY_PARAM)
    }

    function Xf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uf();
      if (null === tf) return ff;
      const If = new URL(ff, window.location.origin);
      return If.searchParams.set(df.MATCH_REPLAY_PARAM, tf), If.pathname + If.search + If.hash
    }
    async function of(ff) {
      (0, Df.j)(Df.c.matchDownloading);
      try {
        return {
          bytes: await af.d.getMatchReplay(await sf.userContextManager.getCurrentUserContext(), ff),
          source: {
            fileName: ff.slice(ff.lastIndexOf("/") + 1)
          }
        }
      } catch (If) {
        const ff = If instanceof Ef.d && 435 === If.httpCode && ("object" === typeof(tf = If.responseBody) && null !== tf && tf.reason === bf.reason) ? Df.c.matchNotKept : Df.c.matchDownloadFailed;
        throw new Error(ff.text, {
          cause: If
        })
      } finally {
        (0, Df.g)(Df.c.matchDownloading)
      }
      var tf
    }
  },
  37548: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      i: () => Lf,
      m: () => ef
    });
    let bf = "/";

    function ef(ff) {
      bf = ff
    }

    function Lf() {
      return bf
    }
    let nf = !1;
    async function Ef(ff, tf) {
      if (!nf) {
        nf = !0;
        try {
          const [{
            reloadBloxd: bf
          }, {
            NotificationProvider: ef
          }] = await Promise.all([Promise.resolve().then((() => If(2142))), Promise.resolve().then((() => If(1641)))]);
          if (!ff || !0 === await ef.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void bf(tf)
        } catch (bf) {
          console.error("Leaving the replay failed", bf)
        }
        nf = !1
      }
    }
  },
  37541: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      d: () => nf
    });
    var bf = If(2412),
      ef = If(1641);
    async function Lf(ff) {
      return !0 === await ef.NotificationProvider.showPromptPopup({
        title: ff,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function nf(ff) {
      return null === bf.gameBridge.latest("connectedGame").websocketUrl || Lf(ff)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);