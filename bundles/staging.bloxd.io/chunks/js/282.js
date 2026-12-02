export const id = 282;
export const ids = [282];
export const modules = {
  44431: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      LobbyManageView: () => Fo
    });
    var qU = yU(68),
      RU = yU(1833),
      DU = yU(39891),
      VU = yU(3783),
      kU = yU(3788),
      MU = yU(3761),
      ZU = yU(39500);

    function nU() {
      const [UU, oU] = (0, qU.useState)(new Map);
      return {
        get: oU => UU.get(oU),
        hold: (0, qU.useCallback)(((UU, yU, qU) => {
          oU((oU => new Map(oU).set(UU, yU))), qU.then((() => {
            oU((oU => {
              const yU = new Map(oU);
              return yU.delete(UU), yU
            }))
          }))
        }), [])
      }
    }
    var TU = yU(1350),
      hU = yU.n(TU),
      PU = yU(1440),
      pU = yU(1721),
      mU = yU(1812),
      CU = yU(4147),
      wU = yU(4802),
      KU = yU(5298);
    var FU = yU(2385),
      eU = yU(1799),
      lU = yU(39504),
      sU = yU(4136),
      rU = yU(4252),
      aU = yU(39642),
      OU = yU(4961),
      JU = yU(411);

    function GU(UU, oU, yU) {
      return oU.map((oU => {
        if ("string" === typeof oU) return oU;
        const qU = "str" in oU ? oU.str : oU;
        return "string" === typeof qU ? qU : "entityName" in qU ? qU.entityName : "translationKey" in qU ? UU(qU.translationKey, (0, PU.q)(qU.params, yU)) : ""
      })).join("")
    }

    function YU(UU, oU, yU, qU, RU) {
      return RU - qU < 6e4 ? UU(`${yU}JustNow`) : UU(yU, {
        time: (0, JU.wb)((0, PU.p)(oU, yU), qU, RU)
      })
    }
    var QU = yU(2306),
      AU = yU(2028),
      HU = yU(1548);

    function bU(UU) {
      let {
        status: oU
      } = UU;
      return (0, HU.jsx)("span", {
        className: hU()("LobbyManageStatus", {
          LobbyManageStatusRefused: !oU.ok
        }),
        children: (0, HU.jsx)(QU.c, {
          text: oU.text
        })
      })
    }

    function xU(UU) {
      let {
        names: oU,
        cap: yU,
        filterFrom: RU,
        moreLabel: DU,
        reveal: VU = null,
        renderRow: kU
      } = UU;
      const {
        t: MU
      } = (0, PU.J)(), [ZU, nU] = (0, qU.useState)(!1), [TU, hU] = (0, qU.useState)(""), mU = ZU || null !== VU && oU.indexOf(VU) >= yU, wU = (mU || oU.length <= yU) && null !== RU && oU.length > RU, KU = TU.trim().toLowerCase();
      let FU = mU ? oU : oU.slice(0, yU);
      return wU && "" !== KU && (FU = FU.filter((UU => UU.toLowerCase().includes(KU)))), (0, HU.jsxs)(HU.Fragment, {
        children: [wU && (0, HU.jsx)(AU.d, {
          className: "LobbyManageFilter",
          placeholderText: MU("lobbyManage:findName"),
          ariaLabel: MU("lobbyManage:findName"),
          onValueChange: UU => {
            hU(UU)
          }
        }), FU.length > 0 && (0, HU.jsx)("div", {
          className: "PlayerRows",
          children: FU.map(((UU, oU) => kU(UU, FU.length - oU)))
        }), !mU && oU.length > yU && (0, HU.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, HU.jsx)(CU.e, {
            label: (0, HU.jsxs)(HU.Fragment, {
              children: [DU, " ", (0, HU.jsx)(pU.c, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              nU(!0)
            }
          })
        })]
      })
    }

    function NU(UU) {
      let {
        value: oU,
        placeholder: yU,
        ariaLabel: RU,
        maxLength: DU,
        wide: VU = !1,
        onSave: kU
      } = UU;
      const MU = (0, qU.useRef)(null),
        [ZU, nU] = (0, qU.useState)(0),
        TU = (0, qU.useRef)(!0),
        PU = (0, qU.useRef)(null),
        pU = (0, qU.useRef)({
          value: oU,
          onSave: kU
        });
      pU.current = {
        value: oU,
        onSave: kU
      };
      const mU = () => {
        const UU = PU.current;
        PU.current = null, null !== UU && UU !== pU.current.value && pU.current.onSave(UU).then((() => {
          TU.current && nU((UU => UU + 1))
        }))
      };
      return (0, qU.useEffect)((() => {
        null === PU.current && MU.current && (MU.current.value = oU)
      }), [oU, ZU]), (0, qU.useEffect)((() => () => {
        TU.current = !1, mU()
      }), []), (0, HU.jsx)("div", {
        className: hU()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: VU
        }),
        onBlur: mU,
        children: (0, HU.jsx)(AU.d, {
          domRef: MU,
          defaultValue: oU,
          placeholderText: yU,
          ariaLabel: RU,
          maxLength: DU,
          onValueChange: UU => {
            PU.current = UU
          },
          onEnter: mU
        })
      })
    }
    const zU = ["mod", "coOwner"],
      vU = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function tU(UU) {
      var oU, yU, DU;
      let {
        name: VU,
        place: kU,
        openedIn: MU,
        isYou: ZU,
        manage: TU,
        hiddenNames: hU,
        zIndex: mU
      } = UU;
      const {
        t: CU,
        selectedLanguage: wU
      } = (0, PU.J)(), [KU, FU] = (0, qU.useState)(null), {
        state: JU
      } = TU, QU = `player:${VU}`, AU = (0, lU.h)(kU, null !== JU.gamemodes), xU = TU.statusOf(QU), NU = TU.isPending(QU), tU = nU(), gU = Date.now(), LU = UU => {
        var oU, yU;
        return null !== (oU = null === (yU = (UU => JU.roles.find((oU => oU.role === UU)))(UU)) || void 0 === yU ? void 0 : yU.label) && void 0 !== oU ? oU : UU
      }, IU = UU => {
        const oU = vU[UU];
        return void 0 === oU ? void 0 : CU(oU)
      }, BU = "here" === kU.section || "away" === kU.section ? kU.player : null, jU = null !== (oU = tU.get("role")) && void 0 !== oU ? oU : null === BU || void 0 === BU ? void 0 : BU.role, SU = "here" === kU.section ? kU.player.id : null, {
        playerSocialPreview: dU,
        isFriend: uU
      } = null === SU ? {
        playerSocialPreview: (0, aU.f)(VU, null),
        isFriend: !1
      } : (0, rU.e)(SU, VU), XU = function() {
        TU.send(...arguments)
      }, EU = (UU, oU) => {
        tU.hold("role", UU, TU.send({
          type: "setRole",
          name: VU,
          role: UU
        }, QU, oU))
      };
      let WU = null;
      if ("ban" === (null === KU || void 0 === KU ? void 0 : KU.kind)) WU = CU("lobbyManageEntry:banConfirm", {
        playerName: VU
      });
      else if ("role" === (null === KU || void 0 === KU ? void 0 : KU.kind)) {
        var cU;
        WU = `${CU("lobbyManage:roleConfirm",{playerName:VU,role:LU(KU.role)})} ${null!==(cU=IU(KU.role))&&void 0!==cU?cU:""}`
      } else if (xU) WU = (0, HU.jsx)(bU, {
        status: xU
      });
      else if (ZU) WU = CU("lobbyManage:you");
      else if ("here" === kU.section) "none" === kU.player.role && gU - kU.player.at < 6e5 && (WU = YU(CU, wU.code, "lobbyManage:joinedAgo", kU.player.at, gU));
      else if ("away" === kU.section) {
        if (kU.player.at > 0) {
          const UU = "kicked" === kU.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          WU = YU(CU, wU.code, UU, kU.player.at, gU)
        }
      } else "banned" === kU.section ? null !== kU.bannedAt && (WU = YU(CU, wU.code, "lobbyManage:bannedAgo", kU.bannedAt, gU)) : "banned" === MU && (WU = CU("lobbyManageEntry:unbanned"));
      return (0, HU.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": VU,
        children: (0, HU.jsxs)(sU.e, {
          playerSocialPreview: dU,
          isFriend: uU,
          status: WU,
          opensProfileCard: !ZU && (0, rU.h)(!0, VU, hU),
          zIndex: mU,
          children: [null !== KU && (0, HU.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === KU.kind && (0, HU.jsxs)(eU.L, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                FU(null), XU({
                  type: "ban",
                  name: VU
                }, QU)
              },
              children: [(0, HU.jsx)(pU.c, {
                name: "gavel"
              }), (0, HU.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: CU("lobbyManageEntry:ban")
              })]
            }), "role" === KU.kind && (0, HU.jsx)(eU.e, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: KU.role
              },
              onClick: () => {
                FU(null), EU(KU.role)
              },
              children: CU("lobbyManage:makeRole", {
                role: LU(KU.role)
              })
            }), (0, HU.jsx)(eU.g, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                FU(null)
              },
              children: CU("general:cancel")
            })]
          }), null === KU && (0, HU.jsxs)(HU.Fragment, {
            children: [(0, HU.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [AU.gamemode && null !== BU && (0, HU.jsx)(OU.c, {
                options: (null !== (yU = JU.gamemodes) && void 0 !== yU ? yU : []).map((UU => ({
                  value: UU.value,
                  label: GU(CU, UU.label, hU)
                }))),
                value: null !== (DU = tU.get("gamemode")) && void 0 !== DU ? DU : BU.gamemode,
                disabled: NU,
                revealOnOpen: !0,
                onChange: UU => {
                  (0, RU.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: UU.value
                  }), tU.hold("gamemode", UU.value, TU.send({
                    type: "setGamemode",
                    name: VU,
                    gamemode: UU.value
                  }, QU))
                }
              }), AU.roles.length > 0 && null !== BU && (0, HU.jsx)(OU.c, {
                options: [...JU.roles].reverse().filter((UU => AU.roles.includes(UU.role))).map((UU => ({
                  value: UU.role,
                  label: UU.label
                }))),
                value: "none" === jU ? void 0 : jU,
                placeholder: CU("lobbyManageEntry:giveRole"),
                disabled: NU,
                revealOnOpen: !0,
                onChange: UU => {
                  var oU;
                  (oU = UU.value) !== (null === BU || void 0 === BU ? void 0 : BU.role) && (zU.includes(oU) ? FU({
                    kind: "role",
                    role: oU
                  }) : ((0, RU.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: oU
                  }), EU(oU, IU(oU))))
                }
              }), null !== AU.fixedRole && (0, HU.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: LU(AU.fixedRole)
              })]
            }), (0, HU.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [AU.kick && (0, HU.jsxs)(eU.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${CU("lobbyManageEntry:kick")} ${VU}`,
                disabled: NU,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  XU({
                    type: "kick",
                    name: VU
                  }, QU)
                },
                children: [(0, HU.jsx)(pU.c, {
                  name: "person-falling-burst"
                }), (0, HU.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: CU("lobbyManageEntry:kick")
                })]
              }), AU.ban && (0, HU.jsxs)(eU.N, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${CU("lobbyManageEntry:ban")} ${VU}`,
                disabled: NU,
                padDestructive: !0,
                onClick: () => {
                  FU({
                    kind: "ban"
                  })
                },
                children: [(0, HU.jsx)(pU.c, {
                  name: "gavel"
                }), (0, HU.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: CU("lobbyManageEntry:ban")
                })]
              }), AU.unban && (0, HU.jsxs)(eU.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${CU("lobbyManageEntry:unban")} ${VU}`,
                disabled: NU,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  XU({
                    type: "unban",
                    name: VU
                  }, QU)
                },
                children: [(0, HU.jsx)(pU.c, {
                  name: "user-unlock"
                }), (0, HU.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: CU("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function gU(UU) {
      var oU, yU, RU, DU;
      let {
        manage: VU,
        focusRequest: kU,
        onFocused: MU
      } = UU;
      const {
        t: ZU
      } = (0, PU.J)(), nU = (0, FU.i)("players"), TU = (0, FU.i)("hiddenPlayerNames"), hU = (0, qU.useRef)(null), {
        state: mU
      } = VU, wU = null === nU.localId ? null : null !== (oU = null === (yU = nU.byId[nU.localId]) || void 0 === yU ? void 0 : yU.name) && void 0 !== oU ? oU : null, [KU] = (0, qU.useState)((() => (0, lU.v)(mU, wU))), sU = (0, lU.o)(KU, mU, wU), [rU, aU] = (0, qU.useState)(!1), OU = (0, lU.g)(mU, wU), JU = VU.statusOf("kickAll");
      (0, qU.useEffect)((() => {
        var UU, oU;
        if (null === kU) return;
        const yU = null === (UU = hU.current) || void 0 === UU ? void 0 : UU.querySelector(`[data-lobby-manage-row="${CSS.escape(kU.name)}"]`);
        null === yU || void 0 === yU || yU.scrollIntoView({
          block: "center"
        }), null === yU || void 0 === yU || null === (oU = yU.querySelector(".ProfilePreview")) || void 0 === oU || oU.focus({
          preventScroll: !0
        }), MU(kU.seq)
      }), [null === kU || void 0 === kU ? void 0 : kU.seq]);
      const GU = UU => (oU, yU) => (0, HU.jsx)(tU, {
        name: oU,
        place: (0, lU.e)(mU, oU),
        openedIn: UU,
        isYou: oU === wU,
        manage: VU,
        hiddenNames: TU,
        zIndex: yU
      }, oU);
      return (0, HU.jsxs)("div", {
        ref: hU,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [sU.here.length > 0 && (0, HU.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, HU.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, HU.jsx)(CU.e, {
              label: ZU("lobbyManage:here"),
              meta: mU.here.length
            }), OU >= lU.s && !rU && (0, HU.jsxs)(eU.N, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: VU.isPending("kickAll"),
              onClick: () => {
                aU(!0)
              },
              children: [(0, HU.jsx)(pU.c, {
                name: "person-falling-burst"
              }), " ", ZU("lobbyManage:kickAll")]
            })]
          }), rU && OU >= lU.s && (0, HU.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, HU.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: ZU("lobbyManage:kickAllConfirm", {
                count: OU
              })
            }), (0, HU.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, HU.jsx)(eU.L, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  aU(!1), VU.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: ZU("lobbyManage:kickAll")
              }), (0, HU.jsx)(eU.g, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  aU(!1)
                },
                children: ZU("general:cancel")
              })]
            })]
          }), JU && (0, HU.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, HU.jsx)(bU, {
              status: JU
            })
          }), (0, HU.jsx)(xU, {
            names: sU.here,
            cap: sU.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: GU("here")
          })]
        }), sU.away.length > 0 && (0, HU.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, HU.jsx)(CU.e, {
            label: ZU("lobbyManage:notHere"),
            meta: sU.away.length
          }), (0, HU.jsx)(xU, {
            names: sU.away,
            cap: 5,
            filterFrom: null,
            moreLabel: ZU("lobbyManage:allCount", {
              count: sU.away.length
            }),
            reveal: null !== (RU = null === kU || void 0 === kU ? void 0 : kU.name) && void 0 !== RU ? RU : null,
            renderRow: GU("away")
          })]
        }), sU.banned.length > 0 && (0, HU.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, HU.jsx)(CU.e, {
            label: ZU("lobbyManage:banned"),
            meta: sU.banned.length
          }), (0, HU.jsx)(xU, {
            names: sU.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: ZU("lobbyManage:allCount", {
              count: sU.banned.length
            }),
            reveal: null !== (DU = null === kU || void 0 === kU ? void 0 : kU.name) && void 0 !== DU ? DU : null,
            renderRow: GU("banned")
          })]
        })]
      })
    }
    var LU = yU(5995),
      IU = yU(1985),
      BU = yU(39620),
      jU = yU(39640),
      SU = yU(39634),
      dU = yU(39628),
      uU = yU(39663),
      XU = yU(39649),
      EU = yU(39654);

    function WU(UU) {
      const oU = new Set;
      for (const yU of UU) oU.add(yU.toLowerCase());
      return oU
    }

    function cU(UU) {
      var oU, yU;
      let {
        state: RU,
        lobbyName: DU,
        listed: VU,
        isListed: kU,
        YF: MU,
        JG: ZU,
        statusOf: nU
      } = UU;
      const {
        t: TU,
        selectedLanguage: hU
      } = (0, PU.J)(), pU = (0, IU.m)(), mU = (0, FU.i)("players"), wU = null === mU.localId ? null : null !== (oU = null === (yU = mU.byId[mU.localId]) || void 0 === yU ? void 0 : yU.name) && void 0 !== oU ? oU : null, KU = (0, qU.useMemo)((() => (0, dU.k)(pU.friends, DU, RU.here.map((UU => UU.name)))), [pU.friends, DU, RU.here]), eU = new Map(KU.map((UU => [UU.friend.name.toLowerCase(), UU]))), lU = function(UU) {
        let {
          refused: oU,
          listed: yU,
          here: qU,
          friends: RU,
          excluded: DU
        } = UU;
        const VU = WU(DU),
          kU = UU => UU.filter((UU => {
            const oU = UU.toLowerCase();
            return !VU.has(oU) && (VU.add(oU), !0)
          }));
        return {
          added: [],
          refused: kU(oU),
          listed: kU(yU),
          suggested: kU([...qU, ...RU])
        }
      }({
        refused: RU.refused.map((UU => UU.name)),
        listed: VU,
        here: RU.here.map((UU => UU.name)),
        friends: KU.flatMap((UU => "here" === UU.place ? [] : [UU.friend.name])),
        excluded: [...null === wU ? [] : [wU], ...[...RU.here, ...RU.away].flatMap((UU => "none" === UU.role || (0, dU.o)(VU, UU.name) ? [] : [UU.name]))]
      }), [sU] = (0, qU.useState)(lU), [OU, JU] = (0, qU.useState)([]), GU = function(UU, oU, yU) {
        const qU = WU(yU),
          RU = WU([...yU, ...UU.refused, ...UU.listed, ...UU.suggested]),
          DU = yU => [...UU[yU].filter((UU => !qU.has(UU.toLowerCase()))), ...oU[yU].filter((UU => {
            const oU = UU.toLowerCase();
            return !RU.has(oU) && (RU.add(oU), !0)
          }))];
        return {
          added: [...yU],
          refused: DU("refused"),
          listed: DU("listed"),
          suggested: DU("suggested")
        }
      }(sU, lU, OU), QU = (UU, oU) => {
        var yU, qU;
        const DU = UU.toLowerCase(),
          VU = eU.get(DU),
          ZU = RU.here.find((UU => UU.name.toLowerCase() === DU)),
          PU = RU.refused.find((UU => UU.name.toLowerCase() === DU)),
          pU = null !== (yU = null === nU || void 0 === nU ? void 0 : nU(UU)) && void 0 !== yU ? yU : null;
        let mU = null;
        pU ? mU = (0, HU.jsx)(bU, {
          status: pU
        }) : PU ? mU = YU(TU, hU.code, "lobbyManage:triedToJoinAgo", PU.at, Date.now()) : VU && ZU ? mU = TU("lobbyManage:friendHere") : VU ? mU = "online" === VU.place ? TU("lobbyManage:friendOnline") : TU("lobbyManage:friend") : ZU && (mU = TU("lobbyManage:hereStatus"));
        let CU = null !== (qU = null === VU || void 0 === VU ? void 0 : VU.friend) && void 0 !== qU ? qU : (0, aU.f)(UU, null);
        return !VU && null !== ZU && void 0 !== ZU && ZU.id && (CU = (0, rU.e)(ZU.id, ZU.name).playerSocialPreview), (0, HU.jsx)(XU.c, {
          playerSocialPreview: CU,
          isFriend: void 0 !== VU,
          hideFriendBadge: !0,
          status: mU,
          zIndex: oU,
          NT: {
            on: kU(UU),
            onChange: oU => {
              MU(UU, oU)
            }
          }
        }, DU)
      }, AU = [...GU.added, ...GU.refused];
      return (0, HU.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, HU.jsx)(CU.e, {
          label: TU("worldSocial:whitelist"),
          meta: VU.length
        }), (0, HU.jsx)(EU.b, {
          label: TU("lobbyManage:add"),
          icon: "user-check",
          placeholder: TU("socialBar:enterPlayerName"),
          onSubmit: async UU => {
            const oU = await ZU(UU);
            return oU.ok && JU((oU => [UU, ...oU])), oU
          }
        }), AU.length > 0 && (0, HU.jsx)("div", {
          className: "PlayerRows",
          children: AU.map(((UU, oU) => QU(UU, AU.length - oU)))
        }), (0, HU.jsx)(xU, {
          names: GU.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: TU("lobbyManage:allOnWhitelist", {
            count: GU.listed.length
          }),
          renderRow: QU
        }), (0, HU.jsx)(xU, {
          names: GU.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: TU("lobbyManage:allCount", {
            count: GU.suggested.length
          }),
          renderRow: QU
        })]
      })
    }

    function iU(UU) {
      let {
        manage: oU,
        listing: yU
      } = UU;
      const {
        t: qU
      } = (0, PU.J)(), DU = (UU, yU) => ((0, RU.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: UU
      }), oU.send({
        type: "setListing",
        field: UU,
        value: yU
      }, `listing:${UU}`)), VU = UU => {
        const yU = oU.statusOf(`listing:${UU}`);
        return yU && !yU.ok && (0, HU.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, HU.jsx)(bU, {
            status: yU
          })
        })
      };
      return (0, HU.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, HU.jsx)(CU.e, {
          label: qU("lobbyManage:inWorldsList")
        }), (0, HU.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, HU.jsx)("div", {
            className: "SliderText",
            children: qU("lobbyManage:description")
          }), (0, HU.jsx)(NU, {
            value: yU.description,
            ariaLabel: qU("lobbyManage:description"),
            wide: !0,
            onSave: UU => DU("description", UU)
          })]
        }), VU("description"), (0, HU.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, HU.jsx)("div", {
            className: "SliderText",
            children: qU("lobbyManage:emojis")
          }), (0, HU.jsx)(NU, {
            value: yU.emojis,
            ariaLabel: qU("lobbyManage:emojis"),
            onSave: UU => DU("emojis", UU)
          })]
        }), VU("emojis"), (0, HU.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, HU.jsx)("div", {
            className: "SliderText",
            children: qU("lobbyManage:colour")
          }), (0, HU.jsx)(fU, {
            value: yU.colour,
            ariaLabel: qU("lobbyManage:colour"),
            onSave: UU => {
              DU("colour", UU)
            }
          })]
        }), VU("colour")]
      })
    }

    function fU(UU) {
      let {
        value: oU,
        ariaLabel: yU,
        onSave: RU
      } = UU;
      const DU = (0, qU.useRef)(null),
        VU = (0, qU.useRef)({
          value: oU,
          onSave: RU
        });
      VU.current = {
        value: oU,
        onSave: RU
      };
      const kU = (0, qU.useRef)(null),
        MU = (0, qU.useRef)(!1),
        ZU = UU => {
          MU.current && UU.value !== VU.current.value && UU.value !== kU.current && (kU.current = UU.value, VU.current.onSave(UU.value))
        };
      return (0, qU.useEffect)((() => {
        DU.current && document.activeElement !== DU.current && (DU.current.value = oU)
      }), [oU]), (0, qU.useEffect)((() => {
        const UU = DU.current,
          oU = () => {
            ZU(UU)
          };
        return UU.addEventListener("change", oU), () => {
          UU.removeEventListener("change", oU), ZU(UU)
        }
      }), []), (0, HU.jsx)("input", {
        ref: DU,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: oU,
        "aria-label": yU,
        onInput: () => {
          MU.current = !0
        },
        onBlur: UU => {
          ZU(UU.currentTarget)
        }
      })
    }

    function Uo(UU) {
      let {
        manage: oU
      } = UU;
      const {
        lobbyName: yU,
        shownLobbyName: qU
      } = (0, FU.i)("connectedGame");
      return oU.state.you.canSetVisibility && null !== yU ? (0, HU.jsx)(yo, {
        manage: oU,
        lobbyName: yU,
        worldCode: null !== qU && void 0 !== qU ? qU : yU
      }, yU) : (0, HU.jsx)(qo, {
        manage: oU,
        lobbyName: null !== yU && void 0 !== yU ? yU : ""
      })
    }

    function oo(UU) {
      return UU.map((UU => UU.toLowerCase())).sort().join(",")
    }

    function yo(UU) {
      var oU;
      let {
        manage: yU,
        lobbyName: DU,
        worldCode: VU
      } = UU;
      const {
        t: kU
      } = (0, PU.J)(), {
        settings: MU,
        loading: ZU,
        change: nU,
        retry: TU,
        refresh: hU
      } = (0, BU.i)(DU), pU = (0, IU.m)(), {
        state: wU
      } = yU, KU = (0, qU.useRef)(MU);
      KU.current = MU;
      const FU = oo(null !== (oU = wU.whitelist) && void 0 !== oU ? oU : []),
        lU = null !== wU.whitelist;
      (0, qU.useEffect)((() => {
        const UU = KU.current;
        null !== UU && (UU.visibility !== wU.visibility || lU && oo(UU.whitelist) !== FU) && hU()
      }), [wU.visibility, FU, lU, hU]);
      const sU = async (UU, oU) => {
        let yU = null;
        return await nU(UU, oU, {
          quiet: !0,
          onAnswer: UU => {
            yU = UU
          }
        }), yU
      }, rU = (UU, oU) => {
        null !== oU && "error" in oU && yU.showStatus(UU, {
          ok: !1,
          text: [kU(oU.error)]
        })
      }, aU = async UU => {
        if (null === MU || UU === MU.visibility) return;
        (0, RU.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: UU
        });
        const oU = "whitelist" === UU ? (0, dU.g)((0, dU.k)(pU.friends, DU, wU.here.map((UU => UU.name))), (0, uU.d)(DU), MU.whitelist) : [],
          yU = await sU({
            setVisibility: UU
          }, (oU => ({
            ...oU,
            visibility: UU
          })));
        rU("mode", yU), null === yU || "error" in yU || await (async UU => {
          for (const oU of (0, dU.p)(UU, LU.E))
            if (!await nU({
                whitelistAdd: oU
              }, (UU => (0, dU.t)(UU, oU, !0)))) return !1;
          return !0
        })(oU)
      }, OU = (0, qU.useMemo)((() => {
        var UU;
        if (null === MU) return [];
        const oU = null !== (UU = wU.whitelist) && void 0 !== UU ? UU : [];
        return [...oU.filter((UU => (0, dU.o)(MU.whitelist, UU))), ...MU.whitelist.filter((UU => !(0, dU.o)(oU, UU)))]
      }), [MU, wU.whitelist]), JU = yU.statusOf("mode");
      return (0, HU.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, HU.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, HU.jsx)(CU.e, {
            label: kU("worldSocial:whoCanJoin")
          }), null === MU && ZU && (0, HU.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, HU.jsx)(mU.b, {})
          }), null === MU && !ZU && (0, HU.jsx)(eU.g, {
            className: "SmallTextLight",
            onClick: TU,
            children: kU("worldSocial:loadFailed")
          }), null !== MU && (0, HU.jsx)(jU.b, {
            visibility: MU.visibility,
            onPick: UU => {
              aU(UU)
            }
          }), JU && (0, HU.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, HU.jsx)(bU, {
              status: JU
            })
          }), null !== MU && "private" !== MU.visibility && (0, HU.jsx)(SU.b, {
            worldCode: VU,
            message: null
          })]
        }), "whitelist" === (null === MU || void 0 === MU ? void 0 : MU.visibility) && (0, HU.jsx)(cU, {
          state: wU,
          lobbyName: DU,
          listed: OU,
          isListed: UU => (0, dU.o)(MU.whitelist, UU),
          YF: (UU, oU) => {
            (0, RU.reportAnalyticsClick)(oU ? {
              id: "lobby_manage.whitelist_add",
              value: "NT"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), sU(oU ? {
              whitelistAdd: [UU]
            } : {
              whitelistRemove: UU
            }, (yU => (0, dU.t)(yU, [UU], oU))).then((oU => {
              rU(`whitelist:${UU.toLowerCase()}`, oU)
            }))
          },
          JG: async UU => {
            (0, RU.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const oU = await sU({
              whitelistAdd: [UU]
            }, (oU => (0, dU.t)(oU, [UU], !0)));
            return null === oU ? {
              ok: !1,
              error: kU("worldSocial:changeFailed")
            } : "error" in oU ? {
              ok: !1,
              error: kU(oU.error)
            } : (0, dU.o)(oU.notFound, UU) ? {
              ok: !1,
              error: kU("lobbyManage:noPlayerCalled", {
                playerName: UU
              })
            } : {
              ok: !0
            }
          },
          statusOf: UU => yU.statusOf(`whitelist:${UU.toLowerCase()}`)
        }), "public" === (null === MU || void 0 === MU ? void 0 : MU.visibility) && null !== wU.listing && (0, HU.jsx)(iU, {
          manage: yU,
          listing: wU.listing
        })]
      })
    }

    function qo(UU) {
      var oU;
      let {
        manage: yU,
        lobbyName: qU
      } = UU;
      const {
        t: DU
      } = (0, PU.J)(), {
        state: VU
      } = yU, kU = nU(), MU = null !== (oU = VU.whitelist) && void 0 !== oU ? oU : [];
      return (0, HU.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, HU.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, HU.jsx)(CU.e, {
            label: DU("worldSocial:whoCanJoin")
          }), (0, HU.jsx)("div", {
            className: "LobbyManageModeText",
            children: DU(`worldSocial:${VU.visibility}`)
          })]
        }), "whitelist" === VU.visibility && VU.you.canEditWhitelist && (0, HU.jsx)(cU, {
          state: VU,
          lobbyName: qU,
          listed: MU,
          isListed: UU => {
            var oU;
            return null !== (oU = kU.get(UU.toLowerCase())) && void 0 !== oU ? oU : (0, dU.o)(MU, UU)
          },
          YF: (UU, oU) => {
            (0, RU.reportAnalyticsClick)(oU ? {
              id: "lobby_manage.whitelist_add",
              value: "NT"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const qU = UU.toLowerCase();
            kU.hold(qU, oU, yU.send(oU ? {
              type: "whitelistAdd",
              names: [UU]
            } : {
              type: "whitelistRemove",
              name: UU
            }, `whitelist:${qU}`))
          },
          JG: async UU => {
            (0, RU.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const oU = await yU.send({
              type: "whitelistAdd",
              names: [UU]
            }, "whitelist-field");
            return oU.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, HU.jsx)(QU.c, {
                text: oU.message
              })
            }
          },
          statusOf: UU => yU.statusOf(`whitelist:${UU.toLowerCase()}`)
        }), "public" === VU.visibility && null !== VU.listing && (0, HU.jsx)(iU, {
          manage: yU,
          listing: VU.listing
        })]
      })
    }
    var Ro = yU(6486),
      Do = yU(1695);
    const Vo = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const ko = (0, qU.memo)((function(UU) {
      var oU;
      let {
        rule: yU,
        value: qU,
        status: RU,
        pending: DU,
        hiddenNames: VU,
        Hx: kU,
        onAction: MU
      } = UU;
      const {
        t: ZU
      } = (0, PU.J)(), nU = UU => kU(yU, UU), TU = (UU, oU) => {
        MU(yU, UU, oU)
      }, hU = GU(ZU, yU.label, VU), pU = yU.info ? GU(ZU, yU.info, VU) : void 0, mU = yU.placeholder ? GU(ZU, yU.placeholder, VU) : void 0, CU = (null !== (oU = yU.options) && void 0 !== oU ? oU : []).map((UU => ({
        value: UU.value,
        label: GU(ZU, UU.label, VU)
      }))), wU = Math.max(0, ...CU.map((UU => function(UU) {
        let oU = 0;
        for (const yU of UU) oU += Vo.test(yU) ? 2 : 1;
        return oU
      }(UU.label)))), KU = RU && (0, HU.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, HU.jsx)(bU, {
          status: RU
        })
      }), FU = (0, HU.jsxs)("div", {
        className: "SliderText",
        children: [hU, void 0 !== pU && (0, HU.jsx)(Do.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: pU
        })]
      });
      return "toggle" === yU.kind ? (0, HU.jsxs)(HU.Fragment, {
        children: [(0, HU.jsx)(Ro.d, {
          label: hU,
          checked: !0 === qU,
          circleInfoText: pU,
          disabled: DU,
          onClick: nU
        }), KU]
      }) : "choice" === yU.kind && CU.length <= 3 ? (0, HU.jsxs)(HU.Fragment, {
        children: [(0, HU.jsx)(Ro.e, {
          label: hU,
          options: CU,
          value: String(qU),
          circleInfoText: pU,
          onChange: nU
        }), KU]
      }) : (0, HU.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [FU, "choice" === yU.kind && (0, HU.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": wU
          },
          children: (0, HU.jsx)(OU.c, {
            options: CU,
            value: String(qU),
            disabled: DU,
            revealOnOpen: !0,
            onChange: UU => {
              nU(UU.value)
            }
          })
        }), ("number" === yU.kind || "text" === yU.kind) && (0, HU.jsx)(NU, {
          value: null === qU ? "" : String(qU),
          placeholder: mU,
          ariaLabel: hU,
          onSave: UU => {
            const oU = UU.trim(),
              qU = Number(oU);
            return nU("number" === yU.kind && "" !== oU && Number.isFinite(qU) ? qU : oU)
          }
        }), "action" === yU.kind && (0, HU.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [CU.length > 3 && (0, HU.jsx)(OU.c, {
            options: CU,
            value: {
              value: "",
              label: null !== mU && void 0 !== mU ? mU : hU
            },
            disabled: DU,
            revealOnOpen: !0,
            onChange: UU => {
              TU(UU.value)
            }
          }), CU.length > 0 && CU.length <= 3 && CU.map((UU => (0, HU.jsx)(eU.g, {
            className: "SmallTextLight",
            disabled: DU,
            onClick: () => {
              TU(UU.value)
            },
            children: UU.label
          }, UU.value))), 0 === CU.length && (0, HU.jsx)(eU.g, {
            className: "SmallTextLight",
            disabled: DU,
            onClick: () => {
              TU()
            },
            children: null !== mU && void 0 !== mU ? mU : hU
          })]
        }), "names" === yU.kind && (0, HU.jsx)(Mo, {
          names: Array.isArray(qU) ? qU : [],
          pending: DU,
          onAction: TU
        }), KU]
      })
    }));

    function Mo(UU) {
      let {
        names: oU,
        pending: yU,
        onAction: RU
      } = UU;
      const {
        t: DU
      } = (0, PU.J)(), VU = (0, qU.useRef)(null), [kU, MU] = (0, qU.useState)(""), ZU = () => {
        const UU = kU.trim();
        "" !== UU && (RU(UU, "add"), VU.current && (VU.current.value = ""), MU(""))
      };
      return (0, HU.jsxs)("div", {
        className: "LobbyManageNames",
        children: [oU.map((UU => (0, HU.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, HU.jsx)("span", {
            className: "LobbyManageNameText",
            children: UU
          }), (0, HU.jsx)(eU.g, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: DU("lobbyManage:removeName", {
              name: UU
            }),
            disabled: yU,
            onClick: () => {
              RU(UU, "remove")
            },
            children: (0, HU.jsx)(pU.c, {
              name: "xmark"
            })
          })]
        }, UU))), (0, HU.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, HU.jsx)(AU.d, {
            domRef: VU,
            placeholderText: DU("lobbyManage:namePlaceholder"),
            ariaLabel: DU("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: UU => {
              MU(UU)
            },
            onEnter: ZU
          }), (0, HU.jsx)(eU.g, {
            className: "SmallTextLight",
            disabled: yU || "" === kU.trim(),
            onClick: ZU,
            children: DU("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Zo = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function no(UU, oU) {
      return Zo.map((yU => {
        let {
          group: qU,
          title: RU
        } = yU;
        const DU = UU.filter((UU => UU.group === qU && void 0 === UU.parent)).map((yU => {
          const qU = !0 === oU(yU) ? UU.filter((UU => UU.parent === yU.key)) : [];
          return {
            rule: yU,
            children: qU
          }
        }));
        return {
          group: qU,
          title: RU,
          items: DU
        }
      }))
    }

    function To(UU) {
      return UU.flatMap((UU => {
        let {
          items: oU
        } = UU;
        return oU.flatMap((UU => {
          let {
            rule: oU,
            children: yU
          } = UU;
          return [oU, ...yU]
        }))
      }))
    }

    function ho(UU) {
      let {
        manage: oU,
        rowsShown: yU
      } = UU;
      const {
        t: DU
      } = (0, PU.J)(), VU = (0, FU.i)("hiddenPlayerNames"), {
        rules: kU
      } = oU.state, MU = nU(), ZU = UU => {
        const oU = MU.get(UU.key);
        return void 0 === oU ? UU.value : oU
      }, TU = no(kU, ZU), [hU] = (0, qU.useState)((() => To(TU).map((UU => UU.key)))), pU = yU === 1 / 0 ? null : new Set(hU.slice(0, yU)), mU = UU => null === pU || pU.has(UU.key), {
        hold: wU
      } = MU, KU = (0, qU.useCallback)(((UU, yU) => {
        (0, RU.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: UU.key
        });
        const qU = oU.send({
          type: "setRule",
          key: UU.key,
          value: yU
        }, `rule:${UU.key}`);
        return wU(UU.key, yU, qU), qU
      }), [oU, wU]), eU = (0, qU.useCallback)(((UU, yU, qU) => {
        (0, RU.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: UU.key
        }), oU.send({
          type: "ruleAction",
          key: UU.key,
          ...void 0 === yU ? {} : {
            arg: yU
          },
          ...void 0 === qU ? {} : {
            op: qU
          }
        }, `rule:${UU.key}`, void 0 === qU ? DU("lobbyManage:setJustNow") : void 0)
      }), [oU, DU]), lU = UU => {
        const yU = `rule:${UU.key}`;
        return (0, HU.jsx)(ko, {
          rule: UU,
          value: ZU(UU),
          status: oU.statusOf(yU),
          pending: oU.isPending(yU),
          hiddenNames: VU,
          Hx: KU,
          onAction: eU
        }, UU.key)
      };
      return (0, HU.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: TU.map((UU => {
          let {
            group: oU,
            title: yU,
            items: RU
          } = UU;
          const VU = RU.filter((UU => {
            let {
              rule: oU
            } = UU;
            return mU(oU)
          }));
          return 0 === VU.length ? null : (0, HU.jsxs)(qU.Fragment, {
            children: [(0, HU.jsx)(CU.e, {
              label: DU(yU)
            }), VU.map((UU => {
              let {
                rule: oU,
                children: yU
              } = UU;
              return 0 === yU.length ? lU(oU) : (0, HU.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [lU(oU), yU.filter(mU).map(lU)]
              }, oU.key)
            }))]
          }, oU)
        }))
      })
    }
    const Po = {
        players: {
          icon: "user-group",
          title: "lobbyManage:players"
        },
        joining: {
          icon: "door-open",
          title: "lobbyManage:joining"
        },
        rules: {
          icon: "list",
          title: "lobbyManage:rules"
        },
        leaderboard: {
          icon: "trophy",
          title: "lobbyManage:leaderboard"
        }
      },
      po = 5,
      mo = (0, qU.memo)((function(UU) {
        let {
          page: oU,
          manage: yU,
          leaderboard: RU,
          focusRequest: DU,
          onFocused: VU,
          ruleRowsShown: kU
        } = UU;
        return "leaderboard" === oU ? (0, HU.jsx)(qU.Suspense, {
          fallback: (0, HU.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, HU.jsx)(mU.b, {})
          }),
          children: RU
        }) : "joining" === oU ? (0, HU.jsx)(Uo, {
          manage: yU
        }) : "rules" === oU ? (0, HU.jsx)(ho, {
          manage: yU,
          rowsShown: kU
        }) : (0, HU.jsx)(gU, {
          manage: yU,
          focusRequest: DU,
          onFocused: VU
        })
      }));

    function Co(UU) {
      let {
        page: oU
      } = UU;
      const {
        t: yU
      } = (0, PU.J)(), qU = Po[oU];
      return (0, HU.jsxs)(HU.Fragment, {
        children: [(0, HU.jsx)(pU.c, {
          name: qU.icon
        }), " ", (0, HU.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: yU(qU.title)
        })]
      })
    }

    function wo(UU) {
      var oU;
      const {
        t: yU
      } = (0, PU.J)(), {
        pages: DU,
        landing: VU
      } = UU, MU = (0, qU.useRef)(null), ZU = (0, qU.useRef)(null), nU = (0, qU.useRef)(null), TU = (0, qU.useRef)(new Map), [pU, mU] = (0, qU.useState)(null), FU = (0, qU.useRef)(pU), eU = (0, qU.useRef)(0), [lU, sU] = (0, qU.useState)(DU[0]), rU = null !== pU && void 0 !== pU ? pU : DU.includes(lU) ? lU : DU[0], [aU] = (0, qU.useState)(null !== (oU = null === VU || void 0 === VU ? void 0 : VU.page) && void 0 !== oU ? oU : null), OU = null !== aU && DU.includes(aU) ? [aU, ...DU.filter((UU => UU !== aU))] : DU, [JU] = (0, qU.useState)((() => {
        const oU = To(no(UU.manage.state.rules, (UU => UU.value)));
        return Math.max(1, Math.ceil(oU.length / po))
      })), GU = OU.flatMap((UU => "rules" === UU ? Array(JU).fill(UU) : [UU])), YU = function(UU, oU) {
        const [yU, RU] = (0, qU.useState)(UU), DU = yU >= oU;
        return DU && yU !== 1 / 0 && RU(1 / 0), (0, qU.useLayoutEffect)((() => {
          if (DU) return;
          let UU = !0;
          return (0, KU.g)().then((() => {
            UU && RU((UU => UU + 1))
          })), () => {
            UU = !1
          }
        }), [yU, DU]), DU ? 1 / 0 : yU
      }(1, GU.length), QU = GU.slice(0, YU), AU = new Set(QU), bU = YU < GU.length, xU = bU ? QU.filter((UU => "rules" === UU)).length * po : 1 / 0, NU = (0, qU.useRef)(UU.focusRequest);
      NU.current = UU.focusRequest;
      const zU = UU => {
          FU.current = UU, mU(UU)
        },
        vU = () => {
          var UU, oU;
          MU.current.style.scrollPaddingTop = `${null!==(UU=null===(oU=nU.current)||void 0===oU?void 0:oU.offsetHeight)&&void 0!==UU?UU:0}px`
        },
        tU = UU => {
          const oU = MU.current,
            yU = TU.current.get(UU);
          if (void 0 === yU) return;
          const qU = document.activeElement,
            RU = NU.current,
            DU = null === RU ? null : yU.querySelector(`[data-lobby-manage-row="${CSS.escape(RU.name)}"]`);
          vU(), qU instanceof HTMLElement && null !== DU && void 0 !== DU && DU.contains(qU) ? qU.scrollIntoView({
            block: "center"
          }) : null === yU.previousElementSibling ? oU.scrollTop = 0 : yU.scrollIntoView({
            block: "start"
          }), eU.current = oU.scrollTop
        },
        gU = UU => {
          (0, RU.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: UU
          }), zU(UU), tU(UU)
        },
        LU = () => {
          var UU, oU;
          const yU = MU.current,
            qU = yU.getBoundingClientRect().top + (null !== (UU = null === (oU = nU.current) || void 0 === oU ? void 0 : oU.offsetHeight) && void 0 !== UU ? UU : 0),
            RU = DU.map((UU => {
              var oU, yU;
              return (null !== (oU = null === (yU = TU.current.get(UU)) || void 0 === yU ? void 0 : yU.getBoundingClientRect().top) && void 0 !== oU ? oU : 1 / 0) - qU
            })),
            VU = !bU && yU.scrollTop + yU.clientHeight >= yU.scrollHeight - 1;
          sU(DU[(0, kU.m)(RU, VU)])
        },
        IU = () => {
          null !== FU.current && (zU(null), LU())
        };
      (0, qU.useLayoutEffect)((() => {
        null !== VU && DU.includes(VU.page) && gU(VU.page)
      }), [null === VU || void 0 === VU ? void 0 : VU.seq]), (0, qU.useLayoutEffect)((() => {
        null === FU.current || DU.includes(FU.current) || IU()
      }));
      const {
        onFocused: BU
      } = UU, jU = (0, qU.useCallback)((UU => {
        null !== FU.current && tU(FU.current), BU(UU)
      }), [BU]);
      (0, qU.useLayoutEffect)((() => {
        const UU = FU.current;
        null !== UU && (!bU || DU.indexOf(GU[YU - 1]) < DU.indexOf(UU)) && tU(UU)
      }), [YU]), (0, qU.useEffect)((() => {
        const UU = new ResizeObserver((() => {
          null !== FU.current ? tU(FU.current) : vU()
        }));
        return UU.observe(MU.current), UU.observe(ZU.current), () => {
          UU.disconnect()
        }
      }), []), (0, qU.useLayoutEffect)((() => {
        const UU = nU.current,
          oU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SegmentedToggleOptionSelected");
        oU && (UU.scrollLeft = Math.min(oU.offsetLeft, Math.max(UU.scrollLeft, oU.offsetLeft + oU.offsetWidth - UU.clientWidth)))
      }), [rU]);
      return (0, HU.jsxs)("div", {
        ref: MU,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === FU.current ? LU() : Math.abs(MU.current.scrollTop - eU.current) > 1 && IU()
        },
        onClick: UU => {
          var oU;
          null !== (oU = nU.current) && void 0 !== oU && oU.contains(UU.target) || IU()
        },
        onFocus: UU => {
          var oU;
          const yU = null === FU.current ? null : TU.current.get(FU.current);
          !yU || yU.contains(UU.target) || null !== (oU = nU.current) && void 0 !== oU && oU.contains(UU.target) || IU()
        },
        children: [DU.length > 1 && (0, HU.jsx)("div", {
          ref: nU,
          className: "LobbyManageChips",
          children: (0, HU.jsx)(wU.d, {
            options: DU.map((UU => ({
              value: UU,
              label: (0, HU.jsx)(Co, {
                page: UU
              }),
              ariaLabel: yU(Po[UU].title)
            }))),
            value: rU,
            padTabs: "2",
            ariaLabel: yU("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: gU
          })
        }), (0, HU.jsx)("div", {
          ref: ZU,
          className: hU()("LobbyManageInner", {
            Staging: bU
          }),
          children: DU.filter((UU => AU.has(UU))).map((oU => {
            const yU = oU === pU;
            return (0, HU.jsxs)("section", {
              ref: UU => {
                UU ? TU.current.set(oU, UU) : TU.current.delete(oU)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": yU || void 0,
              children: [DU.length > 1 && (0, HU.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": yU || void 0,
                "data-pad-unavailable": yU || void 0,
                children: (0, HU.jsx)(CU.e, {
                  label: (0, HU.jsx)(Co, {
                    page: oU
                  })
                })
              }), (0, HU.jsx)(mo, {
                page: oU,
                manage: UU.manage,
                leaderboard: UU.leaderboard,
                focusRequest: UU.focusRequest,
                onFocused: jU,
                ruleRowsShown: "rules" === oU ? xU : 1 / 0
              })]
            }, oU)
          }))
        })]
      })
    }

    function Ko(UU) {
      return void 0 === (null === UU || void 0 === UU ? void 0 : UU.page) ? null : {
        page: UU.page,
        seq: UU.seq
      }
    }

    function Fo(UU) {
      let {
        leaderboard: oU
      } = UU;
      const yU = function() {
          const UU = (0, MU.g)("lobbyManage"),
            [oU, yU] = (0, qU.useReducer)((UU => UU + 1), 0),
            [RU] = (0, qU.useState)((() => new ZU.d(yU)));
          return (0, qU.useEffect)((() => {
            const UU = RU.nextDeadline();
            if (null === UU) return;
            const oU = setTimeout((() => {
              RU.expire(Date.now()), yU()
            }), Math.max(0, UU - Date.now()));
            return () => {
              clearTimeout(oU)
            }
          })), (0, qU.useMemo)((() => null === UU ? null : {
            state: UU,
            send: (UU, oU, qU) => {
              const DU = RU.send(UU, oU, null !== qU && void 0 !== qU ? qU : null);
              return yU(), DU
            },
            statusOf: UU => RU.statusOf(UU, Date.now()),
            showStatus: (UU, oU) => {
              RU.show(UU, oU)
            },
            isPending: UU => RU.isPending(UU)
          }), [UU, oU, RU])
        }(),
        nU = (0, kU.p)((0, DU.d)()),
        TU = (0, VU.i)(),
        [hU, PU] = (0, qU.useState)((() => Ko(TU))),
        [pU, mU] = (0, qU.useState)(null);
      return (0, qU.useEffect)((() => {
        null === TU && (0, RU.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, qU.useEffect)((() => {
        null !== TU && (PU((UU => (null === UU || void 0 === UU ? void 0 : UU.seq) === TU.seq ? UU : Ko(TU))), void 0 !== TU.focusName && "players" === TU.page ? mU({
          name: TU.focusName,
          seq: TU.seq
        }) : (0, VU.f)(TU.seq))
      }), [null === TU || void 0 === TU ? void 0 : TU.seq]), null === yU ? null : (0, HU.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, HU.jsx)(wo, {
          pages: (0, kU.i)(yU.state, nU),
          manage: yU,
          leaderboard: oU,
          focusRequest: pU,
          onFocused: VU.f,
          landing: hU
        })
      })
    }
  },
  39500: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => nU,
      f: () => MU
    });
    var qU = yU(1833),
      RU = yU(2367),
      DU = yU(2335);
    const VU = 1e4;
    let kU = 0;

    function MU(UU) {
      const oU = ++kU;
      return new Promise((yU => {
        const kU = oU => {
            MU(), clearTimeout(ZU), !1 === (null === oU || void 0 === oU ? void 0 : oU.ok) && (0, qU.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: UU.type
            }), yU(oU)
          },
          MU = RU.d.subscribe("lobbyManage", (UU => {
            const yU = function(UU, oU) {
              var yU;
              return null !== (yU = null === UU || void 0 === UU ? void 0 : UU.results.find((UU => UU.requestId === oU))) && void 0 !== yU ? yU : null
            }(UU, oU);
            null !== yU && kU(yU)
          })),
          ZU = setTimeout((() => {
            kU(null)
          }), VU);
        DU.gameBridge.send("lobbyManage", {
          ...UU,
          requestId: oU
        })
      }))
    }
    const ZU = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class nU {
      constructor(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU;
        this.onChange = UU, this.sendAction = oU, this.pending = new Map, this.statuses = new Map
      }
      send(UU, oU, yU) {
        var qU;
        return this.statuses.delete(oU), this.pending.set(oU, (null !== (qU = this.pending.get(oU)) && void 0 !== qU ? qU : 0) + 1), this.sendAction(UU).then((UU => {
          var qU;
          const RU = null !== UU && void 0 !== UU ? UU : {
              requestId: -1,
              ok: !1,
              message: ZU
            },
            DU = (null !== (qU = this.pending.get(oU)) && void 0 !== qU ? qU : 1) - 1;
          DU > 0 ? this.pending.set(oU, DU) : this.pending.delete(oU);
          const VU = !RU.ok || RU.message.length > 0 ? RU.message : null === yU ? null : [yU];
          return null !== VU && this.statuses.set(oU, {
            ok: RU.ok,
            text: VU,
            until: Date.now() + 4e3
          }), this.onChange(), RU
        }))
      }
      show(UU, oU) {
        this.statuses.set(UU, {
          ...oU,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(UU) {
        for (const [oU, yU] of this.statuses) yU.until <= UU && this.statuses.delete(oU)
      }
      nextDeadline() {
        let UU = null;
        for (const yU of this.statuses.values()) {
          var oU;
          UU = Math.min(null !== (oU = UU) && void 0 !== oU ? oU : 1 / 0, yU.until)
        }
        return UU
      }
      statusOf(UU, oU) {
        const yU = this.statuses.get(UU);
        return !yU || yU.until <= oU ? null : {
          ok: yU.ok,
          text: yU.text
        }
      }
      isPending(UU) {
        return this.pending.has(UU)
      }
    }
  },
  39504: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU,
      g: () => TU,
      h: () => nU,
      l: () => ZU,
      o: () => VU,
      s: () => qU,
      v: () => DU
    });
    const qU = 2;

    function RU(UU, oU, yU) {
      const qU = UU.filter((UU => UU.name !== oU)),
        RU = qU.filter((UU => "none" === UU.role)).sort(((UU, oU) => oU.at - UU.at)),
        DU = qU.filter((UU => "none" !== UU.role)).sort(((UU, oU) => yU.indexOf(UU.role) - yU.indexOf(oU.role) || oU.at - UU.at));
      return [...UU.some((UU => UU.name === oU)) && null !== oU ? [oU] : [], ...[...RU, ...DU].map((UU => UU.name))]
    }

    function DU(UU, oU) {
      const yU = UU.banned.map((UU => UU.name)),
        qU = new Set(yU);
      return {
        here: RU(UU.here, oU, UU.roles.map((UU => UU.role))),
        away: UU.away.filter((UU => !qU.has(UU.name))).map((UU => UU.name)),
        banned: yU
      }
    }

    function VU(UU, oU, yU) {
      const qU = new Set([...UU.here, ...UU.away, ...UU.banned]),
        RU = DU(oU, yU),
        VU = oU => {
          const yU = RU[oU].filter((UU => !qU.has(UU)));
          for (const UU of yU) qU.add(UU);
          return [...UU[oU], ...yU]
        };
      return {
        here: VU("here"),
        away: VU("away"),
        banned: VU("banned")
      }
    }

    function kU(UU, oU) {
      const yU = UU.here.find((UU => UU.name === oU));
      if (yU) return {
        section: "here",
        player: yU
      };
      const qU = UU.banned.find((UU => UU.name === oU));
      if (qU) return {
        section: "banned",
        bannedAt: qU.at
      };
      const RU = UU.away.find((UU => UU.name === oU));
      return RU ? {
        section: "away",
        player: RU
      } : {
        section: "gone"
      }
    }
    const MU = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function ZU(UU) {
      const oU = UU.can.roles.filter((oU => "none" !== oU || "none" !== UU.role));
      return oU.some((oU => oU !== UU.role)) ? oU : []
    }

    function nU(UU, oU) {
      if ("banned" === UU.section) return {
        ...MU,
        unban: !0
      };
      if ("gone" === UU.section) return MU;
      const {
        player: yU
      } = UU, qU = "here" === UU.section, RU = ZU(yU), DU = qU && oU && null !== yU.gamemode && yU.can.gamemode;
      return {
        gamemode: DU,
        roles: RU,
        fixedRole: 0 !== RU.length || "none" === yU.role && !DU ? null : yU.role,
        kick: qU && yU.can.kick,
        ban: yU.can.ban,
        unban: !1
      }
    }

    function TU(UU, oU) {
      return UU.here.filter((UU => UU.name !== oU && "none" === UU.role && UU.can.kick)).length
    }
  },
  39654: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => TU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(2028),
      kU = yU(1799),
      MU = yU(1812),
      ZU = yU(1721),
      nU = yU(1548);

    function TU(UU) {
      let {
        label: oU,
        icon: yU,
        placeholder: RU,
        onSubmit: TU
      } = UU;
      const hU = (0, qU.useRef)(null),
        [PU, pU] = (0, qU.useState)(""),
        [mU, CU] = (0, qU.useState)("Enter"),
        [wU, KU] = (0, qU.useState)(null);
      (0, qU.useEffect)((() => {
        if ("Success" !== mU && "Error" !== mU) return;
        const UU = setTimeout((() => {
          "Success" === mU && hU.current && (hU.current.value = "", pU("")), CU("Enter")
        }), "Success" === mU ? 1e3 : 4e3);
        return () => {
          clearTimeout(UU)
        }
      }), [mU]);
      const FU = () => {
        const UU = PU.trim();
        "" !== UU && "Enter" === mU && (CU("Loading"), TU(UU).then((UU => {
          hU.current && ("error" in UU ? null === UU.error ? CU("Enter") : (KU(UU.error), CU("Error")) : CU("Success"))
        })))
      };
      return (0, nU.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: UU => {
          UU.target === hU.current && "Escape" !== UU.key && UU.stopPropagation()
        },
        children: [(0, nU.jsxs)("div", {
          className: DU()("AddFriendBodyOverlay", `AddFriendBodyOverlay${mU}`),
          children: ["Loading" === mU && (0, nU.jsx)(MU.b, {}), "Success" === mU && (0, nU.jsx)(ZU.c, {
            name: "check"
          }), "Error" === mU && wU]
        }), (0, nU.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, nU.jsx)(VU.d, {
            className: "PlayerSearchInput",
            domRef: hU,
            maxLength: 32,
            placeholderText: RU,
            ariaLabel: RU,
            stopPropagation: !1,
            onValueChange: UU => {
              pU(UU)
            },
            onEnter: FU
          }), (0, nU.jsxs)(kU.e, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== mU || "" === PU.trim(),
            onClick: FU,
            children: [(0, nU.jsx)(ZU.c, {
              name: yU
            }), " ", oU]
          })]
        })]
      })
    }
  },
  39640: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => TU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(1440),
      kU = yU(1721),
      MU = yU(1548);
    const ZU = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      nU = ["unlisted", "public", "whitelist", "private"];

    function TU(UU) {
      let {
        visibility: oU,
        onPick: yU
      } = UU;
      const {
        t: RU
      } = (0, VU.J)(), TU = (0, qU.useRef)([]);
      return (0, MU.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": RU("worldSocial:whoCanJoin"),
        children: nU.map(((UU, qU) => {
          const VU = UU === oU;
          return (0, MU.jsxs)("button", {
            ref: UU => {
              TU.current[qU] = UU
            },
            type: "button",
            className: DU()("WorldSocialTile", {
              WorldSocialTileSelected: VU
            }),
            "aria-pressed": VU,
            tabIndex: VU ? 0 : -1,
            onKeyDown: UU => {
              ((UU, oU) => {
                const yU = "ArrowRight" === UU.key || "ArrowDown" === UU.key ? 1 : "ArrowLeft" === UU.key || "ArrowUp" === UU.key ? -1 : 0;
                var qU;
                0 !== yU && (UU.preventDefault(), null === (qU = TU.current[(oU + yU + nU.length) % nU.length]) || void 0 === qU || qU.focus())
              })(UU, qU)
            },
            onClick: () => {
              yU(UU)
            },
            children: [(0, MU.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, MU.jsx)(kU.c, {
                name: ZU[UU]
              })
            }), (0, MU.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, MU.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: RU(`worldSocial:${UU}`)
              }), (0, MU.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: RU(`worldSocial:${UU}Description`)
              })]
            })]
          }, UU)
        }))
      })
    }
  },
  39649: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => kU
    });
    var qU = yU(1440),
      RU = yU(4136),
      DU = yU(5675),
      VU = yU(1548);

    function kU(UU) {
      let {
        NT: oU,
        children: yU,
        ...kU
      } = UU;
      const {
        t: MU
      } = (0, qU.J)();
      return (0, VU.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          oU.onChange(!oU.on)
        },
        children: (0, VU.jsx)(RU.e, {
          ...kU,
          opensProfileCard: !1,
          children: (0, VU.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: UU => {
              UU.stopPropagation()
            },
            children: [yU, (0, VU.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, VU.jsx)(DU.c, {
                checked: oU.on,
                disabled: !1,
                ariaLabel: MU("worldSocial:letJoin", {
                  playerName: kU.playerSocialPreview.name
                }),
                onChange: UU => {
                  oU.onChange(UU.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  39634: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => pU
    });
    var qU = yU(68),
      RU = yU(1440),
      DU = yU(2251),
      VU = yU(99),
      kU = yU(21),
      MU = yU(1833),
      ZU = yU(4183),
      nU = yU(36325),
      TU = yU(1799),
      hU = yU(1721),
      PU = yU(1548);

    function pU(UU) {
      let {
        worldCode: oU,
        message: yU
      } = UU;
      const {
        t: pU
      } = (0, RU.J)(), {
        isTouchScreen: mU
      } = (0, kU.q)(["isTouchScreen"]), CU = VU.featureFlags.canUseInviteLinks, wU = (0, nU.i)(CU && null === yU), [KU, FU] = (0, ZU.j)(), eU = (0, qU.useRef)(null);
      if (null !== yU) return (0, PU.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, PU.jsx)(hU.c, {
          name: "lock"
        }), (0, PU.jsx)("span", {
          children: yU
        })]
      });
      const lU = CU ? wU : oU,
        sU = mU && CU && (0, ZU.e)();
      return (0, PU.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!CU && (0, PU.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: pU("worldSocial:worldCode")
        }), (0, PU.jsx)("input", {
          ref: eU,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== lU && void 0 !== lU ? lU : "",
          "aria-label": pU(CU ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: UU => {
            UU.currentTarget.select()
          }
        }), (0, PU.jsxs)(TU.e, {
          className: "WorldSocialCopy",
          disabled: null === lU,
          onClick: () => {
            null !== lU && (0, ZU.f)(lU, {
              useShareSheet: sU,
              onOutcome: UU => {
                if ((0, MU.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== UU || CU ? UU : "code"
                  }), "copied" === UU) FU();
                else if ("failed" === UU) {
                  var oU;
                  null === (oU = eU.current) || void 0 === oU || oU.focus(), DU.g.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, PU.jsx)(hU.c, {
            name: KU ? "check" : sU ? "up-from-bracket" : "copy"
          }), " ", pU(KU ? "general:copied" : sU ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  39642: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => PU,
      c: () => hU,
      f: () => TU
    });
    var qU = yU(718),
      RU = yU(1440),
      DU = yU(1985),
      VU = yU(4136),
      kU = yU(4087),
      MU = yU(1799),
      ZU = yU(39649),
      nU = yU(1548);

    function TU(UU, oU) {
      var yU;
      return {
        isError: !1,
        name: UU,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== oU && void 0 !== oU ? oU : {},
        nameColour: null !== (yU = null === oU || void 0 === oU ? void 0 : oU.nameColour) && void 0 !== yU ? yU : qU.b,
        location: {
          status: "offline"
        }
      }
    }

    function hU(UU) {
      let {
        player: oU,
        isFriend: yU = !1,
        status: qU,
        showLocation: MU = void 0 === qU,
        NT: TU,
        onSendFriendRequest: hU,
        actions: PU,
        zIndex: pU
      } = UU;
      const {
        t: mU
      } = (0, RU.J)();
      let CU = qU;
      null !== TU && void 0 !== TU && TU.on && (CU = (0, nU.jsxs)(nU.Fragment, {
        children: [null !== qU && void 0 !== qU ? qU : (0, nU.jsx)(kU.b, {
          socialPreview: oU
        }), (0, nU.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", mU("worldSocial:canJoin")]
        })]
      }));
      const wU = {
        playerSocialPreview: oU,
        isFriend: yU,
        hideFriendBadge: !0,
        onFriendRemoved: yU ? UU => {
          DU.c.removeFriendFromState(UU)
        } : void 0,
        status: CU,
        showLocation: MU,
        onSendFriendRequest: hU,
        zIndex: pU
      };
      return TU ? (0, nU.jsx)(ZU.c, {
        ...wU,
        NT: TU,
        children: PU
      }) : (0, nU.jsx)(VU.e, {
        ...wU,
        opensProfileCard: !1,
        children: PU || void 0
      })
    }

    function PU(UU) {
      let {
        row: oU,
        NT: yU,
        canInvite: qU,
        invited: DU,
        onInvite: VU,
        zIndex: kU
      } = UU;
      const {
        t: ZU
      } = (0, RU.J)(), TU = "online" === oU.place ? MU.e : MU.g;
      return (0, nU.jsx)(hU, {
        player: oU.friend,
        isFriend: !0,
        status: "here" === oU.place ? ZU("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        NT: yU,
        zIndex: kU,
        actions: qU && (0, nU.jsx)(TU, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: DU,
          onClick: VU,
          ariaLabel: `${ZU("worldSocial:invite")} ${oU.friend.name}`,
          children: ZU(DU ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  39620: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => MU,
      h: () => VU,
      i: () => ZU
    });
    var qU = yU(68),
      RU = yU(5962),
      DU = yU(2251);

    function VU(UU) {
      const oU = {
        lobbyName: UU,
        answer: null,
        response: RU.d.getSocialSettings(UU)
      };
      return oU.response.then((UU => {
        oU.answer = UU
      })), oU
    }
    const kU = new Map;

    function MU(UU) {
      kU.set(UU.lobbyName, UU)
    }

    function ZU(UU) {
      const [oU] = (0, qU.useState)((() => function(UU) {
        var oU;
        const yU = null !== (oU = kU.get(UU)) && void 0 !== oU ? oU : null;
        return null !== yU && void 0 !== yU && yU.answer && "error" in yU.answer ? null : yU
      }(UU))), [yU, VU] = (0, qU.useState)((() => null !== oU && void 0 !== oU && oU.answer && "settings" in oU.answer ? oU.answer.settings : null)), [MU, ZU] = (0, qU.useState)(!0), [nU, TU] = (0, qU.useState)(null !== yU), hU = (0, qU.useRef)(yU);
      hU.current = yU;
      const PU = (0, qU.useRef)(0),
        pU = (0, qU.useRef)(0),
        mU = (0, qU.useRef)(!1),
        CU = (0, qU.useRef)(!0),
        wU = (0, qU.useCallback)((async oU => {
          const yU = ++PU.current,
            qU = await (null !== oU && void 0 !== oU ? oU : RU.d.getSocialSettings(UU));
          CU.current && yU === PU.current && (TU(!0), ZU(!1), "error" in qU || VU(qU.settings))
        }), [UU]),
        KU = (0, qU.useCallback)((() => {
          ZU(!0), wU()
        }), [wU]),
        FU = (0, qU.useCallback)((() => {
          pU.current > 0 ? mU.current = !0 : wU()
        }), [wU]);
      (0, qU.useEffect)((() => (CU.current = !0, kU.delete(UU), ZU(!0), wU(null === oU || void 0 === oU ? void 0 : oU.response), () => {
        CU.current = !1
      })), [wU, UU, oU]);
      const eU = UU => {
        PU.current++, ZU(!1), hU.current = UU, VU(UU)
      };
      return {
        settings: yU,
        loading: MU,
        answered: nU,
        retry: KU,
        refresh: FU,
        change: async function(oU, yU) {
          let {
            quiet: qU = !1,
            onAnswer: VU
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const kU = hU.current;
          if (null === kU) return !1;
          eU(yU(kU)), pU.current > 0 && (mU.current = !0), pU.current++;
          const MU = await RU.d.setSocialSettings(UU, oU);
          pU.current--;
          const ZU = !("error" in MU);
          if (!CU.current) return ZU;
          if (null === VU || void 0 === VU || VU(MU), qU);
          else if ("error" in MU) DU.g.showMessage({
            translationKey: MU.error
          });
          else
            for (const UU of MU.notFound) DU.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: UU
              }
            });
          if (pU.current > 0) return ZU;
          const nU = mU.current;
          return mU.current = !1, !nU && "settings" in MU ? eU(MU.settings) : (nU || eU(kU), wU()), ZU
        }
      }
    }
  },
  39663: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => VU,
      g: () => DU
    });
    var qU = yU(183);
    const RU = new Map;

    function DU(UU, oU) {
      var yU;
      const qU = null !== (yU = RU.get(UU)) && void 0 !== yU ? yU : new Map;
      qU.set(oU, Date.now()), RU.set(UU, qU)
    }

    function VU(UU) {
      const oU = RU.get(UU);
      if (!oU) return [];
      const yU = Date.now();
      for (const [RU, DU] of oU) yU - DU >= qU.n && oU.delete(RU);
      return [...oU.keys()]
    }
  },
  39628: (UU, oU, yU) => {
    function qU(UU, oU) {
      const yU = oU.toLowerCase();
      for (const qU of UU)
        if (qU.toLowerCase() === yU) return !0;
      return !1
    }

    function RU(UU, oU, yU) {
      const RU = [],
        DU = [],
        VU = [];
      for (const kU of UU) !kU.isError && kU.name && ("inGame" === kU.location.status && kU.location.inLobbyName === oU || qU(yU, kU.name) ? DU.push({
        friend: kU,
        place: "here"
      }) : "offline" === kU.location.status ? VU.push({
        friend: kU,
        place: "offline"
      }) : RU.push({
        friend: kU,
        place: "online"
      }));
      return [...RU, ...DU, ...VU]
    }

    function DU(UU, oU, yU) {
      const RU = [],
        DU = UU.flatMap((UU => "here" === UU.place ? [UU.friend.name] : []));
      for (const VU of [...DU, ...oU]) qU(RU, VU) || qU(yU, VU) || RU.push(VU);
      return RU
    }

    function VU(UU, oU) {
      return null === UU || void 0 === UU || !UU.canManage || qU(UU.whitelist, oU) ? "none" : "whitelist" === UU.visibility ? "required" : "quiet"
    }

    function kU(UU) {
      if (null === UU) return !0;
      const {
        visibility: oU
      } = UU;
      return "public" === oU || "unlisted" === oU || "whitelist" === oU && UU.canManage
    }

    function MU(UU, oU, yU) {
      if (yU) {
        const yU = oU.filter((oU => !qU(UU.whitelist, oU)));
        return {
          ...UU,
          whitelist: [...UU.whitelist, ...yU]
        }
      }
      return {
        ...UU,
        whitelist: UU.whitelist.filter((UU => !qU(oU, UU)))
      }
    }

    function ZU(UU, oU) {
      const yU = [];
      for (let qU = 0; qU < UU.length; qU += oU) yU.push(UU.slice(qU, qU + oU));
      return yU
    }
    yU.d(oU, {
      c: () => kU,
      g: () => DU,
      k: () => RU,
      o: () => qU,
      p: () => ZU,
      r: () => VU,
      t: () => MU
    })
  },
  39891: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => DU
    });
    var qU = yU(68),
      RU = yU(3761);

    function DU() {
      const UU = (0, RU.g)("lobbyLeaderboardInfo");
      return (0, qU.useMemo)((() => function(UU) {
        if (null === UU) return null;
        const oU = Object.entries(UU),
          yU = oU.filter((UU => {
            let [, oU] = UU;
            return void 0 !== oU
          }));
        if (yU.length === oU.length) return UU;
        const qU = Object.fromEntries(yU),
          RU = Object.keys(UU).filter((UU => !Object.hasOwn(qU, UU)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${RU.join(", ")}`), qU
      }(UU)), [UU])
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);