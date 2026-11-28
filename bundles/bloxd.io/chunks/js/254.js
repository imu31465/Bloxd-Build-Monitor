export const id = 254;
export const ids = [254];
export const modules = {
  42901: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      LobbyManageView: () => Rj
    });
    var dt = bt(44),
      qt = bt(1572),
      Kt = bt(38463),
      Wt = bt(3384),
      Dt = bt(3392),
      Qt = bt(3364),
      Ct = bt(38099);

    function Jt() {
      const [tt, jt] = (0, dt.useState)(new Map);
      return {
        get: jt => tt.get(jt),
        hold: (0, dt.useCallback)(((tt, bt, dt) => {
          jt((jt => new Map(jt).set(tt, bt))), dt.then((() => {
            jt((jt => {
              const bt = new Map(jt);
              return bt.delete(tt), bt
            }))
          }))
        }), [])
      }
    }
    var Vt = bt(1116),
      pt = bt.n(Vt),
      It = bt(1204),
      Tt = bt(1434),
      nt = bt(1427),
      ot = bt(3736),
      rt = bt(4216),
      it = bt(4690);
    var Rt = bt(2098),
      zt = bt(1545),
      lt = bt(38105),
      Bt = bt(3728),
      Yt = bt(3871),
      Nt = bt(38222),
      vt = bt(4357),
      Ot = bt(348);

    function St(tt, jt, bt) {
      return jt.map((jt => {
        if ("string" === typeof jt) return jt;
        const dt = "str" in jt ? jt.str : jt;
        return "string" === typeof dt ? dt : "entityName" in dt ? dt.entityName : "translationKey" in dt ? tt(dt.translationKey, (0, It.u)(dt.params, bt)) : ""
      })).join("")
    }

    function Mt(tt, jt, bt, dt, qt) {
      return qt - dt < 6e4 ? tt(`${bt}JustNow`) : tt(bt, {
        time: (0, Ot.eb)((0, It.r)(jt, bt), dt, qt)
      })
    }
    var Ht = bt(2037),
      ct = bt(1814),
      st = bt(1317);

    function mt(tt) {
      let {
        status: jt
      } = tt;
      return (0, st.jsx)("span", {
        className: pt()("LobbyManageStatus", {
          LobbyManageStatusRefused: !jt.ok
        }),
        children: (0, st.jsx)(Ht.b, {
          text: jt.text
        })
      })
    }

    function et(tt) {
      let {
        names: jt,
        cap: bt,
        filterFrom: qt,
        moreLabel: Kt,
        reveal: Wt = null,
        renderRow: Dt
      } = tt;
      const {
        t: Qt
      } = (0, It.J)(), [Ct, Jt] = (0, dt.useState)(!1), [Vt, pt] = (0, dt.useState)(""), nt = Ct || null !== Wt && jt.indexOf(Wt) >= bt, rt = (nt || jt.length <= bt) && null !== qt && jt.length > qt, it = Vt.trim().toLowerCase();
      let Rt = nt ? jt : jt.slice(0, bt);
      return rt && "" !== it && (Rt = Rt.filter((tt => tt.toLowerCase().includes(it)))), (0, st.jsxs)(st.Fragment, {
        children: [rt && (0, st.jsx)(ct.c, {
          className: "LobbyManageFilter",
          placeholderText: Qt("lobbyManage:findName"),
          ariaLabel: Qt("lobbyManage:findName"),
          onValueChange: tt => {
            pt(tt)
          }
        }), Rt.length > 0 && (0, st.jsx)("div", {
          className: "PlayerRows",
          children: Rt.map(((tt, jt) => Dt(tt, Rt.length - jt)))
        }), !nt && jt.length > bt && (0, st.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, st.jsx)(ot.e, {
            label: (0, st.jsxs)(st.Fragment, {
              children: [Kt, " ", (0, st.jsx)(Tt.d, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Jt(!0)
            }
          })
        })]
      })
    }

    function Ut(tt) {
      let {
        value: jt,
        placeholder: bt,
        ariaLabel: qt,
        maxLength: Kt,
        wide: Wt = !1,
        onSave: Dt
      } = tt;
      const Qt = (0, dt.useRef)(null),
        [Ct, Jt] = (0, dt.useState)(0),
        Vt = (0, dt.useRef)(!0),
        It = (0, dt.useRef)(null),
        Tt = (0, dt.useRef)({
          value: jt,
          onSave: Dt
        });
      Tt.current = {
        value: jt,
        onSave: Dt
      };
      const nt = () => {
        const tt = It.current;
        It.current = null, null !== tt && tt !== Tt.current.value && Tt.current.onSave(tt).then((() => {
          Vt.current && Jt((tt => tt + 1))
        }))
      };
      return (0, dt.useEffect)((() => {
        null === It.current && Qt.current && (Qt.current.value = jt)
      }), [jt, Ct]), (0, dt.useEffect)((() => () => {
        Vt.current = !1, nt()
      }), []), (0, st.jsx)("div", {
        className: pt()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Wt
        }),
        onBlur: nt,
        children: (0, st.jsx)(ct.c, {
          domRef: Qt,
          defaultValue: jt,
          placeholderText: bt,
          ariaLabel: qt,
          maxLength: Kt,
          onValueChange: tt => {
            It.current = tt
          },
          onEnter: nt
        })
      })
    }
    const Gt = ["mod", "coOwner"],
      xt = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function ht(tt) {
      var jt, bt, Kt;
      let {
        name: Wt,
        place: Dt,
        openedIn: Qt,
        isYou: Ct,
        manage: Vt,
        hiddenNames: pt,
        zIndex: nt
      } = tt;
      const {
        t: ot,
        selectedLanguage: rt
      } = (0, It.J)(), [it, Rt] = (0, dt.useState)(null), {
        state: Ot
      } = Vt, Ht = `player:${Wt}`, ct = (0, lt.g)(Dt, null !== Ot.gamemodes), et = Vt.statusOf(Ht), Ut = Vt.isPending(Ht), ht = Jt(), Zt = Date.now(), Pt = tt => {
        var jt, bt;
        return null !== (jt = null === (bt = (tt => Ot.roles.find((jt => jt.role === tt)))(tt)) || void 0 === bt ? void 0 : bt.label) && void 0 !== jt ? jt : tt
      }, ut = tt => {
        const jt = xt[tt];
        return void 0 === jt ? void 0 : ot(jt)
      }, gt = "here" === Dt.section || "away" === Dt.section ? Dt.player : null, Xt = null !== (jt = ht.get("role")) && void 0 !== jt ? jt : null === gt || void 0 === gt ? void 0 : gt.role, Et = "here" === Dt.section ? Dt.player.id : null, {
        playerSocialPreview: Ft,
        isFriend: yt
      } = null === Et ? {
        playerSocialPreview: (0, Nt.e)(Wt, null),
        isFriend: !1
      } : (0, Yt.f)(Et, Wt), Lt = function() {
        Vt.send(...arguments)
      }, kt = (tt, jt) => {
        ht.hold("role", tt, Vt.send({
          type: "setRole",
          name: Wt,
          role: tt
        }, Ht, jt))
      };
      let ft = null;
      if ("ban" === (null === it || void 0 === it ? void 0 : it.kind)) ft = ot("lobbyManageEntry:banConfirm", {
        playerName: Wt
      });
      else if ("role" === (null === it || void 0 === it ? void 0 : it.kind)) {
        var wt;
        ft = `${ot("lobbyManage:roleConfirm",{playerName:Wt,role:Pt(it.role)})} ${null!==(wt=ut(it.role))&&void 0!==wt?wt:""}`
      } else if (et) ft = (0, st.jsx)(mt, {
        status: et
      });
      else if (Ct) ft = ot("lobbyManage:you");
      else if ("here" === Dt.section) "none" === Dt.player.role && Zt - Dt.player.at < 6e5 && (ft = Mt(ot, rt.code, "lobbyManage:joinedAgo", Dt.player.at, Zt));
      else if ("away" === Dt.section) {
        if (Dt.player.at > 0) {
          const tt = "kicked" === Dt.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          ft = Mt(ot, rt.code, tt, Dt.player.at, Zt)
        }
      } else "banned" === Dt.section ? null !== Dt.bannedAt && (ft = Mt(ot, rt.code, "lobbyManage:bannedAgo", Dt.bannedAt, Zt)) : "banned" === Qt && (ft = ot("lobbyManageEntry:unbanned"));
      return (0, st.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Wt,
        children: (0, st.jsxs)(Bt.d, {
          playerSocialPreview: Ft,
          isFriend: yt,
          status: ft,
          opensProfileCard: !Ct && (0, Yt.g)(!0, Wt, pt),
          zIndex: nt,
          children: [null !== it && (0, st.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === it.kind && (0, st.jsxs)(zt.H, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Rt(null), Lt({
                  type: "ban",
                  name: Wt
                }, Ht)
              },
              children: [(0, st.jsx)(Tt.d, {
                name: "gavel"
              }), (0, st.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: ot("lobbyManageEntry:ban")
              })]
            }), "role" === it.kind && (0, st.jsx)(zt.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: it.role
              },
              onClick: () => {
                Rt(null), kt(it.role)
              },
              children: ot("lobbyManage:makeRole", {
                role: Pt(it.role)
              })
            }), (0, st.jsx)(zt.j, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Rt(null)
              },
              children: ot("general:cancel")
            })]
          }), null === it && (0, st.jsxs)(st.Fragment, {
            children: [(0, st.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [ct.gamemode && null !== gt && (0, st.jsx)(vt.e, {
                options: (null !== (bt = Ot.gamemodes) && void 0 !== bt ? bt : []).map((tt => ({
                  value: tt.value,
                  label: St(ot, tt.label, pt)
                }))),
                value: null !== (Kt = ht.get("gamemode")) && void 0 !== Kt ? Kt : gt.gamemode,
                disabled: Ut,
                revealOnOpen: !0,
                onChange: tt => {
                  (0, qt.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: tt.value
                  }), ht.hold("gamemode", tt.value, Vt.send({
                    type: "setGamemode",
                    name: Wt,
                    gamemode: tt.value
                  }, Ht))
                }
              }), ct.roles.length > 0 && null !== gt && (0, st.jsx)(vt.e, {
                options: [...Ot.roles].reverse().filter((tt => ct.roles.includes(tt.role))).map((tt => ({
                  value: tt.role,
                  label: tt.label
                }))),
                value: "none" === Xt ? void 0 : Xt,
                placeholder: ot("lobbyManageEntry:giveRole"),
                disabled: Ut,
                revealOnOpen: !0,
                onChange: tt => {
                  var jt;
                  (jt = tt.value) !== (null === gt || void 0 === gt ? void 0 : gt.role) && (Gt.includes(jt) ? Rt({
                    kind: "role",
                    role: jt
                  }) : ((0, qt.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: jt
                  }), kt(jt, ut(jt))))
                }
              }), null !== ct.fixedRole && (0, st.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Pt(ct.fixedRole)
              })]
            }), (0, st.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [ct.kick && (0, st.jsxs)(zt.j, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${ot("lobbyManageEntry:kick")} ${Wt}`,
                disabled: Ut,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Lt({
                    type: "kick",
                    name: Wt
                  }, Ht)
                },
                children: [(0, st.jsx)(Tt.d, {
                  name: "person-falling-burst"
                }), (0, st.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: ot("lobbyManageEntry:kick")
                })]
              }), ct.ban && (0, st.jsxs)(zt.I, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${ot("lobbyManageEntry:ban")} ${Wt}`,
                disabled: Ut,
                padDestructive: !0,
                onClick: () => {
                  Rt({
                    kind: "ban"
                  })
                },
                children: [(0, st.jsx)(Tt.d, {
                  name: "gavel"
                }), (0, st.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: ot("lobbyManageEntry:ban")
                })]
              }), ct.unban && (0, st.jsxs)(zt.j, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${ot("lobbyManageEntry:unban")} ${Wt}`,
                disabled: Ut,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Lt({
                    type: "unban",
                    name: Wt
                  }, Ht)
                },
                children: [(0, st.jsx)(Tt.d, {
                  name: "user-unlock"
                }), (0, st.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: ot("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function Zt(tt) {
      var jt, bt, qt, Kt;
      let {
        manage: Wt,
        focusRequest: Dt,
        onFocused: Qt
      } = tt;
      const {
        t: Ct
      } = (0, It.J)(), Jt = (0, Rt.g)("players"), Vt = (0, Rt.g)("hiddenPlayerNames"), pt = (0, dt.useRef)(null), {
        state: nt
      } = Wt, rt = null === Jt.localId ? null : null !== (jt = null === (bt = Jt.byId[Jt.localId]) || void 0 === bt ? void 0 : bt.name) && void 0 !== jt ? jt : null, [it] = (0, dt.useState)((() => (0, lt.s)(nt, rt))), Bt = (0, lt.m)(it, nt, rt), [Yt, Nt] = (0, dt.useState)(!1), vt = (0, lt.c)(nt, rt), Ot = Wt.statusOf("kickAll");
      (0, dt.useEffect)((() => {
        var tt, jt;
        if (null === Dt) return;
        const bt = null === (tt = pt.current) || void 0 === tt ? void 0 : tt.querySelector(`[data-lobby-manage-row="${CSS.escape(Dt.name)}"]`);
        null === bt || void 0 === bt || bt.scrollIntoView({
          block: "center"
        }), null === bt || void 0 === bt || null === (jt = bt.querySelector(".ProfilePreview")) || void 0 === jt || jt.focus({
          preventScroll: !0
        }), Qt(Dt.seq)
      }), [null === Dt || void 0 === Dt ? void 0 : Dt.seq]);
      const St = tt => (jt, bt) => (0, st.jsx)(ht, {
        name: jt,
        place: (0, lt.b)(nt, jt),
        openedIn: tt,
        isYou: jt === rt,
        manage: Wt,
        hiddenNames: Vt,
        zIndex: bt
      }, jt);
      return (0, st.jsxs)("div", {
        ref: pt,
        className: "LobbyManagePage",
        children: [Bt.here.length > 0 && (0, st.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, st.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, st.jsx)(ot.e, {
              label: Ct("lobbyManage:here"),
              meta: nt.here.length
            }), vt >= lt.q && !Yt && (0, st.jsxs)(zt.I, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Wt.isPending("kickAll"),
              onClick: () => {
                Nt(!0)
              },
              children: [(0, st.jsx)(Tt.d, {
                name: "person-falling-burst"
              }), " ", Ct("lobbyManage:kickAll")]
            })]
          }), Yt && vt >= lt.q && (0, st.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, st.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Ct("lobbyManage:kickAllConfirm", {
                count: vt
              })
            }), (0, st.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, st.jsx)(zt.H, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Nt(!1), Wt.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Ct("lobbyManage:kickAll")
              }), (0, st.jsx)(zt.j, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Nt(!1)
                },
                children: Ct("general:cancel")
              })]
            })]
          }), Ot && (0, st.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, st.jsx)(mt, {
              status: Ot
            })
          }), (0, st.jsx)(et, {
            names: Bt.here,
            cap: Bt.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: St("here")
          })]
        }), Bt.away.length > 0 && (0, st.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, st.jsx)(ot.e, {
            label: Ct("lobbyManage:notHere"),
            meta: Bt.away.length
          }), (0, st.jsx)(et, {
            names: Bt.away,
            cap: 5,
            filterFrom: null,
            moreLabel: Ct("lobbyManage:allCount", {
              count: Bt.away.length
            }),
            reveal: null !== (qt = null === Dt || void 0 === Dt ? void 0 : Dt.name) && void 0 !== qt ? qt : null,
            renderRow: St("away")
          })]
        }), Bt.banned.length > 0 && (0, st.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, st.jsx)(ot.e, {
            label: Ct("lobbyManage:banned"),
            meta: Bt.banned.length
          }), (0, st.jsx)(et, {
            names: Bt.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: Ct("lobbyManage:allCount", {
              count: Bt.banned.length
            }),
            reveal: null !== (Kt = null === Dt || void 0 === Dt ? void 0 : Dt.name) && void 0 !== Kt ? Kt : null,
            renderRow: St("banned")
          })]
        })]
      })
    }
    var Pt = bt(5363),
      ut = bt(1753),
      gt = bt(38206),
      Xt = bt(38219),
      Et = bt(38213),
      Ft = bt(38209),
      yt = bt(38244),
      Lt = bt(38228),
      kt = bt(38236);

    function ft(tt) {
      const jt = new Set;
      for (const bt of tt) jt.add(bt.toLowerCase());
      return jt
    }

    function wt(tt) {
      var jt, bt;
      let {
        state: qt,
        lobbyName: Kt,
        listed: Wt,
        isListed: Dt,
        nB: Qt,
        zN: Ct,
        statusOf: Jt
      } = tt;
      const {
        t: Vt,
        selectedLanguage: pt
      } = (0, It.J)(), Tt = (0, ut.l)(), nt = (0, Rt.g)("players"), rt = null === nt.localId ? null : null !== (jt = null === (bt = nt.byId[nt.localId]) || void 0 === bt ? void 0 : bt.name) && void 0 !== jt ? jt : null, it = (0, dt.useMemo)((() => (0, Ft.h)(Tt.friends, Kt, qt.here.map((tt => tt.name)))), [Tt.friends, Kt, qt.here]), zt = new Map(it.map((tt => [tt.friend.name.toLowerCase(), tt]))), lt = function(tt) {
        let {
          refused: jt,
          listed: bt,
          here: dt,
          friends: qt,
          excluded: Kt
        } = tt;
        const Wt = ft(Kt),
          Dt = tt => tt.filter((tt => {
            const jt = tt.toLowerCase();
            return !Wt.has(jt) && (Wt.add(jt), !0)
          }));
        return {
          added: [],
          refused: Dt(jt),
          listed: Dt(bt),
          suggested: Dt([...dt, ...qt])
        }
      }({
        refused: qt.refused.map((tt => tt.name)),
        listed: Wt,
        here: qt.here.map((tt => tt.name)),
        friends: it.flatMap((tt => "here" === tt.place ? [] : [tt.friend.name])),
        excluded: [...null === rt ? [] : [rt], ...[...qt.here, ...qt.away].flatMap((tt => "none" === tt.role || (0, Ft.k)(Wt, tt.name) ? [] : [tt.name]))]
      }), [Bt] = (0, dt.useState)(lt), [vt, Ot] = (0, dt.useState)([]), St = function(tt, jt, bt) {
        const dt = ft(bt),
          qt = ft([...bt, ...tt.refused, ...tt.listed, ...tt.suggested]),
          Kt = bt => [...tt[bt].filter((tt => !dt.has(tt.toLowerCase()))), ...jt[bt].filter((tt => {
            const jt = tt.toLowerCase();
            return !qt.has(jt) && (qt.add(jt), !0)
          }))];
        return {
          added: [...bt],
          refused: Kt("refused"),
          listed: Kt("listed"),
          suggested: Kt("suggested")
        }
      }(Bt, lt, vt), Ht = (tt, jt) => {
        var bt, dt;
        const Kt = tt.toLowerCase(),
          Wt = zt.get(Kt),
          Ct = qt.here.find((tt => tt.name.toLowerCase() === Kt)),
          It = qt.refused.find((tt => tt.name.toLowerCase() === Kt)),
          Tt = null !== (bt = null === Jt || void 0 === Jt ? void 0 : Jt(tt)) && void 0 !== bt ? bt : null;
        let nt = null;
        Tt ? nt = (0, st.jsx)(mt, {
          status: Tt
        }) : It ? nt = Mt(Vt, pt.code, "lobbyManage:triedToJoinAgo", It.at, Date.now()) : Wt && Ct ? nt = Vt("lobbyManage:friendHere") : Wt ? nt = "online" === Wt.place ? Vt("lobbyManage:friendOnline") : Vt("lobbyManage:friend") : Ct && (nt = Vt("lobbyManage:hereStatus"));
        let ot = null !== (dt = null === Wt || void 0 === Wt ? void 0 : Wt.friend) && void 0 !== dt ? dt : (0, Nt.e)(tt, null);
        return !Wt && null !== Ct && void 0 !== Ct && Ct.id && (ot = (0, Yt.f)(Ct.id, Ct.name).playerSocialPreview), (0, st.jsx)(Lt.d, {
          playerSocialPreview: ot,
          isFriend: void 0 !== Wt,
          hideFriendBadge: !0,
          status: nt,
          zIndex: jt,
          BJ: {
            on: Dt(tt),
            onChange: jt => {
              Qt(tt, jt)
            }
          }
        }, Kt)
      }, ct = [...St.added, ...St.refused];
      return (0, st.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, st.jsx)(ot.e, {
          label: Vt("worldSocial:whitelist"),
          meta: Wt.length
        }), (0, st.jsx)(kt.b, {
          label: Vt("lobbyManage:add"),
          icon: "user-check",
          placeholder: Vt("socialBar:enterPlayerName"),
          onSubmit: async tt => {
            const jt = await Ct(tt);
            return jt.ok && Ot((jt => [tt, ...jt])), jt
          }
        }), ct.length > 0 && (0, st.jsx)("div", {
          className: "PlayerRows",
          children: ct.map(((tt, jt) => Ht(tt, ct.length - jt)))
        }), (0, st.jsx)(et, {
          names: St.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Vt("lobbyManage:allOnWhitelist", {
            count: St.listed.length
          }),
          renderRow: Ht
        }), (0, st.jsx)(et, {
          names: St.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Vt("lobbyManage:allCount", {
            count: St.suggested.length
          }),
          renderRow: Ht
        })]
      })
    }

    function At(tt) {
      let {
        manage: jt,
        listing: bt
      } = tt;
      const {
        t: dt
      } = (0, It.J)(), Kt = (tt, bt) => ((0, qt.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: tt
      }), jt.send({
        type: "setListing",
        field: tt,
        value: bt
      }, `listing:${tt}`)), Wt = tt => {
        const bt = jt.statusOf(`listing:${tt}`);
        return bt && !bt.ok && (0, st.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, st.jsx)(mt, {
            status: bt
          })
        })
      };
      return (0, st.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, st.jsx)(ot.e, {
          label: dt("lobbyManage:inWorldsList")
        }), (0, st.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, st.jsx)("div", {
            className: "SliderText",
            children: dt("lobbyManage:description")
          }), (0, st.jsx)(Ut, {
            value: bt.description,
            ariaLabel: dt("lobbyManage:description"),
            wide: !0,
            onSave: tt => Kt("description", tt)
          })]
        }), Wt("description"), (0, st.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, st.jsx)("div", {
            className: "SliderText",
            children: dt("lobbyManage:emojis")
          }), (0, st.jsx)(Ut, {
            value: bt.emojis,
            ariaLabel: dt("lobbyManage:emojis"),
            onSave: tt => Kt("emojis", tt)
          })]
        }), Wt("emojis"), (0, st.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, st.jsx)("div", {
            className: "SliderText",
            children: dt("lobbyManage:colour")
          }), (0, st.jsx)(tj, {
            value: bt.colour,
            ariaLabel: dt("lobbyManage:colour"),
            onSave: tt => {
              Kt("colour", tt)
            }
          })]
        }), Wt("colour")]
      })
    }

    function tj(tt) {
      let {
        value: jt,
        ariaLabel: bt,
        onSave: qt
      } = tt;
      const Kt = (0, dt.useRef)(null),
        Wt = (0, dt.useRef)({
          value: jt,
          onSave: qt
        });
      Wt.current = {
        value: jt,
        onSave: qt
      };
      const Dt = (0, dt.useRef)(null),
        Qt = (0, dt.useRef)(!1),
        Ct = tt => {
          Qt.current && tt.value !== Wt.current.value && tt.value !== Dt.current && (Dt.current = tt.value, Wt.current.onSave(tt.value))
        };
      return (0, dt.useEffect)((() => {
        Kt.current && document.activeElement !== Kt.current && (Kt.current.value = jt)
      }), [jt]), (0, dt.useEffect)((() => {
        const tt = Kt.current,
          jt = () => {
            Ct(tt)
          };
        return tt.addEventListener("change", jt), () => {
          tt.removeEventListener("change", jt), Ct(tt)
        }
      }), []), (0, st.jsx)("input", {
        ref: Kt,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: jt,
        "aria-label": bt,
        onInput: () => {
          Qt.current = !0
        },
        onBlur: tt => {
          Ct(tt.currentTarget)
        }
      })
    }

    function jj(tt) {
      let {
        manage: jt
      } = tt;
      const {
        lobbyName: bt,
        shownLobbyName: dt
      } = (0, Rt.g)("connectedGame");
      return jt.state.you.canSetVisibility && null !== bt ? (0, st.jsx)(dj, {
        manage: jt,
        lobbyName: bt,
        worldCode: null !== dt && void 0 !== dt ? dt : bt
      }, bt) : (0, st.jsx)(qj, {
        manage: jt,
        lobbyName: null !== bt && void 0 !== bt ? bt : ""
      })
    }

    function bj(tt) {
      return tt.map((tt => tt.toLowerCase())).sort().join(",")
    }

    function dj(tt) {
      var jt;
      let {
        manage: bt,
        lobbyName: Kt,
        worldCode: Wt
      } = tt;
      const {
        t: Dt
      } = (0, It.J)(), {
        settings: Qt,
        loading: Ct,
        change: Jt,
        retry: Vt,
        refresh: pt
      } = (0, gt.g)(Kt), Tt = (0, ut.l)(), {
        state: rt
      } = bt, it = (0, dt.useRef)(Qt);
      it.current = Qt;
      const Rt = bj(null !== (jt = rt.whitelist) && void 0 !== jt ? jt : []),
        lt = null !== rt.whitelist;
      (0, dt.useEffect)((() => {
        const tt = it.current;
        null !== tt && (tt.visibility !== rt.visibility || lt && bj(tt.whitelist) !== Rt) && pt()
      }), [rt.visibility, Rt, lt, pt]);
      const Bt = async (tt, jt) => {
        let bt = null;
        return await Jt(tt, jt, {
          quiet: !0,
          onAnswer: tt => {
            bt = tt
          }
        }), bt
      }, Yt = (tt, jt) => {
        null !== jt && "error" in jt && bt.showStatus(tt, {
          ok: !1,
          text: [Dt(jt.error)]
        })
      }, Nt = async tt => {
        if (null === Qt || tt === Qt.visibility) return;
        (0, qt.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: tt
        });
        const jt = "whitelist" === tt ? (0, Ft.f)((0, Ft.h)(Tt.friends, Kt, rt.here.map((tt => tt.name))), (0, yt.b)(Kt), Qt.whitelist) : [],
          bt = await Bt({
            setVisibility: tt
          }, (jt => ({
            ...jt,
            visibility: tt
          })));
        Yt("mode", bt), null === bt || "error" in bt || await (async tt => {
          for (const jt of (0, Ft.l)(tt, Pt.u))
            if (!await Jt({
                whitelistAdd: jt
              }, (tt => (0, Ft.p)(tt, jt, !0)))) return !1;
          return !0
        })(jt)
      }, vt = (0, dt.useMemo)((() => {
        var tt;
        if (null === Qt) return [];
        const jt = null !== (tt = rt.whitelist) && void 0 !== tt ? tt : [];
        return [...jt.filter((tt => (0, Ft.k)(Qt.whitelist, tt))), ...Qt.whitelist.filter((tt => !(0, Ft.k)(jt, tt)))]
      }), [Qt, rt.whitelist]), Ot = bt.statusOf("mode");
      return (0, st.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, st.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, st.jsx)(ot.e, {
            label: Dt("worldSocial:whoCanJoin")
          }), null === Qt && Ct && (0, st.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, st.jsx)(nt.b, {})
          }), null === Qt && !Ct && (0, st.jsx)(zt.j, {
            className: "SmallTextLight",
            onClick: Vt,
            children: Dt("worldSocial:loadFailed")
          }), null !== Qt && (0, st.jsx)(Xt.e, {
            visibility: Qt.visibility,
            onPick: tt => {
              Nt(tt)
            }
          }), Ot && (0, st.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, st.jsx)(mt, {
              status: Ot
            })
          }), null !== Qt && "private" !== Qt.visibility && (0, st.jsx)(Et.c, {
            worldCode: Wt,
            message: null
          })]
        }), "whitelist" === (null === Qt || void 0 === Qt ? void 0 : Qt.visibility) && (0, st.jsx)(wt, {
          state: rt,
          lobbyName: Kt,
          listed: vt,
          isListed: tt => (0, Ft.k)(Qt.whitelist, tt),
          nB: (tt, jt) => {
            (0, qt.reportAnalyticsClick)(jt ? {
              id: "lobby_manage.whitelist_add",
              value: "BJ"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Bt(jt ? {
              whitelistAdd: [tt]
            } : {
              whitelistRemove: tt
            }, (bt => (0, Ft.p)(bt, [tt], jt))).then((jt => {
              Yt(`whitelist:${tt.toLowerCase()}`, jt)
            }))
          },
          zN: async tt => {
            (0, qt.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const jt = await Bt({
              whitelistAdd: [tt]
            }, (jt => (0, Ft.p)(jt, [tt], !0)));
            return null === jt ? {
              ok: !1,
              error: Dt("worldSocial:changeFailed")
            } : "error" in jt ? {
              ok: !1,
              error: Dt(jt.error)
            } : (0, Ft.k)(jt.notFound, tt) ? {
              ok: !1,
              error: Dt("lobbyManage:noPlayerCalled", {
                playerName: tt
              })
            } : {
              ok: !0
            }
          },
          statusOf: tt => bt.statusOf(`whitelist:${tt.toLowerCase()}`)
        }), "public" === (null === Qt || void 0 === Qt ? void 0 : Qt.visibility) && null !== rt.listing && (0, st.jsx)(At, {
          manage: bt,
          listing: rt.listing
        })]
      })
    }

    function qj(tt) {
      var jt;
      let {
        manage: bt,
        lobbyName: dt
      } = tt;
      const {
        t: Kt
      } = (0, It.J)(), {
        state: Wt
      } = bt, Dt = Jt(), Qt = null !== (jt = Wt.whitelist) && void 0 !== jt ? jt : [];
      return (0, st.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, st.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, st.jsx)(ot.e, {
            label: Kt("worldSocial:whoCanJoin")
          }), (0, st.jsx)("div", {
            className: "LobbyManageModeText",
            children: Kt(`worldSocial:${Wt.visibility}`)
          })]
        }), "whitelist" === Wt.visibility && Wt.you.canEditWhitelist && (0, st.jsx)(wt, {
          state: Wt,
          lobbyName: dt,
          listed: Qt,
          isListed: tt => {
            var jt;
            return null !== (jt = Dt.get(tt.toLowerCase())) && void 0 !== jt ? jt : (0, Ft.k)(Qt, tt)
          },
          nB: (tt, jt) => {
            (0, qt.reportAnalyticsClick)(jt ? {
              id: "lobby_manage.whitelist_add",
              value: "BJ"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const dt = tt.toLowerCase();
            Dt.hold(dt, jt, bt.send(jt ? {
              type: "whitelistAdd",
              names: [tt]
            } : {
              type: "whitelistRemove",
              name: tt
            }, `whitelist:${dt}`))
          },
          zN: async tt => {
            (0, qt.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const jt = await bt.send({
              type: "whitelistAdd",
              names: [tt]
            }, "whitelist-field");
            return jt.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, st.jsx)(Ht.b, {
                text: jt.message
              })
            }
          },
          statusOf: tt => bt.statusOf(`whitelist:${tt.toLowerCase()}`)
        }), "public" === Wt.visibility && null !== Wt.listing && (0, st.jsx)(At, {
          manage: bt,
          listing: Wt.listing
        })]
      })
    }
    var Kj = bt(5922),
      Wj = bt(1473);
    const Dj = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const aj = (0, dt.memo)((function(tt) {
      var jt;
      let {
        rule: bt,
        value: dt,
        status: qt,
        pending: Kt,
        hiddenNames: Wt,
        lH: Dt,
        onAction: Qt
      } = tt;
      const {
        t: Ct
      } = (0, It.J)(), Jt = tt => Dt(bt, tt), Vt = (tt, jt) => {
        Qt(bt, tt, jt)
      }, pt = St(Ct, bt.label, Wt), Tt = bt.info ? St(Ct, bt.info, Wt) : void 0, nt = bt.placeholder ? St(Ct, bt.placeholder, Wt) : void 0, ot = (null !== (jt = bt.options) && void 0 !== jt ? jt : []).map((tt => ({
        value: tt.value,
        label: St(Ct, tt.label, Wt)
      }))), rt = Math.max(0, ...ot.map((tt => function(tt) {
        let jt = 0;
        for (const bt of tt) jt += Dj.test(bt) ? 2 : 1;
        return jt
      }(tt.label)))), it = qt && (0, st.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, st.jsx)(mt, {
          status: qt
        })
      }), Rt = (0, st.jsxs)("div", {
        className: "SliderText",
        children: [pt, void 0 !== Tt && (0, st.jsx)(Wj.b, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Tt
        })]
      });
      return "toggle" === bt.kind ? (0, st.jsxs)(st.Fragment, {
        children: [(0, st.jsx)(Kj.e, {
          label: pt,
          checked: !0 === dt,
          circleInfoText: Tt,
          disabled: Kt,
          onClick: Jt
        }), it]
      }) : "choice" === bt.kind && ot.length <= 3 ? (0, st.jsxs)(st.Fragment, {
        children: [(0, st.jsx)(Kj.g, {
          label: pt,
          options: ot,
          value: String(dt),
          circleInfoText: Tt,
          onChange: Jt
        }), it]
      }) : (0, st.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Rt, "choice" === bt.kind && (0, st.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": rt
          },
          children: (0, st.jsx)(vt.e, {
            options: ot,
            value: String(dt),
            disabled: Kt,
            revealOnOpen: !0,
            onChange: tt => {
              Jt(tt.value)
            }
          })
        }), ("number" === bt.kind || "text" === bt.kind) && (0, st.jsx)(Ut, {
          value: null === dt ? "" : String(dt),
          placeholder: nt,
          ariaLabel: pt,
          onSave: tt => {
            const jt = tt.trim(),
              dt = Number(jt);
            return Jt("number" === bt.kind && "" !== jt && Number.isFinite(dt) ? dt : jt)
          }
        }), "action" === bt.kind && (0, st.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [ot.length > 3 && (0, st.jsx)(vt.e, {
            options: ot,
            value: {
              value: "",
              label: null !== nt && void 0 !== nt ? nt : pt
            },
            disabled: Kt,
            revealOnOpen: !0,
            onChange: tt => {
              Vt(tt.value)
            }
          }), ot.length > 0 && ot.length <= 3 && ot.map((tt => (0, st.jsx)(zt.j, {
            className: "SmallTextLight",
            disabled: Kt,
            onClick: () => {
              Vt(tt.value)
            },
            children: tt.label
          }, tt.value))), 0 === ot.length && (0, st.jsx)(zt.j, {
            className: "SmallTextLight",
            disabled: Kt,
            onClick: () => {
              Vt()
            },
            children: null !== nt && void 0 !== nt ? nt : pt
          })]
        }), "names" === bt.kind && (0, st.jsx)(Qj, {
          names: Array.isArray(dt) ? dt : [],
          pending: Kt,
          onAction: Vt
        }), it]
      })
    }));

    function Qj(tt) {
      let {
        names: jt,
        pending: bt,
        onAction: qt
      } = tt;
      const {
        t: Kt
      } = (0, It.J)(), Wt = (0, dt.useRef)(null), [Dt, Qt] = (0, dt.useState)(""), Ct = () => {
        const tt = Dt.trim();
        "" !== tt && (qt(tt, "add"), Wt.current && (Wt.current.value = ""), Qt(""))
      };
      return (0, st.jsxs)("div", {
        className: "LobbyManageNames",
        children: [jt.map((tt => (0, st.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, st.jsx)("span", {
            className: "LobbyManageNameText",
            children: tt
          }), (0, st.jsx)(zt.j, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Kt("lobbyManage:removeName", {
              name: tt
            }),
            disabled: bt,
            onClick: () => {
              qt(tt, "remove")
            },
            children: (0, st.jsx)(Tt.d, {
              name: "xmark"
            })
          })]
        }, tt))), (0, st.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, st.jsx)(ct.c, {
            domRef: Wt,
            placeholderText: Kt("lobbyManage:namePlaceholder"),
            ariaLabel: Kt("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: tt => {
              Qt(tt)
            },
            onEnter: Ct
          }), (0, st.jsx)(zt.j, {
            className: "SmallTextLight",
            disabled: bt || "" === Dt.trim(),
            onClick: Ct,
            children: Kt("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Cj = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function Jj(tt, jt) {
      return Cj.map((bt => {
        let {
          group: dt,
          title: qt
        } = bt;
        const Kt = tt.filter((tt => tt.group === dt && void 0 === tt.parent)).map((bt => {
          const dt = !0 === jt(bt) ? tt.filter((tt => tt.parent === bt.key)) : [];
          return {
            rule: bt,
            children: dt
          }
        }));
        return {
          group: dt,
          title: qt,
          items: Kt
        }
      }))
    }

    function Vj(tt) {
      return tt.flatMap((tt => {
        let {
          items: jt
        } = tt;
        return jt.flatMap((tt => {
          let {
            rule: jt,
            children: bt
          } = tt;
          return [jt, ...bt]
        }))
      }))
    }

    function pj(tt) {
      let {
        manage: jt,
        rowsShown: bt
      } = tt;
      const {
        t: Kt
      } = (0, It.J)(), Wt = (0, Rt.g)("hiddenPlayerNames"), {
        rules: Dt
      } = jt.state, Qt = Jt(), Ct = tt => {
        const jt = Qt.get(tt.key);
        return void 0 === jt ? tt.value : jt
      }, Vt = Jj(Dt, Ct), [pt] = (0, dt.useState)((() => Vj(Vt).map((tt => tt.key)))), Tt = bt === 1 / 0 ? null : new Set(pt.slice(0, bt)), nt = tt => null === Tt || Tt.has(tt.key), {
        hold: rt
      } = Qt, it = (0, dt.useCallback)(((tt, bt) => {
        (0, qt.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: tt.key
        });
        const dt = jt.send({
          type: "setRule",
          key: tt.key,
          value: bt
        }, `rule:${tt.key}`);
        return rt(tt.key, bt, dt), dt
      }), [jt, rt]), zt = (0, dt.useCallback)(((tt, bt, dt) => {
        (0, qt.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: tt.key
        }), jt.send({
          type: "ruleAction",
          key: tt.key,
          ...void 0 === bt ? {} : {
            arg: bt
          },
          ...void 0 === dt ? {} : {
            op: dt
          }
        }, `rule:${tt.key}`, void 0 === dt ? Kt("lobbyManage:setJustNow") : void 0)
      }), [jt, Kt]), lt = tt => {
        const bt = `rule:${tt.key}`;
        return (0, st.jsx)(aj, {
          rule: tt,
          value: Ct(tt),
          status: jt.statusOf(bt),
          pending: jt.isPending(bt),
          hiddenNames: Wt,
          lH: it,
          onAction: zt
        }, tt.key)
      };
      return (0, st.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Vt.map((tt => {
          let {
            group: jt,
            title: bt,
            items: qt
          } = tt;
          const Wt = qt.filter((tt => {
            let {
              rule: jt
            } = tt;
            return nt(jt)
          }));
          return 0 === Wt.length ? null : (0, st.jsxs)(dt.Fragment, {
            children: [(0, st.jsx)(ot.e, {
              label: Kt(bt)
            }), Wt.map((tt => {
              let {
                rule: jt,
                children: bt
              } = tt;
              return 0 === bt.length ? lt(jt) : (0, st.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [lt(jt), bt.filter(nt).map(lt)]
              }, jt.key)
            }))]
          }, jt)
        }))
      })
    }
    const Ij = {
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
      Tj = 5,
      nj = (0, dt.memo)((function(tt) {
        let {
          page: jt,
          manage: bt,
          leaderboard: qt,
          focusRequest: Kt,
          onFocused: Wt,
          ruleRowsShown: Dt
        } = tt;
        return "leaderboard" === jt ? (0, st.jsx)(dt.Suspense, {
          fallback: (0, st.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, st.jsx)(nt.b, {})
          }),
          children: qt
        }) : "joining" === jt ? (0, st.jsx)(jj, {
          manage: bt
        }) : "rules" === jt ? (0, st.jsx)(pj, {
          manage: bt,
          rowsShown: Dt
        }) : (0, st.jsx)(Zt, {
          manage: bt,
          focusRequest: Kt,
          onFocused: Wt
        })
      }));

    function oj(tt) {
      let {
        page: jt
      } = tt;
      const {
        t: bt
      } = (0, It.J)(), dt = Ij[jt];
      return (0, st.jsxs)(st.Fragment, {
        children: [(0, st.jsx)(Tt.d, {
          name: dt.icon
        }), " ", (0, st.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: bt(dt.title)
        })]
      })
    }

    function rj(tt) {
      var jt;
      const {
        t: bt
      } = (0, It.J)(), {
        pages: Kt,
        landing: Wt
      } = tt, Qt = (0, dt.useRef)(null), Ct = (0, dt.useRef)(null), Jt = (0, dt.useRef)(null), Vt = (0, dt.useRef)(new Map), [Tt, nt] = (0, dt.useState)(null), Rt = (0, dt.useRef)(Tt), zt = (0, dt.useRef)(0), [lt, Bt] = (0, dt.useState)(Kt[0]), Yt = null !== Tt && void 0 !== Tt ? Tt : Kt.includes(lt) ? lt : Kt[0], [Nt] = (0, dt.useState)(null !== (jt = null === Wt || void 0 === Wt ? void 0 : Wt.page) && void 0 !== jt ? jt : null), vt = null !== Nt && Kt.includes(Nt) ? [Nt, ...Kt.filter((tt => tt !== Nt))] : Kt, [Ot] = (0, dt.useState)((() => {
        const jt = Vj(Jj(tt.manage.state.rules, (tt => tt.value)));
        return Math.max(1, Math.ceil(jt.length / Tj))
      })), St = vt.flatMap((tt => "rules" === tt ? Array(Ot).fill(tt) : [tt])), Mt = function(tt, jt) {
        const [bt, qt] = (0, dt.useState)(tt), Kt = bt >= jt;
        return Kt && bt !== 1 / 0 && qt(1 / 0), (0, dt.useLayoutEffect)((() => {
          if (Kt) return;
          let tt = !0;
          return (0, it.c)().then((() => {
            tt && qt((tt => tt + 1))
          })), () => {
            tt = !1
          }
        }), [bt, Kt]), Kt ? 1 / 0 : bt
      }(1, St.length), Ht = St.slice(0, Mt), ct = new Set(Ht), mt = Mt < St.length, et = mt ? Ht.filter((tt => "rules" === tt)).length * Tj : 1 / 0, Ut = (0, dt.useRef)(tt.focusRequest);
      Ut.current = tt.focusRequest;
      const Gt = tt => {
          Rt.current = tt, nt(tt)
        },
        xt = () => {
          var tt, jt;
          Qt.current.style.scrollPaddingTop = `${null!==(tt=null===(jt=Jt.current)||void 0===jt?void 0:jt.offsetHeight)&&void 0!==tt?tt:0}px`
        },
        ht = tt => {
          const jt = Qt.current,
            bt = Vt.current.get(tt);
          if (void 0 === bt) return;
          const dt = document.activeElement,
            qt = Ut.current,
            Kt = null === qt ? null : bt.querySelector(`[data-lobby-manage-row="${CSS.escape(qt.name)}"]`);
          xt(), dt instanceof HTMLElement && null !== Kt && void 0 !== Kt && Kt.contains(dt) ? dt.scrollIntoView({
            block: "center"
          }) : null === bt.previousElementSibling ? jt.scrollTop = 0 : bt.scrollIntoView({
            block: "start"
          }), zt.current = jt.scrollTop
        },
        Zt = tt => {
          (0, qt.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: tt
          }), Gt(tt), ht(tt)
        },
        Pt = () => {
          var tt, jt;
          const bt = Qt.current,
            dt = bt.getBoundingClientRect().top + (null !== (tt = null === (jt = Jt.current) || void 0 === jt ? void 0 : jt.offsetHeight) && void 0 !== tt ? tt : 0),
            qt = Kt.map((tt => {
              var jt, bt;
              return (null !== (jt = null === (bt = Vt.current.get(tt)) || void 0 === bt ? void 0 : bt.getBoundingClientRect().top) && void 0 !== jt ? jt : 1 / 0) - dt
            })),
            Wt = !mt && bt.scrollTop + bt.clientHeight >= bt.scrollHeight - 1;
          Bt(Kt[(0, Dt.g)(qt, Wt)])
        },
        ut = () => {
          null !== Rt.current && (Gt(null), Pt())
        };
      (0, dt.useLayoutEffect)((() => {
        null !== Wt && Kt.includes(Wt.page) && Zt(Wt.page)
      }), [null === Wt || void 0 === Wt ? void 0 : Wt.seq]), (0, dt.useLayoutEffect)((() => {
        null === Rt.current || Kt.includes(Rt.current) || ut()
      }));
      const {
        onFocused: gt
      } = tt, Xt = (0, dt.useCallback)((tt => {
        null !== Rt.current && ht(Rt.current), gt(tt)
      }), [gt]);
      (0, dt.useLayoutEffect)((() => {
        const tt = Rt.current;
        null !== tt && (!mt || Kt.indexOf(St[Mt - 1]) < Kt.indexOf(tt)) && ht(tt)
      }), [Mt]), (0, dt.useEffect)((() => {
        const tt = new ResizeObserver((() => {
          null !== Rt.current ? ht(Rt.current) : xt()
        }));
        return tt.observe(Qt.current), tt.observe(Ct.current), () => {
          tt.disconnect()
        }
      }), []), (0, dt.useLayoutEffect)((() => {
        const tt = Jt.current,
          jt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".SegmentedToggleOptionSelected");
        jt && (tt.scrollLeft = Math.min(jt.offsetLeft, Math.max(tt.scrollLeft, jt.offsetLeft + jt.offsetWidth - tt.clientWidth)))
      }), [Yt]);
      return (0, st.jsxs)("div", {
        ref: Qt,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === Rt.current ? Pt() : Math.abs(Qt.current.scrollTop - zt.current) > 1 && ut()
        },
        onClick: tt => {
          var jt;
          null !== (jt = Jt.current) && void 0 !== jt && jt.contains(tt.target) || ut()
        },
        onFocus: tt => {
          var jt;
          const bt = null === Rt.current ? null : Vt.current.get(Rt.current);
          !bt || bt.contains(tt.target) || null !== (jt = Jt.current) && void 0 !== jt && jt.contains(tt.target) || ut()
        },
        children: [Kt.length > 1 && (0, st.jsx)("div", {
          ref: Jt,
          className: "LobbyManageChips",
          children: (0, st.jsx)(rt.d, {
            options: Kt.map((tt => ({
              value: tt,
              label: (0, st.jsx)(oj, {
                page: tt
              }),
              ariaLabel: bt(Ij[tt].title)
            }))),
            value: Yt,
            padTabs: "2",
            ariaLabel: bt("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Zt
          })
        }), (0, st.jsx)("div", {
          ref: Ct,
          className: pt()("LobbyManageInner", {
            Staging: mt
          }),
          children: Kt.filter((tt => ct.has(tt))).map((jt => {
            const bt = jt === Tt;
            return (0, st.jsxs)("section", {
              ref: tt => {
                tt ? Vt.current.set(jt, tt) : Vt.current.delete(jt)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": bt || void 0,
              children: [Kt.length > 1 && (0, st.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": bt || void 0,
                "data-pad-unavailable": bt || void 0,
                children: (0, st.jsx)(ot.e, {
                  label: (0, st.jsx)(oj, {
                    page: jt
                  })
                })
              }), (0, st.jsx)(nj, {
                page: jt,
                manage: tt.manage,
                leaderboard: tt.leaderboard,
                focusRequest: tt.focusRequest,
                onFocused: Xt,
                ruleRowsShown: "rules" === jt ? et : 1 / 0
              })]
            }, jt)
          }))
        })]
      })
    }

    function ij(tt) {
      return void 0 === (null === tt || void 0 === tt ? void 0 : tt.page) ? null : {
        page: tt.page,
        seq: tt.seq
      }
    }

    function Rj(tt) {
      let {
        leaderboard: jt
      } = tt;
      const bt = function() {
          const tt = (0, Qt.h)("lobbyManage"),
            [jt, bt] = (0, dt.useReducer)((tt => tt + 1), 0),
            [qt] = (0, dt.useState)((() => new Ct.d(bt)));
          return (0, dt.useEffect)((() => {
            const tt = qt.nextDeadline();
            if (null === tt) return;
            const jt = setTimeout((() => {
              qt.expire(Date.now()), bt()
            }), Math.max(0, tt - Date.now()));
            return () => {
              clearTimeout(jt)
            }
          })), (0, dt.useMemo)((() => null === tt ? null : {
            state: tt,
            send: (tt, jt, dt) => {
              const Kt = qt.send(tt, jt, null !== dt && void 0 !== dt ? dt : null);
              return bt(), Kt
            },
            statusOf: tt => qt.statusOf(tt, Date.now()),
            showStatus: (tt, jt) => {
              qt.show(tt, jt)
            },
            isPending: tt => qt.isPending(tt)
          }), [tt, jt, qt])
        }(),
        Jt = (0, Dt.h)((0, Kt.d)()),
        Vt = (0, Wt.l)(),
        [pt, It] = (0, dt.useState)((() => ij(Vt))),
        [Tt, nt] = (0, dt.useState)(null);
      return (0, dt.useEffect)((() => {
        null === Vt && (0, qt.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, dt.useEffect)((() => {
        null !== Vt && (It((tt => (null === tt || void 0 === tt ? void 0 : tt.seq) === Vt.seq ? tt : ij(Vt))), void 0 !== Vt.focusName && "players" === Vt.page ? nt({
          name: Vt.focusName,
          seq: Vt.seq
        }) : (0, Wt.i)(Vt.seq))
      }), [null === Vt || void 0 === Vt ? void 0 : Vt.seq]), null === bt ? null : (0, st.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, st.jsx)(rj, {
          pages: (0, Dt.d)(bt.state, Jt),
          manage: bt,
          leaderboard: jt,
          focusRequest: Tt,
          onFocused: Wt.i,
          landing: pt
        })
      })
    }
  },
  38099: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Jt,
      f: () => Qt
    });
    var dt = bt(1572),
      qt = bt(2085),
      Kt = bt(2063);
    const Wt = 1e4;
    let Dt = 0;

    function Qt(tt) {
      const jt = ++Dt;
      return new Promise((bt => {
        const Dt = jt => {
            Qt(), clearTimeout(Ct), !1 === (null === jt || void 0 === jt ? void 0 : jt.ok) && (0, dt.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: tt.type
            }), bt(jt)
          },
          Qt = qt.e.subscribe("lobbyManage", (tt => {
            const bt = function(tt, jt) {
              var bt;
              return null !== (bt = null === tt || void 0 === tt ? void 0 : tt.results.find((tt => tt.requestId === jt))) && void 0 !== bt ? bt : null
            }(tt, jt);
            null !== bt && Dt(bt)
          })),
          Ct = setTimeout((() => {
            Dt(null)
          }), Wt);
        Kt.gameBridge.send("lobbyManage", {
          ...tt,
          requestId: jt
        })
      }))
    }
    const Ct = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Jt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qt;
        this.onChange = tt, this.sendAction = jt, this.pending = new Map, this.statuses = new Map
      }
      send(tt, jt, bt) {
        var dt;
        return this.statuses.delete(jt), this.pending.set(jt, (null !== (dt = this.pending.get(jt)) && void 0 !== dt ? dt : 0) + 1), this.sendAction(tt).then((tt => {
          var dt;
          const qt = null !== tt && void 0 !== tt ? tt : {
              requestId: -1,
              ok: !1,
              message: Ct
            },
            Kt = (null !== (dt = this.pending.get(jt)) && void 0 !== dt ? dt : 1) - 1;
          Kt > 0 ? this.pending.set(jt, Kt) : this.pending.delete(jt);
          const Wt = !qt.ok || qt.message.length > 0 ? qt.message : null === bt ? null : [bt];
          return null !== Wt && this.statuses.set(jt, {
            ok: qt.ok,
            text: Wt,
            until: Date.now() + 4e3
          }), this.onChange(), qt
        }))
      }
      show(tt, jt) {
        this.statuses.set(tt, {
          ...jt,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(tt) {
        for (const [jt, bt] of this.statuses) bt.until <= tt && this.statuses.delete(jt)
      }
      nextDeadline() {
        let tt = null;
        for (const bt of this.statuses.values()) {
          var jt;
          tt = Math.min(null !== (jt = tt) && void 0 !== jt ? jt : 1 / 0, bt.until)
        }
        return tt
      }
      statusOf(tt, jt) {
        const bt = this.statuses.get(tt);
        return !bt || bt.until <= jt ? null : {
          ok: bt.ok,
          text: bt.text
        }
      }
      isPending(tt) {
        return this.pending.has(tt)
      }
    }
  },
  38105: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      c: () => Vt,
      g: () => Jt,
      k: () => Ct,
      m: () => Wt,
      q: () => dt,
      s: () => Kt
    });
    const dt = 2;

    function qt(tt, jt, bt) {
      const dt = tt.filter((tt => tt.name !== jt)),
        qt = dt.filter((tt => "none" === tt.role)).sort(((tt, jt) => jt.at - tt.at)),
        Kt = dt.filter((tt => "none" !== tt.role)).sort(((tt, jt) => bt.indexOf(tt.role) - bt.indexOf(jt.role) || jt.at - tt.at));
      return [...tt.some((tt => tt.name === jt)) && null !== jt ? [jt] : [], ...[...qt, ...Kt].map((tt => tt.name))]
    }

    function Kt(tt, jt) {
      const bt = tt.banned.map((tt => tt.name)),
        dt = new Set(bt);
      return {
        here: qt(tt.here, jt, tt.roles.map((tt => tt.role))),
        away: tt.away.filter((tt => !dt.has(tt.name))).map((tt => tt.name)),
        banned: bt
      }
    }

    function Wt(tt, jt, bt) {
      const dt = new Set([...tt.here, ...tt.away, ...tt.banned]),
        qt = Kt(jt, bt),
        Wt = jt => {
          const bt = qt[jt].filter((tt => !dt.has(tt)));
          for (const tt of bt) dt.add(tt);
          return [...tt[jt], ...bt]
        };
      return {
        here: Wt("here"),
        away: Wt("away"),
        banned: Wt("banned")
      }
    }

    function Dt(tt, jt) {
      const bt = tt.here.find((tt => tt.name === jt));
      if (bt) return {
        section: "here",
        player: bt
      };
      const dt = tt.banned.find((tt => tt.name === jt));
      if (dt) return {
        section: "banned",
        bannedAt: dt.at
      };
      const qt = tt.away.find((tt => tt.name === jt));
      return qt ? {
        section: "away",
        player: qt
      } : {
        section: "gone"
      }
    }
    const Qt = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Ct(tt) {
      const jt = tt.can.roles.filter((jt => "none" !== jt || "none" !== tt.role));
      return jt.some((jt => jt !== tt.role)) ? jt : []
    }

    function Jt(tt, jt) {
      if ("banned" === tt.section) return {
        ...Qt,
        unban: !0
      };
      if ("gone" === tt.section) return Qt;
      const {
        player: bt
      } = tt, dt = "here" === tt.section, qt = Ct(bt), Kt = dt && jt && null !== bt.gamemode && bt.can.gamemode;
      return {
        gamemode: Kt,
        roles: qt,
        fixedRole: 0 !== qt.length || "none" === bt.role && !Kt ? null : bt.role,
        kick: dt && bt.can.kick,
        ban: bt.can.ban,
        unban: !1
      }
    }

    function Vt(tt, jt) {
      return tt.here.filter((tt => tt.name !== jt && "none" === tt.role && tt.can.kick)).length
    }
  },
  38236: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Vt
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(1814),
      Dt = bt(1545),
      Qt = bt(1427),
      Ct = bt(1434),
      Jt = bt(1317);

    function Vt(tt) {
      let {
        label: jt,
        icon: bt,
        placeholder: qt,
        onSubmit: Vt
      } = tt;
      const pt = (0, dt.useRef)(null),
        [It, Tt] = (0, dt.useState)(""),
        [nt, ot] = (0, dt.useState)("Enter"),
        [rt, it] = (0, dt.useState)(null);
      (0, dt.useEffect)((() => {
        if ("Success" !== nt && "Error" !== nt) return;
        const tt = setTimeout((() => {
          "Success" === nt && pt.current && (pt.current.value = "", Tt("")), ot("Enter")
        }), "Success" === nt ? 1e3 : 4e3);
        return () => {
          clearTimeout(tt)
        }
      }), [nt]);
      const Rt = () => {
        const tt = It.trim();
        "" !== tt && "Enter" === nt && (ot("Loading"), Vt(tt).then((tt => {
          pt.current && ("error" in tt ? null === tt.error ? ot("Enter") : (it(tt.error), ot("Error")) : ot("Success"))
        })))
      };
      return (0, Jt.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: tt => {
          tt.target === pt.current && "Escape" !== tt.key && tt.stopPropagation()
        },
        children: [(0, Jt.jsxs)("div", {
          className: Kt()("AddFriendBodyOverlay", `AddFriendBodyOverlay${nt}`),
          children: ["Loading" === nt && (0, Jt.jsx)(Qt.b, {}), "Success" === nt && (0, Jt.jsx)(Ct.d, {
            name: "check"
          }), "Error" === nt && rt]
        }), (0, Jt.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Jt.jsx)(Wt.c, {
            className: "PlayerSearchInput",
            domRef: pt,
            maxLength: 32,
            placeholderText: qt,
            ariaLabel: qt,
            stopPropagation: !1,
            onValueChange: tt => {
              Tt(tt)
            },
            onEnter: Rt
          }), (0, Jt.jsxs)(Dt.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== nt || "" === It.trim(),
            onClick: Rt,
            children: [(0, Jt.jsx)(Ct.d, {
              name: bt
            }), " ", jt]
          })]
        })]
      })
    }
  },
  38219: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Vt
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(1204),
      Dt = bt(1434),
      Qt = bt(1317);
    const Ct = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Jt = ["unlisted", "public", "whitelist", "private"];

    function Vt(tt) {
      let {
        visibility: jt,
        onPick: bt
      } = tt;
      const {
        t: qt
      } = (0, Wt.J)(), Vt = (0, dt.useRef)([]);
      return (0, Qt.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": qt("worldSocial:whoCanJoin"),
        children: Jt.map(((tt, dt) => {
          const Wt = tt === jt;
          return (0, Qt.jsxs)("button", {
            ref: tt => {
              Vt.current[dt] = tt
            },
            type: "button",
            className: Kt()("WorldSocialTile", {
              WorldSocialTileSelected: Wt
            }),
            "aria-pressed": Wt,
            tabIndex: Wt ? 0 : -1,
            onKeyDown: tt => {
              ((tt, jt) => {
                const bt = "ArrowRight" === tt.key || "ArrowDown" === tt.key ? 1 : "ArrowLeft" === tt.key || "ArrowUp" === tt.key ? -1 : 0;
                var dt;
                0 !== bt && (tt.preventDefault(), null === (dt = Vt.current[(jt + bt + Jt.length) % Jt.length]) || void 0 === dt || dt.focus())
              })(tt, dt)
            },
            onClick: () => {
              bt(tt)
            },
            children: [(0, Qt.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Qt.jsx)(Dt.d, {
                name: Ct[tt]
              })
            }), (0, Qt.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Qt.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: qt(`worldSocial:${tt}`)
              }), (0, Qt.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: qt(`worldSocial:${tt}Description`)
              })]
            })]
          }, tt)
        }))
      })
    }
  },
  38228: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt
    });
    var dt = bt(1204),
      qt = bt(3728),
      Kt = bt(5088),
      Wt = bt(1317);

    function Dt(tt) {
      let {
        BJ: jt,
        children: bt,
        ...Dt
      } = tt;
      const {
        t: Qt
      } = (0, dt.J)();
      return (0, Wt.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          jt.onChange(!jt.on)
        },
        children: (0, Wt.jsx)(qt.d, {
          ...Dt,
          opensProfileCard: !1,
          children: (0, Wt.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: tt => {
              tt.stopPropagation()
            },
            children: [bt, (0, Wt.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Wt.jsx)(Kt.e, {
                checked: jt.on,
                disabled: !1,
                ariaLabel: Qt("worldSocial:letJoin", {
                  playerName: Dt.playerSocialPreview.name
                }),
                onChange: tt => {
                  jt.onChange(tt.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  38213: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Tt
    });
    var dt = bt(44),
      qt = bt(1204),
      Kt = bt(2001),
      Wt = bt(75),
      Dt = bt(16),
      Qt = bt(1572),
      Ct = bt(3753),
      Jt = bt(35339),
      Vt = bt(1545),
      pt = bt(1434),
      It = bt(1317);

    function Tt(tt) {
      let {
        worldCode: jt,
        message: bt
      } = tt;
      const {
        t: Tt
      } = (0, qt.J)(), {
        isTouchScreen: nt
      } = (0, Dt.m)(["isTouchScreen"]), ot = Wt.featureFlags.canUseInviteLinks, rt = (0, Jt.i)(ot && null === bt), [it, Rt] = (0, Ct.l)(), zt = (0, dt.useRef)(null);
      if (null !== bt) return (0, It.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, It.jsx)(pt.d, {
          name: "lock"
        }), (0, It.jsx)("span", {
          children: bt
        })]
      });
      const lt = ot ? rt : jt,
        Bt = nt && ot && (0, Ct.d)();
      return (0, It.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!ot && (0, It.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Tt("worldSocial:worldCode")
        }), (0, It.jsx)("input", {
          ref: zt,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== lt && void 0 !== lt ? lt : "",
          "aria-label": Tt(ot ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: tt => {
            tt.currentTarget.select()
          }
        }), (0, It.jsxs)(Vt.f, {
          className: "WorldSocialCopy",
          disabled: null === lt,
          onClick: () => {
            null !== lt && (0, Ct.h)(lt, {
              useShareSheet: Bt,
              onOutcome: tt => {
                if ((0, Qt.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== tt || ot ? tt : "code"
                  }), "copied" === tt) Rt();
                else if ("failed" === tt) {
                  var jt;
                  null === (jt = zt.current) || void 0 === jt || jt.focus(), Kt.l.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, It.jsx)(pt.d, {
            name: it ? "check" : Bt ? "up-from-bracket" : "copy"
          }), " ", Tt(it ? "general:copied" : Bt ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  38222: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => It,
      d: () => pt,
      e: () => Vt
    });
    var dt = bt(628),
      qt = bt(1204),
      Kt = bt(1753),
      Wt = bt(3728),
      Dt = bt(3685),
      Qt = bt(1545),
      Ct = bt(38228),
      Jt = bt(1317);

    function Vt(tt, jt) {
      var bt;
      return {
        isError: !1,
        name: tt,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== jt && void 0 !== jt ? jt : {},
        nameColour: null !== (bt = null === jt || void 0 === jt ? void 0 : jt.nameColour) && void 0 !== bt ? bt : dt.e,
        location: {
          status: "offline"
        }
      }
    }

    function pt(tt) {
      let {
        player: jt,
        isFriend: bt = !1,
        status: dt,
        showLocation: Qt = void 0 === dt,
        BJ: Vt,
        onSendFriendRequest: pt,
        actions: It,
        zIndex: Tt
      } = tt;
      const {
        t: nt
      } = (0, qt.J)();
      let ot = dt;
      null !== Vt && void 0 !== Vt && Vt.on && (ot = (0, Jt.jsxs)(Jt.Fragment, {
        children: [null !== dt && void 0 !== dt ? dt : (0, Jt.jsx)(Dt.b, {
          socialPreview: jt
        }), (0, Jt.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", nt("worldSocial:canJoin")]
        })]
      }));
      const rt = {
        playerSocialPreview: jt,
        isFriend: bt,
        hideFriendBadge: !0,
        onFriendRemoved: bt ? tt => {
          Kt.c.removeFriendFromState(tt)
        } : void 0,
        status: ot,
        showLocation: Qt,
        onSendFriendRequest: pt,
        zIndex: Tt
      };
      return Vt ? (0, Jt.jsx)(Ct.d, {
        ...rt,
        BJ: Vt,
        children: It
      }) : (0, Jt.jsx)(Wt.d, {
        ...rt,
        opensProfileCard: !1,
        children: It || void 0
      })
    }

    function It(tt) {
      let {
        row: jt,
        BJ: bt,
        canInvite: dt,
        invited: Kt,
        onInvite: Wt,
        zIndex: Dt
      } = tt;
      const {
        t: Ct
      } = (0, qt.J)(), Vt = "online" === jt.place ? Qt.f : Qt.j;
      return (0, Jt.jsx)(pt, {
        player: jt.friend,
        isFriend: !0,
        status: "here" === jt.place ? Ct("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        BJ: bt,
        zIndex: Dt,
        actions: dt && (0, Jt.jsx)(Vt, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Kt,
          onClick: Wt,
          ariaLabel: `${Ct("worldSocial:invite")} ${jt.friend.name}`,
          children: Ct(Kt ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  38206: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Qt,
      f: () => Wt,
      g: () => Ct
    });
    var dt = bt(44),
      qt = bt(5329),
      Kt = bt(2001);

    function Wt(tt) {
      const jt = {
        lobbyName: tt,
        answer: null,
        response: qt.c.getSocialSettings(tt)
      };
      return jt.response.then((tt => {
        jt.answer = tt
      })), jt
    }
    const Dt = new Map;

    function Qt(tt) {
      Dt.set(tt.lobbyName, tt)
    }

    function Ct(tt) {
      const [jt] = (0, dt.useState)((() => function(tt) {
        var jt;
        const bt = null !== (jt = Dt.get(tt)) && void 0 !== jt ? jt : null;
        return null !== bt && void 0 !== bt && bt.answer && "error" in bt.answer ? null : bt
      }(tt))), [bt, Wt] = (0, dt.useState)((() => null !== jt && void 0 !== jt && jt.answer && "settings" in jt.answer ? jt.answer.settings : null)), [Qt, Ct] = (0, dt.useState)(!0), [Jt, Vt] = (0, dt.useState)(null !== bt), pt = (0, dt.useRef)(bt);
      pt.current = bt;
      const It = (0, dt.useRef)(0),
        Tt = (0, dt.useRef)(0),
        nt = (0, dt.useRef)(!1),
        ot = (0, dt.useRef)(!0),
        rt = (0, dt.useCallback)((async jt => {
          const bt = ++It.current,
            dt = await (null !== jt && void 0 !== jt ? jt : qt.c.getSocialSettings(tt));
          ot.current && bt === It.current && (Vt(!0), Ct(!1), "error" in dt || Wt(dt.settings))
        }), [tt]),
        it = (0, dt.useCallback)((() => {
          Ct(!0), rt()
        }), [rt]),
        Rt = (0, dt.useCallback)((() => {
          Tt.current > 0 ? nt.current = !0 : rt()
        }), [rt]);
      (0, dt.useEffect)((() => (ot.current = !0, Dt.delete(tt), Ct(!0), rt(null === jt || void 0 === jt ? void 0 : jt.response), () => {
        ot.current = !1
      })), [rt, tt, jt]);
      const zt = tt => {
        It.current++, Ct(!1), pt.current = tt, Wt(tt)
      };
      return {
        settings: bt,
        loading: Qt,
        answered: Jt,
        retry: it,
        refresh: Rt,
        change: async function(jt, bt) {
          let {
            quiet: dt = !1,
            onAnswer: Wt
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Dt = pt.current;
          if (null === Dt) return !1;
          zt(bt(Dt)), Tt.current > 0 && (nt.current = !0), Tt.current++;
          const Qt = await qt.c.setSocialSettings(tt, jt);
          Tt.current--;
          const Ct = !("error" in Qt);
          if (!ot.current) return Ct;
          if (null === Wt || void 0 === Wt || Wt(Qt), dt);
          else if ("error" in Qt) Kt.l.showMessage({
            translationKey: Qt.error
          });
          else
            for (const tt of Qt.notFound) Kt.l.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: tt
              }
            });
          if (Tt.current > 0) return Ct;
          const Jt = nt.current;
          return nt.current = !1, !Jt && "settings" in Qt ? zt(Qt.settings) : (Jt || zt(Dt), rt()), Ct
        }
      }
    }
  },
  38244: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      f: () => Kt
    });
    var dt = bt(142);
    const qt = new Map;

    function Kt(tt, jt) {
      var bt;
      const dt = null !== (bt = qt.get(tt)) && void 0 !== bt ? bt : new Map;
      dt.set(jt, Date.now()), qt.set(tt, dt)
    }

    function Wt(tt) {
      const jt = qt.get(tt);
      if (!jt) return [];
      const bt = Date.now();
      for (const [qt, Kt] of jt) bt - Kt >= dt.r && jt.delete(qt);
      return [...jt.keys()]
    }
  },
  38209: (tt, jt, bt) => {
    function dt(tt, jt) {
      const bt = jt.toLowerCase();
      for (const dt of tt)
        if (dt.toLowerCase() === bt) return !0;
      return !1
    }

    function qt(tt, jt, bt) {
      const qt = [],
        Kt = [],
        Wt = [];
      for (const Dt of tt) !Dt.isError && Dt.name && ("inGame" === Dt.location.status && Dt.location.inLobbyName === jt || dt(bt, Dt.name) ? Kt.push({
        friend: Dt,
        place: "here"
      }) : "offline" === Dt.location.status ? Wt.push({
        friend: Dt,
        place: "offline"
      }) : qt.push({
        friend: Dt,
        place: "online"
      }));
      return [...qt, ...Kt, ...Wt]
    }

    function Kt(tt, jt, bt) {
      const qt = [],
        Kt = tt.flatMap((tt => "here" === tt.place ? [tt.friend.name] : []));
      for (const Wt of [...Kt, ...jt]) dt(qt, Wt) || dt(bt, Wt) || qt.push(Wt);
      return qt
    }

    function Wt(tt, jt) {
      return null === tt || void 0 === tt || !tt.canManage || dt(tt.whitelist, jt) ? "none" : "whitelist" === tt.visibility ? "required" : "quiet"
    }

    function Dt(tt) {
      if (null === tt) return !0;
      const {
        visibility: jt
      } = tt;
      return "public" === jt || "unlisted" === jt || "whitelist" === jt && tt.canManage
    }

    function Qt(tt, jt, bt) {
      if (bt) {
        const bt = jt.filter((jt => !dt(tt.whitelist, jt)));
        return {
          ...tt,
          whitelist: [...tt.whitelist, ...bt]
        }
      }
      return {
        ...tt,
        whitelist: tt.whitelist.filter((tt => !dt(jt, tt)))
      }
    }

    function Ct(tt, jt) {
      const bt = [];
      for (let dt = 0; dt < tt.length; dt += jt) bt.push(tt.slice(dt, dt + jt));
      return bt
    }
    bt.d(jt, {
      c: () => Dt,
      f: () => Kt,
      h: () => qt,
      k: () => dt,
      l: () => Ct,
      n: () => Wt,
      p: () => Qt
    })
  },
  38463: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(44),
      qt = bt(3364);

    function Kt() {
      const tt = (0, qt.h)("lobbyLeaderboardInfo");
      return (0, dt.useMemo)((() => function(tt) {
        if (null === tt) return null;
        const jt = Object.entries(tt),
          bt = jt.filter((tt => {
            let [, jt] = tt;
            return void 0 !== jt
          }));
        if (bt.length === jt.length) return tt;
        const dt = Object.fromEntries(bt),
          qt = Object.keys(tt).filter((tt => !Object.hasOwn(dt, tt)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${qt.join(", ")}`), dt
      }(tt)), [tt])
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);