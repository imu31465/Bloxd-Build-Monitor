export const id = 151;
export const ids = [151];
export const modules = {
  41822: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => gw
    });
    var Fw = Uw(1597),
      Dw = Uw(76),
      uw = Uw(97),
      jw = Uw(1527),
      pw = Uw(1390),
      ow = Uw.n(pw),
      Lw = Uw(2360),
      Kw = Uw(1853),
      tw = Uw(1612),
      ew = Uw(1972),
      Qw = Uw(2274),
      hw = Uw(1966),
      Ew = Uw(1428);
    const Zw = 14;

    function gw(ww) {
      let {
        className: Pw,
        triggerElementRef: Uw,
        options: pw
      } = ww;
      const {
        t: gw
      } = (0, jw.F)(), [Ww, nw] = (0, Dw.useState)(!1), [sw, aw] = (0, Dw.useState)({
        x: 0,
        y: 0
      }), Aw = (0, Dw.useRef)(null);
      (0, Dw.useEffect)((() => {
        let ww = null;
        const Pw = Pw => {
            ww = {
              x: Pw.clientX,
              y: Pw.clientY
            }
          },
          Fw = Pw => {
            if (null === ww || !(0, hw.e)(ww, Pw)) return;
            ww = null;
            const Uw = Zw * (0, Lw.getRemInPx)();
            aw({
              x: Math.min(Pw.clientX, window.innerWidth - Uw - 5),
              y: Pw.clientY
            }), nw((ww => !ww))
          },
          Dw = ww => {
            var Pw;
            null !== (Pw = Aw.current) && void 0 !== Pw && Pw.contains(ww.relatedTarget) || nw(!1)
          },
          uw = Uw.current;
        return uw.addEventListener("pointerdown", Pw), uw.addEventListener("pointerup", Fw), uw.addEventListener("mouseleave", Dw), () => {
          uw.removeEventListener("pointerdown", Pw), uw.removeEventListener("pointerup", Fw), uw.removeEventListener("mouseleave", Dw)
        }
      }), [Uw]), (0, Dw.useEffect)((() => {
        if (Ww) return (0, Qw.d)("pointerdown", (ww => {
          !Aw.current || Aw.current.contains(ww.target) || Uw.current.contains(ww.target) || nw(!1)
        }))
      }), [Ww, Uw]), (0, Dw.useLayoutEffect)((() => {
        if (!Ww || !Aw.current) return;
        const ww = Aw.current.getBoundingClientRect().height,
          Pw = Math.max(5, window.innerHeight - ww - 5);
        sw.y > Pw && aw({
          x: sw.x,
          y: Pw
        })
      }), [Ww, sw]), (0, tw.r)("popup", Aw, (() => {
        nw(!1)
      }), Ww);
      const lw = pw.filter((ww => !1 !== ww.show));
      return Ww && 0 !== lw.length ? (0, uw.createPortal)((0, Ew.jsx)(Fw.d, {
        level: 3,
        surface: "raised",
        ref: Aw,
        className: ow()("FloatingActions", {
          [Pw]: Pw
        }),
        style: {
          width: `${Zw}rem`,
          top: sw.y,
          left: sw.x
        },
        children: lw.map((ww => {
          let {
            icon: Pw,
            text: Uw,
            onPointerDown: Fw,
            analyticsClick: Dw
          } = ww;
          return (0, Ew.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: ww => {
              void 0 !== Dw && (0, ew.reportAnalyticsClick)(Dw), Fw(ww), nw(!1), ww.stopPropagation()
            },
            children: [(0, Ew.jsx)(Kw.b, {
              name: Pw
            }), (0, Ew.jsx)("div", {
              children: gw(Uw)
            })]
          }, Uw)
        }))
      }), function() {
        var ww;
        return null !== (ww = document.querySelector(".WholeAppWrapperInner")) && void 0 !== ww ? ww : document.body
      }()) : null
    }
  },
  41824: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw
    });
    var Fw = Uw(2654),
      Dw = Uw(4341),
      uw = Uw(41830),
      jw = Uw(41836);
    const pw = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function ow(ww, Pw) {
      return async () => function(ww, Pw, Uw) {
        return null === Pw ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : Pw.ok ? {
          message: {
            key: pw[ww.type]
          },
          next: Uw
        } : {
          message: {
            fromServer: Pw.message
          },
          next: null
        }
      }(ww, await (0, uw.g)(ww), Pw())
    }

    function Lw(ww) {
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
        run: ow({
          type: "ban",
          name: ww
        }, (() => function(ww) {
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
            run: ow({
              type: "unban",
              name: ww
            }, (() => null))
          }
        }(ww)))
      }
    }

    function Kw(ww, Pw) {
      if (null === ww) return [];
      const Uw = [],
        Fw = function(ww, Pw) {
          var Uw, Fw;
          return null !== (Uw = null !== (Fw = ww.here.find((ww => ww.name === Pw))) && void 0 !== Fw ? Fw : ww.away.find((ww => ww.name === Pw))) && void 0 !== Uw ? Uw : null
        }(ww, Pw);
      var uw, pw;
      null !== Fw && void 0 !== Fw && Fw.can.kick && Uw.push((uw = Pw, pw = Fw.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: ow({
          type: "kick",
          name: uw
        }, (() => pw ? Lw(uw) : null))
      })), null !== Fw && void 0 !== Fw && Fw.can.ban && Uw.push(Lw(Pw));
      const Kw = null !== Fw && (0, jw.h)(Fw).length > 0;
      let tw = "lobbyManageEntry:manageLobby";
      return Kw && (tw = "none" === Fw.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), Uw.push({
        kind: "leave",
        icon: "users-gear",
        text: tw,
        destructive: !1,
        onClick: () => {
          (0, Dw.h)({
            page: "players",
            focusName: Pw,
            source: Kw ? "profile_card_role" : "profile_card"
          })
        }
      }), Uw
    }

    function tw(ww) {
      var Pw;
      return Kw(null !== (Pw = Fw.b.get("lobbyManage")) && void 0 !== Pw ? Pw : null, ww)
    }
  },
  41830: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw,
      g: () => ow
    });
    var Fw = Uw(1972),
      Dw = Uw(2654),
      uw = Uw(2629);
    const jw = 1e4;
    let pw = 0;

    function ow(ww) {
      const Pw = ++pw;
      return new Promise((Uw => {
        const pw = Pw => {
            ow(), clearTimeout(Lw), !1 === (null === Pw || void 0 === Pw ? void 0 : Pw.ok) && (0, Fw.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ww.type
            }), Uw(Pw)
          },
          ow = Dw.b.subscribe("lobbyManage", (ww => {
            const Uw = function(ww, Pw) {
              var Uw;
              return null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.results.find((ww => ww.requestId === Pw))) && void 0 !== Uw ? Uw : null
            }(ww, Pw);
            null !== Uw && pw(Uw)
          })),
          Lw = setTimeout((() => {
            pw(null)
          }), jw);
        uw.gameBridge.send("lobbyManage", {
          ...ww,
          requestId: Pw
        })
      }))
    }
    const Lw = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Kw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow;
        this.onChange = ww, this.sendAction = Pw, this.pending = new Map, this.statuses = new Map
      }
      send(ww, Pw, Uw) {
        var Fw;
        return this.statuses.delete(Pw), this.pending.set(Pw, (null !== (Fw = this.pending.get(Pw)) && void 0 !== Fw ? Fw : 0) + 1), this.sendAction(ww).then((ww => {
          var Fw;
          const Dw = null !== ww && void 0 !== ww ? ww : {
              requestId: -1,
              ok: !1,
              message: Lw
            },
            uw = (null !== (Fw = this.pending.get(Pw)) && void 0 !== Fw ? Fw : 1) - 1;
          uw > 0 ? this.pending.set(Pw, uw) : this.pending.delete(Pw);
          const jw = !Dw.ok || Dw.message.length > 0 ? Dw.message : null === Uw ? null : [Uw];
          return null !== jw && this.statuses.set(Pw, {
            ok: Dw.ok,
            text: jw,
            until: Date.now() + 4e3
          }), this.onChange(), Dw
        }))
      }
      show(ww, Pw) {
        this.statuses.set(ww, {
          ...Pw,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ww) {
        for (const [Pw, Uw] of this.statuses) Uw.until <= ww && this.statuses.delete(Pw)
      }
      nextDeadline() {
        let ww = null;
        for (const Uw of this.statuses.values()) {
          var Pw;
          ww = Math.min(null !== (Pw = ww) && void 0 !== Pw ? Pw : 1 / 0, Uw.until)
        }
        return ww
      }
      statusOf(ww, Pw) {
        const Uw = this.statuses.get(ww);
        return !Uw || Uw.until <= Pw ? null : {
          ok: Uw.ok,
          text: Uw.text
        }
      }
      isPending(ww) {
        return this.pending.has(ww)
      }
    }
  },
  41836: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      c: () => tw,
      g: () => Kw,
      h: () => Lw,
      j: () => jw,
      n: () => Fw,
      p: () => uw
    });
    const Fw = 2;

    function Dw(ww, Pw, Uw) {
      const Fw = ww.filter((ww => ww.name !== Pw)),
        Dw = Fw.filter((ww => "none" === ww.role)).sort(((ww, Pw) => Pw.at - ww.at)),
        uw = Fw.filter((ww => "none" !== ww.role)).sort(((ww, Pw) => Uw.indexOf(ww.role) - Uw.indexOf(Pw.role) || Pw.at - ww.at));
      return [...ww.some((ww => ww.name === Pw)) && null !== Pw ? [Pw] : [], ...[...Dw, ...uw].map((ww => ww.name))]
    }

    function uw(ww, Pw) {
      const Uw = ww.banned.map((ww => ww.name)),
        Fw = new Set(Uw);
      return {
        here: Dw(ww.here, Pw, ww.roles.map((ww => ww.role))),
        away: ww.away.filter((ww => !Fw.has(ww.name))).map((ww => ww.name)),
        banned: Uw
      }
    }

    function jw(ww, Pw, Uw) {
      const Fw = new Set([...ww.here, ...ww.away, ...ww.banned]),
        Dw = uw(Pw, Uw),
        jw = Pw => {
          const Uw = Dw[Pw].filter((ww => !Fw.has(ww)));
          for (const ww of Uw) Fw.add(ww);
          return [...ww[Pw], ...Uw]
        };
      return {
        here: jw("here"),
        away: jw("away"),
        banned: jw("banned")
      }
    }

    function pw(ww, Pw) {
      const Uw = ww.here.find((ww => ww.name === Pw));
      if (Uw) return {
        section: "here",
        player: Uw
      };
      const Fw = ww.banned.find((ww => ww.name === Pw));
      if (Fw) return {
        section: "banned",
        bannedAt: Fw.at
      };
      const Dw = ww.away.find((ww => ww.name === Pw));
      return Dw ? {
        section: "away",
        player: Dw
      } : {
        section: "gone"
      }
    }
    const ow = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Lw(ww) {
      const Pw = ww.can.roles.filter((Pw => "none" !== Pw || "none" !== ww.role));
      return Pw.some((Pw => Pw !== ww.role)) ? Pw : []
    }

    function Kw(ww, Pw) {
      if ("banned" === ww.section) return {
        ...ow,
        unban: !0
      };
      if ("gone" === ww.section) return ow;
      const {
        player: Uw
      } = ww, Fw = "here" === ww.section, Dw = Lw(Uw), uw = Fw && Pw && null !== Uw.gamemode && Uw.can.gamemode;
      return {
        gamemode: uw,
        roles: Dw,
        fixedRole: 0 !== Dw.length || "none" === Uw.role && !uw ? null : Uw.role,
        kick: Fw && Uw.can.kick,
        ban: Uw.can.ban,
        unban: !1
      }
    }

    function tw(ww, Pw) {
      return ww.here.filter((ww => ww.name !== Pw && "none" === ww.role && ww.can.kick)).length
    }
  },
  7910: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1428);

    function pw(ww) {
      let {
        columns: Pw,
        rows: Uw,
        getRowKey: Dw,
        renderRow: pw,
        className: ow
      } = ww;
      return (0, jw.jsxs)("table", {
        className: uw()("Table", ow),
        children: [(0, jw.jsx)("thead", {
          children: (0, jw.jsx)("tr", {
            children: Pw.map((ww => (0, jw.jsx)("th", {
              children: ww.header
            }, ww.key)))
          })
        }), (0, jw.jsx)("tbody", {
          children: Uw.map(((ww, Pw) => (0, jw.jsx)(Fw.Fragment, {
            children: pw(ww, Pw)
          }, Dw(ww))))
        })]
      })
    }
  },
  42349: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(4325);

    function uw() {
      const ww = (0, Dw.n)("lobbyLeaderboardInfo");
      return (0, Fw.useMemo)((() => function(ww) {
        if (null === ww) return null;
        const Pw = Object.entries(ww),
          Uw = Pw.filter((ww => {
            let [, Pw] = ww;
            return void 0 !== Pw
          }));
        if (Uw.length === Pw.length) return ww;
        const Fw = Object.fromEntries(Uw),
          Dw = Object.keys(ww).filter((ww => !Object.hasOwn(Fw, ww)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Dw.join(", ")}`), Fw
      }(ww)), [ww])
    }
  },
  45719: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      LegacyLobbyLeaderboard: () => Hw
    });
    var Fw = Uw(76),
      Dw = Uw(42349),
      uw = Uw(2581),
      jw = Uw(769),
      pw = Uw(25),
      ow = Uw(1390),
      Lw = Uw.n(ow),
      Kw = Uw(41822),
      tw = Uw(4957),
      ew = Uw(5488),
      Qw = Uw(4978),
      hw = Uw(4964),
      Ew = Uw(6545),
      Zw = Uw(41824),
      gw = Uw(18),
      Ww = Uw(2687),
      nw = Uw(4290),
      sw = Uw(448),
      aw = Uw(7910),
      Aw = Uw(2683),
      lw = Uw(127),
      dw = Uw(1428);
    const Hw = (0, Fw.memo)((function() {
      const ww = (0, Dw.b)(),
        Pw = (0, Aw.i)("players"),
        Uw = (0, Aw.i)("lobbyLeaderboardRows"),
        pw = (0, Aw.i)("hiddenPlayerNames"),
        ow = (0, Fw.useRef)(null),
        [Lw, Kw] = (0, Fw.useReducer)((ww => ww + 1), 0);
      return (0, Fw.useEffect)((() => (0, Ww.c)((() => {
        Kw()
      }))), []), (0, dw.jsx)("div", {
        className: "LegacyLobbyLeaderboardContainer Menu",
        children: (0, dw.jsx)("div", {
          className: "MenuBody",
          children: function() {
            if (!ww) return (0, dw.jsx)(dw.Fragment, {});
            const Fw = [...Pw.ids],
              Dw = {},
              Lw = {};
            for (const ww of Fw) {
              var Kw, tw;
              Dw[ww] = null === (Kw = Uw[ww]) || void 0 === Kw ? void 0 : Kw.colour;
              const Pw = null === (tw = Uw[ww]) || void 0 === tw ? void 0 : tw.values;
              Pw && (Lw[ww] = {
                ...Pw
              })
            }
            const Qw = Object.keys(ww);
            Qw.sort(((Pw, Uw) => ww[Pw].sortPriority - ww[Uw].sortPriority)), Fw.sort(((Pw, Uw) => {
              if (!Lw[Pw] || !Lw[Uw]) return 0;
              for (const Fw of Qw) {
                const Dw = Lw[Pw][Fw],
                  uw = Lw[Uw][Fw];
                let jw = 0;
                if ("string" == typeof Dw && "string" == typeof uw ? jw = Dw.localeCompare(uw) : "number" == typeof Dw && "number" == typeof uw ? jw = Dw - uw : "number" == typeof Dw && "string" == typeof uw ? jw = 1 : "string" == typeof Dw && "number" == typeof uw && (jw = -1), jw) return jw * ("ascending" === ww[Fw].sortOrder ? 1 : -1)
              }
              return 0
            }));
            for (const ww of Fw) {
              var hw, Ew, Zw;
              const {
                name: Fw,
                ranks: Dw,
                cosmetics: uw
              } = Pw.byId[ww], pw = [], ow = null !== (hw = null === (Ew = Uw[ww]) || void 0 === Ew || null === (Zw = Ew.tags) || void 0 === Zw ? void 0 : Zw.flatMap((ww => 0 === ww.length ? ww : [...ww, String.fromCharCode(8198)]))) && void 0 !== hw ? hw : [];
              pw.push(...ow), pw.push(...(0, sw.v)(Dw, Fw, (null === uw || void 0 === uw ? void 0 : uw.nameColour) === jw.d || null === uw || void 0 === uw ? void 0 : uw.nameColour)), Lw[ww] ??= {}, Lw[ww].name = pw
            }

            function gw(ww, Uw) {
              if (Lw[ww] && void 0 !== Lw[ww][Uw]) {
                if ("name" === Uw) {
                  const {
                    name: Fw,
                    cosmetics: Dw
                  } = Pw.byId[ww];
                  return (0, dw.jsxs)("div", {
                    className: "PlayerPfpAndName",
                    children: [Dw && (0, dw.jsx)(nw.d, {
                      cosmetics: Dw
                    }), " ", (0, dw.jsx)(uw.d, {
                      text: Lw[ww][Uw],
                      friendBadgeFor: (0, Ww.g)(Fw, pw) ? Fw : void 0
                    })]
                  })
                }
                return (0, dw.jsx)(uw.d, {
                  text: Lw[ww][Uw]
                })
              }
              return ""
            }
            const Aw = Object.keys(ww).filter((Pw => !0 !== ww[Pw].hidden)).map((Pw => {
              var Uw;
              return {
                key: Pw,
                header: (0, dw.jsx)("div", {
                  className: "LobbyLeaderboardHeaderText",
                  children: (0, dw.jsx)(uw.d, {
                    text: null !== (Uw = ww[Pw].displayName) && void 0 !== Uw ? Uw : ""
                  })
                })
              }
            }));
            return (0, dw.jsx)("div", {
              ref: ow,
              className: "LegacyLobbyLeaderboard",
              children: (0, dw.jsx)(aw.e, {
                columns: Aw,
                rows: Fw,
                getRowKey: ww => ww,
                renderRow: Uw => {
                  const Fw = Uw !== Pw.localId;
                  return (0, dw.jsx)(qw, {
                    playerId: Uw,
                    playerName: Pw.byId[Uw].name,
                    isOtherPlayer: Fw,
                    opensProfileCard: (0, ew.m)(Fw, Pw.byId[Uw].name, pw),
                    lobbyLeaderboardInfo: ww,
                    getPlayerValue: gw,
                    playerColors: Dw
                  })
                }
              })
            })
          }()
        })
      })
    }));

    function qw(ww) {
      let {
        playerId: Pw,
        playerName: Uw,
        isOtherPlayer: Dw,
        opensProfileCard: uw,
        lobbyLeaderboardInfo: jw,
        getPlayerValue: ow,
        playerColors: Ww
      } = ww;
      const nw = (0, Fw.useRef)(null);
      (0, Fw.useEffect)((() => () => {
        tw.c.closeIfOwner(nw)
      }), []);
      const sw = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            pw.l.Kt("OpenReportMenu", {
              playerEId: Pw,
              playerName: Uw,
              Uj: null,
              serverChatMsgId: null
            })
          }
        },
        aw = () => ({
          ...(0, ew.j)(Pw, Uw),
          showLocation: !1,
          status: null,
          extraActions: [sw],
          moderationActions: null === Uw ? [] : (0, Zw.c)(Uw),
          friendRequestSource: "leaderboard"
        });
      return (0, dw.jsxs)("tr", {
        ref: nw,
        "data-pad-focusable": uw || void 0,
        [tw.e]: uw || void 0,
        onClick: uw ? () => {
          var ww;
          tw.c.toggle(nw, {
            ...aw(),
            anchor: null !== (ww = nw.current.querySelector(".PlayerPfpAndName")) && void 0 !== ww ? ww : nw.current
          })
        } : void 0,
        onContextMenu: uw ? ww => {
          (0, Qw.d)(nw, ww, aw(), gw.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: uw ? ww => {
          (0, hw.e)(ww, (() => (0, ew.j)(Pw, Uw).playerSocialPreview))
        } : void 0,
        children: [Object.keys(jw).map((ww => !0 === jw[ww].hidden ? null : (0, dw.jsxs)("td", {
          className: Lw()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardValueHighlighted: !Dw
          }),
          children: [(0, dw.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: ow(Pw, ww)
          }), (0, dw.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: {
              backgroundColor: Ww[Pw]
            }
          })]
        }, ww))), Dw && !uw && (0, dw.jsx)(Kw.e, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: nw,
          options: [{
            icon: sw.icon,
            text: sw.text,
            onPointerDown: sw.onClick
          }, ...null === Uw || lw.featureFlags.useSocialFeatures ? [] : (0, Ew.c)(null, Uw)]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);