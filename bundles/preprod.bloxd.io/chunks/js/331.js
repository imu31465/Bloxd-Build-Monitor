export const id = 331;
export const ids = [331];
export const modules = {
  42390: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      LobbyManageView: () => Mw
    });
    var dT = NT(78),
      yT = NT(1860),
      rT = NT(40763),
      xT = NT(4097),
      YT = NT(4100),
      GT = NT(4081),
      oT = NT(40305);

    function VT() {
      const [TT, wT] = (0, dT.useState)(new Map);
      return {
        get: wT => TT.get(wT),
        hold: (0, dT.useCallback)(((TT, NT, dT) => {
          wT((wT => new Map(wT).set(TT, NT))), dT.then((() => {
            wT((wT => {
              const NT = new Map(wT);
              return NT.delete(TT), NT
            }))
          }))
        }), [])
      }
    }
    var hT = NT(1318),
      mT = NT.n(hT),
      WT = NT(1414),
      BT = NT(1763),
      FT = NT(1842),
      RT = NT(5169),
      ST = NT(4767),
      AT = NT(5962);
    var DT = NT(2541),
      MT = NT(1828),
      uT = NT(40312),
      fT = NT(5032),
      kT = NT(5173),
      XT = NT(40564),
      UT = NT(5122),
      lT = NT(433);

    function bT(TT, wT, NT) {
      return wT.map((wT => {
        if ("string" === typeof wT) return wT;
        const dT = "str" in wT ? wT.str : wT;
        return "string" === typeof dT ? dT : "entityName" in dT ? dT.entityName : "translationKey" in dT ? TT(dT.translationKey, (0, WT.s)(dT.params, NT)) : ""
      })).join("")
    }

    function gT(TT, wT, NT, dT, yT) {
      return yT - dT < 6e4 ? TT(`${NT}JustNow`) : TT(NT, {
        time: (0, lT.hb)((0, WT.o)(wT, NT), dT, yT)
      })
    }
    var eT = NT(2445),
      LT = NT(2139),
      ET = NT(1513);

    function iT(TT) {
      let {
        status: wT
      } = TT;
      return (0, ET.jsx)("span", {
        className: mT()("LobbyManageStatus", {
          LobbyManageStatusRefused: !wT.ok
        }),
        children: (0, ET.jsx)(eT.d, {
          text: wT.text
        })
      })
    }

    function cT(TT) {
      let {
        names: wT,
        cap: NT,
        filterFrom: yT,
        moreLabel: rT,
        reveal: xT = null,
        renderRow: YT
      } = TT;
      const {
        t: GT
      } = (0, WT.G)(), [oT, VT] = (0, dT.useState)(!1), [hT, mT] = (0, dT.useState)(""), FT = oT || null !== xT && wT.indexOf(xT) >= NT, ST = (FT || wT.length <= NT) && null !== yT && wT.length > yT, AT = hT.trim().toLowerCase();
      let DT = FT ? wT : wT.slice(0, NT);
      return ST && "" !== AT && (DT = DT.filter((TT => TT.toLowerCase().includes(AT)))), (0, ET.jsxs)(ET.Fragment, {
        children: [ST && (0, ET.jsx)(LT.b, {
          className: "LobbyManageFilter",
          placeholderText: GT("lobbyManage:findName"),
          ariaLabel: GT("lobbyManage:findName"),
          onValueChange: TT => {
            mT(TT)
          }
        }), DT.length > 0 && (0, ET.jsx)("div", {
          className: "PlayerRows",
          children: DT.map(((TT, wT) => YT(TT, DT.length - wT)))
        }), !FT && wT.length > NT && (0, ET.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, ET.jsx)(RT.e, {
            label: (0, ET.jsxs)(ET.Fragment, {
              children: [rT, " ", (0, ET.jsx)(BT.d, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              VT(!0)
            }
          })
        })]
      })
    }

    function KT(TT) {
      let {
        value: wT,
        placeholder: NT,
        ariaLabel: yT,
        maxLength: rT,
        wide: xT = !1,
        onSave: YT
      } = TT;
      const GT = (0, dT.useRef)(null),
        [oT, VT] = (0, dT.useState)(0),
        hT = (0, dT.useRef)(!0),
        WT = (0, dT.useRef)(null),
        BT = (0, dT.useRef)({
          value: wT,
          onSave: YT
        });
      BT.current = {
        value: wT,
        onSave: YT
      };
      const FT = () => {
        const TT = WT.current;
        WT.current = null, null !== TT && TT !== BT.current.value && BT.current.onSave(TT).then((() => {
          hT.current && VT((TT => TT + 1))
        }))
      };
      return (0, dT.useEffect)((() => {
        null === WT.current && GT.current && (GT.current.value = wT)
      }), [wT, oT]), (0, dT.useEffect)((() => () => {
        hT.current = !1, FT()
      }), []), (0, ET.jsx)("div", {
        className: mT()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: xT
        }),
        onBlur: FT,
        children: (0, ET.jsx)(LT.b, {
          domRef: GT,
          defaultValue: wT,
          placeholderText: NT,
          ariaLabel: yT,
          maxLength: rT,
          onValueChange: TT => {
            WT.current = TT
          },
          onEnter: FT
        })
      })
    }
    const jT = ["mod", "coOwner"],
      PT = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function qT(TT) {
      var wT, NT, rT;
      let {
        name: xT,
        place: YT,
        openedIn: GT,
        isYou: oT,
        manage: hT,
        hiddenNames: mT,
        zIndex: FT
      } = TT;
      const {
        t: RT,
        selectedLanguage: ST
      } = (0, WT.G)(), [AT, DT] = (0, dT.useState)(null), {
        state: lT
      } = hT, eT = `player:${xT}`, LT = (0, uT.j)(YT, null !== lT.gamemodes), cT = hT.statusOf(eT), KT = hT.isPending(eT), qT = VT(), zT = Date.now(), sT = TT => {
        var wT, NT;
        return null !== (wT = null === (NT = (TT => lT.roles.find((wT => wT.role === TT)))(TT)) || void 0 === NT ? void 0 : NT.label) && void 0 !== wT ? wT : TT
      }, aT = TT => {
        const wT = PT[TT];
        return void 0 === wT ? void 0 : RT(wT)
      }, pT = "here" === YT.section || "away" === YT.section ? YT.player : null, nT = null !== (wT = qT.get("role")) && void 0 !== wT ? wT : null === pT || void 0 === pT ? void 0 : pT.role, vT = "here" === YT.section ? YT.player.id : null, {
        playerSocialPreview: JT,
        isFriend: OT
      } = null === vT ? {
        playerSocialPreview: (0, XT.i)(xT, null),
        isFriend: !1
      } : (0, kT.j)(vT, xT), CT = function() {
        hT.send(...arguments)
      }, ZT = (TT, wT) => {
        qT.hold("role", TT, hT.send({
          type: "setRole",
          name: xT,
          role: TT
        }, eT, wT))
      };
      let IT = null;
      if ("ban" === (null === AT || void 0 === AT ? void 0 : AT.kind)) IT = RT("lobbyManageEntry:banConfirm", {
        playerName: xT
      });
      else if ("role" === (null === AT || void 0 === AT ? void 0 : AT.kind)) {
        var tT;
        IT = `${RT("lobbyManage:roleConfirm",{playerName:xT,role:sT(AT.role)})} ${null!==(tT=aT(AT.role))&&void 0!==tT?tT:""}`
      } else if (cT) IT = (0, ET.jsx)(iT, {
        status: cT
      });
      else if (oT) IT = RT("lobbyManage:you");
      else if ("here" === YT.section) "none" === YT.player.role && zT - YT.player.at < 6e5 && (IT = gT(RT, ST.code, "lobbyManage:joinedAgo", YT.player.at, zT));
      else if ("away" === YT.section) {
        if (YT.player.at > 0) {
          const TT = "kicked" === YT.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          IT = gT(RT, ST.code, TT, YT.player.at, zT)
        }
      } else "banned" === YT.section ? null !== YT.bannedAt && (IT = gT(RT, ST.code, "lobbyManage:bannedAgo", YT.bannedAt, zT)) : "banned" === GT && (IT = RT("lobbyManageEntry:unbanned"));
      return (0, ET.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": xT,
        children: (0, ET.jsxs)(fT.g, {
          playerSocialPreview: JT,
          isFriend: OT,
          status: IT,
          opensProfileCard: !oT && (0, kT.n)(!0, xT, mT),
          zIndex: FT,
          children: [null !== AT && (0, ET.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === AT.kind && (0, ET.jsxs)(MT.Q, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                DT(null), CT({
                  type: "ban",
                  name: xT
                }, eT)
              },
              children: [(0, ET.jsx)(BT.d, {
                name: "gavel"
              }), (0, ET.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: RT("lobbyManageEntry:ban")
              })]
            }), "role" === AT.kind && (0, ET.jsx)(MT.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: AT.role
              },
              onClick: () => {
                DT(null), ZT(AT.role)
              },
              children: RT("lobbyManage:makeRole", {
                role: sT(AT.role)
              })
            }), (0, ET.jsx)(MT.j, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                DT(null)
              },
              children: RT("general:cancel")
            })]
          }), null === AT && (0, ET.jsxs)(ET.Fragment, {
            children: [(0, ET.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [LT.gamemode && null !== pT && (0, ET.jsx)(UT.c, {
                options: (null !== (NT = lT.gamemodes) && void 0 !== NT ? NT : []).map((TT => ({
                  value: TT.value,
                  label: bT(RT, TT.label, mT)
                }))),
                value: null !== (rT = qT.get("gamemode")) && void 0 !== rT ? rT : pT.gamemode,
                disabled: KT,
                revealOnOpen: !0,
                onChange: TT => {
                  (0, yT.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: TT.value
                  }), qT.hold("gamemode", TT.value, hT.send({
                    type: "setGamemode",
                    name: xT,
                    gamemode: TT.value
                  }, eT))
                }
              }), LT.roles.length > 0 && null !== pT && (0, ET.jsx)(UT.c, {
                options: [...lT.roles].reverse().filter((TT => LT.roles.includes(TT.role))).map((TT => ({
                  value: TT.role,
                  label: TT.label
                }))),
                value: "none" === nT ? void 0 : nT,
                placeholder: RT("lobbyManageEntry:giveRole"),
                disabled: KT,
                revealOnOpen: !0,
                onChange: TT => {
                  var wT;
                  (wT = TT.value) !== (null === pT || void 0 === pT ? void 0 : pT.role) && (jT.includes(wT) ? DT({
                    kind: "role",
                    role: wT
                  }) : ((0, yT.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: wT
                  }), ZT(wT, aT(wT))))
                }
              }), null !== LT.fixedRole && (0, ET.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: sT(LT.fixedRole)
              })]
            }), (0, ET.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [LT.kick && (0, ET.jsxs)(MT.j, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${RT("lobbyManageEntry:kick")} ${xT}`,
                disabled: KT,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  CT({
                    type: "kick",
                    name: xT
                  }, eT)
                },
                children: [(0, ET.jsx)(BT.d, {
                  name: "person-falling-burst"
                }), (0, ET.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: RT("lobbyManageEntry:kick")
                })]
              }), LT.ban && (0, ET.jsxs)(MT.R, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${RT("lobbyManageEntry:ban")} ${xT}`,
                disabled: KT,
                padDestructive: !0,
                onClick: () => {
                  DT({
                    kind: "ban"
                  })
                },
                children: [(0, ET.jsx)(BT.d, {
                  name: "gavel"
                }), (0, ET.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: RT("lobbyManageEntry:ban")
                })]
              }), LT.unban && (0, ET.jsxs)(MT.j, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${RT("lobbyManageEntry:unban")} ${xT}`,
                disabled: KT,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  CT({
                    type: "unban",
                    name: xT
                  }, eT)
                },
                children: [(0, ET.jsx)(BT.d, {
                  name: "user-unlock"
                }), (0, ET.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: RT("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var zT = NT(5256);

    function sT(TT) {
      var wT, NT, yT, rT;
      let {
        manage: xT,
        focusRequest: YT,
        onFocused: GT
      } = TT;
      const {
        t: oT
      } = (0, WT.G)(), VT = (0, DT.m)("players"), hT = (0, DT.m)("hiddenPlayerNames"), mT = (0, dT.useRef)(null), {
        state: FT
      } = xT, ST = null === VT.localId ? null : null !== (wT = null === (NT = VT.byId[VT.localId]) || void 0 === NT ? void 0 : NT.name) && void 0 !== wT ? wT : null, [AT] = (0, dT.useState)((() => (0, uT.t)(FT, ST))), fT = (0, uT.m)(AT, FT, ST), [kT, XT] = (0, dT.useState)(!1), UT = (0, uT.i)(FT, ST), lT = xT.statusOf("kickAll");
      (0, dT.useEffect)((() => {
        var TT, wT;
        if (null === YT) return;
        const NT = null === (TT = mT.current) || void 0 === TT ? void 0 : TT.querySelector(`[data-lobby-manage-row="${CSS.escape(YT.name)}"]`);
        null === NT || void 0 === NT || NT.scrollIntoView({
          block: "center"
        }), null === NT || void 0 === NT || null === (wT = NT.querySelector(".ProfilePreview")) || void 0 === wT || wT.focus({
          preventScroll: !0
        }), GT(YT.seq)
      }), [null === YT || void 0 === YT ? void 0 : YT.seq]);
      const bT = TT => (wT, NT) => (0, ET.jsx)(qT, {
        name: wT,
        place: (0, uT.e)(FT, wT),
        openedIn: TT,
        isYou: wT === ST,
        manage: xT,
        hiddenNames: hT,
        zIndex: NT
      }, wT);
      return (0, ET.jsxs)("div", {
        ref: mT,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [fT.here.length > 0 && (0, ET.jsxs)(zT.e, {
          className: "LobbyManageBox",
          children: [(0, ET.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, ET.jsx)(RT.e, {
              label: oT("lobbyManage:here"),
              meta: FT.here.length
            }), UT >= uT.p && !kT && (0, ET.jsxs)(MT.R, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: xT.isPending("kickAll"),
              onClick: () => {
                XT(!0)
              },
              children: [(0, ET.jsx)(BT.d, {
                name: "person-falling-burst"
              }), " ", oT("lobbyManage:kickAll")]
            })]
          }), kT && UT >= uT.p && (0, ET.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, ET.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: oT("lobbyManage:kickAllConfirm", {
                count: UT
              })
            }), (0, ET.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, ET.jsx)(MT.Q, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  XT(!1), xT.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: oT("lobbyManage:kickAll")
              }), (0, ET.jsx)(MT.j, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  XT(!1)
                },
                children: oT("general:cancel")
              })]
            })]
          }), lT && (0, ET.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, ET.jsx)(iT, {
              status: lT
            })
          }), (0, ET.jsx)(cT, {
            names: fT.here,
            cap: fT.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: bT("here")
          })]
        }), fT.away.length > 0 && (0, ET.jsxs)(zT.e, {
          className: "LobbyManageBox",
          children: [(0, ET.jsx)(RT.e, {
            label: oT("lobbyManage:notHere"),
            meta: fT.away.length
          }), (0, ET.jsx)(cT, {
            names: fT.away,
            cap: 5,
            filterFrom: null,
            moreLabel: oT("lobbyManage:allCount", {
              count: fT.away.length
            }),
            reveal: null !== (yT = null === YT || void 0 === YT ? void 0 : YT.name) && void 0 !== yT ? yT : null,
            renderRow: bT("away")
          })]
        }), fT.banned.length > 0 && (0, ET.jsxs)(zT.e, {
          className: "LobbyManageBox",
          children: [(0, ET.jsx)(RT.e, {
            label: oT("lobbyManage:banned"),
            meta: fT.banned.length
          }), (0, ET.jsx)(cT, {
            names: fT.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: oT("lobbyManage:allCount", {
              count: fT.banned.length
            }),
            reveal: null !== (rT = null === YT || void 0 === YT ? void 0 : YT.name) && void 0 !== rT ? rT : null,
            renderRow: bT("banned")
          })]
        })]
      })
    }
    var aT = NT(6587),
      pT = NT(2035),
      nT = NT(40541),
      vT = NT(40558),
      JT = NT(40549),
      OT = NT(40547),
      CT = NT(2896),
      ZT = NT(40570),
      IT = NT(40578);

    function tT(TT) {
      const wT = new Set;
      for (const NT of TT) wT.add(NT.toLowerCase());
      return wT
    }

    function QT(TT) {
      var wT, NT;
      let {
        state: yT,
        lobbyName: rT,
        listed: xT,
        isListed: YT,
        rM: GT,
        OE: oT,
        statusOf: VT
      } = TT;
      const {
        t: hT,
        selectedLanguage: mT
      } = (0, WT.G)(), BT = (0, pT.i)(), FT = (0, DT.m)("players"), ST = null === FT.localId ? null : null !== (wT = null === (NT = FT.byId[FT.localId]) || void 0 === NT ? void 0 : NT.name) && void 0 !== wT ? wT : null, AT = (0, dT.useMemo)((() => (0, OT.f)(BT.friends, rT, yT.here.map((TT => TT.name)))), [BT.friends, rT, yT.here]), MT = new Map(AT.map((TT => [TT.friend.name.toLowerCase(), TT]))), uT = function(TT) {
        let {
          refused: wT,
          listed: NT,
          here: dT,
          friends: yT,
          excluded: rT
        } = TT;
        const xT = tT(rT),
          YT = TT => TT.filter((TT => {
            const wT = TT.toLowerCase();
            return !xT.has(wT) && (xT.add(wT), !0)
          }));
        return {
          added: [],
          refused: YT(wT),
          listed: YT(NT),
          suggested: YT([...dT, ...yT])
        }
      }({
        refused: yT.refused.map((TT => TT.name)),
        listed: xT,
        here: yT.here.map((TT => TT.name)),
        friends: AT.flatMap((TT => "here" === TT.place ? [] : [TT.friend.name])),
        excluded: [...null === ST ? [] : [ST], ...[...yT.here, ...yT.away].flatMap((TT => "none" === TT.role || (0, OT.j)(xT, TT.name) ? [] : [TT.name]))]
      }), [fT] = (0, dT.useState)(uT), [UT, lT] = (0, dT.useState)([]), bT = function(TT, wT, NT) {
        const dT = tT(NT),
          yT = tT([...NT, ...TT.refused, ...TT.listed, ...TT.suggested]),
          rT = NT => [...TT[NT].filter((TT => !dT.has(TT.toLowerCase()))), ...wT[NT].filter((TT => {
            const wT = TT.toLowerCase();
            return !yT.has(wT) && (yT.add(wT), !0)
          }))];
        return {
          added: [...NT],
          refused: rT("refused"),
          listed: rT("listed"),
          suggested: rT("suggested")
        }
      }(fT, uT, UT), eT = (TT, wT) => {
        var NT, dT;
        const rT = TT.toLowerCase(),
          xT = MT.get(rT),
          oT = yT.here.find((TT => TT.name.toLowerCase() === rT)),
          WT = yT.refused.find((TT => TT.name.toLowerCase() === rT)),
          BT = null !== (NT = null === VT || void 0 === VT ? void 0 : VT(TT)) && void 0 !== NT ? NT : null;
        let FT = null;
        BT ? FT = (0, ET.jsx)(iT, {
          status: BT
        }) : WT ? FT = gT(hT, mT.code, "lobbyManage:triedToJoinAgo", WT.at, Date.now()) : xT && oT ? FT = hT("lobbyManage:friendHere") : xT ? FT = "online" === xT.place ? hT("lobbyManage:friendOnline") : hT("lobbyManage:friend") : oT && (FT = hT("lobbyManage:hereStatus"));
        let RT = null !== (dT = null === xT || void 0 === xT ? void 0 : xT.friend) && void 0 !== dT ? dT : (0, XT.i)(TT, null);
        return !xT && null !== oT && void 0 !== oT && oT.id && (RT = (0, kT.j)(oT.id, oT.name).playerSocialPreview), (0, ET.jsx)(ZT.d, {
          playerSocialPreview: RT,
          isFriend: void 0 !== xT,
          hideFriendBadge: !0,
          status: FT,
          zIndex: wT,
          wm: {
            on: YT(TT),
            onChange: wT => {
              GT(TT, wT)
            }
          }
        }, rT)
      }, LT = [...bT.added, ...bT.refused];
      return (0, ET.jsxs)(zT.e, {
        className: "LobbyManageBox",
        children: [(0, ET.jsx)(RT.e, {
          label: hT("worldSocial:whitelist"),
          meta: xT.length
        }), (0, ET.jsx)(IT.b, {
          label: hT("lobbyManage:add"),
          icon: "user-check",
          placeholder: hT("socialBar:enterPlayerName"),
          onSubmit: async TT => {
            const wT = await oT(TT);
            return wT.ok && lT((wT => [TT, ...wT])), wT
          }
        }), LT.length > 0 && (0, ET.jsx)("div", {
          className: "PlayerRows",
          children: LT.map(((TT, wT) => eT(TT, LT.length - wT)))
        }), (0, ET.jsx)(cT, {
          names: bT.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: hT("lobbyManage:allOnWhitelist", {
            count: bT.listed.length
          }),
          renderRow: eT
        }), (0, ET.jsx)(cT, {
          names: bT.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: hT("lobbyManage:allCount", {
            count: bT.suggested.length
          }),
          renderRow: eT
        })]
      })
    }

    function HT(TT) {
      let {
        manage: wT,
        listing: NT
      } = TT;
      const {
        t: dT
      } = (0, WT.G)(), rT = (TT, NT) => ((0, yT.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: TT
      }), wT.send({
        type: "setListing",
        field: TT,
        value: NT
      }, `listing:${TT}`)), xT = TT => {
        const NT = wT.statusOf(`listing:${TT}`);
        return NT && !NT.ok && (0, ET.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, ET.jsx)(iT, {
            status: NT
          })
        })
      };
      return (0, ET.jsxs)(zT.e, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, ET.jsx)(RT.e, {
          label: dT("lobbyManage:inWorldsList")
        }), (0, ET.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ET.jsx)("div", {
            className: "SliderText",
            children: dT("lobbyManage:description")
          }), (0, ET.jsx)(KT, {
            value: NT.description,
            ariaLabel: dT("lobbyManage:description"),
            wide: !0,
            onSave: TT => rT("description", TT)
          })]
        }), xT("description"), (0, ET.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ET.jsx)("div", {
            className: "SliderText",
            children: dT("lobbyManage:emojis")
          }), (0, ET.jsx)(KT, {
            value: NT.emojis,
            ariaLabel: dT("lobbyManage:emojis"),
            onSave: TT => rT("emojis", TT)
          })]
        }), xT("emojis"), (0, ET.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ET.jsx)("div", {
            className: "SliderText",
            children: dT("lobbyManage:colour")
          }), (0, ET.jsx)(Tw, {
            value: NT.colour,
            ariaLabel: dT("lobbyManage:colour"),
            onSave: TT => {
              rT("colour", TT)
            }
          })]
        }), xT("colour")]
      })
    }

    function Tw(TT) {
      let {
        value: wT,
        ariaLabel: NT,
        onSave: yT
      } = TT;
      const rT = (0, dT.useRef)(null),
        xT = (0, dT.useRef)({
          value: wT,
          onSave: yT
        });
      xT.current = {
        value: wT,
        onSave: yT
      };
      const YT = (0, dT.useRef)(null),
        GT = (0, dT.useRef)(!1),
        oT = TT => {
          GT.current && TT.value !== xT.current.value && TT.value !== YT.current && (YT.current = TT.value, xT.current.onSave(TT.value))
        };
      return (0, dT.useEffect)((() => {
        rT.current && document.activeElement !== rT.current && (rT.current.value = wT)
      }), [wT]), (0, dT.useEffect)((() => {
        const TT = rT.current,
          wT = () => {
            oT(TT)
          };
        return TT.addEventListener("change", wT), () => {
          TT.removeEventListener("change", wT), oT(TT)
        }
      }), []), (0, ET.jsx)("input", {
        ref: rT,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: wT,
        "aria-label": NT,
        onInput: () => {
          GT.current = !0
        },
        onBlur: TT => {
          oT(TT.currentTarget)
        }
      })
    }

    function ww(TT) {
      let {
        manage: wT
      } = TT;
      const {
        lobbyName: NT,
        shownLobbyName: dT
      } = (0, DT.m)("connectedGame");
      return wT.state.you.canSetVisibility && null !== NT ? (0, ET.jsx)(dw, {
        manage: wT,
        lobbyName: NT,
        worldCode: null !== dT && void 0 !== dT ? dT : NT
      }, NT) : (0, ET.jsx)(yw, {
        manage: wT,
        lobbyName: null !== NT && void 0 !== NT ? NT : ""
      })
    }

    function Nw(TT) {
      return TT.map((TT => TT.toLowerCase())).sort().join(",")
    }

    function dw(TT) {
      var wT;
      let {
        manage: NT,
        lobbyName: rT,
        worldCode: xT
      } = TT;
      const {
        t: YT
      } = (0, WT.G)(), {
        settings: GT,
        loading: oT,
        change: VT,
        retry: hT,
        refresh: mT
      } = (0, nT.h)(rT), BT = (0, pT.i)(), {
        state: ST
      } = NT, AT = (0, dT.useRef)(GT);
      AT.current = GT;
      const DT = Nw(null !== (wT = ST.whitelist) && void 0 !== wT ? wT : []),
        uT = null !== ST.whitelist;
      (0, dT.useEffect)((() => {
        const TT = AT.current;
        null !== TT && (TT.visibility !== ST.visibility || uT && Nw(TT.whitelist) !== DT) && mT()
      }), [ST.visibility, DT, uT, mT]);
      const fT = async (TT, wT) => {
        let NT = null;
        return await VT(TT, wT, {
          quiet: !0,
          onAnswer: TT => {
            NT = TT
          }
        }), NT
      }, kT = (TT, wT) => {
        null !== wT && "error" in wT && NT.showStatus(TT, {
          ok: !1,
          text: [YT(wT.error)]
        })
      }, XT = async TT => {
        if (null === GT || TT === GT.visibility) return;
        (0, yT.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: TT
        });
        const wT = "whitelist" === TT ? (0, OT.d)((0, OT.f)(BT.friends, rT, ST.here.map((TT => TT.name))), CT.g.getRecentlyInvited(rT), GT.whitelist) : [],
          NT = await fT({
            setVisibility: TT
          }, (wT => ({
            ...wT,
            visibility: TT
          })));
        kT("mode", NT), null === NT || "error" in NT || await (async TT => {
          for (const wT of (0, OT.k)(TT, aT.E))
            if (!await VT({
                whitelistAdd: wT
              }, (TT => (0, OT.q)(TT, wT, !0)))) return !1;
          return !0
        })(wT)
      }, UT = (0, dT.useMemo)((() => {
        var TT;
        if (null === GT) return [];
        const wT = null !== (TT = ST.whitelist) && void 0 !== TT ? TT : [];
        return [...wT.filter((TT => (0, OT.j)(GT.whitelist, TT))), ...GT.whitelist.filter((TT => !(0, OT.j)(wT, TT)))]
      }), [GT, ST.whitelist]), lT = NT.statusOf("mode");
      return (0, ET.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ET.jsxs)(zT.e, {
          className: "LobbyManageBox",
          children: [(0, ET.jsx)(RT.e, {
            label: YT("worldSocial:whoCanJoin")
          }), null === GT && oT && (0, ET.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ET.jsx)(FT.b, {})
          }), null === GT && !oT && (0, ET.jsx)(MT.j, {
            className: "SmallTextLight",
            onClick: hT,
            children: YT("worldSocial:loadFailed")
          }), null !== GT && (0, ET.jsx)(vT.e, {
            visibility: GT.visibility,
            onPick: TT => {
              XT(TT)
            }
          }), lT && (0, ET.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, ET.jsx)(iT, {
              status: lT
            })
          }), null !== GT && "private" !== GT.visibility && (0, ET.jsx)(JT.e, {
            worldCode: xT,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === GT || void 0 === GT ? void 0 : GT.visibility) && (0, ET.jsx)(QT, {
          state: ST,
          lobbyName: rT,
          listed: UT,
          isListed: TT => (0, OT.j)(GT.whitelist, TT),
          rM: (TT, wT) => {
            (0, yT.reportAnalyticsClick)(wT ? {
              id: "lobby_manage.whitelist_add",
              value: "wm"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), fT(wT ? {
              whitelistAdd: [TT]
            } : {
              whitelistRemove: TT
            }, (NT => (0, OT.q)(NT, [TT], wT))).then((wT => {
              kT(`whitelist:${TT.toLowerCase()}`, wT)
            }))
          },
          OE: async TT => {
            (0, yT.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const wT = await fT({
              whitelistAdd: [TT]
            }, (wT => (0, OT.q)(wT, [TT], !0)));
            return null === wT ? {
              ok: !1,
              error: YT("worldSocial:changeFailed")
            } : "error" in wT ? {
              ok: !1,
              error: YT(wT.error)
            } : (0, OT.j)(wT.notFound, TT) ? {
              ok: !1,
              error: YT("lobbyManage:noPlayerCalled", {
                playerName: TT
              })
            } : {
              ok: !0
            }
          },
          statusOf: TT => NT.statusOf(`whitelist:${TT.toLowerCase()}`)
        }), "public" === (null === GT || void 0 === GT ? void 0 : GT.visibility) && null !== ST.listing && (0, ET.jsx)(HT, {
          manage: NT,
          listing: ST.listing
        })]
      })
    }

    function yw(TT) {
      var wT;
      let {
        manage: NT,
        lobbyName: dT
      } = TT;
      const {
        t: rT
      } = (0, WT.G)(), {
        state: xT
      } = NT, YT = VT(), GT = null !== (wT = xT.whitelist) && void 0 !== wT ? wT : [];
      return (0, ET.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ET.jsxs)(zT.e, {
          className: "LobbyManageBox",
          children: [(0, ET.jsx)(RT.e, {
            label: rT("worldSocial:whoCanJoin")
          }), (0, ET.jsx)("div", {
            className: "LobbyManageModeText",
            children: rT(`worldSocial:${xT.visibility}`)
          })]
        }), "whitelist" === xT.visibility && xT.you.canEditWhitelist && (0, ET.jsx)(QT, {
          state: xT,
          lobbyName: dT,
          listed: GT,
          isListed: TT => {
            var wT;
            return null !== (wT = YT.get(TT.toLowerCase())) && void 0 !== wT ? wT : (0, OT.j)(GT, TT)
          },
          rM: (TT, wT) => {
            (0, yT.reportAnalyticsClick)(wT ? {
              id: "lobby_manage.whitelist_add",
              value: "wm"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const dT = TT.toLowerCase();
            YT.hold(dT, wT, NT.send(wT ? {
              type: "whitelistAdd",
              names: [TT]
            } : {
              type: "whitelistRemove",
              name: TT
            }, `whitelist:${dT}`))
          },
          OE: async TT => {
            (0, yT.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const wT = await NT.send({
              type: "whitelistAdd",
              names: [TT]
            }, "whitelist-field");
            return wT.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, ET.jsx)(eT.d, {
                text: wT.message
              })
            }
          },
          statusOf: TT => NT.statusOf(`whitelist:${TT.toLowerCase()}`)
        }), "public" === xT.visibility && null !== xT.listing && (0, ET.jsx)(HT, {
          manage: NT,
          listing: xT.listing
        })]
      })
    }
    var rw = NT(9088),
      xw = NT(1734);
    const Yw = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const Gw = (0, dT.memo)((function(TT) {
      var wT;
      let {
        rule: NT,
        value: dT,
        status: yT,
        pending: rT,
        hiddenNames: xT,
        J_: YT,
        onAction: GT
      } = TT;
      const {
        t: oT
      } = (0, WT.G)(), VT = TT => YT(NT, TT), hT = (TT, wT) => {
        GT(NT, TT, wT)
      }, mT = bT(oT, NT.label, xT), BT = NT.info ? bT(oT, NT.info, xT) : void 0, FT = NT.placeholder ? bT(oT, NT.placeholder, xT) : void 0, RT = (null !== (wT = NT.options) && void 0 !== wT ? wT : []).map((TT => ({
        value: TT.value,
        label: bT(oT, TT.label, xT)
      }))), ST = Math.max(0, ...RT.map((TT => function(TT) {
        let wT = 0;
        for (const NT of TT) wT += Yw.test(NT) ? 2 : 1;
        return wT
      }(TT.label)))), AT = yT && (0, ET.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, ET.jsx)(iT, {
          status: yT
        })
      }), DT = (0, ET.jsxs)("div", {
        className: "SliderText",
        children: [mT, void 0 !== BT && (0, ET.jsx)(xw.b, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: BT
        })]
      });
      return "toggle" === NT.kind ? (0, ET.jsxs)(ET.Fragment, {
        children: [(0, ET.jsx)(rw.c, {
          label: mT,
          checked: !0 === dT,
          circleInfoText: BT,
          disabled: rT,
          onClick: VT
        }), AT]
      }) : "choice" === NT.kind && RT.length <= 3 ? (0, ET.jsxs)(ET.Fragment, {
        children: [(0, ET.jsx)(rw.d, {
          label: mT,
          options: RT,
          value: String(dT),
          circleInfoText: BT,
          onChange: VT
        }), AT]
      }) : (0, ET.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [DT, "choice" === NT.kind && (0, ET.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": ST
          },
          children: (0, ET.jsx)(UT.c, {
            options: RT,
            value: String(dT),
            disabled: rT,
            revealOnOpen: !0,
            onChange: TT => {
              VT(TT.value)
            }
          })
        }), ("number" === NT.kind || "text" === NT.kind) && (0, ET.jsx)(KT, {
          value: null === dT ? "" : String(dT),
          placeholder: FT,
          ariaLabel: mT,
          onSave: TT => {
            const wT = TT.trim(),
              dT = Number(wT);
            return VT("number" === NT.kind && "" !== wT && Number.isFinite(dT) ? dT : wT)
          }
        }), "action" === NT.kind && (0, ET.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [RT.length > 3 && (0, ET.jsx)(UT.c, {
            options: RT,
            value: {
              value: "",
              label: null !== FT && void 0 !== FT ? FT : mT
            },
            disabled: rT,
            revealOnOpen: !0,
            onChange: TT => {
              hT(TT.value)
            }
          }), RT.length > 0 && RT.length <= 3 && RT.map((TT => (0, ET.jsx)(MT.j, {
            className: "SmallTextLight",
            disabled: rT,
            onClick: () => {
              hT(TT.value)
            },
            children: TT.label
          }, TT.value))), 0 === RT.length && (0, ET.jsx)(MT.j, {
            className: "SmallTextLight",
            disabled: rT,
            onClick: () => {
              hT()
            },
            children: null !== FT && void 0 !== FT ? FT : mT
          })]
        }), "names" === NT.kind && (0, ET.jsx)(ow, {
          names: Array.isArray(dT) ? dT : [],
          pending: rT,
          onAction: hT
        }), AT]
      })
    }));

    function ow(TT) {
      let {
        names: wT,
        pending: NT,
        onAction: yT
      } = TT;
      const {
        t: rT
      } = (0, WT.G)(), xT = (0, dT.useRef)(null), [YT, GT] = (0, dT.useState)(""), oT = () => {
        const TT = YT.trim();
        "" !== TT && (yT(TT, "add"), xT.current && (xT.current.value = ""), GT(""))
      };
      return (0, ET.jsxs)("div", {
        className: "LobbyManageNames",
        children: [wT.map((TT => (0, ET.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, ET.jsx)("span", {
            className: "LobbyManageNameText",
            children: TT
          }), (0, ET.jsx)(MT.j, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: rT("lobbyManage:removeName", {
              name: TT
            }),
            disabled: NT,
            onClick: () => {
              yT(TT, "remove")
            },
            children: (0, ET.jsx)(BT.d, {
              name: "xmark"
            })
          })]
        }, TT))), (0, ET.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, ET.jsx)(LT.b, {
            domRef: xT,
            placeholderText: rT("lobbyManage:namePlaceholder"),
            ariaLabel: rT("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: TT => {
              GT(TT)
            },
            onEnter: oT
          }), (0, ET.jsx)(MT.j, {
            className: "SmallTextLight",
            disabled: NT || "" === YT.trim(),
            onClick: oT,
            children: rT("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Vw = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function hw(TT, wT) {
      return Vw.map((NT => {
        let {
          group: dT,
          title: yT
        } = NT;
        const rT = TT.filter((TT => TT.group === dT && void 0 === TT.parent)).map((NT => {
          const dT = !0 === wT(NT) ? TT.filter((TT => TT.parent === NT.key)) : [];
          return {
            rule: NT,
            children: dT
          }
        }));
        return {
          group: dT,
          title: yT,
          items: rT
        }
      }))
    }

    function mw(TT) {
      return TT.flatMap((TT => {
        let {
          items: wT
        } = TT;
        return wT.flatMap((TT => {
          let {
            rule: wT,
            children: NT
          } = TT;
          return [wT, ...NT]
        }))
      }))
    }

    function Ww(TT) {
      let {
        manage: wT,
        rowsShown: NT
      } = TT;
      const {
        t: rT
      } = (0, WT.G)(), xT = (0, DT.m)("hiddenPlayerNames"), {
        rules: YT
      } = wT.state, GT = VT(), oT = TT => {
        const wT = GT.get(TT.key);
        return void 0 === wT ? TT.value : wT
      }, hT = hw(YT, oT), [mT] = (0, dT.useState)((() => mw(hT).map((TT => TT.key)))), BT = NT === 1 / 0 ? null : new Set(mT.slice(0, NT)), FT = TT => null === BT || BT.has(TT.key), {
        hold: ST
      } = GT, AT = (0, dT.useCallback)(((TT, NT) => {
        (0, yT.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: TT.key
        });
        const dT = wT.send({
          type: "setRule",
          key: TT.key,
          value: NT
        }, `rule:${TT.key}`);
        return ST(TT.key, NT, dT), dT
      }), [wT, ST]), MT = (0, dT.useCallback)(((TT, NT, dT) => {
        (0, yT.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: TT.key
        }), wT.send({
          type: "ruleAction",
          key: TT.key,
          ...void 0 === NT ? {} : {
            arg: NT
          },
          ...void 0 === dT ? {} : {
            op: dT
          }
        }, `rule:${TT.key}`, void 0 === dT ? rT("lobbyManage:setJustNow") : void 0)
      }), [wT, rT]), uT = TT => {
        const NT = `rule:${TT.key}`;
        return (0, ET.jsx)(Gw, {
          rule: TT,
          value: oT(TT),
          status: wT.statusOf(NT),
          pending: wT.isPending(NT),
          hiddenNames: xT,
          J_: AT,
          onAction: MT
        }, TT.key)
      };
      return (0, ET.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: hT.map((TT => {
          let {
            group: wT,
            title: NT,
            items: yT
          } = TT;
          const xT = yT.filter((TT => {
            let {
              rule: wT
            } = TT;
            return FT(wT)
          }));
          return 0 === xT.length ? null : (0, ET.jsxs)(dT.Fragment, {
            children: [(0, ET.jsx)(RT.e, {
              label: rT(NT)
            }), xT.map((TT => {
              let {
                rule: wT,
                children: NT
              } = TT;
              return 0 === NT.length ? uT(wT) : (0, ET.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [uT(wT), NT.filter(FT).map(uT)]
              }, wT.key)
            }))]
          }, wT)
        }))
      })
    }
    const Bw = {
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
      Fw = 5,
      Rw = (0, dT.memo)((function(TT) {
        let {
          page: wT,
          manage: NT,
          leaderboard: yT,
          focusRequest: rT,
          onFocused: xT,
          ruleRowsShown: YT
        } = TT;
        return "leaderboard" === wT ? (0, ET.jsx)(dT.Suspense, {
          fallback: (0, ET.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ET.jsx)(FT.b, {})
          }),
          children: yT
        }) : "joining" === wT ? (0, ET.jsx)(ww, {
          manage: NT
        }) : "rules" === wT ? (0, ET.jsx)(Ww, {
          manage: NT,
          rowsShown: YT
        }) : (0, ET.jsx)(sT, {
          manage: NT,
          focusRequest: rT,
          onFocused: xT
        })
      }));

    function Sw(TT) {
      let {
        page: wT
      } = TT;
      const {
        t: NT
      } = (0, WT.G)(), dT = Bw[wT];
      return (0, ET.jsxs)(ET.Fragment, {
        children: [(0, ET.jsx)(BT.d, {
          name: dT.icon
        }), " ", (0, ET.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: NT(dT.title)
        })]
      })
    }

    function Aw(TT) {
      var wT;
      const {
        t: NT
      } = (0, WT.G)(), {
        pages: rT,
        landing: xT
      } = TT, GT = (0, dT.useRef)(null), oT = (0, dT.useRef)(null), VT = (0, dT.useRef)(null), hT = (0, dT.useRef)(new Map), [BT, FT] = (0, dT.useState)(null), DT = (0, dT.useRef)(BT), MT = (0, dT.useRef)(0), [uT, fT] = (0, dT.useState)(rT[0]), kT = null !== BT && void 0 !== BT ? BT : rT.includes(uT) ? uT : rT[0], [XT] = (0, dT.useState)(null !== (wT = null === xT || void 0 === xT ? void 0 : xT.page) && void 0 !== wT ? wT : null), UT = null !== XT && rT.includes(XT) ? [XT, ...rT.filter((TT => TT !== XT))] : rT, [lT] = (0, dT.useState)((() => {
        const wT = mw(hw(TT.manage.state.rules, (TT => TT.value)));
        return Math.max(1, Math.ceil(wT.length / Fw))
      })), bT = UT.flatMap((TT => "rules" === TT ? Array(lT).fill(TT) : [TT])), gT = function(TT, wT) {
        const [NT, yT] = (0, dT.useState)(TT), rT = NT >= wT;
        return rT && NT !== 1 / 0 && yT(1 / 0), (0, dT.useLayoutEffect)((() => {
          if (rT) return;
          let TT = !0;
          return (0, AT.h)().then((() => {
            TT && yT((TT => TT + 1))
          })), () => {
            TT = !1
          }
        }), [NT, rT]), rT ? 1 / 0 : NT
      }(1, bT.length), eT = bT.slice(0, gT), LT = new Set(eT), iT = gT < bT.length, cT = iT ? eT.filter((TT => "rules" === TT)).length * Fw : 1 / 0, KT = (0, dT.useRef)(TT.focusRequest);
      KT.current = TT.focusRequest;
      const jT = TT => {
          DT.current = TT, FT(TT)
        },
        PT = () => {
          var TT, wT;
          GT.current.style.scrollPaddingTop = `${null!==(TT=null===(wT=VT.current)||void 0===wT?void 0:wT.offsetHeight)&&void 0!==TT?TT:0}px`
        },
        qT = TT => {
          const wT = GT.current,
            NT = hT.current.get(TT);
          if (void 0 === NT) return;
          const dT = document.activeElement,
            yT = KT.current,
            rT = null === yT ? null : NT.querySelector(`[data-lobby-manage-row="${CSS.escape(yT.name)}"]`);
          PT(), dT instanceof HTMLElement && null !== rT && void 0 !== rT && rT.contains(dT) ? dT.scrollIntoView({
            block: "center"
          }) : null === NT.previousElementSibling ? wT.scrollTop = 0 : NT.scrollIntoView({
            block: "start"
          }), MT.current = wT.scrollTop
        },
        zT = TT => {
          (0, yT.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: TT
          }), jT(TT), qT(TT)
        },
        sT = () => {
          var TT, wT;
          const NT = GT.current,
            dT = NT.getBoundingClientRect().top + (null !== (TT = null === (wT = VT.current) || void 0 === wT ? void 0 : wT.offsetHeight) && void 0 !== TT ? TT : 0),
            yT = rT.map((TT => {
              var wT, NT;
              return (null !== (wT = null === (NT = hT.current.get(TT)) || void 0 === NT ? void 0 : NT.getBoundingClientRect().top) && void 0 !== wT ? wT : 1 / 0) - dT
            })),
            xT = !iT && NT.scrollTop + NT.clientHeight >= NT.scrollHeight - 1;
          fT(rT[(0, YT.f)(yT, xT)])
        },
        aT = () => {
          null !== DT.current && (jT(null), sT())
        };
      (0, dT.useLayoutEffect)((() => {
        null !== xT && rT.includes(xT.page) && zT(xT.page)
      }), [null === xT || void 0 === xT ? void 0 : xT.seq]), (0, dT.useLayoutEffect)((() => {
        null === DT.current || rT.includes(DT.current) || aT()
      }));
      const {
        onFocused: pT
      } = TT, nT = (0, dT.useCallback)((TT => {
        null !== DT.current && qT(DT.current), pT(TT)
      }), [pT]);
      (0, dT.useLayoutEffect)((() => {
        const TT = DT.current;
        null !== TT && (!iT || rT.indexOf(bT[gT - 1]) < rT.indexOf(TT)) && qT(TT)
      }), [gT]), (0, dT.useEffect)((() => {
        const TT = new ResizeObserver((() => {
          null !== DT.current ? qT(DT.current) : PT()
        }));
        return TT.observe(GT.current), TT.observe(oT.current), () => {
          TT.disconnect()
        }
      }), []), (0, dT.useLayoutEffect)((() => {
        const TT = VT.current,
          wT = null === TT || void 0 === TT ? void 0 : TT.querySelector(".SegmentedToggleOptionSelected");
        wT && (TT.scrollLeft = Math.min(wT.offsetLeft, Math.max(TT.scrollLeft, wT.offsetLeft + wT.offsetWidth - TT.clientWidth)))
      }), [kT]);
      return (0, ET.jsxs)("div", {
        ref: GT,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === DT.current ? sT() : Math.abs(GT.current.scrollTop - MT.current) > 1 && aT()
        },
        onClick: TT => {
          var wT;
          null !== (wT = VT.current) && void 0 !== wT && wT.contains(TT.target) || aT()
        },
        onFocus: TT => {
          var wT;
          const NT = null === DT.current ? null : hT.current.get(DT.current);
          !NT || NT.contains(TT.target) || null !== (wT = VT.current) && void 0 !== wT && wT.contains(TT.target) || aT()
        },
        children: [rT.length > 1 && (0, ET.jsx)("div", {
          ref: VT,
          className: "LobbyManageChips",
          children: (0, ET.jsx)(ST.e, {
            options: rT.map((TT => ({
              value: TT,
              label: (0, ET.jsx)(Sw, {
                page: TT
              }),
              ariaLabel: NT(Bw[TT].title)
            }))),
            value: kT,
            padTabs: "2",
            ariaLabel: NT("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: zT
          })
        }), (0, ET.jsx)("div", {
          ref: oT,
          className: mT()("LobbyManageInner", {
            Staging: iT
          }),
          children: rT.filter((TT => LT.has(TT))).map((wT => {
            const NT = wT === BT;
            return (0, ET.jsxs)("section", {
              ref: TT => {
                TT ? hT.current.set(wT, TT) : hT.current.delete(wT)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": NT || void 0,
              children: [rT.length > 1 && (0, ET.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": NT || void 0,
                "data-pad-unavailable": NT || void 0,
                children: (0, ET.jsx)(RT.e, {
                  label: (0, ET.jsx)(Sw, {
                    page: wT
                  })
                })
              }), (0, ET.jsx)(Rw, {
                page: wT,
                manage: TT.manage,
                leaderboard: TT.leaderboard,
                focusRequest: TT.focusRequest,
                onFocused: nT,
                ruleRowsShown: "rules" === wT ? cT : 1 / 0
              })]
            }, wT)
          }))
        })]
      })
    }

    function Dw(TT) {
      return void 0 === (null === TT || void 0 === TT ? void 0 : TT.page) ? null : {
        page: TT.page,
        seq: TT.seq
      }
    }

    function Mw(TT) {
      let {
        leaderboard: wT
      } = TT;
      const NT = function() {
          const TT = (0, GT.l)("lobbyManage"),
            [wT, NT] = (0, dT.useReducer)((TT => TT + 1), 0),
            [yT] = (0, dT.useState)((() => new oT.e(NT)));
          return (0, dT.useEffect)((() => {
            const TT = yT.nextDeadline();
            if (null === TT) return;
            const wT = setTimeout((() => {
              yT.expire(Date.now()), NT()
            }), Math.max(0, TT - Date.now()));
            return () => {
              clearTimeout(wT)
            }
          })), (0, dT.useMemo)((() => null === TT ? null : {
            state: TT,
            send: (TT, wT, dT) => {
              const rT = yT.send(TT, wT, null !== dT && void 0 !== dT ? dT : null);
              return NT(), rT
            },
            statusOf: TT => yT.statusOf(TT, Date.now()),
            showStatus: (TT, wT) => {
              yT.show(TT, wT)
            },
            isPending: TT => yT.isPending(TT)
          }), [TT, wT, yT])
        }(),
        VT = (0, YT.g)((0, rT.d)()),
        hT = (0, xT.m)(),
        [mT, WT] = (0, dT.useState)((() => Dw(hT))),
        [BT, FT] = (0, dT.useState)(null);
      return (0, dT.useEffect)((() => {
        null === hT && (0, yT.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, dT.useEffect)((() => {
        null !== hT && (WT((TT => (null === TT || void 0 === TT ? void 0 : TT.seq) === hT.seq ? TT : Dw(hT))), void 0 !== hT.focusName && "players" === hT.page ? FT({
          name: hT.focusName,
          seq: hT.seq
        }) : (0, xT.i)(hT.seq))
      }), [null === hT || void 0 === hT ? void 0 : hT.seq]), null === NT ? null : (0, ET.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, ET.jsx)(Aw, {
          pages: (0, YT.c)(NT.state, VT),
          manage: NT,
          leaderboard: wT,
          focusRequest: BT,
          onFocused: xT.i,
          landing: mT
        })
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);