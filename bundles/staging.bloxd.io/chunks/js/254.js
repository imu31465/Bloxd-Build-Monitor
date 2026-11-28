export const id = 254;
export const ids = [254];
export const modules = {
  43049: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      LobbyManageView: () => jZ
    });
    var eJ = cJ(45),
      sJ = cJ(1572),
      nJ = cJ(38500),
      WJ = cJ(3496),
      PJ = cJ(3503),
      xJ = cJ(3482),
      FJ = cJ(38141);

    function iJ() {
      const [JJ, ZJ] = (0, eJ.useState)(new Map);
      return {
        get: ZJ => JJ.get(ZJ),
        hold: (0, eJ.useCallback)(((JJ, cJ, eJ) => {
          ZJ((ZJ => new Map(ZJ).set(JJ, cJ))), eJ.then((() => {
            ZJ((ZJ => {
              const cJ = new Map(ZJ);
              return cJ.delete(JJ), cJ
            }))
          }))
        }), [])
      }
    }
    var hJ = cJ(1116),
      SJ = cJ.n(hJ),
      RJ = cJ(1201),
      CJ = cJ(1409),
      tJ = cJ(1400),
      gJ = cJ(3829),
      pJ = cJ(4317),
      qJ = cJ(4764);
    var jJ = cJ(2132),
      IJ = cJ(1536),
      wJ = cJ(38147),
      LJ = cJ(3824),
      AJ = cJ(3924),
      bJ = cJ(38268),
      EJ = cJ(4426),
      HJ = cJ(378);

    function aJ(JJ, ZJ, cJ) {
      return ZJ.map((ZJ => {
        if ("string" === typeof ZJ) return ZJ;
        const eJ = "str" in ZJ ? ZJ.str : ZJ;
        return "string" === typeof eJ ? eJ : "entityName" in eJ ? eJ.entityName : "translationKey" in eJ ? JJ(eJ.translationKey, (0, RJ.p)(eJ.params, cJ)) : ""
      })).join("")
    }

    function vJ(JJ, ZJ, cJ, eJ, sJ) {
      return sJ - eJ < 6e4 ? JJ(`${cJ}JustNow`) : JJ(cJ, {
        time: (0, HJ.fb)((0, RJ.l)(ZJ, cJ), eJ, sJ)
      })
    }
    var zJ = cJ(2046),
      QJ = cJ(1803),
      VJ = cJ(1317);

    function GJ(JJ) {
      let {
        status: ZJ
      } = JJ;
      return (0, VJ.jsx)("span", {
        className: SJ()("LobbyManageStatus", {
          LobbyManageStatusRefused: !ZJ.ok
        }),
        children: (0, VJ.jsx)(zJ.b, {
          text: ZJ.text
        })
      })
    }

    function kJ(JJ) {
      let {
        names: ZJ,
        cap: cJ,
        filterFrom: sJ,
        moreLabel: nJ,
        reveal: WJ = null,
        renderRow: PJ
      } = JJ;
      const {
        t: xJ
      } = (0, RJ.y)(), [FJ, iJ] = (0, eJ.useState)(!1), [hJ, SJ] = (0, eJ.useState)(""), tJ = FJ || null !== WJ && ZJ.indexOf(WJ) >= cJ, pJ = (tJ || ZJ.length <= cJ) && null !== sJ && ZJ.length > sJ, qJ = hJ.trim().toLowerCase();
      let jJ = tJ ? ZJ : ZJ.slice(0, cJ);
      return pJ && "" !== qJ && (jJ = jJ.filter((JJ => JJ.toLowerCase().includes(qJ)))), (0, VJ.jsxs)(VJ.Fragment, {
        children: [pJ && (0, VJ.jsx)(QJ.d, {
          className: "LobbyManageFilter",
          placeholderText: xJ("lobbyManage:findName"),
          ariaLabel: xJ("lobbyManage:findName"),
          onValueChange: JJ => {
            SJ(JJ)
          }
        }), jJ.length > 0 && (0, VJ.jsx)("div", {
          className: "PlayerRows",
          children: jJ.map(((JJ, ZJ) => PJ(JJ, jJ.length - ZJ)))
        }), !tJ && ZJ.length > cJ && (0, VJ.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, VJ.jsx)(gJ.c, {
            label: (0, VJ.jsxs)(VJ.Fragment, {
              children: [nJ, " ", (0, VJ.jsx)(CJ.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              iJ(!0)
            }
          })
        })]
      })
    }

    function dJ(JJ) {
      let {
        value: ZJ,
        placeholder: cJ,
        ariaLabel: sJ,
        maxLength: nJ,
        wide: WJ = !1,
        onSave: PJ
      } = JJ;
      const xJ = (0, eJ.useRef)(null),
        [FJ, iJ] = (0, eJ.useState)(0),
        hJ = (0, eJ.useRef)(!0),
        RJ = (0, eJ.useRef)(null),
        CJ = (0, eJ.useRef)({
          value: ZJ,
          onSave: PJ
        });
      CJ.current = {
        value: ZJ,
        onSave: PJ
      };
      const tJ = () => {
        const JJ = RJ.current;
        RJ.current = null, null !== JJ && JJ !== CJ.current.value && CJ.current.onSave(JJ).then((() => {
          hJ.current && iJ((JJ => JJ + 1))
        }))
      };
      return (0, eJ.useEffect)((() => {
        null === RJ.current && xJ.current && (xJ.current.value = ZJ)
      }), [ZJ, FJ]), (0, eJ.useEffect)((() => () => {
        hJ.current = !1, tJ()
      }), []), (0, VJ.jsx)("div", {
        className: SJ()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: WJ
        }),
        onBlur: tJ,
        children: (0, VJ.jsx)(QJ.d, {
          domRef: xJ,
          defaultValue: ZJ,
          placeholderText: cJ,
          ariaLabel: sJ,
          maxLength: nJ,
          onValueChange: JJ => {
            RJ.current = JJ
          },
          onEnter: tJ
        })
      })
    }
    const MJ = ["mod", "coOwner"],
      YJ = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function uJ(JJ) {
      var ZJ, cJ, nJ;
      let {
        name: WJ,
        place: PJ,
        openedIn: xJ,
        isYou: FJ,
        manage: hJ,
        hiddenNames: SJ,
        zIndex: tJ
      } = JJ;
      const {
        t: gJ,
        selectedLanguage: pJ
      } = (0, RJ.y)(), [qJ, jJ] = (0, eJ.useState)(null), {
        state: HJ
      } = hJ, zJ = `player:${WJ}`, QJ = (0, wJ.i)(PJ, null !== HJ.gamemodes), kJ = hJ.statusOf(zJ), dJ = hJ.isPending(zJ), uJ = iJ(), OJ = Date.now(), KJ = JJ => {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = (JJ => HJ.roles.find((ZJ => ZJ.role === JJ)))(JJ)) || void 0 === cJ ? void 0 : cJ.label) && void 0 !== ZJ ? ZJ : JJ
      }, lJ = JJ => {
        const ZJ = YJ[JJ];
        return void 0 === ZJ ? void 0 : gJ(ZJ)
      }, NJ = "here" === PJ.section || "away" === PJ.section ? PJ.player : null, yJ = null !== (ZJ = uJ.get("role")) && void 0 !== ZJ ? ZJ : null === NJ || void 0 === NJ ? void 0 : NJ.role, DJ = "here" === PJ.section ? PJ.player.id : null, {
        playerSocialPreview: BJ,
        isFriend: rJ
      } = null === DJ ? {
        playerSocialPreview: (0, bJ.j)(WJ, null),
        isFriend: !1
      } : (0, AJ.d)(DJ, WJ), mJ = function() {
        hJ.send(...arguments)
      }, fJ = (JJ, ZJ) => {
        uJ.hold("role", JJ, hJ.send({
          type: "setRole",
          name: WJ,
          role: JJ
        }, zJ, ZJ))
      };
      let XJ = null;
      if ("ban" === (null === qJ || void 0 === qJ ? void 0 : qJ.kind)) XJ = gJ("lobbyManageEntry:banConfirm", {
        playerName: WJ
      });
      else if ("role" === (null === qJ || void 0 === qJ ? void 0 : qJ.kind)) {
        var UJ;
        XJ = `${gJ("lobbyManage:roleConfirm",{playerName:WJ,role:KJ(qJ.role)})} ${null!==(UJ=lJ(qJ.role))&&void 0!==UJ?UJ:""}`
      } else if (kJ) XJ = (0, VJ.jsx)(GJ, {
        status: kJ
      });
      else if (FJ) XJ = gJ("lobbyManage:you");
      else if ("here" === PJ.section) "none" === PJ.player.role && OJ - PJ.player.at < 6e5 && (XJ = vJ(gJ, pJ.code, "lobbyManage:joinedAgo", PJ.player.at, OJ));
      else if ("away" === PJ.section) {
        if (PJ.player.at > 0) {
          const JJ = "kicked" === PJ.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          XJ = vJ(gJ, pJ.code, JJ, PJ.player.at, OJ)
        }
      } else "banned" === PJ.section ? null !== PJ.bannedAt && (XJ = vJ(gJ, pJ.code, "lobbyManage:bannedAgo", PJ.bannedAt, OJ)) : "banned" === xJ && (XJ = gJ("lobbyManageEntry:unbanned"));
      return (0, VJ.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": WJ,
        children: (0, VJ.jsxs)(LJ.d, {
          playerSocialPreview: BJ,
          isFriend: rJ,
          status: XJ,
          opensProfileCard: !FJ && (0, AJ.h)(!0, WJ, SJ),
          zIndex: tJ,
          children: [null !== qJ && (0, VJ.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === qJ.kind && (0, VJ.jsxs)(IJ.Q, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                jJ(null), mJ({
                  type: "ban",
                  name: WJ
                }, zJ)
              },
              children: [(0, VJ.jsx)(CJ.e, {
                name: "gavel"
              }), (0, VJ.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: gJ("lobbyManageEntry:ban")
              })]
            }), "role" === qJ.kind && (0, VJ.jsx)(IJ.e, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: qJ.role
              },
              onClick: () => {
                jJ(null), fJ(qJ.role)
              },
              children: gJ("lobbyManage:makeRole", {
                role: KJ(qJ.role)
              })
            }), (0, VJ.jsx)(IJ.i, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                jJ(null)
              },
              children: gJ("general:cancel")
            })]
          }), null === qJ && (0, VJ.jsxs)(VJ.Fragment, {
            children: [(0, VJ.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [QJ.gamemode && null !== NJ && (0, VJ.jsx)(EJ.d, {
                options: (null !== (cJ = HJ.gamemodes) && void 0 !== cJ ? cJ : []).map((JJ => ({
                  value: JJ.value,
                  label: aJ(gJ, JJ.label, SJ)
                }))),
                value: null !== (nJ = uJ.get("gamemode")) && void 0 !== nJ ? nJ : NJ.gamemode,
                disabled: dJ,
                revealOnOpen: !0,
                onChange: JJ => {
                  (0, sJ.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: JJ.value
                  }), uJ.hold("gamemode", JJ.value, hJ.send({
                    type: "setGamemode",
                    name: WJ,
                    gamemode: JJ.value
                  }, zJ))
                }
              }), QJ.roles.length > 0 && null !== NJ && (0, VJ.jsx)(EJ.d, {
                options: [...HJ.roles].reverse().filter((JJ => QJ.roles.includes(JJ.role))).map((JJ => ({
                  value: JJ.role,
                  label: JJ.label
                }))),
                value: "none" === yJ ? void 0 : yJ,
                placeholder: gJ("lobbyManageEntry:giveRole"),
                disabled: dJ,
                revealOnOpen: !0,
                onChange: JJ => {
                  var ZJ;
                  (ZJ = JJ.value) !== (null === NJ || void 0 === NJ ? void 0 : NJ.role) && (MJ.includes(ZJ) ? jJ({
                    kind: "role",
                    role: ZJ
                  }) : ((0, sJ.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: ZJ
                  }), fJ(ZJ, lJ(ZJ))))
                }
              }), null !== QJ.fixedRole && (0, VJ.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: KJ(QJ.fixedRole)
              })]
            }), (0, VJ.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [QJ.kick && (0, VJ.jsxs)(IJ.i, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${gJ("lobbyManageEntry:kick")} ${WJ}`,
                disabled: dJ,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  mJ({
                    type: "kick",
                    name: WJ
                  }, zJ)
                },
                children: [(0, VJ.jsx)(CJ.e, {
                  name: "person-falling-burst"
                }), (0, VJ.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: gJ("lobbyManageEntry:kick")
                })]
              }), QJ.ban && (0, VJ.jsxs)(IJ.S, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${gJ("lobbyManageEntry:ban")} ${WJ}`,
                disabled: dJ,
                padDestructive: !0,
                onClick: () => {
                  jJ({
                    kind: "ban"
                  })
                },
                children: [(0, VJ.jsx)(CJ.e, {
                  name: "gavel"
                }), (0, VJ.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: gJ("lobbyManageEntry:ban")
                })]
              }), QJ.unban && (0, VJ.jsxs)(IJ.i, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${gJ("lobbyManageEntry:unban")} ${WJ}`,
                disabled: dJ,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  mJ({
                    type: "unban",
                    name: WJ
                  }, zJ)
                },
                children: [(0, VJ.jsx)(CJ.e, {
                  name: "user-unlock"
                }), (0, VJ.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: gJ("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function OJ(JJ) {
      var ZJ, cJ, sJ, nJ;
      let {
        manage: WJ,
        focusRequest: PJ,
        onFocused: xJ
      } = JJ;
      const {
        t: FJ
      } = (0, RJ.y)(), iJ = (0, jJ.g)("players"), hJ = (0, jJ.g)("hiddenPlayerNames"), SJ = (0, eJ.useRef)(null), {
        state: tJ
      } = WJ, pJ = null === iJ.localId ? null : null !== (ZJ = null === (cJ = iJ.byId[iJ.localId]) || void 0 === cJ ? void 0 : cJ.name) && void 0 !== ZJ ? ZJ : null, [qJ] = (0, eJ.useState)((() => (0, wJ.v)(tJ, pJ))), LJ = (0, wJ.p)(qJ, tJ, pJ), [AJ, bJ] = (0, eJ.useState)(!1), EJ = (0, wJ.f)(tJ, pJ), HJ = WJ.statusOf("kickAll");
      (0, eJ.useEffect)((() => {
        var JJ, ZJ;
        if (null === PJ) return;
        const cJ = null === (JJ = SJ.current) || void 0 === JJ ? void 0 : JJ.querySelector(`[data-lobby-manage-row="${CSS.escape(PJ.name)}"]`);
        null === cJ || void 0 === cJ || cJ.scrollIntoView({
          block: "center"
        }), null === cJ || void 0 === cJ || null === (ZJ = cJ.querySelector(".ProfilePreview")) || void 0 === ZJ || ZJ.focus({
          preventScroll: !0
        }), xJ(PJ.seq)
      }), [null === PJ || void 0 === PJ ? void 0 : PJ.seq]);
      const aJ = JJ => (ZJ, cJ) => (0, VJ.jsx)(uJ, {
        name: ZJ,
        place: (0, wJ.b)(tJ, ZJ),
        openedIn: JJ,
        isYou: ZJ === pJ,
        manage: WJ,
        hiddenNames: hJ,
        zIndex: cJ
      }, ZJ);
      return (0, VJ.jsxs)("div", {
        ref: SJ,
        className: "LobbyManagePage",
        children: [LJ.here.length > 0 && (0, VJ.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, VJ.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, VJ.jsx)(gJ.c, {
              label: FJ("lobbyManage:here"),
              meta: tJ.here.length
            }), EJ >= wJ.r && !AJ && (0, VJ.jsxs)(IJ.S, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: WJ.isPending("kickAll"),
              onClick: () => {
                bJ(!0)
              },
              children: [(0, VJ.jsx)(CJ.e, {
                name: "person-falling-burst"
              }), " ", FJ("lobbyManage:kickAll")]
            })]
          }), AJ && EJ >= wJ.r && (0, VJ.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, VJ.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: FJ("lobbyManage:kickAllConfirm", {
                count: EJ
              })
            }), (0, VJ.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, VJ.jsx)(IJ.Q, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  bJ(!1), WJ.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: FJ("lobbyManage:kickAll")
              }), (0, VJ.jsx)(IJ.i, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  bJ(!1)
                },
                children: FJ("general:cancel")
              })]
            })]
          }), HJ && (0, VJ.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, VJ.jsx)(GJ, {
              status: HJ
            })
          }), (0, VJ.jsx)(kJ, {
            names: LJ.here,
            cap: LJ.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: aJ("here")
          })]
        }), LJ.away.length > 0 && (0, VJ.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, VJ.jsx)(gJ.c, {
            label: FJ("lobbyManage:notHere"),
            meta: LJ.away.length
          }), (0, VJ.jsx)(kJ, {
            names: LJ.away,
            cap: 5,
            filterFrom: null,
            moreLabel: FJ("lobbyManage:allCount", {
              count: LJ.away.length
            }),
            reveal: null !== (sJ = null === PJ || void 0 === PJ ? void 0 : PJ.name) && void 0 !== sJ ? sJ : null,
            renderRow: aJ("away")
          })]
        }), LJ.banned.length > 0 && (0, VJ.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, VJ.jsx)(gJ.c, {
            label: FJ("lobbyManage:banned"),
            meta: LJ.banned.length
          }), (0, VJ.jsx)(kJ, {
            names: LJ.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: FJ("lobbyManage:allCount", {
              count: LJ.banned.length
            }),
            reveal: null !== (nJ = null === PJ || void 0 === PJ ? void 0 : PJ.name) && void 0 !== nJ ? nJ : null,
            renderRow: aJ("banned")
          })]
        })]
      })
    }
    var KJ = cJ(5438),
      lJ = cJ(1757),
      NJ = cJ(38252),
      yJ = cJ(38263),
      DJ = cJ(38261),
      BJ = cJ(38257),
      rJ = cJ(38283),
      mJ = cJ(38275),
      fJ = cJ(38281);

    function XJ(JJ) {
      const ZJ = new Set;
      for (const cJ of JJ) ZJ.add(cJ.toLowerCase());
      return ZJ
    }

    function UJ(JJ) {
      var ZJ, cJ;
      let {
        state: sJ,
        lobbyName: nJ,
        listed: WJ,
        isListed: PJ,
        xI: xJ,
        qE: FJ,
        statusOf: iJ
      } = JJ;
      const {
        t: hJ,
        selectedLanguage: SJ
      } = (0, RJ.y)(), CJ = (0, lJ.l)(), tJ = (0, jJ.g)("players"), pJ = null === tJ.localId ? null : null !== (ZJ = null === (cJ = tJ.byId[tJ.localId]) || void 0 === cJ ? void 0 : cJ.name) && void 0 !== ZJ ? ZJ : null, qJ = (0, eJ.useMemo)((() => (0, BJ.i)(CJ.friends, nJ, sJ.here.map((JJ => JJ.name)))), [CJ.friends, nJ, sJ.here]), IJ = new Map(qJ.map((JJ => [JJ.friend.name.toLowerCase(), JJ]))), wJ = function(JJ) {
        let {
          refused: ZJ,
          listed: cJ,
          here: eJ,
          friends: sJ,
          excluded: nJ
        } = JJ;
        const WJ = XJ(nJ),
          PJ = JJ => JJ.filter((JJ => {
            const ZJ = JJ.toLowerCase();
            return !WJ.has(ZJ) && (WJ.add(ZJ), !0)
          }));
        return {
          added: [],
          refused: PJ(ZJ),
          listed: PJ(cJ),
          suggested: PJ([...eJ, ...sJ])
        }
      }({
        refused: sJ.refused.map((JJ => JJ.name)),
        listed: WJ,
        here: sJ.here.map((JJ => JJ.name)),
        friends: qJ.flatMap((JJ => "here" === JJ.place ? [] : [JJ.friend.name])),
        excluded: [...null === pJ ? [] : [pJ], ...[...sJ.here, ...sJ.away].flatMap((JJ => "none" === JJ.role || (0, BJ.l)(WJ, JJ.name) ? [] : [JJ.name]))]
      }), [LJ] = (0, eJ.useState)(wJ), [EJ, HJ] = (0, eJ.useState)([]), aJ = function(JJ, ZJ, cJ) {
        const eJ = XJ(cJ),
          sJ = XJ([...cJ, ...JJ.refused, ...JJ.listed, ...JJ.suggested]),
          nJ = cJ => [...JJ[cJ].filter((JJ => !eJ.has(JJ.toLowerCase()))), ...ZJ[cJ].filter((JJ => {
            const ZJ = JJ.toLowerCase();
            return !sJ.has(ZJ) && (sJ.add(ZJ), !0)
          }))];
        return {
          added: [...cJ],
          refused: nJ("refused"),
          listed: nJ("listed"),
          suggested: nJ("suggested")
        }
      }(LJ, wJ, EJ), zJ = (JJ, ZJ) => {
        var cJ, eJ;
        const nJ = JJ.toLowerCase(),
          WJ = IJ.get(nJ),
          FJ = sJ.here.find((JJ => JJ.name.toLowerCase() === nJ)),
          RJ = sJ.refused.find((JJ => JJ.name.toLowerCase() === nJ)),
          CJ = null !== (cJ = null === iJ || void 0 === iJ ? void 0 : iJ(JJ)) && void 0 !== cJ ? cJ : null;
        let tJ = null;
        CJ ? tJ = (0, VJ.jsx)(GJ, {
          status: CJ
        }) : RJ ? tJ = vJ(hJ, SJ.code, "lobbyManage:triedToJoinAgo", RJ.at, Date.now()) : WJ && FJ ? tJ = hJ("lobbyManage:friendHere") : WJ ? tJ = "online" === WJ.place ? hJ("lobbyManage:friendOnline") : hJ("lobbyManage:friend") : FJ && (tJ = hJ("lobbyManage:hereStatus"));
        let gJ = null !== (eJ = null === WJ || void 0 === WJ ? void 0 : WJ.friend) && void 0 !== eJ ? eJ : (0, bJ.j)(JJ, null);
        return !WJ && null !== FJ && void 0 !== FJ && FJ.id && (gJ = (0, AJ.d)(FJ.id, FJ.name).playerSocialPreview), (0, VJ.jsx)(mJ.c, {
          playerSocialPreview: gJ,
          isFriend: void 0 !== WJ,
          hideFriendBadge: !0,
          status: tJ,
          zIndex: ZJ,
          rh: {
            on: PJ(JJ),
            onChange: ZJ => {
              xJ(JJ, ZJ)
            }
          }
        }, nJ)
      }, QJ = [...aJ.added, ...aJ.refused];
      return (0, VJ.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, VJ.jsx)(gJ.c, {
          label: hJ("worldSocial:whitelist"),
          meta: WJ.length
        }), (0, VJ.jsx)(fJ.b, {
          label: hJ("lobbyManage:add"),
          icon: "user-check",
          placeholder: hJ("socialBar:enterPlayerName"),
          onSubmit: async JJ => {
            const ZJ = await FJ(JJ);
            return ZJ.ok && HJ((ZJ => [JJ, ...ZJ])), ZJ
          }
        }), QJ.length > 0 && (0, VJ.jsx)("div", {
          className: "PlayerRows",
          children: QJ.map(((JJ, ZJ) => zJ(JJ, QJ.length - ZJ)))
        }), (0, VJ.jsx)(kJ, {
          names: aJ.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: hJ("lobbyManage:allOnWhitelist", {
            count: aJ.listed.length
          }),
          renderRow: zJ
        }), (0, VJ.jsx)(kJ, {
          names: aJ.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: hJ("lobbyManage:allCount", {
            count: aJ.suggested.length
          }),
          renderRow: zJ
        })]
      })
    }

    function TJ(JJ) {
      let {
        manage: ZJ,
        listing: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, RJ.y)(), nJ = (JJ, cJ) => ((0, sJ.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: JJ
      }), ZJ.send({
        type: "setListing",
        field: JJ,
        value: cJ
      }, `listing:${JJ}`)), WJ = JJ => {
        const cJ = ZJ.statusOf(`listing:${JJ}`);
        return cJ && !cJ.ok && (0, VJ.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, VJ.jsx)(GJ, {
            status: cJ
          })
        })
      };
      return (0, VJ.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, VJ.jsx)(gJ.c, {
          label: eJ("lobbyManage:inWorldsList")
        }), (0, VJ.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, VJ.jsx)("div", {
            className: "SliderText",
            children: eJ("lobbyManage:description")
          }), (0, VJ.jsx)(dJ, {
            value: cJ.description,
            ariaLabel: eJ("lobbyManage:description"),
            wide: !0,
            onSave: JJ => nJ("description", JJ)
          })]
        }), WJ("description"), (0, VJ.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, VJ.jsx)("div", {
            className: "SliderText",
            children: eJ("lobbyManage:emojis")
          }), (0, VJ.jsx)(dJ, {
            value: cJ.emojis,
            ariaLabel: eJ("lobbyManage:emojis"),
            onSave: JJ => nJ("emojis", JJ)
          })]
        }), WJ("emojis"), (0, VJ.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, VJ.jsx)("div", {
            className: "SliderText",
            children: eJ("lobbyManage:colour")
          }), (0, VJ.jsx)(oJ, {
            value: cJ.colour,
            ariaLabel: eJ("lobbyManage:colour"),
            onSave: JJ => {
              nJ("colour", JJ)
            }
          })]
        }), WJ("colour")]
      })
    }

    function oJ(JJ) {
      let {
        value: ZJ,
        ariaLabel: cJ,
        onSave: sJ
      } = JJ;
      const nJ = (0, eJ.useRef)(null),
        WJ = (0, eJ.useRef)({
          value: ZJ,
          onSave: sJ
        });
      WJ.current = {
        value: ZJ,
        onSave: sJ
      };
      const PJ = (0, eJ.useRef)(null),
        xJ = (0, eJ.useRef)(!1),
        FJ = JJ => {
          xJ.current && JJ.value !== WJ.current.value && JJ.value !== PJ.current && (PJ.current = JJ.value, WJ.current.onSave(JJ.value))
        };
      return (0, eJ.useEffect)((() => {
        nJ.current && document.activeElement !== nJ.current && (nJ.current.value = ZJ)
      }), [ZJ]), (0, eJ.useEffect)((() => {
        const JJ = nJ.current,
          ZJ = () => {
            FJ(JJ)
          };
        return JJ.addEventListener("change", ZJ), () => {
          JJ.removeEventListener("change", ZJ), FJ(JJ)
        }
      }), []), (0, VJ.jsx)("input", {
        ref: nJ,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: ZJ,
        "aria-label": cJ,
        onInput: () => {
          xJ.current = !0
        },
        onBlur: JJ => {
          FJ(JJ.currentTarget)
        }
      })
    }

    function JZ(JJ) {
      let {
        manage: ZJ
      } = JJ;
      const {
        lobbyName: cJ,
        shownLobbyName: eJ
      } = (0, jJ.g)("connectedGame");
      return ZJ.state.you.canSetVisibility && null !== cJ ? (0, VJ.jsx)(cZ, {
        manage: ZJ,
        lobbyName: cJ,
        worldCode: null !== eJ && void 0 !== eJ ? eJ : cJ
      }, cJ) : (0, VJ.jsx)(eZ, {
        manage: ZJ,
        lobbyName: null !== cJ && void 0 !== cJ ? cJ : ""
      })
    }

    function ZZ(JJ) {
      return JJ.map((JJ => JJ.toLowerCase())).sort().join(",")
    }

    function cZ(JJ) {
      var ZJ;
      let {
        manage: cJ,
        lobbyName: nJ,
        worldCode: WJ
      } = JJ;
      const {
        t: PJ
      } = (0, RJ.y)(), {
        settings: xJ,
        loading: FJ,
        change: iJ,
        retry: hJ,
        refresh: SJ
      } = (0, NJ.j)(nJ), CJ = (0, lJ.l)(), {
        state: pJ
      } = cJ, qJ = (0, eJ.useRef)(xJ);
      qJ.current = xJ;
      const jJ = ZZ(null !== (ZJ = pJ.whitelist) && void 0 !== ZJ ? ZJ : []),
        wJ = null !== pJ.whitelist;
      (0, eJ.useEffect)((() => {
        const JJ = qJ.current;
        null !== JJ && (JJ.visibility !== pJ.visibility || wJ && ZZ(JJ.whitelist) !== jJ) && SJ()
      }), [pJ.visibility, jJ, wJ, SJ]);
      const LJ = async (JJ, ZJ) => {
        let cJ = null;
        return await iJ(JJ, ZJ, {
          quiet: !0,
          onAnswer: JJ => {
            cJ = JJ
          }
        }), cJ
      }, AJ = (JJ, ZJ) => {
        null !== ZJ && "error" in ZJ && cJ.showStatus(JJ, {
          ok: !1,
          text: [PJ(ZJ.error)]
        })
      }, bJ = async JJ => {
        if (null === xJ || JJ === xJ.visibility) return;
        (0, sJ.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: JJ
        });
        const ZJ = "whitelist" === JJ ? (0, BJ.h)((0, BJ.i)(CJ.friends, nJ, pJ.here.map((JJ => JJ.name))), (0, rJ.b)(nJ), xJ.whitelist) : [],
          cJ = await LJ({
            setVisibility: JJ
          }, (ZJ => ({
            ...ZJ,
            visibility: JJ
          })));
        AJ("mode", cJ), null === cJ || "error" in cJ || await (async JJ => {
          for (const ZJ of (0, BJ.m)(JJ, KJ.B))
            if (!await iJ({
                whitelistAdd: ZJ
              }, (JJ => (0, BJ.s)(JJ, ZJ, !0)))) return !1;
          return !0
        })(ZJ)
      }, EJ = (0, eJ.useMemo)((() => {
        var JJ;
        if (null === xJ) return [];
        const ZJ = null !== (JJ = pJ.whitelist) && void 0 !== JJ ? JJ : [];
        return [...ZJ.filter((JJ => (0, BJ.l)(xJ.whitelist, JJ))), ...xJ.whitelist.filter((JJ => !(0, BJ.l)(ZJ, JJ)))]
      }), [xJ, pJ.whitelist]), HJ = cJ.statusOf("mode");
      return (0, VJ.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, VJ.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, VJ.jsx)(gJ.c, {
            label: PJ("worldSocial:whoCanJoin")
          }), null === xJ && FJ && (0, VJ.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, VJ.jsx)(tJ.d, {})
          }), null === xJ && !FJ && (0, VJ.jsx)(IJ.i, {
            className: "SmallTextLight",
            onClick: hJ,
            children: PJ("worldSocial:loadFailed")
          }), null !== xJ && (0, VJ.jsx)(yJ.d, {
            visibility: xJ.visibility,
            onPick: JJ => {
              bJ(JJ)
            }
          }), HJ && (0, VJ.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, VJ.jsx)(GJ, {
              status: HJ
            })
          }), null !== xJ && "private" !== xJ.visibility && (0, VJ.jsx)(DJ.b, {
            worldCode: WJ,
            message: null
          })]
        }), "whitelist" === (null === xJ || void 0 === xJ ? void 0 : xJ.visibility) && (0, VJ.jsx)(UJ, {
          state: pJ,
          lobbyName: nJ,
          listed: EJ,
          isListed: JJ => (0, BJ.l)(xJ.whitelist, JJ),
          xI: (JJ, ZJ) => {
            (0, sJ.reportAnalyticsClick)(ZJ ? {
              id: "lobby_manage.whitelist_add",
              value: "rh"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), LJ(ZJ ? {
              whitelistAdd: [JJ]
            } : {
              whitelistRemove: JJ
            }, (cJ => (0, BJ.s)(cJ, [JJ], ZJ))).then((ZJ => {
              AJ(`whitelist:${JJ.toLowerCase()}`, ZJ)
            }))
          },
          qE: async JJ => {
            (0, sJ.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const ZJ = await LJ({
              whitelistAdd: [JJ]
            }, (ZJ => (0, BJ.s)(ZJ, [JJ], !0)));
            return null === ZJ ? {
              ok: !1,
              error: PJ("worldSocial:changeFailed")
            } : "error" in ZJ ? {
              ok: !1,
              error: PJ(ZJ.error)
            } : (0, BJ.l)(ZJ.notFound, JJ) ? {
              ok: !1,
              error: PJ("lobbyManage:noPlayerCalled", {
                playerName: JJ
              })
            } : {
              ok: !0
            }
          },
          statusOf: JJ => cJ.statusOf(`whitelist:${JJ.toLowerCase()}`)
        }), "public" === (null === xJ || void 0 === xJ ? void 0 : xJ.visibility) && null !== pJ.listing && (0, VJ.jsx)(TJ, {
          manage: cJ,
          listing: pJ.listing
        })]
      })
    }

    function eZ(JJ) {
      var ZJ;
      let {
        manage: cJ,
        lobbyName: eJ
      } = JJ;
      const {
        t: nJ
      } = (0, RJ.y)(), {
        state: WJ
      } = cJ, PJ = iJ(), xJ = null !== (ZJ = WJ.whitelist) && void 0 !== ZJ ? ZJ : [];
      return (0, VJ.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, VJ.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, VJ.jsx)(gJ.c, {
            label: nJ("worldSocial:whoCanJoin")
          }), (0, VJ.jsx)("div", {
            className: "LobbyManageModeText",
            children: nJ(`worldSocial:${WJ.visibility}`)
          })]
        }), "whitelist" === WJ.visibility && WJ.you.canEditWhitelist && (0, VJ.jsx)(UJ, {
          state: WJ,
          lobbyName: eJ,
          listed: xJ,
          isListed: JJ => {
            var ZJ;
            return null !== (ZJ = PJ.get(JJ.toLowerCase())) && void 0 !== ZJ ? ZJ : (0, BJ.l)(xJ, JJ)
          },
          xI: (JJ, ZJ) => {
            (0, sJ.reportAnalyticsClick)(ZJ ? {
              id: "lobby_manage.whitelist_add",
              value: "rh"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const eJ = JJ.toLowerCase();
            PJ.hold(eJ, ZJ, cJ.send(ZJ ? {
              type: "whitelistAdd",
              names: [JJ]
            } : {
              type: "whitelistRemove",
              name: JJ
            }, `whitelist:${eJ}`))
          },
          qE: async JJ => {
            (0, sJ.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const ZJ = await cJ.send({
              type: "whitelistAdd",
              names: [JJ]
            }, "whitelist-field");
            return ZJ.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, VJ.jsx)(zJ.b, {
                text: ZJ.message
              })
            }
          },
          statusOf: JJ => cJ.statusOf(`whitelist:${JJ.toLowerCase()}`)
        }), "public" === WJ.visibility && null !== WJ.listing && (0, VJ.jsx)(TJ, {
          manage: cJ,
          listing: WJ.listing
        })]
      })
    }
    var sZ = cJ(6009),
      nZ = cJ(1440);
    const WZ = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const PZ = (0, eJ.memo)((function(JJ) {
      var ZJ;
      let {
        rule: cJ,
        value: eJ,
        status: sJ,
        pending: nJ,
        hiddenNames: WJ,
        cV: PJ,
        onAction: xJ
      } = JJ;
      const {
        t: FJ
      } = (0, RJ.y)(), iJ = JJ => PJ(cJ, JJ), hJ = (JJ, ZJ) => {
        xJ(cJ, JJ, ZJ)
      }, SJ = aJ(FJ, cJ.label, WJ), CJ = cJ.info ? aJ(FJ, cJ.info, WJ) : void 0, tJ = cJ.placeholder ? aJ(FJ, cJ.placeholder, WJ) : void 0, gJ = (null !== (ZJ = cJ.options) && void 0 !== ZJ ? ZJ : []).map((JJ => ({
        value: JJ.value,
        label: aJ(FJ, JJ.label, WJ)
      }))), pJ = Math.max(0, ...gJ.map((JJ => function(JJ) {
        let ZJ = 0;
        for (const cJ of JJ) ZJ += WZ.test(cJ) ? 2 : 1;
        return ZJ
      }(JJ.label)))), qJ = sJ && (0, VJ.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, VJ.jsx)(GJ, {
          status: sJ
        })
      }), jJ = (0, VJ.jsxs)("div", {
        className: "SliderText",
        children: [SJ, void 0 !== CJ && (0, VJ.jsx)(nZ.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: CJ
        })]
      });
      return "toggle" === cJ.kind ? (0, VJ.jsxs)(VJ.Fragment, {
        children: [(0, VJ.jsx)(sZ.b, {
          label: SJ,
          checked: !0 === eJ,
          circleInfoText: CJ,
          disabled: nJ,
          onClick: iJ
        }), qJ]
      }) : "choice" === cJ.kind && gJ.length <= 3 ? (0, VJ.jsxs)(VJ.Fragment, {
        children: [(0, VJ.jsx)(sZ.c, {
          label: SJ,
          options: gJ,
          value: String(eJ),
          circleInfoText: CJ,
          onChange: iJ
        }), qJ]
      }) : (0, VJ.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [jJ, "choice" === cJ.kind && (0, VJ.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": pJ
          },
          children: (0, VJ.jsx)(EJ.d, {
            options: gJ,
            value: String(eJ),
            disabled: nJ,
            revealOnOpen: !0,
            onChange: JJ => {
              iJ(JJ.value)
            }
          })
        }), ("number" === cJ.kind || "text" === cJ.kind) && (0, VJ.jsx)(dJ, {
          value: null === eJ ? "" : String(eJ),
          placeholder: tJ,
          ariaLabel: SJ,
          onSave: JJ => {
            const ZJ = JJ.trim(),
              eJ = Number(ZJ);
            return iJ("number" === cJ.kind && "" !== ZJ && Number.isFinite(eJ) ? eJ : ZJ)
          }
        }), "action" === cJ.kind && (0, VJ.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [gJ.length > 3 && (0, VJ.jsx)(EJ.d, {
            options: gJ,
            value: {
              value: "",
              label: null !== tJ && void 0 !== tJ ? tJ : SJ
            },
            disabled: nJ,
            revealOnOpen: !0,
            onChange: JJ => {
              hJ(JJ.value)
            }
          }), gJ.length > 0 && gJ.length <= 3 && gJ.map((JJ => (0, VJ.jsx)(IJ.i, {
            className: "SmallTextLight",
            disabled: nJ,
            onClick: () => {
              hJ(JJ.value)
            },
            children: JJ.label
          }, JJ.value))), 0 === gJ.length && (0, VJ.jsx)(IJ.i, {
            className: "SmallTextLight",
            disabled: nJ,
            onClick: () => {
              hJ()
            },
            children: null !== tJ && void 0 !== tJ ? tJ : SJ
          })]
        }), "names" === cJ.kind && (0, VJ.jsx)(xZ, {
          names: Array.isArray(eJ) ? eJ : [],
          pending: nJ,
          onAction: hJ
        }), qJ]
      })
    }));

    function xZ(JJ) {
      let {
        names: ZJ,
        pending: cJ,
        onAction: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, RJ.y)(), WJ = (0, eJ.useRef)(null), [PJ, xJ] = (0, eJ.useState)(""), FJ = () => {
        const JJ = PJ.trim();
        "" !== JJ && (sJ(JJ, "add"), WJ.current && (WJ.current.value = ""), xJ(""))
      };
      return (0, VJ.jsxs)("div", {
        className: "LobbyManageNames",
        children: [ZJ.map((JJ => (0, VJ.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, VJ.jsx)("span", {
            className: "LobbyManageNameText",
            children: JJ
          }), (0, VJ.jsx)(IJ.i, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: nJ("lobbyManage:removeName", {
              name: JJ
            }),
            disabled: cJ,
            onClick: () => {
              sJ(JJ, "remove")
            },
            children: (0, VJ.jsx)(CJ.e, {
              name: "xmark"
            })
          })]
        }, JJ))), (0, VJ.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, VJ.jsx)(QJ.d, {
            domRef: WJ,
            placeholderText: nJ("lobbyManage:namePlaceholder"),
            ariaLabel: nJ("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: JJ => {
              xJ(JJ)
            },
            onEnter: FJ
          }), (0, VJ.jsx)(IJ.i, {
            className: "SmallTextLight",
            disabled: cJ || "" === PJ.trim(),
            onClick: FJ,
            children: nJ("lobbyManage:addHere")
          })]
        })]
      })
    }
    const FZ = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function iZ(JJ, ZJ) {
      return FZ.map((cJ => {
        let {
          group: eJ,
          title: sJ
        } = cJ;
        const nJ = JJ.filter((JJ => JJ.group === eJ && void 0 === JJ.parent)).map((cJ => {
          const eJ = !0 === ZJ(cJ) ? JJ.filter((JJ => JJ.parent === cJ.key)) : [];
          return {
            rule: cJ,
            children: eJ
          }
        }));
        return {
          group: eJ,
          title: sJ,
          items: nJ
        }
      }))
    }

    function hZ(JJ) {
      return JJ.flatMap((JJ => {
        let {
          items: ZJ
        } = JJ;
        return ZJ.flatMap((JJ => {
          let {
            rule: ZJ,
            children: cJ
          } = JJ;
          return [ZJ, ...cJ]
        }))
      }))
    }

    function SZ(JJ) {
      let {
        manage: ZJ,
        rowsShown: cJ
      } = JJ;
      const {
        t: nJ
      } = (0, RJ.y)(), WJ = (0, jJ.g)("hiddenPlayerNames"), {
        rules: PJ
      } = ZJ.state, xJ = iJ(), FJ = JJ => {
        const ZJ = xJ.get(JJ.key);
        return void 0 === ZJ ? JJ.value : ZJ
      }, hJ = iZ(PJ, FJ), [SJ] = (0, eJ.useState)((() => hZ(hJ).map((JJ => JJ.key)))), CJ = cJ === 1 / 0 ? null : new Set(SJ.slice(0, cJ)), tJ = JJ => null === CJ || CJ.has(JJ.key), {
        hold: pJ
      } = xJ, qJ = (0, eJ.useCallback)(((JJ, cJ) => {
        (0, sJ.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: JJ.key
        });
        const eJ = ZJ.send({
          type: "setRule",
          key: JJ.key,
          value: cJ
        }, `rule:${JJ.key}`);
        return pJ(JJ.key, cJ, eJ), eJ
      }), [ZJ, pJ]), IJ = (0, eJ.useCallback)(((JJ, cJ, eJ) => {
        (0, sJ.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: JJ.key
        }), ZJ.send({
          type: "ruleAction",
          key: JJ.key,
          ...void 0 === cJ ? {} : {
            arg: cJ
          },
          ...void 0 === eJ ? {} : {
            op: eJ
          }
        }, `rule:${JJ.key}`, void 0 === eJ ? nJ("lobbyManage:setJustNow") : void 0)
      }), [ZJ, nJ]), wJ = JJ => {
        const cJ = `rule:${JJ.key}`;
        return (0, VJ.jsx)(PZ, {
          rule: JJ,
          value: FJ(JJ),
          status: ZJ.statusOf(cJ),
          pending: ZJ.isPending(cJ),
          hiddenNames: WJ,
          cV: qJ,
          onAction: IJ
        }, JJ.key)
      };
      return (0, VJ.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: hJ.map((JJ => {
          let {
            group: ZJ,
            title: cJ,
            items: sJ
          } = JJ;
          const WJ = sJ.filter((JJ => {
            let {
              rule: ZJ
            } = JJ;
            return tJ(ZJ)
          }));
          return 0 === WJ.length ? null : (0, VJ.jsxs)(eJ.Fragment, {
            children: [(0, VJ.jsx)(gJ.c, {
              label: nJ(cJ)
            }), WJ.map((JJ => {
              let {
                rule: ZJ,
                children: cJ
              } = JJ;
              return 0 === cJ.length ? wJ(ZJ) : (0, VJ.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [wJ(ZJ), cJ.filter(tJ).map(wJ)]
              }, ZJ.key)
            }))]
          }, ZJ)
        }))
      })
    }
    const RZ = {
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
      CZ = 5,
      tZ = (0, eJ.memo)((function(JJ) {
        let {
          page: ZJ,
          manage: cJ,
          leaderboard: sJ,
          focusRequest: nJ,
          onFocused: WJ,
          ruleRowsShown: PJ
        } = JJ;
        return "leaderboard" === ZJ ? (0, VJ.jsx)(eJ.Suspense, {
          fallback: (0, VJ.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, VJ.jsx)(tJ.d, {})
          }),
          children: sJ
        }) : "joining" === ZJ ? (0, VJ.jsx)(JZ, {
          manage: cJ
        }) : "rules" === ZJ ? (0, VJ.jsx)(SZ, {
          manage: cJ,
          rowsShown: PJ
        }) : (0, VJ.jsx)(OJ, {
          manage: cJ,
          focusRequest: nJ,
          onFocused: WJ
        })
      }));

    function gZ(JJ) {
      let {
        page: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, RJ.y)(), eJ = RZ[ZJ];
      return (0, VJ.jsxs)(VJ.Fragment, {
        children: [(0, VJ.jsx)(CJ.e, {
          name: eJ.icon
        }), " ", (0, VJ.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: cJ(eJ.title)
        })]
      })
    }

    function pZ(JJ) {
      var ZJ;
      const {
        t: cJ
      } = (0, RJ.y)(), {
        pages: nJ,
        landing: WJ
      } = JJ, xJ = (0, eJ.useRef)(null), FJ = (0, eJ.useRef)(null), iJ = (0, eJ.useRef)(null), hJ = (0, eJ.useRef)(new Map), [CJ, tJ] = (0, eJ.useState)(null), jJ = (0, eJ.useRef)(CJ), IJ = (0, eJ.useRef)(0), [wJ, LJ] = (0, eJ.useState)(nJ[0]), AJ = null !== CJ && void 0 !== CJ ? CJ : nJ.includes(wJ) ? wJ : nJ[0], [bJ] = (0, eJ.useState)(null !== (ZJ = null === WJ || void 0 === WJ ? void 0 : WJ.page) && void 0 !== ZJ ? ZJ : null), EJ = null !== bJ && nJ.includes(bJ) ? [bJ, ...nJ.filter((JJ => JJ !== bJ))] : nJ, [HJ] = (0, eJ.useState)((() => {
        const ZJ = hZ(iZ(JJ.manage.state.rules, (JJ => JJ.value)));
        return Math.max(1, Math.ceil(ZJ.length / CZ))
      })), aJ = EJ.flatMap((JJ => "rules" === JJ ? Array(HJ).fill(JJ) : [JJ])), vJ = function(JJ, ZJ) {
        const [cJ, sJ] = (0, eJ.useState)(JJ), nJ = cJ >= ZJ;
        return nJ && cJ !== 1 / 0 && sJ(1 / 0), (0, eJ.useLayoutEffect)((() => {
          if (nJ) return;
          let JJ = !0;
          return (0, qJ.f)().then((() => {
            JJ && sJ((JJ => JJ + 1))
          })), () => {
            JJ = !1
          }
        }), [cJ, nJ]), nJ ? 1 / 0 : cJ
      }(1, aJ.length), zJ = aJ.slice(0, vJ), QJ = new Set(zJ), GJ = vJ < aJ.length, kJ = GJ ? zJ.filter((JJ => "rules" === JJ)).length * CZ : 1 / 0, dJ = (0, eJ.useRef)(JJ.focusRequest);
      dJ.current = JJ.focusRequest;
      const MJ = JJ => {
          jJ.current = JJ, tJ(JJ)
        },
        YJ = () => {
          var JJ, ZJ;
          xJ.current.style.scrollPaddingTop = `${null!==(JJ=null===(ZJ=iJ.current)||void 0===ZJ?void 0:ZJ.offsetHeight)&&void 0!==JJ?JJ:0}px`
        },
        uJ = JJ => {
          const ZJ = xJ.current,
            cJ = hJ.current.get(JJ);
          if (void 0 === cJ) return;
          const eJ = document.activeElement,
            sJ = dJ.current,
            nJ = null === sJ ? null : cJ.querySelector(`[data-lobby-manage-row="${CSS.escape(sJ.name)}"]`);
          YJ(), eJ instanceof HTMLElement && null !== nJ && void 0 !== nJ && nJ.contains(eJ) ? eJ.scrollIntoView({
            block: "center"
          }) : null === cJ.previousElementSibling ? ZJ.scrollTop = 0 : cJ.scrollIntoView({
            block: "start"
          }), IJ.current = ZJ.scrollTop
        },
        OJ = JJ => {
          (0, sJ.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: JJ
          }), MJ(JJ), uJ(JJ)
        },
        KJ = () => {
          var JJ, ZJ;
          const cJ = xJ.current,
            eJ = cJ.getBoundingClientRect().top + (null !== (JJ = null === (ZJ = iJ.current) || void 0 === ZJ ? void 0 : ZJ.offsetHeight) && void 0 !== JJ ? JJ : 0),
            sJ = nJ.map((JJ => {
              var ZJ, cJ;
              return (null !== (ZJ = null === (cJ = hJ.current.get(JJ)) || void 0 === cJ ? void 0 : cJ.getBoundingClientRect().top) && void 0 !== ZJ ? ZJ : 1 / 0) - eJ
            })),
            WJ = !GJ && cJ.scrollTop + cJ.clientHeight >= cJ.scrollHeight - 1;
          LJ(nJ[(0, PJ.i)(sJ, WJ)])
        },
        lJ = () => {
          null !== jJ.current && (MJ(null), KJ())
        };
      (0, eJ.useLayoutEffect)((() => {
        null !== WJ && nJ.includes(WJ.page) && OJ(WJ.page)
      }), [null === WJ || void 0 === WJ ? void 0 : WJ.seq]), (0, eJ.useLayoutEffect)((() => {
        null === jJ.current || nJ.includes(jJ.current) || lJ()
      }));
      const {
        onFocused: NJ
      } = JJ, yJ = (0, eJ.useCallback)((JJ => {
        null !== jJ.current && uJ(jJ.current), NJ(JJ)
      }), [NJ]);
      (0, eJ.useLayoutEffect)((() => {
        const JJ = jJ.current;
        null !== JJ && (!GJ || nJ.indexOf(aJ[vJ - 1]) < nJ.indexOf(JJ)) && uJ(JJ)
      }), [vJ]), (0, eJ.useEffect)((() => {
        const JJ = new ResizeObserver((() => {
          null !== jJ.current ? uJ(jJ.current) : YJ()
        }));
        return JJ.observe(xJ.current), JJ.observe(FJ.current), () => {
          JJ.disconnect()
        }
      }), []), (0, eJ.useLayoutEffect)((() => {
        const JJ = iJ.current,
          ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.querySelector(".SegmentedToggleOptionSelected");
        ZJ && (JJ.scrollLeft = Math.min(ZJ.offsetLeft, Math.max(JJ.scrollLeft, ZJ.offsetLeft + ZJ.offsetWidth - JJ.clientWidth)))
      }), [AJ]);
      return (0, VJ.jsxs)("div", {
        ref: xJ,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === jJ.current ? KJ() : Math.abs(xJ.current.scrollTop - IJ.current) > 1 && lJ()
        },
        onClick: JJ => {
          var ZJ;
          null !== (ZJ = iJ.current) && void 0 !== ZJ && ZJ.contains(JJ.target) || lJ()
        },
        onFocus: JJ => {
          var ZJ;
          const cJ = null === jJ.current ? null : hJ.current.get(jJ.current);
          !cJ || cJ.contains(JJ.target) || null !== (ZJ = iJ.current) && void 0 !== ZJ && ZJ.contains(JJ.target) || lJ()
        },
        children: [nJ.length > 1 && (0, VJ.jsx)("div", {
          ref: iJ,
          className: "LobbyManageChips",
          children: (0, VJ.jsx)(pJ.c, {
            options: nJ.map((JJ => ({
              value: JJ,
              label: (0, VJ.jsx)(gZ, {
                page: JJ
              }),
              ariaLabel: cJ(RZ[JJ].title)
            }))),
            value: AJ,
            padTabs: "2",
            ariaLabel: cJ("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: OJ
          })
        }), (0, VJ.jsx)("div", {
          ref: FJ,
          className: SJ()("LobbyManageInner", {
            Staging: GJ
          }),
          children: nJ.filter((JJ => QJ.has(JJ))).map((ZJ => {
            const cJ = ZJ === CJ;
            return (0, VJ.jsxs)("section", {
              ref: JJ => {
                JJ ? hJ.current.set(ZJ, JJ) : hJ.current.delete(ZJ)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": cJ || void 0,
              children: [nJ.length > 1 && (0, VJ.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": cJ || void 0,
                "data-pad-unavailable": cJ || void 0,
                children: (0, VJ.jsx)(gJ.c, {
                  label: (0, VJ.jsx)(gZ, {
                    page: ZJ
                  })
                })
              }), (0, VJ.jsx)(tZ, {
                page: ZJ,
                manage: JJ.manage,
                leaderboard: JJ.leaderboard,
                focusRequest: JJ.focusRequest,
                onFocused: yJ,
                ruleRowsShown: "rules" === ZJ ? kJ : 1 / 0
              })]
            }, ZJ)
          }))
        })]
      })
    }

    function qZ(JJ) {
      return void 0 === (null === JJ || void 0 === JJ ? void 0 : JJ.page) ? null : {
        page: JJ.page,
        seq: JJ.seq
      }
    }

    function jZ(JJ) {
      let {
        leaderboard: ZJ
      } = JJ;
      const cJ = function() {
          const JJ = (0, xJ.h)("lobbyManage"),
            [ZJ, cJ] = (0, eJ.useReducer)((JJ => JJ + 1), 0),
            [sJ] = (0, eJ.useState)((() => new FJ.e(cJ)));
          return (0, eJ.useEffect)((() => {
            const JJ = sJ.nextDeadline();
            if (null === JJ) return;
            const ZJ = setTimeout((() => {
              sJ.expire(Date.now()), cJ()
            }), Math.max(0, JJ - Date.now()));
            return () => {
              clearTimeout(ZJ)
            }
          })), (0, eJ.useMemo)((() => null === JJ ? null : {
            state: JJ,
            send: (JJ, ZJ, eJ) => {
              const nJ = sJ.send(JJ, ZJ, null !== eJ && void 0 !== eJ ? eJ : null);
              return cJ(), nJ
            },
            statusOf: JJ => sJ.statusOf(JJ, Date.now()),
            showStatus: (JJ, ZJ) => {
              sJ.show(JJ, ZJ)
            },
            isPending: JJ => sJ.isPending(JJ)
          }), [JJ, ZJ, sJ])
        }(),
        iJ = (0, PJ.l)((0, nJ.c)()),
        hJ = (0, WJ.l)(),
        [SJ, RJ] = (0, eJ.useState)((() => qZ(hJ))),
        [CJ, tJ] = (0, eJ.useState)(null);
      return (0, eJ.useEffect)((() => {
        null === hJ && (0, sJ.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, eJ.useEffect)((() => {
        null !== hJ && (RJ((JJ => (null === JJ || void 0 === JJ ? void 0 : JJ.seq) === hJ.seq ? JJ : qZ(hJ))), void 0 !== hJ.focusName && "players" === hJ.page ? tJ({
          name: hJ.focusName,
          seq: hJ.seq
        }) : (0, WJ.i)(hJ.seq))
      }), [null === hJ || void 0 === hJ ? void 0 : hJ.seq]), null === cJ ? null : (0, VJ.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, VJ.jsx)(pZ, {
          pages: (0, PJ.g)(cJ.state, iJ),
          manage: cJ,
          leaderboard: ZJ,
          focusRequest: CJ,
          onFocused: WJ.i,
          landing: SJ
        })
      })
    }
  },
  38141: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => iJ,
      f: () => xJ
    });
    var eJ = cJ(1572),
      sJ = cJ(2113),
      nJ = cJ(2085);
    const WJ = 1e4;
    let PJ = 0;

    function xJ(JJ) {
      const ZJ = ++PJ;
      return new Promise((cJ => {
        const PJ = ZJ => {
            xJ(), clearTimeout(FJ), !1 === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.ok) && (0, eJ.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: JJ.type
            }), cJ(ZJ)
          },
          xJ = sJ.b.subscribe("lobbyManage", (JJ => {
            const cJ = function(JJ, ZJ) {
              var cJ;
              return null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.results.find((JJ => JJ.requestId === ZJ))) && void 0 !== cJ ? cJ : null
            }(JJ, ZJ);
            null !== cJ && PJ(cJ)
          })),
          FJ = setTimeout((() => {
            PJ(null)
          }), WJ);
        nJ.gameBridge.send("lobbyManage", {
          ...JJ,
          requestId: ZJ
        })
      }))
    }
    const FJ = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class iJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xJ;
        this.onChange = JJ, this.sendAction = ZJ, this.pending = new Map, this.statuses = new Map
      }
      send(JJ, ZJ, cJ) {
        var eJ;
        return this.statuses.delete(ZJ), this.pending.set(ZJ, (null !== (eJ = this.pending.get(ZJ)) && void 0 !== eJ ? eJ : 0) + 1), this.sendAction(JJ).then((JJ => {
          var eJ;
          const sJ = null !== JJ && void 0 !== JJ ? JJ : {
              requestId: -1,
              ok: !1,
              message: FJ
            },
            nJ = (null !== (eJ = this.pending.get(ZJ)) && void 0 !== eJ ? eJ : 1) - 1;
          nJ > 0 ? this.pending.set(ZJ, nJ) : this.pending.delete(ZJ);
          const WJ = !sJ.ok || sJ.message.length > 0 ? sJ.message : null === cJ ? null : [cJ];
          return null !== WJ && this.statuses.set(ZJ, {
            ok: sJ.ok,
            text: WJ,
            until: Date.now() + 4e3
          }), this.onChange(), sJ
        }))
      }
      show(JJ, ZJ) {
        this.statuses.set(JJ, {
          ...ZJ,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(JJ) {
        for (const [ZJ, cJ] of this.statuses) cJ.until <= JJ && this.statuses.delete(ZJ)
      }
      nextDeadline() {
        let JJ = null;
        for (const cJ of this.statuses.values()) {
          var ZJ;
          JJ = Math.min(null !== (ZJ = JJ) && void 0 !== ZJ ? ZJ : 1 / 0, cJ.until)
        }
        return JJ
      }
      statusOf(JJ, ZJ) {
        const cJ = this.statuses.get(JJ);
        return !cJ || cJ.until <= ZJ ? null : {
          ok: cJ.ok,
          text: cJ.text
        }
      }
      isPending(JJ) {
        return this.pending.has(JJ)
      }
    }
  },
  38147: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      f: () => hJ,
      i: () => iJ,
      l: () => FJ,
      p: () => WJ,
      r: () => eJ,
      v: () => nJ
    });
    const eJ = 2;

    function sJ(JJ, ZJ, cJ) {
      const eJ = JJ.filter((JJ => JJ.name !== ZJ)),
        sJ = eJ.filter((JJ => "none" === JJ.role)).sort(((JJ, ZJ) => ZJ.at - JJ.at)),
        nJ = eJ.filter((JJ => "none" !== JJ.role)).sort(((JJ, ZJ) => cJ.indexOf(JJ.role) - cJ.indexOf(ZJ.role) || ZJ.at - JJ.at));
      return [...JJ.some((JJ => JJ.name === ZJ)) && null !== ZJ ? [ZJ] : [], ...[...sJ, ...nJ].map((JJ => JJ.name))]
    }

    function nJ(JJ, ZJ) {
      const cJ = JJ.banned.map((JJ => JJ.name)),
        eJ = new Set(cJ);
      return {
        here: sJ(JJ.here, ZJ, JJ.roles.map((JJ => JJ.role))),
        away: JJ.away.filter((JJ => !eJ.has(JJ.name))).map((JJ => JJ.name)),
        banned: cJ
      }
    }

    function WJ(JJ, ZJ, cJ) {
      const eJ = new Set([...JJ.here, ...JJ.away, ...JJ.banned]),
        sJ = nJ(ZJ, cJ),
        WJ = ZJ => {
          const cJ = sJ[ZJ].filter((JJ => !eJ.has(JJ)));
          for (const JJ of cJ) eJ.add(JJ);
          return [...JJ[ZJ], ...cJ]
        };
      return {
        here: WJ("here"),
        away: WJ("away"),
        banned: WJ("banned")
      }
    }

    function PJ(JJ, ZJ) {
      const cJ = JJ.here.find((JJ => JJ.name === ZJ));
      if (cJ) return {
        section: "here",
        player: cJ
      };
      const eJ = JJ.banned.find((JJ => JJ.name === ZJ));
      if (eJ) return {
        section: "banned",
        bannedAt: eJ.at
      };
      const sJ = JJ.away.find((JJ => JJ.name === ZJ));
      return sJ ? {
        section: "away",
        player: sJ
      } : {
        section: "gone"
      }
    }
    const xJ = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function FJ(JJ) {
      const ZJ = JJ.can.roles.filter((ZJ => "none" !== ZJ || "none" !== JJ.role));
      return ZJ.some((ZJ => ZJ !== JJ.role)) ? ZJ : []
    }

    function iJ(JJ, ZJ) {
      if ("banned" === JJ.section) return {
        ...xJ,
        unban: !0
      };
      if ("gone" === JJ.section) return xJ;
      const {
        player: cJ
      } = JJ, eJ = "here" === JJ.section, sJ = FJ(cJ), nJ = eJ && ZJ && null !== cJ.gamemode && cJ.can.gamemode;
      return {
        gamemode: nJ,
        roles: sJ,
        fixedRole: 0 !== sJ.length || "none" === cJ.role && !nJ ? null : cJ.role,
        kick: eJ && cJ.can.kick,
        ban: cJ.can.ban,
        unban: !1
      }
    }

    function hJ(JJ, ZJ) {
      return JJ.here.filter((JJ => JJ.name !== ZJ && "none" === JJ.role && JJ.can.kick)).length
    }
  },
  38281: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => hJ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(1803),
      PJ = cJ(1536),
      xJ = cJ(1400),
      FJ = cJ(1409),
      iJ = cJ(1317);

    function hJ(JJ) {
      let {
        label: ZJ,
        icon: cJ,
        placeholder: sJ,
        onSubmit: hJ
      } = JJ;
      const SJ = (0, eJ.useRef)(null),
        [RJ, CJ] = (0, eJ.useState)(""),
        [tJ, gJ] = (0, eJ.useState)("Enter"),
        [pJ, qJ] = (0, eJ.useState)(null);
      (0, eJ.useEffect)((() => {
        if ("Success" !== tJ && "Error" !== tJ) return;
        const JJ = setTimeout((() => {
          "Success" === tJ && SJ.current && (SJ.current.value = "", CJ("")), gJ("Enter")
        }), "Success" === tJ ? 1e3 : 4e3);
        return () => {
          clearTimeout(JJ)
        }
      }), [tJ]);
      const jJ = () => {
        const JJ = RJ.trim();
        "" !== JJ && "Enter" === tJ && (gJ("Loading"), hJ(JJ).then((JJ => {
          SJ.current && ("error" in JJ ? null === JJ.error ? gJ("Enter") : (qJ(JJ.error), gJ("Error")) : gJ("Success"))
        })))
      };
      return (0, iJ.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: JJ => {
          JJ.target === SJ.current && "Escape" !== JJ.key && JJ.stopPropagation()
        },
        children: [(0, iJ.jsxs)("div", {
          className: nJ()("AddFriendBodyOverlay", `AddFriendBodyOverlay${tJ}`),
          children: ["Loading" === tJ && (0, iJ.jsx)(xJ.d, {}), "Success" === tJ && (0, iJ.jsx)(FJ.e, {
            name: "check"
          }), "Error" === tJ && pJ]
        }), (0, iJ.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, iJ.jsx)(WJ.d, {
            className: "PlayerSearchInput",
            domRef: SJ,
            maxLength: 32,
            placeholderText: sJ,
            ariaLabel: sJ,
            stopPropagation: !1,
            onValueChange: JJ => {
              CJ(JJ)
            },
            onEnter: jJ
          }), (0, iJ.jsxs)(PJ.e, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== tJ || "" === RJ.trim(),
            onClick: jJ,
            children: [(0, iJ.jsx)(FJ.e, {
              name: cJ
            }), " ", ZJ]
          })]
        })]
      })
    }
  },
  38263: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => hJ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(1201),
      PJ = cJ(1409),
      xJ = cJ(1317);
    const FJ = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      iJ = ["unlisted", "public", "whitelist", "private"];

    function hJ(JJ) {
      let {
        visibility: ZJ,
        onPick: cJ
      } = JJ;
      const {
        t: sJ
      } = (0, WJ.y)(), hJ = (0, eJ.useRef)([]);
      return (0, xJ.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": sJ("worldSocial:whoCanJoin"),
        children: iJ.map(((JJ, eJ) => {
          const WJ = JJ === ZJ;
          return (0, xJ.jsxs)("button", {
            ref: JJ => {
              hJ.current[eJ] = JJ
            },
            type: "button",
            className: nJ()("WorldSocialTile", {
              WorldSocialTileSelected: WJ
            }),
            "aria-pressed": WJ,
            tabIndex: WJ ? 0 : -1,
            onKeyDown: JJ => {
              ((JJ, ZJ) => {
                const cJ = "ArrowRight" === JJ.key || "ArrowDown" === JJ.key ? 1 : "ArrowLeft" === JJ.key || "ArrowUp" === JJ.key ? -1 : 0;
                var eJ;
                0 !== cJ && (JJ.preventDefault(), null === (eJ = hJ.current[(ZJ + cJ + iJ.length) % iJ.length]) || void 0 === eJ || eJ.focus())
              })(JJ, eJ)
            },
            onClick: () => {
              cJ(JJ)
            },
            children: [(0, xJ.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, xJ.jsx)(PJ.e, {
                name: FJ[JJ]
              })
            }), (0, xJ.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, xJ.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: sJ(`worldSocial:${JJ}`)
              }), (0, xJ.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: sJ(`worldSocial:${JJ}Description`)
              })]
            })]
          }, JJ)
        }))
      })
    }
  },
  38275: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ
    });
    var eJ = cJ(1201),
      sJ = cJ(3824),
      nJ = cJ(5128),
      WJ = cJ(1317);

    function PJ(JJ) {
      let {
        rh: ZJ,
        children: cJ,
        ...PJ
      } = JJ;
      const {
        t: xJ
      } = (0, eJ.y)();
      return (0, WJ.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          ZJ.onChange(!ZJ.on)
        },
        children: (0, WJ.jsx)(sJ.d, {
          ...PJ,
          opensProfileCard: !1,
          children: (0, WJ.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: JJ => {
              JJ.stopPropagation()
            },
            children: [cJ, (0, WJ.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, WJ.jsx)(nJ.b, {
                checked: ZJ.on,
                disabled: !1,
                ariaLabel: xJ("worldSocial:letJoin", {
                  playerName: PJ.playerSocialPreview.name
                }),
                onChange: JJ => {
                  ZJ.onChange(JJ.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  38261: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => CJ
    });
    var eJ = cJ(45),
      sJ = cJ(1201),
      nJ = cJ(2013),
      WJ = cJ(80),
      PJ = cJ(16),
      xJ = cJ(1572),
      FJ = cJ(3849),
      iJ = cJ(35365),
      hJ = cJ(1536),
      SJ = cJ(1409),
      RJ = cJ(1317);

    function CJ(JJ) {
      let {
        worldCode: ZJ,
        message: cJ
      } = JJ;
      const {
        t: CJ
      } = (0, sJ.y)(), {
        isTouchScreen: tJ
      } = (0, PJ.n)(["isTouchScreen"]), gJ = WJ.featureFlags.canUseInviteLinks, pJ = (0, iJ.k)(gJ && null === cJ), [qJ, jJ] = (0, FJ.j)(), IJ = (0, eJ.useRef)(null);
      if (null !== cJ) return (0, RJ.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, RJ.jsx)(SJ.e, {
          name: "lock"
        }), (0, RJ.jsx)("span", {
          children: cJ
        })]
      });
      const wJ = gJ ? pJ : ZJ,
        LJ = tJ && gJ && (0, FJ.e)();
      return (0, RJ.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!gJ && (0, RJ.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: CJ("worldSocial:worldCode")
        }), (0, RJ.jsx)("input", {
          ref: IJ,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== wJ && void 0 !== wJ ? wJ : "",
          "aria-label": CJ(gJ ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: JJ => {
            JJ.currentTarget.select()
          }
        }), (0, RJ.jsxs)(hJ.e, {
          className: "WorldSocialCopy",
          disabled: null === wJ,
          onClick: () => {
            null !== wJ && (0, FJ.i)(wJ, {
              useShareSheet: LJ,
              onOutcome: JJ => {
                if ((0, xJ.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== JJ || gJ ? JJ : "code"
                  }), "copied" === JJ) jJ();
                else if ("failed" === JJ) {
                  var ZJ;
                  null === (ZJ = IJ.current) || void 0 === ZJ || ZJ.focus(), nJ.e.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, RJ.jsx)(SJ.e, {
            name: qJ ? "check" : LJ ? "up-from-bracket" : "copy"
          }), " ", CJ(qJ ? "general:copied" : LJ ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  38268: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => RJ,
      h: () => SJ,
      j: () => hJ
    });
    var eJ = cJ(631),
      sJ = cJ(1201),
      nJ = cJ(1757),
      WJ = cJ(3824),
      PJ = cJ(3768),
      xJ = cJ(1536),
      FJ = cJ(38275),
      iJ = cJ(1317);

    function hJ(JJ, ZJ) {
      var cJ;
      return {
        isError: !1,
        name: JJ,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== ZJ && void 0 !== ZJ ? ZJ : {},
        nameColour: null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.nameColour) && void 0 !== cJ ? cJ : eJ.d,
        location: {
          status: "offline"
        }
      }
    }

    function SJ(JJ) {
      let {
        player: ZJ,
        isFriend: cJ = !1,
        status: eJ,
        showLocation: xJ = void 0 === eJ,
        rh: hJ,
        onSendFriendRequest: SJ,
        actions: RJ,
        zIndex: CJ
      } = JJ;
      const {
        t: tJ
      } = (0, sJ.y)();
      let gJ = eJ;
      null !== hJ && void 0 !== hJ && hJ.on && (gJ = (0, iJ.jsxs)(iJ.Fragment, {
        children: [null !== eJ && void 0 !== eJ ? eJ : (0, iJ.jsx)(PJ.d, {
          socialPreview: ZJ
        }), (0, iJ.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", tJ("worldSocial:canJoin")]
        })]
      }));
      const pJ = {
        playerSocialPreview: ZJ,
        isFriend: cJ,
        hideFriendBadge: !0,
        onFriendRemoved: cJ ? JJ => {
          nJ.e.removeFriendFromState(JJ)
        } : void 0,
        status: gJ,
        showLocation: xJ,
        onSendFriendRequest: SJ,
        zIndex: CJ
      };
      return hJ ? (0, iJ.jsx)(FJ.c, {
        ...pJ,
        rh: hJ,
        children: RJ
      }) : (0, iJ.jsx)(WJ.d, {
        ...pJ,
        opensProfileCard: !1,
        children: RJ || void 0
      })
    }

    function RJ(JJ) {
      let {
        row: ZJ,
        rh: cJ,
        canInvite: eJ,
        invited: nJ,
        onInvite: WJ,
        zIndex: PJ
      } = JJ;
      const {
        t: FJ
      } = (0, sJ.y)(), hJ = "online" === ZJ.place ? xJ.e : xJ.i;
      return (0, iJ.jsx)(SJ, {
        player: ZJ.friend,
        isFriend: !0,
        status: "here" === ZJ.place ? FJ("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        rh: cJ,
        zIndex: PJ,
        actions: eJ && (0, iJ.jsx)(hJ, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: nJ,
          onClick: WJ,
          ariaLabel: `${FJ("worldSocial:invite")} ${ZJ.friend.name}`,
          children: FJ(nJ ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  38252: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ,
      g: () => WJ,
      j: () => FJ
    });
    var eJ = cJ(45),
      sJ = cJ(5399),
      nJ = cJ(2013);

    function WJ(JJ) {
      const ZJ = {
        lobbyName: JJ,
        answer: null,
        response: sJ.c.getSocialSettings(JJ)
      };
      return ZJ.response.then((JJ => {
        ZJ.answer = JJ
      })), ZJ
    }
    const PJ = new Map;

    function xJ(JJ) {
      PJ.set(JJ.lobbyName, JJ)
    }

    function FJ(JJ) {
      const [ZJ] = (0, eJ.useState)((() => function(JJ) {
        var ZJ;
        const cJ = null !== (ZJ = PJ.get(JJ)) && void 0 !== ZJ ? ZJ : null;
        return null !== cJ && void 0 !== cJ && cJ.answer && "error" in cJ.answer ? null : cJ
      }(JJ))), [cJ, WJ] = (0, eJ.useState)((() => null !== ZJ && void 0 !== ZJ && ZJ.answer && "settings" in ZJ.answer ? ZJ.answer.settings : null)), [xJ, FJ] = (0, eJ.useState)(!0), [iJ, hJ] = (0, eJ.useState)(null !== cJ), SJ = (0, eJ.useRef)(cJ);
      SJ.current = cJ;
      const RJ = (0, eJ.useRef)(0),
        CJ = (0, eJ.useRef)(0),
        tJ = (0, eJ.useRef)(!1),
        gJ = (0, eJ.useRef)(!0),
        pJ = (0, eJ.useCallback)((async ZJ => {
          const cJ = ++RJ.current,
            eJ = await (null !== ZJ && void 0 !== ZJ ? ZJ : sJ.c.getSocialSettings(JJ));
          gJ.current && cJ === RJ.current && (hJ(!0), FJ(!1), "error" in eJ || WJ(eJ.settings))
        }), [JJ]),
        qJ = (0, eJ.useCallback)((() => {
          FJ(!0), pJ()
        }), [pJ]),
        jJ = (0, eJ.useCallback)((() => {
          CJ.current > 0 ? tJ.current = !0 : pJ()
        }), [pJ]);
      (0, eJ.useEffect)((() => (gJ.current = !0, PJ.delete(JJ), FJ(!0), pJ(null === ZJ || void 0 === ZJ ? void 0 : ZJ.response), () => {
        gJ.current = !1
      })), [pJ, JJ, ZJ]);
      const IJ = JJ => {
        RJ.current++, FJ(!1), SJ.current = JJ, WJ(JJ)
      };
      return {
        settings: cJ,
        loading: xJ,
        answered: iJ,
        retry: qJ,
        refresh: jJ,
        change: async function(ZJ, cJ) {
          let {
            quiet: eJ = !1,
            onAnswer: WJ
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const PJ = SJ.current;
          if (null === PJ) return !1;
          IJ(cJ(PJ)), CJ.current > 0 && (tJ.current = !0), CJ.current++;
          const xJ = await sJ.c.setSocialSettings(JJ, ZJ);
          CJ.current--;
          const FJ = !("error" in xJ);
          if (!gJ.current) return FJ;
          if (null === WJ || void 0 === WJ || WJ(xJ), eJ);
          else if ("error" in xJ) nJ.e.showMessage({
            translationKey: xJ.error
          });
          else
            for (const JJ of xJ.notFound) nJ.e.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: JJ
              }
            });
          if (CJ.current > 0) return FJ;
          const iJ = tJ.current;
          return tJ.current = !1, !iJ && "settings" in xJ ? IJ(xJ.settings) : (iJ || IJ(PJ), pJ()), FJ
        }
      }
    }
  },
  38283: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      e: () => nJ
    });
    var eJ = cJ(150);
    const sJ = new Map;

    function nJ(JJ, ZJ) {
      var cJ;
      const eJ = null !== (cJ = sJ.get(JJ)) && void 0 !== cJ ? cJ : new Map;
      eJ.set(ZJ, Date.now()), sJ.set(JJ, eJ)
    }

    function WJ(JJ) {
      const ZJ = sJ.get(JJ);
      if (!ZJ) return [];
      const cJ = Date.now();
      for (const [sJ, nJ] of ZJ) cJ - nJ >= eJ.o && ZJ.delete(sJ);
      return [...ZJ.keys()]
    }
  },
  38257: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      const cJ = ZJ.toLowerCase();
      for (const eJ of JJ)
        if (eJ.toLowerCase() === cJ) return !0;
      return !1
    }

    function sJ(JJ, ZJ, cJ) {
      const sJ = [],
        nJ = [],
        WJ = [];
      for (const PJ of JJ) !PJ.isError && PJ.name && ("inGame" === PJ.location.status && PJ.location.inLobbyName === ZJ || eJ(cJ, PJ.name) ? nJ.push({
        friend: PJ,
        place: "here"
      }) : "offline" === PJ.location.status ? WJ.push({
        friend: PJ,
        place: "offline"
      }) : sJ.push({
        friend: PJ,
        place: "online"
      }));
      return [...sJ, ...nJ, ...WJ]
    }

    function nJ(JJ, ZJ, cJ) {
      const sJ = [],
        nJ = JJ.flatMap((JJ => "here" === JJ.place ? [JJ.friend.name] : []));
      for (const WJ of [...nJ, ...ZJ]) eJ(sJ, WJ) || eJ(cJ, WJ) || sJ.push(WJ);
      return sJ
    }

    function WJ(JJ, ZJ) {
      return null === JJ || void 0 === JJ || !JJ.canManage || eJ(JJ.whitelist, ZJ) ? "none" : "whitelist" === JJ.visibility ? "required" : "quiet"
    }

    function PJ(JJ) {
      if (null === JJ) return !0;
      const {
        visibility: ZJ
      } = JJ;
      return "public" === ZJ || "unlisted" === ZJ || "whitelist" === ZJ && JJ.canManage
    }

    function xJ(JJ, ZJ, cJ) {
      if (cJ) {
        const cJ = ZJ.filter((ZJ => !eJ(JJ.whitelist, ZJ)));
        return {
          ...JJ,
          whitelist: [...JJ.whitelist, ...cJ]
        }
      }
      return {
        ...JJ,
        whitelist: JJ.whitelist.filter((JJ => !eJ(ZJ, JJ)))
      }
    }

    function FJ(JJ, ZJ) {
      const cJ = [];
      for (let eJ = 0; eJ < JJ.length; eJ += ZJ) cJ.push(JJ.slice(eJ, eJ + ZJ));
      return cJ
    }
    cJ.d(ZJ, {
      e: () => PJ,
      h: () => nJ,
      i: () => sJ,
      l: () => eJ,
      m: () => FJ,
      o: () => WJ,
      s: () => xJ
    })
  },
  38500: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(45),
      sJ = cJ(3482);

    function nJ() {
      const JJ = (0, sJ.h)("lobbyLeaderboardInfo");
      return (0, eJ.useMemo)((() => function(JJ) {
        if (null === JJ) return null;
        const ZJ = Object.entries(JJ),
          cJ = ZJ.filter((JJ => {
            let [, ZJ] = JJ;
            return void 0 !== ZJ
          }));
        if (cJ.length === ZJ.length) return JJ;
        const eJ = Object.fromEntries(cJ),
          sJ = Object.keys(JJ).filter((JJ => !Object.hasOwn(eJ, JJ)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sJ.join(", ")}`), eJ
      }(JJ)), [JJ])
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);