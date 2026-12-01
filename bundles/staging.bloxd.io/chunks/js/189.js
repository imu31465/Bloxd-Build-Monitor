export const id = 189;
export const ids = [189];
export const modules = {
  36060: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Jr,
      d: () => Wr,
      e: () => or,
      h: () => Pr
    });
    var pr = tr(72),
      sr = tr(375),
      Kr = tr(3644),
      Cr = tr(1678),
      br = tr(1554),
      kr = tr(1317),
      Sr = tr(26),
      Rr = tr(2282),
      Nr = tr(5270),
      yr = tr(36063),
      qr = tr(36095);
    const Br = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function ar(rr, Lr) {
      const tr = 0 === rr.kills ? null : Lr(1 === rr.kills && rr.finalKill ? "postMatch:potgFinalKill" : Br[Math.min(rr.kills, Br.length - 1)]);
      if (0 === rr.beds) return null !== tr && void 0 !== tr ? tr : "";
      if (null === tr) return 1 === rr.beds ? Lr("postMatch:potgBedBreak") : Lr("postMatch:potgBedBreaks", {
        count: String(rr.beds)
      });
      const pr = 1 === rr.beds ? Lr("postMatch:potgBedBreakJoined") : Lr("postMatch:potgBedBreaks", {
        count: String(rr.beds)
      });
      return Lr("postMatch:potgKillsAndBeds", {
        kills: tr,
        beds: pr
      })
    }
    var er = tr(36097),
      Zr = tr(1669),
      vr = tr(36100),
      wr = tr(3754),
      xr = tr(5301),
      jr = tr(33);
    const gr = "--below-hud",
      cr = `.InGameUi .${vr.i}`,
      lr = [`${cr} .UiRequests`, `${cr} .${xr.e}`, ".InGameUi .ChatInputWrapper"],
      fr = [".InGameUi .Chat"],
      ur = "data-hidden-under-hud";

    function Hr(rr, Lr) {
      (0, pr.useLayoutEffect)((() => {
        const tr = rr.current;
        if (!Lr || null === tr) return;
        const pr = new ResizeObserver((() => {
          Cr()
        }));
        let sr = [];

        function Kr(rr) {
          return rr.map((rr => document.querySelector(rr))).filter((rr => null !== rr))
        }

        function Cr() {
          var rr;
          const Lr = function() {
              const rr = Kr(lr),
                Lr = [...rr, ...Kr(fr)];
              for (const tr of Lr) sr.includes(tr) || pr.observe(tr);
              for (const tr of sr) Lr.includes(tr) || pr.unobserve(tr);
              return sr = Lr, rr
            }(),
            Cr = tr.offsetParent;
          if (tr.style.removeProperty(gr), tr.removeAttribute(ur), null === Cr) return;
          const br = tr.getBoundingClientRect(),
            kr = Cr.getBoundingClientRect(),
            Sr = function(rr, Lr, tr) {
              const pr = Lr.filter((Lr => Lr.height > 0 && Lr.left < rr.right && Lr.right > rr.left));
              let sr = rr.top,
                Kr = !1;
              for (let Cr = 0; Cr <= pr.length; Cr++) {
                const Lr = sr + rr.height,
                  tr = pr.filter((rr => rr.top < Lr && rr.bottom + vr.e > sr));
                if (0 === tr.length) break;
                sr = Math.max(...tr.map((rr => rr.bottom + vr.e))), Kr = !0
              }
              return Kr ? Math.ceil(sr - tr.top) : null
            }(br, Lr.map((rr => rr.getBoundingClientRect())), kr);
          if (null === Sr) return;
          tr.style.setProperty(gr, `${Sr}px`);
          const Rr = null === (rr = document.querySelector(".InGameUi .JoystickBase")) || void 0 === rr ? void 0 : rr.getBoundingClientRect(),
            Nr = kr.top + Sr;
          (void 0 !== Rr && Rr.height > 0 && Rr.left < br.right && Rr.right > br.left && Rr.top < Nr + br.height && Rr.bottom > Nr || Sr + br.height > .5 * kr.height + vr.e) && tr.setAttribute(ur, "")
        }
        pr.observe(tr);
        const br = document.querySelector(cr);
        null !== br && pr.observe(br), Cr();
        const kr = setInterval(Cr, 1e3);
        window.addEventListener("resize", Cr);
        const Sr = (0, jr.o)(wr.g, Cr);
        return () => {
          pr.disconnect(), clearInterval(kr), window.removeEventListener("resize", Cr), Sr(), tr.style.removeProperty(gr), tr.removeAttribute(ur)
        }
      }), [rr, Lr])
    }
    var Er = tr(2441),
      Yr = (tr(2304), tr(1423));
    let Fr = null;
    const ir = new Set;

    function nr(rr) {
      Fr = rr;
      for (const Lr of ir) Lr()
    }

    function Dr() {
      const rr = Pr(),
        Lr = function() {
          const [rr, Lr] = (0, pr.useState)(Fr);
          return (0, pr.useEffect)((() => {
            const rr = () => {
              Lr(Fr)
            };
            return ir.add(rr), rr(), () => {
              ir.delete(rr)
            }
          }), []), rr
        }(),
        tr = (0, er.h)(),
        sr = (0, Nr.g)(),
        Kr = null !== (0, Rr.i)("replay"),
        {
          isUiHidden: Cr
        } = (0, Sr.q)(["isUiHidden"]);
      return null === rr || Lr === rr.key || tr || sr || Kr || Cr ? null : rr
    }

    function Tr() {
      const {
        isTouchScreen: rr,
        openEverythingMenuName: Lr
      } = (0, Sr.q)(["isTouchScreen", "openEverythingMenuName"]);
      return !rr && null !== Lr && Lr !== sr.o.SHOP
    }
    const Jr = (0, pr.memo)((function() {
      const rr = Dr(),
        Lr = Tr(),
        tr = null !== rr && !Lr,
        sr = (0, pr.useRef)(null);
      Hr(sr, tr);
      const [Kr, Cr] = (0, pr.useState)(null);
      (0, Er.f)(Kr);
      const br = (0, pr.useCallback)((rr => {
        sr.current = rr, Cr(rr)
      }), []);
      return tr ? (0, Yr.jsx)("div", {
        ref: br,
        className: "MatchReplayCardStandalone",
        children: (0, Yr.jsx)(or, {
          offer: rr,
          escHint: !0,
          close: () => {
            nr(rr.key)
          }
        })
      }) : null
    }));

    function Wr() {
      const rr = Dr(),
        Lr = Tr(),
        {
          crosshairGameView: tr
        } = (0, Sr.q)(["crosshairGameView"]);
      return null === rr || !Lr || tr ? null : (0, Yr.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Yr.jsx)(or, {
          offer: rr,
          close: () => {
            nr(rr.key)
          }
        })
      })
    }

    function Pr() {
      const rr = (0, Kr.g)("matchReplay");
      return null !== rr && (0, yr.e)(rr.key) ? null : rr
    }

    function or(rr) {
      let {
        offer: Lr,
        close: tr,
        escHint: pr = !1,
        wrapTitle: sr = !1
      } = rr;
      const {
        t: Kr
      } = (0, kr.z)(), Rr = (0, Zr.g)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: Nr
      } = (0, Sr.q)(["isTouchScreen"]);
      return (0, Yr.jsxs)("div", {
        className: sr ? "MatchReplayCard MatchReplayCardWraps" : "MatchReplayCard",
        children: [null !== Lr.play && (0, Yr.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Yr.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Kr("postMatch:playOfTheGame", {
              name: Lr.play.name
            })
          }), (0, Yr.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: ar(Lr.play, Kr)
          })]
        }), (0, Yr.jsxs)(Cr.e, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, yr.j)(Lr.key).catch(qr.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [pr && Rr && !Nr && (0, Yr.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, Yr.jsx)(br.d, {
            name: "play"
          }), " ", null !== Lr.play ? Kr("postMatch:watch") : Kr("postMatch:watchMatch")]
        }), void 0 !== tr && (0, Yr.jsx)(Cr.i, {
          className: "MatchReplayCardClose",
          onClick: tr,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  36097: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Br,
      h: () => kr,
      i: () => Rr,
      l: () => qr
    });
    var pr = tr(72),
      sr = tr(1434),
      Kr = tr(26);
    let Cr = !1;
    const br = new sr.d;

    function kr() {
      const [rr, Lr] = (0, pr.useState)(Cr);
      return (0, pr.useEffect)((() => (Lr(Cr), br.add(Lr))), []), rr
    }
    const Sr = 800;

    function Rr(rr) {
      return function(rr) {
        const [Lr, tr] = (0, pr.useState)((() => performance.now() >= rr));
        return (0, pr.useEffect)((() => {
          const Lr = rr - performance.now();
          if (Lr <= 0) return void tr(!0);
          const pr = window.setTimeout((() => {
            tr(!0)
          }), Lr);
          return () => {
            window.clearTimeout(pr)
          }
        }), [rr]), Lr
      }(rr + Sr)
    }
    let Nr = 0,
      yr = 0;

    function qr(rr) {
      (0, pr.useEffect)((() => {
        if (rr) return ar(Nr + 1, yr), () => {
          ar(Nr - 1, yr)
        }
      }), [rr])
    }

    function Br(rr) {
      (0, pr.useEffect)((() => {
        if (rr) return ar(Nr, yr + 1), () => {
          ar(Nr, yr - 1)
        }
      }), [rr])
    }

    function ar(rr, Lr) {
      Nr = rr, yr = Lr, Kr.d.set({
        isUiHiddenByPostMatch: rr > 0
      });
      const tr = rr + Lr > 0;
      tr !== Cr && (Cr = tr, br.forEach((rr => {
        rr(tr)
      })))
    }
  },
  36082: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(2237),
      sr = tr(1583);
    async function Kr() {
      if (null === pr.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await sr.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  36095: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      g: () => br,
      j: () => Cr
    });
    var pr = tr(1583),
      sr = tr(10371);
    const Kr = "Failed to load recording";

    function Cr(rr, Lr, tr) {
      var Kr;
      console.error(Lr), pr.NotificationProvider.showAlertPopup({
        title: rr,
        subtitle: null !== (Kr = (0, sr.k)(Lr)) && void 0 !== Kr ? Kr : tr,
        confirmText: "OK"
      })
    }

    function br(rr) {
      Cr(Kr, rr, sr.d.cantOpen.text)
    }
  },
  36072: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr,
      f: () => Nr,
      g: () => qr
    });
    var pr = tr(72),
      sr = tr(2237),
      Kr = tr(36074),
      Cr = tr(388);
    const br = "Someone";
    class kr {
      constructor(rr, Lr) {
        this.found = rr, this.scope = Lr, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = rr.me, this.myTeam = null === rr.me ? void 0 : rr.teams.get(rr.me), this.subject = rr.ownRecording || "me" === Lr ? rr.me : null
      }
      shows(rr) {
        const {
          me: Lr,
          myTeam: tr
        } = this, pr = "me" === this.scope;
        switch (rr.kind) {
          case "kill":
            return !pr || rr.killer === Lr || rr.victim === Lr;
          case "death":
            return !pr || rr.victim === Lr;
          case "bed":
            return !pr || rr.breaker === Lr || rr.team === tr;
          case "feed":
            return !pr || rr.actor === Lr || rr.targetId === Lr;
          case "armour":
            return !pr && !this.found.ownRecording || rr.player === Lr;
          case "upgrade":
            return !pr && !this.found.ownRecording || rr.team === tr
        }
      }
      marker(rr) {
        const {
          subject: Lr
        } = this, tr = null === Lr ? void 0 : this.myTeam;
        switch (rr.kind) {
          case "kill": {
            const tr = rr.streak > 0 ? ` \xb7 ${rr.streak} kill streak` : "",
              pr = `${rr.finalKill?"Final kill: ":""}${this.name(rr.killer)} eliminated ${this.name(rr.victim,"you")}${tr}`;
            if (rr.victim === Lr) return {
              ON: rr.ON,
              icon: "skull",
              tone: "bad",
              label: pr
            };
            const sr = rr.finalKill ? "star" : rr.streak > 0 ? "fire" : "swords";
            return {
              ON: rr.ON,
              icon: sr,
              tone: rr.killer === Lr ? "good" : "neutral",
              label: pr
            }
          }
          case "death":
            return {
              ON: rr.ON, icon: "skull", tone: rr.victim === Lr ? "bad" : "neutral", label: `${this.name(rr.victim)} died`
            };
          case "bed": {
            var pr;
            const sr = null === rr.breaker ? null !== (pr = rr.breakerName) && void 0 !== pr ? pr : "Something" : this.name(rr.breaker),
              Kr = rr.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Cr.V)(rr.team)} bed`,
              br = rr.team === tr ? "bad" : rr.breaker === Lr && null !== Lr ? "good" : "neutral";
            return {
              ON: rr.ON,
              icon: "hammer",
              tone: br,
              label: `${sr} broke ${Kr}`
            }
          }
          case "feed": {
            const Lr = null === rr.targetId ? rr.targetName : this.name(rr.targetId, "you"),
              tr = null === Lr ? "" : ` \u2192 ${Lr}`,
              pr = "" === rr.withItem ? "" : ` (${rr.withItem})`;
            return {
              ON: rr.ON,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(rr.actor)}${tr}${pr}`
            }
          }
          case "armour":
            return {
              ON: rr.ON, icon: "shield", tone: rr.player === Lr ? "good" : "neutral", label: `${this.name(rr.player)} got ${rr.material} armour`
            };
          case "upgrade": {
            const Lr = rr.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Cr.V)(rr.team)} team`;
            return {
              ON: rr.ON,
              icon: "angles-up",
              tone: rr.team === tr ? "good" : "neutral",
              label: `${Lr} upgraded armour to ${rr.tier}`
            }
          }
        }
      }
      name(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return rr === this.me && this.found.ownRecording ? Lr : this.found.names.get(rr) || br
      }
    }
    var Sr = tr(1434);
    const Rr = new class {
      constructor(rr, Lr, tr) {
        this.scan = rr, this.replayId = Lr, this.playbackMark = tr, this.listeners = new Sr.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(rr, Lr) {
        var tr, pr;
        const sr = ++this.opens;
        this.opening.add(sr), this.crop = null;
        const Kr = this.startScan(rr, sr);
        try {
          await Lr()
        } catch (Sr) {
          var Cr;
          throw this.opening.delete(sr), null === (Cr = this.scanning.get(sr)) || void 0 === Cr || Cr.abort(), this.showSettled(), Sr
        }
        this.opening.delete(sr);
        const br = this.replayId(),
          kr = this.playbackMark();
        null !== br && sr > (null !== (tr = null === (pr = this.settled) || void 0 === pr ? void 0 : pr.open) && void 0 !== tr ? tr : this.shownOpen) && (this.settled = {
          open: sr,
          replayId: br,
          scan: Kr,
          openedMark: kr
        }), this.showSettled()
      }
      noteCrop(rr, Lr, tr) {
        var pr;
        const sr = (null === (pr = this.shown) || void 0 === pr ? void 0 : pr.replayId) === rr ? this.shown : null;
        this.crop = sr && {
          fromId: rr,
          scan: sr.scan,
          crops: [...sr.crops, {
            start: Lr,
            end: tr
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(rr) {
        const {
          crop: Lr
        } = this;
        null !== Lr && null !== rr && rr !== Lr.fromId && (this.crop = null, this.show(rr, Lr.scan, Lr.crops, null))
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
      chooseScope(rr, Lr) {
        var tr;
        (null === (tr = this.shown) || void 0 === tr ? void 0 : tr.replayId) === rr && (this.shown.scan.scope = Lr, this.changed())
      }
      subscribe(rr) {
        return this.listeners.add(rr)
      }
      startScan(rr, Lr) {
        const tr = {
            found: null,
            scope: null
          },
          pr = new AbortController;
        return this.scanning.set(Lr, pr), this.scan(rr, pr.signal).then((rr => {
          var Lr;
          tr.found = rr, (null === (Lr = this.shown) || void 0 === Lr ? void 0 : Lr.scan) === tr && this.show(this.shown.replayId, tr, this.shown.crops, this.shown.openedMark)
        }), (rr => {
          console.error(rr)
        })).finally((() => {
          this.scanning.delete(Lr)
        })), tr
      }
      showSettled() {
        const {
          settled: rr
        } = this;
        if (null !== rr && ![...this.opening].some((Lr => Lr > rr.open)) && (this.settled = null, this.replayId() === rr.replayId)) {
          for (const [Lr, tr] of this.scanning) Lr < rr.open && tr.abort();
          this.shownOpen = rr.open, this.show(rr.replayId, rr.scan, [], rr.openedMark)
        }
      }
      show(rr, Lr, tr, pr) {
        const sr = Lr.found && tr.reduce(((rr, Lr) => function(rr, Lr, tr) {
          const pr = rr.moments.filter((rr => rr.ON >= Lr && rr.ON <= tr)).map((rr => ({
            ...rr,
            ON: rr.ON - Lr
          })));
          return {
            ...rr,
            moments: pr
          }
        }(rr, Lr.start, Lr.end)), Lr.found);
        this.shown = {
          replayId: rr,
          scan: Lr,
          crops: tr,
          moments: sr,
          openedMark: pr
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((rr => {
          rr()
        }))
      }
    }((async function(rr, Lr) {
      var pr;
      if (rr.byteLength > (null !== (pr = (0, Kr.c)().maxBytes) && void 0 !== pr ? pr : 1 / 0)) return null;
      const sr = rr.slice(),
        Cr = await tr.e(253).then((() => tr(43794)));
      if (Lr.aborted) return null;
      const br = new Cr.default;
      return new Promise(((rr, tr) => {
        Lr.addEventListener("abort", (() => {
          br.terminate(), rr(null)
        })), br.onmessage = Lr => {
          br.terminate(), rr(Lr.data)
        }, br.onerror = rr => {
          br.terminate(), tr(new Error(`Reading the replay's moments failed: ${rr.message}`))
        }, br.postMessage(sr, [sr.buffer])
      }))
    }), (() => {
      var rr, Lr;
      return null !== (rr = null === (Lr = sr.gameBridge.latest("replay")) || void 0 === Lr ? void 0 : Lr.id) && void 0 !== rr ? rr : null
    }), (() => {
      var rr, Lr;
      return null !== (rr = null === (Lr = sr.gameBridge.latest("replayEdits")) || void 0 === Lr ? void 0 : Lr.playbackMark) && void 0 !== rr ? rr : null
    }));

    function Nr(rr, Lr) {
      return Rr.open(rr, (() => (0, Kr.c)().open(rr, Lr)))
    }

    function yr(rr, Lr, tr) {
      Rr.noteCrop(rr, Lr, tr)
    }

    function qr(rr) {
      const [, Lr] = (0, pr.useReducer)((rr => rr + 1), 0);
      (0, pr.useEffect)((() => (Lr(), Rr.subscribe(Lr))), []), (0, pr.useEffect)((() => {
        Rr.noteReplayId(rr)
      }), [rr]);
      const tr = Rr.momentsFor(rr),
        sr = Rr.openedMarkFor(rr),
        Kr = Rr.scopeFor(rr),
        Cr = null === tr || null === tr.me ? "all" : null !== Kr && void 0 !== Kr ? Kr : tr.ownRecording ? "me" : "all",
        Sr = (0, pr.useMemo)((() => null === tr ? [] : function(rr, Lr) {
          const tr = new kr(rr, null === rr.me ? "all" : Lr);
          return rr.moments.filter((rr => tr.shows(rr))).map((rr => tr.marker(rr)))
        }(tr, Cr)), [tr, Cr]),
        Nr = (0, pr.useCallback)((Lr => {
          null !== rr && Rr.chooseScope(rr, Lr)
        }), [rr]);
      return (0, pr.useMemo)((() => {
        if (null === tr || 0 === tr.moments.length) return null;
        const rr = null === tr.me ? null : tr.ownRecording ? "Me" : tr.names.get(tr.me) || br,
          Lr = tr.ownRecording ? null : sr;
        return {
          markers: Sr,
          followed: rr,
          scope: Cr,
          onScopeChange: Nr,
          gameMark: Lr
        }
      }), [tr, Sr, Nr, sr, Cr])
    }
  },
  36063: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Br,
      i: () => ar,
      j: () => er
    });
    var pr = tr(2237),
      sr = tr(2266),
      Kr = tr(10366),
      Cr = tr(10371),
      br = tr(5270),
      kr = tr(36072),
      Sr = tr(36082),
      Rr = tr(36086),
      Nr = tr(1864);
    let yr = !1;
    const qr = new Set;

    function Br(rr) {
      return qr.has(rr)
    }
    async function ar(rr) {
      await wr(await (0, Kr.e)(rr))
    }
    async function er(rr) {
      if (!yr && Zr(rr)) {
        yr = !0;
        try {
          if (!await (0, Sr.d)() || !Zr(rr)) return;
          const tr = await (0, Kr.e)(rr).catch((Lr => {
            var tr;
            Lr instanceof Error && Lr.message === Cr.d.matchNotKept.text && (qr.add(rr), (null === (tr = sr.e.values.matchReplay) || void 0 === tr ? void 0 : tr.key) === rr && sr.e.apply({
              matchReplay: null
            }));
            throw Lr
          }));
          if (!Zr(rr)) return;
          (0, Nr.h)();
          const {
            pathname: pr,
            search: br
          } = window.location;
          pr.startsWith("/play/") && (0, Rr.f)(pr + br);
          try {
            await wr(tr)
          } catch (Lr) {
            throw vr() && (0, Rr.f)("/"), Lr
          }
        } finally {
          yr = !1
        }
      }
    }

    function Zr(rr) {
      var Lr;
      return (null === (Lr = sr.e.values.matchReplay) || void 0 === Lr ? void 0 : Lr.key) === rr && vr() && !(0, br.d)()
    }

    function vr() {
      const {
        websocketUrl: rr,
        replay: Lr
      } = pr.gameBridge.latest("connectedGame");
      return null !== rr && !Lr
    }
    async function wr(rr) {
      (0, br.e)(!0), await (0, kr.f)(rr.bytes, rr.source), pr.gameBridge.send("setReplayPlaying", !0)
    }
  },
  35935: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(5678),
      sr = tr(5684);

    function Kr(rr) {
      let {
        children: Lr,
        showing: tr,
        globallyUniqueKey: Kr,
        alwaysMountChildren: Cr = !1,
        doGameplayStartStopOnShow: br = !0,
        keepsMovement: kr = !1
      } = rr;
      return (0, sr.d)(!0, tr, Kr, kr), (0, pr.c)(br, tr), tr || Cr ? Lr : null
    }
  },
  36100: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr,
      g: () => Sr,
      i: () => Rr,
      k: () => Nr,
      o: () => ar
    });
    var pr = tr(72),
      sr = tr(4643),
      Kr = tr(2441),
      Cr = tr(3754),
      br = tr(33);
    const kr = 8,
      Sr = "InGameHeaderContainer",
      Rr = "TopRightElements";

    function Nr(rr) {
      const [Lr] = (0, sr.d)(), [tr, Cr] = (0, pr.useState)(!1);
      return (0, pr.useLayoutEffect)((() => {
        if (!rr) return;
        const Lr = document.querySelector(`.${Sr}`),
          tr = document.querySelector(`.${Rr}`),
          pr = () => {
            const pr = rr.getBoundingClientRect(),
              sr = Lr ? Lr.getBoundingClientRect().right : 0,
              Kr = tr ? tr.getBoundingClientRect().left : window.innerWidth,
              br = pr.left < sr + kr,
              Sr = pr.right > Kr - kr;
            Cr(br || Sr)
          };
        pr();
        const sr = new ResizeObserver(pr);
        return sr.observe(rr), Lr && sr.observe(Lr), tr && sr.observe(tr), () => {
          sr.disconnect()
        }
      }), [rr, Lr]), (0, Kr.f)(rr, {
        placement: tr
      }), tr
    }
    const yr = `.InGameUi .${Sr}`,
      qr = [yr, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Br = 1e3;

    function ar(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
        tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sr, Sr] = (0, pr.useState)(null);
      return (0, pr.useLayoutEffect)((() => {
        if (!rr) return;
        const pr = new ResizeObserver((() => {
          Kr()
        }));
        pr.observe(rr), Lr && Lr !== rr && pr.observe(Lr);
        let sr = [];

        function Kr() {
          var Kr, Cr, br;
          const Rr = rr.getBoundingClientRect(),
            Nr = function() {
              const rr = qr.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
              for (const Lr of rr) sr.includes(Lr) || pr.observe(Lr);
              for (const Lr of sr) rr.includes(Lr) || pr.unobserve(Lr);
              return sr = rr, rr
            }(),
            Br = Nr.filter((rr => {
              const Lr = rr.getBoundingClientRect();
              return Lr.width > 0 && Lr.height > 0 && Rr.left < Lr.right + kr && Rr.right > Lr.left - kr
            }));
          if (0 === Br.length && !tr) return void Sr(null);
          const ar = Nr.find((rr => rr.matches(yr))),
            er = Math.max(null !== (Kr = null === ar || void 0 === ar ? void 0 : ar.getBoundingClientRect().bottom) && void 0 !== Kr ? Kr : 0, ...Br.map((rr => rr.getBoundingClientRect().bottom))),
            Zr = null !== (Cr = null === Lr || void 0 === Lr || null === (br = Lr.offsetParent) || void 0 === br ? void 0 : br.getBoundingClientRect().top) && void 0 !== Cr ? Cr : 0;
          Sr(Math.ceil(er + kr / 2) - Math.round(Zr))
        }
        const Rr = setInterval(Kr, Br);
        Kr(), window.addEventListener("resize", Kr);
        const Nr = (0, br.o)(Cr.g, Kr);
        return () => {
          pr.disconnect(), clearInterval(Rr), window.removeEventListener("resize", Kr), Nr()
        }
      }), [rr, Lr, tr]), (0, Kr.f)(rr, {
        placement: sr
      }), sr
    }
  },
  10366: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => ar,
      g: () => Br,
      k: () => qr,
      l: () => yr
    });
    const pr = {
      reason: "matchNotKept"
    };
    const sr = "replays/m/",
      Kr = "A-Za-z0-9_",
      Cr = new RegExp(`^${sr.replace(/\//g,"\\/")}\\d{8}\\/[${Kr}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var br = tr(160),
      kr = tr(1716),
      Sr = tr(120),
      Rr = tr(1244),
      Nr = tr(10371);

    function yr() {
      const rr = Sr.currentUrl.getSearchParam(Sr.MATCH_REPLAY_PARAM);
      return null === rr ? null : (Sr.currentUrl.removeSearchParam(Sr.MATCH_REPLAY_PARAM), function(rr) {
        return "string" === typeof rr && Cr.test(rr)
      }(rr) ? rr : null)
    }

    function qr() {
      return Sr.currentUrl.getSearchParam(Sr.MATCH_REPLAY_PARAM)
    }

    function Br(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qr();
      if (null === Lr) return rr;
      const tr = new URL(rr, window.location.origin);
      return tr.searchParams.set(Sr.MATCH_REPLAY_PARAM, Lr), tr.pathname + tr.search + tr.hash
    }
    async function ar(rr) {
      (0, Nr.h)(Nr.d.matchDownloading);
      try {
        return {
          bytes: await kr.c.getMatchReplay(await Rr.userContextManager.getCurrentUserContext(), rr),
          source: {
            fileName: rr.slice(rr.lastIndexOf("/") + 1)
          }
        }
      } catch (tr) {
        const rr = tr instanceof br.d && 435 === tr.httpCode && ("object" === typeof(Lr = tr.responseBody) && null !== Lr && Lr.reason === pr.reason) ? Nr.d.matchNotKept : Nr.d.matchDownloadFailed;
        throw new Error(rr.text, {
          cause: tr
        })
      } finally {
        (0, Nr.g)(Nr.d.matchDownloading)
      }
      var Lr
    }
  },
  36086: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br,
      c: () => Kr,
      f: () => sr
    });
    let pr = "/";

    function sr(rr) {
      pr = rr
    }

    function Kr() {
      return pr
    }
    let Cr = !1;
    async function br(rr, Lr) {
      if (!Cr) {
        Cr = !0;
        try {
          const [{
            reloadBloxd: pr
          }, {
            NotificationProvider: sr
          }] = await Promise.all([Promise.resolve().then((() => tr(1995))), Promise.resolve().then((() => tr(1583)))]);
          if (!rr || !0 === await sr.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void pr(Lr)
        } catch (pr) {
          console.error("Leaving the replay failed", pr)
        }
        Cr = !1
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);