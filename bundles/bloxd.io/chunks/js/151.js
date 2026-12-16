export const id = 151;
export const ids = [151];
export const modules = {
  42286: (II, JI, iI) => {
    iI.d(JI, {
      d: () => XI
    });
    var pI = iI(1639),
      rI = iI(66),
      mI = iI(88),
      EI = iI(1566),
      gI = iI(1427),
      wI = iI.n(gI),
      MI = iI(2421),
      uI = iI(1908),
      xI = iI(1653),
      kI = iI(2048),
      eI = iI(2327),
      PI = iI(2046),
      DI = iI(1453);
    const LI = 14;

    function XI(II) {
      let {
        className: JI,
        triggerElementRef: iI,
        options: gI
      } = II;
      const {
        t: XI
      } = (0, EI.D)(), [HI, qI] = (0, rI.useState)(!1), [hI, ZI] = (0, rI.useState)({
        x: 0,
        y: 0
      }), KI = (0, rI.useRef)(null);
      (0, rI.useEffect)((() => {
        let II = null;
        const JI = JI => {
            II = {
              x: JI.clientX,
              y: JI.clientY
            }
          },
          pI = JI => {
            if (null === II || !(0, PI.d)(II, JI)) return;
            II = null;
            const iI = LI * (0, MI.getRemInPx)();
            ZI({
              x: Math.min(JI.clientX, window.innerWidth - iI - 5),
              y: JI.clientY
            }), qI((II => !II))
          },
          rI = II => {
            var JI;
            null !== (JI = KI.current) && void 0 !== JI && JI.contains(II.relatedTarget) || qI(!1)
          },
          mI = iI.current;
        return mI.addEventListener("pointerdown", JI), mI.addEventListener("pointerup", pI), mI.addEventListener("mouseleave", rI), () => {
          mI.removeEventListener("pointerdown", JI), mI.removeEventListener("pointerup", pI), mI.removeEventListener("mouseleave", rI)
        }
      }), [iI]), (0, rI.useEffect)((() => {
        if (HI) return (0, eI.b)("pointerdown", (II => {
          !KI.current || KI.current.contains(II.target) || iI.current.contains(II.target) || qI(!1)
        }))
      }), [HI, iI]), (0, rI.useLayoutEffect)((() => {
        if (!HI || !KI.current) return;
        const II = KI.current.getBoundingClientRect().height,
          JI = Math.max(5, window.innerHeight - II - 5);
        hI.y > JI && ZI({
          x: hI.x,
          y: JI
        })
      }), [HI, hI]), (0, xI.m)("popup", KI, (() => {
        qI(!1)
      }), HI);
      const yI = gI.filter((II => !1 !== II.show));
      return HI && 0 !== yI.length ? (0, mI.createPortal)((0, DI.jsx)(pI.d, {
        level: 3,
        surface: "raised",
        ref: KI,
        className: wI()("FloatingActions", {
          [JI]: JI
        }),
        style: {
          width: `${LI}rem`,
          top: hI.y,
          left: hI.x
        },
        children: yI.map((II => {
          let {
            icon: JI,
            text: iI,
            onPointerDown: pI,
            analyticsClick: rI
          } = II;
          return (0, DI.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: II => {
              void 0 !== rI && (0, kI.reportAnalyticsClick)(rI), pI(II), qI(!1), II.stopPropagation()
            },
            children: [(0, DI.jsx)(uI.d, {
              name: JI
            }), (0, DI.jsx)("div", {
              children: XI(iI)
            })]
          }, iI)
        }))
      }), function() {
        var II;
        return null !== (II = document.querySelector(".WholeAppWrapperInner")) && void 0 !== II ? II : document.body
      }()) : null
    }
  },
  42293: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI
    });
    var pI = iI(2706),
      rI = iI(4398),
      mI = iI(42299),
      EI = iI(42305);
    const gI = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function wI(II, JI) {
      return async () => function(II, JI, iI) {
        return null === JI ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : JI.ok ? {
          message: {
            key: gI[II.type]
          },
          next: iI
        } : {
          message: {
            fromServer: JI.message
          },
          next: null
        }
      }(II, await (0, mI.d)(II), JI())
    }

    function MI(II) {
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
        run: wI({
          type: "ban",
          name: II
        }, (() => function(II) {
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
            run: wI({
              type: "unban",
              name: II
            }, (() => null))
          }
        }(II)))
      }
    }

    function uI(II, JI) {
      if (null === II) return [];
      const iI = [],
        pI = function(II, JI) {
          var iI, pI;
          return null !== (iI = null !== (pI = II.here.find((II => II.name === JI))) && void 0 !== pI ? pI : II.away.find((II => II.name === JI))) && void 0 !== iI ? iI : null
        }(II, JI);
      var mI, gI;
      null !== pI && void 0 !== pI && pI.can.kick && iI.push((mI = JI, gI = pI.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: wI({
          type: "kick",
          name: mI
        }, (() => gI ? MI(mI) : null))
      })), null !== pI && void 0 !== pI && pI.can.ban && iI.push(MI(JI));
      const uI = null !== pI && (0, EI.j)(pI).length > 0;
      let xI = "lobbyManageEntry:manageLobby";
      return uI && (xI = "none" === pI.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), iI.push({
        kind: "leave",
        icon: "users-gear",
        text: xI,
        destructive: !1,
        onClick: () => {
          (0, rI.e)({
            page: "players",
            focusName: JI,
            source: uI ? "profile_card_role" : "profile_card"
          })
        }
      }), iI
    }

    function xI(II) {
      var JI;
      return uI(null !== (JI = pI.d.get("lobbyManage")) && void 0 !== JI ? JI : null, II)
    }
  },
  42299: (II, JI, iI) => {
    iI.d(JI, {
      b: () => uI,
      d: () => wI
    });
    var pI = iI(2048),
      rI = iI(2706),
      mI = iI(2679);
    const EI = 1e4;
    let gI = 0;

    function wI(II) {
      const JI = ++gI;
      return new Promise((iI => {
        const gI = JI => {
            wI(), clearTimeout(MI), !1 === (null === JI || void 0 === JI ? void 0 : JI.ok) && (0, pI.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: II.type
            }), iI(JI)
          },
          wI = rI.d.subscribe("lobbyManage", (II => {
            const iI = function(II, JI) {
              var iI;
              return null !== (iI = null === II || void 0 === II ? void 0 : II.results.find((II => II.requestId === JI))) && void 0 !== iI ? iI : null
            }(II, JI);
            null !== iI && gI(iI)
          })),
          MI = setTimeout((() => {
            gI(null)
          }), EI);
        mI.gameBridge.send("lobbyManage", {
          ...II,
          requestId: JI
        })
      }))
    }
    const MI = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class uI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wI;
        this.onChange = II, this.sendAction = JI, this.pending = new Map, this.statuses = new Map
      }
      send(II, JI, iI) {
        var pI;
        return this.statuses.delete(JI), this.pending.set(JI, (null !== (pI = this.pending.get(JI)) && void 0 !== pI ? pI : 0) + 1), this.sendAction(II).then((II => {
          var pI;
          const rI = null !== II && void 0 !== II ? II : {
              requestId: -1,
              ok: !1,
              message: MI
            },
            mI = (null !== (pI = this.pending.get(JI)) && void 0 !== pI ? pI : 1) - 1;
          mI > 0 ? this.pending.set(JI, mI) : this.pending.delete(JI);
          const EI = !rI.ok || rI.message.length > 0 ? rI.message : null === iI ? null : [iI];
          return null !== EI && this.statuses.set(JI, {
            ok: rI.ok,
            text: EI,
            until: Date.now() + 4e3
          }), this.onChange(), rI
        }))
      }
      show(II, JI) {
        this.statuses.set(II, {
          ...JI,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(II) {
        for (const [JI, iI] of this.statuses) iI.until <= II && this.statuses.delete(JI)
      }
      nextDeadline() {
        let II = null;
        for (const iI of this.statuses.values()) {
          var JI;
          II = Math.min(null !== (JI = II) && void 0 !== JI ? JI : 1 / 0, iI.until)
        }
        return II
      }
      statusOf(II, JI) {
        const iI = this.statuses.get(II);
        return !iI || iI.until <= JI ? null : {
          ok: iI.ok,
          text: iI.text
        }
      }
      isPending(II) {
        return this.pending.has(II)
      }
    }
  },
  42305: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      d: () => xI,
      g: () => uI,
      j: () => MI,
      m: () => EI,
      q: () => pI,
      s: () => mI
    });
    const pI = 2;

    function rI(II, JI, iI) {
      const pI = II.filter((II => II.name !== JI)),
        rI = pI.filter((II => "none" === II.role)).sort(((II, JI) => JI.at - II.at)),
        mI = pI.filter((II => "none" !== II.role)).sort(((II, JI) => iI.indexOf(II.role) - iI.indexOf(JI.role) || JI.at - II.at));
      return [...II.some((II => II.name === JI)) && null !== JI ? [JI] : [], ...[...rI, ...mI].map((II => II.name))]
    }

    function mI(II, JI) {
      const iI = II.banned.map((II => II.name)),
        pI = new Set(iI);
      return {
        here: rI(II.here, JI, II.roles.map((II => II.role))),
        away: II.away.filter((II => !pI.has(II.name))).map((II => II.name)),
        banned: iI
      }
    }

    function EI(II, JI, iI) {
      const pI = new Set([...II.here, ...II.away, ...II.banned]),
        rI = mI(JI, iI),
        EI = JI => {
          const iI = rI[JI].filter((II => !pI.has(II)));
          for (const II of iI) pI.add(II);
          return [...II[JI], ...iI]
        };
      return {
        here: EI("here"),
        away: EI("away"),
        banned: EI("banned")
      }
    }

    function gI(II, JI) {
      const iI = II.here.find((II => II.name === JI));
      if (iI) return {
        section: "here",
        player: iI
      };
      const pI = II.banned.find((II => II.name === JI));
      if (pI) return {
        section: "banned",
        bannedAt: pI.at
      };
      const rI = II.away.find((II => II.name === JI));
      return rI ? {
        section: "away",
        player: rI
      } : {
        section: "gone"
      }
    }
    const wI = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function MI(II) {
      const JI = II.can.roles.filter((JI => "none" !== JI || "none" !== II.role));
      return JI.some((JI => JI !== II.role)) ? JI : []
    }

    function uI(II, JI) {
      if ("banned" === II.section) return {
        ...wI,
        unban: !0
      };
      if ("gone" === II.section) return wI;
      const {
        player: iI
      } = II, pI = "here" === II.section, rI = MI(iI), mI = pI && JI && null !== iI.gamemode && iI.can.gamemode;
      return {
        gamemode: mI,
        roles: rI,
        fixedRole: 0 !== rI.length || "none" === iI.role && !mI ? null : iI.role,
        kick: pI && iI.can.kick,
        ban: iI.can.ban,
        unban: !1
      }
    }

    function xI(II, JI) {
      return II.here.filter((II => II.name !== JI && "none" === II.role && II.can.kick)).length
    }
  },
  7976: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1453);

    function gI(II) {
      let {
        columns: JI,
        rows: iI,
        getRowKey: rI,
        renderRow: gI,
        className: wI
      } = II;
      return (0, EI.jsxs)("table", {
        className: mI()("Table", wI),
        children: [(0, EI.jsx)("thead", {
          children: (0, EI.jsx)("tr", {
            children: JI.map((II => (0, EI.jsx)("th", {
              children: II.header
            }, II.key)))
          })
        }), (0, EI.jsx)("tbody", {
          children: iI.map(((II, JI) => (0, EI.jsx)(pI.Fragment, {
            children: gI(II, JI)
          }, rI(II))))
        })]
      })
    }
  },
  42792: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI
    });
    var pI = iI(66),
      rI = iI(4376);

    function mI() {
      const II = (0, rI.m)("lobbyLeaderboardInfo");
      return (0, pI.useMemo)((() => function(II) {
        if (null === II) return null;
        const JI = Object.entries(II),
          iI = JI.filter((II => {
            let [, JI] = II;
            return void 0 !== JI
          }));
        if (iI.length === JI.length) return II;
        const pI = Object.fromEntries(iI),
          rI = Object.keys(II).filter((II => !Object.hasOwn(pI, II)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${rI.join(", ")}`), pI
      }(II)), [II])
    }
  },
  46269: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      LegacyLobbyLeaderboard: () => nI
    });
    var pI = iI(66),
      rI = iI(42792),
      mI = iI(2640),
      EI = iI(756),
      gI = iI(19),
      wI = iI(1427),
      MI = iI.n(wI),
      uI = iI(42286),
      xI = iI(5038),
      kI = iI(5608),
      eI = iI(5060),
      PI = iI(5046),
      DI = iI(6662),
      LI = iI(42293),
      XI = iI(12),
      HI = iI(2740),
      qI = iI(4325),
      hI = iI(441),
      ZI = iI(7976),
      KI = iI(2734),
      yI = iI(114),
      cI = iI(1453);
    const nI = (0, pI.memo)((function() {
      const II = (0, rI.d)(),
        JI = (0, KI.n)("players"),
        iI = (0, KI.n)("lobbyLeaderboardRows"),
        gI = (0, KI.n)("hiddenPlayerNames"),
        wI = (0, pI.useRef)(null),
        [MI, uI] = (0, pI.useReducer)((II => II + 1), 0);
      return (0, pI.useEffect)((() => (0, HI.c)((() => {
        uI()
      }))), []), (0, cI.jsx)("div", {
        className: "LegacyLobbyLeaderboardContainer Menu",
        children: (0, cI.jsx)("div", {
          className: "MenuBody",
          children: function() {
            if (!II) return (0, cI.jsx)(cI.Fragment, {});
            const pI = [...JI.ids],
              rI = {},
              MI = {};
            for (const II of pI) {
              var uI, xI;
              rI[II] = null === (uI = iI[II]) || void 0 === uI ? void 0 : uI.colour;
              const JI = null === (xI = iI[II]) || void 0 === xI ? void 0 : xI.values;
              JI && (MI[II] = {
                ...JI
              })
            }
            const eI = Object.keys(II);
            eI.sort(((JI, iI) => II[JI].sortPriority - II[iI].sortPriority)), pI.sort(((JI, iI) => {
              if (!MI[JI] || !MI[iI]) return 0;
              for (const pI of eI) {
                const rI = MI[JI][pI],
                  mI = MI[iI][pI];
                let EI = 0;
                if ("string" == typeof rI && "string" == typeof mI ? EI = rI.localeCompare(mI) : "number" == typeof rI && "number" == typeof mI ? EI = rI - mI : "number" == typeof rI && "string" == typeof mI ? EI = 1 : "string" == typeof rI && "number" == typeof mI && (EI = -1), EI) return EI * ("ascending" === II[pI].sortOrder ? 1 : -1)
              }
              return 0
            }));
            for (const II of pI) {
              var PI, DI, LI;
              const {
                name: pI,
                ranks: rI,
                cosmetics: mI
              } = JI.byId[II], gI = [], wI = null !== (PI = null === (DI = iI[II]) || void 0 === DI || null === (LI = DI.tags) || void 0 === LI ? void 0 : LI.flatMap((II => 0 === II.length ? II : [...II, String.fromCharCode(8198)]))) && void 0 !== PI ? PI : [];
              gI.push(...wI), gI.push(...(0, hI.n)(rI, pI, (null === mI || void 0 === mI ? void 0 : mI.nameColour) === EI.e || null === mI || void 0 === mI ? void 0 : mI.nameColour)), MI[II] ??= {}, MI[II].name = gI
            }

            function XI(II, iI) {
              if (MI[II] && void 0 !== MI[II][iI]) {
                if ("name" === iI) {
                  const {
                    name: pI,
                    cosmetics: rI
                  } = JI.byId[II];
                  return (0, cI.jsxs)("div", {
                    className: "PlayerPfpAndName",
                    children: [rI && (0, cI.jsx)(qI.b, {
                      cosmetics: rI
                    }), " ", (0, cI.jsx)(mI.c, {
                      text: MI[II][iI],
                      friendBadgeFor: (0, HI.f)(pI, gI) ? pI : void 0
                    })]
                  })
                }
                return (0, cI.jsx)(mI.c, {
                  text: MI[II][iI]
                })
              }
              return ""
            }
            const KI = Object.keys(II).filter((JI => !0 !== II[JI].hidden)).map((JI => {
              var iI;
              return {
                key: JI,
                header: (0, cI.jsx)("div", {
                  className: "LobbyLeaderboardHeaderText",
                  children: (0, cI.jsx)(mI.c, {
                    text: null !== (iI = II[JI].displayName) && void 0 !== iI ? iI : ""
                  })
                })
              }
            }));
            return (0, cI.jsx)("div", {
              ref: wI,
              className: "LegacyLobbyLeaderboard",
              children: (0, cI.jsx)(ZI.d, {
                columns: KI,
                rows: pI,
                getRowKey: II => II,
                renderRow: iI => {
                  const pI = iI !== JI.localId;
                  return (0, cI.jsx)(CI, {
                    playerId: iI,
                    playerName: JI.byId[iI].name,
                    isOtherPlayer: pI,
                    opensProfileCard: (0, kI.l)(pI, JI.byId[iI].name, gI),
                    lobbyLeaderboardInfo: II,
                    getPlayerValue: XI,
                    playerColors: rI
                  })
                }
              })
            })
          }()
        })
      })
    }));

    function CI(II) {
      let {
        playerId: JI,
        playerName: iI,
        isOtherPlayer: rI,
        opensProfileCard: mI,
        lobbyLeaderboardInfo: EI,
        getPlayerValue: wI,
        playerColors: HI
      } = II;
      const qI = (0, pI.useRef)(null);
      (0, pI.useEffect)((() => () => {
        xI.b.closeIfOwner(qI)
      }), []);
      const hI = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            gI.p.Mx("OpenReportMenu", {
              playerEId: JI,
              playerName: iI,
              ME: null,
              serverChatMsgId: null
            })
          }
        },
        ZI = () => ({
          ...(0, kI.i)(JI, iI),
          showLocation: !1,
          status: null,
          extraActions: [hI],
          moderationActions: null === iI ? [] : (0, LI.c)(iI),
          friendRequestSource: "leaderboard"
        });
      return (0, cI.jsxs)("tr", {
        ref: qI,
        "data-pad-focusable": mI || void 0,
        [xI.f]: mI || void 0,
        onClick: mI ? () => {
          var II;
          xI.b.toggle(qI, {
            ...ZI(),
            anchor: null !== (II = qI.current.querySelector(".PlayerPfpAndName")) && void 0 !== II ? II : qI.current
          })
        } : void 0,
        onContextMenu: mI ? II => {
          (0, eI.f)(qI, II, ZI(), XI.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: mI ? II => {
          (0, PI.c)(II, (() => (0, kI.i)(JI, iI).playerSocialPreview))
        } : void 0,
        children: [Object.keys(EI).map((II => !0 === EI[II].hidden ? null : (0, cI.jsxs)("td", {
          className: MI()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardValueHighlighted: !rI
          }),
          children: [(0, cI.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: wI(JI, II)
          }), (0, cI.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: {
              backgroundColor: HI[JI]
            }
          })]
        }, II))), rI && !mI && (0, cI.jsx)(uI.d, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: qI,
          options: [{
            icon: hI.icon,
            text: hI.text,
            onPointerDown: hI.onClick
          }, ...null === iI || yI.featureFlags.useSocialFeatures ? [] : (0, DI.b)(null, iI)]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);