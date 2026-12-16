export const id = 148;
export const ids = [148];
export const modules = {
  39079: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Zw,
      d: () => gw,
      g: () => ow,
      k: () => Kw,
      n: () => ew,
      q: () => Ew
    });
    var Fw = Uw(76),
      Dw = Uw(1637),
      uw = Uw(18);
    let jw = !1;
    const pw = new Dw.e;

    function ow() {
      const [ww, Pw] = (0, Fw.useState)(jw);
      return (0, Fw.useEffect)((() => (Pw(jw), pw.add(Pw))), []), ww
    }
    const Lw = 800;

    function Kw(ww) {
      return nw(ww + Lw)
    }
    const tw = 600;

    function ew(ww) {
      return nw(ww + tw)
    }
    let Qw = 0,
      hw = 0;

    function Ew(ww) {
      (0, Fw.useEffect)((() => {
        if (ww) return Ww(Qw + 1, hw), () => {
          Ww(Qw - 1, hw)
        }
      }), [ww])
    }

    function Zw(ww) {
      (0, Fw.useEffect)((() => {
        if (ww) return uw.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          uw.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ww])
    }

    function gw(ww) {
      (0, Fw.useEffect)((() => {
        if (ww) return Ww(Qw, hw + 1), () => {
          Ww(Qw, hw - 1)
        }
      }), [ww])
    }

    function Ww(ww, Pw) {
      Qw = ww, hw = Pw, uw.d.set({
        isUiHiddenByPostMatch: ww > 0
      });
      const Uw = ww + Pw > 0;
      Uw !== jw && (jw = Uw, pw.forEach((ww => {
        ww(Uw)
      })))
    }

    function nw(ww) {
      const [Pw, Uw] = (0, Fw.useState)(null);
      return (0, Fw.useEffect)((() => {
        const Pw = ww - performance.now();
        if (Pw <= 0) return void Uw(ww);
        const Fw = window.setTimeout((() => {
          Uw(ww)
        }), Pw);
        return () => {
          window.clearTimeout(Fw)
        }
      }), [ww]), Pw === ww || performance.now() >= ww
    }
  },
  39055: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(39059);

    function Dw() {
      return (0, Fw.d)("Leave current game and play recording?")
    }
  },
  39070: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      g: () => pw,
      i: () => jw
    });
    var Fw = Uw(1813),
      Dw = Uw(12450);
    const uw = "Failed to load recording";

    function jw(ww, Pw, Uw) {
      var uw;
      console.error(Pw), Fw.NotificationProvider.showAlertPopup({
        title: ww,
        subtitle: null !== (uw = (0, Dw.m)(Pw)) && void 0 !== uw ? uw : Uw,
        confirmText: "OK"
      })
    }

    function pw(ww) {
      jw(uw, ww, Dw.d.cantOpen.text)
    }
  },
  39042: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew,
      h: () => tw,
      k: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(2629),
      uw = Uw(39051),
      jw = Uw(472);
    const pw = "Someone";
    class ow {
      constructor(ww, Pw) {
        this.found = ww, this.scope = Pw, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ww.me, this.myTeam = null === ww.me ? void 0 : ww.teams.get(ww.me), this.subject = ww.ownRecording || "me" === Pw ? ww.me : null
      }
      shows(ww) {
        const {
          me: Pw,
          myTeam: Uw
        } = this, Fw = "me" === this.scope;
        switch (ww.kind) {
          case "kill":
            return !Fw || ww.killer === Pw || ww.victim === Pw;
          case "death":
            return !Fw || ww.victim === Pw;
          case "bed":
            return !Fw || ww.breaker === Pw || ww.team === Uw;
          case "feed":
            return !Fw || ww.actor === Pw || ww.targetId === Pw;
          case "armour":
            return !Fw && !this.found.ownRecording || ww.player === Pw;
          case "upgrade":
            return !Fw && !this.found.ownRecording || ww.team === Uw
        }
      }
      marker(ww) {
        const {
          subject: Pw
        } = this, Uw = null === Pw ? void 0 : this.myTeam;
        switch (ww.kind) {
          case "kill": {
            const Uw = ww.streak > 0 ? ` \xb7 ${ww.streak} kill streak` : "",
              Fw = `${ww.finalKill?"Final kill: ":""}${this.name(ww.killer)} eliminated ${this.name(ww.victim,"you")}${Uw}`;
            if (ww.victim === Pw) return {
              yt: ww.yt,
              icon: "skull",
              tone: "bad",
              label: Fw
            };
            const Dw = ww.finalKill ? "star" : ww.streak > 0 ? "fire" : "swords";
            return {
              yt: ww.yt,
              icon: Dw,
              tone: ww.killer === Pw ? "good" : "neutral",
              label: Fw
            }
          }
          case "death":
            return {
              yt: ww.yt, icon: "skull", tone: ww.victim === Pw ? "bad" : "neutral", label: `${this.name(ww.victim)} died`
            };
          case "bed": {
            var Fw;
            const Dw = null === ww.breaker ? null !== (Fw = ww.breakerName) && void 0 !== Fw ? Fw : "Something" : this.name(ww.breaker),
              uw = ww.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,jw.G)(ww.team)} bed`,
              pw = ww.team === Uw ? "bad" : ww.breaker === Pw && null !== Pw ? "good" : "neutral";
            return {
              yt: ww.yt,
              icon: "hammer",
              tone: pw,
              label: `${Dw} broke ${uw}`
            }
          }
          case "feed": {
            const Pw = null === ww.targetId ? ww.targetName : this.name(ww.targetId, "you"),
              Uw = null === Pw ? "" : ` \u2192 ${Pw}`,
              Fw = "" === ww.withItem ? "" : ` (${ww.withItem})`;
            return {
              yt: ww.yt,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ww.actor)}${Uw}${Fw}`
            }
          }
          case "armour":
            return {
              yt: ww.yt, icon: "shield", tone: ww.player === Pw ? "good" : "neutral", label: `${this.name(ww.player)} got ${ww.material} armour`
            };
          case "upgrade": {
            const Pw = ww.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,jw.G)(ww.team)} team`;
            return {
              yt: ww.yt,
              icon: "angles-up",
              tone: ww.team === Uw ? "good" : "neutral",
              label: `${Pw} upgraded armour to ${ww.tier}`
            }
          }
        }
      }
      name(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ww === this.me && this.found.ownRecording ? Pw : this.found.names.get(ww) || pw
      }
    }
    var Lw = Uw(1637);
    const Kw = new class {
      constructor(ww, Pw, Uw) {
        this.scan = ww, this.replayId = Pw, this.playbackMark = Uw, this.listeners = new Lw.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ww, Pw) {
        var Uw, Fw;
        const Dw = ++this.opens;
        this.opening.add(Dw), this.crop = null;
        const uw = this.startScan(ww, Dw);
        try {
          await Pw()
        } catch (Lw) {
          var jw;
          throw this.opening.delete(Dw), null === (jw = this.scanning.get(Dw)) || void 0 === jw || jw.abort(), this.showSettled(), Lw
        }
        this.opening.delete(Dw);
        const pw = this.replayId(),
          ow = this.playbackMark();
        null !== pw && Dw > (null !== (Uw = null === (Fw = this.settled) || void 0 === Fw ? void 0 : Fw.open) && void 0 !== Uw ? Uw : this.shownOpen) && (this.settled = {
          open: Dw,
          replayId: pw,
          scan: uw,
          openedMark: ow
        }), this.showSettled()
      }
      noteCrop(ww, Pw, Uw) {
        var Fw;
        const Dw = (null === (Fw = this.shown) || void 0 === Fw ? void 0 : Fw.replayId) === ww ? this.shown : null;
        this.crop = Dw && {
          fromId: ww,
          scan: Dw.scan,
          crops: [...Dw.crops, {
            start: Pw,
            end: Uw
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ww) {
        const {
          crop: Pw
        } = this;
        null !== Pw && null !== ww && ww !== Pw.fromId && (this.crop = null, this.show(ww, Pw.scan, Pw.crops, null))
      }
      momentsFor(ww) {
        return null !== this.shown && this.shown.replayId === ww ? this.shown.moments : null
      }
      scopeFor(ww) {
        return null !== this.shown && this.shown.replayId === ww ? this.shown.scan.scope : null
      }
      openedMarkFor(ww) {
        return null !== this.shown && this.shown.replayId === ww ? this.shown.openedMark : null
      }
      chooseScope(ww, Pw) {
        var Uw;
        (null === (Uw = this.shown) || void 0 === Uw ? void 0 : Uw.replayId) === ww && (this.shown.scan.scope = Pw, this.changed())
      }
      subscribe(ww) {
        return this.listeners.add(ww)
      }
      startScan(ww, Pw) {
        const Uw = {
            found: null,
            scope: null
          },
          Fw = new AbortController;
        return this.scanning.set(Pw, Fw), this.scan(ww, Fw.signal).then((ww => {
          var Pw;
          Uw.found = ww, (null === (Pw = this.shown) || void 0 === Pw ? void 0 : Pw.scan) === Uw && this.show(this.shown.replayId, Uw, this.shown.crops, this.shown.openedMark)
        }), (ww => {
          console.error(ww)
        })).finally((() => {
          this.scanning.delete(Pw)
        })), Uw
      }
      showSettled() {
        const {
          settled: ww
        } = this;
        if (null !== ww && ![...this.opening].some((Pw => Pw > ww.open)) && (this.settled = null, this.replayId() === ww.replayId)) {
          for (const [Pw, Uw] of this.scanning) Pw < ww.open && Uw.abort();
          this.shownOpen = ww.open, this.show(ww.replayId, ww.scan, [], ww.openedMark)
        }
      }
      show(ww, Pw, Uw, Fw) {
        const Dw = Pw.found && Uw.reduce(((ww, Pw) => function(ww, Pw, Uw) {
          const Fw = ww.moments.filter((ww => ww.yt >= Pw && ww.yt <= Uw)).map((ww => ({
            ...ww,
            yt: ww.yt - Pw
          })));
          return {
            ...ww,
            moments: Fw
          }
        }(ww, Pw.start, Pw.end)), Pw.found);
        this.shown = {
          replayId: ww,
          scan: Pw,
          crops: Uw,
          moments: Dw,
          openedMark: Fw
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ww => {
          ww()
        }))
      }
    }((async function(ww, Pw) {
      var Fw;
      if (ww.byteLength > (null !== (Fw = (0, uw.b)().maxBytes) && void 0 !== Fw ? Fw : 1 / 0)) return null;
      const Dw = ww.slice(),
        jw = await Uw.e(307).then((() => Uw(45689)));
      if (Pw.aborted) return null;
      const pw = new jw.default;
      return new Promise(((ww, Uw) => {
        Pw.addEventListener("abort", (() => {
          pw.terminate(), ww(null)
        })), pw.onmessage = Pw => {
          pw.terminate(), ww(Pw.data)
        }, pw.onerror = ww => {
          pw.terminate(), Uw(new Error(`Reading the replay's moments failed: ${ww.message}`))
        }, pw.postMessage(Dw, [Dw.buffer])
      }))
    }), (() => {
      var ww, Pw;
      return null !== (ww = null === (Pw = Dw.gameBridge.latest("replay")) || void 0 === Pw ? void 0 : Pw.id) && void 0 !== ww ? ww : null
    }), (() => {
      var ww, Pw;
      return null !== (ww = null === (Pw = Dw.gameBridge.latest("replayEdits")) || void 0 === Pw ? void 0 : Pw.playbackMark) && void 0 !== ww ? ww : null
    }));

    function tw(ww, Pw) {
      return Kw.open(ww, (() => (0, uw.b)().open(ww, Pw)))
    }

    function ew(ww, Pw, Uw) {
      Kw.noteCrop(ww, Pw, Uw)
    }

    function Qw(ww) {
      const [, Pw] = (0, Fw.useReducer)((ww => ww + 1), 0);
      (0, Fw.useEffect)((() => (Pw(), Kw.subscribe(Pw))), []), (0, Fw.useEffect)((() => {
        Kw.noteReplayId(ww)
      }), [ww]);
      const Uw = Kw.momentsFor(ww),
        Dw = Kw.openedMarkFor(ww),
        uw = Kw.scopeFor(ww),
        jw = null === Uw || null === Uw.me ? "all" : null !== uw && void 0 !== uw ? uw : Uw.ownRecording ? "me" : "all",
        Lw = (0, Fw.useMemo)((() => null === Uw ? [] : function(ww, Pw) {
          const Uw = new ow(ww, null === ww.me ? "all" : Pw);
          return ww.moments.filter((ww => Uw.shows(ww))).map((ww => Uw.marker(ww)))
        }(Uw, jw)), [Uw, jw]),
        tw = (0, Fw.useCallback)((Pw => {
          null !== ww && Kw.chooseScope(ww, Pw)
        }), [ww]);
      return (0, Fw.useMemo)((() => {
        if (null === Uw || 0 === Uw.moments.length) return null;
        const ww = null === Uw.me ? null : Uw.ownRecording ? "Me" : Uw.names.get(Uw.me) || pw,
          Pw = Uw.ownRecording ? null : Dw;
        return {
          markers: Lw,
          followed: ww,
          scope: jw,
          onScopeChange: tw,
          gameMark: Pw
        }
      }), [Uw, Lw, tw, Dw, jw])
    }
  },
  39027: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = Uw(2683),
      Dw = Uw(6568);

    function uw() {
      const ww = (0, Dw.h)(),
        Pw = (0, Fw.h)("replay", (ww => null !== ww));
      return ww || Pw
    }
  },
  39034: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => hw,
      e: () => Ew,
      f: () => Zw
    });
    var Fw = Uw(2629),
      Dw = Uw(2654),
      uw = Uw(12444),
      jw = Uw(12450),
      pw = Uw(6568),
      ow = Uw(39042),
      Lw = Uw(39055),
      Kw = Uw(39064),
      tw = Uw(2162);
    let ew = !1;
    const Qw = new Set;

    function hw(ww) {
      return Qw.has(ww)
    }
    async function Ew(ww) {
      await nw(await (0, uw.c)(ww))
    }
    async function Zw(ww, Pw) {
      if (!ew && gw(ww)) {
        ew = !0;
        try {
          if (!await (0, Lw.c)() || !gw(ww)) return;
          const Fw = await (0, uw.c)(ww).catch((Pw => {
            var Uw;
            Pw instanceof Error && Pw.message === jw.d.matchNotKept.text && (Qw.add(ww), (null === (Uw = Dw.b.values.matchReplay) || void 0 === Uw ? void 0 : Uw.key) === ww && Dw.b.apply({
              matchReplay: null
            }));
            throw Pw
          }));
          if (!gw(ww)) return;
          (0, tw.i)();
          const {
            pathname: pw,
            search: ow
          } = window.location;
          pw.startsWith("/play/") && (0, Kw.g)(pw + ow);
          try {
            await nw({
              bytes: Fw.bytes,
              source: {
                ...Fw.source,
                followEntityId: Pw
              }
            })
          } catch (Uw) {
            throw Ww() && (0, Kw.g)("/"), Uw
          }
        } finally {
          ew = !1
        }
      }
    }

    function gw(ww) {
      var Pw;
      return (null === (Pw = Dw.b.values.matchReplay) || void 0 === Pw ? void 0 : Pw.key) === ww && Ww() && !(0, pw.e)()
    }

    function Ww() {
      const {
        websocketUrl: ww,
        replay: Pw
      } = Fw.gameBridge.latest("connectedGame");
      return null !== ww && !Pw
    }
    async function nw(ww) {
      (0, pw.g)(!0), await (0, ow.h)(ww.bytes, ww.source), Fw.gameBridge.send("setReplayPlaying", !0)
    }
  },
  7903: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1853),
      jw = Uw(1951),
      pw = Uw(5190),
      ow = Uw(868),
      Lw = Uw(5130),
      Kw = Uw(6469),
      tw = Uw(1428);

    function ew(ww) {
      let {
        game: Pw
      } = ww;
      const Uw = (0, ow.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Fw = (0, Lw.h)(Pw, Uw),
        ew = (0, pw.h)(Fw),
        Qw = void 0 !== ew.blurhash;
      return (0, tw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ew.isLoading && !Qw && (0, tw.jsx)(jw.d, {
          loaderType: "Secondary"
        }), !ew.failed && (null !== ew.src || Qw) && (0, tw.jsx)("div", {
          className: Dw()("SchematicImage", Kw.g, {
            SchematicImageFadeIn: ew.fadeIn && !Qw
          }),
          style: (0, Kw.f)(ew),
          children: (0, tw.jsx)(Kw.e, {
            image: ew
          })
        }), ew.failed && (0, tw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, tw.jsx)(uw.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  38667: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw
    });
    var Fw = Uw(6987),
      Dw = Uw(6968);

    function uw(ww) {
      let {
        children: Pw,
        showing: Uw,
        globallyUniqueKey: uw,
        alwaysMountChildren: jw = !1,
        doGameplayStartStopOnShow: pw = !0,
        keepsMovement: ow = !1
      } = ww;
      return (0, Dw.d)(!0, Uw, uw, ow), (0, Fw.e)(pw, Uw), Uw || jw ? Pw : null
    }
  },
  12444: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Ew,
      e: () => hw,
      g: () => Qw,
      k: () => ew
    });
    const Fw = {
      reason: "matchNotKept"
    };
    const Dw = "replays/m/",
      uw = "A-Za-z0-9_",
      jw = new RegExp(`^${Dw.replace(/\//g,"\\/")}\\d{8}\\/[${uw}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var pw = Uw(776),
      ow = Uw(1998),
      Lw = Uw(142),
      Kw = Uw(1462),
      tw = Uw(12450);

    function ew() {
      const ww = Lw.currentUrl.getSearchParam(Lw.MATCH_REPLAY_PARAM);
      return null === ww ? null : (Lw.currentUrl.removeSearchParam(Lw.MATCH_REPLAY_PARAM), function(ww) {
        return "string" === typeof ww && jw.test(ww)
      }(ww) ? ww : null)
    }

    function Qw() {
      return Lw.currentUrl.getSearchParam(Lw.MATCH_REPLAY_PARAM)
    }

    function hw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qw();
      if (null === Pw) return ww;
      const Uw = new URL(ww, window.location.origin);
      return Uw.searchParams.set(Lw.MATCH_REPLAY_PARAM, Pw), Uw.pathname + Uw.search + Uw.hash
    }
    async function Ew(ww) {
      (0, tw.j)(tw.d.matchDownloading);
      try {
        return {
          bytes: await ow.e.getMatchReplay(await Kw.userContextManager.getCurrentUserContext(), ww),
          source: {
            fileName: ww.slice(ww.lastIndexOf("/") + 1)
          }
        }
      } catch (Uw) {
        const ww = Uw instanceof pw.d && 435 === Uw.httpCode && ("object" === typeof(Pw = Uw.responseBody) && null !== Pw && Pw.reason === Fw.reason) ? tw.d.matchNotKept : tw.d.matchDownloadFailed;
        throw new Error(ww.text, {
          cause: Uw
        })
      } finally {
        (0, tw.g)(tw.d.matchDownloading)
      }
      var Pw
    }
  },
  12235: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow
    });
    var Fw = Uw(18),
      Dw = Uw(3018),
      uw = Uw(1813),
      jw = Uw(1869),
      pw = Uw(6648);
    const ow = async () => {
      if ((0, jw.j)()) {
        if (!0 !== await uw.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Fw.d.get("gameState")) return
      }
      const ww = await (0, pw.d)();
      "stay" !== ww && "inGame" === Fw.d.get("gameState") && ("save" === ww && (0, pw.h)(), (0, Dw.g)())
    }
  },
  39064: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      e: () => uw,
      g: () => Dw
    });
    let Fw = "/";

    function Dw(ww) {
      Fw = ww
    }

    function uw() {
      return Fw
    }
    let jw = !1;
    async function pw(ww, Pw) {
      if (!jw) {
        jw = !0;
        try {
          const [{
            reloadBloxd: Fw
          }, {
            NotificationProvider: Dw
          }] = await Promise.all([Promise.resolve().then((() => Uw(2360))), Promise.resolve().then((() => Uw(1813)))]);
          if (!ww || !0 === await Dw.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Fw(Pw)
        } catch (Fw) {
          console.error("Leaving the replay failed", Fw)
        }
        jw = !1
      }
    }
  },
  39059: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      d: () => jw
    });
    var Fw = Uw(2629),
      Dw = Uw(1813);
    async function uw(ww) {
      return !0 === await Dw.NotificationProvider.showPromptPopup({
        title: ww,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function jw(ww) {
      return null === Fw.gameBridge.latest("connectedGame").websocketUrl || uw(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);