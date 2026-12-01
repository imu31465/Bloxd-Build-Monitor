export const id = 10;
export const ids = [10];
export const modules = {
  38839: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => er,
      g: () => Zr,
      j: () => yr,
      l: () => Nr
    });
    var pr = tr(35935),
      sr = tr(3672),
      Kr = tr(3677),
      Cr = tr(10141),
      br = tr(1669),
      kr = tr(72),
      Sr = tr(88),
      Rr = tr(1423);

    function Nr() {
      var rr;
      return (0, br.g)(sr.g, (0, sr.A)()), (0, Rr.jsx)(Rr.Fragment, {
        children: null === (rr = (0, sr.A)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function yr(rr) {
      var Lr;
      let {
        show: tr
      } = rr;
      (0, br.g)(sr.g, (0, sr.A)());
      const Sr = null === (Lr = (0, sr.A)()) || void 0 === Lr ? void 0 : Lr.menu;
      return (0, kr.useEffect)((() => {
        var rr;
        tr || (null === Sr || void 0 === Sr || null === (rr = Sr.onClose) || void 0 === rr || rr.call(Sr), (0, Kr.u)())
      }), [tr, Sr]), (0, kr.useEffect)((() => tr ? (0, Cr.d)(Kr.x, Kr.h) : void 0), [tr]), (0, Rr.jsx)(pr.c, {
        showing: tr,
        globallyUniqueKey: "clientGameMenu",
        children: null === Sr || void 0 === Sr ? void 0 : Sr.content
      })
    }
    const qr = new Map,
      Br = new Set;

    function ar(rr, Lr) {
      Lr ? qr.set(rr, Lr) : qr.delete(rr);
      for (const tr of Br) tr()
    }

    function er(rr) {
      let {
        placement: Lr = "bottom"
      } = rr;
      const tr = (0, kr.useRef)(null);
      return (0, kr.useLayoutEffect)((() => {
        const rr = tr.current;
        return ar(Lr, rr), () => {
          qr.get(Lr) === rr && ar(Lr, null)
        }
      }), [Lr]), (0, Rr.jsx)("div", {
        ref: tr,
        id: `clientGameHud-${Lr}`,
        style: {
          display: "contents"
        }
      })
    }

    function Zr(rr) {
      let {
        children: Lr,
        placement: tr = "bottom"
      } = rr;
      const [pr, sr] = (0, kr.useState)((() => {
        var rr;
        return null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null
      }));
      return (0, kr.useEffect)((() => {
        const rr = () => {
          var rr;
          sr(null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null)
        };
        return Br.add(rr), rr(), () => {
          Br.delete(rr)
        }
      }), [tr]), pr ? (0, Sr.createPortal)(Lr, pr) : null
    }
  },
  38842: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => cr,
      f: () => Zr,
      h: () => jr
    });
    const pr = !0;
    var sr = tr(289),
      Kr = tr(1525),
      Cr = (tr(2266), tr(2237), tr(4617)),
      br = tr(1669),
      kr = tr(3212),
      Sr = tr(3644);
    const Rr = "postMatchShownChanged";
    let Nr, yr = !1,
      qr = 0,
      Br = 0;
    const ar = 3e4;

    function er(rr) {
      const Lr = ++qr;
      return (0, Cr.f)("post_match_screen_v1", {
        maxAgeMs: rr
      }).catch((rr => (console.warn("Couldn't read the post-match screen's live flag", rr), null))).then((rr => {
        if (null !== rr && Lr > Br) {
          Br = Lr;
          const tr = Nr !== rr;
          Nr = rr, tr && Kr.d.qN(Rr, !rr, !0)
        }
      }))
    }

    function Zr() {
      pr && er(null === vr ? ar : 0)
    }
    let vr = null;

    function wr(rr) {
      var Lr;
      return (null === (Lr = vr) || void 0 === Lr ? void 0 : Lr.matchKey) !== rr && (vr = {
        matchKey: rr,
        off: Nr,
        noted: !1
      }), vr
    }

    function xr(rr) {
      if (yr) return !0;
      if (!pr || "results" !== sr.e.post_match_screen_v1) return !1;
      const Lr = null === rr ? Nr : wr(rr).off;
      return void 0 === Lr ? void 0 : !Lr
    }

    function jr() {
      var rr, Lr;
      const tr = null !== (rr = null === (Lr = (0, Sr.g)("postMatchReport")) || void 0 === Lr ? void 0 : Lr.matchKey) && void 0 !== rr ? rr : null,
        pr = (0, kr.c)();
      return (0, br.d)(Rr, pr), xr(tr)
    }

    function gr(rr) {
      rr.off || (0, sr.p)("post_match_screen_v1")
    }

    function cr(rr) {
      if (!pr) return;
      const Lr = wr(rr);
      Lr.noted || (Lr.noted = !0, void 0 === Lr.off ? er(ar).then((() => {
        var tr;
        vr === Lr && (Lr.off = null !== (tr = Nr) && void 0 !== tr && tr, gr(Lr), Kr.d.qN(Rr, !0 === xr(rr), !0))
      })).catch((rr => {
        console.warn("Couldn't apply the post-match screen's live flag", rr)
      })) : gr(Lr))
    }
  },
  6169: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1554),
      Cr = tr(1548),
      br = tr(5098),
      kr = tr(144),
      Sr = tr(5142),
      Rr = tr(5129),
      Nr = tr(1423);

    function yr(rr) {
      let {
        game: Lr
      } = rr;
      const tr = (0, kr.is99NightsCrazyGamesBundle)() ? "large" : "small",
        pr = (0, Sr.h)(Lr, tr),
        yr = (0, br.g)(pr),
        qr = void 0 !== yr.blurhash;
      return (0, Nr.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [yr.isLoading && !qr && (0, Nr.jsx)(Cr.e, {
          loaderType: "Secondary"
        }), !yr.failed && (null !== yr.src || qr) && (0, Nr.jsx)("div", {
          className: sr()("SchematicImage", Rr.i, {
            SchematicImageFadeIn: yr.fadeIn && !qr
          }),
          style: (0, Rr.e)(yr),
          children: (0, Nr.jsx)(Rr.d, {
            image: yr
          })
        }), yr.failed && (0, Nr.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Nr.jsx)(Kr.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6175: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(1423);

    function br(rr) {
      let {
        columns: Lr,
        rows: tr,
        getRowKey: sr,
        renderRow: br,
        className: kr
      } = rr;
      return (0, Cr.jsxs)("table", {
        className: Kr()("Table", kr),
        children: [(0, Cr.jsx)("thead", {
          children: (0, Cr.jsx)("tr", {
            children: Lr.map((rr => (0, Cr.jsx)("th", {
              children: rr.header
            }, rr.key)))
          })
        }), (0, Cr.jsx)("tbody", {
          children: tr.map(((rr, Lr) => (0, Cr.jsx)(pr.Fragment, {
            children: br(rr, Lr)
          }, sr(rr))))
        })]
      })
    }
  },
  38865: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      e: () => sr,
      h: () => Kr
    });
    var pr = tr(72);

    function sr(rr) {
      return br(rr, kr)
    }

    function Kr(rr) {
      return br(rr, Sr)
    }

    function Cr(rr) {
      return `${Math.floor(rr/60)}:${String(rr%60).padStart(2,"0")}`
    }

    function br(rr, Lr) {
      const [, tr] = (0, pr.useState)(null);
      return (0, pr.useEffect)((() => {
        if (0 === rr) return;
        const pr = window.setInterval((() => {
          const pr = Lr(rr);
          tr((Lr => (null === Lr || void 0 === Lr ? void 0 : Lr.endsAt) === rr && Lr.value === pr ? Lr : {
            endsAt: rr,
            value: pr
          }))
        }), 250);
        return () => {
          window.clearInterval(pr)
        }
      }), [rr, Lr]), Lr(rr)
    }

    function kr(rr) {
      return (rr - performance.now()) / 1e3
    }

    function Sr(rr) {
      return Math.max(0, Math.ceil(kr(rr)))
    }
  },
  38845: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => kr
    });
    var pr = tr(1534),
      sr = tr(26),
      Kr = tr(2282),
      Cr = tr(1504),
      br = tr(1735);

    function kr() {
      const rr = (0, br.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Lr
        } = (0, Kr.i)("connectedGame");
      return () => {
        (0, Cr.Y)((() => {
          (0, sr.o)("inGameReplay"), rr((0, pr.d)(Lr))
        }), "video_start")
      }
    }
  },
  10141: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => sr
    });
    let pr = null;
    const sr = function(rr) {
        const Lr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pr = Lr, () => {
          pr === Lr && (pr = null)
        }
      },
      Kr = () => {
        var rr;
        return null !== (rr = pr) && void 0 !== rr && rr.canCycle() ? pr.cycle : null
      }
  },
  40872: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    const pr = 4,
      sr = 12e3,
      Kr = 1e3;
    class Cr {
      constructor() {
        let {
          limit: rr = pr,
          windowMs: Lr = sr,
          spacingMs: tr = Kr,
          now: Cr = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = rr, this.windowMs = Lr, this.spacingMs = tr, this.now = Cr
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const rr of this.priority) rr.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const rr = this.now();
        this.sent.push(rr), this.lastSentAt = rr, this.schedule(), this.notify()
      }
      addPriority(rr) {
        return this.priority.add(rr), () => {
          this.priority.delete(rr)
        }
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const rr of this.priority)
          if (rr.waiting()) return !0;
        return !1
      }
      prune() {
        const rr = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= rr;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const rr = this.now(),
          Lr = this.lastSentAt + this.spacingMs,
          tr = Math.min(Lr > rr ? Lr : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        tr !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, tr - rr)))
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  41681: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    const pr = 1e3;

    function sr(rr, Lr) {
      const tr = performance.now() + rr;
      return 0 !== Lr && Math.abs(tr - Lr) < pr ? Lr : tr
    }
  },
  38753: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      f: () => Kr,
      j: () => yr,
      l: () => br,
      m: () => kr,
      n: () => qr,
      q: () => Sr
    });
    var pr = tr(33),
      sr = tr(1516);
    const Kr = "clientGameKillfeedChanged";
    let Cr = null;

    function br() {
      return (0, sr.d)() ? null : Cr
    }

    function kr() {
      pr.l.qN(Kr)
    }

    function Sr(rr) {
      return Cr = rr, kr(), () => {
        Cr === rr && (Cr = null, kr())
      }
    }
    const Rr = "clientGameHeldItemLabelChanged";
    let Nr = null;

    function yr() {
      return (0, sr.d)() ? null : Nr
    }

    function qr(rr) {
      return Nr = rr, pr.l.qN(Rr), () => {
        Nr === rr && (Nr = null, pr.l.qN(Rr))
      }
    }
  },
  41675: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      i: () => Cr
    });
    var pr = tr(33),
      sr = tr(1627);
    class Kr {
      constructor(rr, Lr) {
        this.sliceEvent = rr, this.slices = Lr, this.seq = 0
      }
      get(rr) {
        return this.slices[rr]
      }
      set(rr, Lr) {
        this.slices[rr] = Lr, pr.l.qN(this.sliceEvent(rr), Lr, !0)
      }
      entry(rr) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: rr
        }
      }
    }

    function Cr(rr, Lr) {
      return (0, sr.c)(rr.sliceEvent(Lr), (() => rr.get(Lr)))
    }
  },
  41645: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => hL
    });
    var pr = tr(72);
    const sr = "bedwarsLobby";
    var Kr = tr(3672),
      Cr = tr(40261),
      br = tr(41648),
      kr = tr(1218),
      Sr = tr.n(kr),
      Rr = tr(2282),
      Nr = tr(1554),
      yr = tr(2207),
      qr = tr(1317),
      Br = tr(41662),
      ar = tr(41671),
      er = tr(2227),
      Zr = tr(38865),
      vr = tr(41675),
      wr = tr(388);
    const xr = "bedwarsHud:",
      jr = ["Coal", "Iron Bar", "Moonstone", "Diamond"];

    function gr(rr) {
      if ("" !== rr) return {
        "--team": (0, wr.gb)(rr),
        "--teamText": (0, wr.hb)(rr)
      }
    }

    function cr(rr) {
      return `${(0,wr.cb)(rr)} Bed`
    }

    function lr(rr, Lr) {
      return rr(`${xr}team_${Lr}`)
    }

    function fr(rr, Lr) {
      return [...rr.filter((rr => {
        let [tr] = rr;
        return tr === Lr
      })), ...rr.filter((rr => {
        let [tr] = rr;
        return tr !== Lr
      }))]
    }

    function ur(rr, Lr) {
      return rr(`${xr}phase_${Lr}`)
    }

    function Hr(rr) {
      switch (rr) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
          return null
      }
    }
    const Er = new Set(["armour", "damage", "generator"]);
    var Yr = tr(1423);
    const Fr = "bedwarsOverlays:";

    function ir(rr, Lr) {
      const [, tr, pr, sr, Kr] = Lr;
      return "spectated" === tr ? "" === sr ? rr(`${Fr}matchOver`) : rr(`${Fr}teamWins`, {
        team: lr(rr, sr)
      }) : "win" === tr ? rr(`${Fr}victory`) : 0 === pr || Kr.length <= 2 ? rr(`${Fr}defeat`) : rr(`${Fr}placeTitle`, {
        place: String(pr)
      })
    }

    function nr(rr) {
      var Lr;
      const tr = null === (Lr = (0, vr.i)(rr, "hud").wire) || void 0 === Lr ? void 0 : Lr[0],
        {
          wire: pr,
          lobbyAt: sr
        } = (0, vr.i)(rr, "roundEnd"),
        Kr = (0, Zr.h)(sr) > 0;
      return "ended" === tr && "roundEnd" === pr[0] && "spectated" !== pr[1] && Kr ? pr : null
    }

    function Dr(rr) {
      let {
        result: Lr
      } = rr;
      const {
        t: tr
      } = (0, qr.z)(), pr = Lr[3];
      return (0, Yr.jsxs)("div", {
        className: Sr()("BedwarsResultHeading", {
          Won: "win" === Lr[1]
        }),
        children: [(0, Yr.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: ir(tr, Lr)
        }), "" !== pr && (0, Yr.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: gr(pr),
          children: tr(`${Fr}teamWins`, {
            team: lr(tr, pr)
          })
        })]
      })
    }

    function Tr(rr) {
      let {
        team: Lr,
        gone: tr = !1
      } = rr;
      return (0, Yr.jsx)("span", {
        className: Sr()("BedwarsBedIcon", {
          Gone: tr
        }),
        children: (0, Yr.jsx)(er.b, {
          itemName: cr(Lr),
          amount: 0
        })
      })
    }

    function Jr(rr) {
      var Lr;
      let {
        store: tr,
        variation: pr
      } = rr;
      const {
        t: sr
      } = (0, qr.z)(), Kr = (0, vr.i)(tr, "leaderboard"), [, Cr = "", br = "", kr = "", , Sr = []] = null !== (Lr = (0, vr.i)(tr, "hud").wire) && void 0 !== Lr ? Lr : [], Rr = fr(Sr.filter((rr => rr[3] > 0)), kr);
      return (0, Yr.jsx)(Br.i, {
        titleId: "bedwarsBoardTitle",
        title: sr(`${Fr}mode_${null!==pr&&void 0!==pr?pr:"4v4v4v4"}`),
        className: `BedwarsBoard BedwarsBoardCols${Pr(Rr.length)}`,
        meta: (0, Yr.jsxs)(Yr.Fragment, {
          children: [Cr && (0, Yr.jsx)("span", {
            children: Cr
          }), br && (0, Yr.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: br
          })]
        }),
        children: Rr.map((rr => (0, Yr.jsx)(Wr, {
          team: rr,
          mine: rr[0] === kr,
          rows: Kr.filter((Lr => Lr[2] === rr[0]))
        }, rr[0])))
      })
    }

    function Wr(rr) {
      let {
        team: [Lr, tr, pr, , sr],
        mine: Kr,
        rows: Cr
      } = rr;
      const {
        t: br
      } = (0, qr.z)(), kr = (0, ar.k)(), yr = (0, ar.h)(), er = (0, Rr.i)("lobbyLeaderboardRows"), Zr = [{
        key: "name",
        header: (0, Yr.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Yr.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Yr.jsx)(Tr, {
              team: Lr,
              gone: "gone" === tr
            }), lr(br, Lr), Kr && (0, Yr.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", br(`${Fr}you`)]
            })]
          }), (0, Yr.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== tr && (0, Yr.jsxs)(Yr.Fragment, {
              children: [(0, Yr.jsx)(Nr.d, {
                name: "check"
              }), " ", br(`${Fr}bed`)]
            }), "gone" === tr && !sr && br(`${Fr}alive`, {
              players: String(pr)
            }), "gone" === tr && sr && br(`${Fr}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Yr.jsx)("abbr", {
          title: br(`${Fr}kills`),
          children: br(`${Fr}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Yr.jsx)("abbr", {
          title: br(`${Fr}finalKills`),
          children: br(`${Fr}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Yr.jsx)("abbr", {
          title: br(`${Fr}bedsBroken`),
          children: br(`${Fr}bedsShort`)
        })
      }];
      return (0, Yr.jsx)(Br.e, {
        className: Sr()("BedwarsBoardCard", {
          Mine: Kr
        }),
        columns: Zr,
        teamStyle: gr(Lr),
        rows: Cr,
        getRowKey: rr => rr[0],
        renderRow: rr => {
          let [Lr, tr, , pr, sr, Kr, Cr] = rr;
          return (0, Yr.jsx)(Br.c, {
            playerId: Lr,
            name: kr(tr),
            mine: Lr === yr,
            dead: "alive" !== Cr,
            note: or(er[Lr]),
            values: [pr, sr, Kr]
          })
        }
      })
    }

    function Pr(rr) {
      return rr <= 2 || 4 === rr ? 2 : rr <= 6 ? 3 : 4
    }

    function or(rr) {
      var Lr, tr;
      const pr = null === rr || void 0 === rr || null === (Lr = rr.values) || void 0 === Lr ? void 0 : Lr.rank,
        sr = null === rr || void 0 === rr || null === (tr = rr.values) || void 0 === tr ? void 0 : tr.mmrDisplay;
      return void 0 === pr || void 0 === sr ? null : (0, Yr.jsxs)(Yr.Fragment, {
        children: [(0, Yr.jsx)(yr.c, {
          text: pr
        }), " \xb7 ", (0, Yr.jsx)(yr.c, {
          text: sr
        })]
      })
    }
    var Or = tr(41681);
    const Ar = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function dr(rr) {
      return `bedwars:${rr}`
    }
    class Ir extends vr.e {
      constructor() {
        super(dr, {
          hud: {
            wire: null,
            scheduleAt: [],
            shrinkAt: 0
          },
          lobby: {
            wire: ["none"],
            startsAt: 0
          },
          roundEnd: {
            wire: ["none"],
            lobbyAt: 0
          },
          leaderboard: [],
          finalKills: [],
          bedDestroyed: null,
          teamEliminated: null,
          eliminations: [],
          upgrade: null,
          alarm: null,
          death: null
        })
      }
      WN(rr, Lr) {
        switch (rr) {
          case "bedwarsHud":
            return this.receiveHud(Lr), !0;
          case sr: {
            const rr = Lr;
            return this.set("lobby", {
              wire: rr,
              startsAt: "lobby" === rr[0] ? (0, Or.c)(rr[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const rr = Lr;
            return this.set("roundEnd", {
              wire: rr,
              lobbyAt: "roundEnd" === rr[0] ? performance.now() + rr[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard":
            return this.set("leaderboard", Lr), !0;
          case "bedwarsEvent":
            return this.receiveEvent(Lr), !0;
          default:
            return !1
        }
      }
      receiveHud(rr) {
        var Lr;
        const tr = this.get("hud"),
          pr = (null === (Lr = tr.wire) || void 0 === Lr ? void 0 : Lr[0]) === rr[0];
        if (tr.wire && !pr && "lobby" === rr[0]) {
          for (const rr of Ar) this.set(rr, null);
          this.set("eliminations", [])
        }
        const sr = new Map(pr && tr.wire ? tr.wire[6].map(((rr, Lr) => {
            let [pr] = rr;
            return [pr, tr.scheduleAt[Lr]]
          })) : []),
          [Kr, Cr] = rr[7];
        this.set("hud", {
          wire: rr,
          scheduleAt: rr[6].map((rr => {
            var Lr;
            let [tr, pr] = rr;
            return (0, Or.c)(pr, null !== (Lr = sr.get(tr)) && void 0 !== Lr ? Lr : 0)
          })),
          shrinkAt: "scheduled" === Kr ? (0, Or.c)(Cr, tr.shrinkAt) : 0
        })
      }
      receiveEvent(rr) {
        switch (rr[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(rr)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(rr));
            break;
          case "teamEliminated": {
            const Lr = this.entry(rr);
            this.set("teamEliminated", Lr), this.set("eliminations", [...this.get("eliminations"), Lr]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(rr));
            break;
          case "alarm":
            this.set("alarm", this.entry(rr));
            break;
          case "death":
            this.set("death", this.entry(rr))
        }
      }
    }
    var Xr = tr(41688),
      Mr = tr(41696),
      hr = tr(41704);

    function mr(rr) {
      let {
        store: Lr,
        votes: tr
      } = rr;
      const pr = (0, vr.i)(Lr, "lobby");
      if ("lobby" !== pr.wire[0]) return null;
      const sr = pr.wire;
      return (0, Yr.jsx)(Xr.b, {
        status: (0, Yr.jsx)(Gr, {
          wire: sr,
          startsAt: pr.startsAt
        }),
        cards: sr[7].length > 0 && (0, Yr.jsx)(hr.d, {
          maps: sr[7],
          myVoteWeight: sr[8],
          votes: tr,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: rr => "" === rr ? null : rr
        })
      })
    }
    const Gr = (0, pr.memo)((function(rr) {
      let {
        wire: Lr,
        startsAt: tr
      } = rr;
      const [, pr, , sr, Kr, Cr, br] = Lr, {
        t: kr
      } = (0, qr.z)();
      return (0, Yr.jsxs)(Mr.j, {
        waiting: "waiting" === pr,
        startsAt: tr,
        children: [Cr.length > 0 && (0, Yr.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Yr.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Cr.map((rr => {
              let [Lr, tr, pr] = rr;
              return (0, Yr.jsx)(Mr.e, {
                className: "BedwarsLobbyPad",
                label: br === Lr ? lr(kr, Lr) : void 0,
                title: lr(kr, Lr),
                count: tr,
                cap: pr,
                mine: br === Lr,
                style: gr(Lr)
              }, Lr)
            }))
          }), (0, Yr.jsx)(Mr.n, {
            onPad: "" !== br
          })]
        }), 0 === Cr.length && (0, Yr.jsx)(Mr.i, {
          count: sr,
          max: Kr
        })]
      })
    }));
    var Qr = tr(1669),
      Vr = tr(38753),
      zr = tr(26),
      Ur = tr(36100),
      rL = tr(41712),
      LL = tr(41719);

    function tL(rr) {
      let {
        moments: Lr
      } = rr;
      const {
        t: tr
      } = (0, qr.z)(), {
        isTouchScreen: pr
      } = (0, zr.q)(["isTouchScreen"]), {
        bedLost: sr,
        stamp: Kr
      } = Lr;
      return (0, Yr.jsxs)(Yr.Fragment, {
        children: [null !== sr && (0, Yr.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, sr), null !== Kr && (0, Yr.jsx)(LL.d, {
          place: pr ? "BelowCrosshair" : "OverHotbar",
          children: (0, Yr.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Yr.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, Yr.jsx)(Nr.d, {
                name: "skull"
              }), tr(`${xr}finalKill`)]
            }), (0, Yr.jsx)("span", {
              className: "SmallTextBold",
              children: Kr.victimName
            })]
          }, Kr.id)
        })]
      })
    }

    function pL(rr) {
      let {
        myTeam: Lr
      } = rr;
      const {
        t: tr
      } = (0, qr.z)();
      return (0, Yr.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Yr.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Yr.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Yr.jsx)(er.b, {
              itemName: cr(Lr),
              amount: 0
            })
          }), tr(`${xr}yourBedDestroyed`)]
        }), (0, Yr.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: tr(`${xr}noMoreRespawns`)
        })]
      })
    }

    function sL(rr) {
      let {
        hud: Lr,
        wire: tr,
        moments: sr
      } = rr;
      const [Kr, Cr] = (0, pr.useState)(null), [br, kr] = (0, pr.useState)(null), Sr = (0, Ur.o)(br, Kr);
      (0, rL.e)(br, Sr);
      const [, , , Rr, , Nr, yr, qr] = tr, Br = "scheduled" === qr[0] && (0 === yr.length || Lr.shrinkAt < Lr.scheduleAt[0]);
      return (0, Yr.jsxs)("div", {
        ref: Cr,
        className: "BedwarsTopHud",
        style: null === Sr ? void 0 : {
          top: Sr
        },
        children: [(0, Yr.jsxs)("div", {
          ref: kr,
          className: "BedwarsTopStatus",
          children: [(0, Yr.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: fr(Nr, Rr).map((rr => (0, Yr.jsx)(KL, {
              team: rr,
              mine: rr[0] === Rr,
              flashing: sr.flashes.has(rr[0])
            }, rr[0])))
          }), (0, Yr.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [yr.length > 0 && !Br && (0, Yr.jsx)(CL, {
              phase: yr[0][0],
              endsAt: Lr.scheduleAt[0]
            }), "collapsing" === qr[0] && (0, Yr.jsx)(bL, {
              endsAt: 0
            }), Br && (0, Yr.jsx)(bL, {
              endsAt: Lr.shrinkAt
            })]
          })]
        }), null !== sr.bedLost && (0, Yr.jsx)(pL, {
          myTeam: Rr
        }, sr.bedLost), sr.toasts.length > 0 && (0, Yr.jsx)("div", {
          className: "BedwarsToasts",
          children: sr.toasts.map((rr => (0, Yr.jsx)(kL, {
            toast: rr
          }, rr.id)))
        })]
      })
    }

    function KL(rr) {
      let {
        team: Lr,
        mine: tr,
        flashing: pr
      } = rr;
      const {
        t: sr
      } = (0, qr.z)(), {
        isTouchScreen: Kr
      } = (0, zr.q)(["isTouchScreen"]), [Cr, br, kr, Rr, yr] = Lr, Br = "gone" !== br;
      return (0, Yr.jsxs)("div", {
        className: Sr()("BedwarsTeamChip", {
          Mine: tr,
          Out: yr,
          NoBed: !Br && !yr,
          Flash: pr
        }),
        style: gr(Cr),
        children: [yr && (0, Yr.jsx)(Nr.d, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !yr && Br && (0, Yr.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Yr.jsx)(er.b, {
            itemName: cr(Cr),
            amount: 0
          })
        }), !yr && !Br && (0, Yr.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: kr
        }), !yr && Rr > 1 && (0, Yr.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Rr
          }, ((rr, Lr) => (0, Yr.jsx)("i", {
            className: Sr()({
              On: Lr < kr
            })
          }, Lr)))
        }), tr && !Kr && (0, Yr.jsx)("span", {
          className: "BedwarsYouTag",
          children: sr(`${xr}you`)
        })]
      })
    }

    function CL(rr) {
      let {
        phase: Lr,
        endsAt: tr
      } = rr;
      const {
        t: pr
      } = (0, qr.z)(), sr = (0, Zr.h)(tr), Kr = Hr(Lr);
      return (0, Yr.jsxs)("div", {
        className: Sr()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === Lr,
          Pulse: sr <= 10
        }),
        children: [null !== Kr && (0, Yr.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Yr.jsx)(er.b, {
            itemName: Kr,
            amount: 0
          })
        }), null === Kr && (0, Yr.jsx)(Nr.d, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, Yr.jsx)("span", {
          children: ur(pr, Lr)
        }), (0, Yr.jsx)("b", {
          children: (0, Zr.b)(sr)
        })]
      })
    }

    function bL(rr) {
      let {
        endsAt: Lr
      } = rr;
      const {
        t: tr
      } = (0, qr.z)(), pr = (0, Zr.h)(Lr);
      return (0, Yr.jsxs)("div", {
        className: Sr()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== Lr && pr <= 10
        }),
        children: [(0, Yr.jsx)(Nr.d, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Yr.jsx)("span", {
          children: tr(0 === Lr ? `${xr}arenaCollapsing` : `${xr}arenaCollapse`)
        }), 0 !== Lr && (0, Yr.jsx)("b", {
          children: (0, Zr.b)(pr)
        })]
      })
    }

    function kL(rr) {
      let {
        toast: Lr
      } = rr;
      const {
        accent: tr,
        iconItem: pr,
        title: sr,
        sub: Kr
      } = Lr, Cr = "team" in tr ? tr.team : null;
      return (0, Yr.jsxs)("div", {
        className: Sr()("BedwarsToast SmallTextBold", "tone" in tr ? tr.tone : "Team"),
        style: null === Cr ? void 0 : gr(Cr),
        children: [null !== pr && (0, Yr.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Yr.jsx)(er.b, {
            itemName: pr,
            amount: 0
          })
        }), null === pr && (0, Yr.jsx)(Nr.d, {
          name: "arrow-up",
          className: "BedwarsToastIcon"
        }), (0, Yr.jsx)("span", {
          className: "BedwarsToastTitle",
          children: sr
        }), "" !== Kr && (0, Yr.jsx)("span", {
          className: "BedwarsToastSub",
          children: Kr
        })]
      })
    }
    var SL = tr(375),
      RL = tr(3644),
      NL = tr(38839),
      yL = tr(41728);
    const qL = "BedwarsWalletAboveBars";
    let BL = 1;

    function aL() {
      const rr = (0, RL.g)("currencyAmounts");
      return rr ? (0, Yr.jsx)(NL.g, {
        placement: "statBars",
        children: (0, Yr.jsx)(eL, {
          currencies: rr
        })
      }) : null
    }

    function eL(rr) {
      let {
        currencies: Lr
      } = rr;
      const [tr, sr] = (0, pr.useState)(null), [Kr, Cr] = (0, pr.useState)(null), br = function(rr, Lr) {
        const [tr, sr] = (0, pr.useState)(!1);
        return (0, pr.useLayoutEffect)((() => {
          const tr = null === rr || void 0 === rr ? void 0 : rr.closest(".BottomScreenStatBarList");
          if (!rr || !Lr || !tr) return;
          const pr = () => {
            const pr = tr.getBoundingClientRect(),
              Kr = tr.querySelector(".BottomScreenStatBarWrapper"),
              Cr = pr.left + Lr.getBoundingClientRect().width,
              br = Kr ? Kr.getBoundingClientRect().left - 8 : pr.right;
            sr(br - Cr < rr.scrollWidth)
          };
          pr();
          const Kr = new ResizeObserver(pr);
          Kr.observe(tr), Kr.observe(rr), Kr.observe(Lr);
          const Cr = new MutationObserver(pr);
          return Cr.observe(tr, {
            childList: !0
          }), () => {
            Kr.disconnect(), Cr.disconnect()
          }
        }), [rr, Lr]), (0, pr.useEffect)((() => (document.body.classList.toggle(qL, tr), () => {
          document.body.classList.remove(qL)
        })), [tr]), tr
      }(tr, Kr), kr = function(rr) {
        var Lr, tr;
        const {
          openEverythingMenuName: sr
        } = (0, zr.q)(["openEverythingMenuName"]), Kr = sr === SL.o.SHOP, [Cr, br] = (0, pr.useState)([]), kr = (0, pr.useRef)({}), Sr = (0, pr.useRef)({}), Rr = (0, pr.useRef)(0);
        (0, pr.useEffect)((() => {
          let Lr = !1;
          for (const Cr of jr) {
            var tr, pr;
            const br = null !== (tr = null === (pr = rr[Cr]) || void 0 === pr ? void 0 : pr.amount) && void 0 !== tr ? tr : 0,
              Rr = kr.current[Cr];
            var sr;
            if (kr.current[Cr] = br, void 0 !== Rr && br > Rr && !Kr) Sr.current[Cr] = (null !== (sr = Sr.current[Cr]) && void 0 !== sr ? sr : 0) + br - Rr, Lr = !0
          }
          Lr && (window.clearTimeout(Rr.current), Rr.current = window.setTimeout((() => {
            const rr = performance.now(),
              Lr = jr.flatMap((Lr => {
                var tr;
                const pr = null !== (tr = Sr.current[Lr]) && void 0 !== tr ? tr : 0;
                return pr > 0 ? [{
                  id: BL++,
                  currency: Lr,
                  amount: pr,
                  until: rr + 1200
                }] : []
              }));
            Sr.current = {}, br((tr => [...tr.filter((Lr => {
              let {
                until: tr
              } = Lr;
              return tr > rr
            })), ...Lr]))
          }), 600))
        }), [rr, Kr]), (0, pr.useEffect)((() => () => {
          window.clearTimeout(Rr.current)
        }), []);
        const Nr = performance.now(),
          yr = Cr.filter((rr => {
            let {
              until: Lr
            } = rr;
            return Lr > Nr
          }));
        return (0, yL.b)(null !== (Lr = null === (tr = yr[0]) || void 0 === tr ? void 0 : tr.until) && void 0 !== Lr ? Lr : 0), yr
      }(Lr);
      return (0, Yr.jsxs)(Yr.Fragment, {
        children: [(0, Yr.jsx)("span", {
          ref: Cr,
          className: "BedwarsWalletReach"
        }), (0, Yr.jsx)("div", {
          ref: sr,
          className: Sr()("BedwarsWallet", {
            AboveBars: br
          }),
          children: jr.map((rr => {
            var tr, pr;
            const sr = null !== (tr = null === (pr = Lr[rr]) || void 0 === pr ? void 0 : pr.amount) && void 0 !== tr ? tr : 0;
            return (0, Yr.jsxs)("div", {
              className: Sr()("BedwarsWalletChip", {
                Zero: 0 === sr
              }),
              children: [(0, Yr.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Yr.jsx)(er.b, {
                  itemName: rr,
                  amount: 0
                })
              }), (0, Yr.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: sr
              }), kr.filter((Lr => Lr.currency === rr)).map((rr => (0, Yr.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${rr.amount}`
              }, rr.id)))]
            }, rr)
          }))
        })]
      })
    }
    let ZL = 1;

    function vL(rr) {
      var Lr, tr;
      const {
        t: sr
      } = (0, qr.z)(), Kr = (0, ar.k)(), Cr = (0, ar.h)(), {
        isTouchScreen: br
      } = (0, zr.q)(["isTouchScreen"]), [kr, Sr] = (0, pr.useState)([]), [Rr, Nr] = (0, pr.useState)(new Map), [yr, Br] = (0, pr.useState)(null), [er, Zr] = (0, pr.useState)(null), vr = (0, pr.useRef)(null);
      vr.current ??= wL(rr.get("hud"));
      const jr = rr => {
          const Lr = performance.now();
          Sr((tr => {
            const pr = tr.filter((rr => {
              let {
                until: tr
              } = rr;
              return tr > Lr
            }));
            return [{
              ...rr,
              id: ZL++,
              until: Lr + 3e3
            }, ...pr]
          }))
        },
        gr = rr => {
          Nr((Lr => new Map(Lr).set(rr, performance.now() + 1600)))
        };
      (0, Qr.d)(dr("bedDestroyed"), (rr => {
        if (!rr) return;
        const [, Lr, tr, , pr, , Cr] = rr.wire;
        Cr ? Br({
          until: performance.now() + 2500,
          value: rr.seq
        }) : (gr(Lr), "phase" !== tr && jr({
          accent: {
            team: Lr
          },
          iconItem: cr(Lr),
          title: sr(`${xr}bedDestroyed`, {
            team: lr(sr, Lr)
          }),
          sub: "" === pr ? "" : sr(`${xr}byPlayer`, {
            name: Kr(pr)
          })
        }))
      })), (0, Qr.d)(dr("teamEliminated"), (Lr => {
        var tr;
        const pr = null === (tr = rr.get("hud").wire) || void 0 === tr ? void 0 : tr[3];
        if (!Lr || Lr.wire[1] === pr) return;
        const Kr = Lr.wire[1];
        gr(Kr), jr({
          accent: {
            team: Kr
          },
          iconItem: cr(Kr),
          title: sr(`${xr}teamEliminated`, {
            team: lr(sr, Kr)
          }),
          sub: ""
        })
      })), (0, Qr.d)(dr("finalKills"), (rr => {
        const Lr = rr.at(-1);
        Lr && Lr.wire[1] === Cr && Zr({
          until: performance.now() + 1800,
          value: {
            id: Lr.seq,
            victimName: Kr(Lr.wire[5])
          }
        })
      })), (0, Qr.d)(dr("upgrade"), (rr => {
        if (!rr) return;
        const [, Lr, tr, pr, br] = rr.wire;
        if (Lr === Cr) return;
        const kr = function(rr, Lr, tr) {
          return Er.has(Lr) ? rr(`${xr}upgrade_${Lr}`, {
            level: (0, wr.X)(tr)
          }) : rr("alarm" === Lr && tr >= 2 ? `${xr}upgrade_recallAlarm` : `${xr}upgrade_${Lr}`)
        }(sr, pr, br);
        jr({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === Lr ? sr(`${xr}upgradeFree`, {
            upgrade: kr
          }) : sr(`${xr}upgradeBought`, {
            name: Kr(tr),
            upgrade: kr
          }),
          sub: ""
        })
      })), (0, Qr.d)(dr("hud"), (rr => {
        var Lr;
        const tr = wL(rr),
          pr = performance.now();
        if ("match" === (null === (Lr = rr.wire) || void 0 === Lr ? void 0 : Lr[0]))
          for (const [Cr, br] of null !== (Kr = vr.current) && void 0 !== Kr ? Kr : []) {
            var Kr;
            !tr.has(Cr) && br <= pr + 2e3 && jr({
              accent: {
                tone: "bedsGone" === Cr ? "Red" : "Cyan"
              },
              iconItem: Hr(Cr),
              title: ur(sr, Cr),
              sub: sr(`${xr}phaseReached_${Cr}`)
            })
          }
        vr.current = tr
      }));
      const fr = performance.now(),
        Yr = kr.filter((rr => {
          let {
            until: Lr
          } = rr;
          return Lr > fr
        })).slice(0, br ? 2 : 3),
        Fr = new Map([...Rr].filter((rr => {
          let [, Lr] = rr;
          return Lr > fr
        }))),
        ir = [...Yr.map((rr => {
          let {
            until: Lr
          } = rr;
          return Lr
        })), ...Fr.values(), null !== (Lr = null === yr || void 0 === yr ? void 0 : yr.until) && void 0 !== Lr ? Lr : 0, null !== (tr = null === er || void 0 === er ? void 0 : er.until) && void 0 !== tr ? tr : 0].filter((rr => rr > fr));
      return (0, yL.b)(ir.length > 0 ? Math.min(...ir) : 0), {
        toasts: Yr,
        flashes: Fr,
        bedLost: yr && yr.until > fr ? yr.value : null,
        stamp: er && er.until > fr ? er.value : null
      }
    }

    function wL(rr) {
      var Lr, tr;
      return new Map((null !== (Lr = null === (tr = rr.wire) || void 0 === tr ? void 0 : tr[6]) && void 0 !== Lr ? Lr : []).map(((Lr, tr) => {
        let [pr] = Lr;
        return [pr, rr.scheduleAt[tr]]
      })))
    }

    function xL(rr, Lr, tr, pr) {
      const sr = null === Lr.victim.id ? function(rr) {
        const Lr = /^_?(\w+) Bed$/.exec(rr);
        return Lr ? (0, wr.V)(Lr[1]) : null
      }(Lr.withItem) : null;
      if (null !== sr) {
        var Kr;
        return {
          tag: null,
          className: sr === (null === (Kr = rr.get("hud").wire) || void 0 === Kr ? void 0 : Kr[3]) ? "BedwarsBedRow BedwarsMine" : "BedwarsBedRow",
          victimName: pr(`${xr}bedRow`, {
            team: lr(pr, sr)
          })
        }
      }
      const Cr = Lr.killer.id !== Lr.victim.id && rr.get("leaderboard").some((rr => {
        let [tr] = rr;
        return tr === Lr.killer.id
      }));
      return rr.get("finalKills").some((rr => {
        let {
          at: pr,
          wire: sr
        } = rr;
        return sr[4] === Lr.victim.id && (!Cr || sr[1] === Lr.killer.id) && Math.abs(pr - tr) < 1e3
      })) ? {
        tag: pr(`${xr}finalTag`),
        className: null,
        victimName: null
      } : null
    }

    function jL(rr) {
      let {
        store: Lr
      } = rr;
      const tr = (0, vr.i)(Lr, "hud"),
        sr = (0, ar.j)(),
        Kr = vL(Lr),
        {
          t: Cr
        } = (0, qr.z)();
      ! function(rr, Lr) {
        (0, pr.useEffect)((() => (0, Vr.q)({
          mark: (tr, pr) => xL(rr, tr, pr, Lr)
        })), [rr, Lr]), (0, Qr.d)(dr("finalKills"), Vr.m)
      }(Lr, Cr);
      const br = tr.wire;
      if (!br || "match" !== br[0] || sr) return null;
      const kr = br[4];
      return (0, Yr.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Yr.jsx)(sL, {
          hud: tr,
          wire: br,
          moments: Kr
        }), !kr && (0, Yr.jsxs)(Yr.Fragment, {
          children: [(0, Yr.jsx)(aL, {}), (0, Yr.jsx)(tL, {
            moments: Kr
          })]
        })]
      })
    }
    var gL = tr(41733),
      cL = tr(36097),
      lL = tr(41739),
      fL = tr(41748);
    const uL = {
      void: `${Fr}diedVoid`,
      fall: `${Fr}diedFall`,
      mob: `${Fr}diedMob`,
      other: "respawnPage:youDied"
    };

    function HL(rr) {
      var Lr;
      let {
        store: tr,
        state: pr
      } = rr;
      const {
        t: sr
      } = (0, qr.z)(), Kr = (0, ar.k)(), Cr = (0, fL.b)((0, vr.i)(tr, "death"), pr.alive), br = (0, vr.i)(tr, "hud").wire, kr = nr(tr);
      (0, cL.e)(pr.showing);
      const [, Rr = "other", Nr = "", yr = "", Br = "", Zr = "", wr = []] = null !== Cr && void 0 !== Cr ? Cr : [], xr = "player" === Rr && "" !== Nr, jr = null === br || void 0 === br || null === (Lr = br[5].find((rr => {
        let [Lr] = rr;
        return Lr === br[3]
      }))) || void 0 === Lr ? void 0 : Lr[1], cr = xr && (0, Yr.jsxs)(Yr.Fragment, {
        children: [Zr && (0, Yr.jsxs)(Yr.Fragment, {
          children: [(0, Yr.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Yr.jsx)(er.b, {
              itemName: Zr,
              amount: 0
            })
          }), (0, Yr.jsx)("span", {
            children: Zr
          }), (0, Yr.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Yr.jsx)(Tr, {
          team: Br
        }), (0, Yr.jsx)("span", {
          children: lr(sr, Br)
        })]
      }), fr = !xr && "" !== yr && sr(`${Fr}lastHitBy`, {
        name: Kr(yr)
      });
      return (0, Yr.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: xr ? gr(Br) : void 0,
        children: [kr && (0, Yr.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, Yr.jsx)(Dr, {
            result: kr
          })
        }), (0, Yr.jsx)(lL.b, {
          killerId: xr ? Nr : null,
          eyebrow: xr && sr(`${Fr}killedBy`),
          title: xr ? Kr(yr) : sr(uL["player" === Rr ? "other" : Rr]),
          detail: cr || fr,
          state: pr
        }), (0, Yr.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [br && jr && (0, Yr.jsxs)("span", {
            className: Sr()("BedwarsDeathChip SmallTextBold", "gone" === jr ? "Bad" : "Good"),
            children: [(0, Yr.jsx)(Tr, {
              team: br[3],
              gone: "gone" === jr
            }), sr("gone" === jr ? `${Fr}bedGoneLastLife` : `${Fr}bedSafe`)]
          }), Cr && wr.map((rr => (0, Yr.jsx)(EL, {
            loss: rr
          }, rr[0]))), Cr && 0 === wr.length && (0, Yr.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: sr(`${Fr}nothingLost`)
          })]
        }), (0, Yr.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: pr.status
        })]
      })
    }

    function EL(rr) {
      let {
        loss: [Lr, tr, pr]
      } = rr;
      const {
        t: sr
      } = (0, qr.z)();
      return (0, Yr.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== pr && (0, Yr.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Yr.jsx)(er.b, {
            itemName: `${pr} ${Lr}`,
            amount: 0
          })
        }), sr(`${Fr}tool_${Lr}`), ": ", (0, Yr.jsx)("s", {
          children: tr
        }), "" !== pr && ` \u2192 ${pr}`]
      })
    }

    function YL(rr) {
      var Lr;
      let {
        store: tr,
        actions: pr,
        showing: sr
      } = rr;
      const {
        t: Kr
      } = (0, qr.z)(), Cr = (0, vr.i)(tr, "hud").wire, br = (0, vr.i)(tr, "eliminations"), kr = (0, vr.i)(tr, "leaderboard"), Sr = nr(tr), Rr = (0, ar.h)(), yr = null !== Cr && (null !== Sr || "match" === Cr[0] && Cr[4]) && "" !== Cr[3];
      if ((0, cL.e)(sr && yr), !Cr || !yr) return (0, Yr.jsx)(Yr.Fragment, {
        children: pr
      });
      const Br = Cr[3],
        er = null === (Lr = br.find((rr => rr.wire[1] === Br))) || void 0 === Lr ? void 0 : Lr.wire,
        Zr = kr.find((rr => rr[0] === Rr));
      return (0, Yr.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Yr.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [Sr && (0, Yr.jsx)(Dr, {
            result: Sr
          }), !Sr && (0, Yr.jsxs)(Yr.Fragment, {
            children: [(0, Yr.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Yr.jsx)(Nr.d, {
                name: "skull"
              }), Kr(`${Fr}eliminated`)]
            }), (0, Yr.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [er && (0, Yr.jsxs)(Yr.Fragment, {
                children: ["#", er[2], " ", (0, Yr.jsx)("span", {
                  children: Kr(`${Fr}ofTeams`, {
                    teams: String(er[3])
                  })
                })]
              }), !er && (0, Yr.jsx)("span", {
                children: Kr(`${Fr}teamPlaysOn`)
              })]
            })]
          }), Zr && (0, Yr.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Yr.jsx)(ar.d, {
              value: String(Zr[4]),
              label: Kr(`${Fr}finalKills`)
            }), (0, Yr.jsx)(ar.d, {
              value: String(Zr[5]),
              label: Kr(`${Fr}bedsBroken`)
            }), (0, Yr.jsx)(ar.d, {
              value: String(Zr[3]),
              label: Kr(`${Fr}kills`)
            })]
          })]
        }), (0, Yr.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: pr
        })]
      })
    }
    var FL = tr(2512),
      iL = tr(36060),
      nL = tr(38842),
      DL = tr(38845),
      TL = tr(1678),
      JL = tr(35935),
      WL = tr(5671),
      PL = tr(41743);

    function oL(rr) {
      var Lr;
      let {
        store: tr
      } = rr;
      const sr = (0, vr.i)(tr, "roundEnd"),
        [Kr, , , Cr = ""] = null !== (Lr = (0, vr.i)(tr, "hud").wire) && void 0 !== Lr ? Lr : [],
        br = (0, Rr.i)("localPlayerAlive"),
        kr = (0, Zr.h)(sr.lobbyAt),
        Sr = (0, ar.j)(),
        [Nr, yr] = (0, pr.useState)(0),
        {
          isUiHidden: qr
        } = (0, zr.q)(["isUiHidden"]),
        Br = !1 === (0, nL.h)(),
        er = "roundEnd" === sr.wire[0] && "ended" === Kr && br && kr > 0 && !Sr && Nr !== sr.lobbyAt && !qr && Br;
      return (0, cL.l)(er), (0, Yr.jsx)(JL.c, {
        showing: er,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === sr.wire[0] && (0, Yr.jsx)(OL, {
          wire: sr.wire,
          myTeam: Cr,
          secondsLeft: kr,
          close: () => {
            yr(sr.lobbyAt)
          }
        })
      })
    }

    function OL(rr) {
      let {
        wire: Lr,
        myTeam: tr,
        secondsLeft: sr,
        close: Kr
      } = rr;
      const {
        t: Cr
      } = (0, qr.z)(), br = (0, DL.c)(), kr = (0, iL.h)(), [Rr] = (0, pr.useState)((() => performance.now())), yr = (0, cL.i)(Rr), [, Br, , er, Zr, vr, wr, xr, jr, cr] = Lr;
      return (0, Yr.jsx)(WL.d, {
        close: Kr,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Yr.jsxs)("section", {
          className: Sr()("BedwarsResults", "win" === Br ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Yr.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Yr.jsx)(ar.c, {
              children: ir(Cr, Lr)
            }), "spectated" !== Br && "" !== er && (0, Yr.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: gr(er),
              children: Cr(`${Fr}teamWins`, {
                team: lr(Cr, er)
              })
            })]
          }), (0, Yr.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [vr && (0, Yr.jsx)(AL, {
              mvp: vr
            }), "spectated" !== Br && (0, Yr.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Yr.jsx)(ar.d, {
                value: String(xr),
                label: Cr(`${Fr}finalKills`)
              }), (0, Yr.jsx)(ar.d, {
                value: String(jr),
                label: Cr(`${Fr}bedsBroken`)
              }), (0, Yr.jsx)(ar.d, {
                value: String(wr),
                label: Cr(`${Fr}kills`)
              })]
            }), Zr.length > 0 && (0, Yr.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Zr.map((rr => (0, Yr.jsx)(dL, {
                entry: rr,
                mine: rr[0] === tr && "spectated" !== Br
              }, rr[0])))
            })]
          }), (0, Yr.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Yr.jsxs)(TL.F, {
              onClick: FL.f,
              disabled: !yr,
              touchPressOn: "pointerup",
              children: [(0, Yr.jsx)(Nr.d, {
                name: "door-open"
              }), " ", Cr(`${Fr}leave`)]
            }), (0, Yr.jsx)(TL.d, {
              onClick: Kr,
              disabled: !yr,
              touchPressOn: "pointerup",
              children: Cr("sessionBasedGame:stayInLobby")
            }), (0, Yr.jsxs)(TL.j, {
              className: "BedwarsResultsPlayAgain",
              onClick: br,
              disabled: !yr,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Yr.jsx)(PL.e, {
                secondsLeft: sr,
                totalSeconds: Math.round(cr / 1e3),
                done: !1
              }), Cr("respawnPage:playAgain")]
            })]
          }), null !== kr && (0, Yr.jsx)(iL.e, {
            offer: kr
          })]
        })
      })
    }

    function AL(rr) {
      let {
        mvp: [Lr, tr, pr, , , sr, Kr]
      } = rr;
      const {
        t: Cr
      } = (0, qr.z)(), br = (0, ar.k)();
      return (0, Yr.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: gr(pr),
        children: [(0, Yr.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Yr.jsx)(Nr.d, {
            name: "crown"
          })
        }), (0, Yr.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Yr.jsx)(ar.b, {
            playerId: Lr
          })
        }), (0, Yr.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Cr(`${Fr}mvp`)
        }), (0, Yr.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: br(tr)
        }), (0, Yr.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Cr(`${Fr}mvpStats`, {
            finalKills: String(sr),
            beds: String(Kr)
          })
        })]
      })
    }

    function dL(rr) {
      let {
        entry: [Lr, tr],
        mine: pr
      } = rr;
      const {
        t: sr
      } = (0, qr.z)();
      return (0, Yr.jsxs)("li", {
        className: Sr()("BedwarsResultsPlace SmallTextBold", {
          Mine: pr
        }),
        style: gr(Lr),
        children: [(0, Yr.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", tr]
        }), (0, Yr.jsx)(Tr, {
          team: Lr
        }), (0, Yr.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: lr(sr, Lr)
        })]
      })
    }

    function IL(rr) {
      var Lr, tr;
      let {
        store: sr
      } = rr;
      const Cr = "lobby" !== (null !== (Lr = null === (tr = (0, vr.i)(sr, "hud").wire) || void 0 === tr ? void 0 : tr[0]) && void 0 !== Lr ? Lr : "lobby");
      return (0, gL.d)(Cr), (0, pr.useEffect)((() => {
        const rr = (0, Kr.N)((rr => (0, Yr.jsx)(HL, {
            store: sr,
            state: rr
          }))),
          Lr = (0, Kr.G)(((rr, Lr) => (0, Yr.jsx)(YL, {
            store: sr,
            actions: rr,
            showing: Lr
          })));
        return () => {
          rr(), Lr()
        }
      }), [sr]), (0, Yr.jsx)(oL, {
        store: sr
      })
    }

    function XL(rr) {
      return (0, Yr.jsxs)(Yr.Fragment, {
        children: [(0, Yr.jsx)(jL, {
          ...rr
        }), (0, Yr.jsx)(IL, {
          ...rr
        }), (0, Yr.jsx)(mr, {
          ...rr
        })]
      })
    }
    const ML = "BedwarsUi",
      hL = function(rr, Lr, tr) {
        let kr;
        const Sr = new Ir;
        let Rr = null,
          Nr = null;
        return {
          plugins: {
            placeAgainstBeds: (0, Cr.d)()
          },
          onCreate: rr => {
            kr = rr, document.body.classList.add(ML), Nr = (0, br.h)(kr), Rr = (0, Kr.P)((0, pr.createElement)(XL, {
              store: Sr,
              votes: Nr
            }), {
              content: (0, pr.createElement)(Jr, {
                store: Sr,
                variation: tr
              })
            })
          },
          onClose: () => {
            var rr, Lr;
            document.body.classList.remove(ML), null === (rr = Rr) || void 0 === rr || rr(), Rr = null, null === (Lr = Nr) || void 0 === Lr || Lr.dispose(), Nr = null
          },
          onReceivedMessageFromServer: (rr, Lr) => {
            if (Sr.WN(rr, Lr), rr === sr) {
              var tr;
              const rr = Sr.get("lobby").wire;
              null === (tr = Nr) || void 0 === tr || tr.onCards("lobby" === rr[0] ? rr[7] : [])
            }
          },
          onPlayerAltAction: (rr, Lr, tr, pr, sr, Kr) => {
            ((rr, Lr) => {
              if (!Lr || "Mesh" !== kr.getEntityType(Lr)) return;
              const tr = kr.getEntityName(Lr);
              "Upgrades" === tr ? kr.openShop(rr, !1, "Upgrades") : "Items" === tr && kr.openShop(rr, !1, "Recommended")
            })(rr, Kr)
          }
        }
      }
  },
  40261: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br
    });
    var pr = tr(388),
      sr = tr(39108),
      Kr = tr(5603);
    const Cr = ["Leaf Bed", "_Leaf Bed Head", ...pr.bd.flatMap((rr => [`${rr} Bed`, `_${rr} Bed Head`, `${rr} Strongbed`, `_${rr} Strongbed Head`]))];

    function br() {
      let rr;
      return {
        onCreate(Lr) {
          rr = Lr
        },
        altVetoBlocks: Cr,
        onPlayerAttemptAltAction(Lr, tr, pr, Cr, br, kr) {
          var Sr;
          if ((0, sr.d)(rr.getMetaInfo(br).rootName) && !rr.isEntityInteractable(kr) && (0, Kr.e)(null === (Sr = rr.csr(Lr)) || void 0 === Sr ? void 0 : Sr.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  41719: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(38839),
      Cr = tr(1423);

    function br(rr) {
      let {
        place: Lr,
        hidden: tr = !1,
        children: pr
      } = rr;
      return "OverHotbar" !== Lr ? (0, Cr.jsx)("div", {
        className: sr()("ClientGameCentreSlot", Lr, {
          Hidden: tr
        }),
        children: pr
      }) : (0, Cr.jsx)(Kr.g, {
        children: (0, Cr.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Cr.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: pr
          })
        })
      })
    }
  },
  41688: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br
    });
    var pr = tr(38839),
      sr = tr(2282),
      Kr = tr(41671),
      Cr = tr(1423);

    function br(rr) {
      let {
        status: Lr,
        cards: tr
      } = rr;
      const br = (0, sr.i)("localPlayerAlive");
      return (0, Kr.j)() ? null : (0, Cr.jsxs)(Cr.Fragment, {
        children: [Lr, br && tr && (0, Cr.jsx)(pr.g, {
          children: tr
        })]
      })
    }
  },
  41696: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => ar,
      i: () => Zr,
      j: () => qr,
      n: () => er
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(1554),
      br = tr(36100),
      kr = tr(38865),
      Sr = tr(26),
      Rr = tr(1317),
      Nr = tr(1423);
    const yr = 10;

    function qr(rr) {
      let {
        waiting: Lr,
        startsAt: tr,
        children: sr
      } = rr;
      const [Kr, Cr] = (0, pr.useState)(null), [kr, Sr] = (0, pr.useState)(null), Rr = (0, br.o)(Kr, kr);
      return (0, Nr.jsx)("div", {
        ref: Sr,
        className: "LobbyStatusContainer",
        style: null === Rr ? void 0 : {
          top: Rr
        },
        children: (0, Nr.jsxs)("div", {
          ref: Cr,
          className: "LobbyStatus",
          children: [(0, Nr.jsx)(Br, {
            waiting: Lr,
            startsAt: tr
          }), void 0 !== sr && (0, Nr.jsx)("div", {
            className: "LobbyStatusRow",
            children: sr
          })]
        })
      })
    }

    function Br(rr) {
      let {
        waiting: Lr,
        startsAt: tr
      } = rr;
      const {
        t: pr
      } = (0, Rr.z)(), sr = (0, kr.h)(Lr ? 0 : tr);
      return (0, Nr.jsxs)("div", {
        className: "LobbyCountdown",
        children: [Lr && (0, Nr.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: pr("clientGameLobby:waiting")
        }), !Lr && (0, Nr.jsxs)(Nr.Fragment, {
          children: [(0, Nr.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: pr("clientGameLobby:startingIn")
          }), (0, Nr.jsx)("span", {
            className: Kr()("LobbyCountdownTime", {
              Soon: sr < yr
            }),
            children: (0, kr.b)(sr)
          })]
        })]
      })
    }

    function ar(rr) {
      let {
        count: Lr,
        cap: tr,
        mine: pr,
        style: sr,
        label: Cr,
        className: br,
        title: kr
      } = rr;
      const {
        t: Sr
      } = (0, Rr.z)();
      return (0, Nr.jsxs)("span", {
        className: Kr()("LobbyPad", br, {
          Mine: pr,
          Full: Lr >= tr
        }),
        style: sr,
        title: kr,
        children: [Cr, (0, Nr.jsx)("span", {
          className: "LobbyPadCount",
          children: Sr("clientGameLobby:teamCount", {
            count: Lr,
            cap: tr
          })
        })]
      })
    }

    function er(rr) {
      let {
        onPad: Lr
      } = rr;
      const {
        t: tr
      } = (0, Rr.z)(), {
        isTouchScreen: pr
      } = (0, Sr.q)(["isTouchScreen"]);
      return (0, Nr.jsx)("span", {
        className: "LobbyTeamHint",
        children: tr(pr ? "clientGameLobby:teamHintTouch" : Lr ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Zr(rr) {
      let {
        count: Lr,
        max: tr
      } = rr;
      const {
        t: pr
      } = (0, Rr.z)();
      return (0, Nr.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Nr.jsx)(Cr.d, {
          name: "user-group"
        }), pr("clientGameLobby:players", {
          count: Lr,
          max: tr
        })]
      })
    }
  },
  41648: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      h: () => kr
    });
    var pr = tr(41657),
      sr = tr(33),
      Kr = tr(40872);
    const Cr = "clientGame:mapVote";
    class br {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kr.c;
        this.qN = rr, this.sendCommand = Lr, this.pacer = tr, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = rr => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: rr
          }), this.flush()
        }, this.setHidden = rr => {
          this.set({
            ...this.view,
            hidden: rr
          })
        }, this.flush = () => {
          const rr = this.view.pending;
          this.unsent && null !== rr && this.pacer.tryStart() && (this.unsent = !1, this.sendCommand(`${pr.c} ${rr}`), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
            this.pendingTimer = null, this.unsent || this.view.pending !== rr || this.set({
              ...this.view,
              pending: null
            })
          }), 5e3))
        }, this.unsubscribePacer = tr.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      onCards(rr) {
        const Lr = rr.map((rr => rr[0])).join("\n");
        if (Lr !== this.cardsKey) return this.cardsKey = Lr, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const tr = this.view.pending;
        if (null === tr) return;
        const pr = rr.find((rr => rr[0] === tr));
        (!pr || pr[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.unsubscribePacer(), this.pacer.dispose(), this.clearPendingTimer()
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(rr) {
        this.view = rr, this.qN(rr)
      }
    }

    function kr(rr) {
      return new br((rr => {
        sr.l.qN(Cr, rr, !0)
      }), (Lr => {
        rr.sendCommand(Lr)
      }))
    }
  },
  41704: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Er
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(3336),
      br = tr(41657),
      kr = tr(3215),
      Sr = tr(1554),
      Rr = tr(3230),
      Nr = tr(2369),
      yr = tr(3227),
      qr = tr(1678),
      Br = tr(6169),
      ar = tr(3534),
      er = tr(2299),
      Zr = tr(5684),
      vr = tr(3939),
      wr = tr(1669),
      xr = tr(26),
      jr = tr(2282),
      gr = tr(1317),
      cr = tr(1696),
      lr = tr(41648),
      fr = tr(1423);
    const ur = "MapVoteStripOpen",
      Hr = 8;

    function Er(rr) {
      var Lr, tr, sr, Br, ar;
      let {
        maps: jr,
        myVoteWeight: Hr,
        votes: Er,
        imageDir: Fr,
        mutationLabel: ir,
        className: nr
      } = rr;
      const {
        t: Dr
      } = (0, gr.z)(), Tr = (0, kr.usePurchasesAllowed)(), Jr = Hr > 1, Wr = !Jr && Tr && (0, Rr.c)(Date.now()), Pr = (0, wr.g)(lr.d, Er.getView()), {
        isTouchScreen: or,
        openInGameMenuName: Or,
        openEverythingMenuName: Ar
      } = (0, xr.q)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), dr = null !== Or || null !== Ar, Ir = (0, vr.d)();
      (0, Zr.d)(!0, !or && !Pr.hidden && !dr && !Ir, "mapVoteStrip", !0), (0, pr.useEffect)((() => {
        if (!Pr.hidden && !or) return document.body.classList.add(ur), () => {
          document.body.classList.remove(ur)
        }
      }), [Pr.hidden, or]);
      const Xr = null !== (Lr = null !== (tr = Pr.pending) && void 0 !== tr ? tr : null === (sr = jr.find((rr => rr[6]))) || void 0 === sr ? void 0 : sr[0]) && void 0 !== Lr ? Lr : null,
        Mr = null !== (Br = null === (ar = jr.find((rr => rr[0] === Xr))) || void 0 === ar ? void 0 : ar[1]) && void 0 !== Br ? Br : null;
      return Pr.hidden ? (0, fr.jsxs)("button", {
        type: "button",
        className: "MapVoteChip",
        "data-over-keys": "",
        ...(0, cr.e)((() => {
          Er.setHidden(!1)
        }), "pointerup"),
        children: [(0, fr.jsx)("span", {
          className: "MapVoteChipLabel",
          children: Dr("clientGameLobby:mapVote")
        }), (0, fr.jsx)("span", {
          className: "MapVoteChipVote",
          children: null !== Mr && void 0 !== Mr ? Mr : Dr("clientGameLobby:notVoted")
        }), !or && (0, fr.jsxs)("span", {
          className: "MapVoteChipShop",
          children: [Dr("clientGameLobby:voteInShop"), (0, fr.jsx)(er.d, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, fr.jsx)(Sr.d, {
          name: "angle-up"
        })]
      }) : (0, fr.jsxs)("div", {
        className: Kr()("MapVoteStrip", nr, {
          Touch: or
        }),
        "data-over-keys": "",
        children: [(0, fr.jsxs)("div", {
          className: "MapVoteHeader",
          children: [(0, fr.jsx)("span", {
            className: "MapVoteTitle",
            children: Dr(or && Wr ? "clientGameLobby:mapVote" : "clientGameLobby:voteTitle")
          }), (0, fr.jsx)("span", {
            className: "MapVoteHint",
            children: Dr("clientGameLobby:voteHint")
          }), Wr && (0, fr.jsxs)(qr.r, {
            className: "MapVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, yr.w)("mapVotes", "hyperLimit")
            },
            children: [(0, fr.jsx)(Nr.c, {}), Dr(or ? "clientGameLobby:hyperUpsellShort" : "clientGameLobby:hyperUpsell", {
              weight: Cr.c
            })]
          }), (0, fr.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, cr.e)((() => {
              Er.setHidden(!0)
            }), "pointerup"),
            children: [Dr("clientGameLobby:hide"), (0, fr.jsx)(Sr.d, {
              name: "angle-down"
            })]
          })]
        }), (0, fr.jsx)("div", {
          className: "MapVoteCards",
          style: {
            "--map-cards": jr.length
          },
          children: jr.map(((rr, Lr) => (0, fr.jsx)(Yr, {
            map: rr,
            chance: (0, br.f)(jr, Lr),
            mine: Xr === rr[0],
            doubleVote: Jr,
            onVote: Er.vote,
            showHeads: !or,
            imageDir: Fr,
            mutationLabel: ir(rr[3])
          }, rr[0])))
        })]
      })
    }

    function Yr(rr) {
      let {
        map: Lr,
        chance: tr,
        mine: sr,
        doubleVote: br,
        onVote: kr,
        showHeads: Rr,
        imageDir: yr,
        mutationLabel: qr
      } = rr;
      const {
        t: ar
      } = (0, gr.z)(), [er, Zr, vr, , wr, , , xr, jr] = Lr, [lr, ur] = (0, pr.useState)(!1);
      return (0, fr.jsxs)("button", {
        type: "button",
        className: Kr()("MapVoteCard", {
          Mine: sr
        }),
        "aria-pressed": sr,
        ...(0, cr.e)((() => {
          sr || kr(er)
        }), "pointerup"),
        children: [(0, fr.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== jr && (0, fr.jsx)(Br.b, {
            game: {
              schematicId: jr
            }
          }), null === jr && !lr && (0, fr.jsx)("img", {
            alt: "",
            src: `/textures/games/${yr}/${vr}`,
            onError: () => {
              ur(!0)
            }
          }), wr && (0, fr.jsx)("span", {
            className: "MapVoteCardNew",
            children: ar("clientGameLobby:new")
          }), null !== qr && (0, fr.jsx)("span", {
            className: "MapVoteCardMutation",
            children: qr
          }), sr && (0, fr.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, fr.jsx)(Sr.d, {
              name: "check"
            })
          })]
        }), (0, fr.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, fr.jsx)("span", {
            className: "MapVoteCardName",
            children: Zr
          }), sr && br && (0, fr.jsxs)("span", {
            className: "MapVoteCardHyper",
            title: ar("clientGameLobby:hyperVote", {
              weight: Cr.c
            }),
            children: [(0, fr.jsx)(Nr.c, {}), ar("clientGameLobby:hyperVoteMark", {
              weight: Cr.c
            })]
          }), (0, fr.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [xr.length, (0, fr.jsx)(Sr.d, {
              name: "user"
            })]
          })]
        }), (0, fr.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, fr.jsx)("i", {
            style: {
              width: `${tr}%`
            }
          })
        }), (0, fr.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Rr && (0, fr.jsx)(Fr, {
            voters: xr
          }), (0, fr.jsx)("span", {
            className: "MapVoteCardChance",
            children: ar("clientGameLobby:chance", {
              percent: tr
            })
          })]
        })]
      })
    }

    function Fr(rr) {
      let {
        voters: Lr
      } = rr;
      const tr = (0, jr.i)("players");
      return (0, fr.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Lr.slice(0, Hr).map((rr => {
          var Lr;
          const pr = null === (Lr = tr.byId[rr]) || void 0 === Lr ? void 0 : Lr.cosmetics;
          return pr && (0, fr.jsx)(ar.d, {
            cosmetics: pr
          }, rr)
        }))
      })
    }
  },
  41662: (rr, Lr, tr) => {
    tr.d(Lr, {
      i: () => yr,
      c: () => Br,
      e: () => qr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1554),
      Cr = tr(1678),
      br = tr(5671),
      kr = tr(6175),
      Sr = tr(3672),
      Rr = tr(41671),
      Nr = tr(1423);

    function yr(rr) {
      let {
        titleId: Lr,
        title: tr,
        meta: pr,
        className: kr,
        children: Rr,
        footer: yr
      } = rr;
      return (0, Nr.jsx)(br.d, {
        close: Sr.l,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Nr.jsxs)("section", {
          className: sr()("MatchBoard", kr),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Lr,
          children: [(0, Nr.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [(0, Nr.jsxs)("h2", {
              id: Lr,
              className: "SmallTextBold",
              children: [(0, Nr.jsx)(Kr.d, {
                name: "list"
              }), tr]
            }), (0, Nr.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: pr
            }), (0, Nr.jsx)(Cr.i, {
              className: "MatchBoardClose",
              onClick: Sr.l
            })]
          }), (0, Nr.jsx)("div", {
            className: "MatchBoardColumns",
            children: Rr
          }), yr && (0, Nr.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: yr
          })]
        })
      })
    }

    function qr(rr) {
      let {
        columns: Lr,
        teamStyle: tr,
        rows: pr,
        getRowKey: Kr,
        renderRow: Cr,
        className: br
      } = rr;
      return (0, Nr.jsx)("div", {
        className: sr()("MatchBoardColumn", br),
        style: tr,
        children: (0, Nr.jsx)(kr.b, {
          className: sr()("MatchBoardTable", {
            Team: void 0 !== tr
          }),
          columns: Lr,
          rows: pr,
          getRowKey: Kr,
          renderRow: Cr
        })
      })
    }

    function Br(rr) {
      let {
        playerId: Lr,
        name: tr,
        mine: pr,
        dead: Kr,
        values: Cr,
        lead: br,
        note: kr,
        style: Sr
      } = rr;
      return (0, Nr.jsxs)("tr", {
        className: sr()({
          Mine: pr,
          Dead: Kr
        }),
        style: Sr,
        children: [(0, Nr.jsx)("td", {
          children: (0, Nr.jsxs)("span", {
            className: "MatchBoardName",
            children: [br, (0, Nr.jsx)(Rr.b, {
              playerId: Lr
            }), (0, Nr.jsx)("span", {
              className: "MatchBoardNameText",
              children: tr
            }), kr && (0, Nr.jsx)("small", {
              className: "MatchBoardNote",
              children: kr
            })]
          })
        }), Cr.map(((rr, Lr) => (0, Nr.jsx)("td", {
          children: rr
        }, Lr)))]
      })
    }
  },
  41743: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Sr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1554),
      Cr = tr(1423);
    const br = 19,
      kr = 2 * Math.PI * br;

    function Sr(rr) {
      let {
        secondsLeft: Lr,
        totalSeconds: tr,
        done: pr,
        className: Sr
      } = rr;
      const Rr = tr > 0 ? Math.min(1, Lr / tr) : 0;
      return (0, Cr.jsxs)("div", {
        className: sr()("MatchCountdownRing", Sr),
        children: [(0, Cr.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Cr.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: br
          }), (0, Cr.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: br,
            strokeDasharray: kr,
            strokeDashoffset: kr * (1 - (pr ? 0 : Rr))
          })]
        }), (0, Cr.jsxs)("b", {
          className: "FullyFancyText",
          children: [pr && (0, Cr.jsx)(Kr.d, {
            name: "check"
          }), !pr && Lr]
        })]
      })
    }
  },
  41739: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br
    });
    var pr = tr(1554),
      sr = tr(41743),
      Kr = tr(41671),
      Cr = tr(1423);

    function br(rr) {
      let {
        killerId: Lr,
        eyebrow: tr,
        title: br,
        detail: kr,
        state: Sr
      } = rr;
      return (0, Cr.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Lr && (0, Cr.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Cr.jsx)(Kr.b, {
            playerId: Lr
          })
        }), null === Lr && (0, Cr.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Cr.jsx)(pr.d, {
            name: "skull"
          })
        }), (0, Cr.jsxs)("div", {
          className: "MatchDeathWho",
          children: [tr && (0, Cr.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: tr
          }), (0, Cr.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: br
          }), kr && (0, Cr.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: kr
          })]
        }), (0, Cr.jsx)(sr.e, {
          secondsLeft: Sr.secondsLeft,
          totalSeconds: Sr.totalSeconds,
          done: Sr.alive || Sr.secondsLeft <= 0
        })]
      })
    }
  },
  41671: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Nr,
      c: () => ar,
      d: () => Br,
      h: () => yr,
      j: () => qr,
      k: () => Rr
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(2282),
      br = tr(3534),
      kr = tr(1399),
      Sr = tr(1423);

    function Rr() {
      const rr = (0, Cr.i)("hiddenPlayerNames");
      return (0, pr.useCallback)((Lr => "" === Lr ? "" : (0, kr.e)(Lr, rr)), [rr])
    }

    function Nr(rr) {
      var Lr;
      let {
        playerId: tr
      } = rr;
      const pr = null === (Lr = (0, Cr.i)("players").byId[tr]) || void 0 === Lr ? void 0 : Lr.cosmetics;
      return (0, Sr.jsx)(br.d, {
        cosmetics: null !== pr && void 0 !== pr ? pr : {}
      })
    }

    function yr() {
      return (0, Cr.g)("players", (rr => rr.localId))
    }

    function qr() {
      return (0, Cr.g)("connectedGame", (rr => rr.replay))
    }

    function Br(rr) {
      let {
        icon: Lr,
        value: tr,
        label: pr,
        gold: sr = !1
      } = rr;
      return (0, Sr.jsxs)("div", {
        className: "MatchStat",
        children: [(0, Sr.jsxs)("b", {
          className: Kr()("FullyFancyText", {
            Gold: sr
          }),
          children: [Lr, tr]
        }), (0, Sr.jsx)("span", {
          className: "SmallTextBold",
          children: pr
        })]
      })
    }

    function ar(rr) {
      let {
        children: Lr
      } = rr;
      return (0, Sr.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Lr
      })
    }
  },
  41733: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(72),
      sr = tr(3672);

    function Kr(rr) {
      (0, pr.useEffect)((() => {
        if (!rr) return;
        const Lr = (0, sr.H)(sr.C);
        return () => {
          Lr(), (0, sr.i)()
        }
      }), [rr])
    }
  },
  41748: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr
    });
    var pr = tr(72);
    const sr = 3e3;

    function Kr(rr, Lr) {
      var tr;
      const Kr = (0, pr.useRef)(performance.now()),
        Cr = (0, pr.useRef)(Lr);
      !Lr && Cr.current && (Kr.current = performance.now()), Cr.current = Lr;
      const br = (0, pr.useRef)(null);
      return rr && rr.at >= Kr.current - sr && (br.current = {
        diedAt: Kr.current,
        wire: rr.wire
      }), (null === (tr = br.current) || void 0 === tr ? void 0 : tr.diedAt) === Kr.current ? br.current.wire : null
    }
  },
  41712: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr
    });
    var pr = tr(72),
      sr = tr(36100),
      Kr = tr(1995);
    const Cr = "--clientGameKillfeedOffset",
      br = .3;

    function kr(rr, Lr) {
      (0, pr.useLayoutEffect)((() => {
        if (!rr || null === Lr) return;
        let tr = null;
        const pr = rr => {
            tr = rr, null === rr ? document.body.style.removeProperty(Cr) : document.body.style.setProperty(Cr, `${rr}px`)
          },
          kr = () => {
            var Lr;
            const Cr = document.querySelector(".InGameUi .Killfeed");
            if (!Cr) return void pr(null);
            const kr = br * (0, Kr.getRemInPx)(),
              Sr = Cr.getBoundingClientRect().top - (null !== (Lr = tr) && void 0 !== Lr ? Lr : kr);
            pr(Math.max(Math.ceil(kr), Math.ceil(rr.getBoundingClientRect().bottom + sr.e - Sr)))
          },
          Sr = new ResizeObserver(kr);
        Sr.observe(rr);
        const Rr = document.querySelector(`.InGameUi .${sr.i}`);
        return Rr && Sr.observe(Rr), kr(), window.addEventListener("resize", kr), () => {
          Sr.disconnect(), window.removeEventListener("resize", kr), pr(null)
        }
      }), [rr, Lr])
    }
  },
  41728: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr
    });
    var pr = tr(72);

    function sr(rr) {
      const [, Lr] = (0, pr.useReducer)((rr => rr + 1), 0);
      (0, pr.useEffect)((() => {
        const tr = rr - performance.now();
        if (0 === rr || tr <= 0) return;
        const pr = window.setTimeout(Lr, tr);
        return () => {
          window.clearTimeout(pr)
        }
      }), [rr])
    }
  },
  41657: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr,
      f: () => sr
    });
    const pr = "mapvote";

    function sr(rr, Lr) {
      const tr = rr.reduce(((rr, Lr) => rr + Lr[5]), 0);
      return 0 === tr ? 0 === rr.length ? 0 : Math.round(100 / rr.length) : Math.round(rr[Lr][5] / tr * 100)
    }
  },
  39108: (rr, Lr, tr) => {
    function pr(rr) {
      return rr.includes("Leaf Bed")
    }

    function sr(rr) {
      return / Bed(?: Head)?(?:\||$)/.test(rr) && !pr(rr)
    }

    function Kr(rr) {
      return rr.includes(" Strongbed")
    }

    function Cr(rr) {
      return pr(rr) || sr(rr) || Kr(rr)
    }
    tr.d(Lr, {
      d: () => Cr,
      h: () => pr,
      l: () => Kr,
      o: () => sr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);