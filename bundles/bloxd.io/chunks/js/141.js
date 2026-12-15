export const id = 141;
export const ids = [141];
export const modules = {
  41193: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => DO
    });
    var kO = EO(1431),
      LO = EO(58),
      zO = EO(74),
      nO = EO(1358),
      dO = EO(1230),
      BO = EO.n(dO),
      HO = EO(2158),
      QO = EO(1674),
      hO = EO(1443),
      VO = EO(1787),
      tO = EO(2070),
      gO = EO(1784),
      wO = EO(1265);
    const bO = 14;

    function DO(OO) {
      let {
        className: yO,
        triggerElementRef: EO,
        options: dO
      } = OO;
      const {
        t: DO
      } = (0, nO.B)(), [UO, RO] = (0, LO.useState)(!1), [KO, cO] = (0, LO.useState)({
        x: 0,
        y: 0
      }), FO = (0, LO.useRef)(null);
      (0, LO.useEffect)((() => {
        let OO = null;
        const yO = yO => {
            OO = {
              x: yO.clientX,
              y: yO.clientY
            }
          },
          kO = yO => {
            if (null === OO || !(0, gO.e)(OO, yO)) return;
            OO = null;
            const EO = bO * (0, HO.getRemInPx)();
            cO({
              x: Math.min(yO.clientX, window.innerWidth - EO - 5),
              y: yO.clientY
            }), RO((OO => !OO))
          },
          LO = OO => {
            var yO;
            null !== (yO = FO.current) && void 0 !== yO && yO.contains(OO.relatedTarget) || RO(!1)
          },
          zO = EO.current;
        return zO.addEventListener("pointerdown", yO), zO.addEventListener("pointerup", kO), zO.addEventListener("mouseleave", LO), () => {
          zO.removeEventListener("pointerdown", yO), zO.removeEventListener("pointerup", kO), zO.removeEventListener("mouseleave", LO)
        }
      }), [EO]), (0, LO.useEffect)((() => {
        if (UO) return (0, tO.c)("pointerdown", (OO => {
          !FO.current || FO.current.contains(OO.target) || EO.current.contains(OO.target) || RO(!1)
        }))
      }), [UO, EO]), (0, LO.useLayoutEffect)((() => {
        if (!UO || !FO.current) return;
        const OO = FO.current.getBoundingClientRect().height,
          yO = Math.max(5, window.innerHeight - OO - 5);
        KO.y > yO && cO({
          x: KO.x,
          y: yO
        })
      }), [UO, KO]), (0, hO.s)("popup", FO, (() => {
        RO(!1)
      }), UO);
      const fO = dO.filter((OO => !1 !== OO.show));
      return UO && 0 !== fO.length ? (0, zO.createPortal)((0, wO.jsx)(kO.b, {
        level: 3,
        surface: "raised",
        ref: FO,
        className: BO()("FloatingActions", {
          [yO]: yO
        }),
        style: {
          width: `${bO}rem`,
          top: KO.y,
          left: KO.x
        },
        children: fO.map((OO => {
          let {
            icon: yO,
            text: EO,
            onPointerDown: kO,
            analyticsClick: LO
          } = OO;
          return (0, wO.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: OO => {
              void 0 !== LO && (0, VO.reportAnalyticsClick)(LO), kO(OO), RO(!1), OO.stopPropagation()
            },
            children: [(0, wO.jsx)(QO.c, {
              name: yO
            }), (0, wO.jsx)("div", {
              children: DO(EO)
            })]
          }, EO)
        }))
      }), function() {
        var OO;
        return null !== (OO = document.querySelector(".WholeAppWrapperInner")) && void 0 !== OO ? OO : document.body
      }()) : null
    }
  },
  41199: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO
    });
    var kO = EO(2463),
      LO = EO(4102),
      zO = EO(41202),
      nO = EO(41211);
    const dO = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function BO(OO, yO) {
      return async () => function(OO, yO, EO) {
        return null === yO ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : yO.ok ? {
          message: {
            key: dO[OO.type]
          },
          next: EO
        } : {
          message: {
            fromServer: yO.message
          },
          next: null
        }
      }(OO, await (0, zO.f)(OO), yO())
    }

    function HO(OO) {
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
        run: BO({
          type: "ban",
          name: OO
        }, (() => function(OO) {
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
            run: BO({
              type: "unban",
              name: OO
            }, (() => null))
          }
        }(OO)))
      }
    }

    function QO(OO, yO) {
      if (null === OO) return [];
      const EO = [],
        kO = function(OO, yO) {
          var EO, kO;
          return null !== (EO = null !== (kO = OO.here.find((OO => OO.name === yO))) && void 0 !== kO ? kO : OO.away.find((OO => OO.name === yO))) && void 0 !== EO ? EO : null
        }(OO, yO);
      var zO, dO;
      null !== kO && void 0 !== kO && kO.can.kick && EO.push((zO = yO, dO = kO.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: BO({
          type: "kick",
          name: zO
        }, (() => dO ? HO(zO) : null))
      })), null !== kO && void 0 !== kO && kO.can.ban && EO.push(HO(yO));
      const QO = null !== kO && (0, nO.k)(kO).length > 0;
      let hO = "lobbyManageEntry:manageLobby";
      return QO && (hO = "none" === kO.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), EO.push({
        kind: "leave",
        icon: "users-gear",
        text: hO,
        destructive: !1,
        onClick: () => {
          (0, LO.h)({
            page: "players",
            focusName: yO,
            source: QO ? "profile_card_role" : "profile_card"
          })
        }
      }), EO
    }

    function hO(OO) {
      var yO;
      return QO(null !== (yO = kO.e.get("lobbyManage")) && void 0 !== yO ? yO : null, OO)
    }
  },
  41202: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      f: () => BO
    });
    var kO = EO(1787),
      LO = EO(2463),
      zO = EO(2436);
    const nO = 1e4;
    let dO = 0;

    function BO(OO) {
      const yO = ++dO;
      return new Promise((EO => {
        const dO = yO => {
            BO(), clearTimeout(HO), !1 === (null === yO || void 0 === yO ? void 0 : yO.ok) && (0, kO.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: OO.type
            }), EO(yO)
          },
          BO = LO.e.subscribe("lobbyManage", (OO => {
            const EO = function(OO, yO) {
              var EO;
              return null !== (EO = null === OO || void 0 === OO ? void 0 : OO.results.find((OO => OO.requestId === yO))) && void 0 !== EO ? EO : null
            }(OO, yO);
            null !== EO && dO(EO)
          })),
          HO = setTimeout((() => {
            dO(null)
          }), nO);
        zO.gameBridge.send("lobbyManage", {
          ...OO,
          requestId: yO
        })
      }))
    }
    const HO = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class QO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BO;
        this.onChange = OO, this.sendAction = yO, this.pending = new Map, this.statuses = new Map
      }
      send(OO, yO, EO) {
        var kO;
        return this.statuses.delete(yO), this.pending.set(yO, (null !== (kO = this.pending.get(yO)) && void 0 !== kO ? kO : 0) + 1), this.sendAction(OO).then((OO => {
          var kO;
          const LO = null !== OO && void 0 !== OO ? OO : {
              requestId: -1,
              ok: !1,
              message: HO
            },
            zO = (null !== (kO = this.pending.get(yO)) && void 0 !== kO ? kO : 1) - 1;
          zO > 0 ? this.pending.set(yO, zO) : this.pending.delete(yO);
          const nO = !LO.ok || LO.message.length > 0 ? LO.message : null === EO ? null : [EO];
          return null !== nO && this.statuses.set(yO, {
            ok: LO.ok,
            text: nO,
            until: Date.now() + 4e3
          }), this.onChange(), LO
        }))
      }
      show(OO, yO) {
        this.statuses.set(OO, {
          ...yO,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(OO) {
        for (const [yO, EO] of this.statuses) EO.until <= OO && this.statuses.delete(yO)
      }
      nextDeadline() {
        let OO = null;
        for (const EO of this.statuses.values()) {
          var yO;
          OO = Math.min(null !== (yO = OO) && void 0 !== yO ? yO : 1 / 0, EO.until)
        }
        return OO
      }
      statusOf(OO, yO) {
        const EO = this.statuses.get(OO);
        return !EO || EO.until <= yO ? null : {
          ok: EO.ok,
          text: EO.text
        }
      }
      isPending(OO) {
        return this.pending.has(OO)
      }
    }
  },
  41211: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      f: () => hO,
      g: () => QO,
      k: () => HO,
      m: () => nO,
      o: () => kO,
      s: () => zO
    });
    const kO = 2;

    function LO(OO, yO, EO) {
      const kO = OO.filter((OO => OO.name !== yO)),
        LO = kO.filter((OO => "none" === OO.role)).sort(((OO, yO) => yO.at - OO.at)),
        zO = kO.filter((OO => "none" !== OO.role)).sort(((OO, yO) => EO.indexOf(OO.role) - EO.indexOf(yO.role) || yO.at - OO.at));
      return [...OO.some((OO => OO.name === yO)) && null !== yO ? [yO] : [], ...[...LO, ...zO].map((OO => OO.name))]
    }

    function zO(OO, yO) {
      const EO = OO.banned.map((OO => OO.name)),
        kO = new Set(EO);
      return {
        here: LO(OO.here, yO, OO.roles.map((OO => OO.role))),
        away: OO.away.filter((OO => !kO.has(OO.name))).map((OO => OO.name)),
        banned: EO
      }
    }

    function nO(OO, yO, EO) {
      const kO = new Set([...OO.here, ...OO.away, ...OO.banned]),
        LO = zO(yO, EO),
        nO = yO => {
          const EO = LO[yO].filter((OO => !kO.has(OO)));
          for (const OO of EO) kO.add(OO);
          return [...OO[yO], ...EO]
        };
      return {
        here: nO("here"),
        away: nO("away"),
        banned: nO("banned")
      }
    }

    function dO(OO, yO) {
      const EO = OO.here.find((OO => OO.name === yO));
      if (EO) return {
        section: "here",
        player: EO
      };
      const kO = OO.banned.find((OO => OO.name === yO));
      if (kO) return {
        section: "banned",
        bannedAt: kO.at
      };
      const LO = OO.away.find((OO => OO.name === yO));
      return LO ? {
        section: "away",
        player: LO
      } : {
        section: "gone"
      }
    }
    const BO = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function HO(OO) {
      const yO = OO.can.roles.filter((yO => "none" !== yO || "none" !== OO.role));
      return yO.some((yO => yO !== OO.role)) ? yO : []
    }

    function QO(OO, yO) {
      if ("banned" === OO.section) return {
        ...BO,
        unban: !0
      };
      if ("gone" === OO.section) return BO;
      const {
        player: EO
      } = OO, kO = "here" === OO.section, LO = HO(EO), zO = kO && yO && null !== EO.gamemode && EO.can.gamemode;
      return {
        gamemode: zO,
        roles: LO,
        fixedRole: 0 !== LO.length || "none" === EO.role && !zO ? null : EO.role,
        kick: kO && EO.can.kick,
        ban: EO.can.ban,
        unban: !1
      }
    }

    function hO(OO, yO) {
      return OO.here.filter((OO => OO.name !== yO && "none" === OO.role && OO.can.kick)).length
    }
  },
  7380: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1265);

    function dO(OO) {
      let {
        columns: yO,
        rows: EO,
        getRowKey: LO,
        renderRow: dO,
        className: BO
      } = OO;
      return (0, nO.jsxs)("table", {
        className: zO()("Table", BO),
        children: [(0, nO.jsx)("thead", {
          children: (0, nO.jsx)("tr", {
            children: yO.map((OO => (0, nO.jsx)("th", {
              children: OO.header
            }, OO.key)))
          })
        }), (0, nO.jsx)("tbody", {
          children: EO.map(((OO, yO) => (0, nO.jsx)(kO.Fragment, {
            children: dO(OO, yO)
          }, LO(OO))))
        })]
      })
    }
  },
  41691: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO
    });
    var kO = EO(58),
      LO = EO(4082);

    function zO() {
      const OO = (0, LO.k)("lobbyLeaderboardInfo");
      return (0, kO.useMemo)((() => function(OO) {
        if (null === OO) return null;
        const yO = Object.entries(OO),
          EO = yO.filter((OO => {
            let [, yO] = OO;
            return void 0 !== yO
          }));
        if (EO.length === yO.length) return OO;
        const kO = Object.fromEntries(EO),
          LO = Object.keys(OO).filter((OO => !Object.hasOwn(kO, OO)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${LO.join(", ")}`), kO
      }(OO)), [OO])
    }
  },
  44492: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      LegacyLobbyLeaderboard: () => ZO
    });
    var kO = EO(58),
      LO = EO(41691),
      zO = EO(2391),
      nO = EO(681),
      dO = EO(24),
      BO = EO(1230),
      HO = EO.n(BO),
      QO = EO(41193),
      hO = EO(4631),
      VO = EO(5167),
      tO = EO(4643),
      gO = EO(4633),
      wO = EO(6135),
      bO = EO(41199),
      DO = EO(21),
      UO = EO(2501),
      RO = EO(4028),
      KO = EO(393),
      cO = EO(7380),
      FO = EO(2498),
      fO = EO(92),
      GO = EO(1265);
    const ZO = (0, kO.memo)((function() {
      const OO = (0, LO.e)(),
        yO = (0, FO.k)("players"),
        EO = (0, FO.k)("lobbyLeaderboardRows"),
        dO = (0, FO.k)("hiddenPlayerNames"),
        BO = (0, kO.useRef)(null),
        [HO, QO] = (0, kO.useReducer)((OO => OO + 1), 0);
      return (0, kO.useEffect)((() => (0, UO.b)((() => {
        QO()
      }))), []), (0, GO.jsx)("div", {
        className: "LegacyLobbyLeaderboardContainer Menu",
        children: (0, GO.jsx)("div", {
          className: "MenuBody",
          children: function() {
            if (!OO) return (0, GO.jsx)(GO.Fragment, {});
            const kO = [...yO.ids],
              LO = {},
              HO = {};
            for (const OO of kO) {
              var QO, hO;
              LO[OO] = null === (QO = EO[OO]) || void 0 === QO ? void 0 : QO.colour;
              const yO = null === (hO = EO[OO]) || void 0 === hO ? void 0 : hO.values;
              yO && (HO[OO] = {
                ...yO
              })
            }
            const tO = Object.keys(OO);
            tO.sort(((yO, EO) => OO[yO].sortPriority - OO[EO].sortPriority)), kO.sort(((yO, EO) => {
              if (!HO[yO] || !HO[EO]) return 0;
              for (const kO of tO) {
                const LO = HO[yO][kO],
                  zO = HO[EO][kO];
                let nO = 0;
                if ("string" == typeof LO && "string" == typeof zO ? nO = LO.localeCompare(zO) : "number" == typeof LO && "number" == typeof zO ? nO = LO - zO : "number" == typeof LO && "string" == typeof zO ? nO = 1 : "string" == typeof LO && "number" == typeof zO && (nO = -1), nO) return nO * ("ascending" === OO[kO].sortOrder ? 1 : -1)
              }
              return 0
            }));
            for (const OO of kO) {
              var gO, wO, bO;
              const {
                name: kO,
                ranks: LO,
                cosmetics: zO
              } = yO.byId[OO], dO = [], BO = null !== (gO = null === (wO = EO[OO]) || void 0 === wO || null === (bO = wO.tags) || void 0 === bO ? void 0 : bO.flatMap((OO => 0 === OO.length ? OO : [...OO, String.fromCharCode(8198)]))) && void 0 !== gO ? gO : [];
              dO.push(...BO), dO.push(...(0, KO.r)(LO, kO, (null === zO || void 0 === zO ? void 0 : zO.nameColour) === nO.e || null === zO || void 0 === zO ? void 0 : zO.nameColour)), HO[OO] ??= {}, HO[OO].name = dO
            }

            function DO(OO, EO) {
              if (HO[OO] && void 0 !== HO[OO][EO]) {
                if ("name" === EO) {
                  const {
                    name: kO,
                    cosmetics: LO
                  } = yO.byId[OO];
                  return (0, GO.jsxs)("div", {
                    className: "PlayerPfpAndName",
                    children: [LO && (0, GO.jsx)(RO.d, {
                      cosmetics: LO
                    }), " ", (0, GO.jsx)(zO.b, {
                      text: HO[OO][EO],
                      friendBadgeFor: (0, UO.e)(kO, dO) ? kO : void 0
                    })]
                  })
                }
                return (0, GO.jsx)(zO.b, {
                  text: HO[OO][EO]
                })
              }
              return ""
            }
            const FO = Object.keys(OO).filter((yO => !0 !== OO[yO].hidden)).map((yO => {
              var EO;
              return {
                key: yO,
                header: (0, GO.jsx)("div", {
                  className: "LobbyLeaderboardHeaderText",
                  children: (0, GO.jsx)(zO.b, {
                    text: null !== (EO = OO[yO].displayName) && void 0 !== EO ? EO : ""
                  })
                })
              }
            }));
            return (0, GO.jsx)("div", {
              ref: BO,
              className: "LegacyLobbyLeaderboard",
              children: (0, GO.jsx)(cO.c, {
                columns: FO,
                rows: kO,
                getRowKey: OO => OO,
                renderRow: EO => {
                  const kO = EO !== yO.localId;
                  return (0, GO.jsx)(vO, {
                    playerId: EO,
                    playerName: yO.byId[EO].name,
                    isOtherPlayer: kO,
                    opensProfileCard: (0, VO.m)(kO, yO.byId[EO].name, dO),
                    lobbyLeaderboardInfo: OO,
                    getPlayerValue: DO,
                    playerColors: LO
                  })
                }
              })
            })
          }()
        })
      })
    }));

    function vO(OO) {
      let {
        playerId: yO,
        playerName: EO,
        isOtherPlayer: LO,
        opensProfileCard: zO,
        lobbyLeaderboardInfo: nO,
        getPlayerValue: BO,
        playerColors: UO
      } = OO;
      const RO = (0, kO.useRef)(null);
      (0, kO.useEffect)((() => () => {
        hO.b.closeIfOwner(RO)
      }), []);
      const KO = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            dO.l.Bh("OpenReportMenu", {
              playerEId: yO,
              playerName: EO,
              Rd: null,
              serverChatMsgId: null
            })
          }
        },
        cO = () => ({
          ...(0, VO.i)(yO, EO),
          showLocation: !1,
          status: null,
          extraActions: [KO],
          moderationActions: null === EO ? [] : (0, bO.b)(EO),
          friendRequestSource: "leaderboard"
        });
      return (0, GO.jsxs)("tr", {
        ref: RO,
        "data-pad-focusable": zO || void 0,
        [hO.d]: zO || void 0,
        onClick: zO ? () => {
          var OO;
          hO.b.toggle(RO, {
            ...cO(),
            anchor: null !== (OO = RO.current.querySelector(".PlayerPfpAndName")) && void 0 !== OO ? OO : RO.current
          })
        } : void 0,
        onContextMenu: zO ? OO => {
          (0, tO.g)(RO, OO, cO(), DO.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: zO ? OO => {
          (0, gO.e)(OO, (() => (0, VO.i)(yO, EO).playerSocialPreview))
        } : void 0,
        children: [Object.keys(nO).map((OO => !0 === nO[OO].hidden ? null : (0, GO.jsxs)("td", {
          className: HO()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardValueHighlighted: !LO
          }),
          children: [(0, GO.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: BO(yO, OO)
          }), (0, GO.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: {
              backgroundColor: UO[yO]
            }
          })]
        }, OO))), LO && !zO && (0, GO.jsx)(QO.c, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: RO,
          options: [{
            icon: KO.icon,
            text: KO.text,
            onPointerDown: KO.onClick
          }, ...null === EO || fO.featureFlags.useSocialFeatures ? [] : (0, wO.b)(null, EO)]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);