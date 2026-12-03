export const id = 284;
export const ids = [284];
export const modules = {
  44670: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      LobbyManageView: () => kR
    });
    var WI = sI(73),
      QI = sI(1872),
      TI = sI(40149),
      eI = sI(3869),
      gI = sI(3874),
      MI = sI(3850),
      OI = sI(39715);

    function lI() {
      const [II, RI] = (0, WI.useState)(new Map);
      return {
        get: RI => II.get(RI),
        hold: (0, WI.useCallback)(((II, sI, WI) => {
          RI((RI => new Map(RI).set(II, sI))), WI.then((() => {
            RI((RI => {
              const sI = new Map(RI);
              return sI.delete(II), sI
            }))
          }))
        }), [])
      }
    }
    var AI = sI(1368),
      cI = sI.n(AI),
      zI = sI(1468),
      JI = sI(1747),
      qI = sI(1845),
      XI = sI(4223),
      wI = sI(4885),
      EI = sI(5379);
    var kI = sI(2488),
      bI = sI(1829),
      xI = sI(39720),
      SI = sI(4209),
      HI = sI(4316),
      pI = sI(39888),
      vI = sI(5064),
      KI = sI(421);

    function rI(II, RI, sI) {
      return RI.map((RI => {
        if ("string" === typeof RI) return RI;
        const WI = "str" in RI ? RI.str : RI;
        return "string" === typeof WI ? WI : "entityName" in WI ? WI.entityName : "translationKey" in WI ? II(WI.translationKey, (0, zI.t)(WI.params, sI)) : ""
      })).join("")
    }

    function dI(II, RI, sI, WI, QI) {
      return QI - WI < 6e4 ? II(`${sI}JustNow`) : II(sI, {
        time: (0, KI.kb)((0, zI.q)(RI, sI), WI, QI)
      })
    }
    var jI = sI(2405),
      nI = sI(2129),
      ZI = sI(1575);

    function LI(II) {
      let {
        status: RI
      } = II;
      return (0, ZI.jsx)("span", {
        className: cI()("LobbyManageStatus", {
          LobbyManageStatusRefused: !RI.ok
        }),
        children: (0, ZI.jsx)(jI.c, {
          text: RI.text
        })
      })
    }

    function CI(II) {
      let {
        names: RI,
        cap: sI,
        filterFrom: QI,
        moreLabel: TI,
        reveal: eI = null,
        renderRow: gI
      } = II;
      const {
        t: MI
      } = (0, zI.H)(), [OI, lI] = (0, WI.useState)(!1), [AI, cI] = (0, WI.useState)(""), qI = OI || null !== eI && RI.indexOf(eI) >= sI, wI = (qI || RI.length <= sI) && null !== QI && RI.length > QI, EI = AI.trim().toLowerCase();
      let kI = qI ? RI : RI.slice(0, sI);
      return wI && "" !== EI && (kI = kI.filter((II => II.toLowerCase().includes(EI)))), (0, ZI.jsxs)(ZI.Fragment, {
        children: [wI && (0, ZI.jsx)(nI.d, {
          className: "LobbyManageFilter",
          placeholderText: MI("lobbyManage:findName"),
          ariaLabel: MI("lobbyManage:findName"),
          onValueChange: II => {
            cI(II)
          }
        }), kI.length > 0 && (0, ZI.jsx)("div", {
          className: "PlayerRows",
          children: kI.map(((II, RI) => gI(II, kI.length - RI)))
        }), !qI && RI.length > sI && (0, ZI.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, ZI.jsx)(XI.e, {
            label: (0, ZI.jsxs)(ZI.Fragment, {
              children: [TI, " ", (0, ZI.jsx)(JI.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              lI(!0)
            }
          })
        })]
      })
    }

    function FI(II) {
      let {
        value: RI,
        placeholder: sI,
        ariaLabel: QI,
        maxLength: TI,
        wide: eI = !1,
        onSave: gI
      } = II;
      const MI = (0, WI.useRef)(null),
        [OI, lI] = (0, WI.useState)(0),
        AI = (0, WI.useRef)(!0),
        zI = (0, WI.useRef)(null),
        JI = (0, WI.useRef)({
          value: RI,
          onSave: gI
        });
      JI.current = {
        value: RI,
        onSave: gI
      };
      const qI = () => {
        const II = zI.current;
        zI.current = null, null !== II && II !== JI.current.value && JI.current.onSave(II).then((() => {
          AI.current && lI((II => II + 1))
        }))
      };
      return (0, WI.useEffect)((() => {
        null === zI.current && MI.current && (MI.current.value = RI)
      }), [RI, OI]), (0, WI.useEffect)((() => () => {
        AI.current = !1, qI()
      }), []), (0, ZI.jsx)("div", {
        className: cI()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: eI
        }),
        onBlur: qI,
        children: (0, ZI.jsx)(nI.d, {
          domRef: MI,
          defaultValue: RI,
          placeholderText: sI,
          ariaLabel: QI,
          maxLength: TI,
          onValueChange: II => {
            zI.current = II
          },
          onEnter: qI
        })
      })
    }
    const iI = ["mod", "coOwner"],
      mI = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function VI(II) {
      var RI, sI, TI;
      let {
        name: eI,
        place: gI,
        openedIn: MI,
        isYou: OI,
        manage: AI,
        hiddenNames: cI,
        zIndex: qI
      } = II;
      const {
        t: XI,
        selectedLanguage: wI
      } = (0, zI.H)(), [EI, kI] = (0, WI.useState)(null), {
        state: KI
      } = AI, jI = `player:${eI}`, nI = (0, xI.f)(gI, null !== KI.gamemodes), CI = AI.statusOf(jI), FI = AI.isPending(jI), VI = lI(), DI = Date.now(), BI = II => {
        var RI, sI;
        return null !== (RI = null === (sI = (II => KI.roles.find((RI => RI.role === II)))(II)) || void 0 === sI ? void 0 : sI.label) && void 0 !== RI ? RI : II
      }, tI = II => {
        const RI = mI[II];
        return void 0 === RI ? void 0 : XI(RI)
      }, fI = "here" === gI.section || "away" === gI.section ? gI.player : null, YI = null !== (RI = VI.get("role")) && void 0 !== RI ? RI : null === fI || void 0 === fI ? void 0 : fI.role, UI = "here" === gI.section ? gI.player.id : null, {
        playerSocialPreview: GI,
        isFriend: uI
      } = null === UI ? {
        playerSocialPreview: (0, pI.h)(eI, null),
        isFriend: !1
      } : (0, HI.h)(UI, eI), NI = function() {
        AI.send(...arguments)
      }, aI = (II, RI) => {
        VI.hold("role", II, AI.send({
          type: "setRole",
          name: eI,
          role: II
        }, jI, RI))
      };
      let oI = null;
      if ("ban" === (null === EI || void 0 === EI ? void 0 : EI.kind)) oI = XI("lobbyManageEntry:banConfirm", {
        playerName: eI
      });
      else if ("role" === (null === EI || void 0 === EI ? void 0 : EI.kind)) {
        var PI;
        oI = `${XI("lobbyManage:roleConfirm",{playerName:eI,role:BI(EI.role)})} ${null!==(PI=tI(EI.role))&&void 0!==PI?PI:""}`
      } else if (CI) oI = (0, ZI.jsx)(LI, {
        status: CI
      });
      else if (OI) oI = XI("lobbyManage:you");
      else if ("here" === gI.section) "none" === gI.player.role && DI - gI.player.at < 6e5 && (oI = dI(XI, wI.code, "lobbyManage:joinedAgo", gI.player.at, DI));
      else if ("away" === gI.section) {
        if (gI.player.at > 0) {
          const II = "kicked" === gI.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          oI = dI(XI, wI.code, II, gI.player.at, DI)
        }
      } else "banned" === gI.section ? null !== gI.bannedAt && (oI = dI(XI, wI.code, "lobbyManage:bannedAgo", gI.bannedAt, DI)) : "banned" === MI && (oI = XI("lobbyManageEntry:unbanned"));
      return (0, ZI.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": eI,
        children: (0, ZI.jsxs)(SI.f, {
          playerSocialPreview: GI,
          isFriend: uI,
          status: oI,
          opensProfileCard: !OI && (0, HI.l)(!0, eI, cI),
          zIndex: qI,
          children: [null !== EI && (0, ZI.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === EI.kind && (0, ZI.jsxs)(bI.R, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                kI(null), NI({
                  type: "ban",
                  name: eI
                }, jI)
              },
              children: [(0, ZI.jsx)(JI.b, {
                name: "gavel"
              }), (0, ZI.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: XI("lobbyManageEntry:ban")
              })]
            }), "role" === EI.kind && (0, ZI.jsx)(bI.g, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: EI.role
              },
              onClick: () => {
                kI(null), aI(EI.role)
              },
              children: XI("lobbyManage:makeRole", {
                role: BI(EI.role)
              })
            }), (0, ZI.jsx)(bI.k, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                kI(null)
              },
              children: XI("general:cancel")
            })]
          }), null === EI && (0, ZI.jsxs)(ZI.Fragment, {
            children: [(0, ZI.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [nI.gamemode && null !== fI && (0, ZI.jsx)(vI.b, {
                options: (null !== (sI = KI.gamemodes) && void 0 !== sI ? sI : []).map((II => ({
                  value: II.value,
                  label: rI(XI, II.label, cI)
                }))),
                value: null !== (TI = VI.get("gamemode")) && void 0 !== TI ? TI : fI.gamemode,
                disabled: FI,
                revealOnOpen: !0,
                onChange: II => {
                  (0, QI.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: II.value
                  }), VI.hold("gamemode", II.value, AI.send({
                    type: "setGamemode",
                    name: eI,
                    gamemode: II.value
                  }, jI))
                }
              }), nI.roles.length > 0 && null !== fI && (0, ZI.jsx)(vI.b, {
                options: [...KI.roles].reverse().filter((II => nI.roles.includes(II.role))).map((II => ({
                  value: II.role,
                  label: II.label
                }))),
                value: "none" === YI ? void 0 : YI,
                placeholder: XI("lobbyManageEntry:giveRole"),
                disabled: FI,
                revealOnOpen: !0,
                onChange: II => {
                  var RI;
                  (RI = II.value) !== (null === fI || void 0 === fI ? void 0 : fI.role) && (iI.includes(RI) ? kI({
                    kind: "role",
                    role: RI
                  }) : ((0, QI.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: RI
                  }), aI(RI, tI(RI))))
                }
              }), null !== nI.fixedRole && (0, ZI.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: BI(nI.fixedRole)
              })]
            }), (0, ZI.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [nI.kick && (0, ZI.jsxs)(bI.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${XI("lobbyManageEntry:kick")} ${eI}`,
                disabled: FI,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  NI({
                    type: "kick",
                    name: eI
                  }, jI)
                },
                children: [(0, ZI.jsx)(JI.b, {
                  name: "person-falling-burst"
                }), (0, ZI.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: XI("lobbyManageEntry:kick")
                })]
              }), nI.ban && (0, ZI.jsxs)(bI.S, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${XI("lobbyManageEntry:ban")} ${eI}`,
                disabled: FI,
                padDestructive: !0,
                onClick: () => {
                  kI({
                    kind: "ban"
                  })
                },
                children: [(0, ZI.jsx)(JI.b, {
                  name: "gavel"
                }), (0, ZI.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: XI("lobbyManageEntry:ban")
                })]
              }), nI.unban && (0, ZI.jsxs)(bI.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${XI("lobbyManageEntry:unban")} ${eI}`,
                disabled: FI,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  NI({
                    type: "unban",
                    name: eI
                  }, jI)
                },
                children: [(0, ZI.jsx)(JI.b, {
                  name: "user-unlock"
                }), (0, ZI.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: XI("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function DI(II) {
      var RI, sI, QI, TI;
      let {
        manage: eI,
        focusRequest: gI,
        onFocused: MI
      } = II;
      const {
        t: OI
      } = (0, zI.H)(), lI = (0, kI.g)("players"), AI = (0, kI.g)("hiddenPlayerNames"), cI = (0, WI.useRef)(null), {
        state: qI
      } = eI, wI = null === lI.localId ? null : null !== (RI = null === (sI = lI.byId[lI.localId]) || void 0 === sI ? void 0 : sI.name) && void 0 !== RI ? RI : null, [EI] = (0, WI.useState)((() => (0, xI.q)(qI, wI))), SI = (0, xI.k)(EI, qI, wI), [HI, pI] = (0, WI.useState)(!1), vI = (0, xI.e)(qI, wI), KI = eI.statusOf("kickAll");
      (0, WI.useEffect)((() => {
        var II, RI;
        if (null === gI) return;
        const sI = null === (II = cI.current) || void 0 === II ? void 0 : II.querySelector(`[data-lobby-manage-row="${CSS.escape(gI.name)}"]`);
        null === sI || void 0 === sI || sI.scrollIntoView({
          block: "center"
        }), null === sI || void 0 === sI || null === (RI = sI.querySelector(".ProfilePreview")) || void 0 === RI || RI.focus({
          preventScroll: !0
        }), MI(gI.seq)
      }), [null === gI || void 0 === gI ? void 0 : gI.seq]);
      const rI = II => (RI, sI) => (0, ZI.jsx)(VI, {
        name: RI,
        place: (0, xI.d)(qI, RI),
        openedIn: II,
        isYou: RI === wI,
        manage: eI,
        hiddenNames: AI,
        zIndex: sI
      }, RI);
      return (0, ZI.jsxs)("div", {
        ref: cI,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [SI.here.length > 0 && (0, ZI.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ZI.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, ZI.jsx)(XI.e, {
              label: OI("lobbyManage:here"),
              meta: qI.here.length
            }), vI >= xI.m && !HI && (0, ZI.jsxs)(bI.S, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: eI.isPending("kickAll"),
              onClick: () => {
                pI(!0)
              },
              children: [(0, ZI.jsx)(JI.b, {
                name: "person-falling-burst"
              }), " ", OI("lobbyManage:kickAll")]
            })]
          }), HI && vI >= xI.m && (0, ZI.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, ZI.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: OI("lobbyManage:kickAllConfirm", {
                count: vI
              })
            }), (0, ZI.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, ZI.jsx)(bI.R, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  pI(!1), eI.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: OI("lobbyManage:kickAll")
              }), (0, ZI.jsx)(bI.k, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  pI(!1)
                },
                children: OI("general:cancel")
              })]
            })]
          }), KI && (0, ZI.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, ZI.jsx)(LI, {
              status: KI
            })
          }), (0, ZI.jsx)(CI, {
            names: SI.here,
            cap: SI.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: rI("here")
          })]
        }), SI.away.length > 0 && (0, ZI.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ZI.jsx)(XI.e, {
            label: OI("lobbyManage:notHere"),
            meta: SI.away.length
          }), (0, ZI.jsx)(CI, {
            names: SI.away,
            cap: 5,
            filterFrom: null,
            moreLabel: OI("lobbyManage:allCount", {
              count: SI.away.length
            }),
            reveal: null !== (QI = null === gI || void 0 === gI ? void 0 : gI.name) && void 0 !== QI ? QI : null,
            renderRow: rI("away")
          })]
        }), SI.banned.length > 0 && (0, ZI.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ZI.jsx)(XI.e, {
            label: OI("lobbyManage:banned"),
            meta: SI.banned.length
          }), (0, ZI.jsx)(CI, {
            names: SI.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: OI("lobbyManage:allCount", {
              count: SI.banned.length
            }),
            reveal: null !== (TI = null === gI || void 0 === gI ? void 0 : gI.name) && void 0 !== TI ? TI : null,
            renderRow: rI("banned")
          })]
        })]
      })
    }
    var BI = sI(6128),
      tI = sI(2073),
      fI = sI(39865),
      YI = sI(39879),
      UI = sI(39877),
      GI = sI(39872),
      uI = sI(39909),
      NI = sI(39896),
      aI = sI(39901);

    function oI(II) {
      const RI = new Set;
      for (const sI of II) RI.add(sI.toLowerCase());
      return RI
    }

    function PI(II) {
      var RI, sI;
      let {
        state: QI,
        lobbyName: TI,
        listed: eI,
        isListed: gI,
        zk: MI,
        WK: OI,
        statusOf: lI
      } = II;
      const {
        t: AI,
        selectedLanguage: cI
      } = (0, zI.H)(), JI = (0, tI.i)(), qI = (0, kI.g)("players"), wI = null === qI.localId ? null : null !== (RI = null === (sI = qI.byId[qI.localId]) || void 0 === sI ? void 0 : sI.name) && void 0 !== RI ? RI : null, EI = (0, WI.useMemo)((() => (0, GI.l)(JI.friends, TI, QI.here.map((II => II.name)))), [JI.friends, TI, QI.here]), bI = new Map(EI.map((II => [II.friend.name.toLowerCase(), II]))), xI = function(II) {
        let {
          refused: RI,
          listed: sI,
          here: WI,
          friends: QI,
          excluded: TI
        } = II;
        const eI = oI(TI),
          gI = II => II.filter((II => {
            const RI = II.toLowerCase();
            return !eI.has(RI) && (eI.add(RI), !0)
          }));
        return {
          added: [],
          refused: gI(RI),
          listed: gI(sI),
          suggested: gI([...WI, ...QI])
        }
      }({
        refused: QI.refused.map((II => II.name)),
        listed: eI,
        here: QI.here.map((II => II.name)),
        friends: EI.flatMap((II => "here" === II.place ? [] : [II.friend.name])),
        excluded: [...null === wI ? [] : [wI], ...[...QI.here, ...QI.away].flatMap((II => "none" === II.role || (0, GI.n)(eI, II.name) ? [] : [II.name]))]
      }), [SI] = (0, WI.useState)(xI), [vI, KI] = (0, WI.useState)([]), rI = function(II, RI, sI) {
        const WI = oI(sI),
          QI = oI([...sI, ...II.refused, ...II.listed, ...II.suggested]),
          TI = sI => [...II[sI].filter((II => !WI.has(II.toLowerCase()))), ...RI[sI].filter((II => {
            const RI = II.toLowerCase();
            return !QI.has(RI) && (QI.add(RI), !0)
          }))];
        return {
          added: [...sI],
          refused: TI("refused"),
          listed: TI("listed"),
          suggested: TI("suggested")
        }
      }(SI, xI, vI), jI = (II, RI) => {
        var sI, WI;
        const TI = II.toLowerCase(),
          eI = bI.get(TI),
          OI = QI.here.find((II => II.name.toLowerCase() === TI)),
          zI = QI.refused.find((II => II.name.toLowerCase() === TI)),
          JI = null !== (sI = null === lI || void 0 === lI ? void 0 : lI(II)) && void 0 !== sI ? sI : null;
        let qI = null;
        JI ? qI = (0, ZI.jsx)(LI, {
          status: JI
        }) : zI ? qI = dI(AI, cI.code, "lobbyManage:triedToJoinAgo", zI.at, Date.now()) : eI && OI ? qI = AI("lobbyManage:friendHere") : eI ? qI = "online" === eI.place ? AI("lobbyManage:friendOnline") : AI("lobbyManage:friend") : OI && (qI = AI("lobbyManage:hereStatus"));
        let XI = null !== (WI = null === eI || void 0 === eI ? void 0 : eI.friend) && void 0 !== WI ? WI : (0, pI.h)(II, null);
        return !eI && null !== OI && void 0 !== OI && OI.id && (XI = (0, HI.h)(OI.id, OI.name).playerSocialPreview), (0, ZI.jsx)(NI.e, {
          playerSocialPreview: XI,
          isFriend: void 0 !== eI,
          hideFriendBadge: !0,
          status: qI,
          zIndex: RI,
          nA: {
            on: gI(II),
            onChange: RI => {
              MI(II, RI)
            }
          }
        }, TI)
      }, nI = [...rI.added, ...rI.refused];
      return (0, ZI.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, ZI.jsx)(XI.e, {
          label: AI("worldSocial:whitelist"),
          meta: eI.length
        }), (0, ZI.jsx)(aI.e, {
          label: AI("lobbyManage:add"),
          icon: "user-check",
          placeholder: AI("socialBar:enterPlayerName"),
          onSubmit: async II => {
            const RI = await OI(II);
            return RI.ok && KI((RI => [II, ...RI])), RI
          }
        }), nI.length > 0 && (0, ZI.jsx)("div", {
          className: "PlayerRows",
          children: nI.map(((II, RI) => jI(II, nI.length - RI)))
        }), (0, ZI.jsx)(CI, {
          names: rI.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: AI("lobbyManage:allOnWhitelist", {
            count: rI.listed.length
          }),
          renderRow: jI
        }), (0, ZI.jsx)(CI, {
          names: rI.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: AI("lobbyManage:allCount", {
            count: rI.suggested.length
          }),
          renderRow: jI
        })]
      })
    }

    function yI(II) {
      let {
        manage: RI,
        listing: sI
      } = II;
      const {
        t: WI
      } = (0, zI.H)(), TI = (II, sI) => ((0, QI.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: II
      }), RI.send({
        type: "setListing",
        field: II,
        value: sI
      }, `listing:${II}`)), eI = II => {
        const sI = RI.statusOf(`listing:${II}`);
        return sI && !sI.ok && (0, ZI.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, ZI.jsx)(LI, {
            status: sI
          })
        })
      };
      return (0, ZI.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, ZI.jsx)(XI.e, {
          label: WI("lobbyManage:inWorldsList")
        }), (0, ZI.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ZI.jsx)("div", {
            className: "SliderText",
            children: WI("lobbyManage:description")
          }), (0, ZI.jsx)(FI, {
            value: sI.description,
            ariaLabel: WI("lobbyManage:description"),
            wide: !0,
            onSave: II => TI("description", II)
          })]
        }), eI("description"), (0, ZI.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ZI.jsx)("div", {
            className: "SliderText",
            children: WI("lobbyManage:emojis")
          }), (0, ZI.jsx)(FI, {
            value: sI.emojis,
            ariaLabel: WI("lobbyManage:emojis"),
            onSave: II => TI("emojis", II)
          })]
        }), eI("emojis"), (0, ZI.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ZI.jsx)("div", {
            className: "SliderText",
            children: WI("lobbyManage:colour")
          }), (0, ZI.jsx)(hI, {
            value: sI.colour,
            ariaLabel: WI("lobbyManage:colour"),
            onSave: II => {
              TI("colour", II)
            }
          })]
        }), eI("colour")]
      })
    }

    function hI(II) {
      let {
        value: RI,
        ariaLabel: sI,
        onSave: QI
      } = II;
      const TI = (0, WI.useRef)(null),
        eI = (0, WI.useRef)({
          value: RI,
          onSave: QI
        });
      eI.current = {
        value: RI,
        onSave: QI
      };
      const gI = (0, WI.useRef)(null),
        MI = (0, WI.useRef)(!1),
        OI = II => {
          MI.current && II.value !== eI.current.value && II.value !== gI.current && (gI.current = II.value, eI.current.onSave(II.value))
        };
      return (0, WI.useEffect)((() => {
        TI.current && document.activeElement !== TI.current && (TI.current.value = RI)
      }), [RI]), (0, WI.useEffect)((() => {
        const II = TI.current,
          RI = () => {
            OI(II)
          };
        return II.addEventListener("change", RI), () => {
          II.removeEventListener("change", RI), OI(II)
        }
      }), []), (0, ZI.jsx)("input", {
        ref: TI,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: RI,
        "aria-label": sI,
        onInput: () => {
          MI.current = !0
        },
        onBlur: II => {
          OI(II.currentTarget)
        }
      })
    }

    function IR(II) {
      let {
        manage: RI
      } = II;
      const {
        lobbyName: sI,
        shownLobbyName: WI
      } = (0, kI.g)("connectedGame");
      return RI.state.you.canSetVisibility && null !== sI ? (0, ZI.jsx)(sR, {
        manage: RI,
        lobbyName: sI,
        worldCode: null !== WI && void 0 !== WI ? WI : sI
      }, sI) : (0, ZI.jsx)(WR, {
        manage: RI,
        lobbyName: null !== sI && void 0 !== sI ? sI : ""
      })
    }

    function RR(II) {
      return II.map((II => II.toLowerCase())).sort().join(",")
    }

    function sR(II) {
      var RI;
      let {
        manage: sI,
        lobbyName: TI,
        worldCode: eI
      } = II;
      const {
        t: gI
      } = (0, zI.H)(), {
        settings: MI,
        loading: OI,
        change: lI,
        retry: AI,
        refresh: cI
      } = (0, fI.j)(TI), JI = (0, tI.i)(), {
        state: wI
      } = sI, EI = (0, WI.useRef)(MI);
      EI.current = MI;
      const kI = RR(null !== (RI = wI.whitelist) && void 0 !== RI ? RI : []),
        xI = null !== wI.whitelist;
      (0, WI.useEffect)((() => {
        const II = EI.current;
        null !== II && (II.visibility !== wI.visibility || xI && RR(II.whitelist) !== kI) && cI()
      }), [wI.visibility, kI, xI, cI]);
      const SI = async (II, RI) => {
        let sI = null;
        return await lI(II, RI, {
          quiet: !0,
          onAnswer: II => {
            sI = II
          }
        }), sI
      }, HI = (II, RI) => {
        null !== RI && "error" in RI && sI.showStatus(II, {
          ok: !1,
          text: [gI(RI.error)]
        })
      }, pI = async II => {
        if (null === MI || II === MI.visibility) return;
        (0, QI.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: II
        });
        const RI = "whitelist" === II ? (0, GI.h)((0, GI.l)(JI.friends, TI, wI.here.map((II => II.name))), (0, uI.d)(TI), MI.whitelist) : [],
          sI = await SI({
            setVisibility: II
          }, (RI => ({
            ...RI,
            visibility: II
          })));
        HI("mode", sI), null === sI || "error" in sI || await (async II => {
          for (const RI of (0, GI.r)(II, BI.D))
            if (!await lI({
                whitelistAdd: RI
              }, (II => (0, GI.y)(II, RI, !0)))) return !1;
          return !0
        })(RI)
      }, vI = (0, WI.useMemo)((() => {
        var II;
        if (null === MI) return [];
        const RI = null !== (II = wI.whitelist) && void 0 !== II ? II : [];
        return [...RI.filter((II => (0, GI.n)(MI.whitelist, II))), ...MI.whitelist.filter((II => !(0, GI.n)(RI, II)))]
      }), [MI, wI.whitelist]), KI = sI.statusOf("mode");
      return (0, ZI.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ZI.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ZI.jsx)(XI.e, {
            label: gI("worldSocial:whoCanJoin")
          }), null === MI && OI && (0, ZI.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ZI.jsx)(qI.b, {})
          }), null === MI && !OI && (0, ZI.jsx)(bI.k, {
            className: "SmallTextLight",
            onClick: AI,
            children: gI("worldSocial:loadFailed")
          }), null !== MI && (0, ZI.jsx)(YI.d, {
            visibility: MI.visibility,
            onPick: II => {
              pI(II)
            }
          }), KI && (0, ZI.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, ZI.jsx)(LI, {
              status: KI
            })
          }), null !== MI && "private" !== MI.visibility && (0, ZI.jsx)(UI.c, {
            worldCode: eI,
            message: null
          })]
        }), "whitelist" === (null === MI || void 0 === MI ? void 0 : MI.visibility) && (0, ZI.jsx)(PI, {
          state: wI,
          lobbyName: TI,
          listed: vI,
          isListed: II => (0, GI.n)(MI.whitelist, II),
          zk: (II, RI) => {
            (0, QI.reportAnalyticsClick)(RI ? {
              id: "lobby_manage.whitelist_add",
              value: "nA"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), SI(RI ? {
              whitelistAdd: [II]
            } : {
              whitelistRemove: II
            }, (sI => (0, GI.y)(sI, [II], RI))).then((RI => {
              HI(`whitelist:${II.toLowerCase()}`, RI)
            }))
          },
          WK: async II => {
            (0, QI.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const RI = await SI({
              whitelistAdd: [II]
            }, (RI => (0, GI.y)(RI, [II], !0)));
            return null === RI ? {
              ok: !1,
              error: gI("worldSocial:changeFailed")
            } : "error" in RI ? {
              ok: !1,
              error: gI(RI.error)
            } : (0, GI.n)(RI.notFound, II) ? {
              ok: !1,
              error: gI("lobbyManage:noPlayerCalled", {
                playerName: II
              })
            } : {
              ok: !0
            }
          },
          statusOf: II => sI.statusOf(`whitelist:${II.toLowerCase()}`)
        }), "public" === (null === MI || void 0 === MI ? void 0 : MI.visibility) && null !== wI.listing && (0, ZI.jsx)(yI, {
          manage: sI,
          listing: wI.listing
        })]
      })
    }

    function WR(II) {
      var RI;
      let {
        manage: sI,
        lobbyName: WI
      } = II;
      const {
        t: TI
      } = (0, zI.H)(), {
        state: eI
      } = sI, gI = lI(), MI = null !== (RI = eI.whitelist) && void 0 !== RI ? RI : [];
      return (0, ZI.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ZI.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ZI.jsx)(XI.e, {
            label: TI("worldSocial:whoCanJoin")
          }), (0, ZI.jsx)("div", {
            className: "LobbyManageModeText",
            children: TI(`worldSocial:${eI.visibility}`)
          })]
        }), "whitelist" === eI.visibility && eI.you.canEditWhitelist && (0, ZI.jsx)(PI, {
          state: eI,
          lobbyName: WI,
          listed: MI,
          isListed: II => {
            var RI;
            return null !== (RI = gI.get(II.toLowerCase())) && void 0 !== RI ? RI : (0, GI.n)(MI, II)
          },
          zk: (II, RI) => {
            (0, QI.reportAnalyticsClick)(RI ? {
              id: "lobby_manage.whitelist_add",
              value: "nA"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const WI = II.toLowerCase();
            gI.hold(WI, RI, sI.send(RI ? {
              type: "whitelistAdd",
              names: [II]
            } : {
              type: "whitelistRemove",
              name: II
            }, `whitelist:${WI}`))
          },
          WK: async II => {
            (0, QI.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const RI = await sI.send({
              type: "whitelistAdd",
              names: [II]
            }, "whitelist-field");
            return RI.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, ZI.jsx)(jI.c, {
                text: RI.message
              })
            }
          },
          statusOf: II => sI.statusOf(`whitelist:${II.toLowerCase()}`)
        }), "public" === eI.visibility && null !== eI.listing && (0, ZI.jsx)(yI, {
          manage: sI,
          listing: eI.listing
        })]
      })
    }
    var QR = sI(6658),
      TR = sI(1714);
    const eR = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const gR = (0, WI.memo)((function(II) {
      var RI;
      let {
        rule: sI,
        value: WI,
        status: QI,
        pending: TI,
        hiddenNames: eI,
        mF: gI,
        onAction: MI
      } = II;
      const {
        t: OI
      } = (0, zI.H)(), lI = II => gI(sI, II), AI = (II, RI) => {
        MI(sI, II, RI)
      }, cI = rI(OI, sI.label, eI), JI = sI.info ? rI(OI, sI.info, eI) : void 0, qI = sI.placeholder ? rI(OI, sI.placeholder, eI) : void 0, XI = (null !== (RI = sI.options) && void 0 !== RI ? RI : []).map((II => ({
        value: II.value,
        label: rI(OI, II.label, eI)
      }))), wI = Math.max(0, ...XI.map((II => function(II) {
        let RI = 0;
        for (const sI of II) RI += eR.test(sI) ? 2 : 1;
        return RI
      }(II.label)))), EI = QI && (0, ZI.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, ZI.jsx)(LI, {
          status: QI
        })
      }), kI = (0, ZI.jsxs)("div", {
        className: "SliderText",
        children: [cI, void 0 !== JI && (0, ZI.jsx)(TR.d, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: JI
        })]
      });
      return "toggle" === sI.kind ? (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)(QR.e, {
          label: cI,
          checked: !0 === WI,
          circleInfoText: JI,
          disabled: TI,
          onClick: lI
        }), EI]
      }) : "choice" === sI.kind && XI.length <= 3 ? (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)(QR.g, {
          label: cI,
          options: XI,
          value: String(WI),
          circleInfoText: JI,
          onChange: lI
        }), EI]
      }) : (0, ZI.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [kI, "choice" === sI.kind && (0, ZI.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": wI
          },
          children: (0, ZI.jsx)(vI.b, {
            options: XI,
            value: String(WI),
            disabled: TI,
            revealOnOpen: !0,
            onChange: II => {
              lI(II.value)
            }
          })
        }), ("number" === sI.kind || "text" === sI.kind) && (0, ZI.jsx)(FI, {
          value: null === WI ? "" : String(WI),
          placeholder: qI,
          ariaLabel: cI,
          onSave: II => {
            const RI = II.trim(),
              WI = Number(RI);
            return lI("number" === sI.kind && "" !== RI && Number.isFinite(WI) ? WI : RI)
          }
        }), "action" === sI.kind && (0, ZI.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [XI.length > 3 && (0, ZI.jsx)(vI.b, {
            options: XI,
            value: {
              value: "",
              label: null !== qI && void 0 !== qI ? qI : cI
            },
            disabled: TI,
            revealOnOpen: !0,
            onChange: II => {
              AI(II.value)
            }
          }), XI.length > 0 && XI.length <= 3 && XI.map((II => (0, ZI.jsx)(bI.k, {
            className: "SmallTextLight",
            disabled: TI,
            onClick: () => {
              AI(II.value)
            },
            children: II.label
          }, II.value))), 0 === XI.length && (0, ZI.jsx)(bI.k, {
            className: "SmallTextLight",
            disabled: TI,
            onClick: () => {
              AI()
            },
            children: null !== qI && void 0 !== qI ? qI : cI
          })]
        }), "names" === sI.kind && (0, ZI.jsx)(MR, {
          names: Array.isArray(WI) ? WI : [],
          pending: TI,
          onAction: AI
        }), EI]
      })
    }));

    function MR(II) {
      let {
        names: RI,
        pending: sI,
        onAction: QI
      } = II;
      const {
        t: TI
      } = (0, zI.H)(), eI = (0, WI.useRef)(null), [gI, MI] = (0, WI.useState)(""), OI = () => {
        const II = gI.trim();
        "" !== II && (QI(II, "add"), eI.current && (eI.current.value = ""), MI(""))
      };
      return (0, ZI.jsxs)("div", {
        className: "LobbyManageNames",
        children: [RI.map((II => (0, ZI.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, ZI.jsx)("span", {
            className: "LobbyManageNameText",
            children: II
          }), (0, ZI.jsx)(bI.k, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: TI("lobbyManage:removeName", {
              name: II
            }),
            disabled: sI,
            onClick: () => {
              QI(II, "remove")
            },
            children: (0, ZI.jsx)(JI.b, {
              name: "xmark"
            })
          })]
        }, II))), (0, ZI.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, ZI.jsx)(nI.d, {
            domRef: eI,
            placeholderText: TI("lobbyManage:namePlaceholder"),
            ariaLabel: TI("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: II => {
              MI(II)
            },
            onEnter: OI
          }), (0, ZI.jsx)(bI.k, {
            className: "SmallTextLight",
            disabled: sI || "" === gI.trim(),
            onClick: OI,
            children: TI("lobbyManage:addHere")
          })]
        })]
      })
    }
    const OR = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function lR(II, RI) {
      return OR.map((sI => {
        let {
          group: WI,
          title: QI
        } = sI;
        const TI = II.filter((II => II.group === WI && void 0 === II.parent)).map((sI => {
          const WI = !0 === RI(sI) ? II.filter((II => II.parent === sI.key)) : [];
          return {
            rule: sI,
            children: WI
          }
        }));
        return {
          group: WI,
          title: QI,
          items: TI
        }
      }))
    }

    function AR(II) {
      return II.flatMap((II => {
        let {
          items: RI
        } = II;
        return RI.flatMap((II => {
          let {
            rule: RI,
            children: sI
          } = II;
          return [RI, ...sI]
        }))
      }))
    }

    function cR(II) {
      let {
        manage: RI,
        rowsShown: sI
      } = II;
      const {
        t: TI
      } = (0, zI.H)(), eI = (0, kI.g)("hiddenPlayerNames"), {
        rules: gI
      } = RI.state, MI = lI(), OI = II => {
        const RI = MI.get(II.key);
        return void 0 === RI ? II.value : RI
      }, AI = lR(gI, OI), [cI] = (0, WI.useState)((() => AR(AI).map((II => II.key)))), JI = sI === 1 / 0 ? null : new Set(cI.slice(0, sI)), qI = II => null === JI || JI.has(II.key), {
        hold: wI
      } = MI, EI = (0, WI.useCallback)(((II, sI) => {
        (0, QI.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: II.key
        });
        const WI = RI.send({
          type: "setRule",
          key: II.key,
          value: sI
        }, `rule:${II.key}`);
        return wI(II.key, sI, WI), WI
      }), [RI, wI]), bI = (0, WI.useCallback)(((II, sI, WI) => {
        (0, QI.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: II.key
        }), RI.send({
          type: "ruleAction",
          key: II.key,
          ...void 0 === sI ? {} : {
            arg: sI
          },
          ...void 0 === WI ? {} : {
            op: WI
          }
        }, `rule:${II.key}`, void 0 === WI ? TI("lobbyManage:setJustNow") : void 0)
      }), [RI, TI]), xI = II => {
        const sI = `rule:${II.key}`;
        return (0, ZI.jsx)(gR, {
          rule: II,
          value: OI(II),
          status: RI.statusOf(sI),
          pending: RI.isPending(sI),
          hiddenNames: eI,
          mF: EI,
          onAction: bI
        }, II.key)
      };
      return (0, ZI.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: AI.map((II => {
          let {
            group: RI,
            title: sI,
            items: QI
          } = II;
          const eI = QI.filter((II => {
            let {
              rule: RI
            } = II;
            return qI(RI)
          }));
          return 0 === eI.length ? null : (0, ZI.jsxs)(WI.Fragment, {
            children: [(0, ZI.jsx)(XI.e, {
              label: TI(sI)
            }), eI.map((II => {
              let {
                rule: RI,
                children: sI
              } = II;
              return 0 === sI.length ? xI(RI) : (0, ZI.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [xI(RI), sI.filter(qI).map(xI)]
              }, RI.key)
            }))]
          }, RI)
        }))
      })
    }
    const zR = {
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
      JR = 5,
      qR = (0, WI.memo)((function(II) {
        let {
          page: RI,
          manage: sI,
          leaderboard: QI,
          focusRequest: TI,
          onFocused: eI,
          ruleRowsShown: gI
        } = II;
        return "leaderboard" === RI ? (0, ZI.jsx)(WI.Suspense, {
          fallback: (0, ZI.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ZI.jsx)(qI.b, {})
          }),
          children: QI
        }) : "joining" === RI ? (0, ZI.jsx)(IR, {
          manage: sI
        }) : "rules" === RI ? (0, ZI.jsx)(cR, {
          manage: sI,
          rowsShown: gI
        }) : (0, ZI.jsx)(DI, {
          manage: sI,
          focusRequest: TI,
          onFocused: eI
        })
      }));

    function XR(II) {
      let {
        page: RI
      } = II;
      const {
        t: sI
      } = (0, zI.H)(), WI = zR[RI];
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)(JI.b, {
          name: WI.icon
        }), " ", (0, ZI.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: sI(WI.title)
        })]
      })
    }

    function wR(II) {
      var RI;
      const {
        t: sI
      } = (0, zI.H)(), {
        pages: TI,
        landing: eI
      } = II, MI = (0, WI.useRef)(null), OI = (0, WI.useRef)(null), lI = (0, WI.useRef)(null), AI = (0, WI.useRef)(new Map), [JI, qI] = (0, WI.useState)(null), kI = (0, WI.useRef)(JI), bI = (0, WI.useRef)(0), [xI, SI] = (0, WI.useState)(TI[0]), HI = null !== JI && void 0 !== JI ? JI : TI.includes(xI) ? xI : TI[0], [pI] = (0, WI.useState)(null !== (RI = null === eI || void 0 === eI ? void 0 : eI.page) && void 0 !== RI ? RI : null), vI = null !== pI && TI.includes(pI) ? [pI, ...TI.filter((II => II !== pI))] : TI, [KI] = (0, WI.useState)((() => {
        const RI = AR(lR(II.manage.state.rules, (II => II.value)));
        return Math.max(1, Math.ceil(RI.length / JR))
      })), rI = vI.flatMap((II => "rules" === II ? Array(KI).fill(II) : [II])), dI = function(II, RI) {
        const [sI, QI] = (0, WI.useState)(II), TI = sI >= RI;
        return TI && sI !== 1 / 0 && QI(1 / 0), (0, WI.useLayoutEffect)((() => {
          if (TI) return;
          let II = !0;
          return (0, EI.d)().then((() => {
            II && QI((II => II + 1))
          })), () => {
            II = !1
          }
        }), [sI, TI]), TI ? 1 / 0 : sI
      }(1, rI.length), jI = rI.slice(0, dI), nI = new Set(jI), LI = dI < rI.length, CI = LI ? jI.filter((II => "rules" === II)).length * JR : 1 / 0, FI = (0, WI.useRef)(II.focusRequest);
      FI.current = II.focusRequest;
      const iI = II => {
          kI.current = II, qI(II)
        },
        mI = () => {
          var II, RI;
          MI.current.style.scrollPaddingTop = `${null!==(II=null===(RI=lI.current)||void 0===RI?void 0:RI.offsetHeight)&&void 0!==II?II:0}px`
        },
        VI = II => {
          const RI = MI.current,
            sI = AI.current.get(II);
          if (void 0 === sI) return;
          const WI = document.activeElement,
            QI = FI.current,
            TI = null === QI ? null : sI.querySelector(`[data-lobby-manage-row="${CSS.escape(QI.name)}"]`);
          mI(), WI instanceof HTMLElement && null !== TI && void 0 !== TI && TI.contains(WI) ? WI.scrollIntoView({
            block: "center"
          }) : null === sI.previousElementSibling ? RI.scrollTop = 0 : sI.scrollIntoView({
            block: "start"
          }), bI.current = RI.scrollTop
        },
        DI = II => {
          (0, QI.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: II
          }), iI(II), VI(II)
        },
        BI = () => {
          var II, RI;
          const sI = MI.current,
            WI = sI.getBoundingClientRect().top + (null !== (II = null === (RI = lI.current) || void 0 === RI ? void 0 : RI.offsetHeight) && void 0 !== II ? II : 0),
            QI = TI.map((II => {
              var RI, sI;
              return (null !== (RI = null === (sI = AI.current.get(II)) || void 0 === sI ? void 0 : sI.getBoundingClientRect().top) && void 0 !== RI ? RI : 1 / 0) - WI
            })),
            eI = !LI && sI.scrollTop + sI.clientHeight >= sI.scrollHeight - 1;
          SI(TI[(0, gI.f)(QI, eI)])
        },
        tI = () => {
          null !== kI.current && (iI(null), BI())
        };
      (0, WI.useLayoutEffect)((() => {
        null !== eI && TI.includes(eI.page) && DI(eI.page)
      }), [null === eI || void 0 === eI ? void 0 : eI.seq]), (0, WI.useLayoutEffect)((() => {
        null === kI.current || TI.includes(kI.current) || tI()
      }));
      const {
        onFocused: fI
      } = II, YI = (0, WI.useCallback)((II => {
        null !== kI.current && VI(kI.current), fI(II)
      }), [fI]);
      (0, WI.useLayoutEffect)((() => {
        const II = kI.current;
        null !== II && (!LI || TI.indexOf(rI[dI - 1]) < TI.indexOf(II)) && VI(II)
      }), [dI]), (0, WI.useEffect)((() => {
        const II = new ResizeObserver((() => {
          null !== kI.current ? VI(kI.current) : mI()
        }));
        return II.observe(MI.current), II.observe(OI.current), () => {
          II.disconnect()
        }
      }), []), (0, WI.useLayoutEffect)((() => {
        const II = lI.current,
          RI = null === II || void 0 === II ? void 0 : II.querySelector(".SegmentedToggleOptionSelected");
        RI && (II.scrollLeft = Math.min(RI.offsetLeft, Math.max(II.scrollLeft, RI.offsetLeft + RI.offsetWidth - II.clientWidth)))
      }), [HI]);
      return (0, ZI.jsxs)("div", {
        ref: MI,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === kI.current ? BI() : Math.abs(MI.current.scrollTop - bI.current) > 1 && tI()
        },
        onClick: II => {
          var RI;
          null !== (RI = lI.current) && void 0 !== RI && RI.contains(II.target) || tI()
        },
        onFocus: II => {
          var RI;
          const sI = null === kI.current ? null : AI.current.get(kI.current);
          !sI || sI.contains(II.target) || null !== (RI = lI.current) && void 0 !== RI && RI.contains(II.target) || tI()
        },
        children: [TI.length > 1 && (0, ZI.jsx)("div", {
          ref: lI,
          className: "LobbyManageChips",
          children: (0, ZI.jsx)(wI.c, {
            options: TI.map((II => ({
              value: II,
              label: (0, ZI.jsx)(XR, {
                page: II
              }),
              ariaLabel: sI(zR[II].title)
            }))),
            value: HI,
            padTabs: "2",
            ariaLabel: sI("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: DI
          })
        }), (0, ZI.jsx)("div", {
          ref: OI,
          className: cI()("LobbyManageInner", {
            Staging: LI
          }),
          children: TI.filter((II => nI.has(II))).map((RI => {
            const sI = RI === JI;
            return (0, ZI.jsxs)("section", {
              ref: II => {
                II ? AI.current.set(RI, II) : AI.current.delete(RI)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": sI || void 0,
              children: [TI.length > 1 && (0, ZI.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": sI || void 0,
                "data-pad-unavailable": sI || void 0,
                children: (0, ZI.jsx)(XI.e, {
                  label: (0, ZI.jsx)(XR, {
                    page: RI
                  })
                })
              }), (0, ZI.jsx)(qR, {
                page: RI,
                manage: II.manage,
                leaderboard: II.leaderboard,
                focusRequest: II.focusRequest,
                onFocused: YI,
                ruleRowsShown: "rules" === RI ? CI : 1 / 0
              })]
            }, RI)
          }))
        })]
      })
    }

    function ER(II) {
      return void 0 === (null === II || void 0 === II ? void 0 : II.page) ? null : {
        page: II.page,
        seq: II.seq
      }
    }

    function kR(II) {
      let {
        leaderboard: RI
      } = II;
      const sI = function() {
          const II = (0, MI.f)("lobbyManage"),
            [RI, sI] = (0, WI.useReducer)((II => II + 1), 0),
            [QI] = (0, WI.useState)((() => new OI.b(sI)));
          return (0, WI.useEffect)((() => {
            const II = QI.nextDeadline();
            if (null === II) return;
            const RI = setTimeout((() => {
              QI.expire(Date.now()), sI()
            }), Math.max(0, II - Date.now()));
            return () => {
              clearTimeout(RI)
            }
          })), (0, WI.useMemo)((() => null === II ? null : {
            state: II,
            send: (II, RI, WI) => {
              const TI = QI.send(II, RI, null !== WI && void 0 !== WI ? WI : null);
              return sI(), TI
            },
            statusOf: II => QI.statusOf(II, Date.now()),
            showStatus: (II, RI) => {
              QI.show(II, RI)
            },
            isPending: II => QI.isPending(II)
          }), [II, RI, QI])
        }(),
        lI = (0, gI.i)((0, TI.d)()),
        AI = (0, eI.g)(),
        [cI, zI] = (0, WI.useState)((() => ER(AI))),
        [JI, qI] = (0, WI.useState)(null);
      return (0, WI.useEffect)((() => {
        null === AI && (0, QI.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, WI.useEffect)((() => {
        null !== AI && (zI((II => (null === II || void 0 === II ? void 0 : II.seq) === AI.seq ? II : ER(AI))), void 0 !== AI.focusName && "players" === AI.page ? qI({
          name: AI.focusName,
          seq: AI.seq
        }) : (0, eI.e)(AI.seq))
      }), [null === AI || void 0 === AI ? void 0 : AI.seq]), null === sI ? null : (0, ZI.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, ZI.jsx)(wR, {
          pages: (0, gI.e)(sI.state, lI),
          manage: sI,
          leaderboard: RI,
          focusRequest: JI,
          onFocused: eI.e,
          landing: cI
        })
      })
    }
  },
  39715: (II, RI, sI) => {
    sI.d(RI, {
      b: () => lI,
      e: () => MI
    });
    var WI = sI(1872),
      QI = sI(2473),
      TI = sI(2452);
    const eI = 1e4;
    let gI = 0;

    function MI(II) {
      const RI = ++gI;
      return new Promise((sI => {
        const gI = RI => {
            MI(), clearTimeout(OI), !1 === (null === RI || void 0 === RI ? void 0 : RI.ok) && (0, WI.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: II.type
            }), sI(RI)
          },
          MI = QI.c.subscribe("lobbyManage", (II => {
            const sI = function(II, RI) {
              var sI;
              return null !== (sI = null === II || void 0 === II ? void 0 : II.results.find((II => II.requestId === RI))) && void 0 !== sI ? sI : null
            }(II, RI);
            null !== sI && gI(sI)
          })),
          OI = setTimeout((() => {
            gI(null)
          }), eI);
        TI.gameBridge.send("lobbyManage", {
          ...II,
          requestId: RI
        })
      }))
    }
    const OI = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class lI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MI;
        this.onChange = II, this.sendAction = RI, this.pending = new Map, this.statuses = new Map
      }
      send(II, RI, sI) {
        var WI;
        return this.statuses.delete(RI), this.pending.set(RI, (null !== (WI = this.pending.get(RI)) && void 0 !== WI ? WI : 0) + 1), this.sendAction(II).then((II => {
          var WI;
          const QI = null !== II && void 0 !== II ? II : {
              requestId: -1,
              ok: !1,
              message: OI
            },
            TI = (null !== (WI = this.pending.get(RI)) && void 0 !== WI ? WI : 1) - 1;
          TI > 0 ? this.pending.set(RI, TI) : this.pending.delete(RI);
          const eI = !QI.ok || QI.message.length > 0 ? QI.message : null === sI ? null : [sI];
          return null !== eI && this.statuses.set(RI, {
            ok: QI.ok,
            text: eI,
            until: Date.now() + 4e3
          }), this.onChange(), QI
        }))
      }
      show(II, RI) {
        this.statuses.set(II, {
          ...RI,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(II) {
        for (const [RI, sI] of this.statuses) sI.until <= II && this.statuses.delete(RI)
      }
      nextDeadline() {
        let II = null;
        for (const sI of this.statuses.values()) {
          var RI;
          II = Math.min(null !== (RI = II) && void 0 !== RI ? RI : 1 / 0, sI.until)
        }
        return II
      }
      statusOf(II, RI) {
        const sI = this.statuses.get(II);
        return !sI || sI.until <= RI ? null : {
          ok: sI.ok,
          text: sI.text
        }
      }
      isPending(II) {
        return this.pending.has(II)
      }
    }
  },
  39720: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      e: () => AI,
      f: () => lI,
      i: () => OI,
      k: () => eI,
      m: () => WI,
      q: () => TI
    });
    const WI = 2;

    function QI(II, RI, sI) {
      const WI = II.filter((II => II.name !== RI)),
        QI = WI.filter((II => "none" === II.role)).sort(((II, RI) => RI.at - II.at)),
        TI = WI.filter((II => "none" !== II.role)).sort(((II, RI) => sI.indexOf(II.role) - sI.indexOf(RI.role) || RI.at - II.at));
      return [...II.some((II => II.name === RI)) && null !== RI ? [RI] : [], ...[...QI, ...TI].map((II => II.name))]
    }

    function TI(II, RI) {
      const sI = II.banned.map((II => II.name)),
        WI = new Set(sI);
      return {
        here: QI(II.here, RI, II.roles.map((II => II.role))),
        away: II.away.filter((II => !WI.has(II.name))).map((II => II.name)),
        banned: sI
      }
    }

    function eI(II, RI, sI) {
      const WI = new Set([...II.here, ...II.away, ...II.banned]),
        QI = TI(RI, sI),
        eI = RI => {
          const sI = QI[RI].filter((II => !WI.has(II)));
          for (const II of sI) WI.add(II);
          return [...II[RI], ...sI]
        };
      return {
        here: eI("here"),
        away: eI("away"),
        banned: eI("banned")
      }
    }

    function gI(II, RI) {
      const sI = II.here.find((II => II.name === RI));
      if (sI) return {
        section: "here",
        player: sI
      };
      const WI = II.banned.find((II => II.name === RI));
      if (WI) return {
        section: "banned",
        bannedAt: WI.at
      };
      const QI = II.away.find((II => II.name === RI));
      return QI ? {
        section: "away",
        player: QI
      } : {
        section: "gone"
      }
    }
    const MI = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function OI(II) {
      const RI = II.can.roles.filter((RI => "none" !== RI || "none" !== II.role));
      return RI.some((RI => RI !== II.role)) ? RI : []
    }

    function lI(II, RI) {
      if ("banned" === II.section) return {
        ...MI,
        unban: !0
      };
      if ("gone" === II.section) return MI;
      const {
        player: sI
      } = II, WI = "here" === II.section, QI = OI(sI), TI = WI && RI && null !== sI.gamemode && sI.can.gamemode;
      return {
        gamemode: TI,
        roles: QI,
        fixedRole: 0 !== QI.length || "none" === sI.role && !TI ? null : sI.role,
        kick: WI && sI.can.kick,
        ban: sI.can.ban,
        unban: !1
      }
    }

    function AI(II, RI) {
      return II.here.filter((II => II.name !== RI && "none" === II.role && II.can.kick)).length
    }
  },
  39901: (II, RI, sI) => {
    sI.d(RI, {
      e: () => AI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(2129),
      gI = sI(1829),
      MI = sI(1845),
      OI = sI(1747),
      lI = sI(1575);

    function AI(II) {
      let {
        label: RI,
        icon: sI,
        placeholder: QI,
        onSubmit: AI
      } = II;
      const cI = (0, WI.useRef)(null),
        [zI, JI] = (0, WI.useState)(""),
        [qI, XI] = (0, WI.useState)("Enter"),
        [wI, EI] = (0, WI.useState)(null);
      (0, WI.useEffect)((() => {
        if ("Success" !== qI && "Error" !== qI) return;
        const II = setTimeout((() => {
          "Success" === qI && cI.current && (cI.current.value = "", JI("")), XI("Enter")
        }), "Success" === qI ? 1e3 : 4e3);
        return () => {
          clearTimeout(II)
        }
      }), [qI]);
      const kI = () => {
        const II = zI.trim();
        "" !== II && "Enter" === qI && (XI("Loading"), AI(II).then((II => {
          cI.current && ("error" in II ? null === II.error ? XI("Enter") : (EI(II.error), XI("Error")) : XI("Success"))
        })))
      };
      return (0, lI.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: II => {
          II.target === cI.current && "Escape" !== II.key && II.stopPropagation()
        },
        children: [(0, lI.jsxs)("div", {
          className: TI()("AddFriendBodyOverlay", `AddFriendBodyOverlay${qI}`),
          children: ["Loading" === qI && (0, lI.jsx)(MI.b, {}), "Success" === qI && (0, lI.jsx)(OI.b, {
            name: "check"
          }), "Error" === qI && wI]
        }), (0, lI.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, lI.jsx)(eI.d, {
            className: "PlayerSearchInput",
            domRef: cI,
            maxLength: 32,
            placeholderText: QI,
            ariaLabel: QI,
            stopPropagation: !1,
            onValueChange: II => {
              JI(II)
            },
            onEnter: kI
          }), (0, lI.jsxs)(gI.g, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== qI || "" === zI.trim(),
            onClick: kI,
            children: [(0, lI.jsx)(OI.b, {
              name: sI
            }), " ", RI]
          })]
        })]
      })
    }
  },
  39879: (II, RI, sI) => {
    sI.d(RI, {
      d: () => AI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1468),
      gI = sI(1747),
      MI = sI(1575);
    const OI = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      lI = ["unlisted", "public", "whitelist", "private"];

    function AI(II) {
      let {
        visibility: RI,
        onPick: sI
      } = II;
      const {
        t: QI
      } = (0, eI.H)(), AI = (0, WI.useRef)([]);
      return (0, MI.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": QI("worldSocial:whoCanJoin"),
        children: lI.map(((II, WI) => {
          const eI = II === RI;
          return (0, MI.jsxs)("button", {
            ref: II => {
              AI.current[WI] = II
            },
            type: "button",
            className: TI()("WorldSocialTile", {
              WorldSocialTileSelected: eI
            }),
            "aria-pressed": eI,
            tabIndex: eI ? 0 : -1,
            onKeyDown: II => {
              ((II, RI) => {
                const sI = "ArrowRight" === II.key || "ArrowDown" === II.key ? 1 : "ArrowLeft" === II.key || "ArrowUp" === II.key ? -1 : 0;
                var WI;
                0 !== sI && (II.preventDefault(), null === (WI = AI.current[(RI + sI + lI.length) % lI.length]) || void 0 === WI || WI.focus())
              })(II, WI)
            },
            onClick: () => {
              sI(II)
            },
            children: [(0, MI.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, MI.jsx)(gI.b, {
                name: OI[II]
              })
            }), (0, MI.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, MI.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: QI(`worldSocial:${II}`)
              }), (0, MI.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: QI(`worldSocial:${II}Description`)
              })]
            })]
          }, II)
        }))
      })
    }
  },
  39896: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI
    });
    var WI = sI(1468),
      QI = sI(4209),
      TI = sI(5778),
      eI = sI(1575);

    function gI(II) {
      let {
        nA: RI,
        children: sI,
        ...gI
      } = II;
      const {
        t: MI
      } = (0, WI.H)();
      return (0, eI.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          RI.onChange(!RI.on)
        },
        children: (0, eI.jsx)(QI.f, {
          ...gI,
          opensProfileCard: !1,
          children: (0, eI.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: II => {
              II.stopPropagation()
            },
            children: [sI, (0, eI.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, eI.jsx)(TI.b, {
                checked: RI.on,
                disabled: !1,
                ariaLabel: MI("worldSocial:letJoin", {
                  playerName: gI.playerSocialPreview.name
                }),
                onChange: II => {
                  RI.onChange(II.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  39877: (II, RI, sI) => {
    sI.d(RI, {
      c: () => JI
    });
    var WI = sI(73),
      QI = sI(1468),
      TI = sI(2362),
      eI = sI(117),
      gI = sI(30),
      MI = sI(1872),
      OI = sI(4252),
      lI = sI(36472),
      AI = sI(1829),
      cI = sI(1747),
      zI = sI(1575);

    function JI(II) {
      let {
        worldCode: RI,
        message: sI
      } = II;
      const {
        t: JI
      } = (0, QI.H)(), {
        isTouchScreen: qI
      } = (0, gI.n)(["isTouchScreen"]), XI = eI.featureFlags.canUseInviteLinks, wI = (0, lI.i)(XI && null === sI), [EI, kI] = (0, OI.i)(), bI = (0, WI.useRef)(null);
      if (null !== sI) return (0, zI.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, zI.jsx)(cI.b, {
          name: "lock"
        }), (0, zI.jsx)("span", {
          children: sI
        })]
      });
      const xI = XI ? wI : RI,
        SI = qI && XI && (0, OI.b)();
      return (0, zI.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!XI && (0, zI.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: JI("worldSocial:worldCode")
        }), (0, zI.jsx)("input", {
          ref: bI,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== xI && void 0 !== xI ? xI : "",
          "aria-label": JI(XI ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: II => {
            II.currentTarget.select()
          }
        }), (0, zI.jsxs)(AI.g, {
          className: "WorldSocialCopy",
          disabled: null === xI,
          onClick: () => {
            null !== xI && (0, OI.e)(xI, {
              useShareSheet: SI,
              onOutcome: II => {
                if ((0, MI.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== II || XI ? II : "code"
                  }), "copied" === II) kI();
                else if ("failed" === II) {
                  var RI;
                  null === (RI = bI.current) || void 0 === RI || RI.focus(), TI.d.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, zI.jsx)(cI.b, {
            name: EI ? "check" : SI ? "up-from-bracket" : "copy"
          }), " ", JI(EI ? "general:copied" : SI ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  39888: (II, RI, sI) => {
    sI.d(RI, {
      c: () => zI,
      g: () => cI,
      h: () => AI
    });
    var WI = sI(724),
      QI = sI(1468),
      TI = sI(2073),
      eI = sI(4209),
      gI = sI(4161),
      MI = sI(1829),
      OI = sI(39896),
      lI = sI(1575);

    function AI(II, RI) {
      var sI;
      return {
        isError: !1,
        name: II,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== RI && void 0 !== RI ? RI : {},
        nameColour: null !== (sI = null === RI || void 0 === RI ? void 0 : RI.nameColour) && void 0 !== sI ? sI : WI.c,
        location: {
          status: "offline"
        }
      }
    }

    function cI(II) {
      let {
        player: RI,
        isFriend: sI = !1,
        status: WI,
        showLocation: MI = void 0 === WI,
        nA: AI,
        onSendFriendRequest: cI,
        actions: zI,
        zIndex: JI
      } = II;
      const {
        t: qI
      } = (0, QI.H)();
      let XI = WI;
      null !== AI && void 0 !== AI && AI.on && (XI = (0, lI.jsxs)(lI.Fragment, {
        children: [null !== WI && void 0 !== WI ? WI : (0, lI.jsx)(gI.b, {
          socialPreview: RI
        }), (0, lI.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", qI("worldSocial:canJoin")]
        })]
      }));
      const wI = {
        playerSocialPreview: RI,
        isFriend: sI,
        hideFriendBadge: !0,
        onFriendRemoved: sI ? II => {
          TI.c.removeFriendFromState(II)
        } : void 0,
        status: XI,
        showLocation: MI,
        onSendFriendRequest: cI,
        zIndex: JI
      };
      return AI ? (0, lI.jsx)(OI.e, {
        ...wI,
        nA: AI,
        children: zI
      }) : (0, lI.jsx)(eI.f, {
        ...wI,
        opensProfileCard: !1,
        children: zI || void 0
      })
    }

    function zI(II) {
      let {
        row: RI,
        nA: sI,
        canInvite: WI,
        invited: TI,
        onInvite: eI,
        zIndex: gI
      } = II;
      const {
        t: OI
      } = (0, QI.H)(), AI = "online" === RI.place ? MI.g : MI.k;
      return (0, lI.jsx)(cI, {
        player: RI.friend,
        isFriend: !0,
        status: "here" === RI.place ? OI("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        nA: sI,
        zIndex: gI,
        actions: WI && (0, lI.jsx)(AI, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: TI,
          onClick: eI,
          ariaLabel: `${OI("worldSocial:invite")} ${RI.friend.name}`,
          children: OI(TI ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  39865: (II, RI, sI) => {
    sI.d(RI, {
      d: () => MI,
      f: () => eI,
      j: () => OI
    });
    var WI = sI(73),
      QI = sI(6078),
      TI = sI(2362);

    function eI(II) {
      const RI = {
        lobbyName: II,
        answer: null,
        response: QI.c.getSocialSettings(II)
      };
      return RI.response.then((II => {
        RI.answer = II
      })), RI
    }
    const gI = new Map;

    function MI(II) {
      gI.set(II.lobbyName, II)
    }

    function OI(II) {
      const [RI] = (0, WI.useState)((() => function(II) {
        var RI;
        const sI = null !== (RI = gI.get(II)) && void 0 !== RI ? RI : null;
        return null !== sI && void 0 !== sI && sI.answer && "error" in sI.answer ? null : sI
      }(II))), [sI, eI] = (0, WI.useState)((() => null !== RI && void 0 !== RI && RI.answer && "settings" in RI.answer ? RI.answer.settings : null)), [MI, OI] = (0, WI.useState)(!0), [lI, AI] = (0, WI.useState)(null !== sI), cI = (0, WI.useRef)(sI);
      cI.current = sI;
      const zI = (0, WI.useRef)(0),
        JI = (0, WI.useRef)(0),
        qI = (0, WI.useRef)(!1),
        XI = (0, WI.useRef)(!0),
        wI = (0, WI.useCallback)((async RI => {
          const sI = ++zI.current,
            WI = await (null !== RI && void 0 !== RI ? RI : QI.c.getSocialSettings(II));
          XI.current && sI === zI.current && (AI(!0), OI(!1), "error" in WI || eI(WI.settings))
        }), [II]),
        EI = (0, WI.useCallback)((() => {
          OI(!0), wI()
        }), [wI]),
        kI = (0, WI.useCallback)((() => {
          JI.current > 0 ? qI.current = !0 : wI()
        }), [wI]);
      (0, WI.useEffect)((() => (XI.current = !0, gI.delete(II), OI(!0), wI(null === RI || void 0 === RI ? void 0 : RI.response), () => {
        XI.current = !1
      })), [wI, II, RI]);
      const bI = II => {
        zI.current++, OI(!1), cI.current = II, eI(II)
      };
      return {
        settings: sI,
        loading: MI,
        answered: lI,
        retry: EI,
        refresh: kI,
        change: async function(RI, sI) {
          let {
            quiet: WI = !1,
            onAnswer: eI
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const gI = cI.current;
          if (null === gI) return !1;
          bI(sI(gI)), JI.current > 0 && (qI.current = !0), JI.current++;
          const MI = await QI.c.setSocialSettings(II, RI);
          JI.current--;
          const OI = !("error" in MI);
          if (!XI.current) return OI;
          if (null === eI || void 0 === eI || eI(MI), WI);
          else if ("error" in MI) TI.d.showMessage({
            translationKey: MI.error
          });
          else
            for (const II of MI.notFound) TI.d.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: II
              }
            });
          if (JI.current > 0) return OI;
          const lI = qI.current;
          return qI.current = !1, !lI && "settings" in MI ? bI(MI.settings) : (lI || bI(gI), wI()), OI
        }
      }
    }
  },
  39909: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      h: () => TI
    });
    var WI = sI(197);
    const QI = new Map;

    function TI(II, RI) {
      var sI;
      const WI = null !== (sI = QI.get(II)) && void 0 !== sI ? sI : new Map;
      WI.set(RI, Date.now()), QI.set(II, WI)
    }

    function eI(II) {
      const RI = QI.get(II);
      if (!RI) return [];
      const sI = Date.now();
      for (const [QI, TI] of RI) sI - TI >= WI.s && RI.delete(QI);
      return [...RI.keys()]
    }
  },
  39872: (II, RI, sI) => {
    function WI(II, RI) {
      const sI = RI.toLowerCase();
      for (const WI of II)
        if (WI.toLowerCase() === sI) return !0;
      return !1
    }

    function QI(II, RI, sI) {
      const QI = [],
        TI = [],
        eI = [];
      for (const gI of II) !gI.isError && gI.name && ("inGame" === gI.location.status && gI.location.inLobbyName === RI || WI(sI, gI.name) ? TI.push({
        friend: gI,
        place: "here"
      }) : "offline" === gI.location.status ? eI.push({
        friend: gI,
        place: "offline"
      }) : QI.push({
        friend: gI,
        place: "online"
      }));
      return [...QI, ...TI, ...eI]
    }

    function TI(II, RI, sI) {
      const QI = [],
        TI = II.flatMap((II => "here" === II.place ? [II.friend.name] : []));
      for (const eI of [...TI, ...RI]) WI(QI, eI) || WI(sI, eI) || QI.push(eI);
      return QI
    }

    function eI(II, RI) {
      return null === II || void 0 === II || !II.canManage || WI(II.whitelist, RI) ? "none" : "whitelist" === II.visibility ? "required" : "quiet"
    }

    function gI(II) {
      if (null === II) return !0;
      const {
        visibility: RI
      } = II;
      return "public" === RI || "unlisted" === RI || "whitelist" === RI && II.canManage
    }

    function MI(II, RI, sI) {
      if (sI) {
        const sI = RI.filter((RI => !WI(II.whitelist, RI)));
        return {
          ...II,
          whitelist: [...II.whitelist, ...sI]
        }
      }
      return {
        ...II,
        whitelist: II.whitelist.filter((II => !WI(RI, II)))
      }
    }

    function OI(II, RI) {
      const sI = [];
      for (let WI = 0; WI < II.length; WI += RI) sI.push(II.slice(WI, WI + RI));
      return sI
    }
    sI.d(RI, {
      e: () => gI,
      h: () => TI,
      l: () => QI,
      n: () => WI,
      r: () => OI,
      v: () => eI,
      y: () => MI
    })
  },
  40149: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(73),
      QI = sI(3850);

    function TI() {
      const II = (0, QI.f)("lobbyLeaderboardInfo");
      return (0, WI.useMemo)((() => function(II) {
        if (null === II) return null;
        const RI = Object.entries(II),
          sI = RI.filter((II => {
            let [, RI] = II;
            return void 0 !== RI
          }));
        if (sI.length === RI.length) return II;
        const WI = Object.fromEntries(sI),
          QI = Object.keys(II).filter((II => !Object.hasOwn(WI, II)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${QI.join(", ")}`), WI
      }(II)), [II])
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);