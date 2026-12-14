export const id = 141;
export const ids = [141];
export const modules = {
  41535: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => KY
    });
    var lY = bY(1587),
      HY = bY(64),
      vY = bY(84),
      qY = bY(1517),
      BY = bY(1391),
      VY = bY.n(BY),
      yY = bY(2297),
      pY = bY(1813),
      ZY = bY(1598),
      fY = bY(1932),
      CY = bY(2193),
      oY = bY(1929),
      FY = bY(1418);
    const xY = 14;

    function KY(YY) {
      let {
        className: QY,
        triggerElementRef: bY,
        options: BY
      } = YY;
      const {
        t: KY
      } = (0, qY.B)(), [eY, DY] = (0, HY.useState)(!1), [GY, AY] = (0, HY.useState)({
        x: 0,
        y: 0
      }), LY = (0, HY.useRef)(null);
      (0, HY.useEffect)((() => {
        let YY = null;
        const QY = QY => {
            YY = {
              x: QY.clientX,
              y: QY.clientY
            }
          },
          lY = QY => {
            if (null === YY || !(0, oY.e)(YY, QY)) return;
            YY = null;
            const bY = xY * (0, yY.getRemInPx)();
            AY({
              x: Math.min(QY.clientX, window.innerWidth - bY - 5),
              y: QY.clientY
            }), DY((YY => !YY))
          },
          HY = YY => {
            var QY;
            null !== (QY = LY.current) && void 0 !== QY && QY.contains(YY.relatedTarget) || DY(!1)
          },
          vY = bY.current;
        return vY.addEventListener("pointerdown", QY), vY.addEventListener("pointerup", lY), vY.addEventListener("mouseleave", HY), () => {
          vY.removeEventListener("pointerdown", QY), vY.removeEventListener("pointerup", lY), vY.removeEventListener("mouseleave", HY)
        }
      }), [bY]), (0, HY.useEffect)((() => {
        if (eY) return (0, CY.b)("pointerdown", (YY => {
          !LY.current || LY.current.contains(YY.target) || bY.current.contains(YY.target) || DY(!1)
        }))
      }), [eY, bY]), (0, HY.useLayoutEffect)((() => {
        if (!eY || !LY.current) return;
        const YY = LY.current.getBoundingClientRect().height,
          QY = Math.max(5, window.innerHeight - YY - 5);
        GY.y > QY && AY({
          x: GY.x,
          y: QY
        })
      }), [eY, GY]), (0, ZY.s)("popup", LY, (() => {
        DY(!1)
      }), eY);
      const mY = BY.filter((YY => !1 !== YY.show));
      return eY && 0 !== mY.length ? (0, vY.createPortal)((0, FY.jsx)(lY.c, {
        level: 3,
        surface: "raised",
        ref: LY,
        className: VY()("FloatingActions", {
          [QY]: QY
        }),
        style: {
          width: `${xY}rem`,
          top: GY.y,
          left: GY.x
        },
        children: mY.map((YY => {
          let {
            icon: QY,
            text: bY,
            onPointerDown: lY,
            analyticsClick: HY
          } = YY;
          return (0, FY.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: YY => {
              void 0 !== HY && (0, fY.reportAnalyticsClick)(HY), lY(YY), DY(!1), YY.stopPropagation()
            },
            children: [(0, FY.jsx)(pY.e, {
              name: QY
            }), (0, FY.jsx)("div", {
              children: KY(bY)
            })]
          }, bY)
        }))
      }), function() {
        var YY;
        return null !== (YY = document.querySelector(".WholeAppWrapperInner")) && void 0 !== YY ? YY : document.body
      }()) : null
    }
  },
  41537: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => ZY
    });
    var lY = bY(2569),
      HY = bY(4186),
      vY = bY(41540),
      qY = bY(41543);
    const BY = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function VY(YY, QY) {
      return async () => function(YY, QY, bY) {
        return null === QY ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : QY.ok ? {
          message: {
            key: BY[YY.type]
          },
          next: bY
        } : {
          message: {
            fromServer: QY.message
          },
          next: null
        }
      }(YY, await (0, vY.g)(YY), QY())
    }

    function yY(YY) {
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
        run: VY({
          type: "ban",
          name: YY
        }, (() => function(YY) {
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
            run: VY({
              type: "unban",
              name: YY
            }, (() => null))
          }
        }(YY)))
      }
    }

    function pY(YY, QY) {
      if (null === YY) return [];
      const bY = [],
        lY = function(YY, QY) {
          var bY, lY;
          return null !== (bY = null !== (lY = YY.here.find((YY => YY.name === QY))) && void 0 !== lY ? lY : YY.away.find((YY => YY.name === QY))) && void 0 !== bY ? bY : null
        }(YY, QY);
      var vY, BY;
      null !== lY && void 0 !== lY && lY.can.kick && bY.push((vY = QY, BY = lY.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: VY({
          type: "kick",
          name: vY
        }, (() => BY ? yY(vY) : null))
      })), null !== lY && void 0 !== lY && lY.can.ban && bY.push(yY(QY));
      const pY = null !== lY && (0, qY.l)(lY).length > 0;
      let ZY = "lobbyManageEntry:manageLobby";
      return pY && (ZY = "none" === lY.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), bY.push({
        kind: "leave",
        icon: "users-gear",
        text: ZY,
        destructive: !1,
        onClick: () => {
          (0, HY.g)({
            page: "players",
            focusName: QY,
            source: pY ? "profile_card_role" : "profile_card"
          })
        }
      }), bY
    }

    function ZY(YY) {
      var QY;
      return pY(null !== (QY = lY.c.get("lobbyManage")) && void 0 !== QY ? QY : null, YY)
    }
  },
  41540: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY,
      g: () => VY
    });
    var lY = bY(1932),
      HY = bY(2569),
      vY = bY(2547);
    const qY = 1e4;
    let BY = 0;

    function VY(YY) {
      const QY = ++BY;
      return new Promise((bY => {
        const BY = QY => {
            VY(), clearTimeout(yY), !1 === (null === QY || void 0 === QY ? void 0 : QY.ok) && (0, lY.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: YY.type
            }), bY(QY)
          },
          VY = HY.c.subscribe("lobbyManage", (YY => {
            const bY = function(YY, QY) {
              var bY;
              return null !== (bY = null === YY || void 0 === YY ? void 0 : YY.results.find((YY => YY.requestId === QY))) && void 0 !== bY ? bY : null
            }(YY, QY);
            null !== bY && BY(bY)
          })),
          yY = setTimeout((() => {
            BY(null)
          }), qY);
        vY.gameBridge.send("lobbyManage", {
          ...YY,
          requestId: QY
        })
      }))
    }
    const yY = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class pY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VY;
        this.onChange = YY, this.sendAction = QY, this.pending = new Map, this.statuses = new Map
      }
      send(YY, QY, bY) {
        var lY;
        return this.statuses.delete(QY), this.pending.set(QY, (null !== (lY = this.pending.get(QY)) && void 0 !== lY ? lY : 0) + 1), this.sendAction(YY).then((YY => {
          var lY;
          const HY = null !== YY && void 0 !== YY ? YY : {
              requestId: -1,
              ok: !1,
              message: yY
            },
            vY = (null !== (lY = this.pending.get(QY)) && void 0 !== lY ? lY : 1) - 1;
          vY > 0 ? this.pending.set(QY, vY) : this.pending.delete(QY);
          const qY = !HY.ok || HY.message.length > 0 ? HY.message : null === bY ? null : [bY];
          return null !== qY && this.statuses.set(QY, {
            ok: HY.ok,
            text: qY,
            until: Date.now() + 4e3
          }), this.onChange(), HY
        }))
      }
      show(YY, QY) {
        this.statuses.set(YY, {
          ...QY,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(YY) {
        for (const [QY, bY] of this.statuses) bY.until <= YY && this.statuses.delete(QY)
      }
      nextDeadline() {
        let YY = null;
        for (const bY of this.statuses.values()) {
          var QY;
          YY = Math.min(null !== (QY = YY) && void 0 !== QY ? QY : 1 / 0, bY.until)
        }
        return YY
      }
      statusOf(YY, QY) {
        const bY = this.statuses.get(YY);
        return !bY || bY.until <= QY ? null : {
          ok: bY.ok,
          text: bY.text
        }
      }
      isPending(YY) {
        return this.pending.has(YY)
      }
    }
  },
  41543: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      d: () => ZY,
      h: () => pY,
      l: () => yY,
      n: () => qY,
      o: () => lY,
      r: () => vY
    });
    const lY = 2;

    function HY(YY, QY, bY) {
      const lY = YY.filter((YY => YY.name !== QY)),
        HY = lY.filter((YY => "none" === YY.role)).sort(((YY, QY) => QY.at - YY.at)),
        vY = lY.filter((YY => "none" !== YY.role)).sort(((YY, QY) => bY.indexOf(YY.role) - bY.indexOf(QY.role) || QY.at - YY.at));
      return [...YY.some((YY => YY.name === QY)) && null !== QY ? [QY] : [], ...[...HY, ...vY].map((YY => YY.name))]
    }

    function vY(YY, QY) {
      const bY = YY.banned.map((YY => YY.name)),
        lY = new Set(bY);
      return {
        here: HY(YY.here, QY, YY.roles.map((YY => YY.role))),
        away: YY.away.filter((YY => !lY.has(YY.name))).map((YY => YY.name)),
        banned: bY
      }
    }

    function qY(YY, QY, bY) {
      const lY = new Set([...YY.here, ...YY.away, ...YY.banned]),
        HY = vY(QY, bY),
        qY = QY => {
          const bY = HY[QY].filter((YY => !lY.has(YY)));
          for (const YY of bY) lY.add(YY);
          return [...YY[QY], ...bY]
        };
      return {
        here: qY("here"),
        away: qY("away"),
        banned: qY("banned")
      }
    }

    function BY(YY, QY) {
      const bY = YY.here.find((YY => YY.name === QY));
      if (bY) return {
        section: "here",
        player: bY
      };
      const lY = YY.banned.find((YY => YY.name === QY));
      if (lY) return {
        section: "banned",
        bannedAt: lY.at
      };
      const HY = YY.away.find((YY => YY.name === QY));
      return HY ? {
        section: "away",
        player: HY
      } : {
        section: "gone"
      }
    }
    const VY = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function yY(YY) {
      const QY = YY.can.roles.filter((QY => "none" !== QY || "none" !== YY.role));
      return QY.some((QY => QY !== YY.role)) ? QY : []
    }

    function pY(YY, QY) {
      if ("banned" === YY.section) return {
        ...VY,
        unban: !0
      };
      if ("gone" === YY.section) return VY;
      const {
        player: bY
      } = YY, lY = "here" === YY.section, HY = yY(bY), vY = lY && QY && null !== bY.gamemode && bY.can.gamemode;
      return {
        gamemode: vY,
        roles: HY,
        fixedRole: 0 !== HY.length || "none" === bY.role && !vY ? null : bY.role,
        kick: lY && bY.can.kick,
        ban: bY.can.ban,
        unban: !1
      }
    }

    function ZY(YY, QY) {
      return YY.here.filter((YY => YY.name !== QY && "none" === YY.role && YY.can.kick)).length
    }
  },
  7577: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1418);

    function BY(YY) {
      let {
        columns: QY,
        rows: bY,
        getRowKey: HY,
        renderRow: BY,
        className: VY
      } = YY;
      return (0, qY.jsxs)("table", {
        className: vY()("Table", VY),
        children: [(0, qY.jsx)("thead", {
          children: (0, qY.jsx)("tr", {
            children: QY.map((YY => (0, qY.jsx)("th", {
              children: YY.header
            }, YY.key)))
          })
        }), (0, qY.jsx)("tbody", {
          children: bY.map(((YY, QY) => (0, qY.jsx)(lY.Fragment, {
            children: BY(YY, QY)
          }, HY(YY))))
        })]
      })
    }
  },
  42036: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY
    });
    var lY = bY(64),
      HY = bY(4158);

    function vY() {
      const YY = (0, HY.k)("lobbyLeaderboardInfo");
      return (0, lY.useMemo)((() => function(YY) {
        if (null === YY) return null;
        const QY = Object.entries(YY),
          bY = QY.filter((YY => {
            let [, QY] = YY;
            return void 0 !== QY
          }));
        if (bY.length === QY.length) return YY;
        const lY = Object.fromEntries(bY),
          HY = Object.keys(YY).filter((YY => !Object.hasOwn(lY, YY)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${HY.join(", ")}`), lY
      }(YY)), [YY])
    }
  },
  44842: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      LegacyLobbyLeaderboard: () => rY
    });
    var lY = bY(64),
      HY = bY(42036),
      vY = bY(2503),
      qY = bY(717),
      BY = bY(18),
      VY = bY(1391),
      yY = bY.n(VY),
      pY = bY(41535),
      ZY = bY(4742),
      fY = bY(5279),
      CY = bY(4764),
      oY = bY(4749),
      FY = bY(6284),
      xY = bY(41537),
      KY = bY(16),
      eY = bY(2599),
      DY = bY(4110),
      GY = bY(425),
      AY = bY(7577),
      LY = bY(2596),
      mY = bY(105),
      PY = bY(1418);
    const rY = (0, lY.memo)((function() {
      const YY = (0, HY.e)(),
        QY = (0, LY.k)("players"),
        bY = (0, LY.k)("lobbyLeaderboardRows"),
        BY = (0, LY.k)("hiddenPlayerNames"),
        VY = (0, lY.useRef)(null),
        [yY, pY] = (0, lY.useReducer)((YY => YY + 1), 0);
      return (0, lY.useEffect)((() => (0, eY.b)((() => {
        pY()
      }))), []), (0, PY.jsx)("div", {
        className: "LegacyLobbyLeaderboardContainer Menu",
        children: (0, PY.jsx)("div", {
          className: "MenuBody",
          children: function() {
            if (!YY) return (0, PY.jsx)(PY.Fragment, {});
            const lY = [...QY.ids],
              HY = {},
              yY = {};
            for (const YY of lY) {
              var pY, ZY;
              HY[YY] = null === (pY = bY[YY]) || void 0 === pY ? void 0 : pY.colour;
              const QY = null === (ZY = bY[YY]) || void 0 === ZY ? void 0 : ZY.values;
              QY && (yY[YY] = {
                ...QY
              })
            }
            const CY = Object.keys(YY);
            CY.sort(((QY, bY) => YY[QY].sortPriority - YY[bY].sortPriority)), lY.sort(((QY, bY) => {
              if (!yY[QY] || !yY[bY]) return 0;
              for (const lY of CY) {
                const HY = yY[QY][lY],
                  vY = yY[bY][lY];
                let qY = 0;
                if ("string" == typeof HY && "string" == typeof vY ? qY = HY.localeCompare(vY) : "number" == typeof HY && "number" == typeof vY ? qY = HY - vY : "number" == typeof HY && "string" == typeof vY ? qY = 1 : "string" == typeof HY && "number" == typeof vY && (qY = -1), qY) return qY * ("ascending" === YY[lY].sortOrder ? 1 : -1)
              }
              return 0
            }));
            for (const YY of lY) {
              var oY, FY, xY;
              const {
                name: lY,
                ranks: HY,
                cosmetics: vY
              } = QY.byId[YY], BY = [], VY = null !== (oY = null === (FY = bY[YY]) || void 0 === FY || null === (xY = FY.tags) || void 0 === xY ? void 0 : xY.flatMap((YY => 0 === YY.length ? YY : [...YY, String.fromCharCode(8198)]))) && void 0 !== oY ? oY : [];
              BY.push(...VY), BY.push(...(0, GY.o)(HY, lY, (null === vY || void 0 === vY ? void 0 : vY.nameColour) === qY.e || null === vY || void 0 === vY ? void 0 : vY.nameColour)), yY[YY] ??= {}, yY[YY].name = BY
            }

            function KY(YY, bY) {
              if (yY[YY] && void 0 !== yY[YY][bY]) {
                if ("name" === bY) {
                  const {
                    name: lY,
                    cosmetics: HY
                  } = QY.byId[YY];
                  return (0, PY.jsxs)("div", {
                    className: "PlayerPfpAndName",
                    children: [HY && (0, PY.jsx)(DY.e, {
                      cosmetics: HY
                    }), " ", (0, PY.jsx)(vY.b, {
                      text: yY[YY][bY],
                      friendBadgeFor: (0, eY.d)(lY, BY) ? lY : void 0
                    })]
                  })
                }
                return (0, PY.jsx)(vY.b, {
                  text: yY[YY][bY]
                })
              }
              return ""
            }
            const LY = Object.keys(YY).filter((QY => !0 !== YY[QY].hidden)).map((QY => {
              var bY;
              return {
                key: QY,
                header: (0, PY.jsx)("div", {
                  className: "LobbyLeaderboardHeaderText",
                  children: (0, PY.jsx)(vY.b, {
                    text: null !== (bY = YY[QY].displayName) && void 0 !== bY ? bY : ""
                  })
                })
              }
            }));
            return (0, PY.jsx)("div", {
              ref: VY,
              className: "LegacyLobbyLeaderboard",
              children: (0, PY.jsx)(AY.e, {
                columns: LY,
                rows: lY,
                getRowKey: YY => YY,
                renderRow: bY => {
                  const lY = bY !== QY.localId;
                  return (0, PY.jsx)(jY, {
                    playerId: bY,
                    playerName: QY.byId[bY].name,
                    isOtherPlayer: lY,
                    opensProfileCard: (0, fY.j)(lY, QY.byId[bY].name, BY),
                    lobbyLeaderboardInfo: YY,
                    getPlayerValue: KY,
                    playerColors: HY
                  })
                }
              })
            })
          }()
        })
      })
    }));

    function jY(YY) {
      let {
        playerId: QY,
        playerName: bY,
        isOtherPlayer: HY,
        opensProfileCard: vY,
        lobbyLeaderboardInfo: qY,
        getPlayerValue: VY,
        playerColors: eY
      } = YY;
      const DY = (0, lY.useRef)(null);
      (0, lY.useEffect)((() => () => {
        ZY.e.closeIfOwner(DY)
      }), []);
      const GY = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            BY.n.Rp("OpenReportMenu", {
              playerEId: QY,
              playerName: bY,
              vB: null,
              serverChatMsgId: null
            })
          }
        },
        AY = () => ({
          ...(0, fY.f)(QY, bY),
          showLocation: !1,
          status: null,
          extraActions: [GY],
          moderationActions: null === bY ? [] : (0, xY.d)(bY),
          friendRequestSource: "leaderboard"
        });
      return (0, PY.jsxs)("tr", {
        ref: DY,
        "data-pad-focusable": vY || void 0,
        [ZY.h]: vY || void 0,
        onClick: vY ? () => {
          var YY;
          ZY.e.toggle(DY, {
            ...AY(),
            anchor: null !== (YY = DY.current.querySelector(".PlayerPfpAndName")) && void 0 !== YY ? YY : DY.current
          })
        } : void 0,
        onContextMenu: vY ? YY => {
          (0, CY.f)(DY, YY, AY(), KY.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: vY ? YY => {
          (0, oY.b)(YY, (() => (0, fY.f)(QY, bY).playerSocialPreview))
        } : void 0,
        children: [Object.keys(qY).map((YY => !0 === qY[YY].hidden ? null : (0, PY.jsxs)("td", {
          className: yY()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardValueHighlighted: !HY
          }),
          children: [(0, PY.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: VY(QY, YY)
          }), (0, PY.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: {
              backgroundColor: eY[QY]
            }
          })]
        }, YY))), HY && !vY && (0, PY.jsx)(pY.b, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: DY,
          options: [{
            icon: GY.icon,
            text: GY.text,
            onPointerDown: GY.onClick
          }, ...null === bY || mY.featureFlags.useSocialFeatures ? [] : (0, FY.c)(null, bY)]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);