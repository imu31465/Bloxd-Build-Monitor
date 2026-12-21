export const id = 152;
export const ids = [152];
export const modules = {
  39332: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dk,
      f: () => bk,
      g: () => ck,
      j: () => Uk,
      k: () => Ck,
      o: () => Lk
    });
    var rk = jk(76),
      Yk = jk(1655),
      Qk = jk(21);
    let wk = !1;
    const Tk = new Yk.d;

    function ck() {
      const [kk, Rk] = (0, rk.useState)(wk);
      return (0, rk.useEffect)((() => (Rk(wk), Tk.add(Rk))), []), kk
    }
    const yk = 800;

    function Uk(kk) {
      return Ik(kk + yk)
    }
    const Ak = 600;

    function Ck(kk) {
      return Ik(kk + Ak)
    }
    let Ek = 0,
      Gk = 0;

    function Lk(kk) {
      (0, rk.useEffect)((() => {
        if (kk) return Bk(Ek + 1, Gk), () => {
          Bk(Ek - 1, Gk)
        }
      }), [kk])
    }

    function Dk(kk) {
      (0, rk.useEffect)((() => {
        if (kk) return Qk.c.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Qk.c.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [kk])
    }

    function bk(kk) {
      (0, rk.useEffect)((() => {
        if (kk) return Bk(Ek, Gk + 1), () => {
          Bk(Ek, Gk - 1)
        }
      }), [kk])
    }

    function Bk(kk, Rk) {
      Ek = kk, Gk = Rk, Qk.c.set({
        isUiHiddenByPostMatch: kk > 0
      });
      const jk = kk + Rk > 0;
      jk !== wk && (wk = jk, Tk.forEach((kk => {
        kk(jk)
      })))
    }

    function Ik(kk) {
      const [Rk, jk] = (0, rk.useState)(null);
      return (0, rk.useEffect)((() => {
        const Rk = kk - performance.now();
        if (Rk <= 0) return void jk(kk);
        const rk = window.setTimeout((() => {
          jk(kk)
        }), Rk);
        return () => {
          window.clearTimeout(rk)
        }
      }), [kk]), Rk === kk || performance.now() >= kk
    }
  },
  39308: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk
    });
    var rk = jk(39314);

    function Yk() {
      return (0, rk.h)("Leave current game and play recording?")
    }
  },
  39325: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      d: () => Tk,
      e: () => wk
    });
    var rk = jk(1828),
      Yk = jk(12916);
    const Qk = "Failed to load recording";

    function wk(kk, Rk, jk) {
      var Qk;
      console.error(Rk), rk.NotificationProvider.showAlertPopup({
        title: kk,
        subtitle: null !== (Qk = (0, Yk.i)(Rk)) && void 0 !== Qk ? Qk : jk,
        confirmText: "OK"
      })
    }

    function Tk(kk) {
      wk(Qk, kk, Yk.b.cantOpen.text)
    }
  },
  39293: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ck,
      e: () => Ak,
      g: () => Ek
    });
    var rk = jk(76),
      Yk = jk(2604),
      Qk = jk(39299),
      wk = jk(472);
    const Tk = "Someone";
    class ck {
      constructor(kk, Rk) {
        this.found = kk, this.scope = Rk, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = kk.me, this.myTeam = null === kk.me ? void 0 : kk.teams.get(kk.me), this.subject = kk.ownRecording || "me" === Rk ? kk.me : null
      }
      shows(kk) {
        const {
          me: Rk,
          myTeam: jk
        } = this, rk = "me" === this.scope;
        switch (kk.kind) {
          case "kill":
            return !rk || kk.killer === Rk || kk.victim === Rk;
          case "death":
            return !rk || kk.victim === Rk;
          case "bed":
            return !rk || kk.breaker === Rk || kk.team === jk;
          case "feed":
            return !rk || kk.actor === Rk || kk.targetId === Rk;
          case "armour":
            return !rk && !this.found.ownRecording || kk.player === Rk;
          case "upgrade":
            return !rk && !this.found.ownRecording || kk.team === jk
        }
      }
      marker(kk) {
        const {
          subject: Rk
        } = this, jk = null === Rk ? void 0 : this.myTeam;
        switch (kk.kind) {
          case "kill": {
            const jk = kk.streak > 0 ? ` \xb7 ${kk.streak} kill streak` : "",
              rk = `${kk.finalKill?"Final kill: ":""}${this.name(kk.killer)} eliminated ${this.name(kk.victim,"you")}${jk}`;
            if (kk.victim === Rk) return {
              vA: kk.vA,
              icon: "skull",
              tone: "bad",
              label: rk
            };
            const Yk = kk.finalKill ? "star" : kk.streak > 0 ? "fire" : "swords";
            return {
              vA: kk.vA,
              icon: Yk,
              tone: kk.killer === Rk ? "good" : "neutral",
              label: rk
            }
          }
          case "death":
            return {
              vA: kk.vA, icon: "skull", tone: kk.victim === Rk ? "bad" : "neutral", label: `${this.name(kk.victim)} died`
            };
          case "bed": {
            var rk;
            const Yk = null === kk.breaker ? null !== (rk = kk.breakerName) && void 0 !== rk ? rk : "Something" : this.name(kk.breaker),
              Qk = kk.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,wk.J)(kk.team)} bed`,
              Tk = kk.team === jk ? "bad" : kk.breaker === Rk && null !== Rk ? "good" : "neutral";
            return {
              vA: kk.vA,
              icon: "hammer",
              tone: Tk,
              label: `${Yk} broke ${Qk}`
            }
          }
          case "feed": {
            const Rk = null === kk.targetId ? kk.targetName : this.name(kk.targetId, "you"),
              jk = null === Rk ? "" : ` \u2192 ${Rk}`,
              rk = "" === kk.withItem ? "" : ` (${kk.withItem})`;
            return {
              vA: kk.vA,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(kk.actor)}${jk}${rk}`
            }
          }
          case "armour":
            return {
              vA: kk.vA, icon: "shield", tone: kk.player === Rk ? "good" : "neutral", label: `${this.name(kk.player)} got ${kk.material} armour`
            };
          case "upgrade": {
            const Rk = kk.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,wk.J)(kk.team)} team`;
            return {
              vA: kk.vA,
              icon: "angles-up",
              tone: kk.team === jk ? "good" : "neutral",
              label: `${Rk} upgraded armour to ${kk.tier}`
            }
          }
        }
      }
      name(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return kk === this.me && this.found.ownRecording ? Rk : this.found.names.get(kk) || Tk
      }
    }
    var yk = jk(1655);
    const Uk = new class {
      constructor(kk, Rk, jk) {
        this.scan = kk, this.replayId = Rk, this.playbackMark = jk, this.listeners = new yk.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(kk, Rk) {
        var jk, rk;
        const Yk = ++this.opens;
        this.opening.add(Yk), this.crop = null;
        const Qk = this.startScan(kk, Yk);
        try {
          await Rk()
        } catch (yk) {
          var wk;
          throw this.opening.delete(Yk), null === (wk = this.scanning.get(Yk)) || void 0 === wk || wk.abort(), this.showSettled(), yk
        }
        this.opening.delete(Yk);
        const Tk = this.replayId(),
          ck = this.playbackMark();
        null !== Tk && Yk > (null !== (jk = null === (rk = this.settled) || void 0 === rk ? void 0 : rk.open) && void 0 !== jk ? jk : this.shownOpen) && (this.settled = {
          open: Yk,
          replayId: Tk,
          scan: Qk,
          openedMark: ck
        }), this.showSettled()
      }
      noteCrop(kk, Rk, jk) {
        var rk;
        const Yk = (null === (rk = this.shown) || void 0 === rk ? void 0 : rk.replayId) === kk ? this.shown : null;
        this.crop = Yk && {
          fromId: kk,
          scan: Yk.scan,
          crops: [...Yk.crops, {
            start: Rk,
            end: jk
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(kk) {
        const {
          crop: Rk
        } = this;
        null !== Rk && null !== kk && kk !== Rk.fromId && (this.crop = null, this.show(kk, Rk.scan, Rk.crops, null))
      }
      momentsFor(kk) {
        return null !== this.shown && this.shown.replayId === kk ? this.shown.moments : null
      }
      scopeFor(kk) {
        return null !== this.shown && this.shown.replayId === kk ? this.shown.scan.scope : null
      }
      openedMarkFor(kk) {
        return null !== this.shown && this.shown.replayId === kk ? this.shown.openedMark : null
      }
      chooseScope(kk, Rk) {
        var jk;
        (null === (jk = this.shown) || void 0 === jk ? void 0 : jk.replayId) === kk && (this.shown.scan.scope = Rk, this.changed())
      }
      subscribe(kk) {
        return this.listeners.add(kk)
      }
      startScan(kk, Rk) {
        const jk = {
            found: null,
            scope: null
          },
          rk = new AbortController;
        return this.scanning.set(Rk, rk), this.scan(kk, rk.signal).then((kk => {
          var Rk;
          jk.found = kk, (null === (Rk = this.shown) || void 0 === Rk ? void 0 : Rk.scan) === jk && this.show(this.shown.replayId, jk, this.shown.crops, this.shown.openedMark)
        }), (kk => {
          console.error(kk)
        })).finally((() => {
          this.scanning.delete(Rk)
        })), jk
      }
      showSettled() {
        const {
          settled: kk
        } = this;
        if (null !== kk && ![...this.opening].some((Rk => Rk > kk.open)) && (this.settled = null, this.replayId() === kk.replayId)) {
          for (const [Rk, jk] of this.scanning) Rk < kk.open && jk.abort();
          this.shownOpen = kk.open, this.show(kk.replayId, kk.scan, [], kk.openedMark)
        }
      }
      show(kk, Rk, jk, rk) {
        const Yk = Rk.found && jk.reduce(((kk, Rk) => function(kk, Rk, jk) {
          const rk = kk.moments.filter((kk => kk.vA >= Rk && kk.vA <= jk)).map((kk => ({
            ...kk,
            vA: kk.vA - Rk
          })));
          return {
            ...kk,
            moments: rk
          }
        }(kk, Rk.start, Rk.end)), Rk.found);
        this.shown = {
          replayId: kk,
          scan: Rk,
          crops: jk,
          moments: Yk,
          openedMark: rk
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((kk => {
          kk()
        }))
      }
    }((async function(kk, Rk) {
      var rk;
      if (kk.byteLength > (null !== (rk = (0, Qk.e)().maxBytes) && void 0 !== rk ? rk : 1 / 0)) return null;
      const Yk = kk.slice(),
        wk = await jk.e(311).then((() => jk(45691)));
      if (Rk.aborted) return null;
      const Tk = new wk.default;
      return new Promise(((kk, jk) => {
        Rk.addEventListener("abort", (() => {
          Tk.terminate(), kk(null)
        })), Tk.onmessage = Rk => {
          Tk.terminate(), kk(Rk.data)
        }, Tk.onerror = kk => {
          Tk.terminate(), jk(new Error(`Reading the replay's moments failed: ${kk.message}`))
        }, Tk.postMessage(Yk, [Yk.buffer])
      }))
    }), (() => {
      var kk, Rk;
      return null !== (kk = null === (Rk = Yk.gameBridge.latest("replay")) || void 0 === Rk ? void 0 : Rk.id) && void 0 !== kk ? kk : null
    }), (() => {
      var kk, Rk;
      return null !== (kk = null === (Rk = Yk.gameBridge.latest("replayEdits")) || void 0 === Rk ? void 0 : Rk.playbackMark) && void 0 !== kk ? kk : null
    }));

    function Ak(kk, Rk) {
      return Uk.open(kk, (() => (0, Qk.e)().open(kk, Rk)))
    }

    function Ck(kk, Rk, jk) {
      Uk.noteCrop(kk, Rk, jk)
    }

    function Ek(kk) {
      const [, Rk] = (0, rk.useReducer)((kk => kk + 1), 0);
      (0, rk.useEffect)((() => (Rk(), Uk.subscribe(Rk))), []), (0, rk.useEffect)((() => {
        Uk.noteReplayId(kk)
      }), [kk]);
      const jk = Uk.momentsFor(kk),
        Yk = Uk.openedMarkFor(kk),
        Qk = Uk.scopeFor(kk),
        wk = null === jk || null === jk.me ? "all" : null !== Qk && void 0 !== Qk ? Qk : jk.ownRecording ? "me" : "all",
        yk = (0, rk.useMemo)((() => null === jk ? [] : function(kk, Rk) {
          const jk = new ck(kk, null === kk.me ? "all" : Rk);
          return kk.moments.filter((kk => jk.shows(kk))).map((kk => jk.marker(kk)))
        }(jk, wk)), [jk, wk]),
        Ak = (0, rk.useCallback)((Rk => {
          null !== kk && Uk.chooseScope(kk, Rk)
        }), [kk]);
      return (0, rk.useMemo)((() => {
        if (null === jk || 0 === jk.moments.length) return null;
        const kk = null === jk.me ? null : jk.ownRecording ? "Me" : jk.names.get(jk.me) || Tk,
          Rk = jk.ownRecording ? null : Yk;
        return {
          markers: yk,
          followed: kk,
          scope: wk,
          onScopeChange: Ak,
          gameMark: Rk
        }
      }), [jk, yk, Ak, Yk, wk])
    }
  },
  39285: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk
    });
    var rk = jk(2663),
      Yk = jk(6630);

    function Qk() {
      const kk = (0, Yk.k)(),
        Rk = (0, rk.h)("replay", (kk => null !== kk));
      return kk || Rk
    }
  },
  39291: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Gk,
      g: () => Lk,
      i: () => Dk
    });
    var rk = jk(2604),
      Yk = jk(2633),
      Qk = jk(12908),
      wk = jk(12916),
      Tk = jk(6630),
      ck = jk(39293),
      yk = jk(39308),
      Uk = jk(39320),
      Ak = jk(2194);
    let Ck = !1;
    const Ek = new Set;

    function Gk(kk) {
      return Ek.has(kk)
    }
    async function Lk(kk) {
      await Ik(await (0, Qk.b)(kk))
    }
    async function Dk(kk, Rk) {
      if (!Ck && bk(kk)) {
        Ck = !0;
        try {
          if (!await (0, yk.b)() || !bk(kk)) return;
          const rk = await (0, Qk.b)(kk).catch((Rk => {
            var jk;
            Rk instanceof Error && Rk.message === wk.b.matchNotKept.text && (Ek.add(kk), (null === (jk = Yk.c.values.matchReplay) || void 0 === jk ? void 0 : jk.key) === kk && Yk.c.apply({
              matchReplay: null
            }));
            throw Rk
          }));
          if (!bk(kk)) return;
          (0, Ak.k)();
          const {
            pathname: Tk,
            search: ck
          } = window.location;
          Tk.startsWith("/play/") && (0, Uk.e)(Tk + ck);
          try {
            await Ik({
              bytes: rk.bytes,
              source: {
                ...rk.source,
                followEntityId: Rk
              }
            })
          } catch (jk) {
            throw Bk() && (0, Uk.e)("/"), jk
          }
        } finally {
          Ck = !1
        }
      }
    }

    function bk(kk) {
      var Rk;
      return (null === (Rk = Yk.c.values.matchReplay) || void 0 === Rk ? void 0 : Rk.key) === kk && Bk() && !(0, Tk.d)()
    }

    function Bk() {
      const {
        websocketUrl: kk,
        replay: Rk
      } = rk.gameBridge.latest("connectedGame");
      return null !== kk && !Rk
    }
    async function Ik(kk) {
      (0, Tk.h)(!0), await (0, ck.e)(kk.bytes, kk.source), rk.gameBridge.send("setReplayPlaying", !0)
    }
  },
  7920: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ck
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1867),
      wk = jk(1982),
      Tk = jk(5161),
      ck = jk(835),
      yk = jk(5114),
      Uk = jk(6556),
      Ak = jk(1413);

    function Ck(kk) {
      let {
        game: Rk
      } = kk;
      const jk = (0, ck.is99NightsCrazyGamesBundle)() ? "large" : "small",
        rk = (0, yk.g)(Rk, jk),
        Ck = (0, Tk.f)(rk),
        Ek = void 0 !== Ck.blurhash;
      return (0, Ak.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ck.isLoading && !Ek && (0, Ak.jsx)(wk.c, {
          loaderType: "Secondary"
        }), !Ck.failed && (null !== Ck.src || Ek) && (0, Ak.jsx)("div", {
          className: Yk()("SchematicImage", Uk.g, {
            SchematicImageFadeIn: Ck.fadeIn && !Ek
          }),
          style: (0, Uk.f)(Ck),
          children: (0, Ak.jsx)(Uk.b, {
            image: Ck
          })
        }), Ck.failed && (0, Ak.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ak.jsx)(Qk.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39079: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk = jk(6990),
      Yk = jk(6978);

    function Qk(kk) {
      let {
        children: Rk,
        showing: jk,
        globallyUniqueKey: Qk,
        alwaysMountChildren: wk = !1,
        doGameplayStartStopOnShow: Tk = !0,
        keepsMovement: ck = !1
      } = kk;
      return (0, Yk.d)(!0, jk, Qk, ck), (0, rk.e)(Tk, jk), jk || wk ? Rk : null
    }
  },
  12908: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Lk,
      f: () => Gk,
      j: () => Ek,
      k: () => Ck
    });
    const rk = {
      reason: "matchNotKept"
    };
    const Yk = "replays/m/",
      Qk = "A-Za-z0-9_",
      wk = new RegExp(`^${Yk.replace(/\//g,"\\/")}\\d{8}\\/[${Qk}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Tk = jk(761),
      ck = jk(2015),
      yk = jk(132),
      Uk = jk(1463),
      Ak = jk(12916);

    function Ck() {
      const kk = yk.currentUrl.getSearchParam(yk.MATCH_REPLAY_PARAM);
      return null === kk ? null : (yk.currentUrl.removeSearchParam(yk.MATCH_REPLAY_PARAM), function(kk) {
        return "string" === typeof kk && wk.test(kk)
      }(kk) ? kk : null)
    }

    function Ek() {
      return yk.currentUrl.getSearchParam(yk.MATCH_REPLAY_PARAM)
    }

    function Gk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ek();
      if (null === Rk) return kk;
      const jk = new URL(kk, window.location.origin);
      return jk.searchParams.set(yk.MATCH_REPLAY_PARAM, Rk), jk.pathname + jk.search + jk.hash
    }
    async function Lk(kk) {
      (0, Ak.f)(Ak.b.matchDownloading);
      try {
        return {
          bytes: await ck.d.getMatchReplay(await Uk.userContextManager.getCurrentUserContext(), kk),
          source: {
            fileName: kk.slice(kk.lastIndexOf("/") + 1)
          }
        }
      } catch (jk) {
        const kk = jk instanceof Tk.d && 435 === jk.httpCode && ("object" === typeof(Rk = jk.responseBody) && null !== Rk && Rk.reason === rk.reason) ? Ak.b.matchNotKept : Ak.b.matchDownloadFailed;
        throw new Error(kk.text, {
          cause: jk
        })
      } finally {
        (0, Ak.c)(Ak.b.matchDownloading)
      }
      var Rk
    }
  },
  12762: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck
    });
    var rk = jk(21),
      Yk = jk(3027),
      Qk = jk(1828),
      wk = jk(1888),
      Tk = jk(6688);
    const ck = async () => {
      if ((0, wk.l)()) {
        if (!0 !== await Qk.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== rk.c.get("gameState")) return
      }
      const kk = await (0, Tk.c)();
      "stay" !== kk && "inGame" === rk.c.get("gameState") && ("save" === kk && (0, Tk.g)(), (0, Yk.f)())
    }
  },
  39320: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      d: () => Qk,
      e: () => Yk
    });
    let rk = "/";

    function Yk(kk) {
      rk = kk
    }

    function Qk() {
      return rk
    }
    let wk = !1;
    async function Tk(kk, Rk) {
      if (!wk) {
        wk = !0;
        try {
          const [{
            reloadBloxd: rk
          }, {
            NotificationProvider: Yk
          }] = await Promise.all([Promise.resolve().then((() => jk(2375))), Promise.resolve().then((() => jk(1828)))]);
          if (!kk || !0 === await Yk.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void rk(Rk)
        } catch (rk) {
          console.error("Leaving the replay failed", rk)
        }
        wk = !1
      }
    }
  },
  39314: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      h: () => wk
    });
    var rk = jk(2604),
      Yk = jk(1828);
    async function Qk(kk) {
      return !0 === await Yk.NotificationProvider.showPromptPopup({
        title: kk,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function wk(kk) {
      return null === rk.gameBridge.latest("connectedGame").websocketUrl || Qk(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);