export const id = 141;
export const ids = [141];
export const modules = {
  41309: (pp, op, gp) => {
    gp.d(op, {
      b: () => Up
    });
    var Zp = gp(1607),
      Tp = gp(64),
      zp = gp(79),
      Op = gp(1521),
      Dp = gp(1396),
      ap = gp.n(Dp),
      Bp = gp(2348),
      Ip = gp(1875),
      lp = gp(1631),
      bp = gp(1981),
      jp = gp(2255),
      qp = gp(1977),
      Cp = gp(1620);
    const ip = 14;

    function Up(pp) {
      let {
        className: op,
        triggerElementRef: gp,
        options: Dp
      } = pp;
      const {
        t: Up
      } = (0, Op.D)(), [rp, dp] = (0, Tp.useState)(!1), [Vp, vp] = (0, Tp.useState)({
        x: 0,
        y: 0
      }), Sp = (0, Tp.useRef)(null);
      (0, Tp.useEffect)((() => {
        let pp = null;
        const op = op => {
            pp = {
              x: op.clientX,
              y: op.clientY
            }
          },
          Zp = op => {
            if (null === pp || !(0, qp.d)(pp, op)) return;
            pp = null;
            const gp = ip * (0, Bp.getRemInPx)();
            vp({
              x: Math.min(op.clientX, window.innerWidth - gp - 5),
              y: op.clientY
            }), dp((pp => !pp))
          },
          Tp = pp => {
            var op;
            null !== (op = Sp.current) && void 0 !== op && op.contains(pp.relatedTarget) || dp(!1)
          },
          zp = gp.current;
        return zp.addEventListener("pointerdown", op), zp.addEventListener("pointerup", Zp), zp.addEventListener("mouseleave", Tp), () => {
          zp.removeEventListener("pointerdown", op), zp.removeEventListener("pointerup", Zp), zp.removeEventListener("mouseleave", Tp)
        }
      }), [gp]), (0, Tp.useEffect)((() => {
        if (rp) return (0, jp.d)("pointerdown", (pp => {
          !Sp.current || Sp.current.contains(pp.target) || gp.current.contains(pp.target) || dp(!1)
        }))
      }), [rp, gp]), (0, Tp.useLayoutEffect)((() => {
        if (!rp || !Sp.current) return;
        const pp = Sp.current.getBoundingClientRect().height,
          op = Math.max(5, window.innerHeight - pp - 5);
        Vp.y > op && vp({
          x: Vp.x,
          y: op
        })
      }), [rp, Vp]), (0, lp.p)("popup", Sp, (() => {
        dp(!1)
      }), rp);
      const Rp = Dp.filter((pp => !1 !== pp.show));
      return rp && 0 !== Rp.length ? (0, zp.createPortal)((0, Cp.jsx)(Zp.b, {
        level: 3,
        surface: "raised",
        ref: Sp,
        className: ap()("FloatingActions", {
          [op]: op
        }),
        style: {
          width: `${ip}rem`,
          top: Vp.y,
          left: Vp.x
        },
        children: Rp.map((pp => {
          let {
            icon: op,
            text: gp,
            onPointerDown: Zp,
            analyticsClick: Tp
          } = pp;
          return (0, Cp.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: pp => {
              void 0 !== Tp && (0, bp.reportAnalyticsClick)(Tp), Zp(pp), dp(!1), pp.stopPropagation()
            },
            children: [(0, Cp.jsx)(Ip.e, {
              name: op
            }), (0, Cp.jsx)("div", {
              children: Up(gp)
            })]
          }, gp)
        }))
      }), function() {
        var pp;
        return null !== (pp = document.querySelector(".WholeAppWrapperInner")) && void 0 !== pp ? pp : document.body
      }()) : null
    }
  },
  41314: (pp, op, gp) => {
    gp.d(op, {
      c: () => lp
    });
    var Zp = gp(2637),
      Tp = gp(4260),
      zp = gp(41323),
      Op = gp(41327);
    const Dp = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function ap(pp, op) {
      return async () => function(pp, op, gp) {
        return null === op ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : op.ok ? {
          message: {
            key: Dp[pp.type]
          },
          next: gp
        } : {
          message: {
            fromServer: op.message
          },
          next: null
        }
      }(pp, await (0, zp.g)(pp), op())
    }

    function Bp(pp) {
      return {
        kind: "act",
        icon: "gavel",
        text: "lobbyManageEntry:ban",
        destructive: !0,
        confirm: "lobbyManageEntry:banConfirm",
        analyticsClick: {
          id: "lobby_manage.ban",
          value: "profile_card"
        },
        run: ap({
          type: "ban",
          name: pp
        }, (() => function(pp) {
          return {
            kind: "act",
            icon: "user-unlock",
            text: "lobbyManageEntry:unban",
            destructive: !1,
            confirm: null,
            analyticsClick: {
              id: "lobby_manage.unban",
              value: "profile_card"
            },
            run: ap({
              type: "unban",
              name: pp
            }, (() => null))
          }
        }(pp)))
      }
    }

    function Ip(pp, op) {
      if (null === pp) return [];
      const gp = [],
        Zp = function(pp, op) {
          var gp, Zp;
          return null !== (gp = null !== (Zp = pp.here.find((pp => pp.name === op))) && void 0 !== Zp ? Zp : pp.away.find((pp => pp.name === op))) && void 0 !== gp ? gp : null
        }(pp, op);
      var zp, Dp;
      null !== Zp && void 0 !== Zp && Zp.can.kick && gp.push((zp = op, Dp = Zp.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: ap({
          type: "kick",
          name: zp
        }, (() => Dp ? Bp(zp) : null))
      })), null !== Zp && void 0 !== Zp && Zp.can.ban && gp.push(Bp(op));
      const Ip = null !== Zp && (0, Op.k)(Zp).length > 0;
      let lp = "lobbyManageEntry:manageLobby";
      return Ip && (lp = "none" === Zp.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), gp.push({
        kind: "leave",
        icon: "users-gear",
        text: lp,
        destructive: !1,
        onClick: () => {
          (0, Tp.i)({
            page: "players",
            focusName: op,
            source: Ip ? "profile_card_role" : "profile_card"
          })
        }
      }), gp
    }

    function lp(pp) {
      var op;
      return Ip(null !== (op = Zp.d.get("lobbyManage")) && void 0 !== op ? op : null, pp)
    }
  },
  41323: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip,
      g: () => ap
    });
    var Zp = gp(1981),
      Tp = gp(2637),
      zp = gp(2611);
    const Op = 1e4;
    let Dp = 0;

    function ap(pp) {
      const op = ++Dp;
      return new Promise((gp => {
        const Dp = op => {
            ap(), clearTimeout(Bp), !1 === (null === op || void 0 === op ? void 0 : op.ok) && (0, Zp.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: pp.type
            }), gp(op)
          },
          ap = Tp.d.subscribe("lobbyManage", (pp => {
            const gp = function(pp, op) {
              var gp;
              return null !== (gp = null === pp || void 0 === pp ? void 0 : pp.results.find((pp => pp.requestId === op))) && void 0 !== gp ? gp : null
            }(pp, op);
            null !== gp && Dp(gp)
          })),
          Bp = setTimeout((() => {
            Dp(null)
          }), Op);
        zp.gameBridge.send("lobbyManage", {
          ...pp,
          requestId: op
        })
      }))
    }
    const Bp = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Ip {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ap;
        this.onChange = pp, this.sendAction = op, this.pending = new Map, this.statuses = new Map
      }
      send(pp, op, gp) {
        var Zp;
        return this.statuses.delete(op), this.pending.set(op, (null !== (Zp = this.pending.get(op)) && void 0 !== Zp ? Zp : 0) + 1), this.sendAction(pp).then((pp => {
          var Zp;
          const Tp = null !== pp && void 0 !== pp ? pp : {
              requestId: -1,
              ok: !1,
              message: Bp
            },
            zp = (null !== (Zp = this.pending.get(op)) && void 0 !== Zp ? Zp : 1) - 1;
          zp > 0 ? this.pending.set(op, zp) : this.pending.delete(op);
          const Op = !Tp.ok || Tp.message.length > 0 ? Tp.message : null === gp ? null : [gp];
          return null !== Op && this.statuses.set(op, {
            ok: Tp.ok,
            text: Op,
            until: Date.now() + 4e3
          }), this.onChange(), Tp
        }))
      }
      show(pp, op) {
        this.statuses.set(pp, {
          ...op,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(pp) {
        for (const [op, gp] of this.statuses) gp.until <= pp && this.statuses.delete(op)
      }
      nextDeadline() {
        let pp = null;
        for (const gp of this.statuses.values()) {
          var op;
          pp = Math.min(null !== (op = pp) && void 0 !== op ? op : 1 / 0, gp.until)
        }
        return pp
      }
      statusOf(pp, op) {
        const gp = this.statuses.get(pp);
        return !gp || gp.until <= op ? null : {
          ok: gp.ok,
          text: gp.text
        }
      }
      isPending(pp) {
        return this.pending.has(pp)
      }
    }
  },
  41327: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      i: () => lp,
      j: () => Ip,
      k: () => Bp,
      o: () => Op,
      p: () => Zp,
      t: () => zp
    });
    const Zp = 2;

    function Tp(pp, op, gp) {
      const Zp = pp.filter((pp => pp.name !== op)),
        Tp = Zp.filter((pp => "none" === pp.role)).sort(((pp, op) => op.at - pp.at)),
        zp = Zp.filter((pp => "none" !== pp.role)).sort(((pp, op) => gp.indexOf(pp.role) - gp.indexOf(op.role) || op.at - pp.at));
      return [...pp.some((pp => pp.name === op)) && null !== op ? [op] : [], ...[...Tp, ...zp].map((pp => pp.name))]
    }

    function zp(pp, op) {
      const gp = pp.banned.map((pp => pp.name)),
        Zp = new Set(gp);
      return {
        here: Tp(pp.here, op, pp.roles.map((pp => pp.role))),
        away: pp.away.filter((pp => !Zp.has(pp.name))).map((pp => pp.name)),
        banned: gp
      }
    }

    function Op(pp, op, gp) {
      const Zp = new Set([...pp.here, ...pp.away, ...pp.banned]),
        Tp = zp(op, gp),
        Op = op => {
          const gp = Tp[op].filter((pp => !Zp.has(pp)));
          for (const pp of gp) Zp.add(pp);
          return [...pp[op], ...gp]
        };
      return {
        here: Op("here"),
        away: Op("away"),
        banned: Op("banned")
      }
    }

    function Dp(pp, op) {
      const gp = pp.here.find((pp => pp.name === op));
      if (gp) return {
        section: "here",
        player: gp
      };
      const Zp = pp.banned.find((pp => pp.name === op));
      if (Zp) return {
        section: "banned",
        bannedAt: Zp.at
      };
      const Tp = pp.away.find((pp => pp.name === op));
      return Tp ? {
        section: "away",
        player: Tp
      } : {
        section: "gone"
      }
    }
    const ap = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Bp(pp) {
      const op = pp.can.roles.filter((op => "none" !== op || "none" !== pp.role));
      return op.some((op => op !== pp.role)) ? op : []
    }

    function Ip(pp, op) {
      if ("banned" === pp.section) return {
        ...ap,
        unban: !0
      };
      if ("gone" === pp.section) return ap;
      const {
        player: gp
      } = pp, Zp = "here" === pp.section, Tp = Bp(gp), zp = Zp && op && null !== gp.gamemode && gp.can.gamemode;
      return {
        gamemode: zp,
        roles: Tp,
        fixedRole: 0 !== Tp.length || "none" === gp.role && !zp ? null : gp.role,
        kick: Zp && gp.can.kick,
        ban: gp.can.ban,
        unban: !1
      }
    }

    function lp(pp, op) {
      return pp.here.filter((pp => pp.name !== op && "none" === pp.role && pp.can.kick)).length
    }
  },
  7539: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1620);

    function Dp(pp) {
      let {
        columns: op,
        rows: gp,
        getRowKey: Tp,
        renderRow: Dp,
        className: ap
      } = pp;
      return (0, Op.jsxs)("table", {
        className: zp()("Table", ap),
        children: [(0, Op.jsx)("thead", {
          children: (0, Op.jsx)("tr", {
            children: op.map((pp => (0, Op.jsx)("th", {
              children: pp.header
            }, pp.key)))
          })
        }), (0, Op.jsx)("tbody", {
          children: gp.map(((pp, op) => (0, Op.jsx)(Zp.Fragment, {
            children: Dp(pp, op)
          }, Tp(pp))))
        })]
      })
    }
  },
  41785: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = gp(64),
      Tp = gp(4239);

    function zp() {
      const pp = (0, Tp.h)("lobbyLeaderboardInfo");
      return (0, Zp.useMemo)((() => function(pp) {
        if (null === pp) return null;
        const op = Object.entries(pp),
          gp = op.filter((pp => {
            let [, op] = pp;
            return void 0 !== op
          }));
        if (gp.length === op.length) return pp;
        const Zp = Object.fromEntries(gp),
          Tp = Object.keys(pp).filter((pp => !Object.hasOwn(Zp, pp)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Tp.join(", ")}`), Zp
      }(pp)), [pp])
    }
  },
  44602: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      LegacyLobbyLeaderboard: () => Ap
    });
    var Zp = gp(64),
      Tp = gp(41785),
      zp = gp(2552),
      Op = gp(756),
      Dp = gp(20),
      ap = gp(1396),
      Bp = gp.n(ap),
      Ip = gp(41309),
      lp = gp(4786),
      bp = gp(5373),
      jp = gp(4805),
      qp = gp(4794),
      Cp = gp(6346),
      ip = gp(41314),
      Up = gp(18),
      rp = gp(2675),
      dp = gp(4191),
      Vp = gp(421),
      vp = gp(7539),
      Sp = gp(2670),
      Rp = gp(106),
      Fp = gp(1620);
    const Ap = (0, Zp.memo)((function() {
      const pp = (0, Tp.c)(),
        op = (0, Sp.i)("players"),
        gp = (0, Sp.i)("lobbyLeaderboardRows"),
        Dp = (0, Sp.i)("hiddenPlayerNames"),
        ap = (0, Zp.useRef)(null),
        [Bp, Ip] = (0, Zp.useReducer)((pp => pp + 1), 0);
      return (0, Zp.useEffect)((() => (0, rp.c)((() => {
        Ip()
      }))), []), (0, Fp.jsx)("div", {
        className: "LegacyLobbyLeaderboardContainer Menu",
        children: (0, Fp.jsx)("div", {
          className: "MenuBody",
          children: function() {
            if (!pp) return (0, Fp.jsx)(Fp.Fragment, {});
            const Zp = [...op.ids],
              Tp = {},
              Bp = {};
            for (const pp of Zp) {
              var Ip, lp;
              Tp[pp] = null === (Ip = gp[pp]) || void 0 === Ip ? void 0 : Ip.colour;
              const op = null === (lp = gp[pp]) || void 0 === lp ? void 0 : lp.values;
              op && (Bp[pp] = {
                ...op
              })
            }
            const jp = Object.keys(pp);
            jp.sort(((op, gp) => pp[op].sortPriority - pp[gp].sortPriority)), Zp.sort(((op, gp) => {
              if (!Bp[op] || !Bp[gp]) return 0;
              for (const Zp of jp) {
                const Tp = Bp[op][Zp],
                  zp = Bp[gp][Zp];
                let Op = 0;
                if ("string" == typeof Tp && "string" == typeof zp ? Op = Tp.localeCompare(zp) : "number" == typeof Tp && "number" == typeof zp ? Op = Tp - zp : "number" == typeof Tp && "string" == typeof zp ? Op = 1 : "string" == typeof Tp && "number" == typeof zp && (Op = -1), Op) return Op * ("ascending" === pp[Zp].sortOrder ? 1 : -1)
              }
              return 0
            }));
            for (const pp of Zp) {
              var qp, Cp, ip;
              const {
                name: Zp,
                ranks: Tp,
                cosmetics: zp
              } = op.byId[pp], Dp = [], ap = null !== (qp = null === (Cp = gp[pp]) || void 0 === Cp || null === (ip = Cp.tags) || void 0 === ip ? void 0 : ip.flatMap((pp => 0 === pp.length ? pp : [...pp, String.fromCharCode(8198)]))) && void 0 !== qp ? qp : [];
              Dp.push(...ap), Dp.push(...(0, Vp.m)(Tp, Zp, (null === zp || void 0 === zp ? void 0 : zp.nameColour) === Op.c || null === zp || void 0 === zp ? void 0 : zp.nameColour)), Bp[pp] ??= {}, Bp[pp].name = Dp
            }

            function Up(pp, gp) {
              if (Bp[pp] && void 0 !== Bp[pp][gp]) {
                if ("name" === gp) {
                  const {
                    name: Zp,
                    cosmetics: Tp
                  } = op.byId[pp];
                  return (0, Fp.jsxs)("div", {
                    className: "PlayerPfpAndName",
                    children: [Tp && (0, Fp.jsx)(dp.d, {
                      cosmetics: Tp
                    }), " ", (0, Fp.jsx)(zp.d, {
                      text: Bp[pp][gp],
                      friendBadgeFor: (0, rp.d)(Zp, Dp) ? Zp : void 0
                    })]
                  })
                }
                return (0, Fp.jsx)(zp.d, {
                  text: Bp[pp][gp]
                })
              }
              return ""
            }
            const Sp = Object.keys(pp).filter((op => !0 !== pp[op].hidden)).map((op => {
              var gp;
              return {
                key: op,
                header: (0, Fp.jsx)("div", {
                  className: "LobbyLeaderboardHeaderText",
                  children: (0, Fp.jsx)(zp.d, {
                    text: null !== (gp = pp[op].displayName) && void 0 !== gp ? gp : ""
                  })
                })
              }
            }));
            return (0, Fp.jsx)("div", {
              ref: ap,
              className: "LegacyLobbyLeaderboard",
              children: (0, Fp.jsx)(vp.b, {
                columns: Sp,
                rows: Zp,
                getRowKey: pp => pp,
                renderRow: gp => {
                  const Zp = gp !== op.localId;
                  return (0, Fp.jsx)(yp, {
                    playerId: gp,
                    playerName: op.byId[gp].name,
                    isOtherPlayer: Zp,
                    opensProfileCard: (0, bp.h)(Zp, op.byId[gp].name, Dp),
                    lobbyLeaderboardInfo: pp,
                    getPlayerValue: Up,
                    playerColors: Tp
                  })
                }
              })
            })
          }()
        })
      })
    }));

    function yp(pp) {
      let {
        playerId: op,
        playerName: gp,
        isOtherPlayer: Tp,
        opensProfileCard: zp,
        lobbyLeaderboardInfo: Op,
        getPlayerValue: ap,
        playerColors: rp
      } = pp;
      const dp = (0, Zp.useRef)(null);
      (0, Zp.useEffect)((() => () => {
        lp.e.closeIfOwner(dp)
      }), []);
      const Vp = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            Dp.e.Zl("OpenReportMenu", {
              playerEId: op,
              playerName: gp,
              dD: null,
              serverChatMsgId: null
            })
          }
        },
        vp = () => ({
          ...(0, bp.f)(op, gp),
          showLocation: !1,
          status: null,
          extraActions: [Vp],
          moderationActions: null === gp ? [] : (0, ip.c)(gp),
          friendRequestSource: "leaderboard"
        });
      return (0, Fp.jsxs)("tr", {
        ref: dp,
        "data-pad-focusable": zp || void 0,
        [lp.h]: zp || void 0,
        onClick: zp ? () => {
          var pp;
          lp.e.toggle(dp, {
            ...vp(),
            anchor: null !== (pp = dp.current.querySelector(".PlayerPfpAndName")) && void 0 !== pp ? pp : dp.current
          })
        } : void 0,
        onContextMenu: zp ? pp => {
          (0, jp.e)(dp, pp, vp(), Up.b.get("isTouchScreen"))
        } : void 0,
        onPointerDown: zp ? pp => {
          (0, qp.c)(pp, (() => (0, bp.f)(op, gp).playerSocialPreview))
        } : void 0,
        children: [Object.keys(Op).map((pp => !0 === Op[pp].hidden ? null : (0, Fp.jsxs)("td", {
          className: Bp()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardValueHighlighted: !Tp
          }),
          children: [(0, Fp.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: ap(op, pp)
          }), (0, Fp.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: {
              backgroundColor: rp[op]
            }
          })]
        }, pp))), Tp && !zp && (0, Fp.jsx)(Ip.b, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: dp,
          options: [{
            icon: Vp.icon,
            text: Vp.text,
            onPointerDown: Vp.onClick
          }, ...null === gp || Rp.featureFlags.useSocialFeatures ? [] : (0, Cp.e)(null, gp)]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);