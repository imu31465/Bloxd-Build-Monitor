export const id = 295;
export const ids = [295];
export const modules = {
  45512: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      LobbyManageView: () => mw
    });
    var us = Gs(67),
      ns = Gs(1781),
      cs = Gs(41013),
      Es = Gs(3911),
      Ks = Gs(3917),
      bs = Gs(3882),
      os = Gs(40496);

    function Zs() {
      const [ss, ws] = (0, us.useState)(new Map);
      return {
        get: ws => ss.get(ws),
        hold: (0, us.useCallback)(((ss, Gs, us) => {
          ws((ws => new Map(ws).set(ss, Gs))), us.then((() => {
            ws((ws => {
              const Gs = new Map(ws);
              return Gs.delete(ss), Gs
            }))
          }))
        }), [])
      }
    }
    var Us = Gs(1294),
      Ps = Gs.n(Us),
      xs = Gs(1389),
      qs = Gs(1656),
      ks = Gs(1749),
      Qs = Gs(4938),
      Ms = Gs(4546),
      ls = Gs(5767);
    var Cs = Gs(2365),
      ms = Gs(1733),
      gs = Gs(40500),
      rs = Gs(4802),
      Ds = Gs(4944),
      ys = Gs(40750),
      Fs = Gs(5450),
      zs = Gs(418);

    function Os(ss, ws, Gs) {
      return ws.map((ws => {
        if ("string" === typeof ws) return ws;
        const us = "str" in ws ? ws.str : ws;
        return "string" === typeof us ? us : "entityName" in us ? us.entityName : "translationKey" in us ? ss(us.translationKey, (0, xs.u)(us.params, Gs)) : ""
      })).join("")
    }

    function Is(ss, ws, Gs, us, ns) {
      return ns - us < 6e4 ? ss(`${Gs}JustNow`) : ss(Gs, {
        time: (0, zs.jb)((0, xs.s)(ws, Gs), us, ns)
      })
    }
    var es = Gs(2277),
      Bs = Gs(2034),
      Hs = Gs(1481);

    function Ts(ss) {
      let {
        status: ws
      } = ss;
      return (0, Hs.jsx)("span", {
        className: Ps()("LobbyManageStatus", {
          LobbyManageStatusRefused: !ws.ok
        }),
        children: (0, Hs.jsx)(es.b, {
          text: ws.text
        })
      })
    }

    function hs(ss) {
      let {
        names: ws,
        cap: Gs,
        filterFrom: ns,
        moreLabel: cs,
        reveal: Es = null,
        renderRow: Ks
      } = ss;
      const {
        t: bs
      } = (0, xs.B)(), [os, Zs] = (0, us.useState)(!1), [Us, Ps] = (0, us.useState)(""), ks = os || null !== Es && ws.indexOf(Es) >= Gs, Ms = (ks || ws.length <= Gs) && null !== ns && ws.length > ns, ls = Us.trim().toLowerCase();
      let Cs = ks ? ws : ws.slice(0, Gs);
      return Ms && "" !== ls && (Cs = Cs.filter((ss => ss.toLowerCase().includes(ls)))), (0, Hs.jsxs)(Hs.Fragment, {
        children: [Ms && (0, Hs.jsx)(Bs.c, {
          className: "LobbyManageFilter",
          placeholderText: bs("lobbyManage:findName"),
          ariaLabel: bs("lobbyManage:findName"),
          onValueChange: ss => {
            Ps(ss)
          }
        }), Cs.length > 0 && (0, Hs.jsx)("div", {
          className: "PlayerRows",
          children: Cs.map(((ss, ws) => Ks(ss, Cs.length - ws)))
        }), !ks && ws.length > Gs && (0, Hs.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Hs.jsx)(Qs.e, {
            label: (0, Hs.jsxs)(Hs.Fragment, {
              children: [cs, " ", (0, Hs.jsx)(qs.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Zs(!0)
            }
          })
        })]
      })
    }

    function Ss(ss) {
      let {
        value: ws,
        placeholder: Gs,
        ariaLabel: ns,
        maxLength: cs,
        wide: Es = !1,
        onSave: Ks
      } = ss;
      const bs = (0, us.useRef)(null),
        [os, Zs] = (0, us.useState)(0),
        Us = (0, us.useRef)(!0),
        xs = (0, us.useRef)(null),
        qs = (0, us.useRef)({
          value: ws,
          onSave: Ks
        });
      qs.current = {
        value: ws,
        onSave: Ks
      };
      const ks = () => {
        const ss = xs.current;
        xs.current = null, null !== ss && ss !== qs.current.value && qs.current.onSave(ss).then((() => {
          Us.current && Zs((ss => ss + 1))
        }))
      };
      return (0, us.useEffect)((() => {
        null === xs.current && bs.current && (bs.current.value = ws)
      }), [ws, os]), (0, us.useEffect)((() => () => {
        Us.current = !1, ks()
      }), []), (0, Hs.jsx)("div", {
        className: Ps()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Es
        }),
        onBlur: ks,
        children: (0, Hs.jsx)(Bs.c, {
          domRef: bs,
          defaultValue: ws,
          placeholderText: Gs,
          ariaLabel: ns,
          maxLength: cs,
          onValueChange: ss => {
            xs.current = ss
          },
          onEnter: ks
        })
      })
    }
    const ts = ["mod", "coOwner"],
      Rs = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function Ws(ss) {
      var ws, Gs, cs;
      let {
        name: Es,
        place: Ks,
        openedIn: bs,
        isYou: os,
        manage: Us,
        hiddenNames: Ps,
        zIndex: ks
      } = ss;
      const {
        t: Qs,
        selectedLanguage: Ms
      } = (0, xs.B)(), [ls, Cs] = (0, us.useState)(null), {
        state: zs
      } = Us, es = `player:${Es}`, Bs = (0, gs.l)(Ks, null !== zs.gamemodes), hs = Us.statusOf(es), Ss = Us.isPending(es), Ws = Zs(), Vs = Date.now(), Ls = ss => {
        var ws, Gs;
        return null !== (ws = null === (Gs = (ss => zs.roles.find((ws => ws.role === ss)))(ss)) || void 0 === Gs ? void 0 : Gs.label) && void 0 !== ws ? ws : ss
      }, ps = ss => {
        const ws = Rs[ss];
        return void 0 === ws ? void 0 : Qs(ws)
      }, vs = "here" === Ks.section || "away" === Ks.section ? Ks.player : null, Ys = null !== (ws = Ws.get("role")) && void 0 !== ws ? ws : null === vs || void 0 === vs ? void 0 : vs.role, as = "here" === Ks.section ? Ks.player.id : null, {
        playerSocialPreview: fs,
        isFriend: Ns
      } = null === as ? {
        playerSocialPreview: (0, ys.i)(Es, null),
        isFriend: !1
      } : (0, Ds.h)(as, Es), Xs = function() {
        Us.send(...arguments)
      }, As = (ss, ws) => {
        Ws.hold("role", ss, Us.send({
          type: "setRole",
          name: Es,
          role: ss
        }, es, ws))
      };
      let ds = null;
      if ("ban" === (null === ls || void 0 === ls ? void 0 : ls.kind)) ds = Qs("lobbyManageEntry:banConfirm", {
        playerName: Es
      });
      else if ("role" === (null === ls || void 0 === ls ? void 0 : ls.kind)) {
        var is;
        ds = `${Qs("lobbyManage:roleConfirm",{playerName:Es,role:Ls(ls.role)})} ${null!==(is=ps(ls.role))&&void 0!==is?is:""}`
      } else if (hs) ds = (0, Hs.jsx)(Ts, {
        status: hs
      });
      else if (os) ds = Qs("lobbyManage:you");
      else if ("here" === Ks.section) "none" === Ks.player.role && Vs - Ks.player.at < 6e5 && (ds = Is(Qs, Ms.code, "lobbyManage:joinedAgo", Ks.player.at, Vs));
      else if ("away" === Ks.section) {
        if (Ks.player.at > 0) {
          const ss = "kicked" === Ks.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          ds = Is(Qs, Ms.code, ss, Ks.player.at, Vs)
        }
      } else "banned" === Ks.section ? null !== Ks.bannedAt && (ds = Is(Qs, Ms.code, "lobbyManage:bannedAgo", Ks.bannedAt, Vs)) : "banned" === bs && (ds = Qs("lobbyManageEntry:unbanned"));
      return (0, Hs.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Es,
        children: (0, Hs.jsxs)(rs.e, {
          playerSocialPreview: fs,
          isFriend: Ns,
          status: ds,
          opensProfileCard: !os && (0, Ds.k)(!0, Es, Ps),
          zIndex: ks,
          children: [null !== ls && (0, Hs.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === ls.kind && (0, Hs.jsxs)(ms.X, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Cs(null), Xs({
                  type: "ban",
                  name: Es
                }, es)
              },
              children: [(0, Hs.jsx)(qs.e, {
                name: "gavel"
              }), (0, Hs.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Qs("lobbyManageEntry:ban")
              })]
            }), "role" === ls.kind && (0, Hs.jsx)(ms.h, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: ls.role
              },
              onClick: () => {
                Cs(null), As(ls.role)
              },
              children: Qs("lobbyManage:makeRole", {
                role: Ls(ls.role)
              })
            }), (0, Hs.jsx)(ms.k, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Cs(null)
              },
              children: Qs("general:cancel")
            })]
          }), null === ls && (0, Hs.jsxs)(Hs.Fragment, {
            children: [(0, Hs.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Bs.gamemode && null !== vs && (0, Hs.jsx)(Fs.b, {
                options: (null !== (Gs = zs.gamemodes) && void 0 !== Gs ? Gs : []).map((ss => ({
                  value: ss.value,
                  label: Os(Qs, ss.label, Ps)
                }))),
                value: null !== (cs = Ws.get("gamemode")) && void 0 !== cs ? cs : vs.gamemode,
                disabled: Ss,
                revealOnOpen: !0,
                onChange: ss => {
                  (0, ns.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ss.value
                  }), Ws.hold("gamemode", ss.value, Us.send({
                    type: "setGamemode",
                    name: Es,
                    gamemode: ss.value
                  }, es))
                }
              }), Bs.roles.length > 0 && null !== vs && (0, Hs.jsx)(Fs.b, {
                options: [...zs.roles].reverse().filter((ss => Bs.roles.includes(ss.role))).map((ss => ({
                  value: ss.role,
                  label: ss.label
                }))),
                value: "none" === Ys ? void 0 : Ys,
                placeholder: Qs("lobbyManageEntry:giveRole"),
                disabled: Ss,
                revealOnOpen: !0,
                onChange: ss => {
                  var ws;
                  (ws = ss.value) !== (null === vs || void 0 === vs ? void 0 : vs.role) && (ts.includes(ws) ? Cs({
                    kind: "role",
                    role: ws
                  }) : ((0, ns.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: ws
                  }), As(ws, ps(ws))))
                }
              }), null !== Bs.fixedRole && (0, Hs.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Ls(Bs.fixedRole)
              })]
            }), (0, Hs.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Bs.kick && (0, Hs.jsxs)(ms.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Qs("lobbyManageEntry:kick")} ${Es}`,
                disabled: Ss,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Xs({
                    type: "kick",
                    name: Es
                  }, es)
                },
                children: [(0, Hs.jsx)(qs.e, {
                  name: "person-falling-burst"
                }), (0, Hs.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Qs("lobbyManageEntry:kick")
                })]
              }), Bs.ban && (0, Hs.jsxs)(ms._, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Qs("lobbyManageEntry:ban")} ${Es}`,
                disabled: Ss,
                padDestructive: !0,
                onClick: () => {
                  Cs({
                    kind: "ban"
                  })
                },
                children: [(0, Hs.jsx)(qs.e, {
                  name: "gavel"
                }), (0, Hs.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Qs("lobbyManageEntry:ban")
                })]
              }), Bs.unban && (0, Hs.jsxs)(ms.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Qs("lobbyManageEntry:unban")} ${Es}`,
                disabled: Ss,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Xs({
                    type: "unban",
                    name: Es
                  }, es)
                },
                children: [(0, Hs.jsx)(qs.e, {
                  name: "user-unlock"
                }), (0, Hs.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Qs("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function Vs(ss) {
      var ws, Gs, ns, cs;
      let {
        manage: Es,
        focusRequest: Ks,
        onFocused: bs
      } = ss;
      const {
        t: os
      } = (0, xs.B)(), Zs = (0, Cs.f)("players"), Us = (0, Cs.f)("hiddenPlayerNames"), Ps = (0, us.useRef)(null), {
        state: ks
      } = Es, Ms = null === Zs.localId ? null : null !== (ws = null === (Gs = Zs.byId[Zs.localId]) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== ws ? ws : null, [ls] = (0, us.useState)((() => (0, gs.A)(ks, Ms))), rs = (0, gs.t)(ls, ks, Ms), [Ds, ys] = (0, us.useState)(!1), Fs = (0, gs.h)(ks, Ms), zs = Es.statusOf("kickAll");
      (0, us.useEffect)((() => {
        var ss, ws;
        if (null === Ks) return;
        const Gs = null === (ss = Ps.current) || void 0 === ss ? void 0 : ss.querySelector(`[data-lobby-manage-row="${CSS.escape(Ks.name)}"]`);
        null === Gs || void 0 === Gs || Gs.scrollIntoView({
          block: "center"
        }), null === Gs || void 0 === Gs || null === (ws = Gs.querySelector(".ProfilePreview")) || void 0 === ws || ws.focus({
          preventScroll: !0
        }), bs(Ks.seq)
      }), [null === Ks || void 0 === Ks ? void 0 : Ks.seq]);
      const Os = ss => (ws, Gs) => (0, Hs.jsx)(Ws, {
        name: ws,
        place: (0, gs.e)(ks, ws),
        openedIn: ss,
        isYou: ws === Ms,
        manage: Es,
        hiddenNames: Us,
        zIndex: Gs
      }, ws);
      return (0, Hs.jsxs)("div", {
        ref: Ps,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [rs.here.length > 0 && (0, Hs.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Hs.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Hs.jsx)(Qs.e, {
              label: os("lobbyManage:here"),
              meta: ks.here.length
            }), Fs >= gs.w && !Ds && (0, Hs.jsxs)(ms._, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Es.isPending("kickAll"),
              onClick: () => {
                ys(!0)
              },
              children: [(0, Hs.jsx)(qs.e, {
                name: "person-falling-burst"
              }), " ", os("lobbyManage:kickAll")]
            })]
          }), Ds && Fs >= gs.w && (0, Hs.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Hs.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: os("lobbyManage:kickAllConfirm", {
                count: Fs
              })
            }), (0, Hs.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Hs.jsx)(ms.X, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  ys(!1), Es.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: os("lobbyManage:kickAll")
              }), (0, Hs.jsx)(ms.k, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  ys(!1)
                },
                children: os("general:cancel")
              })]
            })]
          }), zs && (0, Hs.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Hs.jsx)(Ts, {
              status: zs
            })
          }), (0, Hs.jsx)(hs, {
            names: rs.here,
            cap: rs.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: Os("here")
          })]
        }), rs.away.length > 0 && (0, Hs.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Hs.jsx)(Qs.e, {
            label: os("lobbyManage:notHere"),
            meta: rs.away.length
          }), (0, Hs.jsx)(hs, {
            names: rs.away,
            cap: 5,
            filterFrom: null,
            moreLabel: os("lobbyManage:allCount", {
              count: rs.away.length
            }),
            reveal: null !== (ns = null === Ks || void 0 === Ks ? void 0 : Ks.name) && void 0 !== ns ? ns : null,
            renderRow: Os("away")
          })]
        }), rs.banned.length > 0 && (0, Hs.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Hs.jsx)(Qs.e, {
            label: os("lobbyManage:banned"),
            meta: rs.banned.length
          }), (0, Hs.jsx)(hs, {
            names: rs.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: os("lobbyManage:allCount", {
              count: rs.banned.length
            }),
            reveal: null !== (cs = null === Ks || void 0 === Ks ? void 0 : Ks.name) && void 0 !== cs ? cs : null,
            renderRow: Os("banned")
          })]
        })]
      })
    }
    var Ls = Gs(6450),
      ps = Gs(1941),
      vs = Gs(40725),
      Ys = Gs(40744),
      as = Gs(40739),
      fs = Gs(40731),
      Ns = Gs(2693),
      Xs = Gs(40756),
      As = Gs(40764);

    function ds(ss) {
      const ws = new Set;
      for (const Gs of ss) ws.add(Gs.toLowerCase());
      return ws
    }

    function is(ss) {
      var ws, Gs;
      let {
        state: ns,
        lobbyName: cs,
        listed: Es,
        isListed: Ks,
        mC: bs,
        uF: os,
        statusOf: Zs
      } = ss;
      const {
        t: Us,
        selectedLanguage: Ps
      } = (0, xs.B)(), qs = (0, ps.n)(), ks = (0, Cs.f)("players"), Ms = null === ks.localId ? null : null !== (ws = null === (Gs = ks.byId[ks.localId]) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== ws ? ws : null, ls = (0, us.useMemo)((() => (0, fs.d)(qs.friends, cs, ns.here.map((ss => ss.name)))), [qs.friends, cs, ns.here]), ms = new Map(ls.map((ss => [ss.friend.name.toLowerCase(), ss]))), gs = function(ss) {
        let {
          refused: ws,
          listed: Gs,
          here: us,
          friends: ns,
          excluded: cs
        } = ss;
        const Es = ds(cs),
          Ks = ss => ss.filter((ss => {
            const ws = ss.toLowerCase();
            return !Es.has(ws) && (Es.add(ws), !0)
          }));
        return {
          added: [],
          refused: Ks(ws),
          listed: Ks(Gs),
          suggested: Ks([...us, ...ns])
        }
      }({
        refused: ns.refused.map((ss => ss.name)),
        listed: Es,
        here: ns.here.map((ss => ss.name)),
        friends: ls.flatMap((ss => "here" === ss.place ? [] : [ss.friend.name])),
        excluded: [...null === Ms ? [] : [Ms], ...[...ns.here, ...ns.away].flatMap((ss => "none" === ss.role || (0, fs.g)(Es, ss.name) ? [] : [ss.name]))]
      }), [rs] = (0, us.useState)(gs), [Fs, zs] = (0, us.useState)([]), Os = function(ss, ws, Gs) {
        const us = ds(Gs),
          ns = ds([...Gs, ...ss.refused, ...ss.listed, ...ss.suggested]),
          cs = Gs => [...ss[Gs].filter((ss => !us.has(ss.toLowerCase()))), ...ws[Gs].filter((ss => {
            const ws = ss.toLowerCase();
            return !ns.has(ws) && (ns.add(ws), !0)
          }))];
        return {
          added: [...Gs],
          refused: cs("refused"),
          listed: cs("listed"),
          suggested: cs("suggested")
        }
      }(rs, gs, Fs), es = (ss, ws) => {
        var Gs, us;
        const cs = ss.toLowerCase(),
          Es = ms.get(cs),
          os = ns.here.find((ss => ss.name.toLowerCase() === cs)),
          xs = ns.refused.find((ss => ss.name.toLowerCase() === cs)),
          qs = null !== (Gs = null === Zs || void 0 === Zs ? void 0 : Zs(ss)) && void 0 !== Gs ? Gs : null;
        let ks = null;
        qs ? ks = (0, Hs.jsx)(Ts, {
          status: qs
        }) : xs ? ks = Is(Us, Ps.code, "lobbyManage:triedToJoinAgo", xs.at, Date.now()) : Es && os ? ks = Us("lobbyManage:friendHere") : Es ? ks = "online" === Es.place ? Us("lobbyManage:friendOnline") : Us("lobbyManage:friend") : os && (ks = Us("lobbyManage:hereStatus"));
        let Qs = null !== (us = null === Es || void 0 === Es ? void 0 : Es.friend) && void 0 !== us ? us : (0, ys.i)(ss, null);
        return !Es && null !== os && void 0 !== os && os.id && (Qs = (0, Ds.h)(os.id, os.name).playerSocialPreview), (0, Hs.jsx)(Xs.c, {
          playerSocialPreview: Qs,
          isFriend: void 0 !== Es,
          hideFriendBadge: !0,
          status: ks,
          zIndex: ws,
          vo: {
            on: Ks(ss),
            onChange: ws => {
              bs(ss, ws)
            }
          }
        }, cs)
      }, Bs = [...Os.added, ...Os.refused];
      return (0, Hs.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, Hs.jsx)(Qs.e, {
          label: Us("worldSocial:whitelist"),
          meta: Es.length
        }), (0, Hs.jsx)(As.d, {
          label: Us("lobbyManage:add"),
          icon: "user-check",
          placeholder: Us("socialBar:enterPlayerName"),
          onSubmit: async ss => {
            const ws = await os(ss);
            return ws.ok && zs((ws => [ss, ...ws])), ws
          }
        }), Bs.length > 0 && (0, Hs.jsx)("div", {
          className: "PlayerRows",
          children: Bs.map(((ss, ws) => es(ss, Bs.length - ws)))
        }), (0, Hs.jsx)(hs, {
          names: Os.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Us("lobbyManage:allOnWhitelist", {
            count: Os.listed.length
          }),
          renderRow: es
        }), (0, Hs.jsx)(hs, {
          names: Os.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Us("lobbyManage:allCount", {
            count: Os.suggested.length
          }),
          renderRow: es
        })]
      })
    }

    function sw(ss) {
      let {
        manage: ws,
        listing: Gs
      } = ss;
      const {
        t: us
      } = (0, xs.B)(), cs = (ss, Gs) => ((0, ns.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ss
      }), ws.send({
        type: "setListing",
        field: ss,
        value: Gs
      }, `listing:${ss}`)), Es = ss => {
        const Gs = ws.statusOf(`listing:${ss}`);
        return Gs && !Gs.ok && (0, Hs.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Hs.jsx)(Ts, {
            status: Gs
          })
        })
      };
      return (0, Hs.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Hs.jsx)(Qs.e, {
          label: us("lobbyManage:inWorldsList")
        }), (0, Hs.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Hs.jsx)("div", {
            className: "SliderText",
            children: us("lobbyManage:description")
          }), (0, Hs.jsx)(Ss, {
            value: Gs.description,
            ariaLabel: us("lobbyManage:description"),
            wide: !0,
            onSave: ss => cs("description", ss)
          })]
        }), Es("description"), (0, Hs.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Hs.jsx)("div", {
            className: "SliderText",
            children: us("lobbyManage:emojis")
          }), (0, Hs.jsx)(Ss, {
            value: Gs.emojis,
            ariaLabel: us("lobbyManage:emojis"),
            onSave: ss => cs("emojis", ss)
          })]
        }), Es("emojis"), (0, Hs.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Hs.jsx)("div", {
            className: "SliderText",
            children: us("lobbyManage:colour")
          }), (0, Hs.jsx)(ww, {
            value: Gs.colour,
            ariaLabel: us("lobbyManage:colour"),
            onSave: ss => {
              cs("colour", ss)
            }
          })]
        }), Es("colour")]
      })
    }

    function ww(ss) {
      let {
        value: ws,
        ariaLabel: Gs,
        onSave: ns
      } = ss;
      const cs = (0, us.useRef)(null),
        Es = (0, us.useRef)({
          value: ws,
          onSave: ns
        });
      Es.current = {
        value: ws,
        onSave: ns
      };
      const Ks = (0, us.useRef)(null),
        bs = (0, us.useRef)(!1),
        os = ss => {
          bs.current && ss.value !== Es.current.value && ss.value !== Ks.current && (Ks.current = ss.value, Es.current.onSave(ss.value))
        };
      return (0, us.useEffect)((() => {
        cs.current && document.activeElement !== cs.current && (cs.current.value = ws)
      }), [ws]), (0, us.useEffect)((() => {
        const ss = cs.current,
          ws = () => {
            os(ss)
          };
        return ss.addEventListener("change", ws), () => {
          ss.removeEventListener("change", ws), os(ss)
        }
      }), []), (0, Hs.jsx)("input", {
        ref: cs,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: ws,
        "aria-label": Gs,
        onInput: () => {
          bs.current = !0
        },
        onBlur: ss => {
          os(ss.currentTarget)
        }
      })
    }

    function Gw(ss) {
      let {
        manage: ws
      } = ss;
      const {
        lobbyName: Gs,
        shownLobbyName: us
      } = (0, Cs.f)("connectedGame");
      return ws.state.you.canSetVisibility && null !== Gs ? (0, Hs.jsx)(nw, {
        manage: ws,
        lobbyName: Gs,
        worldCode: null !== us && void 0 !== us ? us : Gs
      }, Gs) : (0, Hs.jsx)(Ew, {
        manage: ws,
        lobbyName: null !== Gs && void 0 !== Gs ? Gs : ""
      })
    }

    function uw(ss) {
      return ss.map((ss => ss.toLowerCase())).sort().join(",")
    }

    function nw(ss) {
      var ws;
      let {
        manage: Gs,
        lobbyName: cs,
        worldCode: Es
      } = ss;
      const {
        t: Ks
      } = (0, xs.B)(), {
        settings: bs,
        loading: os,
        change: Zs,
        retry: Us,
        refresh: Ps
      } = (0, vs.f)(cs), qs = (0, ps.n)(), {
        state: Ms
      } = Gs, ls = (0, us.useRef)(bs);
      ls.current = bs;
      const Cs = uw(null !== (ws = Ms.whitelist) && void 0 !== ws ? ws : []),
        gs = null !== Ms.whitelist;
      (0, us.useEffect)((() => {
        const ss = ls.current;
        null !== ss && (ss.visibility !== Ms.visibility || gs && uw(ss.whitelist) !== Cs) && Ps()
      }), [Ms.visibility, Cs, gs, Ps]);
      const rs = async (ss, ws) => {
        let Gs = null;
        return await Zs(ss, ws, {
          quiet: !0,
          onAnswer: ss => {
            Gs = ss
          }
        }), Gs
      }, Ds = (ss, ws) => {
        null !== ws && "error" in ws && Gs.showStatus(ss, {
          ok: !1,
          text: [Ks(ws.error)]
        })
      }, ys = async ss => {
        if (null === bs || ss === bs.visibility) return;
        (0, ns.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ss
        });
        const ws = "whitelist" === ss ? (0, fs.c)((0, fs.d)(qs.friends, cs, Ms.here.map((ss => ss.name))), Ns.i.getRecentlyInvited(cs), bs.whitelist) : [],
          Gs = await rs({
            setVisibility: ss
          }, (ws => ({
            ...ws,
            visibility: ss
          })));
        Ds("mode", Gs), null === Gs || "error" in Gs || await (async ss => {
          for (const ws of (0, fs.i)(ss, Ls.y))
            if (!await Zs({
                whitelistAdd: ws
              }, (ss => (0, fs.n)(ss, ws, !0)))) return !1;
          return !0
        })(ws)
      }, Fs = (0, us.useMemo)((() => {
        var ss;
        if (null === bs) return [];
        const ws = null !== (ss = Ms.whitelist) && void 0 !== ss ? ss : [];
        return [...ws.filter((ss => (0, fs.g)(bs.whitelist, ss))), ...bs.whitelist.filter((ss => !(0, fs.g)(ws, ss)))]
      }), [bs, Ms.whitelist]), zs = Gs.statusOf("mode");
      return (0, Hs.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Hs.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Hs.jsx)(Qs.e, {
            label: Ks("worldSocial:whoCanJoin")
          }), null === bs && os && (0, Hs.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Hs.jsx)(ks.d, {})
          }), null === bs && !os && (0, Hs.jsx)(ms.k, {
            className: "SmallTextLight",
            onClick: Us,
            children: Ks("worldSocial:loadFailed")
          }), null !== bs && (0, Hs.jsx)(Ys.d, {
            visibility: bs.visibility,
            onPick: ss => {
              ys(ss)
            }
          }), zs && (0, Hs.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Hs.jsx)(Ts, {
              status: zs
            })
          }), null !== bs && "private" !== bs.visibility && (0, Hs.jsx)(as.b, {
            worldCode: Es,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === bs || void 0 === bs ? void 0 : bs.visibility) && (0, Hs.jsx)(is, {
          state: Ms,
          lobbyName: cs,
          listed: Fs,
          isListed: ss => (0, fs.g)(bs.whitelist, ss),
          mC: (ss, ws) => {
            (0, ns.reportAnalyticsClick)(ws ? {
              id: "lobby_manage.whitelist_add",
              value: "vo"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), rs(ws ? {
              whitelistAdd: [ss]
            } : {
              whitelistRemove: ss
            }, (Gs => (0, fs.n)(Gs, [ss], ws))).then((ws => {
              Ds(`whitelist:${ss.toLowerCase()}`, ws)
            }))
          },
          uF: async ss => {
            (0, ns.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const ws = await rs({
              whitelistAdd: [ss]
            }, (ws => (0, fs.n)(ws, [ss], !0)));
            return null === ws ? {
              ok: !1,
              error: Ks("worldSocial:changeFailed")
            } : "error" in ws ? {
              ok: !1,
              error: Ks(ws.error)
            } : (0, fs.g)(ws.notFound, ss) ? {
              ok: !1,
              error: Ks("lobbyManage:noPlayerCalled", {
                playerName: ss
              })
            } : {
              ok: !0
            }
          },
          statusOf: ss => Gs.statusOf(`whitelist:${ss.toLowerCase()}`)
        }), "public" === (null === bs || void 0 === bs ? void 0 : bs.visibility) && null !== Ms.listing && (0, Hs.jsx)(sw, {
          manage: Gs,
          listing: Ms.listing
        })]
      })
    }

    function Ew(ss) {
      var ws;
      let {
        manage: Gs,
        lobbyName: us
      } = ss;
      const {
        t: cs
      } = (0, xs.B)(), {
        state: Es
      } = Gs, Ks = Zs(), bs = null !== (ws = Es.whitelist) && void 0 !== ws ? ws : [];
      return (0, Hs.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Hs.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Hs.jsx)(Qs.e, {
            label: cs("worldSocial:whoCanJoin")
          }), (0, Hs.jsx)("div", {
            className: "LobbyManageModeText",
            children: cs(`worldSocial:${Es.visibility}`)
          })]
        }), "whitelist" === Es.visibility && Es.you.canEditWhitelist && (0, Hs.jsx)(is, {
          state: Es,
          lobbyName: us,
          listed: bs,
          isListed: ss => {
            var ws;
            return null !== (ws = Ks.get(ss.toLowerCase())) && void 0 !== ws ? ws : (0, fs.g)(bs, ss)
          },
          mC: (ss, ws) => {
            (0, ns.reportAnalyticsClick)(ws ? {
              id: "lobby_manage.whitelist_add",
              value: "vo"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const us = ss.toLowerCase();
            Ks.hold(us, ws, Gs.send(ws ? {
              type: "whitelistAdd",
              names: [ss]
            } : {
              type: "whitelistRemove",
              name: ss
            }, `whitelist:${us}`))
          },
          uF: async ss => {
            (0, ns.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const ws = await Gs.send({
              type: "whitelistAdd",
              names: [ss]
            }, "whitelist-field");
            return ws.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Hs.jsx)(es.b, {
                text: ws.message
              })
            }
          },
          statusOf: ss => Gs.statusOf(`whitelist:${ss.toLowerCase()}`)
        }), "public" === Es.visibility && null !== Es.listing && (0, Hs.jsx)(sw, {
          manage: Gs,
          listing: Es.listing
        })]
      })
    }
    var Jw = Gs(7275),
      Kw = Gs(1629);
    const jw = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const bw = (0, us.memo)((function(ss) {
      var ws;
      let {
        rule: Gs,
        value: us,
        status: ns,
        pending: cs,
        hiddenNames: Es,
        jR: Ks,
        onAction: bs
      } = ss;
      const {
        t: os
      } = (0, xs.B)(), Zs = ss => Ks(Gs, ss), Us = (ss, ws) => {
        bs(Gs, ss, ws)
      }, Ps = Os(os, Gs.label, Es), qs = Gs.info ? Os(os, Gs.info, Es) : void 0, ks = Gs.placeholder ? Os(os, Gs.placeholder, Es) : void 0, Qs = (null !== (ws = Gs.options) && void 0 !== ws ? ws : []).map((ss => ({
        value: ss.value,
        label: Os(os, ss.label, Es)
      }))), Ms = Math.max(0, ...Qs.map((ss => function(ss) {
        let ws = 0;
        for (const Gs of ss) ws += jw.test(Gs) ? 2 : 1;
        return ws
      }(ss.label)))), ls = ns && (0, Hs.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Hs.jsx)(Ts, {
          status: ns
        })
      }), Cs = (0, Hs.jsxs)("div", {
        className: "SliderText",
        children: [Ps, void 0 !== qs && (0, Hs.jsx)(Kw.b, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: qs
        })]
      });
      return "toggle" === Gs.kind ? (0, Hs.jsxs)(Hs.Fragment, {
        children: [(0, Hs.jsx)(Jw.d, {
          label: Ps,
          checked: !0 === us,
          circleInfoText: qs,
          disabled: cs,
          onClick: Zs
        }), ls]
      }) : "choice" === Gs.kind && Qs.length <= 3 ? (0, Hs.jsxs)(Hs.Fragment, {
        children: [(0, Hs.jsx)(Jw.h, {
          label: Ps,
          options: Qs,
          value: String(us),
          circleInfoText: qs,
          onChange: Zs
        }), ls]
      }) : (0, Hs.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Cs, "choice" === Gs.kind && (0, Hs.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": Ms
          },
          children: (0, Hs.jsx)(Fs.b, {
            options: Qs,
            value: String(us),
            disabled: cs,
            revealOnOpen: !0,
            onChange: ss => {
              Zs(ss.value)
            }
          })
        }), ("number" === Gs.kind || "text" === Gs.kind) && (0, Hs.jsx)(Ss, {
          value: null === us ? "" : String(us),
          placeholder: ks,
          ariaLabel: Ps,
          onSave: ss => {
            const ws = ss.trim(),
              us = Number(ws);
            return Zs("number" === Gs.kind && "" !== ws && Number.isFinite(us) ? us : ws)
          }
        }), "action" === Gs.kind && (0, Hs.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Qs.length > 3 && (0, Hs.jsx)(Fs.b, {
            options: Qs,
            value: {
              value: "",
              label: null !== ks && void 0 !== ks ? ks : Ps
            },
            disabled: cs,
            revealOnOpen: !0,
            onChange: ss => {
              Us(ss.value)
            }
          }), Qs.length > 0 && Qs.length <= 3 && Qs.map((ss => (0, Hs.jsx)(ms.k, {
            className: "SmallTextLight",
            disabled: cs,
            onClick: () => {
              Us(ss.value)
            },
            children: ss.label
          }, ss.value))), 0 === Qs.length && (0, Hs.jsx)(ms.k, {
            className: "SmallTextLight",
            disabled: cs,
            onClick: () => {
              Us()
            },
            children: null !== ks && void 0 !== ks ? ks : Ps
          })]
        }), "names" === Gs.kind && (0, Hs.jsx)(ow, {
          names: Array.isArray(us) ? us : [],
          pending: cs,
          onAction: Us
        }), ls]
      })
    }));

    function ow(ss) {
      let {
        names: ws,
        pending: Gs,
        onAction: ns
      } = ss;
      const {
        t: cs
      } = (0, xs.B)(), Es = (0, us.useRef)(null), [Ks, bs] = (0, us.useState)(""), os = () => {
        const ss = Ks.trim();
        "" !== ss && (ns(ss, "add"), Es.current && (Es.current.value = ""), bs(""))
      };
      return (0, Hs.jsxs)("div", {
        className: "LobbyManageNames",
        children: [ws.map((ss => (0, Hs.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Hs.jsx)("span", {
            className: "LobbyManageNameText",
            children: ss
          }), (0, Hs.jsx)(ms.k, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: cs("lobbyManage:removeName", {
              name: ss
            }),
            disabled: Gs,
            onClick: () => {
              ns(ss, "remove")
            },
            children: (0, Hs.jsx)(qs.e, {
              name: "xmark"
            })
          })]
        }, ss))), (0, Hs.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Hs.jsx)(Bs.c, {
            domRef: Es,
            placeholderText: cs("lobbyManage:namePlaceholder"),
            ariaLabel: cs("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ss => {
              bs(ss)
            },
            onEnter: os
          }), (0, Hs.jsx)(ms.k, {
            className: "SmallTextLight",
            disabled: Gs || "" === Ks.trim(),
            onClick: os,
            children: cs("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Zw = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function Uw(ss, ws) {
      return Zw.map((Gs => {
        let {
          group: us,
          title: ns
        } = Gs;
        const cs = ss.filter((ss => ss.group === us && void 0 === ss.parent)).map((Gs => {
          const us = !0 === ws(Gs) ? ss.filter((ss => ss.parent === Gs.key)) : [];
          return {
            rule: Gs,
            children: us
          }
        }));
        return {
          group: us,
          title: ns,
          items: cs
        }
      }))
    }

    function Pw(ss) {
      return ss.flatMap((ss => {
        let {
          items: ws
        } = ss;
        return ws.flatMap((ss => {
          let {
            rule: ws,
            children: Gs
          } = ss;
          return [ws, ...Gs]
        }))
      }))
    }

    function xw(ss) {
      let {
        manage: ws,
        rowsShown: Gs
      } = ss;
      const {
        t: cs
      } = (0, xs.B)(), Es = (0, Cs.f)("hiddenPlayerNames"), {
        rules: Ks
      } = ws.state, bs = Zs(), os = ss => {
        const ws = bs.get(ss.key);
        return void 0 === ws ? ss.value : ws
      }, Us = Uw(Ks, os), [Ps] = (0, us.useState)((() => Pw(Us).map((ss => ss.key)))), qs = Gs === 1 / 0 ? null : new Set(Ps.slice(0, Gs)), ks = ss => null === qs || qs.has(ss.key), {
        hold: Ms
      } = bs, ls = (0, us.useCallback)(((ss, Gs) => {
        (0, ns.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ss.key
        });
        const us = ws.send({
          type: "setRule",
          key: ss.key,
          value: Gs
        }, `rule:${ss.key}`);
        return Ms(ss.key, Gs, us), us
      }), [ws, Ms]), ms = (0, us.useCallback)(((ss, Gs, us) => {
        (0, ns.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ss.key
        }), ws.send({
          type: "ruleAction",
          key: ss.key,
          ...void 0 === Gs ? {} : {
            arg: Gs
          },
          ...void 0 === us ? {} : {
            op: us
          }
        }, `rule:${ss.key}`, void 0 === us ? cs("lobbyManage:setJustNow") : void 0)
      }), [ws, cs]), gs = ss => {
        const Gs = `rule:${ss.key}`;
        return (0, Hs.jsx)(bw, {
          rule: ss,
          value: os(ss),
          status: ws.statusOf(Gs),
          pending: ws.isPending(Gs),
          hiddenNames: Es,
          jR: ls,
          onAction: ms
        }, ss.key)
      };
      return (0, Hs.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Us.map((ss => {
          let {
            group: ws,
            title: Gs,
            items: ns
          } = ss;
          const Es = ns.filter((ss => {
            let {
              rule: ws
            } = ss;
            return ks(ws)
          }));
          return 0 === Es.length ? null : (0, Hs.jsxs)(us.Fragment, {
            children: [(0, Hs.jsx)(Qs.e, {
              label: cs(Gs)
            }), Es.map((ss => {
              let {
                rule: ws,
                children: Gs
              } = ss;
              return 0 === Gs.length ? gs(ws) : (0, Hs.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [gs(ws), Gs.filter(ks).map(gs)]
              }, ws.key)
            }))]
          }, ws)
        }))
      })
    }
    const qw = {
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
      kw = 5,
      Qw = (0, us.memo)((function(ss) {
        let {
          page: ws,
          manage: Gs,
          leaderboard: ns,
          focusRequest: cs,
          onFocused: Es,
          ruleRowsShown: Ks
        } = ss;
        return "leaderboard" === ws ? (0, Hs.jsx)(us.Suspense, {
          fallback: (0, Hs.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Hs.jsx)(ks.d, {})
          }),
          children: ns
        }) : "joining" === ws ? (0, Hs.jsx)(Gw, {
          manage: Gs
        }) : "rules" === ws ? (0, Hs.jsx)(xw, {
          manage: Gs,
          rowsShown: Ks
        }) : (0, Hs.jsx)(Vs, {
          manage: Gs,
          focusRequest: cs,
          onFocused: Es
        })
      }));

    function Mw(ss) {
      let {
        page: ws
      } = ss;
      const {
        t: Gs
      } = (0, xs.B)(), us = qw[ws];
      return (0, Hs.jsxs)(Hs.Fragment, {
        children: [(0, Hs.jsx)(qs.e, {
          name: us.icon
        }), " ", (0, Hs.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: Gs(us.title)
        })]
      })
    }

    function lw(ss) {
      var ws;
      const {
        t: Gs
      } = (0, xs.B)(), {
        pages: cs,
        landing: Es
      } = ss, bs = (0, us.useRef)(null), os = (0, us.useRef)(null), Zs = (0, us.useRef)(null), Us = (0, us.useRef)(new Map), [qs, ks] = (0, us.useState)(null), Cs = (0, us.useRef)(qs), ms = (0, us.useRef)(0), [gs, rs] = (0, us.useState)(cs[0]), Ds = null !== qs && void 0 !== qs ? qs : cs.includes(gs) ? gs : cs[0], [ys] = (0, us.useState)(null !== (ws = null === Es || void 0 === Es ? void 0 : Es.page) && void 0 !== ws ? ws : null), Fs = null !== ys && cs.includes(ys) ? [ys, ...cs.filter((ss => ss !== ys))] : cs, [zs] = (0, us.useState)((() => {
        const ws = Pw(Uw(ss.manage.state.rules, (ss => ss.value)));
        return Math.max(1, Math.ceil(ws.length / kw))
      })), Os = Fs.flatMap((ss => "rules" === ss ? Array(zs).fill(ss) : [ss])), Is = function(ss, ws) {
        const [Gs, ns] = (0, us.useState)(ss), cs = Gs >= ws;
        return cs && Gs !== 1 / 0 && ns(1 / 0), (0, us.useLayoutEffect)((() => {
          if (cs) return;
          let ss = !0;
          return (0, ls.c)().then((() => {
            ss && ns((ss => ss + 1))
          })), () => {
            ss = !1
          }
        }), [Gs, cs]), cs ? 1 / 0 : Gs
      }(1, Os.length), es = Os.slice(0, Is), Bs = new Set(es), Ts = Is < Os.length, hs = Ts ? es.filter((ss => "rules" === ss)).length * kw : 1 / 0, Ss = (0, us.useRef)(ss.focusRequest);
      Ss.current = ss.focusRequest;
      const ts = ss => {
          Cs.current = ss, ks(ss)
        },
        Rs = () => {
          var ss, ws;
          bs.current.style.scrollPaddingTop = `${null!==(ss=null===(ws=Zs.current)||void 0===ws?void 0:ws.offsetHeight)&&void 0!==ss?ss:0}px`
        },
        Ws = ss => {
          const ws = bs.current,
            Gs = Us.current.get(ss);
          if (void 0 === Gs) return;
          const us = document.activeElement,
            ns = Ss.current,
            cs = null === ns ? null : Gs.querySelector(`[data-lobby-manage-row="${CSS.escape(ns.name)}"]`);
          Rs(), us instanceof HTMLElement && null !== cs && void 0 !== cs && cs.contains(us) ? us.scrollIntoView({
            block: "center"
          }) : null === Gs.previousElementSibling ? ws.scrollTop = 0 : Gs.scrollIntoView({
            block: "start"
          }), ms.current = ws.scrollTop
        },
        Vs = ss => {
          (0, ns.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ss
          }), ts(ss), Ws(ss)
        },
        Ls = () => {
          var ss, ws;
          const Gs = bs.current,
            us = Gs.getBoundingClientRect().top + (null !== (ss = null === (ws = Zs.current) || void 0 === ws ? void 0 : ws.offsetHeight) && void 0 !== ss ? ss : 0),
            ns = cs.map((ss => {
              var ws, Gs;
              return (null !== (ws = null === (Gs = Us.current.get(ss)) || void 0 === Gs ? void 0 : Gs.getBoundingClientRect().top) && void 0 !== ws ? ws : 1 / 0) - us
            })),
            Es = !Ts && Gs.scrollTop + Gs.clientHeight >= Gs.scrollHeight - 1;
          rs(cs[(0, Ks.j)(ns, Es)])
        },
        ps = () => {
          null !== Cs.current && (ts(null), Ls())
        };
      (0, us.useLayoutEffect)((() => {
        null !== Es && cs.includes(Es.page) && Vs(Es.page)
      }), [null === Es || void 0 === Es ? void 0 : Es.seq]), (0, us.useLayoutEffect)((() => {
        null === Cs.current || cs.includes(Cs.current) || ps()
      }));
      const {
        onFocused: vs
      } = ss, Ys = (0, us.useCallback)((ss => {
        null !== Cs.current && Ws(Cs.current), vs(ss)
      }), [vs]);
      (0, us.useLayoutEffect)((() => {
        const ss = Cs.current;
        null !== ss && (!Ts || cs.indexOf(Os[Is - 1]) < cs.indexOf(ss)) && Ws(ss)
      }), [Is]), (0, us.useEffect)((() => {
        const ss = new ResizeObserver((() => {
          null !== Cs.current ? Ws(Cs.current) : Rs()
        }));
        return ss.observe(bs.current), ss.observe(os.current), () => {
          ss.disconnect()
        }
      }), []), (0, us.useLayoutEffect)((() => {
        const ss = Zs.current,
          ws = null === ss || void 0 === ss ? void 0 : ss.querySelector(".SegmentedToggleOptionSelected");
        ws && (ss.scrollLeft = Math.min(ws.offsetLeft, Math.max(ss.scrollLeft, ws.offsetLeft + ws.offsetWidth - ss.clientWidth)))
      }), [Ds]);
      return (0, Hs.jsxs)("div", {
        ref: bs,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === Cs.current ? Ls() : Math.abs(bs.current.scrollTop - ms.current) > 1 && ps()
        },
        onClick: ss => {
          var ws;
          null !== (ws = Zs.current) && void 0 !== ws && ws.contains(ss.target) || ps()
        },
        onFocus: ss => {
          var ws;
          const Gs = null === Cs.current ? null : Us.current.get(Cs.current);
          !Gs || Gs.contains(ss.target) || null !== (ws = Zs.current) && void 0 !== ws && ws.contains(ss.target) || ps()
        },
        children: [cs.length > 1 && (0, Hs.jsx)("div", {
          ref: Zs,
          className: "LobbyManageChips",
          children: (0, Hs.jsx)(Ms.e, {
            options: cs.map((ss => ({
              value: ss,
              label: (0, Hs.jsx)(Mw, {
                page: ss
              }),
              ariaLabel: Gs(qw[ss].title)
            }))),
            value: Ds,
            padTabs: "2",
            ariaLabel: Gs("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Vs
          })
        }), (0, Hs.jsx)("div", {
          ref: os,
          className: Ps()("LobbyManageInner", {
            Staging: Ts
          }),
          children: cs.filter((ss => Bs.has(ss))).map((ws => {
            const Gs = ws === qs;
            return (0, Hs.jsxs)("section", {
              ref: ss => {
                ss ? Us.current.set(ws, ss) : Us.current.delete(ws)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": Gs || void 0,
              children: [cs.length > 1 && (0, Hs.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": Gs || void 0,
                "data-pad-unavailable": Gs || void 0,
                children: (0, Hs.jsx)(Qs.e, {
                  label: (0, Hs.jsx)(Mw, {
                    page: ws
                  })
                })
              }), (0, Hs.jsx)(Qw, {
                page: ws,
                manage: ss.manage,
                leaderboard: ss.leaderboard,
                focusRequest: ss.focusRequest,
                onFocused: Ys,
                ruleRowsShown: "rules" === ws ? hs : 1 / 0
              })]
            }, ws)
          }))
        })]
      })
    }

    function Cw(ss) {
      return void 0 === (null === ss || void 0 === ss ? void 0 : ss.page) ? null : {
        page: ss.page,
        seq: ss.seq
      }
    }

    function mw(ss) {
      let {
        leaderboard: ws
      } = ss;
      const Gs = function() {
          const ss = (0, bs.i)("lobbyManage"),
            [ws, Gs] = (0, us.useReducer)((ss => ss + 1), 0),
            [ns] = (0, us.useState)((() => new os.d(Gs)));
          return (0, us.useEffect)((() => {
            const ss = ns.nextDeadline();
            if (null === ss) return;
            const ws = setTimeout((() => {
              ns.expire(Date.now()), Gs()
            }), Math.max(0, ss - Date.now()));
            return () => {
              clearTimeout(ws)
            }
          })), (0, us.useMemo)((() => null === ss ? null : {
            state: ss,
            send: (ss, ws, us) => {
              const cs = ns.send(ss, ws, null !== us && void 0 !== us ? us : null);
              return Gs(), cs
            },
            statusOf: ss => ns.statusOf(ss, Date.now()),
            showStatus: (ss, ws) => {
              ns.show(ss, ws)
            },
            isPending: ss => ns.isPending(ss)
          }), [ss, ws, ns])
        }(),
        Zs = (0, Ks.m)((0, cs.c)()),
        Us = (0, Es.g)(),
        [Ps, xs] = (0, us.useState)((() => Cw(Us))),
        [qs, ks] = (0, us.useState)(null);
      return (0, us.useEffect)((() => {
        null === Us && (0, ns.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, us.useEffect)((() => {
        null !== Us && (xs((ss => (null === ss || void 0 === ss ? void 0 : ss.seq) === Us.seq ? ss : Cw(Us))), void 0 !== Us.focusName && "players" === Us.page ? ks({
          name: Us.focusName,
          seq: Us.seq
        }) : (0, Es.f)(Us.seq))
      }), [null === Us || void 0 === Us ? void 0 : Us.seq]), null === Gs ? null : (0, Hs.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, Hs.jsx)(lw, {
          pages: (0, Ks.h)(Gs.state, Zs),
          manage: Gs,
          leaderboard: ws,
          focusRequest: qs,
          onFocused: Es.f,
          landing: Ps
        })
      })
    }
  },
  40496: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      e: () => bs
    });
    var us = Gs(1781),
      ns = Gs(2335),
      cs = Gs(2309);
    const Es = 1e4;
    let Ks = 0;

    function bs(ss) {
      const ws = ++Ks;
      return new Promise((Gs => {
        const Ks = ws => {
            bs(), clearTimeout(os), !1 === (null === ws || void 0 === ws ? void 0 : ws.ok) && (0, us.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ss.type
            }), Gs(ws)
          },
          bs = ns.e.subscribe("lobbyManage", (ss => {
            const Gs = function(ss, ws) {
              var Gs;
              return null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.results.find((ss => ss.requestId === ws))) && void 0 !== Gs ? Gs : null
            }(ss, ws);
            null !== Gs && Ks(Gs)
          })),
          os = setTimeout((() => {
            Ks(null)
          }), Es);
        cs.gameBridge.send("lobbyManage", {
          ...ss,
          requestId: ws
        })
      }))
    }
    const os = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Zs {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs;
        this.onChange = ss, this.sendAction = ws, this.pending = new Map, this.statuses = new Map
      }
      send(ss, ws, Gs) {
        var us;
        return this.statuses.delete(ws), this.pending.set(ws, (null !== (us = this.pending.get(ws)) && void 0 !== us ? us : 0) + 1), this.sendAction(ss).then((ss => {
          var us;
          const ns = null !== ss && void 0 !== ss ? ss : {
              requestId: -1,
              ok: !1,
              message: os
            },
            cs = (null !== (us = this.pending.get(ws)) && void 0 !== us ? us : 1) - 1;
          cs > 0 ? this.pending.set(ws, cs) : this.pending.delete(ws);
          const Es = !ns.ok || ns.message.length > 0 ? ns.message : null === Gs ? null : [Gs];
          return null !== Es && this.statuses.set(ws, {
            ok: ns.ok,
            text: Es,
            until: Date.now() + 4e3
          }), this.onChange(), ns
        }))
      }
      show(ss, ws) {
        this.statuses.set(ss, {
          ...ws,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ss) {
        for (const [ws, Gs] of this.statuses) Gs.until <= ss && this.statuses.delete(ws)
      }
      nextDeadline() {
        let ss = null;
        for (const Gs of this.statuses.values()) {
          var ws;
          ss = Math.min(null !== (ws = ss) && void 0 !== ws ? ws : 1 / 0, Gs.until)
        }
        return ss
      }
      statusOf(ss, ws) {
        const Gs = this.statuses.get(ss);
        return !Gs || Gs.until <= ws ? null : {
          ok: Gs.ok,
          text: Gs.text
        }
      }
      isPending(ss) {
        return this.pending.has(ss)
      }
    }
  },
  40500: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => cs,
      e: () => Ks,
      h: () => Us,
      l: () => Zs,
      p: () => os,
      t: () => Es,
      w: () => us
    });
    const us = 2;

    function ns(ss, ws, Gs) {
      const us = ss.filter((ss => ss.name !== ws)),
        ns = us.filter((ss => "none" === ss.role)).sort(((ss, ws) => ws.at - ss.at)),
        cs = us.filter((ss => "none" !== ss.role)).sort(((ss, ws) => Gs.indexOf(ss.role) - Gs.indexOf(ws.role) || ws.at - ss.at));
      return [...ss.some((ss => ss.name === ws)) && null !== ws ? [ws] : [], ...[...ns, ...cs].map((ss => ss.name))]
    }

    function cs(ss, ws) {
      const Gs = ss.banned.map((ss => ss.name)),
        us = new Set(Gs);
      return {
        here: ns(ss.here, ws, ss.roles.map((ss => ss.role))),
        away: ss.away.filter((ss => !us.has(ss.name))).map((ss => ss.name)),
        banned: Gs
      }
    }

    function Es(ss, ws, Gs) {
      const us = new Set([...ss.here, ...ss.away, ...ss.banned]),
        ns = cs(ws, Gs),
        Es = ws => {
          const Gs = ns[ws].filter((ss => !us.has(ss)));
          for (const ss of Gs) us.add(ss);
          return [...ss[ws], ...Gs]
        };
      return {
        here: Es("here"),
        away: Es("away"),
        banned: Es("banned")
      }
    }

    function Ks(ss, ws) {
      const Gs = ss.here.find((ss => ss.name === ws));
      if (Gs) return {
        section: "here",
        player: Gs
      };
      const us = ss.banned.find((ss => ss.name === ws));
      if (us) return {
        section: "banned",
        bannedAt: us.at
      };
      const ns = ss.away.find((ss => ss.name === ws));
      return ns ? {
        section: "away",
        player: ns
      } : {
        section: "gone"
      }
    }
    const bs = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function os(ss) {
      const ws = ss.can.roles.filter((ws => "none" !== ws || "none" !== ss.role));
      return ws.some((ws => ws !== ss.role)) ? ws : []
    }

    function Zs(ss, ws) {
      if ("banned" === ss.section) return {
        ...bs,
        unban: !0
      };
      if ("gone" === ss.section) return bs;
      const {
        player: Gs
      } = ss, us = "here" === ss.section, ns = os(Gs), cs = us && ws && null !== Gs.gamemode && Gs.can.gamemode;
      return {
        gamemode: cs,
        roles: ns,
        fixedRole: 0 !== ns.length || "none" === Gs.role && !cs ? null : Gs.role,
        kick: us && Gs.can.kick,
        ban: Gs.can.ban,
        unban: !1
      }
    }

    function Us(ss, ws) {
      return ss.here.filter((ss => ss.name !== ws && "none" === ss.role && ss.can.kick)).length
    }
  },
  40764: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Us
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(2034),
      Ks = Gs(1733),
      bs = Gs(1749),
      os = Gs(1656),
      Zs = Gs(1481);

    function Us(ss) {
      let {
        label: ws,
        icon: Gs,
        placeholder: ns,
        onSubmit: Us
      } = ss;
      const Ps = (0, us.useRef)(null),
        [xs, qs] = (0, us.useState)(""),
        [ks, Qs] = (0, us.useState)("Enter"),
        [Ms, ls] = (0, us.useState)(null);
      (0, us.useEffect)((() => {
        if ("Success" !== ks && "Error" !== ks) return;
        const ss = setTimeout((() => {
          "Success" === ks && Ps.current && (Ps.current.value = "", qs("")), Qs("Enter")
        }), "Success" === ks ? 1e3 : 4e3);
        return () => {
          clearTimeout(ss)
        }
      }), [ks]);
      const Cs = () => {
        const ss = xs.trim();
        "" !== ss && "Enter" === ks && (Qs("Loading"), Us(ss).then((ss => {
          Ps.current && ("error" in ss ? null === ss.error ? Qs("Enter") : (ls(ss.error), Qs("Error")) : Qs("Success"))
        })))
      };
      return (0, Zs.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ss => {
          ss.target === Ps.current && "Escape" !== ss.key && ss.stopPropagation()
        },
        children: [(0, Zs.jsxs)("div", {
          className: cs()("AddFriendBodyOverlay", `AddFriendBodyOverlay${ks}`),
          children: ["Loading" === ks && (0, Zs.jsx)(bs.d, {}), "Success" === ks && (0, Zs.jsx)(os.e, {
            name: "check"
          }), "Error" === ks && Ms]
        }), (0, Zs.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Zs.jsx)(Es.c, {
            className: "PlayerSearchInput",
            domRef: Ps,
            maxLength: 32,
            placeholderText: ns,
            ariaLabel: ns,
            stopPropagation: !1,
            onValueChange: ss => {
              qs(ss)
            },
            onEnter: Cs
          }), (0, Zs.jsxs)(Ks.h, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== ks || "" === xs.trim(),
            onClick: Cs,
            children: [(0, Zs.jsx)(os.e, {
              name: Gs
            }), " ", ws]
          })]
        })]
      })
    }
  },
  40744: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Us
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1389),
      Ks = Gs(1656),
      bs = Gs(1481);
    const os = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Zs = ["unlisted", "public", "whitelist", "private"];

    function Us(ss) {
      let {
        visibility: ws,
        onPick: Gs
      } = ss;
      const {
        t: ns
      } = (0, Es.B)(), Us = (0, us.useRef)([]);
      return (0, bs.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": ns("worldSocial:whoCanJoin"),
        children: Zs.map(((ss, us) => {
          const Es = ss === ws;
          return (0, bs.jsxs)("button", {
            ref: ss => {
              Us.current[us] = ss
            },
            type: "button",
            className: cs()("WorldSocialTile", {
              WorldSocialTileSelected: Es
            }),
            "aria-pressed": Es,
            tabIndex: Es ? 0 : -1,
            onKeyDown: ss => {
              ((ss, ws) => {
                const Gs = "ArrowRight" === ss.key || "ArrowDown" === ss.key ? 1 : "ArrowLeft" === ss.key || "ArrowUp" === ss.key ? -1 : 0;
                var us;
                0 !== Gs && (ss.preventDefault(), null === (us = Us.current[(ws + Gs + Zs.length) % Zs.length]) || void 0 === us || us.focus())
              })(ss, us)
            },
            onClick: () => {
              Gs(ss)
            },
            children: [(0, bs.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, bs.jsx)(Ks.e, {
                name: os[ss]
              })
            }), (0, bs.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, bs.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: ns(`worldSocial:${ss}`)
              }), (0, bs.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: ns(`worldSocial:${ss}Description`)
              })]
            })]
          }, ss)
        }))
      })
    }
  },
  40756: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(1389),
      ns = Gs(4802),
      cs = Gs(6104),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        vo: ws,
        children: Gs,
        ...Ks
      } = ss;
      const {
        t: bs
      } = (0, us.B)();
      return (0, Es.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          ws.onChange(!ws.on)
        },
        children: (0, Es.jsx)(ns.e, {
          ...Ks,
          opensProfileCard: !1,
          children: (0, Es.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ss => {
              ss.stopPropagation()
            },
            children: [Gs, (0, Es.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Es.jsx)(cs.e, {
                checked: ws.on,
                disabled: !1,
                ariaLabel: bs("worldSocial:letJoin", {
                  playerName: Ks.playerSocialPreview.name
                }),
                onChange: ss => {
                  ws.onChange(ss.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  40739: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ks
    });
    var us = Gs(67),
      ns = Gs(1389),
      cs = Gs(1945),
      Es = Gs(100),
      Ks = Gs(22),
      bs = Gs(1781),
      os = Gs(4865),
      Zs = Gs(6032),
      Us = Gs(37171),
      Ps = Gs(1733),
      xs = Gs(1656),
      qs = Gs(1481);

    function ks(ss) {
      let {
        worldCode: ws,
        message: Gs,
        discordInvite: ks
      } = ss;
      const {
        t: Qs
      } = (0, ns.B)(), {
        isTouchScreen: Ms
      } = (0, Ks.t)(["isTouchScreen"]), ls = Es.featureFlags.canUseInviteLinks, Cs = (0, Us.h)(ls && null === Gs), [ms, gs] = (0, os.h)(), rs = (0, us.useRef)(null);
      if (null !== Gs) return (0, qs.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, qs.jsx)(xs.e, {
          name: "lock"
        }), (0, qs.jsx)("span", {
          children: Gs
        })]
      });
      const Ds = ls ? Cs : ws,
        ys = Ms && ls && (0, os.e)();
      return (0, qs.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!ls && (0, qs.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Qs("worldSocial:worldCode")
        }), (0, qs.jsx)("input", {
          ref: rs,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== Ds && void 0 !== Ds ? Ds : "",
          "aria-label": Qs(ls ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ss => {
            ss.currentTarget.select()
          }
        }), (0, qs.jsxs)(Ps.h, {
          className: "WorldSocialCopy",
          disabled: null === Ds,
          onClick: () => {
            null !== Ds && (0, os.f)(Ds, {
              useShareSheet: ys,
              onOutcome: ss => {
                if ((0, bs.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== ss || ls ? ss : "code"
                  }), "copied" === ss) gs();
                else if ("failed" === ss) {
                  var ws;
                  null === (ws = rs.current) || void 0 === ws || ws.focus(), cs.g.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, qs.jsx)(xs.e, {
            name: ms ? "check" : ys ? "up-from-bracket" : "copy"
          }), " ", Qs(ms ? "general:copied" : ys ? "worldSocial:share" : "general:copy")]
        }), ks && (0, qs.jsxs)(Ps.h, {
          className: "WorldSocialCopy",
          onClick: Zs.openDiscordInvite,
          children: [(0, qs.jsx)(xs.e, {
            name: "user-plus"
          }), " ", Qs("general:invite")]
        })]
      })
    }
  },
  40750: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => xs,
      f: () => Ps,
      i: () => Us
    });
    var us = Gs(674),
      ns = Gs(1389),
      cs = Gs(1941),
      Es = Gs(4802),
      Ks = Gs(4439),
      bs = Gs(1733),
      os = Gs(40756),
      Zs = Gs(1481);

    function Us(ss, ws) {
      var Gs;
      return {
        isError: !1,
        name: ss,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== ws && void 0 !== ws ? ws : {},
        nameColour: null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.nameColour) && void 0 !== Gs ? Gs : us.b,
        location: {
          status: "offline"
        }
      }
    }

    function Ps(ss) {
      let {
        player: ws,
        isFriend: Gs = !1,
        status: us,
        showLocation: bs = void 0 === us,
        vo: Us,
        onSendFriendRequest: Ps,
        actions: xs,
        zIndex: qs
      } = ss;
      const {
        t: ks
      } = (0, ns.B)();
      let Qs = us;
      null !== Us && void 0 !== Us && Us.on && (Qs = (0, Zs.jsxs)(Zs.Fragment, {
        children: [null !== us && void 0 !== us ? us : (0, Zs.jsx)(Ks.e, {
          socialPreview: ws
        }), (0, Zs.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", ks("worldSocial:canJoin")]
        })]
      }));
      const Ms = {
        playerSocialPreview: ws,
        isFriend: Gs,
        hideFriendBadge: !0,
        onFriendRemoved: Gs ? ss => {
          cs.e.removeFriendFromState(ss)
        } : void 0,
        status: Qs,
        showLocation: bs,
        onSendFriendRequest: Ps,
        zIndex: qs
      };
      return Us ? (0, Zs.jsx)(os.c, {
        ...Ms,
        vo: Us,
        children: xs
      }) : (0, Zs.jsx)(Es.e, {
        ...Ms,
        opensProfileCard: !1,
        children: xs || void 0
      })
    }

    function xs(ss) {
      let {
        row: ws,
        vo: Gs,
        canInvite: us,
        invited: cs,
        onInvite: Es,
        zIndex: Ks
      } = ss;
      const {
        t: os
      } = (0, ns.B)(), Us = "online" === ws.place ? bs.h : bs.k;
      return (0, Zs.jsx)(Ps, {
        player: ws.friend,
        isFriend: !0,
        status: "here" === ws.place ? os("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        vo: Gs,
        zIndex: Ks,
        actions: us && (0, Zs.jsx)(Us, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: cs,
          onClick: Es,
          ariaLabel: `${os("worldSocial:invite")} ${ws.friend.name}`,
          children: os(cs ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  40725: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      d: () => Es,
      f: () => os
    });
    var us = Gs(67),
      ns = Gs(2710),
      cs = Gs(1945);

    function Es(ss) {
      const ws = {
        lobbyName: ss,
        answer: null,
        response: ns.b.getSocialSettings(ss)
      };
      return ws.response.then((ss => {
        ws.answer = ss
      })), ws
    }
    const Ks = new Map;

    function bs(ss) {
      Ks.set(ss.lobbyName, ss)
    }

    function os(ss) {
      const [ws] = (0, us.useState)((() => function(ss) {
        var ws;
        const Gs = null !== (ws = Ks.get(ss)) && void 0 !== ws ? ws : null;
        return null !== Gs && void 0 !== Gs && Gs.answer && "error" in Gs.answer ? null : Gs
      }(ss))), [Gs, Es] = (0, us.useState)((() => null !== ws && void 0 !== ws && ws.answer && "settings" in ws.answer ? ws.answer.settings : null)), [bs, os] = (0, us.useState)(!0), [Zs, Us] = (0, us.useState)(null !== Gs), Ps = (0, us.useRef)(Gs);
      Ps.current = Gs;
      const xs = (0, us.useRef)(0),
        qs = (0, us.useRef)(0),
        ks = (0, us.useRef)(!1),
        Qs = (0, us.useRef)(!0),
        Ms = (0, us.useCallback)((async ws => {
          const Gs = ++xs.current,
            us = await (null !== ws && void 0 !== ws ? ws : ns.b.getSocialSettings(ss));
          Qs.current && Gs === xs.current && (Us(!0), os(!1), "error" in us || Es(us.settings))
        }), [ss]),
        ls = (0, us.useCallback)((() => {
          os(!0), Ms()
        }), [Ms]),
        Cs = (0, us.useCallback)((() => {
          qs.current > 0 ? ks.current = !0 : Ms()
        }), [Ms]);
      (0, us.useEffect)((() => (Qs.current = !0, Ks.delete(ss), os(!0), Ms(null === ws || void 0 === ws ? void 0 : ws.response), () => {
        Qs.current = !1
      })), [Ms, ss, ws]);
      const ms = ss => {
        xs.current++, os(!1), Ps.current = ss, Es(ss)
      };
      return {
        settings: Gs,
        loading: bs,
        answered: Zs,
        retry: ls,
        refresh: Cs,
        change: async function(ws, Gs) {
          let {
            quiet: us = !1,
            onAnswer: Es
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Ks = Ps.current;
          if (null === Ks) return !1;
          ms(Gs(Ks)), qs.current > 0 && (ks.current = !0), qs.current++;
          const bs = await ns.b.setSocialSettings(ss, ws);
          qs.current--;
          const os = !("error" in bs);
          if (!Qs.current) return os;
          if (null === Es || void 0 === Es || Es(bs), us);
          else if ("error" in bs) cs.g.showMessage({
            translationKey: bs.error
          });
          else
            for (const ss of bs.notFound) cs.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ss
              }
            });
          if (qs.current > 0) return os;
          const Zs = ks.current;
          return ks.current = !1, !Zs && "settings" in bs ? ms(bs.settings) : (Zs || ms(Ks), Ms()), os
        }
      }
    }
  },
  40731: (ss, ws, Gs) => {
    function us(ss, ws) {
      const Gs = ws.toLowerCase();
      for (const us of ss)
        if (us.toLowerCase() === Gs) return !0;
      return !1
    }

    function ns(ss, ws, Gs) {
      const ns = [],
        cs = [],
        Es = [];
      for (const Ks of ss) !Ks.isError && Ks.name && ("inGame" === Ks.location.status && Ks.location.inLobbyName === ws || us(Gs, Ks.name) ? cs.push({
        friend: Ks,
        place: "here"
      }) : "offline" === Ks.location.status ? Es.push({
        friend: Ks,
        place: "offline"
      }) : ns.push({
        friend: Ks,
        place: "online"
      }));
      return [...ns, ...cs, ...Es]
    }

    function cs(ss, ws, Gs) {
      const ns = [],
        cs = ss.flatMap((ss => "here" === ss.place ? [ss.friend.name] : []));
      for (const Es of [...cs, ...ws]) us(ns, Es) || us(Gs, Es) || ns.push(Es);
      return ns
    }

    function Es(ss, ws) {
      return null === ss || void 0 === ss || !ss.canManage || us(ss.whitelist, ws) ? "none" : "whitelist" === ss.visibility ? "required" : "quiet"
    }

    function Ks(ss) {
      if (null === ss) return !0;
      const {
        visibility: ws
      } = ss;
      return "public" === ws || "unlisted" === ws || "whitelist" === ws && ss.canManage
    }

    function bs(ss, ws, Gs) {
      if (Gs) {
        const Gs = ws.filter((ws => !us(ss.whitelist, ws)));
        return {
          ...ss,
          whitelist: [...ss.whitelist, ...Gs]
        }
      }
      return {
        ...ss,
        whitelist: ss.whitelist.filter((ss => !us(ws, ss)))
      }
    }

    function os(ss, ws) {
      const Gs = [];
      for (let us = 0; us < ss.length; us += ws) Gs.push(ss.slice(us, us + ws));
      return Gs
    }
    Gs.d(ws, {
      b: () => Ks,
      c: () => cs,
      d: () => ns,
      g: () => us,
      i: () => os,
      j: () => Es,
      n: () => bs
    })
  },
  41013: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs
    });
    var us = Gs(67),
      ns = Gs(3882);

    function cs() {
      const ss = (0, ns.i)("lobbyLeaderboardInfo");
      return (0, us.useMemo)((() => function(ss) {
        if (null === ss) return null;
        const ws = Object.entries(ss),
          Gs = ws.filter((ss => {
            let [, ws] = ss;
            return void 0 !== ws
          }));
        if (Gs.length === ws.length) return ss;
        const us = Object.fromEntries(Gs),
          ns = Object.keys(ss).filter((ss => !Object.hasOwn(us, ss)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${ns.join(", ")}`), us
      }(ss)), [ss])
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);