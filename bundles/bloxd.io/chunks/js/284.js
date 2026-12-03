export const id = 284;
export const ids = [284];
export const modules = {
  44846: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      LobbyManageView: () => Cu
    });
    var tU = FU(55),
      aU = FU(1833),
      gU = FU(40311),
      pU = FU(3905),
      nU = FU(3913),
      NU = FU(3888),
      dU = FU(39904);

    function AU() {
      const [UU, uU] = (0, tU.useState)(new Map);
      return {
        get: uU => UU.get(uU),
        hold: (0, tU.useCallback)(((UU, FU, tU) => {
          uU((uU => new Map(uU).set(UU, FU))), tU.then((() => {
            uU((uU => {
              const FU = new Map(uU);
              return FU.delete(UU), FU
            }))
          }))
        }), [])
      }
    }
    var oU = FU(1331),
      WU = FU.n(oU),
      KU = FU(1424),
      xU = FU(1712),
      LU = FU(1811),
      eU = FU(4277),
      bU = FU(4961),
      qU = FU(5441);
    var CU = FU(2453),
      vU = FU(1796),
      iU = FU(39908),
      sU = FU(4261),
      GU = FU(4378),
      PU = FU(40075),
      hU = FU(5100),
      EU = FU(384);

    function yU(UU, uU, FU) {
      return uU.map((uU => {
        if ("string" === typeof uU) return uU;
        const tU = "str" in uU ? uU.str : uU;
        return "string" === typeof tU ? tU : "entityName" in tU ? tU.entityName : "translationKey" in tU ? UU(tU.translationKey, (0, KU.r)(tU.params, FU)) : ""
      })).join("")
    }

    function cU(UU, uU, FU, tU, aU) {
      return aU - tU < 6e4 ? UU(`${FU}JustNow`) : UU(FU, {
        time: (0, EU.cb)((0, KU.o)(uU, FU), tU, aU)
      })
    }
    var zU = FU(2363),
      JU = FU(2075),
      SU = FU(1548);

    function ZU(UU) {
      let {
        status: uU
      } = UU;
      return (0, SU.jsx)("span", {
        className: WU()("LobbyManageStatus", {
          LobbyManageStatusRefused: !uU.ok
        }),
        children: (0, SU.jsx)(zU.c, {
          text: uU.text
        })
      })
    }

    function jU(UU) {
      let {
        names: uU,
        cap: FU,
        filterFrom: aU,
        moreLabel: gU,
        reveal: pU = null,
        renderRow: nU
      } = UU;
      const {
        t: NU
      } = (0, KU.C)(), [dU, AU] = (0, tU.useState)(!1), [oU, WU] = (0, tU.useState)(""), LU = dU || null !== pU && uU.indexOf(pU) >= FU, bU = (LU || uU.length <= FU) && null !== aU && uU.length > aU, qU = oU.trim().toLowerCase();
      let CU = LU ? uU : uU.slice(0, FU);
      return bU && "" !== qU && (CU = CU.filter((UU => UU.toLowerCase().includes(qU)))), (0, SU.jsxs)(SU.Fragment, {
        children: [bU && (0, SU.jsx)(JU.c, {
          className: "LobbyManageFilter",
          placeholderText: NU("lobbyManage:findName"),
          ariaLabel: NU("lobbyManage:findName"),
          onValueChange: UU => {
            WU(UU)
          }
        }), CU.length > 0 && (0, SU.jsx)("div", {
          className: "PlayerRows",
          children: CU.map(((UU, uU) => nU(UU, CU.length - uU)))
        }), !LU && uU.length > FU && (0, SU.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, SU.jsx)(eU.c, {
            label: (0, SU.jsxs)(SU.Fragment, {
              children: [gU, " ", (0, SU.jsx)(xU.c, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              AU(!0)
            }
          })
        })]
      })
    }

    function QU(UU) {
      let {
        value: uU,
        placeholder: FU,
        ariaLabel: aU,
        maxLength: gU,
        wide: pU = !1,
        onSave: nU
      } = UU;
      const NU = (0, tU.useRef)(null),
        [dU, AU] = (0, tU.useState)(0),
        oU = (0, tU.useRef)(!0),
        KU = (0, tU.useRef)(null),
        xU = (0, tU.useRef)({
          value: uU,
          onSave: nU
        });
      xU.current = {
        value: uU,
        onSave: nU
      };
      const LU = () => {
        const UU = KU.current;
        KU.current = null, null !== UU && UU !== xU.current.value && xU.current.onSave(UU).then((() => {
          oU.current && AU((UU => UU + 1))
        }))
      };
      return (0, tU.useEffect)((() => {
        null === KU.current && NU.current && (NU.current.value = uU)
      }), [uU, dU]), (0, tU.useEffect)((() => () => {
        oU.current = !1, LU()
      }), []), (0, SU.jsx)("div", {
        className: WU()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: pU
        }),
        onBlur: LU,
        children: (0, SU.jsx)(JU.c, {
          domRef: NU,
          defaultValue: uU,
          placeholderText: FU,
          ariaLabel: aU,
          maxLength: gU,
          onValueChange: UU => {
            KU.current = UU
          },
          onEnter: LU
        })
      })
    }
    const rU = ["mod", "coOwner"],
      IU = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function kU(UU) {
      var uU, FU, gU;
      let {
        name: pU,
        place: nU,
        openedIn: NU,
        isYou: dU,
        manage: oU,
        hiddenNames: WU,
        zIndex: LU
      } = UU;
      const {
        t: eU,
        selectedLanguage: bU
      } = (0, KU.C)(), [qU, CU] = (0, tU.useState)(null), {
        state: EU
      } = oU, zU = `player:${pU}`, JU = (0, iU.h)(nU, null !== EU.gamemodes), jU = oU.statusOf(zU), QU = oU.isPending(zU), kU = AU(), BU = Date.now(), MU = UU => {
        var uU, FU;
        return null !== (uU = null === (FU = (UU => EU.roles.find((uU => uU.role === UU)))(UU)) || void 0 === FU ? void 0 : FU.label) && void 0 !== uU ? uU : UU
      }, XU = UU => {
        const uU = IU[UU];
        return void 0 === uU ? void 0 : eU(uU)
      }, RU = "here" === nU.section || "away" === nU.section ? nU.player : null, fU = null !== (uU = kU.get("role")) && void 0 !== uU ? uU : null === RU || void 0 === RU ? void 0 : RU.role, lU = "here" === nU.section ? nU.player.id : null, {
        playerSocialPreview: OU,
        isFriend: TU
      } = null === lU ? {
        playerSocialPreview: (0, PU.h)(pU, null),
        isFriend: !1
      } : (0, GU.g)(lU, pU), HU = function() {
        oU.send(...arguments)
      }, mU = (UU, uU) => {
        kU.hold("role", UU, oU.send({
          type: "setRole",
          name: pU,
          role: UU
        }, zU, uU))
      };
      let wU = null;
      if ("ban" === (null === qU || void 0 === qU ? void 0 : qU.kind)) wU = eU("lobbyManageEntry:banConfirm", {
        playerName: pU
      });
      else if ("role" === (null === qU || void 0 === qU ? void 0 : qU.kind)) {
        var YU;
        wU = `${eU("lobbyManage:roleConfirm",{playerName:pU,role:MU(qU.role)})} ${null!==(YU=XU(qU.role))&&void 0!==YU?YU:""}`
      } else if (jU) wU = (0, SU.jsx)(ZU, {
        status: jU
      });
      else if (dU) wU = eU("lobbyManage:you");
      else if ("here" === nU.section) "none" === nU.player.role && BU - nU.player.at < 6e5 && (wU = cU(eU, bU.code, "lobbyManage:joinedAgo", nU.player.at, BU));
      else if ("away" === nU.section) {
        if (nU.player.at > 0) {
          const UU = "kicked" === nU.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          wU = cU(eU, bU.code, UU, nU.player.at, BU)
        }
      } else "banned" === nU.section ? null !== nU.bannedAt && (wU = cU(eU, bU.code, "lobbyManage:bannedAgo", nU.bannedAt, BU)) : "banned" === NU && (wU = eU("lobbyManageEntry:unbanned"));
      return (0, SU.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": pU,
        children: (0, SU.jsxs)(sU.g, {
          playerSocialPreview: OU,
          isFriend: TU,
          status: wU,
          opensProfileCard: !dU && (0, GU.i)(!0, pU, WU),
          zIndex: LU,
          children: [null !== qU && (0, SU.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === qU.kind && (0, SU.jsxs)(vU.W, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                CU(null), HU({
                  type: "ban",
                  name: pU
                }, zU)
              },
              children: [(0, SU.jsx)(xU.c, {
                name: "gavel"
              }), (0, SU.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: eU("lobbyManageEntry:ban")
              })]
            }), "role" === qU.kind && (0, SU.jsx)(vU.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: qU.role
              },
              onClick: () => {
                CU(null), mU(qU.role)
              },
              children: eU("lobbyManage:makeRole", {
                role: MU(qU.role)
              })
            }), (0, SU.jsx)(vU.j, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                CU(null)
              },
              children: eU("general:cancel")
            })]
          }), null === qU && (0, SU.jsxs)(SU.Fragment, {
            children: [(0, SU.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [JU.gamemode && null !== RU && (0, SU.jsx)(hU.c, {
                options: (null !== (FU = EU.gamemodes) && void 0 !== FU ? FU : []).map((UU => ({
                  value: UU.value,
                  label: yU(eU, UU.label, WU)
                }))),
                value: null !== (gU = kU.get("gamemode")) && void 0 !== gU ? gU : RU.gamemode,
                disabled: QU,
                revealOnOpen: !0,
                onChange: UU => {
                  (0, aU.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: UU.value
                  }), kU.hold("gamemode", UU.value, oU.send({
                    type: "setGamemode",
                    name: pU,
                    gamemode: UU.value
                  }, zU))
                }
              }), JU.roles.length > 0 && null !== RU && (0, SU.jsx)(hU.c, {
                options: [...EU.roles].reverse().filter((UU => JU.roles.includes(UU.role))).map((UU => ({
                  value: UU.role,
                  label: UU.label
                }))),
                value: "none" === fU ? void 0 : fU,
                placeholder: eU("lobbyManageEntry:giveRole"),
                disabled: QU,
                revealOnOpen: !0,
                onChange: UU => {
                  var uU;
                  (uU = UU.value) !== (null === RU || void 0 === RU ? void 0 : RU.role) && (rU.includes(uU) ? CU({
                    kind: "role",
                    role: uU
                  }) : ((0, aU.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: uU
                  }), mU(uU, XU(uU))))
                }
              }), null !== JU.fixedRole && (0, SU.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: MU(JU.fixedRole)
              })]
            }), (0, SU.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [JU.kick && (0, SU.jsxs)(vU.j, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${eU("lobbyManageEntry:kick")} ${pU}`,
                disabled: QU,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  HU({
                    type: "kick",
                    name: pU
                  }, zU)
                },
                children: [(0, SU.jsx)(xU.c, {
                  name: "person-falling-burst"
                }), (0, SU.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: eU("lobbyManageEntry:kick")
                })]
              }), JU.ban && (0, SU.jsxs)(vU.Y, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${eU("lobbyManageEntry:ban")} ${pU}`,
                disabled: QU,
                padDestructive: !0,
                onClick: () => {
                  CU({
                    kind: "ban"
                  })
                },
                children: [(0, SU.jsx)(xU.c, {
                  name: "gavel"
                }), (0, SU.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: eU("lobbyManageEntry:ban")
                })]
              }), JU.unban && (0, SU.jsxs)(vU.j, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${eU("lobbyManageEntry:unban")} ${pU}`,
                disabled: QU,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  HU({
                    type: "unban",
                    name: pU
                  }, zU)
                },
                children: [(0, SU.jsx)(xU.c, {
                  name: "user-unlock"
                }), (0, SU.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: eU("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function BU(UU) {
      var uU, FU, aU, gU;
      let {
        manage: pU,
        focusRequest: nU,
        onFocused: NU
      } = UU;
      const {
        t: dU
      } = (0, KU.C)(), AU = (0, CU.h)("players"), oU = (0, CU.h)("hiddenPlayerNames"), WU = (0, tU.useRef)(null), {
        state: LU
      } = pU, bU = null === AU.localId ? null : null !== (uU = null === (FU = AU.byId[AU.localId]) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : null, [qU] = (0, tU.useState)((() => (0, iU.p)(LU, bU))), sU = (0, iU.l)(qU, LU, bU), [GU, PU] = (0, tU.useState)(!1), hU = (0, iU.e)(LU, bU), EU = pU.statusOf("kickAll");
      (0, tU.useEffect)((() => {
        var UU, uU;
        if (null === nU) return;
        const FU = null === (UU = WU.current) || void 0 === UU ? void 0 : UU.querySelector(`[data-lobby-manage-row="${CSS.escape(nU.name)}"]`);
        null === FU || void 0 === FU || FU.scrollIntoView({
          block: "center"
        }), null === FU || void 0 === FU || null === (uU = FU.querySelector(".ProfilePreview")) || void 0 === uU || uU.focus({
          preventScroll: !0
        }), NU(nU.seq)
      }), [null === nU || void 0 === nU ? void 0 : nU.seq]);
      const yU = UU => (uU, FU) => (0, SU.jsx)(kU, {
        name: uU,
        place: (0, iU.b)(LU, uU),
        openedIn: UU,
        isYou: uU === bU,
        manage: pU,
        hiddenNames: oU,
        zIndex: FU
      }, uU);
      return (0, SU.jsxs)("div", {
        ref: WU,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [sU.here.length > 0 && (0, SU.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, SU.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, SU.jsx)(eU.c, {
              label: dU("lobbyManage:here"),
              meta: LU.here.length
            }), hU >= iU.n && !GU && (0, SU.jsxs)(vU.Y, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: pU.isPending("kickAll"),
              onClick: () => {
                PU(!0)
              },
              children: [(0, SU.jsx)(xU.c, {
                name: "person-falling-burst"
              }), " ", dU("lobbyManage:kickAll")]
            })]
          }), GU && hU >= iU.n && (0, SU.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, SU.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: dU("lobbyManage:kickAllConfirm", {
                count: hU
              })
            }), (0, SU.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, SU.jsx)(vU.W, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  PU(!1), pU.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: dU("lobbyManage:kickAll")
              }), (0, SU.jsx)(vU.j, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  PU(!1)
                },
                children: dU("general:cancel")
              })]
            })]
          }), EU && (0, SU.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, SU.jsx)(ZU, {
              status: EU
            })
          }), (0, SU.jsx)(jU, {
            names: sU.here,
            cap: sU.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: yU("here")
          })]
        }), sU.away.length > 0 && (0, SU.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, SU.jsx)(eU.c, {
            label: dU("lobbyManage:notHere"),
            meta: sU.away.length
          }), (0, SU.jsx)(jU, {
            names: sU.away,
            cap: 5,
            filterFrom: null,
            moreLabel: dU("lobbyManage:allCount", {
              count: sU.away.length
            }),
            reveal: null !== (aU = null === nU || void 0 === nU ? void 0 : nU.name) && void 0 !== aU ? aU : null,
            renderRow: yU("away")
          })]
        }), sU.banned.length > 0 && (0, SU.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, SU.jsx)(eU.c, {
            label: dU("lobbyManage:banned"),
            meta: sU.banned.length
          }), (0, SU.jsx)(jU, {
            names: sU.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: dU("lobbyManage:allCount", {
              count: sU.banned.length
            }),
            reveal: null !== (gU = null === nU || void 0 === nU ? void 0 : nU.name) && void 0 !== gU ? gU : null,
            renderRow: yU("banned")
          })]
        })]
      })
    }
    var MU = FU(6136),
      XU = FU(2004),
      RU = FU(40052),
      fU = FU(40068),
      lU = FU(40066),
      OU = FU(40057),
      TU = FU(40096),
      HU = FU(40084),
      mU = FU(40093);

    function wU(UU) {
      const uU = new Set;
      for (const FU of UU) uU.add(FU.toLowerCase());
      return uU
    }

    function YU(UU) {
      var uU, FU;
      let {
        state: aU,
        lobbyName: gU,
        listed: pU,
        isListed: nU,
        rC: NU,
        vy: dU,
        statusOf: AU
      } = UU;
      const {
        t: oU,
        selectedLanguage: WU
      } = (0, KU.C)(), xU = (0, XU.k)(), LU = (0, CU.h)("players"), bU = null === LU.localId ? null : null !== (uU = null === (FU = LU.byId[LU.localId]) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : null, qU = (0, tU.useMemo)((() => (0, OU.f)(xU.friends, gU, aU.here.map((UU => UU.name)))), [xU.friends, gU, aU.here]), vU = new Map(qU.map((UU => [UU.friend.name.toLowerCase(), UU]))), iU = function(UU) {
        let {
          refused: uU,
          listed: FU,
          here: tU,
          friends: aU,
          excluded: gU
        } = UU;
        const pU = wU(gU),
          nU = UU => UU.filter((UU => {
            const uU = UU.toLowerCase();
            return !pU.has(uU) && (pU.add(uU), !0)
          }));
        return {
          added: [],
          refused: nU(uU),
          listed: nU(FU),
          suggested: nU([...tU, ...aU])
        }
      }({
        refused: aU.refused.map((UU => UU.name)),
        listed: pU,
        here: aU.here.map((UU => UU.name)),
        friends: qU.flatMap((UU => "here" === UU.place ? [] : [UU.friend.name])),
        excluded: [...null === bU ? [] : [bU], ...[...aU.here, ...aU.away].flatMap((UU => "none" === UU.role || (0, OU.i)(pU, UU.name) ? [] : [UU.name]))]
      }), [sU] = (0, tU.useState)(iU), [hU, EU] = (0, tU.useState)([]), yU = function(UU, uU, FU) {
        const tU = wU(FU),
          aU = wU([...FU, ...UU.refused, ...UU.listed, ...UU.suggested]),
          gU = FU => [...UU[FU].filter((UU => !tU.has(UU.toLowerCase()))), ...uU[FU].filter((UU => {
            const uU = UU.toLowerCase();
            return !aU.has(uU) && (aU.add(uU), !0)
          }))];
        return {
          added: [...FU],
          refused: gU("refused"),
          listed: gU("listed"),
          suggested: gU("suggested")
        }
      }(sU, iU, hU), zU = (UU, uU) => {
        var FU, tU;
        const gU = UU.toLowerCase(),
          pU = vU.get(gU),
          dU = aU.here.find((UU => UU.name.toLowerCase() === gU)),
          KU = aU.refused.find((UU => UU.name.toLowerCase() === gU)),
          xU = null !== (FU = null === AU || void 0 === AU ? void 0 : AU(UU)) && void 0 !== FU ? FU : null;
        let LU = null;
        xU ? LU = (0, SU.jsx)(ZU, {
          status: xU
        }) : KU ? LU = cU(oU, WU.code, "lobbyManage:triedToJoinAgo", KU.at, Date.now()) : pU && dU ? LU = oU("lobbyManage:friendHere") : pU ? LU = "online" === pU.place ? oU("lobbyManage:friendOnline") : oU("lobbyManage:friend") : dU && (LU = oU("lobbyManage:hereStatus"));
        let eU = null !== (tU = null === pU || void 0 === pU ? void 0 : pU.friend) && void 0 !== tU ? tU : (0, PU.h)(UU, null);
        return !pU && null !== dU && void 0 !== dU && dU.id && (eU = (0, GU.g)(dU.id, dU.name).playerSocialPreview), (0, SU.jsx)(HU.d, {
          playerSocialPreview: eU,
          isFriend: void 0 !== pU,
          hideFriendBadge: !0,
          status: LU,
          zIndex: uU,
          Bo: {
            on: nU(UU),
            onChange: uU => {
              NU(UU, uU)
            }
          }
        }, gU)
      }, JU = [...yU.added, ...yU.refused];
      return (0, SU.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, SU.jsx)(eU.c, {
          label: oU("worldSocial:whitelist"),
          meta: pU.length
        }), (0, SU.jsx)(mU.c, {
          label: oU("lobbyManage:add"),
          icon: "user-check",
          placeholder: oU("socialBar:enterPlayerName"),
          onSubmit: async UU => {
            const uU = await dU(UU);
            return uU.ok && EU((uU => [UU, ...uU])), uU
          }
        }), JU.length > 0 && (0, SU.jsx)("div", {
          className: "PlayerRows",
          children: JU.map(((UU, uU) => zU(UU, JU.length - uU)))
        }), (0, SU.jsx)(jU, {
          names: yU.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: oU("lobbyManage:allOnWhitelist", {
            count: yU.listed.length
          }),
          renderRow: zU
        }), (0, SU.jsx)(jU, {
          names: yU.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: oU("lobbyManage:allCount", {
            count: yU.suggested.length
          }),
          renderRow: zU
        })]
      })
    }

    function VU(UU) {
      let {
        manage: uU,
        listing: FU
      } = UU;
      const {
        t: tU
      } = (0, KU.C)(), gU = (UU, FU) => ((0, aU.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: UU
      }), uU.send({
        type: "setListing",
        field: UU,
        value: FU
      }, `listing:${UU}`)), pU = UU => {
        const FU = uU.statusOf(`listing:${UU}`);
        return FU && !FU.ok && (0, SU.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, SU.jsx)(ZU, {
            status: FU
          })
        })
      };
      return (0, SU.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, SU.jsx)(eU.c, {
          label: tU("lobbyManage:inWorldsList")
        }), (0, SU.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, SU.jsx)("div", {
            className: "SliderText",
            children: tU("lobbyManage:description")
          }), (0, SU.jsx)(QU, {
            value: FU.description,
            ariaLabel: tU("lobbyManage:description"),
            wide: !0,
            onSave: UU => gU("description", UU)
          })]
        }), pU("description"), (0, SU.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, SU.jsx)("div", {
            className: "SliderText",
            children: tU("lobbyManage:emojis")
          }), (0, SU.jsx)(QU, {
            value: FU.emojis,
            ariaLabel: tU("lobbyManage:emojis"),
            onSave: UU => gU("emojis", UU)
          })]
        }), pU("emojis"), (0, SU.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, SU.jsx)("div", {
            className: "SliderText",
            children: tU("lobbyManage:colour")
          }), (0, SU.jsx)(DU, {
            value: FU.colour,
            ariaLabel: tU("lobbyManage:colour"),
            onSave: UU => {
              gU("colour", UU)
            }
          })]
        }), pU("colour")]
      })
    }

    function DU(UU) {
      let {
        value: uU,
        ariaLabel: FU,
        onSave: aU
      } = UU;
      const gU = (0, tU.useRef)(null),
        pU = (0, tU.useRef)({
          value: uU,
          onSave: aU
        });
      pU.current = {
        value: uU,
        onSave: aU
      };
      const nU = (0, tU.useRef)(null),
        NU = (0, tU.useRef)(!1),
        dU = UU => {
          NU.current && UU.value !== pU.current.value && UU.value !== nU.current && (nU.current = UU.value, pU.current.onSave(UU.value))
        };
      return (0, tU.useEffect)((() => {
        gU.current && document.activeElement !== gU.current && (gU.current.value = uU)
      }), [uU]), (0, tU.useEffect)((() => {
        const UU = gU.current,
          uU = () => {
            dU(UU)
          };
        return UU.addEventListener("change", uU), () => {
          UU.removeEventListener("change", uU), dU(UU)
        }
      }), []), (0, SU.jsx)("input", {
        ref: gU,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: uU,
        "aria-label": FU,
        onInput: () => {
          NU.current = !0
        },
        onBlur: UU => {
          dU(UU.currentTarget)
        }
      })
    }

    function Uu(UU) {
      let {
        manage: uU
      } = UU;
      const {
        lobbyName: FU,
        shownLobbyName: tU
      } = (0, CU.h)("connectedGame");
      return uU.state.you.canSetVisibility && null !== FU ? (0, SU.jsx)(Fu, {
        manage: uU,
        lobbyName: FU,
        worldCode: null !== tU && void 0 !== tU ? tU : FU
      }, FU) : (0, SU.jsx)(tu, {
        manage: uU,
        lobbyName: null !== FU && void 0 !== FU ? FU : ""
      })
    }

    function uu(UU) {
      return UU.map((UU => UU.toLowerCase())).sort().join(",")
    }

    function Fu(UU) {
      var uU;
      let {
        manage: FU,
        lobbyName: gU,
        worldCode: pU
      } = UU;
      const {
        t: nU
      } = (0, KU.C)(), {
        settings: NU,
        loading: dU,
        change: AU,
        retry: oU,
        refresh: WU
      } = (0, RU.l)(gU), xU = (0, XU.k)(), {
        state: bU
      } = FU, qU = (0, tU.useRef)(NU);
      qU.current = NU;
      const CU = uu(null !== (uU = bU.whitelist) && void 0 !== uU ? uU : []),
        iU = null !== bU.whitelist;
      (0, tU.useEffect)((() => {
        const UU = qU.current;
        null !== UU && (UU.visibility !== bU.visibility || iU && uu(UU.whitelist) !== CU) && WU()
      }), [bU.visibility, CU, iU, WU]);
      const sU = async (UU, uU) => {
        let FU = null;
        return await AU(UU, uU, {
          quiet: !0,
          onAnswer: UU => {
            FU = UU
          }
        }), FU
      }, GU = (UU, uU) => {
        null !== uU && "error" in uU && FU.showStatus(UU, {
          ok: !1,
          text: [nU(uU.error)]
        })
      }, PU = async UU => {
        if (null === NU || UU === NU.visibility) return;
        (0, aU.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: UU
        });
        const uU = "whitelist" === UU ? (0, OU.d)((0, OU.f)(xU.friends, gU, bU.here.map((UU => UU.name))), (0, TU.d)(gU), NU.whitelist) : [],
          FU = await sU({
            setVisibility: UU
          }, (uU => ({
            ...uU,
            visibility: UU
          })));
        GU("mode", FU), null === FU || "error" in FU || await (async UU => {
          for (const uU of (0, OU.k)(UU, MU.F))
            if (!await AU({
                whitelistAdd: uU
              }, (UU => (0, OU.r)(UU, uU, !0)))) return !1;
          return !0
        })(uU)
      }, hU = (0, tU.useMemo)((() => {
        var UU;
        if (null === NU) return [];
        const uU = null !== (UU = bU.whitelist) && void 0 !== UU ? UU : [];
        return [...uU.filter((UU => (0, OU.i)(NU.whitelist, UU))), ...NU.whitelist.filter((UU => !(0, OU.i)(uU, UU)))]
      }), [NU, bU.whitelist]), EU = FU.statusOf("mode");
      return (0, SU.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, SU.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, SU.jsx)(eU.c, {
            label: nU("worldSocial:whoCanJoin")
          }), null === NU && dU && (0, SU.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, SU.jsx)(LU.d, {})
          }), null === NU && !dU && (0, SU.jsx)(vU.j, {
            className: "SmallTextLight",
            onClick: oU,
            children: nU("worldSocial:loadFailed")
          }), null !== NU && (0, SU.jsx)(fU.e, {
            visibility: NU.visibility,
            onPick: UU => {
              PU(UU)
            }
          }), EU && (0, SU.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, SU.jsx)(ZU, {
              status: EU
            })
          }), null !== NU && "private" !== NU.visibility && (0, SU.jsx)(lU.b, {
            worldCode: pU,
            message: null
          })]
        }), "whitelist" === (null === NU || void 0 === NU ? void 0 : NU.visibility) && (0, SU.jsx)(YU, {
          state: bU,
          lobbyName: gU,
          listed: hU,
          isListed: UU => (0, OU.i)(NU.whitelist, UU),
          rC: (UU, uU) => {
            (0, aU.reportAnalyticsClick)(uU ? {
              id: "lobby_manage.whitelist_add",
              value: "Bo"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), sU(uU ? {
              whitelistAdd: [UU]
            } : {
              whitelistRemove: UU
            }, (FU => (0, OU.r)(FU, [UU], uU))).then((uU => {
              GU(`whitelist:${UU.toLowerCase()}`, uU)
            }))
          },
          vy: async UU => {
            (0, aU.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const uU = await sU({
              whitelistAdd: [UU]
            }, (uU => (0, OU.r)(uU, [UU], !0)));
            return null === uU ? {
              ok: !1,
              error: nU("worldSocial:changeFailed")
            } : "error" in uU ? {
              ok: !1,
              error: nU(uU.error)
            } : (0, OU.i)(uU.notFound, UU) ? {
              ok: !1,
              error: nU("lobbyManage:noPlayerCalled", {
                playerName: UU
              })
            } : {
              ok: !0
            }
          },
          statusOf: UU => FU.statusOf(`whitelist:${UU.toLowerCase()}`)
        }), "public" === (null === NU || void 0 === NU ? void 0 : NU.visibility) && null !== bU.listing && (0, SU.jsx)(VU, {
          manage: FU,
          listing: bU.listing
        })]
      })
    }

    function tu(UU) {
      var uU;
      let {
        manage: FU,
        lobbyName: tU
      } = UU;
      const {
        t: gU
      } = (0, KU.C)(), {
        state: pU
      } = FU, nU = AU(), NU = null !== (uU = pU.whitelist) && void 0 !== uU ? uU : [];
      return (0, SU.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, SU.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, SU.jsx)(eU.c, {
            label: gU("worldSocial:whoCanJoin")
          }), (0, SU.jsx)("div", {
            className: "LobbyManageModeText",
            children: gU(`worldSocial:${pU.visibility}`)
          })]
        }), "whitelist" === pU.visibility && pU.you.canEditWhitelist && (0, SU.jsx)(YU, {
          state: pU,
          lobbyName: tU,
          listed: NU,
          isListed: UU => {
            var uU;
            return null !== (uU = nU.get(UU.toLowerCase())) && void 0 !== uU ? uU : (0, OU.i)(NU, UU)
          },
          rC: (UU, uU) => {
            (0, aU.reportAnalyticsClick)(uU ? {
              id: "lobby_manage.whitelist_add",
              value: "Bo"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const tU = UU.toLowerCase();
            nU.hold(tU, uU, FU.send(uU ? {
              type: "whitelistAdd",
              names: [UU]
            } : {
              type: "whitelistRemove",
              name: UU
            }, `whitelist:${tU}`))
          },
          vy: async UU => {
            (0, aU.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const uU = await FU.send({
              type: "whitelistAdd",
              names: [UU]
            }, "whitelist-field");
            return uU.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, SU.jsx)(zU.c, {
                text: uU.message
              })
            }
          },
          statusOf: UU => FU.statusOf(`whitelist:${UU.toLowerCase()}`)
        }), "public" === pU.visibility && null !== pU.listing && (0, SU.jsx)(VU, {
          manage: FU,
          listing: pU.listing
        })]
      })
    }
    var au = FU(6617),
      gu = FU(1679);
    const pu = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const nu = (0, tU.memo)((function(UU) {
      var uU;
      let {
        rule: FU,
        value: tU,
        status: aU,
        pending: gU,
        hiddenNames: pU,
        zk: nU,
        onAction: NU
      } = UU;
      const {
        t: dU
      } = (0, KU.C)(), AU = UU => nU(FU, UU), oU = (UU, uU) => {
        NU(FU, UU, uU)
      }, WU = yU(dU, FU.label, pU), xU = FU.info ? yU(dU, FU.info, pU) : void 0, LU = FU.placeholder ? yU(dU, FU.placeholder, pU) : void 0, eU = (null !== (uU = FU.options) && void 0 !== uU ? uU : []).map((UU => ({
        value: UU.value,
        label: yU(dU, UU.label, pU)
      }))), bU = Math.max(0, ...eU.map((UU => function(UU) {
        let uU = 0;
        for (const FU of UU) uU += pu.test(FU) ? 2 : 1;
        return uU
      }(UU.label)))), qU = aU && (0, SU.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, SU.jsx)(ZU, {
          status: aU
        })
      }), CU = (0, SU.jsxs)("div", {
        className: "SliderText",
        children: [WU, void 0 !== xU && (0, SU.jsx)(gu.b, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: xU
        })]
      });
      return "toggle" === FU.kind ? (0, SU.jsxs)(SU.Fragment, {
        children: [(0, SU.jsx)(au.c, {
          label: WU,
          checked: !0 === tU,
          circleInfoText: xU,
          disabled: gU,
          onClick: AU
        }), qU]
      }) : "choice" === FU.kind && eU.length <= 3 ? (0, SU.jsxs)(SU.Fragment, {
        children: [(0, SU.jsx)(au.d, {
          label: WU,
          options: eU,
          value: String(tU),
          circleInfoText: xU,
          onChange: AU
        }), qU]
      }) : (0, SU.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [CU, "choice" === FU.kind && (0, SU.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": bU
          },
          children: (0, SU.jsx)(hU.c, {
            options: eU,
            value: String(tU),
            disabled: gU,
            revealOnOpen: !0,
            onChange: UU => {
              AU(UU.value)
            }
          })
        }), ("number" === FU.kind || "text" === FU.kind) && (0, SU.jsx)(QU, {
          value: null === tU ? "" : String(tU),
          placeholder: LU,
          ariaLabel: WU,
          onSave: UU => {
            const uU = UU.trim(),
              tU = Number(uU);
            return AU("number" === FU.kind && "" !== uU && Number.isFinite(tU) ? tU : uU)
          }
        }), "action" === FU.kind && (0, SU.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [eU.length > 3 && (0, SU.jsx)(hU.c, {
            options: eU,
            value: {
              value: "",
              label: null !== LU && void 0 !== LU ? LU : WU
            },
            disabled: gU,
            revealOnOpen: !0,
            onChange: UU => {
              oU(UU.value)
            }
          }), eU.length > 0 && eU.length <= 3 && eU.map((UU => (0, SU.jsx)(vU.j, {
            className: "SmallTextLight",
            disabled: gU,
            onClick: () => {
              oU(UU.value)
            },
            children: UU.label
          }, UU.value))), 0 === eU.length && (0, SU.jsx)(vU.j, {
            className: "SmallTextLight",
            disabled: gU,
            onClick: () => {
              oU()
            },
            children: null !== LU && void 0 !== LU ? LU : WU
          })]
        }), "names" === FU.kind && (0, SU.jsx)(Nu, {
          names: Array.isArray(tU) ? tU : [],
          pending: gU,
          onAction: oU
        }), qU]
      })
    }));

    function Nu(UU) {
      let {
        names: uU,
        pending: FU,
        onAction: aU
      } = UU;
      const {
        t: gU
      } = (0, KU.C)(), pU = (0, tU.useRef)(null), [nU, NU] = (0, tU.useState)(""), dU = () => {
        const UU = nU.trim();
        "" !== UU && (aU(UU, "add"), pU.current && (pU.current.value = ""), NU(""))
      };
      return (0, SU.jsxs)("div", {
        className: "LobbyManageNames",
        children: [uU.map((UU => (0, SU.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, SU.jsx)("span", {
            className: "LobbyManageNameText",
            children: UU
          }), (0, SU.jsx)(vU.j, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: gU("lobbyManage:removeName", {
              name: UU
            }),
            disabled: FU,
            onClick: () => {
              aU(UU, "remove")
            },
            children: (0, SU.jsx)(xU.c, {
              name: "xmark"
            })
          })]
        }, UU))), (0, SU.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, SU.jsx)(JU.c, {
            domRef: pU,
            placeholderText: gU("lobbyManage:namePlaceholder"),
            ariaLabel: gU("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: UU => {
              NU(UU)
            },
            onEnter: dU
          }), (0, SU.jsx)(vU.j, {
            className: "SmallTextLight",
            disabled: FU || "" === nU.trim(),
            onClick: dU,
            children: gU("lobbyManage:addHere")
          })]
        })]
      })
    }
    const du = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function Au(UU, uU) {
      return du.map((FU => {
        let {
          group: tU,
          title: aU
        } = FU;
        const gU = UU.filter((UU => UU.group === tU && void 0 === UU.parent)).map((FU => {
          const tU = !0 === uU(FU) ? UU.filter((UU => UU.parent === FU.key)) : [];
          return {
            rule: FU,
            children: tU
          }
        }));
        return {
          group: tU,
          title: aU,
          items: gU
        }
      }))
    }

    function ou(UU) {
      return UU.flatMap((UU => {
        let {
          items: uU
        } = UU;
        return uU.flatMap((UU => {
          let {
            rule: uU,
            children: FU
          } = UU;
          return [uU, ...FU]
        }))
      }))
    }

    function Wu(UU) {
      let {
        manage: uU,
        rowsShown: FU
      } = UU;
      const {
        t: gU
      } = (0, KU.C)(), pU = (0, CU.h)("hiddenPlayerNames"), {
        rules: nU
      } = uU.state, NU = AU(), dU = UU => {
        const uU = NU.get(UU.key);
        return void 0 === uU ? UU.value : uU
      }, oU = Au(nU, dU), [WU] = (0, tU.useState)((() => ou(oU).map((UU => UU.key)))), xU = FU === 1 / 0 ? null : new Set(WU.slice(0, FU)), LU = UU => null === xU || xU.has(UU.key), {
        hold: bU
      } = NU, qU = (0, tU.useCallback)(((UU, FU) => {
        (0, aU.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: UU.key
        });
        const tU = uU.send({
          type: "setRule",
          key: UU.key,
          value: FU
        }, `rule:${UU.key}`);
        return bU(UU.key, FU, tU), tU
      }), [uU, bU]), vU = (0, tU.useCallback)(((UU, FU, tU) => {
        (0, aU.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: UU.key
        }), uU.send({
          type: "ruleAction",
          key: UU.key,
          ...void 0 === FU ? {} : {
            arg: FU
          },
          ...void 0 === tU ? {} : {
            op: tU
          }
        }, `rule:${UU.key}`, void 0 === tU ? gU("lobbyManage:setJustNow") : void 0)
      }), [uU, gU]), iU = UU => {
        const FU = `rule:${UU.key}`;
        return (0, SU.jsx)(nu, {
          rule: UU,
          value: dU(UU),
          status: uU.statusOf(FU),
          pending: uU.isPending(FU),
          hiddenNames: pU,
          zk: qU,
          onAction: vU
        }, UU.key)
      };
      return (0, SU.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: oU.map((UU => {
          let {
            group: uU,
            title: FU,
            items: aU
          } = UU;
          const pU = aU.filter((UU => {
            let {
              rule: uU
            } = UU;
            return LU(uU)
          }));
          return 0 === pU.length ? null : (0, SU.jsxs)(tU.Fragment, {
            children: [(0, SU.jsx)(eU.c, {
              label: gU(FU)
            }), pU.map((UU => {
              let {
                rule: uU,
                children: FU
              } = UU;
              return 0 === FU.length ? iU(uU) : (0, SU.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [iU(uU), FU.filter(LU).map(iU)]
              }, uU.key)
            }))]
          }, uU)
        }))
      })
    }
    const Ku = {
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
      xu = 5,
      Lu = (0, tU.memo)((function(UU) {
        let {
          page: uU,
          manage: FU,
          leaderboard: aU,
          focusRequest: gU,
          onFocused: pU,
          ruleRowsShown: nU
        } = UU;
        return "leaderboard" === uU ? (0, SU.jsx)(tU.Suspense, {
          fallback: (0, SU.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, SU.jsx)(LU.d, {})
          }),
          children: aU
        }) : "joining" === uU ? (0, SU.jsx)(Uu, {
          manage: FU
        }) : "rules" === uU ? (0, SU.jsx)(Wu, {
          manage: FU,
          rowsShown: nU
        }) : (0, SU.jsx)(BU, {
          manage: FU,
          focusRequest: gU,
          onFocused: pU
        })
      }));

    function eu(UU) {
      let {
        page: uU
      } = UU;
      const {
        t: FU
      } = (0, KU.C)(), tU = Ku[uU];
      return (0, SU.jsxs)(SU.Fragment, {
        children: [(0, SU.jsx)(xU.c, {
          name: tU.icon
        }), " ", (0, SU.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: FU(tU.title)
        })]
      })
    }

    function bu(UU) {
      var uU;
      const {
        t: FU
      } = (0, KU.C)(), {
        pages: gU,
        landing: pU
      } = UU, NU = (0, tU.useRef)(null), dU = (0, tU.useRef)(null), AU = (0, tU.useRef)(null), oU = (0, tU.useRef)(new Map), [xU, LU] = (0, tU.useState)(null), CU = (0, tU.useRef)(xU), vU = (0, tU.useRef)(0), [iU, sU] = (0, tU.useState)(gU[0]), GU = null !== xU && void 0 !== xU ? xU : gU.includes(iU) ? iU : gU[0], [PU] = (0, tU.useState)(null !== (uU = null === pU || void 0 === pU ? void 0 : pU.page) && void 0 !== uU ? uU : null), hU = null !== PU && gU.includes(PU) ? [PU, ...gU.filter((UU => UU !== PU))] : gU, [EU] = (0, tU.useState)((() => {
        const uU = ou(Au(UU.manage.state.rules, (UU => UU.value)));
        return Math.max(1, Math.ceil(uU.length / xu))
      })), yU = hU.flatMap((UU => "rules" === UU ? Array(EU).fill(UU) : [UU])), cU = function(UU, uU) {
        const [FU, aU] = (0, tU.useState)(UU), gU = FU >= uU;
        return gU && FU !== 1 / 0 && aU(1 / 0), (0, tU.useLayoutEffect)((() => {
          if (gU) return;
          let UU = !0;
          return (0, qU.d)().then((() => {
            UU && aU((UU => UU + 1))
          })), () => {
            UU = !1
          }
        }), [FU, gU]), gU ? 1 / 0 : FU
      }(1, yU.length), zU = yU.slice(0, cU), JU = new Set(zU), ZU = cU < yU.length, jU = ZU ? zU.filter((UU => "rules" === UU)).length * xu : 1 / 0, QU = (0, tU.useRef)(UU.focusRequest);
      QU.current = UU.focusRequest;
      const rU = UU => {
          CU.current = UU, LU(UU)
        },
        IU = () => {
          var UU, uU;
          NU.current.style.scrollPaddingTop = `${null!==(UU=null===(uU=AU.current)||void 0===uU?void 0:uU.offsetHeight)&&void 0!==UU?UU:0}px`
        },
        kU = UU => {
          const uU = NU.current,
            FU = oU.current.get(UU);
          if (void 0 === FU) return;
          const tU = document.activeElement,
            aU = QU.current,
            gU = null === aU ? null : FU.querySelector(`[data-lobby-manage-row="${CSS.escape(aU.name)}"]`);
          IU(), tU instanceof HTMLElement && null !== gU && void 0 !== gU && gU.contains(tU) ? tU.scrollIntoView({
            block: "center"
          }) : null === FU.previousElementSibling ? uU.scrollTop = 0 : FU.scrollIntoView({
            block: "start"
          }), vU.current = uU.scrollTop
        },
        BU = UU => {
          (0, aU.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: UU
          }), rU(UU), kU(UU)
        },
        MU = () => {
          var UU, uU;
          const FU = NU.current,
            tU = FU.getBoundingClientRect().top + (null !== (UU = null === (uU = AU.current) || void 0 === uU ? void 0 : uU.offsetHeight) && void 0 !== UU ? UU : 0),
            aU = gU.map((UU => {
              var uU, FU;
              return (null !== (uU = null === (FU = oU.current.get(UU)) || void 0 === FU ? void 0 : FU.getBoundingClientRect().top) && void 0 !== uU ? uU : 1 / 0) - tU
            })),
            pU = !ZU && FU.scrollTop + FU.clientHeight >= FU.scrollHeight - 1;
          sU(gU[(0, nU.i)(aU, pU)])
        },
        XU = () => {
          null !== CU.current && (rU(null), MU())
        };
      (0, tU.useLayoutEffect)((() => {
        null !== pU && gU.includes(pU.page) && BU(pU.page)
      }), [null === pU || void 0 === pU ? void 0 : pU.seq]), (0, tU.useLayoutEffect)((() => {
        null === CU.current || gU.includes(CU.current) || XU()
      }));
      const {
        onFocused: RU
      } = UU, fU = (0, tU.useCallback)((UU => {
        null !== CU.current && kU(CU.current), RU(UU)
      }), [RU]);
      (0, tU.useLayoutEffect)((() => {
        const UU = CU.current;
        null !== UU && (!ZU || gU.indexOf(yU[cU - 1]) < gU.indexOf(UU)) && kU(UU)
      }), [cU]), (0, tU.useEffect)((() => {
        const UU = new ResizeObserver((() => {
          null !== CU.current ? kU(CU.current) : IU()
        }));
        return UU.observe(NU.current), UU.observe(dU.current), () => {
          UU.disconnect()
        }
      }), []), (0, tU.useLayoutEffect)((() => {
        const UU = AU.current,
          uU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SegmentedToggleOptionSelected");
        uU && (UU.scrollLeft = Math.min(uU.offsetLeft, Math.max(UU.scrollLeft, uU.offsetLeft + uU.offsetWidth - UU.clientWidth)))
      }), [GU]);
      return (0, SU.jsxs)("div", {
        ref: NU,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === CU.current ? MU() : Math.abs(NU.current.scrollTop - vU.current) > 1 && XU()
        },
        onClick: UU => {
          var uU;
          null !== (uU = AU.current) && void 0 !== uU && uU.contains(UU.target) || XU()
        },
        onFocus: UU => {
          var uU;
          const FU = null === CU.current ? null : oU.current.get(CU.current);
          !FU || FU.contains(UU.target) || null !== (uU = AU.current) && void 0 !== uU && uU.contains(UU.target) || XU()
        },
        children: [gU.length > 1 && (0, SU.jsx)("div", {
          ref: AU,
          className: "LobbyManageChips",
          children: (0, SU.jsx)(bU.b, {
            options: gU.map((UU => ({
              value: UU,
              label: (0, SU.jsx)(eu, {
                page: UU
              }),
              ariaLabel: FU(Ku[UU].title)
            }))),
            value: GU,
            padTabs: "2",
            ariaLabel: FU("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: BU
          })
        }), (0, SU.jsx)("div", {
          ref: dU,
          className: WU()("LobbyManageInner", {
            Staging: ZU
          }),
          children: gU.filter((UU => JU.has(UU))).map((uU => {
            const FU = uU === xU;
            return (0, SU.jsxs)("section", {
              ref: UU => {
                UU ? oU.current.set(uU, UU) : oU.current.delete(uU)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": FU || void 0,
              children: [gU.length > 1 && (0, SU.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": FU || void 0,
                "data-pad-unavailable": FU || void 0,
                children: (0, SU.jsx)(eU.c, {
                  label: (0, SU.jsx)(eu, {
                    page: uU
                  })
                })
              }), (0, SU.jsx)(Lu, {
                page: uU,
                manage: UU.manage,
                leaderboard: UU.leaderboard,
                focusRequest: UU.focusRequest,
                onFocused: fU,
                ruleRowsShown: "rules" === uU ? jU : 1 / 0
              })]
            }, uU)
          }))
        })]
      })
    }

    function qu(UU) {
      return void 0 === (null === UU || void 0 === UU ? void 0 : UU.page) ? null : {
        page: UU.page,
        seq: UU.seq
      }
    }

    function Cu(UU) {
      let {
        leaderboard: uU
      } = UU;
      const FU = function() {
          const UU = (0, NU.i)("lobbyManage"),
            [uU, FU] = (0, tU.useReducer)((UU => UU + 1), 0),
            [aU] = (0, tU.useState)((() => new dU.e(FU)));
          return (0, tU.useEffect)((() => {
            const UU = aU.nextDeadline();
            if (null === UU) return;
            const uU = setTimeout((() => {
              aU.expire(Date.now()), FU()
            }), Math.max(0, UU - Date.now()));
            return () => {
              clearTimeout(uU)
            }
          })), (0, tU.useMemo)((() => null === UU ? null : {
            state: UU,
            send: (UU, uU, tU) => {
              const gU = aU.send(UU, uU, null !== tU && void 0 !== tU ? tU : null);
              return FU(), gU
            },
            statusOf: UU => aU.statusOf(UU, Date.now()),
            showStatus: (UU, uU) => {
              aU.show(UU, uU)
            },
            isPending: UU => aU.isPending(UU)
          }), [UU, uU, aU])
        }(),
        AU = (0, nU.l)((0, gU.c)()),
        oU = (0, pU.l)(),
        [WU, KU] = (0, tU.useState)((() => qu(oU))),
        [xU, LU] = (0, tU.useState)(null);
      return (0, tU.useEffect)((() => {
        null === oU && (0, aU.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, tU.useEffect)((() => {
        null !== oU && (KU((UU => (null === UU || void 0 === UU ? void 0 : UU.seq) === oU.seq ? UU : qu(oU))), void 0 !== oU.focusName && "players" === oU.page ? LU({
          name: oU.focusName,
          seq: oU.seq
        }) : (0, pU.j)(oU.seq))
      }), [null === oU || void 0 === oU ? void 0 : oU.seq]), null === FU ? null : (0, SU.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, SU.jsx)(bu, {
          pages: (0, nU.f)(FU.state, AU),
          manage: FU,
          leaderboard: uU,
          focusRequest: xU,
          onFocused: pU.j,
          landing: WU
        })
      })
    }
  },
  39904: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU,
      i: () => NU
    });
    var tU = FU(1833),
      aU = FU(2430),
      gU = FU(2400);
    const pU = 1e4;
    let nU = 0;

    function NU(UU) {
      const uU = ++nU;
      return new Promise((FU => {
        const nU = uU => {
            NU(), clearTimeout(dU), !1 === (null === uU || void 0 === uU ? void 0 : uU.ok) && (0, tU.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: UU.type
            }), FU(uU)
          },
          NU = aU.d.subscribe("lobbyManage", (UU => {
            const FU = function(UU, uU) {
              var FU;
              return null !== (FU = null === UU || void 0 === UU ? void 0 : UU.results.find((UU => UU.requestId === uU))) && void 0 !== FU ? FU : null
            }(UU, uU);
            null !== FU && nU(FU)
          })),
          dU = setTimeout((() => {
            nU(null)
          }), pU);
        gU.gameBridge.send("lobbyManage", {
          ...UU,
          requestId: uU
        })
      }))
    }
    const dU = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class AU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NU;
        this.onChange = UU, this.sendAction = uU, this.pending = new Map, this.statuses = new Map
      }
      send(UU, uU, FU) {
        var tU;
        return this.statuses.delete(uU), this.pending.set(uU, (null !== (tU = this.pending.get(uU)) && void 0 !== tU ? tU : 0) + 1), this.sendAction(UU).then((UU => {
          var tU;
          const aU = null !== UU && void 0 !== UU ? UU : {
              requestId: -1,
              ok: !1,
              message: dU
            },
            gU = (null !== (tU = this.pending.get(uU)) && void 0 !== tU ? tU : 1) - 1;
          gU > 0 ? this.pending.set(uU, gU) : this.pending.delete(uU);
          const pU = !aU.ok || aU.message.length > 0 ? aU.message : null === FU ? null : [FU];
          return null !== pU && this.statuses.set(uU, {
            ok: aU.ok,
            text: pU,
            until: Date.now() + 4e3
          }), this.onChange(), aU
        }))
      }
      show(UU, uU) {
        this.statuses.set(UU, {
          ...uU,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(UU) {
        for (const [uU, FU] of this.statuses) FU.until <= UU && this.statuses.delete(uU)
      }
      nextDeadline() {
        let UU = null;
        for (const FU of this.statuses.values()) {
          var uU;
          UU = Math.min(null !== (uU = UU) && void 0 !== uU ? uU : 1 / 0, FU.until)
        }
        return UU
      }
      statusOf(UU, uU) {
        const FU = this.statuses.get(UU);
        return !FU || FU.until <= uU ? null : {
          ok: FU.ok,
          text: FU.text
        }
      }
      isPending(UU) {
        return this.pending.has(UU)
      }
    }
  },
  39908: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      e: () => oU,
      h: () => AU,
      k: () => dU,
      l: () => pU,
      n: () => tU,
      p: () => gU
    });
    const tU = 2;

    function aU(UU, uU, FU) {
      const tU = UU.filter((UU => UU.name !== uU)),
        aU = tU.filter((UU => "none" === UU.role)).sort(((UU, uU) => uU.at - UU.at)),
        gU = tU.filter((UU => "none" !== UU.role)).sort(((UU, uU) => FU.indexOf(UU.role) - FU.indexOf(uU.role) || uU.at - UU.at));
      return [...UU.some((UU => UU.name === uU)) && null !== uU ? [uU] : [], ...[...aU, ...gU].map((UU => UU.name))]
    }

    function gU(UU, uU) {
      const FU = UU.banned.map((UU => UU.name)),
        tU = new Set(FU);
      return {
        here: aU(UU.here, uU, UU.roles.map((UU => UU.role))),
        away: UU.away.filter((UU => !tU.has(UU.name))).map((UU => UU.name)),
        banned: FU
      }
    }

    function pU(UU, uU, FU) {
      const tU = new Set([...UU.here, ...UU.away, ...UU.banned]),
        aU = gU(uU, FU),
        pU = uU => {
          const FU = aU[uU].filter((UU => !tU.has(UU)));
          for (const UU of FU) tU.add(UU);
          return [...UU[uU], ...FU]
        };
      return {
        here: pU("here"),
        away: pU("away"),
        banned: pU("banned")
      }
    }

    function nU(UU, uU) {
      const FU = UU.here.find((UU => UU.name === uU));
      if (FU) return {
        section: "here",
        player: FU
      };
      const tU = UU.banned.find((UU => UU.name === uU));
      if (tU) return {
        section: "banned",
        bannedAt: tU.at
      };
      const aU = UU.away.find((UU => UU.name === uU));
      return aU ? {
        section: "away",
        player: aU
      } : {
        section: "gone"
      }
    }
    const NU = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function dU(UU) {
      const uU = UU.can.roles.filter((uU => "none" !== uU || "none" !== UU.role));
      return uU.some((uU => uU !== UU.role)) ? uU : []
    }

    function AU(UU, uU) {
      if ("banned" === UU.section) return {
        ...NU,
        unban: !0
      };
      if ("gone" === UU.section) return NU;
      const {
        player: FU
      } = UU, tU = "here" === UU.section, aU = dU(FU), gU = tU && uU && null !== FU.gamemode && FU.can.gamemode;
      return {
        gamemode: gU,
        roles: aU,
        fixedRole: 0 !== aU.length || "none" === FU.role && !gU ? null : FU.role,
        kick: tU && FU.can.kick,
        ban: FU.can.ban,
        unban: !1
      }
    }

    function oU(UU, uU) {
      return UU.here.filter((UU => UU.name !== uU && "none" === UU.role && UU.can.kick)).length
    }
  },
  40093: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => oU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(2075),
      nU = FU(1796),
      NU = FU(1811),
      dU = FU(1712),
      AU = FU(1548);

    function oU(UU) {
      let {
        label: uU,
        icon: FU,
        placeholder: aU,
        onSubmit: oU
      } = UU;
      const WU = (0, tU.useRef)(null),
        [KU, xU] = (0, tU.useState)(""),
        [LU, eU] = (0, tU.useState)("Enter"),
        [bU, qU] = (0, tU.useState)(null);
      (0, tU.useEffect)((() => {
        if ("Success" !== LU && "Error" !== LU) return;
        const UU = setTimeout((() => {
          "Success" === LU && WU.current && (WU.current.value = "", xU("")), eU("Enter")
        }), "Success" === LU ? 1e3 : 4e3);
        return () => {
          clearTimeout(UU)
        }
      }), [LU]);
      const CU = () => {
        const UU = KU.trim();
        "" !== UU && "Enter" === LU && (eU("Loading"), oU(UU).then((UU => {
          WU.current && ("error" in UU ? null === UU.error ? eU("Enter") : (qU(UU.error), eU("Error")) : eU("Success"))
        })))
      };
      return (0, AU.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: UU => {
          UU.target === WU.current && "Escape" !== UU.key && UU.stopPropagation()
        },
        children: [(0, AU.jsxs)("div", {
          className: gU()("AddFriendBodyOverlay", `AddFriendBodyOverlay${LU}`),
          children: ["Loading" === LU && (0, AU.jsx)(NU.d, {}), "Success" === LU && (0, AU.jsx)(dU.c, {
            name: "check"
          }), "Error" === LU && bU]
        }), (0, AU.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, AU.jsx)(pU.c, {
            className: "PlayerSearchInput",
            domRef: WU,
            maxLength: 32,
            placeholderText: aU,
            ariaLabel: aU,
            stopPropagation: !1,
            onValueChange: UU => {
              xU(UU)
            },
            onEnter: CU
          }), (0, AU.jsxs)(nU.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== LU || "" === KU.trim(),
            onClick: CU,
            children: [(0, AU.jsx)(dU.c, {
              name: FU
            }), " ", uU]
          })]
        })]
      })
    }
  },
  40068: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => oU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1424),
      nU = FU(1712),
      NU = FU(1548);
    const dU = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      AU = ["unlisted", "public", "whitelist", "private"];

    function oU(UU) {
      let {
        visibility: uU,
        onPick: FU
      } = UU;
      const {
        t: aU
      } = (0, pU.C)(), oU = (0, tU.useRef)([]);
      return (0, NU.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": aU("worldSocial:whoCanJoin"),
        children: AU.map(((UU, tU) => {
          const pU = UU === uU;
          return (0, NU.jsxs)("button", {
            ref: UU => {
              oU.current[tU] = UU
            },
            type: "button",
            className: gU()("WorldSocialTile", {
              WorldSocialTileSelected: pU
            }),
            "aria-pressed": pU,
            tabIndex: pU ? 0 : -1,
            onKeyDown: UU => {
              ((UU, uU) => {
                const FU = "ArrowRight" === UU.key || "ArrowDown" === UU.key ? 1 : "ArrowLeft" === UU.key || "ArrowUp" === UU.key ? -1 : 0;
                var tU;
                0 !== FU && (UU.preventDefault(), null === (tU = oU.current[(uU + FU + AU.length) % AU.length]) || void 0 === tU || tU.focus())
              })(UU, tU)
            },
            onClick: () => {
              FU(UU)
            },
            children: [(0, NU.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, NU.jsx)(nU.c, {
                name: dU[UU]
              })
            }), (0, NU.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, NU.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: aU(`worldSocial:${UU}`)
              }), (0, NU.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: aU(`worldSocial:${UU}Description`)
              })]
            })]
          }, UU)
        }))
      })
    }
  },
  40084: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU
    });
    var tU = FU(1424),
      aU = FU(4261),
      gU = FU(5834),
      pU = FU(1548);

    function nU(UU) {
      let {
        Bo: uU,
        children: FU,
        ...nU
      } = UU;
      const {
        t: NU
      } = (0, tU.C)();
      return (0, pU.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          uU.onChange(!uU.on)
        },
        children: (0, pU.jsx)(aU.g, {
          ...nU,
          opensProfileCard: !1,
          children: (0, pU.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: UU => {
              UU.stopPropagation()
            },
            children: [FU, (0, pU.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, pU.jsx)(gU.d, {
                checked: uU.on,
                disabled: !1,
                ariaLabel: NU("worldSocial:letJoin", {
                  playerName: nU.playerSocialPreview.name
                }),
                onChange: UU => {
                  uU.onChange(UU.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  40066: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => xU
    });
    var tU = FU(55),
      aU = FU(1424),
      gU = FU(2305),
      pU = FU(101),
      nU = FU(22),
      NU = FU(1833),
      dU = FU(4308),
      AU = FU(36621),
      oU = FU(1796),
      WU = FU(1712),
      KU = FU(1548);

    function xU(UU) {
      let {
        worldCode: uU,
        message: FU
      } = UU;
      const {
        t: xU
      } = (0, aU.C)(), {
        isTouchScreen: LU
      } = (0, nU.m)(["isTouchScreen"]), eU = pU.featureFlags.canUseInviteLinks, bU = (0, AU.k)(eU && null === FU), [qU, CU] = (0, dU.h)(), vU = (0, tU.useRef)(null);
      if (null !== FU) return (0, KU.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, KU.jsx)(WU.c, {
          name: "lock"
        }), (0, KU.jsx)("span", {
          children: FU
        })]
      });
      const iU = eU ? bU : uU,
        sU = LU && eU && (0, dU.d)();
      return (0, KU.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!eU && (0, KU.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: xU("worldSocial:worldCode")
        }), (0, KU.jsx)("input", {
          ref: vU,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== iU && void 0 !== iU ? iU : "",
          "aria-label": xU(eU ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: UU => {
            UU.currentTarget.select()
          }
        }), (0, KU.jsxs)(oU.f, {
          className: "WorldSocialCopy",
          disabled: null === iU,
          onClick: () => {
            null !== iU && (0, dU.e)(iU, {
              useShareSheet: sU,
              onOutcome: UU => {
                if ((0, NU.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== UU || eU ? UU : "code"
                  }), "copied" === UU) CU();
                else if ("failed" === UU) {
                  var uU;
                  null === (uU = vU.current) || void 0 === uU || uU.focus(), gU.i.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, KU.jsx)(WU.c, {
            name: qU ? "check" : sU ? "up-from-bracket" : "copy"
          }), " ", xU(qU ? "general:copied" : sU ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  40075: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => KU,
      e: () => WU,
      h: () => oU
    });
    var tU = FU(703),
      aU = FU(1424),
      gU = FU(2004),
      pU = FU(4261),
      nU = FU(4206),
      NU = FU(1796),
      dU = FU(40084),
      AU = FU(1548);

    function oU(UU, uU) {
      var FU;
      return {
        isError: !1,
        name: UU,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== uU && void 0 !== uU ? uU : {},
        nameColour: null !== (FU = null === uU || void 0 === uU ? void 0 : uU.nameColour) && void 0 !== FU ? FU : tU.b,
        location: {
          status: "offline"
        }
      }
    }

    function WU(UU) {
      let {
        player: uU,
        isFriend: FU = !1,
        status: tU,
        showLocation: NU = void 0 === tU,
        Bo: oU,
        onSendFriendRequest: WU,
        actions: KU,
        zIndex: xU
      } = UU;
      const {
        t: LU
      } = (0, aU.C)();
      let eU = tU;
      null !== oU && void 0 !== oU && oU.on && (eU = (0, AU.jsxs)(AU.Fragment, {
        children: [null !== tU && void 0 !== tU ? tU : (0, AU.jsx)(nU.b, {
          socialPreview: uU
        }), (0, AU.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", LU("worldSocial:canJoin")]
        })]
      }));
      const bU = {
        playerSocialPreview: uU,
        isFriend: FU,
        hideFriendBadge: !0,
        onFriendRemoved: FU ? UU => {
          gU.c.removeFriendFromState(UU)
        } : void 0,
        status: eU,
        showLocation: NU,
        onSendFriendRequest: WU,
        zIndex: xU
      };
      return oU ? (0, AU.jsx)(dU.d, {
        ...bU,
        Bo: oU,
        children: KU
      }) : (0, AU.jsx)(pU.g, {
        ...bU,
        opensProfileCard: !1,
        children: KU || void 0
      })
    }

    function KU(UU) {
      let {
        row: uU,
        Bo: FU,
        canInvite: tU,
        invited: gU,
        onInvite: pU,
        zIndex: nU
      } = UU;
      const {
        t: dU
      } = (0, aU.C)(), oU = "online" === uU.place ? NU.f : NU.j;
      return (0, AU.jsx)(WU, {
        player: uU.friend,
        isFriend: !0,
        status: "here" === uU.place ? dU("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Bo: FU,
        zIndex: nU,
        actions: tU && (0, AU.jsx)(oU, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: gU,
          onClick: pU,
          ariaLabel: `${dU("worldSocial:invite")} ${uU.friend.name}`,
          children: dU(gU ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  40052: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      h: () => pU,
      l: () => dU
    });
    var tU = FU(55),
      aU = FU(6102),
      gU = FU(2305);

    function pU(UU) {
      const uU = {
        lobbyName: UU,
        answer: null,
        response: aU.d.getSocialSettings(UU)
      };
      return uU.response.then((UU => {
        uU.answer = UU
      })), uU
    }
    const nU = new Map;

    function NU(UU) {
      nU.set(UU.lobbyName, UU)
    }

    function dU(UU) {
      const [uU] = (0, tU.useState)((() => function(UU) {
        var uU;
        const FU = null !== (uU = nU.get(UU)) && void 0 !== uU ? uU : null;
        return null !== FU && void 0 !== FU && FU.answer && "error" in FU.answer ? null : FU
      }(UU))), [FU, pU] = (0, tU.useState)((() => null !== uU && void 0 !== uU && uU.answer && "settings" in uU.answer ? uU.answer.settings : null)), [NU, dU] = (0, tU.useState)(!0), [AU, oU] = (0, tU.useState)(null !== FU), WU = (0, tU.useRef)(FU);
      WU.current = FU;
      const KU = (0, tU.useRef)(0),
        xU = (0, tU.useRef)(0),
        LU = (0, tU.useRef)(!1),
        eU = (0, tU.useRef)(!0),
        bU = (0, tU.useCallback)((async uU => {
          const FU = ++KU.current,
            tU = await (null !== uU && void 0 !== uU ? uU : aU.d.getSocialSettings(UU));
          eU.current && FU === KU.current && (oU(!0), dU(!1), "error" in tU || pU(tU.settings))
        }), [UU]),
        qU = (0, tU.useCallback)((() => {
          dU(!0), bU()
        }), [bU]),
        CU = (0, tU.useCallback)((() => {
          xU.current > 0 ? LU.current = !0 : bU()
        }), [bU]);
      (0, tU.useEffect)((() => (eU.current = !0, nU.delete(UU), dU(!0), bU(null === uU || void 0 === uU ? void 0 : uU.response), () => {
        eU.current = !1
      })), [bU, UU, uU]);
      const vU = UU => {
        KU.current++, dU(!1), WU.current = UU, pU(UU)
      };
      return {
        settings: FU,
        loading: NU,
        answered: AU,
        retry: qU,
        refresh: CU,
        change: async function(uU, FU) {
          let {
            quiet: tU = !1,
            onAnswer: pU
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const nU = WU.current;
          if (null === nU) return !1;
          vU(FU(nU)), xU.current > 0 && (LU.current = !0), xU.current++;
          const NU = await aU.d.setSocialSettings(UU, uU);
          xU.current--;
          const dU = !("error" in NU);
          if (!eU.current) return dU;
          if (null === pU || void 0 === pU || pU(NU), tU);
          else if ("error" in NU) gU.i.showMessage({
            translationKey: NU.error
          });
          else
            for (const UU of NU.notFound) gU.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: UU
              }
            });
          if (xU.current > 0) return dU;
          const AU = LU.current;
          return LU.current = !1, !AU && "settings" in NU ? vU(NU.settings) : (AU || vU(nU), bU()), dU
        }
      }
    }
  },
  40096: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      e: () => gU
    });
    var tU = FU(177);
    const aU = new Map;

    function gU(UU, uU) {
      var FU;
      const tU = null !== (FU = aU.get(UU)) && void 0 !== FU ? FU : new Map;
      tU.set(uU, Date.now()), aU.set(UU, tU)
    }

    function pU(UU) {
      const uU = aU.get(UU);
      if (!uU) return [];
      const FU = Date.now();
      for (const [aU, gU] of uU) FU - gU >= tU.m && uU.delete(aU);
      return [...uU.keys()]
    }
  },
  40057: (UU, uU, FU) => {
    function tU(UU, uU) {
      const FU = uU.toLowerCase();
      for (const tU of UU)
        if (tU.toLowerCase() === FU) return !0;
      return !1
    }

    function aU(UU, uU, FU) {
      const aU = [],
        gU = [],
        pU = [];
      for (const nU of UU) !nU.isError && nU.name && ("inGame" === nU.location.status && nU.location.inLobbyName === uU || tU(FU, nU.name) ? gU.push({
        friend: nU,
        place: "here"
      }) : "offline" === nU.location.status ? pU.push({
        friend: nU,
        place: "offline"
      }) : aU.push({
        friend: nU,
        place: "online"
      }));
      return [...aU, ...gU, ...pU]
    }

    function gU(UU, uU, FU) {
      const aU = [],
        gU = UU.flatMap((UU => "here" === UU.place ? [UU.friend.name] : []));
      for (const pU of [...gU, ...uU]) tU(aU, pU) || tU(FU, pU) || aU.push(pU);
      return aU
    }

    function pU(UU, uU) {
      return null === UU || void 0 === UU || !UU.canManage || tU(UU.whitelist, uU) ? "none" : "whitelist" === UU.visibility ? "required" : "quiet"
    }

    function nU(UU) {
      if (null === UU) return !0;
      const {
        visibility: uU
      } = UU;
      return "public" === uU || "unlisted" === uU || "whitelist" === uU && UU.canManage
    }

    function NU(UU, uU, FU) {
      if (FU) {
        const FU = uU.filter((uU => !tU(UU.whitelist, uU)));
        return {
          ...UU,
          whitelist: [...UU.whitelist, ...FU]
        }
      }
      return {
        ...UU,
        whitelist: UU.whitelist.filter((UU => !tU(uU, UU)))
      }
    }

    function dU(UU, uU) {
      const FU = [];
      for (let tU = 0; tU < UU.length; tU += uU) FU.push(UU.slice(tU, tU + uU));
      return FU
    }
    FU.d(uU, {
      c: () => nU,
      d: () => gU,
      f: () => aU,
      i: () => tU,
      k: () => dU,
      n: () => pU,
      r: () => NU
    })
  },
  40311: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU
    });
    var tU = FU(55),
      aU = FU(3888);

    function gU() {
      const UU = (0, aU.i)("lobbyLeaderboardInfo");
      return (0, tU.useMemo)((() => function(UU) {
        if (null === UU) return null;
        const uU = Object.entries(UU),
          FU = uU.filter((UU => {
            let [, uU] = UU;
            return void 0 !== uU
          }));
        if (FU.length === uU.length) return UU;
        const tU = Object.fromEntries(FU),
          aU = Object.keys(UU).filter((UU => !Object.hasOwn(tU, UU)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${aU.join(", ")}`), tU
      }(UU)), [UU])
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);