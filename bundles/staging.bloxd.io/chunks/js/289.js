export const id = 289;
export const ids = [289];
export const modules = {
  45492: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      LobbyManageView: () => pQ
    });
    var le = je(69),
      Me = je(1815),
      ae = je(40813),
      Re = je(3904),
      ne = je(3909),
      Ye = je(3888),
      re = je(40297);

    function oe() {
      const [ee, Qe] = (0, le.useState)(new Map);
      return {
        get: Qe => ee.get(Qe),
        hold: (0, le.useCallback)(((ee, je, le) => {
          Qe((Qe => new Map(Qe).set(ee, je))), le.then((() => {
            Qe((Qe => {
              const je = new Map(Qe);
              return je.delete(ee), je
            }))
          }))
        }), [])
      }
    }
    var Ke = je(1315),
      ie = je.n(Ke),
      Ae = je(1412),
      we = je(1676),
      fe = je(1782),
      Ne = je(4777),
      Pe = je(4521),
      me = je(5582);
    var pe = je(2434),
      ce = je(1768),
      ve = je(40300),
      Se = je(4766),
      he = je(4890),
      Ge = je(40555),
      Fe = je(5263),
      ge = je(450);

    function te(ee, Qe, je) {
      return Qe.map((Qe => {
        if ("string" === typeof Qe) return Qe;
        const le = "str" in Qe ? Qe.str : Qe;
        return "string" === typeof le ? le : "entityName" in le ? le.entityName : "translationKey" in le ? ee(le.translationKey, (0, Ae.v)(le.params, je)) : ""
      })).join("")
    }

    function Be(ee, Qe, je, le, Me) {
      return Me - le < 6e4 ? ee(`${je}JustNow`) : ee(je, {
        time: (0, ge.jb)((0, Ae.r)(Qe, je), le, Me)
      })
    }
    var ze = je(2320),
      Le = je(2052),
      Te = je(1515);

    function Ue(ee) {
      let {
        status: Qe
      } = ee;
      return (0, Te.jsx)("span", {
        className: ie()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Qe.ok
        }),
        children: (0, Te.jsx)(ze.e, {
          text: Qe.text
        })
      })
    }

    function qe(ee) {
      let {
        names: Qe,
        cap: je,
        filterFrom: Me,
        moreLabel: ae,
        reveal: Re = null,
        renderRow: ne
      } = ee;
      const {
        t: Ye
      } = (0, Ae.F)(), [re, oe] = (0, le.useState)(!1), [Ke, ie] = (0, le.useState)(""), fe = re || null !== Re && Qe.indexOf(Re) >= je, Pe = (fe || Qe.length <= je) && null !== Me && Qe.length > Me, me = Ke.trim().toLowerCase();
      let pe = fe ? Qe : Qe.slice(0, je);
      return Pe && "" !== me && (pe = pe.filter((ee => ee.toLowerCase().includes(me)))), (0, Te.jsxs)(Te.Fragment, {
        children: [Pe && (0, Te.jsx)(Le.b, {
          className: "LobbyManageFilter",
          placeholderText: Ye("lobbyManage:findName"),
          ariaLabel: Ye("lobbyManage:findName"),
          onValueChange: ee => {
            ie(ee)
          }
        }), pe.length > 0 && (0, Te.jsx)("div", {
          className: "PlayerRows",
          children: pe.map(((ee, Qe) => ne(ee, pe.length - Qe)))
        }), !fe && Qe.length > je && (0, Te.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Te.jsx)(Ne.e, {
            label: (0, Te.jsxs)(Te.Fragment, {
              children: [ae, " ", (0, Te.jsx)(we.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              oe(!0)
            }
          })
        })]
      })
    }

    function Je(ee) {
      let {
        value: Qe,
        placeholder: je,
        ariaLabel: Me,
        maxLength: ae,
        wide: Re = !1,
        onSave: ne
      } = ee;
      const Ye = (0, le.useRef)(null),
        [re, oe] = (0, le.useState)(0),
        Ke = (0, le.useRef)(!0),
        Ae = (0, le.useRef)(null),
        we = (0, le.useRef)({
          value: Qe,
          onSave: ne
        });
      we.current = {
        value: Qe,
        onSave: ne
      };
      const fe = () => {
        const ee = Ae.current;
        Ae.current = null, null !== ee && ee !== we.current.value && we.current.onSave(ee).then((() => {
          Ke.current && oe((ee => ee + 1))
        }))
      };
      return (0, le.useEffect)((() => {
        null === Ae.current && Ye.current && (Ye.current.value = Qe)
      }), [Qe, re]), (0, le.useEffect)((() => () => {
        Ke.current = !1, fe()
      }), []), (0, Te.jsx)("div", {
        className: ie()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Re
        }),
        onBlur: fe,
        children: (0, Te.jsx)(Le.b, {
          domRef: Ye,
          defaultValue: Qe,
          placeholderText: je,
          ariaLabel: Me,
          maxLength: ae,
          onValueChange: ee => {
            Ae.current = ee
          },
          onEnter: fe
        })
      })
    }
    const We = ["mod", "coOwner"],
      Ce = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function ye(ee) {
      var Qe, je, ae;
      let {
        name: Re,
        place: ne,
        openedIn: Ye,
        isYou: re,
        manage: Ke,
        hiddenNames: ie,
        zIndex: fe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Pe
      } = (0, Ae.F)(), [me, pe] = (0, le.useState)(null), {
        state: ge
      } = Ke, ze = `player:${Re}`, Le = (0, ve.i)(ne, null !== ge.gamemodes), qe = Ke.statusOf(ze), Je = Ke.isPending(ze), ye = oe(), Ie = Date.now(), He = ee => {
        var Qe, je;
        return null !== (Qe = null === (je = (ee => ge.roles.find((Qe => Qe.role === ee)))(ee)) || void 0 === je ? void 0 : je.label) && void 0 !== Qe ? Qe : ee
      }, se = ee => {
        const Qe = Ce[ee];
        return void 0 === Qe ? void 0 : Ne(Qe)
      }, be = "here" === ne.section || "away" === ne.section ? ne.player : null, de = null !== (Qe = ye.get("role")) && void 0 !== Qe ? Qe : null === be || void 0 === be ? void 0 : be.role, ke = "here" === ne.section ? ne.player.id : null, {
        playerSocialPreview: Oe,
        isFriend: Xe
      } = null === ke ? {
        playerSocialPreview: (0, Ge.g)(Re, null),
        isFriend: !1
      } : (0, he.i)(ke, Re), xe = function() {
        Ke.send(...arguments)
      }, Ee = (ee, Qe) => {
        ye.hold("role", ee, Ke.send({
          type: "setRole",
          name: Re,
          role: ee
        }, ze, Qe))
      };
      let Ve = null;
      if ("ban" === (null === me || void 0 === me ? void 0 : me.kind)) Ve = Ne("lobbyManageEntry:banConfirm", {
        playerName: Re
      });
      else if ("role" === (null === me || void 0 === me ? void 0 : me.kind)) {
        var ue;
        Ve = `${Ne("lobbyManage:roleConfirm",{playerName:Re,role:He(me.role)})} ${null!==(ue=se(me.role))&&void 0!==ue?ue:""}`
      } else if (qe) Ve = (0, Te.jsx)(Ue, {
        status: qe
      });
      else if (re) Ve = Ne("lobbyManage:you");
      else if ("here" === ne.section) "none" === ne.player.role && Ie - ne.player.at < 6e5 && (Ve = Be(Ne, Pe.code, "lobbyManage:joinedAgo", ne.player.at, Ie));
      else if ("away" === ne.section) {
        if (ne.player.at > 0) {
          const ee = "kicked" === ne.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          Ve = Be(Ne, Pe.code, ee, ne.player.at, Ie)
        }
      } else "banned" === ne.section ? null !== ne.bannedAt && (Ve = Be(Ne, Pe.code, "lobbyManage:bannedAgo", ne.bannedAt, Ie)) : "banned" === Ye && (Ve = Ne("lobbyManageEntry:unbanned"));
      return (0, Te.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Re,
        children: (0, Te.jsxs)(Se.c, {
          playerSocialPreview: Oe,
          isFriend: Xe,
          status: Ve,
          opensProfileCard: !re && (0, he.j)(!0, Re, ie),
          zIndex: fe,
          children: [null !== me && (0, Te.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === me.kind && (0, Te.jsxs)(ce.T, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                pe(null), xe({
                  type: "ban",
                  name: Re
                }, ze)
              },
              children: [(0, Te.jsx)(we.e, {
                name: "gavel"
              }), (0, Te.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Ne("lobbyManageEntry:ban")
              })]
            }), "role" === me.kind && (0, Te.jsx)(ce.i, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: me.role
              },
              onClick: () => {
                pe(null), Ee(me.role)
              },
              children: Ne("lobbyManage:makeRole", {
                role: He(me.role)
              })
            }), (0, Te.jsx)(ce.m, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                pe(null)
              },
              children: Ne("general:cancel")
            })]
          }), null === me && (0, Te.jsxs)(Te.Fragment, {
            children: [(0, Te.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Le.gamemode && null !== be && (0, Te.jsx)(Fe.c, {
                options: (null !== (je = ge.gamemodes) && void 0 !== je ? je : []).map((ee => ({
                  value: ee.value,
                  label: te(Ne, ee.label, ie)
                }))),
                value: null !== (ae = ye.get("gamemode")) && void 0 !== ae ? ae : be.gamemode,
                disabled: Je,
                revealOnOpen: !0,
                onChange: ee => {
                  (0, Me.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ee.value
                  }), ye.hold("gamemode", ee.value, Ke.send({
                    type: "setGamemode",
                    name: Re,
                    gamemode: ee.value
                  }, ze))
                }
              }), Le.roles.length > 0 && null !== be && (0, Te.jsx)(Fe.c, {
                options: [...ge.roles].reverse().filter((ee => Le.roles.includes(ee.role))).map((ee => ({
                  value: ee.role,
                  label: ee.label
                }))),
                value: "none" === de ? void 0 : de,
                placeholder: Ne("lobbyManageEntry:giveRole"),
                disabled: Je,
                revealOnOpen: !0,
                onChange: ee => {
                  var Qe;
                  (Qe = ee.value) !== (null === be || void 0 === be ? void 0 : be.role) && (We.includes(Qe) ? pe({
                    kind: "role",
                    role: Qe
                  }) : ((0, Me.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Qe
                  }), Ee(Qe, se(Qe))))
                }
              }), null !== Le.fixedRole && (0, Te.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: He(Le.fixedRole)
              })]
            }), (0, Te.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Le.kick && (0, Te.jsxs)(ce.m, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Ne("lobbyManageEntry:kick")} ${Re}`,
                disabled: Je,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  xe({
                    type: "kick",
                    name: Re
                  }, ze)
                },
                children: [(0, Te.jsx)(we.e, {
                  name: "person-falling-burst"
                }), (0, Te.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ne("lobbyManageEntry:kick")
                })]
              }), Le.ban && (0, Te.jsxs)(ce.V, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Ne("lobbyManageEntry:ban")} ${Re}`,
                disabled: Je,
                padDestructive: !0,
                onClick: () => {
                  pe({
                    kind: "ban"
                  })
                },
                children: [(0, Te.jsx)(we.e, {
                  name: "gavel"
                }), (0, Te.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ne("lobbyManageEntry:ban")
                })]
              }), Le.unban && (0, Te.jsxs)(ce.m, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Ne("lobbyManageEntry:unban")} ${Re}`,
                disabled: Je,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  xe({
                    type: "unban",
                    name: Re
                  }, ze)
                },
                children: [(0, Te.jsx)(we.e, {
                  name: "user-unlock"
                }), (0, Te.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ne("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function Ie(ee) {
      var Qe, je, Me, ae;
      let {
        manage: Re,
        focusRequest: ne,
        onFocused: Ye
      } = ee;
      const {
        t: re
      } = (0, Ae.F)(), oe = (0, pe.m)("players"), Ke = (0, pe.m)("hiddenPlayerNames"), ie = (0, le.useRef)(null), {
        state: fe
      } = Re, Pe = null === oe.localId ? null : null !== (Qe = null === (je = oe.byId[oe.localId]) || void 0 === je ? void 0 : je.name) && void 0 !== Qe ? Qe : null, [me] = (0, le.useState)((() => (0, ve.s)(fe, Pe))), Se = (0, ve.o)(me, fe, Pe), [he, Ge] = (0, le.useState)(!1), Fe = (0, ve.h)(fe, Pe), ge = Re.statusOf("kickAll");
      (0, le.useEffect)((() => {
        var ee, Qe;
        if (null === ne) return;
        const je = null === (ee = ie.current) || void 0 === ee ? void 0 : ee.querySelector(`[data-lobby-manage-row="${CSS.escape(ne.name)}"]`);
        null === je || void 0 === je || je.scrollIntoView({
          block: "center"
        }), null === je || void 0 === je || null === (Qe = je.querySelector(".ProfilePreview")) || void 0 === Qe || Qe.focus({
          preventScroll: !0
        }), Ye(ne.seq)
      }), [null === ne || void 0 === ne ? void 0 : ne.seq]);
      const te = ee => (Qe, je) => (0, Te.jsx)(ye, {
        name: Qe,
        place: (0, ve.e)(fe, Qe),
        openedIn: ee,
        isYou: Qe === Pe,
        manage: Re,
        hiddenNames: Ke,
        zIndex: je
      }, Qe);
      return (0, Te.jsxs)("div", {
        ref: ie,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Se.here.length > 0 && (0, Te.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Te.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Te.jsx)(Ne.e, {
              label: re("lobbyManage:here"),
              meta: fe.here.length
            }), Fe >= ve.p && !he && (0, Te.jsxs)(ce.V, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Re.isPending("kickAll"),
              onClick: () => {
                Ge(!0)
              },
              children: [(0, Te.jsx)(we.e, {
                name: "person-falling-burst"
              }), " ", re("lobbyManage:kickAll")]
            })]
          }), he && Fe >= ve.p && (0, Te.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Te.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: re("lobbyManage:kickAllConfirm", {
                count: Fe
              })
            }), (0, Te.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Te.jsx)(ce.T, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Ge(!1), Re.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: re("lobbyManage:kickAll")
              }), (0, Te.jsx)(ce.m, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Ge(!1)
                },
                children: re("general:cancel")
              })]
            })]
          }), ge && (0, Te.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Te.jsx)(Ue, {
              status: ge
            })
          }), (0, Te.jsx)(qe, {
            names: Se.here,
            cap: Se.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: te("here")
          })]
        }), Se.away.length > 0 && (0, Te.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Te.jsx)(Ne.e, {
            label: re("lobbyManage:notHere"),
            meta: Se.away.length
          }), (0, Te.jsx)(qe, {
            names: Se.away,
            cap: 5,
            filterFrom: null,
            moreLabel: re("lobbyManage:allCount", {
              count: Se.away.length
            }),
            reveal: null !== (Me = null === ne || void 0 === ne ? void 0 : ne.name) && void 0 !== Me ? Me : null,
            renderRow: te("away")
          })]
        }), Se.banned.length > 0 && (0, Te.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Te.jsx)(Ne.e, {
            label: re("lobbyManage:banned"),
            meta: Se.banned.length
          }), (0, Te.jsx)(qe, {
            names: Se.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: re("lobbyManage:allCount", {
              count: Se.banned.length
            }),
            reveal: null !== (ae = null === ne || void 0 === ne ? void 0 : ne.name) && void 0 !== ae ? ae : null,
            renderRow: te("banned")
          })]
        })]
      })
    }
    var He = je(6265),
      se = je(1978),
      be = je(40529),
      de = je(40546),
      ke = je(40540),
      Oe = je(40533),
      Xe = je(40570),
      xe = je(40557),
      Ee = je(40561);

    function Ve(ee) {
      const Qe = new Set;
      for (const je of ee) Qe.add(je.toLowerCase());
      return Qe
    }

    function ue(ee) {
      var Qe, je;
      let {
        state: Me,
        lobbyName: ae,
        listed: Re,
        isListed: ne,
        QG: Ye,
        cL: re,
        statusOf: oe
      } = ee;
      const {
        t: Ke,
        selectedLanguage: ie
      } = (0, Ae.F)(), we = (0, se.m)(), fe = (0, pe.m)("players"), Pe = null === fe.localId ? null : null !== (Qe = null === (je = fe.byId[fe.localId]) || void 0 === je ? void 0 : je.name) && void 0 !== Qe ? Qe : null, me = (0, le.useMemo)((() => (0, Oe.h)(we.friends, ae, Me.here.map((ee => ee.name)))), [we.friends, ae, Me.here]), ce = new Map(me.map((ee => [ee.friend.name.toLowerCase(), ee]))), ve = function(ee) {
        let {
          refused: Qe,
          listed: je,
          here: le,
          friends: Me,
          excluded: ae
        } = ee;
        const Re = Ve(ae),
          ne = ee => ee.filter((ee => {
            const Qe = ee.toLowerCase();
            return !Re.has(Qe) && (Re.add(Qe), !0)
          }));
        return {
          added: [],
          refused: ne(Qe),
          listed: ne(je),
          suggested: ne([...le, ...Me])
        }
      }({
        refused: Me.refused.map((ee => ee.name)),
        listed: Re,
        here: Me.here.map((ee => ee.name)),
        friends: me.flatMap((ee => "here" === ee.place ? [] : [ee.friend.name])),
        excluded: [...null === Pe ? [] : [Pe], ...[...Me.here, ...Me.away].flatMap((ee => "none" === ee.role || (0, Oe.i)(Re, ee.name) ? [] : [ee.name]))]
      }), [Se] = (0, le.useState)(ve), [Fe, ge] = (0, le.useState)([]), te = function(ee, Qe, je) {
        const le = Ve(je),
          Me = Ve([...je, ...ee.refused, ...ee.listed, ...ee.suggested]),
          ae = je => [...ee[je].filter((ee => !le.has(ee.toLowerCase()))), ...Qe[je].filter((ee => {
            const Qe = ee.toLowerCase();
            return !Me.has(Qe) && (Me.add(Qe), !0)
          }))];
        return {
          added: [...je],
          refused: ae("refused"),
          listed: ae("listed"),
          suggested: ae("suggested")
        }
      }(Se, ve, Fe), ze = (ee, Qe) => {
        var je, le;
        const ae = ee.toLowerCase(),
          Re = ce.get(ae),
          re = Me.here.find((ee => ee.name.toLowerCase() === ae)),
          Ae = Me.refused.find((ee => ee.name.toLowerCase() === ae)),
          we = null !== (je = null === oe || void 0 === oe ? void 0 : oe(ee)) && void 0 !== je ? je : null;
        let fe = null;
        we ? fe = (0, Te.jsx)(Ue, {
          status: we
        }) : Ae ? fe = Be(Ke, ie.code, "lobbyManage:triedToJoinAgo", Ae.at, Date.now()) : Re && re ? fe = Ke("lobbyManage:friendHere") : Re ? fe = "online" === Re.place ? Ke("lobbyManage:friendOnline") : Ke("lobbyManage:friend") : re && (fe = Ke("lobbyManage:hereStatus"));
        let Ne = null !== (le = null === Re || void 0 === Re ? void 0 : Re.friend) && void 0 !== le ? le : (0, Ge.g)(ee, null);
        return !Re && null !== re && void 0 !== re && re.id && (Ne = (0, he.i)(re.id, re.name).playerSocialPreview), (0, Te.jsx)(xe.d, {
          playerSocialPreview: Ne,
          isFriend: void 0 !== Re,
          hideFriendBadge: !0,
          status: fe,
          zIndex: Qe,
          IK: {
            on: ne(ee),
            onChange: Qe => {
              Ye(ee, Qe)
            }
          }
        }, ae)
      }, Le = [...te.added, ...te.refused];
      return (0, Te.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, Te.jsx)(Ne.e, {
          label: Ke("worldSocial:whitelist"),
          meta: Re.length
        }), (0, Te.jsx)(Ee.e, {
          label: Ke("lobbyManage:add"),
          icon: "user-check",
          placeholder: Ke("socialBar:enterPlayerName"),
          onSubmit: async ee => {
            const Qe = await re(ee);
            return Qe.ok && ge((Qe => [ee, ...Qe])), Qe
          }
        }), Le.length > 0 && (0, Te.jsx)("div", {
          className: "PlayerRows",
          children: Le.map(((ee, Qe) => ze(ee, Le.length - Qe)))
        }), (0, Te.jsx)(qe, {
          names: te.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Ke("lobbyManage:allOnWhitelist", {
            count: te.listed.length
          }),
          renderRow: ze
        }), (0, Te.jsx)(qe, {
          names: te.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Ke("lobbyManage:allCount", {
            count: te.suggested.length
          }),
          renderRow: ze
        })]
      })
    }

    function Ze(ee) {
      let {
        manage: Qe,
        listing: je
      } = ee;
      const {
        t: le
      } = (0, Ae.F)(), ae = (ee, je) => ((0, Me.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ee
      }), Qe.send({
        type: "setListing",
        field: ee,
        value: je
      }, `listing:${ee}`)), Re = ee => {
        const je = Qe.statusOf(`listing:${ee}`);
        return je && !je.ok && (0, Te.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Te.jsx)(Ue, {
            status: je
          })
        })
      };
      return (0, Te.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Te.jsx)(Ne.e, {
          label: le("lobbyManage:inWorldsList")
        }), (0, Te.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Te.jsx)("div", {
            className: "SliderText",
            children: le("lobbyManage:description")
          }), (0, Te.jsx)(Je, {
            value: je.description,
            ariaLabel: le("lobbyManage:description"),
            wide: !0,
            onSave: ee => ae("description", ee)
          })]
        }), Re("description"), (0, Te.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Te.jsx)("div", {
            className: "SliderText",
            children: le("lobbyManage:emojis")
          }), (0, Te.jsx)(Je, {
            value: je.emojis,
            ariaLabel: le("lobbyManage:emojis"),
            onSave: ee => ae("emojis", ee)
          })]
        }), Re("emojis"), (0, Te.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Te.jsx)("div", {
            className: "SliderText",
            children: le("lobbyManage:colour")
          }), (0, Te.jsx)(De, {
            value: je.colour,
            ariaLabel: le("lobbyManage:colour"),
            onSave: ee => {
              ae("colour", ee)
            }
          })]
        }), Re("colour")]
      })
    }

    function De(ee) {
      let {
        value: Qe,
        ariaLabel: je,
        onSave: Me
      } = ee;
      const ae = (0, le.useRef)(null),
        Re = (0, le.useRef)({
          value: Qe,
          onSave: Me
        });
      Re.current = {
        value: Qe,
        onSave: Me
      };
      const ne = (0, le.useRef)(null),
        Ye = (0, le.useRef)(!1),
        re = ee => {
          Ye.current && ee.value !== Re.current.value && ee.value !== ne.current && (ne.current = ee.value, Re.current.onSave(ee.value))
        };
      return (0, le.useEffect)((() => {
        ae.current && document.activeElement !== ae.current && (ae.current.value = Qe)
      }), [Qe]), (0, le.useEffect)((() => {
        const ee = ae.current,
          Qe = () => {
            re(ee)
          };
        return ee.addEventListener("change", Qe), () => {
          ee.removeEventListener("change", Qe), re(ee)
        }
      }), []), (0, Te.jsx)("input", {
        ref: ae,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Qe,
        "aria-label": je,
        onInput: () => {
          Ye.current = !0
        },
        onBlur: ee => {
          re(ee.currentTarget)
        }
      })
    }

    function eQ(ee) {
      let {
        manage: Qe
      } = ee;
      const {
        lobbyName: je,
        shownLobbyName: le
      } = (0, pe.m)("connectedGame");
      return Qe.state.you.canSetVisibility && null !== je ? (0, Te.jsx)(jQ, {
        manage: Qe,
        lobbyName: je,
        worldCode: null !== le && void 0 !== le ? le : je
      }, je) : (0, Te.jsx)(lQ, {
        manage: Qe,
        lobbyName: null !== je && void 0 !== je ? je : ""
      })
    }

    function QQ(ee) {
      return ee.map((ee => ee.toLowerCase())).sort().join(",")
    }

    function jQ(ee) {
      var Qe;
      let {
        manage: je,
        lobbyName: ae,
        worldCode: Re
      } = ee;
      const {
        t: ne
      } = (0, Ae.F)(), {
        settings: Ye,
        loading: re,
        change: oe,
        retry: Ke,
        refresh: ie
      } = (0, be.h)(ae), we = (0, se.m)(), {
        state: Pe
      } = je, me = (0, le.useRef)(Ye);
      me.current = Ye;
      const pe = QQ(null !== (Qe = Pe.whitelist) && void 0 !== Qe ? Qe : []),
        ve = null !== Pe.whitelist;
      (0, le.useEffect)((() => {
        const ee = me.current;
        null !== ee && (ee.visibility !== Pe.visibility || ve && QQ(ee.whitelist) !== pe) && ie()
      }), [Pe.visibility, pe, ve, ie]);
      const Se = async (ee, Qe) => {
        let je = null;
        return await oe(ee, Qe, {
          quiet: !0,
          onAnswer: ee => {
            je = ee
          }
        }), je
      }, he = (ee, Qe) => {
        null !== Qe && "error" in Qe && je.showStatus(ee, {
          ok: !1,
          text: [ne(Qe.error)]
        })
      }, Ge = async ee => {
        if (null === Ye || ee === Ye.visibility) return;
        (0, Me.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ee
        });
        const Qe = "whitelist" === ee ? (0, Oe.e)((0, Oe.h)(we.friends, ae, Pe.here.map((ee => ee.name))), (0, Xe.c)(ae), Ye.whitelist) : [],
          je = await Se({
            setVisibility: ee
          }, (Qe => ({
            ...Qe,
            visibility: ee
          })));
        he("mode", je), null === je || "error" in je || await (async ee => {
          for (const Qe of (0, Oe.j)(ee, He.D))
            if (!await oe({
                whitelistAdd: Qe
              }, (ee => (0, Oe.p)(ee, Qe, !0)))) return !1;
          return !0
        })(Qe)
      }, Fe = (0, le.useMemo)((() => {
        var ee;
        if (null === Ye) return [];
        const Qe = null !== (ee = Pe.whitelist) && void 0 !== ee ? ee : [];
        return [...Qe.filter((ee => (0, Oe.i)(Ye.whitelist, ee))), ...Ye.whitelist.filter((ee => !(0, Oe.i)(Qe, ee)))]
      }), [Ye, Pe.whitelist]), ge = je.statusOf("mode");
      return (0, Te.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Te.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Te.jsx)(Ne.e, {
            label: ne("worldSocial:whoCanJoin")
          }), null === Ye && re && (0, Te.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Te.jsx)(fe.d, {})
          }), null === Ye && !re && (0, Te.jsx)(ce.m, {
            className: "SmallTextLight",
            onClick: Ke,
            children: ne("worldSocial:loadFailed")
          }), null !== Ye && (0, Te.jsx)(de.c, {
            visibility: Ye.visibility,
            onPick: ee => {
              Ge(ee)
            }
          }), ge && (0, Te.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Te.jsx)(Ue, {
              status: ge
            })
          }), null !== Ye && "private" !== Ye.visibility && (0, Te.jsx)(ke.d, {
            worldCode: Re,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === Ye || void 0 === Ye ? void 0 : Ye.visibility) && (0, Te.jsx)(ue, {
          state: Pe,
          lobbyName: ae,
          listed: Fe,
          isListed: ee => (0, Oe.i)(Ye.whitelist, ee),
          QG: (ee, Qe) => {
            (0, Me.reportAnalyticsClick)(Qe ? {
              id: "lobby_manage.whitelist_add",
              value: "IK"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Se(Qe ? {
              whitelistAdd: [ee]
            } : {
              whitelistRemove: ee
            }, (je => (0, Oe.p)(je, [ee], Qe))).then((Qe => {
              he(`whitelist:${ee.toLowerCase()}`, Qe)
            }))
          },
          cL: async ee => {
            (0, Me.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Qe = await Se({
              whitelistAdd: [ee]
            }, (Qe => (0, Oe.p)(Qe, [ee], !0)));
            return null === Qe ? {
              ok: !1,
              error: ne("worldSocial:changeFailed")
            } : "error" in Qe ? {
              ok: !1,
              error: ne(Qe.error)
            } : (0, Oe.i)(Qe.notFound, ee) ? {
              ok: !1,
              error: ne("lobbyManage:noPlayerCalled", {
                playerName: ee
              })
            } : {
              ok: !0
            }
          },
          statusOf: ee => je.statusOf(`whitelist:${ee.toLowerCase()}`)
        }), "public" === (null === Ye || void 0 === Ye ? void 0 : Ye.visibility) && null !== Pe.listing && (0, Te.jsx)(Ze, {
          manage: je,
          listing: Pe.listing
        })]
      })
    }

    function lQ(ee) {
      var Qe;
      let {
        manage: je,
        lobbyName: le
      } = ee;
      const {
        t: ae
      } = (0, Ae.F)(), {
        state: Re
      } = je, ne = oe(), Ye = null !== (Qe = Re.whitelist) && void 0 !== Qe ? Qe : [];
      return (0, Te.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Te.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Te.jsx)(Ne.e, {
            label: ae("worldSocial:whoCanJoin")
          }), (0, Te.jsx)("div", {
            className: "LobbyManageModeText",
            children: ae(`worldSocial:${Re.visibility}`)
          })]
        }), "whitelist" === Re.visibility && Re.you.canEditWhitelist && (0, Te.jsx)(ue, {
          state: Re,
          lobbyName: le,
          listed: Ye,
          isListed: ee => {
            var Qe;
            return null !== (Qe = ne.get(ee.toLowerCase())) && void 0 !== Qe ? Qe : (0, Oe.i)(Ye, ee)
          },
          QG: (ee, Qe) => {
            (0, Me.reportAnalyticsClick)(Qe ? {
              id: "lobby_manage.whitelist_add",
              value: "IK"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const le = ee.toLowerCase();
            ne.hold(le, Qe, je.send(Qe ? {
              type: "whitelistAdd",
              names: [ee]
            } : {
              type: "whitelistRemove",
              name: ee
            }, `whitelist:${le}`))
          },
          cL: async ee => {
            (0, Me.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Qe = await je.send({
              type: "whitelistAdd",
              names: [ee]
            }, "whitelist-field");
            return Qe.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Te.jsx)(ze.e, {
                text: Qe.message
              })
            }
          },
          statusOf: ee => je.statusOf(`whitelist:${ee.toLowerCase()}`)
        }), "public" === Re.visibility && null !== Re.listing && (0, Te.jsx)(Ze, {
          manage: je,
          listing: Re.listing
        })]
      })
    }
    var MQ = je(7046),
      aQ = je(1652);
    const RQ = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const nQ = (0, le.memo)((function(ee) {
      var Qe;
      let {
        rule: je,
        value: le,
        status: Me,
        pending: ae,
        hiddenNames: Re,
        dJ: ne,
        onAction: Ye
      } = ee;
      const {
        t: re
      } = (0, Ae.F)(), oe = ee => ne(je, ee), Ke = (ee, Qe) => {
        Ye(je, ee, Qe)
      }, ie = te(re, je.label, Re), we = je.info ? te(re, je.info, Re) : void 0, fe = je.placeholder ? te(re, je.placeholder, Re) : void 0, Ne = (null !== (Qe = je.options) && void 0 !== Qe ? Qe : []).map((ee => ({
        value: ee.value,
        label: te(re, ee.label, Re)
      }))), Pe = Math.max(0, ...Ne.map((ee => function(ee) {
        let Qe = 0;
        for (const je of ee) Qe += RQ.test(je) ? 2 : 1;
        return Qe
      }(ee.label)))), me = Me && (0, Te.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Te.jsx)(Ue, {
          status: Me
        })
      }), pe = (0, Te.jsxs)("div", {
        className: "SliderText",
        children: [ie, void 0 !== we && (0, Te.jsx)(aQ.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: we
        })]
      });
      return "toggle" === je.kind ? (0, Te.jsxs)(Te.Fragment, {
        children: [(0, Te.jsx)(MQ.d, {
          label: ie,
          checked: !0 === le,
          circleInfoText: we,
          disabled: ae,
          onClick: oe
        }), me]
      }) : "choice" === je.kind && Ne.length <= 3 ? (0, Te.jsxs)(Te.Fragment, {
        children: [(0, Te.jsx)(MQ.h, {
          label: ie,
          options: Ne,
          value: String(le),
          circleInfoText: we,
          onChange: oe
        }), me]
      }) : (0, Te.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [pe, "choice" === je.kind && (0, Te.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": Pe
          },
          children: (0, Te.jsx)(Fe.c, {
            options: Ne,
            value: String(le),
            disabled: ae,
            revealOnOpen: !0,
            onChange: ee => {
              oe(ee.value)
            }
          })
        }), ("number" === je.kind || "text" === je.kind) && (0, Te.jsx)(Je, {
          value: null === le ? "" : String(le),
          placeholder: fe,
          ariaLabel: ie,
          onSave: ee => {
            const Qe = ee.trim(),
              le = Number(Qe);
            return oe("number" === je.kind && "" !== Qe && Number.isFinite(le) ? le : Qe)
          }
        }), "action" === je.kind && (0, Te.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Ne.length > 3 && (0, Te.jsx)(Fe.c, {
            options: Ne,
            value: {
              value: "",
              label: null !== fe && void 0 !== fe ? fe : ie
            },
            disabled: ae,
            revealOnOpen: !0,
            onChange: ee => {
              Ke(ee.value)
            }
          }), Ne.length > 0 && Ne.length <= 3 && Ne.map((ee => (0, Te.jsx)(ce.m, {
            className: "SmallTextLight",
            disabled: ae,
            onClick: () => {
              Ke(ee.value)
            },
            children: ee.label
          }, ee.value))), 0 === Ne.length && (0, Te.jsx)(ce.m, {
            className: "SmallTextLight",
            disabled: ae,
            onClick: () => {
              Ke()
            },
            children: null !== fe && void 0 !== fe ? fe : ie
          })]
        }), "names" === je.kind && (0, Te.jsx)(YQ, {
          names: Array.isArray(le) ? le : [],
          pending: ae,
          onAction: Ke
        }), me]
      })
    }));

    function YQ(ee) {
      let {
        names: Qe,
        pending: je,
        onAction: Me
      } = ee;
      const {
        t: ae
      } = (0, Ae.F)(), Re = (0, le.useRef)(null), [ne, Ye] = (0, le.useState)(""), re = () => {
        const ee = ne.trim();
        "" !== ee && (Me(ee, "add"), Re.current && (Re.current.value = ""), Ye(""))
      };
      return (0, Te.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Qe.map((ee => (0, Te.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Te.jsx)("span", {
            className: "LobbyManageNameText",
            children: ee
          }), (0, Te.jsx)(ce.m, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: ae("lobbyManage:removeName", {
              name: ee
            }),
            disabled: je,
            onClick: () => {
              Me(ee, "remove")
            },
            children: (0, Te.jsx)(we.e, {
              name: "xmark"
            })
          })]
        }, ee))), (0, Te.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Te.jsx)(Le.b, {
            domRef: Re,
            placeholderText: ae("lobbyManage:namePlaceholder"),
            ariaLabel: ae("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ee => {
              Ye(ee)
            },
            onEnter: re
          }), (0, Te.jsx)(ce.m, {
            className: "SmallTextLight",
            disabled: je || "" === ne.trim(),
            onClick: re,
            children: ae("lobbyManage:addHere")
          })]
        })]
      })
    }
    const rQ = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function oQ(ee, Qe) {
      return rQ.map((je => {
        let {
          group: le,
          title: Me
        } = je;
        const ae = ee.filter((ee => ee.group === le && void 0 === ee.parent)).map((je => {
          const le = !0 === Qe(je) ? ee.filter((ee => ee.parent === je.key)) : [];
          return {
            rule: je,
            children: le
          }
        }));
        return {
          group: le,
          title: Me,
          items: ae
        }
      }))
    }

    function KQ(ee) {
      return ee.flatMap((ee => {
        let {
          items: Qe
        } = ee;
        return Qe.flatMap((ee => {
          let {
            rule: Qe,
            children: je
          } = ee;
          return [Qe, ...je]
        }))
      }))
    }

    function iQ(ee) {
      let {
        manage: Qe,
        rowsShown: je
      } = ee;
      const {
        t: ae
      } = (0, Ae.F)(), Re = (0, pe.m)("hiddenPlayerNames"), {
        rules: ne
      } = Qe.state, Ye = oe(), re = ee => {
        const Qe = Ye.get(ee.key);
        return void 0 === Qe ? ee.value : Qe
      }, Ke = oQ(ne, re), [ie] = (0, le.useState)((() => KQ(Ke).map((ee => ee.key)))), we = je === 1 / 0 ? null : new Set(ie.slice(0, je)), fe = ee => null === we || we.has(ee.key), {
        hold: Pe
      } = Ye, me = (0, le.useCallback)(((ee, je) => {
        (0, Me.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ee.key
        });
        const le = Qe.send({
          type: "setRule",
          key: ee.key,
          value: je
        }, `rule:${ee.key}`);
        return Pe(ee.key, je, le), le
      }), [Qe, Pe]), ce = (0, le.useCallback)(((ee, je, le) => {
        (0, Me.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ee.key
        }), Qe.send({
          type: "ruleAction",
          key: ee.key,
          ...void 0 === je ? {} : {
            arg: je
          },
          ...void 0 === le ? {} : {
            op: le
          }
        }, `rule:${ee.key}`, void 0 === le ? ae("lobbyManage:setJustNow") : void 0)
      }), [Qe, ae]), ve = ee => {
        const je = `rule:${ee.key}`;
        return (0, Te.jsx)(nQ, {
          rule: ee,
          value: re(ee),
          status: Qe.statusOf(je),
          pending: Qe.isPending(je),
          hiddenNames: Re,
          dJ: me,
          onAction: ce
        }, ee.key)
      };
      return (0, Te.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Ke.map((ee => {
          let {
            group: Qe,
            title: je,
            items: Me
          } = ee;
          const Re = Me.filter((ee => {
            let {
              rule: Qe
            } = ee;
            return fe(Qe)
          }));
          return 0 === Re.length ? null : (0, Te.jsxs)(le.Fragment, {
            children: [(0, Te.jsx)(Ne.e, {
              label: ae(je)
            }), Re.map((ee => {
              let {
                rule: Qe,
                children: je
              } = ee;
              return 0 === je.length ? ve(Qe) : (0, Te.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [ve(Qe), je.filter(fe).map(ve)]
              }, Qe.key)
            }))]
          }, Qe)
        }))
      })
    }
    const AQ = {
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
      wQ = 5,
      fQ = (0, le.memo)((function(ee) {
        let {
          page: Qe,
          manage: je,
          leaderboard: Me,
          focusRequest: ae,
          onFocused: Re,
          ruleRowsShown: ne
        } = ee;
        return "leaderboard" === Qe ? (0, Te.jsx)(le.Suspense, {
          fallback: (0, Te.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Te.jsx)(fe.d, {})
          }),
          children: Me
        }) : "joining" === Qe ? (0, Te.jsx)(eQ, {
          manage: je
        }) : "rules" === Qe ? (0, Te.jsx)(iQ, {
          manage: je,
          rowsShown: ne
        }) : (0, Te.jsx)(Ie, {
          manage: je,
          focusRequest: ae,
          onFocused: Re
        })
      }));

    function NQ(ee) {
      let {
        page: Qe
      } = ee;
      const {
        t: je
      } = (0, Ae.F)(), le = AQ[Qe];
      return (0, Te.jsxs)(Te.Fragment, {
        children: [(0, Te.jsx)(we.e, {
          name: le.icon
        }), " ", (0, Te.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: je(le.title)
        })]
      })
    }

    function PQ(ee) {
      var Qe;
      const {
        t: je
      } = (0, Ae.F)(), {
        pages: ae,
        landing: Re
      } = ee, Ye = (0, le.useRef)(null), re = (0, le.useRef)(null), oe = (0, le.useRef)(null), Ke = (0, le.useRef)(new Map), [we, fe] = (0, le.useState)(null), pe = (0, le.useRef)(we), ce = (0, le.useRef)(0), [ve, Se] = (0, le.useState)(ae[0]), he = null !== we && void 0 !== we ? we : ae.includes(ve) ? ve : ae[0], [Ge] = (0, le.useState)(null !== (Qe = null === Re || void 0 === Re ? void 0 : Re.page) && void 0 !== Qe ? Qe : null), Fe = null !== Ge && ae.includes(Ge) ? [Ge, ...ae.filter((ee => ee !== Ge))] : ae, [ge] = (0, le.useState)((() => {
        const Qe = KQ(oQ(ee.manage.state.rules, (ee => ee.value)));
        return Math.max(1, Math.ceil(Qe.length / wQ))
      })), te = Fe.flatMap((ee => "rules" === ee ? Array(ge).fill(ee) : [ee])), Be = function(ee, Qe) {
        const [je, Me] = (0, le.useState)(ee), ae = je >= Qe;
        return ae && je !== 1 / 0 && Me(1 / 0), (0, le.useLayoutEffect)((() => {
          if (ae) return;
          let ee = !0;
          return (0, me.f)().then((() => {
            ee && Me((ee => ee + 1))
          })), () => {
            ee = !1
          }
        }), [je, ae]), ae ? 1 / 0 : je
      }(1, te.length), ze = te.slice(0, Be), Le = new Set(ze), Ue = Be < te.length, qe = Ue ? ze.filter((ee => "rules" === ee)).length * wQ : 1 / 0, Je = (0, le.useRef)(ee.focusRequest);
      Je.current = ee.focusRequest;
      const We = ee => {
          pe.current = ee, fe(ee)
        },
        Ce = () => {
          var ee, Qe;
          Ye.current.style.scrollPaddingTop = `${null!==(ee=null===(Qe=oe.current)||void 0===Qe?void 0:Qe.offsetHeight)&&void 0!==ee?ee:0}px`
        },
        ye = ee => {
          const Qe = Ye.current,
            je = Ke.current.get(ee);
          if (void 0 === je) return;
          const le = document.activeElement,
            Me = Je.current,
            ae = null === Me ? null : je.querySelector(`[data-lobby-manage-row="${CSS.escape(Me.name)}"]`);
          Ce(), le instanceof HTMLElement && null !== ae && void 0 !== ae && ae.contains(le) ? le.scrollIntoView({
            block: "center"
          }) : null === je.previousElementSibling ? Qe.scrollTop = 0 : je.scrollIntoView({
            block: "start"
          }), ce.current = Qe.scrollTop
        },
        Ie = ee => {
          (0, Me.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ee
          }), We(ee), ye(ee)
        },
        He = () => {
          var ee, Qe;
          const je = Ye.current,
            le = je.getBoundingClientRect().top + (null !== (ee = null === (Qe = oe.current) || void 0 === Qe ? void 0 : Qe.offsetHeight) && void 0 !== ee ? ee : 0),
            Me = ae.map((ee => {
              var Qe, je;
              return (null !== (Qe = null === (je = Ke.current.get(ee)) || void 0 === je ? void 0 : je.getBoundingClientRect().top) && void 0 !== Qe ? Qe : 1 / 0) - le
            })),
            Re = !Ue && je.scrollTop + je.clientHeight >= je.scrollHeight - 1;
          Se(ae[(0, ne.k)(Me, Re)])
        },
        se = () => {
          null !== pe.current && (We(null), He())
        };
      (0, le.useLayoutEffect)((() => {
        null !== Re && ae.includes(Re.page) && Ie(Re.page)
      }), [null === Re || void 0 === Re ? void 0 : Re.seq]), (0, le.useLayoutEffect)((() => {
        null === pe.current || ae.includes(pe.current) || se()
      }));
      const {
        onFocused: be
      } = ee, de = (0, le.useCallback)((ee => {
        null !== pe.current && ye(pe.current), be(ee)
      }), [be]);
      (0, le.useLayoutEffect)((() => {
        const ee = pe.current;
        null !== ee && (!Ue || ae.indexOf(te[Be - 1]) < ae.indexOf(ee)) && ye(ee)
      }), [Be]), (0, le.useEffect)((() => {
        const ee = new ResizeObserver((() => {
          null !== pe.current ? ye(pe.current) : Ce()
        }));
        return ee.observe(Ye.current), ee.observe(re.current), () => {
          ee.disconnect()
        }
      }), []), (0, le.useLayoutEffect)((() => {
        const ee = oe.current,
          Qe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".SegmentedToggleOptionSelected");
        Qe && (ee.scrollLeft = Math.min(Qe.offsetLeft, Math.max(ee.scrollLeft, Qe.offsetLeft + Qe.offsetWidth - ee.clientWidth)))
      }), [he]);
      return (0, Te.jsxs)("div", {
        ref: Ye,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === pe.current ? He() : Math.abs(Ye.current.scrollTop - ce.current) > 1 && se()
        },
        onClick: ee => {
          var Qe;
          null !== (Qe = oe.current) && void 0 !== Qe && Qe.contains(ee.target) || se()
        },
        onFocus: ee => {
          var Qe;
          const je = null === pe.current ? null : Ke.current.get(pe.current);
          !je || je.contains(ee.target) || null !== (Qe = oe.current) && void 0 !== Qe && Qe.contains(ee.target) || se()
        },
        children: [ae.length > 1 && (0, Te.jsx)("div", {
          ref: oe,
          className: "LobbyManageChips",
          children: (0, Te.jsx)(Pe.b, {
            options: ae.map((ee => ({
              value: ee,
              label: (0, Te.jsx)(NQ, {
                page: ee
              }),
              ariaLabel: je(AQ[ee].title)
            }))),
            value: he,
            padTabs: "2",
            ariaLabel: je("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Ie
          })
        }), (0, Te.jsx)("div", {
          ref: re,
          className: ie()("LobbyManageInner", {
            Staging: Ue
          }),
          children: ae.filter((ee => Le.has(ee))).map((Qe => {
            const je = Qe === we;
            return (0, Te.jsxs)("section", {
              ref: ee => {
                ee ? Ke.current.set(Qe, ee) : Ke.current.delete(Qe)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": je || void 0,
              children: [ae.length > 1 && (0, Te.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": je || void 0,
                "data-pad-unavailable": je || void 0,
                children: (0, Te.jsx)(Ne.e, {
                  label: (0, Te.jsx)(NQ, {
                    page: Qe
                  })
                })
              }), (0, Te.jsx)(fQ, {
                page: Qe,
                manage: ee.manage,
                leaderboard: ee.leaderboard,
                focusRequest: ee.focusRequest,
                onFocused: de,
                ruleRowsShown: "rules" === Qe ? qe : 1 / 0
              })]
            }, Qe)
          }))
        })]
      })
    }

    function mQ(ee) {
      return void 0 === (null === ee || void 0 === ee ? void 0 : ee.page) ? null : {
        page: ee.page,
        seq: ee.seq
      }
    }

    function pQ(ee) {
      let {
        leaderboard: Qe
      } = ee;
      const je = function() {
          const ee = (0, Ye.k)("lobbyManage"),
            [Qe, je] = (0, le.useReducer)((ee => ee + 1), 0),
            [Me] = (0, le.useState)((() => new re.b(je)));
          return (0, le.useEffect)((() => {
            const ee = Me.nextDeadline();
            if (null === ee) return;
            const Qe = setTimeout((() => {
              Me.expire(Date.now()), je()
            }), Math.max(0, ee - Date.now()));
            return () => {
              clearTimeout(Qe)
            }
          })), (0, le.useMemo)((() => null === ee ? null : {
            state: ee,
            send: (ee, Qe, le) => {
              const ae = Me.send(ee, Qe, null !== le && void 0 !== le ? le : null);
              return je(), ae
            },
            statusOf: ee => Me.statusOf(ee, Date.now()),
            showStatus: (ee, Qe) => {
              Me.show(ee, Qe)
            },
            isPending: ee => Me.isPending(ee)
          }), [ee, Qe, Me])
        }(),
        oe = (0, ne.m)((0, ae.b)()),
        Ke = (0, Re.l)(),
        [ie, Ae] = (0, le.useState)((() => mQ(Ke))),
        [we, fe] = (0, le.useState)(null);
      return (0, le.useEffect)((() => {
        null === Ke && (0, Me.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, le.useEffect)((() => {
        null !== Ke && (Ae((ee => (null === ee || void 0 === ee ? void 0 : ee.seq) === Ke.seq ? ee : mQ(Ke))), void 0 !== Ke.focusName && "players" === Ke.page ? fe({
          name: Ke.focusName,
          seq: Ke.seq
        }) : (0, Re.h)(Ke.seq))
      }), [null === Ke || void 0 === Ke ? void 0 : Ke.seq]), null === je ? null : (0, Te.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, Te.jsx)(PQ, {
          pages: (0, ne.h)(je.state, oe),
          manage: je,
          leaderboard: Qe,
          focusRequest: we,
          onFocused: Re.h,
          landing: ie
        })
      })
    }
  },
  40297: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      f: () => Ye
    });
    var le = je(1815),
      Me = je(2407),
      ae = je(2379);
    const Re = 1e4;
    let ne = 0;

    function Ye(ee) {
      const Qe = ++ne;
      return new Promise((je => {
        const ne = Qe => {
            Ye(), clearTimeout(re), !1 === (null === Qe || void 0 === Qe ? void 0 : Qe.ok) && (0, le.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ee.type
            }), je(Qe)
          },
          Ye = Me.e.subscribe("lobbyManage", (ee => {
            const je = function(ee, Qe) {
              var je;
              return null !== (je = null === ee || void 0 === ee ? void 0 : ee.results.find((ee => ee.requestId === Qe))) && void 0 !== je ? je : null
            }(ee, Qe);
            null !== je && ne(je)
          })),
          re = setTimeout((() => {
            ne(null)
          }), Re);
        ae.gameBridge.send("lobbyManage", {
          ...ee,
          requestId: Qe
        })
      }))
    }
    const re = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class oe {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye;
        this.onChange = ee, this.sendAction = Qe, this.pending = new Map, this.statuses = new Map
      }
      send(ee, Qe, je) {
        var le;
        return this.statuses.delete(Qe), this.pending.set(Qe, (null !== (le = this.pending.get(Qe)) && void 0 !== le ? le : 0) + 1), this.sendAction(ee).then((ee => {
          var le;
          const Me = null !== ee && void 0 !== ee ? ee : {
              requestId: -1,
              ok: !1,
              message: re
            },
            ae = (null !== (le = this.pending.get(Qe)) && void 0 !== le ? le : 1) - 1;
          ae > 0 ? this.pending.set(Qe, ae) : this.pending.delete(Qe);
          const Re = !Me.ok || Me.message.length > 0 ? Me.message : null === je ? null : [je];
          return null !== Re && this.statuses.set(Qe, {
            ok: Me.ok,
            text: Re,
            until: Date.now() + 4e3
          }), this.onChange(), Me
        }))
      }
      show(ee, Qe) {
        this.statuses.set(ee, {
          ...Qe,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ee) {
        for (const [Qe, je] of this.statuses) je.until <= ee && this.statuses.delete(Qe)
      }
      nextDeadline() {
        let ee = null;
        for (const je of this.statuses.values()) {
          var Qe;
          ee = Math.min(null !== (Qe = ee) && void 0 !== Qe ? Qe : 1 / 0, je.until)
        }
        return ee
      }
      statusOf(ee, Qe) {
        const je = this.statuses.get(ee);
        return !je || je.until <= Qe ? null : {
          ok: je.ok,
          text: je.text
        }
      }
      isPending(ee) {
        return this.pending.has(ee)
      }
    }
  },
  40300: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne,
      h: () => Ke,
      i: () => oe,
      k: () => re,
      o: () => Re,
      p: () => le,
      s: () => ae
    });
    const le = 2;

    function Me(ee, Qe, je) {
      const le = ee.filter((ee => ee.name !== Qe)),
        Me = le.filter((ee => "none" === ee.role)).sort(((ee, Qe) => Qe.at - ee.at)),
        ae = le.filter((ee => "none" !== ee.role)).sort(((ee, Qe) => je.indexOf(ee.role) - je.indexOf(Qe.role) || Qe.at - ee.at));
      return [...ee.some((ee => ee.name === Qe)) && null !== Qe ? [Qe] : [], ...[...Me, ...ae].map((ee => ee.name))]
    }

    function ae(ee, Qe) {
      const je = ee.banned.map((ee => ee.name)),
        le = new Set(je);
      return {
        here: Me(ee.here, Qe, ee.roles.map((ee => ee.role))),
        away: ee.away.filter((ee => !le.has(ee.name))).map((ee => ee.name)),
        banned: je
      }
    }

    function Re(ee, Qe, je) {
      const le = new Set([...ee.here, ...ee.away, ...ee.banned]),
        Me = ae(Qe, je),
        Re = Qe => {
          const je = Me[Qe].filter((ee => !le.has(ee)));
          for (const ee of je) le.add(ee);
          return [...ee[Qe], ...je]
        };
      return {
        here: Re("here"),
        away: Re("away"),
        banned: Re("banned")
      }
    }

    function ne(ee, Qe) {
      const je = ee.here.find((ee => ee.name === Qe));
      if (je) return {
        section: "here",
        player: je
      };
      const le = ee.banned.find((ee => ee.name === Qe));
      if (le) return {
        section: "banned",
        bannedAt: le.at
      };
      const Me = ee.away.find((ee => ee.name === Qe));
      return Me ? {
        section: "away",
        player: Me
      } : {
        section: "gone"
      }
    }
    const Ye = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function re(ee) {
      const Qe = ee.can.roles.filter((Qe => "none" !== Qe || "none" !== ee.role));
      return Qe.some((Qe => Qe !== ee.role)) ? Qe : []
    }

    function oe(ee, Qe) {
      if ("banned" === ee.section) return {
        ...Ye,
        unban: !0
      };
      if ("gone" === ee.section) return Ye;
      const {
        player: je
      } = ee, le = "here" === ee.section, Me = re(je), ae = le && Qe && null !== je.gamemode && je.can.gamemode;
      return {
        gamemode: ae,
        roles: Me,
        fixedRole: 0 !== Me.length || "none" === je.role && !ae ? null : je.role,
        kick: le && je.can.kick,
        ban: je.can.ban,
        unban: !1
      }
    }

    function Ke(ee, Qe) {
      return ee.here.filter((ee => ee.name !== Qe && "none" === ee.role && ee.can.kick)).length
    }
  },
  40561: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ke
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(2052),
      ne = je(1768),
      Ye = je(1782),
      re = je(1676),
      oe = je(1515);

    function Ke(ee) {
      let {
        label: Qe,
        icon: je,
        placeholder: Me,
        onSubmit: Ke
      } = ee;
      const ie = (0, le.useRef)(null),
        [Ae, we] = (0, le.useState)(""),
        [fe, Ne] = (0, le.useState)("Enter"),
        [Pe, me] = (0, le.useState)(null);
      (0, le.useEffect)((() => {
        if ("Success" !== fe && "Error" !== fe) return;
        const ee = setTimeout((() => {
          "Success" === fe && ie.current && (ie.current.value = "", we("")), Ne("Enter")
        }), "Success" === fe ? 1e3 : 4e3);
        return () => {
          clearTimeout(ee)
        }
      }), [fe]);
      const pe = () => {
        const ee = Ae.trim();
        "" !== ee && "Enter" === fe && (Ne("Loading"), Ke(ee).then((ee => {
          ie.current && ("error" in ee ? null === ee.error ? Ne("Enter") : (me(ee.error), Ne("Error")) : Ne("Success"))
        })))
      };
      return (0, oe.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ee => {
          ee.target === ie.current && "Escape" !== ee.key && ee.stopPropagation()
        },
        children: [(0, oe.jsxs)("div", {
          className: ae()("AddFriendBodyOverlay", `AddFriendBodyOverlay${fe}`),
          children: ["Loading" === fe && (0, oe.jsx)(Ye.d, {}), "Success" === fe && (0, oe.jsx)(re.e, {
            name: "check"
          }), "Error" === fe && Pe]
        }), (0, oe.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, oe.jsx)(Re.b, {
            className: "PlayerSearchInput",
            domRef: ie,
            maxLength: 32,
            placeholderText: Me,
            ariaLabel: Me,
            stopPropagation: !1,
            onValueChange: ee => {
              we(ee)
            },
            onEnter: pe
          }), (0, oe.jsxs)(ne.i, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== fe || "" === Ae.trim(),
            onClick: pe,
            children: [(0, oe.jsx)(re.e, {
              name: je
            }), " ", Qe]
          })]
        })]
      })
    }
  },
  40546: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ke
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1412),
      ne = je(1676),
      Ye = je(1515);
    const re = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      oe = ["unlisted", "public", "whitelist", "private"];

    function Ke(ee) {
      let {
        visibility: Qe,
        onPick: je
      } = ee;
      const {
        t: Me
      } = (0, Re.F)(), Ke = (0, le.useRef)([]);
      return (0, Ye.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Me("worldSocial:whoCanJoin"),
        children: oe.map(((ee, le) => {
          const Re = ee === Qe;
          return (0, Ye.jsxs)("button", {
            ref: ee => {
              Ke.current[le] = ee
            },
            type: "button",
            className: ae()("WorldSocialTile", {
              WorldSocialTileSelected: Re
            }),
            "aria-pressed": Re,
            tabIndex: Re ? 0 : -1,
            onKeyDown: ee => {
              ((ee, Qe) => {
                const je = "ArrowRight" === ee.key || "ArrowDown" === ee.key ? 1 : "ArrowLeft" === ee.key || "ArrowUp" === ee.key ? -1 : 0;
                var le;
                0 !== je && (ee.preventDefault(), null === (le = Ke.current[(Qe + je + oe.length) % oe.length]) || void 0 === le || le.focus())
              })(ee, le)
            },
            onClick: () => {
              je(ee)
            },
            children: [(0, Ye.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Ye.jsx)(ne.e, {
                name: re[ee]
              })
            }), (0, Ye.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Ye.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Me(`worldSocial:${ee}`)
              }), (0, Ye.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Me(`worldSocial:${ee}Description`)
              })]
            })]
          }, ee)
        }))
      })
    }
  },
  40557: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne
    });
    var le = je(1412),
      Me = je(4766),
      ae = je(5906),
      Re = je(1515);

    function ne(ee) {
      let {
        IK: Qe,
        children: je,
        ...ne
      } = ee;
      const {
        t: Ye
      } = (0, le.F)();
      return (0, Re.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Qe.onChange(!Qe.on)
        },
        children: (0, Re.jsx)(Me.c, {
          ...ne,
          opensProfileCard: !1,
          children: (0, Re.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ee => {
              ee.stopPropagation()
            },
            children: [je, (0, Re.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Re.jsx)(ae.b, {
                checked: Qe.on,
                disabled: !1,
                ariaLabel: Ye("worldSocial:letJoin", {
                  playerName: ne.playerSocialPreview.name
                }),
                onChange: ee => {
                  Qe.onChange(ee.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  40540: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => fe
    });
    var le = je(69),
      Me = je(1412),
      ae = je(1987),
      Re = je(117),
      ne = je(20),
      Ye = je(1815),
      re = je(4811),
      oe = je(5829),
      Ke = je(36975),
      ie = je(1768),
      Ae = je(1676),
      we = je(1515);

    function fe(ee) {
      let {
        worldCode: Qe,
        message: je,
        discordInvite: fe
      } = ee;
      const {
        t: Ne
      } = (0, Me.F)(), {
        isTouchScreen: Pe
      } = (0, ne.n)(["isTouchScreen"]), me = Re.featureFlags.canUseInviteLinks, pe = (0, Ke.g)(me && null === je), [ce, ve] = (0, re.g)(), Se = (0, le.useRef)(null);
      if (null !== je) return (0, we.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, we.jsx)(Ae.e, {
          name: "lock"
        }), (0, we.jsx)("span", {
          children: je
        })]
      });
      const he = me ? pe : Qe,
        Ge = Pe && me && (0, re.d)();
      return (0, we.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!me && (0, we.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Ne("worldSocial:worldCode")
        }), (0, we.jsx)("input", {
          ref: Se,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== he && void 0 !== he ? he : "",
          "aria-label": Ne(me ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ee => {
            ee.currentTarget.select()
          }
        }), (0, we.jsxs)(ie.i, {
          className: "WorldSocialCopy",
          disabled: null === he,
          onClick: () => {
            null !== he && (0, re.f)(he, {
              useShareSheet: Ge,
              onOutcome: ee => {
                if ((0, Ye.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== ee || me ? ee : "code"
                  }), "copied" === ee) ve();
                else if ("failed" === ee) {
                  var Qe;
                  null === (Qe = Se.current) || void 0 === Qe || Qe.focus(), ae.h.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, we.jsx)(Ae.e, {
            name: ce ? "check" : Ge ? "up-from-bracket" : "copy"
          }), " ", Ne(ce ? "general:copied" : Ge ? "worldSocial:share" : "general:copy")]
        }), fe && (0, we.jsxs)(ie.i, {
          className: "WorldSocialCopy",
          onClick: oe.openDiscordInvite,
          children: [(0, we.jsx)(Ae.e, {
            name: "user-plus"
          }), " ", Ne("general:invite")]
        })]
      })
    }
  },
  40555: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ae,
      f: () => ie,
      g: () => Ke
    });
    var le = je(706),
      Me = je(1412),
      ae = je(1978),
      Re = je(4766),
      ne = je(4395),
      Ye = je(1768),
      re = je(40557),
      oe = je(1515);

    function Ke(ee, Qe) {
      var je;
      return {
        isError: !1,
        name: ee,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Qe && void 0 !== Qe ? Qe : {},
        nameColour: null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.nameColour) && void 0 !== je ? je : le.b,
        location: {
          status: "offline"
        }
      }
    }

    function ie(ee) {
      let {
        player: Qe,
        isFriend: je = !1,
        status: le,
        showLocation: Ye = void 0 === le,
        IK: Ke,
        onSendFriendRequest: ie,
        actions: Ae,
        zIndex: we
      } = ee;
      const {
        t: fe
      } = (0, Me.F)();
      let Ne = le;
      null !== Ke && void 0 !== Ke && Ke.on && (Ne = (0, oe.jsxs)(oe.Fragment, {
        children: [null !== le && void 0 !== le ? le : (0, oe.jsx)(ne.b, {
          socialPreview: Qe
        }), (0, oe.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", fe("worldSocial:canJoin")]
        })]
      }));
      const Pe = {
        playerSocialPreview: Qe,
        isFriend: je,
        hideFriendBadge: !0,
        onFriendRemoved: je ? ee => {
          ae.c.removeFriendFromState(ee)
        } : void 0,
        status: Ne,
        showLocation: Ye,
        onSendFriendRequest: ie,
        zIndex: we
      };
      return Ke ? (0, oe.jsx)(re.d, {
        ...Pe,
        IK: Ke,
        children: Ae
      }) : (0, oe.jsx)(Re.c, {
        ...Pe,
        opensProfileCard: !1,
        children: Ae || void 0
      })
    }

    function Ae(ee) {
      let {
        row: Qe,
        IK: je,
        canInvite: le,
        invited: ae,
        onInvite: Re,
        zIndex: ne
      } = ee;
      const {
        t: re
      } = (0, Me.F)(), Ke = "online" === Qe.place ? Ye.i : Ye.m;
      return (0, oe.jsx)(ie, {
        player: Qe.friend,
        isFriend: !0,
        status: "here" === Qe.place ? re("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        IK: je,
        zIndex: ne,
        actions: le && (0, oe.jsx)(Ke, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: ae,
          onClick: Re,
          ariaLabel: `${re("worldSocial:invite")} ${Qe.friend.name}`,
          children: re(ae ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  40529: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      g: () => Re,
      h: () => re
    });
    var le = je(69),
      Me = je(6225),
      ae = je(1987);

    function Re(ee) {
      const Qe = {
        lobbyName: ee,
        answer: null,
        response: Me.c.getSocialSettings(ee)
      };
      return Qe.response.then((ee => {
        Qe.answer = ee
      })), Qe
    }
    const ne = new Map;

    function Ye(ee) {
      ne.set(ee.lobbyName, ee)
    }

    function re(ee) {
      const [Qe] = (0, le.useState)((() => function(ee) {
        var Qe;
        const je = null !== (Qe = ne.get(ee)) && void 0 !== Qe ? Qe : null;
        return null !== je && void 0 !== je && je.answer && "error" in je.answer ? null : je
      }(ee))), [je, Re] = (0, le.useState)((() => null !== Qe && void 0 !== Qe && Qe.answer && "settings" in Qe.answer ? Qe.answer.settings : null)), [Ye, re] = (0, le.useState)(!0), [oe, Ke] = (0, le.useState)(null !== je), ie = (0, le.useRef)(je);
      ie.current = je;
      const Ae = (0, le.useRef)(0),
        we = (0, le.useRef)(0),
        fe = (0, le.useRef)(!1),
        Ne = (0, le.useRef)(!0),
        Pe = (0, le.useCallback)((async Qe => {
          const je = ++Ae.current,
            le = await (null !== Qe && void 0 !== Qe ? Qe : Me.c.getSocialSettings(ee));
          Ne.current && je === Ae.current && (Ke(!0), re(!1), "error" in le || Re(le.settings))
        }), [ee]),
        me = (0, le.useCallback)((() => {
          re(!0), Pe()
        }), [Pe]),
        pe = (0, le.useCallback)((() => {
          we.current > 0 ? fe.current = !0 : Pe()
        }), [Pe]);
      (0, le.useEffect)((() => (Ne.current = !0, ne.delete(ee), re(!0), Pe(null === Qe || void 0 === Qe ? void 0 : Qe.response), () => {
        Ne.current = !1
      })), [Pe, ee, Qe]);
      const ce = ee => {
        Ae.current++, re(!1), ie.current = ee, Re(ee)
      };
      return {
        settings: je,
        loading: Ye,
        answered: oe,
        retry: me,
        refresh: pe,
        change: async function(Qe, je) {
          let {
            quiet: le = !1,
            onAnswer: Re
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const ne = ie.current;
          if (null === ne) return !1;
          ce(je(ne)), we.current > 0 && (fe.current = !0), we.current++;
          const Ye = await Me.c.setSocialSettings(ee, Qe);
          we.current--;
          const re = !("error" in Ye);
          if (!Ne.current) return re;
          if (null === Re || void 0 === Re || Re(Ye), le);
          else if ("error" in Ye) ae.h.showMessage({
            translationKey: Ye.error
          });
          else
            for (const ee of Ye.notFound) ae.h.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ee
              }
            });
          if (we.current > 0) return re;
          const oe = fe.current;
          return fe.current = !1, !oe && "settings" in Ye ? ce(Ye.settings) : (oe || ce(ne), Pe()), re
        }
      }
    }
  },
  40570: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => ae
    });
    var le = je(713);
    const Me = new Map;

    function ae(ee, Qe) {
      var je;
      const le = null !== (je = Me.get(ee)) && void 0 !== je ? je : new Map;
      le.set(Qe, Date.now()), Me.set(ee, le)
    }

    function Re(ee) {
      const Qe = Me.get(ee);
      if (!Qe) return [];
      const je = Date.now();
      for (const [Me, ae] of Qe) je - ae >= le.v && Qe.delete(Me);
      return [...Qe.keys()]
    }
  },
  40533: (ee, Qe, je) => {
    function le(ee, Qe) {
      const je = Qe.toLowerCase();
      for (const le of ee)
        if (le.toLowerCase() === je) return !0;
      return !1
    }

    function Me(ee, Qe, je) {
      const Me = [],
        ae = [],
        Re = [];
      for (const ne of ee) !ne.isError && ne.name && ("inGame" === ne.location.status && ne.location.inLobbyName === Qe || le(je, ne.name) ? ae.push({
        friend: ne,
        place: "here"
      }) : "offline" === ne.location.status ? Re.push({
        friend: ne,
        place: "offline"
      }) : Me.push({
        friend: ne,
        place: "online"
      }));
      return [...Me, ...ae, ...Re]
    }

    function ae(ee, Qe, je) {
      const Me = [],
        ae = ee.flatMap((ee => "here" === ee.place ? [ee.friend.name] : []));
      for (const Re of [...ae, ...Qe]) le(Me, Re) || le(je, Re) || Me.push(Re);
      return Me
    }

    function Re(ee, Qe) {
      return null === ee || void 0 === ee || !ee.canManage || le(ee.whitelist, Qe) ? "none" : "whitelist" === ee.visibility ? "required" : "quiet"
    }

    function ne(ee) {
      if (null === ee) return !0;
      const {
        visibility: Qe
      } = ee;
      return "public" === Qe || "unlisted" === Qe || "whitelist" === Qe && ee.canManage
    }

    function Ye(ee, Qe, je) {
      if (je) {
        const je = Qe.filter((Qe => !le(ee.whitelist, Qe)));
        return {
          ...ee,
          whitelist: [...ee.whitelist, ...je]
        }
      }
      return {
        ...ee,
        whitelist: ee.whitelist.filter((ee => !le(Qe, ee)))
      }
    }

    function re(ee, Qe) {
      const je = [];
      for (let le = 0; le < ee.length; le += Qe) je.push(ee.slice(le, le + Qe));
      return je
    }
    je.d(Qe, {
      b: () => ne,
      e: () => ae,
      h: () => Me,
      i: () => le,
      j: () => re,
      n: () => Re,
      p: () => Ye
    })
  },
  40813: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(69),
      Me = je(3888);

    function ae() {
      const ee = (0, Me.k)("lobbyLeaderboardInfo");
      return (0, le.useMemo)((() => function(ee) {
        if (null === ee) return null;
        const Qe = Object.entries(ee),
          je = Qe.filter((ee => {
            let [, Qe] = ee;
            return void 0 !== Qe
          }));
        if (je.length === Qe.length) return ee;
        const le = Object.fromEntries(je),
          Me = Object.keys(ee).filter((ee => !Object.hasOwn(le, ee)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Me.join(", ")}`), le
      }(ee)), [ee])
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);