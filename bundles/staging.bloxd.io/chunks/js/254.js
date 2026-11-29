export const id = 254;
export const ids = [254];
export const modules = {
  43085: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      LobbyManageView: () => TR
    });
    var fX = CX(58),
      aX = CX(1619),
      nX = CX(38477),
      AX = CX(3472),
      oX = CX(3477),
      iX = CX(3460),
      LX = CX(38091);

    function cX() {
      const [XX, RX] = (0, fX.useState)(new Map);
      return {
        get: RX => XX.get(RX),
        hold: (0, fX.useCallback)(((XX, CX, fX) => {
          RX((RX => new Map(RX).set(XX, CX))), fX.then((() => {
            RX((RX => {
              const CX = new Map(RX);
              return CX.delete(XX), CX
            }))
          }))
        }), [])
      }
    }
    var dX = CX(1189),
      hX = CX.n(dX),
      PX = CX(1275),
      GX = CX(1482),
      NX = CX(1479),
      eX = CX(3749),
      bX = CX(4226),
      QX = CX(4674);
    var TX = CX(2188),
      uX = CX(1590),
      jX = CX(38099),
      SX = CX(3747),
      zX = CX(3869),
      WX = CX(38239),
      ZX = CX(4354),
      JX = CX(395);

    function pX(XX, RX, CX) {
      return RX.map((RX => {
        if ("string" === typeof RX) return RX;
        const fX = "str" in RX ? RX.str : RX;
        return "string" === typeof fX ? fX : "entityName" in fX ? fX.entityName : "translationKey" in fX ? XX(fX.translationKey, (0, PX.q)(fX.params, CX)) : ""
      })).join("")
    }

    function BX(XX, RX, CX, fX, aX) {
      return aX - fX < 6e4 ? XX(`${CX}JustNow`) : XX(CX, {
        time: (0, JX.qb)((0, PX.p)(RX, CX), fX, aX)
      })
    }
    var VX = CX(2113),
      MX = CX(1860),
      UX = CX(1373);

    function FX(XX) {
      let {
        status: RX
      } = XX;
      return (0, UX.jsx)("span", {
        className: hX()("LobbyManageStatus", {
          LobbyManageStatusRefused: !RX.ok
        }),
        children: (0, UX.jsx)(VX.e, {
          text: RX.text
        })
      })
    }

    function xX(XX) {
      let {
        names: RX,
        cap: CX,
        filterFrom: aX,
        moreLabel: nX,
        reveal: AX = null,
        renderRow: oX
      } = XX;
      const {
        t: iX
      } = (0, PX.E)(), [LX, cX] = (0, fX.useState)(!1), [dX, hX] = (0, fX.useState)(""), NX = LX || null !== AX && RX.indexOf(AX) >= CX, bX = (NX || RX.length <= CX) && null !== aX && RX.length > aX, QX = dX.trim().toLowerCase();
      let TX = NX ? RX : RX.slice(0, CX);
      return bX && "" !== QX && (TX = TX.filter((XX => XX.toLowerCase().includes(QX)))), (0, UX.jsxs)(UX.Fragment, {
        children: [bX && (0, UX.jsx)(MX.c, {
          className: "LobbyManageFilter",
          placeholderText: iX("lobbyManage:findName"),
          ariaLabel: iX("lobbyManage:findName"),
          onValueChange: XX => {
            hX(XX)
          }
        }), TX.length > 0 && (0, UX.jsx)("div", {
          className: "PlayerRows",
          children: TX.map(((XX, RX) => oX(XX, TX.length - RX)))
        }), !NX && RX.length > CX && (0, UX.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, UX.jsx)(eX.c, {
            label: (0, UX.jsxs)(UX.Fragment, {
              children: [nX, " ", (0, UX.jsx)(GX.c, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              cX(!0)
            }
          })
        })]
      })
    }

    function yX(XX) {
      let {
        value: RX,
        placeholder: CX,
        ariaLabel: aX,
        maxLength: nX,
        wide: AX = !1,
        onSave: oX
      } = XX;
      const iX = (0, fX.useRef)(null),
        [LX, cX] = (0, fX.useState)(0),
        dX = (0, fX.useRef)(!0),
        PX = (0, fX.useRef)(null),
        GX = (0, fX.useRef)({
          value: RX,
          onSave: oX
        });
      GX.current = {
        value: RX,
        onSave: oX
      };
      const NX = () => {
        const XX = PX.current;
        PX.current = null, null !== XX && XX !== GX.current.value && GX.current.onSave(XX).then((() => {
          dX.current && cX((XX => XX + 1))
        }))
      };
      return (0, fX.useEffect)((() => {
        null === PX.current && iX.current && (iX.current.value = RX)
      }), [RX, LX]), (0, fX.useEffect)((() => () => {
        dX.current = !1, NX()
      }), []), (0, UX.jsx)("div", {
        className: hX()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: AX
        }),
        onBlur: NX,
        children: (0, UX.jsx)(MX.c, {
          domRef: iX,
          defaultValue: RX,
          placeholderText: CX,
          ariaLabel: aX,
          maxLength: nX,
          onValueChange: XX => {
            PX.current = XX
          },
          onEnter: NX
        })
      })
    }
    const kX = ["mod", "coOwner"],
      mX = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function vX(XX) {
      var RX, CX, nX;
      let {
        name: AX,
        place: oX,
        openedIn: iX,
        isYou: LX,
        manage: dX,
        hiddenNames: hX,
        zIndex: NX
      } = XX;
      const {
        t: eX,
        selectedLanguage: bX
      } = (0, PX.E)(), [QX, TX] = (0, fX.useState)(null), {
        state: JX
      } = dX, VX = `player:${AX}`, MX = (0, jX.j)(oX, null !== JX.gamemodes), xX = dX.statusOf(VX), yX = dX.isPending(VX), vX = cX(), KX = Date.now(), qX = XX => {
        var RX, CX;
        return null !== (RX = null === (CX = (XX => JX.roles.find((RX => RX.role === XX)))(XX)) || void 0 === CX ? void 0 : CX.label) && void 0 !== RX ? RX : XX
      }, lX = XX => {
        const RX = mX[XX];
        return void 0 === RX ? void 0 : eX(RX)
      }, YX = "here" === oX.section || "away" === oX.section ? oX.player : null, DX = null !== (RX = vX.get("role")) && void 0 !== RX ? RX : null === YX || void 0 === YX ? void 0 : YX.role, IX = "here" === oX.section ? oX.player.id : null, {
        playerSocialPreview: wX,
        isFriend: HX
      } = null === IX ? {
        playerSocialPreview: (0, WX.e)(AX, null),
        isFriend: !1
      } : (0, zX.f)(IX, AX), sX = function() {
        dX.send(...arguments)
      }, OX = (XX, RX) => {
        vX.hold("role", XX, dX.send({
          type: "setRole",
          name: AX,
          role: XX
        }, VX, RX))
      };
      let gX = null;
      if ("ban" === (null === QX || void 0 === QX ? void 0 : QX.kind)) gX = eX("lobbyManageEntry:banConfirm", {
        playerName: AX
      });
      else if ("role" === (null === QX || void 0 === QX ? void 0 : QX.kind)) {
        var EX;
        gX = `${eX("lobbyManage:roleConfirm",{playerName:AX,role:qX(QX.role)})} ${null!==(EX=lX(QX.role))&&void 0!==EX?EX:""}`
      } else if (xX) gX = (0, UX.jsx)(FX, {
        status: xX
      });
      else if (LX) gX = eX("lobbyManage:you");
      else if ("here" === oX.section) "none" === oX.player.role && KX - oX.player.at < 6e5 && (gX = BX(eX, bX.code, "lobbyManage:joinedAgo", oX.player.at, KX));
      else if ("away" === oX.section) {
        if (oX.player.at > 0) {
          const XX = "kicked" === oX.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          gX = BX(eX, bX.code, XX, oX.player.at, KX)
        }
      } else "banned" === oX.section ? null !== oX.bannedAt && (gX = BX(eX, bX.code, "lobbyManage:bannedAgo", oX.bannedAt, KX)) : "banned" === iX && (gX = eX("lobbyManageEntry:unbanned"));
      return (0, UX.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": AX,
        children: (0, UX.jsxs)(SX.g, {
          playerSocialPreview: wX,
          isFriend: HX,
          status: gX,
          opensProfileCard: !LX && (0, zX.g)(!0, AX, hX),
          zIndex: NX,
          children: [null !== QX && (0, UX.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === QX.kind && (0, UX.jsxs)(uX.I, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                TX(null), sX({
                  type: "ban",
                  name: AX
                }, VX)
              },
              children: [(0, UX.jsx)(GX.c, {
                name: "gavel"
              }), (0, UX.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: eX("lobbyManageEntry:ban")
              })]
            }), "role" === QX.kind && (0, UX.jsx)(uX.d, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: QX.role
              },
              onClick: () => {
                TX(null), OX(QX.role)
              },
              children: eX("lobbyManage:makeRole", {
                role: qX(QX.role)
              })
            }), (0, UX.jsx)(uX.h, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                TX(null)
              },
              children: eX("general:cancel")
            })]
          }), null === QX && (0, UX.jsxs)(UX.Fragment, {
            children: [(0, UX.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [MX.gamemode && null !== YX && (0, UX.jsx)(ZX.d, {
                options: (null !== (CX = JX.gamemodes) && void 0 !== CX ? CX : []).map((XX => ({
                  value: XX.value,
                  label: pX(eX, XX.label, hX)
                }))),
                value: null !== (nX = vX.get("gamemode")) && void 0 !== nX ? nX : YX.gamemode,
                disabled: yX,
                revealOnOpen: !0,
                onChange: XX => {
                  (0, aX.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: XX.value
                  }), vX.hold("gamemode", XX.value, dX.send({
                    type: "setGamemode",
                    name: AX,
                    gamemode: XX.value
                  }, VX))
                }
              }), MX.roles.length > 0 && null !== YX && (0, UX.jsx)(ZX.d, {
                options: [...JX.roles].reverse().filter((XX => MX.roles.includes(XX.role))).map((XX => ({
                  value: XX.role,
                  label: XX.label
                }))),
                value: "none" === DX ? void 0 : DX,
                placeholder: eX("lobbyManageEntry:giveRole"),
                disabled: yX,
                revealOnOpen: !0,
                onChange: XX => {
                  var RX;
                  (RX = XX.value) !== (null === YX || void 0 === YX ? void 0 : YX.role) && (kX.includes(RX) ? TX({
                    kind: "role",
                    role: RX
                  }) : ((0, aX.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: RX
                  }), OX(RX, lX(RX))))
                }
              }), null !== MX.fixedRole && (0, UX.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: qX(MX.fixedRole)
              })]
            }), (0, UX.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [MX.kick && (0, UX.jsxs)(uX.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${eX("lobbyManageEntry:kick")} ${AX}`,
                disabled: yX,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  sX({
                    type: "kick",
                    name: AX
                  }, VX)
                },
                children: [(0, UX.jsx)(GX.c, {
                  name: "person-falling-burst"
                }), (0, UX.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: eX("lobbyManageEntry:kick")
                })]
              }), MX.ban && (0, UX.jsxs)(uX.K, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${eX("lobbyManageEntry:ban")} ${AX}`,
                disabled: yX,
                padDestructive: !0,
                onClick: () => {
                  TX({
                    kind: "ban"
                  })
                },
                children: [(0, UX.jsx)(GX.c, {
                  name: "gavel"
                }), (0, UX.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: eX("lobbyManageEntry:ban")
                })]
              }), MX.unban && (0, UX.jsxs)(uX.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${eX("lobbyManageEntry:unban")} ${AX}`,
                disabled: yX,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  sX({
                    type: "unban",
                    name: AX
                  }, VX)
                },
                children: [(0, UX.jsx)(GX.c, {
                  name: "user-unlock"
                }), (0, UX.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: eX("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function KX(XX) {
      var RX, CX, aX, nX;
      let {
        manage: AX,
        focusRequest: oX,
        onFocused: iX
      } = XX;
      const {
        t: LX
      } = (0, PX.E)(), cX = (0, TX.h)("players"), dX = (0, TX.h)("hiddenPlayerNames"), hX = (0, fX.useRef)(null), {
        state: NX
      } = AX, bX = null === cX.localId ? null : null !== (RX = null === (CX = cX.byId[cX.localId]) || void 0 === CX ? void 0 : CX.name) && void 0 !== RX ? RX : null, [QX] = (0, fX.useState)((() => (0, jX.s)(NX, bX))), SX = (0, jX.p)(QX, NX, bX), [zX, WX] = (0, fX.useState)(!1), ZX = (0, jX.g)(NX, bX), JX = AX.statusOf("kickAll");
      (0, fX.useEffect)((() => {
        var XX, RX;
        if (null === oX) return;
        const CX = null === (XX = hX.current) || void 0 === XX ? void 0 : XX.querySelector(`[data-lobby-manage-row="${CSS.escape(oX.name)}"]`);
        null === CX || void 0 === CX || CX.scrollIntoView({
          block: "center"
        }), null === CX || void 0 === CX || null === (RX = CX.querySelector(".ProfilePreview")) || void 0 === RX || RX.focus({
          preventScroll: !0
        }), iX(oX.seq)
      }), [null === oX || void 0 === oX ? void 0 : oX.seq]);
      const pX = XX => (RX, CX) => (0, UX.jsx)(vX, {
        name: RX,
        place: (0, jX.c)(NX, RX),
        openedIn: XX,
        isYou: RX === bX,
        manage: AX,
        hiddenNames: dX,
        zIndex: CX
      }, RX);
      return (0, UX.jsxs)("div", {
        ref: hX,
        className: "LobbyManagePage",
        children: [SX.here.length > 0 && (0, UX.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, UX.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, UX.jsx)(eX.c, {
              label: LX("lobbyManage:here"),
              meta: NX.here.length
            }), ZX >= jX.q && !zX && (0, UX.jsxs)(uX.K, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: AX.isPending("kickAll"),
              onClick: () => {
                WX(!0)
              },
              children: [(0, UX.jsx)(GX.c, {
                name: "person-falling-burst"
              }), " ", LX("lobbyManage:kickAll")]
            })]
          }), zX && ZX >= jX.q && (0, UX.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, UX.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: LX("lobbyManage:kickAllConfirm", {
                count: ZX
              })
            }), (0, UX.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, UX.jsx)(uX.I, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  WX(!1), AX.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: LX("lobbyManage:kickAll")
              }), (0, UX.jsx)(uX.h, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  WX(!1)
                },
                children: LX("general:cancel")
              })]
            })]
          }), JX && (0, UX.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, UX.jsx)(FX, {
              status: JX
            })
          }), (0, UX.jsx)(xX, {
            names: SX.here,
            cap: SX.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: pX("here")
          })]
        }), SX.away.length > 0 && (0, UX.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, UX.jsx)(eX.c, {
            label: LX("lobbyManage:notHere"),
            meta: SX.away.length
          }), (0, UX.jsx)(xX, {
            names: SX.away,
            cap: 5,
            filterFrom: null,
            moreLabel: LX("lobbyManage:allCount", {
              count: SX.away.length
            }),
            reveal: null !== (aX = null === oX || void 0 === oX ? void 0 : oX.name) && void 0 !== aX ? aX : null,
            renderRow: pX("away")
          })]
        }), SX.banned.length > 0 && (0, UX.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, UX.jsx)(eX.c, {
            label: LX("lobbyManage:banned"),
            meta: SX.banned.length
          }), (0, UX.jsx)(xX, {
            names: SX.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: LX("lobbyManage:allCount", {
              count: SX.banned.length
            }),
            reveal: null !== (nX = null === oX || void 0 === oX ? void 0 : oX.name) && void 0 !== nX ? nX : null,
            renderRow: pX("banned")
          })]
        })]
      })
    }
    var qX = CX(5316),
      lX = CX(1812),
      YX = CX(38213),
      DX = CX(38232),
      IX = CX(38224),
      wX = CX(38215),
      HX = CX(38258),
      sX = CX(38247),
      OX = CX(38250);

    function gX(XX) {
      const RX = new Set;
      for (const CX of XX) RX.add(CX.toLowerCase());
      return RX
    }

    function EX(XX) {
      var RX, CX;
      let {
        state: aX,
        lobbyName: nX,
        listed: AX,
        isListed: oX,
        fW: iX,
        dJ: LX,
        statusOf: cX
      } = XX;
      const {
        t: dX,
        selectedLanguage: hX
      } = (0, PX.E)(), GX = (0, lX.k)(), NX = (0, TX.h)("players"), bX = null === NX.localId ? null : null !== (RX = null === (CX = NX.byId[NX.localId]) || void 0 === CX ? void 0 : CX.name) && void 0 !== RX ? RX : null, QX = (0, fX.useMemo)((() => (0, wX.h)(GX.friends, nX, aX.here.map((XX => XX.name)))), [GX.friends, nX, aX.here]), uX = new Map(QX.map((XX => [XX.friend.name.toLowerCase(), XX]))), jX = function(XX) {
        let {
          refused: RX,
          listed: CX,
          here: fX,
          friends: aX,
          excluded: nX
        } = XX;
        const AX = gX(nX),
          oX = XX => XX.filter((XX => {
            const RX = XX.toLowerCase();
            return !AX.has(RX) && (AX.add(RX), !0)
          }));
        return {
          added: [],
          refused: oX(RX),
          listed: oX(CX),
          suggested: oX([...fX, ...aX])
        }
      }({
        refused: aX.refused.map((XX => XX.name)),
        listed: AX,
        here: aX.here.map((XX => XX.name)),
        friends: QX.flatMap((XX => "here" === XX.place ? [] : [XX.friend.name])),
        excluded: [...null === bX ? [] : [bX], ...[...aX.here, ...aX.away].flatMap((XX => "none" === XX.role || (0, wX.i)(AX, XX.name) ? [] : [XX.name]))]
      }), [SX] = (0, fX.useState)(jX), [ZX, JX] = (0, fX.useState)([]), pX = function(XX, RX, CX) {
        const fX = gX(CX),
          aX = gX([...CX, ...XX.refused, ...XX.listed, ...XX.suggested]),
          nX = CX => [...XX[CX].filter((XX => !fX.has(XX.toLowerCase()))), ...RX[CX].filter((XX => {
            const RX = XX.toLowerCase();
            return !aX.has(RX) && (aX.add(RX), !0)
          }))];
        return {
          added: [...CX],
          refused: nX("refused"),
          listed: nX("listed"),
          suggested: nX("suggested")
        }
      }(SX, jX, ZX), VX = (XX, RX) => {
        var CX, fX;
        const nX = XX.toLowerCase(),
          AX = uX.get(nX),
          LX = aX.here.find((XX => XX.name.toLowerCase() === nX)),
          PX = aX.refused.find((XX => XX.name.toLowerCase() === nX)),
          GX = null !== (CX = null === cX || void 0 === cX ? void 0 : cX(XX)) && void 0 !== CX ? CX : null;
        let NX = null;
        GX ? NX = (0, UX.jsx)(FX, {
          status: GX
        }) : PX ? NX = BX(dX, hX.code, "lobbyManage:triedToJoinAgo", PX.at, Date.now()) : AX && LX ? NX = dX("lobbyManage:friendHere") : AX ? NX = "online" === AX.place ? dX("lobbyManage:friendOnline") : dX("lobbyManage:friend") : LX && (NX = dX("lobbyManage:hereStatus"));
        let eX = null !== (fX = null === AX || void 0 === AX ? void 0 : AX.friend) && void 0 !== fX ? fX : (0, WX.e)(XX, null);
        return !AX && null !== LX && void 0 !== LX && LX.id && (eX = (0, zX.f)(LX.id, LX.name).playerSocialPreview), (0, UX.jsx)(sX.d, {
          playerSocialPreview: eX,
          isFriend: void 0 !== AX,
          hideFriendBadge: !0,
          status: NX,
          zIndex: RX,
          Id: {
            on: oX(XX),
            onChange: RX => {
              iX(XX, RX)
            }
          }
        }, nX)
      }, MX = [...pX.added, ...pX.refused];
      return (0, UX.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, UX.jsx)(eX.c, {
          label: dX("worldSocial:whitelist"),
          meta: AX.length
        }), (0, UX.jsx)(OX.c, {
          label: dX("lobbyManage:add"),
          icon: "user-check",
          placeholder: dX("socialBar:enterPlayerName"),
          onSubmit: async XX => {
            const RX = await LX(XX);
            return RX.ok && JX((RX => [XX, ...RX])), RX
          }
        }), MX.length > 0 && (0, UX.jsx)("div", {
          className: "PlayerRows",
          children: MX.map(((XX, RX) => VX(XX, MX.length - RX)))
        }), (0, UX.jsx)(xX, {
          names: pX.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: dX("lobbyManage:allOnWhitelist", {
            count: pX.listed.length
          }),
          renderRow: VX
        }), (0, UX.jsx)(xX, {
          names: pX.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: dX("lobbyManage:allCount", {
            count: pX.suggested.length
          }),
          renderRow: VX
        })]
      })
    }

    function tX(XX) {
      let {
        manage: RX,
        listing: CX
      } = XX;
      const {
        t: fX
      } = (0, PX.E)(), nX = (XX, CX) => ((0, aX.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: XX
      }), RX.send({
        type: "setListing",
        field: XX,
        value: CX
      }, `listing:${XX}`)), AX = XX => {
        const CX = RX.statusOf(`listing:${XX}`);
        return CX && !CX.ok && (0, UX.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, UX.jsx)(FX, {
            status: CX
          })
        })
      };
      return (0, UX.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, UX.jsx)(eX.c, {
          label: fX("lobbyManage:inWorldsList")
        }), (0, UX.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, UX.jsx)("div", {
            className: "SliderText",
            children: fX("lobbyManage:description")
          }), (0, UX.jsx)(yX, {
            value: CX.description,
            ariaLabel: fX("lobbyManage:description"),
            wide: !0,
            onSave: XX => nX("description", XX)
          })]
        }), AX("description"), (0, UX.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, UX.jsx)("div", {
            className: "SliderText",
            children: fX("lobbyManage:emojis")
          }), (0, UX.jsx)(yX, {
            value: CX.emojis,
            ariaLabel: fX("lobbyManage:emojis"),
            onSave: XX => nX("emojis", XX)
          })]
        }), AX("emojis"), (0, UX.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, UX.jsx)("div", {
            className: "SliderText",
            children: fX("lobbyManage:colour")
          }), (0, UX.jsx)(rX, {
            value: CX.colour,
            ariaLabel: fX("lobbyManage:colour"),
            onSave: XX => {
              nX("colour", XX)
            }
          })]
        }), AX("colour")]
      })
    }

    function rX(XX) {
      let {
        value: RX,
        ariaLabel: CX,
        onSave: aX
      } = XX;
      const nX = (0, fX.useRef)(null),
        AX = (0, fX.useRef)({
          value: RX,
          onSave: aX
        });
      AX.current = {
        value: RX,
        onSave: aX
      };
      const oX = (0, fX.useRef)(null),
        iX = (0, fX.useRef)(!1),
        LX = XX => {
          iX.current && XX.value !== AX.current.value && XX.value !== oX.current && (oX.current = XX.value, AX.current.onSave(XX.value))
        };
      return (0, fX.useEffect)((() => {
        nX.current && document.activeElement !== nX.current && (nX.current.value = RX)
      }), [RX]), (0, fX.useEffect)((() => {
        const XX = nX.current,
          RX = () => {
            LX(XX)
          };
        return XX.addEventListener("change", RX), () => {
          XX.removeEventListener("change", RX), LX(XX)
        }
      }), []), (0, UX.jsx)("input", {
        ref: nX,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: RX,
        "aria-label": CX,
        onInput: () => {
          iX.current = !0
        },
        onBlur: XX => {
          LX(XX.currentTarget)
        }
      })
    }

    function XR(XX) {
      let {
        manage: RX
      } = XX;
      const {
        lobbyName: CX,
        shownLobbyName: fX
      } = (0, TX.h)("connectedGame");
      return RX.state.you.canSetVisibility && null !== CX ? (0, UX.jsx)(CR, {
        manage: RX,
        lobbyName: CX,
        worldCode: null !== fX && void 0 !== fX ? fX : CX
      }, CX) : (0, UX.jsx)(fR, {
        manage: RX,
        lobbyName: null !== CX && void 0 !== CX ? CX : ""
      })
    }

    function RR(XX) {
      return XX.map((XX => XX.toLowerCase())).sort().join(",")
    }

    function CR(XX) {
      var RX;
      let {
        manage: CX,
        lobbyName: nX,
        worldCode: AX
      } = XX;
      const {
        t: oX
      } = (0, PX.E)(), {
        settings: iX,
        loading: LX,
        change: cX,
        retry: dX,
        refresh: hX
      } = (0, YX.h)(nX), GX = (0, lX.k)(), {
        state: bX
      } = CX, QX = (0, fX.useRef)(iX);
      QX.current = iX;
      const TX = RR(null !== (RX = bX.whitelist) && void 0 !== RX ? RX : []),
        jX = null !== bX.whitelist;
      (0, fX.useEffect)((() => {
        const XX = QX.current;
        null !== XX && (XX.visibility !== bX.visibility || jX && RR(XX.whitelist) !== TX) && hX()
      }), [bX.visibility, TX, jX, hX]);
      const SX = async (XX, RX) => {
        let CX = null;
        return await cX(XX, RX, {
          quiet: !0,
          onAnswer: XX => {
            CX = XX
          }
        }), CX
      }, zX = (XX, RX) => {
        null !== RX && "error" in RX && CX.showStatus(XX, {
          ok: !1,
          text: [oX(RX.error)]
        })
      }, WX = async XX => {
        if (null === iX || XX === iX.visibility) return;
        (0, aX.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: XX
        });
        const RX = "whitelist" === XX ? (0, wX.e)((0, wX.h)(GX.friends, nX, bX.here.map((XX => XX.name))), (0, HX.c)(nX), iX.whitelist) : [],
          CX = await SX({
            setVisibility: XX
          }, (RX => ({
            ...RX,
            visibility: XX
          })));
        zX("mode", CX), null === CX || "error" in CX || await (async XX => {
          for (const RX of (0, wX.k)(XX, qX.z))
            if (!await cX({
                whitelistAdd: RX
              }, (XX => (0, wX.r)(XX, RX, !0)))) return !1;
          return !0
        })(RX)
      }, ZX = (0, fX.useMemo)((() => {
        var XX;
        if (null === iX) return [];
        const RX = null !== (XX = bX.whitelist) && void 0 !== XX ? XX : [];
        return [...RX.filter((XX => (0, wX.i)(iX.whitelist, XX))), ...iX.whitelist.filter((XX => !(0, wX.i)(RX, XX)))]
      }), [iX, bX.whitelist]), JX = CX.statusOf("mode");
      return (0, UX.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, UX.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, UX.jsx)(eX.c, {
            label: oX("worldSocial:whoCanJoin")
          }), null === iX && LX && (0, UX.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, UX.jsx)(NX.c, {})
          }), null === iX && !LX && (0, UX.jsx)(uX.h, {
            className: "SmallTextLight",
            onClick: dX,
            children: oX("worldSocial:loadFailed")
          }), null !== iX && (0, UX.jsx)(DX.d, {
            visibility: iX.visibility,
            onPick: XX => {
              WX(XX)
            }
          }), JX && (0, UX.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, UX.jsx)(FX, {
              status: JX
            })
          }), null !== iX && "private" !== iX.visibility && (0, UX.jsx)(IX.c, {
            worldCode: AX,
            message: null
          })]
        }), "whitelist" === (null === iX || void 0 === iX ? void 0 : iX.visibility) && (0, UX.jsx)(EX, {
          state: bX,
          lobbyName: nX,
          listed: ZX,
          isListed: XX => (0, wX.i)(iX.whitelist, XX),
          fW: (XX, RX) => {
            (0, aX.reportAnalyticsClick)(RX ? {
              id: "lobby_manage.whitelist_add",
              value: "Id"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), SX(RX ? {
              whitelistAdd: [XX]
            } : {
              whitelistRemove: XX
            }, (CX => (0, wX.r)(CX, [XX], RX))).then((RX => {
              zX(`whitelist:${XX.toLowerCase()}`, RX)
            }))
          },
          dJ: async XX => {
            (0, aX.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const RX = await SX({
              whitelistAdd: [XX]
            }, (RX => (0, wX.r)(RX, [XX], !0)));
            return null === RX ? {
              ok: !1,
              error: oX("worldSocial:changeFailed")
            } : "error" in RX ? {
              ok: !1,
              error: oX(RX.error)
            } : (0, wX.i)(RX.notFound, XX) ? {
              ok: !1,
              error: oX("lobbyManage:noPlayerCalled", {
                playerName: XX
              })
            } : {
              ok: !0
            }
          },
          statusOf: XX => CX.statusOf(`whitelist:${XX.toLowerCase()}`)
        }), "public" === (null === iX || void 0 === iX ? void 0 : iX.visibility) && null !== bX.listing && (0, UX.jsx)(tX, {
          manage: CX,
          listing: bX.listing
        })]
      })
    }

    function fR(XX) {
      var RX;
      let {
        manage: CX,
        lobbyName: fX
      } = XX;
      const {
        t: nX
      } = (0, PX.E)(), {
        state: AX
      } = CX, oX = cX(), iX = null !== (RX = AX.whitelist) && void 0 !== RX ? RX : [];
      return (0, UX.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, UX.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, UX.jsx)(eX.c, {
            label: nX("worldSocial:whoCanJoin")
          }), (0, UX.jsx)("div", {
            className: "LobbyManageModeText",
            children: nX(`worldSocial:${AX.visibility}`)
          })]
        }), "whitelist" === AX.visibility && AX.you.canEditWhitelist && (0, UX.jsx)(EX, {
          state: AX,
          lobbyName: fX,
          listed: iX,
          isListed: XX => {
            var RX;
            return null !== (RX = oX.get(XX.toLowerCase())) && void 0 !== RX ? RX : (0, wX.i)(iX, XX)
          },
          fW: (XX, RX) => {
            (0, aX.reportAnalyticsClick)(RX ? {
              id: "lobby_manage.whitelist_add",
              value: "Id"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const fX = XX.toLowerCase();
            oX.hold(fX, RX, CX.send(RX ? {
              type: "whitelistAdd",
              names: [XX]
            } : {
              type: "whitelistRemove",
              name: XX
            }, `whitelist:${fX}`))
          },
          dJ: async XX => {
            (0, aX.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const RX = await CX.send({
              type: "whitelistAdd",
              names: [XX]
            }, "whitelist-field");
            return RX.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, UX.jsx)(VX.e, {
                text: RX.message
              })
            }
          },
          statusOf: XX => CX.statusOf(`whitelist:${XX.toLowerCase()}`)
        }), "public" === AX.visibility && null !== AX.listing && (0, UX.jsx)(tX, {
          manage: CX,
          listing: AX.listing
        })]
      })
    }
    var aR = CX(5869),
      nR = CX(1517);
    const AR = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const oR = (0, fX.memo)((function(XX) {
      var RX;
      let {
        rule: CX,
        value: fX,
        status: aX,
        pending: nX,
        hiddenNames: AX,
        XV: oX,
        onAction: iX
      } = XX;
      const {
        t: LX
      } = (0, PX.E)(), cX = XX => oX(CX, XX), dX = (XX, RX) => {
        iX(CX, XX, RX)
      }, hX = pX(LX, CX.label, AX), GX = CX.info ? pX(LX, CX.info, AX) : void 0, NX = CX.placeholder ? pX(LX, CX.placeholder, AX) : void 0, eX = (null !== (RX = CX.options) && void 0 !== RX ? RX : []).map((XX => ({
        value: XX.value,
        label: pX(LX, XX.label, AX)
      }))), bX = Math.max(0, ...eX.map((XX => function(XX) {
        let RX = 0;
        for (const CX of XX) RX += AR.test(CX) ? 2 : 1;
        return RX
      }(XX.label)))), QX = aX && (0, UX.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, UX.jsx)(FX, {
          status: aX
        })
      }), TX = (0, UX.jsxs)("div", {
        className: "SliderText",
        children: [hX, void 0 !== GX && (0, UX.jsx)(nR.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: GX
        })]
      });
      return "toggle" === CX.kind ? (0, UX.jsxs)(UX.Fragment, {
        children: [(0, UX.jsx)(aR.e, {
          label: hX,
          checked: !0 === fX,
          circleInfoText: GX,
          disabled: nX,
          onClick: cX
        }), QX]
      }) : "choice" === CX.kind && eX.length <= 3 ? (0, UX.jsxs)(UX.Fragment, {
        children: [(0, UX.jsx)(aR.i, {
          label: hX,
          options: eX,
          value: String(fX),
          circleInfoText: GX,
          onChange: cX
        }), QX]
      }) : (0, UX.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [TX, "choice" === CX.kind && (0, UX.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": bX
          },
          children: (0, UX.jsx)(ZX.d, {
            options: eX,
            value: String(fX),
            disabled: nX,
            revealOnOpen: !0,
            onChange: XX => {
              cX(XX.value)
            }
          })
        }), ("number" === CX.kind || "text" === CX.kind) && (0, UX.jsx)(yX, {
          value: null === fX ? "" : String(fX),
          placeholder: NX,
          ariaLabel: hX,
          onSave: XX => {
            const RX = XX.trim(),
              fX = Number(RX);
            return cX("number" === CX.kind && "" !== RX && Number.isFinite(fX) ? fX : RX)
          }
        }), "action" === CX.kind && (0, UX.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [eX.length > 3 && (0, UX.jsx)(ZX.d, {
            options: eX,
            value: {
              value: "",
              label: null !== NX && void 0 !== NX ? NX : hX
            },
            disabled: nX,
            revealOnOpen: !0,
            onChange: XX => {
              dX(XX.value)
            }
          }), eX.length > 0 && eX.length <= 3 && eX.map((XX => (0, UX.jsx)(uX.h, {
            className: "SmallTextLight",
            disabled: nX,
            onClick: () => {
              dX(XX.value)
            },
            children: XX.label
          }, XX.value))), 0 === eX.length && (0, UX.jsx)(uX.h, {
            className: "SmallTextLight",
            disabled: nX,
            onClick: () => {
              dX()
            },
            children: null !== NX && void 0 !== NX ? NX : hX
          })]
        }), "names" === CX.kind && (0, UX.jsx)(iR, {
          names: Array.isArray(fX) ? fX : [],
          pending: nX,
          onAction: dX
        }), QX]
      })
    }));

    function iR(XX) {
      let {
        names: RX,
        pending: CX,
        onAction: aX
      } = XX;
      const {
        t: nX
      } = (0, PX.E)(), AX = (0, fX.useRef)(null), [oX, iX] = (0, fX.useState)(""), LX = () => {
        const XX = oX.trim();
        "" !== XX && (aX(XX, "add"), AX.current && (AX.current.value = ""), iX(""))
      };
      return (0, UX.jsxs)("div", {
        className: "LobbyManageNames",
        children: [RX.map((XX => (0, UX.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, UX.jsx)("span", {
            className: "LobbyManageNameText",
            children: XX
          }), (0, UX.jsx)(uX.h, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: nX("lobbyManage:removeName", {
              name: XX
            }),
            disabled: CX,
            onClick: () => {
              aX(XX, "remove")
            },
            children: (0, UX.jsx)(GX.c, {
              name: "xmark"
            })
          })]
        }, XX))), (0, UX.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, UX.jsx)(MX.c, {
            domRef: AX,
            placeholderText: nX("lobbyManage:namePlaceholder"),
            ariaLabel: nX("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: XX => {
              iX(XX)
            },
            onEnter: LX
          }), (0, UX.jsx)(uX.h, {
            className: "SmallTextLight",
            disabled: CX || "" === oX.trim(),
            onClick: LX,
            children: nX("lobbyManage:addHere")
          })]
        })]
      })
    }
    const LR = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function cR(XX, RX) {
      return LR.map((CX => {
        let {
          group: fX,
          title: aX
        } = CX;
        const nX = XX.filter((XX => XX.group === fX && void 0 === XX.parent)).map((CX => {
          const fX = !0 === RX(CX) ? XX.filter((XX => XX.parent === CX.key)) : [];
          return {
            rule: CX,
            children: fX
          }
        }));
        return {
          group: fX,
          title: aX,
          items: nX
        }
      }))
    }

    function dR(XX) {
      return XX.flatMap((XX => {
        let {
          items: RX
        } = XX;
        return RX.flatMap((XX => {
          let {
            rule: RX,
            children: CX
          } = XX;
          return [RX, ...CX]
        }))
      }))
    }

    function hR(XX) {
      let {
        manage: RX,
        rowsShown: CX
      } = XX;
      const {
        t: nX
      } = (0, PX.E)(), AX = (0, TX.h)("hiddenPlayerNames"), {
        rules: oX
      } = RX.state, iX = cX(), LX = XX => {
        const RX = iX.get(XX.key);
        return void 0 === RX ? XX.value : RX
      }, dX = cR(oX, LX), [hX] = (0, fX.useState)((() => dR(dX).map((XX => XX.key)))), GX = CX === 1 / 0 ? null : new Set(hX.slice(0, CX)), NX = XX => null === GX || GX.has(XX.key), {
        hold: bX
      } = iX, QX = (0, fX.useCallback)(((XX, CX) => {
        (0, aX.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: XX.key
        });
        const fX = RX.send({
          type: "setRule",
          key: XX.key,
          value: CX
        }, `rule:${XX.key}`);
        return bX(XX.key, CX, fX), fX
      }), [RX, bX]), uX = (0, fX.useCallback)(((XX, CX, fX) => {
        (0, aX.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: XX.key
        }), RX.send({
          type: "ruleAction",
          key: XX.key,
          ...void 0 === CX ? {} : {
            arg: CX
          },
          ...void 0 === fX ? {} : {
            op: fX
          }
        }, `rule:${XX.key}`, void 0 === fX ? nX("lobbyManage:setJustNow") : void 0)
      }), [RX, nX]), jX = XX => {
        const CX = `rule:${XX.key}`;
        return (0, UX.jsx)(oR, {
          rule: XX,
          value: LX(XX),
          status: RX.statusOf(CX),
          pending: RX.isPending(CX),
          hiddenNames: AX,
          XV: QX,
          onAction: uX
        }, XX.key)
      };
      return (0, UX.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: dX.map((XX => {
          let {
            group: RX,
            title: CX,
            items: aX
          } = XX;
          const AX = aX.filter((XX => {
            let {
              rule: RX
            } = XX;
            return NX(RX)
          }));
          return 0 === AX.length ? null : (0, UX.jsxs)(fX.Fragment, {
            children: [(0, UX.jsx)(eX.c, {
              label: nX(CX)
            }), AX.map((XX => {
              let {
                rule: RX,
                children: CX
              } = XX;
              return 0 === CX.length ? jX(RX) : (0, UX.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [jX(RX), CX.filter(NX).map(jX)]
              }, RX.key)
            }))]
          }, RX)
        }))
      })
    }
    const PR = {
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
      GR = 5,
      NR = (0, fX.memo)((function(XX) {
        let {
          page: RX,
          manage: CX,
          leaderboard: aX,
          focusRequest: nX,
          onFocused: AX,
          ruleRowsShown: oX
        } = XX;
        return "leaderboard" === RX ? (0, UX.jsx)(fX.Suspense, {
          fallback: (0, UX.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, UX.jsx)(NX.c, {})
          }),
          children: aX
        }) : "joining" === RX ? (0, UX.jsx)(XR, {
          manage: CX
        }) : "rules" === RX ? (0, UX.jsx)(hR, {
          manage: CX,
          rowsShown: oX
        }) : (0, UX.jsx)(KX, {
          manage: CX,
          focusRequest: nX,
          onFocused: AX
        })
      }));

    function eR(XX) {
      let {
        page: RX
      } = XX;
      const {
        t: CX
      } = (0, PX.E)(), fX = PR[RX];
      return (0, UX.jsxs)(UX.Fragment, {
        children: [(0, UX.jsx)(GX.c, {
          name: fX.icon
        }), " ", (0, UX.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: CX(fX.title)
        })]
      })
    }

    function bR(XX) {
      var RX;
      const {
        t: CX
      } = (0, PX.E)(), {
        pages: nX,
        landing: AX
      } = XX, iX = (0, fX.useRef)(null), LX = (0, fX.useRef)(null), cX = (0, fX.useRef)(null), dX = (0, fX.useRef)(new Map), [GX, NX] = (0, fX.useState)(null), TX = (0, fX.useRef)(GX), uX = (0, fX.useRef)(0), [jX, SX] = (0, fX.useState)(nX[0]), zX = null !== GX && void 0 !== GX ? GX : nX.includes(jX) ? jX : nX[0], [WX] = (0, fX.useState)(null !== (RX = null === AX || void 0 === AX ? void 0 : AX.page) && void 0 !== RX ? RX : null), ZX = null !== WX && nX.includes(WX) ? [WX, ...nX.filter((XX => XX !== WX))] : nX, [JX] = (0, fX.useState)((() => {
        const RX = dR(cR(XX.manage.state.rules, (XX => XX.value)));
        return Math.max(1, Math.ceil(RX.length / GR))
      })), pX = ZX.flatMap((XX => "rules" === XX ? Array(JX).fill(XX) : [XX])), BX = function(XX, RX) {
        const [CX, aX] = (0, fX.useState)(XX), nX = CX >= RX;
        return nX && CX !== 1 / 0 && aX(1 / 0), (0, fX.useLayoutEffect)((() => {
          if (nX) return;
          let XX = !0;
          return (0, QX.d)().then((() => {
            XX && aX((XX => XX + 1))
          })), () => {
            XX = !1
          }
        }), [CX, nX]), nX ? 1 / 0 : CX
      }(1, pX.length), VX = pX.slice(0, BX), MX = new Set(VX), FX = BX < pX.length, xX = FX ? VX.filter((XX => "rules" === XX)).length * GR : 1 / 0, yX = (0, fX.useRef)(XX.focusRequest);
      yX.current = XX.focusRequest;
      const kX = XX => {
          TX.current = XX, NX(XX)
        },
        mX = () => {
          var XX, RX;
          iX.current.style.scrollPaddingTop = `${null!==(XX=null===(RX=cX.current)||void 0===RX?void 0:RX.offsetHeight)&&void 0!==XX?XX:0}px`
        },
        vX = XX => {
          const RX = iX.current,
            CX = dX.current.get(XX);
          if (void 0 === CX) return;
          const fX = document.activeElement,
            aX = yX.current,
            nX = null === aX ? null : CX.querySelector(`[data-lobby-manage-row="${CSS.escape(aX.name)}"]`);
          mX(), fX instanceof HTMLElement && null !== nX && void 0 !== nX && nX.contains(fX) ? fX.scrollIntoView({
            block: "center"
          }) : null === CX.previousElementSibling ? RX.scrollTop = 0 : CX.scrollIntoView({
            block: "start"
          }), uX.current = RX.scrollTop
        },
        KX = XX => {
          (0, aX.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: XX
          }), kX(XX), vX(XX)
        },
        qX = () => {
          var XX, RX;
          const CX = iX.current,
            fX = CX.getBoundingClientRect().top + (null !== (XX = null === (RX = cX.current) || void 0 === RX ? void 0 : RX.offsetHeight) && void 0 !== XX ? XX : 0),
            aX = nX.map((XX => {
              var RX, CX;
              return (null !== (RX = null === (CX = dX.current.get(XX)) || void 0 === CX ? void 0 : CX.getBoundingClientRect().top) && void 0 !== RX ? RX : 1 / 0) - fX
            })),
            AX = !FX && CX.scrollTop + CX.clientHeight >= CX.scrollHeight - 1;
          SX(nX[(0, oX.h)(aX, AX)])
        },
        lX = () => {
          null !== TX.current && (kX(null), qX())
        };
      (0, fX.useLayoutEffect)((() => {
        null !== AX && nX.includes(AX.page) && KX(AX.page)
      }), [null === AX || void 0 === AX ? void 0 : AX.seq]), (0, fX.useLayoutEffect)((() => {
        null === TX.current || nX.includes(TX.current) || lX()
      }));
      const {
        onFocused: YX
      } = XX, DX = (0, fX.useCallback)((XX => {
        null !== TX.current && vX(TX.current), YX(XX)
      }), [YX]);
      (0, fX.useLayoutEffect)((() => {
        const XX = TX.current;
        null !== XX && (!FX || nX.indexOf(pX[BX - 1]) < nX.indexOf(XX)) && vX(XX)
      }), [BX]), (0, fX.useEffect)((() => {
        const XX = new ResizeObserver((() => {
          null !== TX.current ? vX(TX.current) : mX()
        }));
        return XX.observe(iX.current), XX.observe(LX.current), () => {
          XX.disconnect()
        }
      }), []), (0, fX.useLayoutEffect)((() => {
        const XX = cX.current,
          RX = null === XX || void 0 === XX ? void 0 : XX.querySelector(".SegmentedToggleOptionSelected");
        RX && (XX.scrollLeft = Math.min(RX.offsetLeft, Math.max(XX.scrollLeft, RX.offsetLeft + RX.offsetWidth - XX.clientWidth)))
      }), [zX]);
      return (0, UX.jsxs)("div", {
        ref: iX,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === TX.current ? qX() : Math.abs(iX.current.scrollTop - uX.current) > 1 && lX()
        },
        onClick: XX => {
          var RX;
          null !== (RX = cX.current) && void 0 !== RX && RX.contains(XX.target) || lX()
        },
        onFocus: XX => {
          var RX;
          const CX = null === TX.current ? null : dX.current.get(TX.current);
          !CX || CX.contains(XX.target) || null !== (RX = cX.current) && void 0 !== RX && RX.contains(XX.target) || lX()
        },
        children: [nX.length > 1 && (0, UX.jsx)("div", {
          ref: cX,
          className: "LobbyManageChips",
          children: (0, UX.jsx)(bX.c, {
            options: nX.map((XX => ({
              value: XX,
              label: (0, UX.jsx)(eR, {
                page: XX
              }),
              ariaLabel: CX(PR[XX].title)
            }))),
            value: zX,
            padTabs: "2",
            ariaLabel: CX("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: KX
          })
        }), (0, UX.jsx)("div", {
          ref: LX,
          className: hX()("LobbyManageInner", {
            Staging: FX
          }),
          children: nX.filter((XX => MX.has(XX))).map((RX => {
            const CX = RX === GX;
            return (0, UX.jsxs)("section", {
              ref: XX => {
                XX ? dX.current.set(RX, XX) : dX.current.delete(RX)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": CX || void 0,
              children: [nX.length > 1 && (0, UX.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": CX || void 0,
                "data-pad-unavailable": CX || void 0,
                children: (0, UX.jsx)(eX.c, {
                  label: (0, UX.jsx)(eR, {
                    page: RX
                  })
                })
              }), (0, UX.jsx)(NR, {
                page: RX,
                manage: XX.manage,
                leaderboard: XX.leaderboard,
                focusRequest: XX.focusRequest,
                onFocused: DX,
                ruleRowsShown: "rules" === RX ? xX : 1 / 0
              })]
            }, RX)
          }))
        })]
      })
    }

    function QR(XX) {
      return void 0 === (null === XX || void 0 === XX ? void 0 : XX.page) ? null : {
        page: XX.page,
        seq: XX.seq
      }
    }

    function TR(XX) {
      let {
        leaderboard: RX
      } = XX;
      const CX = function() {
          const XX = (0, iX.k)("lobbyManage"),
            [RX, CX] = (0, fX.useReducer)((XX => XX + 1), 0),
            [aX] = (0, fX.useState)((() => new LX.d(CX)));
          return (0, fX.useEffect)((() => {
            const XX = aX.nextDeadline();
            if (null === XX) return;
            const RX = setTimeout((() => {
              aX.expire(Date.now()), CX()
            }), Math.max(0, XX - Date.now()));
            return () => {
              clearTimeout(RX)
            }
          })), (0, fX.useMemo)((() => null === XX ? null : {
            state: XX,
            send: (XX, RX, fX) => {
              const nX = aX.send(XX, RX, null !== fX && void 0 !== fX ? fX : null);
              return CX(), nX
            },
            statusOf: XX => aX.statusOf(XX, Date.now()),
            showStatus: (XX, RX) => {
              aX.show(XX, RX)
            },
            isPending: XX => aX.isPending(XX)
          }), [XX, RX, aX])
        }(),
        cX = (0, oX.j)((0, nX.d)()),
        dX = (0, AX.o)(),
        [hX, PX] = (0, fX.useState)((() => QR(dX))),
        [GX, NX] = (0, fX.useState)(null);
      return (0, fX.useEffect)((() => {
        null === dX && (0, aX.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, fX.useEffect)((() => {
        null !== dX && (PX((XX => (null === XX || void 0 === XX ? void 0 : XX.seq) === dX.seq ? XX : QR(dX))), void 0 !== dX.focusName && "players" === dX.page ? NX({
          name: dX.focusName,
          seq: dX.seq
        }) : (0, AX.k)(dX.seq))
      }), [null === dX || void 0 === dX ? void 0 : dX.seq]), null === CX ? null : (0, UX.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, UX.jsx)(bR, {
          pages: (0, oX.d)(CX.state, cX),
          manage: CX,
          leaderboard: RX,
          focusRequest: GX,
          onFocused: AX.k,
          landing: hX
        })
      })
    }
  },
  38091: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => cX,
      g: () => iX
    });
    var fX = CX(1619),
      aX = CX(2165),
      nX = CX(2140);
    const AX = 1e4;
    let oX = 0;

    function iX(XX) {
      const RX = ++oX;
      return new Promise((CX => {
        const oX = RX => {
            iX(), clearTimeout(LX), !1 === (null === RX || void 0 === RX ? void 0 : RX.ok) && (0, fX.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: XX.type
            }), CX(RX)
          },
          iX = aX.d.subscribe("lobbyManage", (XX => {
            const CX = function(XX, RX) {
              var CX;
              return null !== (CX = null === XX || void 0 === XX ? void 0 : XX.results.find((XX => XX.requestId === RX))) && void 0 !== CX ? CX : null
            }(XX, RX);
            null !== CX && oX(CX)
          })),
          LX = setTimeout((() => {
            oX(null)
          }), AX);
        nX.gameBridge.send("lobbyManage", {
          ...XX,
          requestId: RX
        })
      }))
    }
    const LX = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class cX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iX;
        this.onChange = XX, this.sendAction = RX, this.pending = new Map, this.statuses = new Map
      }
      send(XX, RX, CX) {
        var fX;
        return this.statuses.delete(RX), this.pending.set(RX, (null !== (fX = this.pending.get(RX)) && void 0 !== fX ? fX : 0) + 1), this.sendAction(XX).then((XX => {
          var fX;
          const aX = null !== XX && void 0 !== XX ? XX : {
              requestId: -1,
              ok: !1,
              message: LX
            },
            nX = (null !== (fX = this.pending.get(RX)) && void 0 !== fX ? fX : 1) - 1;
          nX > 0 ? this.pending.set(RX, nX) : this.pending.delete(RX);
          const AX = !aX.ok || aX.message.length > 0 ? aX.message : null === CX ? null : [CX];
          return null !== AX && this.statuses.set(RX, {
            ok: aX.ok,
            text: AX,
            until: Date.now() + 4e3
          }), this.onChange(), aX
        }))
      }
      show(XX, RX) {
        this.statuses.set(XX, {
          ...RX,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(XX) {
        for (const [RX, CX] of this.statuses) CX.until <= XX && this.statuses.delete(RX)
      }
      nextDeadline() {
        let XX = null;
        for (const CX of this.statuses.values()) {
          var RX;
          XX = Math.min(null !== (RX = XX) && void 0 !== RX ? RX : 1 / 0, CX.until)
        }
        return XX
      }
      statusOf(XX, RX) {
        const CX = this.statuses.get(XX);
        return !CX || CX.until <= RX ? null : {
          ok: CX.ok,
          text: CX.text
        }
      }
      isPending(XX) {
        return this.pending.has(XX)
      }
    }
  },
  38099: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      g: () => dX,
      j: () => cX,
      n: () => LX,
      p: () => AX,
      q: () => fX,
      s: () => nX
    });
    const fX = 2;

    function aX(XX, RX, CX) {
      const fX = XX.filter((XX => XX.name !== RX)),
        aX = fX.filter((XX => "none" === XX.role)).sort(((XX, RX) => RX.at - XX.at)),
        nX = fX.filter((XX => "none" !== XX.role)).sort(((XX, RX) => CX.indexOf(XX.role) - CX.indexOf(RX.role) || RX.at - XX.at));
      return [...XX.some((XX => XX.name === RX)) && null !== RX ? [RX] : [], ...[...aX, ...nX].map((XX => XX.name))]
    }

    function nX(XX, RX) {
      const CX = XX.banned.map((XX => XX.name)),
        fX = new Set(CX);
      return {
        here: aX(XX.here, RX, XX.roles.map((XX => XX.role))),
        away: XX.away.filter((XX => !fX.has(XX.name))).map((XX => XX.name)),
        banned: CX
      }
    }

    function AX(XX, RX, CX) {
      const fX = new Set([...XX.here, ...XX.away, ...XX.banned]),
        aX = nX(RX, CX),
        AX = RX => {
          const CX = aX[RX].filter((XX => !fX.has(XX)));
          for (const XX of CX) fX.add(XX);
          return [...XX[RX], ...CX]
        };
      return {
        here: AX("here"),
        away: AX("away"),
        banned: AX("banned")
      }
    }

    function oX(XX, RX) {
      const CX = XX.here.find((XX => XX.name === RX));
      if (CX) return {
        section: "here",
        player: CX
      };
      const fX = XX.banned.find((XX => XX.name === RX));
      if (fX) return {
        section: "banned",
        bannedAt: fX.at
      };
      const aX = XX.away.find((XX => XX.name === RX));
      return aX ? {
        section: "away",
        player: aX
      } : {
        section: "gone"
      }
    }
    const iX = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function LX(XX) {
      const RX = XX.can.roles.filter((RX => "none" !== RX || "none" !== XX.role));
      return RX.some((RX => RX !== XX.role)) ? RX : []
    }

    function cX(XX, RX) {
      if ("banned" === XX.section) return {
        ...iX,
        unban: !0
      };
      if ("gone" === XX.section) return iX;
      const {
        player: CX
      } = XX, fX = "here" === XX.section, aX = LX(CX), nX = fX && RX && null !== CX.gamemode && CX.can.gamemode;
      return {
        gamemode: nX,
        roles: aX,
        fixedRole: 0 !== aX.length || "none" === CX.role && !nX ? null : CX.role,
        kick: fX && CX.can.kick,
        ban: CX.can.ban,
        unban: !1
      }
    }

    function dX(XX, RX) {
      return XX.here.filter((XX => XX.name !== RX && "none" === XX.role && XX.can.kick)).length
    }
  },
  38250: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => dX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(1860),
      oX = CX(1590),
      iX = CX(1479),
      LX = CX(1482),
      cX = CX(1373);

    function dX(XX) {
      let {
        label: RX,
        icon: CX,
        placeholder: aX,
        onSubmit: dX
      } = XX;
      const hX = (0, fX.useRef)(null),
        [PX, GX] = (0, fX.useState)(""),
        [NX, eX] = (0, fX.useState)("Enter"),
        [bX, QX] = (0, fX.useState)(null);
      (0, fX.useEffect)((() => {
        if ("Success" !== NX && "Error" !== NX) return;
        const XX = setTimeout((() => {
          "Success" === NX && hX.current && (hX.current.value = "", GX("")), eX("Enter")
        }), "Success" === NX ? 1e3 : 4e3);
        return () => {
          clearTimeout(XX)
        }
      }), [NX]);
      const TX = () => {
        const XX = PX.trim();
        "" !== XX && "Enter" === NX && (eX("Loading"), dX(XX).then((XX => {
          hX.current && ("error" in XX ? null === XX.error ? eX("Enter") : (QX(XX.error), eX("Error")) : eX("Success"))
        })))
      };
      return (0, cX.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: XX => {
          XX.target === hX.current && "Escape" !== XX.key && XX.stopPropagation()
        },
        children: [(0, cX.jsxs)("div", {
          className: nX()("AddFriendBodyOverlay", `AddFriendBodyOverlay${NX}`),
          children: ["Loading" === NX && (0, cX.jsx)(iX.c, {}), "Success" === NX && (0, cX.jsx)(LX.c, {
            name: "check"
          }), "Error" === NX && bX]
        }), (0, cX.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, cX.jsx)(AX.c, {
            className: "PlayerSearchInput",
            domRef: hX,
            maxLength: 32,
            placeholderText: aX,
            ariaLabel: aX,
            stopPropagation: !1,
            onValueChange: XX => {
              GX(XX)
            },
            onEnter: TX
          }), (0, cX.jsxs)(oX.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== NX || "" === PX.trim(),
            onClick: TX,
            children: [(0, cX.jsx)(LX.c, {
              name: CX
            }), " ", RX]
          })]
        })]
      })
    }
  },
  38232: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => dX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(1275),
      oX = CX(1482),
      iX = CX(1373);
    const LX = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      cX = ["unlisted", "public", "whitelist", "private"];

    function dX(XX) {
      let {
        visibility: RX,
        onPick: CX
      } = XX;
      const {
        t: aX
      } = (0, AX.E)(), dX = (0, fX.useRef)([]);
      return (0, iX.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": aX("worldSocial:whoCanJoin"),
        children: cX.map(((XX, fX) => {
          const AX = XX === RX;
          return (0, iX.jsxs)("button", {
            ref: XX => {
              dX.current[fX] = XX
            },
            type: "button",
            className: nX()("WorldSocialTile", {
              WorldSocialTileSelected: AX
            }),
            "aria-pressed": AX,
            tabIndex: AX ? 0 : -1,
            onKeyDown: XX => {
              ((XX, RX) => {
                const CX = "ArrowRight" === XX.key || "ArrowDown" === XX.key ? 1 : "ArrowLeft" === XX.key || "ArrowUp" === XX.key ? -1 : 0;
                var fX;
                0 !== CX && (XX.preventDefault(), null === (fX = dX.current[(RX + CX + cX.length) % cX.length]) || void 0 === fX || fX.focus())
              })(XX, fX)
            },
            onClick: () => {
              CX(XX)
            },
            children: [(0, iX.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, iX.jsx)(oX.c, {
                name: LX[XX]
              })
            }), (0, iX.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, iX.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: aX(`worldSocial:${XX}`)
              }), (0, iX.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: aX(`worldSocial:${XX}Description`)
              })]
            })]
          }, XX)
        }))
      })
    }
  },
  38247: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX
    });
    var fX = CX(1275),
      aX = CX(3747),
      nX = CX(5026),
      AX = CX(1373);

    function oX(XX) {
      let {
        Id: RX,
        children: CX,
        ...oX
      } = XX;
      const {
        t: iX
      } = (0, fX.E)();
      return (0, AX.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          RX.onChange(!RX.on)
        },
        children: (0, AX.jsx)(aX.g, {
          ...oX,
          opensProfileCard: !1,
          children: (0, AX.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: XX => {
              XX.stopPropagation()
            },
            children: [CX, (0, AX.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, AX.jsx)(nX.c, {
                checked: RX.on,
                disabled: !1,
                ariaLabel: iX("worldSocial:letJoin", {
                  playerName: oX.playerSocialPreview.name
                }),
                onChange: XX => {
                  RX.onChange(XX.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  38224: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => GX
    });
    var fX = CX(58),
      aX = CX(1275),
      nX = CX(2070),
      AX = CX(104),
      oX = CX(23),
      iX = CX(1619),
      LX = CX(3764),
      cX = CX(35380),
      dX = CX(1590),
      hX = CX(1482),
      PX = CX(1373);

    function GX(XX) {
      let {
        worldCode: RX,
        message: CX
      } = XX;
      const {
        t: GX
      } = (0, aX.E)(), {
        isTouchScreen: NX
      } = (0, oX.n)(["isTouchScreen"]), eX = AX.featureFlags.canUseInviteLinks, bX = (0, cX.m)(eX && null === CX), [QX, TX] = (0, LX.g)(), uX = (0, fX.useRef)(null);
      if (null !== CX) return (0, PX.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, PX.jsx)(hX.c, {
          name: "lock"
        }), (0, PX.jsx)("span", {
          children: CX
        })]
      });
      const jX = eX ? bX : RX,
        SX = NX && eX && (0, LX.b)();
      return (0, PX.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!eX && (0, PX.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: GX("worldSocial:worldCode")
        }), (0, PX.jsx)("input", {
          ref: uX,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== jX && void 0 !== jX ? jX : "",
          "aria-label": GX(eX ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: XX => {
            XX.currentTarget.select()
          }
        }), (0, PX.jsxs)(dX.d, {
          className: "WorldSocialCopy",
          disabled: null === jX,
          onClick: () => {
            null !== jX && (0, LX.d)(jX, {
              useShareSheet: SX,
              onOutcome: XX => {
                if ((0, iX.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== XX || eX ? XX : "code"
                  }), "copied" === XX) TX();
                else if ("failed" === XX) {
                  var RX;
                  null === (RX = uX.current) || void 0 === RX || RX.focus(), nX.j.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, PX.jsx)(hX.c, {
            name: QX ? "check" : SX ? "up-from-bracket" : "copy"
          }), " ", GX(QX ? "general:copied" : SX ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  38239: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => PX,
      d: () => hX,
      e: () => dX
    });
    var fX = CX(663),
      aX = CX(1275),
      nX = CX(1812),
      AX = CX(3747),
      oX = CX(3702),
      iX = CX(1590),
      LX = CX(38247),
      cX = CX(1373);

    function dX(XX, RX) {
      var CX;
      return {
        isError: !1,
        name: XX,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== RX && void 0 !== RX ? RX : {},
        nameColour: null !== (CX = null === RX || void 0 === RX ? void 0 : RX.nameColour) && void 0 !== CX ? CX : fX.b,
        location: {
          status: "offline"
        }
      }
    }

    function hX(XX) {
      let {
        player: RX,
        isFriend: CX = !1,
        status: fX,
        showLocation: iX = void 0 === fX,
        Id: dX,
        onSendFriendRequest: hX,
        actions: PX,
        zIndex: GX
      } = XX;
      const {
        t: NX
      } = (0, aX.E)();
      let eX = fX;
      null !== dX && void 0 !== dX && dX.on && (eX = (0, cX.jsxs)(cX.Fragment, {
        children: [null !== fX && void 0 !== fX ? fX : (0, cX.jsx)(oX.d, {
          socialPreview: RX
        }), (0, cX.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", NX("worldSocial:canJoin")]
        })]
      }));
      const bX = {
        playerSocialPreview: RX,
        isFriend: CX,
        hideFriendBadge: !0,
        onFriendRemoved: CX ? XX => {
          nX.e.removeFriendFromState(XX)
        } : void 0,
        status: eX,
        showLocation: iX,
        onSendFriendRequest: hX,
        zIndex: GX
      };
      return dX ? (0, cX.jsx)(LX.d, {
        ...bX,
        Id: dX,
        children: PX
      }) : (0, cX.jsx)(AX.g, {
        ...bX,
        opensProfileCard: !1,
        children: PX || void 0
      })
    }

    function PX(XX) {
      let {
        row: RX,
        Id: CX,
        canInvite: fX,
        invited: nX,
        onInvite: AX,
        zIndex: oX
      } = XX;
      const {
        t: LX
      } = (0, aX.E)(), dX = "online" === RX.place ? iX.d : iX.h;
      return (0, cX.jsx)(hX, {
        player: RX.friend,
        isFriend: !0,
        status: "here" === RX.place ? LX("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Id: CX,
        zIndex: oX,
        actions: fX && (0, cX.jsx)(dX, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: nX,
          onClick: AX,
          ariaLabel: `${LX("worldSocial:invite")} ${RX.friend.name}`,
          children: LX(nX ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  38213: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => iX,
      f: () => AX,
      h: () => LX
    });
    var fX = CX(58),
      aX = CX(5280),
      nX = CX(2070);

    function AX(XX) {
      const RX = {
        lobbyName: XX,
        answer: null,
        response: aX.d.getSocialSettings(XX)
      };
      return RX.response.then((XX => {
        RX.answer = XX
      })), RX
    }
    const oX = new Map;

    function iX(XX) {
      oX.set(XX.lobbyName, XX)
    }

    function LX(XX) {
      const [RX] = (0, fX.useState)((() => function(XX) {
        var RX;
        const CX = null !== (RX = oX.get(XX)) && void 0 !== RX ? RX : null;
        return null !== CX && void 0 !== CX && CX.answer && "error" in CX.answer ? null : CX
      }(XX))), [CX, AX] = (0, fX.useState)((() => null !== RX && void 0 !== RX && RX.answer && "settings" in RX.answer ? RX.answer.settings : null)), [iX, LX] = (0, fX.useState)(!0), [cX, dX] = (0, fX.useState)(null !== CX), hX = (0, fX.useRef)(CX);
      hX.current = CX;
      const PX = (0, fX.useRef)(0),
        GX = (0, fX.useRef)(0),
        NX = (0, fX.useRef)(!1),
        eX = (0, fX.useRef)(!0),
        bX = (0, fX.useCallback)((async RX => {
          const CX = ++PX.current,
            fX = await (null !== RX && void 0 !== RX ? RX : aX.d.getSocialSettings(XX));
          eX.current && CX === PX.current && (dX(!0), LX(!1), "error" in fX || AX(fX.settings))
        }), [XX]),
        QX = (0, fX.useCallback)((() => {
          LX(!0), bX()
        }), [bX]),
        TX = (0, fX.useCallback)((() => {
          GX.current > 0 ? NX.current = !0 : bX()
        }), [bX]);
      (0, fX.useEffect)((() => (eX.current = !0, oX.delete(XX), LX(!0), bX(null === RX || void 0 === RX ? void 0 : RX.response), () => {
        eX.current = !1
      })), [bX, XX, RX]);
      const uX = XX => {
        PX.current++, LX(!1), hX.current = XX, AX(XX)
      };
      return {
        settings: CX,
        loading: iX,
        answered: cX,
        retry: QX,
        refresh: TX,
        change: async function(RX, CX) {
          let {
            quiet: fX = !1,
            onAnswer: AX
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const oX = hX.current;
          if (null === oX) return !1;
          uX(CX(oX)), GX.current > 0 && (NX.current = !0), GX.current++;
          const iX = await aX.d.setSocialSettings(XX, RX);
          GX.current--;
          const LX = !("error" in iX);
          if (!eX.current) return LX;
          if (null === AX || void 0 === AX || AX(iX), fX);
          else if ("error" in iX) nX.j.showMessage({
            translationKey: iX.error
          });
          else
            for (const XX of iX.notFound) nX.j.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: XX
              }
            });
          if (GX.current > 0) return LX;
          const cX = NX.current;
          return NX.current = !1, !cX && "settings" in iX ? uX(iX.settings) : (cX || uX(oX), bX()), LX
        }
      }
    }
  },
  38258: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      d: () => nX
    });
    var fX = CX(177);
    const aX = new Map;

    function nX(XX, RX) {
      var CX;
      const fX = null !== (CX = aX.get(XX)) && void 0 !== CX ? CX : new Map;
      fX.set(RX, Date.now()), aX.set(XX, fX)
    }

    function AX(XX) {
      const RX = aX.get(XX);
      if (!RX) return [];
      const CX = Date.now();
      for (const [aX, nX] of RX) CX - nX >= fX.o && RX.delete(aX);
      return [...RX.keys()]
    }
  },
  38215: (XX, RX, CX) => {
    function fX(XX, RX) {
      const CX = RX.toLowerCase();
      for (const fX of XX)
        if (fX.toLowerCase() === CX) return !0;
      return !1
    }

    function aX(XX, RX, CX) {
      const aX = [],
        nX = [],
        AX = [];
      for (const oX of XX) !oX.isError && oX.name && ("inGame" === oX.location.status && oX.location.inLobbyName === RX || fX(CX, oX.name) ? nX.push({
        friend: oX,
        place: "here"
      }) : "offline" === oX.location.status ? AX.push({
        friend: oX,
        place: "offline"
      }) : aX.push({
        friend: oX,
        place: "online"
      }));
      return [...aX, ...nX, ...AX]
    }

    function nX(XX, RX, CX) {
      const aX = [],
        nX = XX.flatMap((XX => "here" === XX.place ? [XX.friend.name] : []));
      for (const AX of [...nX, ...RX]) fX(aX, AX) || fX(CX, AX) || aX.push(AX);
      return aX
    }

    function AX(XX, RX) {
      return null === XX || void 0 === XX || !XX.canManage || fX(XX.whitelist, RX) ? "none" : "whitelist" === XX.visibility ? "required" : "quiet"
    }

    function oX(XX) {
      if (null === XX) return !0;
      const {
        visibility: RX
      } = XX;
      return "public" === RX || "unlisted" === RX || "whitelist" === RX && XX.canManage
    }

    function iX(XX, RX, CX) {
      if (CX) {
        const CX = RX.filter((RX => !fX(XX.whitelist, RX)));
        return {
          ...XX,
          whitelist: [...XX.whitelist, ...CX]
        }
      }
      return {
        ...XX,
        whitelist: XX.whitelist.filter((XX => !fX(RX, XX)))
      }
    }

    function LX(XX, RX) {
      const CX = [];
      for (let fX = 0; fX < XX.length; fX += RX) CX.push(XX.slice(fX, fX + RX));
      return CX
    }
    CX.d(RX, {
      b: () => oX,
      e: () => nX,
      h: () => aX,
      i: () => fX,
      k: () => LX,
      n: () => AX,
      r: () => iX
    })
  },
  38477: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(58),
      aX = CX(3460);

    function nX() {
      const XX = (0, aX.k)("lobbyLeaderboardInfo");
      return (0, fX.useMemo)((() => function(XX) {
        if (null === XX) return null;
        const RX = Object.entries(XX),
          CX = RX.filter((XX => {
            let [, RX] = XX;
            return void 0 !== RX
          }));
        if (CX.length === RX.length) return XX;
        const fX = Object.fromEntries(CX),
          aX = Object.keys(XX).filter((XX => !Object.hasOwn(fX, XX)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${aX.join(", ")}`), fX
      }(XX)), [XX])
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);