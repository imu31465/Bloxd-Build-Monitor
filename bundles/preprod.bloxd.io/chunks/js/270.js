export const id = 270;
export const ids = [270];
export const modules = {
  44174: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      LobbyManageView: () => sX
    });
    var tV = PV(70),
      pV = PV(1763),
      fV = PV(39895),
      IV = PV(3743),
      SV = PV(3748),
      gV = PV(3727),
      jV = PV(39471);

    function ZV() {
      const [VV, XV] = (0, tV.useState)(new Map);
      return {
        get: XV => VV.get(XV),
        hold: (0, tV.useCallback)(((VV, PV, tV) => {
          XV((XV => new Map(XV).set(VV, PV))), tV.then((() => {
            XV((XV => {
              const PV = new Map(XV);
              return PV.delete(VV), PV
            }))
          }))
        }), [])
      }
    }
    var cV = PV(1250),
      bV = PV.n(cV),
      kV = PV(1338),
      LV = PV(1596),
      TV = PV(1593),
      wV = PV(4110),
      nV = PV(4786),
      eV = PV(5249);
    var sV = PV(2337),
      YV = PV(1736),
      UV = PV(39475),
      CV = PV(4093),
      lV = PV(4215),
      EV = PV(39654),
      OV = PV(4935),
      FV = PV(411);

    function KV(VV, XV, PV) {
      return XV.map((XV => {
        if ("string" === typeof XV) return XV;
        const tV = "str" in XV ? XV.str : XV;
        return "string" === typeof tV ? tV : "entityName" in tV ? tV.entityName : "translationKey" in tV ? VV(tV.translationKey, (0, kV.v)(tV.params, PV)) : ""
      })).join("")
    }

    function rV(VV, XV, PV, tV, pV) {
      return pV - tV < 6e4 ? VV(`${PV}JustNow`) : VV(PV, {
        time: (0, FV.kb)((0, kV.u)(XV, PV), tV, pV)
      })
    }
    var WV = PV(2271),
      dV = PV(1982),
      aV = PV(1452);

    function iV(VV) {
      let {
        status: XV
      } = VV;
      return (0, aV.jsx)("span", {
        className: bV()("LobbyManageStatus", {
          LobbyManageStatusRefused: !XV.ok
        }),
        children: (0, aV.jsx)(WV.b, {
          text: XV.text
        })
      })
    }

    function zV(VV) {
      let {
        names: XV,
        cap: PV,
        filterFrom: pV,
        moreLabel: fV,
        reveal: IV = null,
        renderRow: SV
      } = VV;
      const {
        t: gV
      } = (0, kV.F)(), [jV, ZV] = (0, tV.useState)(!1), [cV, bV] = (0, tV.useState)(""), TV = jV || null !== IV && XV.indexOf(IV) >= PV, nV = (TV || XV.length <= PV) && null !== pV && XV.length > pV, eV = cV.trim().toLowerCase();
      let sV = TV ? XV : XV.slice(0, PV);
      return nV && "" !== eV && (sV = sV.filter((VV => VV.toLowerCase().includes(eV)))), (0, aV.jsxs)(aV.Fragment, {
        children: [nV && (0, aV.jsx)(dV.c, {
          className: "LobbyManageFilter",
          placeholderText: gV("lobbyManage:findName"),
          ariaLabel: gV("lobbyManage:findName"),
          onValueChange: VV => {
            bV(VV)
          }
        }), sV.length > 0 && (0, aV.jsx)("div", {
          className: "PlayerRows",
          children: sV.map(((VV, XV) => SV(VV, sV.length - XV)))
        }), !TV && XV.length > PV && (0, aV.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, aV.jsx)(wV.d, {
            label: (0, aV.jsxs)(aV.Fragment, {
              children: [fV, " ", (0, aV.jsx)(LV.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              ZV(!0)
            }
          })
        })]
      })
    }

    function uV(VV) {
      let {
        value: XV,
        placeholder: PV,
        ariaLabel: pV,
        maxLength: fV,
        wide: IV = !1,
        onSave: SV
      } = VV;
      const gV = (0, tV.useRef)(null),
        [jV, ZV] = (0, tV.useState)(0),
        cV = (0, tV.useRef)(!0),
        kV = (0, tV.useRef)(null),
        LV = (0, tV.useRef)({
          value: XV,
          onSave: SV
        });
      LV.current = {
        value: XV,
        onSave: SV
      };
      const TV = () => {
        const VV = kV.current;
        kV.current = null, null !== VV && VV !== LV.current.value && LV.current.onSave(VV).then((() => {
          cV.current && ZV((VV => VV + 1))
        }))
      };
      return (0, tV.useEffect)((() => {
        null === kV.current && gV.current && (gV.current.value = XV)
      }), [XV, jV]), (0, tV.useEffect)((() => () => {
        cV.current = !1, TV()
      }), []), (0, aV.jsx)("div", {
        className: bV()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: IV
        }),
        onBlur: TV,
        children: (0, aV.jsx)(dV.c, {
          domRef: gV,
          defaultValue: XV,
          placeholderText: PV,
          ariaLabel: pV,
          maxLength: fV,
          onValueChange: VV => {
            kV.current = VV
          },
          onEnter: TV
        })
      })
    }
    const vV = ["mod", "coOwner"],
      DV = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function BV(VV) {
      var XV, PV, fV;
      let {
        name: IV,
        place: SV,
        openedIn: gV,
        isYou: jV,
        manage: cV,
        hiddenNames: bV,
        zIndex: TV
      } = VV;
      const {
        t: wV,
        selectedLanguage: nV
      } = (0, kV.F)(), [eV, sV] = (0, tV.useState)(null), {
        state: FV
      } = cV, WV = `player:${IV}`, dV = (0, UV.k)(SV, null !== FV.gamemodes), zV = cV.statusOf(WV), uV = cV.isPending(WV), BV = ZV(), QV = Date.now(), oV = VV => {
        var XV, PV;
        return null !== (XV = null === (PV = (VV => FV.roles.find((XV => XV.role === VV)))(VV)) || void 0 === PV ? void 0 : PV.label) && void 0 !== XV ? XV : VV
      }, hV = VV => {
        const XV = DV[VV];
        return void 0 === XV ? void 0 : wV(XV)
      }, qV = "here" === SV.section || "away" === SV.section ? SV.player : null, GV = null !== (XV = BV.get("role")) && void 0 !== XV ? XV : null === qV || void 0 === qV ? void 0 : qV.role, JV = "here" === SV.section ? SV.player.id : null, {
        playerSocialPreview: NV,
        isFriend: RV
      } = null === JV ? {
        playerSocialPreview: (0, EV.i)(IV, null),
        isFriend: !1
      } : (0, lV.g)(JV, IV), MV = function() {
        cV.send(...arguments)
      }, AV = (VV, XV) => {
        BV.hold("role", VV, cV.send({
          type: "setRole",
          name: IV,
          role: VV
        }, WV, XV))
      };
      let yV = null;
      if ("ban" === (null === eV || void 0 === eV ? void 0 : eV.kind)) yV = wV("lobbyManageEntry:banConfirm", {
        playerName: IV
      });
      else if ("role" === (null === eV || void 0 === eV ? void 0 : eV.kind)) {
        var xV;
        yV = `${wV("lobbyManage:roleConfirm",{playerName:IV,role:oV(eV.role)})} ${null!==(xV=hV(eV.role))&&void 0!==xV?xV:""}`
      } else if (zV) yV = (0, aV.jsx)(iV, {
        status: zV
      });
      else if (jV) yV = wV("lobbyManage:you");
      else if ("here" === SV.section) "none" === SV.player.role && QV - SV.player.at < 6e5 && (yV = rV(wV, nV.code, "lobbyManage:joinedAgo", SV.player.at, QV));
      else if ("away" === SV.section) {
        if (SV.player.at > 0) {
          const VV = "kicked" === SV.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          yV = rV(wV, nV.code, VV, SV.player.at, QV)
        }
      } else "banned" === SV.section ? null !== SV.bannedAt && (yV = rV(wV, nV.code, "lobbyManage:bannedAgo", SV.bannedAt, QV)) : "banned" === gV && (yV = wV("lobbyManageEntry:unbanned"));
      return (0, aV.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": IV,
        children: (0, aV.jsxs)(CV.h, {
          playerSocialPreview: NV,
          isFriend: RV,
          status: yV,
          opensProfileCard: !jV && (0, lV.i)(!0, IV, bV),
          zIndex: TV,
          children: [null !== eV && (0, aV.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === eV.kind && (0, aV.jsxs)(YV.I, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                sV(null), MV({
                  type: "ban",
                  name: IV
                }, WV)
              },
              children: [(0, aV.jsx)(LV.e, {
                name: "gavel"
              }), (0, aV.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: wV("lobbyManageEntry:ban")
              })]
            }), "role" === eV.kind && (0, aV.jsx)(YV.d, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: eV.role
              },
              onClick: () => {
                sV(null), AV(eV.role)
              },
              children: wV("lobbyManage:makeRole", {
                role: oV(eV.role)
              })
            }), (0, aV.jsx)(YV.e, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                sV(null)
              },
              children: wV("general:cancel")
            })]
          }), null === eV && (0, aV.jsxs)(aV.Fragment, {
            children: [(0, aV.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [dV.gamemode && null !== qV && (0, aV.jsx)(OV.c, {
                options: (null !== (PV = FV.gamemodes) && void 0 !== PV ? PV : []).map((VV => ({
                  value: VV.value,
                  label: KV(wV, VV.label, bV)
                }))),
                value: null !== (fV = BV.get("gamemode")) && void 0 !== fV ? fV : qV.gamemode,
                disabled: uV,
                revealOnOpen: !0,
                onChange: VV => {
                  (0, pV.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: VV.value
                  }), BV.hold("gamemode", VV.value, cV.send({
                    type: "setGamemode",
                    name: IV,
                    gamemode: VV.value
                  }, WV))
                }
              }), dV.roles.length > 0 && null !== qV && (0, aV.jsx)(OV.c, {
                options: [...FV.roles].reverse().filter((VV => dV.roles.includes(VV.role))).map((VV => ({
                  value: VV.role,
                  label: VV.label
                }))),
                value: "none" === GV ? void 0 : GV,
                placeholder: wV("lobbyManageEntry:giveRole"),
                disabled: uV,
                revealOnOpen: !0,
                onChange: VV => {
                  var XV;
                  (XV = VV.value) !== (null === qV || void 0 === qV ? void 0 : qV.role) && (vV.includes(XV) ? sV({
                    kind: "role",
                    role: XV
                  }) : ((0, pV.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: XV
                  }), AV(XV, hV(XV))))
                }
              }), null !== dV.fixedRole && (0, aV.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: oV(dV.fixedRole)
              })]
            }), (0, aV.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [dV.kick && (0, aV.jsxs)(YV.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${wV("lobbyManageEntry:kick")} ${IV}`,
                disabled: uV,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  MV({
                    type: "kick",
                    name: IV
                  }, WV)
                },
                children: [(0, aV.jsx)(LV.e, {
                  name: "person-falling-burst"
                }), (0, aV.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: wV("lobbyManageEntry:kick")
                })]
              }), dV.ban && (0, aV.jsxs)(YV.K, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${wV("lobbyManageEntry:ban")} ${IV}`,
                disabled: uV,
                padDestructive: !0,
                onClick: () => {
                  sV({
                    kind: "ban"
                  })
                },
                children: [(0, aV.jsx)(LV.e, {
                  name: "gavel"
                }), (0, aV.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: wV("lobbyManageEntry:ban")
                })]
              }), dV.unban && (0, aV.jsxs)(YV.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${wV("lobbyManageEntry:unban")} ${IV}`,
                disabled: uV,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  MV({
                    type: "unban",
                    name: IV
                  }, WV)
                },
                children: [(0, aV.jsx)(LV.e, {
                  name: "user-unlock"
                }), (0, aV.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: wV("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function QV(VV) {
      var XV, PV, pV, fV;
      let {
        manage: IV,
        focusRequest: SV,
        onFocused: gV
      } = VV;
      const {
        t: jV
      } = (0, kV.F)(), ZV = (0, sV.h)("players"), cV = (0, sV.h)("hiddenPlayerNames"), bV = (0, tV.useRef)(null), {
        state: TV
      } = IV, nV = null === ZV.localId ? null : null !== (XV = null === (PV = ZV.byId[ZV.localId]) || void 0 === PV ? void 0 : PV.name) && void 0 !== XV ? XV : null, [eV] = (0, tV.useState)((() => (0, UV.t)(TV, nV))), CV = (0, UV.o)(eV, TV, nV), [lV, EV] = (0, tV.useState)(!1), OV = (0, UV.g)(TV, nV), FV = IV.statusOf("kickAll");
      (0, tV.useEffect)((() => {
        var VV, XV;
        if (null === SV) return;
        const PV = null === (VV = bV.current) || void 0 === VV ? void 0 : VV.querySelector(`[data-lobby-manage-row="${CSS.escape(SV.name)}"]`);
        null === PV || void 0 === PV || PV.scrollIntoView({
          block: "center"
        }), null === PV || void 0 === PV || null === (XV = PV.querySelector(".ProfilePreview")) || void 0 === XV || XV.focus({
          preventScroll: !0
        }), gV(SV.seq)
      }), [null === SV || void 0 === SV ? void 0 : SV.seq]);
      const KV = VV => (XV, PV) => (0, aV.jsx)(BV, {
        name: XV,
        place: (0, UV.e)(TV, XV),
        openedIn: VV,
        isYou: XV === nV,
        manage: IV,
        hiddenNames: cV,
        zIndex: PV
      }, XV);
      return (0, aV.jsxs)("div", {
        ref: bV,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [CV.here.length > 0 && (0, aV.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, aV.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, aV.jsx)(wV.d, {
              label: jV("lobbyManage:here"),
              meta: TV.here.length
            }), OV >= UV.r && !lV && (0, aV.jsxs)(YV.K, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: IV.isPending("kickAll"),
              onClick: () => {
                EV(!0)
              },
              children: [(0, aV.jsx)(LV.e, {
                name: "person-falling-burst"
              }), " ", jV("lobbyManage:kickAll")]
            })]
          }), lV && OV >= UV.r && (0, aV.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, aV.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: jV("lobbyManage:kickAllConfirm", {
                count: OV
              })
            }), (0, aV.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, aV.jsx)(YV.I, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  EV(!1), IV.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: jV("lobbyManage:kickAll")
              }), (0, aV.jsx)(YV.e, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  EV(!1)
                },
                children: jV("general:cancel")
              })]
            })]
          }), FV && (0, aV.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, aV.jsx)(iV, {
              status: FV
            })
          }), (0, aV.jsx)(zV, {
            names: CV.here,
            cap: CV.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: KV("here")
          })]
        }), CV.away.length > 0 && (0, aV.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, aV.jsx)(wV.d, {
            label: jV("lobbyManage:notHere"),
            meta: CV.away.length
          }), (0, aV.jsx)(zV, {
            names: CV.away,
            cap: 5,
            filterFrom: null,
            moreLabel: jV("lobbyManage:allCount", {
              count: CV.away.length
            }),
            reveal: null !== (pV = null === SV || void 0 === SV ? void 0 : SV.name) && void 0 !== pV ? pV : null,
            renderRow: KV("away")
          })]
        }), CV.banned.length > 0 && (0, aV.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, aV.jsx)(wV.d, {
            label: jV("lobbyManage:banned"),
            meta: CV.banned.length
          }), (0, aV.jsx)(zV, {
            names: CV.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: jV("lobbyManage:allCount", {
              count: CV.banned.length
            }),
            reveal: null !== (fV = null === SV || void 0 === SV ? void 0 : SV.name) && void 0 !== fV ? fV : null,
            renderRow: KV("banned")
          })]
        })]
      })
    }
    var oV = PV(5944),
      hV = PV(1953),
      qV = PV(39626),
      GV = PV(39649),
      JV = PV(39640),
      NV = PV(39635),
      RV = PV(39666),
      MV = PV(39660),
      AV = PV(39662);

    function yV(VV) {
      const XV = new Set;
      for (const PV of VV) XV.add(PV.toLowerCase());
      return XV
    }

    function xV(VV) {
      var XV, PV;
      let {
        state: pV,
        lobbyName: fV,
        listed: IV,
        isListed: SV,
        PU: gV,
        uE: jV,
        statusOf: ZV
      } = VV;
      const {
        t: cV,
        selectedLanguage: bV
      } = (0, kV.F)(), LV = (0, hV.k)(), TV = (0, sV.h)("players"), nV = null === TV.localId ? null : null !== (XV = null === (PV = TV.byId[TV.localId]) || void 0 === PV ? void 0 : PV.name) && void 0 !== XV ? XV : null, eV = (0, tV.useMemo)((() => (0, NV.k)(LV.friends, fV, pV.here.map((VV => VV.name)))), [LV.friends, fV, pV.here]), YV = new Map(eV.map((VV => [VV.friend.name.toLowerCase(), VV]))), UV = function(VV) {
        let {
          refused: XV,
          listed: PV,
          here: tV,
          friends: pV,
          excluded: fV
        } = VV;
        const IV = yV(fV),
          SV = VV => VV.filter((VV => {
            const XV = VV.toLowerCase();
            return !IV.has(XV) && (IV.add(XV), !0)
          }));
        return {
          added: [],
          refused: SV(XV),
          listed: SV(PV),
          suggested: SV([...tV, ...pV])
        }
      }({
        refused: pV.refused.map((VV => VV.name)),
        listed: IV,
        here: pV.here.map((VV => VV.name)),
        friends: eV.flatMap((VV => "here" === VV.place ? [] : [VV.friend.name])),
        excluded: [...null === nV ? [] : [nV], ...[...pV.here, ...pV.away].flatMap((VV => "none" === VV.role || (0, NV.n)(IV, VV.name) ? [] : [VV.name]))]
      }), [CV] = (0, tV.useState)(UV), [OV, FV] = (0, tV.useState)([]), KV = function(VV, XV, PV) {
        const tV = yV(PV),
          pV = yV([...PV, ...VV.refused, ...VV.listed, ...VV.suggested]),
          fV = PV => [...VV[PV].filter((VV => !tV.has(VV.toLowerCase()))), ...XV[PV].filter((VV => {
            const XV = VV.toLowerCase();
            return !pV.has(XV) && (pV.add(XV), !0)
          }))];
        return {
          added: [...PV],
          refused: fV("refused"),
          listed: fV("listed"),
          suggested: fV("suggested")
        }
      }(CV, UV, OV), WV = (VV, XV) => {
        var PV, tV;
        const fV = VV.toLowerCase(),
          IV = YV.get(fV),
          jV = pV.here.find((VV => VV.name.toLowerCase() === fV)),
          kV = pV.refused.find((VV => VV.name.toLowerCase() === fV)),
          LV = null !== (PV = null === ZV || void 0 === ZV ? void 0 : ZV(VV)) && void 0 !== PV ? PV : null;
        let TV = null;
        LV ? TV = (0, aV.jsx)(iV, {
          status: LV
        }) : kV ? TV = rV(cV, bV.code, "lobbyManage:triedToJoinAgo", kV.at, Date.now()) : IV && jV ? TV = cV("lobbyManage:friendHere") : IV ? TV = "online" === IV.place ? cV("lobbyManage:friendOnline") : cV("lobbyManage:friend") : jV && (TV = cV("lobbyManage:hereStatus"));
        let wV = null !== (tV = null === IV || void 0 === IV ? void 0 : IV.friend) && void 0 !== tV ? tV : (0, EV.i)(VV, null);
        return !IV && null !== jV && void 0 !== jV && jV.id && (wV = (0, lV.g)(jV.id, jV.name).playerSocialPreview), (0, aV.jsx)(MV.e, {
          playerSocialPreview: wV,
          isFriend: void 0 !== IV,
          hideFriendBadge: !0,
          status: TV,
          zIndex: XV,
          rc: {
            on: SV(VV),
            onChange: XV => {
              gV(VV, XV)
            }
          }
        }, fV)
      }, dV = [...KV.added, ...KV.refused];
      return (0, aV.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, aV.jsx)(wV.d, {
          label: cV("worldSocial:whitelist"),
          meta: IV.length
        }), (0, aV.jsx)(AV.d, {
          label: cV("lobbyManage:add"),
          icon: "user-check",
          placeholder: cV("socialBar:enterPlayerName"),
          onSubmit: async VV => {
            const XV = await jV(VV);
            return XV.ok && FV((XV => [VV, ...XV])), XV
          }
        }), dV.length > 0 && (0, aV.jsx)("div", {
          className: "PlayerRows",
          children: dV.map(((VV, XV) => WV(VV, dV.length - XV)))
        }), (0, aV.jsx)(zV, {
          names: KV.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: cV("lobbyManage:allOnWhitelist", {
            count: KV.listed.length
          }),
          renderRow: WV
        }), (0, aV.jsx)(zV, {
          names: KV.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: cV("lobbyManage:allCount", {
            count: KV.suggested.length
          }),
          renderRow: WV
        })]
      })
    }

    function HV(VV) {
      let {
        manage: XV,
        listing: PV
      } = VV;
      const {
        t: tV
      } = (0, kV.F)(), fV = (VV, PV) => ((0, pV.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: VV
      }), XV.send({
        type: "setListing",
        field: VV,
        value: PV
      }, `listing:${VV}`)), IV = VV => {
        const PV = XV.statusOf(`listing:${VV}`);
        return PV && !PV.ok && (0, aV.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, aV.jsx)(iV, {
            status: PV
          })
        })
      };
      return (0, aV.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, aV.jsx)(wV.d, {
          label: tV("lobbyManage:inWorldsList")
        }), (0, aV.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, aV.jsx)("div", {
            className: "SliderText",
            children: tV("lobbyManage:description")
          }), (0, aV.jsx)(uV, {
            value: PV.description,
            ariaLabel: tV("lobbyManage:description"),
            wide: !0,
            onSave: VV => fV("description", VV)
          })]
        }), IV("description"), (0, aV.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, aV.jsx)("div", {
            className: "SliderText",
            children: tV("lobbyManage:emojis")
          }), (0, aV.jsx)(uV, {
            value: PV.emojis,
            ariaLabel: tV("lobbyManage:emojis"),
            onSave: VV => fV("emojis", VV)
          })]
        }), IV("emojis"), (0, aV.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, aV.jsx)("div", {
            className: "SliderText",
            children: tV("lobbyManage:colour")
          }), (0, aV.jsx)(mV, {
            value: PV.colour,
            ariaLabel: tV("lobbyManage:colour"),
            onSave: VV => {
              fV("colour", VV)
            }
          })]
        }), IV("colour")]
      })
    }

    function mV(VV) {
      let {
        value: XV,
        ariaLabel: PV,
        onSave: pV
      } = VV;
      const fV = (0, tV.useRef)(null),
        IV = (0, tV.useRef)({
          value: XV,
          onSave: pV
        });
      IV.current = {
        value: XV,
        onSave: pV
      };
      const SV = (0, tV.useRef)(null),
        gV = (0, tV.useRef)(!1),
        jV = VV => {
          gV.current && VV.value !== IV.current.value && VV.value !== SV.current && (SV.current = VV.value, IV.current.onSave(VV.value))
        };
      return (0, tV.useEffect)((() => {
        fV.current && document.activeElement !== fV.current && (fV.current.value = XV)
      }), [XV]), (0, tV.useEffect)((() => {
        const VV = fV.current,
          XV = () => {
            jV(VV)
          };
        return VV.addEventListener("change", XV), () => {
          VV.removeEventListener("change", XV), jV(VV)
        }
      }), []), (0, aV.jsx)("input", {
        ref: fV,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: XV,
        "aria-label": PV,
        onInput: () => {
          gV.current = !0
        },
        onBlur: VV => {
          jV(VV.currentTarget)
        }
      })
    }

    function VX(VV) {
      let {
        manage: XV
      } = VV;
      const {
        lobbyName: PV,
        shownLobbyName: tV
      } = (0, sV.h)("connectedGame");
      return XV.state.you.canSetVisibility && null !== PV ? (0, aV.jsx)(PX, {
        manage: XV,
        lobbyName: PV,
        worldCode: null !== tV && void 0 !== tV ? tV : PV
      }, PV) : (0, aV.jsx)(tX, {
        manage: XV,
        lobbyName: null !== PV && void 0 !== PV ? PV : ""
      })
    }

    function XX(VV) {
      return VV.map((VV => VV.toLowerCase())).sort().join(",")
    }

    function PX(VV) {
      var XV;
      let {
        manage: PV,
        lobbyName: fV,
        worldCode: IV
      } = VV;
      const {
        t: SV
      } = (0, kV.F)(), {
        settings: gV,
        loading: jV,
        change: ZV,
        retry: cV,
        refresh: bV
      } = (0, qV.g)(fV), LV = (0, hV.k)(), {
        state: nV
      } = PV, eV = (0, tV.useRef)(gV);
      eV.current = gV;
      const sV = XX(null !== (XV = nV.whitelist) && void 0 !== XV ? XV : []),
        UV = null !== nV.whitelist;
      (0, tV.useEffect)((() => {
        const VV = eV.current;
        null !== VV && (VV.visibility !== nV.visibility || UV && XX(VV.whitelist) !== sV) && bV()
      }), [nV.visibility, sV, UV, bV]);
      const CV = async (VV, XV) => {
        let PV = null;
        return await ZV(VV, XV, {
          quiet: !0,
          onAnswer: VV => {
            PV = VV
          }
        }), PV
      }, lV = (VV, XV) => {
        null !== XV && "error" in XV && PV.showStatus(VV, {
          ok: !1,
          text: [SV(XV.error)]
        })
      }, EV = async VV => {
        if (null === gV || VV === gV.visibility) return;
        (0, pV.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: VV
        });
        const XV = "whitelist" === VV ? (0, NV.g)((0, NV.k)(LV.friends, fV, nV.here.map((VV => VV.name))), (0, RV.c)(fV), gV.whitelist) : [],
          PV = await CV({
            setVisibility: VV
          }, (XV => ({
            ...XV,
            visibility: VV
          })));
        lV("mode", PV), null === PV || "error" in PV || await (async VV => {
          for (const XV of (0, NV.o)(VV, oV.D))
            if (!await ZV({
                whitelistAdd: XV
              }, (VV => (0, NV.u)(VV, XV, !0)))) return !1;
          return !0
        })(XV)
      }, OV = (0, tV.useMemo)((() => {
        var VV;
        if (null === gV) return [];
        const XV = null !== (VV = nV.whitelist) && void 0 !== VV ? VV : [];
        return [...XV.filter((VV => (0, NV.n)(gV.whitelist, VV))), ...gV.whitelist.filter((VV => !(0, NV.n)(XV, VV)))]
      }), [gV, nV.whitelist]), FV = PV.statusOf("mode");
      return (0, aV.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, aV.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, aV.jsx)(wV.d, {
            label: SV("worldSocial:whoCanJoin")
          }), null === gV && jV && (0, aV.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, aV.jsx)(TV.d, {})
          }), null === gV && !jV && (0, aV.jsx)(YV.e, {
            className: "SmallTextLight",
            onClick: cV,
            children: SV("worldSocial:loadFailed")
          }), null !== gV && (0, aV.jsx)(GV.d, {
            visibility: gV.visibility,
            onPick: VV => {
              EV(VV)
            }
          }), FV && (0, aV.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, aV.jsx)(iV, {
              status: FV
            })
          }), null !== gV && "private" !== gV.visibility && (0, aV.jsx)(JV.e, {
            worldCode: IV,
            message: null
          })]
        }), "whitelist" === (null === gV || void 0 === gV ? void 0 : gV.visibility) && (0, aV.jsx)(xV, {
          state: nV,
          lobbyName: fV,
          listed: OV,
          isListed: VV => (0, NV.n)(gV.whitelist, VV),
          PU: (VV, XV) => {
            (0, pV.reportAnalyticsClick)(XV ? {
              id: "lobby_manage.whitelist_add",
              value: "rc"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), CV(XV ? {
              whitelistAdd: [VV]
            } : {
              whitelistRemove: VV
            }, (PV => (0, NV.u)(PV, [VV], XV))).then((XV => {
              lV(`whitelist:${VV.toLowerCase()}`, XV)
            }))
          },
          uE: async VV => {
            (0, pV.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const XV = await CV({
              whitelistAdd: [VV]
            }, (XV => (0, NV.u)(XV, [VV], !0)));
            return null === XV ? {
              ok: !1,
              error: SV("worldSocial:changeFailed")
            } : "error" in XV ? {
              ok: !1,
              error: SV(XV.error)
            } : (0, NV.n)(XV.notFound, VV) ? {
              ok: !1,
              error: SV("lobbyManage:noPlayerCalled", {
                playerName: VV
              })
            } : {
              ok: !0
            }
          },
          statusOf: VV => PV.statusOf(`whitelist:${VV.toLowerCase()}`)
        }), "public" === (null === gV || void 0 === gV ? void 0 : gV.visibility) && null !== nV.listing && (0, aV.jsx)(HV, {
          manage: PV,
          listing: nV.listing
        })]
      })
    }

    function tX(VV) {
      var XV;
      let {
        manage: PV,
        lobbyName: tV
      } = VV;
      const {
        t: fV
      } = (0, kV.F)(), {
        state: IV
      } = PV, SV = ZV(), gV = null !== (XV = IV.whitelist) && void 0 !== XV ? XV : [];
      return (0, aV.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, aV.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, aV.jsx)(wV.d, {
            label: fV("worldSocial:whoCanJoin")
          }), (0, aV.jsx)("div", {
            className: "LobbyManageModeText",
            children: fV(`worldSocial:${IV.visibility}`)
          })]
        }), "whitelist" === IV.visibility && IV.you.canEditWhitelist && (0, aV.jsx)(xV, {
          state: IV,
          lobbyName: tV,
          listed: gV,
          isListed: VV => {
            var XV;
            return null !== (XV = SV.get(VV.toLowerCase())) && void 0 !== XV ? XV : (0, NV.n)(gV, VV)
          },
          PU: (VV, XV) => {
            (0, pV.reportAnalyticsClick)(XV ? {
              id: "lobby_manage.whitelist_add",
              value: "rc"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const tV = VV.toLowerCase();
            SV.hold(tV, XV, PV.send(XV ? {
              type: "whitelistAdd",
              names: [VV]
            } : {
              type: "whitelistRemove",
              name: VV
            }, `whitelist:${tV}`))
          },
          uE: async VV => {
            (0, pV.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const XV = await PV.send({
              type: "whitelistAdd",
              names: [VV]
            }, "whitelist-field");
            return XV.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, aV.jsx)(WV.b, {
                text: XV.message
              })
            }
          },
          statusOf: VV => PV.statusOf(`whitelist:${VV.toLowerCase()}`)
        }), "public" === IV.visibility && null !== IV.listing && (0, aV.jsx)(HV, {
          manage: PV,
          listing: IV.listing
        })]
      })
    }
    var pX = PV(6442),
      fX = PV(1646);
    const IX = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const SX = (0, tV.memo)((function(VV) {
      var XV;
      let {
        rule: PV,
        value: tV,
        status: pV,
        pending: fV,
        hiddenNames: IV,
        jD: SV,
        onAction: gV
      } = VV;
      const {
        t: jV
      } = (0, kV.F)(), ZV = VV => SV(PV, VV), cV = (VV, XV) => {
        gV(PV, VV, XV)
      }, bV = KV(jV, PV.label, IV), LV = PV.info ? KV(jV, PV.info, IV) : void 0, TV = PV.placeholder ? KV(jV, PV.placeholder, IV) : void 0, wV = (null !== (XV = PV.options) && void 0 !== XV ? XV : []).map((VV => ({
        value: VV.value,
        label: KV(jV, VV.label, IV)
      }))), nV = Math.max(0, ...wV.map((VV => function(VV) {
        let XV = 0;
        for (const PV of VV) XV += IX.test(PV) ? 2 : 1;
        return XV
      }(VV.label)))), eV = pV && (0, aV.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, aV.jsx)(iV, {
          status: pV
        })
      }), sV = (0, aV.jsxs)("div", {
        className: "SliderText",
        children: [bV, void 0 !== LV && (0, aV.jsx)(fX.d, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: LV
        })]
      });
      return "toggle" === PV.kind ? (0, aV.jsxs)(aV.Fragment, {
        children: [(0, aV.jsx)(pX.b, {
          label: bV,
          checked: !0 === tV,
          circleInfoText: LV,
          disabled: fV,
          onClick: ZV
        }), eV]
      }) : "choice" === PV.kind && wV.length <= 3 ? (0, aV.jsxs)(aV.Fragment, {
        children: [(0, aV.jsx)(pX.d, {
          label: bV,
          options: wV,
          value: String(tV),
          circleInfoText: LV,
          onChange: ZV
        }), eV]
      }) : (0, aV.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [sV, "choice" === PV.kind && (0, aV.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": nV
          },
          children: (0, aV.jsx)(OV.c, {
            options: wV,
            value: String(tV),
            disabled: fV,
            revealOnOpen: !0,
            onChange: VV => {
              ZV(VV.value)
            }
          })
        }), ("number" === PV.kind || "text" === PV.kind) && (0, aV.jsx)(uV, {
          value: null === tV ? "" : String(tV),
          placeholder: TV,
          ariaLabel: bV,
          onSave: VV => {
            const XV = VV.trim(),
              tV = Number(XV);
            return ZV("number" === PV.kind && "" !== XV && Number.isFinite(tV) ? tV : XV)
          }
        }), "action" === PV.kind && (0, aV.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [wV.length > 3 && (0, aV.jsx)(OV.c, {
            options: wV,
            value: {
              value: "",
              label: null !== TV && void 0 !== TV ? TV : bV
            },
            disabled: fV,
            revealOnOpen: !0,
            onChange: VV => {
              cV(VV.value)
            }
          }), wV.length > 0 && wV.length <= 3 && wV.map((VV => (0, aV.jsx)(YV.e, {
            className: "SmallTextLight",
            disabled: fV,
            onClick: () => {
              cV(VV.value)
            },
            children: VV.label
          }, VV.value))), 0 === wV.length && (0, aV.jsx)(YV.e, {
            className: "SmallTextLight",
            disabled: fV,
            onClick: () => {
              cV()
            },
            children: null !== TV && void 0 !== TV ? TV : bV
          })]
        }), "names" === PV.kind && (0, aV.jsx)(gX, {
          names: Array.isArray(tV) ? tV : [],
          pending: fV,
          onAction: cV
        }), eV]
      })
    }));

    function gX(VV) {
      let {
        names: XV,
        pending: PV,
        onAction: pV
      } = VV;
      const {
        t: fV
      } = (0, kV.F)(), IV = (0, tV.useRef)(null), [SV, gV] = (0, tV.useState)(""), jV = () => {
        const VV = SV.trim();
        "" !== VV && (pV(VV, "add"), IV.current && (IV.current.value = ""), gV(""))
      };
      return (0, aV.jsxs)("div", {
        className: "LobbyManageNames",
        children: [XV.map((VV => (0, aV.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, aV.jsx)("span", {
            className: "LobbyManageNameText",
            children: VV
          }), (0, aV.jsx)(YV.e, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: fV("lobbyManage:removeName", {
              name: VV
            }),
            disabled: PV,
            onClick: () => {
              pV(VV, "remove")
            },
            children: (0, aV.jsx)(LV.e, {
              name: "xmark"
            })
          })]
        }, VV))), (0, aV.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, aV.jsx)(dV.c, {
            domRef: IV,
            placeholderText: fV("lobbyManage:namePlaceholder"),
            ariaLabel: fV("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: VV => {
              gV(VV)
            },
            onEnter: jV
          }), (0, aV.jsx)(YV.e, {
            className: "SmallTextLight",
            disabled: PV || "" === SV.trim(),
            onClick: jV,
            children: fV("lobbyManage:addHere")
          })]
        })]
      })
    }
    const jX = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function ZX(VV, XV) {
      return jX.map((PV => {
        let {
          group: tV,
          title: pV
        } = PV;
        const fV = VV.filter((VV => VV.group === tV && void 0 === VV.parent)).map((PV => {
          const tV = !0 === XV(PV) ? VV.filter((VV => VV.parent === PV.key)) : [];
          return {
            rule: PV,
            children: tV
          }
        }));
        return {
          group: tV,
          title: pV,
          items: fV
        }
      }))
    }

    function cX(VV) {
      return VV.flatMap((VV => {
        let {
          items: XV
        } = VV;
        return XV.flatMap((VV => {
          let {
            rule: XV,
            children: PV
          } = VV;
          return [XV, ...PV]
        }))
      }))
    }

    function bX(VV) {
      let {
        manage: XV,
        rowsShown: PV
      } = VV;
      const {
        t: fV
      } = (0, kV.F)(), IV = (0, sV.h)("hiddenPlayerNames"), {
        rules: SV
      } = XV.state, gV = ZV(), jV = VV => {
        const XV = gV.get(VV.key);
        return void 0 === XV ? VV.value : XV
      }, cV = ZX(SV, jV), [bV] = (0, tV.useState)((() => cX(cV).map((VV => VV.key)))), LV = PV === 1 / 0 ? null : new Set(bV.slice(0, PV)), TV = VV => null === LV || LV.has(VV.key), {
        hold: nV
      } = gV, eV = (0, tV.useCallback)(((VV, PV) => {
        (0, pV.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: VV.key
        });
        const tV = XV.send({
          type: "setRule",
          key: VV.key,
          value: PV
        }, `rule:${VV.key}`);
        return nV(VV.key, PV, tV), tV
      }), [XV, nV]), YV = (0, tV.useCallback)(((VV, PV, tV) => {
        (0, pV.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: VV.key
        }), XV.send({
          type: "ruleAction",
          key: VV.key,
          ...void 0 === PV ? {} : {
            arg: PV
          },
          ...void 0 === tV ? {} : {
            op: tV
          }
        }, `rule:${VV.key}`, void 0 === tV ? fV("lobbyManage:setJustNow") : void 0)
      }), [XV, fV]), UV = VV => {
        const PV = `rule:${VV.key}`;
        return (0, aV.jsx)(SX, {
          rule: VV,
          value: jV(VV),
          status: XV.statusOf(PV),
          pending: XV.isPending(PV),
          hiddenNames: IV,
          jD: eV,
          onAction: YV
        }, VV.key)
      };
      return (0, aV.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: cV.map((VV => {
          let {
            group: XV,
            title: PV,
            items: pV
          } = VV;
          const IV = pV.filter((VV => {
            let {
              rule: XV
            } = VV;
            return TV(XV)
          }));
          return 0 === IV.length ? null : (0, aV.jsxs)(tV.Fragment, {
            children: [(0, aV.jsx)(wV.d, {
              label: fV(PV)
            }), IV.map((VV => {
              let {
                rule: XV,
                children: PV
              } = VV;
              return 0 === PV.length ? UV(XV) : (0, aV.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [UV(XV), PV.filter(TV).map(UV)]
              }, XV.key)
            }))]
          }, XV)
        }))
      })
    }
    const kX = {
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
      LX = 5,
      TX = (0, tV.memo)((function(VV) {
        let {
          page: XV,
          manage: PV,
          leaderboard: pV,
          focusRequest: fV,
          onFocused: IV,
          ruleRowsShown: SV
        } = VV;
        return "leaderboard" === XV ? (0, aV.jsx)(tV.Suspense, {
          fallback: (0, aV.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, aV.jsx)(TV.d, {})
          }),
          children: pV
        }) : "joining" === XV ? (0, aV.jsx)(VX, {
          manage: PV
        }) : "rules" === XV ? (0, aV.jsx)(bX, {
          manage: PV,
          rowsShown: SV
        }) : (0, aV.jsx)(QV, {
          manage: PV,
          focusRequest: fV,
          onFocused: IV
        })
      }));

    function wX(VV) {
      let {
        page: XV
      } = VV;
      const {
        t: PV
      } = (0, kV.F)(), tV = kX[XV];
      return (0, aV.jsxs)(aV.Fragment, {
        children: [(0, aV.jsx)(LV.e, {
          name: tV.icon
        }), " ", (0, aV.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: PV(tV.title)
        })]
      })
    }

    function nX(VV) {
      var XV;
      const {
        t: PV
      } = (0, kV.F)(), {
        pages: fV,
        landing: IV
      } = VV, gV = (0, tV.useRef)(null), jV = (0, tV.useRef)(null), ZV = (0, tV.useRef)(null), cV = (0, tV.useRef)(new Map), [LV, TV] = (0, tV.useState)(null), sV = (0, tV.useRef)(LV), YV = (0, tV.useRef)(0), [UV, CV] = (0, tV.useState)(fV[0]), lV = null !== LV && void 0 !== LV ? LV : fV.includes(UV) ? UV : fV[0], [EV] = (0, tV.useState)(null !== (XV = null === IV || void 0 === IV ? void 0 : IV.page) && void 0 !== XV ? XV : null), OV = null !== EV && fV.includes(EV) ? [EV, ...fV.filter((VV => VV !== EV))] : fV, [FV] = (0, tV.useState)((() => {
        const XV = cX(ZX(VV.manage.state.rules, (VV => VV.value)));
        return Math.max(1, Math.ceil(XV.length / LX))
      })), KV = OV.flatMap((VV => "rules" === VV ? Array(FV).fill(VV) : [VV])), rV = function(VV, XV) {
        const [PV, pV] = (0, tV.useState)(VV), fV = PV >= XV;
        return fV && PV !== 1 / 0 && pV(1 / 0), (0, tV.useLayoutEffect)((() => {
          if (fV) return;
          let VV = !0;
          return (0, eV.d)().then((() => {
            VV && pV((VV => VV + 1))
          })), () => {
            VV = !1
          }
        }), [PV, fV]), fV ? 1 / 0 : PV
      }(1, KV.length), WV = KV.slice(0, rV), dV = new Set(WV), iV = rV < KV.length, zV = iV ? WV.filter((VV => "rules" === VV)).length * LX : 1 / 0, uV = (0, tV.useRef)(VV.focusRequest);
      uV.current = VV.focusRequest;
      const vV = VV => {
          sV.current = VV, TV(VV)
        },
        DV = () => {
          var VV, XV;
          gV.current.style.scrollPaddingTop = `${null!==(VV=null===(XV=ZV.current)||void 0===XV?void 0:XV.offsetHeight)&&void 0!==VV?VV:0}px`
        },
        BV = VV => {
          const XV = gV.current,
            PV = cV.current.get(VV);
          if (void 0 === PV) return;
          const tV = document.activeElement,
            pV = uV.current,
            fV = null === pV ? null : PV.querySelector(`[data-lobby-manage-row="${CSS.escape(pV.name)}"]`);
          DV(), tV instanceof HTMLElement && null !== fV && void 0 !== fV && fV.contains(tV) ? tV.scrollIntoView({
            block: "center"
          }) : null === PV.previousElementSibling ? XV.scrollTop = 0 : PV.scrollIntoView({
            block: "start"
          }), YV.current = XV.scrollTop
        },
        QV = VV => {
          (0, pV.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: VV
          }), vV(VV), BV(VV)
        },
        oV = () => {
          var VV, XV;
          const PV = gV.current,
            tV = PV.getBoundingClientRect().top + (null !== (VV = null === (XV = ZV.current) || void 0 === XV ? void 0 : XV.offsetHeight) && void 0 !== VV ? VV : 0),
            pV = fV.map((VV => {
              var XV, PV;
              return (null !== (XV = null === (PV = cV.current.get(VV)) || void 0 === PV ? void 0 : PV.getBoundingClientRect().top) && void 0 !== XV ? XV : 1 / 0) - tV
            })),
            IV = !iV && PV.scrollTop + PV.clientHeight >= PV.scrollHeight - 1;
          CV(fV[(0, SV.i)(pV, IV)])
        },
        hV = () => {
          null !== sV.current && (vV(null), oV())
        };
      (0, tV.useLayoutEffect)((() => {
        null !== IV && fV.includes(IV.page) && QV(IV.page)
      }), [null === IV || void 0 === IV ? void 0 : IV.seq]), (0, tV.useLayoutEffect)((() => {
        null === sV.current || fV.includes(sV.current) || hV()
      }));
      const {
        onFocused: qV
      } = VV, GV = (0, tV.useCallback)((VV => {
        null !== sV.current && BV(sV.current), qV(VV)
      }), [qV]);
      (0, tV.useLayoutEffect)((() => {
        const VV = sV.current;
        null !== VV && (!iV || fV.indexOf(KV[rV - 1]) < fV.indexOf(VV)) && BV(VV)
      }), [rV]), (0, tV.useEffect)((() => {
        const VV = new ResizeObserver((() => {
          null !== sV.current ? BV(sV.current) : DV()
        }));
        return VV.observe(gV.current), VV.observe(jV.current), () => {
          VV.disconnect()
        }
      }), []), (0, tV.useLayoutEffect)((() => {
        const VV = ZV.current,
          XV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".SegmentedToggleOptionSelected");
        XV && (VV.scrollLeft = Math.min(XV.offsetLeft, Math.max(VV.scrollLeft, XV.offsetLeft + XV.offsetWidth - VV.clientWidth)))
      }), [lV]);
      return (0, aV.jsxs)("div", {
        ref: gV,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === sV.current ? oV() : Math.abs(gV.current.scrollTop - YV.current) > 1 && hV()
        },
        onClick: VV => {
          var XV;
          null !== (XV = ZV.current) && void 0 !== XV && XV.contains(VV.target) || hV()
        },
        onFocus: VV => {
          var XV;
          const PV = null === sV.current ? null : cV.current.get(sV.current);
          !PV || PV.contains(VV.target) || null !== (XV = ZV.current) && void 0 !== XV && XV.contains(VV.target) || hV()
        },
        children: [fV.length > 1 && (0, aV.jsx)("div", {
          ref: ZV,
          className: "LobbyManageChips",
          children: (0, aV.jsx)(nV.d, {
            options: fV.map((VV => ({
              value: VV,
              label: (0, aV.jsx)(wX, {
                page: VV
              }),
              ariaLabel: PV(kX[VV].title)
            }))),
            value: lV,
            padTabs: "2",
            ariaLabel: PV("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: QV
          })
        }), (0, aV.jsx)("div", {
          ref: jV,
          className: bV()("LobbyManageInner", {
            Staging: iV
          }),
          children: fV.filter((VV => dV.has(VV))).map((XV => {
            const PV = XV === LV;
            return (0, aV.jsxs)("section", {
              ref: VV => {
                VV ? cV.current.set(XV, VV) : cV.current.delete(XV)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": PV || void 0,
              children: [fV.length > 1 && (0, aV.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": PV || void 0,
                "data-pad-unavailable": PV || void 0,
                children: (0, aV.jsx)(wV.d, {
                  label: (0, aV.jsx)(wX, {
                    page: XV
                  })
                })
              }), (0, aV.jsx)(TX, {
                page: XV,
                manage: VV.manage,
                leaderboard: VV.leaderboard,
                focusRequest: VV.focusRequest,
                onFocused: GV,
                ruleRowsShown: "rules" === XV ? zV : 1 / 0
              })]
            }, XV)
          }))
        })]
      })
    }

    function eX(VV) {
      return void 0 === (null === VV || void 0 === VV ? void 0 : VV.page) ? null : {
        page: VV.page,
        seq: VV.seq
      }
    }

    function sX(VV) {
      let {
        leaderboard: XV
      } = VV;
      const PV = function() {
          const VV = (0, gV.k)("lobbyManage"),
            [XV, PV] = (0, tV.useReducer)((VV => VV + 1), 0),
            [pV] = (0, tV.useState)((() => new jV.b(PV)));
          return (0, tV.useEffect)((() => {
            const VV = pV.nextDeadline();
            if (null === VV) return;
            const XV = setTimeout((() => {
              pV.expire(Date.now()), PV()
            }), Math.max(0, VV - Date.now()));
            return () => {
              clearTimeout(XV)
            }
          })), (0, tV.useMemo)((() => null === VV ? null : {
            state: VV,
            send: (VV, XV, tV) => {
              const fV = pV.send(VV, XV, null !== tV && void 0 !== tV ? tV : null);
              return PV(), fV
            },
            statusOf: VV => pV.statusOf(VV, Date.now()),
            showStatus: (VV, XV) => {
              pV.show(VV, XV)
            },
            isPending: VV => pV.isPending(VV)
          }), [VV, XV, pV])
        }(),
        ZV = (0, SV.j)((0, fV.b)()),
        cV = (0, IV.n)(),
        [bV, kV] = (0, tV.useState)((() => eX(cV))),
        [LV, TV] = (0, tV.useState)(null);
      return (0, tV.useEffect)((() => {
        null === cV && (0, pV.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, tV.useEffect)((() => {
        null !== cV && (kV((VV => (null === VV || void 0 === VV ? void 0 : VV.seq) === cV.seq ? VV : eX(cV))), void 0 !== cV.focusName && "players" === cV.page ? TV({
          name: cV.focusName,
          seq: cV.seq
        }) : (0, IV.k)(cV.seq))
      }), [null === cV || void 0 === cV ? void 0 : cV.seq]), null === PV ? null : (0, aV.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, aV.jsx)(nX, {
          pages: (0, SV.f)(PV.state, ZV),
          manage: PV,
          leaderboard: XV,
          focusRequest: LV,
          onFocused: IV.k,
          landing: bV
        })
      })
    }
  },
  39471: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV,
      f: () => gV
    });
    var tV = PV(1763),
      pV = PV(2323),
      fV = PV(2298);
    const IV = 1e4;
    let SV = 0;

    function gV(VV) {
      const XV = ++SV;
      return new Promise((PV => {
        const SV = XV => {
            gV(), clearTimeout(jV), !1 === (null === XV || void 0 === XV ? void 0 : XV.ok) && (0, tV.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: VV.type
            }), PV(XV)
          },
          gV = pV.c.subscribe("lobbyManage", (VV => {
            const PV = function(VV, XV) {
              var PV;
              return null !== (PV = null === VV || void 0 === VV ? void 0 : VV.results.find((VV => VV.requestId === XV))) && void 0 !== PV ? PV : null
            }(VV, XV);
            null !== PV && SV(PV)
          })),
          jV = setTimeout((() => {
            SV(null)
          }), IV);
        fV.gameBridge.send("lobbyManage", {
          ...VV,
          requestId: XV
        })
      }))
    }
    const jV = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class ZV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gV;
        this.onChange = VV, this.sendAction = XV, this.pending = new Map, this.statuses = new Map
      }
      send(VV, XV, PV) {
        var tV;
        return this.statuses.delete(XV), this.pending.set(XV, (null !== (tV = this.pending.get(XV)) && void 0 !== tV ? tV : 0) + 1), this.sendAction(VV).then((VV => {
          var tV;
          const pV = null !== VV && void 0 !== VV ? VV : {
              requestId: -1,
              ok: !1,
              message: jV
            },
            fV = (null !== (tV = this.pending.get(XV)) && void 0 !== tV ? tV : 1) - 1;
          fV > 0 ? this.pending.set(XV, fV) : this.pending.delete(XV);
          const IV = !pV.ok || pV.message.length > 0 ? pV.message : null === PV ? null : [PV];
          return null !== IV && this.statuses.set(XV, {
            ok: pV.ok,
            text: IV,
            until: Date.now() + 4e3
          }), this.onChange(), pV
        }))
      }
      show(VV, XV) {
        this.statuses.set(VV, {
          ...XV,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(VV) {
        for (const [XV, PV] of this.statuses) PV.until <= VV && this.statuses.delete(XV)
      }
      nextDeadline() {
        let VV = null;
        for (const PV of this.statuses.values()) {
          var XV;
          VV = Math.min(null !== (XV = VV) && void 0 !== XV ? XV : 1 / 0, PV.until)
        }
        return VV
      }
      statusOf(VV, XV) {
        const PV = this.statuses.get(VV);
        return !PV || PV.until <= XV ? null : {
          ok: PV.ok,
          text: PV.text
        }
      }
      isPending(VV) {
        return this.pending.has(VV)
      }
    }
  },
  39475: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      g: () => cV,
      k: () => ZV,
      l: () => jV,
      o: () => IV,
      r: () => tV,
      t: () => fV
    });
    const tV = 2;

    function pV(VV, XV, PV) {
      const tV = VV.filter((VV => VV.name !== XV)),
        pV = tV.filter((VV => "none" === VV.role)).sort(((VV, XV) => XV.at - VV.at)),
        fV = tV.filter((VV => "none" !== VV.role)).sort(((VV, XV) => PV.indexOf(VV.role) - PV.indexOf(XV.role) || XV.at - VV.at));
      return [...VV.some((VV => VV.name === XV)) && null !== XV ? [XV] : [], ...[...pV, ...fV].map((VV => VV.name))]
    }

    function fV(VV, XV) {
      const PV = VV.banned.map((VV => VV.name)),
        tV = new Set(PV);
      return {
        here: pV(VV.here, XV, VV.roles.map((VV => VV.role))),
        away: VV.away.filter((VV => !tV.has(VV.name))).map((VV => VV.name)),
        banned: PV
      }
    }

    function IV(VV, XV, PV) {
      const tV = new Set([...VV.here, ...VV.away, ...VV.banned]),
        pV = fV(XV, PV),
        IV = XV => {
          const PV = pV[XV].filter((VV => !tV.has(VV)));
          for (const VV of PV) tV.add(VV);
          return [...VV[XV], ...PV]
        };
      return {
        here: IV("here"),
        away: IV("away"),
        banned: IV("banned")
      }
    }

    function SV(VV, XV) {
      const PV = VV.here.find((VV => VV.name === XV));
      if (PV) return {
        section: "here",
        player: PV
      };
      const tV = VV.banned.find((VV => VV.name === XV));
      if (tV) return {
        section: "banned",
        bannedAt: tV.at
      };
      const pV = VV.away.find((VV => VV.name === XV));
      return pV ? {
        section: "away",
        player: pV
      } : {
        section: "gone"
      }
    }
    const gV = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function jV(VV) {
      const XV = VV.can.roles.filter((XV => "none" !== XV || "none" !== VV.role));
      return XV.some((XV => XV !== VV.role)) ? XV : []
    }

    function ZV(VV, XV) {
      if ("banned" === VV.section) return {
        ...gV,
        unban: !0
      };
      if ("gone" === VV.section) return gV;
      const {
        player: PV
      } = VV, tV = "here" === VV.section, pV = jV(PV), fV = tV && XV && null !== PV.gamemode && PV.can.gamemode;
      return {
        gamemode: fV,
        roles: pV,
        fixedRole: 0 !== pV.length || "none" === PV.role && !fV ? null : PV.role,
        kick: tV && PV.can.kick,
        ban: PV.can.ban,
        unban: !1
      }
    }

    function cV(VV, XV) {
      return VV.here.filter((VV => VV.name !== XV && "none" === VV.role && VV.can.kick)).length
    }
  },
  39662: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => cV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(1982),
      SV = PV(1736),
      gV = PV(1593),
      jV = PV(1596),
      ZV = PV(1452);

    function cV(VV) {
      let {
        label: XV,
        icon: PV,
        placeholder: pV,
        onSubmit: cV
      } = VV;
      const bV = (0, tV.useRef)(null),
        [kV, LV] = (0, tV.useState)(""),
        [TV, wV] = (0, tV.useState)("Enter"),
        [nV, eV] = (0, tV.useState)(null);
      (0, tV.useEffect)((() => {
        if ("Success" !== TV && "Error" !== TV) return;
        const VV = setTimeout((() => {
          "Success" === TV && bV.current && (bV.current.value = "", LV("")), wV("Enter")
        }), "Success" === TV ? 1e3 : 4e3);
        return () => {
          clearTimeout(VV)
        }
      }), [TV]);
      const sV = () => {
        const VV = kV.trim();
        "" !== VV && "Enter" === TV && (wV("Loading"), cV(VV).then((VV => {
          bV.current && ("error" in VV ? null === VV.error ? wV("Enter") : (eV(VV.error), wV("Error")) : wV("Success"))
        })))
      };
      return (0, ZV.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: VV => {
          VV.target === bV.current && "Escape" !== VV.key && VV.stopPropagation()
        },
        children: [(0, ZV.jsxs)("div", {
          className: fV()("AddFriendBodyOverlay", `AddFriendBodyOverlay${TV}`),
          children: ["Loading" === TV && (0, ZV.jsx)(gV.d, {}), "Success" === TV && (0, ZV.jsx)(jV.e, {
            name: "check"
          }), "Error" === TV && nV]
        }), (0, ZV.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, ZV.jsx)(IV.c, {
            className: "PlayerSearchInput",
            domRef: bV,
            maxLength: 32,
            placeholderText: pV,
            ariaLabel: pV,
            stopPropagation: !1,
            onValueChange: VV => {
              LV(VV)
            },
            onEnter: sV
          }), (0, ZV.jsxs)(SV.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== TV || "" === kV.trim(),
            onClick: sV,
            children: [(0, ZV.jsx)(jV.e, {
              name: PV
            }), " ", XV]
          })]
        })]
      })
    }
  },
  39649: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => cV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(1338),
      SV = PV(1596),
      gV = PV(1452);
    const jV = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      ZV = ["unlisted", "public", "whitelist", "private"];

    function cV(VV) {
      let {
        visibility: XV,
        onPick: PV
      } = VV;
      const {
        t: pV
      } = (0, IV.F)(), cV = (0, tV.useRef)([]);
      return (0, gV.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": pV("worldSocial:whoCanJoin"),
        children: ZV.map(((VV, tV) => {
          const IV = VV === XV;
          return (0, gV.jsxs)("button", {
            ref: VV => {
              cV.current[tV] = VV
            },
            type: "button",
            className: fV()("WorldSocialTile", {
              WorldSocialTileSelected: IV
            }),
            "aria-pressed": IV,
            tabIndex: IV ? 0 : -1,
            onKeyDown: VV => {
              ((VV, XV) => {
                const PV = "ArrowRight" === VV.key || "ArrowDown" === VV.key ? 1 : "ArrowLeft" === VV.key || "ArrowUp" === VV.key ? -1 : 0;
                var tV;
                0 !== PV && (VV.preventDefault(), null === (tV = cV.current[(XV + PV + ZV.length) % ZV.length]) || void 0 === tV || tV.focus())
              })(VV, tV)
            },
            onClick: () => {
              PV(VV)
            },
            children: [(0, gV.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, gV.jsx)(SV.e, {
                name: jV[VV]
              })
            }), (0, gV.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, gV.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: pV(`worldSocial:${VV}`)
              }), (0, gV.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: pV(`worldSocial:${VV}Description`)
              })]
            })]
          }, VV)
        }))
      })
    }
  },
  39660: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV
    });
    var tV = PV(1338),
      pV = PV(4093),
      fV = PV(5604),
      IV = PV(1452);

    function SV(VV) {
      let {
        rc: XV,
        children: PV,
        ...SV
      } = VV;
      const {
        t: gV
      } = (0, tV.F)();
      return (0, IV.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          XV.onChange(!XV.on)
        },
        children: (0, IV.jsx)(pV.h, {
          ...SV,
          opensProfileCard: !1,
          children: (0, IV.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: VV => {
              VV.stopPropagation()
            },
            children: [PV, (0, IV.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, IV.jsx)(fV.c, {
                checked: XV.on,
                disabled: !1,
                ariaLabel: gV("worldSocial:letJoin", {
                  playerName: SV.playerSocialPreview.name
                }),
                onChange: VV => {
                  XV.onChange(VV.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  39640: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => LV
    });
    var tV = PV(70),
      pV = PV(1338),
      fV = PV(2219),
      IV = PV(112),
      SV = PV(24),
      gV = PV(1763),
      jV = PV(4132),
      ZV = PV(36313),
      cV = PV(1736),
      bV = PV(1596),
      kV = PV(1452);

    function LV(VV) {
      let {
        worldCode: XV,
        message: PV
      } = VV;
      const {
        t: LV
      } = (0, pV.F)(), {
        isTouchScreen: TV
      } = (0, SV.k)(["isTouchScreen"]), wV = IV.featureFlags.canUseInviteLinks, nV = (0, ZV.g)(wV && null === PV), [eV, sV] = (0, jV.h)(), YV = (0, tV.useRef)(null);
      if (null !== PV) return (0, kV.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, kV.jsx)(bV.e, {
          name: "lock"
        }), (0, kV.jsx)("span", {
          children: PV
        })]
      });
      const UV = wV ? nV : XV,
        CV = TV && wV && (0, jV.d)();
      return (0, kV.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!wV && (0, kV.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: LV("worldSocial:worldCode")
        }), (0, kV.jsx)("input", {
          ref: YV,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== UV && void 0 !== UV ? UV : "",
          "aria-label": LV(wV ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: VV => {
            VV.currentTarget.select()
          }
        }), (0, kV.jsxs)(cV.d, {
          className: "WorldSocialCopy",
          disabled: null === UV,
          onClick: () => {
            null !== UV && (0, jV.f)(UV, {
              useShareSheet: CV,
              onOutcome: VV => {
                if ((0, gV.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== VV || wV ? VV : "code"
                  }), "copied" === VV) sV();
                else if ("failed" === VV) {
                  var XV;
                  null === (XV = YV.current) || void 0 === XV || XV.focus(), fV.i.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, kV.jsx)(bV.e, {
            name: eV ? "check" : CV ? "up-from-bracket" : "copy"
          }), " ", LV(eV ? "general:copied" : CV ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  39654: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => kV,
      g: () => bV,
      i: () => cV
    });
    var tV = PV(663),
      pV = PV(1338),
      fV = PV(1953),
      IV = PV(4093),
      SV = PV(4042),
      gV = PV(1736),
      jV = PV(39660),
      ZV = PV(1452);

    function cV(VV, XV) {
      var PV;
      return {
        isError: !1,
        name: VV,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== XV && void 0 !== XV ? XV : {},
        nameColour: null !== (PV = null === XV || void 0 === XV ? void 0 : XV.nameColour) && void 0 !== PV ? PV : tV.c,
        location: {
          status: "offline"
        }
      }
    }

    function bV(VV) {
      let {
        player: XV,
        isFriend: PV = !1,
        status: tV,
        showLocation: gV = void 0 === tV,
        rc: cV,
        onSendFriendRequest: bV,
        actions: kV,
        zIndex: LV
      } = VV;
      const {
        t: TV
      } = (0, pV.F)();
      let wV = tV;
      null !== cV && void 0 !== cV && cV.on && (wV = (0, ZV.jsxs)(ZV.Fragment, {
        children: [null !== tV && void 0 !== tV ? tV : (0, ZV.jsx)(SV.e, {
          socialPreview: XV
        }), (0, ZV.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", TV("worldSocial:canJoin")]
        })]
      }));
      const nV = {
        playerSocialPreview: XV,
        isFriend: PV,
        hideFriendBadge: !0,
        onFriendRemoved: PV ? VV => {
          fV.e.removeFriendFromState(VV)
        } : void 0,
        status: wV,
        showLocation: gV,
        onSendFriendRequest: bV,
        zIndex: LV
      };
      return cV ? (0, ZV.jsx)(jV.e, {
        ...nV,
        rc: cV,
        children: kV
      }) : (0, ZV.jsx)(IV.h, {
        ...nV,
        opensProfileCard: !1,
        children: kV || void 0
      })
    }

    function kV(VV) {
      let {
        row: XV,
        rc: PV,
        canInvite: tV,
        invited: fV,
        onInvite: IV,
        zIndex: SV
      } = VV;
      const {
        t: jV
      } = (0, pV.F)(), cV = "online" === XV.place ? gV.d : gV.e;
      return (0, ZV.jsx)(bV, {
        player: XV.friend,
        isFriend: !0,
        status: "here" === XV.place ? jV("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        rc: PV,
        zIndex: SV,
        actions: tV && (0, ZV.jsx)(cV, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: fV,
          onClick: IV,
          ariaLabel: `${jV("worldSocial:invite")} ${XV.friend.name}`,
          children: jV(fV ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  39626: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV,
      e: () => IV,
      g: () => jV
    });
    var tV = PV(70),
      pV = PV(5901),
      fV = PV(2219);

    function IV(VV) {
      const XV = {
        lobbyName: VV,
        answer: null,
        response: pV.d.getSocialSettings(VV)
      };
      return XV.response.then((VV => {
        XV.answer = VV
      })), XV
    }
    const SV = new Map;

    function gV(VV) {
      SV.set(VV.lobbyName, VV)
    }

    function jV(VV) {
      const [XV] = (0, tV.useState)((() => function(VV) {
        var XV;
        const PV = null !== (XV = SV.get(VV)) && void 0 !== XV ? XV : null;
        return null !== PV && void 0 !== PV && PV.answer && "error" in PV.answer ? null : PV
      }(VV))), [PV, IV] = (0, tV.useState)((() => null !== XV && void 0 !== XV && XV.answer && "settings" in XV.answer ? XV.answer.settings : null)), [gV, jV] = (0, tV.useState)(!0), [ZV, cV] = (0, tV.useState)(null !== PV), bV = (0, tV.useRef)(PV);
      bV.current = PV;
      const kV = (0, tV.useRef)(0),
        LV = (0, tV.useRef)(0),
        TV = (0, tV.useRef)(!1),
        wV = (0, tV.useRef)(!0),
        nV = (0, tV.useCallback)((async XV => {
          const PV = ++kV.current,
            tV = await (null !== XV && void 0 !== XV ? XV : pV.d.getSocialSettings(VV));
          wV.current && PV === kV.current && (cV(!0), jV(!1), "error" in tV || IV(tV.settings))
        }), [VV]),
        eV = (0, tV.useCallback)((() => {
          jV(!0), nV()
        }), [nV]),
        sV = (0, tV.useCallback)((() => {
          LV.current > 0 ? TV.current = !0 : nV()
        }), [nV]);
      (0, tV.useEffect)((() => (wV.current = !0, SV.delete(VV), jV(!0), nV(null === XV || void 0 === XV ? void 0 : XV.response), () => {
        wV.current = !1
      })), [nV, VV, XV]);
      const YV = VV => {
        kV.current++, jV(!1), bV.current = VV, IV(VV)
      };
      return {
        settings: PV,
        loading: gV,
        answered: ZV,
        retry: eV,
        refresh: sV,
        change: async function(XV, PV) {
          let {
            quiet: tV = !1,
            onAnswer: IV
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const SV = bV.current;
          if (null === SV) return !1;
          YV(PV(SV)), LV.current > 0 && (TV.current = !0), LV.current++;
          const gV = await pV.d.setSocialSettings(VV, XV);
          LV.current--;
          const jV = !("error" in gV);
          if (!wV.current) return jV;
          if (null === IV || void 0 === IV || IV(gV), tV);
          else if ("error" in gV) fV.i.showMessage({
            translationKey: gV.error
          });
          else
            for (const VV of gV.notFound) fV.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: VV
              }
            });
          if (LV.current > 0) return jV;
          const ZV = TV.current;
          return TV.current = !1, !ZV && "settings" in gV ? YV(gV.settings) : (ZV || YV(SV), nV()), jV
        }
      }
    }
  },
  39666: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      e: () => fV
    });
    var tV = PV(185);
    const pV = new Map;

    function fV(VV, XV) {
      var PV;
      const tV = null !== (PV = pV.get(VV)) && void 0 !== PV ? PV : new Map;
      tV.set(XV, Date.now()), pV.set(VV, tV)
    }

    function IV(VV) {
      const XV = pV.get(VV);
      if (!XV) return [];
      const PV = Date.now();
      for (const [pV, fV] of XV) PV - fV >= tV.s && XV.delete(pV);
      return [...XV.keys()]
    }
  },
  39635: (VV, XV, PV) => {
    function tV(VV, XV) {
      const PV = XV.toLowerCase();
      for (const tV of VV)
        if (tV.toLowerCase() === PV) return !0;
      return !1
    }

    function pV(VV, XV, PV) {
      const pV = [],
        fV = [],
        IV = [];
      for (const SV of VV) !SV.isError && SV.name && ("inGame" === SV.location.status && SV.location.inLobbyName === XV || tV(PV, SV.name) ? fV.push({
        friend: SV,
        place: "here"
      }) : "offline" === SV.location.status ? IV.push({
        friend: SV,
        place: "offline"
      }) : pV.push({
        friend: SV,
        place: "online"
      }));
      return [...pV, ...fV, ...IV]
    }

    function fV(VV, XV, PV) {
      const pV = [],
        fV = VV.flatMap((VV => "here" === VV.place ? [VV.friend.name] : []));
      for (const IV of [...fV, ...XV]) tV(pV, IV) || tV(PV, IV) || pV.push(IV);
      return pV
    }

    function IV(VV, XV) {
      return null === VV || void 0 === VV || !VV.canManage || tV(VV.whitelist, XV) ? "none" : "whitelist" === VV.visibility ? "required" : "quiet"
    }

    function SV(VV) {
      if (null === VV) return !0;
      const {
        visibility: XV
      } = VV;
      return "public" === XV || "unlisted" === XV || "whitelist" === XV && VV.canManage
    }

    function gV(VV, XV, PV) {
      if (PV) {
        const PV = XV.filter((XV => !tV(VV.whitelist, XV)));
        return {
          ...VV,
          whitelist: [...VV.whitelist, ...PV]
        }
      }
      return {
        ...VV,
        whitelist: VV.whitelist.filter((VV => !tV(XV, VV)))
      }
    }

    function jV(VV, XV) {
      const PV = [];
      for (let tV = 0; tV < VV.length; tV += XV) PV.push(VV.slice(tV, tV + XV));
      return PV
    }
    PV.d(XV, {
      d: () => SV,
      g: () => fV,
      k: () => pV,
      n: () => tV,
      o: () => jV,
      r: () => IV,
      u: () => gV
    })
  },
  39895: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(70),
      pV = PV(3727);

    function fV() {
      const VV = (0, pV.k)("lobbyLeaderboardInfo");
      return (0, tV.useMemo)((() => function(VV) {
        if (null === VV) return null;
        const XV = Object.entries(VV),
          PV = XV.filter((VV => {
            let [, XV] = VV;
            return void 0 !== XV
          }));
        if (PV.length === XV.length) return VV;
        const tV = Object.fromEntries(PV),
          pV = Object.keys(VV).filter((VV => !Object.hasOwn(tV, VV)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${pV.join(", ")}`), tV
      }(VV)), [VV])
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);