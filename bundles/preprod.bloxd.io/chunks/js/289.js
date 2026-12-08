export const id = 289;
export const ids = [289];
export const modules = {
  45588: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      LobbyManageView: () => HJ
    });
    var AP = RP(71),
      fP = RP(1826),
      sP = RP(40884),
      SP = RP(3894),
      GP = RP(3898),
      lP = RP(3867),
      wP = RP(40293);

    function IP() {
      const [PP, JP] = (0, AP.useState)(new Map);
      return {
        get: JP => PP.get(JP),
        hold: (0, AP.useCallback)(((PP, RP, AP) => {
          JP((JP => new Map(JP).set(PP, RP))), AP.then((() => {
            JP((JP => {
              const RP = new Map(JP);
              return RP.delete(PP), RP
            }))
          }))
        }), [])
      }
    }
    var gP = RP(1337),
      jP = RP.n(gP),
      vP = RP(1442),
      yP = RP(1706),
      zP = RP(1797),
      pP = RP(4771),
      xP = RP(4538),
      LP = RP(5610);
    var HP = RP(2460),
      ZP = RP(1784),
      nP = RP(40301),
      DP = RP(4756),
      TP = RP(4866),
      hP = RP(40600),
      aP = RP(5275),
      YP = RP(457);

    function iP(PP, JP, RP) {
      return JP.map((JP => {
        if ("string" === typeof JP) return JP;
        const AP = "str" in JP ? JP.str : JP;
        return "string" === typeof AP ? AP : "entityName" in AP ? AP.entityName : "translationKey" in AP ? PP(AP.translationKey, (0, vP.q)(AP.params, RP)) : ""
      })).join("")
    }

    function WP(PP, JP, RP, AP, fP) {
      return fP - AP < 6e4 ? PP(`${RP}JustNow`) : PP(RP, {
        time: (0, YP.kb)((0, vP.o)(JP, RP), AP, fP)
      })
    }
    var mP = RP(2359),
      OP = RP(2078),
      rP = RP(1536);

    function XP(PP) {
      let {
        status: JP
      } = PP;
      return (0, rP.jsx)("span", {
        className: jP()("LobbyManageStatus", {
          LobbyManageStatusRefused: !JP.ok
        }),
        children: (0, rP.jsx)(mP.d, {
          text: JP.text
        })
      })
    }

    function oP(PP) {
      let {
        names: JP,
        cap: RP,
        filterFrom: fP,
        moreLabel: sP,
        reveal: SP = null,
        renderRow: GP
      } = PP;
      const {
        t: lP
      } = (0, vP.A)(), [wP, IP] = (0, AP.useState)(!1), [gP, jP] = (0, AP.useState)(""), zP = wP || null !== SP && JP.indexOf(SP) >= RP, xP = (zP || JP.length <= RP) && null !== fP && JP.length > fP, LP = gP.trim().toLowerCase();
      let HP = zP ? JP : JP.slice(0, RP);
      return xP && "" !== LP && (HP = HP.filter((PP => PP.toLowerCase().includes(LP)))), (0, rP.jsxs)(rP.Fragment, {
        children: [xP && (0, rP.jsx)(OP.b, {
          className: "LobbyManageFilter",
          placeholderText: lP("lobbyManage:findName"),
          ariaLabel: lP("lobbyManage:findName"),
          onValueChange: PP => {
            jP(PP)
          }
        }), HP.length > 0 && (0, rP.jsx)("div", {
          className: "PlayerRows",
          children: HP.map(((PP, JP) => GP(PP, HP.length - JP)))
        }), !zP && JP.length > RP && (0, rP.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, rP.jsx)(pP.e, {
            label: (0, rP.jsxs)(rP.Fragment, {
              children: [sP, " ", (0, rP.jsx)(yP.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              IP(!0)
            }
          })
        })]
      })
    }

    function NP(PP) {
      let {
        value: JP,
        placeholder: RP,
        ariaLabel: fP,
        maxLength: sP,
        wide: SP = !1,
        onSave: GP
      } = PP;
      const lP = (0, AP.useRef)(null),
        [wP, IP] = (0, AP.useState)(0),
        gP = (0, AP.useRef)(!0),
        vP = (0, AP.useRef)(null),
        yP = (0, AP.useRef)({
          value: JP,
          onSave: GP
        });
      yP.current = {
        value: JP,
        onSave: GP
      };
      const zP = () => {
        const PP = vP.current;
        vP.current = null, null !== PP && PP !== yP.current.value && yP.current.onSave(PP).then((() => {
          gP.current && IP((PP => PP + 1))
        }))
      };
      return (0, AP.useEffect)((() => {
        null === vP.current && lP.current && (lP.current.value = JP)
      }), [JP, wP]), (0, AP.useEffect)((() => () => {
        gP.current = !1, zP()
      }), []), (0, rP.jsx)("div", {
        className: jP()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: SP
        }),
        onBlur: zP,
        children: (0, rP.jsx)(OP.b, {
          domRef: lP,
          defaultValue: JP,
          placeholderText: RP,
          ariaLabel: fP,
          maxLength: sP,
          onValueChange: PP => {
            vP.current = PP
          },
          onEnter: zP
        })
      })
    }
    const cP = ["mod", "coOwner"],
      FP = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function kP(PP) {
      var JP, RP, sP;
      let {
        name: SP,
        place: GP,
        openedIn: lP,
        isYou: wP,
        manage: gP,
        hiddenNames: jP,
        zIndex: zP
      } = PP;
      const {
        t: pP,
        selectedLanguage: xP
      } = (0, vP.A)(), [LP, HP] = (0, AP.useState)(null), {
        state: YP
      } = gP, mP = `player:${SP}`, OP = (0, nP.j)(GP, null !== YP.gamemodes), oP = gP.statusOf(mP), NP = gP.isPending(mP), kP = IP(), qP = Date.now(), eP = PP => {
        var JP, RP;
        return null !== (JP = null === (RP = (PP => YP.roles.find((JP => JP.role === PP)))(PP)) || void 0 === RP ? void 0 : RP.label) && void 0 !== JP ? JP : PP
      }, dP = PP => {
        const JP = FP[PP];
        return void 0 === JP ? void 0 : pP(JP)
      }, KP = "here" === GP.section || "away" === GP.section ? GP.player : null, BP = null !== (JP = kP.get("role")) && void 0 !== JP ? JP : null === KP || void 0 === KP ? void 0 : KP.role, QP = "here" === GP.section ? GP.player.id : null, {
        playerSocialPreview: CP,
        isFriend: MP
      } = null === QP ? {
        playerSocialPreview: (0, hP.j)(SP, null),
        isFriend: !1
      } : (0, TP.j)(QP, SP), UP = function() {
        gP.send(...arguments)
      }, tP = (PP, JP) => {
        kP.hold("role", PP, gP.send({
          type: "setRole",
          name: SP,
          role: PP
        }, mP, JP))
      };
      let bP = null;
      if ("ban" === (null === LP || void 0 === LP ? void 0 : LP.kind)) bP = pP("lobbyManageEntry:banConfirm", {
        playerName: SP
      });
      else if ("role" === (null === LP || void 0 === LP ? void 0 : LP.kind)) {
        var VP;
        bP = `${pP("lobbyManage:roleConfirm",{playerName:SP,role:eP(LP.role)})} ${null!==(VP=dP(LP.role))&&void 0!==VP?VP:""}`
      } else if (oP) bP = (0, rP.jsx)(XP, {
        status: oP
      });
      else if (wP) bP = pP("lobbyManage:you");
      else if ("here" === GP.section) "none" === GP.player.role && qP - GP.player.at < 6e5 && (bP = WP(pP, xP.code, "lobbyManage:joinedAgo", GP.player.at, qP));
      else if ("away" === GP.section) {
        if (GP.player.at > 0) {
          const PP = "kicked" === GP.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          bP = WP(pP, xP.code, PP, GP.player.at, qP)
        }
      } else "banned" === GP.section ? null !== GP.bannedAt && (bP = WP(pP, xP.code, "lobbyManage:bannedAgo", GP.bannedAt, qP)) : "banned" === lP && (bP = pP("lobbyManageEntry:unbanned"));
      return (0, rP.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": SP,
        children: (0, rP.jsxs)(DP.c, {
          playerSocialPreview: CP,
          isFriend: MP,
          status: bP,
          opensProfileCard: !wP && (0, TP.n)(!0, SP, jP),
          zIndex: zP,
          children: [null !== LP && (0, rP.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === LP.kind && (0, rP.jsxs)(ZP.J, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                HP(null), UP({
                  type: "ban",
                  name: SP
                }, mP)
              },
              children: [(0, rP.jsx)(yP.b, {
                name: "gavel"
              }), (0, rP.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: pP("lobbyManageEntry:ban")
              })]
            }), "role" === LP.kind && (0, rP.jsx)(ZP.c, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: LP.role
              },
              onClick: () => {
                HP(null), tP(LP.role)
              },
              children: pP("lobbyManage:makeRole", {
                role: eP(LP.role)
              })
            }), (0, rP.jsx)(ZP.f, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                HP(null)
              },
              children: pP("general:cancel")
            })]
          }), null === LP && (0, rP.jsxs)(rP.Fragment, {
            children: [(0, rP.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [OP.gamemode && null !== KP && (0, rP.jsx)(aP.c, {
                options: (null !== (RP = YP.gamemodes) && void 0 !== RP ? RP : []).map((PP => ({
                  value: PP.value,
                  label: iP(pP, PP.label, jP)
                }))),
                value: null !== (sP = kP.get("gamemode")) && void 0 !== sP ? sP : KP.gamemode,
                disabled: NP,
                revealOnOpen: !0,
                onChange: PP => {
                  (0, fP.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: PP.value
                  }), kP.hold("gamemode", PP.value, gP.send({
                    type: "setGamemode",
                    name: SP,
                    gamemode: PP.value
                  }, mP))
                }
              }), OP.roles.length > 0 && null !== KP && (0, rP.jsx)(aP.c, {
                options: [...YP.roles].reverse().filter((PP => OP.roles.includes(PP.role))).map((PP => ({
                  value: PP.role,
                  label: PP.label
                }))),
                value: "none" === BP ? void 0 : BP,
                placeholder: pP("lobbyManageEntry:giveRole"),
                disabled: NP,
                revealOnOpen: !0,
                onChange: PP => {
                  var JP;
                  (JP = PP.value) !== (null === KP || void 0 === KP ? void 0 : KP.role) && (cP.includes(JP) ? HP({
                    kind: "role",
                    role: JP
                  }) : ((0, fP.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: JP
                  }), tP(JP, dP(JP))))
                }
              }), null !== OP.fixedRole && (0, rP.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: eP(OP.fixedRole)
              })]
            }), (0, rP.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [OP.kick && (0, rP.jsxs)(ZP.f, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${pP("lobbyManageEntry:kick")} ${SP}`,
                disabled: NP,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  UP({
                    type: "kick",
                    name: SP
                  }, mP)
                },
                children: [(0, rP.jsx)(yP.b, {
                  name: "person-falling-burst"
                }), (0, rP.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: pP("lobbyManageEntry:kick")
                })]
              }), OP.ban && (0, rP.jsxs)(ZP.M, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${pP("lobbyManageEntry:ban")} ${SP}`,
                disabled: NP,
                padDestructive: !0,
                onClick: () => {
                  HP({
                    kind: "ban"
                  })
                },
                children: [(0, rP.jsx)(yP.b, {
                  name: "gavel"
                }), (0, rP.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: pP("lobbyManageEntry:ban")
                })]
              }), OP.unban && (0, rP.jsxs)(ZP.f, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${pP("lobbyManageEntry:unban")} ${SP}`,
                disabled: NP,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  UP({
                    type: "unban",
                    name: SP
                  }, mP)
                },
                children: [(0, rP.jsx)(yP.b, {
                  name: "user-unlock"
                }), (0, rP.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: pP("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function qP(PP) {
      var JP, RP, fP, sP;
      let {
        manage: SP,
        focusRequest: GP,
        onFocused: lP
      } = PP;
      const {
        t: wP
      } = (0, vP.A)(), IP = (0, HP.l)("players"), gP = (0, HP.l)("hiddenPlayerNames"), jP = (0, AP.useRef)(null), {
        state: zP
      } = SP, xP = null === IP.localId ? null : null !== (JP = null === (RP = IP.byId[IP.localId]) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : null, [LP] = (0, AP.useState)((() => (0, nP.t)(zP, xP))), DP = (0, nP.q)(LP, zP, xP), [TP, hP] = (0, AP.useState)(!1), aP = (0, nP.f)(zP, xP), YP = SP.statusOf("kickAll");
      (0, AP.useEffect)((() => {
        var PP, JP;
        if (null === GP) return;
        const RP = null === (PP = jP.current) || void 0 === PP ? void 0 : PP.querySelector(`[data-lobby-manage-row="${CSS.escape(GP.name)}"]`);
        null === RP || void 0 === RP || RP.scrollIntoView({
          block: "center"
        }), null === RP || void 0 === RP || null === (JP = RP.querySelector(".ProfilePreview")) || void 0 === JP || JP.focus({
          preventScroll: !0
        }), lP(GP.seq)
      }), [null === GP || void 0 === GP ? void 0 : GP.seq]);
      const iP = PP => (JP, RP) => (0, rP.jsx)(kP, {
        name: JP,
        place: (0, nP.d)(zP, JP),
        openedIn: PP,
        isYou: JP === xP,
        manage: SP,
        hiddenNames: gP,
        zIndex: RP
      }, JP);
      return (0, rP.jsxs)("div", {
        ref: jP,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [DP.here.length > 0 && (0, rP.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, rP.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, rP.jsx)(pP.e, {
              label: wP("lobbyManage:here"),
              meta: zP.here.length
            }), aP >= nP.r && !TP && (0, rP.jsxs)(ZP.M, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: SP.isPending("kickAll"),
              onClick: () => {
                hP(!0)
              },
              children: [(0, rP.jsx)(yP.b, {
                name: "person-falling-burst"
              }), " ", wP("lobbyManage:kickAll")]
            })]
          }), TP && aP >= nP.r && (0, rP.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, rP.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: wP("lobbyManage:kickAllConfirm", {
                count: aP
              })
            }), (0, rP.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, rP.jsx)(ZP.J, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  hP(!1), SP.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: wP("lobbyManage:kickAll")
              }), (0, rP.jsx)(ZP.f, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  hP(!1)
                },
                children: wP("general:cancel")
              })]
            })]
          }), YP && (0, rP.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, rP.jsx)(XP, {
              status: YP
            })
          }), (0, rP.jsx)(oP, {
            names: DP.here,
            cap: DP.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: iP("here")
          })]
        }), DP.away.length > 0 && (0, rP.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, rP.jsx)(pP.e, {
            label: wP("lobbyManage:notHere"),
            meta: DP.away.length
          }), (0, rP.jsx)(oP, {
            names: DP.away,
            cap: 5,
            filterFrom: null,
            moreLabel: wP("lobbyManage:allCount", {
              count: DP.away.length
            }),
            reveal: null !== (fP = null === GP || void 0 === GP ? void 0 : GP.name) && void 0 !== fP ? fP : null,
            renderRow: iP("away")
          })]
        }), DP.banned.length > 0 && (0, rP.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, rP.jsx)(pP.e, {
            label: wP("lobbyManage:banned"),
            meta: DP.banned.length
          }), (0, rP.jsx)(oP, {
            names: DP.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: wP("lobbyManage:allCount", {
              count: DP.banned.length
            }),
            reveal: null !== (sP = null === GP || void 0 === GP ? void 0 : GP.name) && void 0 !== sP ? sP : null,
            renderRow: iP("banned")
          })]
        })]
      })
    }
    var eP = RP(6269),
      dP = RP(1998),
      KP = RP(40580),
      BP = RP(40596),
      QP = RP(40588),
      CP = RP(40584),
      MP = RP(40613),
      UP = RP(40606),
      tP = RP(40610);

    function bP(PP) {
      const JP = new Set;
      for (const RP of PP) JP.add(RP.toLowerCase());
      return JP
    }

    function VP(PP) {
      var JP, RP;
      let {
        state: fP,
        lobbyName: sP,
        listed: SP,
        isListed: GP,
        nH: lP,
        RY: wP,
        statusOf: IP
      } = PP;
      const {
        t: gP,
        selectedLanguage: jP
      } = (0, vP.A)(), yP = (0, dP.l)(), zP = (0, HP.l)("players"), xP = null === zP.localId ? null : null !== (JP = null === (RP = zP.byId[zP.localId]) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : null, LP = (0, AP.useMemo)((() => (0, CP.i)(yP.friends, sP, fP.here.map((PP => PP.name)))), [yP.friends, sP, fP.here]), ZP = new Map(LP.map((PP => [PP.friend.name.toLowerCase(), PP]))), nP = function(PP) {
        let {
          refused: JP,
          listed: RP,
          here: AP,
          friends: fP,
          excluded: sP
        } = PP;
        const SP = bP(sP),
          GP = PP => PP.filter((PP => {
            const JP = PP.toLowerCase();
            return !SP.has(JP) && (SP.add(JP), !0)
          }));
        return {
          added: [],
          refused: GP(JP),
          listed: GP(RP),
          suggested: GP([...AP, ...fP])
        }
      }({
        refused: fP.refused.map((PP => PP.name)),
        listed: SP,
        here: fP.here.map((PP => PP.name)),
        friends: LP.flatMap((PP => "here" === PP.place ? [] : [PP.friend.name])),
        excluded: [...null === xP ? [] : [xP], ...[...fP.here, ...fP.away].flatMap((PP => "none" === PP.role || (0, CP.l)(SP, PP.name) ? [] : [PP.name]))]
      }), [DP] = (0, AP.useState)(nP), [aP, YP] = (0, AP.useState)([]), iP = function(PP, JP, RP) {
        const AP = bP(RP),
          fP = bP([...RP, ...PP.refused, ...PP.listed, ...PP.suggested]),
          sP = RP => [...PP[RP].filter((PP => !AP.has(PP.toLowerCase()))), ...JP[RP].filter((PP => {
            const JP = PP.toLowerCase();
            return !fP.has(JP) && (fP.add(JP), !0)
          }))];
        return {
          added: [...RP],
          refused: sP("refused"),
          listed: sP("listed"),
          suggested: sP("suggested")
        }
      }(DP, nP, aP), mP = (PP, JP) => {
        var RP, AP;
        const sP = PP.toLowerCase(),
          SP = ZP.get(sP),
          wP = fP.here.find((PP => PP.name.toLowerCase() === sP)),
          vP = fP.refused.find((PP => PP.name.toLowerCase() === sP)),
          yP = null !== (RP = null === IP || void 0 === IP ? void 0 : IP(PP)) && void 0 !== RP ? RP : null;
        let zP = null;
        yP ? zP = (0, rP.jsx)(XP, {
          status: yP
        }) : vP ? zP = WP(gP, jP.code, "lobbyManage:triedToJoinAgo", vP.at, Date.now()) : SP && wP ? zP = gP("lobbyManage:friendHere") : SP ? zP = "online" === SP.place ? gP("lobbyManage:friendOnline") : gP("lobbyManage:friend") : wP && (zP = gP("lobbyManage:hereStatus"));
        let pP = null !== (AP = null === SP || void 0 === SP ? void 0 : SP.friend) && void 0 !== AP ? AP : (0, hP.j)(PP, null);
        return !SP && null !== wP && void 0 !== wP && wP.id && (pP = (0, TP.j)(wP.id, wP.name).playerSocialPreview), (0, rP.jsx)(UP.b, {
          playerSocialPreview: pP,
          isFriend: void 0 !== SP,
          hideFriendBadge: !0,
          status: zP,
          zIndex: JP,
          cg: {
            on: GP(PP),
            onChange: JP => {
              lP(PP, JP)
            }
          }
        }, sP)
      }, OP = [...iP.added, ...iP.refused];
      return (0, rP.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, rP.jsx)(pP.e, {
          label: gP("worldSocial:whitelist"),
          meta: SP.length
        }), (0, rP.jsx)(tP.c, {
          label: gP("lobbyManage:add"),
          icon: "user-check",
          placeholder: gP("socialBar:enterPlayerName"),
          onSubmit: async PP => {
            const JP = await wP(PP);
            return JP.ok && YP((JP => [PP, ...JP])), JP
          }
        }), OP.length > 0 && (0, rP.jsx)("div", {
          className: "PlayerRows",
          children: OP.map(((PP, JP) => mP(PP, OP.length - JP)))
        }), (0, rP.jsx)(oP, {
          names: iP.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: gP("lobbyManage:allOnWhitelist", {
            count: iP.listed.length
          }),
          renderRow: mP
        }), (0, rP.jsx)(oP, {
          names: iP.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: gP("lobbyManage:allCount", {
            count: iP.suggested.length
          }),
          renderRow: mP
        })]
      })
    }

    function EP(PP) {
      let {
        manage: JP,
        listing: RP
      } = PP;
      const {
        t: AP
      } = (0, vP.A)(), sP = (PP, RP) => ((0, fP.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: PP
      }), JP.send({
        type: "setListing",
        field: PP,
        value: RP
      }, `listing:${PP}`)), SP = PP => {
        const RP = JP.statusOf(`listing:${PP}`);
        return RP && !RP.ok && (0, rP.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, rP.jsx)(XP, {
            status: RP
          })
        })
      };
      return (0, rP.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, rP.jsx)(pP.e, {
          label: AP("lobbyManage:inWorldsList")
        }), (0, rP.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, rP.jsx)("div", {
            className: "SliderText",
            children: AP("lobbyManage:description")
          }), (0, rP.jsx)(NP, {
            value: RP.description,
            ariaLabel: AP("lobbyManage:description"),
            wide: !0,
            onSave: PP => sP("description", PP)
          })]
        }), SP("description"), (0, rP.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, rP.jsx)("div", {
            className: "SliderText",
            children: AP("lobbyManage:emojis")
          }), (0, rP.jsx)(NP, {
            value: RP.emojis,
            ariaLabel: AP("lobbyManage:emojis"),
            onSave: PP => sP("emojis", PP)
          })]
        }), SP("emojis"), (0, rP.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, rP.jsx)("div", {
            className: "SliderText",
            children: AP("lobbyManage:colour")
          }), (0, rP.jsx)(uP, {
            value: RP.colour,
            ariaLabel: AP("lobbyManage:colour"),
            onSave: PP => {
              sP("colour", PP)
            }
          })]
        }), SP("colour")]
      })
    }

    function uP(PP) {
      let {
        value: JP,
        ariaLabel: RP,
        onSave: fP
      } = PP;
      const sP = (0, AP.useRef)(null),
        SP = (0, AP.useRef)({
          value: JP,
          onSave: fP
        });
      SP.current = {
        value: JP,
        onSave: fP
      };
      const GP = (0, AP.useRef)(null),
        lP = (0, AP.useRef)(!1),
        wP = PP => {
          lP.current && PP.value !== SP.current.value && PP.value !== GP.current && (GP.current = PP.value, SP.current.onSave(PP.value))
        };
      return (0, AP.useEffect)((() => {
        sP.current && document.activeElement !== sP.current && (sP.current.value = JP)
      }), [JP]), (0, AP.useEffect)((() => {
        const PP = sP.current,
          JP = () => {
            wP(PP)
          };
        return PP.addEventListener("change", JP), () => {
          PP.removeEventListener("change", JP), wP(PP)
        }
      }), []), (0, rP.jsx)("input", {
        ref: sP,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: JP,
        "aria-label": RP,
        onInput: () => {
          lP.current = !0
        },
        onBlur: PP => {
          wP(PP.currentTarget)
        }
      })
    }

    function PJ(PP) {
      let {
        manage: JP
      } = PP;
      const {
        lobbyName: RP,
        shownLobbyName: AP
      } = (0, HP.l)("connectedGame");
      return JP.state.you.canSetVisibility && null !== RP ? (0, rP.jsx)(RJ, {
        manage: JP,
        lobbyName: RP,
        worldCode: null !== AP && void 0 !== AP ? AP : RP
      }, RP) : (0, rP.jsx)(AJ, {
        manage: JP,
        lobbyName: null !== RP && void 0 !== RP ? RP : ""
      })
    }

    function JJ(PP) {
      return PP.map((PP => PP.toLowerCase())).sort().join(",")
    }

    function RJ(PP) {
      var JP;
      let {
        manage: RP,
        lobbyName: sP,
        worldCode: SP
      } = PP;
      const {
        t: GP
      } = (0, vP.A)(), {
        settings: lP,
        loading: wP,
        change: IP,
        retry: gP,
        refresh: jP
      } = (0, KP.i)(sP), yP = (0, dP.l)(), {
        state: xP
      } = RP, LP = (0, AP.useRef)(lP);
      LP.current = lP;
      const HP = JJ(null !== (JP = xP.whitelist) && void 0 !== JP ? JP : []),
        nP = null !== xP.whitelist;
      (0, AP.useEffect)((() => {
        const PP = LP.current;
        null !== PP && (PP.visibility !== xP.visibility || nP && JJ(PP.whitelist) !== HP) && jP()
      }), [xP.visibility, HP, nP, jP]);
      const DP = async (PP, JP) => {
        let RP = null;
        return await IP(PP, JP, {
          quiet: !0,
          onAnswer: PP => {
            RP = PP
          }
        }), RP
      }, TP = (PP, JP) => {
        null !== JP && "error" in JP && RP.showStatus(PP, {
          ok: !1,
          text: [GP(JP.error)]
        })
      }, hP = async PP => {
        if (null === lP || PP === lP.visibility) return;
        (0, fP.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: PP
        });
        const JP = "whitelist" === PP ? (0, CP.g)((0, CP.i)(yP.friends, sP, xP.here.map((PP => PP.name))), (0, MP.e)(sP), lP.whitelist) : [],
          RP = await DP({
            setVisibility: PP
          }, (JP => ({
            ...JP,
            visibility: PP
          })));
        TP("mode", RP), null === RP || "error" in RP || await (async PP => {
          for (const JP of (0, CP.n)(PP, eP.A))
            if (!await IP({
                whitelistAdd: JP
              }, (PP => (0, CP.q)(PP, JP, !0)))) return !1;
          return !0
        })(JP)
      }, aP = (0, AP.useMemo)((() => {
        var PP;
        if (null === lP) return [];
        const JP = null !== (PP = xP.whitelist) && void 0 !== PP ? PP : [];
        return [...JP.filter((PP => (0, CP.l)(lP.whitelist, PP))), ...lP.whitelist.filter((PP => !(0, CP.l)(JP, PP)))]
      }), [lP, xP.whitelist]), YP = RP.statusOf("mode");
      return (0, rP.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, rP.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, rP.jsx)(pP.e, {
            label: GP("worldSocial:whoCanJoin")
          }), null === lP && wP && (0, rP.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, rP.jsx)(zP.b, {})
          }), null === lP && !wP && (0, rP.jsx)(ZP.f, {
            className: "SmallTextLight",
            onClick: gP,
            children: GP("worldSocial:loadFailed")
          }), null !== lP && (0, rP.jsx)(BP.e, {
            visibility: lP.visibility,
            onPick: PP => {
              hP(PP)
            }
          }), YP && (0, rP.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, rP.jsx)(XP, {
              status: YP
            })
          }), null !== lP && "private" !== lP.visibility && (0, rP.jsx)(QP.b, {
            worldCode: SP,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === lP || void 0 === lP ? void 0 : lP.visibility) && (0, rP.jsx)(VP, {
          state: xP,
          lobbyName: sP,
          listed: aP,
          isListed: PP => (0, CP.l)(lP.whitelist, PP),
          nH: (PP, JP) => {
            (0, fP.reportAnalyticsClick)(JP ? {
              id: "lobby_manage.whitelist_add",
              value: "cg"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), DP(JP ? {
              whitelistAdd: [PP]
            } : {
              whitelistRemove: PP
            }, (RP => (0, CP.q)(RP, [PP], JP))).then((JP => {
              TP(`whitelist:${PP.toLowerCase()}`, JP)
            }))
          },
          RY: async PP => {
            (0, fP.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const JP = await DP({
              whitelistAdd: [PP]
            }, (JP => (0, CP.q)(JP, [PP], !0)));
            return null === JP ? {
              ok: !1,
              error: GP("worldSocial:changeFailed")
            } : "error" in JP ? {
              ok: !1,
              error: GP(JP.error)
            } : (0, CP.l)(JP.notFound, PP) ? {
              ok: !1,
              error: GP("lobbyManage:noPlayerCalled", {
                playerName: PP
              })
            } : {
              ok: !0
            }
          },
          statusOf: PP => RP.statusOf(`whitelist:${PP.toLowerCase()}`)
        }), "public" === (null === lP || void 0 === lP ? void 0 : lP.visibility) && null !== xP.listing && (0, rP.jsx)(EP, {
          manage: RP,
          listing: xP.listing
        })]
      })
    }

    function AJ(PP) {
      var JP;
      let {
        manage: RP,
        lobbyName: AP
      } = PP;
      const {
        t: sP
      } = (0, vP.A)(), {
        state: SP
      } = RP, GP = IP(), lP = null !== (JP = SP.whitelist) && void 0 !== JP ? JP : [];
      return (0, rP.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, rP.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, rP.jsx)(pP.e, {
            label: sP("worldSocial:whoCanJoin")
          }), (0, rP.jsx)("div", {
            className: "LobbyManageModeText",
            children: sP(`worldSocial:${SP.visibility}`)
          })]
        }), "whitelist" === SP.visibility && SP.you.canEditWhitelist && (0, rP.jsx)(VP, {
          state: SP,
          lobbyName: AP,
          listed: lP,
          isListed: PP => {
            var JP;
            return null !== (JP = GP.get(PP.toLowerCase())) && void 0 !== JP ? JP : (0, CP.l)(lP, PP)
          },
          nH: (PP, JP) => {
            (0, fP.reportAnalyticsClick)(JP ? {
              id: "lobby_manage.whitelist_add",
              value: "cg"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const AP = PP.toLowerCase();
            GP.hold(AP, JP, RP.send(JP ? {
              type: "whitelistAdd",
              names: [PP]
            } : {
              type: "whitelistRemove",
              name: PP
            }, `whitelist:${AP}`))
          },
          RY: async PP => {
            (0, fP.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const JP = await RP.send({
              type: "whitelistAdd",
              names: [PP]
            }, "whitelist-field");
            return JP.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, rP.jsx)(mP.d, {
                text: JP.message
              })
            }
          },
          statusOf: PP => RP.statusOf(`whitelist:${PP.toLowerCase()}`)
        }), "public" === SP.visibility && null !== SP.listing && (0, rP.jsx)(EP, {
          manage: RP,
          listing: SP.listing
        })]
      })
    }
    var fJ = RP(7075),
      sJ = RP(1673);
    const SJ = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const GJ = (0, AP.memo)((function(PP) {
      var JP;
      let {
        rule: RP,
        value: AP,
        status: fP,
        pending: sP,
        hiddenNames: SP,
        hN: GP,
        onAction: lP
      } = PP;
      const {
        t: wP
      } = (0, vP.A)(), IP = PP => GP(RP, PP), gP = (PP, JP) => {
        lP(RP, PP, JP)
      }, jP = iP(wP, RP.label, SP), yP = RP.info ? iP(wP, RP.info, SP) : void 0, zP = RP.placeholder ? iP(wP, RP.placeholder, SP) : void 0, pP = (null !== (JP = RP.options) && void 0 !== JP ? JP : []).map((PP => ({
        value: PP.value,
        label: iP(wP, PP.label, SP)
      }))), xP = Math.max(0, ...pP.map((PP => function(PP) {
        let JP = 0;
        for (const RP of PP) JP += SJ.test(RP) ? 2 : 1;
        return JP
      }(PP.label)))), LP = fP && (0, rP.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, rP.jsx)(XP, {
          status: fP
        })
      }), HP = (0, rP.jsxs)("div", {
        className: "SliderText",
        children: [jP, void 0 !== yP && (0, rP.jsx)(sJ.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: yP
        })]
      });
      return "toggle" === RP.kind ? (0, rP.jsxs)(rP.Fragment, {
        children: [(0, rP.jsx)(fJ.c, {
          label: jP,
          checked: !0 === AP,
          circleInfoText: yP,
          disabled: sP,
          onClick: IP
        }), LP]
      }) : "choice" === RP.kind && pP.length <= 3 ? (0, rP.jsxs)(rP.Fragment, {
        children: [(0, rP.jsx)(fJ.d, {
          label: jP,
          options: pP,
          value: String(AP),
          circleInfoText: yP,
          onChange: IP
        }), LP]
      }) : (0, rP.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [HP, "choice" === RP.kind && (0, rP.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": xP
          },
          children: (0, rP.jsx)(aP.c, {
            options: pP,
            value: String(AP),
            disabled: sP,
            revealOnOpen: !0,
            onChange: PP => {
              IP(PP.value)
            }
          })
        }), ("number" === RP.kind || "text" === RP.kind) && (0, rP.jsx)(NP, {
          value: null === AP ? "" : String(AP),
          placeholder: zP,
          ariaLabel: jP,
          onSave: PP => {
            const JP = PP.trim(),
              AP = Number(JP);
            return IP("number" === RP.kind && "" !== JP && Number.isFinite(AP) ? AP : JP)
          }
        }), "action" === RP.kind && (0, rP.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [pP.length > 3 && (0, rP.jsx)(aP.c, {
            options: pP,
            value: {
              value: "",
              label: null !== zP && void 0 !== zP ? zP : jP
            },
            disabled: sP,
            revealOnOpen: !0,
            onChange: PP => {
              gP(PP.value)
            }
          }), pP.length > 0 && pP.length <= 3 && pP.map((PP => (0, rP.jsx)(ZP.f, {
            className: "SmallTextLight",
            disabled: sP,
            onClick: () => {
              gP(PP.value)
            },
            children: PP.label
          }, PP.value))), 0 === pP.length && (0, rP.jsx)(ZP.f, {
            className: "SmallTextLight",
            disabled: sP,
            onClick: () => {
              gP()
            },
            children: null !== zP && void 0 !== zP ? zP : jP
          })]
        }), "names" === RP.kind && (0, rP.jsx)(lJ, {
          names: Array.isArray(AP) ? AP : [],
          pending: sP,
          onAction: gP
        }), LP]
      })
    }));

    function lJ(PP) {
      let {
        names: JP,
        pending: RP,
        onAction: fP
      } = PP;
      const {
        t: sP
      } = (0, vP.A)(), SP = (0, AP.useRef)(null), [GP, lP] = (0, AP.useState)(""), wP = () => {
        const PP = GP.trim();
        "" !== PP && (fP(PP, "add"), SP.current && (SP.current.value = ""), lP(""))
      };
      return (0, rP.jsxs)("div", {
        className: "LobbyManageNames",
        children: [JP.map((PP => (0, rP.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, rP.jsx)("span", {
            className: "LobbyManageNameText",
            children: PP
          }), (0, rP.jsx)(ZP.f, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: sP("lobbyManage:removeName", {
              name: PP
            }),
            disabled: RP,
            onClick: () => {
              fP(PP, "remove")
            },
            children: (0, rP.jsx)(yP.b, {
              name: "xmark"
            })
          })]
        }, PP))), (0, rP.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, rP.jsx)(OP.b, {
            domRef: SP,
            placeholderText: sP("lobbyManage:namePlaceholder"),
            ariaLabel: sP("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: PP => {
              lP(PP)
            },
            onEnter: wP
          }), (0, rP.jsx)(ZP.f, {
            className: "SmallTextLight",
            disabled: RP || "" === GP.trim(),
            onClick: wP,
            children: sP("lobbyManage:addHere")
          })]
        })]
      })
    }
    const wJ = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function IJ(PP, JP) {
      return wJ.map((RP => {
        let {
          group: AP,
          title: fP
        } = RP;
        const sP = PP.filter((PP => PP.group === AP && void 0 === PP.parent)).map((RP => {
          const AP = !0 === JP(RP) ? PP.filter((PP => PP.parent === RP.key)) : [];
          return {
            rule: RP,
            children: AP
          }
        }));
        return {
          group: AP,
          title: fP,
          items: sP
        }
      }))
    }

    function gJ(PP) {
      return PP.flatMap((PP => {
        let {
          items: JP
        } = PP;
        return JP.flatMap((PP => {
          let {
            rule: JP,
            children: RP
          } = PP;
          return [JP, ...RP]
        }))
      }))
    }

    function jJ(PP) {
      let {
        manage: JP,
        rowsShown: RP
      } = PP;
      const {
        t: sP
      } = (0, vP.A)(), SP = (0, HP.l)("hiddenPlayerNames"), {
        rules: GP
      } = JP.state, lP = IP(), wP = PP => {
        const JP = lP.get(PP.key);
        return void 0 === JP ? PP.value : JP
      }, gP = IJ(GP, wP), [jP] = (0, AP.useState)((() => gJ(gP).map((PP => PP.key)))), yP = RP === 1 / 0 ? null : new Set(jP.slice(0, RP)), zP = PP => null === yP || yP.has(PP.key), {
        hold: xP
      } = lP, LP = (0, AP.useCallback)(((PP, RP) => {
        (0, fP.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: PP.key
        });
        const AP = JP.send({
          type: "setRule",
          key: PP.key,
          value: RP
        }, `rule:${PP.key}`);
        return xP(PP.key, RP, AP), AP
      }), [JP, xP]), ZP = (0, AP.useCallback)(((PP, RP, AP) => {
        (0, fP.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: PP.key
        }), JP.send({
          type: "ruleAction",
          key: PP.key,
          ...void 0 === RP ? {} : {
            arg: RP
          },
          ...void 0 === AP ? {} : {
            op: AP
          }
        }, `rule:${PP.key}`, void 0 === AP ? sP("lobbyManage:setJustNow") : void 0)
      }), [JP, sP]), nP = PP => {
        const RP = `rule:${PP.key}`;
        return (0, rP.jsx)(GJ, {
          rule: PP,
          value: wP(PP),
          status: JP.statusOf(RP),
          pending: JP.isPending(RP),
          hiddenNames: SP,
          hN: LP,
          onAction: ZP
        }, PP.key)
      };
      return (0, rP.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: gP.map((PP => {
          let {
            group: JP,
            title: RP,
            items: fP
          } = PP;
          const SP = fP.filter((PP => {
            let {
              rule: JP
            } = PP;
            return zP(JP)
          }));
          return 0 === SP.length ? null : (0, rP.jsxs)(AP.Fragment, {
            children: [(0, rP.jsx)(pP.e, {
              label: sP(RP)
            }), SP.map((PP => {
              let {
                rule: JP,
                children: RP
              } = PP;
              return 0 === RP.length ? nP(JP) : (0, rP.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [nP(JP), RP.filter(zP).map(nP)]
              }, JP.key)
            }))]
          }, JP)
        }))
      })
    }
    const vJ = {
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
      yJ = 5,
      zJ = (0, AP.memo)((function(PP) {
        let {
          page: JP,
          manage: RP,
          leaderboard: fP,
          focusRequest: sP,
          onFocused: SP,
          ruleRowsShown: GP
        } = PP;
        return "leaderboard" === JP ? (0, rP.jsx)(AP.Suspense, {
          fallback: (0, rP.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, rP.jsx)(zP.b, {})
          }),
          children: fP
        }) : "joining" === JP ? (0, rP.jsx)(PJ, {
          manage: RP
        }) : "rules" === JP ? (0, rP.jsx)(jJ, {
          manage: RP,
          rowsShown: GP
        }) : (0, rP.jsx)(qP, {
          manage: RP,
          focusRequest: sP,
          onFocused: SP
        })
      }));

    function pJ(PP) {
      let {
        page: JP
      } = PP;
      const {
        t: RP
      } = (0, vP.A)(), AP = vJ[JP];
      return (0, rP.jsxs)(rP.Fragment, {
        children: [(0, rP.jsx)(yP.b, {
          name: AP.icon
        }), " ", (0, rP.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: RP(AP.title)
        })]
      })
    }

    function xJ(PP) {
      var JP;
      const {
        t: RP
      } = (0, vP.A)(), {
        pages: sP,
        landing: SP
      } = PP, lP = (0, AP.useRef)(null), wP = (0, AP.useRef)(null), IP = (0, AP.useRef)(null), gP = (0, AP.useRef)(new Map), [yP, zP] = (0, AP.useState)(null), HP = (0, AP.useRef)(yP), ZP = (0, AP.useRef)(0), [nP, DP] = (0, AP.useState)(sP[0]), TP = null !== yP && void 0 !== yP ? yP : sP.includes(nP) ? nP : sP[0], [hP] = (0, AP.useState)(null !== (JP = null === SP || void 0 === SP ? void 0 : SP.page) && void 0 !== JP ? JP : null), aP = null !== hP && sP.includes(hP) ? [hP, ...sP.filter((PP => PP !== hP))] : sP, [YP] = (0, AP.useState)((() => {
        const JP = gJ(IJ(PP.manage.state.rules, (PP => PP.value)));
        return Math.max(1, Math.ceil(JP.length / yJ))
      })), iP = aP.flatMap((PP => "rules" === PP ? Array(YP).fill(PP) : [PP])), WP = function(PP, JP) {
        const [RP, fP] = (0, AP.useState)(PP), sP = RP >= JP;
        return sP && RP !== 1 / 0 && fP(1 / 0), (0, AP.useLayoutEffect)((() => {
          if (sP) return;
          let PP = !0;
          return (0, LP.g)().then((() => {
            PP && fP((PP => PP + 1))
          })), () => {
            PP = !1
          }
        }), [RP, sP]), sP ? 1 / 0 : RP
      }(1, iP.length), mP = iP.slice(0, WP), OP = new Set(mP), XP = WP < iP.length, oP = XP ? mP.filter((PP => "rules" === PP)).length * yJ : 1 / 0, NP = (0, AP.useRef)(PP.focusRequest);
      NP.current = PP.focusRequest;
      const cP = PP => {
          HP.current = PP, zP(PP)
        },
        FP = () => {
          var PP, JP;
          lP.current.style.scrollPaddingTop = `${null!==(PP=null===(JP=IP.current)||void 0===JP?void 0:JP.offsetHeight)&&void 0!==PP?PP:0}px`
        },
        kP = PP => {
          const JP = lP.current,
            RP = gP.current.get(PP);
          if (void 0 === RP) return;
          const AP = document.activeElement,
            fP = NP.current,
            sP = null === fP ? null : RP.querySelector(`[data-lobby-manage-row="${CSS.escape(fP.name)}"]`);
          FP(), AP instanceof HTMLElement && null !== sP && void 0 !== sP && sP.contains(AP) ? AP.scrollIntoView({
            block: "center"
          }) : null === RP.previousElementSibling ? JP.scrollTop = 0 : RP.scrollIntoView({
            block: "start"
          }), ZP.current = JP.scrollTop
        },
        qP = PP => {
          (0, fP.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: PP
          }), cP(PP), kP(PP)
        },
        eP = () => {
          var PP, JP;
          const RP = lP.current,
            AP = RP.getBoundingClientRect().top + (null !== (PP = null === (JP = IP.current) || void 0 === JP ? void 0 : JP.offsetHeight) && void 0 !== PP ? PP : 0),
            fP = sP.map((PP => {
              var JP, RP;
              return (null !== (JP = null === (RP = gP.current.get(PP)) || void 0 === RP ? void 0 : RP.getBoundingClientRect().top) && void 0 !== JP ? JP : 1 / 0) - AP
            })),
            SP = !XP && RP.scrollTop + RP.clientHeight >= RP.scrollHeight - 1;
          DP(sP[(0, GP.i)(fP, SP)])
        },
        dP = () => {
          null !== HP.current && (cP(null), eP())
        };
      (0, AP.useLayoutEffect)((() => {
        null !== SP && sP.includes(SP.page) && qP(SP.page)
      }), [null === SP || void 0 === SP ? void 0 : SP.seq]), (0, AP.useLayoutEffect)((() => {
        null === HP.current || sP.includes(HP.current) || dP()
      }));
      const {
        onFocused: KP
      } = PP, BP = (0, AP.useCallback)((PP => {
        null !== HP.current && kP(HP.current), KP(PP)
      }), [KP]);
      (0, AP.useLayoutEffect)((() => {
        const PP = HP.current;
        null !== PP && (!XP || sP.indexOf(iP[WP - 1]) < sP.indexOf(PP)) && kP(PP)
      }), [WP]), (0, AP.useEffect)((() => {
        const PP = new ResizeObserver((() => {
          null !== HP.current ? kP(HP.current) : FP()
        }));
        return PP.observe(lP.current), PP.observe(wP.current), () => {
          PP.disconnect()
        }
      }), []), (0, AP.useLayoutEffect)((() => {
        const PP = IP.current,
          JP = null === PP || void 0 === PP ? void 0 : PP.querySelector(".SegmentedToggleOptionSelected");
        JP && (PP.scrollLeft = Math.min(JP.offsetLeft, Math.max(PP.scrollLeft, JP.offsetLeft + JP.offsetWidth - PP.clientWidth)))
      }), [TP]);
      return (0, rP.jsxs)("div", {
        ref: lP,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === HP.current ? eP() : Math.abs(lP.current.scrollTop - ZP.current) > 1 && dP()
        },
        onClick: PP => {
          var JP;
          null !== (JP = IP.current) && void 0 !== JP && JP.contains(PP.target) || dP()
        },
        onFocus: PP => {
          var JP;
          const RP = null === HP.current ? null : gP.current.get(HP.current);
          !RP || RP.contains(PP.target) || null !== (JP = IP.current) && void 0 !== JP && JP.contains(PP.target) || dP()
        },
        children: [sP.length > 1 && (0, rP.jsx)("div", {
          ref: IP,
          className: "LobbyManageChips",
          children: (0, rP.jsx)(xP.b, {
            options: sP.map((PP => ({
              value: PP,
              label: (0, rP.jsx)(pJ, {
                page: PP
              }),
              ariaLabel: RP(vJ[PP].title)
            }))),
            value: TP,
            padTabs: "2",
            ariaLabel: RP("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: qP
          })
        }), (0, rP.jsx)("div", {
          ref: wP,
          className: jP()("LobbyManageInner", {
            Staging: XP
          }),
          children: sP.filter((PP => OP.has(PP))).map((JP => {
            const RP = JP === yP;
            return (0, rP.jsxs)("section", {
              ref: PP => {
                PP ? gP.current.set(JP, PP) : gP.current.delete(JP)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": RP || void 0,
              children: [sP.length > 1 && (0, rP.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": RP || void 0,
                "data-pad-unavailable": RP || void 0,
                children: (0, rP.jsx)(pP.e, {
                  label: (0, rP.jsx)(pJ, {
                    page: JP
                  })
                })
              }), (0, rP.jsx)(zJ, {
                page: JP,
                manage: PP.manage,
                leaderboard: PP.leaderboard,
                focusRequest: PP.focusRequest,
                onFocused: BP,
                ruleRowsShown: "rules" === JP ? oP : 1 / 0
              })]
            }, JP)
          }))
        })]
      })
    }

    function LJ(PP) {
      return void 0 === (null === PP || void 0 === PP ? void 0 : PP.page) ? null : {
        page: PP.page,
        seq: PP.seq
      }
    }

    function HJ(PP) {
      let {
        leaderboard: JP
      } = PP;
      const RP = function() {
          const PP = (0, lP.j)("lobbyManage"),
            [JP, RP] = (0, AP.useReducer)((PP => PP + 1), 0),
            [fP] = (0, AP.useState)((() => new wP.e(RP)));
          return (0, AP.useEffect)((() => {
            const PP = fP.nextDeadline();
            if (null === PP) return;
            const JP = setTimeout((() => {
              fP.expire(Date.now()), RP()
            }), Math.max(0, PP - Date.now()));
            return () => {
              clearTimeout(JP)
            }
          })), (0, AP.useMemo)((() => null === PP ? null : {
            state: PP,
            send: (PP, JP, AP) => {
              const sP = fP.send(PP, JP, null !== AP && void 0 !== AP ? AP : null);
              return RP(), sP
            },
            statusOf: PP => fP.statusOf(PP, Date.now()),
            showStatus: (PP, JP) => {
              fP.show(PP, JP)
            },
            isPending: PP => fP.isPending(PP)
          }), [PP, JP, fP])
        }(),
        IP = (0, GP.l)((0, sP.b)()),
        gP = (0, SP.i)(),
        [jP, vP] = (0, AP.useState)((() => LJ(gP))),
        [yP, zP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        null === gP && (0, fP.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, AP.useEffect)((() => {
        null !== gP && (vP((PP => (null === PP || void 0 === PP ? void 0 : PP.seq) === gP.seq ? PP : LJ(gP))), void 0 !== gP.focusName && "players" === gP.page ? zP({
          name: gP.focusName,
          seq: gP.seq
        }) : (0, SP.h)(gP.seq))
      }), [null === gP || void 0 === gP ? void 0 : gP.seq]), null === RP ? null : (0, rP.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, rP.jsx)(xJ, {
          pages: (0, GP.f)(RP.state, IP),
          manage: RP,
          leaderboard: JP,
          focusRequest: yP,
          onFocused: SP.h,
          landing: jP
        })
      })
    }
  },
  40293: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP,
      f: () => lP
    });
    var AP = RP(1826),
      fP = RP(2437),
      sP = RP(2404);
    const SP = 1e4;
    let GP = 0;

    function lP(PP) {
      const JP = ++GP;
      return new Promise((RP => {
        const GP = JP => {
            lP(), clearTimeout(wP), !1 === (null === JP || void 0 === JP ? void 0 : JP.ok) && (0, AP.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: PP.type
            }), RP(JP)
          },
          lP = fP.b.subscribe("lobbyManage", (PP => {
            const RP = function(PP, JP) {
              var RP;
              return null !== (RP = null === PP || void 0 === PP ? void 0 : PP.results.find((PP => PP.requestId === JP))) && void 0 !== RP ? RP : null
            }(PP, JP);
            null !== RP && GP(RP)
          })),
          wP = setTimeout((() => {
            GP(null)
          }), SP);
        sP.gameBridge.send("lobbyManage", {
          ...PP,
          requestId: JP
        })
      }))
    }
    const wP = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class IP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lP;
        this.onChange = PP, this.sendAction = JP, this.pending = new Map, this.statuses = new Map
      }
      send(PP, JP, RP) {
        var AP;
        return this.statuses.delete(JP), this.pending.set(JP, (null !== (AP = this.pending.get(JP)) && void 0 !== AP ? AP : 0) + 1), this.sendAction(PP).then((PP => {
          var AP;
          const fP = null !== PP && void 0 !== PP ? PP : {
              requestId: -1,
              ok: !1,
              message: wP
            },
            sP = (null !== (AP = this.pending.get(JP)) && void 0 !== AP ? AP : 1) - 1;
          sP > 0 ? this.pending.set(JP, sP) : this.pending.delete(JP);
          const SP = !fP.ok || fP.message.length > 0 ? fP.message : null === RP ? null : [RP];
          return null !== SP && this.statuses.set(JP, {
            ok: fP.ok,
            text: SP,
            until: Date.now() + 4e3
          }), this.onChange(), fP
        }))
      }
      show(PP, JP) {
        this.statuses.set(PP, {
          ...JP,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(PP) {
        for (const [JP, RP] of this.statuses) RP.until <= PP && this.statuses.delete(JP)
      }
      nextDeadline() {
        let PP = null;
        for (const RP of this.statuses.values()) {
          var JP;
          PP = Math.min(null !== (JP = PP) && void 0 !== JP ? JP : 1 / 0, RP.until)
        }
        return PP
      }
      statusOf(PP, JP) {
        const RP = this.statuses.get(PP);
        return !RP || RP.until <= JP ? null : {
          ok: RP.ok,
          text: RP.text
        }
      }
      isPending(PP) {
        return this.pending.has(PP)
      }
    }
  },
  40301: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      f: () => gP,
      j: () => IP,
      m: () => wP,
      q: () => SP,
      r: () => AP,
      t: () => sP
    });
    const AP = 2;

    function fP(PP, JP, RP) {
      const AP = PP.filter((PP => PP.name !== JP)),
        fP = AP.filter((PP => "none" === PP.role)).sort(((PP, JP) => JP.at - PP.at)),
        sP = AP.filter((PP => "none" !== PP.role)).sort(((PP, JP) => RP.indexOf(PP.role) - RP.indexOf(JP.role) || JP.at - PP.at));
      return [...PP.some((PP => PP.name === JP)) && null !== JP ? [JP] : [], ...[...fP, ...sP].map((PP => PP.name))]
    }

    function sP(PP, JP) {
      const RP = PP.banned.map((PP => PP.name)),
        AP = new Set(RP);
      return {
        here: fP(PP.here, JP, PP.roles.map((PP => PP.role))),
        away: PP.away.filter((PP => !AP.has(PP.name))).map((PP => PP.name)),
        banned: RP
      }
    }

    function SP(PP, JP, RP) {
      const AP = new Set([...PP.here, ...PP.away, ...PP.banned]),
        fP = sP(JP, RP),
        SP = JP => {
          const RP = fP[JP].filter((PP => !AP.has(PP)));
          for (const PP of RP) AP.add(PP);
          return [...PP[JP], ...RP]
        };
      return {
        here: SP("here"),
        away: SP("away"),
        banned: SP("banned")
      }
    }

    function GP(PP, JP) {
      const RP = PP.here.find((PP => PP.name === JP));
      if (RP) return {
        section: "here",
        player: RP
      };
      const AP = PP.banned.find((PP => PP.name === JP));
      if (AP) return {
        section: "banned",
        bannedAt: AP.at
      };
      const fP = PP.away.find((PP => PP.name === JP));
      return fP ? {
        section: "away",
        player: fP
      } : {
        section: "gone"
      }
    }
    const lP = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function wP(PP) {
      const JP = PP.can.roles.filter((JP => "none" !== JP || "none" !== PP.role));
      return JP.some((JP => JP !== PP.role)) ? JP : []
    }

    function IP(PP, JP) {
      if ("banned" === PP.section) return {
        ...lP,
        unban: !0
      };
      if ("gone" === PP.section) return lP;
      const {
        player: RP
      } = PP, AP = "here" === PP.section, fP = wP(RP), sP = AP && JP && null !== RP.gamemode && RP.can.gamemode;
      return {
        gamemode: sP,
        roles: fP,
        fixedRole: 0 !== fP.length || "none" === RP.role && !sP ? null : RP.role,
        kick: AP && RP.can.kick,
        ban: RP.can.ban,
        unban: !1
      }
    }

    function gP(PP, JP) {
      return PP.here.filter((PP => PP.name !== JP && "none" === PP.role && PP.can.kick)).length
    }
  },
  40610: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => gP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(2078),
      GP = RP(1784),
      lP = RP(1797),
      wP = RP(1706),
      IP = RP(1536);

    function gP(PP) {
      let {
        label: JP,
        icon: RP,
        placeholder: fP,
        onSubmit: gP
      } = PP;
      const jP = (0, AP.useRef)(null),
        [vP, yP] = (0, AP.useState)(""),
        [zP, pP] = (0, AP.useState)("Enter"),
        [xP, LP] = (0, AP.useState)(null);
      (0, AP.useEffect)((() => {
        if ("Success" !== zP && "Error" !== zP) return;
        const PP = setTimeout((() => {
          "Success" === zP && jP.current && (jP.current.value = "", yP("")), pP("Enter")
        }), "Success" === zP ? 1e3 : 4e3);
        return () => {
          clearTimeout(PP)
        }
      }), [zP]);
      const HP = () => {
        const PP = vP.trim();
        "" !== PP && "Enter" === zP && (pP("Loading"), gP(PP).then((PP => {
          jP.current && ("error" in PP ? null === PP.error ? pP("Enter") : (LP(PP.error), pP("Error")) : pP("Success"))
        })))
      };
      return (0, IP.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: PP => {
          PP.target === jP.current && "Escape" !== PP.key && PP.stopPropagation()
        },
        children: [(0, IP.jsxs)("div", {
          className: sP()("AddFriendBodyOverlay", `AddFriendBodyOverlay${zP}`),
          children: ["Loading" === zP && (0, IP.jsx)(lP.b, {}), "Success" === zP && (0, IP.jsx)(wP.b, {
            name: "check"
          }), "Error" === zP && xP]
        }), (0, IP.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, IP.jsx)(SP.b, {
            className: "PlayerSearchInput",
            domRef: jP,
            maxLength: 32,
            placeholderText: fP,
            ariaLabel: fP,
            stopPropagation: !1,
            onValueChange: PP => {
              yP(PP)
            },
            onEnter: HP
          }), (0, IP.jsxs)(GP.c, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== zP || "" === vP.trim(),
            onClick: HP,
            children: [(0, IP.jsx)(wP.b, {
              name: RP
            }), " ", JP]
          })]
        })]
      })
    }
  },
  40596: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => gP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1442),
      GP = RP(1706),
      lP = RP(1536);
    const wP = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      IP = ["unlisted", "public", "whitelist", "private"];

    function gP(PP) {
      let {
        visibility: JP,
        onPick: RP
      } = PP;
      const {
        t: fP
      } = (0, SP.A)(), gP = (0, AP.useRef)([]);
      return (0, lP.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": fP("worldSocial:whoCanJoin"),
        children: IP.map(((PP, AP) => {
          const SP = PP === JP;
          return (0, lP.jsxs)("button", {
            ref: PP => {
              gP.current[AP] = PP
            },
            type: "button",
            className: sP()("WorldSocialTile", {
              WorldSocialTileSelected: SP
            }),
            "aria-pressed": SP,
            tabIndex: SP ? 0 : -1,
            onKeyDown: PP => {
              ((PP, JP) => {
                const RP = "ArrowRight" === PP.key || "ArrowDown" === PP.key ? 1 : "ArrowLeft" === PP.key || "ArrowUp" === PP.key ? -1 : 0;
                var AP;
                0 !== RP && (PP.preventDefault(), null === (AP = gP.current[(JP + RP + IP.length) % IP.length]) || void 0 === AP || AP.focus())
              })(PP, AP)
            },
            onClick: () => {
              RP(PP)
            },
            children: [(0, lP.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, lP.jsx)(GP.b, {
                name: wP[PP]
              })
            }), (0, lP.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, lP.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: fP(`worldSocial:${PP}`)
              }), (0, lP.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: fP(`worldSocial:${PP}Description`)
              })]
            })]
          }, PP)
        }))
      })
    }
  },
  40606: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP
    });
    var AP = RP(1442),
      fP = RP(4756),
      sP = RP(5937),
      SP = RP(1536);

    function GP(PP) {
      let {
        cg: JP,
        children: RP,
        ...GP
      } = PP;
      const {
        t: lP
      } = (0, AP.A)();
      return (0, SP.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          JP.onChange(!JP.on)
        },
        children: (0, SP.jsx)(fP.c, {
          ...GP,
          opensProfileCard: !1,
          children: (0, SP.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: PP => {
              PP.stopPropagation()
            },
            children: [RP, (0, SP.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, SP.jsx)(sP.b, {
                checked: JP.on,
                disabled: !1,
                ariaLabel: lP("worldSocial:letJoin", {
                  playerName: GP.playerSocialPreview.name
                }),
                onChange: PP => {
                  JP.onChange(PP.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  40588: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => zP
    });
    var AP = RP(71),
      fP = RP(1442),
      sP = RP(2e3),
      SP = RP(115),
      GP = RP(16),
      lP = RP(1826),
      wP = RP(4801),
      IP = RP(5865),
      gP = RP(36965),
      jP = RP(1784),
      vP = RP(1706),
      yP = RP(1536);

    function zP(PP) {
      let {
        worldCode: JP,
        message: RP,
        discordInvite: zP
      } = PP;
      const {
        t: pP
      } = (0, fP.A)(), {
        isTouchScreen: xP
      } = (0, GP.q)(["isTouchScreen"]), LP = SP.featureFlags.canUseInviteLinks, HP = (0, gP.j)(LP && null === RP), [ZP, nP] = (0, wP.k)(), DP = (0, AP.useRef)(null);
      if (null !== RP) return (0, yP.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, yP.jsx)(vP.b, {
          name: "lock"
        }), (0, yP.jsx)("span", {
          children: RP
        })]
      });
      const TP = LP ? HP : JP,
        hP = xP && LP && (0, wP.d)();
      return (0, yP.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!LP && (0, yP.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: pP("worldSocial:worldCode")
        }), (0, yP.jsx)("input", {
          ref: DP,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== TP && void 0 !== TP ? TP : "",
          "aria-label": pP(LP ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: PP => {
            PP.currentTarget.select()
          }
        }), (0, yP.jsxs)(jP.c, {
          className: "WorldSocialCopy",
          disabled: null === TP,
          onClick: () => {
            null !== TP && (0, wP.g)(TP, {
              useShareSheet: hP,
              onOutcome: PP => {
                if ((0, lP.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== PP || LP ? PP : "code"
                  }), "copied" === PP) nP();
                else if ("failed" === PP) {
                  var JP;
                  null === (JP = DP.current) || void 0 === JP || JP.focus(), sP.i.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, yP.jsx)(vP.b, {
            name: ZP ? "check" : hP ? "up-from-bracket" : "copy"
          }), " ", pP(ZP ? "general:copied" : hP ? "worldSocial:share" : "general:copy")]
        }), zP && (0, yP.jsxs)(jP.c, {
          className: "WorldSocialCopy",
          onClick: IP.openDiscordInvite,
          children: [(0, yP.jsx)(vP.b, {
            name: "user-plus"
          }), " ", pP("general:invite")]
        })]
      })
    }
  },
  40600: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => vP,
      f: () => jP,
      j: () => gP
    });
    var AP = RP(752),
      fP = RP(1442),
      sP = RP(1998),
      SP = RP(4756),
      GP = RP(4418),
      lP = RP(1784),
      wP = RP(40606),
      IP = RP(1536);

    function gP(PP, JP) {
      var RP;
      return {
        isError: !1,
        name: PP,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== JP && void 0 !== JP ? JP : {},
        nameColour: null !== (RP = null === JP || void 0 === JP ? void 0 : JP.nameColour) && void 0 !== RP ? RP : AP.b,
        location: {
          status: "offline"
        }
      }
    }

    function jP(PP) {
      let {
        player: JP,
        isFriend: RP = !1,
        status: AP,
        showLocation: lP = void 0 === AP,
        cg: gP,
        onSendFriendRequest: jP,
        actions: vP,
        zIndex: yP
      } = PP;
      const {
        t: zP
      } = (0, fP.A)();
      let pP = AP;
      null !== gP && void 0 !== gP && gP.on && (pP = (0, IP.jsxs)(IP.Fragment, {
        children: [null !== AP && void 0 !== AP ? AP : (0, IP.jsx)(GP.c, {
          socialPreview: JP
        }), (0, IP.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", zP("worldSocial:canJoin")]
        })]
      }));
      const xP = {
        playerSocialPreview: JP,
        isFriend: RP,
        hideFriendBadge: !0,
        onFriendRemoved: RP ? PP => {
          sP.d.removeFriendFromState(PP)
        } : void 0,
        status: pP,
        showLocation: lP,
        onSendFriendRequest: jP,
        zIndex: yP
      };
      return gP ? (0, IP.jsx)(wP.b, {
        ...xP,
        cg: gP,
        children: vP
      }) : (0, IP.jsx)(SP.c, {
        ...xP,
        opensProfileCard: !1,
        children: vP || void 0
      })
    }

    function vP(PP) {
      let {
        row: JP,
        cg: RP,
        canInvite: AP,
        invited: sP,
        onInvite: SP,
        zIndex: GP
      } = PP;
      const {
        t: wP
      } = (0, fP.A)(), gP = "online" === JP.place ? lP.c : lP.f;
      return (0, IP.jsx)(jP, {
        player: JP.friend,
        isFriend: !0,
        status: "here" === JP.place ? wP("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        cg: RP,
        zIndex: GP,
        actions: AP && (0, IP.jsx)(gP, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: sP,
          onClick: SP,
          ariaLabel: `${wP("worldSocial:invite")} ${JP.friend.name}`,
          children: wP(sP ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  40580: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP,
      g: () => SP,
      i: () => wP
    });
    var AP = RP(71),
      fP = RP(6233),
      sP = RP(2e3);

    function SP(PP) {
      const JP = {
        lobbyName: PP,
        answer: null,
        response: fP.e.getSocialSettings(PP)
      };
      return JP.response.then((PP => {
        JP.answer = PP
      })), JP
    }
    const GP = new Map;

    function lP(PP) {
      GP.set(PP.lobbyName, PP)
    }

    function wP(PP) {
      const [JP] = (0, AP.useState)((() => function(PP) {
        var JP;
        const RP = null !== (JP = GP.get(PP)) && void 0 !== JP ? JP : null;
        return null !== RP && void 0 !== RP && RP.answer && "error" in RP.answer ? null : RP
      }(PP))), [RP, SP] = (0, AP.useState)((() => null !== JP && void 0 !== JP && JP.answer && "settings" in JP.answer ? JP.answer.settings : null)), [lP, wP] = (0, AP.useState)(!0), [IP, gP] = (0, AP.useState)(null !== RP), jP = (0, AP.useRef)(RP);
      jP.current = RP;
      const vP = (0, AP.useRef)(0),
        yP = (0, AP.useRef)(0),
        zP = (0, AP.useRef)(!1),
        pP = (0, AP.useRef)(!0),
        xP = (0, AP.useCallback)((async JP => {
          const RP = ++vP.current,
            AP = await (null !== JP && void 0 !== JP ? JP : fP.e.getSocialSettings(PP));
          pP.current && RP === vP.current && (gP(!0), wP(!1), "error" in AP || SP(AP.settings))
        }), [PP]),
        LP = (0, AP.useCallback)((() => {
          wP(!0), xP()
        }), [xP]),
        HP = (0, AP.useCallback)((() => {
          yP.current > 0 ? zP.current = !0 : xP()
        }), [xP]);
      (0, AP.useEffect)((() => (pP.current = !0, GP.delete(PP), wP(!0), xP(null === JP || void 0 === JP ? void 0 : JP.response), () => {
        pP.current = !1
      })), [xP, PP, JP]);
      const ZP = PP => {
        vP.current++, wP(!1), jP.current = PP, SP(PP)
      };
      return {
        settings: RP,
        loading: lP,
        answered: IP,
        retry: LP,
        refresh: HP,
        change: async function(JP, RP) {
          let {
            quiet: AP = !1,
            onAnswer: SP
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const GP = jP.current;
          if (null === GP) return !1;
          ZP(RP(GP)), yP.current > 0 && (zP.current = !0), yP.current++;
          const lP = await fP.e.setSocialSettings(PP, JP);
          yP.current--;
          const wP = !("error" in lP);
          if (!pP.current) return wP;
          if (null === SP || void 0 === SP || SP(lP), AP);
          else if ("error" in lP) sP.i.showMessage({
            translationKey: lP.error
          });
          else
            for (const PP of lP.notFound) sP.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: PP
              }
            });
          if (yP.current > 0) return wP;
          const IP = zP.current;
          return zP.current = !1, !IP && "settings" in lP ? ZP(lP.settings) : (IP || ZP(GP), xP()), wP
        }
      }
    }
  },
  40613: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      i: () => sP
    });
    var AP = RP(756);
    const fP = new Map;

    function sP(PP, JP) {
      var RP;
      const AP = null !== (RP = fP.get(PP)) && void 0 !== RP ? RP : new Map;
      AP.set(JP, Date.now()), fP.set(PP, AP)
    }

    function SP(PP) {
      const JP = fP.get(PP);
      if (!JP) return [];
      const RP = Date.now();
      for (const [fP, sP] of JP) RP - sP >= AP.y && JP.delete(fP);
      return [...JP.keys()]
    }
  },
  40584: (PP, JP, RP) => {
    function AP(PP, JP) {
      const RP = JP.toLowerCase();
      for (const AP of PP)
        if (AP.toLowerCase() === RP) return !0;
      return !1
    }

    function fP(PP, JP, RP) {
      const fP = [],
        sP = [],
        SP = [];
      for (const GP of PP) !GP.isError && GP.name && ("inGame" === GP.location.status && GP.location.inLobbyName === JP || AP(RP, GP.name) ? sP.push({
        friend: GP,
        place: "here"
      }) : "offline" === GP.location.status ? SP.push({
        friend: GP,
        place: "offline"
      }) : fP.push({
        friend: GP,
        place: "online"
      }));
      return [...fP, ...sP, ...SP]
    }

    function sP(PP, JP, RP) {
      const fP = [],
        sP = PP.flatMap((PP => "here" === PP.place ? [PP.friend.name] : []));
      for (const SP of [...sP, ...JP]) AP(fP, SP) || AP(RP, SP) || fP.push(SP);
      return fP
    }

    function SP(PP, JP) {
      return null === PP || void 0 === PP || !PP.canManage || AP(PP.whitelist, JP) ? "none" : "whitelist" === PP.visibility ? "required" : "quiet"
    }

    function GP(PP) {
      if (null === PP) return !0;
      const {
        visibility: JP
      } = PP;
      return "public" === JP || "unlisted" === JP || "whitelist" === JP && PP.canManage
    }

    function lP(PP, JP, RP) {
      if (RP) {
        const RP = JP.filter((JP => !AP(PP.whitelist, JP)));
        return {
          ...PP,
          whitelist: [...PP.whitelist, ...RP]
        }
      }
      return {
        ...PP,
        whitelist: PP.whitelist.filter((PP => !AP(JP, PP)))
      }
    }

    function wP(PP, JP) {
      const RP = [];
      for (let AP = 0; AP < PP.length; AP += JP) RP.push(PP.slice(AP, AP + JP));
      return RP
    }
    RP.d(JP, {
      d: () => GP,
      g: () => sP,
      i: () => fP,
      l: () => AP,
      n: () => wP,
      o: () => SP,
      q: () => lP
    })
  },
  40884: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(71),
      fP = RP(3867);

    function sP() {
      const PP = (0, fP.j)("lobbyLeaderboardInfo");
      return (0, AP.useMemo)((() => function(PP) {
        if (null === PP) return null;
        const JP = Object.entries(PP),
          RP = JP.filter((PP => {
            let [, JP] = PP;
            return void 0 !== JP
          }));
        if (RP.length === JP.length) return PP;
        const AP = Object.fromEntries(RP),
          fP = Object.keys(PP).filter((PP => !Object.hasOwn(AP, PP)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${fP.join(", ")}`), AP
      }(PP)), [PP])
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);