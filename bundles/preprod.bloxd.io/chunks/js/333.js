export const id = 333;
export const ids = [333];
export const modules = {
  44596: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      LobbyManageView: () => ZP
    });
    var Me = Ne(64),
      qe = Ne(1993),
      ye = Ne(42361),
      Ye = Ne(4280),
      te = Ne(4283),
      le = Ne(42223),
      se = Ne(1373),
      Qe = Ne.n(se),
      xe = Ne(1535),
      Re = Ne(38957),
      Le = Ne(1874),
      me = Ne(1982),
      he = Ne(2187);
    var ue = Ne(2705),
      He = Ne(5531),
      Xe = Ne(1974),
      de = Ne(41849),
      Ve = Ne(5388),
      Fe = Ne(5535),
      Se = Ne(2699),
      Ze = Ne(42095),
      je = Ne(2212),
      Ke = Ne(5255),
      ze = Ne(459);

    function We(ee, Pe, Ne) {
      return Pe.map((Pe => {
        if ("string" === typeof Pe) return Pe;
        const Me = "str" in Pe ? Pe.str : Pe;
        return "string" === typeof Me ? Me : "entityName" in Me ? Me.entityName : "translationKey" in Me ? ee(Me.translationKey, (0, xe.t)(Me.params, Ne)) : ""
      })).join("")
    }

    function ke(ee, Pe, Ne, Me, qe) {
      return qe - Me < 6e4 ? ee(`${Ne}JustNow`) : ee(Ne, {
        time: (0, ze.db)((0, xe.s)(Pe, Ne), Me, qe)
      })
    }
    var De = Ne(2610),
      Je = Ne(2327),
      ve = Ne(1411);

    function pe(ee) {
      let {
        status: Pe
      } = ee;
      return (0, ve.jsx)("span", {
        className: Qe()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Pe.ok
        }),
        children: (0, ve.jsx)(De.b, {
          text: Pe.text
        })
      })
    }

    function Ae(ee) {
      let {
        names: Pe,
        cap: Ne,
        filterFrom: qe,
        moreLabel: ye,
        reveal: Ye = null,
        renderRow: te
      } = ee;
      const {
        t: le
      } = (0, xe.D)(), [se, Qe] = (0, Me.useState)(!1), [Re, me] = (0, Me.useState)(""), he = se || null !== Ye && Pe.indexOf(Ye) >= Ne, ue = (he || Pe.length <= Ne) && null !== qe && Pe.length > qe, Xe = Re.trim().toLowerCase();
      let de = he ? Pe : Pe.slice(0, Ne);
      return ue && "" !== Xe && (de = de.filter((ee => ee.toLowerCase().includes(Xe)))), (0, ve.jsxs)(ve.Fragment, {
        children: [ue && (0, ve.jsx)(Je.b, {
          className: "LobbyManageFilter",
          placeholderText: le("lobbyManage:findName"),
          ariaLabel: le("lobbyManage:findName"),
          onValueChange: ee => {
            me(ee)
          }
        }), de.length > 0 && (0, ve.jsx)("div", {
          className: "PlayerRows",
          children: de.map(((ee, Pe) => te(ee, de.length - Pe)))
        }), !he && Pe.length > Ne && (0, ve.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, ve.jsx)(He.f, {
            label: (0, ve.jsxs)(ve.Fragment, {
              children: [ye, " ", (0, ve.jsx)(Le.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Qe(!0)
            }
          })
        })]
      })
    }

    function ne(ee) {
      let {
        value: Pe,
        placeholder: Ne,
        ariaLabel: qe,
        maxLength: ye,
        wide: Ye = !1,
        onSave: te
      } = ee;
      const le = (0, Me.useRef)(null),
        [se, xe] = (0, Me.useState)(0),
        Re = (0, Me.useRef)(!0),
        Le = (0, Me.useRef)(null),
        me = (0, Me.useRef)({
          value: Pe,
          onSave: te
        });
      me.current = {
        value: Pe,
        onSave: te
      };
      const he = () => {
        const ee = Le.current;
        Le.current = null, null !== ee && ee !== me.current.value && me.current.onSave(ee).then((() => {
          Re.current && xe((ee => ee + 1))
        }))
      };
      return (0, Me.useEffect)((() => {
        null === Le.current && le.current && (le.current.value = Pe)
      }), [Pe, se]), (0, Me.useEffect)((() => () => {
        Re.current = !1, he()
      }), []), (0, ve.jsx)("div", {
        className: Qe()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Ye
        }),
        onBlur: he,
        children: (0, ve.jsx)(Je.b, {
          domRef: le,
          defaultValue: Pe,
          placeholderText: Ne,
          ariaLabel: qe,
          maxLength: ye,
          onValueChange: ee => {
            Le.current = ee
          },
          onEnter: he
        })
      })
    }
    const Ue = ["mod", "coOwner"],
      we = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function Ee(ee) {
      var Pe, Ne, ye, Ye;
      let {
        name: te,
        place: se,
        openedIn: Qe,
        isYou: Re,
        manage: me,
        hiddenNames: he,
        zIndex: ue
      } = ee;
      const {
        t: He,
        selectedLanguage: ze
      } = (0, xe.D)(), [De, Je] = (0, Me.useState)(null), {
        state: Ae
      } = me, ne = `player:${te}`, Ee = (0, de.k)(se, null !== Ae.gamemodes), Te = me.statusOf(ne), oe = me.isPending(ne), ge = (0, le.e)(), Ge = Date.now(), re = ee => {
        var Pe, Ne;
        return null !== (Pe = null === (Ne = (ee => Ae.roles.find((Pe => Pe.role === ee)))(ee)) || void 0 === Ne ? void 0 : Ne.label) && void 0 !== Pe ? Pe : ee
      }, Be = ee => {
        const Pe = we[ee];
        return void 0 === Pe ? void 0 : He(Pe)
      }, Ce = "here" === se.section || "away" === se.section ? se.player : null, fe = null !== (Pe = ge.get("role")) && void 0 !== Pe ? Pe : null === Ce || void 0 === Ce ? void 0 : Ce.role, Ie = "here" === se.section ? se.player.id : null, ie = (0, Se.c)(te), Oe = null === Ie ? null !== (Ne = (0, Fe.b)(te)) && void 0 !== Ne ? Ne : (0, Ze.i)(te, null) : (0, Fe.i)(Ie, te).playerSocialPreview, ce = function() {
        me.send(...arguments)
      }, ae = (ee, Pe) => {
        ge.hold("role", ee, me.send({
          type: "setRole",
          name: te,
          role: ee
        }, ne, Pe))
      };
      let be = null;
      if ("ban" === (null === De || void 0 === De ? void 0 : De.kind)) be = He("lobbyManageEntry:banConfirm", {
        playerName: te
      });
      else if ("role" === (null === De || void 0 === De ? void 0 : De.kind)) {
        var eP;
        be = `${He("lobbyManage:roleConfirm",{playerName:te,role:re(De.role)})} ${null!==(eP=Be(De.role))&&void 0!==eP?eP:""}`
      } else if (Te) be = (0, ve.jsx)(pe, {
        status: Te
      });
      else if (Re) be = He("lobbyManage:you");
      else if ("here" === se.section) "none" === se.player.role && Ge - se.player.at < 6e5 && (be = ke(He, ze.code, "lobbyManage:joinedAgo", se.player.at, Ge));
      else if ("away" === se.section) {
        if (se.player.at > 0) {
          const ee = "kicked" === se.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          be = ke(He, ze.code, ee, se.player.at, Ge)
        }
      } else "banned" === se.section ? null !== se.bannedAt && (be = ke(He, ze.code, "lobbyManage:bannedAgo", se.bannedAt, Ge)) : "banned" === Qe && (be = He("lobbyManageEntry:unbanned"));
      return (0, ve.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": te,
        children: (0, ve.jsxs)(Ve.i, {
          playerSocialPreview: Oe,
          isFriend: ie,
          onFriendRemoved: ee => {
            je.d.removeFriendFromState(ee)
          },
          status: be,
          opensProfileCard: !Re && (0, Fe.k)(!0, te, he),
          zIndex: ue,
          children: [null !== De && (0, ve.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === De.kind && (0, ve.jsxs)(Xe.R, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Je(null), ce({
                  type: "ban",
                  name: te
                }, ne)
              },
              children: [(0, ve.jsx)(Le.b, {
                name: "gavel"
              }), (0, ve.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: He("lobbyManageEntry:ban")
              })]
            }), "role" === De.kind && (0, ve.jsx)(Xe.e, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: De.role
              },
              onClick: () => {
                Je(null), ae(De.role)
              },
              children: He("lobbyManage:makeRole", {
                role: re(De.role)
              })
            }), (0, ve.jsx)(Xe.i, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Je(null)
              },
              children: He("general:cancel")
            })]
          }), null === De && (0, ve.jsxs)(ve.Fragment, {
            children: [(0, ve.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Ee.gamemode && null !== Ce && (0, ve.jsx)(Ke.d, {
                options: (null !== (ye = Ae.gamemodes) && void 0 !== ye ? ye : []).map((ee => ({
                  value: ee.value,
                  label: We(He, ee.label, he)
                }))),
                value: null !== (Ye = ge.get("gamemode")) && void 0 !== Ye ? Ye : Ce.gamemode,
                disabled: oe,
                revealOnOpen: !0,
                onChange: ee => {
                  (0, qe.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ee.value
                  }), ge.hold("gamemode", ee.value, me.send({
                    type: "setGamemode",
                    name: te,
                    gamemode: ee.value
                  }, ne))
                }
              }), Ee.roles.length > 0 && null !== Ce && (0, ve.jsx)(Ke.d, {
                options: [...Ae.roles].reverse().filter((ee => Ee.roles.includes(ee.role))).map((ee => ({
                  value: ee.role,
                  label: ee.label
                }))),
                value: "none" === fe ? void 0 : fe,
                placeholder: He("lobbyManageEntry:giveRole"),
                disabled: oe,
                revealOnOpen: !0,
                onChange: ee => {
                  var Pe;
                  (Pe = ee.value) !== (null === Ce || void 0 === Ce ? void 0 : Ce.role) && (Ue.includes(Pe) ? Je({
                    kind: "role",
                    role: Pe
                  }) : ((0, qe.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Pe
                  }), ae(Pe, Be(Pe))))
                }
              }), null !== Ee.fixedRole && (0, ve.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: re(Ee.fixedRole)
              })]
            }), (0, ve.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Ee.kick && (0, ve.jsxs)(Xe.i, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${He("lobbyManageEntry:kick")} ${te}`,
                disabled: oe,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  ce({
                    type: "kick",
                    name: te
                  }, ne)
                },
                children: [(0, ve.jsx)(Le.b, {
                  name: "person-falling-burst"
                }), (0, ve.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: He("lobbyManageEntry:kick")
                })]
              }), Ee.ban && (0, ve.jsxs)(Xe.V, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${He("lobbyManageEntry:ban")} ${te}`,
                disabled: oe,
                padDestructive: !0,
                onClick: () => {
                  Je({
                    kind: "ban"
                  })
                },
                children: [(0, ve.jsx)(Le.b, {
                  name: "gavel"
                }), (0, ve.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: He("lobbyManageEntry:ban")
                })]
              }), Ee.unban && (0, ve.jsxs)(Xe.i, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${He("lobbyManageEntry:unban")} ${te}`,
                disabled: oe,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  ce({
                    type: "unban",
                    name: te
                  }, ne)
                },
                children: [(0, ve.jsx)(Le.b, {
                  name: "user-unlock"
                }), (0, ve.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: He("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var Te = Ne(5643);

    function oe(ee) {
      var Pe, Ne, qe, ye;
      let {
        manage: Ye,
        focusRequest: te,
        onFocused: le
      } = ee;
      const {
        t: se
      } = (0, xe.D)(), Qe = (0, ue.m)("players"), Re = (0, ue.m)("hiddenPlayerNames"), me = (0, Me.useRef)(null), {
        state: he
      } = Ye, Ve = null === Qe.localId ? null : null !== (Pe = null === (Ne = Qe.byId[Qe.localId]) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : null, [Fe] = (0, Me.useState)((() => (0, de.s)(he, Ve))), Se = (0, de.p)(Fe, he, Ve), [Ze, je] = (0, Me.useState)(!1), Ke = (0, de.g)(he, Ve), ze = Ye.statusOf("kickAll");
      (0, Me.useEffect)((() => {
        var ee, Pe;
        if (null === te) return;
        const Ne = null === (ee = me.current) || void 0 === ee ? void 0 : ee.querySelector(`[data-lobby-manage-row="${CSS.escape(te.name)}"]`);
        null === Ne || void 0 === Ne || Ne.scrollIntoView({
          block: "center"
        }), null === Ne || void 0 === Ne || null === (Pe = Ne.querySelector(".ProfilePreview")) || void 0 === Pe || Pe.focus({
          preventScroll: !0
        }), le(te.seq)
      }), [null === te || void 0 === te ? void 0 : te.seq]);
      const We = ee => (Pe, Ne) => (0, ve.jsx)(Ee, {
        name: Pe,
        place: (0, de.d)(he, Pe),
        openedIn: ee,
        isYou: Pe === Ve,
        manage: Ye,
        hiddenNames: Re,
        zIndex: Ne
      }, Pe);
      return (0, ve.jsxs)("div", {
        ref: me,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Se.here.length > 0 && (0, ve.jsxs)(Te.b, {
          className: "LobbyManageBox",
          children: [(0, ve.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, ve.jsx)(He.f, {
              label: se("lobbyManage:here"),
              meta: he.here.length
            }), Ke >= de.q && !Ze && (0, ve.jsxs)(Xe.V, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Ye.isPending("kickAll"),
              onClick: () => {
                je(!0)
              },
              children: [(0, ve.jsx)(Le.b, {
                name: "person-falling-burst"
              }), " ", se("lobbyManage:kickAll")]
            })]
          }), Ze && Ke >= de.q && (0, ve.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, ve.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: se("lobbyManage:kickAllConfirm", {
                count: Ke
              })
            }), (0, ve.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, ve.jsx)(Xe.R, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  je(!1), Ye.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: se("lobbyManage:kickAll")
              }), (0, ve.jsx)(Xe.i, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  je(!1)
                },
                children: se("general:cancel")
              })]
            })]
          }), ze && (0, ve.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, ve.jsx)(pe, {
              status: ze
            })
          }), (0, ve.jsx)(Ae, {
            names: Se.here,
            cap: Se.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: We("here")
          })]
        }), Se.away.length > 0 && (0, ve.jsxs)(Te.b, {
          className: "LobbyManageBox",
          children: [(0, ve.jsx)(He.f, {
            label: se("lobbyManage:notHere"),
            meta: Se.away.length
          }), (0, ve.jsx)(Ae, {
            names: Se.away,
            cap: 5,
            filterFrom: null,
            moreLabel: se("lobbyManage:allCount", {
              count: Se.away.length
            }),
            reveal: null !== (qe = null === te || void 0 === te ? void 0 : te.name) && void 0 !== qe ? qe : null,
            renderRow: We("away")
          })]
        }), Se.banned.length > 0 && (0, ve.jsxs)(Te.b, {
          className: "LobbyManageBox",
          children: [(0, ve.jsx)(He.f, {
            label: se("lobbyManage:banned"),
            meta: Se.banned.length
          }), (0, ve.jsx)(Ae, {
            names: Se.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: se("lobbyManage:allCount", {
              count: Se.banned.length
            }),
            reveal: null !== (ye = null === te || void 0 === te ? void 0 : te.name) && void 0 !== ye ? ye : null,
            renderRow: We("banned")
          })]
        })]
      })
    }
    var ge = Ne(7145),
      Ge = Ne(42072),
      re = Ne(42086),
      Be = Ne(42084),
      Ce = Ne(42076),
      fe = Ne(3099),
      Ie = Ne(42104),
      ie = Ne(42106);

    function Oe(ee) {
      const Pe = new Set;
      for (const Ne of ee) Pe.add(Ne.toLowerCase());
      return Pe
    }

    function ce(ee) {
      var Pe, Ne;
      let {
        state: qe,
        lobbyName: ye,
        listed: Ye,
        isListed: te,
        mV: le,
        dW: se,
        statusOf: Qe
      } = ee;
      const {
        t: Re,
        selectedLanguage: Le
      } = (0, xe.D)(), me = (0, je.q)(), he = (0, ue.m)("players"), Xe = null === he.localId ? null : null !== (Pe = null === (Ne = he.byId[he.localId]) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : null, de = (0, Me.useMemo)((() => (0, Ce.l)(me.friends, ye, qe.here.map((ee => ee.name)))), [me.friends, ye, qe.here]), Ve = new Map(de.map((ee => [ee.friend.name.toLowerCase(), ee]))), Se = function(ee) {
        let {
          refused: Pe,
          listed: Ne,
          here: Me,
          friends: qe,
          excluded: ye
        } = ee;
        const Ye = Oe(ye),
          te = ee => ee.filter((ee => {
            const Pe = ee.toLowerCase();
            return !Ye.has(Pe) && (Ye.add(Pe), !0)
          }));
        return {
          added: [],
          refused: te(Pe),
          listed: te(Ne),
          suggested: te([...Me, ...qe])
        }
      }({
        refused: qe.refused.map((ee => ee.name)),
        listed: Ye,
        here: qe.here.map((ee => ee.name)),
        friends: de.flatMap((ee => "here" === ee.place ? [] : [ee.friend.name])),
        excluded: [...null === Xe ? [] : [Xe], ...[...qe.here, ...qe.away].flatMap((ee => "none" === ee.role || (0, Ce.o)(Ye, ee.name) ? [] : [ee.name]))]
      }), [Ke] = (0, Me.useState)(Se), [ze, We] = (0, Me.useState)([]), De = function(ee, Pe, Ne) {
        const Me = Oe(Ne),
          qe = Oe([...Ne, ...ee.refused, ...ee.listed, ...ee.suggested]),
          ye = Ne => [...ee[Ne].filter((ee => !Me.has(ee.toLowerCase()))), ...Pe[Ne].filter((ee => {
            const Pe = ee.toLowerCase();
            return !qe.has(Pe) && (qe.add(Pe), !0)
          }))];
        return {
          added: [...Ne],
          refused: ye("refused"),
          listed: ye("listed"),
          suggested: ye("suggested")
        }
      }(Ke, Se, ze), Je = (ee, Pe) => {
        var Ne, Me;
        const ye = ee.toLowerCase(),
          Ye = Ve.get(ye),
          se = qe.here.find((ee => ee.name.toLowerCase() === ye)),
          xe = qe.refused.find((ee => ee.name.toLowerCase() === ye)),
          me = null !== (Ne = null === Qe || void 0 === Qe ? void 0 : Qe(ee)) && void 0 !== Ne ? Ne : null;
        let he = null;
        me ? he = (0, ve.jsx)(pe, {
          status: me
        }) : xe ? he = ke(Re, Le.code, "lobbyManage:triedToJoinAgo", xe.at, Date.now()) : Ye && se ? he = Re("lobbyManage:friendHere") : Ye ? he = "online" === Ye.place ? Re("lobbyManage:friendOnline") : Re("lobbyManage:friend") : se && (he = Re("lobbyManage:hereStatus"));
        let ue = null !== (Me = null === Ye || void 0 === Ye ? void 0 : Ye.friend) && void 0 !== Me ? Me : (0, Ze.i)(ee, null);
        return !Ye && null !== se && void 0 !== se && se.id && (ue = (0, Fe.i)(se.id, se.name).playerSocialPreview), (0, ve.jsx)(Ie.b, {
          playerSocialPreview: ue,
          isFriend: void 0 !== Ye,
          hideFriendBadge: !0,
          status: he,
          zIndex: Pe,
          tR: {
            on: te(ee),
            onChange: Pe => {
              le(ee, Pe)
            }
          }
        }, ye)
      }, ne = [...De.added, ...De.refused];
      return (0, ve.jsxs)(Te.b, {
        className: "LobbyManageBox",
        children: [(0, ve.jsx)(He.f, {
          label: Re("worldSocial:whitelist"),
          meta: Ye.length
        }), (0, ve.jsx)(ie.c, {
          label: Re("lobbyManage:add"),
          icon: "user-check",
          placeholder: Re("socialBar:enterPlayerName"),
          onSubmit: async ee => {
            const Pe = await se(ee);
            return Pe.ok && We((Pe => [ee, ...Pe])), Pe
          }
        }), ne.length > 0 && (0, ve.jsx)("div", {
          className: "PlayerRows",
          children: ne.map(((ee, Pe) => Je(ee, ne.length - Pe)))
        }), (0, ve.jsx)(Ae, {
          names: De.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Re("lobbyManage:allOnWhitelist", {
            count: De.listed.length
          }),
          renderRow: Je
        }), (0, ve.jsx)(Ae, {
          names: De.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Re("lobbyManage:allCount", {
            count: De.suggested.length
          }),
          renderRow: Je
        })]
      })
    }

    function ae(ee) {
      let {
        manage: Pe,
        listing: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)(), ye = (ee, Ne) => ((0, qe.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ee
      }), Pe.send({
        type: "setListing",
        field: ee,
        value: Ne
      }, `listing:${ee}`)), Ye = ee => {
        const Ne = Pe.statusOf(`listing:${ee}`);
        return Ne && !Ne.ok && (0, ve.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, ve.jsx)(pe, {
            status: Ne
          })
        })
      };
      return (0, ve.jsxs)(Te.b, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, ve.jsx)(He.f, {
          label: Me("lobbyManage:inWorldsList")
        }), (0, ve.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ve.jsx)("div", {
            className: "SliderText",
            children: Me("lobbyManage:description")
          }), (0, ve.jsx)(ne, {
            value: Ne.description,
            ariaLabel: Me("lobbyManage:description"),
            wide: !0,
            onSave: ee => ye("description", ee)
          })]
        }), Ye("description"), (0, ve.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ve.jsx)("div", {
            className: "SliderText",
            children: Me("lobbyManage:emojis")
          }), (0, ve.jsx)(ne, {
            value: Ne.emojis,
            ariaLabel: Me("lobbyManage:emojis"),
            onSave: ee => ye("emojis", ee)
          })]
        }), Ye("emojis"), (0, ve.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ve.jsx)("div", {
            className: "SliderText",
            children: Me("lobbyManage:colour")
          }), (0, ve.jsx)(be, {
            value: Ne.colour,
            ariaLabel: Me("lobbyManage:colour"),
            onSave: ee => {
              ye("colour", ee)
            }
          })]
        }), Ye("colour")]
      })
    }

    function be(ee) {
      let {
        value: Pe,
        ariaLabel: Ne,
        onSave: qe
      } = ee;
      const ye = (0, Me.useRef)(null),
        Ye = (0, Me.useRef)({
          value: Pe,
          onSave: qe
        });
      Ye.current = {
        value: Pe,
        onSave: qe
      };
      const te = (0, Me.useRef)(null),
        le = (0, Me.useRef)(!1),
        se = ee => {
          le.current && ee.value !== Ye.current.value && ee.value !== te.current && (te.current = ee.value, Ye.current.onSave(ee.value))
        };
      return (0, Me.useEffect)((() => {
        ye.current && document.activeElement !== ye.current && (ye.current.value = Pe)
      }), [Pe]), (0, Me.useEffect)((() => {
        const ee = ye.current,
          Pe = () => {
            se(ee)
          };
        return ee.addEventListener("change", Pe), () => {
          ee.removeEventListener("change", Pe), se(ee)
        }
      }), []), (0, ve.jsx)("input", {
        ref: ye,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Pe,
        "aria-label": Ne,
        onInput: () => {
          le.current = !0
        },
        onBlur: ee => {
          se(ee.currentTarget)
        }
      })
    }

    function eP(ee) {
      let {
        manage: Pe
      } = ee;
      const {
        lobbyName: Ne,
        shownLobbyName: Me
      } = (0, ue.m)("connectedGame");
      return Pe.state.you.canSetVisibility && null !== Ne ? (0, ve.jsx)(NP, {
        manage: Pe,
        lobbyName: Ne,
        worldCode: null !== Me && void 0 !== Me ? Me : Ne
      }, Ne) : (0, ve.jsx)(MP, {
        manage: Pe,
        lobbyName: null !== Ne && void 0 !== Ne ? Ne : ""
      })
    }

    function PP(ee) {
      return ee.map((ee => ee.toLowerCase())).sort().join(",")
    }

    function NP(ee) {
      var Pe;
      let {
        manage: Ne,
        lobbyName: ye,
        worldCode: Ye
      } = ee;
      const {
        t: te
      } = (0, xe.D)(), {
        settings: le,
        loading: se,
        change: Qe,
        retry: Re,
        refresh: Le
      } = (0, Ge.k)(ye), he = (0, je.q)(), {
        state: ue
      } = Ne, de = (0, Me.useRef)(le);
      de.current = le;
      const Ve = PP(null !== (Pe = ue.whitelist) && void 0 !== Pe ? Pe : []),
        Fe = null !== ue.whitelist;
      (0, Me.useEffect)((() => {
        const ee = de.current;
        null !== ee && (ee.visibility !== ue.visibility || Fe && PP(ee.whitelist) !== Ve) && Le()
      }), [ue.visibility, Ve, Fe, Le]);
      const Se = async (ee, Pe) => {
        let Ne = null;
        return await Qe(ee, Pe, {
          quiet: !0,
          onAnswer: ee => {
            Ne = ee
          }
        }), Ne
      }, Ze = (ee, Pe) => {
        null !== Pe && "error" in Pe && Ne.showStatus(ee, {
          ok: !1,
          text: [te(Pe.error)]
        })
      }, Ke = async ee => {
        if (null === le || ee === le.visibility) return;
        (0, qe.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ee
        });
        const Pe = "whitelist" === ee ? (0, Ce.i)((0, Ce.l)(he.friends, ye, ue.here.map((ee => ee.name))), fe.f.getRecentlyInvited(ye), le.whitelist) : [],
          Ne = await Se({
            setVisibility: ee
          }, (Pe => ({
            ...Pe,
            visibility: ee
          })));
        Ze("mode", Ne), null === Ne || "error" in Ne || await (async ee => {
          for (const Pe of (0, Ce.r)(ee, ge.x))
            if (!await Qe({
                whitelistAdd: Pe
              }, (ee => (0, Ce.u)(ee, Pe, !0)))) return !1;
          return !0
        })(Pe)
      }, ze = (0, Me.useMemo)((() => {
        var ee;
        if (null === le) return [];
        const Pe = null !== (ee = ue.whitelist) && void 0 !== ee ? ee : [];
        return [...Pe.filter((ee => (0, Ce.o)(le.whitelist, ee))), ...le.whitelist.filter((ee => !(0, Ce.o)(Pe, ee)))]
      }), [le, ue.whitelist]), We = Ne.statusOf("mode");
      return (0, ve.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ve.jsxs)(Te.b, {
          className: "LobbyManageBox",
          children: [(0, ve.jsx)(He.f, {
            label: te("worldSocial:whoCanJoin")
          }), null === le && se && (0, ve.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ve.jsx)(me.b, {})
          }), null === le && !se && (0, ve.jsx)(Xe.i, {
            className: "SmallTextLight",
            onClick: Re,
            children: te("worldSocial:loadFailed")
          }), null !== le && (0, ve.jsx)(re.d, {
            visibility: le.visibility,
            onPick: ee => {
              Ke(ee)
            }
          }), We && (0, ve.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, ve.jsx)(pe, {
              status: We
            })
          }), null !== le && "private" !== le.visibility && (0, ve.jsx)(Be.d, {
            worldCode: Ye,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === le || void 0 === le ? void 0 : le.visibility) && (0, ve.jsx)(ce, {
          state: ue,
          lobbyName: ye,
          listed: ze,
          isListed: ee => (0, Ce.o)(le.whitelist, ee),
          mV: (ee, Pe) => {
            (0, qe.reportAnalyticsClick)(Pe ? {
              id: "lobby_manage.whitelist_add",
              value: "tR"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Se(Pe ? {
              whitelistAdd: [ee]
            } : {
              whitelistRemove: ee
            }, (Ne => (0, Ce.u)(Ne, [ee], Pe))).then((Pe => {
              Ze(`whitelist:${ee.toLowerCase()}`, Pe)
            }))
          },
          dW: async ee => {
            (0, qe.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Pe = await Se({
              whitelistAdd: [ee]
            }, (Pe => (0, Ce.u)(Pe, [ee], !0)));
            return null === Pe ? {
              ok: !1,
              error: te("worldSocial:changeFailed")
            } : "error" in Pe ? {
              ok: !1,
              error: te(Pe.error)
            } : (0, Ce.o)(Pe.notFound, ee) ? {
              ok: !1,
              error: te("lobbyManage:noPlayerCalled", {
                playerName: ee
              })
            } : {
              ok: !0
            }
          },
          statusOf: ee => Ne.statusOf(`whitelist:${ee.toLowerCase()}`)
        }), "public" === (null === le || void 0 === le ? void 0 : le.visibility) && null !== ue.listing && (0, ve.jsx)(ae, {
          manage: Ne,
          listing: ue.listing
        })]
      })
    }

    function MP(ee) {
      var Pe;
      let {
        manage: Ne,
        lobbyName: Me
      } = ee;
      const {
        t: ye
      } = (0, xe.D)(), {
        state: Ye
      } = Ne, te = (0, le.e)(), se = null !== (Pe = Ye.whitelist) && void 0 !== Pe ? Pe : [];
      return (0, ve.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ve.jsxs)(Te.b, {
          className: "LobbyManageBox",
          children: [(0, ve.jsx)(He.f, {
            label: ye("worldSocial:whoCanJoin")
          }), (0, ve.jsx)("div", {
            className: "LobbyManageModeText",
            children: ye(`worldSocial:${Ye.visibility}`)
          })]
        }), "whitelist" === Ye.visibility && Ye.you.canEditWhitelist && (0, ve.jsx)(ce, {
          state: Ye,
          lobbyName: Me,
          listed: se,
          isListed: ee => {
            var Pe;
            return null !== (Pe = te.get(ee.toLowerCase())) && void 0 !== Pe ? Pe : (0, Ce.o)(se, ee)
          },
          mV: (ee, Pe) => {
            (0, qe.reportAnalyticsClick)(Pe ? {
              id: "lobby_manage.whitelist_add",
              value: "tR"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const Me = ee.toLowerCase();
            te.hold(Me, Pe, Ne.send(Pe ? {
              type: "whitelistAdd",
              names: [ee]
            } : {
              type: "whitelistRemove",
              name: ee
            }, `whitelist:${Me}`))
          },
          dW: async ee => {
            (0, qe.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Pe = await Ne.send({
              type: "whitelistAdd",
              names: [ee]
            }, "whitelist-field");
            return Pe.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, ve.jsx)(De.b, {
                text: Pe.message
              })
            }
          },
          statusOf: ee => Ne.statusOf(`whitelist:${ee.toLowerCase()}`)
        }), "public" === Ye.visibility && null !== Ye.listing && (0, ve.jsx)(ae, {
          manage: Ne,
          listing: Ye.listing
        })]
      })
    }
    var qP = Ne(10286),
      yP = Ne(1847);
    const YP = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const tP = (0, Me.memo)((function(ee) {
      var Pe;
      let {
        rule: Ne,
        value: Me,
        status: qe,
        pending: ye,
        hiddenNames: Ye,
        pB: te,
        onAction: le
      } = ee;
      const {
        t: se
      } = (0, xe.D)(), Qe = ee => te(Ne, ee), Re = (ee, Pe) => {
        le(Ne, ee, Pe)
      }, Le = We(se, Ne.label, Ye), me = Ne.info ? We(se, Ne.info, Ye) : void 0, he = Ne.placeholder ? We(se, Ne.placeholder, Ye) : void 0, ue = (null !== (Pe = Ne.options) && void 0 !== Pe ? Pe : []).map((ee => ({
        value: ee.value,
        label: We(se, ee.label, Ye)
      }))), He = Math.max(0, ...ue.map((ee => function(ee) {
        let Pe = 0;
        for (const Ne of ee) Pe += YP.test(Ne) ? 2 : 1;
        return Pe
      }(ee.label)))), de = qe && (0, ve.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, ve.jsx)(pe, {
          status: qe
        })
      }), Ve = (0, ve.jsxs)("div", {
        className: "SliderText",
        children: [Le, void 0 !== me && (0, ve.jsx)(yP.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: me
        })]
      });
      return "toggle" === Ne.kind ? (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(qP.d, {
          label: Le,
          checked: !0 === Me,
          circleInfoText: me,
          disabled: ye,
          onClick: Qe
        }), de]
      }) : "choice" === Ne.kind && ue.length <= 3 ? (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(qP.e, {
          label: Le,
          options: ue,
          value: String(Me),
          circleInfoText: me,
          onChange: Qe
        }), de]
      }) : (0, ve.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Ve, "choice" === Ne.kind && (0, ve.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": He
          },
          children: (0, ve.jsx)(Ke.d, {
            options: ue,
            value: String(Me),
            disabled: ye,
            revealOnOpen: !0,
            onChange: ee => {
              Qe(ee.value)
            }
          })
        }), ("number" === Ne.kind || "text" === Ne.kind) && (0, ve.jsx)(ne, {
          value: null === Me ? "" : String(Me),
          placeholder: he,
          ariaLabel: Le,
          onSave: ee => {
            const Pe = ee.trim(),
              Me = Number(Pe);
            return Qe("number" === Ne.kind && "" !== Pe && Number.isFinite(Me) ? Me : Pe)
          }
        }), "action" === Ne.kind && (0, ve.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [ue.length > 3 && (0, ve.jsx)(Ke.d, {
            options: ue,
            value: {
              value: "",
              label: null !== he && void 0 !== he ? he : Le
            },
            disabled: ye,
            revealOnOpen: !0,
            onChange: ee => {
              Re(ee.value)
            }
          }), ue.length > 0 && ue.length <= 3 && ue.map((ee => (0, ve.jsx)(Xe.i, {
            className: "SmallTextLight",
            disabled: ye,
            onClick: () => {
              Re(ee.value)
            },
            children: ee.label
          }, ee.value))), 0 === ue.length && (0, ve.jsx)(Xe.i, {
            className: "SmallTextLight",
            disabled: ye,
            onClick: () => {
              Re()
            },
            children: null !== he && void 0 !== he ? he : Le
          })]
        }), "names" === Ne.kind && (0, ve.jsx)(lP, {
          names: Array.isArray(Me) ? Me : [],
          pending: ye,
          onAction: Re
        }), de]
      })
    }));

    function lP(ee) {
      let {
        names: Pe,
        pending: Ne,
        onAction: qe
      } = ee;
      const {
        t: ye
      } = (0, xe.D)(), Ye = (0, Me.useRef)(null), [te, le] = (0, Me.useState)(""), se = () => {
        const ee = te.trim();
        "" !== ee && (qe(ee, "add"), Ye.current && (Ye.current.value = ""), le(""))
      };
      return (0, ve.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Pe.map((ee => (0, ve.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, ve.jsx)("span", {
            className: "LobbyManageNameText",
            children: ee
          }), (0, ve.jsx)(Xe.i, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: ye("lobbyManage:removeName", {
              name: ee
            }),
            disabled: Ne,
            onClick: () => {
              qe(ee, "remove")
            },
            children: (0, ve.jsx)(Le.b, {
              name: "xmark"
            })
          })]
        }, ee))), (0, ve.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, ve.jsx)(Je.b, {
            domRef: Ye,
            placeholderText: ye("lobbyManage:namePlaceholder"),
            ariaLabel: ye("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ee => {
              le(ee)
            },
            onEnter: se
          }), (0, ve.jsx)(Xe.i, {
            className: "SmallTextLight",
            disabled: Ne || "" === te.trim(),
            onClick: se,
            children: ye("lobbyManage:addHere")
          })]
        })]
      })
    }
    const sP = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function QP(ee, Pe) {
      return sP.map((Ne => {
        let {
          group: Me,
          title: qe
        } = Ne;
        const ye = ee.filter((ee => ee.group === Me && void 0 === ee.parent)).map((Ne => {
          const Me = !0 === Pe(Ne) ? ee.filter((ee => ee.parent === Ne.key)) : [];
          return {
            rule: Ne,
            children: Me
          }
        }));
        return {
          group: Me,
          title: qe,
          items: ye
        }
      }))
    }

    function xP(ee) {
      return ee.flatMap((ee => {
        let {
          items: Pe
        } = ee;
        return Pe.flatMap((ee => {
          let {
            rule: Pe,
            children: Ne
          } = ee;
          return [Pe, ...Ne]
        }))
      }))
    }

    function RP(ee) {
      let {
        manage: Pe,
        rowsShown: Ne
      } = ee;
      const {
        t: ye
      } = (0, xe.D)(), Ye = (0, ue.m)("hiddenPlayerNames"), {
        rules: te
      } = Pe.state, se = (0, le.e)(), Qe = ee => {
        const Pe = se.get(ee.key);
        return void 0 === Pe ? ee.value : Pe
      }, Re = QP(te, Qe), [Le] = (0, Me.useState)((() => xP(Re).map((ee => ee.key)))), me = Ne === 1 / 0 ? null : new Set(Le.slice(0, Ne)), he = ee => null === me || me.has(ee.key), {
        hold: Xe
      } = se, de = (0, Me.useCallback)(((ee, Ne) => {
        (0, qe.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ee.key
        });
        const Me = Pe.send({
          type: "setRule",
          key: ee.key,
          value: Ne
        }, `rule:${ee.key}`);
        return Xe(ee.key, Ne, Me), Me
      }), [Pe, Xe]), Ve = (0, Me.useCallback)(((ee, Ne, Me) => {
        (0, qe.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ee.key
        }), Pe.send({
          type: "ruleAction",
          key: ee.key,
          ...void 0 === Ne ? {} : {
            arg: Ne
          },
          ...void 0 === Me ? {} : {
            op: Me
          }
        }, `rule:${ee.key}`, void 0 === Me ? ye("lobbyManage:setJustNow") : void 0)
      }), [Pe, ye]), Fe = ee => {
        const Ne = `rule:${ee.key}`;
        return (0, ve.jsx)(tP, {
          rule: ee,
          value: Qe(ee),
          status: Pe.statusOf(Ne),
          pending: Pe.isPending(Ne),
          hiddenNames: Ye,
          pB: de,
          onAction: Ve
        }, ee.key)
      };
      return (0, ve.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Re.map((ee => {
          let {
            group: Pe,
            title: Ne,
            items: qe
          } = ee;
          const Ye = qe.filter((ee => {
            let {
              rule: Pe
            } = ee;
            return he(Pe)
          }));
          return 0 === Ye.length ? null : (0, ve.jsxs)(Me.Fragment, {
            children: [(0, ve.jsx)(He.f, {
              label: ye(Ne)
            }), Ye.map((ee => {
              let {
                rule: Pe,
                children: Ne
              } = ee;
              return 0 === Ne.length ? Fe(Pe) : (0, ve.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Fe(Pe), Ne.filter(he).map(Fe)]
              }, Pe.key)
            }))]
          }, Pe)
        }))
      })
    }
    var LP = Ne(38682),
      mP = Ne(38675);

    function hP(ee) {
      let {
        sectionRef: Pe,
        held: Ne,
        heading: Me,
        children: qe
      } = ee;
      return (0, ve.jsxs)("section", {
        ref: Pe,
        className: "ScrollSection",
        "data-pad-initial-area": Ne || void 0,
        children: [Me && (0, ve.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": Ne || void 0,
          "data-pad-unavailable": Ne || void 0,
          children: (0, ve.jsx)(He.f, {
            label: Me
          })
        }), qe]
      })
    }
    var uP = Ne(44522);
    const HP = {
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
      XP = 5,
      dP = (0, Me.memo)((function(ee) {
        let {
          page: Pe,
          manage: Ne,
          leaderboard: qe,
          focusRequest: ye,
          onFocused: Ye,
          ruleRowsShown: te
        } = ee;
        return "leaderboard" === Pe ? (0, ve.jsx)(Me.Suspense, {
          fallback: (0, ve.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ve.jsx)(me.b, {})
          }),
          children: qe
        }) : "joining" === Pe ? (0, ve.jsx)(eP, {
          manage: Ne
        }) : "rules" === Pe ? (0, ve.jsx)(RP, {
          manage: Ne,
          rowsShown: te
        }) : (0, ve.jsx)(oe, {
          manage: Ne,
          focusRequest: ye,
          onFocused: Ye
        })
      }));

    function VP(ee) {
      let {
        page: Pe
      } = ee;
      const {
        t: Ne
      } = (0, xe.D)(), Me = HP[Pe];
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(Le.b, {
          name: Me.icon
        }), " ", Ne(Me.title)]
      })
    }

    function FP(ee) {
      var Pe;
      const {
        t: Ne
      } = (0, xe.D)(), {
        pages: ye,
        landing: Ye
      } = ee, te = (0, Me.useRef)(null), le = (0, Me.useRef)(null), se = (0, Me.useRef)(null), [Le] = (0, Me.useState)(null !== (Pe = null === Ye || void 0 === Ye ? void 0 : Ye.page) && void 0 !== Pe ? Pe : null), me = null !== Le && ye.includes(Le) ? [Le, ...ye.filter((ee => ee !== Le))] : ye, [ue] = (0, Me.useState)((() => {
        const Pe = xP(QP(ee.manage.state.rules, (ee => ee.value)));
        return Math.max(1, Math.ceil(Pe.length / XP))
      })), He = me.flatMap((ee => "rules" === ee ? Array(ue).fill(ee) : [ee])), Xe = function(ee, Pe) {
        const [Ne, qe] = (0, Me.useState)(ee), ye = Ne >= Pe;
        return ye && Ne !== 1 / 0 && qe(1 / 0), (0, Me.useLayoutEffect)((() => {
          if (ye) return;
          let ee = !0;
          return (0, he.f)().then((() => {
            ee && qe((ee => ee + 1))
          })), () => {
            ee = !1
          }
        }), [Ne, ye]), ye ? 1 / 0 : Ne
      }(1, He.length), de = He.slice(0, Xe), Ve = new Set(de), Fe = Xe < He.length, Se = Fe ? de.filter((ee => "rules" === ee)).length * XP : 1 / 0, Ze = (0, Me.useRef)(ee.focusRequest);
      Ze.current = ee.focusRequest;
      const je = (0, uP.b)({
          pages: ye,
          bodyRef: te,
          innerRef: le,
          tabsRef: se,
          mountedCount: Xe,
          lastMounted: Fe ? He[Xe - 1] : null,
          placeFocused: ee => {
            const Pe = document.activeElement,
              Ne = Ze.current,
              Me = null === Ne ? null : ee.querySelector(`[data-lobby-manage-row="${CSS.escape(Ne.name)}"]`);
            return !!(Pe instanceof HTMLElement && null !== Me && void 0 !== Me && Me.contains(Pe)) && (Pe.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        Ke = ee => {
          (0, qe.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ee
          }), je.jumpTo(ee)
        };
      (0, Me.useLayoutEffect)((() => {
        null !== Ye && ye.includes(Ye.page) && Ke(Ye.page)
      }), [null === Ye || void 0 === Ye ? void 0 : Ye.seq]);
      const {
        onFocused: ze
      } = ee, {
        placeHeld: We
      } = je, ke = (0, Me.useCallback)((ee => {
        We(), ze(ee)
      }), [ze]);
      return (0, ve.jsx)(mP.b, {
        children: (0, ve.jsxs)("div", {
          ref: te,
          className: "LobbyManage",
          ...je.scrollerProps,
          children: [ye.length > 1 && (0, ve.jsx)(LP.d, {
            tabs: ye.map((ee => ({
              value: ee,
              icon: HP[ee].icon,
              label: Ne(HP[ee].title)
            }))),
            value: je.lit,
            ariaLabel: Ne("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Ke,
            rowRef: se
          }), (0, ve.jsx)(Re.e, {}), (0, ve.jsx)("div", {
            ref: le,
            className: Qe()("ScrollSections", {
              Staging: Fe
            }),
            children: ye.filter((ee => Ve.has(ee))).map((Pe => (0, ve.jsx)(hP, {
              sectionRef: je.sectionRef(Pe),
              held: Pe === je.held,
              heading: ye.length > 1 && (0, ve.jsx)(VP, {
                page: Pe
              }),
              children: (0, ve.jsx)(dP, {
                page: Pe,
                manage: ee.manage,
                leaderboard: ee.leaderboard,
                focusRequest: ee.focusRequest,
                onFocused: ke,
                ruleRowsShown: "rules" === Pe ? Se : 1 / 0
              })
            }, Pe)))
          })]
        })
      })
    }

    function SP(ee) {
      return void 0 === (null === ee || void 0 === ee ? void 0 : ee.page) ? null : {
        page: ee.page,
        seq: ee.seq
      }
    }

    function ZP(ee) {
      let {
        leaderboard: Pe
      } = ee;
      const Ne = (0, le.b)(),
        se = (0, te.i)((0, ye.c)()),
        Qe = (0, Ye.o)(),
        [xe, Re] = (0, Me.useState)((() => SP(Qe))),
        [Le, me] = (0, Me.useState)(null);
      return (0, Me.useEffect)((() => {
        null === Qe && (0, qe.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Me.useEffect)((() => {
        null !== Qe && (Re((ee => (null === ee || void 0 === ee ? void 0 : ee.seq) === Qe.seq ? ee : SP(Qe))), void 0 !== Qe.focusName && "players" === Qe.page ? me({
          name: Qe.focusName,
          seq: Qe.seq
        }) : (0, Ye.k)(Qe.seq))
      }), [null === Qe || void 0 === Qe ? void 0 : Qe.seq]), null === Ne ? null : (0, ve.jsx)(FP, {
        pages: (0, te.h)(Ne.state, se),
        manage: Ne,
        leaderboard: Pe,
        focusRequest: Le,
        onFocused: Ye.k,
        landing: xe
      })
    }
  },
  41840: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe,
      f: () => le
    });
    var Me = Ne(1993),
      qe = Ne(2676),
      ye = Ne(2640);
    const Ye = 1e4;
    let te = 0;

    function le(ee) {
      const Pe = ++te;
      return new Promise((Ne => {
        const te = Pe => {
            le(), clearTimeout(se), !1 === (null === Pe || void 0 === Pe ? void 0 : Pe.ok) && (0, Me.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ee.type
            }), Ne(Pe)
          },
          le = qe.b.subscribe("lobbyManage", (ee => {
            const Ne = function(ee, Pe) {
              var Ne;
              return null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.results.find((ee => ee.requestId === Pe))) && void 0 !== Ne ? Ne : null
            }(ee, Pe);
            null !== Ne && te(Ne)
          })),
          se = setTimeout((() => {
            te(null)
          }), Ye);
        ye.gameBridge.send("lobbyManage", {
          ...ee,
          requestId: Pe
        })
      }))
    }
    const se = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Qe {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le;
        this.onChange = ee, this.sendAction = Pe, this.pending = new Map, this.statuses = new Map
      }
      send(ee, Pe, Ne) {
        var Me;
        return this.statuses.delete(Pe), this.pending.set(Pe, (null !== (Me = this.pending.get(Pe)) && void 0 !== Me ? Me : 0) + 1), this.sendAction(ee).then((ee => {
          var Me;
          const qe = null !== ee && void 0 !== ee ? ee : {
              requestId: -1,
              ok: !1,
              message: se
            },
            ye = (null !== (Me = this.pending.get(Pe)) && void 0 !== Me ? Me : 1) - 1;
          ye > 0 ? this.pending.set(Pe, ye) : this.pending.delete(Pe);
          const Ye = !qe.ok || qe.message.length > 0 ? qe.message : null === Ne ? null : [Ne];
          return null !== Ye && this.statuses.set(Pe, {
            ok: qe.ok,
            text: Ye,
            until: Date.now() + 4e3
          }), this.onChange(), qe
        }))
      }
      show(ee, Pe) {
        this.statuses.set(ee, {
          ...Pe,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ee) {
        for (const [Pe, Ne] of this.statuses) Ne.until <= ee && this.statuses.delete(Pe)
      }
      nextDeadline() {
        let ee = null;
        for (const Ne of this.statuses.values()) {
          var Pe;
          ee = Math.min(null !== (Pe = ee) && void 0 !== Pe ? Pe : 1 / 0, Ne.until)
        }
        return ee
      }
      statusOf(ee, Pe) {
        const Ne = this.statuses.get(ee);
        return !Ne || Ne.until <= Pe ? null : {
          ok: Ne.ok,
          text: Ne.text
        }
      }
      isPending(ee) {
        return this.pending.has(ee)
      }
    }
  },
  41849: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      g: () => xe,
      k: () => Qe,
      m: () => se,
      p: () => Ye,
      q: () => Me,
      s: () => ye
    });
    const Me = 2;

    function qe(ee, Pe, Ne) {
      const Me = ee.filter((ee => ee.name !== Pe)),
        qe = Me.filter((ee => "none" === ee.role)).sort(((ee, Pe) => Pe.at - ee.at)),
        ye = Me.filter((ee => "none" !== ee.role)).sort(((ee, Pe) => Ne.indexOf(ee.role) - Ne.indexOf(Pe.role) || Pe.at - ee.at));
      return [...ee.some((ee => ee.name === Pe)) && null !== Pe ? [Pe] : [], ...[...qe, ...ye].map((ee => ee.name))]
    }

    function ye(ee, Pe) {
      const Ne = ee.banned.map((ee => ee.name)),
        Me = new Set(Ne);
      return {
        here: qe(ee.here, Pe, ee.roles.map((ee => ee.role))),
        away: ee.away.filter((ee => !Me.has(ee.name))).map((ee => ee.name)),
        banned: Ne
      }
    }

    function Ye(ee, Pe, Ne) {
      const Me = new Set([...ee.here, ...ee.away, ...ee.banned]),
        qe = ye(Pe, Ne),
        Ye = Pe => {
          const Ne = qe[Pe].filter((ee => !Me.has(ee)));
          for (const ee of Ne) Me.add(ee);
          return [...ee[Pe], ...Ne]
        };
      return {
        here: Ye("here"),
        away: Ye("away"),
        banned: Ye("banned")
      }
    }

    function te(ee, Pe) {
      const Ne = ee.here.find((ee => ee.name === Pe));
      if (Ne) return {
        section: "here",
        player: Ne
      };
      const Me = ee.banned.find((ee => ee.name === Pe));
      if (Me) return {
        section: "banned",
        bannedAt: Me.at
      };
      const qe = ee.away.find((ee => ee.name === Pe));
      return qe ? {
        section: "away",
        player: qe
      } : {
        section: "gone"
      }
    }
    const le = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function se(ee) {
      const Pe = ee.can.roles.filter((Pe => "none" !== Pe || "none" !== ee.role));
      return Pe.some((Pe => Pe !== ee.role)) ? Pe : []
    }

    function Qe(ee, Pe) {
      if ("banned" === ee.section) return {
        ...le,
        unban: !0
      };
      if ("gone" === ee.section) return le;
      const {
        player: Ne
      } = ee, Me = "here" === ee.section, qe = se(Ne), ye = Me && Pe && null !== Ne.gamemode && Ne.can.gamemode;
      return {
        gamemode: ye,
        roles: qe,
        fixedRole: 0 !== qe.length || "none" === Ne.role && !ye ? null : Ne.role,
        kick: Me && Ne.can.kick,
        ban: Ne.can.ban,
        unban: !1
      }
    }

    function xe(ee, Pe) {
      return ee.here.filter((ee => ee.name !== Pe && "none" === ee.role && ee.can.kick)).length
    }
  },
  42223: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      e: () => te
    });
    var Me = Ne(64),
      qe = Ne(4262),
      ye = Ne(41840);

    function Ye() {
      const ee = (0, qe.j)("lobbyManage"),
        [Pe, Ne] = (0, Me.useReducer)((ee => ee + 1), 0),
        [Ye] = (0, Me.useState)((() => new ye.c(Ne)));
      return (0, Me.useEffect)((() => {
        const ee = Ye.nextDeadline();
        if (null === ee) return;
        const Pe = setTimeout((() => {
          Ye.expire(Date.now()), Ne()
        }), Math.max(0, ee - Date.now()));
        return () => {
          clearTimeout(Pe)
        }
      })), (0, Me.useMemo)((() => null === ee ? null : {
        state: ee,
        send: (ee, Pe, Me) => {
          const qe = Ye.send(ee, Pe, null !== Me && void 0 !== Me ? Me : null);
          return Ne(), qe
        },
        statusOf: ee => Ye.statusOf(ee, Date.now()),
        showStatus: (ee, Pe) => {
          Ye.show(ee, Pe)
        },
        isPending: ee => Ye.isPending(ee)
      }), [ee, Pe, Ye])
    }

    function te() {
      const [ee, Pe] = (0, Me.useState)(new Map);
      return {
        get: Pe => ee.get(Pe),
        hold: (0, Me.useCallback)(((ee, Ne, Me) => {
          Pe((Pe => new Map(Pe).set(ee, Ne))), Me.then((() => {
            Pe((Pe => {
              const Ne = new Map(Pe);
              return Ne.delete(ee), Ne
            }))
          }))
        }), [])
      }
    }
  },
  44522: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    var Me = Ne(64);

    function qe(ee) {
      let {
        pages: Pe,
        bodyRef: Ne,
        innerRef: qe,
        tabsRef: ye,
        mountedCount: Ye,
        lastMounted: te,
        placeFocused: le
      } = ee;
      const se = (0, Me.useRef)(new Map),
        [Qe, xe] = (0, Me.useState)(null),
        Re = (0, Me.useRef)(Qe),
        Le = (0, Me.useRef)(0),
        [me, he] = (0, Me.useState)(Pe[0]),
        ue = null !== Qe && void 0 !== Qe ? Qe : Pe.includes(me) ? me : Pe[0],
        He = (0, Me.useRef)(le);
      He.current = le;
      const Xe = ee => {
          Re.current = ee, xe(ee)
        },
        de = ee => {
          var Pe;
          const Me = Ne.current,
            qe = se.current.get(ee);
          void 0 !== qe && (!0 !== (null === (Pe = He.current) || void 0 === Pe ? void 0 : Pe.call(He, qe)) && (null === qe.previousElementSibling ? Me.scrollTop = 0 : qe.scrollIntoView({
            block: "start"
          })), Le.current = Me.scrollTop)
        },
        Ve = () => {
          null !== Re.current && de(Re.current)
        },
        Fe = () => {
          const ee = Ne.current,
            Me = ee.getBoundingClientRect().top,
            qe = Pe.map((ee => {
              var Pe, Ne;
              return (null !== (Pe = null === (Ne = se.current.get(ee)) || void 0 === Ne ? void 0 : Ne.getBoundingClientRect().top) && void 0 !== Pe ? Pe : 1 / 0) - Me
            })),
            ye = null === te && ee.scrollTop + ee.clientHeight >= ee.scrollHeight - 1;
          he(Pe[function(ee, Pe) {
            if (Pe) return ee.length - 1;
            const Ne = ee.findLastIndex((ee => ee <= 1));
            return Math.max(0, Ne)
          }(qe, ye)])
        },
        Se = () => {
          null !== Re.current && (Xe(null), Fe())
        };
      (0, Me.useLayoutEffect)((() => {
        null === Re.current || Pe.includes(Re.current) || Se()
      })), (0, Me.useLayoutEffect)((() => {
        const ee = Re.current;
        null !== ee && (null === te || Pe.indexOf(te) < Pe.indexOf(ee)) && de(ee)
      }), [Ye]), (0, Me.useEffect)((() => {
        const ee = new ResizeObserver(Ve);
        return ee.observe(Ne.current), ee.observe(qe.current), () => {
          ee.disconnect()
        }
      }), []);
      const Ze = (0, Me.useRef)(new Map);
      return {
        lit: ue,
        held: Qe,
        jumpTo: ee => {
          Xe(ee), de(ee)
        },
        placeHeld: Ve,
        sectionRef: ee => {
          let Pe = Ze.current.get(ee);
          return void 0 === Pe && (Pe = Pe => {
            Pe ? se.current.set(ee, Pe) : se.current.delete(ee)
          }, Ze.current.set(ee, Pe)), Pe
        },
        scrollerProps: {
          onScroll: () => {
            null === Re.current ? Fe() : Math.abs(Ne.current.scrollTop - Le.current) > 1 && Se()
          },
          onClick: ee => {
            var Pe;
            null !== (Pe = ye.current) && void 0 !== Pe && Pe.contains(ee.target) || Se()
          },
          onFocus: ee => {
            var Pe;
            const Ne = null === Re.current ? null : se.current.get(Re.current);
            !Ne || Ne.contains(ee.target) || null !== (Pe = ye.current) && void 0 !== Pe && Pe.contains(ee.target) || Se()
          }
        }
      }
    }
  },
  42106: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(2327),
      te = Ne(1974),
      le = Ne(1982),
      se = Ne(1874),
      Qe = Ne(1411);

    function xe(ee) {
      let {
        label: Pe,
        icon: Ne,
        placeholder: qe,
        onSubmit: xe
      } = ee;
      const Re = (0, Me.useRef)(null),
        [Le, me] = (0, Me.useState)(""),
        [he, ue] = (0, Me.useState)("Enter"),
        [He, Xe] = (0, Me.useState)(null);
      (0, Me.useEffect)((() => {
        if ("Success" !== he && "Error" !== he) return;
        const ee = setTimeout((() => {
          "Success" === he && Re.current && (Re.current.value = "", me("")), ue("Enter")
        }), "Success" === he ? 1e3 : 4e3);
        return () => {
          clearTimeout(ee)
        }
      }), [he]);
      const de = () => {
        const ee = Le.trim();
        "" !== ee && "Enter" === he && (ue("Loading"), xe(ee).then((ee => {
          Re.current && ("error" in ee ? null === ee.error ? ue("Enter") : (Xe(ee.error), ue("Error")) : ue("Success"))
        })))
      };
      return (0, Qe.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ee => {
          ee.target === Re.current && "Escape" !== ee.key && ee.stopPropagation()
        },
        children: [(0, Qe.jsxs)("div", {
          className: ye()("AddFriendBodyOverlay", `AddFriendBodyOverlay${he}`),
          children: ["Loading" === he && (0, Qe.jsx)(le.b, {}), "Success" === he && (0, Qe.jsx)(se.b, {
            name: "check"
          }), "Error" === he && He]
        }), (0, Qe.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Qe.jsx)(Ye.b, {
            className: "PlayerSearchInput",
            domRef: Re,
            maxLength: 32,
            placeholderText: qe,
            ariaLabel: qe,
            stopPropagation: !1,
            onValueChange: ee => {
              me(ee)
            },
            onEnter: de
          }), (0, Qe.jsxs)(te.e, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== he || "" === Le.trim(),
            onClick: de,
            children: [(0, Qe.jsx)(se.b, {
              name: Ne
            }), " ", Pe]
          })]
        })]
      })
    }
  },
  42086: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => xe
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1535),
      te = Ne(1874),
      le = Ne(1411);
    const se = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Qe = ["unlisted", "public", "whitelist", "private"];

    function xe(ee) {
      let {
        visibility: Pe,
        onPick: Ne
      } = ee;
      const {
        t: qe
      } = (0, Ye.D)(), xe = (0, Me.useRef)([]);
      return (0, le.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": qe("worldSocial:whoCanJoin"),
        children: Qe.map(((ee, Me) => {
          const Ye = ee === Pe;
          return (0, le.jsxs)("button", {
            ref: ee => {
              xe.current[Me] = ee
            },
            type: "button",
            className: ye()("WorldSocialTile", {
              WorldSocialTileSelected: Ye
            }),
            "aria-pressed": Ye,
            tabIndex: Ye ? 0 : -1,
            onKeyDown: ee => {
              ((ee, Pe) => {
                const Ne = "ArrowRight" === ee.key || "ArrowDown" === ee.key ? 1 : "ArrowLeft" === ee.key || "ArrowUp" === ee.key ? -1 : 0;
                var Me;
                0 !== Ne && (ee.preventDefault(), null === (Me = xe.current[(Pe + Ne + Qe.length) % Qe.length]) || void 0 === Me || Me.focus())
              })(ee, Me)
            },
            onClick: () => {
              Ne(ee)
            },
            children: [(0, le.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, le.jsx)(te.b, {
                name: se[ee]
              })
            }), (0, le.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, le.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: qe(`worldSocial:${ee}`)
              }), (0, le.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: qe(`worldSocial:${ee}Description`)
              })]
            })]
          }, ee)
        }))
      })
    }
  },
  42104: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te
    });
    var Me = Ne(1535),
      qe = Ne(5388),
      ye = Ne(6840),
      Ye = Ne(1411);

    function te(ee) {
      let {
        tR: Pe,
        children: Ne,
        ...te
      } = ee;
      const {
        t: le
      } = (0, Me.D)();
      return (0, Ye.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Pe.onChange(!Pe.on)
        },
        children: (0, Ye.jsx)(qe.i, {
          ...te,
          opensProfileCard: !1,
          children: (0, Ye.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ee => {
              ee.stopPropagation()
            },
            children: [Ne, (0, Ye.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Ye.jsx)(ye.e, {
                checked: Pe.on,
                disabled: !1,
                ariaLabel: le("worldSocial:letJoin", {
                  playerName: te.playerSocialPreview.name
                }),
                onChange: ee => {
                  Pe.onChange(ee.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42084: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ue
    });
    var Me = Ne(64),
      qe = Ne(1535),
      ye = Ne(2225),
      Ye = Ne(99),
      te = Ne(23),
      le = Ne(1993),
      se = Ne(5437),
      Qe = Ne(6760),
      xe = Ne(38777),
      Re = Ne(1974),
      Le = Ne(1874),
      me = Ne(1623),
      he = Ne(1411);

    function ue(ee) {
      let {
        worldCode: Pe,
        message: Ne,
        discordInvite: ue
      } = ee;
      const {
        t: He
      } = (0, qe.D)(), {
        isTouchScreen: Xe
      } = (0, te.m)(["isTouchScreen"]), de = Ye.featureFlags.canUseInviteLinks || (0, se.b)(), Ve = (0, xe.i)(de && null === Ne), [Fe, Se] = (0, se.k)(), Ze = (0, Me.useRef)(null);
      if (null !== Ne) return (0, he.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, he.jsx)(Le.b, {
          name: "lock"
        }), (0, he.jsx)("span", {
          children: Ne
        })]
      });
      const je = de ? Ve : Pe,
        Ke = Xe && de && (0, se.f)();
      return (0, he.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!de && (0, he.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: He("worldSocial:worldCode")
        }), (0, he.jsx)(me.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Ze,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== je && void 0 !== je ? je : "",
          "aria-label": He(de ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ee => {
            ee.currentTarget.select()
          }
        }), (0, he.jsxs)(Re.e, {
          className: "WorldSocialCopy",
          disabled: null === je,
          onClick: () => {
            null !== je && (0, se.h)(je, {
              useShareSheet: Ke,
              onOutcome: ee => {
                if ((0, le.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== ee || de ? ee : "code"
                  }), "copied" === ee) Se();
                else if ("failed" === ee) {
                  var Pe;
                  null === (Pe = Ze.current) || void 0 === Pe || Pe.focus(), ye.g.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, he.jsx)(Le.b, {
            name: Fe ? "check" : Ke ? "up-from-bracket" : "copy"
          }), " ", He(Fe ? "general:copied" : Ke ? "worldSocial:share" : "general:copy")]
        }), ue && (0, he.jsxs)(Re.e, {
          className: "WorldSocialCopy",
          onClick: Qe.openDiscordInvite,
          children: [(0, he.jsx)(Le.b, {
            name: "user-plus"
          }), " ", He("general:invite")]
        })]
      })
    }
  },
  42095: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Le,
      e: () => Re,
      i: () => xe
    });
    var Me = Ne(738),
      qe = Ne(1535),
      ye = Ne(2212),
      Ye = Ne(5388),
      te = Ne(4928),
      le = Ne(1974),
      se = Ne(42104),
      Qe = Ne(1411);

    function xe(ee, Pe) {
      var Ne;
      return {
        isError: !1,
        name: ee,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Pe && void 0 !== Pe ? Pe : {},
        nameColour: null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.nameColour) && void 0 !== Ne ? Ne : Me.c,
        location: {
          status: "offline"
        }
      }
    }

    function Re(ee) {
      let {
        player: Pe,
        isFriend: Ne = !1,
        status: Me,
        showLocation: le = void 0 === Me,
        tR: xe,
        onSendFriendRequest: Re,
        actions: Le,
        zIndex: me
      } = ee;
      const {
        t: he
      } = (0, qe.D)();
      let ue = Me;
      null !== xe && void 0 !== xe && xe.on && (ue = (0, Qe.jsxs)(Qe.Fragment, {
        children: [null !== Me && void 0 !== Me ? Me : (0, Qe.jsx)(te.b, {
          socialPreview: Pe
        }), (0, Qe.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", he("worldSocial:canJoin")]
        })]
      }));
      const He = {
        playerSocialPreview: Pe,
        isFriend: Ne,
        hideFriendBadge: !0,
        onFriendRemoved: Ne ? ee => {
          ye.d.removeFriendFromState(ee)
        } : void 0,
        status: ue,
        showLocation: le,
        onSendFriendRequest: Re,
        zIndex: me
      };
      return xe ? (0, Qe.jsx)(se.b, {
        ...He,
        tR: xe,
        children: Le
      }) : (0, Qe.jsx)(Ye.i, {
        ...He,
        opensProfileCard: !1,
        children: Le || void 0
      })
    }

    function Le(ee) {
      let {
        row: Pe,
        tR: Ne,
        canInvite: Me,
        invited: ye,
        onInvite: Ye,
        zIndex: te
      } = ee;
      const {
        t: se
      } = (0, qe.D)(), xe = "online" === Pe.place ? le.e : le.i;
      return (0, Qe.jsx)(Re, {
        player: Pe.friend,
        isFriend: !0,
        status: "here" === Pe.place ? se("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        tR: Ne,
        zIndex: te,
        actions: Me && (0, Qe.jsx)(xe, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: ye,
          onClick: Ye,
          ariaLabel: `${se("worldSocial:invite")} ${Pe.friend.name}`,
          children: se(ye ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42072: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      h: () => Ye,
      k: () => se
    });
    var Me = Ne(64),
      qe = Ne(3112),
      ye = Ne(2225);

    function Ye(ee) {
      const Pe = {
        lobbyName: ee,
        answer: null,
        response: qe.c.getSocialSettings(ee)
      };
      return Pe.response.then((ee => {
        Pe.answer = ee
      })), Pe
    }
    const te = new Map;

    function le(ee) {
      te.set(ee.lobbyName, ee)
    }

    function se(ee) {
      const [Pe] = (0, Me.useState)((() => function(ee) {
        var Pe;
        const Ne = null !== (Pe = te.get(ee)) && void 0 !== Pe ? Pe : null;
        return null !== Ne && void 0 !== Ne && Ne.answer && "error" in Ne.answer ? null : Ne
      }(ee))), [Ne, Ye] = (0, Me.useState)((() => null !== Pe && void 0 !== Pe && Pe.answer && "settings" in Pe.answer ? Pe.answer.settings : null)), [le, se] = (0, Me.useState)(!0), [Qe, xe] = (0, Me.useState)(null !== Ne), Re = (0, Me.useRef)(Ne);
      Re.current = Ne;
      const Le = (0, Me.useRef)(0),
        me = (0, Me.useRef)(0),
        he = (0, Me.useRef)(!1),
        ue = (0, Me.useRef)(!0),
        He = (0, Me.useCallback)((async Pe => {
          const Ne = ++Le.current,
            Me = await (null !== Pe && void 0 !== Pe ? Pe : qe.c.getSocialSettings(ee));
          ue.current && Ne === Le.current && (xe(!0), se(!1), "error" in Me || Ye(Me.settings))
        }), [ee]),
        Xe = (0, Me.useCallback)((() => {
          se(!0), He()
        }), [He]),
        de = (0, Me.useCallback)((() => {
          me.current > 0 ? he.current = !0 : He()
        }), [He]);
      (0, Me.useEffect)((() => (ue.current = !0, te.delete(ee), se(!0), He(null === Pe || void 0 === Pe ? void 0 : Pe.response), () => {
        ue.current = !1
      })), [He, ee, Pe]);
      const Ve = ee => {
        Le.current++, se(!1), Re.current = ee, Ye(ee)
      };
      return {
        settings: Ne,
        loading: le,
        answered: Qe,
        retry: Xe,
        refresh: de,
        change: async function(Pe, Ne) {
          let {
            quiet: Me = !1,
            onAnswer: Ye
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const te = Re.current;
          if (null === te) return !1;
          Ve(Ne(te)), me.current > 0 && (he.current = !0), me.current++;
          const le = await qe.c.setSocialSettings(ee, Pe);
          me.current--;
          const se = !("error" in le);
          if (!ue.current) return se;
          if (null === Ye || void 0 === Ye || Ye(le), Me);
          else if ("error" in le) ye.g.showMessage({
            translationKey: le.error
          });
          else
            for (const ee of le.notFound) ye.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ee
              }
            });
          if (me.current > 0) return se;
          const Qe = he.current;
          return he.current = !1, !Qe && "settings" in le ? Ve(le.settings) : (Qe || Ve(te), He()), se
        }
      }
    }
  },
  42076: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      const Ne = Pe.toLowerCase();
      for (const Me of ee)
        if (Me.toLowerCase() === Ne) return !0;
      return !1
    }

    function qe(ee, Pe, Ne) {
      const qe = [],
        ye = [],
        Ye = [];
      for (const te of ee) !te.isError && te.name && ("inGame" === te.location.status && te.location.inLobbyName === Pe || Me(Ne, te.name) ? ye.push({
        friend: te,
        place: "here"
      }) : "offline" === te.location.status ? Ye.push({
        friend: te,
        place: "offline"
      }) : qe.push({
        friend: te,
        place: "online"
      }));
      return [...qe, ...ye, ...Ye]
    }

    function ye(ee, Pe, Ne) {
      const qe = [],
        ye = ee.flatMap((ee => "here" === ee.place ? [ee.friend.name] : []));
      for (const Ye of [...ye, ...Pe]) Me(qe, Ye) || Me(Ne, Ye) || qe.push(Ye);
      return qe
    }

    function Ye(ee, Pe) {
      return null === ee || void 0 === ee || !ee.canManage || Me(ee.whitelist, Pe) ? "none" : "whitelist" === ee.visibility ? "required" : "quiet"
    }

    function te(ee) {
      if (null === ee) return !0;
      const {
        visibility: Pe
      } = ee;
      return "public" === Pe || "unlisted" === Pe || "whitelist" === Pe && ee.canManage
    }

    function le(ee, Pe, Ne) {
      if (Ne) {
        const Ne = Pe.filter((Pe => !Me(ee.whitelist, Pe)));
        return {
          ...ee,
          whitelist: [...ee.whitelist, ...Ne]
        }
      }
      return {
        ...ee,
        whitelist: ee.whitelist.filter((ee => !Me(Pe, ee)))
      }
    }

    function se(ee, Pe) {
      const Ne = [];
      for (let Me = 0; Me < ee.length; Me += Pe) Ne.push(ee.slice(Me, Me + Pe));
      return Ne
    }
    Ne.d(Pe, {
      e: () => te,
      i: () => ye,
      l: () => qe,
      o: () => Me,
      r: () => se,
      s: () => Ye,
      u: () => le
    })
  },
  42361: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye
    });
    var Me = Ne(64),
      qe = Ne(4262);

    function ye() {
      const ee = (0, qe.j)("lobbyLeaderboardInfo");
      return (0, Me.useMemo)((() => function(ee) {
        if (null === ee) return null;
        const Pe = Object.entries(ee),
          Ne = Pe.filter((ee => {
            let [, Pe] = ee;
            return void 0 !== Pe
          }));
        if (Ne.length === Pe.length) return ee;
        const Me = Object.fromEntries(Ne),
          qe = Object.keys(ee).filter((ee => !Object.hasOwn(Me, ee)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${qe.join(", ")}`), Me
      }(ee)), [ee])
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);