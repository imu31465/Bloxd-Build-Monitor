export const id = 295;
export const ids = [295];
export const modules = {
  45867: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      LobbyManageView: () => Ip
    });
    var Lt = ht(64),
      Rt = ht(1797),
      At = ht(41138),
      bt = ht(3964),
      Ut = ht(3973),
      Gt = ht(3941),
      et = ht(40610);

    function kt() {
      const [tt, pt] = (0, Lt.useState)(new Map);
      return {
        get: pt => tt.get(pt),
        hold: (0, Lt.useCallback)(((tt, ht, Lt) => {
          pt((pt => new Map(pt).set(tt, ht))), Lt.then((() => {
            pt((pt => {
              const ht = new Map(pt);
              return ht.delete(tt), ht
            }))
          }))
        }), [])
      }
    }
    var mt = ht(1330),
      Tt = ht.n(mt),
      Ot = ht(1418),
      rt = ht(1679),
      ft = ht(1771),
      Kt = ht(4981),
      it = ht(4587),
      qt = ht(5821);
    var ot = ht(2444),
      It = ht(1762),
      Qt = ht(40616),
      Yt = ht(4855),
      Bt = ht(4989),
      Dt = ht(40888),
      Mt = ht(5494),
      Ct = ht(432);

    function jt(tt, pt, ht) {
      return pt.map((pt => {
        if ("string" === typeof pt) return pt;
        const Lt = "str" in pt ? pt.str : pt;
        return "string" === typeof Lt ? Lt : "entityName" in Lt ? Lt.entityName : "translationKey" in Lt ? tt(Lt.translationKey, (0, Ot.q)(Lt.params, ht)) : ""
      })).join("")
    }

    function lt(tt, pt, ht, Lt, Rt) {
      return Rt - Lt < 6e4 ? tt(`${ht}JustNow`) : tt(ht, {
        time: (0, Ct.ib)((0, Ot.p)(pt, ht), Lt, Rt)
      })
    }
    var Xt = ht(2353),
      st = ht(2084),
      dt = ht(1504);

    function Wt(tt) {
      let {
        status: pt
      } = tt;
      return (0, dt.jsx)("span", {
        className: Tt()("LobbyManageStatus", {
          LobbyManageStatusRefused: !pt.ok
        }),
        children: (0, dt.jsx)(Xt.c, {
          text: pt.text
        })
      })
    }

    function ut(tt) {
      let {
        names: pt,
        cap: ht,
        filterFrom: Rt,
        moreLabel: At,
        reveal: bt = null,
        renderRow: Ut
      } = tt;
      const {
        t: Gt
      } = (0, Ot.A)(), [et, kt] = (0, Lt.useState)(!1), [mt, Tt] = (0, Lt.useState)(""), ft = et || null !== bt && pt.indexOf(bt) >= ht, it = (ft || pt.length <= ht) && null !== Rt && pt.length > Rt, qt = mt.trim().toLowerCase();
      let ot = ft ? pt : pt.slice(0, ht);
      return it && "" !== qt && (ot = ot.filter((tt => tt.toLowerCase().includes(qt)))), (0, dt.jsxs)(dt.Fragment, {
        children: [it && (0, dt.jsx)(st.b, {
          className: "LobbyManageFilter",
          placeholderText: Gt("lobbyManage:findName"),
          ariaLabel: Gt("lobbyManage:findName"),
          onValueChange: tt => {
            Tt(tt)
          }
        }), ot.length > 0 && (0, dt.jsx)("div", {
          className: "PlayerRows",
          children: ot.map(((tt, pt) => Ut(tt, ot.length - pt)))
        }), !ft && pt.length > ht && (0, dt.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, dt.jsx)(Kt.b, {
            label: (0, dt.jsxs)(dt.Fragment, {
              children: [At, " ", (0, dt.jsx)(rt.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              kt(!0)
            }
          })
        })]
      })
    }

    function Pt(tt) {
      let {
        value: pt,
        placeholder: ht,
        ariaLabel: Rt,
        maxLength: At,
        wide: bt = !1,
        onSave: Ut
      } = tt;
      const Gt = (0, Lt.useRef)(null),
        [et, kt] = (0, Lt.useState)(0),
        mt = (0, Lt.useRef)(!0),
        Ot = (0, Lt.useRef)(null),
        rt = (0, Lt.useRef)({
          value: pt,
          onSave: Ut
        });
      rt.current = {
        value: pt,
        onSave: Ut
      };
      const ft = () => {
        const tt = Ot.current;
        Ot.current = null, null !== tt && tt !== rt.current.value && rt.current.onSave(tt).then((() => {
          mt.current && kt((tt => tt + 1))
        }))
      };
      return (0, Lt.useEffect)((() => {
        null === Ot.current && Gt.current && (Gt.current.value = pt)
      }), [pt, et]), (0, Lt.useEffect)((() => () => {
        mt.current = !1, ft()
      }), []), (0, dt.jsx)("div", {
        className: Tt()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: bt
        }),
        onBlur: ft,
        children: (0, dt.jsx)(st.b, {
          domRef: Gt,
          defaultValue: pt,
          placeholderText: ht,
          ariaLabel: Rt,
          maxLength: At,
          onValueChange: tt => {
            Ot.current = tt
          },
          onEnter: ft
        })
      })
    }
    const gt = ["mod", "coOwner"],
      Ft = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function nt(tt) {
      var pt, ht, At;
      let {
        name: bt,
        place: Ut,
        openedIn: Gt,
        isYou: et,
        manage: mt,
        hiddenNames: Tt,
        zIndex: ft
      } = tt;
      const {
        t: Kt,
        selectedLanguage: it
      } = (0, Ot.A)(), [qt, ot] = (0, Lt.useState)(null), {
        state: Ct
      } = mt, Xt = `player:${bt}`, st = (0, Qt.l)(Ut, null !== Ct.gamemodes), ut = mt.statusOf(Xt), Pt = mt.isPending(Xt), nt = kt(), vt = Date.now(), Zt = tt => {
        var pt, ht;
        return null !== (pt = null === (ht = (tt => Ct.roles.find((pt => pt.role === tt)))(tt)) || void 0 === ht ? void 0 : ht.label) && void 0 !== pt ? pt : tt
      }, yt = tt => {
        const pt = Ft[tt];
        return void 0 === pt ? void 0 : Kt(pt)
      }, Nt = "here" === Ut.section || "away" === Ut.section ? Ut.player : null, wt = null !== (pt = nt.get("role")) && void 0 !== pt ? pt : null === Nt || void 0 === Nt ? void 0 : Nt.role, xt = "here" === Ut.section ? Ut.player.id : null, {
        playerSocialPreview: Ht,
        isFriend: Vt
      } = null === xt ? {
        playerSocialPreview: (0, Dt.f)(bt, null),
        isFriend: !1
      } : (0, Bt.h)(xt, bt), ct = function() {
        mt.send(...arguments)
      }, zt = (tt, pt) => {
        nt.hold("role", tt, mt.send({
          type: "setRole",
          name: bt,
          role: tt
        }, Xt, pt))
      };
      let Et = null;
      if ("ban" === (null === qt || void 0 === qt ? void 0 : qt.kind)) Et = Kt("lobbyManageEntry:banConfirm", {
        playerName: bt
      });
      else if ("role" === (null === qt || void 0 === qt ? void 0 : qt.kind)) {
        var St;
        Et = `${Kt("lobbyManage:roleConfirm",{playerName:bt,role:Zt(qt.role)})} ${null!==(St=yt(qt.role))&&void 0!==St?St:""}`
      } else if (ut) Et = (0, dt.jsx)(Wt, {
        status: ut
      });
      else if (et) Et = Kt("lobbyManage:you");
      else if ("here" === Ut.section) "none" === Ut.player.role && vt - Ut.player.at < 6e5 && (Et = lt(Kt, it.code, "lobbyManage:joinedAgo", Ut.player.at, vt));
      else if ("away" === Ut.section) {
        if (Ut.player.at > 0) {
          const tt = "kicked" === Ut.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          Et = lt(Kt, it.code, tt, Ut.player.at, vt)
        }
      } else "banned" === Ut.section ? null !== Ut.bannedAt && (Et = lt(Kt, it.code, "lobbyManage:bannedAgo", Ut.bannedAt, vt)) : "banned" === Gt && (Et = Kt("lobbyManageEntry:unbanned"));
      return (0, dt.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": bt,
        children: (0, dt.jsxs)(Yt.g, {
          playerSocialPreview: Ht,
          isFriend: Vt,
          status: Et,
          opensProfileCard: !et && (0, Bt.k)(!0, bt, Tt),
          zIndex: ft,
          children: [null !== qt && (0, dt.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === qt.kind && (0, dt.jsxs)(It.J, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                ot(null), ct({
                  type: "ban",
                  name: bt
                }, Xt)
              },
              children: [(0, dt.jsx)(rt.e, {
                name: "gavel"
              }), (0, dt.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Kt("lobbyManageEntry:ban")
              })]
            }), "role" === qt.kind && (0, dt.jsx)(It.e, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: qt.role
              },
              onClick: () => {
                ot(null), zt(qt.role)
              },
              children: Kt("lobbyManage:makeRole", {
                role: Zt(qt.role)
              })
            }), (0, dt.jsx)(It.h, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                ot(null)
              },
              children: Kt("general:cancel")
            })]
          }), null === qt && (0, dt.jsxs)(dt.Fragment, {
            children: [(0, dt.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [st.gamemode && null !== Nt && (0, dt.jsx)(Mt.c, {
                options: (null !== (ht = Ct.gamemodes) && void 0 !== ht ? ht : []).map((tt => ({
                  value: tt.value,
                  label: jt(Kt, tt.label, Tt)
                }))),
                value: null !== (At = nt.get("gamemode")) && void 0 !== At ? At : Nt.gamemode,
                disabled: Pt,
                revealOnOpen: !0,
                onChange: tt => {
                  (0, Rt.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: tt.value
                  }), nt.hold("gamemode", tt.value, mt.send({
                    type: "setGamemode",
                    name: bt,
                    gamemode: tt.value
                  }, Xt))
                }
              }), st.roles.length > 0 && null !== Nt && (0, dt.jsx)(Mt.c, {
                options: [...Ct.roles].reverse().filter((tt => st.roles.includes(tt.role))).map((tt => ({
                  value: tt.role,
                  label: tt.label
                }))),
                value: "none" === wt ? void 0 : wt,
                placeholder: Kt("lobbyManageEntry:giveRole"),
                disabled: Pt,
                revealOnOpen: !0,
                onChange: tt => {
                  var pt;
                  (pt = tt.value) !== (null === Nt || void 0 === Nt ? void 0 : Nt.role) && (gt.includes(pt) ? ot({
                    kind: "role",
                    role: pt
                  }) : ((0, Rt.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: pt
                  }), zt(pt, yt(pt))))
                }
              }), null !== st.fixedRole && (0, dt.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Zt(st.fixedRole)
              })]
            }), (0, dt.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [st.kick && (0, dt.jsxs)(It.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Kt("lobbyManageEntry:kick")} ${bt}`,
                disabled: Pt,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  ct({
                    type: "kick",
                    name: bt
                  }, Xt)
                },
                children: [(0, dt.jsx)(rt.e, {
                  name: "person-falling-burst"
                }), (0, dt.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Kt("lobbyManageEntry:kick")
                })]
              }), st.ban && (0, dt.jsxs)(It.N, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Kt("lobbyManageEntry:ban")} ${bt}`,
                disabled: Pt,
                padDestructive: !0,
                onClick: () => {
                  ot({
                    kind: "ban"
                  })
                },
                children: [(0, dt.jsx)(rt.e, {
                  name: "gavel"
                }), (0, dt.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Kt("lobbyManageEntry:ban")
                })]
              }), st.unban && (0, dt.jsxs)(It.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Kt("lobbyManageEntry:unban")} ${bt}`,
                disabled: Pt,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  ct({
                    type: "unban",
                    name: bt
                  }, Xt)
                },
                children: [(0, dt.jsx)(rt.e, {
                  name: "user-unlock"
                }), (0, dt.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Kt("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function vt(tt) {
      var pt, ht, Rt, At;
      let {
        manage: bt,
        focusRequest: Ut,
        onFocused: Gt
      } = tt;
      const {
        t: et
      } = (0, Ot.A)(), kt = (0, ot.i)("players"), mt = (0, ot.i)("hiddenPlayerNames"), Tt = (0, Lt.useRef)(null), {
        state: ft
      } = bt, it = null === kt.localId ? null : null !== (pt = null === (ht = kt.byId[kt.localId]) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : null, [qt] = (0, Lt.useState)((() => (0, Qt.x)(ft, it))), Yt = (0, Qt.r)(qt, ft, it), [Bt, Dt] = (0, Lt.useState)(!1), Mt = (0, Qt.h)(ft, it), Ct = bt.statusOf("kickAll");
      (0, Lt.useEffect)((() => {
        var tt, pt;
        if (null === Ut) return;
        const ht = null === (tt = Tt.current) || void 0 === tt ? void 0 : tt.querySelector(`[data-lobby-manage-row="${CSS.escape(Ut.name)}"]`);
        null === ht || void 0 === ht || ht.scrollIntoView({
          block: "center"
        }), null === ht || void 0 === ht || null === (pt = ht.querySelector(".ProfilePreview")) || void 0 === pt || pt.focus({
          preventScroll: !0
        }), Gt(Ut.seq)
      }), [null === Ut || void 0 === Ut ? void 0 : Ut.seq]);
      const jt = tt => (pt, ht) => (0, dt.jsx)(nt, {
        name: pt,
        place: (0, Qt.d)(ft, pt),
        openedIn: tt,
        isYou: pt === it,
        manage: bt,
        hiddenNames: mt,
        zIndex: ht
      }, pt);
      return (0, dt.jsxs)("div", {
        ref: Tt,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Yt.here.length > 0 && (0, dt.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, dt.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, dt.jsx)(Kt.b, {
              label: et("lobbyManage:here"),
              meta: ft.here.length
            }), Mt >= Qt.u && !Bt && (0, dt.jsxs)(It.N, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: bt.isPending("kickAll"),
              onClick: () => {
                Dt(!0)
              },
              children: [(0, dt.jsx)(rt.e, {
                name: "person-falling-burst"
              }), " ", et("lobbyManage:kickAll")]
            })]
          }), Bt && Mt >= Qt.u && (0, dt.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, dt.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: et("lobbyManage:kickAllConfirm", {
                count: Mt
              })
            }), (0, dt.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, dt.jsx)(It.J, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Dt(!1), bt.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: et("lobbyManage:kickAll")
              }), (0, dt.jsx)(It.h, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Dt(!1)
                },
                children: et("general:cancel")
              })]
            })]
          }), Ct && (0, dt.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, dt.jsx)(Wt, {
              status: Ct
            })
          }), (0, dt.jsx)(ut, {
            names: Yt.here,
            cap: Yt.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: jt("here")
          })]
        }), Yt.away.length > 0 && (0, dt.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, dt.jsx)(Kt.b, {
            label: et("lobbyManage:notHere"),
            meta: Yt.away.length
          }), (0, dt.jsx)(ut, {
            names: Yt.away,
            cap: 5,
            filterFrom: null,
            moreLabel: et("lobbyManage:allCount", {
              count: Yt.away.length
            }),
            reveal: null !== (Rt = null === Ut || void 0 === Ut ? void 0 : Ut.name) && void 0 !== Rt ? Rt : null,
            renderRow: jt("away")
          })]
        }), Yt.banned.length > 0 && (0, dt.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, dt.jsx)(Kt.b, {
            label: et("lobbyManage:banned"),
            meta: Yt.banned.length
          }), (0, dt.jsx)(ut, {
            names: Yt.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: et("lobbyManage:allCount", {
              count: Yt.banned.length
            }),
            reveal: null !== (At = null === Ut || void 0 === Ut ? void 0 : Ut.name) && void 0 !== At ? At : null,
            renderRow: jt("banned")
          })]
        })]
      })
    }
    var Zt = ht(6550),
      yt = ht(1994),
      Nt = ht(40865),
      wt = ht(40881),
      xt = ht(40872),
      Ht = ht(40870),
      Vt = ht(2734),
      ct = ht(40892),
      zt = ht(40896);

    function Et(tt) {
      const pt = new Set;
      for (const ht of tt) pt.add(ht.toLowerCase());
      return pt
    }

    function St(tt) {
      var pt, ht;
      let {
        state: Rt,
        lobbyName: At,
        listed: bt,
        isListed: Ut,
        ZY: Gt,
        rC: et,
        statusOf: kt
      } = tt;
      const {
        t: mt,
        selectedLanguage: Tt
      } = (0, Ot.A)(), rt = (0, yt.k)(), ft = (0, ot.i)("players"), it = null === ft.localId ? null : null !== (pt = null === (ht = ft.byId[ft.localId]) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : null, qt = (0, Lt.useMemo)((() => (0, Ht.f)(rt.friends, At, Rt.here.map((tt => tt.name)))), [rt.friends, At, Rt.here]), It = new Map(qt.map((tt => [tt.friend.name.toLowerCase(), tt]))), Qt = function(tt) {
        let {
          refused: pt,
          listed: ht,
          here: Lt,
          friends: Rt,
          excluded: At
        } = tt;
        const bt = Et(At),
          Ut = tt => tt.filter((tt => {
            const pt = tt.toLowerCase();
            return !bt.has(pt) && (bt.add(pt), !0)
          }));
        return {
          added: [],
          refused: Ut(pt),
          listed: Ut(ht),
          suggested: Ut([...Lt, ...Rt])
        }
      }({
        refused: Rt.refused.map((tt => tt.name)),
        listed: bt,
        here: Rt.here.map((tt => tt.name)),
        friends: qt.flatMap((tt => "here" === tt.place ? [] : [tt.friend.name])),
        excluded: [...null === it ? [] : [it], ...[...Rt.here, ...Rt.away].flatMap((tt => "none" === tt.role || (0, Ht.j)(bt, tt.name) ? [] : [tt.name]))]
      }), [Yt] = (0, Lt.useState)(Qt), [Mt, Ct] = (0, Lt.useState)([]), jt = function(tt, pt, ht) {
        const Lt = Et(ht),
          Rt = Et([...ht, ...tt.refused, ...tt.listed, ...tt.suggested]),
          At = ht => [...tt[ht].filter((tt => !Lt.has(tt.toLowerCase()))), ...pt[ht].filter((tt => {
            const pt = tt.toLowerCase();
            return !Rt.has(pt) && (Rt.add(pt), !0)
          }))];
        return {
          added: [...ht],
          refused: At("refused"),
          listed: At("listed"),
          suggested: At("suggested")
        }
      }(Yt, Qt, Mt), Xt = (tt, pt) => {
        var ht, Lt;
        const At = tt.toLowerCase(),
          bt = It.get(At),
          et = Rt.here.find((tt => tt.name.toLowerCase() === At)),
          Ot = Rt.refused.find((tt => tt.name.toLowerCase() === At)),
          rt = null !== (ht = null === kt || void 0 === kt ? void 0 : kt(tt)) && void 0 !== ht ? ht : null;
        let ft = null;
        rt ? ft = (0, dt.jsx)(Wt, {
          status: rt
        }) : Ot ? ft = lt(mt, Tt.code, "lobbyManage:triedToJoinAgo", Ot.at, Date.now()) : bt && et ? ft = mt("lobbyManage:friendHere") : bt ? ft = "online" === bt.place ? mt("lobbyManage:friendOnline") : mt("lobbyManage:friend") : et && (ft = mt("lobbyManage:hereStatus"));
        let Kt = null !== (Lt = null === bt || void 0 === bt ? void 0 : bt.friend) && void 0 !== Lt ? Lt : (0, Dt.f)(tt, null);
        return !bt && null !== et && void 0 !== et && et.id && (Kt = (0, Bt.h)(et.id, et.name).playerSocialPreview), (0, dt.jsx)(ct.d, {
          playerSocialPreview: Kt,
          isFriend: void 0 !== bt,
          hideFriendBadge: !0,
          status: ft,
          zIndex: pt,
          Pm: {
            on: Ut(tt),
            onChange: pt => {
              Gt(tt, pt)
            }
          }
        }, At)
      }, st = [...jt.added, ...jt.refused];
      return (0, dt.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, dt.jsx)(Kt.b, {
          label: mt("worldSocial:whitelist"),
          meta: bt.length
        }), (0, dt.jsx)(zt.b, {
          label: mt("lobbyManage:add"),
          icon: "user-check",
          placeholder: mt("socialBar:enterPlayerName"),
          onSubmit: async tt => {
            const pt = await et(tt);
            return pt.ok && Ct((pt => [tt, ...pt])), pt
          }
        }), st.length > 0 && (0, dt.jsx)("div", {
          className: "PlayerRows",
          children: st.map(((tt, pt) => Xt(tt, st.length - pt)))
        }), (0, dt.jsx)(ut, {
          names: jt.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: mt("lobbyManage:allOnWhitelist", {
            count: jt.listed.length
          }),
          renderRow: Xt
        }), (0, dt.jsx)(ut, {
          names: jt.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: mt("lobbyManage:allCount", {
            count: jt.suggested.length
          }),
          renderRow: Xt
        })]
      })
    }

    function Jt(tt) {
      let {
        manage: pt,
        listing: ht
      } = tt;
      const {
        t: Lt
      } = (0, Ot.A)(), At = (tt, ht) => ((0, Rt.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: tt
      }), pt.send({
        type: "setListing",
        field: tt,
        value: ht
      }, `listing:${tt}`)), bt = tt => {
        const ht = pt.statusOf(`listing:${tt}`);
        return ht && !ht.ok && (0, dt.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, dt.jsx)(Wt, {
            status: ht
          })
        })
      };
      return (0, dt.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, dt.jsx)(Kt.b, {
          label: Lt("lobbyManage:inWorldsList")
        }), (0, dt.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, dt.jsx)("div", {
            className: "SliderText",
            children: Lt("lobbyManage:description")
          }), (0, dt.jsx)(Pt, {
            value: ht.description,
            ariaLabel: Lt("lobbyManage:description"),
            wide: !0,
            onSave: tt => At("description", tt)
          })]
        }), bt("description"), (0, dt.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, dt.jsx)("div", {
            className: "SliderText",
            children: Lt("lobbyManage:emojis")
          }), (0, dt.jsx)(Pt, {
            value: ht.emojis,
            ariaLabel: Lt("lobbyManage:emojis"),
            onSave: tt => At("emojis", tt)
          })]
        }), bt("emojis"), (0, dt.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, dt.jsx)("div", {
            className: "SliderText",
            children: Lt("lobbyManage:colour")
          }), (0, dt.jsx)(tp, {
            value: ht.colour,
            ariaLabel: Lt("lobbyManage:colour"),
            onSave: tt => {
              At("colour", tt)
            }
          })]
        }), bt("colour")]
      })
    }

    function tp(tt) {
      let {
        value: pt,
        ariaLabel: ht,
        onSave: Rt
      } = tt;
      const At = (0, Lt.useRef)(null),
        bt = (0, Lt.useRef)({
          value: pt,
          onSave: Rt
        });
      bt.current = {
        value: pt,
        onSave: Rt
      };
      const Ut = (0, Lt.useRef)(null),
        Gt = (0, Lt.useRef)(!1),
        et = tt => {
          Gt.current && tt.value !== bt.current.value && tt.value !== Ut.current && (Ut.current = tt.value, bt.current.onSave(tt.value))
        };
      return (0, Lt.useEffect)((() => {
        At.current && document.activeElement !== At.current && (At.current.value = pt)
      }), [pt]), (0, Lt.useEffect)((() => {
        const tt = At.current,
          pt = () => {
            et(tt)
          };
        return tt.addEventListener("change", pt), () => {
          tt.removeEventListener("change", pt), et(tt)
        }
      }), []), (0, dt.jsx)("input", {
        ref: At,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: pt,
        "aria-label": ht,
        onInput: () => {
          Gt.current = !0
        },
        onBlur: tt => {
          et(tt.currentTarget)
        }
      })
    }

    function pp(tt) {
      let {
        manage: pt
      } = tt;
      const {
        lobbyName: ht,
        shownLobbyName: Lt
      } = (0, ot.i)("connectedGame");
      return pt.state.you.canSetVisibility && null !== ht ? (0, dt.jsx)(Lp, {
        manage: pt,
        lobbyName: ht,
        worldCode: null !== Lt && void 0 !== Lt ? Lt : ht
      }, ht) : (0, dt.jsx)(Rp, {
        manage: pt,
        lobbyName: null !== ht && void 0 !== ht ? ht : ""
      })
    }

    function hp(tt) {
      return tt.map((tt => tt.toLowerCase())).sort().join(",")
    }

    function Lp(tt) {
      var pt;
      let {
        manage: ht,
        lobbyName: At,
        worldCode: bt
      } = tt;
      const {
        t: Ut
      } = (0, Ot.A)(), {
        settings: Gt,
        loading: et,
        change: kt,
        retry: mt,
        refresh: Tt
      } = (0, Nt.f)(At), rt = (0, yt.k)(), {
        state: it
      } = ht, qt = (0, Lt.useRef)(Gt);
      qt.current = Gt;
      const ot = hp(null !== (pt = it.whitelist) && void 0 !== pt ? pt : []),
        Qt = null !== it.whitelist;
      (0, Lt.useEffect)((() => {
        const tt = qt.current;
        null !== tt && (tt.visibility !== it.visibility || Qt && hp(tt.whitelist) !== ot) && Tt()
      }), [it.visibility, ot, Qt, Tt]);
      const Yt = async (tt, pt) => {
        let ht = null;
        return await kt(tt, pt, {
          quiet: !0,
          onAnswer: tt => {
            ht = tt
          }
        }), ht
      }, Bt = (tt, pt) => {
        null !== pt && "error" in pt && ht.showStatus(tt, {
          ok: !1,
          text: [Ut(pt.error)]
        })
      }, Dt = async tt => {
        if (null === Gt || tt === Gt.visibility) return;
        (0, Rt.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: tt
        });
        const pt = "whitelist" === tt ? (0, Ht.e)((0, Ht.f)(rt.friends, At, it.here.map((tt => tt.name))), Vt.d.getRecentlyInvited(At), Gt.whitelist) : [],
          ht = await Yt({
            setVisibility: tt
          }, (pt => ({
            ...pt,
            visibility: tt
          })));
        Bt("mode", ht), null === ht || "error" in ht || await (async tt => {
          for (const pt of (0, Ht.l)(tt, Zt.B))
            if (!await kt({
                whitelistAdd: pt
              }, (tt => (0, Ht.o)(tt, pt, !0)))) return !1;
          return !0
        })(pt)
      }, Mt = (0, Lt.useMemo)((() => {
        var tt;
        if (null === Gt) return [];
        const pt = null !== (tt = it.whitelist) && void 0 !== tt ? tt : [];
        return [...pt.filter((tt => (0, Ht.j)(Gt.whitelist, tt))), ...Gt.whitelist.filter((tt => !(0, Ht.j)(pt, tt)))]
      }), [Gt, it.whitelist]), Ct = ht.statusOf("mode");
      return (0, dt.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, dt.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, dt.jsx)(Kt.b, {
            label: Ut("worldSocial:whoCanJoin")
          }), null === Gt && et && (0, dt.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, dt.jsx)(ft.b, {})
          }), null === Gt && !et && (0, dt.jsx)(It.h, {
            className: "SmallTextLight",
            onClick: mt,
            children: Ut("worldSocial:loadFailed")
          }), null !== Gt && (0, dt.jsx)(wt.e, {
            visibility: Gt.visibility,
            onPick: tt => {
              Dt(tt)
            }
          }), Ct && (0, dt.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, dt.jsx)(Wt, {
              status: Ct
            })
          }), null !== Gt && "private" !== Gt.visibility && (0, dt.jsx)(xt.c, {
            worldCode: bt,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === Gt || void 0 === Gt ? void 0 : Gt.visibility) && (0, dt.jsx)(St, {
          state: it,
          lobbyName: At,
          listed: Mt,
          isListed: tt => (0, Ht.j)(Gt.whitelist, tt),
          ZY: (tt, pt) => {
            (0, Rt.reportAnalyticsClick)(pt ? {
              id: "lobby_manage.whitelist_add",
              value: "Pm"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Yt(pt ? {
              whitelistAdd: [tt]
            } : {
              whitelistRemove: tt
            }, (ht => (0, Ht.o)(ht, [tt], pt))).then((pt => {
              Bt(`whitelist:${tt.toLowerCase()}`, pt)
            }))
          },
          rC: async tt => {
            (0, Rt.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const pt = await Yt({
              whitelistAdd: [tt]
            }, (pt => (0, Ht.o)(pt, [tt], !0)));
            return null === pt ? {
              ok: !1,
              error: Ut("worldSocial:changeFailed")
            } : "error" in pt ? {
              ok: !1,
              error: Ut(pt.error)
            } : (0, Ht.j)(pt.notFound, tt) ? {
              ok: !1,
              error: Ut("lobbyManage:noPlayerCalled", {
                playerName: tt
              })
            } : {
              ok: !0
            }
          },
          statusOf: tt => ht.statusOf(`whitelist:${tt.toLowerCase()}`)
        }), "public" === (null === Gt || void 0 === Gt ? void 0 : Gt.visibility) && null !== it.listing && (0, dt.jsx)(Jt, {
          manage: ht,
          listing: it.listing
        })]
      })
    }

    function Rp(tt) {
      var pt;
      let {
        manage: ht,
        lobbyName: Lt
      } = tt;
      const {
        t: At
      } = (0, Ot.A)(), {
        state: bt
      } = ht, Ut = kt(), Gt = null !== (pt = bt.whitelist) && void 0 !== pt ? pt : [];
      return (0, dt.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, dt.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, dt.jsx)(Kt.b, {
            label: At("worldSocial:whoCanJoin")
          }), (0, dt.jsx)("div", {
            className: "LobbyManageModeText",
            children: At(`worldSocial:${bt.visibility}`)
          })]
        }), "whitelist" === bt.visibility && bt.you.canEditWhitelist && (0, dt.jsx)(St, {
          state: bt,
          lobbyName: Lt,
          listed: Gt,
          isListed: tt => {
            var pt;
            return null !== (pt = Ut.get(tt.toLowerCase())) && void 0 !== pt ? pt : (0, Ht.j)(Gt, tt)
          },
          ZY: (tt, pt) => {
            (0, Rt.reportAnalyticsClick)(pt ? {
              id: "lobby_manage.whitelist_add",
              value: "Pm"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const Lt = tt.toLowerCase();
            Ut.hold(Lt, pt, ht.send(pt ? {
              type: "whitelistAdd",
              names: [tt]
            } : {
              type: "whitelistRemove",
              name: tt
            }, `whitelist:${Lt}`))
          },
          rC: async tt => {
            (0, Rt.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const pt = await ht.send({
              type: "whitelistAdd",
              names: [tt]
            }, "whitelist-field");
            return pt.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, dt.jsx)(Xt.c, {
                text: pt.message
              })
            }
          },
          statusOf: tt => ht.statusOf(`whitelist:${tt.toLowerCase()}`)
        }), "public" === bt.visibility && null !== bt.listing && (0, dt.jsx)(Jt, {
          manage: ht,
          listing: bt.listing
        })]
      })
    }
    var Ap = ht(7327),
      bp = ht(1646);
    const Up = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const Gp = (0, Lt.memo)((function(tt) {
      var pt;
      let {
        rule: ht,
        value: Lt,
        status: Rt,
        pending: At,
        hiddenNames: bt,
        Wy: Ut,
        onAction: Gt
      } = tt;
      const {
        t: et
      } = (0, Ot.A)(), kt = tt => Ut(ht, tt), mt = (tt, pt) => {
        Gt(ht, tt, pt)
      }, Tt = jt(et, ht.label, bt), rt = ht.info ? jt(et, ht.info, bt) : void 0, ft = ht.placeholder ? jt(et, ht.placeholder, bt) : void 0, Kt = (null !== (pt = ht.options) && void 0 !== pt ? pt : []).map((tt => ({
        value: tt.value,
        label: jt(et, tt.label, bt)
      }))), it = Math.max(0, ...Kt.map((tt => function(tt) {
        let pt = 0;
        for (const ht of tt) pt += Up.test(ht) ? 2 : 1;
        return pt
      }(tt.label)))), qt = Rt && (0, dt.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, dt.jsx)(Wt, {
          status: Rt
        })
      }), ot = (0, dt.jsxs)("div", {
        className: "SliderText",
        children: [Tt, void 0 !== rt && (0, dt.jsx)(bp.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: rt
        })]
      });
      return "toggle" === ht.kind ? (0, dt.jsxs)(dt.Fragment, {
        children: [(0, dt.jsx)(Ap.c, {
          label: Tt,
          checked: !0 === Lt,
          circleInfoText: rt,
          disabled: At,
          onClick: kt
        }), qt]
      }) : "choice" === ht.kind && Kt.length <= 3 ? (0, dt.jsxs)(dt.Fragment, {
        children: [(0, dt.jsx)(Ap.g, {
          label: Tt,
          options: Kt,
          value: String(Lt),
          circleInfoText: rt,
          onChange: kt
        }), qt]
      }) : (0, dt.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [ot, "choice" === ht.kind && (0, dt.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": it
          },
          children: (0, dt.jsx)(Mt.c, {
            options: Kt,
            value: String(Lt),
            disabled: At,
            revealOnOpen: !0,
            onChange: tt => {
              kt(tt.value)
            }
          })
        }), ("number" === ht.kind || "text" === ht.kind) && (0, dt.jsx)(Pt, {
          value: null === Lt ? "" : String(Lt),
          placeholder: ft,
          ariaLabel: Tt,
          onSave: tt => {
            const pt = tt.trim(),
              Lt = Number(pt);
            return kt("number" === ht.kind && "" !== pt && Number.isFinite(Lt) ? Lt : pt)
          }
        }), "action" === ht.kind && (0, dt.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Kt.length > 3 && (0, dt.jsx)(Mt.c, {
            options: Kt,
            value: {
              value: "",
              label: null !== ft && void 0 !== ft ? ft : Tt
            },
            disabled: At,
            revealOnOpen: !0,
            onChange: tt => {
              mt(tt.value)
            }
          }), Kt.length > 0 && Kt.length <= 3 && Kt.map((tt => (0, dt.jsx)(It.h, {
            className: "SmallTextLight",
            disabled: At,
            onClick: () => {
              mt(tt.value)
            },
            children: tt.label
          }, tt.value))), 0 === Kt.length && (0, dt.jsx)(It.h, {
            className: "SmallTextLight",
            disabled: At,
            onClick: () => {
              mt()
            },
            children: null !== ft && void 0 !== ft ? ft : Tt
          })]
        }), "names" === ht.kind && (0, dt.jsx)(ep, {
          names: Array.isArray(Lt) ? Lt : [],
          pending: At,
          onAction: mt
        }), qt]
      })
    }));

    function ep(tt) {
      let {
        names: pt,
        pending: ht,
        onAction: Rt
      } = tt;
      const {
        t: At
      } = (0, Ot.A)(), bt = (0, Lt.useRef)(null), [Ut, Gt] = (0, Lt.useState)(""), et = () => {
        const tt = Ut.trim();
        "" !== tt && (Rt(tt, "add"), bt.current && (bt.current.value = ""), Gt(""))
      };
      return (0, dt.jsxs)("div", {
        className: "LobbyManageNames",
        children: [pt.map((tt => (0, dt.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, dt.jsx)("span", {
            className: "LobbyManageNameText",
            children: tt
          }), (0, dt.jsx)(It.h, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: At("lobbyManage:removeName", {
              name: tt
            }),
            disabled: ht,
            onClick: () => {
              Rt(tt, "remove")
            },
            children: (0, dt.jsx)(rt.e, {
              name: "xmark"
            })
          })]
        }, tt))), (0, dt.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, dt.jsx)(st.b, {
            domRef: bt,
            placeholderText: At("lobbyManage:namePlaceholder"),
            ariaLabel: At("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: tt => {
              Gt(tt)
            },
            onEnter: et
          }), (0, dt.jsx)(It.h, {
            className: "SmallTextLight",
            disabled: ht || "" === Ut.trim(),
            onClick: et,
            children: At("lobbyManage:addHere")
          })]
        })]
      })
    }
    const kp = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function mp(tt, pt) {
      return kp.map((ht => {
        let {
          group: Lt,
          title: Rt
        } = ht;
        const At = tt.filter((tt => tt.group === Lt && void 0 === tt.parent)).map((ht => {
          const Lt = !0 === pt(ht) ? tt.filter((tt => tt.parent === ht.key)) : [];
          return {
            rule: ht,
            children: Lt
          }
        }));
        return {
          group: Lt,
          title: Rt,
          items: At
        }
      }))
    }

    function Tp(tt) {
      return tt.flatMap((tt => {
        let {
          items: pt
        } = tt;
        return pt.flatMap((tt => {
          let {
            rule: pt,
            children: ht
          } = tt;
          return [pt, ...ht]
        }))
      }))
    }

    function Op(tt) {
      let {
        manage: pt,
        rowsShown: ht
      } = tt;
      const {
        t: At
      } = (0, Ot.A)(), bt = (0, ot.i)("hiddenPlayerNames"), {
        rules: Ut
      } = pt.state, Gt = kt(), et = tt => {
        const pt = Gt.get(tt.key);
        return void 0 === pt ? tt.value : pt
      }, mt = mp(Ut, et), [Tt] = (0, Lt.useState)((() => Tp(mt).map((tt => tt.key)))), rt = ht === 1 / 0 ? null : new Set(Tt.slice(0, ht)), ft = tt => null === rt || rt.has(tt.key), {
        hold: it
      } = Gt, qt = (0, Lt.useCallback)(((tt, ht) => {
        (0, Rt.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: tt.key
        });
        const Lt = pt.send({
          type: "setRule",
          key: tt.key,
          value: ht
        }, `rule:${tt.key}`);
        return it(tt.key, ht, Lt), Lt
      }), [pt, it]), It = (0, Lt.useCallback)(((tt, ht, Lt) => {
        (0, Rt.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: tt.key
        }), pt.send({
          type: "ruleAction",
          key: tt.key,
          ...void 0 === ht ? {} : {
            arg: ht
          },
          ...void 0 === Lt ? {} : {
            op: Lt
          }
        }, `rule:${tt.key}`, void 0 === Lt ? At("lobbyManage:setJustNow") : void 0)
      }), [pt, At]), Qt = tt => {
        const ht = `rule:${tt.key}`;
        return (0, dt.jsx)(Gp, {
          rule: tt,
          value: et(tt),
          status: pt.statusOf(ht),
          pending: pt.isPending(ht),
          hiddenNames: bt,
          Wy: qt,
          onAction: It
        }, tt.key)
      };
      return (0, dt.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: mt.map((tt => {
          let {
            group: pt,
            title: ht,
            items: Rt
          } = tt;
          const bt = Rt.filter((tt => {
            let {
              rule: pt
            } = tt;
            return ft(pt)
          }));
          return 0 === bt.length ? null : (0, dt.jsxs)(Lt.Fragment, {
            children: [(0, dt.jsx)(Kt.b, {
              label: At(ht)
            }), bt.map((tt => {
              let {
                rule: pt,
                children: ht
              } = tt;
              return 0 === ht.length ? Qt(pt) : (0, dt.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Qt(pt), ht.filter(ft).map(Qt)]
              }, pt.key)
            }))]
          }, pt)
        }))
      })
    }
    const rp = {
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
      fp = 5,
      Kp = (0, Lt.memo)((function(tt) {
        let {
          page: pt,
          manage: ht,
          leaderboard: Rt,
          focusRequest: At,
          onFocused: bt,
          ruleRowsShown: Ut
        } = tt;
        return "leaderboard" === pt ? (0, dt.jsx)(Lt.Suspense, {
          fallback: (0, dt.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, dt.jsx)(ft.b, {})
          }),
          children: Rt
        }) : "joining" === pt ? (0, dt.jsx)(pp, {
          manage: ht
        }) : "rules" === pt ? (0, dt.jsx)(Op, {
          manage: ht,
          rowsShown: Ut
        }) : (0, dt.jsx)(vt, {
          manage: ht,
          focusRequest: At,
          onFocused: bt
        })
      }));

    function ip(tt) {
      let {
        page: pt
      } = tt;
      const {
        t: ht
      } = (0, Ot.A)(), Lt = rp[pt];
      return (0, dt.jsxs)(dt.Fragment, {
        children: [(0, dt.jsx)(rt.e, {
          name: Lt.icon
        }), " ", (0, dt.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: ht(Lt.title)
        })]
      })
    }

    function qp(tt) {
      var pt;
      const {
        t: ht
      } = (0, Ot.A)(), {
        pages: At,
        landing: bt
      } = tt, Gt = (0, Lt.useRef)(null), et = (0, Lt.useRef)(null), kt = (0, Lt.useRef)(null), mt = (0, Lt.useRef)(new Map), [rt, ft] = (0, Lt.useState)(null), ot = (0, Lt.useRef)(rt), It = (0, Lt.useRef)(0), [Qt, Yt] = (0, Lt.useState)(At[0]), Bt = null !== rt && void 0 !== rt ? rt : At.includes(Qt) ? Qt : At[0], [Dt] = (0, Lt.useState)(null !== (pt = null === bt || void 0 === bt ? void 0 : bt.page) && void 0 !== pt ? pt : null), Mt = null !== Dt && At.includes(Dt) ? [Dt, ...At.filter((tt => tt !== Dt))] : At, [Ct] = (0, Lt.useState)((() => {
        const pt = Tp(mp(tt.manage.state.rules, (tt => tt.value)));
        return Math.max(1, Math.ceil(pt.length / fp))
      })), jt = Mt.flatMap((tt => "rules" === tt ? Array(Ct).fill(tt) : [tt])), lt = function(tt, pt) {
        const [ht, Rt] = (0, Lt.useState)(tt), At = ht >= pt;
        return At && ht !== 1 / 0 && Rt(1 / 0), (0, Lt.useLayoutEffect)((() => {
          if (At) return;
          let tt = !0;
          return (0, qt.g)().then((() => {
            tt && Rt((tt => tt + 1))
          })), () => {
            tt = !1
          }
        }), [ht, At]), At ? 1 / 0 : ht
      }(1, jt.length), Xt = jt.slice(0, lt), st = new Set(Xt), Wt = lt < jt.length, ut = Wt ? Xt.filter((tt => "rules" === tt)).length * fp : 1 / 0, Pt = (0, Lt.useRef)(tt.focusRequest);
      Pt.current = tt.focusRequest;
      const gt = tt => {
          ot.current = tt, ft(tt)
        },
        Ft = () => {
          var tt, pt;
          Gt.current.style.scrollPaddingTop = `${null!==(tt=null===(pt=kt.current)||void 0===pt?void 0:pt.offsetHeight)&&void 0!==tt?tt:0}px`
        },
        nt = tt => {
          const pt = Gt.current,
            ht = mt.current.get(tt);
          if (void 0 === ht) return;
          const Lt = document.activeElement,
            Rt = Pt.current,
            At = null === Rt ? null : ht.querySelector(`[data-lobby-manage-row="${CSS.escape(Rt.name)}"]`);
          Ft(), Lt instanceof HTMLElement && null !== At && void 0 !== At && At.contains(Lt) ? Lt.scrollIntoView({
            block: "center"
          }) : null === ht.previousElementSibling ? pt.scrollTop = 0 : ht.scrollIntoView({
            block: "start"
          }), It.current = pt.scrollTop
        },
        vt = tt => {
          (0, Rt.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: tt
          }), gt(tt), nt(tt)
        },
        Zt = () => {
          var tt, pt;
          const ht = Gt.current,
            Lt = ht.getBoundingClientRect().top + (null !== (tt = null === (pt = kt.current) || void 0 === pt ? void 0 : pt.offsetHeight) && void 0 !== tt ? tt : 0),
            Rt = At.map((tt => {
              var pt, ht;
              return (null !== (pt = null === (ht = mt.current.get(tt)) || void 0 === ht ? void 0 : ht.getBoundingClientRect().top) && void 0 !== pt ? pt : 1 / 0) - Lt
            })),
            bt = !Wt && ht.scrollTop + ht.clientHeight >= ht.scrollHeight - 1;
          Yt(At[(0, Ut.h)(Rt, bt)])
        },
        yt = () => {
          null !== ot.current && (gt(null), Zt())
        };
      (0, Lt.useLayoutEffect)((() => {
        null !== bt && At.includes(bt.page) && vt(bt.page)
      }), [null === bt || void 0 === bt ? void 0 : bt.seq]), (0, Lt.useLayoutEffect)((() => {
        null === ot.current || At.includes(ot.current) || yt()
      }));
      const {
        onFocused: Nt
      } = tt, wt = (0, Lt.useCallback)((tt => {
        null !== ot.current && nt(ot.current), Nt(tt)
      }), [Nt]);
      (0, Lt.useLayoutEffect)((() => {
        const tt = ot.current;
        null !== tt && (!Wt || At.indexOf(jt[lt - 1]) < At.indexOf(tt)) && nt(tt)
      }), [lt]), (0, Lt.useEffect)((() => {
        const tt = new ResizeObserver((() => {
          null !== ot.current ? nt(ot.current) : Ft()
        }));
        return tt.observe(Gt.current), tt.observe(et.current), () => {
          tt.disconnect()
        }
      }), []), (0, Lt.useLayoutEffect)((() => {
        const tt = kt.current,
          pt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".SegmentedToggleOptionSelected");
        pt && (tt.scrollLeft = Math.min(pt.offsetLeft, Math.max(tt.scrollLeft, pt.offsetLeft + pt.offsetWidth - tt.clientWidth)))
      }), [Bt]);
      return (0, dt.jsxs)("div", {
        ref: Gt,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === ot.current ? Zt() : Math.abs(Gt.current.scrollTop - It.current) > 1 && yt()
        },
        onClick: tt => {
          var pt;
          null !== (pt = kt.current) && void 0 !== pt && pt.contains(tt.target) || yt()
        },
        onFocus: tt => {
          var pt;
          const ht = null === ot.current ? null : mt.current.get(ot.current);
          !ht || ht.contains(tt.target) || null !== (pt = kt.current) && void 0 !== pt && pt.contains(tt.target) || yt()
        },
        children: [At.length > 1 && (0, dt.jsx)("div", {
          ref: kt,
          className: "LobbyManageChips",
          children: (0, dt.jsx)(it.c, {
            options: At.map((tt => ({
              value: tt,
              label: (0, dt.jsx)(ip, {
                page: tt
              }),
              ariaLabel: ht(rp[tt].title)
            }))),
            value: Bt,
            padTabs: "2",
            ariaLabel: ht("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: vt
          })
        }), (0, dt.jsx)("div", {
          ref: et,
          className: Tt()("LobbyManageInner", {
            Staging: Wt
          }),
          children: At.filter((tt => st.has(tt))).map((pt => {
            const ht = pt === rt;
            return (0, dt.jsxs)("section", {
              ref: tt => {
                tt ? mt.current.set(pt, tt) : mt.current.delete(pt)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": ht || void 0,
              children: [At.length > 1 && (0, dt.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": ht || void 0,
                "data-pad-unavailable": ht || void 0,
                children: (0, dt.jsx)(Kt.b, {
                  label: (0, dt.jsx)(ip, {
                    page: pt
                  })
                })
              }), (0, dt.jsx)(Kp, {
                page: pt,
                manage: tt.manage,
                leaderboard: tt.leaderboard,
                focusRequest: tt.focusRequest,
                onFocused: wt,
                ruleRowsShown: "rules" === pt ? ut : 1 / 0
              })]
            }, pt)
          }))
        })]
      })
    }

    function op(tt) {
      return void 0 === (null === tt || void 0 === tt ? void 0 : tt.page) ? null : {
        page: tt.page,
        seq: tt.seq
      }
    }

    function Ip(tt) {
      let {
        leaderboard: pt
      } = tt;
      const ht = function() {
          const tt = (0, Gt.j)("lobbyManage"),
            [pt, ht] = (0, Lt.useReducer)((tt => tt + 1), 0),
            [Rt] = (0, Lt.useState)((() => new et.e(ht)));
          return (0, Lt.useEffect)((() => {
            const tt = Rt.nextDeadline();
            if (null === tt) return;
            const pt = setTimeout((() => {
              Rt.expire(Date.now()), ht()
            }), Math.max(0, tt - Date.now()));
            return () => {
              clearTimeout(pt)
            }
          })), (0, Lt.useMemo)((() => null === tt ? null : {
            state: tt,
            send: (tt, pt, Lt) => {
              const At = Rt.send(tt, pt, null !== Lt && void 0 !== Lt ? Lt : null);
              return ht(), At
            },
            statusOf: tt => Rt.statusOf(tt, Date.now()),
            showStatus: (tt, pt) => {
              Rt.show(tt, pt)
            },
            isPending: tt => Rt.isPending(tt)
          }), [tt, pt, Rt])
        }(),
        kt = (0, Ut.k)((0, At.e)()),
        mt = (0, bt.l)(),
        [Tt, Ot] = (0, Lt.useState)((() => op(mt))),
        [rt, ft] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        null === mt && (0, Rt.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Lt.useEffect)((() => {
        null !== mt && (Ot((tt => (null === tt || void 0 === tt ? void 0 : tt.seq) === mt.seq ? tt : op(mt))), void 0 !== mt.focusName && "players" === mt.page ? ft({
          name: mt.focusName,
          seq: mt.seq
        }) : (0, bt.j)(mt.seq))
      }), [null === mt || void 0 === mt ? void 0 : mt.seq]), null === ht ? null : (0, dt.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, dt.jsx)(qp, {
          pages: (0, Ut.d)(ht.state, kt),
          manage: ht,
          leaderboard: pt,
          focusRequest: rt,
          onFocused: bt.j,
          landing: Tt
        })
      })
    }
  },
  40610: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => kt,
      h: () => Gt
    });
    var Lt = ht(1797),
      Rt = ht(2419),
      At = ht(2391);
    const bt = 1e4;
    let Ut = 0;

    function Gt(tt) {
      const pt = ++Ut;
      return new Promise((ht => {
        const Ut = pt => {
            Gt(), clearTimeout(et), !1 === (null === pt || void 0 === pt ? void 0 : pt.ok) && (0, Lt.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: tt.type
            }), ht(pt)
          },
          Gt = Rt.d.subscribe("lobbyManage", (tt => {
            const ht = function(tt, pt) {
              var ht;
              return null !== (ht = null === tt || void 0 === tt ? void 0 : tt.results.find((tt => tt.requestId === pt))) && void 0 !== ht ? ht : null
            }(tt, pt);
            null !== ht && Ut(ht)
          })),
          et = setTimeout((() => {
            Ut(null)
          }), bt);
        At.gameBridge.send("lobbyManage", {
          ...tt,
          requestId: pt
        })
      }))
    }
    const et = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class kt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gt;
        this.onChange = tt, this.sendAction = pt, this.pending = new Map, this.statuses = new Map
      }
      send(tt, pt, ht) {
        var Lt;
        return this.statuses.delete(pt), this.pending.set(pt, (null !== (Lt = this.pending.get(pt)) && void 0 !== Lt ? Lt : 0) + 1), this.sendAction(tt).then((tt => {
          var Lt;
          const Rt = null !== tt && void 0 !== tt ? tt : {
              requestId: -1,
              ok: !1,
              message: et
            },
            At = (null !== (Lt = this.pending.get(pt)) && void 0 !== Lt ? Lt : 1) - 1;
          At > 0 ? this.pending.set(pt, At) : this.pending.delete(pt);
          const bt = !Rt.ok || Rt.message.length > 0 ? Rt.message : null === ht ? null : [ht];
          return null !== bt && this.statuses.set(pt, {
            ok: Rt.ok,
            text: bt,
            until: Date.now() + 4e3
          }), this.onChange(), Rt
        }))
      }
      show(tt, pt) {
        this.statuses.set(tt, {
          ...pt,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(tt) {
        for (const [pt, ht] of this.statuses) ht.until <= tt && this.statuses.delete(pt)
      }
      nextDeadline() {
        let tt = null;
        for (const ht of this.statuses.values()) {
          var pt;
          tt = Math.min(null !== (pt = tt) && void 0 !== pt ? pt : 1 / 0, ht.until)
        }
        return tt
      }
      statusOf(tt, pt) {
        const ht = this.statuses.get(tt);
        return !ht || ht.until <= pt ? null : {
          ok: ht.ok,
          text: ht.text
        }
      }
      isPending(tt) {
        return this.pending.has(tt)
      }
    }
  },
  40616: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      h: () => mt,
      l: () => kt,
      p: () => et,
      r: () => bt,
      u: () => Lt,
      x: () => At
    });
    const Lt = 2;

    function Rt(tt, pt, ht) {
      const Lt = tt.filter((tt => tt.name !== pt)),
        Rt = Lt.filter((tt => "none" === tt.role)).sort(((tt, pt) => pt.at - tt.at)),
        At = Lt.filter((tt => "none" !== tt.role)).sort(((tt, pt) => ht.indexOf(tt.role) - ht.indexOf(pt.role) || pt.at - tt.at));
      return [...tt.some((tt => tt.name === pt)) && null !== pt ? [pt] : [], ...[...Rt, ...At].map((tt => tt.name))]
    }

    function At(tt, pt) {
      const ht = tt.banned.map((tt => tt.name)),
        Lt = new Set(ht);
      return {
        here: Rt(tt.here, pt, tt.roles.map((tt => tt.role))),
        away: tt.away.filter((tt => !Lt.has(tt.name))).map((tt => tt.name)),
        banned: ht
      }
    }

    function bt(tt, pt, ht) {
      const Lt = new Set([...tt.here, ...tt.away, ...tt.banned]),
        Rt = At(pt, ht),
        bt = pt => {
          const ht = Rt[pt].filter((tt => !Lt.has(tt)));
          for (const tt of ht) Lt.add(tt);
          return [...tt[pt], ...ht]
        };
      return {
        here: bt("here"),
        away: bt("away"),
        banned: bt("banned")
      }
    }

    function Ut(tt, pt) {
      const ht = tt.here.find((tt => tt.name === pt));
      if (ht) return {
        section: "here",
        player: ht
      };
      const Lt = tt.banned.find((tt => tt.name === pt));
      if (Lt) return {
        section: "banned",
        bannedAt: Lt.at
      };
      const Rt = tt.away.find((tt => tt.name === pt));
      return Rt ? {
        section: "away",
        player: Rt
      } : {
        section: "gone"
      }
    }
    const Gt = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function et(tt) {
      const pt = tt.can.roles.filter((pt => "none" !== pt || "none" !== tt.role));
      return pt.some((pt => pt !== tt.role)) ? pt : []
    }

    function kt(tt, pt) {
      if ("banned" === tt.section) return {
        ...Gt,
        unban: !0
      };
      if ("gone" === tt.section) return Gt;
      const {
        player: ht
      } = tt, Lt = "here" === tt.section, Rt = et(ht), At = Lt && pt && null !== ht.gamemode && ht.can.gamemode;
      return {
        gamemode: At,
        roles: Rt,
        fixedRole: 0 !== Rt.length || "none" === ht.role && !At ? null : ht.role,
        kick: Lt && ht.can.kick,
        ban: ht.can.ban,
        unban: !1
      }
    }

    function mt(tt, pt) {
      return tt.here.filter((tt => tt.name !== pt && "none" === tt.role && tt.can.kick)).length
    }
  },
  40896: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(2084),
      Ut = ht(1762),
      Gt = ht(1771),
      et = ht(1679),
      kt = ht(1504);

    function mt(tt) {
      let {
        label: pt,
        icon: ht,
        placeholder: Rt,
        onSubmit: mt
      } = tt;
      const Tt = (0, Lt.useRef)(null),
        [Ot, rt] = (0, Lt.useState)(""),
        [ft, Kt] = (0, Lt.useState)("Enter"),
        [it, qt] = (0, Lt.useState)(null);
      (0, Lt.useEffect)((() => {
        if ("Success" !== ft && "Error" !== ft) return;
        const tt = setTimeout((() => {
          "Success" === ft && Tt.current && (Tt.current.value = "", rt("")), Kt("Enter")
        }), "Success" === ft ? 1e3 : 4e3);
        return () => {
          clearTimeout(tt)
        }
      }), [ft]);
      const ot = () => {
        const tt = Ot.trim();
        "" !== tt && "Enter" === ft && (Kt("Loading"), mt(tt).then((tt => {
          Tt.current && ("error" in tt ? null === tt.error ? Kt("Enter") : (qt(tt.error), Kt("Error")) : Kt("Success"))
        })))
      };
      return (0, kt.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: tt => {
          tt.target === Tt.current && "Escape" !== tt.key && tt.stopPropagation()
        },
        children: [(0, kt.jsxs)("div", {
          className: At()("AddFriendBodyOverlay", `AddFriendBodyOverlay${ft}`),
          children: ["Loading" === ft && (0, kt.jsx)(Gt.b, {}), "Success" === ft && (0, kt.jsx)(et.e, {
            name: "check"
          }), "Error" === ft && it]
        }), (0, kt.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, kt.jsx)(bt.b, {
            className: "PlayerSearchInput",
            domRef: Tt,
            maxLength: 32,
            placeholderText: Rt,
            ariaLabel: Rt,
            stopPropagation: !1,
            onValueChange: tt => {
              rt(tt)
            },
            onEnter: ot
          }), (0, kt.jsxs)(Ut.e, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== ft || "" === Ot.trim(),
            onClick: ot,
            children: [(0, kt.jsx)(et.e, {
              name: ht
            }), " ", pt]
          })]
        })]
      })
    }
  },
  40881: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => mt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1418),
      Ut = ht(1679),
      Gt = ht(1504);
    const et = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      kt = ["unlisted", "public", "whitelist", "private"];

    function mt(tt) {
      let {
        visibility: pt,
        onPick: ht
      } = tt;
      const {
        t: Rt
      } = (0, bt.A)(), mt = (0, Lt.useRef)([]);
      return (0, Gt.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Rt("worldSocial:whoCanJoin"),
        children: kt.map(((tt, Lt) => {
          const bt = tt === pt;
          return (0, Gt.jsxs)("button", {
            ref: tt => {
              mt.current[Lt] = tt
            },
            type: "button",
            className: At()("WorldSocialTile", {
              WorldSocialTileSelected: bt
            }),
            "aria-pressed": bt,
            tabIndex: bt ? 0 : -1,
            onKeyDown: tt => {
              ((tt, pt) => {
                const ht = "ArrowRight" === tt.key || "ArrowDown" === tt.key ? 1 : "ArrowLeft" === tt.key || "ArrowUp" === tt.key ? -1 : 0;
                var Lt;
                0 !== ht && (tt.preventDefault(), null === (Lt = mt.current[(pt + ht + kt.length) % kt.length]) || void 0 === Lt || Lt.focus())
              })(tt, Lt)
            },
            onClick: () => {
              ht(tt)
            },
            children: [(0, Gt.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Gt.jsx)(Ut.e, {
                name: et[tt]
              })
            }), (0, Gt.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Gt.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Rt(`worldSocial:${tt}`)
              }), (0, Gt.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Rt(`worldSocial:${tt}Description`)
              })]
            })]
          }, tt)
        }))
      })
    }
  },
  40892: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut
    });
    var Lt = ht(1418),
      Rt = ht(4855),
      At = ht(6176),
      bt = ht(1504);

    function Ut(tt) {
      let {
        Pm: pt,
        children: ht,
        ...Ut
      } = tt;
      const {
        t: Gt
      } = (0, Lt.A)();
      return (0, bt.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          pt.onChange(!pt.on)
        },
        children: (0, bt.jsx)(Rt.g, {
          ...Ut,
          opensProfileCard: !1,
          children: (0, bt.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: tt => {
              tt.stopPropagation()
            },
            children: [ht, (0, bt.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, bt.jsx)(At.d, {
                checked: pt.on,
                disabled: !1,
                ariaLabel: Gt("worldSocial:letJoin", {
                  playerName: Ut.playerSocialPreview.name
                }),
                onChange: tt => {
                  pt.onChange(tt.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  40872: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => ft
    });
    var Lt = ht(64),
      Rt = ht(1418),
      At = ht(2002),
      bt = ht(97),
      Ut = ht(22),
      Gt = ht(1797),
      et = ht(4913),
      kt = ht(6095),
      mt = ht(37293),
      Tt = ht(1762),
      Ot = ht(1679),
      rt = ht(1504);

    function ft(tt) {
      let {
        worldCode: pt,
        message: ht,
        discordInvite: ft
      } = tt;
      const {
        t: Kt
      } = (0, Rt.A)(), {
        isTouchScreen: it
      } = (0, Ut.l)(["isTouchScreen"]), qt = bt.featureFlags.canUseInviteLinks, ot = (0, mt.h)(qt && null === ht), [It, Qt] = (0, et.h)(), Yt = (0, Lt.useRef)(null);
      if (null !== ht) return (0, rt.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, rt.jsx)(Ot.e, {
          name: "lock"
        }), (0, rt.jsx)("span", {
          children: ht
        })]
      });
      const Bt = qt ? ot : pt,
        Dt = it && qt && (0, et.e)();
      return (0, rt.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!qt && (0, rt.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Kt("worldSocial:worldCode")
        }), (0, rt.jsx)("input", {
          ref: Yt,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== Bt && void 0 !== Bt ? Bt : "",
          "aria-label": Kt(qt ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: tt => {
            tt.currentTarget.select()
          }
        }), (0, rt.jsxs)(Tt.e, {
          className: "WorldSocialCopy",
          disabled: null === Bt,
          onClick: () => {
            null !== Bt && (0, et.f)(Bt, {
              useShareSheet: Dt,
              onOutcome: tt => {
                if ((0, Gt.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== tt || qt ? tt : "code"
                  }), "copied" === tt) Qt();
                else if ("failed" === tt) {
                  var pt;
                  null === (pt = Yt.current) || void 0 === pt || pt.focus(), At.i.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, rt.jsx)(Ot.e, {
            name: It ? "check" : Dt ? "up-from-bracket" : "copy"
          }), " ", Kt(It ? "general:copied" : Dt ? "worldSocial:share" : "general:copy")]
        }), ft && (0, rt.jsxs)(Tt.e, {
          className: "WorldSocialCopy",
          onClick: kt.openDiscordInvite,
          children: [(0, rt.jsx)(Ot.e, {
            name: "user-plus"
          }), " ", Kt("general:invite")]
        })]
      })
    }
  },
  40888: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ot,
      e: () => Tt,
      f: () => mt
    });
    var Lt = ht(702),
      Rt = ht(1418),
      At = ht(1994),
      bt = ht(4855),
      Ut = ht(4466),
      Gt = ht(1762),
      et = ht(40892),
      kt = ht(1504);

    function mt(tt, pt) {
      var ht;
      return {
        isError: !1,
        name: tt,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== pt && void 0 !== pt ? pt : {},
        nameColour: null !== (ht = null === pt || void 0 === pt ? void 0 : pt.nameColour) && void 0 !== ht ? ht : Lt.e,
        location: {
          status: "offline"
        }
      }
    }

    function Tt(tt) {
      let {
        player: pt,
        isFriend: ht = !1,
        status: Lt,
        showLocation: Gt = void 0 === Lt,
        Pm: mt,
        onSendFriendRequest: Tt,
        actions: Ot,
        zIndex: rt
      } = tt;
      const {
        t: ft
      } = (0, Rt.A)();
      let Kt = Lt;
      null !== mt && void 0 !== mt && mt.on && (Kt = (0, kt.jsxs)(kt.Fragment, {
        children: [null !== Lt && void 0 !== Lt ? Lt : (0, kt.jsx)(Ut.b, {
          socialPreview: pt
        }), (0, kt.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", ft("worldSocial:canJoin")]
        })]
      }));
      const it = {
        playerSocialPreview: pt,
        isFriend: ht,
        hideFriendBadge: !0,
        onFriendRemoved: ht ? tt => {
          At.c.removeFriendFromState(tt)
        } : void 0,
        status: Kt,
        showLocation: Gt,
        onSendFriendRequest: Tt,
        zIndex: rt
      };
      return mt ? (0, kt.jsx)(et.d, {
        ...it,
        Pm: mt,
        children: Ot
      }) : (0, kt.jsx)(bt.g, {
        ...it,
        opensProfileCard: !1,
        children: Ot || void 0
      })
    }

    function Ot(tt) {
      let {
        row: pt,
        Pm: ht,
        canInvite: Lt,
        invited: At,
        onInvite: bt,
        zIndex: Ut
      } = tt;
      const {
        t: et
      } = (0, Rt.A)(), mt = "online" === pt.place ? Gt.e : Gt.h;
      return (0, kt.jsx)(Tt, {
        player: pt.friend,
        isFriend: !0,
        status: "here" === pt.place ? et("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Pm: ht,
        zIndex: Ut,
        actions: Lt && (0, kt.jsx)(mt, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: At,
          onClick: bt,
          ariaLabel: `${et("worldSocial:invite")} ${pt.friend.name}`,
          children: et(At ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  40865: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      d: () => bt,
      f: () => et
    });
    var Lt = ht(64),
      Rt = ht(2755),
      At = ht(2002);

    function bt(tt) {
      const pt = {
        lobbyName: tt,
        answer: null,
        response: Rt.c.getSocialSettings(tt)
      };
      return pt.response.then((tt => {
        pt.answer = tt
      })), pt
    }
    const Ut = new Map;

    function Gt(tt) {
      Ut.set(tt.lobbyName, tt)
    }

    function et(tt) {
      const [pt] = (0, Lt.useState)((() => function(tt) {
        var pt;
        const ht = null !== (pt = Ut.get(tt)) && void 0 !== pt ? pt : null;
        return null !== ht && void 0 !== ht && ht.answer && "error" in ht.answer ? null : ht
      }(tt))), [ht, bt] = (0, Lt.useState)((() => null !== pt && void 0 !== pt && pt.answer && "settings" in pt.answer ? pt.answer.settings : null)), [Gt, et] = (0, Lt.useState)(!0), [kt, mt] = (0, Lt.useState)(null !== ht), Tt = (0, Lt.useRef)(ht);
      Tt.current = ht;
      const Ot = (0, Lt.useRef)(0),
        rt = (0, Lt.useRef)(0),
        ft = (0, Lt.useRef)(!1),
        Kt = (0, Lt.useRef)(!0),
        it = (0, Lt.useCallback)((async pt => {
          const ht = ++Ot.current,
            Lt = await (null !== pt && void 0 !== pt ? pt : Rt.c.getSocialSettings(tt));
          Kt.current && ht === Ot.current && (mt(!0), et(!1), "error" in Lt || bt(Lt.settings))
        }), [tt]),
        qt = (0, Lt.useCallback)((() => {
          et(!0), it()
        }), [it]),
        ot = (0, Lt.useCallback)((() => {
          rt.current > 0 ? ft.current = !0 : it()
        }), [it]);
      (0, Lt.useEffect)((() => (Kt.current = !0, Ut.delete(tt), et(!0), it(null === pt || void 0 === pt ? void 0 : pt.response), () => {
        Kt.current = !1
      })), [it, tt, pt]);
      const It = tt => {
        Ot.current++, et(!1), Tt.current = tt, bt(tt)
      };
      return {
        settings: ht,
        loading: Gt,
        answered: kt,
        retry: qt,
        refresh: ot,
        change: async function(pt, ht) {
          let {
            quiet: Lt = !1,
            onAnswer: bt
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Ut = Tt.current;
          if (null === Ut) return !1;
          It(ht(Ut)), rt.current > 0 && (ft.current = !0), rt.current++;
          const Gt = await Rt.c.setSocialSettings(tt, pt);
          rt.current--;
          const et = !("error" in Gt);
          if (!Kt.current) return et;
          if (null === bt || void 0 === bt || bt(Gt), Lt);
          else if ("error" in Gt) At.i.showMessage({
            translationKey: Gt.error
          });
          else
            for (const tt of Gt.notFound) At.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: tt
              }
            });
          if (rt.current > 0) return et;
          const kt = ft.current;
          return ft.current = !1, !kt && "settings" in Gt ? It(Gt.settings) : (kt || It(Ut), it()), et
        }
      }
    }
  },
  40870: (tt, pt, ht) => {
    function Lt(tt, pt) {
      const ht = pt.toLowerCase();
      for (const Lt of tt)
        if (Lt.toLowerCase() === ht) return !0;
      return !1
    }

    function Rt(tt, pt, ht) {
      const Rt = [],
        At = [],
        bt = [];
      for (const Ut of tt) !Ut.isError && Ut.name && ("inGame" === Ut.location.status && Ut.location.inLobbyName === pt || Lt(ht, Ut.name) ? At.push({
        friend: Ut,
        place: "here"
      }) : "offline" === Ut.location.status ? bt.push({
        friend: Ut,
        place: "offline"
      }) : Rt.push({
        friend: Ut,
        place: "online"
      }));
      return [...Rt, ...At, ...bt]
    }

    function At(tt, pt, ht) {
      const Rt = [],
        At = tt.flatMap((tt => "here" === tt.place ? [tt.friend.name] : []));
      for (const bt of [...At, ...pt]) Lt(Rt, bt) || Lt(ht, bt) || Rt.push(bt);
      return Rt
    }

    function bt(tt, pt) {
      return null === tt || void 0 === tt || !tt.canManage || Lt(tt.whitelist, pt) ? "none" : "whitelist" === tt.visibility ? "required" : "quiet"
    }

    function Ut(tt) {
      if (null === tt) return !0;
      const {
        visibility: pt
      } = tt;
      return "public" === pt || "unlisted" === pt || "whitelist" === pt && tt.canManage
    }

    function Gt(tt, pt, ht) {
      if (ht) {
        const ht = pt.filter((pt => !Lt(tt.whitelist, pt)));
        return {
          ...tt,
          whitelist: [...tt.whitelist, ...ht]
        }
      }
      return {
        ...tt,
        whitelist: tt.whitelist.filter((tt => !Lt(pt, tt)))
      }
    }

    function et(tt, pt) {
      const ht = [];
      for (let Lt = 0; Lt < tt.length; Lt += pt) ht.push(tt.slice(Lt, Lt + pt));
      return ht
    }
    ht.d(pt, {
      c: () => Ut,
      e: () => At,
      f: () => Rt,
      j: () => Lt,
      l: () => et,
      n: () => bt,
      o: () => Gt
    })
  },
  41138: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    var Lt = ht(64),
      Rt = ht(3941);

    function At() {
      const tt = (0, Rt.j)("lobbyLeaderboardInfo");
      return (0, Lt.useMemo)((() => function(tt) {
        if (null === tt) return null;
        const pt = Object.entries(tt),
          ht = pt.filter((tt => {
            let [, pt] = tt;
            return void 0 !== pt
          }));
        if (ht.length === pt.length) return tt;
        const Lt = Object.fromEntries(ht),
          Rt = Object.keys(tt).filter((tt => !Object.hasOwn(Lt, tt)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Rt.join(", ")}`), Lt
      }(tt)), [tt])
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);