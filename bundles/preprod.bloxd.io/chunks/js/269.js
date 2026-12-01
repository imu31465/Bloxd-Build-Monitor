export const id = 269;
export const ids = [269];
export const modules = {
  43687: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      LobbyManageView: () => Rj
    });
    var HF = pF(51),
      oF = pF(1692),
      vF = pF(39342),
      WF = pF(3572),
      tF = pF(3577),
      KF = pF(3549),
      zF = pF(38943);

    function CF() {
      const [FF, jF] = (0, HF.useState)(new Map);
      return {
        get: jF => FF.get(jF),
        hold: (0, HF.useCallback)(((FF, pF, HF) => {
          jF((jF => new Map(jF).set(FF, pF))), HF.then((() => {
            jF((jF => {
              const pF = new Map(jF);
              return pF.delete(FF), pF
            }))
          }))
        }), [])
      }
    }
    var qF = pF(1233),
      gF = pF.n(qF),
      iF = pF(1314),
      lF = pF(1550),
      sF = pF(1545),
      ZF = pF(3913),
      yF = pF(4474),
      JF = pF(5023);
    var RF = pF(2259),
      DF = pF(1665),
      hF = pF(38951),
      bF = pF(3900),
      OF = pF(4025),
      YF = pF(39078),
      XF = pF(4638),
      QF = pF(362);

    function mF(FF, jF, pF) {
      return jF.map((jF => {
        if ("string" === typeof jF) return jF;
        const HF = "str" in jF ? jF.str : jF;
        return "string" === typeof HF ? HF : "entityName" in HF ? HF.entityName : "translationKey" in HF ? FF(HF.translationKey, (0, iF.r)(HF.params, pF)) : ""
      })).join("")
    }

    function IF(FF, jF, pF, HF, oF) {
      return oF - HF < 6e4 ? FF(`${pF}JustNow`) : FF(pF, {
        time: (0, QF.jb)((0, iF.p)(jF, pF), HF, oF)
      })
    }
    var MF = pF(2200),
      TF = pF(1920),
      LF = pF(1429);

    function xF(FF) {
      let {
        status: jF
      } = FF;
      return (0, LF.jsx)("span", {
        className: gF()("LobbyManageStatus", {
          LobbyManageStatusRefused: !jF.ok
        }),
        children: (0, LF.jsx)(MF.d, {
          text: jF.text
        })
      })
    }

    function fF(FF) {
      let {
        names: jF,
        cap: pF,
        filterFrom: oF,
        moreLabel: vF,
        reveal: WF = null,
        renderRow: tF
      } = FF;
      const {
        t: KF
      } = (0, iF.C)(), [zF, CF] = (0, HF.useState)(!1), [qF, gF] = (0, HF.useState)(""), sF = zF || null !== WF && jF.indexOf(WF) >= pF, yF = (sF || jF.length <= pF) && null !== oF && jF.length > oF, JF = qF.trim().toLowerCase();
      let RF = sF ? jF : jF.slice(0, pF);
      return yF && "" !== JF && (RF = RF.filter((FF => FF.toLowerCase().includes(JF)))), (0, LF.jsxs)(LF.Fragment, {
        children: [yF && (0, LF.jsx)(TF.e, {
          className: "LobbyManageFilter",
          placeholderText: KF("lobbyManage:findName"),
          ariaLabel: KF("lobbyManage:findName"),
          onValueChange: FF => {
            gF(FF)
          }
        }), RF.length > 0 && (0, LF.jsx)("div", {
          className: "PlayerRows",
          children: RF.map(((FF, jF) => tF(FF, RF.length - jF)))
        }), !sF && jF.length > pF && (0, LF.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, LF.jsx)(ZF.b, {
            label: (0, LF.jsxs)(LF.Fragment, {
              children: [vF, " ", (0, LF.jsx)(lF.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              CF(!0)
            }
          })
        })]
      })
    }

    function aF(FF) {
      let {
        value: jF,
        placeholder: pF,
        ariaLabel: oF,
        maxLength: vF,
        wide: WF = !1,
        onSave: tF
      } = FF;
      const KF = (0, HF.useRef)(null),
        [zF, CF] = (0, HF.useState)(0),
        qF = (0, HF.useRef)(!0),
        iF = (0, HF.useRef)(null),
        lF = (0, HF.useRef)({
          value: jF,
          onSave: tF
        });
      lF.current = {
        value: jF,
        onSave: tF
      };
      const sF = () => {
        const FF = iF.current;
        iF.current = null, null !== FF && FF !== lF.current.value && lF.current.onSave(FF).then((() => {
          qF.current && CF((FF => FF + 1))
        }))
      };
      return (0, HF.useEffect)((() => {
        null === iF.current && KF.current && (KF.current.value = jF)
      }), [jF, zF]), (0, HF.useEffect)((() => () => {
        qF.current = !1, sF()
      }), []), (0, LF.jsx)("div", {
        className: gF()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: WF
        }),
        onBlur: sF,
        children: (0, LF.jsx)(TF.e, {
          domRef: KF,
          defaultValue: jF,
          placeholderText: pF,
          ariaLabel: oF,
          maxLength: vF,
          onValueChange: FF => {
            iF.current = FF
          },
          onEnter: sF
        })
      })
    }
    const VF = ["mod", "coOwner"],
      EF = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function dF(FF) {
      var jF, pF, vF;
      let {
        name: WF,
        place: tF,
        openedIn: KF,
        isYou: zF,
        manage: qF,
        hiddenNames: gF,
        zIndex: sF
      } = FF;
      const {
        t: ZF,
        selectedLanguage: yF
      } = (0, iF.C)(), [JF, RF] = (0, HF.useState)(null), {
        state: QF
      } = qF, MF = `player:${WF}`, TF = (0, hF.k)(tF, null !== QF.gamemodes), fF = qF.statusOf(MF), aF = qF.isPending(MF), dF = CF(), nF = Date.now(), BF = FF => {
        var jF, pF;
        return null !== (jF = null === (pF = (FF => QF.roles.find((jF => jF.role === FF)))(FF)) || void 0 === pF ? void 0 : pF.label) && void 0 !== jF ? jF : FF
      }, AF = FF => {
        const jF = EF[FF];
        return void 0 === jF ? void 0 : ZF(jF)
      }, UF = "here" === tF.section || "away" === tF.section ? tF.player : null, eF = null !== (jF = dF.get("role")) && void 0 !== jF ? jF : null === UF || void 0 === UF ? void 0 : UF.role, GF = "here" === tF.section ? tF.player.id : null, {
        playerSocialPreview: SF,
        isFriend: wF
      } = null === GF ? {
        playerSocialPreview: (0, YF.i)(WF, null),
        isFriend: !1
      } : (0, OF.i)(GF, WF), cF = function() {
        qF.send(...arguments)
      }, uF = (FF, jF) => {
        dF.hold("role", FF, qF.send({
          type: "setRole",
          name: WF,
          role: FF
        }, MF, jF))
      };
      let rF = null;
      if ("ban" === (null === JF || void 0 === JF ? void 0 : JF.kind)) rF = ZF("lobbyManageEntry:banConfirm", {
        playerName: WF
      });
      else if ("role" === (null === JF || void 0 === JF ? void 0 : JF.kind)) {
        var kF;
        rF = `${ZF("lobbyManage:roleConfirm",{playerName:WF,role:BF(JF.role)})} ${null!==(kF=AF(JF.role))&&void 0!==kF?kF:""}`
      } else if (fF) rF = (0, LF.jsx)(xF, {
        status: fF
      });
      else if (zF) rF = ZF("lobbyManage:you");
      else if ("here" === tF.section) "none" === tF.player.role && nF - tF.player.at < 6e5 && (rF = IF(ZF, yF.code, "lobbyManage:joinedAgo", tF.player.at, nF));
      else if ("away" === tF.section) {
        if (tF.player.at > 0) {
          const FF = "kicked" === tF.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          rF = IF(ZF, yF.code, FF, tF.player.at, nF)
        }
      } else "banned" === tF.section ? null !== tF.bannedAt && (rF = IF(ZF, yF.code, "lobbyManage:bannedAgo", tF.bannedAt, nF)) : "banned" === KF && (rF = ZF("lobbyManageEntry:unbanned"));
      return (0, LF.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": WF,
        children: (0, LF.jsxs)(bF.d, {
          playerSocialPreview: SF,
          isFriend: wF,
          status: rF,
          opensProfileCard: !zF && (0, OF.k)(!0, WF, gF),
          zIndex: sF,
          children: [null !== JF && (0, LF.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === JF.kind && (0, LF.jsxs)(DF.H, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                RF(null), cF({
                  type: "ban",
                  name: WF
                }, MF)
              },
              children: [(0, LF.jsx)(lF.e, {
                name: "gavel"
              }), (0, LF.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: ZF("lobbyManageEntry:ban")
              })]
            }), "role" === JF.kind && (0, LF.jsx)(DF.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: JF.role
              },
              onClick: () => {
                RF(null), uF(JF.role)
              },
              children: ZF("lobbyManage:makeRole", {
                role: BF(JF.role)
              })
            }), (0, LF.jsx)(DF.g, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                RF(null)
              },
              children: ZF("general:cancel")
            })]
          }), null === JF && (0, LF.jsxs)(LF.Fragment, {
            children: [(0, LF.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [TF.gamemode && null !== UF && (0, LF.jsx)(XF.e, {
                options: (null !== (pF = QF.gamemodes) && void 0 !== pF ? pF : []).map((FF => ({
                  value: FF.value,
                  label: mF(ZF, FF.label, gF)
                }))),
                value: null !== (vF = dF.get("gamemode")) && void 0 !== vF ? vF : UF.gamemode,
                disabled: aF,
                revealOnOpen: !0,
                onChange: FF => {
                  (0, oF.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: FF.value
                  }), dF.hold("gamemode", FF.value, qF.send({
                    type: "setGamemode",
                    name: WF,
                    gamemode: FF.value
                  }, MF))
                }
              }), TF.roles.length > 0 && null !== UF && (0, LF.jsx)(XF.e, {
                options: [...QF.roles].reverse().filter((FF => TF.roles.includes(FF.role))).map((FF => ({
                  value: FF.role,
                  label: FF.label
                }))),
                value: "none" === eF ? void 0 : eF,
                placeholder: ZF("lobbyManageEntry:giveRole"),
                disabled: aF,
                revealOnOpen: !0,
                onChange: FF => {
                  var jF;
                  (jF = FF.value) !== (null === UF || void 0 === UF ? void 0 : UF.role) && (VF.includes(jF) ? RF({
                    kind: "role",
                    role: jF
                  }) : ((0, oF.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: jF
                  }), uF(jF, AF(jF))))
                }
              }), null !== TF.fixedRole && (0, LF.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: BF(TF.fixedRole)
              })]
            }), (0, LF.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [TF.kick && (0, LF.jsxs)(DF.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${ZF("lobbyManageEntry:kick")} ${WF}`,
                disabled: aF,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  cF({
                    type: "kick",
                    name: WF
                  }, MF)
                },
                children: [(0, LF.jsx)(lF.e, {
                  name: "person-falling-burst"
                }), (0, LF.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: ZF("lobbyManageEntry:kick")
                })]
              }), TF.ban && (0, LF.jsxs)(DF.L, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${ZF("lobbyManageEntry:ban")} ${WF}`,
                disabled: aF,
                padDestructive: !0,
                onClick: () => {
                  RF({
                    kind: "ban"
                  })
                },
                children: [(0, LF.jsx)(lF.e, {
                  name: "gavel"
                }), (0, LF.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: ZF("lobbyManageEntry:ban")
                })]
              }), TF.unban && (0, LF.jsxs)(DF.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${ZF("lobbyManageEntry:unban")} ${WF}`,
                disabled: aF,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  cF({
                    type: "unban",
                    name: WF
                  }, MF)
                },
                children: [(0, LF.jsx)(lF.e, {
                  name: "user-unlock"
                }), (0, LF.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: ZF("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function nF(FF) {
      var jF, pF, oF, vF;
      let {
        manage: WF,
        focusRequest: tF,
        onFocused: KF
      } = FF;
      const {
        t: zF
      } = (0, iF.C)(), CF = (0, RF.h)("players"), qF = (0, RF.h)("hiddenPlayerNames"), gF = (0, HF.useRef)(null), {
        state: sF
      } = WF, yF = null === CF.localId ? null : null !== (jF = null === (pF = CF.byId[CF.localId]) || void 0 === pF ? void 0 : pF.name) && void 0 !== jF ? jF : null, [JF] = (0, HF.useState)((() => (0, hF.v)(sF, yF))), bF = (0, hF.q)(JF, sF, yF), [OF, YF] = (0, HF.useState)(!1), XF = (0, hF.i)(sF, yF), QF = WF.statusOf("kickAll");
      (0, HF.useEffect)((() => {
        var FF, jF;
        if (null === tF) return;
        const pF = null === (FF = gF.current) || void 0 === FF ? void 0 : FF.querySelector(`[data-lobby-manage-row="${CSS.escape(tF.name)}"]`);
        null === pF || void 0 === pF || pF.scrollIntoView({
          block: "center"
        }), null === pF || void 0 === pF || null === (jF = pF.querySelector(".ProfilePreview")) || void 0 === jF || jF.focus({
          preventScroll: !0
        }), KF(tF.seq)
      }), [null === tF || void 0 === tF ? void 0 : tF.seq]);
      const mF = FF => (jF, pF) => (0, LF.jsx)(dF, {
        name: jF,
        place: (0, hF.e)(sF, jF),
        openedIn: FF,
        isYou: jF === yF,
        manage: WF,
        hiddenNames: qF,
        zIndex: pF
      }, jF);
      return (0, LF.jsxs)("div", {
        ref: gF,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [bF.here.length > 0 && (0, LF.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, LF.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, LF.jsx)(ZF.b, {
              label: zF("lobbyManage:here"),
              meta: sF.here.length
            }), XF >= hF.u && !OF && (0, LF.jsxs)(DF.L, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: WF.isPending("kickAll"),
              onClick: () => {
                YF(!0)
              },
              children: [(0, LF.jsx)(lF.e, {
                name: "person-falling-burst"
              }), " ", zF("lobbyManage:kickAll")]
            })]
          }), OF && XF >= hF.u && (0, LF.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, LF.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: zF("lobbyManage:kickAllConfirm", {
                count: XF
              })
            }), (0, LF.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, LF.jsx)(DF.H, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  YF(!1), WF.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: zF("lobbyManage:kickAll")
              }), (0, LF.jsx)(DF.g, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  YF(!1)
                },
                children: zF("general:cancel")
              })]
            })]
          }), QF && (0, LF.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, LF.jsx)(xF, {
              status: QF
            })
          }), (0, LF.jsx)(fF, {
            names: bF.here,
            cap: bF.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: mF("here")
          })]
        }), bF.away.length > 0 && (0, LF.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, LF.jsx)(ZF.b, {
            label: zF("lobbyManage:notHere"),
            meta: bF.away.length
          }), (0, LF.jsx)(fF, {
            names: bF.away,
            cap: 5,
            filterFrom: null,
            moreLabel: zF("lobbyManage:allCount", {
              count: bF.away.length
            }),
            reveal: null !== (oF = null === tF || void 0 === tF ? void 0 : tF.name) && void 0 !== oF ? oF : null,
            renderRow: mF("away")
          })]
        }), bF.banned.length > 0 && (0, LF.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, LF.jsx)(ZF.b, {
            label: zF("lobbyManage:banned"),
            meta: bF.banned.length
          }), (0, LF.jsx)(fF, {
            names: bF.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: zF("lobbyManage:allCount", {
              count: bF.banned.length
            }),
            reveal: null !== (vF = null === tF || void 0 === tF ? void 0 : tF.name) && void 0 !== vF ? vF : null,
            renderRow: mF("banned")
          })]
        })]
      })
    }
    var BF = pF(5785),
      AF = pF(1871),
      UF = pF(39056),
      eF = pF(39072),
      GF = pF(39063),
      SF = pF(39060),
      wF = pF(39094),
      cF = pF(39087),
      uF = pF(39089);

    function rF(FF) {
      const jF = new Set;
      for (const pF of FF) jF.add(pF.toLowerCase());
      return jF
    }

    function kF(FF) {
      var jF, pF;
      let {
        state: oF,
        lobbyName: vF,
        listed: WF,
        isListed: tF,
        mJ: KF,
        rD: zF,
        statusOf: CF
      } = FF;
      const {
        t: qF,
        selectedLanguage: gF
      } = (0, iF.C)(), lF = (0, AF.k)(), sF = (0, RF.h)("players"), yF = null === sF.localId ? null : null !== (jF = null === (pF = sF.byId[sF.localId]) || void 0 === pF ? void 0 : pF.name) && void 0 !== jF ? jF : null, JF = (0, HF.useMemo)((() => (0, SF.i)(lF.friends, vF, oF.here.map((FF => FF.name)))), [lF.friends, vF, oF.here]), DF = new Map(JF.map((FF => [FF.friend.name.toLowerCase(), FF]))), hF = function(FF) {
        let {
          refused: jF,
          listed: pF,
          here: HF,
          friends: oF,
          excluded: vF
        } = FF;
        const WF = rF(vF),
          tF = FF => FF.filter((FF => {
            const jF = FF.toLowerCase();
            return !WF.has(jF) && (WF.add(jF), !0)
          }));
        return {
          added: [],
          refused: tF(jF),
          listed: tF(pF),
          suggested: tF([...HF, ...oF])
        }
      }({
        refused: oF.refused.map((FF => FF.name)),
        listed: WF,
        here: oF.here.map((FF => FF.name)),
        friends: JF.flatMap((FF => "here" === FF.place ? [] : [FF.friend.name])),
        excluded: [...null === yF ? [] : [yF], ...[...oF.here, ...oF.away].flatMap((FF => "none" === FF.role || (0, SF.k)(WF, FF.name) ? [] : [FF.name]))]
      }), [bF] = (0, HF.useState)(hF), [XF, QF] = (0, HF.useState)([]), mF = function(FF, jF, pF) {
        const HF = rF(pF),
          oF = rF([...pF, ...FF.refused, ...FF.listed, ...FF.suggested]),
          vF = pF => [...FF[pF].filter((FF => !HF.has(FF.toLowerCase()))), ...jF[pF].filter((FF => {
            const jF = FF.toLowerCase();
            return !oF.has(jF) && (oF.add(jF), !0)
          }))];
        return {
          added: [...pF],
          refused: vF("refused"),
          listed: vF("listed"),
          suggested: vF("suggested")
        }
      }(bF, hF, XF), MF = (FF, jF) => {
        var pF, HF;
        const vF = FF.toLowerCase(),
          WF = DF.get(vF),
          zF = oF.here.find((FF => FF.name.toLowerCase() === vF)),
          iF = oF.refused.find((FF => FF.name.toLowerCase() === vF)),
          lF = null !== (pF = null === CF || void 0 === CF ? void 0 : CF(FF)) && void 0 !== pF ? pF : null;
        let sF = null;
        lF ? sF = (0, LF.jsx)(xF, {
          status: lF
        }) : iF ? sF = IF(qF, gF.code, "lobbyManage:triedToJoinAgo", iF.at, Date.now()) : WF && zF ? sF = qF("lobbyManage:friendHere") : WF ? sF = "online" === WF.place ? qF("lobbyManage:friendOnline") : qF("lobbyManage:friend") : zF && (sF = qF("lobbyManage:hereStatus"));
        let ZF = null !== (HF = null === WF || void 0 === WF ? void 0 : WF.friend) && void 0 !== HF ? HF : (0, YF.i)(FF, null);
        return !WF && null !== zF && void 0 !== zF && zF.id && (ZF = (0, OF.i)(zF.id, zF.name).playerSocialPreview), (0, LF.jsx)(cF.e, {
          playerSocialPreview: ZF,
          isFriend: void 0 !== WF,
          hideFriendBadge: !0,
          status: sF,
          zIndex: jF,
          Mq: {
            on: tF(FF),
            onChange: jF => {
              KF(FF, jF)
            }
          }
        }, vF)
      }, TF = [...mF.added, ...mF.refused];
      return (0, LF.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, LF.jsx)(ZF.b, {
          label: qF("worldSocial:whitelist"),
          meta: WF.length
        }), (0, LF.jsx)(uF.e, {
          label: qF("lobbyManage:add"),
          icon: "user-check",
          placeholder: qF("socialBar:enterPlayerName"),
          onSubmit: async FF => {
            const jF = await zF(FF);
            return jF.ok && QF((jF => [FF, ...jF])), jF
          }
        }), TF.length > 0 && (0, LF.jsx)("div", {
          className: "PlayerRows",
          children: TF.map(((FF, jF) => MF(FF, TF.length - jF)))
        }), (0, LF.jsx)(fF, {
          names: mF.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: qF("lobbyManage:allOnWhitelist", {
            count: mF.listed.length
          }),
          renderRow: MF
        }), (0, LF.jsx)(fF, {
          names: mF.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: qF("lobbyManage:allCount", {
            count: mF.suggested.length
          }),
          renderRow: MF
        })]
      })
    }

    function PF(FF) {
      let {
        manage: jF,
        listing: pF
      } = FF;
      const {
        t: HF
      } = (0, iF.C)(), vF = (FF, pF) => ((0, oF.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: FF
      }), jF.send({
        type: "setListing",
        field: FF,
        value: pF
      }, `listing:${FF}`)), WF = FF => {
        const pF = jF.statusOf(`listing:${FF}`);
        return pF && !pF.ok && (0, LF.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, LF.jsx)(xF, {
            status: pF
          })
        })
      };
      return (0, LF.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, LF.jsx)(ZF.b, {
          label: HF("lobbyManage:inWorldsList")
        }), (0, LF.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, LF.jsx)("div", {
            className: "SliderText",
            children: HF("lobbyManage:description")
          }), (0, LF.jsx)(aF, {
            value: pF.description,
            ariaLabel: HF("lobbyManage:description"),
            wide: !0,
            onSave: FF => vF("description", FF)
          })]
        }), WF("description"), (0, LF.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, LF.jsx)("div", {
            className: "SliderText",
            children: HF("lobbyManage:emojis")
          }), (0, LF.jsx)(aF, {
            value: pF.emojis,
            ariaLabel: HF("lobbyManage:emojis"),
            onSave: FF => vF("emojis", FF)
          })]
        }), WF("emojis"), (0, LF.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, LF.jsx)("div", {
            className: "SliderText",
            children: HF("lobbyManage:colour")
          }), (0, LF.jsx)(NF, {
            value: pF.colour,
            ariaLabel: HF("lobbyManage:colour"),
            onSave: FF => {
              vF("colour", FF)
            }
          })]
        }), WF("colour")]
      })
    }

    function NF(FF) {
      let {
        value: jF,
        ariaLabel: pF,
        onSave: oF
      } = FF;
      const vF = (0, HF.useRef)(null),
        WF = (0, HF.useRef)({
          value: jF,
          onSave: oF
        });
      WF.current = {
        value: jF,
        onSave: oF
      };
      const tF = (0, HF.useRef)(null),
        KF = (0, HF.useRef)(!1),
        zF = FF => {
          KF.current && FF.value !== WF.current.value && FF.value !== tF.current && (tF.current = FF.value, WF.current.onSave(FF.value))
        };
      return (0, HF.useEffect)((() => {
        vF.current && document.activeElement !== vF.current && (vF.current.value = jF)
      }), [jF]), (0, HF.useEffect)((() => {
        const FF = vF.current,
          jF = () => {
            zF(FF)
          };
        return FF.addEventListener("change", jF), () => {
          FF.removeEventListener("change", jF), zF(FF)
        }
      }), []), (0, LF.jsx)("input", {
        ref: vF,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: jF,
        "aria-label": pF,
        onInput: () => {
          KF.current = !0
        },
        onBlur: FF => {
          zF(FF.currentTarget)
        }
      })
    }

    function Fj(FF) {
      let {
        manage: jF
      } = FF;
      const {
        lobbyName: pF,
        shownLobbyName: HF
      } = (0, RF.h)("connectedGame");
      return jF.state.you.canSetVisibility && null !== pF ? (0, LF.jsx)(pj, {
        manage: jF,
        lobbyName: pF,
        worldCode: null !== HF && void 0 !== HF ? HF : pF
      }, pF) : (0, LF.jsx)(Hj, {
        manage: jF,
        lobbyName: null !== pF && void 0 !== pF ? pF : ""
      })
    }

    function jj(FF) {
      return FF.map((FF => FF.toLowerCase())).sort().join(",")
    }

    function pj(FF) {
      var jF;
      let {
        manage: pF,
        lobbyName: vF,
        worldCode: WF
      } = FF;
      const {
        t: tF
      } = (0, iF.C)(), {
        settings: KF,
        loading: zF,
        change: CF,
        retry: qF,
        refresh: gF
      } = (0, UF.f)(vF), lF = (0, AF.k)(), {
        state: yF
      } = pF, JF = (0, HF.useRef)(KF);
      JF.current = KF;
      const RF = jj(null !== (jF = yF.whitelist) && void 0 !== jF ? jF : []),
        hF = null !== yF.whitelist;
      (0, HF.useEffect)((() => {
        const FF = JF.current;
        null !== FF && (FF.visibility !== yF.visibility || hF && jj(FF.whitelist) !== RF) && gF()
      }), [yF.visibility, RF, hF, gF]);
      const bF = async (FF, jF) => {
        let pF = null;
        return await CF(FF, jF, {
          quiet: !0,
          onAnswer: FF => {
            pF = FF
          }
        }), pF
      }, OF = (FF, jF) => {
        null !== jF && "error" in jF && pF.showStatus(FF, {
          ok: !1,
          text: [tF(jF.error)]
        })
      }, YF = async FF => {
        if (null === KF || FF === KF.visibility) return;
        (0, oF.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: FF
        });
        const jF = "whitelist" === FF ? (0, SF.g)((0, SF.i)(lF.friends, vF, yF.here.map((FF => FF.name))), (0, wF.e)(vF), KF.whitelist) : [],
          pF = await bF({
            setVisibility: FF
          }, (jF => ({
            ...jF,
            visibility: FF
          })));
        OF("mode", pF), null === pF || "error" in pF || await (async FF => {
          for (const jF of (0, SF.o)(FF, BF.y))
            if (!await CF({
                whitelistAdd: jF
              }, (FF => (0, SF.s)(FF, jF, !0)))) return !1;
          return !0
        })(jF)
      }, XF = (0, HF.useMemo)((() => {
        var FF;
        if (null === KF) return [];
        const jF = null !== (FF = yF.whitelist) && void 0 !== FF ? FF : [];
        return [...jF.filter((FF => (0, SF.k)(KF.whitelist, FF))), ...KF.whitelist.filter((FF => !(0, SF.k)(jF, FF)))]
      }), [KF, yF.whitelist]), QF = pF.statusOf("mode");
      return (0, LF.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, LF.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, LF.jsx)(ZF.b, {
            label: tF("worldSocial:whoCanJoin")
          }), null === KF && zF && (0, LF.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, LF.jsx)(sF.b, {})
          }), null === KF && !zF && (0, LF.jsx)(DF.g, {
            className: "SmallTextLight",
            onClick: qF,
            children: tF("worldSocial:loadFailed")
          }), null !== KF && (0, LF.jsx)(eF.e, {
            visibility: KF.visibility,
            onPick: FF => {
              YF(FF)
            }
          }), QF && (0, LF.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, LF.jsx)(xF, {
              status: QF
            })
          }), null !== KF && "private" !== KF.visibility && (0, LF.jsx)(GF.b, {
            worldCode: WF,
            message: null
          })]
        }), "whitelist" === (null === KF || void 0 === KF ? void 0 : KF.visibility) && (0, LF.jsx)(kF, {
          state: yF,
          lobbyName: vF,
          listed: XF,
          isListed: FF => (0, SF.k)(KF.whitelist, FF),
          mJ: (FF, jF) => {
            (0, oF.reportAnalyticsClick)(jF ? {
              id: "lobby_manage.whitelist_add",
              value: "Mq"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), bF(jF ? {
              whitelistAdd: [FF]
            } : {
              whitelistRemove: FF
            }, (pF => (0, SF.s)(pF, [FF], jF))).then((jF => {
              OF(`whitelist:${FF.toLowerCase()}`, jF)
            }))
          },
          rD: async FF => {
            (0, oF.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const jF = await bF({
              whitelistAdd: [FF]
            }, (jF => (0, SF.s)(jF, [FF], !0)));
            return null === jF ? {
              ok: !1,
              error: tF("worldSocial:changeFailed")
            } : "error" in jF ? {
              ok: !1,
              error: tF(jF.error)
            } : (0, SF.k)(jF.notFound, FF) ? {
              ok: !1,
              error: tF("lobbyManage:noPlayerCalled", {
                playerName: FF
              })
            } : {
              ok: !0
            }
          },
          statusOf: FF => pF.statusOf(`whitelist:${FF.toLowerCase()}`)
        }), "public" === (null === KF || void 0 === KF ? void 0 : KF.visibility) && null !== yF.listing && (0, LF.jsx)(PF, {
          manage: pF,
          listing: yF.listing
        })]
      })
    }

    function Hj(FF) {
      var jF;
      let {
        manage: pF,
        lobbyName: HF
      } = FF;
      const {
        t: vF
      } = (0, iF.C)(), {
        state: WF
      } = pF, tF = CF(), KF = null !== (jF = WF.whitelist) && void 0 !== jF ? jF : [];
      return (0, LF.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, LF.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, LF.jsx)(ZF.b, {
            label: vF("worldSocial:whoCanJoin")
          }), (0, LF.jsx)("div", {
            className: "LobbyManageModeText",
            children: vF(`worldSocial:${WF.visibility}`)
          })]
        }), "whitelist" === WF.visibility && WF.you.canEditWhitelist && (0, LF.jsx)(kF, {
          state: WF,
          lobbyName: HF,
          listed: KF,
          isListed: FF => {
            var jF;
            return null !== (jF = tF.get(FF.toLowerCase())) && void 0 !== jF ? jF : (0, SF.k)(KF, FF)
          },
          mJ: (FF, jF) => {
            (0, oF.reportAnalyticsClick)(jF ? {
              id: "lobby_manage.whitelist_add",
              value: "Mq"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const HF = FF.toLowerCase();
            tF.hold(HF, jF, pF.send(jF ? {
              type: "whitelistAdd",
              names: [FF]
            } : {
              type: "whitelistRemove",
              name: FF
            }, `whitelist:${HF}`))
          },
          rD: async FF => {
            (0, oF.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const jF = await pF.send({
              type: "whitelistAdd",
              names: [FF]
            }, "whitelist-field");
            return jF.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, LF.jsx)(MF.d, {
                text: jF.message
              })
            }
          },
          statusOf: FF => pF.statusOf(`whitelist:${FF.toLowerCase()}`)
        }), "public" === WF.visibility && null !== WF.listing && (0, LF.jsx)(PF, {
          manage: pF,
          listing: WF.listing
        })]
      })
    }
    var oj = pF(6274),
      vj = pF(1587);
    const Wj = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const tj = (0, HF.memo)((function(FF) {
      var jF;
      let {
        rule: pF,
        value: HF,
        status: oF,
        pending: vF,
        hiddenNames: WF,
        mI: tF,
        onAction: KF
      } = FF;
      const {
        t: zF
      } = (0, iF.C)(), CF = FF => tF(pF, FF), qF = (FF, jF) => {
        KF(pF, FF, jF)
      }, gF = mF(zF, pF.label, WF), lF = pF.info ? mF(zF, pF.info, WF) : void 0, sF = pF.placeholder ? mF(zF, pF.placeholder, WF) : void 0, ZF = (null !== (jF = pF.options) && void 0 !== jF ? jF : []).map((FF => ({
        value: FF.value,
        label: mF(zF, FF.label, WF)
      }))), yF = Math.max(0, ...ZF.map((FF => function(FF) {
        let jF = 0;
        for (const pF of FF) jF += Wj.test(pF) ? 2 : 1;
        return jF
      }(FF.label)))), JF = oF && (0, LF.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, LF.jsx)(xF, {
          status: oF
        })
      }), RF = (0, LF.jsxs)("div", {
        className: "SliderText",
        children: [gF, void 0 !== lF && (0, LF.jsx)(vj.b, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: lF
        })]
      });
      return "toggle" === pF.kind ? (0, LF.jsxs)(LF.Fragment, {
        children: [(0, LF.jsx)(oj.e, {
          label: gF,
          checked: !0 === HF,
          circleInfoText: lF,
          disabled: vF,
          onClick: CF
        }), JF]
      }) : "choice" === pF.kind && ZF.length <= 3 ? (0, LF.jsxs)(LF.Fragment, {
        children: [(0, LF.jsx)(oj.f, {
          label: gF,
          options: ZF,
          value: String(HF),
          circleInfoText: lF,
          onChange: CF
        }), JF]
      }) : (0, LF.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [RF, "choice" === pF.kind && (0, LF.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": yF
          },
          children: (0, LF.jsx)(XF.e, {
            options: ZF,
            value: String(HF),
            disabled: vF,
            revealOnOpen: !0,
            onChange: FF => {
              CF(FF.value)
            }
          })
        }), ("number" === pF.kind || "text" === pF.kind) && (0, LF.jsx)(aF, {
          value: null === HF ? "" : String(HF),
          placeholder: sF,
          ariaLabel: gF,
          onSave: FF => {
            const jF = FF.trim(),
              HF = Number(jF);
            return CF("number" === pF.kind && "" !== jF && Number.isFinite(HF) ? HF : jF)
          }
        }), "action" === pF.kind && (0, LF.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [ZF.length > 3 && (0, LF.jsx)(XF.e, {
            options: ZF,
            value: {
              value: "",
              label: null !== sF && void 0 !== sF ? sF : gF
            },
            disabled: vF,
            revealOnOpen: !0,
            onChange: FF => {
              qF(FF.value)
            }
          }), ZF.length > 0 && ZF.length <= 3 && ZF.map((FF => (0, LF.jsx)(DF.g, {
            className: "SmallTextLight",
            disabled: vF,
            onClick: () => {
              qF(FF.value)
            },
            children: FF.label
          }, FF.value))), 0 === ZF.length && (0, LF.jsx)(DF.g, {
            className: "SmallTextLight",
            disabled: vF,
            onClick: () => {
              qF()
            },
            children: null !== sF && void 0 !== sF ? sF : gF
          })]
        }), "names" === pF.kind && (0, LF.jsx)(Kj, {
          names: Array.isArray(HF) ? HF : [],
          pending: vF,
          onAction: qF
        }), JF]
      })
    }));

    function Kj(FF) {
      let {
        names: jF,
        pending: pF,
        onAction: oF
      } = FF;
      const {
        t: vF
      } = (0, iF.C)(), WF = (0, HF.useRef)(null), [tF, KF] = (0, HF.useState)(""), zF = () => {
        const FF = tF.trim();
        "" !== FF && (oF(FF, "add"), WF.current && (WF.current.value = ""), KF(""))
      };
      return (0, LF.jsxs)("div", {
        className: "LobbyManageNames",
        children: [jF.map((FF => (0, LF.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, LF.jsx)("span", {
            className: "LobbyManageNameText",
            children: FF
          }), (0, LF.jsx)(DF.g, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: vF("lobbyManage:removeName", {
              name: FF
            }),
            disabled: pF,
            onClick: () => {
              oF(FF, "remove")
            },
            children: (0, LF.jsx)(lF.e, {
              name: "xmark"
            })
          })]
        }, FF))), (0, LF.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, LF.jsx)(TF.e, {
            domRef: WF,
            placeholderText: vF("lobbyManage:namePlaceholder"),
            ariaLabel: vF("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: FF => {
              KF(FF)
            },
            onEnter: zF
          }), (0, LF.jsx)(DF.g, {
            className: "SmallTextLight",
            disabled: pF || "" === tF.trim(),
            onClick: zF,
            children: vF("lobbyManage:addHere")
          })]
        })]
      })
    }
    const zj = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function Cj(FF, jF) {
      return zj.map((pF => {
        let {
          group: HF,
          title: oF
        } = pF;
        const vF = FF.filter((FF => FF.group === HF && void 0 === FF.parent)).map((pF => {
          const HF = !0 === jF(pF) ? FF.filter((FF => FF.parent === pF.key)) : [];
          return {
            rule: pF,
            children: HF
          }
        }));
        return {
          group: HF,
          title: oF,
          items: vF
        }
      }))
    }

    function qj(FF) {
      return FF.flatMap((FF => {
        let {
          items: jF
        } = FF;
        return jF.flatMap((FF => {
          let {
            rule: jF,
            children: pF
          } = FF;
          return [jF, ...pF]
        }))
      }))
    }

    function gj(FF) {
      let {
        manage: jF,
        rowsShown: pF
      } = FF;
      const {
        t: vF
      } = (0, iF.C)(), WF = (0, RF.h)("hiddenPlayerNames"), {
        rules: tF
      } = jF.state, KF = CF(), zF = FF => {
        const jF = KF.get(FF.key);
        return void 0 === jF ? FF.value : jF
      }, qF = Cj(tF, zF), [gF] = (0, HF.useState)((() => qj(qF).map((FF => FF.key)))), lF = pF === 1 / 0 ? null : new Set(gF.slice(0, pF)), sF = FF => null === lF || lF.has(FF.key), {
        hold: yF
      } = KF, JF = (0, HF.useCallback)(((FF, pF) => {
        (0, oF.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: FF.key
        });
        const HF = jF.send({
          type: "setRule",
          key: FF.key,
          value: pF
        }, `rule:${FF.key}`);
        return yF(FF.key, pF, HF), HF
      }), [jF, yF]), DF = (0, HF.useCallback)(((FF, pF, HF) => {
        (0, oF.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: FF.key
        }), jF.send({
          type: "ruleAction",
          key: FF.key,
          ...void 0 === pF ? {} : {
            arg: pF
          },
          ...void 0 === HF ? {} : {
            op: HF
          }
        }, `rule:${FF.key}`, void 0 === HF ? vF("lobbyManage:setJustNow") : void 0)
      }), [jF, vF]), hF = FF => {
        const pF = `rule:${FF.key}`;
        return (0, LF.jsx)(tj, {
          rule: FF,
          value: zF(FF),
          status: jF.statusOf(pF),
          pending: jF.isPending(pF),
          hiddenNames: WF,
          mI: JF,
          onAction: DF
        }, FF.key)
      };
      return (0, LF.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: qF.map((FF => {
          let {
            group: jF,
            title: pF,
            items: oF
          } = FF;
          const WF = oF.filter((FF => {
            let {
              rule: jF
            } = FF;
            return sF(jF)
          }));
          return 0 === WF.length ? null : (0, LF.jsxs)(HF.Fragment, {
            children: [(0, LF.jsx)(ZF.b, {
              label: vF(pF)
            }), WF.map((FF => {
              let {
                rule: jF,
                children: pF
              } = FF;
              return 0 === pF.length ? hF(jF) : (0, LF.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [hF(jF), pF.filter(sF).map(hF)]
              }, jF.key)
            }))]
          }, jF)
        }))
      })
    }
    const ij = {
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
      lj = 5,
      sj = (0, HF.memo)((function(FF) {
        let {
          page: jF,
          manage: pF,
          leaderboard: oF,
          focusRequest: vF,
          onFocused: WF,
          ruleRowsShown: tF
        } = FF;
        return "leaderboard" === jF ? (0, LF.jsx)(HF.Suspense, {
          fallback: (0, LF.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, LF.jsx)(sF.b, {})
          }),
          children: oF
        }) : "joining" === jF ? (0, LF.jsx)(Fj, {
          manage: pF
        }) : "rules" === jF ? (0, LF.jsx)(gj, {
          manage: pF,
          rowsShown: tF
        }) : (0, LF.jsx)(nF, {
          manage: pF,
          focusRequest: vF,
          onFocused: WF
        })
      }));

    function Zj(FF) {
      let {
        page: jF
      } = FF;
      const {
        t: pF
      } = (0, iF.C)(), HF = ij[jF];
      return (0, LF.jsxs)(LF.Fragment, {
        children: [(0, LF.jsx)(lF.e, {
          name: HF.icon
        }), " ", (0, LF.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: pF(HF.title)
        })]
      })
    }

    function yj(FF) {
      var jF;
      const {
        t: pF
      } = (0, iF.C)(), {
        pages: vF,
        landing: WF
      } = FF, KF = (0, HF.useRef)(null), zF = (0, HF.useRef)(null), CF = (0, HF.useRef)(null), qF = (0, HF.useRef)(new Map), [lF, sF] = (0, HF.useState)(null), RF = (0, HF.useRef)(lF), DF = (0, HF.useRef)(0), [hF, bF] = (0, HF.useState)(vF[0]), OF = null !== lF && void 0 !== lF ? lF : vF.includes(hF) ? hF : vF[0], [YF] = (0, HF.useState)(null !== (jF = null === WF || void 0 === WF ? void 0 : WF.page) && void 0 !== jF ? jF : null), XF = null !== YF && vF.includes(YF) ? [YF, ...vF.filter((FF => FF !== YF))] : vF, [QF] = (0, HF.useState)((() => {
        const jF = qj(Cj(FF.manage.state.rules, (FF => FF.value)));
        return Math.max(1, Math.ceil(jF.length / lj))
      })), mF = XF.flatMap((FF => "rules" === FF ? Array(QF).fill(FF) : [FF])), IF = function(FF, jF) {
        const [pF, oF] = (0, HF.useState)(FF), vF = pF >= jF;
        return vF && pF !== 1 / 0 && oF(1 / 0), (0, HF.useLayoutEffect)((() => {
          if (vF) return;
          let FF = !0;
          return (0, JF.d)().then((() => {
            FF && oF((FF => FF + 1))
          })), () => {
            FF = !1
          }
        }), [pF, vF]), vF ? 1 / 0 : pF
      }(1, mF.length), MF = mF.slice(0, IF), TF = new Set(MF), xF = IF < mF.length, fF = xF ? MF.filter((FF => "rules" === FF)).length * lj : 1 / 0, aF = (0, HF.useRef)(FF.focusRequest);
      aF.current = FF.focusRequest;
      const VF = FF => {
          RF.current = FF, sF(FF)
        },
        EF = () => {
          var FF, jF;
          KF.current.style.scrollPaddingTop = `${null!==(FF=null===(jF=CF.current)||void 0===jF?void 0:jF.offsetHeight)&&void 0!==FF?FF:0}px`
        },
        dF = FF => {
          const jF = KF.current,
            pF = qF.current.get(FF);
          if (void 0 === pF) return;
          const HF = document.activeElement,
            oF = aF.current,
            vF = null === oF ? null : pF.querySelector(`[data-lobby-manage-row="${CSS.escape(oF.name)}"]`);
          EF(), HF instanceof HTMLElement && null !== vF && void 0 !== vF && vF.contains(HF) ? HF.scrollIntoView({
            block: "center"
          }) : null === pF.previousElementSibling ? jF.scrollTop = 0 : pF.scrollIntoView({
            block: "start"
          }), DF.current = jF.scrollTop
        },
        nF = FF => {
          (0, oF.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: FF
          }), VF(FF), dF(FF)
        },
        BF = () => {
          var FF, jF;
          const pF = KF.current,
            HF = pF.getBoundingClientRect().top + (null !== (FF = null === (jF = CF.current) || void 0 === jF ? void 0 : jF.offsetHeight) && void 0 !== FF ? FF : 0),
            oF = vF.map((FF => {
              var jF, pF;
              return (null !== (jF = null === (pF = qF.current.get(FF)) || void 0 === pF ? void 0 : pF.getBoundingClientRect().top) && void 0 !== jF ? jF : 1 / 0) - HF
            })),
            WF = !xF && pF.scrollTop + pF.clientHeight >= pF.scrollHeight - 1;
          bF(vF[(0, tF.i)(oF, WF)])
        },
        AF = () => {
          null !== RF.current && (VF(null), BF())
        };
      (0, HF.useLayoutEffect)((() => {
        null !== WF && vF.includes(WF.page) && nF(WF.page)
      }), [null === WF || void 0 === WF ? void 0 : WF.seq]), (0, HF.useLayoutEffect)((() => {
        null === RF.current || vF.includes(RF.current) || AF()
      }));
      const {
        onFocused: UF
      } = FF, eF = (0, HF.useCallback)((FF => {
        null !== RF.current && dF(RF.current), UF(FF)
      }), [UF]);
      (0, HF.useLayoutEffect)((() => {
        const FF = RF.current;
        null !== FF && (!xF || vF.indexOf(mF[IF - 1]) < vF.indexOf(FF)) && dF(FF)
      }), [IF]), (0, HF.useEffect)((() => {
        const FF = new ResizeObserver((() => {
          null !== RF.current ? dF(RF.current) : EF()
        }));
        return FF.observe(KF.current), FF.observe(zF.current), () => {
          FF.disconnect()
        }
      }), []), (0, HF.useLayoutEffect)((() => {
        const FF = CF.current,
          jF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".SegmentedToggleOptionSelected");
        jF && (FF.scrollLeft = Math.min(jF.offsetLeft, Math.max(FF.scrollLeft, jF.offsetLeft + jF.offsetWidth - FF.clientWidth)))
      }), [OF]);
      return (0, LF.jsxs)("div", {
        ref: KF,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === RF.current ? BF() : Math.abs(KF.current.scrollTop - DF.current) > 1 && AF()
        },
        onClick: FF => {
          var jF;
          null !== (jF = CF.current) && void 0 !== jF && jF.contains(FF.target) || AF()
        },
        onFocus: FF => {
          var jF;
          const pF = null === RF.current ? null : qF.current.get(RF.current);
          !pF || pF.contains(FF.target) || null !== (jF = CF.current) && void 0 !== jF && jF.contains(FF.target) || AF()
        },
        children: [vF.length > 1 && (0, LF.jsx)("div", {
          ref: CF,
          className: "LobbyManageChips",
          children: (0, LF.jsx)(yF.c, {
            options: vF.map((FF => ({
              value: FF,
              label: (0, LF.jsx)(Zj, {
                page: FF
              }),
              ariaLabel: pF(ij[FF].title)
            }))),
            value: OF,
            padTabs: "2",
            ariaLabel: pF("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: nF
          })
        }), (0, LF.jsx)("div", {
          ref: zF,
          className: gF()("LobbyManageInner", {
            Staging: xF
          }),
          children: vF.filter((FF => TF.has(FF))).map((jF => {
            const pF = jF === lF;
            return (0, LF.jsxs)("section", {
              ref: FF => {
                FF ? qF.current.set(jF, FF) : qF.current.delete(jF)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": pF || void 0,
              children: [vF.length > 1 && (0, LF.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": pF || void 0,
                "data-pad-unavailable": pF || void 0,
                children: (0, LF.jsx)(ZF.b, {
                  label: (0, LF.jsx)(Zj, {
                    page: jF
                  })
                })
              }), (0, LF.jsx)(sj, {
                page: jF,
                manage: FF.manage,
                leaderboard: FF.leaderboard,
                focusRequest: FF.focusRequest,
                onFocused: eF,
                ruleRowsShown: "rules" === jF ? fF : 1 / 0
              })]
            }, jF)
          }))
        })]
      })
    }

    function Jj(FF) {
      return void 0 === (null === FF || void 0 === FF ? void 0 : FF.page) ? null : {
        page: FF.page,
        seq: FF.seq
      }
    }

    function Rj(FF) {
      let {
        leaderboard: jF
      } = FF;
      const pF = function() {
          const FF = (0, KF.h)("lobbyManage"),
            [jF, pF] = (0, HF.useReducer)((FF => FF + 1), 0),
            [oF] = (0, HF.useState)((() => new zF.b(pF)));
          return (0, HF.useEffect)((() => {
            const FF = oF.nextDeadline();
            if (null === FF) return;
            const jF = setTimeout((() => {
              oF.expire(Date.now()), pF()
            }), Math.max(0, FF - Date.now()));
            return () => {
              clearTimeout(jF)
            }
          })), (0, HF.useMemo)((() => null === FF ? null : {
            state: FF,
            send: (FF, jF, HF) => {
              const vF = oF.send(FF, jF, null !== HF && void 0 !== HF ? HF : null);
              return pF(), vF
            },
            statusOf: FF => oF.statusOf(FF, Date.now()),
            showStatus: (FF, jF) => {
              oF.show(FF, jF)
            },
            isPending: FF => oF.isPending(FF)
          }), [FF, jF, oF])
        }(),
        CF = (0, tF.k)((0, vF.d)()),
        qF = (0, WF.i)(),
        [gF, iF] = (0, HF.useState)((() => Jj(qF))),
        [lF, sF] = (0, HF.useState)(null);
      return (0, HF.useEffect)((() => {
        null === qF && (0, oF.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, HF.useEffect)((() => {
        null !== qF && (iF((FF => (null === FF || void 0 === FF ? void 0 : FF.seq) === qF.seq ? FF : Jj(qF))), void 0 !== qF.focusName && "players" === qF.page ? sF({
          name: qF.focusName,
          seq: qF.seq
        }) : (0, WF.h)(qF.seq))
      }), [null === qF || void 0 === qF ? void 0 : qF.seq]), null === pF ? null : (0, LF.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, LF.jsx)(yj, {
          pages: (0, tF.e)(pF.state, CF),
          manage: pF,
          leaderboard: jF,
          focusRequest: lF,
          onFocused: WF.h,
          landing: gF
        })
      })
    }
  },
  38943: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF,
      d: () => KF
    });
    var HF = pF(1692),
      oF = pF(2247),
      vF = pF(2223);
    const WF = 1e4;
    let tF = 0;

    function KF(FF) {
      const jF = ++tF;
      return new Promise((pF => {
        const tF = jF => {
            KF(), clearTimeout(zF), !1 === (null === jF || void 0 === jF ? void 0 : jF.ok) && (0, HF.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: FF.type
            }), pF(jF)
          },
          KF = oF.c.subscribe("lobbyManage", (FF => {
            const pF = function(FF, jF) {
              var pF;
              return null !== (pF = null === FF || void 0 === FF ? void 0 : FF.results.find((FF => FF.requestId === jF))) && void 0 !== pF ? pF : null
            }(FF, jF);
            null !== pF && tF(pF)
          })),
          zF = setTimeout((() => {
            tF(null)
          }), WF);
        vF.gameBridge.send("lobbyManage", {
          ...FF,
          requestId: jF
        })
      }))
    }
    const zF = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class CF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF;
        this.onChange = FF, this.sendAction = jF, this.pending = new Map, this.statuses = new Map
      }
      send(FF, jF, pF) {
        var HF;
        return this.statuses.delete(jF), this.pending.set(jF, (null !== (HF = this.pending.get(jF)) && void 0 !== HF ? HF : 0) + 1), this.sendAction(FF).then((FF => {
          var HF;
          const oF = null !== FF && void 0 !== FF ? FF : {
              requestId: -1,
              ok: !1,
              message: zF
            },
            vF = (null !== (HF = this.pending.get(jF)) && void 0 !== HF ? HF : 1) - 1;
          vF > 0 ? this.pending.set(jF, vF) : this.pending.delete(jF);
          const WF = !oF.ok || oF.message.length > 0 ? oF.message : null === pF ? null : [pF];
          return null !== WF && this.statuses.set(jF, {
            ok: oF.ok,
            text: WF,
            until: Date.now() + 4e3
          }), this.onChange(), oF
        }))
      }
      show(FF, jF) {
        this.statuses.set(FF, {
          ...jF,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(FF) {
        for (const [jF, pF] of this.statuses) pF.until <= FF && this.statuses.delete(jF)
      }
      nextDeadline() {
        let FF = null;
        for (const pF of this.statuses.values()) {
          var jF;
          FF = Math.min(null !== (jF = FF) && void 0 !== jF ? jF : 1 / 0, pF.until)
        }
        return FF
      }
      statusOf(FF, jF) {
        const pF = this.statuses.get(FF);
        return !pF || pF.until <= jF ? null : {
          ok: pF.ok,
          text: pF.text
        }
      }
      isPending(FF) {
        return this.pending.has(FF)
      }
    }
  },
  38951: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      i: () => qF,
      k: () => CF,
      o: () => zF,
      q: () => WF,
      u: () => HF,
      v: () => vF
    });
    const HF = 2;

    function oF(FF, jF, pF) {
      const HF = FF.filter((FF => FF.name !== jF)),
        oF = HF.filter((FF => "none" === FF.role)).sort(((FF, jF) => jF.at - FF.at)),
        vF = HF.filter((FF => "none" !== FF.role)).sort(((FF, jF) => pF.indexOf(FF.role) - pF.indexOf(jF.role) || jF.at - FF.at));
      return [...FF.some((FF => FF.name === jF)) && null !== jF ? [jF] : [], ...[...oF, ...vF].map((FF => FF.name))]
    }

    function vF(FF, jF) {
      const pF = FF.banned.map((FF => FF.name)),
        HF = new Set(pF);
      return {
        here: oF(FF.here, jF, FF.roles.map((FF => FF.role))),
        away: FF.away.filter((FF => !HF.has(FF.name))).map((FF => FF.name)),
        banned: pF
      }
    }

    function WF(FF, jF, pF) {
      const HF = new Set([...FF.here, ...FF.away, ...FF.banned]),
        oF = vF(jF, pF),
        WF = jF => {
          const pF = oF[jF].filter((FF => !HF.has(FF)));
          for (const FF of pF) HF.add(FF);
          return [...FF[jF], ...pF]
        };
      return {
        here: WF("here"),
        away: WF("away"),
        banned: WF("banned")
      }
    }

    function tF(FF, jF) {
      const pF = FF.here.find((FF => FF.name === jF));
      if (pF) return {
        section: "here",
        player: pF
      };
      const HF = FF.banned.find((FF => FF.name === jF));
      if (HF) return {
        section: "banned",
        bannedAt: HF.at
      };
      const oF = FF.away.find((FF => FF.name === jF));
      return oF ? {
        section: "away",
        player: oF
      } : {
        section: "gone"
      }
    }
    const KF = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function zF(FF) {
      const jF = FF.can.roles.filter((jF => "none" !== jF || "none" !== FF.role));
      return jF.some((jF => jF !== FF.role)) ? jF : []
    }

    function CF(FF, jF) {
      if ("banned" === FF.section) return {
        ...KF,
        unban: !0
      };
      if ("gone" === FF.section) return KF;
      const {
        player: pF
      } = FF, HF = "here" === FF.section, oF = zF(pF), vF = HF && jF && null !== pF.gamemode && pF.can.gamemode;
      return {
        gamemode: vF,
        roles: oF,
        fixedRole: 0 !== oF.length || "none" === pF.role && !vF ? null : pF.role,
        kick: HF && pF.can.kick,
        ban: pF.can.ban,
        unban: !1
      }
    }

    function qF(FF, jF) {
      return FF.here.filter((FF => FF.name !== jF && "none" === FF.role && FF.can.kick)).length
    }
  },
  39089: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => qF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(1920),
      tF = pF(1665),
      KF = pF(1545),
      zF = pF(1550),
      CF = pF(1429);

    function qF(FF) {
      let {
        label: jF,
        icon: pF,
        placeholder: oF,
        onSubmit: qF
      } = FF;
      const gF = (0, HF.useRef)(null),
        [iF, lF] = (0, HF.useState)(""),
        [sF, ZF] = (0, HF.useState)("Enter"),
        [yF, JF] = (0, HF.useState)(null);
      (0, HF.useEffect)((() => {
        if ("Success" !== sF && "Error" !== sF) return;
        const FF = setTimeout((() => {
          "Success" === sF && gF.current && (gF.current.value = "", lF("")), ZF("Enter")
        }), "Success" === sF ? 1e3 : 4e3);
        return () => {
          clearTimeout(FF)
        }
      }), [sF]);
      const RF = () => {
        const FF = iF.trim();
        "" !== FF && "Enter" === sF && (ZF("Loading"), qF(FF).then((FF => {
          gF.current && ("error" in FF ? null === FF.error ? ZF("Enter") : (JF(FF.error), ZF("Error")) : ZF("Success"))
        })))
      };
      return (0, CF.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: FF => {
          FF.target === gF.current && "Escape" !== FF.key && FF.stopPropagation()
        },
        children: [(0, CF.jsxs)("div", {
          className: vF()("AddFriendBodyOverlay", `AddFriendBodyOverlay${sF}`),
          children: ["Loading" === sF && (0, CF.jsx)(KF.b, {}), "Success" === sF && (0, CF.jsx)(zF.e, {
            name: "check"
          }), "Error" === sF && yF]
        }), (0, CF.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, CF.jsx)(WF.e, {
            className: "PlayerSearchInput",
            domRef: gF,
            maxLength: 32,
            placeholderText: oF,
            ariaLabel: oF,
            stopPropagation: !1,
            onValueChange: FF => {
              lF(FF)
            },
            onEnter: RF
          }), (0, CF.jsxs)(tF.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== sF || "" === iF.trim(),
            onClick: RF,
            children: [(0, CF.jsx)(zF.e, {
              name: pF
            }), " ", jF]
          })]
        })]
      })
    }
  },
  39072: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => qF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(1314),
      tF = pF(1550),
      KF = pF(1429);
    const zF = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      CF = ["unlisted", "public", "whitelist", "private"];

    function qF(FF) {
      let {
        visibility: jF,
        onPick: pF
      } = FF;
      const {
        t: oF
      } = (0, WF.C)(), qF = (0, HF.useRef)([]);
      return (0, KF.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": oF("worldSocial:whoCanJoin"),
        children: CF.map(((FF, HF) => {
          const WF = FF === jF;
          return (0, KF.jsxs)("button", {
            ref: FF => {
              qF.current[HF] = FF
            },
            type: "button",
            className: vF()("WorldSocialTile", {
              WorldSocialTileSelected: WF
            }),
            "aria-pressed": WF,
            tabIndex: WF ? 0 : -1,
            onKeyDown: FF => {
              ((FF, jF) => {
                const pF = "ArrowRight" === FF.key || "ArrowDown" === FF.key ? 1 : "ArrowLeft" === FF.key || "ArrowUp" === FF.key ? -1 : 0;
                var HF;
                0 !== pF && (FF.preventDefault(), null === (HF = qF.current[(jF + pF + CF.length) % CF.length]) || void 0 === HF || HF.focus())
              })(FF, HF)
            },
            onClick: () => {
              pF(FF)
            },
            children: [(0, KF.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, KF.jsx)(tF.e, {
                name: zF[FF]
              })
            }), (0, KF.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, KF.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: oF(`worldSocial:${FF}`)
              }), (0, KF.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: oF(`worldSocial:${FF}Description`)
              })]
            })]
          }, FF)
        }))
      })
    }
  },
  39087: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF
    });
    var HF = pF(1314),
      oF = pF(3900),
      vF = pF(5463),
      WF = pF(1429);

    function tF(FF) {
      let {
        Mq: jF,
        children: pF,
        ...tF
      } = FF;
      const {
        t: KF
      } = (0, HF.C)();
      return (0, WF.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          jF.onChange(!jF.on)
        },
        children: (0, WF.jsx)(oF.d, {
          ...tF,
          opensProfileCard: !1,
          children: (0, WF.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: FF => {
              FF.stopPropagation()
            },
            children: [pF, (0, WF.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, WF.jsx)(vF.e, {
                checked: jF.on,
                disabled: !1,
                ariaLabel: KF("worldSocial:letJoin", {
                  playerName: tF.playerSocialPreview.name
                }),
                onChange: FF => {
                  jF.onChange(FF.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  39063: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => lF
    });
    var HF = pF(51),
      oF = pF(1314),
      vF = pF(2150),
      WF = pF(84),
      tF = pF(20),
      KF = pF(1692),
      zF = pF(3941),
      CF = pF(35932),
      qF = pF(1665),
      gF = pF(1550),
      iF = pF(1429);

    function lF(FF) {
      let {
        worldCode: jF,
        message: pF
      } = FF;
      const {
        t: lF
      } = (0, oF.C)(), {
        isTouchScreen: sF
      } = (0, tF.p)(["isTouchScreen"]), ZF = WF.featureFlags.canUseInviteLinks, yF = (0, CF.k)(ZF && null === pF), [JF, RF] = (0, zF.h)(), DF = (0, HF.useRef)(null);
      if (null !== pF) return (0, iF.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, iF.jsx)(gF.e, {
          name: "lock"
        }), (0, iF.jsx)("span", {
          children: pF
        })]
      });
      const hF = ZF ? yF : jF,
        bF = sF && ZF && (0, zF.b)();
      return (0, iF.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!ZF && (0, iF.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: lF("worldSocial:worldCode")
        }), (0, iF.jsx)("input", {
          ref: DF,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== hF && void 0 !== hF ? hF : "",
          "aria-label": lF(ZF ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: FF => {
            FF.currentTarget.select()
          }
        }), (0, iF.jsxs)(qF.f, {
          className: "WorldSocialCopy",
          disabled: null === hF,
          onClick: () => {
            null !== hF && (0, zF.f)(hF, {
              useShareSheet: bF,
              onOutcome: FF => {
                if ((0, KF.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== FF || ZF ? FF : "code"
                  }), "copied" === FF) RF();
                else if ("failed" === FF) {
                  var jF;
                  null === (jF = DF.current) || void 0 === jF || jF.focus(), vF.k.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, iF.jsx)(gF.e, {
            name: JF ? "check" : bF ? "up-from-bracket" : "copy"
          }), " ", lF(JF ? "general:copied" : bF ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  39078: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => iF,
      f: () => gF,
      i: () => qF
    });
    var HF = pF(632),
      oF = pF(1314),
      vF = pF(1871),
      WF = pF(3900),
      tF = pF(3850),
      KF = pF(1665),
      zF = pF(39087),
      CF = pF(1429);

    function qF(FF, jF) {
      var pF;
      return {
        isError: !1,
        name: FF,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== jF && void 0 !== jF ? jF : {},
        nameColour: null !== (pF = null === jF || void 0 === jF ? void 0 : jF.nameColour) && void 0 !== pF ? pF : HF.d,
        location: {
          status: "offline"
        }
      }
    }

    function gF(FF) {
      let {
        player: jF,
        isFriend: pF = !1,
        status: HF,
        showLocation: KF = void 0 === HF,
        Mq: qF,
        onSendFriendRequest: gF,
        actions: iF,
        zIndex: lF
      } = FF;
      const {
        t: sF
      } = (0, oF.C)();
      let ZF = HF;
      null !== qF && void 0 !== qF && qF.on && (ZF = (0, CF.jsxs)(CF.Fragment, {
        children: [null !== HF && void 0 !== HF ? HF : (0, CF.jsx)(tF.c, {
          socialPreview: jF
        }), (0, CF.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", sF("worldSocial:canJoin")]
        })]
      }));
      const yF = {
        playerSocialPreview: jF,
        isFriend: pF,
        hideFriendBadge: !0,
        onFriendRemoved: pF ? FF => {
          vF.b.removeFriendFromState(FF)
        } : void 0,
        status: ZF,
        showLocation: KF,
        onSendFriendRequest: gF,
        zIndex: lF
      };
      return qF ? (0, CF.jsx)(zF.e, {
        ...yF,
        Mq: qF,
        children: iF
      }) : (0, CF.jsx)(WF.d, {
        ...yF,
        opensProfileCard: !1,
        children: iF || void 0
      })
    }

    function iF(FF) {
      let {
        row: jF,
        Mq: pF,
        canInvite: HF,
        invited: vF,
        onInvite: WF,
        zIndex: tF
      } = FF;
      const {
        t: zF
      } = (0, oF.C)(), qF = "online" === jF.place ? KF.f : KF.g;
      return (0, CF.jsx)(gF, {
        player: jF.friend,
        isFriend: !0,
        status: "here" === jF.place ? zF("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Mq: pF,
        zIndex: tF,
        actions: HF && (0, CF.jsx)(qF, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: vF,
          onClick: WF,
          ariaLabel: `${zF("worldSocial:invite")} ${jF.friend.name}`,
          children: zF(vF ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  39056: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => KF,
      e: () => WF,
      f: () => zF
    });
    var HF = pF(51),
      oF = pF(5744),
      vF = pF(2150);

    function WF(FF) {
      const jF = {
        lobbyName: FF,
        answer: null,
        response: oF.c.getSocialSettings(FF)
      };
      return jF.response.then((FF => {
        jF.answer = FF
      })), jF
    }
    const tF = new Map;

    function KF(FF) {
      tF.set(FF.lobbyName, FF)
    }

    function zF(FF) {
      const [jF] = (0, HF.useState)((() => function(FF) {
        var jF;
        const pF = null !== (jF = tF.get(FF)) && void 0 !== jF ? jF : null;
        return null !== pF && void 0 !== pF && pF.answer && "error" in pF.answer ? null : pF
      }(FF))), [pF, WF] = (0, HF.useState)((() => null !== jF && void 0 !== jF && jF.answer && "settings" in jF.answer ? jF.answer.settings : null)), [KF, zF] = (0, HF.useState)(!0), [CF, qF] = (0, HF.useState)(null !== pF), gF = (0, HF.useRef)(pF);
      gF.current = pF;
      const iF = (0, HF.useRef)(0),
        lF = (0, HF.useRef)(0),
        sF = (0, HF.useRef)(!1),
        ZF = (0, HF.useRef)(!0),
        yF = (0, HF.useCallback)((async jF => {
          const pF = ++iF.current,
            HF = await (null !== jF && void 0 !== jF ? jF : oF.c.getSocialSettings(FF));
          ZF.current && pF === iF.current && (qF(!0), zF(!1), "error" in HF || WF(HF.settings))
        }), [FF]),
        JF = (0, HF.useCallback)((() => {
          zF(!0), yF()
        }), [yF]),
        RF = (0, HF.useCallback)((() => {
          lF.current > 0 ? sF.current = !0 : yF()
        }), [yF]);
      (0, HF.useEffect)((() => (ZF.current = !0, tF.delete(FF), zF(!0), yF(null === jF || void 0 === jF ? void 0 : jF.response), () => {
        ZF.current = !1
      })), [yF, FF, jF]);
      const DF = FF => {
        iF.current++, zF(!1), gF.current = FF, WF(FF)
      };
      return {
        settings: pF,
        loading: KF,
        answered: CF,
        retry: JF,
        refresh: RF,
        change: async function(jF, pF) {
          let {
            quiet: HF = !1,
            onAnswer: WF
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const tF = gF.current;
          if (null === tF) return !1;
          DF(pF(tF)), lF.current > 0 && (sF.current = !0), lF.current++;
          const KF = await oF.c.setSocialSettings(FF, jF);
          lF.current--;
          const zF = !("error" in KF);
          if (!ZF.current) return zF;
          if (null === WF || void 0 === WF || WF(KF), HF);
          else if ("error" in KF) vF.k.showMessage({
            translationKey: KF.error
          });
          else
            for (const FF of KF.notFound) vF.k.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: FF
              }
            });
          if (lF.current > 0) return zF;
          const CF = sF.current;
          return sF.current = !1, !CF && "settings" in KF ? DF(KF.settings) : (CF || DF(tF), yF()), zF
        }
      }
    }
  },
  39094: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      h: () => vF
    });
    var HF = pF(147);
    const oF = new Map;

    function vF(FF, jF) {
      var pF;
      const HF = null !== (pF = oF.get(FF)) && void 0 !== pF ? pF : new Map;
      HF.set(jF, Date.now()), oF.set(FF, HF)
    }

    function WF(FF) {
      const jF = oF.get(FF);
      if (!jF) return [];
      const pF = Date.now();
      for (const [oF, vF] of jF) pF - vF >= HF.o && jF.delete(oF);
      return [...jF.keys()]
    }
  },
  39060: (FF, jF, pF) => {
    function HF(FF, jF) {
      const pF = jF.toLowerCase();
      for (const HF of FF)
        if (HF.toLowerCase() === pF) return !0;
      return !1
    }

    function oF(FF, jF, pF) {
      const oF = [],
        vF = [],
        WF = [];
      for (const tF of FF) !tF.isError && tF.name && ("inGame" === tF.location.status && tF.location.inLobbyName === jF || HF(pF, tF.name) ? vF.push({
        friend: tF,
        place: "here"
      }) : "offline" === tF.location.status ? WF.push({
        friend: tF,
        place: "offline"
      }) : oF.push({
        friend: tF,
        place: "online"
      }));
      return [...oF, ...vF, ...WF]
    }

    function vF(FF, jF, pF) {
      const oF = [],
        vF = FF.flatMap((FF => "here" === FF.place ? [FF.friend.name] : []));
      for (const WF of [...vF, ...jF]) HF(oF, WF) || HF(pF, WF) || oF.push(WF);
      return oF
    }

    function WF(FF, jF) {
      return null === FF || void 0 === FF || !FF.canManage || HF(FF.whitelist, jF) ? "none" : "whitelist" === FF.visibility ? "required" : "quiet"
    }

    function tF(FF) {
      if (null === FF) return !0;
      const {
        visibility: jF
      } = FF;
      return "public" === jF || "unlisted" === jF || "whitelist" === jF && FF.canManage
    }

    function KF(FF, jF, pF) {
      if (pF) {
        const pF = jF.filter((jF => !HF(FF.whitelist, jF)));
        return {
          ...FF,
          whitelist: [...FF.whitelist, ...pF]
        }
      }
      return {
        ...FF,
        whitelist: FF.whitelist.filter((FF => !HF(jF, FF)))
      }
    }

    function zF(FF, jF) {
      const pF = [];
      for (let HF = 0; HF < FF.length; HF += jF) pF.push(FF.slice(HF, HF + jF));
      return pF
    }
    pF.d(jF, {
      d: () => tF,
      g: () => vF,
      i: () => oF,
      k: () => HF,
      o: () => zF,
      q: () => WF,
      s: () => KF
    })
  },
  39342: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF
    });
    var HF = pF(51),
      oF = pF(3549);

    function vF() {
      const FF = (0, oF.h)("lobbyLeaderboardInfo");
      return (0, HF.useMemo)((() => function(FF) {
        if (null === FF) return null;
        const jF = Object.entries(FF),
          pF = jF.filter((FF => {
            let [, jF] = FF;
            return void 0 !== jF
          }));
        if (pF.length === jF.length) return FF;
        const HF = Object.fromEntries(pF),
          oF = Object.keys(FF).filter((FF => !Object.hasOwn(HF, FF)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${oF.join(", ")}`), HF
      }(FF)), [FF])
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);