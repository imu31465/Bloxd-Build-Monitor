export const id = 333;
export const ids = [333];
export const modules = {
  45064: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      LobbyManageView: () => Lj
    });
    var nU = eU(70),
      FU = eU(2004),
      OU = eU(42778),
      pU = eU(4364),
      KU = eU(4371),
      TU = eU(42635),
      wU = eU(1406),
      qU = eU.n(wU),
      uU = eU(1527),
      AU = eU(39454),
      lU = eU(1899),
      JU = eU(1985),
      WU = eU(2207);
    var aU = eU(2742),
      zU = eU(5611),
      fU = eU(1979),
      tU = eU(42292),
      HU = eU(5468),
      DU = eU(5618),
      RU = eU(2736),
      LU = eU(42529),
      SU = eU(2240),
      cU = eU(5339),
      NU = eU(474);

    function XU(UU, jU, eU) {
      return jU.map((jU => {
        if ("string" === typeof jU) return jU;
        const nU = "str" in jU ? jU.str : jU;
        return "string" === typeof nU ? nU : "entityName" in nU ? nU.entityName : "translationKey" in nU ? UU(nU.translationKey, (0, uU.x)(nU.params, eU)) : ""
      })).join("")
    }

    function oU(UU, jU, eU, nU, FU) {
      return FU - nU < 6e4 ? UU(`${eU}JustNow`) : UU(eU, {
        time: (0, NU.$)((0, uU.t)(jU, eU), nU, FU)
      })
    }
    var EU = eU(2648),
      BU = eU(2351),
      ZU = eU(1435);

    function rU(UU) {
      let {
        status: jU
      } = UU;
      return (0, ZU.jsx)("span", {
        className: qU()("LobbyManageStatus", {
          LobbyManageStatusRefused: !jU.ok
        }),
        children: (0, ZU.jsx)(EU.c, {
          text: jU.text
        })
      })
    }

    function YU(UU) {
      let {
        names: jU,
        cap: eU,
        filterFrom: FU,
        moreLabel: OU,
        reveal: pU = null,
        renderRow: KU
      } = UU;
      const {
        t: TU
      } = (0, uU.P)(), [wU, qU] = (0, nU.useState)(!1), [AU, JU] = (0, nU.useState)(""), WU = wU || null !== pU && jU.indexOf(pU) >= eU, aU = (WU || jU.length <= eU) && null !== FU && jU.length > FU, fU = AU.trim().toLowerCase();
      let tU = WU ? jU : jU.slice(0, eU);
      return aU && "" !== fU && (tU = tU.filter((UU => UU.toLowerCase().includes(fU)))), (0, ZU.jsxs)(ZU.Fragment, {
        children: [aU && (0, ZU.jsx)(BU.c, {
          className: "LobbyManageFilter",
          placeholderText: TU("lobbyManage:findName"),
          ariaLabel: TU("lobbyManage:findName"),
          onValueChange: UU => {
            JU(UU)
          }
        }), tU.length > 0 && (0, ZU.jsx)("div", {
          className: "PlayerRows",
          children: tU.map(((UU, jU) => KU(UU, tU.length - jU)))
        }), !WU && jU.length > eU && (0, ZU.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, ZU.jsx)(zU.g, {
            label: (0, ZU.jsxs)(ZU.Fragment, {
              children: [OU, " ", (0, ZU.jsx)(lU.c, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              qU(!0)
            }
          })
        })]
      })
    }

    function IU(UU) {
      let {
        value: jU,
        placeholder: eU,
        ariaLabel: FU,
        maxLength: OU,
        wide: pU = !1,
        onSave: KU
      } = UU;
      const TU = (0, nU.useRef)(null),
        [wU, uU] = (0, nU.useState)(0),
        AU = (0, nU.useRef)(!0),
        lU = (0, nU.useRef)(null),
        JU = (0, nU.useRef)({
          value: jU,
          onSave: KU
        });
      JU.current = {
        value: jU,
        onSave: KU
      };
      const WU = () => {
        const UU = lU.current;
        lU.current = null, null !== UU && UU !== JU.current.value && JU.current.onSave(UU).then((() => {
          AU.current && uU((UU => UU + 1))
        }))
      };
      return (0, nU.useEffect)((() => {
        null === lU.current && TU.current && (TU.current.value = jU)
      }), [jU, wU]), (0, nU.useEffect)((() => () => {
        AU.current = !1, WU()
      }), []), (0, ZU.jsx)("div", {
        className: qU()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: pU
        }),
        onBlur: WU,
        children: (0, ZU.jsx)(BU.c, {
          domRef: TU,
          defaultValue: jU,
          placeholderText: eU,
          ariaLabel: FU,
          maxLength: OU,
          onValueChange: UU => {
            lU.current = UU
          },
          onEnter: WU
        })
      })
    }
    const GU = ["mod", "coOwner"],
      hU = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function VU(UU) {
      var jU, eU, OU, pU;
      let {
        name: KU,
        place: wU,
        openedIn: qU,
        isYou: AU,
        manage: JU,
        hiddenNames: WU,
        zIndex: aU
      } = UU;
      const {
        t: zU,
        selectedLanguage: NU
      } = (0, uU.P)(), [EU, BU] = (0, nU.useState)(null), {
        state: YU
      } = JU, IU = `player:${KU}`, VU = (0, tU.g)(wU, null !== YU.gamemodes), yU = JU.statusOf(IU), iU = JU.isPending(IU), gU = (0, TU.f)(), QU = Date.now(), CU = UU => {
        var jU, eU;
        return null !== (jU = null === (eU = (UU => YU.roles.find((jU => jU.role === UU)))(UU)) || void 0 === eU ? void 0 : eU.label) && void 0 !== jU ? jU : UU
      }, mU = UU => {
        const jU = hU[UU];
        return void 0 === jU ? void 0 : zU(jU)
      }, kU = "here" === wU.section || "away" === wU.section ? wU.player : null, sU = null !== (jU = gU.get("role")) && void 0 !== jU ? jU : null === kU || void 0 === kU ? void 0 : kU.role, bU = "here" === wU.section ? wU.player.id : null, MU = (0, RU.d)(KU), xU = null === bU ? null !== (eU = (0, DU.e)(KU)) && void 0 !== eU ? eU : (0, LU.i)(KU, null) : (0, DU.i)(bU, KU).playerSocialPreview, vU = function() {
        JU.send(...arguments)
      }, PU = (UU, jU) => {
        gU.hold("role", UU, JU.send({
          type: "setRole",
          name: KU,
          role: UU
        }, IU, jU))
      };
      let dU = null;
      if ("ban" === (null === EU || void 0 === EU ? void 0 : EU.kind)) dU = zU("lobbyManageEntry:banConfirm", {
        playerName: KU
      });
      else if ("role" === (null === EU || void 0 === EU ? void 0 : EU.kind)) {
        var Uj;
        dU = `${zU("lobbyManage:roleConfirm",{playerName:KU,role:CU(EU.role)})} ${null!==(Uj=mU(EU.role))&&void 0!==Uj?Uj:""}`
      } else if (yU) dU = (0, ZU.jsx)(rU, {
        status: yU
      });
      else if (AU) dU = zU("lobbyManage:you");
      else if ("here" === wU.section) "none" === wU.player.role && QU - wU.player.at < 6e5 && (dU = oU(zU, NU.code, "lobbyManage:joinedAgo", wU.player.at, QU));
      else if ("away" === wU.section) {
        if (wU.player.at > 0) {
          const UU = "kicked" === wU.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          dU = oU(zU, NU.code, UU, wU.player.at, QU)
        }
      } else "banned" === wU.section ? null !== wU.bannedAt && (dU = oU(zU, NU.code, "lobbyManage:bannedAgo", wU.bannedAt, QU)) : "banned" === qU && (dU = zU("lobbyManageEntry:unbanned"));
      return (0, ZU.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": KU,
        children: (0, ZU.jsxs)(HU.f, {
          playerSocialPreview: xU,
          isFriend: MU,
          onFriendRemoved: UU => {
            SU.d.removeFriendFromState(UU)
          },
          status: dU,
          opensProfileCard: !AU && (0, DU.m)(!0, KU, WU),
          zIndex: aU,
          children: [null !== EU && (0, ZU.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === EU.kind && (0, ZU.jsxs)(fU.T, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                BU(null), vU({
                  type: "ban",
                  name: KU
                }, IU)
              },
              children: [(0, ZU.jsx)(lU.c, {
                name: "gavel"
              }), (0, ZU.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: zU("lobbyManageEntry:ban")
              })]
            }), "role" === EU.kind && (0, ZU.jsx)(fU.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: EU.role
              },
              onClick: () => {
                BU(null), PU(EU.role)
              },
              children: zU("lobbyManage:makeRole", {
                role: CU(EU.role)
              })
            }), (0, ZU.jsx)(fU.i, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                BU(null)
              },
              children: zU("general:cancel")
            })]
          }), null === EU && (0, ZU.jsxs)(ZU.Fragment, {
            children: [(0, ZU.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [VU.gamemode && null !== kU && (0, ZU.jsx)(cU.e, {
                options: (null !== (OU = YU.gamemodes) && void 0 !== OU ? OU : []).map((UU => ({
                  value: UU.value,
                  label: XU(zU, UU.label, WU)
                }))),
                value: null !== (pU = gU.get("gamemode")) && void 0 !== pU ? pU : kU.gamemode,
                disabled: iU,
                revealOnOpen: !0,
                onChange: UU => {
                  (0, FU.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: UU.value
                  }), gU.hold("gamemode", UU.value, JU.send({
                    type: "setGamemode",
                    name: KU,
                    gamemode: UU.value
                  }, IU))
                }
              }), VU.roles.length > 0 && null !== kU && (0, ZU.jsx)(cU.e, {
                options: [...YU.roles].reverse().filter((UU => VU.roles.includes(UU.role))).map((UU => ({
                  value: UU.role,
                  label: UU.label
                }))),
                value: "none" === sU ? void 0 : sU,
                placeholder: zU("lobbyManageEntry:giveRole"),
                disabled: iU,
                revealOnOpen: !0,
                onChange: UU => {
                  var jU;
                  (jU = UU.value) !== (null === kU || void 0 === kU ? void 0 : kU.role) && (GU.includes(jU) ? BU({
                    kind: "role",
                    role: jU
                  }) : ((0, FU.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: jU
                  }), PU(jU, mU(jU))))
                }
              }), null !== VU.fixedRole && (0, ZU.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: CU(VU.fixedRole)
              })]
            }), (0, ZU.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [VU.kick && (0, ZU.jsxs)(fU.i, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${zU("lobbyManageEntry:kick")} ${KU}`,
                disabled: iU,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  vU({
                    type: "kick",
                    name: KU
                  }, IU)
                },
                children: [(0, ZU.jsx)(lU.c, {
                  name: "person-falling-burst"
                }), (0, ZU.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: zU("lobbyManageEntry:kick")
                })]
              }), VU.ban && (0, ZU.jsxs)(fU.V, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${zU("lobbyManageEntry:ban")} ${KU}`,
                disabled: iU,
                padDestructive: !0,
                onClick: () => {
                  BU({
                    kind: "ban"
                  })
                },
                children: [(0, ZU.jsx)(lU.c, {
                  name: "gavel"
                }), (0, ZU.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: zU("lobbyManageEntry:ban")
                })]
              }), VU.unban && (0, ZU.jsxs)(fU.i, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${zU("lobbyManageEntry:unban")} ${KU}`,
                disabled: iU,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  vU({
                    type: "unban",
                    name: KU
                  }, IU)
                },
                children: [(0, ZU.jsx)(lU.c, {
                  name: "user-unlock"
                }), (0, ZU.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: zU("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var yU = eU(5716);

    function iU(UU) {
      var jU, eU, FU, OU;
      let {
        manage: pU,
        focusRequest: KU,
        onFocused: TU
      } = UU;
      const {
        t: wU
      } = (0, uU.P)(), qU = (0, aU.j)("players"), AU = (0, aU.j)("hiddenPlayerNames"), JU = (0, nU.useRef)(null), {
        state: WU
      } = pU, HU = null === qU.localId ? null : null !== (jU = null === (eU = qU.byId[qU.localId]) || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : null, [DU] = (0, nU.useState)((() => (0, tU.p)(WU, HU))), RU = (0, tU.j)(DU, WU, HU), [LU, SU] = (0, nU.useState)(!1), cU = (0, tU.f)(WU, HU), NU = pU.statusOf("kickAll");
      (0, nU.useEffect)((() => {
        var UU, jU;
        if (null === KU) return;
        const eU = null === (UU = JU.current) || void 0 === UU ? void 0 : UU.querySelector(`[data-lobby-manage-row="${CSS.escape(KU.name)}"]`);
        null === eU || void 0 === eU || eU.scrollIntoView({
          block: "center"
        }), null === eU || void 0 === eU || null === (jU = eU.querySelector(".ProfilePreview")) || void 0 === jU || jU.focus({
          preventScroll: !0
        }), TU(KU.seq)
      }), [null === KU || void 0 === KU ? void 0 : KU.seq]);
      const XU = UU => (jU, eU) => (0, ZU.jsx)(VU, {
        name: jU,
        place: (0, tU.b)(WU, jU),
        openedIn: UU,
        isYou: jU === HU,
        manage: pU,
        hiddenNames: AU,
        zIndex: eU
      }, jU);
      return (0, ZU.jsxs)("div", {
        ref: JU,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [RU.here.length > 0 && (0, ZU.jsxs)(yU.b, {
          className: "LobbyManageBox",
          children: [(0, ZU.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, ZU.jsx)(zU.g, {
              label: wU("lobbyManage:here"),
              meta: WU.here.length
            }), cU >= tU.n && !LU && (0, ZU.jsxs)(fU.V, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: pU.isPending("kickAll"),
              onClick: () => {
                SU(!0)
              },
              children: [(0, ZU.jsx)(lU.c, {
                name: "person-falling-burst"
              }), " ", wU("lobbyManage:kickAll")]
            })]
          }), LU && cU >= tU.n && (0, ZU.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, ZU.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: wU("lobbyManage:kickAllConfirm", {
                count: cU
              })
            }), (0, ZU.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, ZU.jsx)(fU.T, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  SU(!1), pU.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: wU("lobbyManage:kickAll")
              }), (0, ZU.jsx)(fU.i, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  SU(!1)
                },
                children: wU("general:cancel")
              })]
            })]
          }), NU && (0, ZU.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, ZU.jsx)(rU, {
              status: NU
            })
          }), (0, ZU.jsx)(YU, {
            names: RU.here,
            cap: RU.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: XU("here")
          })]
        }), RU.away.length > 0 && (0, ZU.jsxs)(yU.b, {
          className: "LobbyManageBox",
          children: [(0, ZU.jsx)(zU.g, {
            label: wU("lobbyManage:notHere"),
            meta: RU.away.length
          }), (0, ZU.jsx)(YU, {
            names: RU.away,
            cap: 5,
            filterFrom: null,
            moreLabel: wU("lobbyManage:allCount", {
              count: RU.away.length
            }),
            reveal: null !== (FU = null === KU || void 0 === KU ? void 0 : KU.name) && void 0 !== FU ? FU : null,
            renderRow: XU("away")
          })]
        }), RU.banned.length > 0 && (0, ZU.jsxs)(yU.b, {
          className: "LobbyManageBox",
          children: [(0, ZU.jsx)(zU.g, {
            label: wU("lobbyManage:banned"),
            meta: RU.banned.length
          }), (0, ZU.jsx)(YU, {
            names: RU.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: wU("lobbyManage:allCount", {
              count: RU.banned.length
            }),
            reveal: null !== (OU = null === KU || void 0 === KU ? void 0 : KU.name) && void 0 !== OU ? OU : null,
            renderRow: XU("banned")
          })]
        })]
      })
    }
    var gU = eU(7241),
      QU = eU(42510),
      CU = eU(42524),
      mU = eU(42519),
      kU = eU(42515),
      sU = eU(3153),
      bU = eU(42538),
      MU = eU(42545);

    function xU(UU) {
      const jU = new Set;
      for (const eU of UU) jU.add(eU.toLowerCase());
      return jU
    }

    function vU(UU) {
      var jU, eU;
      let {
        state: FU,
        lobbyName: OU,
        listed: pU,
        isListed: KU,
        PD: TU,
        dN: wU,
        statusOf: qU
      } = UU;
      const {
        t: AU,
        selectedLanguage: lU
      } = (0, uU.P)(), JU = (0, SU.i)(), WU = (0, aU.j)("players"), fU = null === WU.localId ? null : null !== (jU = null === (eU = WU.byId[WU.localId]) || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : null, tU = (0, nU.useMemo)((() => (0, kU.h)(JU.friends, OU, FU.here.map((UU => UU.name)))), [JU.friends, OU, FU.here]), HU = new Map(tU.map((UU => [UU.friend.name.toLowerCase(), UU]))), RU = function(UU) {
        let {
          refused: jU,
          listed: eU,
          here: nU,
          friends: FU,
          excluded: OU
        } = UU;
        const pU = xU(OU),
          KU = UU => UU.filter((UU => {
            const jU = UU.toLowerCase();
            return !pU.has(jU) && (pU.add(jU), !0)
          }));
        return {
          added: [],
          refused: KU(jU),
          listed: KU(eU),
          suggested: KU([...nU, ...FU])
        }
      }({
        refused: FU.refused.map((UU => UU.name)),
        listed: pU,
        here: FU.here.map((UU => UU.name)),
        friends: tU.flatMap((UU => "here" === UU.place ? [] : [UU.friend.name])),
        excluded: [...null === fU ? [] : [fU], ...[...FU.here, ...FU.away].flatMap((UU => "none" === UU.role || (0, kU.i)(pU, UU.name) ? [] : [UU.name]))]
      }), [cU] = (0, nU.useState)(RU), [NU, XU] = (0, nU.useState)([]), EU = function(UU, jU, eU) {
        const nU = xU(eU),
          FU = xU([...eU, ...UU.refused, ...UU.listed, ...UU.suggested]),
          OU = eU => [...UU[eU].filter((UU => !nU.has(UU.toLowerCase()))), ...jU[eU].filter((UU => {
            const jU = UU.toLowerCase();
            return !FU.has(jU) && (FU.add(jU), !0)
          }))];
        return {
          added: [...eU],
          refused: OU("refused"),
          listed: OU("listed"),
          suggested: OU("suggested")
        }
      }(cU, RU, NU), BU = (UU, jU) => {
        var eU, nU;
        const OU = UU.toLowerCase(),
          pU = HU.get(OU),
          wU = FU.here.find((UU => UU.name.toLowerCase() === OU)),
          uU = FU.refused.find((UU => UU.name.toLowerCase() === OU)),
          JU = null !== (eU = null === qU || void 0 === qU ? void 0 : qU(UU)) && void 0 !== eU ? eU : null;
        let WU = null;
        JU ? WU = (0, ZU.jsx)(rU, {
          status: JU
        }) : uU ? WU = oU(AU, lU.code, "lobbyManage:triedToJoinAgo", uU.at, Date.now()) : pU && wU ? WU = AU("lobbyManage:friendHere") : pU ? WU = "online" === pU.place ? AU("lobbyManage:friendOnline") : AU("lobbyManage:friend") : wU && (WU = AU("lobbyManage:hereStatus"));
        let aU = null !== (nU = null === pU || void 0 === pU ? void 0 : pU.friend) && void 0 !== nU ? nU : (0, LU.i)(UU, null);
        return !pU && null !== wU && void 0 !== wU && wU.id && (aU = (0, DU.i)(wU.id, wU.name).playerSocialPreview), (0, ZU.jsx)(bU.e, {
          playerSocialPreview: aU,
          isFriend: void 0 !== pU,
          hideFriendBadge: !0,
          status: WU,
          zIndex: jU,
          yu: {
            on: KU(UU),
            onChange: jU => {
              TU(UU, jU)
            }
          }
        }, OU)
      }, IU = [...EU.added, ...EU.refused];
      return (0, ZU.jsxs)(yU.b, {
        className: "LobbyManageBox",
        children: [(0, ZU.jsx)(zU.g, {
          label: AU("worldSocial:whitelist"),
          meta: pU.length
        }), (0, ZU.jsx)(MU.c, {
          label: AU("lobbyManage:add"),
          icon: "user-check",
          placeholder: AU("socialBar:enterPlayerName"),
          onSubmit: async UU => {
            const jU = await wU(UU);
            return jU.ok && XU((jU => [UU, ...jU])), jU
          }
        }), IU.length > 0 && (0, ZU.jsx)("div", {
          className: "PlayerRows",
          children: IU.map(((UU, jU) => BU(UU, IU.length - jU)))
        }), (0, ZU.jsx)(YU, {
          names: EU.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: AU("lobbyManage:allOnWhitelist", {
            count: EU.listed.length
          }),
          renderRow: BU
        }), (0, ZU.jsx)(YU, {
          names: EU.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: AU("lobbyManage:allCount", {
            count: EU.suggested.length
          }),
          renderRow: BU
        })]
      })
    }

    function PU(UU) {
      let {
        manage: jU,
        listing: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)(), OU = (UU, eU) => ((0, FU.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: UU
      }), jU.send({
        type: "setListing",
        field: UU,
        value: eU
      }, `listing:${UU}`)), pU = UU => {
        const eU = jU.statusOf(`listing:${UU}`);
        return eU && !eU.ok && (0, ZU.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, ZU.jsx)(rU, {
            status: eU
          })
        })
      };
      return (0, ZU.jsxs)(yU.b, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, ZU.jsx)(zU.g, {
          label: nU("lobbyManage:inWorldsList")
        }), (0, ZU.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ZU.jsx)("div", {
            className: "SliderText",
            children: nU("lobbyManage:description")
          }), (0, ZU.jsx)(IU, {
            value: eU.description,
            ariaLabel: nU("lobbyManage:description"),
            wide: !0,
            onSave: UU => OU("description", UU)
          })]
        }), pU("description"), (0, ZU.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ZU.jsx)("div", {
            className: "SliderText",
            children: nU("lobbyManage:emojis")
          }), (0, ZU.jsx)(IU, {
            value: eU.emojis,
            ariaLabel: nU("lobbyManage:emojis"),
            onSave: UU => OU("emojis", UU)
          })]
        }), pU("emojis"), (0, ZU.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ZU.jsx)("div", {
            className: "SliderText",
            children: nU("lobbyManage:colour")
          }), (0, ZU.jsx)(dU, {
            value: eU.colour,
            ariaLabel: nU("lobbyManage:colour"),
            onSave: UU => {
              OU("colour", UU)
            }
          })]
        }), pU("colour")]
      })
    }

    function dU(UU) {
      let {
        value: jU,
        ariaLabel: eU,
        onSave: FU
      } = UU;
      const OU = (0, nU.useRef)(null),
        pU = (0, nU.useRef)({
          value: jU,
          onSave: FU
        });
      pU.current = {
        value: jU,
        onSave: FU
      };
      const KU = (0, nU.useRef)(null),
        TU = (0, nU.useRef)(!1),
        wU = UU => {
          TU.current && UU.value !== pU.current.value && UU.value !== KU.current && (KU.current = UU.value, pU.current.onSave(UU.value))
        };
      return (0, nU.useEffect)((() => {
        OU.current && document.activeElement !== OU.current && (OU.current.value = jU)
      }), [jU]), (0, nU.useEffect)((() => {
        const UU = OU.current,
          jU = () => {
            wU(UU)
          };
        return UU.addEventListener("change", jU), () => {
          UU.removeEventListener("change", jU), wU(UU)
        }
      }), []), (0, ZU.jsx)("input", {
        ref: OU,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: jU,
        "aria-label": eU,
        onInput: () => {
          TU.current = !0
        },
        onBlur: UU => {
          wU(UU.currentTarget)
        }
      })
    }

    function Uj(UU) {
      let {
        manage: jU
      } = UU;
      const {
        lobbyName: eU,
        shownLobbyName: nU
      } = (0, aU.j)("connectedGame");
      return jU.state.you.canSetVisibility && null !== eU ? (0, ZU.jsx)(ej, {
        manage: jU,
        lobbyName: eU,
        worldCode: null !== nU && void 0 !== nU ? nU : eU
      }, eU) : (0, ZU.jsx)(nj, {
        manage: jU,
        lobbyName: null !== eU && void 0 !== eU ? eU : ""
      })
    }

    function jj(UU) {
      return UU.map((UU => UU.toLowerCase())).sort().join(",")
    }

    function ej(UU) {
      var jU;
      let {
        manage: eU,
        lobbyName: OU,
        worldCode: pU
      } = UU;
      const {
        t: KU
      } = (0, uU.P)(), {
        settings: TU,
        loading: wU,
        change: qU,
        retry: AU,
        refresh: lU
      } = (0, QU.h)(OU), WU = (0, SU.i)(), {
        state: aU
      } = eU, tU = (0, nU.useRef)(TU);
      tU.current = TU;
      const HU = jj(null !== (jU = aU.whitelist) && void 0 !== jU ? jU : []),
        DU = null !== aU.whitelist;
      (0, nU.useEffect)((() => {
        const UU = tU.current;
        null !== UU && (UU.visibility !== aU.visibility || DU && jj(UU.whitelist) !== HU) && lU()
      }), [aU.visibility, HU, DU, lU]);
      const RU = async (UU, jU) => {
        let eU = null;
        return await qU(UU, jU, {
          quiet: !0,
          onAnswer: UU => {
            eU = UU
          }
        }), eU
      }, LU = (UU, jU) => {
        null !== jU && "error" in jU && eU.showStatus(UU, {
          ok: !1,
          text: [KU(jU.error)]
        })
      }, cU = async UU => {
        if (null === TU || UU === TU.visibility) return;
        (0, FU.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: UU
        });
        const jU = "whitelist" === UU ? (0, kU.e)((0, kU.h)(WU.friends, OU, aU.here.map((UU => UU.name))), sU.g.getRecentlyInvited(OU), TU.whitelist) : [],
          eU = await RU({
            setVisibility: UU
          }, (jU => ({
            ...jU,
            visibility: UU
          })));
        LU("mode", eU), null === eU || "error" in eU || await (async UU => {
          for (const jU of (0, kU.m)(UU, gU.x))
            if (!await qU({
                whitelistAdd: jU
              }, (UU => (0, kU.p)(UU, jU, !0)))) return !1;
          return !0
        })(jU)
      }, NU = (0, nU.useMemo)((() => {
        var UU;
        if (null === TU) return [];
        const jU = null !== (UU = aU.whitelist) && void 0 !== UU ? UU : [];
        return [...jU.filter((UU => (0, kU.i)(TU.whitelist, UU))), ...TU.whitelist.filter((UU => !(0, kU.i)(jU, UU)))]
      }), [TU, aU.whitelist]), XU = eU.statusOf("mode");
      return (0, ZU.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ZU.jsxs)(yU.b, {
          className: "LobbyManageBox",
          children: [(0, ZU.jsx)(zU.g, {
            label: KU("worldSocial:whoCanJoin")
          }), null === TU && wU && (0, ZU.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ZU.jsx)(JU.e, {})
          }), null === TU && !wU && (0, ZU.jsx)(fU.i, {
            className: "SmallTextLight",
            onClick: AU,
            children: KU("worldSocial:loadFailed")
          }), null !== TU && (0, ZU.jsx)(CU.d, {
            visibility: TU.visibility,
            onPick: UU => {
              cU(UU)
            }
          }), XU && (0, ZU.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, ZU.jsx)(rU, {
              status: XU
            })
          }), null !== TU && "private" !== TU.visibility && (0, ZU.jsx)(mU.e, {
            worldCode: pU,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === TU || void 0 === TU ? void 0 : TU.visibility) && (0, ZU.jsx)(vU, {
          state: aU,
          lobbyName: OU,
          listed: NU,
          isListed: UU => (0, kU.i)(TU.whitelist, UU),
          PD: (UU, jU) => {
            (0, FU.reportAnalyticsClick)(jU ? {
              id: "lobby_manage.whitelist_add",
              value: "yu"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), RU(jU ? {
              whitelistAdd: [UU]
            } : {
              whitelistRemove: UU
            }, (eU => (0, kU.p)(eU, [UU], jU))).then((jU => {
              LU(`whitelist:${UU.toLowerCase()}`, jU)
            }))
          },
          dN: async UU => {
            (0, FU.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const jU = await RU({
              whitelistAdd: [UU]
            }, (jU => (0, kU.p)(jU, [UU], !0)));
            return null === jU ? {
              ok: !1,
              error: KU("worldSocial:changeFailed")
            } : "error" in jU ? {
              ok: !1,
              error: KU(jU.error)
            } : (0, kU.i)(jU.notFound, UU) ? {
              ok: !1,
              error: KU("lobbyManage:noPlayerCalled", {
                playerName: UU
              })
            } : {
              ok: !0
            }
          },
          statusOf: UU => eU.statusOf(`whitelist:${UU.toLowerCase()}`)
        }), "public" === (null === TU || void 0 === TU ? void 0 : TU.visibility) && null !== aU.listing && (0, ZU.jsx)(PU, {
          manage: eU,
          listing: aU.listing
        })]
      })
    }

    function nj(UU) {
      var jU;
      let {
        manage: eU,
        lobbyName: nU
      } = UU;
      const {
        t: OU
      } = (0, uU.P)(), {
        state: pU
      } = eU, KU = (0, TU.f)(), wU = null !== (jU = pU.whitelist) && void 0 !== jU ? jU : [];
      return (0, ZU.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ZU.jsxs)(yU.b, {
          className: "LobbyManageBox",
          children: [(0, ZU.jsx)(zU.g, {
            label: OU("worldSocial:whoCanJoin")
          }), (0, ZU.jsx)("div", {
            className: "LobbyManageModeText",
            children: OU(`worldSocial:${pU.visibility}`)
          })]
        }), "whitelist" === pU.visibility && pU.you.canEditWhitelist && (0, ZU.jsx)(vU, {
          state: pU,
          lobbyName: nU,
          listed: wU,
          isListed: UU => {
            var jU;
            return null !== (jU = KU.get(UU.toLowerCase())) && void 0 !== jU ? jU : (0, kU.i)(wU, UU)
          },
          PD: (UU, jU) => {
            (0, FU.reportAnalyticsClick)(jU ? {
              id: "lobby_manage.whitelist_add",
              value: "yu"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const nU = UU.toLowerCase();
            KU.hold(nU, jU, eU.send(jU ? {
              type: "whitelistAdd",
              names: [UU]
            } : {
              type: "whitelistRemove",
              name: UU
            }, `whitelist:${nU}`))
          },
          dN: async UU => {
            (0, FU.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const jU = await eU.send({
              type: "whitelistAdd",
              names: [UU]
            }, "whitelist-field");
            return jU.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, ZU.jsx)(EU.c, {
                text: jU.message
              })
            }
          },
          statusOf: UU => eU.statusOf(`whitelist:${UU.toLowerCase()}`)
        }), "public" === pU.visibility && null !== pU.listing && (0, ZU.jsx)(PU, {
          manage: eU,
          listing: pU.listing
        })]
      })
    }
    var Fj = eU(10450),
      Oj = eU(1863);
    const pj = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const Kj = (0, nU.memo)((function(UU) {
      var jU;
      let {
        rule: eU,
        value: nU,
        status: FU,
        pending: OU,
        hiddenNames: pU,
        pM: KU,
        onAction: TU
      } = UU;
      const {
        t: wU
      } = (0, uU.P)(), qU = UU => KU(eU, UU), AU = (UU, jU) => {
        TU(eU, UU, jU)
      }, lU = XU(wU, eU.label, pU), JU = eU.info ? XU(wU, eU.info, pU) : void 0, WU = eU.placeholder ? XU(wU, eU.placeholder, pU) : void 0, aU = (null !== (jU = eU.options) && void 0 !== jU ? jU : []).map((UU => ({
        value: UU.value,
        label: XU(wU, UU.label, pU)
      }))), zU = Math.max(0, ...aU.map((UU => function(UU) {
        let jU = 0;
        for (const eU of UU) jU += pj.test(eU) ? 2 : 1;
        return jU
      }(UU.label)))), tU = FU && (0, ZU.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, ZU.jsx)(rU, {
          status: FU
        })
      }), HU = (0, ZU.jsxs)("div", {
        className: "SliderText",
        children: [lU, void 0 !== JU && (0, ZU.jsx)(Oj.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: JU
        })]
      });
      return "toggle" === eU.kind ? (0, ZU.jsxs)(ZU.Fragment, {
        children: [(0, ZU.jsx)(Fj.e, {
          label: lU,
          checked: !0 === nU,
          circleInfoText: JU,
          disabled: OU,
          onClick: qU
        }), tU]
      }) : "choice" === eU.kind && aU.length <= 3 ? (0, ZU.jsxs)(ZU.Fragment, {
        children: [(0, ZU.jsx)(Fj.g, {
          label: lU,
          options: aU,
          value: String(nU),
          circleInfoText: JU,
          onChange: qU
        }), tU]
      }) : (0, ZU.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [HU, "choice" === eU.kind && (0, ZU.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": zU
          },
          children: (0, ZU.jsx)(cU.e, {
            options: aU,
            value: String(nU),
            disabled: OU,
            revealOnOpen: !0,
            onChange: UU => {
              qU(UU.value)
            }
          })
        }), ("number" === eU.kind || "text" === eU.kind) && (0, ZU.jsx)(IU, {
          value: null === nU ? "" : String(nU),
          placeholder: WU,
          ariaLabel: lU,
          onSave: UU => {
            const jU = UU.trim(),
              nU = Number(jU);
            return qU("number" === eU.kind && "" !== jU && Number.isFinite(nU) ? nU : jU)
          }
        }), "action" === eU.kind && (0, ZU.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [aU.length > 3 && (0, ZU.jsx)(cU.e, {
            options: aU,
            value: {
              value: "",
              label: null !== WU && void 0 !== WU ? WU : lU
            },
            disabled: OU,
            revealOnOpen: !0,
            onChange: UU => {
              AU(UU.value)
            }
          }), aU.length > 0 && aU.length <= 3 && aU.map((UU => (0, ZU.jsx)(fU.i, {
            className: "SmallTextLight",
            disabled: OU,
            onClick: () => {
              AU(UU.value)
            },
            children: UU.label
          }, UU.value))), 0 === aU.length && (0, ZU.jsx)(fU.i, {
            className: "SmallTextLight",
            disabled: OU,
            onClick: () => {
              AU()
            },
            children: null !== WU && void 0 !== WU ? WU : lU
          })]
        }), "names" === eU.kind && (0, ZU.jsx)(Tj, {
          names: Array.isArray(nU) ? nU : [],
          pending: OU,
          onAction: AU
        }), tU]
      })
    }));

    function Tj(UU) {
      let {
        names: jU,
        pending: eU,
        onAction: FU
      } = UU;
      const {
        t: OU
      } = (0, uU.P)(), pU = (0, nU.useRef)(null), [KU, TU] = (0, nU.useState)(""), wU = () => {
        const UU = KU.trim();
        "" !== UU && (FU(UU, "add"), pU.current && (pU.current.value = ""), TU(""))
      };
      return (0, ZU.jsxs)("div", {
        className: "LobbyManageNames",
        children: [jU.map((UU => (0, ZU.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, ZU.jsx)("span", {
            className: "LobbyManageNameText",
            children: UU
          }), (0, ZU.jsx)(fU.i, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: OU("lobbyManage:removeName", {
              name: UU
            }),
            disabled: eU,
            onClick: () => {
              FU(UU, "remove")
            },
            children: (0, ZU.jsx)(lU.c, {
              name: "xmark"
            })
          })]
        }, UU))), (0, ZU.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, ZU.jsx)(BU.c, {
            domRef: pU,
            placeholderText: OU("lobbyManage:namePlaceholder"),
            ariaLabel: OU("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: UU => {
              TU(UU)
            },
            onEnter: wU
          }), (0, ZU.jsx)(fU.i, {
            className: "SmallTextLight",
            disabled: eU || "" === KU.trim(),
            onClick: wU,
            children: OU("lobbyManage:addHere")
          })]
        })]
      })
    }
    const wj = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function qj(UU, jU) {
      return wj.map((eU => {
        let {
          group: nU,
          title: FU
        } = eU;
        const OU = UU.filter((UU => UU.group === nU && void 0 === UU.parent)).map((eU => {
          const nU = !0 === jU(eU) ? UU.filter((UU => UU.parent === eU.key)) : [];
          return {
            rule: eU,
            children: nU
          }
        }));
        return {
          group: nU,
          title: FU,
          items: OU
        }
      }))
    }

    function uj(UU) {
      return UU.flatMap((UU => {
        let {
          items: jU
        } = UU;
        return jU.flatMap((UU => {
          let {
            rule: jU,
            children: eU
          } = UU;
          return [jU, ...eU]
        }))
      }))
    }

    function Aj(UU) {
      let {
        manage: jU,
        rowsShown: eU
      } = UU;
      const {
        t: OU
      } = (0, uU.P)(), pU = (0, aU.j)("hiddenPlayerNames"), {
        rules: KU
      } = jU.state, wU = (0, TU.f)(), qU = UU => {
        const jU = wU.get(UU.key);
        return void 0 === jU ? UU.value : jU
      }, AU = qj(KU, qU), [lU] = (0, nU.useState)((() => uj(AU).map((UU => UU.key)))), JU = eU === 1 / 0 ? null : new Set(lU.slice(0, eU)), WU = UU => null === JU || JU.has(UU.key), {
        hold: fU
      } = wU, tU = (0, nU.useCallback)(((UU, eU) => {
        (0, FU.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: UU.key
        });
        const nU = jU.send({
          type: "setRule",
          key: UU.key,
          value: eU
        }, `rule:${UU.key}`);
        return fU(UU.key, eU, nU), nU
      }), [jU, fU]), HU = (0, nU.useCallback)(((UU, eU, nU) => {
        (0, FU.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: UU.key
        }), jU.send({
          type: "ruleAction",
          key: UU.key,
          ...void 0 === eU ? {} : {
            arg: eU
          },
          ...void 0 === nU ? {} : {
            op: nU
          }
        }, `rule:${UU.key}`, void 0 === nU ? OU("lobbyManage:setJustNow") : void 0)
      }), [jU, OU]), DU = UU => {
        const eU = `rule:${UU.key}`;
        return (0, ZU.jsx)(Kj, {
          rule: UU,
          value: qU(UU),
          status: jU.statusOf(eU),
          pending: jU.isPending(eU),
          hiddenNames: pU,
          pM: tU,
          onAction: HU
        }, UU.key)
      };
      return (0, ZU.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: AU.map((UU => {
          let {
            group: jU,
            title: eU,
            items: FU
          } = UU;
          const pU = FU.filter((UU => {
            let {
              rule: jU
            } = UU;
            return WU(jU)
          }));
          return 0 === pU.length ? null : (0, ZU.jsxs)(nU.Fragment, {
            children: [(0, ZU.jsx)(zU.g, {
              label: OU(eU)
            }), pU.map((UU => {
              let {
                rule: jU,
                children: eU
              } = UU;
              return 0 === eU.length ? DU(jU) : (0, ZU.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [DU(jU), eU.filter(WU).map(DU)]
              }, jU.key)
            }))]
          }, jU)
        }))
      })
    }
    var lj = eU(39164),
      Jj = eU(39160);

    function Wj(UU) {
      let {
        sectionRef: jU,
        held: eU,
        heading: nU,
        children: FU
      } = UU;
      return (0, ZU.jsxs)("section", {
        ref: jU,
        className: "ScrollSection",
        "data-pad-initial-area": eU || void 0,
        children: [nU && (0, ZU.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": eU || void 0,
          "data-pad-unavailable": eU || void 0,
          children: (0, ZU.jsx)(zU.g, {
            label: nU
          })
        }), FU]
      })
    }
    var aj = eU(44969);
    const zj = {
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
      fj = 5,
      tj = (0, nU.memo)((function(UU) {
        let {
          page: jU,
          manage: eU,
          leaderboard: FU,
          focusRequest: OU,
          onFocused: pU,
          ruleRowsShown: KU
        } = UU;
        return "leaderboard" === jU ? (0, ZU.jsx)(nU.Suspense, {
          fallback: (0, ZU.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ZU.jsx)(JU.e, {})
          }),
          children: FU
        }) : "joining" === jU ? (0, ZU.jsx)(Uj, {
          manage: eU
        }) : "rules" === jU ? (0, ZU.jsx)(Aj, {
          manage: eU,
          rowsShown: KU
        }) : (0, ZU.jsx)(iU, {
          manage: eU,
          focusRequest: OU,
          onFocused: pU
        })
      }));

    function Hj(UU) {
      let {
        page: jU
      } = UU;
      const {
        t: eU
      } = (0, uU.P)(), nU = zj[jU];
      return (0, ZU.jsxs)(ZU.Fragment, {
        children: [(0, ZU.jsx)(lU.c, {
          name: nU.icon
        }), " ", eU(nU.title)]
      })
    }

    function Dj(UU) {
      var jU;
      const {
        t: eU
      } = (0, uU.P)(), {
        pages: OU,
        landing: pU
      } = UU, KU = (0, nU.useRef)(null), TU = (0, nU.useRef)(null), wU = (0, nU.useRef)(null), [lU] = (0, nU.useState)(null !== (jU = null === pU || void 0 === pU ? void 0 : pU.page) && void 0 !== jU ? jU : null), JU = null !== lU && OU.includes(lU) ? [lU, ...OU.filter((UU => UU !== lU))] : OU, [aU] = (0, nU.useState)((() => {
        const jU = uj(qj(UU.manage.state.rules, (UU => UU.value)));
        return Math.max(1, Math.ceil(jU.length / fj))
      })), zU = JU.flatMap((UU => "rules" === UU ? Array(aU).fill(UU) : [UU])), fU = function(UU, jU) {
        const [eU, FU] = (0, nU.useState)(UU), OU = eU >= jU;
        return OU && eU !== 1 / 0 && FU(1 / 0), (0, nU.useLayoutEffect)((() => {
          if (OU) return;
          let UU = !0;
          return (0, WU.h)().then((() => {
            UU && FU((UU => UU + 1))
          })), () => {
            UU = !1
          }
        }), [eU, OU]), OU ? 1 / 0 : eU
      }(1, zU.length), tU = zU.slice(0, fU), HU = new Set(tU), DU = fU < zU.length, RU = DU ? tU.filter((UU => "rules" === UU)).length * fj : 1 / 0, LU = (0, nU.useRef)(UU.focusRequest);
      LU.current = UU.focusRequest;
      const SU = (0, aj.d)({
          pages: OU,
          bodyRef: KU,
          innerRef: TU,
          tabsRef: wU,
          mountedCount: fU,
          lastMounted: DU ? zU[fU - 1] : null,
          placeFocused: UU => {
            const jU = document.activeElement,
              eU = LU.current,
              nU = null === eU ? null : UU.querySelector(`[data-lobby-manage-row="${CSS.escape(eU.name)}"]`);
            return !!(jU instanceof HTMLElement && null !== nU && void 0 !== nU && nU.contains(jU)) && (jU.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        cU = UU => {
          (0, FU.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: UU
          }), SU.jumpTo(UU)
        };
      (0, nU.useLayoutEffect)((() => {
        null !== pU && OU.includes(pU.page) && cU(pU.page)
      }), [null === pU || void 0 === pU ? void 0 : pU.seq]);
      const {
        onFocused: NU
      } = UU, {
        placeHeld: XU
      } = SU, oU = (0, nU.useCallback)((UU => {
        XU(), NU(UU)
      }), [NU]);
      return (0, ZU.jsx)(Jj.c, {
        children: (0, ZU.jsxs)("div", {
          ref: KU,
          className: "LobbyManage",
          ...SU.scrollerProps,
          children: [OU.length > 1 && (0, ZU.jsx)(lj.d, {
            tabs: OU.map((UU => ({
              value: UU,
              icon: zj[UU].icon,
              label: eU(zj[UU].title)
            }))),
            value: SU.lit,
            ariaLabel: eU("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: cU,
            rowRef: wU
          }), (0, ZU.jsx)(AU.e, {}), (0, ZU.jsx)("div", {
            ref: TU,
            className: qU()("ScrollSections", {
              Staging: DU
            }),
            children: OU.filter((UU => HU.has(UU))).map((jU => (0, ZU.jsx)(Wj, {
              sectionRef: SU.sectionRef(jU),
              held: jU === SU.held,
              heading: OU.length > 1 && (0, ZU.jsx)(Hj, {
                page: jU
              }),
              children: (0, ZU.jsx)(tj, {
                page: jU,
                manage: UU.manage,
                leaderboard: UU.leaderboard,
                focusRequest: UU.focusRequest,
                onFocused: oU,
                ruleRowsShown: "rules" === jU ? RU : 1 / 0
              })
            }, jU)))
          })]
        })
      })
    }

    function Rj(UU) {
      return void 0 === (null === UU || void 0 === UU ? void 0 : UU.page) ? null : {
        page: UU.page,
        seq: UU.seq
      }
    }

    function Lj(UU) {
      let {
        leaderboard: jU
      } = UU;
      const eU = (0, TU.d)(),
        wU = (0, KU.d)((0, OU.c)()),
        qU = (0, pU.m)(),
        [uU, AU] = (0, nU.useState)((() => Rj(qU))),
        [lU, JU] = (0, nU.useState)(null);
      return (0, nU.useEffect)((() => {
        null === qU && (0, FU.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, nU.useEffect)((() => {
        null !== qU && (AU((UU => (null === UU || void 0 === UU ? void 0 : UU.seq) === qU.seq ? UU : Rj(qU))), void 0 !== qU.focusName && "players" === qU.page ? JU({
          name: qU.focusName,
          seq: qU.seq
        }) : (0, pU.k)(qU.seq))
      }), [null === qU || void 0 === qU ? void 0 : qU.seq]), null === eU ? null : (0, ZU.jsx)(Dj, {
        pages: (0, KU.c)(eU.state, wU),
        manage: eU,
        leaderboard: jU,
        focusRequest: lU,
        onFocused: pU.k,
        landing: uU
      })
    }
  },
  42284: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => qU,
      f: () => TU
    });
    var nU = eU(2004),
      FU = eU(2719),
      OU = eU(2690);
    const pU = 1e4;
    let KU = 0;

    function TU(UU) {
      const jU = ++KU;
      return new Promise((eU => {
        const KU = jU => {
            TU(), clearTimeout(wU), !1 === (null === jU || void 0 === jU ? void 0 : jU.ok) && (0, nU.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: UU.type
            }), eU(jU)
          },
          TU = FU.e.subscribe("lobbyManage", (UU => {
            const eU = function(UU, jU) {
              var eU;
              return null !== (eU = null === UU || void 0 === UU ? void 0 : UU.results.find((UU => UU.requestId === jU))) && void 0 !== eU ? eU : null
            }(UU, jU);
            null !== eU && KU(eU)
          })),
          wU = setTimeout((() => {
            KU(null)
          }), pU);
        OU.gameBridge.send("lobbyManage", {
          ...UU,
          requestId: jU
        })
      }))
    }
    const wU = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class qU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TU;
        this.onChange = UU, this.sendAction = jU, this.pending = new Map, this.statuses = new Map
      }
      send(UU, jU, eU) {
        var nU;
        return this.statuses.delete(jU), this.pending.set(jU, (null !== (nU = this.pending.get(jU)) && void 0 !== nU ? nU : 0) + 1), this.sendAction(UU).then((UU => {
          var nU;
          const FU = null !== UU && void 0 !== UU ? UU : {
              requestId: -1,
              ok: !1,
              message: wU
            },
            OU = (null !== (nU = this.pending.get(jU)) && void 0 !== nU ? nU : 1) - 1;
          OU > 0 ? this.pending.set(jU, OU) : this.pending.delete(jU);
          const pU = !FU.ok || FU.message.length > 0 ? FU.message : null === eU ? null : [eU];
          return null !== pU && this.statuses.set(jU, {
            ok: FU.ok,
            text: pU,
            until: Date.now() + 4e3
          }), this.onChange(), FU
        }))
      }
      show(UU, jU) {
        this.statuses.set(UU, {
          ...jU,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(UU) {
        for (const [jU, eU] of this.statuses) eU.until <= UU && this.statuses.delete(jU)
      }
      nextDeadline() {
        let UU = null;
        for (const eU of this.statuses.values()) {
          var jU;
          UU = Math.min(null !== (jU = UU) && void 0 !== jU ? jU : 1 / 0, eU.until)
        }
        return UU
      }
      statusOf(UU, jU) {
        const eU = this.statuses.get(UU);
        return !eU || eU.until <= jU ? null : {
          ok: eU.ok,
          text: eU.text
        }
      }
      isPending(UU) {
        return this.pending.has(UU)
      }
    }
  },
  42292: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      f: () => uU,
      g: () => qU,
      i: () => wU,
      j: () => pU,
      n: () => nU,
      p: () => OU
    });
    const nU = 2;

    function FU(UU, jU, eU) {
      const nU = UU.filter((UU => UU.name !== jU)),
        FU = nU.filter((UU => "none" === UU.role)).sort(((UU, jU) => jU.at - UU.at)),
        OU = nU.filter((UU => "none" !== UU.role)).sort(((UU, jU) => eU.indexOf(UU.role) - eU.indexOf(jU.role) || jU.at - UU.at));
      return [...UU.some((UU => UU.name === jU)) && null !== jU ? [jU] : [], ...[...FU, ...OU].map((UU => UU.name))]
    }

    function OU(UU, jU) {
      const eU = UU.banned.map((UU => UU.name)),
        nU = new Set(eU);
      return {
        here: FU(UU.here, jU, UU.roles.map((UU => UU.role))),
        away: UU.away.filter((UU => !nU.has(UU.name))).map((UU => UU.name)),
        banned: eU
      }
    }

    function pU(UU, jU, eU) {
      const nU = new Set([...UU.here, ...UU.away, ...UU.banned]),
        FU = OU(jU, eU),
        pU = jU => {
          const eU = FU[jU].filter((UU => !nU.has(UU)));
          for (const UU of eU) nU.add(UU);
          return [...UU[jU], ...eU]
        };
      return {
        here: pU("here"),
        away: pU("away"),
        banned: pU("banned")
      }
    }

    function KU(UU, jU) {
      const eU = UU.here.find((UU => UU.name === jU));
      if (eU) return {
        section: "here",
        player: eU
      };
      const nU = UU.banned.find((UU => UU.name === jU));
      if (nU) return {
        section: "banned",
        bannedAt: nU.at
      };
      const FU = UU.away.find((UU => UU.name === jU));
      return FU ? {
        section: "away",
        player: FU
      } : {
        section: "gone"
      }
    }
    const TU = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function wU(UU) {
      const jU = UU.can.roles.filter((jU => "none" !== jU || "none" !== UU.role));
      return jU.some((jU => jU !== UU.role)) ? jU : []
    }

    function qU(UU, jU) {
      if ("banned" === UU.section) return {
        ...TU,
        unban: !0
      };
      if ("gone" === UU.section) return TU;
      const {
        player: eU
      } = UU, nU = "here" === UU.section, FU = wU(eU), OU = nU && jU && null !== eU.gamemode && eU.can.gamemode;
      return {
        gamemode: OU,
        roles: FU,
        fixedRole: 0 !== FU.length || "none" === eU.role && !OU ? null : eU.role,
        kick: nU && eU.can.kick,
        ban: eU.can.ban,
        unban: !1
      }
    }

    function uU(UU, jU) {
      return UU.here.filter((UU => UU.name !== jU && "none" === UU.role && UU.can.kick)).length
    }
  },
  42635: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      f: () => KU
    });
    var nU = eU(70),
      FU = eU(4340),
      OU = eU(42284);

    function pU() {
      const UU = (0, FU.h)("lobbyManage"),
        [jU, eU] = (0, nU.useReducer)((UU => UU + 1), 0),
        [pU] = (0, nU.useState)((() => new OU.c(eU)));
      return (0, nU.useEffect)((() => {
        const UU = pU.nextDeadline();
        if (null === UU) return;
        const jU = setTimeout((() => {
          pU.expire(Date.now()), eU()
        }), Math.max(0, UU - Date.now()));
        return () => {
          clearTimeout(jU)
        }
      })), (0, nU.useMemo)((() => null === UU ? null : {
        state: UU,
        send: (UU, jU, nU) => {
          const FU = pU.send(UU, jU, null !== nU && void 0 !== nU ? nU : null);
          return eU(), FU
        },
        statusOf: UU => pU.statusOf(UU, Date.now()),
        showStatus: (UU, jU) => {
          pU.show(UU, jU)
        },
        isPending: UU => pU.isPending(UU)
      }), [UU, jU, pU])
    }

    function KU() {
      const [UU, jU] = (0, nU.useState)(new Map);
      return {
        get: jU => UU.get(jU),
        hold: (0, nU.useCallback)(((UU, eU, nU) => {
          jU((jU => new Map(jU).set(UU, eU))), nU.then((() => {
            jU((jU => {
              const eU = new Map(jU);
              return eU.delete(UU), eU
            }))
          }))
        }), [])
      }
    }
  },
  44969: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU
    });
    var nU = eU(70);

    function FU(UU) {
      let {
        pages: jU,
        bodyRef: eU,
        innerRef: FU,
        tabsRef: OU,
        mountedCount: pU,
        lastMounted: KU,
        placeFocused: TU
      } = UU;
      const wU = (0, nU.useRef)(new Map),
        [qU, uU] = (0, nU.useState)(null),
        AU = (0, nU.useRef)(qU),
        lU = (0, nU.useRef)(0),
        [JU, WU] = (0, nU.useState)(jU[0]),
        aU = null !== qU && void 0 !== qU ? qU : jU.includes(JU) ? JU : jU[0],
        zU = (0, nU.useRef)(TU);
      zU.current = TU;
      const fU = UU => {
          AU.current = UU, uU(UU)
        },
        tU = UU => {
          var jU;
          const nU = eU.current,
            FU = wU.current.get(UU);
          void 0 !== FU && (!0 !== (null === (jU = zU.current) || void 0 === jU ? void 0 : jU.call(zU, FU)) && (null === FU.previousElementSibling ? nU.scrollTop = 0 : FU.scrollIntoView({
            block: "start"
          })), lU.current = nU.scrollTop)
        },
        HU = () => {
          null !== AU.current && tU(AU.current)
        },
        DU = () => {
          const UU = eU.current,
            nU = UU.getBoundingClientRect().top,
            FU = jU.map((UU => {
              var jU, eU;
              return (null !== (jU = null === (eU = wU.current.get(UU)) || void 0 === eU ? void 0 : eU.getBoundingClientRect().top) && void 0 !== jU ? jU : 1 / 0) - nU
            })),
            OU = null === KU && UU.scrollTop + UU.clientHeight >= UU.scrollHeight - 1;
          WU(jU[function(UU, jU) {
            if (jU) return UU.length - 1;
            const eU = UU.findLastIndex((UU => UU <= 1));
            return Math.max(0, eU)
          }(FU, OU)])
        },
        RU = () => {
          null !== AU.current && (fU(null), DU())
        };
      (0, nU.useLayoutEffect)((() => {
        null === AU.current || jU.includes(AU.current) || RU()
      })), (0, nU.useLayoutEffect)((() => {
        const UU = AU.current;
        null !== UU && (null === KU || jU.indexOf(KU) < jU.indexOf(UU)) && tU(UU)
      }), [pU]), (0, nU.useEffect)((() => {
        const UU = new ResizeObserver(HU);
        return UU.observe(eU.current), UU.observe(FU.current), () => {
          UU.disconnect()
        }
      }), []);
      const LU = (0, nU.useRef)(new Map);
      return {
        lit: aU,
        held: qU,
        jumpTo: UU => {
          fU(UU), tU(UU)
        },
        placeHeld: HU,
        sectionRef: UU => {
          let jU = LU.current.get(UU);
          return void 0 === jU && (jU = jU => {
            jU ? wU.current.set(UU, jU) : wU.current.delete(UU)
          }, LU.current.set(UU, jU)), jU
        },
        scrollerProps: {
          onScroll: () => {
            null === AU.current ? DU() : Math.abs(eU.current.scrollTop - lU.current) > 1 && RU()
          },
          onClick: UU => {
            var jU;
            null !== (jU = OU.current) && void 0 !== jU && jU.contains(UU.target) || RU()
          },
          onFocus: UU => {
            var jU;
            const eU = null === AU.current ? null : wU.current.get(AU.current);
            !eU || eU.contains(UU.target) || null !== (jU = OU.current) && void 0 !== jU && jU.contains(UU.target) || RU()
          }
        }
      }
    }
  },
  42545: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => uU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(2351),
      KU = eU(1979),
      TU = eU(1985),
      wU = eU(1899),
      qU = eU(1435);

    function uU(UU) {
      let {
        label: jU,
        icon: eU,
        placeholder: FU,
        onSubmit: uU
      } = UU;
      const AU = (0, nU.useRef)(null),
        [lU, JU] = (0, nU.useState)(""),
        [WU, aU] = (0, nU.useState)("Enter"),
        [zU, fU] = (0, nU.useState)(null);
      (0, nU.useEffect)((() => {
        if ("Success" !== WU && "Error" !== WU) return;
        const UU = setTimeout((() => {
          "Success" === WU && AU.current && (AU.current.value = "", JU("")), aU("Enter")
        }), "Success" === WU ? 1e3 : 4e3);
        return () => {
          clearTimeout(UU)
        }
      }), [WU]);
      const tU = () => {
        const UU = lU.trim();
        "" !== UU && "Enter" === WU && (aU("Loading"), uU(UU).then((UU => {
          AU.current && ("error" in UU ? null === UU.error ? aU("Enter") : (fU(UU.error), aU("Error")) : aU("Success"))
        })))
      };
      return (0, qU.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: UU => {
          UU.target === AU.current && "Escape" !== UU.key && UU.stopPropagation()
        },
        children: [(0, qU.jsxs)("div", {
          className: OU()("AddFriendBodyOverlay", `AddFriendBodyOverlay${WU}`),
          children: ["Loading" === WU && (0, qU.jsx)(TU.e, {}), "Success" === WU && (0, qU.jsx)(wU.c, {
            name: "check"
          }), "Error" === WU && zU]
        }), (0, qU.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, qU.jsx)(pU.c, {
            className: "PlayerSearchInput",
            domRef: AU,
            maxLength: 32,
            placeholderText: FU,
            ariaLabel: FU,
            stopPropagation: !1,
            onValueChange: UU => {
              JU(UU)
            },
            onEnter: tU
          }), (0, qU.jsxs)(KU.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== WU || "" === lU.trim(),
            onClick: tU,
            children: [(0, qU.jsx)(wU.c, {
              name: eU
            }), " ", jU]
          })]
        })]
      })
    }
  },
  42524: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1527),
      KU = eU(1899),
      TU = eU(1435);
    const wU = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      qU = ["unlisted", "public", "whitelist", "private"];

    function uU(UU) {
      let {
        visibility: jU,
        onPick: eU
      } = UU;
      const {
        t: FU
      } = (0, pU.P)(), uU = (0, nU.useRef)([]);
      return (0, TU.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": FU("worldSocial:whoCanJoin"),
        children: qU.map(((UU, nU) => {
          const pU = UU === jU;
          return (0, TU.jsxs)("button", {
            ref: UU => {
              uU.current[nU] = UU
            },
            type: "button",
            className: OU()("WorldSocialTile", {
              WorldSocialTileSelected: pU
            }),
            "aria-pressed": pU,
            tabIndex: pU ? 0 : -1,
            onKeyDown: UU => {
              ((UU, jU) => {
                const eU = "ArrowRight" === UU.key || "ArrowDown" === UU.key ? 1 : "ArrowLeft" === UU.key || "ArrowUp" === UU.key ? -1 : 0;
                var nU;
                0 !== eU && (UU.preventDefault(), null === (nU = uU.current[(jU + eU + qU.length) % qU.length]) || void 0 === nU || nU.focus())
              })(UU, nU)
            },
            onClick: () => {
              eU(UU)
            },
            children: [(0, TU.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, TU.jsx)(KU.c, {
                name: wU[UU]
              })
            }), (0, TU.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, TU.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: FU(`worldSocial:${UU}`)
              }), (0, TU.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: FU(`worldSocial:${UU}Description`)
              })]
            })]
          }, UU)
        }))
      })
    }
  },
  42538: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU
    });
    var nU = eU(1527),
      FU = eU(5468),
      OU = eU(6948),
      pU = eU(1435);

    function KU(UU) {
      let {
        yu: jU,
        children: eU,
        ...KU
      } = UU;
      const {
        t: TU
      } = (0, nU.P)();
      return (0, pU.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          jU.onChange(!jU.on)
        },
        children: (0, pU.jsx)(FU.f, {
          ...KU,
          opensProfileCard: !1,
          children: (0, pU.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: UU => {
              UU.stopPropagation()
            },
            children: [eU, (0, pU.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, pU.jsx)(OU.d, {
                checked: jU.on,
                disabled: !1,
                ariaLabel: TU("worldSocial:letJoin", {
                  playerName: KU.playerSocialPreview.name
                }),
                onChange: UU => {
                  jU.onChange(UU.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42519: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => aU
    });
    var nU = eU(70),
      FU = eU(1527),
      OU = eU(2246),
      pU = eU(113),
      KU = eU(15),
      TU = eU(2004),
      wU = eU(5520),
      qU = eU(6870),
      uU = eU(39255),
      AU = eU(1979),
      lU = eU(1899),
      JU = eU(1621),
      WU = eU(1435);

    function aU(UU) {
      let {
        worldCode: jU,
        message: eU,
        discordInvite: aU
      } = UU;
      const {
        t: zU
      } = (0, FU.P)(), {
        isTouchScreen: fU
      } = (0, KU.p)(["isTouchScreen"]), tU = pU.featureFlags.canUseInviteLinks, HU = (0, uU.e)(tU && null === eU), [DU, RU] = (0, wU.h)(), LU = (0, nU.useRef)(null);
      if (null !== eU) return (0, WU.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, WU.jsx)(lU.c, {
          name: "lock"
        }), (0, WU.jsx)("span", {
          children: eU
        })]
      });
      const SU = tU ? HU : jU,
        cU = fU && tU && (0, wU.c)();
      return (0, WU.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!tU && (0, WU.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: zU("worldSocial:worldCode")
        }), (0, WU.jsx)(JU.c, {
          as: "input",
          level: 2,
          surface: "input",
          ref: LU,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== SU && void 0 !== SU ? SU : "",
          "aria-label": zU(tU ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: UU => {
            UU.currentTarget.select()
          }
        }), (0, WU.jsxs)(AU.f, {
          className: "WorldSocialCopy",
          disabled: null === SU,
          onClick: () => {
            null !== SU && (0, wU.d)(SU, {
              useShareSheet: cU,
              onOutcome: UU => {
                if ((0, TU.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== UU || tU ? UU : "code"
                  }), "copied" === UU) RU();
                else if ("failed" === UU) {
                  var jU;
                  null === (jU = LU.current) || void 0 === jU || jU.focus(), OU.h.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, WU.jsx)(lU.c, {
            name: DU ? "check" : cU ? "up-from-bracket" : "copy"
          }), " ", zU(DU ? "general:copied" : cU ? "worldSocial:share" : "general:copy")]
        }), aU && (0, WU.jsxs)(AU.f, {
          className: "WorldSocialCopy",
          onClick: qU.openDiscordInvite,
          children: [(0, WU.jsx)(lU.c, {
            name: "user-plus"
          }), " ", zU("general:invite")]
        })]
      })
    }
  },
  42529: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => lU,
      g: () => AU,
      i: () => uU
    });
    var nU = eU(763),
      FU = eU(1527),
      OU = eU(2240),
      pU = eU(5468),
      KU = eU(5005),
      TU = eU(1979),
      wU = eU(42538),
      qU = eU(1435);

    function uU(UU, jU) {
      var eU;
      return {
        isError: !1,
        name: UU,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== jU && void 0 !== jU ? jU : {},
        nameColour: null !== (eU = null === jU || void 0 === jU ? void 0 : jU.nameColour) && void 0 !== eU ? eU : nU.e,
        location: {
          status: "offline"
        }
      }
    }

    function AU(UU) {
      let {
        player: jU,
        isFriend: eU = !1,
        status: nU,
        showLocation: TU = void 0 === nU,
        yu: uU,
        onSendFriendRequest: AU,
        actions: lU,
        zIndex: JU
      } = UU;
      const {
        t: WU
      } = (0, FU.P)();
      let aU = nU;
      null !== uU && void 0 !== uU && uU.on && (aU = (0, qU.jsxs)(qU.Fragment, {
        children: [null !== nU && void 0 !== nU ? nU : (0, qU.jsx)(KU.e, {
          socialPreview: jU
        }), (0, qU.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", WU("worldSocial:canJoin")]
        })]
      }));
      const zU = {
        playerSocialPreview: jU,
        isFriend: eU,
        hideFriendBadge: !0,
        onFriendRemoved: eU ? UU => {
          OU.d.removeFriendFromState(UU)
        } : void 0,
        status: aU,
        showLocation: TU,
        onSendFriendRequest: AU,
        zIndex: JU
      };
      return uU ? (0, qU.jsx)(wU.e, {
        ...zU,
        yu: uU,
        children: lU
      }) : (0, qU.jsx)(pU.f, {
        ...zU,
        opensProfileCard: !1,
        children: lU || void 0
      })
    }

    function lU(UU) {
      let {
        row: jU,
        yu: eU,
        canInvite: nU,
        invited: OU,
        onInvite: pU,
        zIndex: KU
      } = UU;
      const {
        t: wU
      } = (0, FU.P)(), uU = "online" === jU.place ? TU.f : TU.i;
      return (0, qU.jsx)(AU, {
        player: jU.friend,
        isFriend: !0,
        status: "here" === jU.place ? wU("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        yu: eU,
        zIndex: KU,
        actions: nU && (0, qU.jsx)(uU, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: OU,
          onClick: pU,
          ariaLabel: `${wU("worldSocial:invite")} ${jU.friend.name}`,
          children: wU(OU ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42510: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      f: () => pU,
      h: () => wU
    });
    var nU = eU(70),
      FU = eU(3172),
      OU = eU(2246);

    function pU(UU) {
      const jU = {
        lobbyName: UU,
        answer: null,
        response: FU.c.getSocialSettings(UU)
      };
      return jU.response.then((UU => {
        jU.answer = UU
      })), jU
    }
    const KU = new Map;

    function TU(UU) {
      KU.set(UU.lobbyName, UU)
    }

    function wU(UU) {
      const [jU] = (0, nU.useState)((() => function(UU) {
        var jU;
        const eU = null !== (jU = KU.get(UU)) && void 0 !== jU ? jU : null;
        return null !== eU && void 0 !== eU && eU.answer && "error" in eU.answer ? null : eU
      }(UU))), [eU, pU] = (0, nU.useState)((() => null !== jU && void 0 !== jU && jU.answer && "settings" in jU.answer ? jU.answer.settings : null)), [TU, wU] = (0, nU.useState)(!0), [qU, uU] = (0, nU.useState)(null !== eU), AU = (0, nU.useRef)(eU);
      AU.current = eU;
      const lU = (0, nU.useRef)(0),
        JU = (0, nU.useRef)(0),
        WU = (0, nU.useRef)(!1),
        aU = (0, nU.useRef)(!0),
        zU = (0, nU.useCallback)((async jU => {
          const eU = ++lU.current,
            nU = await (null !== jU && void 0 !== jU ? jU : FU.c.getSocialSettings(UU));
          aU.current && eU === lU.current && (uU(!0), wU(!1), "error" in nU || pU(nU.settings))
        }), [UU]),
        fU = (0, nU.useCallback)((() => {
          wU(!0), zU()
        }), [zU]),
        tU = (0, nU.useCallback)((() => {
          JU.current > 0 ? WU.current = !0 : zU()
        }), [zU]);
      (0, nU.useEffect)((() => (aU.current = !0, KU.delete(UU), wU(!0), zU(null === jU || void 0 === jU ? void 0 : jU.response), () => {
        aU.current = !1
      })), [zU, UU, jU]);
      const HU = UU => {
        lU.current++, wU(!1), AU.current = UU, pU(UU)
      };
      return {
        settings: eU,
        loading: TU,
        answered: qU,
        retry: fU,
        refresh: tU,
        change: async function(jU, eU) {
          let {
            quiet: nU = !1,
            onAnswer: pU
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const KU = AU.current;
          if (null === KU) return !1;
          HU(eU(KU)), JU.current > 0 && (WU.current = !0), JU.current++;
          const TU = await FU.c.setSocialSettings(UU, jU);
          JU.current--;
          const wU = !("error" in TU);
          if (!aU.current) return wU;
          if (null === pU || void 0 === pU || pU(TU), nU);
          else if ("error" in TU) OU.h.showMessage({
            translationKey: TU.error
          });
          else
            for (const UU of TU.notFound) OU.h.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: UU
              }
            });
          if (JU.current > 0) return wU;
          const qU = WU.current;
          return WU.current = !1, !qU && "settings" in TU ? HU(TU.settings) : (qU || HU(KU), zU()), wU
        }
      }
    }
  },
  42515: (UU, jU, eU) => {
    function nU(UU, jU) {
      const eU = jU.toLowerCase();
      for (const nU of UU)
        if (nU.toLowerCase() === eU) return !0;
      return !1
    }

    function FU(UU, jU, eU) {
      const FU = [],
        OU = [],
        pU = [];
      for (const KU of UU) !KU.isError && KU.name && ("inGame" === KU.location.status && KU.location.inLobbyName === jU || nU(eU, KU.name) ? OU.push({
        friend: KU,
        place: "here"
      }) : "offline" === KU.location.status ? pU.push({
        friend: KU,
        place: "offline"
      }) : FU.push({
        friend: KU,
        place: "online"
      }));
      return [...FU, ...OU, ...pU]
    }

    function OU(UU, jU, eU) {
      const FU = [],
        OU = UU.flatMap((UU => "here" === UU.place ? [UU.friend.name] : []));
      for (const pU of [...OU, ...jU]) nU(FU, pU) || nU(eU, pU) || FU.push(pU);
      return FU
    }

    function pU(UU, jU) {
      return null === UU || void 0 === UU || !UU.canManage || nU(UU.whitelist, jU) ? "none" : "whitelist" === UU.visibility ? "required" : "quiet"
    }

    function KU(UU) {
      if (null === UU) return !0;
      const {
        visibility: jU
      } = UU;
      return "public" === jU || "unlisted" === jU || "whitelist" === jU && UU.canManage
    }

    function TU(UU, jU, eU) {
      if (eU) {
        const eU = jU.filter((jU => !nU(UU.whitelist, jU)));
        return {
          ...UU,
          whitelist: [...UU.whitelist, ...eU]
        }
      }
      return {
        ...UU,
        whitelist: UU.whitelist.filter((UU => !nU(jU, UU)))
      }
    }

    function wU(UU, jU) {
      const eU = [];
      for (let nU = 0; nU < UU.length; nU += jU) eU.push(UU.slice(nU, nU + jU));
      return eU
    }
    eU.d(jU, {
      b: () => KU,
      e: () => OU,
      h: () => FU,
      i: () => nU,
      m: () => wU,
      n: () => pU,
      p: () => TU
    })
  },
  42778: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(70),
      FU = eU(4340);

    function OU() {
      const UU = (0, FU.h)("lobbyLeaderboardInfo");
      return (0, nU.useMemo)((() => function(UU) {
        if (null === UU) return null;
        const jU = Object.entries(UU),
          eU = jU.filter((UU => {
            let [, jU] = UU;
            return void 0 !== jU
          }));
        if (eU.length === jU.length) return UU;
        const nU = Object.fromEntries(eU),
          FU = Object.keys(UU).filter((UU => !Object.hasOwn(nU, UU)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${FU.join(", ")}`), nU
      }(UU)), [UU])
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);