export const id = 295;
export const ids = [295];
export const modules = {
  45797: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      LobbyManageView: () => Xn
    });
    var tN = eN(77),
      ON = eN(1842),
      VN = eN(41168),
      uN = eN(4024),
      KN = eN(4029),
      HN = eN(4004),
      FN = eN(40639);

    function fN() {
      const [NN, nN] = (0, tN.useState)(new Map);
      return {
        get: nN => NN.get(nN),
        hold: (0, tN.useCallback)(((NN, eN, tN) => {
          nN((nN => new Map(nN).set(NN, eN))), tN.then((() => {
            nN((nN => {
              const eN = new Map(nN);
              return eN.delete(NN), eN
            }))
          }))
        }), [])
      }
    }
    var rN = eN(1354),
      dN = eN.n(rN),
      LN = eN(1441),
      BN = eN(1709),
      jN = eN(1811),
      TN = eN(5065),
      hN = eN(4695),
      RN = eN(5911);
    var XN = eN(2502),
      YN = eN(1797),
      gN = eN(40647),
      JN = eN(4940),
      iN = eN(5074),
      wN = eN(40919),
      ZN = eN(5573),
      bN = eN(448);

    function GN(NN, nN, eN) {
      return nN.map((nN => {
        if ("string" === typeof nN) return nN;
        const tN = "str" in nN ? nN.str : nN;
        return "string" === typeof tN ? tN : "entityName" in tN ? tN.entityName : "translationKey" in tN ? NN(tN.translationKey, (0, LN.n)(tN.params, eN)) : ""
      })).join("")
    }

    function sN(NN, nN, eN, tN, ON) {
      return ON - tN < 6e4 ? NN(`${eN}JustNow`) : NN(eN, {
        time: (0, bN.qb)((0, LN.l)(nN, eN), tN, ON)
      })
    }
    var cN = eN(2386),
      oN = eN(2092),
      yN = eN(1521);

    function CN(NN) {
      let {
        status: nN
      } = NN;
      return (0, yN.jsx)("span", {
        className: dN()("LobbyManageStatus", {
          LobbyManageStatusRefused: !nN.ok
        }),
        children: (0, yN.jsx)(cN.b, {
          text: nN.text
        })
      })
    }

    function MN(NN) {
      let {
        names: nN,
        cap: eN,
        filterFrom: ON,
        moreLabel: VN,
        reveal: uN = null,
        renderRow: KN
      } = NN;
      const {
        t: HN
      } = (0, LN.D)(), [FN, fN] = (0, tN.useState)(!1), [rN, dN] = (0, tN.useState)(""), jN = FN || null !== uN && nN.indexOf(uN) >= eN, hN = (jN || nN.length <= eN) && null !== ON && nN.length > ON, RN = rN.trim().toLowerCase();
      let XN = jN ? nN : nN.slice(0, eN);
      return hN && "" !== RN && (XN = XN.filter((NN => NN.toLowerCase().includes(RN)))), (0, yN.jsxs)(yN.Fragment, {
        children: [hN && (0, yN.jsx)(oN.d, {
          className: "LobbyManageFilter",
          placeholderText: HN("lobbyManage:findName"),
          ariaLabel: HN("lobbyManage:findName"),
          onValueChange: NN => {
            dN(NN)
          }
        }), XN.length > 0 && (0, yN.jsx)("div", {
          className: "PlayerRows",
          children: XN.map(((NN, nN) => KN(NN, XN.length - nN)))
        }), !jN && nN.length > eN && (0, yN.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, yN.jsx)(TN.d, {
            label: (0, yN.jsxs)(yN.Fragment, {
              children: [VN, " ", (0, yN.jsx)(BN.d, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              fN(!0)
            }
          })
        })]
      })
    }

    function DN(NN) {
      let {
        value: nN,
        placeholder: eN,
        ariaLabel: ON,
        maxLength: VN,
        wide: uN = !1,
        onSave: KN
      } = NN;
      const HN = (0, tN.useRef)(null),
        [FN, fN] = (0, tN.useState)(0),
        rN = (0, tN.useRef)(!0),
        LN = (0, tN.useRef)(null),
        BN = (0, tN.useRef)({
          value: nN,
          onSave: KN
        });
      BN.current = {
        value: nN,
        onSave: KN
      };
      const jN = () => {
        const NN = LN.current;
        LN.current = null, null !== NN && NN !== BN.current.value && BN.current.onSave(NN).then((() => {
          rN.current && fN((NN => NN + 1))
        }))
      };
      return (0, tN.useEffect)((() => {
        null === LN.current && HN.current && (HN.current.value = nN)
      }), [nN, FN]), (0, tN.useEffect)((() => () => {
        rN.current = !1, jN()
      }), []), (0, yN.jsx)("div", {
        className: dN()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: uN
        }),
        onBlur: jN,
        children: (0, yN.jsx)(oN.d, {
          domRef: HN,
          defaultValue: nN,
          placeholderText: eN,
          ariaLabel: ON,
          maxLength: VN,
          onValueChange: NN => {
            LN.current = NN
          },
          onEnter: jN
        })
      })
    }
    const pN = ["mod", "coOwner"],
      vN = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function IN(NN) {
      var nN, eN, VN;
      let {
        name: uN,
        place: KN,
        openedIn: HN,
        isYou: FN,
        manage: rN,
        hiddenNames: dN,
        zIndex: jN
      } = NN;
      const {
        t: TN,
        selectedLanguage: hN
      } = (0, LN.D)(), [RN, XN] = (0, tN.useState)(null), {
        state: bN
      } = rN, cN = `player:${uN}`, oN = (0, gN.i)(KN, null !== bN.gamemodes), MN = rN.statusOf(cN), DN = rN.isPending(cN), IN = fN(), SN = Date.now(), kN = NN => {
        var nN, eN;
        return null !== (nN = null === (eN = (NN => bN.roles.find((nN => nN.role === NN)))(NN)) || void 0 === eN ? void 0 : eN.label) && void 0 !== nN ? nN : NN
      }, UN = NN => {
        const nN = vN[NN];
        return void 0 === nN ? void 0 : TN(nN)
      }, QN = "here" === KN.section || "away" === KN.section ? KN.player : null, lN = null !== (nN = IN.get("role")) && void 0 !== nN ? nN : null === QN || void 0 === QN ? void 0 : QN.role, xN = "here" === KN.section ? KN.player.id : null, {
        playerSocialPreview: aN,
        isFriend: PN
      } = null === xN ? {
        playerSocialPreview: (0, wN.j)(uN, null),
        isFriend: !1
      } : (0, iN.j)(xN, uN), EN = function() {
        rN.send(...arguments)
      }, mN = (NN, nN) => {
        IN.hold("role", NN, rN.send({
          type: "setRole",
          name: uN,
          role: NN
        }, cN, nN))
      };
      let WN = null;
      if ("ban" === (null === RN || void 0 === RN ? void 0 : RN.kind)) WN = TN("lobbyManageEntry:banConfirm", {
        playerName: uN
      });
      else if ("role" === (null === RN || void 0 === RN ? void 0 : RN.kind)) {
        var zN;
        WN = `${TN("lobbyManage:roleConfirm",{playerName:uN,role:kN(RN.role)})} ${null!==(zN=UN(RN.role))&&void 0!==zN?zN:""}`
      } else if (MN) WN = (0, yN.jsx)(CN, {
        status: MN
      });
      else if (FN) WN = TN("lobbyManage:you");
      else if ("here" === KN.section) "none" === KN.player.role && SN - KN.player.at < 6e5 && (WN = sN(TN, hN.code, "lobbyManage:joinedAgo", KN.player.at, SN));
      else if ("away" === KN.section) {
        if (KN.player.at > 0) {
          const NN = "kicked" === KN.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          WN = sN(TN, hN.code, NN, KN.player.at, SN)
        }
      } else "banned" === KN.section ? null !== KN.bannedAt && (WN = sN(TN, hN.code, "lobbyManage:bannedAgo", KN.bannedAt, SN)) : "banned" === HN && (WN = TN("lobbyManageEntry:unbanned"));
      return (0, yN.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": uN,
        children: (0, yN.jsxs)(JN.c, {
          playerSocialPreview: aN,
          isFriend: PN,
          status: WN,
          opensProfileCard: !FN && (0, iN.l)(!0, uN, dN),
          zIndex: jN,
          children: [null !== RN && (0, yN.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === RN.kind && (0, yN.jsxs)(YN.T, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                XN(null), EN({
                  type: "ban",
                  name: uN
                }, cN)
              },
              children: [(0, yN.jsx)(BN.d, {
                name: "gavel"
              }), (0, yN.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: TN("lobbyManageEntry:ban")
              })]
            }), "role" === RN.kind && (0, yN.jsx)(YN.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: RN.role
              },
              onClick: () => {
                XN(null), mN(RN.role)
              },
              children: TN("lobbyManage:makeRole", {
                role: kN(RN.role)
              })
            }), (0, yN.jsx)(YN.h, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                XN(null)
              },
              children: TN("general:cancel")
            })]
          }), null === RN && (0, yN.jsxs)(yN.Fragment, {
            children: [(0, yN.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [oN.gamemode && null !== QN && (0, yN.jsx)(ZN.c, {
                options: (null !== (eN = bN.gamemodes) && void 0 !== eN ? eN : []).map((NN => ({
                  value: NN.value,
                  label: GN(TN, NN.label, dN)
                }))),
                value: null !== (VN = IN.get("gamemode")) && void 0 !== VN ? VN : QN.gamemode,
                disabled: DN,
                revealOnOpen: !0,
                onChange: NN => {
                  (0, ON.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: NN.value
                  }), IN.hold("gamemode", NN.value, rN.send({
                    type: "setGamemode",
                    name: uN,
                    gamemode: NN.value
                  }, cN))
                }
              }), oN.roles.length > 0 && null !== QN && (0, yN.jsx)(ZN.c, {
                options: [...bN.roles].reverse().filter((NN => oN.roles.includes(NN.role))).map((NN => ({
                  value: NN.role,
                  label: NN.label
                }))),
                value: "none" === lN ? void 0 : lN,
                placeholder: TN("lobbyManageEntry:giveRole"),
                disabled: DN,
                revealOnOpen: !0,
                onChange: NN => {
                  var nN;
                  (nN = NN.value) !== (null === QN || void 0 === QN ? void 0 : QN.role) && (pN.includes(nN) ? XN({
                    kind: "role",
                    role: nN
                  }) : ((0, ON.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: nN
                  }), mN(nN, UN(nN))))
                }
              }), null !== oN.fixedRole && (0, yN.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: kN(oN.fixedRole)
              })]
            }), (0, yN.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [oN.kick && (0, yN.jsxs)(YN.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${TN("lobbyManageEntry:kick")} ${uN}`,
                disabled: DN,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  EN({
                    type: "kick",
                    name: uN
                  }, cN)
                },
                children: [(0, yN.jsx)(BN.d, {
                  name: "person-falling-burst"
                }), (0, yN.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: TN("lobbyManageEntry:kick")
                })]
              }), oN.ban && (0, yN.jsxs)(YN.W, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${TN("lobbyManageEntry:ban")} ${uN}`,
                disabled: DN,
                padDestructive: !0,
                onClick: () => {
                  XN({
                    kind: "ban"
                  })
                },
                children: [(0, yN.jsx)(BN.d, {
                  name: "gavel"
                }), (0, yN.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: TN("lobbyManageEntry:ban")
                })]
              }), oN.unban && (0, yN.jsxs)(YN.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${TN("lobbyManageEntry:unban")} ${uN}`,
                disabled: DN,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  EN({
                    type: "unban",
                    name: uN
                  }, cN)
                },
                children: [(0, yN.jsx)(BN.d, {
                  name: "user-unlock"
                }), (0, yN.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: TN("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function SN(NN) {
      var nN, eN, ON, VN;
      let {
        manage: uN,
        focusRequest: KN,
        onFocused: HN
      } = NN;
      const {
        t: FN
      } = (0, LN.D)(), fN = (0, XN.k)("players"), rN = (0, XN.k)("hiddenPlayerNames"), dN = (0, tN.useRef)(null), {
        state: jN
      } = uN, hN = null === fN.localId ? null : null !== (nN = null === (eN = fN.byId[fN.localId]) || void 0 === eN ? void 0 : eN.name) && void 0 !== nN ? nN : null, [RN] = (0, tN.useState)((() => (0, gN.r)(jN, hN))), JN = (0, gN.n)(RN, jN, hN), [iN, wN] = (0, tN.useState)(!1), ZN = (0, gN.g)(jN, hN), bN = uN.statusOf("kickAll");
      (0, tN.useEffect)((() => {
        var NN, nN;
        if (null === KN) return;
        const eN = null === (NN = dN.current) || void 0 === NN ? void 0 : NN.querySelector(`[data-lobby-manage-row="${CSS.escape(KN.name)}"]`);
        null === eN || void 0 === eN || eN.scrollIntoView({
          block: "center"
        }), null === eN || void 0 === eN || null === (nN = eN.querySelector(".ProfilePreview")) || void 0 === nN || nN.focus({
          preventScroll: !0
        }), HN(KN.seq)
      }), [null === KN || void 0 === KN ? void 0 : KN.seq]);
      const GN = NN => (nN, eN) => (0, yN.jsx)(IN, {
        name: nN,
        place: (0, gN.e)(jN, nN),
        openedIn: NN,
        isYou: nN === hN,
        manage: uN,
        hiddenNames: rN,
        zIndex: eN
      }, nN);
      return (0, yN.jsxs)("div", {
        ref: dN,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [JN.here.length > 0 && (0, yN.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, yN.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, yN.jsx)(TN.d, {
              label: FN("lobbyManage:here"),
              meta: jN.here.length
            }), ZN >= gN.p && !iN && (0, yN.jsxs)(YN.W, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: uN.isPending("kickAll"),
              onClick: () => {
                wN(!0)
              },
              children: [(0, yN.jsx)(BN.d, {
                name: "person-falling-burst"
              }), " ", FN("lobbyManage:kickAll")]
            })]
          }), iN && ZN >= gN.p && (0, yN.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, yN.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: FN("lobbyManage:kickAllConfirm", {
                count: ZN
              })
            }), (0, yN.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, yN.jsx)(YN.T, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  wN(!1), uN.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: FN("lobbyManage:kickAll")
              }), (0, yN.jsx)(YN.h, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  wN(!1)
                },
                children: FN("general:cancel")
              })]
            })]
          }), bN && (0, yN.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, yN.jsx)(CN, {
              status: bN
            })
          }), (0, yN.jsx)(MN, {
            names: JN.here,
            cap: JN.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: GN("here")
          })]
        }), JN.away.length > 0 && (0, yN.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, yN.jsx)(TN.d, {
            label: FN("lobbyManage:notHere"),
            meta: JN.away.length
          }), (0, yN.jsx)(MN, {
            names: JN.away,
            cap: 5,
            filterFrom: null,
            moreLabel: FN("lobbyManage:allCount", {
              count: JN.away.length
            }),
            reveal: null !== (ON = null === KN || void 0 === KN ? void 0 : KN.name) && void 0 !== ON ? ON : null,
            renderRow: GN("away")
          })]
        }), JN.banned.length > 0 && (0, yN.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, yN.jsx)(TN.d, {
            label: FN("lobbyManage:banned"),
            meta: JN.banned.length
          }), (0, yN.jsx)(MN, {
            names: JN.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: FN("lobbyManage:allCount", {
              count: JN.banned.length
            }),
            reveal: null !== (VN = null === KN || void 0 === KN ? void 0 : KN.name) && void 0 !== VN ? VN : null,
            renderRow: GN("banned")
          })]
        })]
      })
    }
    var kN = eN(6586),
      UN = eN(2015),
      QN = eN(40887),
      lN = eN(40910),
      xN = eN(40903),
      aN = eN(40895),
      PN = eN(2826),
      EN = eN(40927),
      mN = eN(40929);

    function WN(NN) {
      const nN = new Set;
      for (const eN of NN) nN.add(eN.toLowerCase());
      return nN
    }

    function zN(NN) {
      var nN, eN;
      let {
        state: ON,
        lobbyName: VN,
        listed: uN,
        isListed: KN,
        pY: HN,
        sG: FN,
        statusOf: fN
      } = NN;
      const {
        t: rN,
        selectedLanguage: dN
      } = (0, LN.D)(), BN = (0, UN.i)(), jN = (0, XN.k)("players"), hN = null === jN.localId ? null : null !== (nN = null === (eN = jN.byId[jN.localId]) || void 0 === eN ? void 0 : eN.name) && void 0 !== nN ? nN : null, RN = (0, tN.useMemo)((() => (0, aN.g)(BN.friends, VN, ON.here.map((NN => NN.name)))), [BN.friends, VN, ON.here]), YN = new Map(RN.map((NN => [NN.friend.name.toLowerCase(), NN]))), gN = function(NN) {
        let {
          refused: nN,
          listed: eN,
          here: tN,
          friends: ON,
          excluded: VN
        } = NN;
        const uN = WN(VN),
          KN = NN => NN.filter((NN => {
            const nN = NN.toLowerCase();
            return !uN.has(nN) && (uN.add(nN), !0)
          }));
        return {
          added: [],
          refused: KN(nN),
          listed: KN(eN),
          suggested: KN([...tN, ...ON])
        }
      }({
        refused: ON.refused.map((NN => NN.name)),
        listed: uN,
        here: ON.here.map((NN => NN.name)),
        friends: RN.flatMap((NN => "here" === NN.place ? [] : [NN.friend.name])),
        excluded: [...null === hN ? [] : [hN], ...[...ON.here, ...ON.away].flatMap((NN => "none" === NN.role || (0, aN.k)(uN, NN.name) ? [] : [NN.name]))]
      }), [JN] = (0, tN.useState)(gN), [ZN, bN] = (0, tN.useState)([]), GN = function(NN, nN, eN) {
        const tN = WN(eN),
          ON = WN([...eN, ...NN.refused, ...NN.listed, ...NN.suggested]),
          VN = eN => [...NN[eN].filter((NN => !tN.has(NN.toLowerCase()))), ...nN[eN].filter((NN => {
            const nN = NN.toLowerCase();
            return !ON.has(nN) && (ON.add(nN), !0)
          }))];
        return {
          added: [...eN],
          refused: VN("refused"),
          listed: VN("listed"),
          suggested: VN("suggested")
        }
      }(JN, gN, ZN), cN = (NN, nN) => {
        var eN, tN;
        const VN = NN.toLowerCase(),
          uN = YN.get(VN),
          FN = ON.here.find((NN => NN.name.toLowerCase() === VN)),
          LN = ON.refused.find((NN => NN.name.toLowerCase() === VN)),
          BN = null !== (eN = null === fN || void 0 === fN ? void 0 : fN(NN)) && void 0 !== eN ? eN : null;
        let jN = null;
        BN ? jN = (0, yN.jsx)(CN, {
          status: BN
        }) : LN ? jN = sN(rN, dN.code, "lobbyManage:triedToJoinAgo", LN.at, Date.now()) : uN && FN ? jN = rN("lobbyManage:friendHere") : uN ? jN = "online" === uN.place ? rN("lobbyManage:friendOnline") : rN("lobbyManage:friend") : FN && (jN = rN("lobbyManage:hereStatus"));
        let TN = null !== (tN = null === uN || void 0 === uN ? void 0 : uN.friend) && void 0 !== tN ? tN : (0, wN.j)(NN, null);
        return !uN && null !== FN && void 0 !== FN && FN.id && (TN = (0, iN.j)(FN.id, FN.name).playerSocialPreview), (0, yN.jsx)(EN.e, {
          playerSocialPreview: TN,
          isFriend: void 0 !== uN,
          hideFriendBadge: !0,
          status: jN,
          zIndex: nN,
          kr: {
            on: KN(NN),
            onChange: nN => {
              HN(NN, nN)
            }
          }
        }, VN)
      }, oN = [...GN.added, ...GN.refused];
      return (0, yN.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, yN.jsx)(TN.d, {
          label: rN("worldSocial:whitelist"),
          meta: uN.length
        }), (0, yN.jsx)(mN.c, {
          label: rN("lobbyManage:add"),
          icon: "user-check",
          placeholder: rN("socialBar:enterPlayerName"),
          onSubmit: async NN => {
            const nN = await FN(NN);
            return nN.ok && bN((nN => [NN, ...nN])), nN
          }
        }), oN.length > 0 && (0, yN.jsx)("div", {
          className: "PlayerRows",
          children: oN.map(((NN, nN) => cN(NN, oN.length - nN)))
        }), (0, yN.jsx)(MN, {
          names: GN.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: rN("lobbyManage:allOnWhitelist", {
            count: GN.listed.length
          }),
          renderRow: cN
        }), (0, yN.jsx)(MN, {
          names: GN.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: rN("lobbyManage:allCount", {
            count: GN.suggested.length
          }),
          renderRow: cN
        })]
      })
    }

    function qN(NN) {
      let {
        manage: nN,
        listing: eN
      } = NN;
      const {
        t: tN
      } = (0, LN.D)(), VN = (NN, eN) => ((0, ON.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: NN
      }), nN.send({
        type: "setListing",
        field: NN,
        value: eN
      }, `listing:${NN}`)), uN = NN => {
        const eN = nN.statusOf(`listing:${NN}`);
        return eN && !eN.ok && (0, yN.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, yN.jsx)(CN, {
            status: eN
          })
        })
      };
      return (0, yN.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, yN.jsx)(TN.d, {
          label: tN("lobbyManage:inWorldsList")
        }), (0, yN.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, yN.jsx)("div", {
            className: "SliderText",
            children: tN("lobbyManage:description")
          }), (0, yN.jsx)(DN, {
            value: eN.description,
            ariaLabel: tN("lobbyManage:description"),
            wide: !0,
            onSave: NN => VN("description", NN)
          })]
        }), uN("description"), (0, yN.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, yN.jsx)("div", {
            className: "SliderText",
            children: tN("lobbyManage:emojis")
          }), (0, yN.jsx)(DN, {
            value: eN.emojis,
            ariaLabel: tN("lobbyManage:emojis"),
            onSave: NN => VN("emojis", NN)
          })]
        }), uN("emojis"), (0, yN.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, yN.jsx)("div", {
            className: "SliderText",
            children: tN("lobbyManage:colour")
          }), (0, yN.jsx)(AN, {
            value: eN.colour,
            ariaLabel: tN("lobbyManage:colour"),
            onSave: NN => {
              VN("colour", NN)
            }
          })]
        }), uN("colour")]
      })
    }

    function AN(NN) {
      let {
        value: nN,
        ariaLabel: eN,
        onSave: ON
      } = NN;
      const VN = (0, tN.useRef)(null),
        uN = (0, tN.useRef)({
          value: nN,
          onSave: ON
        });
      uN.current = {
        value: nN,
        onSave: ON
      };
      const KN = (0, tN.useRef)(null),
        HN = (0, tN.useRef)(!1),
        FN = NN => {
          HN.current && NN.value !== uN.current.value && NN.value !== KN.current && (KN.current = NN.value, uN.current.onSave(NN.value))
        };
      return (0, tN.useEffect)((() => {
        VN.current && document.activeElement !== VN.current && (VN.current.value = nN)
      }), [nN]), (0, tN.useEffect)((() => {
        const NN = VN.current,
          nN = () => {
            FN(NN)
          };
        return NN.addEventListener("change", nN), () => {
          NN.removeEventListener("change", nN), FN(NN)
        }
      }), []), (0, yN.jsx)("input", {
        ref: VN,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: nN,
        "aria-label": eN,
        onInput: () => {
          HN.current = !0
        },
        onBlur: NN => {
          FN(NN.currentTarget)
        }
      })
    }

    function Nn(NN) {
      let {
        manage: nN
      } = NN;
      const {
        lobbyName: eN,
        shownLobbyName: tN
      } = (0, XN.k)("connectedGame");
      return nN.state.you.canSetVisibility && null !== eN ? (0, yN.jsx)(en, {
        manage: nN,
        lobbyName: eN,
        worldCode: null !== tN && void 0 !== tN ? tN : eN
      }, eN) : (0, yN.jsx)(tn, {
        manage: nN,
        lobbyName: null !== eN && void 0 !== eN ? eN : ""
      })
    }

    function nn(NN) {
      return NN.map((NN => NN.toLowerCase())).sort().join(",")
    }

    function en(NN) {
      var nN;
      let {
        manage: eN,
        lobbyName: VN,
        worldCode: uN
      } = NN;
      const {
        t: KN
      } = (0, LN.D)(), {
        settings: HN,
        loading: FN,
        change: fN,
        retry: rN,
        refresh: dN
      } = (0, QN.f)(VN), BN = (0, UN.i)(), {
        state: hN
      } = eN, RN = (0, tN.useRef)(HN);
      RN.current = HN;
      const XN = nn(null !== (nN = hN.whitelist) && void 0 !== nN ? nN : []),
        gN = null !== hN.whitelist;
      (0, tN.useEffect)((() => {
        const NN = RN.current;
        null !== NN && (NN.visibility !== hN.visibility || gN && nn(NN.whitelist) !== XN) && dN()
      }), [hN.visibility, XN, gN, dN]);
      const JN = async (NN, nN) => {
        let eN = null;
        return await fN(NN, nN, {
          quiet: !0,
          onAnswer: NN => {
            eN = NN
          }
        }), eN
      }, iN = (NN, nN) => {
        null !== nN && "error" in nN && eN.showStatus(NN, {
          ok: !1,
          text: [KN(nN.error)]
        })
      }, wN = async NN => {
        if (null === HN || NN === HN.visibility) return;
        (0, ON.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: NN
        });
        const nN = "whitelist" === NN ? (0, aN.d)((0, aN.g)(BN.friends, VN, hN.here.map((NN => NN.name))), PN.f.getRecentlyInvited(VN), HN.whitelist) : [],
          eN = await JN({
            setVisibility: NN
          }, (nN => ({
            ...nN,
            visibility: NN
          })));
        iN("mode", eN), null === eN || "error" in eN || await (async NN => {
          for (const nN of (0, aN.l)(NN, kN.v))
            if (!await fN({
                whitelistAdd: nN
              }, (NN => (0, aN.p)(NN, nN, !0)))) return !1;
          return !0
        })(nN)
      }, ZN = (0, tN.useMemo)((() => {
        var NN;
        if (null === HN) return [];
        const nN = null !== (NN = hN.whitelist) && void 0 !== NN ? NN : [];
        return [...nN.filter((NN => (0, aN.k)(HN.whitelist, NN))), ...HN.whitelist.filter((NN => !(0, aN.k)(nN, NN)))]
      }), [HN, hN.whitelist]), bN = eN.statusOf("mode");
      return (0, yN.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, yN.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, yN.jsx)(TN.d, {
            label: KN("worldSocial:whoCanJoin")
          }), null === HN && FN && (0, yN.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, yN.jsx)(jN.c, {})
          }), null === HN && !FN && (0, yN.jsx)(YN.h, {
            className: "SmallTextLight",
            onClick: rN,
            children: KN("worldSocial:loadFailed")
          }), null !== HN && (0, yN.jsx)(lN.c, {
            visibility: HN.visibility,
            onPick: NN => {
              wN(NN)
            }
          }), bN && (0, yN.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, yN.jsx)(CN, {
              status: bN
            })
          }), null !== HN && "private" !== HN.visibility && (0, yN.jsx)(xN.e, {
            worldCode: uN,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === HN || void 0 === HN ? void 0 : HN.visibility) && (0, yN.jsx)(zN, {
          state: hN,
          lobbyName: VN,
          listed: ZN,
          isListed: NN => (0, aN.k)(HN.whitelist, NN),
          pY: (NN, nN) => {
            (0, ON.reportAnalyticsClick)(nN ? {
              id: "lobby_manage.whitelist_add",
              value: "kr"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), JN(nN ? {
              whitelistAdd: [NN]
            } : {
              whitelistRemove: NN
            }, (eN => (0, aN.p)(eN, [NN], nN))).then((nN => {
              iN(`whitelist:${NN.toLowerCase()}`, nN)
            }))
          },
          sG: async NN => {
            (0, ON.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const nN = await JN({
              whitelistAdd: [NN]
            }, (nN => (0, aN.p)(nN, [NN], !0)));
            return null === nN ? {
              ok: !1,
              error: KN("worldSocial:changeFailed")
            } : "error" in nN ? {
              ok: !1,
              error: KN(nN.error)
            } : (0, aN.k)(nN.notFound, NN) ? {
              ok: !1,
              error: KN("lobbyManage:noPlayerCalled", {
                playerName: NN
              })
            } : {
              ok: !0
            }
          },
          statusOf: NN => eN.statusOf(`whitelist:${NN.toLowerCase()}`)
        }), "public" === (null === HN || void 0 === HN ? void 0 : HN.visibility) && null !== hN.listing && (0, yN.jsx)(qN, {
          manage: eN,
          listing: hN.listing
        })]
      })
    }

    function tn(NN) {
      var nN;
      let {
        manage: eN,
        lobbyName: tN
      } = NN;
      const {
        t: VN
      } = (0, LN.D)(), {
        state: uN
      } = eN, KN = fN(), HN = null !== (nN = uN.whitelist) && void 0 !== nN ? nN : [];
      return (0, yN.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, yN.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, yN.jsx)(TN.d, {
            label: VN("worldSocial:whoCanJoin")
          }), (0, yN.jsx)("div", {
            className: "LobbyManageModeText",
            children: VN(`worldSocial:${uN.visibility}`)
          })]
        }), "whitelist" === uN.visibility && uN.you.canEditWhitelist && (0, yN.jsx)(zN, {
          state: uN,
          lobbyName: tN,
          listed: HN,
          isListed: NN => {
            var nN;
            return null !== (nN = KN.get(NN.toLowerCase())) && void 0 !== nN ? nN : (0, aN.k)(HN, NN)
          },
          pY: (NN, nN) => {
            (0, ON.reportAnalyticsClick)(nN ? {
              id: "lobby_manage.whitelist_add",
              value: "kr"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const tN = NN.toLowerCase();
            KN.hold(tN, nN, eN.send(nN ? {
              type: "whitelistAdd",
              names: [NN]
            } : {
              type: "whitelistRemove",
              name: NN
            }, `whitelist:${tN}`))
          },
          sG: async NN => {
            (0, ON.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const nN = await eN.send({
              type: "whitelistAdd",
              names: [NN]
            }, "whitelist-field");
            return nN.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, yN.jsx)(cN.b, {
                text: nN.message
              })
            }
          },
          statusOf: NN => eN.statusOf(`whitelist:${NN.toLowerCase()}`)
        }), "public" === uN.visibility && null !== uN.listing && (0, yN.jsx)(qN, {
          manage: eN,
          listing: uN.listing
        })]
      })
    }
    var On = eN(7421),
      Vn = eN(1676);
    const un = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const Kn = (0, tN.memo)((function(NN) {
      var nN;
      let {
        rule: eN,
        value: tN,
        status: ON,
        pending: VN,
        hiddenNames: uN,
        mD: KN,
        onAction: HN
      } = NN;
      const {
        t: FN
      } = (0, LN.D)(), fN = NN => KN(eN, NN), rN = (NN, nN) => {
        HN(eN, NN, nN)
      }, dN = GN(FN, eN.label, uN), BN = eN.info ? GN(FN, eN.info, uN) : void 0, jN = eN.placeholder ? GN(FN, eN.placeholder, uN) : void 0, TN = (null !== (nN = eN.options) && void 0 !== nN ? nN : []).map((NN => ({
        value: NN.value,
        label: GN(FN, NN.label, uN)
      }))), hN = Math.max(0, ...TN.map((NN => function(NN) {
        let nN = 0;
        for (const eN of NN) nN += un.test(eN) ? 2 : 1;
        return nN
      }(NN.label)))), RN = ON && (0, yN.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, yN.jsx)(CN, {
          status: ON
        })
      }), XN = (0, yN.jsxs)("div", {
        className: "SliderText",
        children: [dN, void 0 !== BN && (0, yN.jsx)(Vn.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: BN
        })]
      });
      return "toggle" === eN.kind ? (0, yN.jsxs)(yN.Fragment, {
        children: [(0, yN.jsx)(On.e, {
          label: dN,
          checked: !0 === tN,
          circleInfoText: BN,
          disabled: VN,
          onClick: fN
        }), RN]
      }) : "choice" === eN.kind && TN.length <= 3 ? (0, yN.jsxs)(yN.Fragment, {
        children: [(0, yN.jsx)(On.h, {
          label: dN,
          options: TN,
          value: String(tN),
          circleInfoText: BN,
          onChange: fN
        }), RN]
      }) : (0, yN.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [XN, "choice" === eN.kind && (0, yN.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": hN
          },
          children: (0, yN.jsx)(ZN.c, {
            options: TN,
            value: String(tN),
            disabled: VN,
            revealOnOpen: !0,
            onChange: NN => {
              fN(NN.value)
            }
          })
        }), ("number" === eN.kind || "text" === eN.kind) && (0, yN.jsx)(DN, {
          value: null === tN ? "" : String(tN),
          placeholder: jN,
          ariaLabel: dN,
          onSave: NN => {
            const nN = NN.trim(),
              tN = Number(nN);
            return fN("number" === eN.kind && "" !== nN && Number.isFinite(tN) ? tN : nN)
          }
        }), "action" === eN.kind && (0, yN.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [TN.length > 3 && (0, yN.jsx)(ZN.c, {
            options: TN,
            value: {
              value: "",
              label: null !== jN && void 0 !== jN ? jN : dN
            },
            disabled: VN,
            revealOnOpen: !0,
            onChange: NN => {
              rN(NN.value)
            }
          }), TN.length > 0 && TN.length <= 3 && TN.map((NN => (0, yN.jsx)(YN.h, {
            className: "SmallTextLight",
            disabled: VN,
            onClick: () => {
              rN(NN.value)
            },
            children: NN.label
          }, NN.value))), 0 === TN.length && (0, yN.jsx)(YN.h, {
            className: "SmallTextLight",
            disabled: VN,
            onClick: () => {
              rN()
            },
            children: null !== jN && void 0 !== jN ? jN : dN
          })]
        }), "names" === eN.kind && (0, yN.jsx)(Hn, {
          names: Array.isArray(tN) ? tN : [],
          pending: VN,
          onAction: rN
        }), RN]
      })
    }));

    function Hn(NN) {
      let {
        names: nN,
        pending: eN,
        onAction: ON
      } = NN;
      const {
        t: VN
      } = (0, LN.D)(), uN = (0, tN.useRef)(null), [KN, HN] = (0, tN.useState)(""), FN = () => {
        const NN = KN.trim();
        "" !== NN && (ON(NN, "add"), uN.current && (uN.current.value = ""), HN(""))
      };
      return (0, yN.jsxs)("div", {
        className: "LobbyManageNames",
        children: [nN.map((NN => (0, yN.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, yN.jsx)("span", {
            className: "LobbyManageNameText",
            children: NN
          }), (0, yN.jsx)(YN.h, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: VN("lobbyManage:removeName", {
              name: NN
            }),
            disabled: eN,
            onClick: () => {
              ON(NN, "remove")
            },
            children: (0, yN.jsx)(BN.d, {
              name: "xmark"
            })
          })]
        }, NN))), (0, yN.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, yN.jsx)(oN.d, {
            domRef: uN,
            placeholderText: VN("lobbyManage:namePlaceholder"),
            ariaLabel: VN("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: NN => {
              HN(NN)
            },
            onEnter: FN
          }), (0, yN.jsx)(YN.h, {
            className: "SmallTextLight",
            disabled: eN || "" === KN.trim(),
            onClick: FN,
            children: VN("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Fn = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function fn(NN, nN) {
      return Fn.map((eN => {
        let {
          group: tN,
          title: ON
        } = eN;
        const VN = NN.filter((NN => NN.group === tN && void 0 === NN.parent)).map((eN => {
          const tN = !0 === nN(eN) ? NN.filter((NN => NN.parent === eN.key)) : [];
          return {
            rule: eN,
            children: tN
          }
        }));
        return {
          group: tN,
          title: ON,
          items: VN
        }
      }))
    }

    function rn(NN) {
      return NN.flatMap((NN => {
        let {
          items: nN
        } = NN;
        return nN.flatMap((NN => {
          let {
            rule: nN,
            children: eN
          } = NN;
          return [nN, ...eN]
        }))
      }))
    }

    function dn(NN) {
      let {
        manage: nN,
        rowsShown: eN
      } = NN;
      const {
        t: VN
      } = (0, LN.D)(), uN = (0, XN.k)("hiddenPlayerNames"), {
        rules: KN
      } = nN.state, HN = fN(), FN = NN => {
        const nN = HN.get(NN.key);
        return void 0 === nN ? NN.value : nN
      }, rN = fn(KN, FN), [dN] = (0, tN.useState)((() => rn(rN).map((NN => NN.key)))), BN = eN === 1 / 0 ? null : new Set(dN.slice(0, eN)), jN = NN => null === BN || BN.has(NN.key), {
        hold: hN
      } = HN, RN = (0, tN.useCallback)(((NN, eN) => {
        (0, ON.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: NN.key
        });
        const tN = nN.send({
          type: "setRule",
          key: NN.key,
          value: eN
        }, `rule:${NN.key}`);
        return hN(NN.key, eN, tN), tN
      }), [nN, hN]), YN = (0, tN.useCallback)(((NN, eN, tN) => {
        (0, ON.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: NN.key
        }), nN.send({
          type: "ruleAction",
          key: NN.key,
          ...void 0 === eN ? {} : {
            arg: eN
          },
          ...void 0 === tN ? {} : {
            op: tN
          }
        }, `rule:${NN.key}`, void 0 === tN ? VN("lobbyManage:setJustNow") : void 0)
      }), [nN, VN]), gN = NN => {
        const eN = `rule:${NN.key}`;
        return (0, yN.jsx)(Kn, {
          rule: NN,
          value: FN(NN),
          status: nN.statusOf(eN),
          pending: nN.isPending(eN),
          hiddenNames: uN,
          mD: RN,
          onAction: YN
        }, NN.key)
      };
      return (0, yN.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: rN.map((NN => {
          let {
            group: nN,
            title: eN,
            items: ON
          } = NN;
          const uN = ON.filter((NN => {
            let {
              rule: nN
            } = NN;
            return jN(nN)
          }));
          return 0 === uN.length ? null : (0, yN.jsxs)(tN.Fragment, {
            children: [(0, yN.jsx)(TN.d, {
              label: VN(eN)
            }), uN.map((NN => {
              let {
                rule: nN,
                children: eN
              } = NN;
              return 0 === eN.length ? gN(nN) : (0, yN.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [gN(nN), eN.filter(jN).map(gN)]
              }, nN.key)
            }))]
          }, nN)
        }))
      })
    }
    const Ln = {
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
      Bn = 5,
      jn = (0, tN.memo)((function(NN) {
        let {
          page: nN,
          manage: eN,
          leaderboard: ON,
          focusRequest: VN,
          onFocused: uN,
          ruleRowsShown: KN
        } = NN;
        return "leaderboard" === nN ? (0, yN.jsx)(tN.Suspense, {
          fallback: (0, yN.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, yN.jsx)(jN.c, {})
          }),
          children: ON
        }) : "joining" === nN ? (0, yN.jsx)(Nn, {
          manage: eN
        }) : "rules" === nN ? (0, yN.jsx)(dn, {
          manage: eN,
          rowsShown: KN
        }) : (0, yN.jsx)(SN, {
          manage: eN,
          focusRequest: VN,
          onFocused: uN
        })
      }));

    function Tn(NN) {
      let {
        page: nN
      } = NN;
      const {
        t: eN
      } = (0, LN.D)(), tN = Ln[nN];
      return (0, yN.jsxs)(yN.Fragment, {
        children: [(0, yN.jsx)(BN.d, {
          name: tN.icon
        }), " ", (0, yN.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: eN(tN.title)
        })]
      })
    }

    function hn(NN) {
      var nN;
      const {
        t: eN
      } = (0, LN.D)(), {
        pages: VN,
        landing: uN
      } = NN, HN = (0, tN.useRef)(null), FN = (0, tN.useRef)(null), fN = (0, tN.useRef)(null), rN = (0, tN.useRef)(new Map), [BN, jN] = (0, tN.useState)(null), XN = (0, tN.useRef)(BN), YN = (0, tN.useRef)(0), [gN, JN] = (0, tN.useState)(VN[0]), iN = null !== BN && void 0 !== BN ? BN : VN.includes(gN) ? gN : VN[0], [wN] = (0, tN.useState)(null !== (nN = null === uN || void 0 === uN ? void 0 : uN.page) && void 0 !== nN ? nN : null), ZN = null !== wN && VN.includes(wN) ? [wN, ...VN.filter((NN => NN !== wN))] : VN, [bN] = (0, tN.useState)((() => {
        const nN = rn(fn(NN.manage.state.rules, (NN => NN.value)));
        return Math.max(1, Math.ceil(nN.length / Bn))
      })), GN = ZN.flatMap((NN => "rules" === NN ? Array(bN).fill(NN) : [NN])), sN = function(NN, nN) {
        const [eN, ON] = (0, tN.useState)(NN), VN = eN >= nN;
        return VN && eN !== 1 / 0 && ON(1 / 0), (0, tN.useLayoutEffect)((() => {
          if (VN) return;
          let NN = !0;
          return (0, RN.d)().then((() => {
            NN && ON((NN => NN + 1))
          })), () => {
            NN = !1
          }
        }), [eN, VN]), VN ? 1 / 0 : eN
      }(1, GN.length), cN = GN.slice(0, sN), oN = new Set(cN), CN = sN < GN.length, MN = CN ? cN.filter((NN => "rules" === NN)).length * Bn : 1 / 0, DN = (0, tN.useRef)(NN.focusRequest);
      DN.current = NN.focusRequest;
      const pN = NN => {
          XN.current = NN, jN(NN)
        },
        vN = () => {
          var NN, nN;
          HN.current.style.scrollPaddingTop = `${null!==(NN=null===(nN=fN.current)||void 0===nN?void 0:nN.offsetHeight)&&void 0!==NN?NN:0}px`
        },
        IN = NN => {
          const nN = HN.current,
            eN = rN.current.get(NN);
          if (void 0 === eN) return;
          const tN = document.activeElement,
            ON = DN.current,
            VN = null === ON ? null : eN.querySelector(`[data-lobby-manage-row="${CSS.escape(ON.name)}"]`);
          vN(), tN instanceof HTMLElement && null !== VN && void 0 !== VN && VN.contains(tN) ? tN.scrollIntoView({
            block: "center"
          }) : null === eN.previousElementSibling ? nN.scrollTop = 0 : eN.scrollIntoView({
            block: "start"
          }), YN.current = nN.scrollTop
        },
        SN = NN => {
          (0, ON.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: NN
          }), pN(NN), IN(NN)
        },
        kN = () => {
          var NN, nN;
          const eN = HN.current,
            tN = eN.getBoundingClientRect().top + (null !== (NN = null === (nN = fN.current) || void 0 === nN ? void 0 : nN.offsetHeight) && void 0 !== NN ? NN : 0),
            ON = VN.map((NN => {
              var nN, eN;
              return (null !== (nN = null === (eN = rN.current.get(NN)) || void 0 === eN ? void 0 : eN.getBoundingClientRect().top) && void 0 !== nN ? nN : 1 / 0) - tN
            })),
            uN = !CN && eN.scrollTop + eN.clientHeight >= eN.scrollHeight - 1;
          JN(VN[(0, KN.j)(ON, uN)])
        },
        UN = () => {
          null !== XN.current && (pN(null), kN())
        };
      (0, tN.useLayoutEffect)((() => {
        null !== uN && VN.includes(uN.page) && SN(uN.page)
      }), [null === uN || void 0 === uN ? void 0 : uN.seq]), (0, tN.useLayoutEffect)((() => {
        null === XN.current || VN.includes(XN.current) || UN()
      }));
      const {
        onFocused: QN
      } = NN, lN = (0, tN.useCallback)((NN => {
        null !== XN.current && IN(XN.current), QN(NN)
      }), [QN]);
      (0, tN.useLayoutEffect)((() => {
        const NN = XN.current;
        null !== NN && (!CN || VN.indexOf(GN[sN - 1]) < VN.indexOf(NN)) && IN(NN)
      }), [sN]), (0, tN.useEffect)((() => {
        const NN = new ResizeObserver((() => {
          null !== XN.current ? IN(XN.current) : vN()
        }));
        return NN.observe(HN.current), NN.observe(FN.current), () => {
          NN.disconnect()
        }
      }), []), (0, tN.useLayoutEffect)((() => {
        const NN = fN.current,
          nN = null === NN || void 0 === NN ? void 0 : NN.querySelector(".SegmentedToggleOptionSelected");
        nN && (NN.scrollLeft = Math.min(nN.offsetLeft, Math.max(NN.scrollLeft, nN.offsetLeft + nN.offsetWidth - NN.clientWidth)))
      }), [iN]);
      return (0, yN.jsxs)("div", {
        ref: HN,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === XN.current ? kN() : Math.abs(HN.current.scrollTop - YN.current) > 1 && UN()
        },
        onClick: NN => {
          var nN;
          null !== (nN = fN.current) && void 0 !== nN && nN.contains(NN.target) || UN()
        },
        onFocus: NN => {
          var nN;
          const eN = null === XN.current ? null : rN.current.get(XN.current);
          !eN || eN.contains(NN.target) || null !== (nN = fN.current) && void 0 !== nN && nN.contains(NN.target) || UN()
        },
        children: [VN.length > 1 && (0, yN.jsx)("div", {
          ref: fN,
          className: "LobbyManageChips",
          children: (0, yN.jsx)(hN.b, {
            options: VN.map((NN => ({
              value: NN,
              label: (0, yN.jsx)(Tn, {
                page: NN
              }),
              ariaLabel: eN(Ln[NN].title)
            }))),
            value: iN,
            padTabs: "2",
            ariaLabel: eN("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: SN
          })
        }), (0, yN.jsx)("div", {
          ref: FN,
          className: dN()("LobbyManageInner", {
            Staging: CN
          }),
          children: VN.filter((NN => oN.has(NN))).map((nN => {
            const eN = nN === BN;
            return (0, yN.jsxs)("section", {
              ref: NN => {
                NN ? rN.current.set(nN, NN) : rN.current.delete(nN)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": eN || void 0,
              children: [VN.length > 1 && (0, yN.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": eN || void 0,
                "data-pad-unavailable": eN || void 0,
                children: (0, yN.jsx)(TN.d, {
                  label: (0, yN.jsx)(Tn, {
                    page: nN
                  })
                })
              }), (0, yN.jsx)(jn, {
                page: nN,
                manage: NN.manage,
                leaderboard: NN.leaderboard,
                focusRequest: NN.focusRequest,
                onFocused: lN,
                ruleRowsShown: "rules" === nN ? MN : 1 / 0
              })]
            }, nN)
          }))
        })]
      })
    }

    function Rn(NN) {
      return void 0 === (null === NN || void 0 === NN ? void 0 : NN.page) ? null : {
        page: NN.page,
        seq: NN.seq
      }
    }

    function Xn(NN) {
      let {
        leaderboard: nN
      } = NN;
      const eN = function() {
          const NN = (0, HN.k)("lobbyManage"),
            [nN, eN] = (0, tN.useReducer)((NN => NN + 1), 0),
            [ON] = (0, tN.useState)((() => new FN.d(eN)));
          return (0, tN.useEffect)((() => {
            const NN = ON.nextDeadline();
            if (null === NN) return;
            const nN = setTimeout((() => {
              ON.expire(Date.now()), eN()
            }), Math.max(0, NN - Date.now()));
            return () => {
              clearTimeout(nN)
            }
          })), (0, tN.useMemo)((() => null === NN ? null : {
            state: NN,
            send: (NN, nN, tN) => {
              const VN = ON.send(NN, nN, null !== tN && void 0 !== tN ? tN : null);
              return eN(), VN
            },
            statusOf: NN => ON.statusOf(NN, Date.now()),
            showStatus: (NN, nN) => {
              ON.show(NN, nN)
            },
            isPending: NN => ON.isPending(NN)
          }), [NN, nN, ON])
        }(),
        fN = (0, KN.m)((0, VN.e)()),
        rN = (0, uN.i)(),
        [dN, LN] = (0, tN.useState)((() => Rn(rN))),
        [BN, jN] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        null === rN && (0, ON.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, tN.useEffect)((() => {
        null !== rN && (LN((NN => (null === NN || void 0 === NN ? void 0 : NN.seq) === rN.seq ? NN : Rn(rN))), void 0 !== rN.focusName && "players" === rN.page ? jN({
          name: rN.focusName,
          seq: rN.seq
        }) : (0, uN.h)(rN.seq))
      }), [null === rN || void 0 === rN ? void 0 : rN.seq]), null === eN ? null : (0, yN.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, yN.jsx)(hn, {
          pages: (0, KN.f)(eN.state, fN),
          manage: eN,
          leaderboard: nN,
          focusRequest: BN,
          onFocused: uN.h,
          landing: dN
        })
      })
    }
  },
  40639: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      h: () => HN
    });
    var tN = eN(1842),
      ON = eN(2468),
      VN = eN(2428);
    const uN = 1e4;
    let KN = 0;

    function HN(NN) {
      const nN = ++KN;
      return new Promise((eN => {
        const KN = nN => {
            HN(), clearTimeout(FN), !1 === (null === nN || void 0 === nN ? void 0 : nN.ok) && (0, tN.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: NN.type
            }), eN(nN)
          },
          HN = ON.e.subscribe("lobbyManage", (NN => {
            const eN = function(NN, nN) {
              var eN;
              return null !== (eN = null === NN || void 0 === NN ? void 0 : NN.results.find((NN => NN.requestId === nN))) && void 0 !== eN ? eN : null
            }(NN, nN);
            null !== eN && KN(eN)
          })),
          FN = setTimeout((() => {
            KN(null)
          }), uN);
        VN.gameBridge.send("lobbyManage", {
          ...NN,
          requestId: nN
        })
      }))
    }
    const FN = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class fN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HN;
        this.onChange = NN, this.sendAction = nN, this.pending = new Map, this.statuses = new Map
      }
      send(NN, nN, eN) {
        var tN;
        return this.statuses.delete(nN), this.pending.set(nN, (null !== (tN = this.pending.get(nN)) && void 0 !== tN ? tN : 0) + 1), this.sendAction(NN).then((NN => {
          var tN;
          const ON = null !== NN && void 0 !== NN ? NN : {
              requestId: -1,
              ok: !1,
              message: FN
            },
            VN = (null !== (tN = this.pending.get(nN)) && void 0 !== tN ? tN : 1) - 1;
          VN > 0 ? this.pending.set(nN, VN) : this.pending.delete(nN);
          const uN = !ON.ok || ON.message.length > 0 ? ON.message : null === eN ? null : [eN];
          return null !== uN && this.statuses.set(nN, {
            ok: ON.ok,
            text: uN,
            until: Date.now() + 4e3
          }), this.onChange(), ON
        }))
      }
      show(NN, nN) {
        this.statuses.set(NN, {
          ...nN,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(NN) {
        for (const [nN, eN] of this.statuses) eN.until <= NN && this.statuses.delete(nN)
      }
      nextDeadline() {
        let NN = null;
        for (const eN of this.statuses.values()) {
          var nN;
          NN = Math.min(null !== (nN = NN) && void 0 !== nN ? nN : 1 / 0, eN.until)
        }
        return NN
      }
      statusOf(NN, nN) {
        const eN = this.statuses.get(NN);
        return !eN || eN.until <= nN ? null : {
          ok: eN.ok,
          text: eN.text
        }
      }
      isPending(NN) {
        return this.pending.has(NN)
      }
    }
  },
  40647: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      g: () => rN,
      i: () => fN,
      j: () => FN,
      n: () => uN,
      p: () => tN,
      r: () => VN
    });
    const tN = 2;

    function ON(NN, nN, eN) {
      const tN = NN.filter((NN => NN.name !== nN)),
        ON = tN.filter((NN => "none" === NN.role)).sort(((NN, nN) => nN.at - NN.at)),
        VN = tN.filter((NN => "none" !== NN.role)).sort(((NN, nN) => eN.indexOf(NN.role) - eN.indexOf(nN.role) || nN.at - NN.at));
      return [...NN.some((NN => NN.name === nN)) && null !== nN ? [nN] : [], ...[...ON, ...VN].map((NN => NN.name))]
    }

    function VN(NN, nN) {
      const eN = NN.banned.map((NN => NN.name)),
        tN = new Set(eN);
      return {
        here: ON(NN.here, nN, NN.roles.map((NN => NN.role))),
        away: NN.away.filter((NN => !tN.has(NN.name))).map((NN => NN.name)),
        banned: eN
      }
    }

    function uN(NN, nN, eN) {
      const tN = new Set([...NN.here, ...NN.away, ...NN.banned]),
        ON = VN(nN, eN),
        uN = nN => {
          const eN = ON[nN].filter((NN => !tN.has(NN)));
          for (const NN of eN) tN.add(NN);
          return [...NN[nN], ...eN]
        };
      return {
        here: uN("here"),
        away: uN("away"),
        banned: uN("banned")
      }
    }

    function KN(NN, nN) {
      const eN = NN.here.find((NN => NN.name === nN));
      if (eN) return {
        section: "here",
        player: eN
      };
      const tN = NN.banned.find((NN => NN.name === nN));
      if (tN) return {
        section: "banned",
        bannedAt: tN.at
      };
      const ON = NN.away.find((NN => NN.name === nN));
      return ON ? {
        section: "away",
        player: ON
      } : {
        section: "gone"
      }
    }
    const HN = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function FN(NN) {
      const nN = NN.can.roles.filter((nN => "none" !== nN || "none" !== NN.role));
      return nN.some((nN => nN !== NN.role)) ? nN : []
    }

    function fN(NN, nN) {
      if ("banned" === NN.section) return {
        ...HN,
        unban: !0
      };
      if ("gone" === NN.section) return HN;
      const {
        player: eN
      } = NN, tN = "here" === NN.section, ON = FN(eN), VN = tN && nN && null !== eN.gamemode && eN.can.gamemode;
      return {
        gamemode: VN,
        roles: ON,
        fixedRole: 0 !== ON.length || "none" === eN.role && !VN ? null : eN.role,
        kick: tN && eN.can.kick,
        ban: eN.can.ban,
        unban: !1
      }
    }

    function rN(NN, nN) {
      return NN.here.filter((NN => NN.name !== nN && "none" === NN.role && NN.can.kick)).length
    }
  },
  40929: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(2092),
      KN = eN(1797),
      HN = eN(1811),
      FN = eN(1709),
      fN = eN(1521);

    function rN(NN) {
      let {
        label: nN,
        icon: eN,
        placeholder: ON,
        onSubmit: rN
      } = NN;
      const dN = (0, tN.useRef)(null),
        [LN, BN] = (0, tN.useState)(""),
        [jN, TN] = (0, tN.useState)("Enter"),
        [hN, RN] = (0, tN.useState)(null);
      (0, tN.useEffect)((() => {
        if ("Success" !== jN && "Error" !== jN) return;
        const NN = setTimeout((() => {
          "Success" === jN && dN.current && (dN.current.value = "", BN("")), TN("Enter")
        }), "Success" === jN ? 1e3 : 4e3);
        return () => {
          clearTimeout(NN)
        }
      }), [jN]);
      const XN = () => {
        const NN = LN.trim();
        "" !== NN && "Enter" === jN && (TN("Loading"), rN(NN).then((NN => {
          dN.current && ("error" in NN ? null === NN.error ? TN("Enter") : (RN(NN.error), TN("Error")) : TN("Success"))
        })))
      };
      return (0, fN.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: NN => {
          NN.target === dN.current && "Escape" !== NN.key && NN.stopPropagation()
        },
        children: [(0, fN.jsxs)("div", {
          className: VN()("AddFriendBodyOverlay", `AddFriendBodyOverlay${jN}`),
          children: ["Loading" === jN && (0, fN.jsx)(HN.c, {}), "Success" === jN && (0, fN.jsx)(FN.d, {
            name: "check"
          }), "Error" === jN && hN]
        }), (0, fN.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, fN.jsx)(uN.d, {
            className: "PlayerSearchInput",
            domRef: dN,
            maxLength: 32,
            placeholderText: ON,
            ariaLabel: ON,
            stopPropagation: !1,
            onValueChange: NN => {
              BN(NN)
            },
            onEnter: XN
          }), (0, fN.jsxs)(KN.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== jN || "" === LN.trim(),
            onClick: XN,
            children: [(0, fN.jsx)(FN.d, {
              name: eN
            }), " ", nN]
          })]
        })]
      })
    }
  },
  40910: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1441),
      KN = eN(1709),
      HN = eN(1521);
    const FN = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      fN = ["unlisted", "public", "whitelist", "private"];

    function rN(NN) {
      let {
        visibility: nN,
        onPick: eN
      } = NN;
      const {
        t: ON
      } = (0, uN.D)(), rN = (0, tN.useRef)([]);
      return (0, HN.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": ON("worldSocial:whoCanJoin"),
        children: fN.map(((NN, tN) => {
          const uN = NN === nN;
          return (0, HN.jsxs)("button", {
            ref: NN => {
              rN.current[tN] = NN
            },
            type: "button",
            className: VN()("WorldSocialTile", {
              WorldSocialTileSelected: uN
            }),
            "aria-pressed": uN,
            tabIndex: uN ? 0 : -1,
            onKeyDown: NN => {
              ((NN, nN) => {
                const eN = "ArrowRight" === NN.key || "ArrowDown" === NN.key ? 1 : "ArrowLeft" === NN.key || "ArrowUp" === NN.key ? -1 : 0;
                var tN;
                0 !== eN && (NN.preventDefault(), null === (tN = rN.current[(nN + eN + fN.length) % fN.length]) || void 0 === tN || tN.focus())
              })(NN, tN)
            },
            onClick: () => {
              eN(NN)
            },
            children: [(0, HN.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, HN.jsx)(KN.d, {
                name: FN[NN]
              })
            }), (0, HN.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, HN.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: ON(`worldSocial:${NN}`)
              }), (0, HN.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: ON(`worldSocial:${NN}Description`)
              })]
            })]
          }, NN)
        }))
      })
    }
  },
  40927: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN
    });
    var tN = eN(1441),
      ON = eN(4940),
      VN = eN(6267),
      uN = eN(1521);

    function KN(NN) {
      let {
        kr: nN,
        children: eN,
        ...KN
      } = NN;
      const {
        t: HN
      } = (0, tN.D)();
      return (0, uN.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          nN.onChange(!nN.on)
        },
        children: (0, uN.jsx)(ON.c, {
          ...KN,
          opensProfileCard: !1,
          children: (0, uN.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: NN => {
              NN.stopPropagation()
            },
            children: [eN, (0, uN.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, uN.jsx)(VN.e, {
                checked: nN.on,
                disabled: !1,
                ariaLabel: HN("worldSocial:letJoin", {
                  playerName: KN.playerSocialPreview.name
                }),
                onChange: NN => {
                  nN.onChange(NN.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  40903: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => jN
    });
    var tN = eN(77),
      ON = eN(1441),
      VN = eN(2017),
      uN = eN(125),
      KN = eN(21),
      HN = eN(1842),
      FN = eN(4990),
      fN = eN(6200),
      rN = eN(37289),
      dN = eN(1797),
      LN = eN(1709),
      BN = eN(1521);

    function jN(NN) {
      let {
        worldCode: nN,
        message: eN,
        discordInvite: jN
      } = NN;
      const {
        t: TN
      } = (0, ON.D)(), {
        isTouchScreen: hN
      } = (0, KN.s)(["isTouchScreen"]), RN = uN.featureFlags.canUseInviteLinks, XN = (0, rN.h)(RN && null === eN), [YN, gN] = (0, FN.k)(), JN = (0, tN.useRef)(null);
      if (null !== eN) return (0, BN.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, BN.jsx)(LN.d, {
          name: "lock"
        }), (0, BN.jsx)("span", {
          children: eN
        })]
      });
      const iN = RN ? XN : nN,
        wN = hN && RN && (0, FN.e)();
      return (0, BN.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!RN && (0, BN.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: TN("worldSocial:worldCode")
        }), (0, BN.jsx)("input", {
          ref: JN,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== iN && void 0 !== iN ? iN : "",
          "aria-label": TN(RN ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: NN => {
            NN.currentTarget.select()
          }
        }), (0, BN.jsxs)(dN.f, {
          className: "WorldSocialCopy",
          disabled: null === iN,
          onClick: () => {
            null !== iN && (0, FN.i)(iN, {
              useShareSheet: wN,
              onOutcome: NN => {
                if ((0, HN.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== NN || RN ? NN : "code"
                  }), "copied" === NN) gN();
                else if ("failed" === NN) {
                  var nN;
                  null === (nN = JN.current) || void 0 === nN || nN.focus(), VN.i.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, BN.jsx)(LN.d, {
            name: YN ? "check" : wN ? "up-from-bracket" : "copy"
          }), " ", TN(YN ? "general:copied" : wN ? "worldSocial:share" : "general:copy")]
        }), jN && (0, BN.jsxs)(dN.f, {
          className: "WorldSocialCopy",
          onClick: fN.openDiscordInvite,
          children: [(0, BN.jsx)(LN.d, {
            name: "user-plus"
          }), " ", TN("general:invite")]
        })]
      })
    }
  },
  40919: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => LN,
      g: () => dN,
      j: () => rN
    });
    var tN = eN(728),
      ON = eN(1441),
      VN = eN(2015),
      uN = eN(4940),
      KN = eN(4551),
      HN = eN(1797),
      FN = eN(40927),
      fN = eN(1521);

    function rN(NN, nN) {
      var eN;
      return {
        isError: !1,
        name: NN,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== nN && void 0 !== nN ? nN : {},
        nameColour: null !== (eN = null === nN || void 0 === nN ? void 0 : nN.nameColour) && void 0 !== eN ? eN : tN.d,
        location: {
          status: "offline"
        }
      }
    }

    function dN(NN) {
      let {
        player: nN,
        isFriend: eN = !1,
        status: tN,
        showLocation: HN = void 0 === tN,
        kr: rN,
        onSendFriendRequest: dN,
        actions: LN,
        zIndex: BN
      } = NN;
      const {
        t: jN
      } = (0, ON.D)();
      let TN = tN;
      null !== rN && void 0 !== rN && rN.on && (TN = (0, fN.jsxs)(fN.Fragment, {
        children: [null !== tN && void 0 !== tN ? tN : (0, fN.jsx)(KN.b, {
          socialPreview: nN
        }), (0, fN.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", jN("worldSocial:canJoin")]
        })]
      }));
      const hN = {
        playerSocialPreview: nN,
        isFriend: eN,
        hideFriendBadge: !0,
        onFriendRemoved: eN ? NN => {
          VN.d.removeFriendFromState(NN)
        } : void 0,
        status: TN,
        showLocation: HN,
        onSendFriendRequest: dN,
        zIndex: BN
      };
      return rN ? (0, fN.jsx)(FN.e, {
        ...hN,
        kr: rN,
        children: LN
      }) : (0, fN.jsx)(uN.c, {
        ...hN,
        opensProfileCard: !1,
        children: LN || void 0
      })
    }

    function LN(NN) {
      let {
        row: nN,
        kr: eN,
        canInvite: tN,
        invited: VN,
        onInvite: uN,
        zIndex: KN
      } = NN;
      const {
        t: FN
      } = (0, ON.D)(), rN = "online" === nN.place ? HN.f : HN.h;
      return (0, fN.jsx)(dN, {
        player: nN.friend,
        isFriend: !0,
        status: "here" === nN.place ? FN("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        kr: eN,
        zIndex: KN,
        actions: tN && (0, fN.jsx)(rN, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: VN,
          onClick: uN,
          ariaLabel: `${FN("worldSocial:invite")} ${nN.friend.name}`,
          children: FN(VN ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  40887: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      e: () => uN,
      f: () => FN
    });
    var tN = eN(77),
      ON = eN(2840),
      VN = eN(2017);

    function uN(NN) {
      const nN = {
        lobbyName: NN,
        answer: null,
        response: ON.d.getSocialSettings(NN)
      };
      return nN.response.then((NN => {
        nN.answer = NN
      })), nN
    }
    const KN = new Map;

    function HN(NN) {
      KN.set(NN.lobbyName, NN)
    }

    function FN(NN) {
      const [nN] = (0, tN.useState)((() => function(NN) {
        var nN;
        const eN = null !== (nN = KN.get(NN)) && void 0 !== nN ? nN : null;
        return null !== eN && void 0 !== eN && eN.answer && "error" in eN.answer ? null : eN
      }(NN))), [eN, uN] = (0, tN.useState)((() => null !== nN && void 0 !== nN && nN.answer && "settings" in nN.answer ? nN.answer.settings : null)), [HN, FN] = (0, tN.useState)(!0), [fN, rN] = (0, tN.useState)(null !== eN), dN = (0, tN.useRef)(eN);
      dN.current = eN;
      const LN = (0, tN.useRef)(0),
        BN = (0, tN.useRef)(0),
        jN = (0, tN.useRef)(!1),
        TN = (0, tN.useRef)(!0),
        hN = (0, tN.useCallback)((async nN => {
          const eN = ++LN.current,
            tN = await (null !== nN && void 0 !== nN ? nN : ON.d.getSocialSettings(NN));
          TN.current && eN === LN.current && (rN(!0), FN(!1), "error" in tN || uN(tN.settings))
        }), [NN]),
        RN = (0, tN.useCallback)((() => {
          FN(!0), hN()
        }), [hN]),
        XN = (0, tN.useCallback)((() => {
          BN.current > 0 ? jN.current = !0 : hN()
        }), [hN]);
      (0, tN.useEffect)((() => (TN.current = !0, KN.delete(NN), FN(!0), hN(null === nN || void 0 === nN ? void 0 : nN.response), () => {
        TN.current = !1
      })), [hN, NN, nN]);
      const YN = NN => {
        LN.current++, FN(!1), dN.current = NN, uN(NN)
      };
      return {
        settings: eN,
        loading: HN,
        answered: fN,
        retry: RN,
        refresh: XN,
        change: async function(nN, eN) {
          let {
            quiet: tN = !1,
            onAnswer: uN
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const KN = dN.current;
          if (null === KN) return !1;
          YN(eN(KN)), BN.current > 0 && (jN.current = !0), BN.current++;
          const HN = await ON.d.setSocialSettings(NN, nN);
          BN.current--;
          const FN = !("error" in HN);
          if (!TN.current) return FN;
          if (null === uN || void 0 === uN || uN(HN), tN);
          else if ("error" in HN) VN.i.showMessage({
            translationKey: HN.error
          });
          else
            for (const NN of HN.notFound) VN.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: NN
              }
            });
          if (BN.current > 0) return FN;
          const fN = jN.current;
          return jN.current = !1, !fN && "settings" in HN ? YN(HN.settings) : (fN || YN(KN), hN()), FN
        }
      }
    }
  },
  40895: (NN, nN, eN) => {
    function tN(NN, nN) {
      const eN = nN.toLowerCase();
      for (const tN of NN)
        if (tN.toLowerCase() === eN) return !0;
      return !1
    }

    function ON(NN, nN, eN) {
      const ON = [],
        VN = [],
        uN = [];
      for (const KN of NN) !KN.isError && KN.name && ("inGame" === KN.location.status && KN.location.inLobbyName === nN || tN(eN, KN.name) ? VN.push({
        friend: KN,
        place: "here"
      }) : "offline" === KN.location.status ? uN.push({
        friend: KN,
        place: "offline"
      }) : ON.push({
        friend: KN,
        place: "online"
      }));
      return [...ON, ...VN, ...uN]
    }

    function VN(NN, nN, eN) {
      const ON = [],
        VN = NN.flatMap((NN => "here" === NN.place ? [NN.friend.name] : []));
      for (const uN of [...VN, ...nN]) tN(ON, uN) || tN(eN, uN) || ON.push(uN);
      return ON
    }

    function uN(NN, nN) {
      return null === NN || void 0 === NN || !NN.canManage || tN(NN.whitelist, nN) ? "none" : "whitelist" === NN.visibility ? "required" : "quiet"
    }

    function KN(NN) {
      if (null === NN) return !0;
      const {
        visibility: nN
      } = NN;
      return "public" === nN || "unlisted" === nN || "whitelist" === nN && NN.canManage
    }

    function HN(NN, nN, eN) {
      if (eN) {
        const eN = nN.filter((nN => !tN(NN.whitelist, nN)));
        return {
          ...NN,
          whitelist: [...NN.whitelist, ...eN]
        }
      }
      return {
        ...NN,
        whitelist: NN.whitelist.filter((NN => !tN(nN, NN)))
      }
    }

    function FN(NN, nN) {
      const eN = [];
      for (let tN = 0; tN < NN.length; tN += nN) eN.push(NN.slice(tN, tN + nN));
      return eN
    }
    eN.d(nN, {
      b: () => KN,
      d: () => VN,
      g: () => ON,
      k: () => tN,
      l: () => FN,
      m: () => uN,
      p: () => HN
    })
  },
  41168: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(77),
      ON = eN(4004);

    function VN() {
      const NN = (0, ON.k)("lobbyLeaderboardInfo");
      return (0, tN.useMemo)((() => function(NN) {
        if (null === NN) return null;
        const nN = Object.entries(NN),
          eN = nN.filter((NN => {
            let [, nN] = NN;
            return void 0 !== nN
          }));
        if (eN.length === nN.length) return NN;
        const tN = Object.fromEntries(eN),
          ON = Object.keys(NN).filter((NN => !Object.hasOwn(tN, NN)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${ON.join(", ")}`), tN
      }(NN)), [NN])
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);