export const id = 263;
export const ids = [263];
export const modules = {
  43414: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      LobbyManageView: () => RD
    });
    var oC = lC(81),
      aC = lC(1727),
      PC = lC(39073),
      AC = lC(3582),
      KC = lC(3589),
      LC = lC(3564),
      vC = lC(38714);

    function bC() {
      const [CC, DC] = (0, oC.useState)(new Map);
      return {
        get: DC => CC.get(DC),
        hold: (0, oC.useCallback)(((CC, lC, oC) => {
          DC((DC => new Map(DC).set(CC, lC))), oC.then((() => {
            DC((DC => {
              const lC = new Map(DC);
              return lC.delete(CC), lC
            }))
          }))
        }), [])
      }
    }
    var cC = lC(1214),
      hC = lC.n(cC),
      kC = lC(1312),
      QC = lC(1581),
      rC = lC(1572),
      yC = lC(3939),
      iC = lC(4426),
      XC = lC(4928);
    var RC = lC(2256),
      EC = lC(1700),
      xC = lC(38723),
      nC = lC(3930),
      wC = lC(4027),
      uC = lC(38842),
      jC = lC(4563),
      SC = lC(382);

    function BC(CC, DC, lC) {
      return DC.map((DC => {
        if ("string" === typeof DC) return DC;
        const oC = "str" in DC ? DC.str : DC;
        return "string" === typeof oC ? oC : "entityName" in oC ? oC.entityName : "translationKey" in oC ? CC(oC.translationKey, (0, kC.s)(oC.params, lC)) : ""
      })).join("")
    }

    function sC(CC, DC, lC, oC, aC) {
      return aC - oC < 6e4 ? CC(`${lC}JustNow`) : CC(lC, {
        time: (0, SC._)((0, kC.o)(DC, lC), oC, aC)
      })
    }
    var ZC = lC(2186),
      UC = lC(1929),
      TC = lC(1431);

    function dC(CC) {
      let {
        status: DC
      } = CC;
      return (0, TC.jsx)("span", {
        className: hC()("LobbyManageStatus", {
          LobbyManageStatusRefused: !DC.ok
        }),
        children: (0, TC.jsx)(ZC.b, {
          text: DC.text
        })
      })
    }

    function MC(CC) {
      let {
        names: DC,
        cap: lC,
        filterFrom: aC,
        moreLabel: PC,
        reveal: AC = null,
        renderRow: KC
      } = CC;
      const {
        t: LC
      } = (0, kC.E)(), [vC, bC] = (0, oC.useState)(!1), [cC, hC] = (0, oC.useState)(""), rC = vC || null !== AC && DC.indexOf(AC) >= lC, iC = (rC || DC.length <= lC) && null !== aC && DC.length > aC, XC = cC.trim().toLowerCase();
      let RC = rC ? DC : DC.slice(0, lC);
      return iC && "" !== XC && (RC = RC.filter((CC => CC.toLowerCase().includes(XC)))), (0, TC.jsxs)(TC.Fragment, {
        children: [iC && (0, TC.jsx)(UC.c, {
          className: "LobbyManageFilter",
          placeholderText: LC("lobbyManage:findName"),
          ariaLabel: LC("lobbyManage:findName"),
          onValueChange: CC => {
            hC(CC)
          }
        }), RC.length > 0 && (0, TC.jsx)("div", {
          className: "PlayerRows",
          children: RC.map(((CC, DC) => KC(CC, RC.length - DC)))
        }), !rC && DC.length > lC && (0, TC.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, TC.jsx)(yC.c, {
            label: (0, TC.jsxs)(TC.Fragment, {
              children: [PC, " ", (0, TC.jsx)(QC.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              bC(!0)
            }
          })
        })]
      })
    }

    function IC(CC) {
      let {
        value: DC,
        placeholder: lC,
        ariaLabel: aC,
        maxLength: PC,
        wide: AC = !1,
        onSave: KC
      } = CC;
      const LC = (0, oC.useRef)(null),
        [vC, bC] = (0, oC.useState)(0),
        cC = (0, oC.useRef)(!0),
        kC = (0, oC.useRef)(null),
        QC = (0, oC.useRef)({
          value: DC,
          onSave: KC
        });
      QC.current = {
        value: DC,
        onSave: KC
      };
      const rC = () => {
        const CC = kC.current;
        kC.current = null, null !== CC && CC !== QC.current.value && QC.current.onSave(CC).then((() => {
          cC.current && bC((CC => CC + 1))
        }))
      };
      return (0, oC.useEffect)((() => {
        null === kC.current && LC.current && (LC.current.value = DC)
      }), [DC, vC]), (0, oC.useEffect)((() => () => {
        cC.current = !1, rC()
      }), []), (0, TC.jsx)("div", {
        className: hC()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: AC
        }),
        onBlur: rC,
        children: (0, TC.jsx)(UC.c, {
          domRef: LC,
          defaultValue: DC,
          placeholderText: lC,
          ariaLabel: aC,
          maxLength: PC,
          onValueChange: CC => {
            kC.current = CC
          },
          onEnter: rC
        })
      })
    }
    const eC = ["mod", "coOwner"],
      qC = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function tC(CC) {
      var DC, lC, PC;
      let {
        name: AC,
        place: KC,
        openedIn: LC,
        isYou: vC,
        manage: cC,
        hiddenNames: hC,
        zIndex: rC
      } = CC;
      const {
        t: yC,
        selectedLanguage: iC
      } = (0, kC.E)(), [XC, RC] = (0, oC.useState)(null), {
        state: SC
      } = cC, ZC = `player:${AC}`, UC = (0, xC.h)(KC, null !== SC.gamemodes), MC = cC.statusOf(ZC), IC = cC.isPending(ZC), tC = bC(), FC = Date.now(), JC = CC => {
        var DC, lC;
        return null !== (DC = null === (lC = (CC => SC.roles.find((DC => DC.role === CC)))(CC)) || void 0 === lC ? void 0 : lC.label) && void 0 !== DC ? DC : CC
      }, OC = CC => {
        const DC = qC[CC];
        return void 0 === DC ? void 0 : yC(DC)
      }, VC = "here" === KC.section || "away" === KC.section ? KC.player : null, HC = null !== (DC = tC.get("role")) && void 0 !== DC ? DC : null === VC || void 0 === VC ? void 0 : VC.role, WC = "here" === KC.section ? KC.player.id : null, {
        playerSocialPreview: mC,
        isFriend: fC
      } = null === WC ? {
        playerSocialPreview: (0, uC.l)(AC, null),
        isFriend: !1
      } : (0, wC.e)(WC, AC), GC = function() {
        cC.send(...arguments)
      }, gC = (CC, DC) => {
        tC.hold("role", CC, cC.send({
          type: "setRole",
          name: AC,
          role: CC
        }, ZC, DC))
      };
      let zC = null;
      if ("ban" === (null === XC || void 0 === XC ? void 0 : XC.kind)) zC = yC("lobbyManageEntry:banConfirm", {
        playerName: AC
      });
      else if ("role" === (null === XC || void 0 === XC ? void 0 : XC.kind)) {
        var YC;
        zC = `${yC("lobbyManage:roleConfirm",{playerName:AC,role:JC(XC.role)})} ${null!==(YC=OC(XC.role))&&void 0!==YC?YC:""}`
      } else if (MC) zC = (0, TC.jsx)(dC, {
        status: MC
      });
      else if (vC) zC = yC("lobbyManage:you");
      else if ("here" === KC.section) "none" === KC.player.role && FC - KC.player.at < 6e5 && (zC = sC(yC, iC.code, "lobbyManage:joinedAgo", KC.player.at, FC));
      else if ("away" === KC.section) {
        if (KC.player.at > 0) {
          const CC = "kicked" === KC.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          zC = sC(yC, iC.code, CC, KC.player.at, FC)
        }
      } else "banned" === KC.section ? null !== KC.bannedAt && (zC = sC(yC, iC.code, "lobbyManage:bannedAgo", KC.bannedAt, FC)) : "banned" === LC && (zC = yC("lobbyManageEntry:unbanned"));
      return (0, TC.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": AC,
        children: (0, TC.jsxs)(nC.d, {
          playerSocialPreview: mC,
          isFriend: fC,
          status: zC,
          opensProfileCard: !vC && (0, wC.g)(!0, AC, hC),
          zIndex: rC,
          children: [null !== XC && (0, TC.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === XC.kind && (0, TC.jsxs)(EC.J, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                RC(null), GC({
                  type: "ban",
                  name: AC
                }, ZC)
              },
              children: [(0, TC.jsx)(QC.b, {
                name: "gavel"
              }), (0, TC.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: yC("lobbyManageEntry:ban")
              })]
            }), "role" === XC.kind && (0, TC.jsx)(EC.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: XC.role
              },
              onClick: () => {
                RC(null), gC(XC.role)
              },
              children: yC("lobbyManage:makeRole", {
                role: JC(XC.role)
              })
            }), (0, TC.jsx)(EC.h, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                RC(null)
              },
              children: yC("general:cancel")
            })]
          }), null === XC && (0, TC.jsxs)(TC.Fragment, {
            children: [(0, TC.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [UC.gamemode && null !== VC && (0, TC.jsx)(jC.b, {
                options: (null !== (lC = SC.gamemodes) && void 0 !== lC ? lC : []).map((CC => ({
                  value: CC.value,
                  label: BC(yC, CC.label, hC)
                }))),
                value: null !== (PC = tC.get("gamemode")) && void 0 !== PC ? PC : VC.gamemode,
                disabled: IC,
                revealOnOpen: !0,
                onChange: CC => {
                  (0, aC.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: CC.value
                  }), tC.hold("gamemode", CC.value, cC.send({
                    type: "setGamemode",
                    name: AC,
                    gamemode: CC.value
                  }, ZC))
                }
              }), UC.roles.length > 0 && null !== VC && (0, TC.jsx)(jC.b, {
                options: [...SC.roles].reverse().filter((CC => UC.roles.includes(CC.role))).map((CC => ({
                  value: CC.role,
                  label: CC.label
                }))),
                value: "none" === HC ? void 0 : HC,
                placeholder: yC("lobbyManageEntry:giveRole"),
                disabled: IC,
                revealOnOpen: !0,
                onChange: CC => {
                  var DC;
                  (DC = CC.value) !== (null === VC || void 0 === VC ? void 0 : VC.role) && (eC.includes(DC) ? RC({
                    kind: "role",
                    role: DC
                  }) : ((0, aC.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: DC
                  }), gC(DC, OC(DC))))
                }
              }), null !== UC.fixedRole && (0, TC.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: JC(UC.fixedRole)
              })]
            }), (0, TC.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [UC.kick && (0, TC.jsxs)(EC.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${yC("lobbyManageEntry:kick")} ${AC}`,
                disabled: IC,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  GC({
                    type: "kick",
                    name: AC
                  }, ZC)
                },
                children: [(0, TC.jsx)(QC.b, {
                  name: "person-falling-burst"
                }), (0, TC.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: yC("lobbyManageEntry:kick")
                })]
              }), UC.ban && (0, TC.jsxs)(EC.M, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${yC("lobbyManageEntry:ban")} ${AC}`,
                disabled: IC,
                padDestructive: !0,
                onClick: () => {
                  RC({
                    kind: "ban"
                  })
                },
                children: [(0, TC.jsx)(QC.b, {
                  name: "gavel"
                }), (0, TC.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: yC("lobbyManageEntry:ban")
                })]
              }), UC.unban && (0, TC.jsxs)(EC.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${yC("lobbyManageEntry:unban")} ${AC}`,
                disabled: IC,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  GC({
                    type: "unban",
                    name: AC
                  }, ZC)
                },
                children: [(0, TC.jsx)(QC.b, {
                  name: "user-unlock"
                }), (0, TC.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: yC("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function FC(CC) {
      var DC, lC, aC, PC;
      let {
        manage: AC,
        focusRequest: KC,
        onFocused: LC
      } = CC;
      const {
        t: vC
      } = (0, kC.E)(), bC = (0, RC.g)("players"), cC = (0, RC.g)("hiddenPlayerNames"), hC = (0, oC.useRef)(null), {
        state: rC
      } = AC, iC = null === bC.localId ? null : null !== (DC = null === (lC = bC.byId[bC.localId]) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : null, [XC] = (0, oC.useState)((() => (0, xC.o)(rC, iC))), nC = (0, xC.m)(XC, rC, iC), [wC, uC] = (0, oC.useState)(!1), jC = (0, xC.g)(rC, iC), SC = AC.statusOf("kickAll");
      (0, oC.useEffect)((() => {
        var CC, DC;
        if (null === KC) return;
        const lC = null === (CC = hC.current) || void 0 === CC ? void 0 : CC.querySelector(`[data-lobby-manage-row="${CSS.escape(KC.name)}"]`);
        null === lC || void 0 === lC || lC.scrollIntoView({
          block: "center"
        }), null === lC || void 0 === lC || null === (DC = lC.querySelector(".ProfilePreview")) || void 0 === DC || DC.focus({
          preventScroll: !0
        }), LC(KC.seq)
      }), [null === KC || void 0 === KC ? void 0 : KC.seq]);
      const BC = CC => (DC, lC) => (0, TC.jsx)(tC, {
        name: DC,
        place: (0, xC.d)(rC, DC),
        openedIn: CC,
        isYou: DC === iC,
        manage: AC,
        hiddenNames: cC,
        zIndex: lC
      }, DC);
      return (0, TC.jsxs)("div", {
        ref: hC,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [nC.here.length > 0 && (0, TC.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, TC.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, TC.jsx)(yC.c, {
              label: vC("lobbyManage:here"),
              meta: rC.here.length
            }), jC >= xC.n && !wC && (0, TC.jsxs)(EC.M, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: AC.isPending("kickAll"),
              onClick: () => {
                uC(!0)
              },
              children: [(0, TC.jsx)(QC.b, {
                name: "person-falling-burst"
              }), " ", vC("lobbyManage:kickAll")]
            })]
          }), wC && jC >= xC.n && (0, TC.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, TC.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: vC("lobbyManage:kickAllConfirm", {
                count: jC
              })
            }), (0, TC.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, TC.jsx)(EC.J, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  uC(!1), AC.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: vC("lobbyManage:kickAll")
              }), (0, TC.jsx)(EC.h, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  uC(!1)
                },
                children: vC("general:cancel")
              })]
            })]
          }), SC && (0, TC.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, TC.jsx)(dC, {
              status: SC
            })
          }), (0, TC.jsx)(MC, {
            names: nC.here,
            cap: nC.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: BC("here")
          })]
        }), nC.away.length > 0 && (0, TC.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, TC.jsx)(yC.c, {
            label: vC("lobbyManage:notHere"),
            meta: nC.away.length
          }), (0, TC.jsx)(MC, {
            names: nC.away,
            cap: 5,
            filterFrom: null,
            moreLabel: vC("lobbyManage:allCount", {
              count: nC.away.length
            }),
            reveal: null !== (aC = null === KC || void 0 === KC ? void 0 : KC.name) && void 0 !== aC ? aC : null,
            renderRow: BC("away")
          })]
        }), nC.banned.length > 0 && (0, TC.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, TC.jsx)(yC.c, {
            label: vC("lobbyManage:banned"),
            meta: nC.banned.length
          }), (0, TC.jsx)(MC, {
            names: nC.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: vC("lobbyManage:allCount", {
              count: nC.banned.length
            }),
            reveal: null !== (PC = null === KC || void 0 === KC ? void 0 : KC.name) && void 0 !== PC ? PC : null,
            renderRow: BC("banned")
          })]
        })]
      })
    }
    var JC = lC(5671),
      OC = lC(1887),
      VC = lC(38824),
      HC = lC(38839),
      WC = lC(38836),
      mC = lC(38829),
      fC = lC(38855),
      GC = lC(38847),
      gC = lC(38849);

    function zC(CC) {
      const DC = new Set;
      for (const lC of CC) DC.add(lC.toLowerCase());
      return DC
    }

    function YC(CC) {
      var DC, lC;
      let {
        state: aC,
        lobbyName: PC,
        listed: AC,
        isListed: KC,
        uE: LC,
        bZ: vC,
        statusOf: bC
      } = CC;
      const {
        t: cC,
        selectedLanguage: hC
      } = (0, kC.E)(), QC = (0, OC.i)(), rC = (0, RC.g)("players"), iC = null === rC.localId ? null : null !== (DC = null === (lC = rC.byId[rC.localId]) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : null, XC = (0, oC.useMemo)((() => (0, mC.l)(QC.friends, PC, aC.here.map((CC => CC.name)))), [QC.friends, PC, aC.here]), EC = new Map(XC.map((CC => [CC.friend.name.toLowerCase(), CC]))), xC = function(CC) {
        let {
          refused: DC,
          listed: lC,
          here: oC,
          friends: aC,
          excluded: PC
        } = CC;
        const AC = zC(PC),
          KC = CC => CC.filter((CC => {
            const DC = CC.toLowerCase();
            return !AC.has(DC) && (AC.add(DC), !0)
          }));
        return {
          added: [],
          refused: KC(DC),
          listed: KC(lC),
          suggested: KC([...oC, ...aC])
        }
      }({
        refused: aC.refused.map((CC => CC.name)),
        listed: AC,
        here: aC.here.map((CC => CC.name)),
        friends: XC.flatMap((CC => "here" === CC.place ? [] : [CC.friend.name])),
        excluded: [...null === iC ? [] : [iC], ...[...aC.here, ...aC.away].flatMap((CC => "none" === CC.role || (0, mC.o)(AC, CC.name) ? [] : [CC.name]))]
      }), [nC] = (0, oC.useState)(xC), [jC, SC] = (0, oC.useState)([]), BC = function(CC, DC, lC) {
        const oC = zC(lC),
          aC = zC([...lC, ...CC.refused, ...CC.listed, ...CC.suggested]),
          PC = lC => [...CC[lC].filter((CC => !oC.has(CC.toLowerCase()))), ...DC[lC].filter((CC => {
            const DC = CC.toLowerCase();
            return !aC.has(DC) && (aC.add(DC), !0)
          }))];
        return {
          added: [...lC],
          refused: PC("refused"),
          listed: PC("listed"),
          suggested: PC("suggested")
        }
      }(nC, xC, jC), ZC = (CC, DC) => {
        var lC, oC;
        const PC = CC.toLowerCase(),
          AC = EC.get(PC),
          vC = aC.here.find((CC => CC.name.toLowerCase() === PC)),
          kC = aC.refused.find((CC => CC.name.toLowerCase() === PC)),
          QC = null !== (lC = null === bC || void 0 === bC ? void 0 : bC(CC)) && void 0 !== lC ? lC : null;
        let rC = null;
        QC ? rC = (0, TC.jsx)(dC, {
          status: QC
        }) : kC ? rC = sC(cC, hC.code, "lobbyManage:triedToJoinAgo", kC.at, Date.now()) : AC && vC ? rC = cC("lobbyManage:friendHere") : AC ? rC = "online" === AC.place ? cC("lobbyManage:friendOnline") : cC("lobbyManage:friend") : vC && (rC = cC("lobbyManage:hereStatus"));
        let yC = null !== (oC = null === AC || void 0 === AC ? void 0 : AC.friend) && void 0 !== oC ? oC : (0, uC.l)(CC, null);
        return !AC && null !== vC && void 0 !== vC && vC.id && (yC = (0, wC.e)(vC.id, vC.name).playerSocialPreview), (0, TC.jsx)(GC.d, {
          playerSocialPreview: yC,
          isFriend: void 0 !== AC,
          hideFriendBadge: !0,
          status: rC,
          zIndex: DC,
          jc: {
            on: KC(CC),
            onChange: DC => {
              LC(CC, DC)
            }
          }
        }, PC)
      }, UC = [...BC.added, ...BC.refused];
      return (0, TC.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, TC.jsx)(yC.c, {
          label: cC("worldSocial:whitelist"),
          meta: AC.length
        }), (0, TC.jsx)(gC.b, {
          label: cC("lobbyManage:add"),
          icon: "user-check",
          placeholder: cC("socialBar:enterPlayerName"),
          onSubmit: async CC => {
            const DC = await vC(CC);
            return DC.ok && SC((DC => [CC, ...DC])), DC
          }
        }), UC.length > 0 && (0, TC.jsx)("div", {
          className: "PlayerRows",
          children: UC.map(((CC, DC) => ZC(CC, UC.length - DC)))
        }), (0, TC.jsx)(MC, {
          names: BC.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: cC("lobbyManage:allOnWhitelist", {
            count: BC.listed.length
          }),
          renderRow: ZC
        }), (0, TC.jsx)(MC, {
          names: BC.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: cC("lobbyManage:allCount", {
            count: BC.suggested.length
          }),
          renderRow: ZC
        })]
      })
    }

    function NC(CC) {
      let {
        manage: DC,
        listing: lC
      } = CC;
      const {
        t: oC
      } = (0, kC.E)(), PC = (CC, lC) => ((0, aC.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: CC
      }), DC.send({
        type: "setListing",
        field: CC,
        value: lC
      }, `listing:${CC}`)), AC = CC => {
        const lC = DC.statusOf(`listing:${CC}`);
        return lC && !lC.ok && (0, TC.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, TC.jsx)(dC, {
            status: lC
          })
        })
      };
      return (0, TC.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, TC.jsx)(yC.c, {
          label: oC("lobbyManage:inWorldsList")
        }), (0, TC.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, TC.jsx)("div", {
            className: "SliderText",
            children: oC("lobbyManage:description")
          }), (0, TC.jsx)(IC, {
            value: lC.description,
            ariaLabel: oC("lobbyManage:description"),
            wide: !0,
            onSave: CC => PC("description", CC)
          })]
        }), AC("description"), (0, TC.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, TC.jsx)("div", {
            className: "SliderText",
            children: oC("lobbyManage:emojis")
          }), (0, TC.jsx)(IC, {
            value: lC.emojis,
            ariaLabel: oC("lobbyManage:emojis"),
            onSave: CC => PC("emojis", CC)
          })]
        }), AC("emojis"), (0, TC.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, TC.jsx)("div", {
            className: "SliderText",
            children: oC("lobbyManage:colour")
          }), (0, TC.jsx)(pC, {
            value: lC.colour,
            ariaLabel: oC("lobbyManage:colour"),
            onSave: CC => {
              PC("colour", CC)
            }
          })]
        }), AC("colour")]
      })
    }

    function pC(CC) {
      let {
        value: DC,
        ariaLabel: lC,
        onSave: aC
      } = CC;
      const PC = (0, oC.useRef)(null),
        AC = (0, oC.useRef)({
          value: DC,
          onSave: aC
        });
      AC.current = {
        value: DC,
        onSave: aC
      };
      const KC = (0, oC.useRef)(null),
        LC = (0, oC.useRef)(!1),
        vC = CC => {
          LC.current && CC.value !== AC.current.value && CC.value !== KC.current && (KC.current = CC.value, AC.current.onSave(CC.value))
        };
      return (0, oC.useEffect)((() => {
        PC.current && document.activeElement !== PC.current && (PC.current.value = DC)
      }), [DC]), (0, oC.useEffect)((() => {
        const CC = PC.current,
          DC = () => {
            vC(CC)
          };
        return CC.addEventListener("change", DC), () => {
          CC.removeEventListener("change", DC), vC(CC)
        }
      }), []), (0, TC.jsx)("input", {
        ref: PC,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: DC,
        "aria-label": lC,
        onInput: () => {
          LC.current = !0
        },
        onBlur: CC => {
          vC(CC.currentTarget)
        }
      })
    }

    function CD(CC) {
      let {
        manage: DC
      } = CC;
      const {
        lobbyName: lC,
        shownLobbyName: oC
      } = (0, RC.g)("connectedGame");
      return DC.state.you.canSetVisibility && null !== lC ? (0, TC.jsx)(lD, {
        manage: DC,
        lobbyName: lC,
        worldCode: null !== oC && void 0 !== oC ? oC : lC
      }, lC) : (0, TC.jsx)(oD, {
        manage: DC,
        lobbyName: null !== lC && void 0 !== lC ? lC : ""
      })
    }

    function DD(CC) {
      return CC.map((CC => CC.toLowerCase())).sort().join(",")
    }

    function lD(CC) {
      var DC;
      let {
        manage: lC,
        lobbyName: PC,
        worldCode: AC
      } = CC;
      const {
        t: KC
      } = (0, kC.E)(), {
        settings: LC,
        loading: vC,
        change: bC,
        retry: cC,
        refresh: hC
      } = (0, VC.m)(PC), QC = (0, OC.i)(), {
        state: iC
      } = lC, XC = (0, oC.useRef)(LC);
      XC.current = LC;
      const RC = DD(null !== (DC = iC.whitelist) && void 0 !== DC ? DC : []),
        xC = null !== iC.whitelist;
      (0, oC.useEffect)((() => {
        const CC = XC.current;
        null !== CC && (CC.visibility !== iC.visibility || xC && DD(CC.whitelist) !== RC) && hC()
      }), [iC.visibility, RC, xC, hC]);
      const nC = async (CC, DC) => {
        let lC = null;
        return await bC(CC, DC, {
          quiet: !0,
          onAnswer: CC => {
            lC = CC
          }
        }), lC
      }, wC = (CC, DC) => {
        null !== DC && "error" in DC && lC.showStatus(CC, {
          ok: !1,
          text: [KC(DC.error)]
        })
      }, uC = async CC => {
        if (null === LC || CC === LC.visibility) return;
        (0, aC.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: CC
        });
        const DC = "whitelist" === CC ? (0, mC.i)((0, mC.l)(QC.friends, PC, iC.here.map((CC => CC.name))), (0, fC.d)(PC), LC.whitelist) : [],
          lC = await nC({
            setVisibility: CC
          }, (DC => ({
            ...DC,
            visibility: CC
          })));
        wC("mode", lC), null === lC || "error" in lC || await (async CC => {
          for (const DC of (0, mC.r)(CC, JC.G))
            if (!await bC({
                whitelistAdd: DC
              }, (CC => (0, mC.u)(CC, DC, !0)))) return !1;
          return !0
        })(DC)
      }, jC = (0, oC.useMemo)((() => {
        var CC;
        if (null === LC) return [];
        const DC = null !== (CC = iC.whitelist) && void 0 !== CC ? CC : [];
        return [...DC.filter((CC => (0, mC.o)(LC.whitelist, CC))), ...LC.whitelist.filter((CC => !(0, mC.o)(DC, CC)))]
      }), [LC, iC.whitelist]), SC = lC.statusOf("mode");
      return (0, TC.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, TC.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, TC.jsx)(yC.c, {
            label: KC("worldSocial:whoCanJoin")
          }), null === LC && vC && (0, TC.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, TC.jsx)(rC.e, {})
          }), null === LC && !vC && (0, TC.jsx)(EC.h, {
            className: "SmallTextLight",
            onClick: cC,
            children: KC("worldSocial:loadFailed")
          }), null !== LC && (0, TC.jsx)(HC.d, {
            visibility: LC.visibility,
            onPick: CC => {
              uC(CC)
            }
          }), SC && (0, TC.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, TC.jsx)(dC, {
              status: SC
            })
          }), null !== LC && "private" !== LC.visibility && (0, TC.jsx)(WC.e, {
            worldCode: AC,
            message: null
          })]
        }), "whitelist" === (null === LC || void 0 === LC ? void 0 : LC.visibility) && (0, TC.jsx)(YC, {
          state: iC,
          lobbyName: PC,
          listed: jC,
          isListed: CC => (0, mC.o)(LC.whitelist, CC),
          uE: (CC, DC) => {
            (0, aC.reportAnalyticsClick)(DC ? {
              id: "lobby_manage.whitelist_add",
              value: "jc"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), nC(DC ? {
              whitelistAdd: [CC]
            } : {
              whitelistRemove: CC
            }, (lC => (0, mC.u)(lC, [CC], DC))).then((DC => {
              wC(`whitelist:${CC.toLowerCase()}`, DC)
            }))
          },
          bZ: async CC => {
            (0, aC.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const DC = await nC({
              whitelistAdd: [CC]
            }, (DC => (0, mC.u)(DC, [CC], !0)));
            return null === DC ? {
              ok: !1,
              error: KC("worldSocial:changeFailed")
            } : "error" in DC ? {
              ok: !1,
              error: KC(DC.error)
            } : (0, mC.o)(DC.notFound, CC) ? {
              ok: !1,
              error: KC("lobbyManage:noPlayerCalled", {
                playerName: CC
              })
            } : {
              ok: !0
            }
          },
          statusOf: CC => lC.statusOf(`whitelist:${CC.toLowerCase()}`)
        }), "public" === (null === LC || void 0 === LC ? void 0 : LC.visibility) && null !== iC.listing && (0, TC.jsx)(NC, {
          manage: lC,
          listing: iC.listing
        })]
      })
    }

    function oD(CC) {
      var DC;
      let {
        manage: lC,
        lobbyName: oC
      } = CC;
      const {
        t: PC
      } = (0, kC.E)(), {
        state: AC
      } = lC, KC = bC(), LC = null !== (DC = AC.whitelist) && void 0 !== DC ? DC : [];
      return (0, TC.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, TC.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, TC.jsx)(yC.c, {
            label: PC("worldSocial:whoCanJoin")
          }), (0, TC.jsx)("div", {
            className: "LobbyManageModeText",
            children: PC(`worldSocial:${AC.visibility}`)
          })]
        }), "whitelist" === AC.visibility && AC.you.canEditWhitelist && (0, TC.jsx)(YC, {
          state: AC,
          lobbyName: oC,
          listed: LC,
          isListed: CC => {
            var DC;
            return null !== (DC = KC.get(CC.toLowerCase())) && void 0 !== DC ? DC : (0, mC.o)(LC, CC)
          },
          uE: (CC, DC) => {
            (0, aC.reportAnalyticsClick)(DC ? {
              id: "lobby_manage.whitelist_add",
              value: "jc"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const oC = CC.toLowerCase();
            KC.hold(oC, DC, lC.send(DC ? {
              type: "whitelistAdd",
              names: [CC]
            } : {
              type: "whitelistRemove",
              name: CC
            }, `whitelist:${oC}`))
          },
          bZ: async CC => {
            (0, aC.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const DC = await lC.send({
              type: "whitelistAdd",
              names: [CC]
            }, "whitelist-field");
            return DC.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, TC.jsx)(ZC.b, {
                text: DC.message
              })
            }
          },
          statusOf: CC => lC.statusOf(`whitelist:${CC.toLowerCase()}`)
        }), "public" === AC.visibility && null !== AC.listing && (0, TC.jsx)(NC, {
          manage: lC,
          listing: AC.listing
        })]
      })
    }
    var aD = lC(6157),
      PD = lC(1621);
    const AD = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const KD = (0, oC.memo)((function(CC) {
      var DC;
      let {
        rule: lC,
        value: oC,
        status: aC,
        pending: PC,
        hiddenNames: AC,
        Aq: KC,
        onAction: LC
      } = CC;
      const {
        t: vC
      } = (0, kC.E)(), bC = CC => KC(lC, CC), cC = (CC, DC) => {
        LC(lC, CC, DC)
      }, hC = BC(vC, lC.label, AC), QC = lC.info ? BC(vC, lC.info, AC) : void 0, rC = lC.placeholder ? BC(vC, lC.placeholder, AC) : void 0, yC = (null !== (DC = lC.options) && void 0 !== DC ? DC : []).map((CC => ({
        value: CC.value,
        label: BC(vC, CC.label, AC)
      }))), iC = Math.max(0, ...yC.map((CC => function(CC) {
        let DC = 0;
        for (const lC of CC) DC += AD.test(lC) ? 2 : 1;
        return DC
      }(CC.label)))), XC = aC && (0, TC.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, TC.jsx)(dC, {
          status: aC
        })
      }), RC = (0, TC.jsxs)("div", {
        className: "SliderText",
        children: [hC, void 0 !== QC && (0, TC.jsx)(PD.d, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: QC
        })]
      });
      return "toggle" === lC.kind ? (0, TC.jsxs)(TC.Fragment, {
        children: [(0, TC.jsx)(aD.c, {
          label: hC,
          checked: !0 === oC,
          circleInfoText: QC,
          disabled: PC,
          onClick: bC
        }), XC]
      }) : "choice" === lC.kind && yC.length <= 3 ? (0, TC.jsxs)(TC.Fragment, {
        children: [(0, TC.jsx)(aD.d, {
          label: hC,
          options: yC,
          value: String(oC),
          circleInfoText: QC,
          onChange: bC
        }), XC]
      }) : (0, TC.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [RC, "choice" === lC.kind && (0, TC.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": iC
          },
          children: (0, TC.jsx)(jC.b, {
            options: yC,
            value: String(oC),
            disabled: PC,
            revealOnOpen: !0,
            onChange: CC => {
              bC(CC.value)
            }
          })
        }), ("number" === lC.kind || "text" === lC.kind) && (0, TC.jsx)(IC, {
          value: null === oC ? "" : String(oC),
          placeholder: rC,
          ariaLabel: hC,
          onSave: CC => {
            const DC = CC.trim(),
              oC = Number(DC);
            return bC("number" === lC.kind && "" !== DC && Number.isFinite(oC) ? oC : DC)
          }
        }), "action" === lC.kind && (0, TC.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [yC.length > 3 && (0, TC.jsx)(jC.b, {
            options: yC,
            value: {
              value: "",
              label: null !== rC && void 0 !== rC ? rC : hC
            },
            disabled: PC,
            revealOnOpen: !0,
            onChange: CC => {
              cC(CC.value)
            }
          }), yC.length > 0 && yC.length <= 3 && yC.map((CC => (0, TC.jsx)(EC.h, {
            className: "SmallTextLight",
            disabled: PC,
            onClick: () => {
              cC(CC.value)
            },
            children: CC.label
          }, CC.value))), 0 === yC.length && (0, TC.jsx)(EC.h, {
            className: "SmallTextLight",
            disabled: PC,
            onClick: () => {
              cC()
            },
            children: null !== rC && void 0 !== rC ? rC : hC
          })]
        }), "names" === lC.kind && (0, TC.jsx)(LD, {
          names: Array.isArray(oC) ? oC : [],
          pending: PC,
          onAction: cC
        }), XC]
      })
    }));

    function LD(CC) {
      let {
        names: DC,
        pending: lC,
        onAction: aC
      } = CC;
      const {
        t: PC
      } = (0, kC.E)(), AC = (0, oC.useRef)(null), [KC, LC] = (0, oC.useState)(""), vC = () => {
        const CC = KC.trim();
        "" !== CC && (aC(CC, "add"), AC.current && (AC.current.value = ""), LC(""))
      };
      return (0, TC.jsxs)("div", {
        className: "LobbyManageNames",
        children: [DC.map((CC => (0, TC.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, TC.jsx)("span", {
            className: "LobbyManageNameText",
            children: CC
          }), (0, TC.jsx)(EC.h, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: PC("lobbyManage:removeName", {
              name: CC
            }),
            disabled: lC,
            onClick: () => {
              aC(CC, "remove")
            },
            children: (0, TC.jsx)(QC.b, {
              name: "xmark"
            })
          })]
        }, CC))), (0, TC.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, TC.jsx)(UC.c, {
            domRef: AC,
            placeholderText: PC("lobbyManage:namePlaceholder"),
            ariaLabel: PC("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: CC => {
              LC(CC)
            },
            onEnter: vC
          }), (0, TC.jsx)(EC.h, {
            className: "SmallTextLight",
            disabled: lC || "" === KC.trim(),
            onClick: vC,
            children: PC("lobbyManage:addHere")
          })]
        })]
      })
    }
    const vD = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function bD(CC, DC) {
      return vD.map((lC => {
        let {
          group: oC,
          title: aC
        } = lC;
        const PC = CC.filter((CC => CC.group === oC && void 0 === CC.parent)).map((lC => {
          const oC = !0 === DC(lC) ? CC.filter((CC => CC.parent === lC.key)) : [];
          return {
            rule: lC,
            children: oC
          }
        }));
        return {
          group: oC,
          title: aC,
          items: PC
        }
      }))
    }

    function cD(CC) {
      return CC.flatMap((CC => {
        let {
          items: DC
        } = CC;
        return DC.flatMap((CC => {
          let {
            rule: DC,
            children: lC
          } = CC;
          return [DC, ...lC]
        }))
      }))
    }

    function hD(CC) {
      let {
        manage: DC,
        rowsShown: lC
      } = CC;
      const {
        t: PC
      } = (0, kC.E)(), AC = (0, RC.g)("hiddenPlayerNames"), {
        rules: KC
      } = DC.state, LC = bC(), vC = CC => {
        const DC = LC.get(CC.key);
        return void 0 === DC ? CC.value : DC
      }, cC = bD(KC, vC), [hC] = (0, oC.useState)((() => cD(cC).map((CC => CC.key)))), QC = lC === 1 / 0 ? null : new Set(hC.slice(0, lC)), rC = CC => null === QC || QC.has(CC.key), {
        hold: iC
      } = LC, XC = (0, oC.useCallback)(((CC, lC) => {
        (0, aC.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: CC.key
        });
        const oC = DC.send({
          type: "setRule",
          key: CC.key,
          value: lC
        }, `rule:${CC.key}`);
        return iC(CC.key, lC, oC), oC
      }), [DC, iC]), EC = (0, oC.useCallback)(((CC, lC, oC) => {
        (0, aC.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: CC.key
        }), DC.send({
          type: "ruleAction",
          key: CC.key,
          ...void 0 === lC ? {} : {
            arg: lC
          },
          ...void 0 === oC ? {} : {
            op: oC
          }
        }, `rule:${CC.key}`, void 0 === oC ? PC("lobbyManage:setJustNow") : void 0)
      }), [DC, PC]), xC = CC => {
        const lC = `rule:${CC.key}`;
        return (0, TC.jsx)(KD, {
          rule: CC,
          value: vC(CC),
          status: DC.statusOf(lC),
          pending: DC.isPending(lC),
          hiddenNames: AC,
          Aq: XC,
          onAction: EC
        }, CC.key)
      };
      return (0, TC.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: cC.map((CC => {
          let {
            group: DC,
            title: lC,
            items: aC
          } = CC;
          const AC = aC.filter((CC => {
            let {
              rule: DC
            } = CC;
            return rC(DC)
          }));
          return 0 === AC.length ? null : (0, TC.jsxs)(oC.Fragment, {
            children: [(0, TC.jsx)(yC.c, {
              label: PC(lC)
            }), AC.map((CC => {
              let {
                rule: DC,
                children: lC
              } = CC;
              return 0 === lC.length ? xC(DC) : (0, TC.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [xC(DC), lC.filter(rC).map(xC)]
              }, DC.key)
            }))]
          }, DC)
        }))
      })
    }
    const kD = {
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
      QD = 5,
      rD = (0, oC.memo)((function(CC) {
        let {
          page: DC,
          manage: lC,
          leaderboard: aC,
          focusRequest: PC,
          onFocused: AC,
          ruleRowsShown: KC
        } = CC;
        return "leaderboard" === DC ? (0, TC.jsx)(oC.Suspense, {
          fallback: (0, TC.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, TC.jsx)(rC.e, {})
          }),
          children: aC
        }) : "joining" === DC ? (0, TC.jsx)(CD, {
          manage: lC
        }) : "rules" === DC ? (0, TC.jsx)(hD, {
          manage: lC,
          rowsShown: KC
        }) : (0, TC.jsx)(FC, {
          manage: lC,
          focusRequest: PC,
          onFocused: AC
        })
      }));

    function yD(CC) {
      let {
        page: DC
      } = CC;
      const {
        t: lC
      } = (0, kC.E)(), oC = kD[DC];
      return (0, TC.jsxs)(TC.Fragment, {
        children: [(0, TC.jsx)(QC.b, {
          name: oC.icon
        }), " ", (0, TC.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: lC(oC.title)
        })]
      })
    }

    function iD(CC) {
      var DC;
      const {
        t: lC
      } = (0, kC.E)(), {
        pages: PC,
        landing: AC
      } = CC, LC = (0, oC.useRef)(null), vC = (0, oC.useRef)(null), bC = (0, oC.useRef)(null), cC = (0, oC.useRef)(new Map), [QC, rC] = (0, oC.useState)(null), RC = (0, oC.useRef)(QC), EC = (0, oC.useRef)(0), [xC, nC] = (0, oC.useState)(PC[0]), wC = null !== QC && void 0 !== QC ? QC : PC.includes(xC) ? xC : PC[0], [uC] = (0, oC.useState)(null !== (DC = null === AC || void 0 === AC ? void 0 : AC.page) && void 0 !== DC ? DC : null), jC = null !== uC && PC.includes(uC) ? [uC, ...PC.filter((CC => CC !== uC))] : PC, [SC] = (0, oC.useState)((() => {
        const DC = cD(bD(CC.manage.state.rules, (CC => CC.value)));
        return Math.max(1, Math.ceil(DC.length / QD))
      })), BC = jC.flatMap((CC => "rules" === CC ? Array(SC).fill(CC) : [CC])), sC = function(CC, DC) {
        const [lC, aC] = (0, oC.useState)(CC), PC = lC >= DC;
        return PC && lC !== 1 / 0 && aC(1 / 0), (0, oC.useLayoutEffect)((() => {
          if (PC) return;
          let CC = !0;
          return (0, XC.f)().then((() => {
            CC && aC((CC => CC + 1))
          })), () => {
            CC = !1
          }
        }), [lC, PC]), PC ? 1 / 0 : lC
      }(1, BC.length), ZC = BC.slice(0, sC), UC = new Set(ZC), dC = sC < BC.length, MC = dC ? ZC.filter((CC => "rules" === CC)).length * QD : 1 / 0, IC = (0, oC.useRef)(CC.focusRequest);
      IC.current = CC.focusRequest;
      const eC = CC => {
          RC.current = CC, rC(CC)
        },
        qC = () => {
          var CC, DC;
          LC.current.style.scrollPaddingTop = `${null!==(CC=null===(DC=bC.current)||void 0===DC?void 0:DC.offsetHeight)&&void 0!==CC?CC:0}px`
        },
        tC = CC => {
          const DC = LC.current,
            lC = cC.current.get(CC);
          if (void 0 === lC) return;
          const oC = document.activeElement,
            aC = IC.current,
            PC = null === aC ? null : lC.querySelector(`[data-lobby-manage-row="${CSS.escape(aC.name)}"]`);
          qC(), oC instanceof HTMLElement && null !== PC && void 0 !== PC && PC.contains(oC) ? oC.scrollIntoView({
            block: "center"
          }) : null === lC.previousElementSibling ? DC.scrollTop = 0 : lC.scrollIntoView({
            block: "start"
          }), EC.current = DC.scrollTop
        },
        FC = CC => {
          (0, aC.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: CC
          }), eC(CC), tC(CC)
        },
        JC = () => {
          var CC, DC;
          const lC = LC.current,
            oC = lC.getBoundingClientRect().top + (null !== (CC = null === (DC = bC.current) || void 0 === DC ? void 0 : DC.offsetHeight) && void 0 !== CC ? CC : 0),
            aC = PC.map((CC => {
              var DC, lC;
              return (null !== (DC = null === (lC = cC.current.get(CC)) || void 0 === lC ? void 0 : lC.getBoundingClientRect().top) && void 0 !== DC ? DC : 1 / 0) - oC
            })),
            AC = !dC && lC.scrollTop + lC.clientHeight >= lC.scrollHeight - 1;
          nC(PC[(0, KC.d)(aC, AC)])
        },
        OC = () => {
          null !== RC.current && (eC(null), JC())
        };
      (0, oC.useLayoutEffect)((() => {
        null !== AC && PC.includes(AC.page) && FC(AC.page)
      }), [null === AC || void 0 === AC ? void 0 : AC.seq]), (0, oC.useLayoutEffect)((() => {
        null === RC.current || PC.includes(RC.current) || OC()
      }));
      const {
        onFocused: VC
      } = CC, HC = (0, oC.useCallback)((CC => {
        null !== RC.current && tC(RC.current), VC(CC)
      }), [VC]);
      (0, oC.useLayoutEffect)((() => {
        const CC = RC.current;
        null !== CC && (!dC || PC.indexOf(BC[sC - 1]) < PC.indexOf(CC)) && tC(CC)
      }), [sC]), (0, oC.useEffect)((() => {
        const CC = new ResizeObserver((() => {
          null !== RC.current ? tC(RC.current) : qC()
        }));
        return CC.observe(LC.current), CC.observe(vC.current), () => {
          CC.disconnect()
        }
      }), []), (0, oC.useLayoutEffect)((() => {
        const CC = bC.current,
          DC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".SegmentedToggleOptionSelected");
        DC && (CC.scrollLeft = Math.min(DC.offsetLeft, Math.max(CC.scrollLeft, DC.offsetLeft + DC.offsetWidth - CC.clientWidth)))
      }), [wC]);
      return (0, TC.jsxs)("div", {
        ref: LC,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === RC.current ? JC() : Math.abs(LC.current.scrollTop - EC.current) > 1 && OC()
        },
        onClick: CC => {
          var DC;
          null !== (DC = bC.current) && void 0 !== DC && DC.contains(CC.target) || OC()
        },
        onFocus: CC => {
          var DC;
          const lC = null === RC.current ? null : cC.current.get(RC.current);
          !lC || lC.contains(CC.target) || null !== (DC = bC.current) && void 0 !== DC && DC.contains(CC.target) || OC()
        },
        children: [PC.length > 1 && (0, TC.jsx)("div", {
          ref: bC,
          className: "LobbyManageChips",
          children: (0, TC.jsx)(iC.b, {
            options: PC.map((CC => ({
              value: CC,
              label: (0, TC.jsx)(yD, {
                page: CC
              }),
              ariaLabel: lC(kD[CC].title)
            }))),
            value: wC,
            padTabs: "2",
            ariaLabel: lC("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: FC
          })
        }), (0, TC.jsx)("div", {
          ref: vC,
          className: hC()("LobbyManageInner", {
            Staging: dC
          }),
          children: PC.filter((CC => UC.has(CC))).map((DC => {
            const lC = DC === QC;
            return (0, TC.jsxs)("section", {
              ref: CC => {
                CC ? cC.current.set(DC, CC) : cC.current.delete(DC)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": lC || void 0,
              children: [PC.length > 1 && (0, TC.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": lC || void 0,
                "data-pad-unavailable": lC || void 0,
                children: (0, TC.jsx)(yC.c, {
                  label: (0, TC.jsx)(yD, {
                    page: DC
                  })
                })
              }), (0, TC.jsx)(rD, {
                page: DC,
                manage: CC.manage,
                leaderboard: CC.leaderboard,
                focusRequest: CC.focusRequest,
                onFocused: HC,
                ruleRowsShown: "rules" === DC ? MC : 1 / 0
              })]
            }, DC)
          }))
        })]
      })
    }

    function XD(CC) {
      return void 0 === (null === CC || void 0 === CC ? void 0 : CC.page) ? null : {
        page: CC.page,
        seq: CC.seq
      }
    }

    function RD(CC) {
      let {
        leaderboard: DC
      } = CC;
      const lC = function() {
          const CC = (0, LC.h)("lobbyManage"),
            [DC, lC] = (0, oC.useReducer)((CC => CC + 1), 0),
            [aC] = (0, oC.useState)((() => new vC.b(lC)));
          return (0, oC.useEffect)((() => {
            const CC = aC.nextDeadline();
            if (null === CC) return;
            const DC = setTimeout((() => {
              aC.expire(Date.now()), lC()
            }), Math.max(0, CC - Date.now()));
            return () => {
              clearTimeout(DC)
            }
          })), (0, oC.useMemo)((() => null === CC ? null : {
            state: CC,
            send: (CC, DC, oC) => {
              const PC = aC.send(CC, DC, null !== oC && void 0 !== oC ? oC : null);
              return lC(), PC
            },
            statusOf: CC => aC.statusOf(CC, Date.now()),
            showStatus: (CC, DC) => {
              aC.show(CC, DC)
            },
            isPending: CC => aC.isPending(CC)
          }), [CC, DC, aC])
        }(),
        bC = (0, KC.f)((0, PC.b)()),
        cC = (0, AC.h)(),
        [hC, kC] = (0, oC.useState)((() => XD(cC))),
        [QC, rC] = (0, oC.useState)(null);
      return (0, oC.useEffect)((() => {
        null === cC && (0, aC.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, oC.useEffect)((() => {
        null !== cC && (kC((CC => (null === CC || void 0 === CC ? void 0 : CC.seq) === cC.seq ? CC : XD(cC))), void 0 !== cC.focusName && "players" === cC.page ? rC({
          name: cC.focusName,
          seq: cC.seq
        }) : (0, AC.e)(cC.seq))
      }), [null === cC || void 0 === cC ? void 0 : cC.seq]), null === lC ? null : (0, TC.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, TC.jsx)(iD, {
          pages: (0, KC.c)(lC.state, bC),
          manage: lC,
          leaderboard: DC,
          focusRequest: QC,
          onFocused: AC.e,
          landing: hC
        })
      })
    }
  },
  38714: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => bC,
      c: () => LC
    });
    var oC = lC(1727),
      aC = lC(2238),
      PC = lC(2215);
    const AC = 1e4;
    let KC = 0;

    function LC(CC) {
      const DC = ++KC;
      return new Promise((lC => {
        const KC = DC => {
            LC(), clearTimeout(vC), !1 === (null === DC || void 0 === DC ? void 0 : DC.ok) && (0, oC.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: CC.type
            }), lC(DC)
          },
          LC = aC.d.subscribe("lobbyManage", (CC => {
            const lC = function(CC, DC) {
              var lC;
              return null !== (lC = null === CC || void 0 === CC ? void 0 : CC.results.find((CC => CC.requestId === DC))) && void 0 !== lC ? lC : null
            }(CC, DC);
            null !== lC && KC(lC)
          })),
          vC = setTimeout((() => {
            KC(null)
          }), AC);
        PC.gameBridge.send("lobbyManage", {
          ...CC,
          requestId: DC
        })
      }))
    }
    const vC = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class bC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LC;
        this.onChange = CC, this.sendAction = DC, this.pending = new Map, this.statuses = new Map
      }
      send(CC, DC, lC) {
        var oC;
        return this.statuses.delete(DC), this.pending.set(DC, (null !== (oC = this.pending.get(DC)) && void 0 !== oC ? oC : 0) + 1), this.sendAction(CC).then((CC => {
          var oC;
          const aC = null !== CC && void 0 !== CC ? CC : {
              requestId: -1,
              ok: !1,
              message: vC
            },
            PC = (null !== (oC = this.pending.get(DC)) && void 0 !== oC ? oC : 1) - 1;
          PC > 0 ? this.pending.set(DC, PC) : this.pending.delete(DC);
          const AC = !aC.ok || aC.message.length > 0 ? aC.message : null === lC ? null : [lC];
          return null !== AC && this.statuses.set(DC, {
            ok: aC.ok,
            text: AC,
            until: Date.now() + 4e3
          }), this.onChange(), aC
        }))
      }
      show(CC, DC) {
        this.statuses.set(CC, {
          ...DC,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(CC) {
        for (const [DC, lC] of this.statuses) lC.until <= CC && this.statuses.delete(DC)
      }
      nextDeadline() {
        let CC = null;
        for (const lC of this.statuses.values()) {
          var DC;
          CC = Math.min(null !== (DC = CC) && void 0 !== DC ? DC : 1 / 0, lC.until)
        }
        return CC
      }
      statusOf(CC, DC) {
        const lC = this.statuses.get(CC);
        return !lC || lC.until <= DC ? null : {
          ok: lC.ok,
          text: lC.text
        }
      }
      isPending(CC) {
        return this.pending.has(CC)
      }
    }
  },
  38723: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      g: () => cC,
      h: () => bC,
      i: () => vC,
      m: () => AC,
      n: () => oC,
      o: () => PC
    });
    const oC = 2;

    function aC(CC, DC, lC) {
      const oC = CC.filter((CC => CC.name !== DC)),
        aC = oC.filter((CC => "none" === CC.role)).sort(((CC, DC) => DC.at - CC.at)),
        PC = oC.filter((CC => "none" !== CC.role)).sort(((CC, DC) => lC.indexOf(CC.role) - lC.indexOf(DC.role) || DC.at - CC.at));
      return [...CC.some((CC => CC.name === DC)) && null !== DC ? [DC] : [], ...[...aC, ...PC].map((CC => CC.name))]
    }

    function PC(CC, DC) {
      const lC = CC.banned.map((CC => CC.name)),
        oC = new Set(lC);
      return {
        here: aC(CC.here, DC, CC.roles.map((CC => CC.role))),
        away: CC.away.filter((CC => !oC.has(CC.name))).map((CC => CC.name)),
        banned: lC
      }
    }

    function AC(CC, DC, lC) {
      const oC = new Set([...CC.here, ...CC.away, ...CC.banned]),
        aC = PC(DC, lC),
        AC = DC => {
          const lC = aC[DC].filter((CC => !oC.has(CC)));
          for (const CC of lC) oC.add(CC);
          return [...CC[DC], ...lC]
        };
      return {
        here: AC("here"),
        away: AC("away"),
        banned: AC("banned")
      }
    }

    function KC(CC, DC) {
      const lC = CC.here.find((CC => CC.name === DC));
      if (lC) return {
        section: "here",
        player: lC
      };
      const oC = CC.banned.find((CC => CC.name === DC));
      if (oC) return {
        section: "banned",
        bannedAt: oC.at
      };
      const aC = CC.away.find((CC => CC.name === DC));
      return aC ? {
        section: "away",
        player: aC
      } : {
        section: "gone"
      }
    }
    const LC = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function vC(CC) {
      const DC = CC.can.roles.filter((DC => "none" !== DC || "none" !== CC.role));
      return DC.some((DC => DC !== CC.role)) ? DC : []
    }

    function bC(CC, DC) {
      if ("banned" === CC.section) return {
        ...LC,
        unban: !0
      };
      if ("gone" === CC.section) return LC;
      const {
        player: lC
      } = CC, oC = "here" === CC.section, aC = vC(lC), PC = oC && DC && null !== lC.gamemode && lC.can.gamemode;
      return {
        gamemode: PC,
        roles: aC,
        fixedRole: 0 !== aC.length || "none" === lC.role && !PC ? null : lC.role,
        kick: oC && lC.can.kick,
        ban: lC.can.ban,
        unban: !1
      }
    }

    function cC(CC, DC) {
      return CC.here.filter((CC => CC.name !== DC && "none" === CC.role && CC.can.kick)).length
    }
  },
  38849: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => cC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(1929),
      KC = lC(1700),
      LC = lC(1572),
      vC = lC(1581),
      bC = lC(1431);

    function cC(CC) {
      let {
        label: DC,
        icon: lC,
        placeholder: aC,
        onSubmit: cC
      } = CC;
      const hC = (0, oC.useRef)(null),
        [kC, QC] = (0, oC.useState)(""),
        [rC, yC] = (0, oC.useState)("Enter"),
        [iC, XC] = (0, oC.useState)(null);
      (0, oC.useEffect)((() => {
        if ("Success" !== rC && "Error" !== rC) return;
        const CC = setTimeout((() => {
          "Success" === rC && hC.current && (hC.current.value = "", QC("")), yC("Enter")
        }), "Success" === rC ? 1e3 : 4e3);
        return () => {
          clearTimeout(CC)
        }
      }), [rC]);
      const RC = () => {
        const CC = kC.trim();
        "" !== CC && "Enter" === rC && (yC("Loading"), cC(CC).then((CC => {
          hC.current && ("error" in CC ? null === CC.error ? yC("Enter") : (XC(CC.error), yC("Error")) : yC("Success"))
        })))
      };
      return (0, bC.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: CC => {
          CC.target === hC.current && "Escape" !== CC.key && CC.stopPropagation()
        },
        children: [(0, bC.jsxs)("div", {
          className: PC()("AddFriendBodyOverlay", `AddFriendBodyOverlay${rC}`),
          children: ["Loading" === rC && (0, bC.jsx)(LC.e, {}), "Success" === rC && (0, bC.jsx)(vC.b, {
            name: "check"
          }), "Error" === rC && iC]
        }), (0, bC.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, bC.jsx)(AC.c, {
            className: "PlayerSearchInput",
            domRef: hC,
            maxLength: 32,
            placeholderText: aC,
            ariaLabel: aC,
            stopPropagation: !1,
            onValueChange: CC => {
              QC(CC)
            },
            onEnter: RC
          }), (0, bC.jsxs)(KC.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== rC || "" === kC.trim(),
            onClick: RC,
            children: [(0, bC.jsx)(vC.b, {
              name: lC
            }), " ", DC]
          })]
        })]
      })
    }
  },
  38839: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => cC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(1312),
      KC = lC(1581),
      LC = lC(1431);
    const vC = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      bC = ["unlisted", "public", "whitelist", "private"];

    function cC(CC) {
      let {
        visibility: DC,
        onPick: lC
      } = CC;
      const {
        t: aC
      } = (0, AC.E)(), cC = (0, oC.useRef)([]);
      return (0, LC.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": aC("worldSocial:whoCanJoin"),
        children: bC.map(((CC, oC) => {
          const AC = CC === DC;
          return (0, LC.jsxs)("button", {
            ref: CC => {
              cC.current[oC] = CC
            },
            type: "button",
            className: PC()("WorldSocialTile", {
              WorldSocialTileSelected: AC
            }),
            "aria-pressed": AC,
            tabIndex: AC ? 0 : -1,
            onKeyDown: CC => {
              ((CC, DC) => {
                const lC = "ArrowRight" === CC.key || "ArrowDown" === CC.key ? 1 : "ArrowLeft" === CC.key || "ArrowUp" === CC.key ? -1 : 0;
                var oC;
                0 !== lC && (CC.preventDefault(), null === (oC = cC.current[(DC + lC + bC.length) % bC.length]) || void 0 === oC || oC.focus())
              })(CC, oC)
            },
            onClick: () => {
              lC(CC)
            },
            children: [(0, LC.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, LC.jsx)(KC.b, {
                name: vC[CC]
              })
            }), (0, LC.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, LC.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: aC(`worldSocial:${CC}`)
              }), (0, LC.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: aC(`worldSocial:${CC}Description`)
              })]
            })]
          }, CC)
        }))
      })
    }
  },
  38847: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC
    });
    var oC = lC(1312),
      aC = lC(3930),
      PC = lC(5380),
      AC = lC(1431);

    function KC(CC) {
      let {
        jc: DC,
        children: lC,
        ...KC
      } = CC;
      const {
        t: LC
      } = (0, oC.E)();
      return (0, AC.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          DC.onChange(!DC.on)
        },
        children: (0, AC.jsx)(aC.d, {
          ...KC,
          opensProfileCard: !1,
          children: (0, AC.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: CC => {
              CC.stopPropagation()
            },
            children: [lC, (0, AC.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, AC.jsx)(PC.c, {
                checked: DC.on,
                disabled: !1,
                ariaLabel: LC("worldSocial:letJoin", {
                  playerName: KC.playerSocialPreview.name
                }),
                onChange: CC => {
                  DC.onChange(CC.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  38836: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => QC
    });
    var oC = lC(81),
      aC = lC(1312),
      PC = lC(2139),
      AC = lC(125),
      KC = lC(22),
      LC = lC(1727),
      vC = lC(3963),
      bC = lC(35711),
      cC = lC(1700),
      hC = lC(1581),
      kC = lC(1431);

    function QC(CC) {
      let {
        worldCode: DC,
        message: lC
      } = CC;
      const {
        t: QC
      } = (0, aC.E)(), {
        isTouchScreen: rC
      } = (0, KC.n)(["isTouchScreen"]), yC = AC.featureFlags.canUseInviteLinks, iC = (0, bC.h)(yC && null === lC), [XC, RC] = (0, vC.g)(), EC = (0, oC.useRef)(null);
      if (null !== lC) return (0, kC.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, kC.jsx)(hC.b, {
          name: "lock"
        }), (0, kC.jsx)("span", {
          children: lC
        })]
      });
      const xC = yC ? iC : DC,
        nC = rC && yC && (0, vC.c)();
      return (0, kC.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!yC && (0, kC.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: QC("worldSocial:worldCode")
        }), (0, kC.jsx)("input", {
          ref: EC,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== xC && void 0 !== xC ? xC : "",
          "aria-label": QC(yC ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: CC => {
            CC.currentTarget.select()
          }
        }), (0, kC.jsxs)(cC.f, {
          className: "WorldSocialCopy",
          disabled: null === xC,
          onClick: () => {
            null !== xC && (0, vC.d)(xC, {
              useShareSheet: nC,
              onOutcome: CC => {
                if ((0, LC.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== CC || yC ? CC : "code"
                  }), "copied" === CC) RC();
                else if ("failed" === CC) {
                  var DC;
                  null === (DC = EC.current) || void 0 === DC || DC.focus(), PC.k.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, kC.jsx)(hC.b, {
            name: XC ? "check" : nC ? "up-from-bracket" : "copy"
          }), " ", QC(XC ? "general:copied" : nC ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  38842: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => kC,
      i: () => hC,
      l: () => cC
    });
    var oC = lC(682),
      aC = lC(1312),
      PC = lC(1887),
      AC = lC(3930),
      KC = lC(3877),
      LC = lC(1700),
      vC = lC(38847),
      bC = lC(1431);

    function cC(CC, DC) {
      var lC;
      return {
        isError: !1,
        name: CC,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== DC && void 0 !== DC ? DC : {},
        nameColour: null !== (lC = null === DC || void 0 === DC ? void 0 : DC.nameColour) && void 0 !== lC ? lC : oC.b,
        location: {
          status: "offline"
        }
      }
    }

    function hC(CC) {
      let {
        player: DC,
        isFriend: lC = !1,
        status: oC,
        showLocation: LC = void 0 === oC,
        jc: cC,
        onSendFriendRequest: hC,
        actions: kC,
        zIndex: QC
      } = CC;
      const {
        t: rC
      } = (0, aC.E)();
      let yC = oC;
      null !== cC && void 0 !== cC && cC.on && (yC = (0, bC.jsxs)(bC.Fragment, {
        children: [null !== oC && void 0 !== oC ? oC : (0, bC.jsx)(KC.c, {
          socialPreview: DC
        }), (0, bC.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", rC("worldSocial:canJoin")]
        })]
      }));
      const iC = {
        playerSocialPreview: DC,
        isFriend: lC,
        hideFriendBadge: !0,
        onFriendRemoved: lC ? CC => {
          PC.d.removeFriendFromState(CC)
        } : void 0,
        status: yC,
        showLocation: LC,
        onSendFriendRequest: hC,
        zIndex: QC
      };
      return cC ? (0, bC.jsx)(vC.d, {
        ...iC,
        jc: cC,
        children: kC
      }) : (0, bC.jsx)(AC.d, {
        ...iC,
        opensProfileCard: !1,
        children: kC || void 0
      })
    }

    function kC(CC) {
      let {
        row: DC,
        jc: lC,
        canInvite: oC,
        invited: PC,
        onInvite: AC,
        zIndex: KC
      } = CC;
      const {
        t: vC
      } = (0, aC.E)(), cC = "online" === DC.place ? LC.f : LC.h;
      return (0, bC.jsx)(hC, {
        player: DC.friend,
        isFriend: !0,
        status: "here" === DC.place ? vC("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        jc: lC,
        zIndex: KC,
        actions: oC && (0, bC.jsx)(cC, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: PC,
          onClick: AC,
          ariaLabel: `${vC("worldSocial:invite")} ${DC.friend.name}`,
          children: vC(PC ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  38824: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC,
      i: () => AC,
      m: () => vC
    });
    var oC = lC(81),
      aC = lC(5641),
      PC = lC(2139);

    function AC(CC) {
      const DC = {
        lobbyName: CC,
        answer: null,
        response: aC.b.getSocialSettings(CC)
      };
      return DC.response.then((CC => {
        DC.answer = CC
      })), DC
    }
    const KC = new Map;

    function LC(CC) {
      KC.set(CC.lobbyName, CC)
    }

    function vC(CC) {
      const [DC] = (0, oC.useState)((() => function(CC) {
        var DC;
        const lC = null !== (DC = KC.get(CC)) && void 0 !== DC ? DC : null;
        return null !== lC && void 0 !== lC && lC.answer && "error" in lC.answer ? null : lC
      }(CC))), [lC, AC] = (0, oC.useState)((() => null !== DC && void 0 !== DC && DC.answer && "settings" in DC.answer ? DC.answer.settings : null)), [LC, vC] = (0, oC.useState)(!0), [bC, cC] = (0, oC.useState)(null !== lC), hC = (0, oC.useRef)(lC);
      hC.current = lC;
      const kC = (0, oC.useRef)(0),
        QC = (0, oC.useRef)(0),
        rC = (0, oC.useRef)(!1),
        yC = (0, oC.useRef)(!0),
        iC = (0, oC.useCallback)((async DC => {
          const lC = ++kC.current,
            oC = await (null !== DC && void 0 !== DC ? DC : aC.b.getSocialSettings(CC));
          yC.current && lC === kC.current && (cC(!0), vC(!1), "error" in oC || AC(oC.settings))
        }), [CC]),
        XC = (0, oC.useCallback)((() => {
          vC(!0), iC()
        }), [iC]),
        RC = (0, oC.useCallback)((() => {
          QC.current > 0 ? rC.current = !0 : iC()
        }), [iC]);
      (0, oC.useEffect)((() => (yC.current = !0, KC.delete(CC), vC(!0), iC(null === DC || void 0 === DC ? void 0 : DC.response), () => {
        yC.current = !1
      })), [iC, CC, DC]);
      const EC = CC => {
        kC.current++, vC(!1), hC.current = CC, AC(CC)
      };
      return {
        settings: lC,
        loading: LC,
        answered: bC,
        retry: XC,
        refresh: RC,
        change: async function(DC, lC) {
          let {
            quiet: oC = !1,
            onAnswer: AC
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const KC = hC.current;
          if (null === KC) return !1;
          EC(lC(KC)), QC.current > 0 && (rC.current = !0), QC.current++;
          const LC = await aC.b.setSocialSettings(CC, DC);
          QC.current--;
          const vC = !("error" in LC);
          if (!yC.current) return vC;
          if (null === AC || void 0 === AC || AC(LC), oC);
          else if ("error" in LC) PC.k.showMessage({
            translationKey: LC.error
          });
          else
            for (const CC of LC.notFound) PC.k.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: CC
              }
            });
          if (QC.current > 0) return vC;
          const bC = rC.current;
          return rC.current = !1, !bC && "settings" in LC ? EC(LC.settings) : (bC || EC(KC), iC()), vC
        }
      }
    }
  },
  38855: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      h: () => PC
    });
    var oC = lC(191);
    const aC = new Map;

    function PC(CC, DC) {
      var lC;
      const oC = null !== (lC = aC.get(CC)) && void 0 !== lC ? lC : new Map;
      oC.set(DC, Date.now()), aC.set(CC, oC)
    }

    function AC(CC) {
      const DC = aC.get(CC);
      if (!DC) return [];
      const lC = Date.now();
      for (const [aC, PC] of DC) lC - PC >= oC.n && DC.delete(aC);
      return [...DC.keys()]
    }
  },
  38829: (CC, DC, lC) => {
    function oC(CC, DC) {
      const lC = DC.toLowerCase();
      for (const oC of CC)
        if (oC.toLowerCase() === lC) return !0;
      return !1
    }

    function aC(CC, DC, lC) {
      const aC = [],
        PC = [],
        AC = [];
      for (const KC of CC) !KC.isError && KC.name && ("inGame" === KC.location.status && KC.location.inLobbyName === DC || oC(lC, KC.name) ? PC.push({
        friend: KC,
        place: "here"
      }) : "offline" === KC.location.status ? AC.push({
        friend: KC,
        place: "offline"
      }) : aC.push({
        friend: KC,
        place: "online"
      }));
      return [...aC, ...PC, ...AC]
    }

    function PC(CC, DC, lC) {
      const aC = [],
        PC = CC.flatMap((CC => "here" === CC.place ? [CC.friend.name] : []));
      for (const AC of [...PC, ...DC]) oC(aC, AC) || oC(lC, AC) || aC.push(AC);
      return aC
    }

    function AC(CC, DC) {
      return null === CC || void 0 === CC || !CC.canManage || oC(CC.whitelist, DC) ? "none" : "whitelist" === CC.visibility ? "required" : "quiet"
    }

    function KC(CC) {
      if (null === CC) return !0;
      const {
        visibility: DC
      } = CC;
      return "public" === DC || "unlisted" === DC || "whitelist" === DC && CC.canManage
    }

    function LC(CC, DC, lC) {
      if (lC) {
        const lC = DC.filter((DC => !oC(CC.whitelist, DC)));
        return {
          ...CC,
          whitelist: [...CC.whitelist, ...lC]
        }
      }
      return {
        ...CC,
        whitelist: CC.whitelist.filter((CC => !oC(DC, CC)))
      }
    }

    function vC(CC, DC) {
      const lC = [];
      for (let oC = 0; oC < CC.length; oC += DC) lC.push(CC.slice(oC, oC + DC));
      return lC
    }
    lC.d(DC, {
      e: () => KC,
      i: () => PC,
      l: () => aC,
      o: () => oC,
      r: () => vC,
      t: () => AC,
      u: () => LC
    })
  },
  39073: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC
    });
    var oC = lC(81),
      aC = lC(3564);

    function PC() {
      const CC = (0, aC.h)("lobbyLeaderboardInfo");
      return (0, oC.useMemo)((() => function(CC) {
        if (null === CC) return null;
        const DC = Object.entries(CC),
          lC = DC.filter((CC => {
            let [, DC] = CC;
            return void 0 !== DC
          }));
        if (lC.length === DC.length) return CC;
        const oC = Object.fromEntries(lC),
          aC = Object.keys(CC).filter((CC => !Object.hasOwn(oC, CC)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${aC.join(", ")}`), oC
      }(CC)), [CC])
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);