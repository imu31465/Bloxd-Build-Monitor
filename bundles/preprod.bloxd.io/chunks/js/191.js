export const id = 191;
export const ids = [191];
export const modules = {
  11015: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk
    });
    var Xk = Ck(11019);

    function Sk() {
      return (0, Xk.f)("Leave current game and play recording?")
    }
  },
  11010: (kk, ek, Ck) => {
    Ck.d(ek, {
      C: () => Gk,
      F: () => Pk,
      G: () => dk,
      H: () => ik,
      d: () => Sk,
      h: () => Xk,
      i: () => Tk,
      k: () => wk,
      o: () => Vk,
      s: () => Yk,
      t: () => uk,
      u: () => Qk,
      v: () => Jk,
      z: () => Kk
    });
    const Xk = [1, 2, 4, 8, 16, 32, 64],
      Sk = 5;

    function Tk(kk, ek) {
      return Math.max(0, Math.min(kk, ek))
    }

    function wk(kk) {
      const ek = kk.maxTick + 1,
        Ck = Math.max(1, Math.ceil(ek / kk.zoomLevel)),
        Xk = Math.floor(Ck / 2);
      let Sk = kk.centerTick - Xk;
      Sk = Math.max(0, Math.min(Sk, kk.maxTick - Ck + 1));
      return {
        viewStart: Sk,
        viewEnd: Math.min(kk.maxTick, Sk + Ck - 1)
      }
    }

    function ik(kk, ek, Ck) {
      return Ck <= ek ? 0 : (kk - ek) / (Ck - ek) * 100
    }

    function Gk(kk, ek, Ck) {
      const Xk = Ck - ek;
      return Math.round(ek + kk / 100 * Xk)
    }

    function Vk(kk, ek) {
      const Ck = Math.floor(kk / ek / 60),
        Xk = Math.floor(kk / ek % 60),
        Sk = kk % ek;
      return `${Ck.toString().padStart(2,"0")}:${Xk.toString().padStart(2,"0")}:${Sk.toString().padStart(2,"0")}`
    }

    function Yk(kk) {
      return Number.isInteger(kk) || Xk.includes(kk) ? `${Math.round(kk)}\xd7` : `${kk.toFixed(1)}\xd7`
    }

    function dk(kk, ek) {
      const Ck = Xk.indexOf(kk);
      if (-1 !== Ck) return "in" === ek ? Xk[Math.min(Ck + 1, Xk.length - 1)] : Xk[Math.max(Ck - 1, 0)];
      if ("in" === ek) {
        for (const ek of Xk)
          if (ek >= kk) return ek;
        return kk
      }
      for (let Sk = Xk.length - 1; Sk >= 0; Sk--)
        if (Xk[Sk] <= kk) return Xk[Sk];
      return Xk[0]
    }

    function uk(kk, ek) {
      const Ck = ek.getBoundingClientRect();
      if (Ck.width <= 0) return 0;
      const Xk = (kk - Ck.left) / Ck.width * 100;
      return Math.max(0, Math.min(100, Xk))
    }

    function Kk(kk, ek) {
      return ek <= 0 ? 0 : kk / ek * 100
    }

    function Qk(kk, ek, Ck) {
      const Xk = [];
      let Sk = Math.ceil(kk / Ck) * Ck;
      for (; Sk <= ek;) Xk.push(Sk), Sk += Ck;
      return Xk
    }

    function Jk(kk, ek) {
      return null !== kk && null !== ek && kk.inTick === ek.inTick && kk.outTick === ek.outTick
    }

    function Pk(kk, ek, Ck, Xk) {
      const Sk = null !== Ck && (kk < Ck.inTick || kk > Ck.outTick),
        Tk = Jk(Ck, Xk);
      return {
        pd: Math.max(0, kk - 3 * ek),
        clearMark: Sk && Tk,
        pastMark: Sk && !Tk
      }
    }
  },
  10986: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Qk,
      e: () => Pk,
      f: () => Jk,
      g: () => xk
    });
    var Xk = Ck(62),
      Sk = Ck(2756),
      Tk = Ck(10993),
      wk = Ck(11002),
      ik = Ck(156);
    const Gk = "Someone";
    class Vk {
      constructor(kk, ek) {
        this.found = kk, this.scope = ek, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = kk.me, this.myTeam = null === kk.me ? void 0 : kk.teams.get(kk.me), this.subject = kk.ownRecording || "me" === ek ? kk.me : null
      }
      shows(kk) {
        const {
          me: ek,
          myTeam: Ck
        } = this, Xk = "me" === this.scope;
        switch (kk.kind) {
          case "kill":
            return !Xk || kk.killer === ek || kk.victim === ek;
          case "death":
            return !Xk || kk.victim === ek;
          case "bed":
            return !Xk || kk.breaker === ek || kk.team === Ck;
          case "feed":
            return !Xk || kk.actor === ek || kk.targetId === ek;
          case "armour":
            return !Xk && !this.found.ownRecording || kk.player === ek;
          case "upgrade":
            return !Xk && !this.found.ownRecording || kk.team === Ck
        }
      }
      marker(kk) {
        const {
          subject: ek
        } = this, Ck = null === ek ? void 0 : this.myTeam;
        switch (kk.kind) {
          case "kill": {
            const Ck = kk.streak > 0 ? ` \xb7 ${kk.streak} kill streak` : "",
              Xk = `${kk.finalKill?"Final kill: ":""}${this.name(kk.killer)} eliminated ${this.name(kk.victim,"you")}${Ck}`;
            if (kk.victim === ek) return {
              pd: kk.pd,
              icon: "skull",
              tone: "bad",
              label: Xk
            };
            const Sk = kk.finalKill ? "star" : kk.streak > 0 ? "fire" : "swords";
            return {
              pd: kk.pd,
              icon: Sk,
              tone: kk.killer === ek ? "good" : "neutral",
              label: Xk
            }
          }
          case "death":
            return {
              pd: kk.pd, icon: "skull", tone: kk.victim === ek ? "bad" : "neutral", label: `${this.name(kk.victim)} died`
            };
          case "bed": {
            var Xk;
            const Sk = null === kk.breaker ? null !== (Xk = kk.breakerName) && void 0 !== Xk ? Xk : "Something" : this.name(kk.breaker),
              Tk = kk.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,ik.B)(kk.team)} bed`,
              wk = kk.team === Ck ? "bad" : kk.breaker === ek && null !== ek ? "good" : "neutral";
            return {
              pd: kk.pd,
              icon: "hammer",
              tone: wk,
              label: `${Sk} broke ${Tk}`
            }
          }
          case "feed": {
            const ek = null === kk.targetId ? kk.targetName : this.name(kk.targetId, "you"),
              Ck = null === ek ? "" : ` \u2192 ${ek}`,
              Xk = "" === kk.withItem ? "" : ` (${kk.withItem})`;
            return {
              pd: kk.pd,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(kk.actor)}${Ck}${Xk}`
            }
          }
          case "armour":
            return {
              pd: kk.pd, icon: "shield", tone: kk.player === ek ? "good" : "neutral", label: `${this.name(kk.player)} got ${kk.material} armour`
            };
          case "upgrade": {
            const ek = kk.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,ik.B)(kk.team)} team`;
            return {
              pd: kk.pd,
              icon: "angles-up",
              tone: kk.team === Ck ? "good" : "neutral",
              label: `${ek} upgraded armour to ${kk.tier}`
            }
          }
        }
      }
      name(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return kk === this.me && this.found.ownRecording ? ek : this.found.names.get(kk) || Gk
      }
    }
    var Yk = Ck(1631);
    var dk = Ck(11010);
    const uk = new class {
      constructor(kk, ek, Ck) {
        this.scan = kk, this.replayId = ek, this.playbackMark = Ck, this.listeners = new Yk.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(kk, ek) {
        var Ck, Xk;
        let Sk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Tk = ++this.opens;
        this.opening.add(Tk), this.crop = null;
        const wk = this.startScan(kk, Tk, Sk);
        try {
          await ek()
        } catch (Yk) {
          var ik;
          throw this.opening.delete(Tk), null === (ik = this.scanning.get(Tk)) || void 0 === ik || ik.abort(), this.showSettled(), Yk
        }
        this.opening.delete(Tk);
        const Gk = this.replayId(),
          Vk = this.playbackMark();
        null !== Gk && Tk > (null !== (Ck = null === (Xk = this.settled) || void 0 === Xk ? void 0 : Xk.open) && void 0 !== Ck ? Ck : this.shownOpen) && (this.settled = {
          open: Tk,
          replayId: Gk,
          scan: wk,
          openedMark: Vk
        }), this.showSettled()
      }
      noteCrop(kk, ek, Ck) {
        var Xk;
        const Sk = (null === (Xk = this.shown) || void 0 === Xk ? void 0 : Xk.replayId) === kk ? this.shown : null;
        this.crop = Sk && {
          fromId: kk,
          scan: Sk.scan,
          crops: [...Sk.crops, {
            start: ek,
            end: Ck
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(kk) {
        const {
          crop: ek
        } = this;
        null !== ek && null !== kk && kk !== ek.fromId && (this.crop = null, this.show(kk, ek.scan, ek.crops, null))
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
      followedFor(kk) {
        var ek;
        if (null === this.shown || this.shown.replayId !== kk) return null;
        const {
          crops: Ck,
          scan: Xk
        } = this.shown;
        return 0 === Ck.length || !0 === (null === (ek = Xk.followed) || void 0 === ek ? void 0 : ek.whole) ? Xk.followed : null
      }
      chooseScope(kk, ek) {
        var Ck;
        (null === (Ck = this.shown) || void 0 === Ck ? void 0 : Ck.replayId) === kk && (this.shown.scan.scope = ek, this.changed())
      }
      subscribe(kk) {
        return this.listeners.add(kk)
      }
      startScan(kk, ek, Ck) {
        const Xk = {
            found: null,
            scope: null,
            followed: Ck
          },
          Sk = new AbortController;
        return this.scanning.set(ek, Sk), this.scan(kk, Sk.signal).then((kk => {
          var ek;
          Xk.found = kk, (null === (ek = this.shown) || void 0 === ek ? void 0 : ek.scan) === Xk && this.show(this.shown.replayId, Xk, this.shown.crops, this.shown.openedMark)
        }), (kk => {
          console.error(kk)
        })).finally((() => {
          this.scanning.delete(ek)
        })), Xk
      }
      showSettled() {
        const {
          settled: kk
        } = this;
        if (null !== kk && ![...this.opening].some((ek => ek > kk.open)) && (this.settled = null, this.replayId() === kk.replayId)) {
          for (const [ek, Ck] of this.scanning) ek < kk.open && Ck.abort();
          this.shownOpen = kk.open, this.show(kk.replayId, kk.scan, [], kk.openedMark)
        }
      }
      show(kk, ek, Ck, Xk) {
        const Sk = ek.found && Ck.reduce(((kk, ek) => function(kk, ek, Ck) {
          const Xk = kk.moments.filter((kk => kk.pd >= ek && kk.pd <= Ck)).map((kk => ({
            ...kk,
            pd: kk.pd - ek
          })));
          return {
            ...kk,
            moments: Xk
          }
        }(kk, ek.start, ek.end)), ek.found);
        this.shown = {
          replayId: kk,
          scan: ek,
          crops: Ck,
          moments: Sk,
          openedMark: Xk
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((kk => {
          kk()
        }))
      }
    }((async function(kk, ek) {
      var Xk;
      if (kk.byteLength > (null !== (Xk = (0, Tk.e)().maxBytes) && void 0 !== Xk ? Xk : 1 / 0)) return null;
      const Sk = kk.slice(),
        wk = await Ck.e(303).then((() => Ck(44557)));
      if (ek.aborted) return null;
      const ik = new wk.default;
      return new Promise(((kk, Ck) => {
        ek.addEventListener("abort", (() => {
          ik.terminate(), kk(null)
        })), ik.onmessage = ek => {
          ik.terminate(), kk(ek.data)
        }, ik.onerror = kk => {
          ik.terminate(), Ck(new Error(`Reading the replay's moments failed: ${kk.message}`))
        }, ik.postMessage(Sk, [Sk.buffer])
      }))
    }), (() => {
      var kk, ek;
      return null !== (kk = null === (ek = Sk.gameBridge.latest("replay")) || void 0 === ek ? void 0 : ek.id) && void 0 !== kk ? kk : null
    }), (() => {
      var kk, ek;
      return null !== (kk = null === (ek = Sk.gameBridge.latest("replayEdits")) || void 0 === ek ? void 0 : ek.playbackMark) && void 0 !== kk ? kk : null
    }));
    let Kk = !1;

    function Qk() {
      return Kk
    }
    async function Jk(kk, ek) {
      const Ck = Kk;
      Kk = void 0 !== ek.matchKey;
      try {
        await uk.open(kk, (() => (0, Tk.e)().open(kk, ek)), (0, wk.c)(kk, ek))
      } catch (Xk) {
        throw Kk = Ck, Xk
      }
    }

    function Pk(kk, ek, Ck) {
      uk.noteCrop(kk, ek, Ck)
    }

    function xk(kk, ek) {
      const [, Ck] = (0, Xk.useReducer)((kk => kk + 1), 0);
      (0, Xk.useEffect)((() => (Ck(), uk.subscribe(Ck))), []), (0, Xk.useEffect)((() => {
        uk.noteReplayId(kk)
      }), [kk]);
      const Sk = uk.momentsFor(kk),
        Tk = uk.openedMarkFor(kk),
        wk = uk.followedFor(kk),
        ik = (0, Xk.useMemo)((() => null === Sk ? null : function(kk, ek, Ck, Xk) {
          return null !== ek && kk.names.has(ek.nX) && (ek.whole || null === Xk || (0, dk.v)(Ck, Xk)) ? {
            ...kk,
            me: ek.nX
          } : kk
        }(Sk, wk, ek, Tk)), [Sk, wk, ek, Tk]),
        Yk = uk.scopeFor(kk),
        Kk = null === ik || null === ik.me ? "all" : null !== Yk && void 0 !== Yk ? Yk : ik.ownRecording ? "me" : "all",
        Qk = (0, Xk.useMemo)((() => null === ik ? [] : function(kk, ek) {
          const Ck = new Vk(kk, null === kk.me ? "all" : ek);
          return kk.moments.filter((kk => Ck.shows(kk))).map((kk => Ck.marker(kk)))
        }(ik, Kk)), [ik, Kk]),
        Jk = (0, Xk.useCallback)((ek => {
          null !== kk && uk.chooseScope(kk, ek)
        }), [kk]);
      return (0, Xk.useMemo)((() => {
        if (null === ik || 0 === ik.moments.length) return null;
        const kk = null === ik.me ? null : ik.ownRecording ? "Me" : ik.names.get(ik.me) || Gk,
          ek = ik.ownRecording ? null : Tk;
        return {
          markers: Qk,
          followed: kk,
          scope: Kk,
          onScopeChange: Jk,
          gameMark: ek
        }
      }), [ik, Qk, Jk, Tk, Kk])
    }
  },
  10958: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => yk,
      h: () => Qk,
      i: () => Jk,
      l: () => Pk
    });
    var Xk = Ck(2756),
      Sk = Ck(2792),
      Tk = Ck(10965),
      wk = Ck(10969),
      ik = Ck(7246),
      Gk = Ck(10986),
      Vk = Ck(11015),
      Yk = Ck(11027),
      dk = Ck(2251);
    let uk = !1;
    const Kk = new Set;

    function Qk(kk) {
      return Kk.has(kk)
    }
    async function Jk(kk, ek) {
      const Ck = await (0, Tk.b)(kk).catch((ek => {
          throw ek instanceof Error && ek.message === wk.d.matchNotKept.text && Kk.add(kk), ek
        })),
        {
          followEntityId: Xk
        } = ek;
      await Ak(null === Xk ? Ck : {
        bytes: Ck.bytes,
        source: {
          ...Ck.source,
          followEntityId: Xk
        }
      }, {
        fromStart: "start" === ek.from
      })
    }
    async function Pk(kk, ek) {
      if (!uk && xk(kk)) {
        uk = !0;
        try {
          if (!await (0, Vk.d)() || !xk(kk)) return;
          const Xk = await (0, Tk.b)(kk).catch((ek => {
            var Ck;
            ek instanceof Error && ek.message === wk.d.matchNotKept.text && (Kk.add(kk), (null === (Ck = Sk.c.values.matchReplay) || void 0 === Ck ? void 0 : Ck.key) === kk && Sk.c.apply({
              matchReplay: null
            }));
            throw ek
          }));
          if (!xk(kk)) return;
          (0, dk.i)();
          const {
            pathname: ik,
            search: Gk
          } = window.location;
          ik.startsWith("/play/") && (0, Yk.k)(ik + Gk);
          try {
            await Ak({
              bytes: Xk.bytes,
              source: {
                ...Xk.source,
                followEntityId: ek
              }
            }, {
              fromStart: !1
            })
          } catch (Ck) {
            throw ck() && (0, Yk.k)("/"), Ck
          }
        } finally {
          uk = !1
        }
      }
    }

    function xk(kk) {
      var ek;
      return (null === (ek = Sk.c.values.matchReplay) || void 0 === ek ? void 0 : ek.key) === kk && ck() && !(0, ik.i)()
    }

    function ck() {
      const {
        websocketUrl: kk,
        replay: ek
      } = Xk.gameBridge.latest("connectedGame");
      return null !== kk && !ek
    }
    async function Ak(kk, ek) {
      let {
        fromStart: Ck
      } = ek;
      await Uk({
        bytes: kk.bytes,
        source: Ck ? {
          ...kk.source,
          fromStart: Ck
        } : kk.source
      }), Xk.gameBridge.send("setReplayPlaying", !0)
    }
    async function yk(kk) {
      await Uk(kk);
      const {
        fromStart: ek,
        followEntityId: Ck,
        matchKey: Sk
      } = kk.source;
      !0 !== ek && null === (null !== Ck && void 0 !== Ck ? Ck : null) && void 0 === Sk || Xk.gameBridge.send("setReplayPlaying", !0)
    }
    async function Uk(kk) {
      let {
        bytes: ek,
        source: Ck
      } = kk;
      (0, ik.k)(!0), await (0, Gk.f)(ek, Ck), !0 === Ck.fromStart && Xk.gameBridge.send("playReplayFromStart", null)
    }
  },
  10965: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk,
      e: () => Qk,
      g: () => Kk,
      k: () => dk,
      o: () => uk
    });
    var Xk = Ck(10978),
      Sk = Ck(417),
      Tk = Ck(2058),
      wk = Ck(129),
      ik = Ck(1420),
      Gk = Ck(10969);
    const Vk = "~potg",
      Yk = "~start";

    function dk(kk, ek) {
      const {
        from: Ck,
        followEntityId: Sk
      } = ek, Tk = null !== Sk && Xk.b.test(Sk) ? `~${Sk}` : "";
      return "start" === Ck ? "" === Tk ? kk : `${kk}${Yk}${Tk}` : `${kk}${Vk}${Tk}`
    }

    function uk() {
      const kk = wk.currentUrl.getSearchParam(wk.MATCH_REPLAY_PARAM);
      return null === kk ? null : (wk.currentUrl.removeSearchParam(wk.MATCH_REPLAY_PARAM), function(kk) {
        const ek = kk.includes(Yk),
          Ck = ek ? Yk : Vk,
          Sk = kk.indexOf(Ck),
          Tk = Sk < 0 ? kk : kk.slice(0, Sk);
        if (!(0, Xk.j)(Tk)) return null;
        if (Sk < 0) return {
          key: Tk,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const wk = kk.slice(Sk + Ck.length);
        return "" === wk || wk.startsWith("~") ? {
          key: Tk,
          start: {
            from: ek ? "start" : "playOfTheGame",
            followEntityId: Xk.b.test(wk.slice(1)) ? wk.slice(1) : null
          }
        } : null
      }(kk))
    }

    function Kk() {
      return wk.currentUrl.getSearchParam(wk.MATCH_REPLAY_PARAM)
    }

    function Qk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kk();
      if (null === ek) return kk;
      const Ck = new URL(kk, window.location.origin);
      return Ck.searchParams.set(wk.MATCH_REPLAY_PARAM, ek), Ck.pathname + Ck.search + Ck.hash
    }
    async function Jk(kk) {
      (0, Gk.l)(Gk.d.matchDownloading);
      try {
        return {
          bytes: await Tk.c.getMatchReplay(await ik.userContextManager.getCurrentUserContext(), kk),
          source: {
            fileName: kk.slice(kk.lastIndexOf("/") + 1),
            matchKey: kk
          }
        }
      } catch (ek) {
        const kk = ek instanceof Sk.b && 435 === ek.httpCode && (0, Xk.f)(ek.responseBody) ? Gk.d.matchNotKept : Gk.d.matchDownloadFailed;
        throw new Error(kk.text, {
          cause: ek
        })
      } finally {
        (0, Gk.h)(Gk.d.matchDownloading)
      }
    }
  },
  11002: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      d: () => ik
    });
    var Xk = Ck(10978);
    const Sk = (new TextEncoder).encode("BLXFOLLO"),
      Tk = "w",
      wk = "m";

    function ik(kk, ek) {
      if (null === ek || !Xk.b.test(ek.nX)) return kk;
      const Ck = (new TextEncoder).encode(`${ek.whole?Tk:wk}${ek.nX}`),
        ik = new Uint8Array(kk.length + Ck.length + 1 + Sk.length);
      return ik.set(kk), ik.set(Ck, kk.length), ik[kk.length + Ck.length] = Ck.length, ik.set(Sk, kk.length + Ck.length + 1), ik
    }

    function Gk(kk, ek) {
      var Ck;
      const ik = null !== (Ck = ek.followEntityId) && void 0 !== Ck ? Ck : null;
      return null !== ik ? {
        nX: ik,
        whole: !0 === ek.fromStart
      } : void 0 === ek.matchKey ? function(kk) {
        const ek = kk.length - Sk.length - 1,
          Ck = Sk.every(((Ck, Xk) => kk[ek + 1 + Xk] === Ck));
        if (ek < 0 || !Ck || kk[ek] > ek) return null;
        const ik = (new TextDecoder).decode(kk.subarray(ek - kk[ek], ek)),
          Gk = ik.slice(1);
        return ik[0] !== Tk && ik[0] !== wk || !Xk.b.test(Gk) ? null : {
          nX: Gk,
          whole: ik[0] === Tk
        }
      }(kk) : null
    }
  },
  11027: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      h: () => Tk,
      k: () => Sk
    });
    let Xk = "/";

    function Sk(kk) {
      Xk = kk
    }

    function Tk() {
      return Xk
    }
    let wk = !1;
    async function ik(kk, ek) {
      if (!wk) {
        wk = !0;
        try {
          const [{
            reloadBloxd: Xk
          }, {
            NotificationProvider: Sk
          }] = await Promise.all([Promise.resolve().then((() => Ck(2501))), Promise.resolve().then((() => Ck(1874)))]);
          if (!kk || !0 === await Sk.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Xk(ek)
        } catch (Xk) {
          console.error("Leaving the replay failed", Xk)
        }
        wk = !1
      }
    }
  },
  11019: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      f: () => wk
    });
    var Xk = Ck(2756),
      Sk = Ck(1874);
    async function Tk(kk) {
      return !0 === await Sk.NotificationProvider.showPromptPopup({
        title: kk,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function wk(kk) {
      return null === Xk.gameBridge.latest("connectedGame").websocketUrl || Tk(kk)
    }
  },
  10978: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      d: () => wk,
      f: () => Sk,
      j: () => uk
    });
    const Xk = {
      reason: "matchNotKept"
    };

    function Sk(kk) {
      return "object" === typeof kk && null !== kk && kk.reason === Xk.reason
    }
    const Tk = "replays/m/",
      wk = 7776e6,
      ik = "A-Za-z0-9_",
      Gk = new RegExp(`^${Tk.replace(/\//g,"\\/")}\\d{8}\\/[${ik}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Vk(kk) {
      return "string" === typeof kk && Gk.test(kk)
    }
    const Yk = /^[0-9A-Za-z_-]{1,24}$/;
    const dk = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Gk.source})|(${dk.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function uk(kk) {
      return Vk(kk) || function(kk) {
        return "string" === typeof kk && dk.test(kk)
      }(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);