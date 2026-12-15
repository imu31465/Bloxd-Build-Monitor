export const id = 148;
export const ids = [148];
export const modules = {
  41935: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => GD
    });
    var kD = FD(1530),
      sD = FD(66),
      UD = FD(84),
      xD = FD(1447),
      dD = FD(1319),
      uD = FD.n(dD),
      pD = FD(2481),
      zD = FD(1788),
      jD = FD(1536),
      tD = FD(1902),
      eD = FD(2192),
      yD = FD(1896),
      hD = FD(1349);
    const rD = 14;

    function GD(DD) {
      let {
        className: JD,
        triggerElementRef: FD,
        options: dD
      } = DD;
      const {
        t: GD
      } = (0, xD.I)(), [BD, LD] = (0, sD.useState)(!1), [SD, fD] = (0, sD.useState)({
        x: 0,
        y: 0
      }), nD = (0, sD.useRef)(null);
      (0, sD.useEffect)((() => {
        let DD = null;
        const JD = JD => {
            DD = {
              x: JD.clientX,
              y: JD.clientY
            }
          },
          kD = JD => {
            if (null === DD || !(0, yD.e)(DD, JD)) return;
            DD = null;
            const FD = rD * (0, pD.getRemInPx)();
            fD({
              x: Math.min(JD.clientX, window.innerWidth - FD - 5),
              y: JD.clientY
            }), LD((DD => !DD))
          },
          sD = DD => {
            var JD;
            null !== (JD = nD.current) && void 0 !== JD && JD.contains(DD.relatedTarget) || LD(!1)
          },
          UD = FD.current;
        return UD.addEventListener("pointerdown", JD), UD.addEventListener("pointerup", kD), UD.addEventListener("mouseleave", sD), () => {
          UD.removeEventListener("pointerdown", JD), UD.removeEventListener("pointerup", kD), UD.removeEventListener("mouseleave", sD)
        }
      }), [FD]), (0, sD.useEffect)((() => {
        if (BD) return (0, eD.e)("pointerdown", (DD => {
          !nD.current || nD.current.contains(DD.target) || FD.current.contains(DD.target) || LD(!1)
        }))
      }), [BD, FD]), (0, sD.useLayoutEffect)((() => {
        if (!BD || !nD.current) return;
        const DD = nD.current.getBoundingClientRect().height,
          JD = Math.max(5, window.innerHeight - DD - 5);
        SD.y > JD && fD({
          x: SD.x,
          y: JD
        })
      }), [BD, SD]), (0, jD.o)("popup", nD, (() => {
        LD(!1)
      }), BD);
      const qD = dD.filter((DD => !1 !== DD.show));
      return BD && 0 !== qD.length ? (0, UD.createPortal)((0, hD.jsx)(kD.e, {
        level: 3,
        surface: "raised",
        ref: nD,
        className: uD()("FloatingActions", {
          [JD]: JD
        }),
        style: {
          width: `${rD}rem`,
          top: SD.y,
          left: SD.x
        },
        children: qD.map((DD => {
          let {
            icon: JD,
            text: FD,
            onPointerDown: kD,
            analyticsClick: sD
          } = DD;
          return (0, hD.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: DD => {
              void 0 !== sD && (0, tD.reportAnalyticsClick)(sD), kD(DD), LD(!1), DD.stopPropagation()
            },
            children: [(0, hD.jsx)(zD.e, {
              name: JD
            }), (0, hD.jsx)("div", {
              children: GD(FD)
            })]
          }, FD)
        }))
      }), function() {
        var DD;
        return null !== (DD = document.querySelector(".WholeAppWrapperInner")) && void 0 !== DD ? DD : document.body
      }()) : null
    }
  },
  41944: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => jD
    });
    var kD = FD(2742),
      sD = FD(4173),
      UD = FD(41951),
      xD = FD(41959);
    const dD = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function uD(DD, JD) {
      return async () => function(DD, JD, FD) {
        return null === JD ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : JD.ok ? {
          message: {
            key: dD[DD.type]
          },
          next: FD
        } : {
          message: {
            fromServer: JD.message
          },
          next: null
        }
      }(DD, await (0, UD.g)(DD), JD())
    }

    function pD(DD) {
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
        run: uD({
          type: "ban",
          name: DD
        }, (() => function(DD) {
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
            run: uD({
              type: "unban",
              name: DD
            }, (() => null))
          }
        }(DD)))
      }
    }

    function zD(DD, JD) {
      if (null === DD) return [];
      const FD = [],
        kD = function(DD, JD) {
          var FD, kD;
          return null !== (FD = null !== (kD = DD.here.find((DD => DD.name === JD))) && void 0 !== kD ? kD : DD.away.find((DD => DD.name === JD))) && void 0 !== FD ? FD : null
        }(DD, JD);
      var UD, dD;
      null !== kD && void 0 !== kD && kD.can.kick && FD.push((UD = JD, dD = kD.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: uD({
          type: "kick",
          name: UD
        }, (() => dD ? pD(UD) : null))
      })), null !== kD && void 0 !== kD && kD.can.ban && FD.push(pD(JD));
      const zD = null !== kD && (0, xD.k)(kD).length > 0;
      let jD = "lobbyManageEntry:manageLobby";
      return zD && (jD = "none" === kD.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), FD.push({
        kind: "leave",
        icon: "users-gear",
        text: jD,
        destructive: !1,
        onClick: () => {
          (0, sD.f)({
            page: "players",
            focusName: JD,
            source: zD ? "profile_card_role" : "profile_card"
          })
        }
      }), FD
    }

    function jD(DD) {
      var JD;
      return zD(null !== (JD = kD.e.get("lobbyManage")) && void 0 !== JD ? JD : null, DD)
    }
  },
  41951: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => zD,
      g: () => uD
    });
    var kD = FD(1902),
      sD = FD(2742),
      UD = FD(2711);
    const xD = 1e4;
    let dD = 0;

    function uD(DD) {
      const JD = ++dD;
      return new Promise((FD => {
        const dD = JD => {
            uD(), clearTimeout(pD), !1 === (null === JD || void 0 === JD ? void 0 : JD.ok) && (0, kD.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: DD.type
            }), FD(JD)
          },
          uD = sD.e.subscribe("lobbyManage", (DD => {
            const FD = function(DD, JD) {
              var FD;
              return null !== (FD = null === DD || void 0 === DD ? void 0 : DD.results.find((DD => DD.requestId === JD))) && void 0 !== FD ? FD : null
            }(DD, JD);
            null !== FD && dD(FD)
          })),
          pD = setTimeout((() => {
            dD(null)
          }), xD);
        UD.gameBridge.send("lobbyManage", {
          ...DD,
          requestId: JD
        })
      }))
    }
    const pD = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class zD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uD;
        this.onChange = DD, this.sendAction = JD, this.pending = new Map, this.statuses = new Map
      }
      send(DD, JD, FD) {
        var kD;
        return this.statuses.delete(JD), this.pending.set(JD, (null !== (kD = this.pending.get(JD)) && void 0 !== kD ? kD : 0) + 1), this.sendAction(DD).then((DD => {
          var kD;
          const sD = null !== DD && void 0 !== DD ? DD : {
              requestId: -1,
              ok: !1,
              message: pD
            },
            UD = (null !== (kD = this.pending.get(JD)) && void 0 !== kD ? kD : 1) - 1;
          UD > 0 ? this.pending.set(JD, UD) : this.pending.delete(JD);
          const xD = !sD.ok || sD.message.length > 0 ? sD.message : null === FD ? null : [FD];
          return null !== xD && this.statuses.set(JD, {
            ok: sD.ok,
            text: xD,
            until: Date.now() + 4e3
          }), this.onChange(), sD
        }))
      }
      show(DD, JD) {
        this.statuses.set(DD, {
          ...JD,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(DD) {
        for (const [JD, FD] of this.statuses) FD.until <= DD && this.statuses.delete(JD)
      }
      nextDeadline() {
        let DD = null;
        for (const FD of this.statuses.values()) {
          var JD;
          DD = Math.min(null !== (JD = DD) && void 0 !== JD ? JD : 1 / 0, FD.until)
        }
        return DD
      }
      statusOf(DD, JD) {
        const FD = this.statuses.get(DD);
        return !FD || FD.until <= JD ? null : {
          ok: FD.ok,
          text: FD.text
        }
      }
      isPending(DD) {
        return this.pending.has(DD)
      }
    }
  },
  41959: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      g: () => jD,
      h: () => zD,
      k: () => pD,
      n: () => xD,
      o: () => kD,
      r: () => UD
    });
    const kD = 2;

    function sD(DD, JD, FD) {
      const kD = DD.filter((DD => DD.name !== JD)),
        sD = kD.filter((DD => "none" === DD.role)).sort(((DD, JD) => JD.at - DD.at)),
        UD = kD.filter((DD => "none" !== DD.role)).sort(((DD, JD) => FD.indexOf(DD.role) - FD.indexOf(JD.role) || JD.at - DD.at));
      return [...DD.some((DD => DD.name === JD)) && null !== JD ? [JD] : [], ...[...sD, ...UD].map((DD => DD.name))]
    }

    function UD(DD, JD) {
      const FD = DD.banned.map((DD => DD.name)),
        kD = new Set(FD);
      return {
        here: sD(DD.here, JD, DD.roles.map((DD => DD.role))),
        away: DD.away.filter((DD => !kD.has(DD.name))).map((DD => DD.name)),
        banned: FD
      }
    }

    function xD(DD, JD, FD) {
      const kD = new Set([...DD.here, ...DD.away, ...DD.banned]),
        sD = UD(JD, FD),
        xD = JD => {
          const FD = sD[JD].filter((DD => !kD.has(DD)));
          for (const DD of FD) kD.add(DD);
          return [...DD[JD], ...FD]
        };
      return {
        here: xD("here"),
        away: xD("away"),
        banned: xD("banned")
      }
    }

    function dD(DD, JD) {
      const FD = DD.here.find((DD => DD.name === JD));
      if (FD) return {
        section: "here",
        player: FD
      };
      const kD = DD.banned.find((DD => DD.name === JD));
      if (kD) return {
        section: "banned",
        bannedAt: kD.at
      };
      const sD = DD.away.find((DD => DD.name === JD));
      return sD ? {
        section: "away",
        player: sD
      } : {
        section: "gone"
      }
    }
    const uD = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function pD(DD) {
      const JD = DD.can.roles.filter((JD => "none" !== JD || "none" !== DD.role));
      return JD.some((JD => JD !== DD.role)) ? JD : []
    }

    function zD(DD, JD) {
      if ("banned" === DD.section) return {
        ...uD,
        unban: !0
      };
      if ("gone" === DD.section) return uD;
      const {
        player: FD
      } = DD, kD = "here" === DD.section, sD = pD(FD), UD = kD && JD && null !== FD.gamemode && FD.can.gamemode;
      return {
        gamemode: UD,
        roles: sD,
        fixedRole: 0 !== sD.length || "none" === FD.role && !UD ? null : FD.role,
        kick: kD && FD.can.kick,
        ban: FD.can.ban,
        unban: !1
      }
    }

    function jD(DD, JD) {
      return DD.here.filter((DD => DD.name !== JD && "none" === DD.role && DD.can.kick)).length
    }
  },
  7663: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1349);

    function dD(DD) {
      let {
        columns: JD,
        rows: FD,
        getRowKey: sD,
        renderRow: dD,
        className: uD
      } = DD;
      return (0, xD.jsxs)("table", {
        className: UD()("Table", uD),
        children: [(0, xD.jsx)("thead", {
          children: (0, xD.jsx)("tr", {
            children: JD.map((DD => (0, xD.jsx)("th", {
              children: DD.header
            }, DD.key)))
          })
        }), (0, xD.jsx)("tbody", {
          children: FD.map(((DD, JD) => (0, xD.jsx)(kD.Fragment, {
            children: dD(DD, JD)
          }, sD(DD))))
        })]
      })
    }
  },
  42447: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD
    });
    var kD = FD(66),
      sD = FD(4150);

    function UD() {
      const DD = (0, sD.n)("lobbyLeaderboardInfo");
      return (0, kD.useMemo)((() => function(DD) {
        if (null === DD) return null;
        const JD = Object.entries(DD),
          FD = JD.filter((DD => {
            let [, JD] = DD;
            return void 0 !== JD
          }));
        if (FD.length === JD.length) return DD;
        const kD = Object.fromEntries(FD),
          sD = Object.keys(DD).filter((DD => !Object.hasOwn(kD, DD)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sD.join(", ")}`), kD
      }(DD)), [DD])
    }
  },
  45798: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      LegacyLobbyLeaderboard: () => cD
    });
    var kD = FD(66),
      sD = FD(42447),
      UD = FD(2677),
      xD = FD(702),
      dD = FD(22),
      uD = FD(1319),
      pD = FD.n(uD),
      zD = FD(41935),
      jD = FD(4731),
      tD = FD(5348),
      eD = FD(4754),
      yD = FD(4738),
      hD = FD(6373),
      rD = FD(41944),
      GD = FD(18),
      BD = FD(2779),
      LD = FD(4108),
      SD = FD(409),
      fD = FD(7663),
      nD = FD(2772),
      qD = FD(105),
      ID = FD(1349);
    const cD = (0, kD.memo)((function() {
      const DD = (0, sD.c)(),
        JD = (0, nD.l)("players"),
        FD = (0, nD.l)("lobbyLeaderboardRows"),
        dD = (0, nD.l)("hiddenPlayerNames"),
        uD = (0, kD.useRef)(null),
        [pD, zD] = (0, kD.useReducer)((DD => DD + 1), 0);
      return (0, kD.useEffect)((() => (0, BD.c)((() => {
        zD()
      }))), []), (0, ID.jsx)("div", {
        className: "LegacyLobbyLeaderboardContainer Menu",
        children: (0, ID.jsx)("div", {
          className: "MenuBody",
          children: function() {
            if (!DD) return (0, ID.jsx)(ID.Fragment, {});
            const kD = [...JD.ids],
              sD = {},
              pD = {};
            for (const DD of kD) {
              var zD, jD;
              sD[DD] = null === (zD = FD[DD]) || void 0 === zD ? void 0 : zD.colour;
              const JD = null === (jD = FD[DD]) || void 0 === jD ? void 0 : jD.values;
              JD && (pD[DD] = {
                ...JD
              })
            }
            const eD = Object.keys(DD);
            eD.sort(((JD, FD) => DD[JD].sortPriority - DD[FD].sortPriority)), kD.sort(((JD, FD) => {
              if (!pD[JD] || !pD[FD]) return 0;
              for (const kD of eD) {
                const sD = pD[JD][kD],
                  UD = pD[FD][kD];
                let xD = 0;
                if ("string" == typeof sD && "string" == typeof UD ? xD = sD.localeCompare(UD) : "number" == typeof sD && "number" == typeof UD ? xD = sD - UD : "number" == typeof sD && "string" == typeof UD ? xD = 1 : "string" == typeof sD && "number" == typeof UD && (xD = -1), xD) return xD * ("ascending" === DD[kD].sortOrder ? 1 : -1)
              }
              return 0
            }));
            for (const DD of kD) {
              var yD, hD, rD;
              const {
                name: kD,
                ranks: sD,
                cosmetics: UD
              } = JD.byId[DD], dD = [], uD = null !== (yD = null === (hD = FD[DD]) || void 0 === hD || null === (rD = hD.tags) || void 0 === rD ? void 0 : rD.flatMap((DD => 0 === DD.length ? DD : [...DD, String.fromCharCode(8198)]))) && void 0 !== yD ? yD : [];
              dD.push(...uD), dD.push(...(0, SD.s)(sD, kD, (null === UD || void 0 === UD ? void 0 : UD.nameColour) === xD.e || null === UD || void 0 === UD ? void 0 : UD.nameColour)), pD[DD] ??= {}, pD[DD].name = dD
            }

            function GD(DD, FD) {
              if (pD[DD] && void 0 !== pD[DD][FD]) {
                if ("name" === FD) {
                  const {
                    name: kD,
                    cosmetics: sD
                  } = JD.byId[DD];
                  return (0, ID.jsxs)("div", {
                    className: "PlayerPfpAndName",
                    children: [sD && (0, ID.jsx)(LD.b, {
                      cosmetics: sD
                    }), " ", (0, ID.jsx)(UD.d, {
                      text: pD[DD][FD],
                      friendBadgeFor: (0, BD.g)(kD, dD) ? kD : void 0
                    })]
                  })
                }
                return (0, ID.jsx)(UD.d, {
                  text: pD[DD][FD]
                })
              }
              return ""
            }
            const nD = Object.keys(DD).filter((JD => !0 !== DD[JD].hidden)).map((JD => {
              var FD;
              return {
                key: JD,
                header: (0, ID.jsx)("div", {
                  className: "LobbyLeaderboardHeaderText",
                  children: (0, ID.jsx)(UD.d, {
                    text: null !== (FD = DD[JD].displayName) && void 0 !== FD ? FD : ""
                  })
                })
              }
            }));
            return (0, ID.jsx)("div", {
              ref: uD,
              className: "LegacyLobbyLeaderboard",
              children: (0, ID.jsx)(fD.b, {
                columns: nD,
                rows: kD,
                getRowKey: DD => DD,
                renderRow: FD => {
                  const kD = FD !== JD.localId;
                  return (0, ID.jsx)(CD, {
                    playerId: FD,
                    playerName: JD.byId[FD].name,
                    isOtherPlayer: kD,
                    opensProfileCard: (0, tD.g)(kD, JD.byId[FD].name, dD),
                    lobbyLeaderboardInfo: DD,
                    getPlayerValue: GD,
                    playerColors: sD
                  })
                }
              })
            })
          }()
        })
      })
    }));

    function CD(DD) {
      let {
        playerId: JD,
        playerName: FD,
        isOtherPlayer: sD,
        opensProfileCard: UD,
        lobbyLeaderboardInfo: xD,
        getPlayerValue: uD,
        playerColors: BD
      } = DD;
      const LD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => () => {
        jD.c.closeIfOwner(LD)
      }), []);
      const SD = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            dD.h.zj("OpenReportMenu", {
              playerEId: JD,
              playerName: FD,
              au: null,
              serverChatMsgId: null
            })
          }
        },
        fD = () => ({
          ...(0, tD.f)(JD, FD),
          showLocation: !1,
          status: null,
          extraActions: [SD],
          moderationActions: null === FD ? [] : (0, rD.b)(FD),
          friendRequestSource: "leaderboard"
        });
      return (0, ID.jsxs)("tr", {
        ref: LD,
        "data-pad-focusable": UD || void 0,
        [jD.f]: UD || void 0,
        onClick: UD ? () => {
          var DD;
          jD.c.toggle(LD, {
            ...fD(),
            anchor: null !== (DD = LD.current.querySelector(".PlayerPfpAndName")) && void 0 !== DD ? DD : LD.current
          })
        } : void 0,
        onContextMenu: UD ? DD => {
          (0, eD.f)(LD, DD, fD(), GD.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: UD ? DD => {
          (0, yD.d)(DD, (() => (0, tD.f)(JD, FD).playerSocialPreview))
        } : void 0,
        children: [Object.keys(xD).map((DD => !0 === xD[DD].hidden ? null : (0, ID.jsxs)("td", {
          className: pD()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardValueHighlighted: !sD
          }),
          children: [(0, ID.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: uD(JD, DD)
          }), (0, ID.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: {
              backgroundColor: BD[JD]
            }
          })]
        }, DD))), sD && !UD && (0, ID.jsx)(zD.c, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: LD,
          options: [{
            icon: SD.icon,
            text: SD.text,
            onPointerDown: SD.onClick
          }, ...null === FD || qD.featureFlags.useSocialFeatures ? [] : (0, hD.b)(null, FD)]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);