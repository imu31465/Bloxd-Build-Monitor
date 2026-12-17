export const id = 333;
export const ids = [333];
export const modules = {
  44716: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      LobbyManageView: () => UD
    });
    var TO = MO(63),
      SO = MO(1960),
      HO = MO(42424),
      IO = MO(4256),
      uO = MO(4258),
      kO = MO(42268),
      aO = MO(1348),
      QO = MO.n(aO),
      LO = MO(1489),
      gO = MO(39022),
      zO = MO(1844),
      EO = MO(1951),
      PO = MO(2136);
    var xO = MO(2654),
      XO = MO(5438),
      pO = MO(1940),
      wO = MO(41904),
      CO = MO(5299),
      ZO = MO(5443),
      KO = MO(2650),
      UO = MO(42160),
      sO = MO(2153),
      AO = MO(5173),
      RO = MO(390);

    function jO(OO, DO, MO) {
      return DO.map((DO => {
        if ("string" === typeof DO) return DO;
        const TO = "str" in DO ? DO.str : DO;
        return "string" === typeof TO ? TO : "entityName" in TO ? TO.entityName : "translationKey" in TO ? OO(TO.translationKey, (0, LO.r)(TO.params, MO)) : ""
      })).join("")
    }

    function eO(OO, DO, MO, TO, SO) {
      return SO - TO < 6e4 ? OO(`${MO}JustNow`) : OO(MO, {
        time: (0, RO.ib)((0, LO.q)(DO, MO), TO, SO)
      })
    }
    var yO = MO(2558),
      iO = MO(2236),
      YO = MO(1386);

    function WO(OO) {
      let {
        status: DO
      } = OO;
      return (0, YO.jsx)("span", {
        className: QO()("LobbyManageStatus", {
          LobbyManageStatusRefused: !DO.ok
        }),
        children: (0, YO.jsx)(yO.d, {
          text: DO.text
        })
      })
    }

    function fO(OO) {
      let {
        names: DO,
        cap: MO,
        filterFrom: SO,
        moreLabel: HO,
        reveal: IO = null,
        renderRow: uO
      } = OO;
      const {
        t: kO
      } = (0, LO.E)(), [aO, QO] = (0, TO.useState)(!1), [gO, EO] = (0, TO.useState)(""), PO = aO || null !== IO && DO.indexOf(IO) >= MO, xO = (PO || DO.length <= MO) && null !== SO && DO.length > SO, pO = gO.trim().toLowerCase();
      let wO = PO ? DO : DO.slice(0, MO);
      return xO && "" !== pO && (wO = wO.filter((OO => OO.toLowerCase().includes(pO)))), (0, YO.jsxs)(YO.Fragment, {
        children: [xO && (0, YO.jsx)(iO.b, {
          className: "LobbyManageFilter",
          placeholderText: kO("lobbyManage:findName"),
          ariaLabel: kO("lobbyManage:findName"),
          onValueChange: OO => {
            EO(OO)
          }
        }), wO.length > 0 && (0, YO.jsx)("div", {
          className: "PlayerRows",
          children: wO.map(((OO, DO) => uO(OO, wO.length - DO)))
        }), !PO && DO.length > MO && (0, YO.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, YO.jsx)(XO.d, {
            label: (0, YO.jsxs)(YO.Fragment, {
              children: [HO, " ", (0, YO.jsx)(zO.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              QO(!0)
            }
          })
        })]
      })
    }

    function NO(OO) {
      let {
        value: DO,
        placeholder: MO,
        ariaLabel: SO,
        maxLength: HO,
        wide: IO = !1,
        onSave: uO
      } = OO;
      const kO = (0, TO.useRef)(null),
        [aO, LO] = (0, TO.useState)(0),
        gO = (0, TO.useRef)(!0),
        zO = (0, TO.useRef)(null),
        EO = (0, TO.useRef)({
          value: DO,
          onSave: uO
        });
      EO.current = {
        value: DO,
        onSave: uO
      };
      const PO = () => {
        const OO = zO.current;
        zO.current = null, null !== OO && OO !== EO.current.value && EO.current.onSave(OO).then((() => {
          gO.current && LO((OO => OO + 1))
        }))
      };
      return (0, TO.useEffect)((() => {
        null === zO.current && kO.current && (kO.current.value = DO)
      }), [DO, aO]), (0, TO.useEffect)((() => () => {
        gO.current = !1, PO()
      }), []), (0, YO.jsx)("div", {
        className: QO()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: IO
        }),
        onBlur: PO,
        children: (0, YO.jsx)(iO.b, {
          domRef: kO,
          defaultValue: DO,
          placeholderText: MO,
          ariaLabel: SO,
          maxLength: HO,
          onValueChange: OO => {
            zO.current = OO
          },
          onEnter: PO
        })
      })
    }
    const lO = ["mod", "coOwner"],
      dO = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function qO(OO) {
      var DO, MO, HO, IO;
      let {
        name: uO,
        place: aO,
        openedIn: QO,
        isYou: gO,
        manage: EO,
        hiddenNames: PO,
        zIndex: xO
      } = OO;
      const {
        t: XO,
        selectedLanguage: RO
      } = (0, LO.E)(), [yO, iO] = (0, TO.useState)(null), {
        state: fO
      } = EO, NO = `player:${uO}`, qO = (0, wO.h)(aO, null !== fO.gamemodes), hO = EO.statusOf(NO), rO = EO.isPending(NO), cO = (0, kO.h)(), JO = Date.now(), BO = OO => {
        var DO, MO;
        return null !== (DO = null === (MO = (OO => fO.roles.find((DO => DO.role === OO)))(OO)) || void 0 === MO ? void 0 : MO.label) && void 0 !== DO ? DO : OO
      }, mO = OO => {
        const DO = dO[OO];
        return void 0 === DO ? void 0 : XO(DO)
      }, FO = "here" === aO.section || "away" === aO.section ? aO.player : null, tO = null !== (DO = cO.get("role")) && void 0 !== DO ? DO : null === FO || void 0 === FO ? void 0 : FO.role, oO = "here" === aO.section ? aO.player.id : null, vO = (0, KO.e)(uO), VO = null === oO ? null !== (MO = (0, ZO.c)(uO)) && void 0 !== MO ? MO : (0, UO.i)(uO, null) : (0, ZO.j)(oO, uO).playerSocialPreview, bO = function() {
        EO.send(...arguments)
      }, GO = (OO, DO) => {
        cO.hold("role", OO, EO.send({
          type: "setRole",
          name: uO,
          role: OO
        }, NO, DO))
      };
      let nO = null;
      if ("ban" === (null === yO || void 0 === yO ? void 0 : yO.kind)) nO = XO("lobbyManageEntry:banConfirm", {
        playerName: uO
      });
      else if ("role" === (null === yO || void 0 === yO ? void 0 : yO.kind)) {
        var OD;
        nO = `${XO("lobbyManage:roleConfirm",{playerName:uO,role:BO(yO.role)})} ${null!==(OD=mO(yO.role))&&void 0!==OD?OD:""}`
      } else if (hO) nO = (0, YO.jsx)(WO, {
        status: hO
      });
      else if (gO) nO = XO("lobbyManage:you");
      else if ("here" === aO.section) "none" === aO.player.role && JO - aO.player.at < 6e5 && (nO = eO(XO, RO.code, "lobbyManage:joinedAgo", aO.player.at, JO));
      else if ("away" === aO.section) {
        if (aO.player.at > 0) {
          const OO = "kicked" === aO.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          nO = eO(XO, RO.code, OO, aO.player.at, JO)
        }
      } else "banned" === aO.section ? null !== aO.bannedAt && (nO = eO(XO, RO.code, "lobbyManage:bannedAgo", aO.bannedAt, JO)) : "banned" === QO && (nO = XO("lobbyManageEntry:unbanned"));
      return (0, YO.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": uO,
        children: (0, YO.jsxs)(CO.i, {
          playerSocialPreview: VO,
          isFriend: vO,
          onFriendRemoved: OO => {
            sO.b.removeFriendFromState(OO)
          },
          status: nO,
          opensProfileCard: !gO && (0, ZO.m)(!0, uO, PO),
          zIndex: xO,
          children: [null !== yO && (0, YO.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === yO.kind && (0, YO.jsxs)(pO.R, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                iO(null), bO({
                  type: "ban",
                  name: uO
                }, NO)
              },
              children: [(0, YO.jsx)(zO.b, {
                name: "gavel"
              }), (0, YO.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: XO("lobbyManageEntry:ban")
              })]
            }), "role" === yO.kind && (0, YO.jsx)(pO.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: yO.role
              },
              onClick: () => {
                iO(null), GO(yO.role)
              },
              children: XO("lobbyManage:makeRole", {
                role: BO(yO.role)
              })
            }), (0, YO.jsx)(pO.i, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                iO(null)
              },
              children: XO("general:cancel")
            })]
          }), null === yO && (0, YO.jsxs)(YO.Fragment, {
            children: [(0, YO.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [qO.gamemode && null !== FO && (0, YO.jsx)(AO.d, {
                options: (null !== (HO = fO.gamemodes) && void 0 !== HO ? HO : []).map((OO => ({
                  value: OO.value,
                  label: jO(XO, OO.label, PO)
                }))),
                value: null !== (IO = cO.get("gamemode")) && void 0 !== IO ? IO : FO.gamemode,
                disabled: rO,
                revealOnOpen: !0,
                onChange: OO => {
                  (0, SO.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: OO.value
                  }), cO.hold("gamemode", OO.value, EO.send({
                    type: "setGamemode",
                    name: uO,
                    gamemode: OO.value
                  }, NO))
                }
              }), qO.roles.length > 0 && null !== FO && (0, YO.jsx)(AO.d, {
                options: [...fO.roles].reverse().filter((OO => qO.roles.includes(OO.role))).map((OO => ({
                  value: OO.role,
                  label: OO.label
                }))),
                value: "none" === tO ? void 0 : tO,
                placeholder: XO("lobbyManageEntry:giveRole"),
                disabled: rO,
                revealOnOpen: !0,
                onChange: OO => {
                  var DO;
                  (DO = OO.value) !== (null === FO || void 0 === FO ? void 0 : FO.role) && (lO.includes(DO) ? iO({
                    kind: "role",
                    role: DO
                  }) : ((0, SO.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: DO
                  }), GO(DO, mO(DO))))
                }
              }), null !== qO.fixedRole && (0, YO.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: BO(qO.fixedRole)
              })]
            }), (0, YO.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [qO.kick && (0, YO.jsxs)(pO.i, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${XO("lobbyManageEntry:kick")} ${uO}`,
                disabled: rO,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  bO({
                    type: "kick",
                    name: uO
                  }, NO)
                },
                children: [(0, YO.jsx)(zO.b, {
                  name: "person-falling-burst"
                }), (0, YO.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: XO("lobbyManageEntry:kick")
                })]
              }), qO.ban && (0, YO.jsxs)(pO.U, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${XO("lobbyManageEntry:ban")} ${uO}`,
                disabled: rO,
                padDestructive: !0,
                onClick: () => {
                  iO({
                    kind: "ban"
                  })
                },
                children: [(0, YO.jsx)(zO.b, {
                  name: "gavel"
                }), (0, YO.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: XO("lobbyManageEntry:ban")
                })]
              }), qO.unban && (0, YO.jsxs)(pO.i, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${XO("lobbyManageEntry:unban")} ${uO}`,
                disabled: rO,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  bO({
                    type: "unban",
                    name: uO
                  }, NO)
                },
                children: [(0, YO.jsx)(zO.b, {
                  name: "user-unlock"
                }), (0, YO.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: XO("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var hO = MO(5512);

    function rO(OO) {
      var DO, MO, SO, HO;
      let {
        manage: IO,
        focusRequest: uO,
        onFocused: kO
      } = OO;
      const {
        t: aO
      } = (0, LO.E)(), QO = (0, xO.i)("players"), gO = (0, xO.i)("hiddenPlayerNames"), EO = (0, TO.useRef)(null), {
        state: PO
      } = IO, CO = null === QO.localId ? null : null !== (DO = null === (MO = QO.byId[QO.localId]) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : null, [ZO] = (0, TO.useState)((() => (0, wO.n)(PO, CO))), KO = (0, wO.l)(ZO, PO, CO), [UO, sO] = (0, TO.useState)(!1), AO = (0, wO.g)(PO, CO), RO = IO.statusOf("kickAll");
      (0, TO.useEffect)((() => {
        var OO, DO;
        if (null === uO) return;
        const MO = null === (OO = EO.current) || void 0 === OO ? void 0 : OO.querySelector(`[data-lobby-manage-row="${CSS.escape(uO.name)}"]`);
        null === MO || void 0 === MO || MO.scrollIntoView({
          block: "center"
        }), null === MO || void 0 === MO || null === (DO = MO.querySelector(".ProfilePreview")) || void 0 === DO || DO.focus({
          preventScroll: !0
        }), kO(uO.seq)
      }), [null === uO || void 0 === uO ? void 0 : uO.seq]);
      const jO = OO => (DO, MO) => (0, YO.jsx)(qO, {
        name: DO,
        place: (0, wO.d)(PO, DO),
        openedIn: OO,
        isYou: DO === CO,
        manage: IO,
        hiddenNames: gO,
        zIndex: MO
      }, DO);
      return (0, YO.jsxs)("div", {
        ref: EO,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [KO.here.length > 0 && (0, YO.jsxs)(hO.b, {
          className: "LobbyManageBox",
          children: [(0, YO.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, YO.jsx)(XO.d, {
              label: aO("lobbyManage:here"),
              meta: PO.here.length
            }), AO >= wO.m && !UO && (0, YO.jsxs)(pO.U, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: IO.isPending("kickAll"),
              onClick: () => {
                sO(!0)
              },
              children: [(0, YO.jsx)(zO.b, {
                name: "person-falling-burst"
              }), " ", aO("lobbyManage:kickAll")]
            })]
          }), UO && AO >= wO.m && (0, YO.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, YO.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: aO("lobbyManage:kickAllConfirm", {
                count: AO
              })
            }), (0, YO.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, YO.jsx)(pO.R, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  sO(!1), IO.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: aO("lobbyManage:kickAll")
              }), (0, YO.jsx)(pO.i, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  sO(!1)
                },
                children: aO("general:cancel")
              })]
            })]
          }), RO && (0, YO.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, YO.jsx)(WO, {
              status: RO
            })
          }), (0, YO.jsx)(fO, {
            names: KO.here,
            cap: KO.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: jO("here")
          })]
        }), KO.away.length > 0 && (0, YO.jsxs)(hO.b, {
          className: "LobbyManageBox",
          children: [(0, YO.jsx)(XO.d, {
            label: aO("lobbyManage:notHere"),
            meta: KO.away.length
          }), (0, YO.jsx)(fO, {
            names: KO.away,
            cap: 5,
            filterFrom: null,
            moreLabel: aO("lobbyManage:allCount", {
              count: KO.away.length
            }),
            reveal: null !== (SO = null === uO || void 0 === uO ? void 0 : uO.name) && void 0 !== SO ? SO : null,
            renderRow: jO("away")
          })]
        }), KO.banned.length > 0 && (0, YO.jsxs)(hO.b, {
          className: "LobbyManageBox",
          children: [(0, YO.jsx)(XO.d, {
            label: aO("lobbyManage:banned"),
            meta: KO.banned.length
          }), (0, YO.jsx)(fO, {
            names: KO.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: aO("lobbyManage:allCount", {
              count: KO.banned.length
            }),
            reveal: null !== (HO = null === uO || void 0 === uO ? void 0 : uO.name) && void 0 !== HO ? HO : null,
            renderRow: jO("banned")
          })]
        })]
      })
    }
    var cO = MO(7078),
      JO = MO(42133),
      BO = MO(42152),
      mO = MO(42147),
      FO = MO(42138),
      tO = MO(3031),
      oO = MO(42169),
      vO = MO(42173);

    function VO(OO) {
      const DO = new Set;
      for (const MO of OO) DO.add(MO.toLowerCase());
      return DO
    }

    function bO(OO) {
      var DO, MO;
      let {
        state: SO,
        lobbyName: HO,
        listed: IO,
        isListed: uO,
        Gw: kO,
        GK: aO,
        statusOf: QO
      } = OO;
      const {
        t: gO,
        selectedLanguage: zO
      } = (0, LO.E)(), EO = (0, sO.l)(), PO = (0, xO.i)("players"), pO = null === PO.localId ? null : null !== (DO = null === (MO = PO.byId[PO.localId]) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : null, wO = (0, TO.useMemo)((() => (0, FO.g)(EO.friends, HO, SO.here.map((OO => OO.name)))), [EO.friends, HO, SO.here]), CO = new Map(wO.map((OO => [OO.friend.name.toLowerCase(), OO]))), KO = function(OO) {
        let {
          refused: DO,
          listed: MO,
          here: TO,
          friends: SO,
          excluded: HO
        } = OO;
        const IO = VO(HO),
          uO = OO => OO.filter((OO => {
            const DO = OO.toLowerCase();
            return !IO.has(DO) && (IO.add(DO), !0)
          }));
        return {
          added: [],
          refused: uO(DO),
          listed: uO(MO),
          suggested: uO([...TO, ...SO])
        }
      }({
        refused: SO.refused.map((OO => OO.name)),
        listed: IO,
        here: SO.here.map((OO => OO.name)),
        friends: wO.flatMap((OO => "here" === OO.place ? [] : [OO.friend.name])),
        excluded: [...null === pO ? [] : [pO], ...[...SO.here, ...SO.away].flatMap((OO => "none" === OO.role || (0, FO.h)(IO, OO.name) ? [] : [OO.name]))]
      }), [AO] = (0, TO.useState)(KO), [RO, jO] = (0, TO.useState)([]), yO = function(OO, DO, MO) {
        const TO = VO(MO),
          SO = VO([...MO, ...OO.refused, ...OO.listed, ...OO.suggested]),
          HO = MO => [...OO[MO].filter((OO => !TO.has(OO.toLowerCase()))), ...DO[MO].filter((OO => {
            const DO = OO.toLowerCase();
            return !SO.has(DO) && (SO.add(DO), !0)
          }))];
        return {
          added: [...MO],
          refused: HO("refused"),
          listed: HO("listed"),
          suggested: HO("suggested")
        }
      }(AO, KO, RO), iO = (OO, DO) => {
        var MO, TO;
        const HO = OO.toLowerCase(),
          IO = CO.get(HO),
          aO = SO.here.find((OO => OO.name.toLowerCase() === HO)),
          LO = SO.refused.find((OO => OO.name.toLowerCase() === HO)),
          EO = null !== (MO = null === QO || void 0 === QO ? void 0 : QO(OO)) && void 0 !== MO ? MO : null;
        let PO = null;
        EO ? PO = (0, YO.jsx)(WO, {
          status: EO
        }) : LO ? PO = eO(gO, zO.code, "lobbyManage:triedToJoinAgo", LO.at, Date.now()) : IO && aO ? PO = gO("lobbyManage:friendHere") : IO ? PO = "online" === IO.place ? gO("lobbyManage:friendOnline") : gO("lobbyManage:friend") : aO && (PO = gO("lobbyManage:hereStatus"));
        let xO = null !== (TO = null === IO || void 0 === IO ? void 0 : IO.friend) && void 0 !== TO ? TO : (0, UO.i)(OO, null);
        return !IO && null !== aO && void 0 !== aO && aO.id && (xO = (0, ZO.j)(aO.id, aO.name).playerSocialPreview), (0, YO.jsx)(oO.e, {
          playerSocialPreview: xO,
          isFriend: void 0 !== IO,
          hideFriendBadge: !0,
          status: PO,
          zIndex: DO,
          fL: {
            on: uO(OO),
            onChange: DO => {
              kO(OO, DO)
            }
          }
        }, HO)
      }, NO = [...yO.added, ...yO.refused];
      return (0, YO.jsxs)(hO.b, {
        className: "LobbyManageBox",
        children: [(0, YO.jsx)(XO.d, {
          label: gO("worldSocial:whitelist"),
          meta: IO.length
        }), (0, YO.jsx)(vO.d, {
          label: gO("lobbyManage:add"),
          icon: "user-check",
          placeholder: gO("socialBar:enterPlayerName"),
          onSubmit: async OO => {
            const DO = await aO(OO);
            return DO.ok && jO((DO => [OO, ...DO])), DO
          }
        }), NO.length > 0 && (0, YO.jsx)("div", {
          className: "PlayerRows",
          children: NO.map(((OO, DO) => iO(OO, NO.length - DO)))
        }), (0, YO.jsx)(fO, {
          names: yO.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: gO("lobbyManage:allOnWhitelist", {
            count: yO.listed.length
          }),
          renderRow: iO
        }), (0, YO.jsx)(fO, {
          names: yO.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: gO("lobbyManage:allCount", {
            count: yO.suggested.length
          }),
          renderRow: iO
        })]
      })
    }

    function GO(OO) {
      let {
        manage: DO,
        listing: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)(), HO = (OO, MO) => ((0, SO.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: OO
      }), DO.send({
        type: "setListing",
        field: OO,
        value: MO
      }, `listing:${OO}`)), IO = OO => {
        const MO = DO.statusOf(`listing:${OO}`);
        return MO && !MO.ok && (0, YO.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, YO.jsx)(WO, {
            status: MO
          })
        })
      };
      return (0, YO.jsxs)(hO.b, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, YO.jsx)(XO.d, {
          label: TO("lobbyManage:inWorldsList")
        }), (0, YO.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, YO.jsx)("div", {
            className: "SliderText",
            children: TO("lobbyManage:description")
          }), (0, YO.jsx)(NO, {
            value: MO.description,
            ariaLabel: TO("lobbyManage:description"),
            wide: !0,
            onSave: OO => HO("description", OO)
          })]
        }), IO("description"), (0, YO.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, YO.jsx)("div", {
            className: "SliderText",
            children: TO("lobbyManage:emojis")
          }), (0, YO.jsx)(NO, {
            value: MO.emojis,
            ariaLabel: TO("lobbyManage:emojis"),
            onSave: OO => HO("emojis", OO)
          })]
        }), IO("emojis"), (0, YO.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, YO.jsx)("div", {
            className: "SliderText",
            children: TO("lobbyManage:colour")
          }), (0, YO.jsx)(nO, {
            value: MO.colour,
            ariaLabel: TO("lobbyManage:colour"),
            onSave: OO => {
              HO("colour", OO)
            }
          })]
        }), IO("colour")]
      })
    }

    function nO(OO) {
      let {
        value: DO,
        ariaLabel: MO,
        onSave: SO
      } = OO;
      const HO = (0, TO.useRef)(null),
        IO = (0, TO.useRef)({
          value: DO,
          onSave: SO
        });
      IO.current = {
        value: DO,
        onSave: SO
      };
      const uO = (0, TO.useRef)(null),
        kO = (0, TO.useRef)(!1),
        aO = OO => {
          kO.current && OO.value !== IO.current.value && OO.value !== uO.current && (uO.current = OO.value, IO.current.onSave(OO.value))
        };
      return (0, TO.useEffect)((() => {
        HO.current && document.activeElement !== HO.current && (HO.current.value = DO)
      }), [DO]), (0, TO.useEffect)((() => {
        const OO = HO.current,
          DO = () => {
            aO(OO)
          };
        return OO.addEventListener("change", DO), () => {
          OO.removeEventListener("change", DO), aO(OO)
        }
      }), []), (0, YO.jsx)("input", {
        ref: HO,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: DO,
        "aria-label": MO,
        onInput: () => {
          kO.current = !0
        },
        onBlur: OO => {
          aO(OO.currentTarget)
        }
      })
    }

    function OD(OO) {
      let {
        manage: DO
      } = OO;
      const {
        lobbyName: MO,
        shownLobbyName: TO
      } = (0, xO.i)("connectedGame");
      return DO.state.you.canSetVisibility && null !== MO ? (0, YO.jsx)(MD, {
        manage: DO,
        lobbyName: MO,
        worldCode: null !== TO && void 0 !== TO ? TO : MO
      }, MO) : (0, YO.jsx)(TD, {
        manage: DO,
        lobbyName: null !== MO && void 0 !== MO ? MO : ""
      })
    }

    function DD(OO) {
      return OO.map((OO => OO.toLowerCase())).sort().join(",")
    }

    function MD(OO) {
      var DO;
      let {
        manage: MO,
        lobbyName: HO,
        worldCode: IO
      } = OO;
      const {
        t: uO
      } = (0, LO.E)(), {
        settings: kO,
        loading: aO,
        change: QO,
        retry: gO,
        refresh: zO
      } = (0, JO.k)(HO), PO = (0, sO.l)(), {
        state: xO
      } = MO, wO = (0, TO.useRef)(kO);
      wO.current = kO;
      const CO = DD(null !== (DO = xO.whitelist) && void 0 !== DO ? DO : []),
        ZO = null !== xO.whitelist;
      (0, TO.useEffect)((() => {
        const OO = wO.current;
        null !== OO && (OO.visibility !== xO.visibility || ZO && DD(OO.whitelist) !== CO) && zO()
      }), [xO.visibility, CO, ZO, zO]);
      const KO = async (OO, DO) => {
        let MO = null;
        return await QO(OO, DO, {
          quiet: !0,
          onAnswer: OO => {
            MO = OO
          }
        }), MO
      }, UO = (OO, DO) => {
        null !== DO && "error" in DO && MO.showStatus(OO, {
          ok: !1,
          text: [uO(DO.error)]
        })
      }, AO = async OO => {
        if (null === kO || OO === kO.visibility) return;
        (0, SO.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: OO
        });
        const DO = "whitelist" === OO ? (0, FO.f)((0, FO.g)(PO.friends, HO, xO.here.map((OO => OO.name))), tO.g.getRecentlyInvited(HO), kO.whitelist) : [],
          MO = await KO({
            setVisibility: OO
          }, (DO => ({
            ...DO,
            visibility: OO
          })));
        UO("mode", MO), null === MO || "error" in MO || await (async OO => {
          for (const DO of (0, FO.i)(OO, cO.K))
            if (!await QO({
                whitelistAdd: DO
              }, (OO => (0, FO.n)(OO, DO, !0)))) return !1;
          return !0
        })(DO)
      }, RO = (0, TO.useMemo)((() => {
        var OO;
        if (null === kO) return [];
        const DO = null !== (OO = xO.whitelist) && void 0 !== OO ? OO : [];
        return [...DO.filter((OO => (0, FO.h)(kO.whitelist, OO))), ...kO.whitelist.filter((OO => !(0, FO.h)(DO, OO)))]
      }), [kO, xO.whitelist]), jO = MO.statusOf("mode");
      return (0, YO.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, YO.jsxs)(hO.b, {
          className: "LobbyManageBox",
          children: [(0, YO.jsx)(XO.d, {
            label: uO("worldSocial:whoCanJoin")
          }), null === kO && aO && (0, YO.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, YO.jsx)(EO.c, {})
          }), null === kO && !aO && (0, YO.jsx)(pO.i, {
            className: "SmallTextLight",
            onClick: gO,
            children: uO("worldSocial:loadFailed")
          }), null !== kO && (0, YO.jsx)(BO.e, {
            visibility: kO.visibility,
            onPick: OO => {
              AO(OO)
            }
          }), jO && (0, YO.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, YO.jsx)(WO, {
              status: jO
            })
          }), null !== kO && "private" !== kO.visibility && (0, YO.jsx)(mO.e, {
            worldCode: IO,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === kO || void 0 === kO ? void 0 : kO.visibility) && (0, YO.jsx)(bO, {
          state: xO,
          lobbyName: HO,
          listed: RO,
          isListed: OO => (0, FO.h)(kO.whitelist, OO),
          Gw: (OO, DO) => {
            (0, SO.reportAnalyticsClick)(DO ? {
              id: "lobby_manage.whitelist_add",
              value: "fL"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), KO(DO ? {
              whitelistAdd: [OO]
            } : {
              whitelistRemove: OO
            }, (MO => (0, FO.n)(MO, [OO], DO))).then((DO => {
              UO(`whitelist:${OO.toLowerCase()}`, DO)
            }))
          },
          GK: async OO => {
            (0, SO.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const DO = await KO({
              whitelistAdd: [OO]
            }, (DO => (0, FO.n)(DO, [OO], !0)));
            return null === DO ? {
              ok: !1,
              error: uO("worldSocial:changeFailed")
            } : "error" in DO ? {
              ok: !1,
              error: uO(DO.error)
            } : (0, FO.h)(DO.notFound, OO) ? {
              ok: !1,
              error: uO("lobbyManage:noPlayerCalled", {
                playerName: OO
              })
            } : {
              ok: !0
            }
          },
          statusOf: OO => MO.statusOf(`whitelist:${OO.toLowerCase()}`)
        }), "public" === (null === kO || void 0 === kO ? void 0 : kO.visibility) && null !== xO.listing && (0, YO.jsx)(GO, {
          manage: MO,
          listing: xO.listing
        })]
      })
    }

    function TD(OO) {
      var DO;
      let {
        manage: MO,
        lobbyName: TO
      } = OO;
      const {
        t: HO
      } = (0, LO.E)(), {
        state: IO
      } = MO, uO = (0, kO.h)(), aO = null !== (DO = IO.whitelist) && void 0 !== DO ? DO : [];
      return (0, YO.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, YO.jsxs)(hO.b, {
          className: "LobbyManageBox",
          children: [(0, YO.jsx)(XO.d, {
            label: HO("worldSocial:whoCanJoin")
          }), (0, YO.jsx)("div", {
            className: "LobbyManageModeText",
            children: HO(`worldSocial:${IO.visibility}`)
          })]
        }), "whitelist" === IO.visibility && IO.you.canEditWhitelist && (0, YO.jsx)(bO, {
          state: IO,
          lobbyName: TO,
          listed: aO,
          isListed: OO => {
            var DO;
            return null !== (DO = uO.get(OO.toLowerCase())) && void 0 !== DO ? DO : (0, FO.h)(aO, OO)
          },
          Gw: (OO, DO) => {
            (0, SO.reportAnalyticsClick)(DO ? {
              id: "lobby_manage.whitelist_add",
              value: "fL"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const TO = OO.toLowerCase();
            uO.hold(TO, DO, MO.send(DO ? {
              type: "whitelistAdd",
              names: [OO]
            } : {
              type: "whitelistRemove",
              name: OO
            }, `whitelist:${TO}`))
          },
          GK: async OO => {
            (0, SO.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const DO = await MO.send({
              type: "whitelistAdd",
              names: [OO]
            }, "whitelist-field");
            return DO.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, YO.jsx)(yO.d, {
                text: DO.message
              })
            }
          },
          statusOf: OO => MO.statusOf(`whitelist:${OO.toLowerCase()}`)
        }), "public" === IO.visibility && null !== IO.listing && (0, YO.jsx)(GO, {
          manage: MO,
          listing: IO.listing
        })]
      })
    }
    var SD = MO(10125),
      HD = MO(1812);
    const ID = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const uD = (0, TO.memo)((function(OO) {
      var DO;
      let {
        rule: MO,
        value: TO,
        status: SO,
        pending: HO,
        hiddenNames: IO,
        SF: uO,
        onAction: kO
      } = OO;
      const {
        t: aO
      } = (0, LO.E)(), QO = OO => uO(MO, OO), gO = (OO, DO) => {
        kO(MO, OO, DO)
      }, zO = jO(aO, MO.label, IO), EO = MO.info ? jO(aO, MO.info, IO) : void 0, PO = MO.placeholder ? jO(aO, MO.placeholder, IO) : void 0, xO = (null !== (DO = MO.options) && void 0 !== DO ? DO : []).map((OO => ({
        value: OO.value,
        label: jO(aO, OO.label, IO)
      }))), XO = Math.max(0, ...xO.map((OO => function(OO) {
        let DO = 0;
        for (const MO of OO) DO += ID.test(MO) ? 2 : 1;
        return DO
      }(OO.label)))), wO = SO && (0, YO.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, YO.jsx)(WO, {
          status: SO
        })
      }), CO = (0, YO.jsxs)("div", {
        className: "SliderText",
        children: [zO, void 0 !== EO && (0, YO.jsx)(HD.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: EO
        })]
      });
      return "toggle" === MO.kind ? (0, YO.jsxs)(YO.Fragment, {
        children: [(0, YO.jsx)(SD.b, {
          label: zO,
          checked: !0 === TO,
          circleInfoText: EO,
          disabled: HO,
          onClick: QO
        }), wO]
      }) : "choice" === MO.kind && xO.length <= 3 ? (0, YO.jsxs)(YO.Fragment, {
        children: [(0, YO.jsx)(SD.e, {
          label: zO,
          options: xO,
          value: String(TO),
          circleInfoText: EO,
          onChange: QO
        }), wO]
      }) : (0, YO.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [CO, "choice" === MO.kind && (0, YO.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": XO
          },
          children: (0, YO.jsx)(AO.d, {
            options: xO,
            value: String(TO),
            disabled: HO,
            revealOnOpen: !0,
            onChange: OO => {
              QO(OO.value)
            }
          })
        }), ("number" === MO.kind || "text" === MO.kind) && (0, YO.jsx)(NO, {
          value: null === TO ? "" : String(TO),
          placeholder: PO,
          ariaLabel: zO,
          onSave: OO => {
            const DO = OO.trim(),
              TO = Number(DO);
            return QO("number" === MO.kind && "" !== DO && Number.isFinite(TO) ? TO : DO)
          }
        }), "action" === MO.kind && (0, YO.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [xO.length > 3 && (0, YO.jsx)(AO.d, {
            options: xO,
            value: {
              value: "",
              label: null !== PO && void 0 !== PO ? PO : zO
            },
            disabled: HO,
            revealOnOpen: !0,
            onChange: OO => {
              gO(OO.value)
            }
          }), xO.length > 0 && xO.length <= 3 && xO.map((OO => (0, YO.jsx)(pO.i, {
            className: "SmallTextLight",
            disabled: HO,
            onClick: () => {
              gO(OO.value)
            },
            children: OO.label
          }, OO.value))), 0 === xO.length && (0, YO.jsx)(pO.i, {
            className: "SmallTextLight",
            disabled: HO,
            onClick: () => {
              gO()
            },
            children: null !== PO && void 0 !== PO ? PO : zO
          })]
        }), "names" === MO.kind && (0, YO.jsx)(kD, {
          names: Array.isArray(TO) ? TO : [],
          pending: HO,
          onAction: gO
        }), wO]
      })
    }));

    function kD(OO) {
      let {
        names: DO,
        pending: MO,
        onAction: SO
      } = OO;
      const {
        t: HO
      } = (0, LO.E)(), IO = (0, TO.useRef)(null), [uO, kO] = (0, TO.useState)(""), aO = () => {
        const OO = uO.trim();
        "" !== OO && (SO(OO, "add"), IO.current && (IO.current.value = ""), kO(""))
      };
      return (0, YO.jsxs)("div", {
        className: "LobbyManageNames",
        children: [DO.map((OO => (0, YO.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, YO.jsx)("span", {
            className: "LobbyManageNameText",
            children: OO
          }), (0, YO.jsx)(pO.i, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: HO("lobbyManage:removeName", {
              name: OO
            }),
            disabled: MO,
            onClick: () => {
              SO(OO, "remove")
            },
            children: (0, YO.jsx)(zO.b, {
              name: "xmark"
            })
          })]
        }, OO))), (0, YO.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, YO.jsx)(iO.b, {
            domRef: IO,
            placeholderText: HO("lobbyManage:namePlaceholder"),
            ariaLabel: HO("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: OO => {
              kO(OO)
            },
            onEnter: aO
          }), (0, YO.jsx)(pO.i, {
            className: "SmallTextLight",
            disabled: MO || "" === uO.trim(),
            onClick: aO,
            children: HO("lobbyManage:addHere")
          })]
        })]
      })
    }
    const aD = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function QD(OO, DO) {
      return aD.map((MO => {
        let {
          group: TO,
          title: SO
        } = MO;
        const HO = OO.filter((OO => OO.group === TO && void 0 === OO.parent)).map((MO => {
          const TO = !0 === DO(MO) ? OO.filter((OO => OO.parent === MO.key)) : [];
          return {
            rule: MO,
            children: TO
          }
        }));
        return {
          group: TO,
          title: SO,
          items: HO
        }
      }))
    }

    function LD(OO) {
      return OO.flatMap((OO => {
        let {
          items: DO
        } = OO;
        return DO.flatMap((OO => {
          let {
            rule: DO,
            children: MO
          } = OO;
          return [DO, ...MO]
        }))
      }))
    }

    function gD(OO) {
      let {
        manage: DO,
        rowsShown: MO
      } = OO;
      const {
        t: HO
      } = (0, LO.E)(), IO = (0, xO.i)("hiddenPlayerNames"), {
        rules: uO
      } = DO.state, aO = (0, kO.h)(), QO = OO => {
        const DO = aO.get(OO.key);
        return void 0 === DO ? OO.value : DO
      }, gO = QD(uO, QO), [zO] = (0, TO.useState)((() => LD(gO).map((OO => OO.key)))), EO = MO === 1 / 0 ? null : new Set(zO.slice(0, MO)), PO = OO => null === EO || EO.has(OO.key), {
        hold: pO
      } = aO, wO = (0, TO.useCallback)(((OO, MO) => {
        (0, SO.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: OO.key
        });
        const TO = DO.send({
          type: "setRule",
          key: OO.key,
          value: MO
        }, `rule:${OO.key}`);
        return pO(OO.key, MO, TO), TO
      }), [DO, pO]), CO = (0, TO.useCallback)(((OO, MO, TO) => {
        (0, SO.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: OO.key
        }), DO.send({
          type: "ruleAction",
          key: OO.key,
          ...void 0 === MO ? {} : {
            arg: MO
          },
          ...void 0 === TO ? {} : {
            op: TO
          }
        }, `rule:${OO.key}`, void 0 === TO ? HO("lobbyManage:setJustNow") : void 0)
      }), [DO, HO]), ZO = OO => {
        const MO = `rule:${OO.key}`;
        return (0, YO.jsx)(uD, {
          rule: OO,
          value: QO(OO),
          status: DO.statusOf(MO),
          pending: DO.isPending(MO),
          hiddenNames: IO,
          SF: wO,
          onAction: CO
        }, OO.key)
      };
      return (0, YO.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: gO.map((OO => {
          let {
            group: DO,
            title: MO,
            items: SO
          } = OO;
          const IO = SO.filter((OO => {
            let {
              rule: DO
            } = OO;
            return PO(DO)
          }));
          return 0 === IO.length ? null : (0, YO.jsxs)(TO.Fragment, {
            children: [(0, YO.jsx)(XO.d, {
              label: HO(MO)
            }), IO.map((OO => {
              let {
                rule: DO,
                children: MO
              } = OO;
              return 0 === MO.length ? ZO(DO) : (0, YO.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [ZO(DO), MO.filter(PO).map(ZO)]
              }, DO.key)
            }))]
          }, DO)
        }))
      })
    }
    var zD = MO(38733),
      ED = MO(38727);

    function PD(OO) {
      let {
        sectionRef: DO,
        held: MO,
        heading: TO,
        children: SO
      } = OO;
      return (0, YO.jsxs)("section", {
        ref: DO,
        className: "ScrollSection",
        "data-pad-initial-area": MO || void 0,
        children: [TO && (0, YO.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": MO || void 0,
          "data-pad-unavailable": MO || void 0,
          children: (0, YO.jsx)(XO.d, {
            label: TO
          })
        }), SO]
      })
    }
    var xD = MO(44632);
    const XD = {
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
      pD = 5,
      wD = (0, TO.memo)((function(OO) {
        let {
          page: DO,
          manage: MO,
          leaderboard: SO,
          focusRequest: HO,
          onFocused: IO,
          ruleRowsShown: uO
        } = OO;
        return "leaderboard" === DO ? (0, YO.jsx)(TO.Suspense, {
          fallback: (0, YO.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, YO.jsx)(EO.c, {})
          }),
          children: SO
        }) : "joining" === DO ? (0, YO.jsx)(OD, {
          manage: MO
        }) : "rules" === DO ? (0, YO.jsx)(gD, {
          manage: MO,
          rowsShown: uO
        }) : (0, YO.jsx)(rO, {
          manage: MO,
          focusRequest: HO,
          onFocused: IO
        })
      }));

    function CD(OO) {
      let {
        page: DO
      } = OO;
      const {
        t: MO
      } = (0, LO.E)(), TO = XD[DO];
      return (0, YO.jsxs)(YO.Fragment, {
        children: [(0, YO.jsx)(zO.b, {
          name: TO.icon
        }), " ", MO(TO.title)]
      })
    }

    function ZD(OO) {
      var DO;
      const {
        t: MO
      } = (0, LO.E)(), {
        pages: HO,
        landing: IO
      } = OO, uO = (0, TO.useRef)(null), kO = (0, TO.useRef)(null), aO = (0, TO.useRef)(null), [zO] = (0, TO.useState)(null !== (DO = null === IO || void 0 === IO ? void 0 : IO.page) && void 0 !== DO ? DO : null), EO = null !== zO && HO.includes(zO) ? [zO, ...HO.filter((OO => OO !== zO))] : HO, [xO] = (0, TO.useState)((() => {
        const DO = LD(QD(OO.manage.state.rules, (OO => OO.value)));
        return Math.max(1, Math.ceil(DO.length / pD))
      })), XO = EO.flatMap((OO => "rules" === OO ? Array(xO).fill(OO) : [OO])), pO = function(OO, DO) {
        const [MO, SO] = (0, TO.useState)(OO), HO = MO >= DO;
        return HO && MO !== 1 / 0 && SO(1 / 0), (0, TO.useLayoutEffect)((() => {
          if (HO) return;
          let OO = !0;
          return (0, PO.d)().then((() => {
            OO && SO((OO => OO + 1))
          })), () => {
            OO = !1
          }
        }), [MO, HO]), HO ? 1 / 0 : MO
      }(1, XO.length), wO = XO.slice(0, pO), CO = new Set(wO), ZO = pO < XO.length, KO = ZO ? wO.filter((OO => "rules" === OO)).length * pD : 1 / 0, UO = (0, TO.useRef)(OO.focusRequest);
      UO.current = OO.focusRequest;
      const sO = (0, xD.e)({
          pages: HO,
          bodyRef: uO,
          innerRef: kO,
          tabsRef: aO,
          mountedCount: pO,
          lastMounted: ZO ? XO[pO - 1] : null,
          placeFocused: OO => {
            const DO = document.activeElement,
              MO = UO.current,
              TO = null === MO ? null : OO.querySelector(`[data-lobby-manage-row="${CSS.escape(MO.name)}"]`);
            return !!(DO instanceof HTMLElement && null !== TO && void 0 !== TO && TO.contains(DO)) && (DO.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        AO = OO => {
          (0, SO.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: OO
          }), sO.jumpTo(OO)
        };
      (0, TO.useLayoutEffect)((() => {
        null !== IO && HO.includes(IO.page) && AO(IO.page)
      }), [null === IO || void 0 === IO ? void 0 : IO.seq]);
      const {
        onFocused: RO
      } = OO, {
        placeHeld: jO
      } = sO, eO = (0, TO.useCallback)((OO => {
        jO(), RO(OO)
      }), [RO]);
      return (0, YO.jsx)(ED.b, {
        children: (0, YO.jsxs)("div", {
          ref: uO,
          className: "LobbyManage",
          ...sO.scrollerProps,
          children: [HO.length > 1 && (0, YO.jsx)(zD.b, {
            tabs: HO.map((OO => ({
              value: OO,
              icon: XD[OO].icon,
              label: MO(XD[OO].title)
            }))),
            value: sO.lit,
            ariaLabel: MO("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: AO,
            rowRef: aO
          }), (0, YO.jsx)(gO.d, {}), (0, YO.jsx)("div", {
            ref: kO,
            className: QO()("ScrollSections", {
              Staging: ZO
            }),
            children: HO.filter((OO => CO.has(OO))).map((DO => (0, YO.jsx)(PD, {
              sectionRef: sO.sectionRef(DO),
              held: DO === sO.held,
              heading: HO.length > 1 && (0, YO.jsx)(CD, {
                page: DO
              }),
              children: (0, YO.jsx)(wD, {
                page: DO,
                manage: OO.manage,
                leaderboard: OO.leaderboard,
                focusRequest: OO.focusRequest,
                onFocused: eO,
                ruleRowsShown: "rules" === DO ? KO : 1 / 0
              })
            }, DO)))
          })]
        })
      })
    }

    function KD(OO) {
      return void 0 === (null === OO || void 0 === OO ? void 0 : OO.page) ? null : {
        page: OO.page,
        seq: OO.seq
      }
    }

    function UD(OO) {
      let {
        leaderboard: DO
      } = OO;
      const MO = (0, kO.d)(),
        aO = (0, uO.g)((0, HO.e)()),
        QO = (0, IO.o)(),
        [LO, gO] = (0, TO.useState)((() => KD(QO))),
        [zO, EO] = (0, TO.useState)(null);
      return (0, TO.useEffect)((() => {
        null === QO && (0, SO.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, TO.useEffect)((() => {
        null !== QO && (gO((OO => (null === OO || void 0 === OO ? void 0 : OO.seq) === QO.seq ? OO : KD(QO))), void 0 !== QO.focusName && "players" === QO.page ? EO({
          name: QO.focusName,
          seq: QO.seq
        }) : (0, IO.k)(QO.seq))
      }), [null === QO || void 0 === QO ? void 0 : QO.seq]), null === MO ? null : (0, YO.jsx)(ZD, {
        pages: (0, uO.f)(MO.state, aO),
        manage: MO,
        leaderboard: DO,
        focusRequest: zO,
        onFocused: IO.k,
        landing: LO
      })
    }
  },
  41896: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => QO,
      g: () => kO
    });
    var TO = MO(1960),
      SO = MO(2627),
      HO = MO(2601);
    const IO = 1e4;
    let uO = 0;

    function kO(OO) {
      const DO = ++uO;
      return new Promise((MO => {
        const uO = DO => {
            kO(), clearTimeout(aO), !1 === (null === DO || void 0 === DO ? void 0 : DO.ok) && (0, TO.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: OO.type
            }), MO(DO)
          },
          kO = SO.c.subscribe("lobbyManage", (OO => {
            const MO = function(OO, DO) {
              var MO;
              return null !== (MO = null === OO || void 0 === OO ? void 0 : OO.results.find((OO => OO.requestId === DO))) && void 0 !== MO ? MO : null
            }(OO, DO);
            null !== MO && uO(MO)
          })),
          aO = setTimeout((() => {
            uO(null)
          }), IO);
        HO.gameBridge.send("lobbyManage", {
          ...OO,
          requestId: DO
        })
      }))
    }
    const aO = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class QO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO;
        this.onChange = OO, this.sendAction = DO, this.pending = new Map, this.statuses = new Map
      }
      send(OO, DO, MO) {
        var TO;
        return this.statuses.delete(DO), this.pending.set(DO, (null !== (TO = this.pending.get(DO)) && void 0 !== TO ? TO : 0) + 1), this.sendAction(OO).then((OO => {
          var TO;
          const SO = null !== OO && void 0 !== OO ? OO : {
              requestId: -1,
              ok: !1,
              message: aO
            },
            HO = (null !== (TO = this.pending.get(DO)) && void 0 !== TO ? TO : 1) - 1;
          HO > 0 ? this.pending.set(DO, HO) : this.pending.delete(DO);
          const IO = !SO.ok || SO.message.length > 0 ? SO.message : null === MO ? null : [MO];
          return null !== IO && this.statuses.set(DO, {
            ok: SO.ok,
            text: IO,
            until: Date.now() + 4e3
          }), this.onChange(), SO
        }))
      }
      show(OO, DO) {
        this.statuses.set(OO, {
          ...DO,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(OO) {
        for (const [DO, MO] of this.statuses) MO.until <= OO && this.statuses.delete(DO)
      }
      nextDeadline() {
        let OO = null;
        for (const MO of this.statuses.values()) {
          var DO;
          OO = Math.min(null !== (DO = OO) && void 0 !== DO ? DO : 1 / 0, MO.until)
        }
        return OO
      }
      statusOf(OO, DO) {
        const MO = this.statuses.get(OO);
        return !MO || MO.until <= DO ? null : {
          ok: MO.ok,
          text: MO.text
        }
      }
      isPending(OO) {
        return this.pending.has(OO)
      }
    }
  },
  41904: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      g: () => LO,
      h: () => QO,
      i: () => aO,
      l: () => IO,
      m: () => TO,
      n: () => HO
    });
    const TO = 2;

    function SO(OO, DO, MO) {
      const TO = OO.filter((OO => OO.name !== DO)),
        SO = TO.filter((OO => "none" === OO.role)).sort(((OO, DO) => DO.at - OO.at)),
        HO = TO.filter((OO => "none" !== OO.role)).sort(((OO, DO) => MO.indexOf(OO.role) - MO.indexOf(DO.role) || DO.at - OO.at));
      return [...OO.some((OO => OO.name === DO)) && null !== DO ? [DO] : [], ...[...SO, ...HO].map((OO => OO.name))]
    }

    function HO(OO, DO) {
      const MO = OO.banned.map((OO => OO.name)),
        TO = new Set(MO);
      return {
        here: SO(OO.here, DO, OO.roles.map((OO => OO.role))),
        away: OO.away.filter((OO => !TO.has(OO.name))).map((OO => OO.name)),
        banned: MO
      }
    }

    function IO(OO, DO, MO) {
      const TO = new Set([...OO.here, ...OO.away, ...OO.banned]),
        SO = HO(DO, MO),
        IO = DO => {
          const MO = SO[DO].filter((OO => !TO.has(OO)));
          for (const OO of MO) TO.add(OO);
          return [...OO[DO], ...MO]
        };
      return {
        here: IO("here"),
        away: IO("away"),
        banned: IO("banned")
      }
    }

    function uO(OO, DO) {
      const MO = OO.here.find((OO => OO.name === DO));
      if (MO) return {
        section: "here",
        player: MO
      };
      const TO = OO.banned.find((OO => OO.name === DO));
      if (TO) return {
        section: "banned",
        bannedAt: TO.at
      };
      const SO = OO.away.find((OO => OO.name === DO));
      return SO ? {
        section: "away",
        player: SO
      } : {
        section: "gone"
      }
    }
    const kO = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function aO(OO) {
      const DO = OO.can.roles.filter((DO => "none" !== DO || "none" !== OO.role));
      return DO.some((DO => DO !== OO.role)) ? DO : []
    }

    function QO(OO, DO) {
      if ("banned" === OO.section) return {
        ...kO,
        unban: !0
      };
      if ("gone" === OO.section) return kO;
      const {
        player: MO
      } = OO, TO = "here" === OO.section, SO = aO(MO), HO = TO && DO && null !== MO.gamemode && MO.can.gamemode;
      return {
        gamemode: HO,
        roles: SO,
        fixedRole: 0 !== SO.length || "none" === MO.role && !HO ? null : MO.role,
        kick: TO && MO.can.kick,
        ban: MO.can.ban,
        unban: !1
      }
    }

    function LO(OO, DO) {
      return OO.here.filter((OO => OO.name !== DO && "none" === OO.role && OO.can.kick)).length
    }
  },
  42268: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      h: () => uO
    });
    var TO = MO(63),
      SO = MO(4238),
      HO = MO(41896);

    function IO() {
      const OO = (0, SO.i)("lobbyManage"),
        [DO, MO] = (0, TO.useReducer)((OO => OO + 1), 0),
        [IO] = (0, TO.useState)((() => new HO.e(MO)));
      return (0, TO.useEffect)((() => {
        const OO = IO.nextDeadline();
        if (null === OO) return;
        const DO = setTimeout((() => {
          IO.expire(Date.now()), MO()
        }), Math.max(0, OO - Date.now()));
        return () => {
          clearTimeout(DO)
        }
      })), (0, TO.useMemo)((() => null === OO ? null : {
        state: OO,
        send: (OO, DO, TO) => {
          const SO = IO.send(OO, DO, null !== TO && void 0 !== TO ? TO : null);
          return MO(), SO
        },
        statusOf: OO => IO.statusOf(OO, Date.now()),
        showStatus: (OO, DO) => {
          IO.show(OO, DO)
        },
        isPending: OO => IO.isPending(OO)
      }), [OO, DO, IO])
    }

    function uO() {
      const [OO, DO] = (0, TO.useState)(new Map);
      return {
        get: DO => OO.get(DO),
        hold: (0, TO.useCallback)(((OO, MO, TO) => {
          DO((DO => new Map(DO).set(OO, MO))), TO.then((() => {
            DO((DO => {
              const MO = new Map(DO);
              return MO.delete(OO), MO
            }))
          }))
        }), [])
      }
    }
  },
  44632: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(63);

    function SO(OO) {
      let {
        pages: DO,
        bodyRef: MO,
        innerRef: SO,
        tabsRef: HO,
        mountedCount: IO,
        lastMounted: uO,
        placeFocused: kO
      } = OO;
      const aO = (0, TO.useRef)(new Map),
        [QO, LO] = (0, TO.useState)(null),
        gO = (0, TO.useRef)(QO),
        zO = (0, TO.useRef)(0),
        [EO, PO] = (0, TO.useState)(DO[0]),
        xO = null !== QO && void 0 !== QO ? QO : DO.includes(EO) ? EO : DO[0],
        XO = (0, TO.useRef)(kO);
      XO.current = kO;
      const pO = OO => {
          gO.current = OO, LO(OO)
        },
        wO = OO => {
          var DO;
          const TO = MO.current,
            SO = aO.current.get(OO);
          void 0 !== SO && (!0 !== (null === (DO = XO.current) || void 0 === DO ? void 0 : DO.call(XO, SO)) && (null === SO.previousElementSibling ? TO.scrollTop = 0 : SO.scrollIntoView({
            block: "start"
          })), zO.current = TO.scrollTop)
        },
        CO = () => {
          null !== gO.current && wO(gO.current)
        },
        ZO = () => {
          const OO = MO.current,
            TO = OO.getBoundingClientRect().top,
            SO = DO.map((OO => {
              var DO, MO;
              return (null !== (DO = null === (MO = aO.current.get(OO)) || void 0 === MO ? void 0 : MO.getBoundingClientRect().top) && void 0 !== DO ? DO : 1 / 0) - TO
            })),
            HO = null === uO && OO.scrollTop + OO.clientHeight >= OO.scrollHeight - 1;
          PO(DO[function(OO, DO) {
            if (DO) return OO.length - 1;
            const MO = OO.findLastIndex((OO => OO <= 1));
            return Math.max(0, MO)
          }(SO, HO)])
        },
        KO = () => {
          null !== gO.current && (pO(null), ZO())
        };
      (0, TO.useLayoutEffect)((() => {
        null === gO.current || DO.includes(gO.current) || KO()
      })), (0, TO.useLayoutEffect)((() => {
        const OO = gO.current;
        null !== OO && (null === uO || DO.indexOf(uO) < DO.indexOf(OO)) && wO(OO)
      }), [IO]), (0, TO.useEffect)((() => {
        const OO = new ResizeObserver(CO);
        return OO.observe(MO.current), OO.observe(SO.current), () => {
          OO.disconnect()
        }
      }), []);
      const UO = (0, TO.useRef)(new Map);
      return {
        lit: xO,
        held: QO,
        jumpTo: OO => {
          pO(OO), wO(OO)
        },
        placeHeld: CO,
        sectionRef: OO => {
          let DO = UO.current.get(OO);
          return void 0 === DO && (DO = DO => {
            DO ? aO.current.set(OO, DO) : aO.current.delete(OO)
          }, UO.current.set(OO, DO)), DO
        },
        scrollerProps: {
          onScroll: () => {
            null === gO.current ? ZO() : Math.abs(MO.current.scrollTop - zO.current) > 1 && KO()
          },
          onClick: OO => {
            var DO;
            null !== (DO = HO.current) && void 0 !== DO && DO.contains(OO.target) || KO()
          },
          onFocus: OO => {
            var DO;
            const MO = null === gO.current ? null : aO.current.get(gO.current);
            !MO || MO.contains(OO.target) || null !== (DO = HO.current) && void 0 !== DO && DO.contains(OO.target) || KO()
          }
        }
      }
    }
  },
  42173: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => LO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(2236),
      uO = MO(1940),
      kO = MO(1951),
      aO = MO(1844),
      QO = MO(1386);

    function LO(OO) {
      let {
        label: DO,
        icon: MO,
        placeholder: SO,
        onSubmit: LO
      } = OO;
      const gO = (0, TO.useRef)(null),
        [zO, EO] = (0, TO.useState)(""),
        [PO, xO] = (0, TO.useState)("Enter"),
        [XO, pO] = (0, TO.useState)(null);
      (0, TO.useEffect)((() => {
        if ("Success" !== PO && "Error" !== PO) return;
        const OO = setTimeout((() => {
          "Success" === PO && gO.current && (gO.current.value = "", EO("")), xO("Enter")
        }), "Success" === PO ? 1e3 : 4e3);
        return () => {
          clearTimeout(OO)
        }
      }), [PO]);
      const wO = () => {
        const OO = zO.trim();
        "" !== OO && "Enter" === PO && (xO("Loading"), LO(OO).then((OO => {
          gO.current && ("error" in OO ? null === OO.error ? xO("Enter") : (pO(OO.error), xO("Error")) : xO("Success"))
        })))
      };
      return (0, QO.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: OO => {
          OO.target === gO.current && "Escape" !== OO.key && OO.stopPropagation()
        },
        children: [(0, QO.jsxs)("div", {
          className: HO()("AddFriendBodyOverlay", `AddFriendBodyOverlay${PO}`),
          children: ["Loading" === PO && (0, QO.jsx)(kO.c, {}), "Success" === PO && (0, QO.jsx)(aO.b, {
            name: "check"
          }), "Error" === PO && XO]
        }), (0, QO.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, QO.jsx)(IO.b, {
            className: "PlayerSearchInput",
            domRef: gO,
            maxLength: 32,
            placeholderText: SO,
            ariaLabel: SO,
            stopPropagation: !1,
            onValueChange: OO => {
              EO(OO)
            },
            onEnter: wO
          }), (0, QO.jsxs)(uO.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== PO || "" === zO.trim(),
            onClick: wO,
            children: [(0, QO.jsx)(aO.b, {
              name: MO
            }), " ", DO]
          })]
        })]
      })
    }
  },
  42152: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1489),
      uO = MO(1844),
      kO = MO(1386);
    const aO = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      QO = ["unlisted", "public", "whitelist", "private"];

    function LO(OO) {
      let {
        visibility: DO,
        onPick: MO
      } = OO;
      const {
        t: SO
      } = (0, IO.E)(), LO = (0, TO.useRef)([]);
      return (0, kO.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": SO("worldSocial:whoCanJoin"),
        children: QO.map(((OO, TO) => {
          const IO = OO === DO;
          return (0, kO.jsxs)("button", {
            ref: OO => {
              LO.current[TO] = OO
            },
            type: "button",
            className: HO()("WorldSocialTile", {
              WorldSocialTileSelected: IO
            }),
            "aria-pressed": IO,
            tabIndex: IO ? 0 : -1,
            onKeyDown: OO => {
              ((OO, DO) => {
                const MO = "ArrowRight" === OO.key || "ArrowDown" === OO.key ? 1 : "ArrowLeft" === OO.key || "ArrowUp" === OO.key ? -1 : 0;
                var TO;
                0 !== MO && (OO.preventDefault(), null === (TO = LO.current[(DO + MO + QO.length) % QO.length]) || void 0 === TO || TO.focus())
              })(OO, TO)
            },
            onClick: () => {
              MO(OO)
            },
            children: [(0, kO.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, kO.jsx)(uO.b, {
                name: aO[OO]
              })
            }), (0, kO.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, kO.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: SO(`worldSocial:${OO}`)
              }), (0, kO.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: SO(`worldSocial:${OO}Description`)
              })]
            })]
          }, OO)
        }))
      })
    }
  },
  42169: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO
    });
    var TO = MO(1489),
      SO = MO(5299),
      HO = MO(6797),
      IO = MO(1386);

    function uO(OO) {
      let {
        fL: DO,
        children: MO,
        ...uO
      } = OO;
      const {
        t: kO
      } = (0, TO.E)();
      return (0, IO.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          DO.onChange(!DO.on)
        },
        children: (0, IO.jsx)(SO.i, {
          ...uO,
          opensProfileCard: !1,
          children: (0, IO.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: OO => {
              OO.stopPropagation()
            },
            children: [MO, (0, IO.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, IO.jsx)(HO.c, {
                checked: DO.on,
                disabled: !1,
                ariaLabel: kO("worldSocial:letJoin", {
                  playerName: uO.playerSocialPreview.name
                }),
                onChange: OO => {
                  DO.onChange(OO.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42147: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => xO
    });
    var TO = MO(63),
      SO = MO(1489),
      HO = MO(2160),
      IO = MO(96),
      uO = MO(13),
      kO = MO(1960),
      aO = MO(5342),
      QO = MO(6701),
      LO = MO(38822),
      gO = MO(1940),
      zO = MO(1844),
      EO = MO(1564),
      PO = MO(1386);

    function xO(OO) {
      let {
        worldCode: DO,
        message: MO,
        discordInvite: xO
      } = OO;
      const {
        t: XO
      } = (0, SO.E)(), {
        isTouchScreen: pO
      } = (0, uO.n)(["isTouchScreen"]), wO = IO.featureFlags.canUseInviteLinks, CO = (0, LO.i)(wO && null === MO), [ZO, KO] = (0, aO.k)(), UO = (0, TO.useRef)(null);
      if (null !== MO) return (0, PO.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, PO.jsx)(zO.b, {
          name: "lock"
        }), (0, PO.jsx)("span", {
          children: MO
        })]
      });
      const sO = wO ? CO : DO,
        AO = pO && wO && (0, aO.e)();
      return (0, PO.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!wO && (0, PO.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: XO("worldSocial:worldCode")
        }), (0, PO.jsx)(EO.b, {
          as: "input",
          level: 2,
          surface: "input",
          ref: UO,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== sO && void 0 !== sO ? sO : "",
          "aria-label": XO(wO ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: OO => {
            OO.currentTarget.select()
          }
        }), (0, PO.jsxs)(gO.f, {
          className: "WorldSocialCopy",
          disabled: null === sO,
          onClick: () => {
            null !== sO && (0, aO.i)(sO, {
              useShareSheet: AO,
              onOutcome: OO => {
                if ((0, kO.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== OO || wO ? OO : "code"
                  }), "copied" === OO) KO();
                else if ("failed" === OO) {
                  var DO;
                  null === (DO = UO.current) || void 0 === DO || DO.focus(), HO.g.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, PO.jsx)(zO.b, {
            name: ZO ? "check" : AO ? "up-from-bracket" : "copy"
          }), " ", XO(ZO ? "general:copied" : AO ? "worldSocial:share" : "general:copy")]
        }), xO && (0, PO.jsxs)(gO.f, {
          className: "WorldSocialCopy",
          onClick: QO.openDiscordInvite,
          children: [(0, PO.jsx)(zO.b, {
            name: "user-plus"
          }), " ", XO("general:invite")]
        })]
      })
    }
  },
  42160: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => zO,
      f: () => gO,
      i: () => LO
    });
    var TO = MO(654),
      SO = MO(1489),
      HO = MO(2153),
      IO = MO(5299),
      uO = MO(4848),
      kO = MO(1940),
      aO = MO(42169),
      QO = MO(1386);

    function LO(OO, DO) {
      var MO;
      return {
        isError: !1,
        name: OO,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== DO && void 0 !== DO ? DO : {},
        nameColour: null !== (MO = null === DO || void 0 === DO ? void 0 : DO.nameColour) && void 0 !== MO ? MO : TO.c,
        location: {
          status: "offline"
        }
      }
    }

    function gO(OO) {
      let {
        player: DO,
        isFriend: MO = !1,
        status: TO,
        showLocation: kO = void 0 === TO,
        fL: LO,
        onSendFriendRequest: gO,
        actions: zO,
        zIndex: EO
      } = OO;
      const {
        t: PO
      } = (0, SO.E)();
      let xO = TO;
      null !== LO && void 0 !== LO && LO.on && (xO = (0, QO.jsxs)(QO.Fragment, {
        children: [null !== TO && void 0 !== TO ? TO : (0, QO.jsx)(uO.d, {
          socialPreview: DO
        }), (0, QO.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", PO("worldSocial:canJoin")]
        })]
      }));
      const XO = {
        playerSocialPreview: DO,
        isFriend: MO,
        hideFriendBadge: !0,
        onFriendRemoved: MO ? OO => {
          HO.b.removeFriendFromState(OO)
        } : void 0,
        status: xO,
        showLocation: kO,
        onSendFriendRequest: gO,
        zIndex: EO
      };
      return LO ? (0, QO.jsx)(aO.e, {
        ...XO,
        fL: LO,
        children: zO
      }) : (0, QO.jsx)(IO.i, {
        ...XO,
        opensProfileCard: !1,
        children: zO || void 0
      })
    }

    function zO(OO) {
      let {
        row: DO,
        fL: MO,
        canInvite: TO,
        invited: HO,
        onInvite: IO,
        zIndex: uO
      } = OO;
      const {
        t: aO
      } = (0, SO.E)(), LO = "online" === DO.place ? kO.f : kO.i;
      return (0, QO.jsx)(gO, {
        player: DO.friend,
        isFriend: !0,
        status: "here" === DO.place ? aO("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        fL: MO,
        zIndex: uO,
        actions: TO && (0, QO.jsx)(LO, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: HO,
          onClick: IO,
          ariaLabel: `${aO("worldSocial:invite")} ${DO.friend.name}`,
          children: aO(HO ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42133: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      g: () => IO,
      k: () => aO
    });
    var TO = MO(63),
      SO = MO(3053),
      HO = MO(2160);

    function IO(OO) {
      const DO = {
        lobbyName: OO,
        answer: null,
        response: SO.e.getSocialSettings(OO)
      };
      return DO.response.then((OO => {
        DO.answer = OO
      })), DO
    }
    const uO = new Map;

    function kO(OO) {
      uO.set(OO.lobbyName, OO)
    }

    function aO(OO) {
      const [DO] = (0, TO.useState)((() => function(OO) {
        var DO;
        const MO = null !== (DO = uO.get(OO)) && void 0 !== DO ? DO : null;
        return null !== MO && void 0 !== MO && MO.answer && "error" in MO.answer ? null : MO
      }(OO))), [MO, IO] = (0, TO.useState)((() => null !== DO && void 0 !== DO && DO.answer && "settings" in DO.answer ? DO.answer.settings : null)), [kO, aO] = (0, TO.useState)(!0), [QO, LO] = (0, TO.useState)(null !== MO), gO = (0, TO.useRef)(MO);
      gO.current = MO;
      const zO = (0, TO.useRef)(0),
        EO = (0, TO.useRef)(0),
        PO = (0, TO.useRef)(!1),
        xO = (0, TO.useRef)(!0),
        XO = (0, TO.useCallback)((async DO => {
          const MO = ++zO.current,
            TO = await (null !== DO && void 0 !== DO ? DO : SO.e.getSocialSettings(OO));
          xO.current && MO === zO.current && (LO(!0), aO(!1), "error" in TO || IO(TO.settings))
        }), [OO]),
        pO = (0, TO.useCallback)((() => {
          aO(!0), XO()
        }), [XO]),
        wO = (0, TO.useCallback)((() => {
          EO.current > 0 ? PO.current = !0 : XO()
        }), [XO]);
      (0, TO.useEffect)((() => (xO.current = !0, uO.delete(OO), aO(!0), XO(null === DO || void 0 === DO ? void 0 : DO.response), () => {
        xO.current = !1
      })), [XO, OO, DO]);
      const CO = OO => {
        zO.current++, aO(!1), gO.current = OO, IO(OO)
      };
      return {
        settings: MO,
        loading: kO,
        answered: QO,
        retry: pO,
        refresh: wO,
        change: async function(DO, MO) {
          let {
            quiet: TO = !1,
            onAnswer: IO
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const uO = gO.current;
          if (null === uO) return !1;
          CO(MO(uO)), EO.current > 0 && (PO.current = !0), EO.current++;
          const kO = await SO.e.setSocialSettings(OO, DO);
          EO.current--;
          const aO = !("error" in kO);
          if (!xO.current) return aO;
          if (null === IO || void 0 === IO || IO(kO), TO);
          else if ("error" in kO) HO.g.showMessage({
            translationKey: kO.error
          });
          else
            for (const OO of kO.notFound) HO.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: OO
              }
            });
          if (EO.current > 0) return aO;
          const QO = PO.current;
          return PO.current = !1, !QO && "settings" in kO ? CO(kO.settings) : (QO || CO(uO), XO()), aO
        }
      }
    }
  },
  42138: (OO, DO, MO) => {
    function TO(OO, DO) {
      const MO = DO.toLowerCase();
      for (const TO of OO)
        if (TO.toLowerCase() === MO) return !0;
      return !1
    }

    function SO(OO, DO, MO) {
      const SO = [],
        HO = [],
        IO = [];
      for (const uO of OO) !uO.isError && uO.name && ("inGame" === uO.location.status && uO.location.inLobbyName === DO || TO(MO, uO.name) ? HO.push({
        friend: uO,
        place: "here"
      }) : "offline" === uO.location.status ? IO.push({
        friend: uO,
        place: "offline"
      }) : SO.push({
        friend: uO,
        place: "online"
      }));
      return [...SO, ...HO, ...IO]
    }

    function HO(OO, DO, MO) {
      const SO = [],
        HO = OO.flatMap((OO => "here" === OO.place ? [OO.friend.name] : []));
      for (const IO of [...HO, ...DO]) TO(SO, IO) || TO(MO, IO) || SO.push(IO);
      return SO
    }

    function IO(OO, DO) {
      return null === OO || void 0 === OO || !OO.canManage || TO(OO.whitelist, DO) ? "none" : "whitelist" === OO.visibility ? "required" : "quiet"
    }

    function uO(OO) {
      if (null === OO) return !0;
      const {
        visibility: DO
      } = OO;
      return "public" === DO || "unlisted" === DO || "whitelist" === DO && OO.canManage
    }

    function kO(OO, DO, MO) {
      if (MO) {
        const MO = DO.filter((DO => !TO(OO.whitelist, DO)));
        return {
          ...OO,
          whitelist: [...OO.whitelist, ...MO]
        }
      }
      return {
        ...OO,
        whitelist: OO.whitelist.filter((OO => !TO(DO, OO)))
      }
    }

    function aO(OO, DO) {
      const MO = [];
      for (let TO = 0; TO < OO.length; TO += DO) MO.push(OO.slice(TO, TO + DO));
      return MO
    }
    MO.d(DO, {
      b: () => uO,
      f: () => HO,
      g: () => SO,
      h: () => TO,
      i: () => aO,
      m: () => IO,
      n: () => kO
    })
  },
  42424: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(63),
      SO = MO(4238);

    function HO() {
      const OO = (0, SO.i)("lobbyLeaderboardInfo");
      return (0, TO.useMemo)((() => function(OO) {
        if (null === OO) return null;
        const DO = Object.entries(OO),
          MO = DO.filter((OO => {
            let [, DO] = OO;
            return void 0 !== DO
          }));
        if (MO.length === DO.length) return OO;
        const TO = Object.fromEntries(MO),
          SO = Object.keys(OO).filter((OO => !Object.hasOwn(TO, OO)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${SO.join(", ")}`), TO
      }(OO)), [OO])
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);