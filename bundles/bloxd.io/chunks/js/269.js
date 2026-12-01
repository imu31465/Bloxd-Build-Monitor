export const id = 269;
export const ids = [269];
export const modules = {
  43877: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      LobbyManageView: () => ZM
    });
    var Be = Pe(59),
      fe = Pe(1729),
      Ee = Pe(39483),
      Ne = Pe(3538),
      Qe = Pe(3543),
      Fe = Pe(3529),
      ge = Pe(39093);

    function Ue() {
      const [ee, Me] = (0, Be.useState)(new Map);
      return {
        get: Me => ee.get(Me),
        hold: (0, Be.useCallback)(((ee, Pe, Be) => {
          Me((Me => new Map(Me).set(ee, Pe))), Be.then((() => {
            Me((Me => {
              const Pe = new Map(Me);
              return Pe.delete(ee), Pe
            }))
          }))
        }), [])
      }
    }
    var Ke = Pe(1251),
      ke = Pe.n(Ke),
      ie = Pe(1355),
      de = Pe(1585),
      me = Pe(1576),
      Oe = Pe(3885),
      Re = Pe(4410),
      ue = Pe(4887);
    var Ze = Pe(2306),
      Se = Pe(1702),
      re = Pe(39100),
      Ie = Pe(3875),
      De = Pe(3993),
      be = Pe(39241),
      ve = Pe(4564),
      ne = Pe(349);

    function Ae(ee, Me, Pe) {
      return Me.map((Me => {
        if ("string" === typeof Me) return Me;
        const Be = "str" in Me ? Me.str : Me;
        return "string" === typeof Be ? Be : "entityName" in Be ? Be.entityName : "translationKey" in Be ? ee(Be.translationKey, (0, ie.m)(Be.params, Pe)) : ""
      })).join("")
    }

    function ae(ee, Me, Pe, Be, fe) {
      return fe - Be < 6e4 ? ee(`${Pe}JustNow`) : ee(Pe, {
        time: (0, ne.bb)((0, ie.j)(Me, Pe), Be, fe)
      })
    }
    var oe = Pe(2242),
      we = Pe(1951),
      Je = Pe(1456);

    function Xe(ee) {
      let {
        status: Me
      } = ee;
      return (0, Je.jsx)("span", {
        className: ke()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Me.ok
        }),
        children: (0, Je.jsx)(oe.e, {
          text: Me.text
        })
      })
    }

    function le(ee) {
      let {
        names: Me,
        cap: Pe,
        filterFrom: fe,
        moreLabel: Ee,
        reveal: Ne = null,
        renderRow: Qe
      } = ee;
      const {
        t: Fe
      } = (0, ie.A)(), [ge, Ue] = (0, Be.useState)(!1), [Ke, ke] = (0, Be.useState)(""), me = ge || null !== Ne && Me.indexOf(Ne) >= Pe, Re = (me || Me.length <= Pe) && null !== fe && Me.length > fe, ue = Ke.trim().toLowerCase();
      let Ze = me ? Me : Me.slice(0, Pe);
      return Re && "" !== ue && (Ze = Ze.filter((ee => ee.toLowerCase().includes(ue)))), (0, Je.jsxs)(Je.Fragment, {
        children: [Re && (0, Je.jsx)(we.d, {
          className: "LobbyManageFilter",
          placeholderText: Fe("lobbyManage:findName"),
          ariaLabel: Fe("lobbyManage:findName"),
          onValueChange: ee => {
            ke(ee)
          }
        }), Ze.length > 0 && (0, Je.jsx)("div", {
          className: "PlayerRows",
          children: Ze.map(((ee, Me) => Qe(ee, Ze.length - Me)))
        }), !me && Me.length > Pe && (0, Je.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Je.jsx)(Oe.e, {
            label: (0, Je.jsxs)(Je.Fragment, {
              children: [Ee, " ", (0, Je.jsx)(de.c, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Ue(!0)
            }
          })
        })]
      })
    }

    function Ge(ee) {
      let {
        value: Me,
        placeholder: Pe,
        ariaLabel: fe,
        maxLength: Ee,
        wide: Ne = !1,
        onSave: Qe
      } = ee;
      const Fe = (0, Be.useRef)(null),
        [ge, Ue] = (0, Be.useState)(0),
        Ke = (0, Be.useRef)(!0),
        ie = (0, Be.useRef)(null),
        de = (0, Be.useRef)({
          value: Me,
          onSave: Qe
        });
      de.current = {
        value: Me,
        onSave: Qe
      };
      const me = () => {
        const ee = ie.current;
        ie.current = null, null !== ee && ee !== de.current.value && de.current.onSave(ee).then((() => {
          Ke.current && Ue((ee => ee + 1))
        }))
      };
      return (0, Be.useEffect)((() => {
        null === ie.current && Fe.current && (Fe.current.value = Me)
      }), [Me, ge]), (0, Be.useEffect)((() => () => {
        Ke.current = !1, me()
      }), []), (0, Je.jsx)("div", {
        className: ke()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Ne
        }),
        onBlur: me,
        children: (0, Je.jsx)(we.d, {
          domRef: Fe,
          defaultValue: Me,
          placeholderText: Pe,
          ariaLabel: fe,
          maxLength: Ee,
          onValueChange: ee => {
            ie.current = ee
          },
          onEnter: me
        })
      })
    }
    const Ve = ["mod", "coOwner"],
      ye = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function Le(ee) {
      var Me, Pe, Ee;
      let {
        name: Ne,
        place: Qe,
        openedIn: Fe,
        isYou: ge,
        manage: Ke,
        hiddenNames: ke,
        zIndex: me
      } = ee;
      const {
        t: Oe,
        selectedLanguage: Re
      } = (0, ie.A)(), [ue, Ze] = (0, Be.useState)(null), {
        state: ne
      } = Ke, oe = `player:${Ne}`, we = (0, re.i)(Qe, null !== ne.gamemodes), le = Ke.statusOf(oe), Ge = Ke.isPending(oe), Le = Ue(), Ce = Date.now(), We = ee => {
        var Me, Pe;
        return null !== (Me = null === (Pe = (ee => ne.roles.find((Me => Me.role === ee)))(ee)) || void 0 === Pe ? void 0 : Pe.label) && void 0 !== Me ? Me : ee
      }, Ye = ee => {
        const Me = ye[ee];
        return void 0 === Me ? void 0 : Oe(Me)
      }, Te = "here" === Qe.section || "away" === Qe.section ? Qe.player : null, xe = null !== (Me = Le.get("role")) && void 0 !== Me ? Me : null === Te || void 0 === Te ? void 0 : Te.role, He = "here" === Qe.section ? Qe.player.id : null, {
        playerSocialPreview: qe,
        isFriend: ze
      } = null === He ? {
        playerSocialPreview: (0, be.h)(Ne, null),
        isFriend: !1
      } : (0, De.h)(He, Ne), pe = function() {
        Ke.send(...arguments)
      }, ce = (ee, Me) => {
        Le.hold("role", ee, Ke.send({
          type: "setRole",
          name: Ne,
          role: ee
        }, oe, Me))
      };
      let je = null;
      if ("ban" === (null === ue || void 0 === ue ? void 0 : ue.kind)) je = Oe("lobbyManageEntry:banConfirm", {
        playerName: Ne
      });
      else if ("role" === (null === ue || void 0 === ue ? void 0 : ue.kind)) {
        var se;
        je = `${Oe("lobbyManage:roleConfirm",{playerName:Ne,role:We(ue.role)})} ${null!==(se=Ye(ue.role))&&void 0!==se?se:""}`
      } else if (le) je = (0, Je.jsx)(Xe, {
        status: le
      });
      else if (ge) je = Oe("lobbyManage:you");
      else if ("here" === Qe.section) "none" === Qe.player.role && Ce - Qe.player.at < 6e5 && (je = ae(Oe, Re.code, "lobbyManage:joinedAgo", Qe.player.at, Ce));
      else if ("away" === Qe.section) {
        if (Qe.player.at > 0) {
          const ee = "kicked" === Qe.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          je = ae(Oe, Re.code, ee, Qe.player.at, Ce)
        }
      } else "banned" === Qe.section ? null !== Qe.bannedAt && (je = ae(Oe, Re.code, "lobbyManage:bannedAgo", Qe.bannedAt, Ce)) : "banned" === Fe && (je = Oe("lobbyManageEntry:unbanned"));
      return (0, Je.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Ne,
        children: (0, Je.jsxs)(Ie.e, {
          playerSocialPreview: qe,
          isFriend: ze,
          status: je,
          opensProfileCard: !ge && (0, De.l)(!0, Ne, ke),
          zIndex: me,
          children: [null !== ue && (0, Je.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === ue.kind && (0, Je.jsxs)(Se.K, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Ze(null), pe({
                  type: "ban",
                  name: Ne
                }, oe)
              },
              children: [(0, Je.jsx)(de.c, {
                name: "gavel"
              }), (0, Je.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Oe("lobbyManageEntry:ban")
              })]
            }), "role" === ue.kind && (0, Je.jsx)(Se.h, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: ue.role
              },
              onClick: () => {
                Ze(null), ce(ue.role)
              },
              children: Oe("lobbyManage:makeRole", {
                role: We(ue.role)
              })
            }), (0, Je.jsx)(Se.k, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Ze(null)
              },
              children: Oe("general:cancel")
            })]
          }), null === ue && (0, Je.jsxs)(Je.Fragment, {
            children: [(0, Je.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [we.gamemode && null !== Te && (0, Je.jsx)(ve.c, {
                options: (null !== (Pe = ne.gamemodes) && void 0 !== Pe ? Pe : []).map((ee => ({
                  value: ee.value,
                  label: Ae(Oe, ee.label, ke)
                }))),
                value: null !== (Ee = Le.get("gamemode")) && void 0 !== Ee ? Ee : Te.gamemode,
                disabled: Ge,
                revealOnOpen: !0,
                onChange: ee => {
                  (0, fe.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ee.value
                  }), Le.hold("gamemode", ee.value, Ke.send({
                    type: "setGamemode",
                    name: Ne,
                    gamemode: ee.value
                  }, oe))
                }
              }), we.roles.length > 0 && null !== Te && (0, Je.jsx)(ve.c, {
                options: [...ne.roles].reverse().filter((ee => we.roles.includes(ee.role))).map((ee => ({
                  value: ee.role,
                  label: ee.label
                }))),
                value: "none" === xe ? void 0 : xe,
                placeholder: Oe("lobbyManageEntry:giveRole"),
                disabled: Ge,
                revealOnOpen: !0,
                onChange: ee => {
                  var Me;
                  (Me = ee.value) !== (null === Te || void 0 === Te ? void 0 : Te.role) && (Ve.includes(Me) ? Ze({
                    kind: "role",
                    role: Me
                  }) : ((0, fe.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Me
                  }), ce(Me, Ye(Me))))
                }
              }), null !== we.fixedRole && (0, Je.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: We(we.fixedRole)
              })]
            }), (0, Je.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [we.kick && (0, Je.jsxs)(Se.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Oe("lobbyManageEntry:kick")} ${Ne}`,
                disabled: Ge,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  pe({
                    type: "kick",
                    name: Ne
                  }, oe)
                },
                children: [(0, Je.jsx)(de.c, {
                  name: "person-falling-burst"
                }), (0, Je.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Oe("lobbyManageEntry:kick")
                })]
              }), we.ban && (0, Je.jsxs)(Se.O, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Oe("lobbyManageEntry:ban")} ${Ne}`,
                disabled: Ge,
                padDestructive: !0,
                onClick: () => {
                  Ze({
                    kind: "ban"
                  })
                },
                children: [(0, Je.jsx)(de.c, {
                  name: "gavel"
                }), (0, Je.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Oe("lobbyManageEntry:ban")
                })]
              }), we.unban && (0, Je.jsxs)(Se.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Oe("lobbyManageEntry:unban")} ${Ne}`,
                disabled: Ge,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  pe({
                    type: "unban",
                    name: Ne
                  }, oe)
                },
                children: [(0, Je.jsx)(de.c, {
                  name: "user-unlock"
                }), (0, Je.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Oe("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function Ce(ee) {
      var Me, Pe, fe, Ee;
      let {
        manage: Ne,
        focusRequest: Qe,
        onFocused: Fe
      } = ee;
      const {
        t: ge
      } = (0, ie.A)(), Ue = (0, Ze.h)("players"), Ke = (0, Ze.h)("hiddenPlayerNames"), ke = (0, Be.useRef)(null), {
        state: me
      } = Ne, Re = null === Ue.localId ? null : null !== (Me = null === (Pe = Ue.byId[Ue.localId]) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== Me ? Me : null, [ue] = (0, Be.useState)((() => (0, re.p)(me, Re))), Ie = (0, re.l)(ue, me, Re), [De, be] = (0, Be.useState)(!1), ve = (0, re.f)(me, Re), ne = Ne.statusOf("kickAll");
      (0, Be.useEffect)((() => {
        var ee, Me;
        if (null === Qe) return;
        const Pe = null === (ee = ke.current) || void 0 === ee ? void 0 : ee.querySelector(`[data-lobby-manage-row="${CSS.escape(Qe.name)}"]`);
        null === Pe || void 0 === Pe || Pe.scrollIntoView({
          block: "center"
        }), null === Pe || void 0 === Pe || null === (Me = Pe.querySelector(".ProfilePreview")) || void 0 === Me || Me.focus({
          preventScroll: !0
        }), Fe(Qe.seq)
      }), [null === Qe || void 0 === Qe ? void 0 : Qe.seq]);
      const Ae = ee => (Me, Pe) => (0, Je.jsx)(Le, {
        name: Me,
        place: (0, re.b)(me, Me),
        openedIn: ee,
        isYou: Me === Re,
        manage: Ne,
        hiddenNames: Ke,
        zIndex: Pe
      }, Me);
      return (0, Je.jsxs)("div", {
        ref: ke,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Ie.here.length > 0 && (0, Je.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Je.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Je.jsx)(Oe.e, {
              label: ge("lobbyManage:here"),
              meta: me.here.length
            }), ve >= re.m && !De && (0, Je.jsxs)(Se.O, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Ne.isPending("kickAll"),
              onClick: () => {
                be(!0)
              },
              children: [(0, Je.jsx)(de.c, {
                name: "person-falling-burst"
              }), " ", ge("lobbyManage:kickAll")]
            })]
          }), De && ve >= re.m && (0, Je.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Je.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: ge("lobbyManage:kickAllConfirm", {
                count: ve
              })
            }), (0, Je.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Je.jsx)(Se.K, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  be(!1), Ne.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: ge("lobbyManage:kickAll")
              }), (0, Je.jsx)(Se.k, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  be(!1)
                },
                children: ge("general:cancel")
              })]
            })]
          }), ne && (0, Je.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Je.jsx)(Xe, {
              status: ne
            })
          }), (0, Je.jsx)(le, {
            names: Ie.here,
            cap: Ie.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: Ae("here")
          })]
        }), Ie.away.length > 0 && (0, Je.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Je.jsx)(Oe.e, {
            label: ge("lobbyManage:notHere"),
            meta: Ie.away.length
          }), (0, Je.jsx)(le, {
            names: Ie.away,
            cap: 5,
            filterFrom: null,
            moreLabel: ge("lobbyManage:allCount", {
              count: Ie.away.length
            }),
            reveal: null !== (fe = null === Qe || void 0 === Qe ? void 0 : Qe.name) && void 0 !== fe ? fe : null,
            renderRow: Ae("away")
          })]
        }), Ie.banned.length > 0 && (0, Je.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Je.jsx)(Oe.e, {
            label: ge("lobbyManage:banned"),
            meta: Ie.banned.length
          }), (0, Je.jsx)(le, {
            names: Ie.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: ge("lobbyManage:allCount", {
              count: Ie.banned.length
            }),
            reveal: null !== (Ee = null === Qe || void 0 === Qe ? void 0 : Qe.name) && void 0 !== Ee ? Ee : null,
            renderRow: Ae("banned")
          })]
        })]
      })
    }
    var We = Pe(5607),
      Ye = Pe(1907),
      Te = Pe(39215),
      xe = Pe(39234),
      He = Pe(39228),
      qe = Pe(39221),
      ze = Pe(39256),
      pe = Pe(39245),
      ce = Pe(39252);

    function je(ee) {
      const Me = new Set;
      for (const Pe of ee) Me.add(Pe.toLowerCase());
      return Me
    }

    function se(ee) {
      var Me, Pe;
      let {
        state: fe,
        lobbyName: Ee,
        listed: Ne,
        isListed: Qe,
        JI: Fe,
        gJ: ge,
        statusOf: Ue
      } = ee;
      const {
        t: Ke,
        selectedLanguage: ke
      } = (0, ie.A)(), de = (0, Ye.l)(), me = (0, Ze.h)("players"), Re = null === me.localId ? null : null !== (Me = null === (Pe = me.byId[me.localId]) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== Me ? Me : null, ue = (0, Be.useMemo)((() => (0, qe.g)(de.friends, Ee, fe.here.map((ee => ee.name)))), [de.friends, Ee, fe.here]), Se = new Map(ue.map((ee => [ee.friend.name.toLowerCase(), ee]))), re = function(ee) {
        let {
          refused: Me,
          listed: Pe,
          here: Be,
          friends: fe,
          excluded: Ee
        } = ee;
        const Ne = je(Ee),
          Qe = ee => ee.filter((ee => {
            const Me = ee.toLowerCase();
            return !Ne.has(Me) && (Ne.add(Me), !0)
          }));
        return {
          added: [],
          refused: Qe(Me),
          listed: Qe(Pe),
          suggested: Qe([...Be, ...fe])
        }
      }({
        refused: fe.refused.map((ee => ee.name)),
        listed: Ne,
        here: fe.here.map((ee => ee.name)),
        friends: ue.flatMap((ee => "here" === ee.place ? [] : [ee.friend.name])),
        excluded: [...null === Re ? [] : [Re], ...[...fe.here, ...fe.away].flatMap((ee => "none" === ee.role || (0, qe.i)(Ne, ee.name) ? [] : [ee.name]))]
      }), [Ie] = (0, Be.useState)(re), [ve, ne] = (0, Be.useState)([]), Ae = function(ee, Me, Pe) {
        const Be = je(Pe),
          fe = je([...Pe, ...ee.refused, ...ee.listed, ...ee.suggested]),
          Ee = Pe => [...ee[Pe].filter((ee => !Be.has(ee.toLowerCase()))), ...Me[Pe].filter((ee => {
            const Me = ee.toLowerCase();
            return !fe.has(Me) && (fe.add(Me), !0)
          }))];
        return {
          added: [...Pe],
          refused: Ee("refused"),
          listed: Ee("listed"),
          suggested: Ee("suggested")
        }
      }(Ie, re, ve), oe = (ee, Me) => {
        var Pe, Be;
        const Ee = ee.toLowerCase(),
          Ne = Se.get(Ee),
          ge = fe.here.find((ee => ee.name.toLowerCase() === Ee)),
          ie = fe.refused.find((ee => ee.name.toLowerCase() === Ee)),
          de = null !== (Pe = null === Ue || void 0 === Ue ? void 0 : Ue(ee)) && void 0 !== Pe ? Pe : null;
        let me = null;
        de ? me = (0, Je.jsx)(Xe, {
          status: de
        }) : ie ? me = ae(Ke, ke.code, "lobbyManage:triedToJoinAgo", ie.at, Date.now()) : Ne && ge ? me = Ke("lobbyManage:friendHere") : Ne ? me = "online" === Ne.place ? Ke("lobbyManage:friendOnline") : Ke("lobbyManage:friend") : ge && (me = Ke("lobbyManage:hereStatus"));
        let Oe = null !== (Be = null === Ne || void 0 === Ne ? void 0 : Ne.friend) && void 0 !== Be ? Be : (0, be.h)(ee, null);
        return !Ne && null !== ge && void 0 !== ge && ge.id && (Oe = (0, De.h)(ge.id, ge.name).playerSocialPreview), (0, Je.jsx)(pe.d, {
          playerSocialPreview: Oe,
          isFriend: void 0 !== Ne,
          hideFriendBadge: !0,
          status: me,
          zIndex: Me,
          IK: {
            on: Qe(ee),
            onChange: Me => {
              Fe(ee, Me)
            }
          }
        }, Ee)
      }, we = [...Ae.added, ...Ae.refused];
      return (0, Je.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, Je.jsx)(Oe.e, {
          label: Ke("worldSocial:whitelist"),
          meta: Ne.length
        }), (0, Je.jsx)(ce.b, {
          label: Ke("lobbyManage:add"),
          icon: "user-check",
          placeholder: Ke("socialBar:enterPlayerName"),
          onSubmit: async ee => {
            const Me = await ge(ee);
            return Me.ok && ne((Me => [ee, ...Me])), Me
          }
        }), we.length > 0 && (0, Je.jsx)("div", {
          className: "PlayerRows",
          children: we.map(((ee, Me) => oe(ee, we.length - Me)))
        }), (0, Je.jsx)(le, {
          names: Ae.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Ke("lobbyManage:allOnWhitelist", {
            count: Ae.listed.length
          }),
          renderRow: oe
        }), (0, Je.jsx)(le, {
          names: Ae.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Ke("lobbyManage:allCount", {
            count: Ae.suggested.length
          }),
          renderRow: oe
        })]
      })
    }

    function he(ee) {
      let {
        manage: Me,
        listing: Pe
      } = ee;
      const {
        t: Be
      } = (0, ie.A)(), Ee = (ee, Pe) => ((0, fe.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ee
      }), Me.send({
        type: "setListing",
        field: ee,
        value: Pe
      }, `listing:${ee}`)), Ne = ee => {
        const Pe = Me.statusOf(`listing:${ee}`);
        return Pe && !Pe.ok && (0, Je.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Je.jsx)(Xe, {
            status: Pe
          })
        })
      };
      return (0, Je.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Je.jsx)(Oe.e, {
          label: Be("lobbyManage:inWorldsList")
        }), (0, Je.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Je.jsx)("div", {
            className: "SliderText",
            children: Be("lobbyManage:description")
          }), (0, Je.jsx)(Ge, {
            value: Pe.description,
            ariaLabel: Be("lobbyManage:description"),
            wide: !0,
            onSave: ee => Ee("description", ee)
          })]
        }), Ne("description"), (0, Je.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Je.jsx)("div", {
            className: "SliderText",
            children: Be("lobbyManage:emojis")
          }), (0, Je.jsx)(Ge, {
            value: Pe.emojis,
            ariaLabel: Be("lobbyManage:emojis"),
            onSave: ee => Ee("emojis", ee)
          })]
        }), Ne("emojis"), (0, Je.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Je.jsx)("div", {
            className: "SliderText",
            children: Be("lobbyManage:colour")
          }), (0, Je.jsx)(te, {
            value: Pe.colour,
            ariaLabel: Be("lobbyManage:colour"),
            onSave: ee => {
              Ee("colour", ee)
            }
          })]
        }), Ne("colour")]
      })
    }

    function te(ee) {
      let {
        value: Me,
        ariaLabel: Pe,
        onSave: fe
      } = ee;
      const Ee = (0, Be.useRef)(null),
        Ne = (0, Be.useRef)({
          value: Me,
          onSave: fe
        });
      Ne.current = {
        value: Me,
        onSave: fe
      };
      const Qe = (0, Be.useRef)(null),
        Fe = (0, Be.useRef)(!1),
        ge = ee => {
          Fe.current && ee.value !== Ne.current.value && ee.value !== Qe.current && (Qe.current = ee.value, Ne.current.onSave(ee.value))
        };
      return (0, Be.useEffect)((() => {
        Ee.current && document.activeElement !== Ee.current && (Ee.current.value = Me)
      }), [Me]), (0, Be.useEffect)((() => {
        const ee = Ee.current,
          Me = () => {
            ge(ee)
          };
        return ee.addEventListener("change", Me), () => {
          ee.removeEventListener("change", Me), ge(ee)
        }
      }), []), (0, Je.jsx)("input", {
        ref: Ee,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Me,
        "aria-label": Pe,
        onInput: () => {
          Fe.current = !0
        },
        onBlur: ee => {
          ge(ee.currentTarget)
        }
      })
    }

    function eM(ee) {
      let {
        manage: Me
      } = ee;
      const {
        lobbyName: Pe,
        shownLobbyName: Be
      } = (0, Ze.h)("connectedGame");
      return Me.state.you.canSetVisibility && null !== Pe ? (0, Je.jsx)(PM, {
        manage: Me,
        lobbyName: Pe,
        worldCode: null !== Be && void 0 !== Be ? Be : Pe
      }, Pe) : (0, Je.jsx)(BM, {
        manage: Me,
        lobbyName: null !== Pe && void 0 !== Pe ? Pe : ""
      })
    }

    function MM(ee) {
      return ee.map((ee => ee.toLowerCase())).sort().join(",")
    }

    function PM(ee) {
      var Me;
      let {
        manage: Pe,
        lobbyName: Ee,
        worldCode: Ne
      } = ee;
      const {
        t: Qe
      } = (0, ie.A)(), {
        settings: Fe,
        loading: ge,
        change: Ue,
        retry: Ke,
        refresh: ke
      } = (0, Te.k)(Ee), de = (0, Ye.l)(), {
        state: Re
      } = Pe, ue = (0, Be.useRef)(Fe);
      ue.current = Fe;
      const Ze = MM(null !== (Me = Re.whitelist) && void 0 !== Me ? Me : []),
        re = null !== Re.whitelist;
      (0, Be.useEffect)((() => {
        const ee = ue.current;
        null !== ee && (ee.visibility !== Re.visibility || re && MM(ee.whitelist) !== Ze) && ke()
      }), [Re.visibility, Ze, re, ke]);
      const Ie = async (ee, Me) => {
        let Pe = null;
        return await Ue(ee, Me, {
          quiet: !0,
          onAnswer: ee => {
            Pe = ee
          }
        }), Pe
      }, De = (ee, Me) => {
        null !== Me && "error" in Me && Pe.showStatus(ee, {
          ok: !1,
          text: [Qe(Me.error)]
        })
      }, be = async ee => {
        if (null === Fe || ee === Fe.visibility) return;
        (0, fe.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ee
        });
        const Me = "whitelist" === ee ? (0, qe.f)((0, qe.g)(de.friends, Ee, Re.here.map((ee => ee.name))), (0, ze.c)(Ee), Fe.whitelist) : [],
          Pe = await Ie({
            setVisibility: ee
          }, (Me => ({
            ...Me,
            visibility: ee
          })));
        De("mode", Pe), null === Pe || "error" in Pe || await (async ee => {
          for (const Me of (0, qe.l)(ee, We.C))
            if (!await Ue({
                whitelistAdd: Me
              }, (ee => (0, qe.p)(ee, Me, !0)))) return !1;
          return !0
        })(Me)
      }, ve = (0, Be.useMemo)((() => {
        var ee;
        if (null === Fe) return [];
        const Me = null !== (ee = Re.whitelist) && void 0 !== ee ? ee : [];
        return [...Me.filter((ee => (0, qe.i)(Fe.whitelist, ee))), ...Fe.whitelist.filter((ee => !(0, qe.i)(Me, ee)))]
      }), [Fe, Re.whitelist]), ne = Pe.statusOf("mode");
      return (0, Je.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Je.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Je.jsx)(Oe.e, {
            label: Qe("worldSocial:whoCanJoin")
          }), null === Fe && ge && (0, Je.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Je.jsx)(me.d, {})
          }), null === Fe && !ge && (0, Je.jsx)(Se.k, {
            className: "SmallTextLight",
            onClick: Ke,
            children: Qe("worldSocial:loadFailed")
          }), null !== Fe && (0, Je.jsx)(xe.b, {
            visibility: Fe.visibility,
            onPick: ee => {
              be(ee)
            }
          }), ne && (0, Je.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Je.jsx)(Xe, {
              status: ne
            })
          }), null !== Fe && "private" !== Fe.visibility && (0, Je.jsx)(He.d, {
            worldCode: Ne,
            message: null
          })]
        }), "whitelist" === (null === Fe || void 0 === Fe ? void 0 : Fe.visibility) && (0, Je.jsx)(se, {
          state: Re,
          lobbyName: Ee,
          listed: ve,
          isListed: ee => (0, qe.i)(Fe.whitelist, ee),
          JI: (ee, Me) => {
            (0, fe.reportAnalyticsClick)(Me ? {
              id: "lobby_manage.whitelist_add",
              value: "IK"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Ie(Me ? {
              whitelistAdd: [ee]
            } : {
              whitelistRemove: ee
            }, (Pe => (0, qe.p)(Pe, [ee], Me))).then((Me => {
              De(`whitelist:${ee.toLowerCase()}`, Me)
            }))
          },
          gJ: async ee => {
            (0, fe.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Me = await Ie({
              whitelistAdd: [ee]
            }, (Me => (0, qe.p)(Me, [ee], !0)));
            return null === Me ? {
              ok: !1,
              error: Qe("worldSocial:changeFailed")
            } : "error" in Me ? {
              ok: !1,
              error: Qe(Me.error)
            } : (0, qe.i)(Me.notFound, ee) ? {
              ok: !1,
              error: Qe("lobbyManage:noPlayerCalled", {
                playerName: ee
              })
            } : {
              ok: !0
            }
          },
          statusOf: ee => Pe.statusOf(`whitelist:${ee.toLowerCase()}`)
        }), "public" === (null === Fe || void 0 === Fe ? void 0 : Fe.visibility) && null !== Re.listing && (0, Je.jsx)(he, {
          manage: Pe,
          listing: Re.listing
        })]
      })
    }

    function BM(ee) {
      var Me;
      let {
        manage: Pe,
        lobbyName: Be
      } = ee;
      const {
        t: Ee
      } = (0, ie.A)(), {
        state: Ne
      } = Pe, Qe = Ue(), Fe = null !== (Me = Ne.whitelist) && void 0 !== Me ? Me : [];
      return (0, Je.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Je.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Je.jsx)(Oe.e, {
            label: Ee("worldSocial:whoCanJoin")
          }), (0, Je.jsx)("div", {
            className: "LobbyManageModeText",
            children: Ee(`worldSocial:${Ne.visibility}`)
          })]
        }), "whitelist" === Ne.visibility && Ne.you.canEditWhitelist && (0, Je.jsx)(se, {
          state: Ne,
          lobbyName: Be,
          listed: Fe,
          isListed: ee => {
            var Me;
            return null !== (Me = Qe.get(ee.toLowerCase())) && void 0 !== Me ? Me : (0, qe.i)(Fe, ee)
          },
          JI: (ee, Me) => {
            (0, fe.reportAnalyticsClick)(Me ? {
              id: "lobby_manage.whitelist_add",
              value: "IK"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const Be = ee.toLowerCase();
            Qe.hold(Be, Me, Pe.send(Me ? {
              type: "whitelistAdd",
              names: [ee]
            } : {
              type: "whitelistRemove",
              name: ee
            }, `whitelist:${Be}`))
          },
          gJ: async ee => {
            (0, fe.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Me = await Pe.send({
              type: "whitelistAdd",
              names: [ee]
            }, "whitelist-field");
            return Me.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Je.jsx)(oe.e, {
                text: Me.message
              })
            }
          },
          statusOf: ee => Pe.statusOf(`whitelist:${ee.toLowerCase()}`)
        }), "public" === Ne.visibility && null !== Ne.listing && (0, Je.jsx)(he, {
          manage: Pe,
          listing: Ne.listing
        })]
      })
    }
    var fM = Pe(6159),
      EM = Pe(1617);
    const NM = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const QM = (0, Be.memo)((function(ee) {
      var Me;
      let {
        rule: Pe,
        value: Be,
        status: fe,
        pending: Ee,
        hiddenNames: Ne,
        pG: Qe,
        onAction: Fe
      } = ee;
      const {
        t: ge
      } = (0, ie.A)(), Ue = ee => Qe(Pe, ee), Ke = (ee, Me) => {
        Fe(Pe, ee, Me)
      }, ke = Ae(ge, Pe.label, Ne), de = Pe.info ? Ae(ge, Pe.info, Ne) : void 0, me = Pe.placeholder ? Ae(ge, Pe.placeholder, Ne) : void 0, Oe = (null !== (Me = Pe.options) && void 0 !== Me ? Me : []).map((ee => ({
        value: ee.value,
        label: Ae(ge, ee.label, Ne)
      }))), Re = Math.max(0, ...Oe.map((ee => function(ee) {
        let Me = 0;
        for (const Pe of ee) Me += NM.test(Pe) ? 2 : 1;
        return Me
      }(ee.label)))), ue = fe && (0, Je.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Je.jsx)(Xe, {
          status: fe
        })
      }), Ze = (0, Je.jsxs)("div", {
        className: "SliderText",
        children: [ke, void 0 !== de && (0, Je.jsx)(EM.d, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: de
        })]
      });
      return "toggle" === Pe.kind ? (0, Je.jsxs)(Je.Fragment, {
        children: [(0, Je.jsx)(fM.d, {
          label: ke,
          checked: !0 === Be,
          circleInfoText: de,
          disabled: Ee,
          onClick: Ue
        }), ue]
      }) : "choice" === Pe.kind && Oe.length <= 3 ? (0, Je.jsxs)(Je.Fragment, {
        children: [(0, Je.jsx)(fM.h, {
          label: ke,
          options: Oe,
          value: String(Be),
          circleInfoText: de,
          onChange: Ue
        }), ue]
      }) : (0, Je.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Ze, "choice" === Pe.kind && (0, Je.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": Re
          },
          children: (0, Je.jsx)(ve.c, {
            options: Oe,
            value: String(Be),
            disabled: Ee,
            revealOnOpen: !0,
            onChange: ee => {
              Ue(ee.value)
            }
          })
        }), ("number" === Pe.kind || "text" === Pe.kind) && (0, Je.jsx)(Ge, {
          value: null === Be ? "" : String(Be),
          placeholder: me,
          ariaLabel: ke,
          onSave: ee => {
            const Me = ee.trim(),
              Be = Number(Me);
            return Ue("number" === Pe.kind && "" !== Me && Number.isFinite(Be) ? Be : Me)
          }
        }), "action" === Pe.kind && (0, Je.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Oe.length > 3 && (0, Je.jsx)(ve.c, {
            options: Oe,
            value: {
              value: "",
              label: null !== me && void 0 !== me ? me : ke
            },
            disabled: Ee,
            revealOnOpen: !0,
            onChange: ee => {
              Ke(ee.value)
            }
          }), Oe.length > 0 && Oe.length <= 3 && Oe.map((ee => (0, Je.jsx)(Se.k, {
            className: "SmallTextLight",
            disabled: Ee,
            onClick: () => {
              Ke(ee.value)
            },
            children: ee.label
          }, ee.value))), 0 === Oe.length && (0, Je.jsx)(Se.k, {
            className: "SmallTextLight",
            disabled: Ee,
            onClick: () => {
              Ke()
            },
            children: null !== me && void 0 !== me ? me : ke
          })]
        }), "names" === Pe.kind && (0, Je.jsx)(FM, {
          names: Array.isArray(Be) ? Be : [],
          pending: Ee,
          onAction: Ke
        }), ue]
      })
    }));

    function FM(ee) {
      let {
        names: Me,
        pending: Pe,
        onAction: fe
      } = ee;
      const {
        t: Ee
      } = (0, ie.A)(), Ne = (0, Be.useRef)(null), [Qe, Fe] = (0, Be.useState)(""), ge = () => {
        const ee = Qe.trim();
        "" !== ee && (fe(ee, "add"), Ne.current && (Ne.current.value = ""), Fe(""))
      };
      return (0, Je.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Me.map((ee => (0, Je.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Je.jsx)("span", {
            className: "LobbyManageNameText",
            children: ee
          }), (0, Je.jsx)(Se.k, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Ee("lobbyManage:removeName", {
              name: ee
            }),
            disabled: Pe,
            onClick: () => {
              fe(ee, "remove")
            },
            children: (0, Je.jsx)(de.c, {
              name: "xmark"
            })
          })]
        }, ee))), (0, Je.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Je.jsx)(we.d, {
            domRef: Ne,
            placeholderText: Ee("lobbyManage:namePlaceholder"),
            ariaLabel: Ee("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ee => {
              Fe(ee)
            },
            onEnter: ge
          }), (0, Je.jsx)(Se.k, {
            className: "SmallTextLight",
            disabled: Pe || "" === Qe.trim(),
            onClick: ge,
            children: Ee("lobbyManage:addHere")
          })]
        })]
      })
    }
    const gM = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function UM(ee, Me) {
      return gM.map((Pe => {
        let {
          group: Be,
          title: fe
        } = Pe;
        const Ee = ee.filter((ee => ee.group === Be && void 0 === ee.parent)).map((Pe => {
          const Be = !0 === Me(Pe) ? ee.filter((ee => ee.parent === Pe.key)) : [];
          return {
            rule: Pe,
            children: Be
          }
        }));
        return {
          group: Be,
          title: fe,
          items: Ee
        }
      }))
    }

    function KM(ee) {
      return ee.flatMap((ee => {
        let {
          items: Me
        } = ee;
        return Me.flatMap((ee => {
          let {
            rule: Me,
            children: Pe
          } = ee;
          return [Me, ...Pe]
        }))
      }))
    }

    function kM(ee) {
      let {
        manage: Me,
        rowsShown: Pe
      } = ee;
      const {
        t: Ee
      } = (0, ie.A)(), Ne = (0, Ze.h)("hiddenPlayerNames"), {
        rules: Qe
      } = Me.state, Fe = Ue(), ge = ee => {
        const Me = Fe.get(ee.key);
        return void 0 === Me ? ee.value : Me
      }, Ke = UM(Qe, ge), [ke] = (0, Be.useState)((() => KM(Ke).map((ee => ee.key)))), de = Pe === 1 / 0 ? null : new Set(ke.slice(0, Pe)), me = ee => null === de || de.has(ee.key), {
        hold: Re
      } = Fe, ue = (0, Be.useCallback)(((ee, Pe) => {
        (0, fe.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ee.key
        });
        const Be = Me.send({
          type: "setRule",
          key: ee.key,
          value: Pe
        }, `rule:${ee.key}`);
        return Re(ee.key, Pe, Be), Be
      }), [Me, Re]), Se = (0, Be.useCallback)(((ee, Pe, Be) => {
        (0, fe.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ee.key
        }), Me.send({
          type: "ruleAction",
          key: ee.key,
          ...void 0 === Pe ? {} : {
            arg: Pe
          },
          ...void 0 === Be ? {} : {
            op: Be
          }
        }, `rule:${ee.key}`, void 0 === Be ? Ee("lobbyManage:setJustNow") : void 0)
      }), [Me, Ee]), re = ee => {
        const Pe = `rule:${ee.key}`;
        return (0, Je.jsx)(QM, {
          rule: ee,
          value: ge(ee),
          status: Me.statusOf(Pe),
          pending: Me.isPending(Pe),
          hiddenNames: Ne,
          pG: ue,
          onAction: Se
        }, ee.key)
      };
      return (0, Je.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Ke.map((ee => {
          let {
            group: Me,
            title: Pe,
            items: fe
          } = ee;
          const Ne = fe.filter((ee => {
            let {
              rule: Me
            } = ee;
            return me(Me)
          }));
          return 0 === Ne.length ? null : (0, Je.jsxs)(Be.Fragment, {
            children: [(0, Je.jsx)(Oe.e, {
              label: Ee(Pe)
            }), Ne.map((ee => {
              let {
                rule: Me,
                children: Pe
              } = ee;
              return 0 === Pe.length ? re(Me) : (0, Je.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [re(Me), Pe.filter(me).map(re)]
              }, Me.key)
            }))]
          }, Me)
        }))
      })
    }
    const iM = {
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
      dM = 5,
      mM = (0, Be.memo)((function(ee) {
        let {
          page: Me,
          manage: Pe,
          leaderboard: fe,
          focusRequest: Ee,
          onFocused: Ne,
          ruleRowsShown: Qe
        } = ee;
        return "leaderboard" === Me ? (0, Je.jsx)(Be.Suspense, {
          fallback: (0, Je.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Je.jsx)(me.d, {})
          }),
          children: fe
        }) : "joining" === Me ? (0, Je.jsx)(eM, {
          manage: Pe
        }) : "rules" === Me ? (0, Je.jsx)(kM, {
          manage: Pe,
          rowsShown: Qe
        }) : (0, Je.jsx)(Ce, {
          manage: Pe,
          focusRequest: Ee,
          onFocused: Ne
        })
      }));

    function OM(ee) {
      let {
        page: Me
      } = ee;
      const {
        t: Pe
      } = (0, ie.A)(), Be = iM[Me];
      return (0, Je.jsxs)(Je.Fragment, {
        children: [(0, Je.jsx)(de.c, {
          name: Be.icon
        }), " ", (0, Je.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: Pe(Be.title)
        })]
      })
    }

    function RM(ee) {
      var Me;
      const {
        t: Pe
      } = (0, ie.A)(), {
        pages: Ee,
        landing: Ne
      } = ee, Fe = (0, Be.useRef)(null), ge = (0, Be.useRef)(null), Ue = (0, Be.useRef)(null), Ke = (0, Be.useRef)(new Map), [de, me] = (0, Be.useState)(null), Ze = (0, Be.useRef)(de), Se = (0, Be.useRef)(0), [re, Ie] = (0, Be.useState)(Ee[0]), De = null !== de && void 0 !== de ? de : Ee.includes(re) ? re : Ee[0], [be] = (0, Be.useState)(null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.page) && void 0 !== Me ? Me : null), ve = null !== be && Ee.includes(be) ? [be, ...Ee.filter((ee => ee !== be))] : Ee, [ne] = (0, Be.useState)((() => {
        const Me = KM(UM(ee.manage.state.rules, (ee => ee.value)));
        return Math.max(1, Math.ceil(Me.length / dM))
      })), Ae = ve.flatMap((ee => "rules" === ee ? Array(ne).fill(ee) : [ee])), ae = function(ee, Me) {
        const [Pe, fe] = (0, Be.useState)(ee), Ee = Pe >= Me;
        return Ee && Pe !== 1 / 0 && fe(1 / 0), (0, Be.useLayoutEffect)((() => {
          if (Ee) return;
          let ee = !0;
          return (0, ue.e)().then((() => {
            ee && fe((ee => ee + 1))
          })), () => {
            ee = !1
          }
        }), [Pe, Ee]), Ee ? 1 / 0 : Pe
      }(1, Ae.length), oe = Ae.slice(0, ae), we = new Set(oe), Xe = ae < Ae.length, le = Xe ? oe.filter((ee => "rules" === ee)).length * dM : 1 / 0, Ge = (0, Be.useRef)(ee.focusRequest);
      Ge.current = ee.focusRequest;
      const Ve = ee => {
          Ze.current = ee, me(ee)
        },
        ye = () => {
          var ee, Me;
          Fe.current.style.scrollPaddingTop = `${null!==(ee=null===(Me=Ue.current)||void 0===Me?void 0:Me.offsetHeight)&&void 0!==ee?ee:0}px`
        },
        Le = ee => {
          const Me = Fe.current,
            Pe = Ke.current.get(ee);
          if (void 0 === Pe) return;
          const Be = document.activeElement,
            fe = Ge.current,
            Ee = null === fe ? null : Pe.querySelector(`[data-lobby-manage-row="${CSS.escape(fe.name)}"]`);
          ye(), Be instanceof HTMLElement && null !== Ee && void 0 !== Ee && Ee.contains(Be) ? Be.scrollIntoView({
            block: "center"
          }) : null === Pe.previousElementSibling ? Me.scrollTop = 0 : Pe.scrollIntoView({
            block: "start"
          }), Se.current = Me.scrollTop
        },
        Ce = ee => {
          (0, fe.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ee
          }), Ve(ee), Le(ee)
        },
        We = () => {
          var ee, Me;
          const Pe = Fe.current,
            Be = Pe.getBoundingClientRect().top + (null !== (ee = null === (Me = Ue.current) || void 0 === Me ? void 0 : Me.offsetHeight) && void 0 !== ee ? ee : 0),
            fe = Ee.map((ee => {
              var Me, Pe;
              return (null !== (Me = null === (Pe = Ke.current.get(ee)) || void 0 === Pe ? void 0 : Pe.getBoundingClientRect().top) && void 0 !== Me ? Me : 1 / 0) - Be
            })),
            Ne = !Xe && Pe.scrollTop + Pe.clientHeight >= Pe.scrollHeight - 1;
          Ie(Ee[(0, Qe.j)(fe, Ne)])
        },
        Ye = () => {
          null !== Ze.current && (Ve(null), We())
        };
      (0, Be.useLayoutEffect)((() => {
        null !== Ne && Ee.includes(Ne.page) && Ce(Ne.page)
      }), [null === Ne || void 0 === Ne ? void 0 : Ne.seq]), (0, Be.useLayoutEffect)((() => {
        null === Ze.current || Ee.includes(Ze.current) || Ye()
      }));
      const {
        onFocused: Te
      } = ee, xe = (0, Be.useCallback)((ee => {
        null !== Ze.current && Le(Ze.current), Te(ee)
      }), [Te]);
      (0, Be.useLayoutEffect)((() => {
        const ee = Ze.current;
        null !== ee && (!Xe || Ee.indexOf(Ae[ae - 1]) < Ee.indexOf(ee)) && Le(ee)
      }), [ae]), (0, Be.useEffect)((() => {
        const ee = new ResizeObserver((() => {
          null !== Ze.current ? Le(Ze.current) : ye()
        }));
        return ee.observe(Fe.current), ee.observe(ge.current), () => {
          ee.disconnect()
        }
      }), []), (0, Be.useLayoutEffect)((() => {
        const ee = Ue.current,
          Me = null === ee || void 0 === ee ? void 0 : ee.querySelector(".SegmentedToggleOptionSelected");
        Me && (ee.scrollLeft = Math.min(Me.offsetLeft, Math.max(ee.scrollLeft, Me.offsetLeft + Me.offsetWidth - ee.clientWidth)))
      }), [De]);
      return (0, Je.jsxs)("div", {
        ref: Fe,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === Ze.current ? We() : Math.abs(Fe.current.scrollTop - Se.current) > 1 && Ye()
        },
        onClick: ee => {
          var Me;
          null !== (Me = Ue.current) && void 0 !== Me && Me.contains(ee.target) || Ye()
        },
        onFocus: ee => {
          var Me;
          const Pe = null === Ze.current ? null : Ke.current.get(Ze.current);
          !Pe || Pe.contains(ee.target) || null !== (Me = Ue.current) && void 0 !== Me && Me.contains(ee.target) || Ye()
        },
        children: [Ee.length > 1 && (0, Je.jsx)("div", {
          ref: Ue,
          className: "LobbyManageChips",
          children: (0, Je.jsx)(Re.d, {
            options: Ee.map((ee => ({
              value: ee,
              label: (0, Je.jsx)(OM, {
                page: ee
              }),
              ariaLabel: Pe(iM[ee].title)
            }))),
            value: De,
            padTabs: "2",
            ariaLabel: Pe("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Ce
          })
        }), (0, Je.jsx)("div", {
          ref: ge,
          className: ke()("LobbyManageInner", {
            Staging: Xe
          }),
          children: Ee.filter((ee => we.has(ee))).map((Me => {
            const Pe = Me === de;
            return (0, Je.jsxs)("section", {
              ref: ee => {
                ee ? Ke.current.set(Me, ee) : Ke.current.delete(Me)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": Pe || void 0,
              children: [Ee.length > 1 && (0, Je.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": Pe || void 0,
                "data-pad-unavailable": Pe || void 0,
                children: (0, Je.jsx)(Oe.e, {
                  label: (0, Je.jsx)(OM, {
                    page: Me
                  })
                })
              }), (0, Je.jsx)(mM, {
                page: Me,
                manage: ee.manage,
                leaderboard: ee.leaderboard,
                focusRequest: ee.focusRequest,
                onFocused: xe,
                ruleRowsShown: "rules" === Me ? le : 1 / 0
              })]
            }, Me)
          }))
        })]
      })
    }

    function uM(ee) {
      return void 0 === (null === ee || void 0 === ee ? void 0 : ee.page) ? null : {
        page: ee.page,
        seq: ee.seq
      }
    }

    function ZM(ee) {
      let {
        leaderboard: Me
      } = ee;
      const Pe = function() {
          const ee = (0, Fe.k)("lobbyManage"),
            [Me, Pe] = (0, Be.useReducer)((ee => ee + 1), 0),
            [fe] = (0, Be.useState)((() => new ge.d(Pe)));
          return (0, Be.useEffect)((() => {
            const ee = fe.nextDeadline();
            if (null === ee) return;
            const Me = setTimeout((() => {
              fe.expire(Date.now()), Pe()
            }), Math.max(0, ee - Date.now()));
            return () => {
              clearTimeout(Me)
            }
          })), (0, Be.useMemo)((() => null === ee ? null : {
            state: ee,
            send: (ee, Me, Be) => {
              const Ee = fe.send(ee, Me, null !== Be && void 0 !== Be ? Be : null);
              return Pe(), Ee
            },
            statusOf: ee => fe.statusOf(ee, Date.now()),
            showStatus: (ee, Me) => {
              fe.show(ee, Me)
            },
            isPending: ee => fe.isPending(ee)
          }), [ee, Me, fe])
        }(),
        Ue = (0, Qe.k)((0, Ee.e)()),
        Ke = (0, Ne.i)(),
        [ke, ie] = (0, Be.useState)((() => uM(Ke))),
        [de, me] = (0, Be.useState)(null);
      return (0, Be.useEffect)((() => {
        null === Ke && (0, fe.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Be.useEffect)((() => {
        null !== Ke && (ie((ee => (null === ee || void 0 === ee ? void 0 : ee.seq) === Ke.seq ? ee : uM(Ke))), void 0 !== Ke.focusName && "players" === Ke.page ? me({
          name: Ke.focusName,
          seq: Ke.seq
        }) : (0, Ne.h)(Ke.seq))
      }), [null === Ke || void 0 === Ke ? void 0 : Ke.seq]), null === Pe ? null : (0, Je.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, Je.jsx)(RM, {
          pages: (0, Qe.i)(Pe.state, Ue),
          manage: Pe,
          leaderboard: Me,
          focusRequest: de,
          onFocused: Ne.h,
          landing: ke
        })
      })
    }
  },
  39093: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ue,
      f: () => Fe
    });
    var Be = Pe(1729),
      fe = Pe(2293),
      Ee = Pe(2269);
    const Ne = 1e4;
    let Qe = 0;

    function Fe(ee) {
      const Me = ++Qe;
      return new Promise((Pe => {
        const Qe = Me => {
            Fe(), clearTimeout(ge), !1 === (null === Me || void 0 === Me ? void 0 : Me.ok) && (0, Be.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ee.type
            }), Pe(Me)
          },
          Fe = fe.e.subscribe("lobbyManage", (ee => {
            const Pe = function(ee, Me) {
              var Pe;
              return null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.results.find((ee => ee.requestId === Me))) && void 0 !== Pe ? Pe : null
            }(ee, Me);
            null !== Pe && Qe(Pe)
          })),
          ge = setTimeout((() => {
            Qe(null)
          }), Ne);
        Ee.gameBridge.send("lobbyManage", {
          ...ee,
          requestId: Me
        })
      }))
    }
    const ge = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Ue {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fe;
        this.onChange = ee, this.sendAction = Me, this.pending = new Map, this.statuses = new Map
      }
      send(ee, Me, Pe) {
        var Be;
        return this.statuses.delete(Me), this.pending.set(Me, (null !== (Be = this.pending.get(Me)) && void 0 !== Be ? Be : 0) + 1), this.sendAction(ee).then((ee => {
          var Be;
          const fe = null !== ee && void 0 !== ee ? ee : {
              requestId: -1,
              ok: !1,
              message: ge
            },
            Ee = (null !== (Be = this.pending.get(Me)) && void 0 !== Be ? Be : 1) - 1;
          Ee > 0 ? this.pending.set(Me, Ee) : this.pending.delete(Me);
          const Ne = !fe.ok || fe.message.length > 0 ? fe.message : null === Pe ? null : [Pe];
          return null !== Ne && this.statuses.set(Me, {
            ok: fe.ok,
            text: Ne,
            until: Date.now() + 4e3
          }), this.onChange(), fe
        }))
      }
      show(ee, Me) {
        this.statuses.set(ee, {
          ...Me,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ee) {
        for (const [Me, Pe] of this.statuses) Pe.until <= ee && this.statuses.delete(Me)
      }
      nextDeadline() {
        let ee = null;
        for (const Pe of this.statuses.values()) {
          var Me;
          ee = Math.min(null !== (Me = ee) && void 0 !== Me ? Me : 1 / 0, Pe.until)
        }
        return ee
      }
      statusOf(ee, Me) {
        const Pe = this.statuses.get(ee);
        return !Pe || Pe.until <= Me ? null : {
          ok: Pe.ok,
          text: Pe.text
        }
      }
      isPending(ee) {
        return this.pending.has(ee)
      }
    }
  },
  39100: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      f: () => Ke,
      i: () => Ue,
      j: () => ge,
      l: () => Ne,
      m: () => Be,
      p: () => Ee
    });
    const Be = 2;

    function fe(ee, Me, Pe) {
      const Be = ee.filter((ee => ee.name !== Me)),
        fe = Be.filter((ee => "none" === ee.role)).sort(((ee, Me) => Me.at - ee.at)),
        Ee = Be.filter((ee => "none" !== ee.role)).sort(((ee, Me) => Pe.indexOf(ee.role) - Pe.indexOf(Me.role) || Me.at - ee.at));
      return [...ee.some((ee => ee.name === Me)) && null !== Me ? [Me] : [], ...[...fe, ...Ee].map((ee => ee.name))]
    }

    function Ee(ee, Me) {
      const Pe = ee.banned.map((ee => ee.name)),
        Be = new Set(Pe);
      return {
        here: fe(ee.here, Me, ee.roles.map((ee => ee.role))),
        away: ee.away.filter((ee => !Be.has(ee.name))).map((ee => ee.name)),
        banned: Pe
      }
    }

    function Ne(ee, Me, Pe) {
      const Be = new Set([...ee.here, ...ee.away, ...ee.banned]),
        fe = Ee(Me, Pe),
        Ne = Me => {
          const Pe = fe[Me].filter((ee => !Be.has(ee)));
          for (const ee of Pe) Be.add(ee);
          return [...ee[Me], ...Pe]
        };
      return {
        here: Ne("here"),
        away: Ne("away"),
        banned: Ne("banned")
      }
    }

    function Qe(ee, Me) {
      const Pe = ee.here.find((ee => ee.name === Me));
      if (Pe) return {
        section: "here",
        player: Pe
      };
      const Be = ee.banned.find((ee => ee.name === Me));
      if (Be) return {
        section: "banned",
        bannedAt: Be.at
      };
      const fe = ee.away.find((ee => ee.name === Me));
      return fe ? {
        section: "away",
        player: fe
      } : {
        section: "gone"
      }
    }
    const Fe = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function ge(ee) {
      const Me = ee.can.roles.filter((Me => "none" !== Me || "none" !== ee.role));
      return Me.some((Me => Me !== ee.role)) ? Me : []
    }

    function Ue(ee, Me) {
      if ("banned" === ee.section) return {
        ...Fe,
        unban: !0
      };
      if ("gone" === ee.section) return Fe;
      const {
        player: Pe
      } = ee, Be = "here" === ee.section, fe = ge(Pe), Ee = Be && Me && null !== Pe.gamemode && Pe.can.gamemode;
      return {
        gamemode: Ee,
        roles: fe,
        fixedRole: 0 !== fe.length || "none" === Pe.role && !Ee ? null : Pe.role,
        kick: Be && Pe.can.kick,
        ban: Pe.can.ban,
        unban: !1
      }
    }

    function Ke(ee, Me) {
      return ee.here.filter((ee => ee.name !== Me && "none" === ee.role && ee.can.kick)).length
    }
  },
  39252: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ke
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(1951),
      Qe = Pe(1702),
      Fe = Pe(1576),
      ge = Pe(1585),
      Ue = Pe(1456);

    function Ke(ee) {
      let {
        label: Me,
        icon: Pe,
        placeholder: fe,
        onSubmit: Ke
      } = ee;
      const ke = (0, Be.useRef)(null),
        [ie, de] = (0, Be.useState)(""),
        [me, Oe] = (0, Be.useState)("Enter"),
        [Re, ue] = (0, Be.useState)(null);
      (0, Be.useEffect)((() => {
        if ("Success" !== me && "Error" !== me) return;
        const ee = setTimeout((() => {
          "Success" === me && ke.current && (ke.current.value = "", de("")), Oe("Enter")
        }), "Success" === me ? 1e3 : 4e3);
        return () => {
          clearTimeout(ee)
        }
      }), [me]);
      const Ze = () => {
        const ee = ie.trim();
        "" !== ee && "Enter" === me && (Oe("Loading"), Ke(ee).then((ee => {
          ke.current && ("error" in ee ? null === ee.error ? Oe("Enter") : (ue(ee.error), Oe("Error")) : Oe("Success"))
        })))
      };
      return (0, Ue.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ee => {
          ee.target === ke.current && "Escape" !== ee.key && ee.stopPropagation()
        },
        children: [(0, Ue.jsxs)("div", {
          className: Ee()("AddFriendBodyOverlay", `AddFriendBodyOverlay${me}`),
          children: ["Loading" === me && (0, Ue.jsx)(Fe.d, {}), "Success" === me && (0, Ue.jsx)(ge.c, {
            name: "check"
          }), "Error" === me && Re]
        }), (0, Ue.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Ue.jsx)(Ne.d, {
            className: "PlayerSearchInput",
            domRef: ke,
            maxLength: 32,
            placeholderText: fe,
            ariaLabel: fe,
            stopPropagation: !1,
            onValueChange: ee => {
              de(ee)
            },
            onEnter: Ze
          }), (0, Ue.jsxs)(Qe.h, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== me || "" === ie.trim(),
            onClick: Ze,
            children: [(0, Ue.jsx)(ge.c, {
              name: Pe
            }), " ", Me]
          })]
        })]
      })
    }
  },
  39234: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ke
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(1355),
      Qe = Pe(1585),
      Fe = Pe(1456);
    const ge = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Ue = ["unlisted", "public", "whitelist", "private"];

    function Ke(ee) {
      let {
        visibility: Me,
        onPick: Pe
      } = ee;
      const {
        t: fe
      } = (0, Ne.A)(), Ke = (0, Be.useRef)([]);
      return (0, Fe.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": fe("worldSocial:whoCanJoin"),
        children: Ue.map(((ee, Be) => {
          const Ne = ee === Me;
          return (0, Fe.jsxs)("button", {
            ref: ee => {
              Ke.current[Be] = ee
            },
            type: "button",
            className: Ee()("WorldSocialTile", {
              WorldSocialTileSelected: Ne
            }),
            "aria-pressed": Ne,
            tabIndex: Ne ? 0 : -1,
            onKeyDown: ee => {
              ((ee, Me) => {
                const Pe = "ArrowRight" === ee.key || "ArrowDown" === ee.key ? 1 : "ArrowLeft" === ee.key || "ArrowUp" === ee.key ? -1 : 0;
                var Be;
                0 !== Pe && (ee.preventDefault(), null === (Be = Ke.current[(Me + Pe + Ue.length) % Ue.length]) || void 0 === Be || Be.focus())
              })(ee, Be)
            },
            onClick: () => {
              Pe(ee)
            },
            children: [(0, Fe.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Fe.jsx)(Qe.c, {
                name: ge[ee]
              })
            }), (0, Fe.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Fe.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: fe(`worldSocial:${ee}`)
              }), (0, Fe.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: fe(`worldSocial:${ee}Description`)
              })]
            })]
          }, ee)
        }))
      })
    }
  },
  39245: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe
    });
    var Be = Pe(1355),
      fe = Pe(3875),
      Ee = Pe(5298),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        IK: Me,
        children: Pe,
        ...Qe
      } = ee;
      const {
        t: Fe
      } = (0, Be.A)();
      return (0, Ne.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Me.onChange(!Me.on)
        },
        children: (0, Ne.jsx)(fe.e, {
          ...Qe,
          opensProfileCard: !1,
          children: (0, Ne.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ee => {
              ee.stopPropagation()
            },
            children: [Pe, (0, Ne.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Ne.jsx)(Ee.b, {
                checked: Me.on,
                disabled: !1,
                ariaLabel: Fe("worldSocial:letJoin", {
                  playerName: Qe.playerSocialPreview.name
                }),
                onChange: ee => {
                  Me.onChange(ee.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  39228: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => de
    });
    var Be = Pe(59),
      fe = Pe(1355),
      Ee = Pe(2193),
      Ne = Pe(105),
      Qe = Pe(24),
      Fe = Pe(1729),
      ge = Pe(3913),
      Ue = Pe(35996),
      Ke = Pe(1702),
      ke = Pe(1585),
      ie = Pe(1456);

    function de(ee) {
      let {
        worldCode: Me,
        message: Pe
      } = ee;
      const {
        t: de
      } = (0, fe.A)(), {
        isTouchScreen: me
      } = (0, Qe.o)(["isTouchScreen"]), Oe = Ne.featureFlags.canUseInviteLinks, Re = (0, Ue.i)(Oe && null === Pe), [ue, Ze] = (0, ge.g)(), Se = (0, Be.useRef)(null);
      if (null !== Pe) return (0, ie.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, ie.jsx)(ke.c, {
          name: "lock"
        }), (0, ie.jsx)("span", {
          children: Pe
        })]
      });
      const re = Oe ? Re : Me,
        Ie = me && Oe && (0, ge.d)();
      return (0, ie.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!Oe && (0, ie.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: de("worldSocial:worldCode")
        }), (0, ie.jsx)("input", {
          ref: Se,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== re && void 0 !== re ? re : "",
          "aria-label": de(Oe ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ee => {
            ee.currentTarget.select()
          }
        }), (0, ie.jsxs)(Ke.h, {
          className: "WorldSocialCopy",
          disabled: null === re,
          onClick: () => {
            null !== re && (0, ge.f)(re, {
              useShareSheet: Ie,
              onOutcome: ee => {
                if ((0, Fe.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== ee || Oe ? ee : "code"
                  }), "copied" === ee) Ze();
                else if ("failed" === ee) {
                  var Me;
                  null === (Me = Se.current) || void 0 === Me || Me.focus(), Ee.h.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, ie.jsx)(ke.c, {
            name: ue ? "check" : Ie ? "up-from-bracket" : "copy"
          }), " ", de(ue ? "general:copied" : Ie ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  39241: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ie,
      e: () => ke,
      h: () => Ke
    });
    var Be = Pe(651),
      fe = Pe(1355),
      Ee = Pe(1907),
      Ne = Pe(3875),
      Qe = Pe(3820),
      Fe = Pe(1702),
      ge = Pe(39245),
      Ue = Pe(1456);

    function Ke(ee, Me) {
      var Pe;
      return {
        isError: !1,
        name: ee,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Me && void 0 !== Me ? Me : {},
        nameColour: null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.nameColour) && void 0 !== Pe ? Pe : Be.c,
        location: {
          status: "offline"
        }
      }
    }

    function ke(ee) {
      let {
        player: Me,
        isFriend: Pe = !1,
        status: Be,
        showLocation: Fe = void 0 === Be,
        IK: Ke,
        onSendFriendRequest: ke,
        actions: ie,
        zIndex: de
      } = ee;
      const {
        t: me
      } = (0, fe.A)();
      let Oe = Be;
      null !== Ke && void 0 !== Ke && Ke.on && (Oe = (0, Ue.jsxs)(Ue.Fragment, {
        children: [null !== Be && void 0 !== Be ? Be : (0, Ue.jsx)(Qe.d, {
          socialPreview: Me
        }), (0, Ue.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", me("worldSocial:canJoin")]
        })]
      }));
      const Re = {
        playerSocialPreview: Me,
        isFriend: Pe,
        hideFriendBadge: !0,
        onFriendRemoved: Pe ? ee => {
          Ee.c.removeFriendFromState(ee)
        } : void 0,
        status: Oe,
        showLocation: Fe,
        onSendFriendRequest: ke,
        zIndex: de
      };
      return Ke ? (0, Ue.jsx)(ge.d, {
        ...Re,
        IK: Ke,
        children: ie
      }) : (0, Ue.jsx)(Ne.e, {
        ...Re,
        opensProfileCard: !1,
        children: ie || void 0
      })
    }

    function ie(ee) {
      let {
        row: Me,
        IK: Pe,
        canInvite: Be,
        invited: Ee,
        onInvite: Ne,
        zIndex: Qe
      } = ee;
      const {
        t: ge
      } = (0, fe.A)(), Ke = "online" === Me.place ? Fe.h : Fe.k;
      return (0, Ue.jsx)(ke, {
        player: Me.friend,
        isFriend: !0,
        status: "here" === Me.place ? ge("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        IK: Pe,
        zIndex: Qe,
        actions: Be && (0, Ue.jsx)(Ke, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Ee,
          onClick: Ne,
          ariaLabel: `${ge("worldSocial:invite")} ${Me.friend.name}`,
          children: ge(Ee ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  39215: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      h: () => Ne,
      k: () => ge
    });
    var Be = Pe(59),
      fe = Pe(5564),
      Ee = Pe(2193);

    function Ne(ee) {
      const Me = {
        lobbyName: ee,
        answer: null,
        response: fe.c.getSocialSettings(ee)
      };
      return Me.response.then((ee => {
        Me.answer = ee
      })), Me
    }
    const Qe = new Map;

    function Fe(ee) {
      Qe.set(ee.lobbyName, ee)
    }

    function ge(ee) {
      const [Me] = (0, Be.useState)((() => function(ee) {
        var Me;
        const Pe = null !== (Me = Qe.get(ee)) && void 0 !== Me ? Me : null;
        return null !== Pe && void 0 !== Pe && Pe.answer && "error" in Pe.answer ? null : Pe
      }(ee))), [Pe, Ne] = (0, Be.useState)((() => null !== Me && void 0 !== Me && Me.answer && "settings" in Me.answer ? Me.answer.settings : null)), [Fe, ge] = (0, Be.useState)(!0), [Ue, Ke] = (0, Be.useState)(null !== Pe), ke = (0, Be.useRef)(Pe);
      ke.current = Pe;
      const ie = (0, Be.useRef)(0),
        de = (0, Be.useRef)(0),
        me = (0, Be.useRef)(!1),
        Oe = (0, Be.useRef)(!0),
        Re = (0, Be.useCallback)((async Me => {
          const Pe = ++ie.current,
            Be = await (null !== Me && void 0 !== Me ? Me : fe.c.getSocialSettings(ee));
          Oe.current && Pe === ie.current && (Ke(!0), ge(!1), "error" in Be || Ne(Be.settings))
        }), [ee]),
        ue = (0, Be.useCallback)((() => {
          ge(!0), Re()
        }), [Re]),
        Ze = (0, Be.useCallback)((() => {
          de.current > 0 ? me.current = !0 : Re()
        }), [Re]);
      (0, Be.useEffect)((() => (Oe.current = !0, Qe.delete(ee), ge(!0), Re(null === Me || void 0 === Me ? void 0 : Me.response), () => {
        Oe.current = !1
      })), [Re, ee, Me]);
      const Se = ee => {
        ie.current++, ge(!1), ke.current = ee, Ne(ee)
      };
      return {
        settings: Pe,
        loading: Fe,
        answered: Ue,
        retry: ue,
        refresh: Ze,
        change: async function(Me, Pe) {
          let {
            quiet: Be = !1,
            onAnswer: Ne
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Qe = ke.current;
          if (null === Qe) return !1;
          Se(Pe(Qe)), de.current > 0 && (me.current = !0), de.current++;
          const Fe = await fe.c.setSocialSettings(ee, Me);
          de.current--;
          const ge = !("error" in Fe);
          if (!Oe.current) return ge;
          if (null === Ne || void 0 === Ne || Ne(Fe), Be);
          else if ("error" in Fe) Ee.h.showMessage({
            translationKey: Fe.error
          });
          else
            for (const ee of Fe.notFound) Ee.h.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ee
              }
            });
          if (de.current > 0) return ge;
          const Ue = me.current;
          return me.current = !1, !Ue && "settings" in Fe ? Se(Fe.settings) : (Ue || Se(Qe), Re()), ge
        }
      }
    }
  },
  39256: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      e: () => Ee
    });
    var Be = Pe(177);
    const fe = new Map;

    function Ee(ee, Me) {
      var Pe;
      const Be = null !== (Pe = fe.get(ee)) && void 0 !== Pe ? Pe : new Map;
      Be.set(Me, Date.now()), fe.set(ee, Be)
    }

    function Ne(ee) {
      const Me = fe.get(ee);
      if (!Me) return [];
      const Pe = Date.now();
      for (const [fe, Ee] of Me) Pe - Ee >= Be.u && Me.delete(fe);
      return [...Me.keys()]
    }
  },
  39221: (ee, Me, Pe) => {
    function Be(ee, Me) {
      const Pe = Me.toLowerCase();
      for (const Be of ee)
        if (Be.toLowerCase() === Pe) return !0;
      return !1
    }

    function fe(ee, Me, Pe) {
      const fe = [],
        Ee = [],
        Ne = [];
      for (const Qe of ee) !Qe.isError && Qe.name && ("inGame" === Qe.location.status && Qe.location.inLobbyName === Me || Be(Pe, Qe.name) ? Ee.push({
        friend: Qe,
        place: "here"
      }) : "offline" === Qe.location.status ? Ne.push({
        friend: Qe,
        place: "offline"
      }) : fe.push({
        friend: Qe,
        place: "online"
      }));
      return [...fe, ...Ee, ...Ne]
    }

    function Ee(ee, Me, Pe) {
      const fe = [],
        Ee = ee.flatMap((ee => "here" === ee.place ? [ee.friend.name] : []));
      for (const Ne of [...Ee, ...Me]) Be(fe, Ne) || Be(Pe, Ne) || fe.push(Ne);
      return fe
    }

    function Ne(ee, Me) {
      return null === ee || void 0 === ee || !ee.canManage || Be(ee.whitelist, Me) ? "none" : "whitelist" === ee.visibility ? "required" : "quiet"
    }

    function Qe(ee) {
      if (null === ee) return !0;
      const {
        visibility: Me
      } = ee;
      return "public" === Me || "unlisted" === Me || "whitelist" === Me && ee.canManage
    }

    function Fe(ee, Me, Pe) {
      if (Pe) {
        const Pe = Me.filter((Me => !Be(ee.whitelist, Me)));
        return {
          ...ee,
          whitelist: [...ee.whitelist, ...Pe]
        }
      }
      return {
        ...ee,
        whitelist: ee.whitelist.filter((ee => !Be(Me, ee)))
      }
    }

    function ge(ee, Me) {
      const Pe = [];
      for (let Be = 0; Be < ee.length; Be += Me) Pe.push(ee.slice(Be, Be + Me));
      return Pe
    }
    Pe.d(Me, {
      c: () => Qe,
      f: () => Ee,
      g: () => fe,
      i: () => Be,
      l: () => ge,
      n: () => Ne,
      p: () => Fe
    })
  },
  39483: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee
    });
    var Be = Pe(59),
      fe = Pe(3529);

    function Ee() {
      const ee = (0, fe.k)("lobbyLeaderboardInfo");
      return (0, Be.useMemo)((() => function(ee) {
        if (null === ee) return null;
        const Me = Object.entries(ee),
          Pe = Me.filter((ee => {
            let [, Me] = ee;
            return void 0 !== Me
          }));
        if (Pe.length === Me.length) return ee;
        const Be = Object.fromEntries(Pe),
          fe = Object.keys(ee).filter((ee => !Object.hasOwn(Be, ee)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${fe.join(", ")}`), Be
      }(ee)), [ee])
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);