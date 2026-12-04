export const id = 283;
export const ids = [283];
export const modules = {
  44441: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      LobbyManageView: () => Vc
    });
    var KF = IF(83),
      sF = IF(1745),
      AF = IF(39989),
      uF = IF(3778),
      iF = IF(3785),
      bF = IF(3761),
      oF = IF(39587);

    function rF() {
      const [FF, cF] = (0, KF.useState)(new Map);
      return {
        get: cF => FF.get(cF),
        hold: (0, KF.useCallback)(((FF, IF, KF) => {
          cF((cF => new Map(cF).set(FF, IF))), KF.then((() => {
            cF((cF => {
              const IF = new Map(cF);
              return IF.delete(FF), IF
            }))
          }))
        }), [])
      }
    }
    var GF = IF(1294),
      kF = IF.n(GF),
      QF = IF(1393),
      YF = IF(1625),
      zF = IF(1722),
      BF = IF(4130),
      JF = IF(4794),
      SF = IF(5212);
    var VF = IF(2361),
      tF = IF(1714),
      RF = IF(39594),
      pF = IF(4121),
      fF = IF(4235),
      MF = IF(39774),
      eF = IF(4942),
      DF = IF(450);

    function LF(FF, cF, IF) {
      return cF.map((cF => {
        if ("string" === typeof cF) return cF;
        const KF = "str" in cF ? cF.str : cF;
        return "string" === typeof KF ? KF : "entityName" in KF ? KF.entityName : "translationKey" in KF ? FF(KF.translationKey, (0, QF.q)(KF.params, IF)) : ""
      })).join("")
    }

    function CF(FF, cF, IF, KF, sF) {
      return sF - KF < 6e4 ? FF(`${IF}JustNow`) : FF(IF, {
        time: (0, DF.pb)((0, QF.n)(cF, IF), KF, sF)
      })
    }
    var xF = IF(2249),
      aF = IF(1955),
      qF = IF(1490);

    function PF(FF) {
      let {
        status: cF
      } = FF;
      return (0, qF.jsx)("span", {
        className: kF()("LobbyManageStatus", {
          LobbyManageStatusRefused: !cF.ok
        }),
        children: (0, qF.jsx)(xF.d, {
          text: cF.text
        })
      })
    }

    function TF(FF) {
      let {
        names: cF,
        cap: IF,
        filterFrom: sF,
        moreLabel: AF,
        reveal: uF = null,
        renderRow: iF
      } = FF;
      const {
        t: bF
      } = (0, QF.F)(), [oF, rF] = (0, KF.useState)(!1), [GF, kF] = (0, KF.useState)(""), zF = oF || null !== uF && cF.indexOf(uF) >= IF, JF = (zF || cF.length <= IF) && null !== sF && cF.length > sF, SF = GF.trim().toLowerCase();
      let VF = zF ? cF : cF.slice(0, IF);
      return JF && "" !== SF && (VF = VF.filter((FF => FF.toLowerCase().includes(SF)))), (0, qF.jsxs)(qF.Fragment, {
        children: [JF && (0, qF.jsx)(aF.b, {
          className: "LobbyManageFilter",
          placeholderText: bF("lobbyManage:findName"),
          ariaLabel: bF("lobbyManage:findName"),
          onValueChange: FF => {
            kF(FF)
          }
        }), VF.length > 0 && (0, qF.jsx)("div", {
          className: "PlayerRows",
          children: VF.map(((FF, cF) => iF(FF, VF.length - cF)))
        }), !zF && cF.length > IF && (0, qF.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, qF.jsx)(BF.c, {
            label: (0, qF.jsxs)(qF.Fragment, {
              children: [AF, " ", (0, qF.jsx)(YF.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              rF(!0)
            }
          })
        })]
      })
    }

    function dF(FF) {
      let {
        value: cF,
        placeholder: IF,
        ariaLabel: sF,
        maxLength: AF,
        wide: uF = !1,
        onSave: iF
      } = FF;
      const bF = (0, KF.useRef)(null),
        [oF, rF] = (0, KF.useState)(0),
        GF = (0, KF.useRef)(!0),
        QF = (0, KF.useRef)(null),
        YF = (0, KF.useRef)({
          value: cF,
          onSave: iF
        });
      YF.current = {
        value: cF,
        onSave: iF
      };
      const zF = () => {
        const FF = QF.current;
        QF.current = null, null !== FF && FF !== YF.current.value && YF.current.onSave(FF).then((() => {
          GF.current && rF((FF => FF + 1))
        }))
      };
      return (0, KF.useEffect)((() => {
        null === QF.current && bF.current && (bF.current.value = cF)
      }), [cF, oF]), (0, KF.useEffect)((() => () => {
        GF.current = !1, zF()
      }), []), (0, qF.jsx)("div", {
        className: kF()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: uF
        }),
        onBlur: zF,
        children: (0, qF.jsx)(aF.b, {
          domRef: bF,
          defaultValue: cF,
          placeholderText: IF,
          ariaLabel: sF,
          maxLength: AF,
          onValueChange: FF => {
            QF.current = FF
          },
          onEnter: zF
        })
      })
    }
    const XF = ["mod", "coOwner"],
      yF = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function lF(FF) {
      var cF, IF, AF;
      let {
        name: uF,
        place: iF,
        openedIn: bF,
        isYou: oF,
        manage: GF,
        hiddenNames: kF,
        zIndex: zF
      } = FF;
      const {
        t: BF,
        selectedLanguage: JF
      } = (0, QF.F)(), [SF, VF] = (0, KF.useState)(null), {
        state: DF
      } = GF, xF = `player:${uF}`, aF = (0, RF.j)(iF, null !== DF.gamemodes), TF = GF.statusOf(xF), dF = GF.isPending(xF), lF = rF(), HF = Date.now(), OF = FF => {
        var cF, IF;
        return null !== (cF = null === (IF = (FF => DF.roles.find((cF => cF.role === FF)))(FF)) || void 0 === IF ? void 0 : IF.label) && void 0 !== cF ? cF : FF
      }, UF = FF => {
        const cF = yF[FF];
        return void 0 === cF ? void 0 : BF(cF)
      }, hF = "here" === iF.section || "away" === iF.section ? iF.player : null, mF = null !== (cF = lF.get("role")) && void 0 !== cF ? cF : null === hF || void 0 === hF ? void 0 : hF.role, nF = "here" === iF.section ? iF.player.id : null, {
        playerSocialPreview: ZF,
        isFriend: jF
      } = null === nF ? {
        playerSocialPreview: (0, MF.f)(uF, null),
        isFriend: !1
      } : (0, fF.g)(nF, uF), NF = function() {
        GF.send(...arguments)
      }, wF = (FF, cF) => {
        lF.hold("role", FF, GF.send({
          type: "setRole",
          name: uF,
          role: FF
        }, xF, cF))
      };
      let EF = null;
      if ("ban" === (null === SF || void 0 === SF ? void 0 : SF.kind)) EF = BF("lobbyManageEntry:banConfirm", {
        playerName: uF
      });
      else if ("role" === (null === SF || void 0 === SF ? void 0 : SF.kind)) {
        var gF;
        EF = `${BF("lobbyManage:roleConfirm",{playerName:uF,role:OF(SF.role)})} ${null!==(gF=UF(SF.role))&&void 0!==gF?gF:""}`
      } else if (TF) EF = (0, qF.jsx)(PF, {
        status: TF
      });
      else if (oF) EF = BF("lobbyManage:you");
      else if ("here" === iF.section) "none" === iF.player.role && HF - iF.player.at < 6e5 && (EF = CF(BF, JF.code, "lobbyManage:joinedAgo", iF.player.at, HF));
      else if ("away" === iF.section) {
        if (iF.player.at > 0) {
          const FF = "kicked" === iF.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          EF = CF(BF, JF.code, FF, iF.player.at, HF)
        }
      } else "banned" === iF.section ? null !== iF.bannedAt && (EF = CF(BF, JF.code, "lobbyManage:bannedAgo", iF.bannedAt, HF)) : "banned" === bF && (EF = BF("lobbyManageEntry:unbanned"));
      return (0, qF.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": uF,
        children: (0, qF.jsxs)(pF.g, {
          playerSocialPreview: ZF,
          isFriend: jF,
          status: EF,
          opensProfileCard: !oF && (0, fF.i)(!0, uF, kF),
          zIndex: zF,
          children: [null !== SF && (0, qF.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === SF.kind && (0, qF.jsxs)(tF.J, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                VF(null), NF({
                  type: "ban",
                  name: uF
                }, xF)
              },
              children: [(0, qF.jsx)(YF.b, {
                name: "gavel"
              }), (0, qF.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: BF("lobbyManageEntry:ban")
              })]
            }), "role" === SF.kind && (0, qF.jsx)(tF.e, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: SF.role
              },
              onClick: () => {
                VF(null), wF(SF.role)
              },
              children: BF("lobbyManage:makeRole", {
                role: OF(SF.role)
              })
            }), (0, qF.jsx)(tF.h, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                VF(null)
              },
              children: BF("general:cancel")
            })]
          }), null === SF && (0, qF.jsxs)(qF.Fragment, {
            children: [(0, qF.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [aF.gamemode && null !== hF && (0, qF.jsx)(eF.e, {
                options: (null !== (IF = DF.gamemodes) && void 0 !== IF ? IF : []).map((FF => ({
                  value: FF.value,
                  label: LF(BF, FF.label, kF)
                }))),
                value: null !== (AF = lF.get("gamemode")) && void 0 !== AF ? AF : hF.gamemode,
                disabled: dF,
                revealOnOpen: !0,
                onChange: FF => {
                  (0, sF.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: FF.value
                  }), lF.hold("gamemode", FF.value, GF.send({
                    type: "setGamemode",
                    name: uF,
                    gamemode: FF.value
                  }, xF))
                }
              }), aF.roles.length > 0 && null !== hF && (0, qF.jsx)(eF.e, {
                options: [...DF.roles].reverse().filter((FF => aF.roles.includes(FF.role))).map((FF => ({
                  value: FF.role,
                  label: FF.label
                }))),
                value: "none" === mF ? void 0 : mF,
                placeholder: BF("lobbyManageEntry:giveRole"),
                disabled: dF,
                revealOnOpen: !0,
                onChange: FF => {
                  var cF;
                  (cF = FF.value) !== (null === hF || void 0 === hF ? void 0 : hF.role) && (XF.includes(cF) ? VF({
                    kind: "role",
                    role: cF
                  }) : ((0, sF.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: cF
                  }), wF(cF, UF(cF))))
                }
              }), null !== aF.fixedRole && (0, qF.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: OF(aF.fixedRole)
              })]
            }), (0, qF.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [aF.kick && (0, qF.jsxs)(tF.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${BF("lobbyManageEntry:kick")} ${uF}`,
                disabled: dF,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  NF({
                    type: "kick",
                    name: uF
                  }, xF)
                },
                children: [(0, qF.jsx)(YF.b, {
                  name: "person-falling-burst"
                }), (0, qF.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: BF("lobbyManageEntry:kick")
                })]
              }), aF.ban && (0, qF.jsxs)(tF.M, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${BF("lobbyManageEntry:ban")} ${uF}`,
                disabled: dF,
                padDestructive: !0,
                onClick: () => {
                  VF({
                    kind: "ban"
                  })
                },
                children: [(0, qF.jsx)(YF.b, {
                  name: "gavel"
                }), (0, qF.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: BF("lobbyManageEntry:ban")
                })]
              }), aF.unban && (0, qF.jsxs)(tF.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${BF("lobbyManageEntry:unban")} ${uF}`,
                disabled: dF,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  NF({
                    type: "unban",
                    name: uF
                  }, xF)
                },
                children: [(0, qF.jsx)(YF.b, {
                  name: "user-unlock"
                }), (0, qF.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: BF("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function HF(FF) {
      var cF, IF, sF, AF;
      let {
        manage: uF,
        focusRequest: iF,
        onFocused: bF
      } = FF;
      const {
        t: oF
      } = (0, QF.F)(), rF = (0, VF.h)("players"), GF = (0, VF.h)("hiddenPlayerNames"), kF = (0, KF.useRef)(null), {
        state: zF
      } = uF, JF = null === rF.localId ? null : null !== (cF = null === (IF = rF.byId[rF.localId]) || void 0 === IF ? void 0 : IF.name) && void 0 !== cF ? cF : null, [SF] = (0, KF.useState)((() => (0, RF.s)(zF, JF))), pF = (0, RF.o)(SF, zF, JF), [fF, MF] = (0, KF.useState)(!1), eF = (0, RF.h)(zF, JF), DF = uF.statusOf("kickAll");
      (0, KF.useEffect)((() => {
        var FF, cF;
        if (null === iF) return;
        const IF = null === (FF = kF.current) || void 0 === FF ? void 0 : FF.querySelector(`[data-lobby-manage-row="${CSS.escape(iF.name)}"]`);
        null === IF || void 0 === IF || IF.scrollIntoView({
          block: "center"
        }), null === IF || void 0 === IF || null === (cF = IF.querySelector(".ProfilePreview")) || void 0 === cF || cF.focus({
          preventScroll: !0
        }), bF(iF.seq)
      }), [null === iF || void 0 === iF ? void 0 : iF.seq]);
      const LF = FF => (cF, IF) => (0, qF.jsx)(lF, {
        name: cF,
        place: (0, RF.e)(zF, cF),
        openedIn: FF,
        isYou: cF === JF,
        manage: uF,
        hiddenNames: GF,
        zIndex: IF
      }, cF);
      return (0, qF.jsxs)("div", {
        ref: kF,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [pF.here.length > 0 && (0, qF.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, qF.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, qF.jsx)(BF.c, {
              label: oF("lobbyManage:here"),
              meta: zF.here.length
            }), eF >= RF.p && !fF && (0, qF.jsxs)(tF.M, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: uF.isPending("kickAll"),
              onClick: () => {
                MF(!0)
              },
              children: [(0, qF.jsx)(YF.b, {
                name: "person-falling-burst"
              }), " ", oF("lobbyManage:kickAll")]
            })]
          }), fF && eF >= RF.p && (0, qF.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, qF.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: oF("lobbyManage:kickAllConfirm", {
                count: eF
              })
            }), (0, qF.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, qF.jsx)(tF.J, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  MF(!1), uF.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: oF("lobbyManage:kickAll")
              }), (0, qF.jsx)(tF.h, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  MF(!1)
                },
                children: oF("general:cancel")
              })]
            })]
          }), DF && (0, qF.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, qF.jsx)(PF, {
              status: DF
            })
          }), (0, qF.jsx)(TF, {
            names: pF.here,
            cap: pF.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: LF("here")
          })]
        }), pF.away.length > 0 && (0, qF.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, qF.jsx)(BF.c, {
            label: oF("lobbyManage:notHere"),
            meta: pF.away.length
          }), (0, qF.jsx)(TF, {
            names: pF.away,
            cap: 5,
            filterFrom: null,
            moreLabel: oF("lobbyManage:allCount", {
              count: pF.away.length
            }),
            reveal: null !== (sF = null === iF || void 0 === iF ? void 0 : iF.name) && void 0 !== sF ? sF : null,
            renderRow: LF("away")
          })]
        }), pF.banned.length > 0 && (0, qF.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, qF.jsx)(BF.c, {
            label: oF("lobbyManage:banned"),
            meta: pF.banned.length
          }), (0, qF.jsx)(TF, {
            names: pF.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: oF("lobbyManage:allCount", {
              count: pF.banned.length
            }),
            reveal: null !== (AF = null === iF || void 0 === iF ? void 0 : iF.name) && void 0 !== AF ? AF : null,
            renderRow: LF("banned")
          })]
        })]
      })
    }
    var OF = IF(5949),
      UF = IF(1910),
      hF = IF(39748),
      mF = IF(39765),
      nF = IF(39760),
      ZF = IF(39751),
      jF = IF(39789),
      NF = IF(39780),
      wF = IF(39782);

    function EF(FF) {
      const cF = new Set;
      for (const IF of FF) cF.add(IF.toLowerCase());
      return cF
    }

    function gF(FF) {
      var cF, IF;
      let {
        state: sF,
        lobbyName: AF,
        listed: uF,
        isListed: iF,
        YV: bF,
        PD: oF,
        statusOf: rF
      } = FF;
      const {
        t: GF,
        selectedLanguage: kF
      } = (0, QF.F)(), YF = (0, UF.o)(), zF = (0, VF.h)("players"), JF = null === zF.localId ? null : null !== (cF = null === (IF = zF.byId[zF.localId]) || void 0 === IF ? void 0 : IF.name) && void 0 !== cF ? cF : null, SF = (0, KF.useMemo)((() => (0, ZF.h)(YF.friends, AF, sF.here.map((FF => FF.name)))), [YF.friends, AF, sF.here]), tF = new Map(SF.map((FF => [FF.friend.name.toLowerCase(), FF]))), RF = function(FF) {
        let {
          refused: cF,
          listed: IF,
          here: KF,
          friends: sF,
          excluded: AF
        } = FF;
        const uF = EF(AF),
          iF = FF => FF.filter((FF => {
            const cF = FF.toLowerCase();
            return !uF.has(cF) && (uF.add(cF), !0)
          }));
        return {
          added: [],
          refused: iF(cF),
          listed: iF(IF),
          suggested: iF([...KF, ...sF])
        }
      }({
        refused: sF.refused.map((FF => FF.name)),
        listed: uF,
        here: sF.here.map((FF => FF.name)),
        friends: SF.flatMap((FF => "here" === FF.place ? [] : [FF.friend.name])),
        excluded: [...null === JF ? [] : [JF], ...[...sF.here, ...sF.away].flatMap((FF => "none" === FF.role || (0, ZF.j)(uF, FF.name) ? [] : [FF.name]))]
      }), [pF] = (0, KF.useState)(RF), [eF, DF] = (0, KF.useState)([]), LF = function(FF, cF, IF) {
        const KF = EF(IF),
          sF = EF([...IF, ...FF.refused, ...FF.listed, ...FF.suggested]),
          AF = IF => [...FF[IF].filter((FF => !KF.has(FF.toLowerCase()))), ...cF[IF].filter((FF => {
            const cF = FF.toLowerCase();
            return !sF.has(cF) && (sF.add(cF), !0)
          }))];
        return {
          added: [...IF],
          refused: AF("refused"),
          listed: AF("listed"),
          suggested: AF("suggested")
        }
      }(pF, RF, eF), xF = (FF, cF) => {
        var IF, KF;
        const AF = FF.toLowerCase(),
          uF = tF.get(AF),
          oF = sF.here.find((FF => FF.name.toLowerCase() === AF)),
          QF = sF.refused.find((FF => FF.name.toLowerCase() === AF)),
          YF = null !== (IF = null === rF || void 0 === rF ? void 0 : rF(FF)) && void 0 !== IF ? IF : null;
        let zF = null;
        YF ? zF = (0, qF.jsx)(PF, {
          status: YF
        }) : QF ? zF = CF(GF, kF.code, "lobbyManage:triedToJoinAgo", QF.at, Date.now()) : uF && oF ? zF = GF("lobbyManage:friendHere") : uF ? zF = "online" === uF.place ? GF("lobbyManage:friendOnline") : GF("lobbyManage:friend") : oF && (zF = GF("lobbyManage:hereStatus"));
        let BF = null !== (KF = null === uF || void 0 === uF ? void 0 : uF.friend) && void 0 !== KF ? KF : (0, MF.f)(FF, null);
        return !uF && null !== oF && void 0 !== oF && oF.id && (BF = (0, fF.g)(oF.id, oF.name).playerSocialPreview), (0, qF.jsx)(NF.e, {
          playerSocialPreview: BF,
          isFriend: void 0 !== uF,
          hideFriendBadge: !0,
          status: zF,
          zIndex: cF,
          mG: {
            on: iF(FF),
            onChange: cF => {
              bF(FF, cF)
            }
          }
        }, AF)
      }, aF = [...LF.added, ...LF.refused];
      return (0, qF.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, qF.jsx)(BF.c, {
          label: GF("worldSocial:whitelist"),
          meta: uF.length
        }), (0, qF.jsx)(wF.e, {
          label: GF("lobbyManage:add"),
          icon: "user-check",
          placeholder: GF("socialBar:enterPlayerName"),
          onSubmit: async FF => {
            const cF = await oF(FF);
            return cF.ok && DF((cF => [FF, ...cF])), cF
          }
        }), aF.length > 0 && (0, qF.jsx)("div", {
          className: "PlayerRows",
          children: aF.map(((FF, cF) => xF(FF, aF.length - cF)))
        }), (0, qF.jsx)(TF, {
          names: LF.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: GF("lobbyManage:allOnWhitelist", {
            count: LF.listed.length
          }),
          renderRow: xF
        }), (0, qF.jsx)(TF, {
          names: LF.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: GF("lobbyManage:allCount", {
            count: LF.suggested.length
          }),
          renderRow: xF
        })]
      })
    }

    function WF(FF) {
      let {
        manage: cF,
        listing: IF
      } = FF;
      const {
        t: KF
      } = (0, QF.F)(), AF = (FF, IF) => ((0, sF.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: FF
      }), cF.send({
        type: "setListing",
        field: FF,
        value: IF
      }, `listing:${FF}`)), uF = FF => {
        const IF = cF.statusOf(`listing:${FF}`);
        return IF && !IF.ok && (0, qF.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, qF.jsx)(PF, {
            status: IF
          })
        })
      };
      return (0, qF.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, qF.jsx)(BF.c, {
          label: KF("lobbyManage:inWorldsList")
        }), (0, qF.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, qF.jsx)("div", {
            className: "SliderText",
            children: KF("lobbyManage:description")
          }), (0, qF.jsx)(dF, {
            value: IF.description,
            ariaLabel: KF("lobbyManage:description"),
            wide: !0,
            onSave: FF => AF("description", FF)
          })]
        }), uF("description"), (0, qF.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, qF.jsx)("div", {
            className: "SliderText",
            children: KF("lobbyManage:emojis")
          }), (0, qF.jsx)(dF, {
            value: IF.emojis,
            ariaLabel: KF("lobbyManage:emojis"),
            onSave: FF => AF("emojis", FF)
          })]
        }), uF("emojis"), (0, qF.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, qF.jsx)("div", {
            className: "SliderText",
            children: KF("lobbyManage:colour")
          }), (0, qF.jsx)(vF, {
            value: IF.colour,
            ariaLabel: KF("lobbyManage:colour"),
            onSave: FF => {
              AF("colour", FF)
            }
          })]
        }), uF("colour")]
      })
    }

    function vF(FF) {
      let {
        value: cF,
        ariaLabel: IF,
        onSave: sF
      } = FF;
      const AF = (0, KF.useRef)(null),
        uF = (0, KF.useRef)({
          value: cF,
          onSave: sF
        });
      uF.current = {
        value: cF,
        onSave: sF
      };
      const iF = (0, KF.useRef)(null),
        bF = (0, KF.useRef)(!1),
        oF = FF => {
          bF.current && FF.value !== uF.current.value && FF.value !== iF.current && (iF.current = FF.value, uF.current.onSave(FF.value))
        };
      return (0, KF.useEffect)((() => {
        AF.current && document.activeElement !== AF.current && (AF.current.value = cF)
      }), [cF]), (0, KF.useEffect)((() => {
        const FF = AF.current,
          cF = () => {
            oF(FF)
          };
        return FF.addEventListener("change", cF), () => {
          FF.removeEventListener("change", cF), oF(FF)
        }
      }), []), (0, qF.jsx)("input", {
        ref: AF,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: cF,
        "aria-label": IF,
        onInput: () => {
          bF.current = !0
        },
        onBlur: FF => {
          oF(FF.currentTarget)
        }
      })
    }

    function Fc(FF) {
      let {
        manage: cF
      } = FF;
      const {
        lobbyName: IF,
        shownLobbyName: KF
      } = (0, VF.h)("connectedGame");
      return cF.state.you.canSetVisibility && null !== IF ? (0, qF.jsx)(Ic, {
        manage: cF,
        lobbyName: IF,
        worldCode: null !== KF && void 0 !== KF ? KF : IF
      }, IF) : (0, qF.jsx)(Kc, {
        manage: cF,
        lobbyName: null !== IF && void 0 !== IF ? IF : ""
      })
    }

    function cc(FF) {
      return FF.map((FF => FF.toLowerCase())).sort().join(",")
    }

    function Ic(FF) {
      var cF;
      let {
        manage: IF,
        lobbyName: AF,
        worldCode: uF
      } = FF;
      const {
        t: iF
      } = (0, QF.F)(), {
        settings: bF,
        loading: oF,
        change: rF,
        retry: GF,
        refresh: kF
      } = (0, hF.j)(AF), YF = (0, UF.o)(), {
        state: JF
      } = IF, SF = (0, KF.useRef)(bF);
      SF.current = bF;
      const VF = cc(null !== (cF = JF.whitelist) && void 0 !== cF ? cF : []),
        RF = null !== JF.whitelist;
      (0, KF.useEffect)((() => {
        const FF = SF.current;
        null !== FF && (FF.visibility !== JF.visibility || RF && cc(FF.whitelist) !== VF) && kF()
      }), [JF.visibility, VF, RF, kF]);
      const pF = async (FF, cF) => {
        let IF = null;
        return await rF(FF, cF, {
          quiet: !0,
          onAnswer: FF => {
            IF = FF
          }
        }), IF
      }, fF = (FF, cF) => {
        null !== cF && "error" in cF && IF.showStatus(FF, {
          ok: !1,
          text: [iF(cF.error)]
        })
      }, MF = async FF => {
        if (null === bF || FF === bF.visibility) return;
        (0, sF.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: FF
        });
        const cF = "whitelist" === FF ? (0, ZF.f)((0, ZF.h)(YF.friends, AF, JF.here.map((FF => FF.name))), (0, jF.e)(AF), bF.whitelist) : [],
          IF = await pF({
            setVisibility: FF
          }, (cF => ({
            ...cF,
            visibility: FF
          })));
        fF("mode", IF), null === IF || "error" in IF || await (async FF => {
          for (const cF of (0, ZF.m)(FF, OF.H))
            if (!await rF({
                whitelistAdd: cF
              }, (FF => (0, ZF.q)(FF, cF, !0)))) return !1;
          return !0
        })(cF)
      }, eF = (0, KF.useMemo)((() => {
        var FF;
        if (null === bF) return [];
        const cF = null !== (FF = JF.whitelist) && void 0 !== FF ? FF : [];
        return [...cF.filter((FF => (0, ZF.j)(bF.whitelist, FF))), ...bF.whitelist.filter((FF => !(0, ZF.j)(cF, FF)))]
      }), [bF, JF.whitelist]), DF = IF.statusOf("mode");
      return (0, qF.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, qF.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, qF.jsx)(BF.c, {
            label: iF("worldSocial:whoCanJoin")
          }), null === bF && oF && (0, qF.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, qF.jsx)(zF.b, {})
          }), null === bF && !oF && (0, qF.jsx)(tF.h, {
            className: "SmallTextLight",
            onClick: GF,
            children: iF("worldSocial:loadFailed")
          }), null !== bF && (0, qF.jsx)(mF.b, {
            visibility: bF.visibility,
            onPick: FF => {
              MF(FF)
            }
          }), DF && (0, qF.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, qF.jsx)(PF, {
              status: DF
            })
          }), null !== bF && "private" !== bF.visibility && (0, qF.jsx)(nF.d, {
            worldCode: uF,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === bF || void 0 === bF ? void 0 : bF.visibility) && (0, qF.jsx)(gF, {
          state: JF,
          lobbyName: AF,
          listed: eF,
          isListed: FF => (0, ZF.j)(bF.whitelist, FF),
          YV: (FF, cF) => {
            (0, sF.reportAnalyticsClick)(cF ? {
              id: "lobby_manage.whitelist_add",
              value: "mG"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), pF(cF ? {
              whitelistAdd: [FF]
            } : {
              whitelistRemove: FF
            }, (IF => (0, ZF.q)(IF, [FF], cF))).then((cF => {
              fF(`whitelist:${FF.toLowerCase()}`, cF)
            }))
          },
          PD: async FF => {
            (0, sF.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const cF = await pF({
              whitelistAdd: [FF]
            }, (cF => (0, ZF.q)(cF, [FF], !0)));
            return null === cF ? {
              ok: !1,
              error: iF("worldSocial:changeFailed")
            } : "error" in cF ? {
              ok: !1,
              error: iF(cF.error)
            } : (0, ZF.j)(cF.notFound, FF) ? {
              ok: !1,
              error: iF("lobbyManage:noPlayerCalled", {
                playerName: FF
              })
            } : {
              ok: !0
            }
          },
          statusOf: FF => IF.statusOf(`whitelist:${FF.toLowerCase()}`)
        }), "public" === (null === bF || void 0 === bF ? void 0 : bF.visibility) && null !== JF.listing && (0, qF.jsx)(WF, {
          manage: IF,
          listing: JF.listing
        })]
      })
    }

    function Kc(FF) {
      var cF;
      let {
        manage: IF,
        lobbyName: KF
      } = FF;
      const {
        t: AF
      } = (0, QF.F)(), {
        state: uF
      } = IF, iF = rF(), bF = null !== (cF = uF.whitelist) && void 0 !== cF ? cF : [];
      return (0, qF.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, qF.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, qF.jsx)(BF.c, {
            label: AF("worldSocial:whoCanJoin")
          }), (0, qF.jsx)("div", {
            className: "LobbyManageModeText",
            children: AF(`worldSocial:${uF.visibility}`)
          })]
        }), "whitelist" === uF.visibility && uF.you.canEditWhitelist && (0, qF.jsx)(gF, {
          state: uF,
          lobbyName: KF,
          listed: bF,
          isListed: FF => {
            var cF;
            return null !== (cF = iF.get(FF.toLowerCase())) && void 0 !== cF ? cF : (0, ZF.j)(bF, FF)
          },
          YV: (FF, cF) => {
            (0, sF.reportAnalyticsClick)(cF ? {
              id: "lobby_manage.whitelist_add",
              value: "mG"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const KF = FF.toLowerCase();
            iF.hold(KF, cF, IF.send(cF ? {
              type: "whitelistAdd",
              names: [FF]
            } : {
              type: "whitelistRemove",
              name: FF
            }, `whitelist:${KF}`))
          },
          PD: async FF => {
            (0, sF.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const cF = await IF.send({
              type: "whitelistAdd",
              names: [FF]
            }, "whitelist-field");
            return cF.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, qF.jsx)(xF.d, {
                text: cF.message
              })
            }
          },
          statusOf: FF => IF.statusOf(`whitelist:${FF.toLowerCase()}`)
        }), "public" === uF.visibility && null !== uF.listing && (0, qF.jsx)(WF, {
          manage: IF,
          listing: uF.listing
        })]
      })
    }
    var sc = IF(6714),
      Ac = IF(1600);
    const uc = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const ic = (0, KF.memo)((function(FF) {
      var cF;
      let {
        rule: IF,
        value: KF,
        status: sF,
        pending: AF,
        hiddenNames: uF,
        wq: iF,
        onAction: bF
      } = FF;
      const {
        t: oF
      } = (0, QF.F)(), rF = FF => iF(IF, FF), GF = (FF, cF) => {
        bF(IF, FF, cF)
      }, kF = LF(oF, IF.label, uF), YF = IF.info ? LF(oF, IF.info, uF) : void 0, zF = IF.placeholder ? LF(oF, IF.placeholder, uF) : void 0, BF = (null !== (cF = IF.options) && void 0 !== cF ? cF : []).map((FF => ({
        value: FF.value,
        label: LF(oF, FF.label, uF)
      }))), JF = Math.max(0, ...BF.map((FF => function(FF) {
        let cF = 0;
        for (const IF of FF) cF += uc.test(IF) ? 2 : 1;
        return cF
      }(FF.label)))), SF = sF && (0, qF.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, qF.jsx)(PF, {
          status: sF
        })
      }), VF = (0, qF.jsxs)("div", {
        className: "SliderText",
        children: [kF, void 0 !== YF && (0, qF.jsx)(Ac.d, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: YF
        })]
      });
      return "toggle" === IF.kind ? (0, qF.jsxs)(qF.Fragment, {
        children: [(0, qF.jsx)(sc.c, {
          label: kF,
          checked: !0 === KF,
          circleInfoText: YF,
          disabled: AF,
          onClick: rF
        }), SF]
      }) : "choice" === IF.kind && BF.length <= 3 ? (0, qF.jsxs)(qF.Fragment, {
        children: [(0, qF.jsx)(sc.g, {
          label: kF,
          options: BF,
          value: String(KF),
          circleInfoText: YF,
          onChange: rF
        }), SF]
      }) : (0, qF.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [VF, "choice" === IF.kind && (0, qF.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": JF
          },
          children: (0, qF.jsx)(eF.e, {
            options: BF,
            value: String(KF),
            disabled: AF,
            revealOnOpen: !0,
            onChange: FF => {
              rF(FF.value)
            }
          })
        }), ("number" === IF.kind || "text" === IF.kind) && (0, qF.jsx)(dF, {
          value: null === KF ? "" : String(KF),
          placeholder: zF,
          ariaLabel: kF,
          onSave: FF => {
            const cF = FF.trim(),
              KF = Number(cF);
            return rF("number" === IF.kind && "" !== cF && Number.isFinite(KF) ? KF : cF)
          }
        }), "action" === IF.kind && (0, qF.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [BF.length > 3 && (0, qF.jsx)(eF.e, {
            options: BF,
            value: {
              value: "",
              label: null !== zF && void 0 !== zF ? zF : kF
            },
            disabled: AF,
            revealOnOpen: !0,
            onChange: FF => {
              GF(FF.value)
            }
          }), BF.length > 0 && BF.length <= 3 && BF.map((FF => (0, qF.jsx)(tF.h, {
            className: "SmallTextLight",
            disabled: AF,
            onClick: () => {
              GF(FF.value)
            },
            children: FF.label
          }, FF.value))), 0 === BF.length && (0, qF.jsx)(tF.h, {
            className: "SmallTextLight",
            disabled: AF,
            onClick: () => {
              GF()
            },
            children: null !== zF && void 0 !== zF ? zF : kF
          })]
        }), "names" === IF.kind && (0, qF.jsx)(bc, {
          names: Array.isArray(KF) ? KF : [],
          pending: AF,
          onAction: GF
        }), SF]
      })
    }));

    function bc(FF) {
      let {
        names: cF,
        pending: IF,
        onAction: sF
      } = FF;
      const {
        t: AF
      } = (0, QF.F)(), uF = (0, KF.useRef)(null), [iF, bF] = (0, KF.useState)(""), oF = () => {
        const FF = iF.trim();
        "" !== FF && (sF(FF, "add"), uF.current && (uF.current.value = ""), bF(""))
      };
      return (0, qF.jsxs)("div", {
        className: "LobbyManageNames",
        children: [cF.map((FF => (0, qF.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, qF.jsx)("span", {
            className: "LobbyManageNameText",
            children: FF
          }), (0, qF.jsx)(tF.h, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: AF("lobbyManage:removeName", {
              name: FF
            }),
            disabled: IF,
            onClick: () => {
              sF(FF, "remove")
            },
            children: (0, qF.jsx)(YF.b, {
              name: "xmark"
            })
          })]
        }, FF))), (0, qF.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, qF.jsx)(aF.b, {
            domRef: uF,
            placeholderText: AF("lobbyManage:namePlaceholder"),
            ariaLabel: AF("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: FF => {
              bF(FF)
            },
            onEnter: oF
          }), (0, qF.jsx)(tF.h, {
            className: "SmallTextLight",
            disabled: IF || "" === iF.trim(),
            onClick: oF,
            children: AF("lobbyManage:addHere")
          })]
        })]
      })
    }
    const oc = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function rc(FF, cF) {
      return oc.map((IF => {
        let {
          group: KF,
          title: sF
        } = IF;
        const AF = FF.filter((FF => FF.group === KF && void 0 === FF.parent)).map((IF => {
          const KF = !0 === cF(IF) ? FF.filter((FF => FF.parent === IF.key)) : [];
          return {
            rule: IF,
            children: KF
          }
        }));
        return {
          group: KF,
          title: sF,
          items: AF
        }
      }))
    }

    function Gc(FF) {
      return FF.flatMap((FF => {
        let {
          items: cF
        } = FF;
        return cF.flatMap((FF => {
          let {
            rule: cF,
            children: IF
          } = FF;
          return [cF, ...IF]
        }))
      }))
    }

    function kc(FF) {
      let {
        manage: cF,
        rowsShown: IF
      } = FF;
      const {
        t: AF
      } = (0, QF.F)(), uF = (0, VF.h)("hiddenPlayerNames"), {
        rules: iF
      } = cF.state, bF = rF(), oF = FF => {
        const cF = bF.get(FF.key);
        return void 0 === cF ? FF.value : cF
      }, GF = rc(iF, oF), [kF] = (0, KF.useState)((() => Gc(GF).map((FF => FF.key)))), YF = IF === 1 / 0 ? null : new Set(kF.slice(0, IF)), zF = FF => null === YF || YF.has(FF.key), {
        hold: JF
      } = bF, SF = (0, KF.useCallback)(((FF, IF) => {
        (0, sF.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: FF.key
        });
        const KF = cF.send({
          type: "setRule",
          key: FF.key,
          value: IF
        }, `rule:${FF.key}`);
        return JF(FF.key, IF, KF), KF
      }), [cF, JF]), tF = (0, KF.useCallback)(((FF, IF, KF) => {
        (0, sF.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: FF.key
        }), cF.send({
          type: "ruleAction",
          key: FF.key,
          ...void 0 === IF ? {} : {
            arg: IF
          },
          ...void 0 === KF ? {} : {
            op: KF
          }
        }, `rule:${FF.key}`, void 0 === KF ? AF("lobbyManage:setJustNow") : void 0)
      }), [cF, AF]), RF = FF => {
        const IF = `rule:${FF.key}`;
        return (0, qF.jsx)(ic, {
          rule: FF,
          value: oF(FF),
          status: cF.statusOf(IF),
          pending: cF.isPending(IF),
          hiddenNames: uF,
          wq: SF,
          onAction: tF
        }, FF.key)
      };
      return (0, qF.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: GF.map((FF => {
          let {
            group: cF,
            title: IF,
            items: sF
          } = FF;
          const uF = sF.filter((FF => {
            let {
              rule: cF
            } = FF;
            return zF(cF)
          }));
          return 0 === uF.length ? null : (0, qF.jsxs)(KF.Fragment, {
            children: [(0, qF.jsx)(BF.c, {
              label: AF(IF)
            }), uF.map((FF => {
              let {
                rule: cF,
                children: IF
              } = FF;
              return 0 === IF.length ? RF(cF) : (0, qF.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [RF(cF), IF.filter(zF).map(RF)]
              }, cF.key)
            }))]
          }, cF)
        }))
      })
    }
    const Qc = {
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
      Yc = 5,
      zc = (0, KF.memo)((function(FF) {
        let {
          page: cF,
          manage: IF,
          leaderboard: sF,
          focusRequest: AF,
          onFocused: uF,
          ruleRowsShown: iF
        } = FF;
        return "leaderboard" === cF ? (0, qF.jsx)(KF.Suspense, {
          fallback: (0, qF.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, qF.jsx)(zF.b, {})
          }),
          children: sF
        }) : "joining" === cF ? (0, qF.jsx)(Fc, {
          manage: IF
        }) : "rules" === cF ? (0, qF.jsx)(kc, {
          manage: IF,
          rowsShown: iF
        }) : (0, qF.jsx)(HF, {
          manage: IF,
          focusRequest: AF,
          onFocused: uF
        })
      }));

    function Bc(FF) {
      let {
        page: cF
      } = FF;
      const {
        t: IF
      } = (0, QF.F)(), KF = Qc[cF];
      return (0, qF.jsxs)(qF.Fragment, {
        children: [(0, qF.jsx)(YF.b, {
          name: KF.icon
        }), " ", (0, qF.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: IF(KF.title)
        })]
      })
    }

    function Jc(FF) {
      var cF;
      const {
        t: IF
      } = (0, QF.F)(), {
        pages: AF,
        landing: uF
      } = FF, bF = (0, KF.useRef)(null), oF = (0, KF.useRef)(null), rF = (0, KF.useRef)(null), GF = (0, KF.useRef)(new Map), [YF, zF] = (0, KF.useState)(null), VF = (0, KF.useRef)(YF), tF = (0, KF.useRef)(0), [RF, pF] = (0, KF.useState)(AF[0]), fF = null !== YF && void 0 !== YF ? YF : AF.includes(RF) ? RF : AF[0], [MF] = (0, KF.useState)(null !== (cF = null === uF || void 0 === uF ? void 0 : uF.page) && void 0 !== cF ? cF : null), eF = null !== MF && AF.includes(MF) ? [MF, ...AF.filter((FF => FF !== MF))] : AF, [DF] = (0, KF.useState)((() => {
        const cF = Gc(rc(FF.manage.state.rules, (FF => FF.value)));
        return Math.max(1, Math.ceil(cF.length / Yc))
      })), LF = eF.flatMap((FF => "rules" === FF ? Array(DF).fill(FF) : [FF])), CF = function(FF, cF) {
        const [IF, sF] = (0, KF.useState)(FF), AF = IF >= cF;
        return AF && IF !== 1 / 0 && sF(1 / 0), (0, KF.useLayoutEffect)((() => {
          if (AF) return;
          let FF = !0;
          return (0, SF.g)().then((() => {
            FF && sF((FF => FF + 1))
          })), () => {
            FF = !1
          }
        }), [IF, AF]), AF ? 1 / 0 : IF
      }(1, LF.length), xF = LF.slice(0, CF), aF = new Set(xF), PF = CF < LF.length, TF = PF ? xF.filter((FF => "rules" === FF)).length * Yc : 1 / 0, dF = (0, KF.useRef)(FF.focusRequest);
      dF.current = FF.focusRequest;
      const XF = FF => {
          VF.current = FF, zF(FF)
        },
        yF = () => {
          var FF, cF;
          bF.current.style.scrollPaddingTop = `${null!==(FF=null===(cF=rF.current)||void 0===cF?void 0:cF.offsetHeight)&&void 0!==FF?FF:0}px`
        },
        lF = FF => {
          const cF = bF.current,
            IF = GF.current.get(FF);
          if (void 0 === IF) return;
          const KF = document.activeElement,
            sF = dF.current,
            AF = null === sF ? null : IF.querySelector(`[data-lobby-manage-row="${CSS.escape(sF.name)}"]`);
          yF(), KF instanceof HTMLElement && null !== AF && void 0 !== AF && AF.contains(KF) ? KF.scrollIntoView({
            block: "center"
          }) : null === IF.previousElementSibling ? cF.scrollTop = 0 : IF.scrollIntoView({
            block: "start"
          }), tF.current = cF.scrollTop
        },
        HF = FF => {
          (0, sF.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: FF
          }), XF(FF), lF(FF)
        },
        OF = () => {
          var FF, cF;
          const IF = bF.current,
            KF = IF.getBoundingClientRect().top + (null !== (FF = null === (cF = rF.current) || void 0 === cF ? void 0 : cF.offsetHeight) && void 0 !== FF ? FF : 0),
            sF = AF.map((FF => {
              var cF, IF;
              return (null !== (cF = null === (IF = GF.current.get(FF)) || void 0 === IF ? void 0 : IF.getBoundingClientRect().top) && void 0 !== cF ? cF : 1 / 0) - KF
            })),
            uF = !PF && IF.scrollTop + IF.clientHeight >= IF.scrollHeight - 1;
          pF(AF[(0, iF.i)(sF, uF)])
        },
        UF = () => {
          null !== VF.current && (XF(null), OF())
        };
      (0, KF.useLayoutEffect)((() => {
        null !== uF && AF.includes(uF.page) && HF(uF.page)
      }), [null === uF || void 0 === uF ? void 0 : uF.seq]), (0, KF.useLayoutEffect)((() => {
        null === VF.current || AF.includes(VF.current) || UF()
      }));
      const {
        onFocused: hF
      } = FF, mF = (0, KF.useCallback)((FF => {
        null !== VF.current && lF(VF.current), hF(FF)
      }), [hF]);
      (0, KF.useLayoutEffect)((() => {
        const FF = VF.current;
        null !== FF && (!PF || AF.indexOf(LF[CF - 1]) < AF.indexOf(FF)) && lF(FF)
      }), [CF]), (0, KF.useEffect)((() => {
        const FF = new ResizeObserver((() => {
          null !== VF.current ? lF(VF.current) : yF()
        }));
        return FF.observe(bF.current), FF.observe(oF.current), () => {
          FF.disconnect()
        }
      }), []), (0, KF.useLayoutEffect)((() => {
        const FF = rF.current,
          cF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".SegmentedToggleOptionSelected");
        cF && (FF.scrollLeft = Math.min(cF.offsetLeft, Math.max(FF.scrollLeft, cF.offsetLeft + cF.offsetWidth - FF.clientWidth)))
      }), [fF]);
      return (0, qF.jsxs)("div", {
        ref: bF,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === VF.current ? OF() : Math.abs(bF.current.scrollTop - tF.current) > 1 && UF()
        },
        onClick: FF => {
          var cF;
          null !== (cF = rF.current) && void 0 !== cF && cF.contains(FF.target) || UF()
        },
        onFocus: FF => {
          var cF;
          const IF = null === VF.current ? null : GF.current.get(VF.current);
          !IF || IF.contains(FF.target) || null !== (cF = rF.current) && void 0 !== cF && cF.contains(FF.target) || UF()
        },
        children: [AF.length > 1 && (0, qF.jsx)("div", {
          ref: rF,
          className: "LobbyManageChips",
          children: (0, qF.jsx)(JF.e, {
            options: AF.map((FF => ({
              value: FF,
              label: (0, qF.jsx)(Bc, {
                page: FF
              }),
              ariaLabel: IF(Qc[FF].title)
            }))),
            value: fF,
            padTabs: "2",
            ariaLabel: IF("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: HF
          })
        }), (0, qF.jsx)("div", {
          ref: oF,
          className: kF()("LobbyManageInner", {
            Staging: PF
          }),
          children: AF.filter((FF => aF.has(FF))).map((cF => {
            const IF = cF === YF;
            return (0, qF.jsxs)("section", {
              ref: FF => {
                FF ? GF.current.set(cF, FF) : GF.current.delete(cF)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": IF || void 0,
              children: [AF.length > 1 && (0, qF.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": IF || void 0,
                "data-pad-unavailable": IF || void 0,
                children: (0, qF.jsx)(BF.c, {
                  label: (0, qF.jsx)(Bc, {
                    page: cF
                  })
                })
              }), (0, qF.jsx)(zc, {
                page: cF,
                manage: FF.manage,
                leaderboard: FF.leaderboard,
                focusRequest: FF.focusRequest,
                onFocused: mF,
                ruleRowsShown: "rules" === cF ? TF : 1 / 0
              })]
            }, cF)
          }))
        })]
      })
    }

    function Sc(FF) {
      return void 0 === (null === FF || void 0 === FF ? void 0 : FF.page) ? null : {
        page: FF.page,
        seq: FF.seq
      }
    }

    function Vc(FF) {
      let {
        leaderboard: cF
      } = FF;
      const IF = function() {
          const FF = (0, bF.e)("lobbyManage"),
            [cF, IF] = (0, KF.useReducer)((FF => FF + 1), 0),
            [sF] = (0, KF.useState)((() => new oF.e(IF)));
          return (0, KF.useEffect)((() => {
            const FF = sF.nextDeadline();
            if (null === FF) return;
            const cF = setTimeout((() => {
              sF.expire(Date.now()), IF()
            }), Math.max(0, FF - Date.now()));
            return () => {
              clearTimeout(cF)
            }
          })), (0, KF.useMemo)((() => null === FF ? null : {
            state: FF,
            send: (FF, cF, KF) => {
              const AF = sF.send(FF, cF, null !== KF && void 0 !== KF ? KF : null);
              return IF(), AF
            },
            statusOf: FF => sF.statusOf(FF, Date.now()),
            showStatus: (FF, cF) => {
              sF.show(FF, cF)
            },
            isPending: FF => sF.isPending(FF)
          }), [FF, cF, sF])
        }(),
        rF = (0, iF.k)((0, AF.b)()),
        GF = (0, uF.k)(),
        [kF, QF] = (0, KF.useState)((() => Sc(GF))),
        [YF, zF] = (0, KF.useState)(null);
      return (0, KF.useEffect)((() => {
        null === GF && (0, sF.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, KF.useEffect)((() => {
        null !== GF && (QF((FF => (null === FF || void 0 === FF ? void 0 : FF.seq) === GF.seq ? FF : Sc(GF))), void 0 !== GF.focusName && "players" === GF.page ? zF({
          name: GF.focusName,
          seq: GF.seq
        }) : (0, uF.h)(GF.seq))
      }), [null === GF || void 0 === GF ? void 0 : GF.seq]), null === IF ? null : (0, qF.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, qF.jsx)(Jc, {
          pages: (0, iF.g)(IF.state, rF),
          manage: IF,
          leaderboard: cF,
          focusRequest: YF,
          onFocused: uF.h,
          landing: kF
        })
      })
    }
  },
  39587: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      g: () => bF
    });
    var KF = IF(1745),
      sF = IF(2331),
      AF = IF(2300);
    const uF = 1e4;
    let iF = 0;

    function bF(FF) {
      const cF = ++iF;
      return new Promise((IF => {
        const iF = cF => {
            bF(), clearTimeout(oF), !1 === (null === cF || void 0 === cF ? void 0 : cF.ok) && (0, KF.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: FF.type
            }), IF(cF)
          },
          bF = sF.b.subscribe("lobbyManage", (FF => {
            const IF = function(FF, cF) {
              var IF;
              return null !== (IF = null === FF || void 0 === FF ? void 0 : FF.results.find((FF => FF.requestId === cF))) && void 0 !== IF ? IF : null
            }(FF, cF);
            null !== IF && iF(IF)
          })),
          oF = setTimeout((() => {
            iF(null)
          }), uF);
        AF.gameBridge.send("lobbyManage", {
          ...FF,
          requestId: cF
        })
      }))
    }
    const oF = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class rF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bF;
        this.onChange = FF, this.sendAction = cF, this.pending = new Map, this.statuses = new Map
      }
      send(FF, cF, IF) {
        var KF;
        return this.statuses.delete(cF), this.pending.set(cF, (null !== (KF = this.pending.get(cF)) && void 0 !== KF ? KF : 0) + 1), this.sendAction(FF).then((FF => {
          var KF;
          const sF = null !== FF && void 0 !== FF ? FF : {
              requestId: -1,
              ok: !1,
              message: oF
            },
            AF = (null !== (KF = this.pending.get(cF)) && void 0 !== KF ? KF : 1) - 1;
          AF > 0 ? this.pending.set(cF, AF) : this.pending.delete(cF);
          const uF = !sF.ok || sF.message.length > 0 ? sF.message : null === IF ? null : [IF];
          return null !== uF && this.statuses.set(cF, {
            ok: sF.ok,
            text: uF,
            until: Date.now() + 4e3
          }), this.onChange(), sF
        }))
      }
      show(FF, cF) {
        this.statuses.set(FF, {
          ...cF,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(FF) {
        for (const [cF, IF] of this.statuses) IF.until <= FF && this.statuses.delete(cF)
      }
      nextDeadline() {
        let FF = null;
        for (const IF of this.statuses.values()) {
          var cF;
          FF = Math.min(null !== (cF = FF) && void 0 !== cF ? cF : 1 / 0, IF.until)
        }
        return FF
      }
      statusOf(FF, cF) {
        const IF = this.statuses.get(FF);
        return !IF || IF.until <= cF ? null : {
          ok: IF.ok,
          text: IF.text
        }
      }
      isPending(FF) {
        return this.pending.has(FF)
      }
    }
  },
  39594: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => GF,
      j: () => rF,
      k: () => oF,
      o: () => uF,
      p: () => KF,
      s: () => AF
    });
    const KF = 2;

    function sF(FF, cF, IF) {
      const KF = FF.filter((FF => FF.name !== cF)),
        sF = KF.filter((FF => "none" === FF.role)).sort(((FF, cF) => cF.at - FF.at)),
        AF = KF.filter((FF => "none" !== FF.role)).sort(((FF, cF) => IF.indexOf(FF.role) - IF.indexOf(cF.role) || cF.at - FF.at));
      return [...FF.some((FF => FF.name === cF)) && null !== cF ? [cF] : [], ...[...sF, ...AF].map((FF => FF.name))]
    }

    function AF(FF, cF) {
      const IF = FF.banned.map((FF => FF.name)),
        KF = new Set(IF);
      return {
        here: sF(FF.here, cF, FF.roles.map((FF => FF.role))),
        away: FF.away.filter((FF => !KF.has(FF.name))).map((FF => FF.name)),
        banned: IF
      }
    }

    function uF(FF, cF, IF) {
      const KF = new Set([...FF.here, ...FF.away, ...FF.banned]),
        sF = AF(cF, IF),
        uF = cF => {
          const IF = sF[cF].filter((FF => !KF.has(FF)));
          for (const FF of IF) KF.add(FF);
          return [...FF[cF], ...IF]
        };
      return {
        here: uF("here"),
        away: uF("away"),
        banned: uF("banned")
      }
    }

    function iF(FF, cF) {
      const IF = FF.here.find((FF => FF.name === cF));
      if (IF) return {
        section: "here",
        player: IF
      };
      const KF = FF.banned.find((FF => FF.name === cF));
      if (KF) return {
        section: "banned",
        bannedAt: KF.at
      };
      const sF = FF.away.find((FF => FF.name === cF));
      return sF ? {
        section: "away",
        player: sF
      } : {
        section: "gone"
      }
    }
    const bF = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function oF(FF) {
      const cF = FF.can.roles.filter((cF => "none" !== cF || "none" !== FF.role));
      return cF.some((cF => cF !== FF.role)) ? cF : []
    }

    function rF(FF, cF) {
      if ("banned" === FF.section) return {
        ...bF,
        unban: !0
      };
      if ("gone" === FF.section) return bF;
      const {
        player: IF
      } = FF, KF = "here" === FF.section, sF = oF(IF), AF = KF && cF && null !== IF.gamemode && IF.can.gamemode;
      return {
        gamemode: AF,
        roles: sF,
        fixedRole: 0 !== sF.length || "none" === IF.role && !AF ? null : IF.role,
        kick: KF && IF.can.kick,
        ban: IF.can.ban,
        unban: !1
      }
    }

    function GF(FF, cF) {
      return FF.here.filter((FF => FF.name !== cF && "none" === FF.role && FF.can.kick)).length
    }
  },
  39782: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1955),
      iF = IF(1714),
      bF = IF(1722),
      oF = IF(1625),
      rF = IF(1490);

    function GF(FF) {
      let {
        label: cF,
        icon: IF,
        placeholder: sF,
        onSubmit: GF
      } = FF;
      const kF = (0, KF.useRef)(null),
        [QF, YF] = (0, KF.useState)(""),
        [zF, BF] = (0, KF.useState)("Enter"),
        [JF, SF] = (0, KF.useState)(null);
      (0, KF.useEffect)((() => {
        if ("Success" !== zF && "Error" !== zF) return;
        const FF = setTimeout((() => {
          "Success" === zF && kF.current && (kF.current.value = "", YF("")), BF("Enter")
        }), "Success" === zF ? 1e3 : 4e3);
        return () => {
          clearTimeout(FF)
        }
      }), [zF]);
      const VF = () => {
        const FF = QF.trim();
        "" !== FF && "Enter" === zF && (BF("Loading"), GF(FF).then((FF => {
          kF.current && ("error" in FF ? null === FF.error ? BF("Enter") : (SF(FF.error), BF("Error")) : BF("Success"))
        })))
      };
      return (0, rF.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: FF => {
          FF.target === kF.current && "Escape" !== FF.key && FF.stopPropagation()
        },
        children: [(0, rF.jsxs)("div", {
          className: AF()("AddFriendBodyOverlay", `AddFriendBodyOverlay${zF}`),
          children: ["Loading" === zF && (0, rF.jsx)(bF.b, {}), "Success" === zF && (0, rF.jsx)(oF.b, {
            name: "check"
          }), "Error" === zF && JF]
        }), (0, rF.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, rF.jsx)(uF.b, {
            className: "PlayerSearchInput",
            domRef: kF,
            maxLength: 32,
            placeholderText: sF,
            ariaLabel: sF,
            stopPropagation: !1,
            onValueChange: FF => {
              YF(FF)
            },
            onEnter: VF
          }), (0, rF.jsxs)(iF.e, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== zF || "" === QF.trim(),
            onClick: VF,
            children: [(0, rF.jsx)(oF.b, {
              name: IF
            }), " ", cF]
          })]
        })]
      })
    }
  },
  39765: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => GF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1393),
      iF = IF(1625),
      bF = IF(1490);
    const oF = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      rF = ["unlisted", "public", "whitelist", "private"];

    function GF(FF) {
      let {
        visibility: cF,
        onPick: IF
      } = FF;
      const {
        t: sF
      } = (0, uF.F)(), GF = (0, KF.useRef)([]);
      return (0, bF.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": sF("worldSocial:whoCanJoin"),
        children: rF.map(((FF, KF) => {
          const uF = FF === cF;
          return (0, bF.jsxs)("button", {
            ref: FF => {
              GF.current[KF] = FF
            },
            type: "button",
            className: AF()("WorldSocialTile", {
              WorldSocialTileSelected: uF
            }),
            "aria-pressed": uF,
            tabIndex: uF ? 0 : -1,
            onKeyDown: FF => {
              ((FF, cF) => {
                const IF = "ArrowRight" === FF.key || "ArrowDown" === FF.key ? 1 : "ArrowLeft" === FF.key || "ArrowUp" === FF.key ? -1 : 0;
                var KF;
                0 !== IF && (FF.preventDefault(), null === (KF = GF.current[(cF + IF + rF.length) % rF.length]) || void 0 === KF || KF.focus())
              })(FF, KF)
            },
            onClick: () => {
              IF(FF)
            },
            children: [(0, bF.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, bF.jsx)(iF.b, {
                name: oF[FF]
              })
            }), (0, bF.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, bF.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: sF(`worldSocial:${FF}`)
              }), (0, bF.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: sF(`worldSocial:${FF}Description`)
              })]
            })]
          }, FF)
        }))
      })
    }
  },
  39780: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF
    });
    var KF = IF(1393),
      sF = IF(4121),
      AF = IF(5628),
      uF = IF(1490);

    function iF(FF) {
      let {
        mG: cF,
        children: IF,
        ...iF
      } = FF;
      const {
        t: bF
      } = (0, KF.F)();
      return (0, uF.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          cF.onChange(!cF.on)
        },
        children: (0, uF.jsx)(sF.g, {
          ...iF,
          opensProfileCard: !1,
          children: (0, uF.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: FF => {
              FF.stopPropagation()
            },
            children: [IF, (0, uF.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, uF.jsx)(AF.c, {
                checked: cF.on,
                disabled: !1,
                ariaLabel: bF("worldSocial:letJoin", {
                  playerName: iF.playerSocialPreview.name
                }),
                onChange: FF => {
                  cF.onChange(FF.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  39760: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => zF
    });
    var KF = IF(83),
      sF = IF(1393),
      AF = IF(2196),
      uF = IF(120),
      iF = IF(26),
      bF = IF(1745),
      oF = IF(4160),
      rF = IF(5562),
      GF = IF(36318),
      kF = IF(1714),
      QF = IF(1625),
      YF = IF(1490);

    function zF(FF) {
      let {
        worldCode: cF,
        message: IF,
        discordInvite: zF
      } = FF;
      const {
        t: BF
      } = (0, sF.F)(), {
        isTouchScreen: JF
      } = (0, iF.n)(["isTouchScreen"]), SF = uF.featureFlags.canUseInviteLinks, VF = (0, GF.j)(SF && null === IF), [tF, RF] = (0, oF.j)(), pF = (0, KF.useRef)(null);
      if (null !== IF) return (0, YF.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, YF.jsx)(QF.b, {
          name: "lock"
        }), (0, YF.jsx)("span", {
          children: IF
        })]
      });
      const fF = SF ? VF : cF,
        MF = JF && SF && (0, oF.c)();
      return (0, YF.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!SF && (0, YF.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: BF("worldSocial:worldCode")
        }), (0, YF.jsx)("input", {
          ref: pF,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== fF && void 0 !== fF ? fF : "",
          "aria-label": BF(SF ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: FF => {
            FF.currentTarget.select()
          }
        }), (0, YF.jsxs)(kF.e, {
          className: "WorldSocialCopy",
          disabled: null === fF,
          onClick: () => {
            null !== fF && (0, oF.g)(fF, {
              useShareSheet: MF,
              onOutcome: FF => {
                if ((0, bF.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== FF || SF ? FF : "code"
                  }), "copied" === FF) RF();
                else if ("failed" === FF) {
                  var cF;
                  null === (cF = pF.current) || void 0 === cF || cF.focus(), AF.j.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, YF.jsx)(QF.b, {
            name: tF ? "check" : MF ? "up-from-bracket" : "copy"
          }), " ", BF(tF ? "general:copied" : MF ? "worldSocial:share" : "general:copy")]
        }), zF && (0, YF.jsxs)(kF.e, {
          className: "WorldSocialCopy",
          onClick: rF.openDiscordInvite,
          children: [(0, YF.jsx)(QF.b, {
            name: "user-plus"
          }), " ", BF("general:invite")]
        })]
      })
    }
  },
  39774: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => QF,
      d: () => kF,
      f: () => GF
    });
    var KF = IF(718),
      sF = IF(1393),
      AF = IF(1910),
      uF = IF(4121),
      iF = IF(4070),
      bF = IF(1714),
      oF = IF(39780),
      rF = IF(1490);

    function GF(FF, cF) {
      var IF;
      return {
        isError: !1,
        name: FF,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== cF && void 0 !== cF ? cF : {},
        nameColour: null !== (IF = null === cF || void 0 === cF ? void 0 : cF.nameColour) && void 0 !== IF ? IF : KF.e,
        location: {
          status: "offline"
        }
      }
    }

    function kF(FF) {
      let {
        player: cF,
        isFriend: IF = !1,
        status: KF,
        showLocation: bF = void 0 === KF,
        mG: GF,
        onSendFriendRequest: kF,
        actions: QF,
        zIndex: YF
      } = FF;
      const {
        t: zF
      } = (0, sF.F)();
      let BF = KF;
      null !== GF && void 0 !== GF && GF.on && (BF = (0, rF.jsxs)(rF.Fragment, {
        children: [null !== KF && void 0 !== KF ? KF : (0, rF.jsx)(iF.b, {
          socialPreview: cF
        }), (0, rF.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", zF("worldSocial:canJoin")]
        })]
      }));
      const JF = {
        playerSocialPreview: cF,
        isFriend: IF,
        hideFriendBadge: !0,
        onFriendRemoved: IF ? FF => {
          AF.e.removeFriendFromState(FF)
        } : void 0,
        status: BF,
        showLocation: bF,
        onSendFriendRequest: kF,
        zIndex: YF
      };
      return GF ? (0, rF.jsx)(oF.e, {
        ...JF,
        mG: GF,
        children: QF
      }) : (0, rF.jsx)(uF.g, {
        ...JF,
        opensProfileCard: !1,
        children: QF || void 0
      })
    }

    function QF(FF) {
      let {
        row: cF,
        mG: IF,
        canInvite: KF,
        invited: AF,
        onInvite: uF,
        zIndex: iF
      } = FF;
      const {
        t: oF
      } = (0, sF.F)(), GF = "online" === cF.place ? bF.e : bF.h;
      return (0, rF.jsx)(kF, {
        player: cF.friend,
        isFriend: !0,
        status: "here" === cF.place ? oF("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        mG: IF,
        zIndex: iF,
        actions: KF && (0, rF.jsx)(GF, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: AF,
          onClick: uF,
          ariaLabel: `${oF("worldSocial:invite")} ${cF.friend.name}`,
          children: oF(AF ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  39748: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => bF,
      i: () => uF,
      j: () => oF
    });
    var KF = IF(83),
      sF = IF(5910),
      AF = IF(2196);

    function uF(FF) {
      const cF = {
        lobbyName: FF,
        answer: null,
        response: sF.e.getSocialSettings(FF)
      };
      return cF.response.then((FF => {
        cF.answer = FF
      })), cF
    }
    const iF = new Map;

    function bF(FF) {
      iF.set(FF.lobbyName, FF)
    }

    function oF(FF) {
      const [cF] = (0, KF.useState)((() => function(FF) {
        var cF;
        const IF = null !== (cF = iF.get(FF)) && void 0 !== cF ? cF : null;
        return null !== IF && void 0 !== IF && IF.answer && "error" in IF.answer ? null : IF
      }(FF))), [IF, uF] = (0, KF.useState)((() => null !== cF && void 0 !== cF && cF.answer && "settings" in cF.answer ? cF.answer.settings : null)), [bF, oF] = (0, KF.useState)(!0), [rF, GF] = (0, KF.useState)(null !== IF), kF = (0, KF.useRef)(IF);
      kF.current = IF;
      const QF = (0, KF.useRef)(0),
        YF = (0, KF.useRef)(0),
        zF = (0, KF.useRef)(!1),
        BF = (0, KF.useRef)(!0),
        JF = (0, KF.useCallback)((async cF => {
          const IF = ++QF.current,
            KF = await (null !== cF && void 0 !== cF ? cF : sF.e.getSocialSettings(FF));
          BF.current && IF === QF.current && (GF(!0), oF(!1), "error" in KF || uF(KF.settings))
        }), [FF]),
        SF = (0, KF.useCallback)((() => {
          oF(!0), JF()
        }), [JF]),
        VF = (0, KF.useCallback)((() => {
          YF.current > 0 ? zF.current = !0 : JF()
        }), [JF]);
      (0, KF.useEffect)((() => (BF.current = !0, iF.delete(FF), oF(!0), JF(null === cF || void 0 === cF ? void 0 : cF.response), () => {
        BF.current = !1
      })), [JF, FF, cF]);
      const tF = FF => {
        QF.current++, oF(!1), kF.current = FF, uF(FF)
      };
      return {
        settings: IF,
        loading: bF,
        answered: rF,
        retry: SF,
        refresh: VF,
        change: async function(cF, IF) {
          let {
            quiet: KF = !1,
            onAnswer: uF
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const iF = kF.current;
          if (null === iF) return !1;
          tF(IF(iF)), YF.current > 0 && (zF.current = !0), YF.current++;
          const bF = await sF.e.setSocialSettings(FF, cF);
          YF.current--;
          const oF = !("error" in bF);
          if (!BF.current) return oF;
          if (null === uF || void 0 === uF || uF(bF), KF);
          else if ("error" in bF) AF.j.showMessage({
            translationKey: bF.error
          });
          else
            for (const FF of bF.notFound) AF.j.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: FF
              }
            });
          if (YF.current > 0) return oF;
          const rF = zF.current;
          return zF.current = !1, !rF && "settings" in bF ? tF(bF.settings) : (rF || tF(iF), JF()), oF
        }
      }
    }
  },
  39789: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      f: () => AF
    });
    var KF = IF(727);
    const sF = new Map;

    function AF(FF, cF) {
      var IF;
      const KF = null !== (IF = sF.get(FF)) && void 0 !== IF ? IF : new Map;
      KF.set(cF, Date.now()), sF.set(FF, KF)
    }

    function uF(FF) {
      const cF = sF.get(FF);
      if (!cF) return [];
      const IF = Date.now();
      for (const [sF, AF] of cF) IF - AF >= KF.o && cF.delete(sF);
      return [...cF.keys()]
    }
  },
  39751: (FF, cF, IF) => {
    function KF(FF, cF) {
      const IF = cF.toLowerCase();
      for (const KF of FF)
        if (KF.toLowerCase() === IF) return !0;
      return !1
    }

    function sF(FF, cF, IF) {
      const sF = [],
        AF = [],
        uF = [];
      for (const iF of FF) !iF.isError && iF.name && ("inGame" === iF.location.status && iF.location.inLobbyName === cF || KF(IF, iF.name) ? AF.push({
        friend: iF,
        place: "here"
      }) : "offline" === iF.location.status ? uF.push({
        friend: iF,
        place: "offline"
      }) : sF.push({
        friend: iF,
        place: "online"
      }));
      return [...sF, ...AF, ...uF]
    }

    function AF(FF, cF, IF) {
      const sF = [],
        AF = FF.flatMap((FF => "here" === FF.place ? [FF.friend.name] : []));
      for (const uF of [...AF, ...cF]) KF(sF, uF) || KF(IF, uF) || sF.push(uF);
      return sF
    }

    function uF(FF, cF) {
      return null === FF || void 0 === FF || !FF.canManage || KF(FF.whitelist, cF) ? "none" : "whitelist" === FF.visibility ? "required" : "quiet"
    }

    function iF(FF) {
      if (null === FF) return !0;
      const {
        visibility: cF
      } = FF;
      return "public" === cF || "unlisted" === cF || "whitelist" === cF && FF.canManage
    }

    function bF(FF, cF, IF) {
      if (IF) {
        const IF = cF.filter((cF => !KF(FF.whitelist, cF)));
        return {
          ...FF,
          whitelist: [...FF.whitelist, ...IF]
        }
      }
      return {
        ...FF,
        whitelist: FF.whitelist.filter((FF => !KF(cF, FF)))
      }
    }

    function oF(FF, cF) {
      const IF = [];
      for (let KF = 0; KF < FF.length; KF += cF) IF.push(FF.slice(KF, KF + cF));
      return IF
    }
    IF.d(cF, {
      d: () => iF,
      f: () => AF,
      h: () => sF,
      j: () => KF,
      m: () => oF,
      n: () => uF,
      q: () => bF
    })
  },
  39989: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(83),
      sF = IF(3761);

    function AF() {
      const FF = (0, sF.e)("lobbyLeaderboardInfo");
      return (0, KF.useMemo)((() => function(FF) {
        if (null === FF) return null;
        const cF = Object.entries(FF),
          IF = cF.filter((FF => {
            let [, cF] = FF;
            return void 0 !== cF
          }));
        if (IF.length === cF.length) return FF;
        const KF = Object.fromEntries(IF),
          sF = Object.keys(FF).filter((FF => !Object.hasOwn(KF, FF)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sF.join(", ")}`), KF
      }(FF)), [FF])
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);