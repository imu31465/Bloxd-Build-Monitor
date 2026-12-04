export const id = 284;
export const ids = [284];
export const modules = {
  44797: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      LobbyManageView: () => pj
    });
    var fs = xs(66),
      Bs = xs(1807),
      Gs = xs(40175),
      Ys = xs(3863),
      Xs = xs(3868),
      rs = xs(3847),
      Es = xs(39750);

    function qs() {
      const [ss, ds] = (0, fs.useState)(new Map);
      return {
        get: ds => ss.get(ds),
        hold: (0, fs.useCallback)(((ss, xs, fs) => {
          ds((ds => new Map(ds).set(ss, xs))), fs.then((() => {
            ds((ds => {
              const xs = new Map(ds);
              return xs.delete(ss), xs
            }))
          }))
        }), [])
      }
    }
    var Ns = xs(1311),
      Ks = xs.n(Ns),
      ws = xs(1418),
      Ls = xs(1676),
      Vs = xs(1787),
      Fs = xs(4197),
      is = xs(4846),
      Os = xs(5313);
    var ps = xs(2421),
      us = xs(1774),
      gs = xs(39756),
      es = xs(4186),
      Rs = xs(4286),
      Ss = xs(39934),
      bs = xs(5012),
      Ws = xs(456);

    function cs(ss, ds, xs) {
      return ds.map((ds => {
        if ("string" === typeof ds) return ds;
        const fs = "str" in ds ? ds.str : ds;
        return "string" === typeof fs ? fs : "entityName" in fs ? fs.entityName : "translationKey" in fs ? ss(fs.translationKey, (0, ws.t)(fs.params, xs)) : ""
      })).join("")
    }

    function Hs(ss, ds, xs, fs, Bs) {
      return Bs - fs < 6e4 ? ss(`${xs}JustNow`) : ss(xs, {
        time: (0, Ws.tb)((0, ws.q)(ds, xs), fs, Bs)
      })
    }
    var vs = xs(2307),
      Us = xs(2030),
      Ts = xs(1518);

    function ys(ss) {
      let {
        status: ds
      } = ss;
      return (0, Ts.jsx)("span", {
        className: Ks()("LobbyManageStatus", {
          LobbyManageStatusRefused: !ds.ok
        }),
        children: (0, Ts.jsx)(vs.e, {
          text: ds.text
        })
      })
    }

    function Zs(ss) {
      let {
        names: ds,
        cap: xs,
        filterFrom: Bs,
        moreLabel: Gs,
        reveal: Ys = null,
        renderRow: Xs
      } = ss;
      const {
        t: rs
      } = (0, ws.I)(), [Es, qs] = (0, fs.useState)(!1), [Ns, Ks] = (0, fs.useState)(""), Vs = Es || null !== Ys && ds.indexOf(Ys) >= xs, is = (Vs || ds.length <= xs) && null !== Bs && ds.length > Bs, Os = Ns.trim().toLowerCase();
      let ps = Vs ? ds : ds.slice(0, xs);
      return is && "" !== Os && (ps = ps.filter((ss => ss.toLowerCase().includes(Os)))), (0, Ts.jsxs)(Ts.Fragment, {
        children: [is && (0, Ts.jsx)(Us.e, {
          className: "LobbyManageFilter",
          placeholderText: rs("lobbyManage:findName"),
          ariaLabel: rs("lobbyManage:findName"),
          onValueChange: ss => {
            Ks(ss)
          }
        }), ps.length > 0 && (0, Ts.jsx)("div", {
          className: "PlayerRows",
          children: ps.map(((ss, ds) => Xs(ss, ps.length - ds)))
        }), !Vs && ds.length > xs && (0, Ts.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Ts.jsx)(Fs.e, {
            label: (0, Ts.jsxs)(Ts.Fragment, {
              children: [Gs, " ", (0, Ts.jsx)(Ls.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              qs(!0)
            }
          })
        })]
      })
    }

    function Cs(ss) {
      let {
        value: ds,
        placeholder: xs,
        ariaLabel: Bs,
        maxLength: Gs,
        wide: Ys = !1,
        onSave: Xs
      } = ss;
      const rs = (0, fs.useRef)(null),
        [Es, qs] = (0, fs.useState)(0),
        Ns = (0, fs.useRef)(!0),
        ws = (0, fs.useRef)(null),
        Ls = (0, fs.useRef)({
          value: ds,
          onSave: Xs
        });
      Ls.current = {
        value: ds,
        onSave: Xs
      };
      const Vs = () => {
        const ss = ws.current;
        ws.current = null, null !== ss && ss !== Ls.current.value && Ls.current.onSave(ss).then((() => {
          Ns.current && qs((ss => ss + 1))
        }))
      };
      return (0, fs.useEffect)((() => {
        null === ws.current && rs.current && (rs.current.value = ds)
      }), [ds, Es]), (0, fs.useEffect)((() => () => {
        Ns.current = !1, Vs()
      }), []), (0, Ts.jsx)("div", {
        className: Ks()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Ys
        }),
        onBlur: Vs,
        children: (0, Ts.jsx)(Us.e, {
          domRef: rs,
          defaultValue: ds,
          placeholderText: xs,
          ariaLabel: Bs,
          maxLength: Gs,
          onValueChange: ss => {
            ws.current = ss
          },
          onEnter: Vs
        })
      })
    }
    const As = ["mod", "coOwner"],
      zs = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function as(ss) {
      var ds, xs, Gs;
      let {
        name: Ys,
        place: Xs,
        openedIn: rs,
        isYou: Es,
        manage: Ns,
        hiddenNames: Ks,
        zIndex: Vs
      } = ss;
      const {
        t: Fs,
        selectedLanguage: is
      } = (0, ws.I)(), [Os, ps] = (0, fs.useState)(null), {
        state: Ws
      } = Ns, vs = `player:${Ys}`, Us = (0, gs.g)(Xs, null !== Ws.gamemodes), Zs = Ns.statusOf(vs), Cs = Ns.isPending(vs), as = qs(), ls = Date.now(), os = ss => {
        var ds, xs;
        return null !== (ds = null === (xs = (ss => Ws.roles.find((ds => ds.role === ss)))(ss)) || void 0 === xs ? void 0 : xs.label) && void 0 !== ds ? ds : ss
      }, ms = ss => {
        const ds = zs[ss];
        return void 0 === ds ? void 0 : Fs(ds)
      }, Is = "here" === Xs.section || "away" === Xs.section ? Xs.player : null, Qs = null !== (ds = as.get("role")) && void 0 !== ds ? ds : null === Is || void 0 === Is ? void 0 : Is.role, ks = "here" === Xs.section ? Xs.player.id : null, {
        playerSocialPreview: Ps,
        isFriend: ns
      } = null === ks ? {
        playerSocialPreview: (0, Ss.h)(Ys, null),
        isFriend: !1
      } : (0, Rs.h)(ks, Ys), Ms = function() {
        Ns.send(...arguments)
      }, ts = (ss, ds) => {
        as.hold("role", ss, Ns.send({
          type: "setRole",
          name: Ys,
          role: ss
        }, vs, ds))
      };
      let hs = null;
      if ("ban" === (null === Os || void 0 === Os ? void 0 : Os.kind)) hs = Fs("lobbyManageEntry:banConfirm", {
        playerName: Ys
      });
      else if ("role" === (null === Os || void 0 === Os ? void 0 : Os.kind)) {
        var Ds;
        hs = `${Fs("lobbyManage:roleConfirm",{playerName:Ys,role:os(Os.role)})} ${null!==(Ds=ms(Os.role))&&void 0!==Ds?Ds:""}`
      } else if (Zs) hs = (0, Ts.jsx)(ys, {
        status: Zs
      });
      else if (Es) hs = Fs("lobbyManage:you");
      else if ("here" === Xs.section) "none" === Xs.player.role && ls - Xs.player.at < 6e5 && (hs = Hs(Fs, is.code, "lobbyManage:joinedAgo", Xs.player.at, ls));
      else if ("away" === Xs.section) {
        if (Xs.player.at > 0) {
          const ss = "kicked" === Xs.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          hs = Hs(Fs, is.code, ss, Xs.player.at, ls)
        }
      } else "banned" === Xs.section ? null !== Xs.bannedAt && (hs = Hs(Fs, is.code, "lobbyManage:bannedAgo", Xs.bannedAt, ls)) : "banned" === rs && (hs = Fs("lobbyManageEntry:unbanned"));
      return (0, Ts.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Ys,
        children: (0, Ts.jsxs)(es.e, {
          playerSocialPreview: Ps,
          isFriend: ns,
          status: hs,
          opensProfileCard: !Es && (0, Rs.i)(!0, Ys, Ks),
          zIndex: Vs,
          children: [null !== Os && (0, Ts.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === Os.kind && (0, Ts.jsxs)(us.Q, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                ps(null), Ms({
                  type: "ban",
                  name: Ys
                }, vs)
              },
              children: [(0, Ts.jsx)(Ls.e, {
                name: "gavel"
              }), (0, Ts.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Fs("lobbyManageEntry:ban")
              })]
            }), "role" === Os.kind && (0, Ts.jsx)(us.e, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: Os.role
              },
              onClick: () => {
                ps(null), ts(Os.role)
              },
              children: Fs("lobbyManage:makeRole", {
                role: os(Os.role)
              })
            }), (0, Ts.jsx)(us.g, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                ps(null)
              },
              children: Fs("general:cancel")
            })]
          }), null === Os && (0, Ts.jsxs)(Ts.Fragment, {
            children: [(0, Ts.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Us.gamemode && null !== Is && (0, Ts.jsx)(bs.d, {
                options: (null !== (xs = Ws.gamemodes) && void 0 !== xs ? xs : []).map((ss => ({
                  value: ss.value,
                  label: cs(Fs, ss.label, Ks)
                }))),
                value: null !== (Gs = as.get("gamemode")) && void 0 !== Gs ? Gs : Is.gamemode,
                disabled: Cs,
                revealOnOpen: !0,
                onChange: ss => {
                  (0, Bs.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ss.value
                  }), as.hold("gamemode", ss.value, Ns.send({
                    type: "setGamemode",
                    name: Ys,
                    gamemode: ss.value
                  }, vs))
                }
              }), Us.roles.length > 0 && null !== Is && (0, Ts.jsx)(bs.d, {
                options: [...Ws.roles].reverse().filter((ss => Us.roles.includes(ss.role))).map((ss => ({
                  value: ss.role,
                  label: ss.label
                }))),
                value: "none" === Qs ? void 0 : Qs,
                placeholder: Fs("lobbyManageEntry:giveRole"),
                disabled: Cs,
                revealOnOpen: !0,
                onChange: ss => {
                  var ds;
                  (ds = ss.value) !== (null === Is || void 0 === Is ? void 0 : Is.role) && (As.includes(ds) ? ps({
                    kind: "role",
                    role: ds
                  }) : ((0, Bs.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: ds
                  }), ts(ds, ms(ds))))
                }
              }), null !== Us.fixedRole && (0, Ts.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: os(Us.fixedRole)
              })]
            }), (0, Ts.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Us.kick && (0, Ts.jsxs)(us.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Fs("lobbyManageEntry:kick")} ${Ys}`,
                disabled: Cs,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Ms({
                    type: "kick",
                    name: Ys
                  }, vs)
                },
                children: [(0, Ts.jsx)(Ls.e, {
                  name: "person-falling-burst"
                }), (0, Ts.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Fs("lobbyManageEntry:kick")
                })]
              }), Us.ban && (0, Ts.jsxs)(us.S, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Fs("lobbyManageEntry:ban")} ${Ys}`,
                disabled: Cs,
                padDestructive: !0,
                onClick: () => {
                  ps({
                    kind: "ban"
                  })
                },
                children: [(0, Ts.jsx)(Ls.e, {
                  name: "gavel"
                }), (0, Ts.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Fs("lobbyManageEntry:ban")
                })]
              }), Us.unban && (0, Ts.jsxs)(us.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Fs("lobbyManageEntry:unban")} ${Ys}`,
                disabled: Cs,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Ms({
                    type: "unban",
                    name: Ys
                  }, vs)
                },
                children: [(0, Ts.jsx)(Ls.e, {
                  name: "user-unlock"
                }), (0, Ts.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Fs("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function ls(ss) {
      var ds, xs, Bs, Gs;
      let {
        manage: Ys,
        focusRequest: Xs,
        onFocused: rs
      } = ss;
      const {
        t: Es
      } = (0, ws.I)(), qs = (0, ps.j)("players"), Ns = (0, ps.j)("hiddenPlayerNames"), Ks = (0, fs.useRef)(null), {
        state: Vs
      } = Ys, is = null === qs.localId ? null : null !== (ds = null === (xs = qs.byId[qs.localId]) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : null, [Os] = (0, fs.useState)((() => (0, gs.r)(Vs, is))), es = (0, gs.m)(Os, Vs, is), [Rs, Ss] = (0, fs.useState)(!1), bs = (0, gs.e)(Vs, is), Ws = Ys.statusOf("kickAll");
      (0, fs.useEffect)((() => {
        var ss, ds;
        if (null === Xs) return;
        const xs = null === (ss = Ks.current) || void 0 === ss ? void 0 : ss.querySelector(`[data-lobby-manage-row="${CSS.escape(Xs.name)}"]`);
        null === xs || void 0 === xs || xs.scrollIntoView({
          block: "center"
        }), null === xs || void 0 === xs || null === (ds = xs.querySelector(".ProfilePreview")) || void 0 === ds || ds.focus({
          preventScroll: !0
        }), rs(Xs.seq)
      }), [null === Xs || void 0 === Xs ? void 0 : Xs.seq]);
      const cs = ss => (ds, xs) => (0, Ts.jsx)(as, {
        name: ds,
        place: (0, gs.c)(Vs, ds),
        openedIn: ss,
        isYou: ds === is,
        manage: Ys,
        hiddenNames: Ns,
        zIndex: xs
      }, ds);
      return (0, Ts.jsxs)("div", {
        ref: Ks,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [es.here.length > 0 && (0, Ts.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Ts.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Ts.jsx)(Fs.e, {
              label: Es("lobbyManage:here"),
              meta: Vs.here.length
            }), bs >= gs.o && !Rs && (0, Ts.jsxs)(us.S, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Ys.isPending("kickAll"),
              onClick: () => {
                Ss(!0)
              },
              children: [(0, Ts.jsx)(Ls.e, {
                name: "person-falling-burst"
              }), " ", Es("lobbyManage:kickAll")]
            })]
          }), Rs && bs >= gs.o && (0, Ts.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Ts.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Es("lobbyManage:kickAllConfirm", {
                count: bs
              })
            }), (0, Ts.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Ts.jsx)(us.Q, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Ss(!1), Ys.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Es("lobbyManage:kickAll")
              }), (0, Ts.jsx)(us.g, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Ss(!1)
                },
                children: Es("general:cancel")
              })]
            })]
          }), Ws && (0, Ts.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Ts.jsx)(ys, {
              status: Ws
            })
          }), (0, Ts.jsx)(Zs, {
            names: es.here,
            cap: es.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: cs("here")
          })]
        }), es.away.length > 0 && (0, Ts.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Ts.jsx)(Fs.e, {
            label: Es("lobbyManage:notHere"),
            meta: es.away.length
          }), (0, Ts.jsx)(Zs, {
            names: es.away,
            cap: 5,
            filterFrom: null,
            moreLabel: Es("lobbyManage:allCount", {
              count: es.away.length
            }),
            reveal: null !== (Bs = null === Xs || void 0 === Xs ? void 0 : Xs.name) && void 0 !== Bs ? Bs : null,
            renderRow: cs("away")
          })]
        }), es.banned.length > 0 && (0, Ts.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Ts.jsx)(Fs.e, {
            label: Es("lobbyManage:banned"),
            meta: es.banned.length
          }), (0, Ts.jsx)(Zs, {
            names: es.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: Es("lobbyManage:allCount", {
              count: es.banned.length
            }),
            reveal: null !== (Gs = null === Xs || void 0 === Xs ? void 0 : Xs.name) && void 0 !== Gs ? Gs : null,
            renderRow: cs("banned")
          })]
        })]
      })
    }
    var os = xs(6034),
      ms = xs(1963),
      Is = xs(39901),
      Qs = xs(39926),
      ks = xs(39918),
      Ps = xs(39910),
      ns = xs(39944),
      Ms = xs(39936),
      ts = xs(39938);

    function hs(ss) {
      const ds = new Set;
      for (const xs of ss) ds.add(xs.toLowerCase());
      return ds
    }

    function Ds(ss) {
      var ds, xs;
      let {
        state: Bs,
        lobbyName: Gs,
        listed: Ys,
        isListed: Xs,
        jR: rs,
        pH: Es,
        statusOf: qs
      } = ss;
      const {
        t: Ns,
        selectedLanguage: Ks
      } = (0, ws.I)(), Ls = (0, ms.l)(), Vs = (0, ps.j)("players"), is = null === Vs.localId ? null : null !== (ds = null === (xs = Vs.byId[Vs.localId]) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : null, Os = (0, fs.useMemo)((() => (0, Ps.h)(Ls.friends, Gs, Bs.here.map((ss => ss.name)))), [Ls.friends, Gs, Bs.here]), us = new Map(Os.map((ss => [ss.friend.name.toLowerCase(), ss]))), gs = function(ss) {
        let {
          refused: ds,
          listed: xs,
          here: fs,
          friends: Bs,
          excluded: Gs
        } = ss;
        const Ys = hs(Gs),
          Xs = ss => ss.filter((ss => {
            const ds = ss.toLowerCase();
            return !Ys.has(ds) && (Ys.add(ds), !0)
          }));
        return {
          added: [],
          refused: Xs(ds),
          listed: Xs(xs),
          suggested: Xs([...fs, ...Bs])
        }
      }({
        refused: Bs.refused.map((ss => ss.name)),
        listed: Ys,
        here: Bs.here.map((ss => ss.name)),
        friends: Os.flatMap((ss => "here" === ss.place ? [] : [ss.friend.name])),
        excluded: [...null === is ? [] : [is], ...[...Bs.here, ...Bs.away].flatMap((ss => "none" === ss.role || (0, Ps.l)(Ys, ss.name) ? [] : [ss.name]))]
      }), [es] = (0, fs.useState)(gs), [bs, Ws] = (0, fs.useState)([]), cs = function(ss, ds, xs) {
        const fs = hs(xs),
          Bs = hs([...xs, ...ss.refused, ...ss.listed, ...ss.suggested]),
          Gs = xs => [...ss[xs].filter((ss => !fs.has(ss.toLowerCase()))), ...ds[xs].filter((ss => {
            const ds = ss.toLowerCase();
            return !Bs.has(ds) && (Bs.add(ds), !0)
          }))];
        return {
          added: [...xs],
          refused: Gs("refused"),
          listed: Gs("listed"),
          suggested: Gs("suggested")
        }
      }(es, gs, bs), vs = (ss, ds) => {
        var xs, fs;
        const Gs = ss.toLowerCase(),
          Ys = us.get(Gs),
          Es = Bs.here.find((ss => ss.name.toLowerCase() === Gs)),
          ws = Bs.refused.find((ss => ss.name.toLowerCase() === Gs)),
          Ls = null !== (xs = null === qs || void 0 === qs ? void 0 : qs(ss)) && void 0 !== xs ? xs : null;
        let Vs = null;
        Ls ? Vs = (0, Ts.jsx)(ys, {
          status: Ls
        }) : ws ? Vs = Hs(Ns, Ks.code, "lobbyManage:triedToJoinAgo", ws.at, Date.now()) : Ys && Es ? Vs = Ns("lobbyManage:friendHere") : Ys ? Vs = "online" === Ys.place ? Ns("lobbyManage:friendOnline") : Ns("lobbyManage:friend") : Es && (Vs = Ns("lobbyManage:hereStatus"));
        let Fs = null !== (fs = null === Ys || void 0 === Ys ? void 0 : Ys.friend) && void 0 !== fs ? fs : (0, Ss.h)(ss, null);
        return !Ys && null !== Es && void 0 !== Es && Es.id && (Fs = (0, Rs.h)(Es.id, Es.name).playerSocialPreview), (0, Ts.jsx)(Ms.e, {
          playerSocialPreview: Fs,
          isFriend: void 0 !== Ys,
          hideFriendBadge: !0,
          status: Vs,
          zIndex: ds,
          zE: {
            on: Xs(ss),
            onChange: ds => {
              rs(ss, ds)
            }
          }
        }, Gs)
      }, Us = [...cs.added, ...cs.refused];
      return (0, Ts.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, Ts.jsx)(Fs.e, {
          label: Ns("worldSocial:whitelist"),
          meta: Ys.length
        }), (0, Ts.jsx)(ts.c, {
          label: Ns("lobbyManage:add"),
          icon: "user-check",
          placeholder: Ns("socialBar:enterPlayerName"),
          onSubmit: async ss => {
            const ds = await Es(ss);
            return ds.ok && Ws((ds => [ss, ...ds])), ds
          }
        }), Us.length > 0 && (0, Ts.jsx)("div", {
          className: "PlayerRows",
          children: Us.map(((ss, ds) => vs(ss, Us.length - ds)))
        }), (0, Ts.jsx)(Zs, {
          names: cs.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Ns("lobbyManage:allOnWhitelist", {
            count: cs.listed.length
          }),
          renderRow: vs
        }), (0, Ts.jsx)(Zs, {
          names: cs.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Ns("lobbyManage:allCount", {
            count: cs.suggested.length
          }),
          renderRow: vs
        })]
      })
    }

    function sj(ss) {
      let {
        manage: ds,
        listing: xs
      } = ss;
      const {
        t: fs
      } = (0, ws.I)(), Gs = (ss, xs) => ((0, Bs.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ss
      }), ds.send({
        type: "setListing",
        field: ss,
        value: xs
      }, `listing:${ss}`)), Ys = ss => {
        const xs = ds.statusOf(`listing:${ss}`);
        return xs && !xs.ok && (0, Ts.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Ts.jsx)(ys, {
            status: xs
          })
        })
      };
      return (0, Ts.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Ts.jsx)(Fs.e, {
          label: fs("lobbyManage:inWorldsList")
        }), (0, Ts.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Ts.jsx)("div", {
            className: "SliderText",
            children: fs("lobbyManage:description")
          }), (0, Ts.jsx)(Cs, {
            value: xs.description,
            ariaLabel: fs("lobbyManage:description"),
            wide: !0,
            onSave: ss => Gs("description", ss)
          })]
        }), Ys("description"), (0, Ts.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Ts.jsx)("div", {
            className: "SliderText",
            children: fs("lobbyManage:emojis")
          }), (0, Ts.jsx)(Cs, {
            value: xs.emojis,
            ariaLabel: fs("lobbyManage:emojis"),
            onSave: ss => Gs("emojis", ss)
          })]
        }), Ys("emojis"), (0, Ts.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Ts.jsx)("div", {
            className: "SliderText",
            children: fs("lobbyManage:colour")
          }), (0, Ts.jsx)(jj, {
            value: xs.colour,
            ariaLabel: fs("lobbyManage:colour"),
            onSave: ss => {
              Gs("colour", ss)
            }
          })]
        }), Ys("colour")]
      })
    }

    function jj(ss) {
      let {
        value: ds,
        ariaLabel: xs,
        onSave: Bs
      } = ss;
      const Gs = (0, fs.useRef)(null),
        Ys = (0, fs.useRef)({
          value: ds,
          onSave: Bs
        });
      Ys.current = {
        value: ds,
        onSave: Bs
      };
      const Xs = (0, fs.useRef)(null),
        rs = (0, fs.useRef)(!1),
        Es = ss => {
          rs.current && ss.value !== Ys.current.value && ss.value !== Xs.current && (Xs.current = ss.value, Ys.current.onSave(ss.value))
        };
      return (0, fs.useEffect)((() => {
        Gs.current && document.activeElement !== Gs.current && (Gs.current.value = ds)
      }), [ds]), (0, fs.useEffect)((() => {
        const ss = Gs.current,
          ds = () => {
            Es(ss)
          };
        return ss.addEventListener("change", ds), () => {
          ss.removeEventListener("change", ds), Es(ss)
        }
      }), []), (0, Ts.jsx)("input", {
        ref: Gs,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: ds,
        "aria-label": xs,
        onInput: () => {
          rs.current = !0
        },
        onBlur: ss => {
          Es(ss.currentTarget)
        }
      })
    }

    function dj(ss) {
      let {
        manage: ds
      } = ss;
      const {
        lobbyName: xs,
        shownLobbyName: fs
      } = (0, ps.j)("connectedGame");
      return ds.state.you.canSetVisibility && null !== xs ? (0, Ts.jsx)(fj, {
        manage: ds,
        lobbyName: xs,
        worldCode: null !== fs && void 0 !== fs ? fs : xs
      }, xs) : (0, Ts.jsx)(Jj, {
        manage: ds,
        lobbyName: null !== xs && void 0 !== xs ? xs : ""
      })
    }

    function xj(ss) {
      return ss.map((ss => ss.toLowerCase())).sort().join(",")
    }

    function fj(ss) {
      var ds;
      let {
        manage: xs,
        lobbyName: Gs,
        worldCode: Ys
      } = ss;
      const {
        t: Xs
      } = (0, ws.I)(), {
        settings: rs,
        loading: Es,
        change: qs,
        retry: Ns,
        refresh: Ks
      } = (0, Is.g)(Gs), Ls = (0, ms.l)(), {
        state: is
      } = xs, Os = (0, fs.useRef)(rs);
      Os.current = rs;
      const ps = xj(null !== (ds = is.whitelist) && void 0 !== ds ? ds : []),
        gs = null !== is.whitelist;
      (0, fs.useEffect)((() => {
        const ss = Os.current;
        null !== ss && (ss.visibility !== is.visibility || gs && xj(ss.whitelist) !== ps) && Ks()
      }), [is.visibility, ps, gs, Ks]);
      const es = async (ss, ds) => {
        let xs = null;
        return await qs(ss, ds, {
          quiet: !0,
          onAnswer: ss => {
            xs = ss
          }
        }), xs
      }, Rs = (ss, ds) => {
        null !== ds && "error" in ds && xs.showStatus(ss, {
          ok: !1,
          text: [Xs(ds.error)]
        })
      }, Ss = async ss => {
        if (null === rs || ss === rs.visibility) return;
        (0, Bs.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ss
        });
        const ds = "whitelist" === ss ? (0, Ps.f)((0, Ps.h)(Ls.friends, Gs, is.here.map((ss => ss.name))), (0, ns.e)(Gs), rs.whitelist) : [],
          xs = await es({
            setVisibility: ss
          }, (ds => ({
            ...ds,
            visibility: ss
          })));
        Rs("mode", xs), null === xs || "error" in xs || await (async ss => {
          for (const ds of (0, Ps.p)(ss, os.B))
            if (!await qs({
                whitelistAdd: ds
              }, (ss => (0, Ps.u)(ss, ds, !0)))) return !1;
          return !0
        })(ds)
      }, bs = (0, fs.useMemo)((() => {
        var ss;
        if (null === rs) return [];
        const ds = null !== (ss = is.whitelist) && void 0 !== ss ? ss : [];
        return [...ds.filter((ss => (0, Ps.l)(rs.whitelist, ss))), ...rs.whitelist.filter((ss => !(0, Ps.l)(ds, ss)))]
      }), [rs, is.whitelist]), Ws = xs.statusOf("mode");
      return (0, Ts.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Ts.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Ts.jsx)(Fs.e, {
            label: Xs("worldSocial:whoCanJoin")
          }), null === rs && Es && (0, Ts.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Ts.jsx)(Vs.d, {})
          }), null === rs && !Es && (0, Ts.jsx)(us.g, {
            className: "SmallTextLight",
            onClick: Ns,
            children: Xs("worldSocial:loadFailed")
          }), null !== rs && (0, Ts.jsx)(Qs.c, {
            visibility: rs.visibility,
            onPick: ss => {
              Ss(ss)
            }
          }), Ws && (0, Ts.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Ts.jsx)(ys, {
              status: Ws
            })
          }), null !== rs && "private" !== rs.visibility && (0, Ts.jsx)(ks.d, {
            worldCode: Ys,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === rs || void 0 === rs ? void 0 : rs.visibility) && (0, Ts.jsx)(Ds, {
          state: is,
          lobbyName: Gs,
          listed: bs,
          isListed: ss => (0, Ps.l)(rs.whitelist, ss),
          jR: (ss, ds) => {
            (0, Bs.reportAnalyticsClick)(ds ? {
              id: "lobby_manage.whitelist_add",
              value: "zE"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), es(ds ? {
              whitelistAdd: [ss]
            } : {
              whitelistRemove: ss
            }, (xs => (0, Ps.u)(xs, [ss], ds))).then((ds => {
              Rs(`whitelist:${ss.toLowerCase()}`, ds)
            }))
          },
          pH: async ss => {
            (0, Bs.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const ds = await es({
              whitelistAdd: [ss]
            }, (ds => (0, Ps.u)(ds, [ss], !0)));
            return null === ds ? {
              ok: !1,
              error: Xs("worldSocial:changeFailed")
            } : "error" in ds ? {
              ok: !1,
              error: Xs(ds.error)
            } : (0, Ps.l)(ds.notFound, ss) ? {
              ok: !1,
              error: Xs("lobbyManage:noPlayerCalled", {
                playerName: ss
              })
            } : {
              ok: !0
            }
          },
          statusOf: ss => xs.statusOf(`whitelist:${ss.toLowerCase()}`)
        }), "public" === (null === rs || void 0 === rs ? void 0 : rs.visibility) && null !== is.listing && (0, Ts.jsx)(sj, {
          manage: xs,
          listing: is.listing
        })]
      })
    }

    function Jj(ss) {
      var ds;
      let {
        manage: xs,
        lobbyName: fs
      } = ss;
      const {
        t: Gs
      } = (0, ws.I)(), {
        state: Ys
      } = xs, Xs = qs(), rs = null !== (ds = Ys.whitelist) && void 0 !== ds ? ds : [];
      return (0, Ts.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Ts.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Ts.jsx)(Fs.e, {
            label: Gs("worldSocial:whoCanJoin")
          }), (0, Ts.jsx)("div", {
            className: "LobbyManageModeText",
            children: Gs(`worldSocial:${Ys.visibility}`)
          })]
        }), "whitelist" === Ys.visibility && Ys.you.canEditWhitelist && (0, Ts.jsx)(Ds, {
          state: Ys,
          lobbyName: fs,
          listed: rs,
          isListed: ss => {
            var ds;
            return null !== (ds = Xs.get(ss.toLowerCase())) && void 0 !== ds ? ds : (0, Ps.l)(rs, ss)
          },
          jR: (ss, ds) => {
            (0, Bs.reportAnalyticsClick)(ds ? {
              id: "lobby_manage.whitelist_add",
              value: "zE"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const fs = ss.toLowerCase();
            Xs.hold(fs, ds, xs.send(ds ? {
              type: "whitelistAdd",
              names: [ss]
            } : {
              type: "whitelistRemove",
              name: ss
            }, `whitelist:${fs}`))
          },
          pH: async ss => {
            (0, Bs.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const ds = await xs.send({
              type: "whitelistAdd",
              names: [ss]
            }, "whitelist-field");
            return ds.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Ts.jsx)(vs.e, {
                text: ds.message
              })
            }
          },
          statusOf: ss => xs.statusOf(`whitelist:${ss.toLowerCase()}`)
        }), "public" === Ys.visibility && null !== Ys.listing && (0, Ts.jsx)(sj, {
          manage: xs,
          listing: Ys.listing
        })]
      })
    }
    var Bj = xs(6799),
      Gj = xs(1646);
    const Yj = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const Xj = (0, fs.memo)((function(ss) {
      var ds;
      let {
        rule: xs,
        value: fs,
        status: Bs,
        pending: Gs,
        hiddenNames: Ys,
        rC: Xs,
        onAction: rs
      } = ss;
      const {
        t: Es
      } = (0, ws.I)(), qs = ss => Xs(xs, ss), Ns = (ss, ds) => {
        rs(xs, ss, ds)
      }, Ks = cs(Es, xs.label, Ys), Ls = xs.info ? cs(Es, xs.info, Ys) : void 0, Vs = xs.placeholder ? cs(Es, xs.placeholder, Ys) : void 0, Fs = (null !== (ds = xs.options) && void 0 !== ds ? ds : []).map((ss => ({
        value: ss.value,
        label: cs(Es, ss.label, Ys)
      }))), is = Math.max(0, ...Fs.map((ss => function(ss) {
        let ds = 0;
        for (const xs of ss) ds += Yj.test(xs) ? 2 : 1;
        return ds
      }(ss.label)))), Os = Bs && (0, Ts.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Ts.jsx)(ys, {
          status: Bs
        })
      }), ps = (0, Ts.jsxs)("div", {
        className: "SliderText",
        children: [Ks, void 0 !== Ls && (0, Ts.jsx)(Gj.b, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Ls
        })]
      });
      return "toggle" === xs.kind ? (0, Ts.jsxs)(Ts.Fragment, {
        children: [(0, Ts.jsx)(Bj.e, {
          label: Ks,
          checked: !0 === fs,
          circleInfoText: Ls,
          disabled: Gs,
          onClick: qs
        }), Os]
      }) : "choice" === xs.kind && Fs.length <= 3 ? (0, Ts.jsxs)(Ts.Fragment, {
        children: [(0, Ts.jsx)(Bj.i, {
          label: Ks,
          options: Fs,
          value: String(fs),
          circleInfoText: Ls,
          onChange: qs
        }), Os]
      }) : (0, Ts.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [ps, "choice" === xs.kind && (0, Ts.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": is
          },
          children: (0, Ts.jsx)(bs.d, {
            options: Fs,
            value: String(fs),
            disabled: Gs,
            revealOnOpen: !0,
            onChange: ss => {
              qs(ss.value)
            }
          })
        }), ("number" === xs.kind || "text" === xs.kind) && (0, Ts.jsx)(Cs, {
          value: null === fs ? "" : String(fs),
          placeholder: Vs,
          ariaLabel: Ks,
          onSave: ss => {
            const ds = ss.trim(),
              fs = Number(ds);
            return qs("number" === xs.kind && "" !== ds && Number.isFinite(fs) ? fs : ds)
          }
        }), "action" === xs.kind && (0, Ts.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Fs.length > 3 && (0, Ts.jsx)(bs.d, {
            options: Fs,
            value: {
              value: "",
              label: null !== Vs && void 0 !== Vs ? Vs : Ks
            },
            disabled: Gs,
            revealOnOpen: !0,
            onChange: ss => {
              Ns(ss.value)
            }
          }), Fs.length > 0 && Fs.length <= 3 && Fs.map((ss => (0, Ts.jsx)(us.g, {
            className: "SmallTextLight",
            disabled: Gs,
            onClick: () => {
              Ns(ss.value)
            },
            children: ss.label
          }, ss.value))), 0 === Fs.length && (0, Ts.jsx)(us.g, {
            className: "SmallTextLight",
            disabled: Gs,
            onClick: () => {
              Ns()
            },
            children: null !== Vs && void 0 !== Vs ? Vs : Ks
          })]
        }), "names" === xs.kind && (0, Ts.jsx)(rj, {
          names: Array.isArray(fs) ? fs : [],
          pending: Gs,
          onAction: Ns
        }), Os]
      })
    }));

    function rj(ss) {
      let {
        names: ds,
        pending: xs,
        onAction: Bs
      } = ss;
      const {
        t: Gs
      } = (0, ws.I)(), Ys = (0, fs.useRef)(null), [Xs, rs] = (0, fs.useState)(""), Es = () => {
        const ss = Xs.trim();
        "" !== ss && (Bs(ss, "add"), Ys.current && (Ys.current.value = ""), rs(""))
      };
      return (0, Ts.jsxs)("div", {
        className: "LobbyManageNames",
        children: [ds.map((ss => (0, Ts.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Ts.jsx)("span", {
            className: "LobbyManageNameText",
            children: ss
          }), (0, Ts.jsx)(us.g, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Gs("lobbyManage:removeName", {
              name: ss
            }),
            disabled: xs,
            onClick: () => {
              Bs(ss, "remove")
            },
            children: (0, Ts.jsx)(Ls.e, {
              name: "xmark"
            })
          })]
        }, ss))), (0, Ts.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Ts.jsx)(Us.e, {
            domRef: Ys,
            placeholderText: Gs("lobbyManage:namePlaceholder"),
            ariaLabel: Gs("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ss => {
              rs(ss)
            },
            onEnter: Es
          }), (0, Ts.jsx)(us.g, {
            className: "SmallTextLight",
            disabled: xs || "" === Xs.trim(),
            onClick: Es,
            children: Gs("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Ej = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function qj(ss, ds) {
      return Ej.map((xs => {
        let {
          group: fs,
          title: Bs
        } = xs;
        const Gs = ss.filter((ss => ss.group === fs && void 0 === ss.parent)).map((xs => {
          const fs = !0 === ds(xs) ? ss.filter((ss => ss.parent === xs.key)) : [];
          return {
            rule: xs,
            children: fs
          }
        }));
        return {
          group: fs,
          title: Bs,
          items: Gs
        }
      }))
    }

    function Nj(ss) {
      return ss.flatMap((ss => {
        let {
          items: ds
        } = ss;
        return ds.flatMap((ss => {
          let {
            rule: ds,
            children: xs
          } = ss;
          return [ds, ...xs]
        }))
      }))
    }

    function Kj(ss) {
      let {
        manage: ds,
        rowsShown: xs
      } = ss;
      const {
        t: Gs
      } = (0, ws.I)(), Ys = (0, ps.j)("hiddenPlayerNames"), {
        rules: Xs
      } = ds.state, rs = qs(), Es = ss => {
        const ds = rs.get(ss.key);
        return void 0 === ds ? ss.value : ds
      }, Ns = qj(Xs, Es), [Ks] = (0, fs.useState)((() => Nj(Ns).map((ss => ss.key)))), Ls = xs === 1 / 0 ? null : new Set(Ks.slice(0, xs)), Vs = ss => null === Ls || Ls.has(ss.key), {
        hold: is
      } = rs, Os = (0, fs.useCallback)(((ss, xs) => {
        (0, Bs.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ss.key
        });
        const fs = ds.send({
          type: "setRule",
          key: ss.key,
          value: xs
        }, `rule:${ss.key}`);
        return is(ss.key, xs, fs), fs
      }), [ds, is]), us = (0, fs.useCallback)(((ss, xs, fs) => {
        (0, Bs.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ss.key
        }), ds.send({
          type: "ruleAction",
          key: ss.key,
          ...void 0 === xs ? {} : {
            arg: xs
          },
          ...void 0 === fs ? {} : {
            op: fs
          }
        }, `rule:${ss.key}`, void 0 === fs ? Gs("lobbyManage:setJustNow") : void 0)
      }), [ds, Gs]), gs = ss => {
        const xs = `rule:${ss.key}`;
        return (0, Ts.jsx)(Xj, {
          rule: ss,
          value: Es(ss),
          status: ds.statusOf(xs),
          pending: ds.isPending(xs),
          hiddenNames: Ys,
          rC: Os,
          onAction: us
        }, ss.key)
      };
      return (0, Ts.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Ns.map((ss => {
          let {
            group: ds,
            title: xs,
            items: Bs
          } = ss;
          const Ys = Bs.filter((ss => {
            let {
              rule: ds
            } = ss;
            return Vs(ds)
          }));
          return 0 === Ys.length ? null : (0, Ts.jsxs)(fs.Fragment, {
            children: [(0, Ts.jsx)(Fs.e, {
              label: Gs(xs)
            }), Ys.map((ss => {
              let {
                rule: ds,
                children: xs
              } = ss;
              return 0 === xs.length ? gs(ds) : (0, Ts.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [gs(ds), xs.filter(Vs).map(gs)]
              }, ds.key)
            }))]
          }, ds)
        }))
      })
    }
    const wj = {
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
      Lj = 5,
      Vj = (0, fs.memo)((function(ss) {
        let {
          page: ds,
          manage: xs,
          leaderboard: Bs,
          focusRequest: Gs,
          onFocused: Ys,
          ruleRowsShown: Xs
        } = ss;
        return "leaderboard" === ds ? (0, Ts.jsx)(fs.Suspense, {
          fallback: (0, Ts.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Ts.jsx)(Vs.d, {})
          }),
          children: Bs
        }) : "joining" === ds ? (0, Ts.jsx)(dj, {
          manage: xs
        }) : "rules" === ds ? (0, Ts.jsx)(Kj, {
          manage: xs,
          rowsShown: Xs
        }) : (0, Ts.jsx)(ls, {
          manage: xs,
          focusRequest: Gs,
          onFocused: Ys
        })
      }));

    function Fj(ss) {
      let {
        page: ds
      } = ss;
      const {
        t: xs
      } = (0, ws.I)(), fs = wj[ds];
      return (0, Ts.jsxs)(Ts.Fragment, {
        children: [(0, Ts.jsx)(Ls.e, {
          name: fs.icon
        }), " ", (0, Ts.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: xs(fs.title)
        })]
      })
    }

    function ij(ss) {
      var ds;
      const {
        t: xs
      } = (0, ws.I)(), {
        pages: Gs,
        landing: Ys
      } = ss, rs = (0, fs.useRef)(null), Es = (0, fs.useRef)(null), qs = (0, fs.useRef)(null), Ns = (0, fs.useRef)(new Map), [Ls, Vs] = (0, fs.useState)(null), ps = (0, fs.useRef)(Ls), us = (0, fs.useRef)(0), [gs, es] = (0, fs.useState)(Gs[0]), Rs = null !== Ls && void 0 !== Ls ? Ls : Gs.includes(gs) ? gs : Gs[0], [Ss] = (0, fs.useState)(null !== (ds = null === Ys || void 0 === Ys ? void 0 : Ys.page) && void 0 !== ds ? ds : null), bs = null !== Ss && Gs.includes(Ss) ? [Ss, ...Gs.filter((ss => ss !== Ss))] : Gs, [Ws] = (0, fs.useState)((() => {
        const ds = Nj(qj(ss.manage.state.rules, (ss => ss.value)));
        return Math.max(1, Math.ceil(ds.length / Lj))
      })), cs = bs.flatMap((ss => "rules" === ss ? Array(Ws).fill(ss) : [ss])), Hs = function(ss, ds) {
        const [xs, Bs] = (0, fs.useState)(ss), Gs = xs >= ds;
        return Gs && xs !== 1 / 0 && Bs(1 / 0), (0, fs.useLayoutEffect)((() => {
          if (Gs) return;
          let ss = !0;
          return (0, Os.g)().then((() => {
            ss && Bs((ss => ss + 1))
          })), () => {
            ss = !1
          }
        }), [xs, Gs]), Gs ? 1 / 0 : xs
      }(1, cs.length), vs = cs.slice(0, Hs), Us = new Set(vs), ys = Hs < cs.length, Zs = ys ? vs.filter((ss => "rules" === ss)).length * Lj : 1 / 0, Cs = (0, fs.useRef)(ss.focusRequest);
      Cs.current = ss.focusRequest;
      const As = ss => {
          ps.current = ss, Vs(ss)
        },
        zs = () => {
          var ss, ds;
          rs.current.style.scrollPaddingTop = `${null!==(ss=null===(ds=qs.current)||void 0===ds?void 0:ds.offsetHeight)&&void 0!==ss?ss:0}px`
        },
        as = ss => {
          const ds = rs.current,
            xs = Ns.current.get(ss);
          if (void 0 === xs) return;
          const fs = document.activeElement,
            Bs = Cs.current,
            Gs = null === Bs ? null : xs.querySelector(`[data-lobby-manage-row="${CSS.escape(Bs.name)}"]`);
          zs(), fs instanceof HTMLElement && null !== Gs && void 0 !== Gs && Gs.contains(fs) ? fs.scrollIntoView({
            block: "center"
          }) : null === xs.previousElementSibling ? ds.scrollTop = 0 : xs.scrollIntoView({
            block: "start"
          }), us.current = ds.scrollTop
        },
        ls = ss => {
          (0, Bs.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ss
          }), As(ss), as(ss)
        },
        os = () => {
          var ss, ds;
          const xs = rs.current,
            fs = xs.getBoundingClientRect().top + (null !== (ss = null === (ds = qs.current) || void 0 === ds ? void 0 : ds.offsetHeight) && void 0 !== ss ? ss : 0),
            Bs = Gs.map((ss => {
              var ds, xs;
              return (null !== (ds = null === (xs = Ns.current.get(ss)) || void 0 === xs ? void 0 : xs.getBoundingClientRect().top) && void 0 !== ds ? ds : 1 / 0) - fs
            })),
            Ys = !ys && xs.scrollTop + xs.clientHeight >= xs.scrollHeight - 1;
          es(Gs[(0, Xs.f)(Bs, Ys)])
        },
        ms = () => {
          null !== ps.current && (As(null), os())
        };
      (0, fs.useLayoutEffect)((() => {
        null !== Ys && Gs.includes(Ys.page) && ls(Ys.page)
      }), [null === Ys || void 0 === Ys ? void 0 : Ys.seq]), (0, fs.useLayoutEffect)((() => {
        null === ps.current || Gs.includes(ps.current) || ms()
      }));
      const {
        onFocused: Is
      } = ss, Qs = (0, fs.useCallback)((ss => {
        null !== ps.current && as(ps.current), Is(ss)
      }), [Is]);
      (0, fs.useLayoutEffect)((() => {
        const ss = ps.current;
        null !== ss && (!ys || Gs.indexOf(cs[Hs - 1]) < Gs.indexOf(ss)) && as(ss)
      }), [Hs]), (0, fs.useEffect)((() => {
        const ss = new ResizeObserver((() => {
          null !== ps.current ? as(ps.current) : zs()
        }));
        return ss.observe(rs.current), ss.observe(Es.current), () => {
          ss.disconnect()
        }
      }), []), (0, fs.useLayoutEffect)((() => {
        const ss = qs.current,
          ds = null === ss || void 0 === ss ? void 0 : ss.querySelector(".SegmentedToggleOptionSelected");
        ds && (ss.scrollLeft = Math.min(ds.offsetLeft, Math.max(ss.scrollLeft, ds.offsetLeft + ds.offsetWidth - ss.clientWidth)))
      }), [Rs]);
      return (0, Ts.jsxs)("div", {
        ref: rs,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === ps.current ? os() : Math.abs(rs.current.scrollTop - us.current) > 1 && ms()
        },
        onClick: ss => {
          var ds;
          null !== (ds = qs.current) && void 0 !== ds && ds.contains(ss.target) || ms()
        },
        onFocus: ss => {
          var ds;
          const xs = null === ps.current ? null : Ns.current.get(ps.current);
          !xs || xs.contains(ss.target) || null !== (ds = qs.current) && void 0 !== ds && ds.contains(ss.target) || ms()
        },
        children: [Gs.length > 1 && (0, Ts.jsx)("div", {
          ref: qs,
          className: "LobbyManageChips",
          children: (0, Ts.jsx)(is.d, {
            options: Gs.map((ss => ({
              value: ss,
              label: (0, Ts.jsx)(Fj, {
                page: ss
              }),
              ariaLabel: xs(wj[ss].title)
            }))),
            value: Rs,
            padTabs: "2",
            ariaLabel: xs("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: ls
          })
        }), (0, Ts.jsx)("div", {
          ref: Es,
          className: Ks()("LobbyManageInner", {
            Staging: ys
          }),
          children: Gs.filter((ss => Us.has(ss))).map((ds => {
            const xs = ds === Ls;
            return (0, Ts.jsxs)("section", {
              ref: ss => {
                ss ? Ns.current.set(ds, ss) : Ns.current.delete(ds)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": xs || void 0,
              children: [Gs.length > 1 && (0, Ts.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": xs || void 0,
                "data-pad-unavailable": xs || void 0,
                children: (0, Ts.jsx)(Fs.e, {
                  label: (0, Ts.jsx)(Fj, {
                    page: ds
                  })
                })
              }), (0, Ts.jsx)(Vj, {
                page: ds,
                manage: ss.manage,
                leaderboard: ss.leaderboard,
                focusRequest: ss.focusRequest,
                onFocused: Qs,
                ruleRowsShown: "rules" === ds ? Zs : 1 / 0
              })]
            }, ds)
          }))
        })]
      })
    }

    function Oj(ss) {
      return void 0 === (null === ss || void 0 === ss ? void 0 : ss.page) ? null : {
        page: ss.page,
        seq: ss.seq
      }
    }

    function pj(ss) {
      let {
        leaderboard: ds
      } = ss;
      const xs = function() {
          const ss = (0, rs.g)("lobbyManage"),
            [ds, xs] = (0, fs.useReducer)((ss => ss + 1), 0),
            [Bs] = (0, fs.useState)((() => new Es.b(xs)));
          return (0, fs.useEffect)((() => {
            const ss = Bs.nextDeadline();
            if (null === ss) return;
            const ds = setTimeout((() => {
              Bs.expire(Date.now()), xs()
            }), Math.max(0, ss - Date.now()));
            return () => {
              clearTimeout(ds)
            }
          })), (0, fs.useMemo)((() => null === ss ? null : {
            state: ss,
            send: (ss, ds, fs) => {
              const Gs = Bs.send(ss, ds, null !== fs && void 0 !== fs ? fs : null);
              return xs(), Gs
            },
            statusOf: ss => Bs.statusOf(ss, Date.now()),
            showStatus: (ss, ds) => {
              Bs.show(ss, ds)
            },
            isPending: ss => Bs.isPending(ss)
          }), [ss, ds, Bs])
        }(),
        qs = (0, Xs.g)((0, Gs.d)()),
        Ns = (0, Ys.k)(),
        [Ks, ws] = (0, fs.useState)((() => Oj(Ns))),
        [Ls, Vs] = (0, fs.useState)(null);
      return (0, fs.useEffect)((() => {
        null === Ns && (0, Bs.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, fs.useEffect)((() => {
        null !== Ns && (ws((ss => (null === ss || void 0 === ss ? void 0 : ss.seq) === Ns.seq ? ss : Oj(Ns))), void 0 !== Ns.focusName && "players" === Ns.page ? Vs({
          name: Ns.focusName,
          seq: Ns.seq
        }) : (0, Ys.i)(Ns.seq))
      }), [null === Ns || void 0 === Ns ? void 0 : Ns.seq]), null === xs ? null : (0, Ts.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, Ts.jsx)(ij, {
          pages: (0, Xs.e)(xs.state, qs),
          manage: xs,
          leaderboard: ds,
          focusRequest: Ls,
          onFocused: Ys.i,
          landing: Ks
        })
      })
    }
  },
  39750: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      f: () => rs
    });
    var fs = xs(1807),
      Bs = xs(2396),
      Gs = xs(2367);
    const Ys = 1e4;
    let Xs = 0;

    function rs(ss) {
      const ds = ++Xs;
      return new Promise((xs => {
        const Xs = ds => {
            rs(), clearTimeout(Es), !1 === (null === ds || void 0 === ds ? void 0 : ds.ok) && (0, fs.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ss.type
            }), xs(ds)
          },
          rs = Bs.c.subscribe("lobbyManage", (ss => {
            const xs = function(ss, ds) {
              var xs;
              return null !== (xs = null === ss || void 0 === ss ? void 0 : ss.results.find((ss => ss.requestId === ds))) && void 0 !== xs ? xs : null
            }(ss, ds);
            null !== xs && Xs(xs)
          })),
          Es = setTimeout((() => {
            Xs(null)
          }), Ys);
        Gs.gameBridge.send("lobbyManage", {
          ...ss,
          requestId: ds
        })
      }))
    }
    const Es = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class qs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rs;
        this.onChange = ss, this.sendAction = ds, this.pending = new Map, this.statuses = new Map
      }
      send(ss, ds, xs) {
        var fs;
        return this.statuses.delete(ds), this.pending.set(ds, (null !== (fs = this.pending.get(ds)) && void 0 !== fs ? fs : 0) + 1), this.sendAction(ss).then((ss => {
          var fs;
          const Bs = null !== ss && void 0 !== ss ? ss : {
              requestId: -1,
              ok: !1,
              message: Es
            },
            Gs = (null !== (fs = this.pending.get(ds)) && void 0 !== fs ? fs : 1) - 1;
          Gs > 0 ? this.pending.set(ds, Gs) : this.pending.delete(ds);
          const Ys = !Bs.ok || Bs.message.length > 0 ? Bs.message : null === xs ? null : [xs];
          return null !== Ys && this.statuses.set(ds, {
            ok: Bs.ok,
            text: Ys,
            until: Date.now() + 4e3
          }), this.onChange(), Bs
        }))
      }
      show(ss, ds) {
        this.statuses.set(ss, {
          ...ds,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ss) {
        for (const [ds, xs] of this.statuses) xs.until <= ss && this.statuses.delete(ds)
      }
      nextDeadline() {
        let ss = null;
        for (const xs of this.statuses.values()) {
          var ds;
          ss = Math.min(null !== (ds = ss) && void 0 !== ds ? ds : 1 / 0, xs.until)
        }
        return ss
      }
      statusOf(ss, ds) {
        const xs = this.statuses.get(ss);
        return !xs || xs.until <= ds ? null : {
          ok: xs.ok,
          text: xs.text
        }
      }
      isPending(ss) {
        return this.pending.has(ss)
      }
    }
  },
  39756: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      e: () => Ns,
      g: () => qs,
      k: () => Es,
      m: () => Ys,
      o: () => fs,
      r: () => Gs
    });
    const fs = 2;

    function Bs(ss, ds, xs) {
      const fs = ss.filter((ss => ss.name !== ds)),
        Bs = fs.filter((ss => "none" === ss.role)).sort(((ss, ds) => ds.at - ss.at)),
        Gs = fs.filter((ss => "none" !== ss.role)).sort(((ss, ds) => xs.indexOf(ss.role) - xs.indexOf(ds.role) || ds.at - ss.at));
      return [...ss.some((ss => ss.name === ds)) && null !== ds ? [ds] : [], ...[...Bs, ...Gs].map((ss => ss.name))]
    }

    function Gs(ss, ds) {
      const xs = ss.banned.map((ss => ss.name)),
        fs = new Set(xs);
      return {
        here: Bs(ss.here, ds, ss.roles.map((ss => ss.role))),
        away: ss.away.filter((ss => !fs.has(ss.name))).map((ss => ss.name)),
        banned: xs
      }
    }

    function Ys(ss, ds, xs) {
      const fs = new Set([...ss.here, ...ss.away, ...ss.banned]),
        Bs = Gs(ds, xs),
        Ys = ds => {
          const xs = Bs[ds].filter((ss => !fs.has(ss)));
          for (const ss of xs) fs.add(ss);
          return [...ss[ds], ...xs]
        };
      return {
        here: Ys("here"),
        away: Ys("away"),
        banned: Ys("banned")
      }
    }

    function Xs(ss, ds) {
      const xs = ss.here.find((ss => ss.name === ds));
      if (xs) return {
        section: "here",
        player: xs
      };
      const fs = ss.banned.find((ss => ss.name === ds));
      if (fs) return {
        section: "banned",
        bannedAt: fs.at
      };
      const Bs = ss.away.find((ss => ss.name === ds));
      return Bs ? {
        section: "away",
        player: Bs
      } : {
        section: "gone"
      }
    }
    const rs = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Es(ss) {
      const ds = ss.can.roles.filter((ds => "none" !== ds || "none" !== ss.role));
      return ds.some((ds => ds !== ss.role)) ? ds : []
    }

    function qs(ss, ds) {
      if ("banned" === ss.section) return {
        ...rs,
        unban: !0
      };
      if ("gone" === ss.section) return rs;
      const {
        player: xs
      } = ss, fs = "here" === ss.section, Bs = Es(xs), Gs = fs && ds && null !== xs.gamemode && xs.can.gamemode;
      return {
        gamemode: Gs,
        roles: Bs,
        fixedRole: 0 !== Bs.length || "none" === xs.role && !Gs ? null : xs.role,
        kick: fs && xs.can.kick,
        ban: xs.can.ban,
        unban: !1
      }
    }

    function Ns(ss, ds) {
      return ss.here.filter((ss => ss.name !== ds && "none" === ss.role && ss.can.kick)).length
    }
  },
  39938: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ns
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(2030),
      Xs = xs(1774),
      rs = xs(1787),
      Es = xs(1676),
      qs = xs(1518);

    function Ns(ss) {
      let {
        label: ds,
        icon: xs,
        placeholder: Bs,
        onSubmit: Ns
      } = ss;
      const Ks = (0, fs.useRef)(null),
        [ws, Ls] = (0, fs.useState)(""),
        [Vs, Fs] = (0, fs.useState)("Enter"),
        [is, Os] = (0, fs.useState)(null);
      (0, fs.useEffect)((() => {
        if ("Success" !== Vs && "Error" !== Vs) return;
        const ss = setTimeout((() => {
          "Success" === Vs && Ks.current && (Ks.current.value = "", Ls("")), Fs("Enter")
        }), "Success" === Vs ? 1e3 : 4e3);
        return () => {
          clearTimeout(ss)
        }
      }), [Vs]);
      const ps = () => {
        const ss = ws.trim();
        "" !== ss && "Enter" === Vs && (Fs("Loading"), Ns(ss).then((ss => {
          Ks.current && ("error" in ss ? null === ss.error ? Fs("Enter") : (Os(ss.error), Fs("Error")) : Fs("Success"))
        })))
      };
      return (0, qs.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ss => {
          ss.target === Ks.current && "Escape" !== ss.key && ss.stopPropagation()
        },
        children: [(0, qs.jsxs)("div", {
          className: Gs()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Vs}`),
          children: ["Loading" === Vs && (0, qs.jsx)(rs.d, {}), "Success" === Vs && (0, qs.jsx)(Es.e, {
            name: "check"
          }), "Error" === Vs && is]
        }), (0, qs.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, qs.jsx)(Ys.e, {
            className: "PlayerSearchInput",
            domRef: Ks,
            maxLength: 32,
            placeholderText: Bs,
            ariaLabel: Bs,
            stopPropagation: !1,
            onValueChange: ss => {
              Ls(ss)
            },
            onEnter: ps
          }), (0, qs.jsxs)(Xs.e, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Vs || "" === ws.trim(),
            onClick: ps,
            children: [(0, qs.jsx)(Es.e, {
              name: xs
            }), " ", ds]
          })]
        })]
      })
    }
  },
  39926: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ns
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1418),
      Xs = xs(1676),
      rs = xs(1518);
    const Es = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      qs = ["unlisted", "public", "whitelist", "private"];

    function Ns(ss) {
      let {
        visibility: ds,
        onPick: xs
      } = ss;
      const {
        t: Bs
      } = (0, Ys.I)(), Ns = (0, fs.useRef)([]);
      return (0, rs.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Bs("worldSocial:whoCanJoin"),
        children: qs.map(((ss, fs) => {
          const Ys = ss === ds;
          return (0, rs.jsxs)("button", {
            ref: ss => {
              Ns.current[fs] = ss
            },
            type: "button",
            className: Gs()("WorldSocialTile", {
              WorldSocialTileSelected: Ys
            }),
            "aria-pressed": Ys,
            tabIndex: Ys ? 0 : -1,
            onKeyDown: ss => {
              ((ss, ds) => {
                const xs = "ArrowRight" === ss.key || "ArrowDown" === ss.key ? 1 : "ArrowLeft" === ss.key || "ArrowUp" === ss.key ? -1 : 0;
                var fs;
                0 !== xs && (ss.preventDefault(), null === (fs = Ns.current[(ds + xs + qs.length) % qs.length]) || void 0 === fs || fs.focus())
              })(ss, fs)
            },
            onClick: () => {
              xs(ss)
            },
            children: [(0, rs.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, rs.jsx)(Xs.e, {
                name: Es[ss]
              })
            }), (0, rs.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, rs.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Bs(`worldSocial:${ss}`)
              }), (0, rs.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Bs(`worldSocial:${ss}Description`)
              })]
            })]
          }, ss)
        }))
      })
    }
  },
  39936: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs
    });
    var fs = xs(1418),
      Bs = xs(4186),
      Gs = xs(5695),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        zE: ds,
        children: xs,
        ...Xs
      } = ss;
      const {
        t: rs
      } = (0, fs.I)();
      return (0, Ys.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          ds.onChange(!ds.on)
        },
        children: (0, Ys.jsx)(Bs.e, {
          ...Xs,
          opensProfileCard: !1,
          children: (0, Ys.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ss => {
              ss.stopPropagation()
            },
            children: [xs, (0, Ys.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Ys.jsx)(Gs.e, {
                checked: ds.on,
                disabled: !1,
                ariaLabel: rs("worldSocial:letJoin", {
                  playerName: Xs.playerSocialPreview.name
                }),
                onChange: ss => {
                  ds.onChange(ss.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  39918: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Vs
    });
    var fs = xs(66),
      Bs = xs(1418),
      Gs = xs(2268),
      Ys = xs(117),
      Xs = xs(16),
      rs = xs(1807),
      Es = xs(4228),
      qs = xs(5609),
      Ns = xs(36527),
      Ks = xs(1774),
      ws = xs(1676),
      Ls = xs(1518);

    function Vs(ss) {
      let {
        worldCode: ds,
        message: xs,
        discordInvite: Vs
      } = ss;
      const {
        t: Fs
      } = (0, Bs.I)(), {
        isTouchScreen: is
      } = (0, Xs.o)(["isTouchScreen"]), Os = Ys.featureFlags.canUseInviteLinks, ps = (0, Ns.g)(Os && null === xs), [us, gs] = (0, Es.j)(), es = (0, fs.useRef)(null);
      if (null !== xs) return (0, Ls.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Ls.jsx)(ws.e, {
          name: "lock"
        }), (0, Ls.jsx)("span", {
          children: xs
        })]
      });
      const Rs = Os ? ps : ds,
        Ss = is && Os && (0, Es.d)();
      return (0, Ls.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!Os && (0, Ls.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Fs("worldSocial:worldCode")
        }), (0, Ls.jsx)("input", {
          ref: es,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== Rs && void 0 !== Rs ? Rs : "",
          "aria-label": Fs(Os ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ss => {
            ss.currentTarget.select()
          }
        }), (0, Ls.jsxs)(Ks.e, {
          className: "WorldSocialCopy",
          disabled: null === Rs,
          onClick: () => {
            null !== Rs && (0, Es.g)(Rs, {
              useShareSheet: Ss,
              onOutcome: ss => {
                if ((0, rs.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== ss || Os ? ss : "code"
                  }), "copied" === ss) gs();
                else if ("failed" === ss) {
                  var ds;
                  null === (ds = es.current) || void 0 === ds || ds.focus(), Gs.g.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, Ls.jsx)(ws.e, {
            name: us ? "check" : Ss ? "up-from-bracket" : "copy"
          }), " ", Fs(us ? "general:copied" : Ss ? "worldSocial:share" : "general:copy")]
        }), Vs && (0, Ls.jsxs)(Ks.e, {
          className: "WorldSocialCopy",
          onClick: qs.openDiscordInvite,
          children: [(0, Ls.jsx)(ws.e, {
            name: "user-plus"
          }), " ", Fs("general:invite")]
        })]
      })
    }
  },
  39934: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => ws,
      f: () => Ks,
      h: () => Ns
    });
    var fs = xs(721),
      Bs = xs(1418),
      Gs = xs(1963),
      Ys = xs(4186),
      Xs = xs(4128),
      rs = xs(1774),
      Es = xs(39936),
      qs = xs(1518);

    function Ns(ss, ds) {
      var xs;
      return {
        isError: !1,
        name: ss,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== ds && void 0 !== ds ? ds : {},
        nameColour: null !== (xs = null === ds || void 0 === ds ? void 0 : ds.nameColour) && void 0 !== xs ? xs : fs.d,
        location: {
          status: "offline"
        }
      }
    }

    function Ks(ss) {
      let {
        player: ds,
        isFriend: xs = !1,
        status: fs,
        showLocation: rs = void 0 === fs,
        zE: Ns,
        onSendFriendRequest: Ks,
        actions: ws,
        zIndex: Ls
      } = ss;
      const {
        t: Vs
      } = (0, Bs.I)();
      let Fs = fs;
      null !== Ns && void 0 !== Ns && Ns.on && (Fs = (0, qs.jsxs)(qs.Fragment, {
        children: [null !== fs && void 0 !== fs ? fs : (0, qs.jsx)(Xs.e, {
          socialPreview: ds
        }), (0, qs.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Vs("worldSocial:canJoin")]
        })]
      }));
      const is = {
        playerSocialPreview: ds,
        isFriend: xs,
        hideFriendBadge: !0,
        onFriendRemoved: xs ? ss => {
          Gs.b.removeFriendFromState(ss)
        } : void 0,
        status: Fs,
        showLocation: rs,
        onSendFriendRequest: Ks,
        zIndex: Ls
      };
      return Ns ? (0, qs.jsx)(Es.e, {
        ...is,
        zE: Ns,
        children: ws
      }) : (0, qs.jsx)(Ys.e, {
        ...is,
        opensProfileCard: !1,
        children: ws || void 0
      })
    }

    function ws(ss) {
      let {
        row: ds,
        zE: xs,
        canInvite: fs,
        invited: Gs,
        onInvite: Ys,
        zIndex: Xs
      } = ss;
      const {
        t: Es
      } = (0, Bs.I)(), Ns = "online" === ds.place ? rs.e : rs.g;
      return (0, qs.jsx)(Ks, {
        player: ds.friend,
        isFriend: !0,
        status: "here" === ds.place ? Es("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        zE: xs,
        zIndex: Xs,
        actions: fs && (0, qs.jsx)(Ns, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Gs,
          onClick: Ys,
          ariaLabel: `${Es("worldSocial:invite")} ${ds.friend.name}`,
          children: Es(Gs ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  39901: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      e: () => Ys,
      g: () => Es
    });
    var fs = xs(66),
      Bs = xs(5995),
      Gs = xs(2268);

    function Ys(ss) {
      const ds = {
        lobbyName: ss,
        answer: null,
        response: Bs.b.getSocialSettings(ss)
      };
      return ds.response.then((ss => {
        ds.answer = ss
      })), ds
    }
    const Xs = new Map;

    function rs(ss) {
      Xs.set(ss.lobbyName, ss)
    }

    function Es(ss) {
      const [ds] = (0, fs.useState)((() => function(ss) {
        var ds;
        const xs = null !== (ds = Xs.get(ss)) && void 0 !== ds ? ds : null;
        return null !== xs && void 0 !== xs && xs.answer && "error" in xs.answer ? null : xs
      }(ss))), [xs, Ys] = (0, fs.useState)((() => null !== ds && void 0 !== ds && ds.answer && "settings" in ds.answer ? ds.answer.settings : null)), [rs, Es] = (0, fs.useState)(!0), [qs, Ns] = (0, fs.useState)(null !== xs), Ks = (0, fs.useRef)(xs);
      Ks.current = xs;
      const ws = (0, fs.useRef)(0),
        Ls = (0, fs.useRef)(0),
        Vs = (0, fs.useRef)(!1),
        Fs = (0, fs.useRef)(!0),
        is = (0, fs.useCallback)((async ds => {
          const xs = ++ws.current,
            fs = await (null !== ds && void 0 !== ds ? ds : Bs.b.getSocialSettings(ss));
          Fs.current && xs === ws.current && (Ns(!0), Es(!1), "error" in fs || Ys(fs.settings))
        }), [ss]),
        Os = (0, fs.useCallback)((() => {
          Es(!0), is()
        }), [is]),
        ps = (0, fs.useCallback)((() => {
          Ls.current > 0 ? Vs.current = !0 : is()
        }), [is]);
      (0, fs.useEffect)((() => (Fs.current = !0, Xs.delete(ss), Es(!0), is(null === ds || void 0 === ds ? void 0 : ds.response), () => {
        Fs.current = !1
      })), [is, ss, ds]);
      const us = ss => {
        ws.current++, Es(!1), Ks.current = ss, Ys(ss)
      };
      return {
        settings: xs,
        loading: rs,
        answered: qs,
        retry: Os,
        refresh: ps,
        change: async function(ds, xs) {
          let {
            quiet: fs = !1,
            onAnswer: Ys
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Xs = Ks.current;
          if (null === Xs) return !1;
          us(xs(Xs)), Ls.current > 0 && (Vs.current = !0), Ls.current++;
          const rs = await Bs.b.setSocialSettings(ss, ds);
          Ls.current--;
          const Es = !("error" in rs);
          if (!Fs.current) return Es;
          if (null === Ys || void 0 === Ys || Ys(rs), fs);
          else if ("error" in rs) Gs.g.showMessage({
            translationKey: rs.error
          });
          else
            for (const ss of rs.notFound) Gs.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ss
              }
            });
          if (Ls.current > 0) return Es;
          const qs = Vs.current;
          return Vs.current = !1, !qs && "settings" in rs ? us(rs.settings) : (qs || us(Xs), is()), Es
        }
      }
    }
  },
  39944: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      g: () => Gs
    });
    var fs = xs(724);
    const Bs = new Map;

    function Gs(ss, ds) {
      var xs;
      const fs = null !== (xs = Bs.get(ss)) && void 0 !== xs ? xs : new Map;
      fs.set(ds, Date.now()), Bs.set(ss, fs)
    }

    function Ys(ss) {
      const ds = Bs.get(ss);
      if (!ds) return [];
      const xs = Date.now();
      for (const [Bs, Gs] of ds) xs - Gs >= fs.m && ds.delete(Bs);
      return [...ds.keys()]
    }
  },
  39910: (ss, ds, xs) => {
    function fs(ss, ds) {
      const xs = ds.toLowerCase();
      for (const fs of ss)
        if (fs.toLowerCase() === xs) return !0;
      return !1
    }

    function Bs(ss, ds, xs) {
      const Bs = [],
        Gs = [],
        Ys = [];
      for (const Xs of ss) !Xs.isError && Xs.name && ("inGame" === Xs.location.status && Xs.location.inLobbyName === ds || fs(xs, Xs.name) ? Gs.push({
        friend: Xs,
        place: "here"
      }) : "offline" === Xs.location.status ? Ys.push({
        friend: Xs,
        place: "offline"
      }) : Bs.push({
        friend: Xs,
        place: "online"
      }));
      return [...Bs, ...Gs, ...Ys]
    }

    function Gs(ss, ds, xs) {
      const Bs = [],
        Gs = ss.flatMap((ss => "here" === ss.place ? [ss.friend.name] : []));
      for (const Ys of [...Gs, ...ds]) fs(Bs, Ys) || fs(xs, Ys) || Bs.push(Ys);
      return Bs
    }

    function Ys(ss, ds) {
      return null === ss || void 0 === ss || !ss.canManage || fs(ss.whitelist, ds) ? "none" : "whitelist" === ss.visibility ? "required" : "quiet"
    }

    function Xs(ss) {
      if (null === ss) return !0;
      const {
        visibility: ds
      } = ss;
      return "public" === ds || "unlisted" === ds || "whitelist" === ds && ss.canManage
    }

    function rs(ss, ds, xs) {
      if (xs) {
        const xs = ds.filter((ds => !fs(ss.whitelist, ds)));
        return {
          ...ss,
          whitelist: [...ss.whitelist, ...xs]
        }
      }
      return {
        ...ss,
        whitelist: ss.whitelist.filter((ss => !fs(ds, ss)))
      }
    }

    function Es(ss, ds) {
      const xs = [];
      for (let fs = 0; fs < ss.length; fs += ds) xs.push(ss.slice(fs, fs + ds));
      return xs
    }
    xs.d(ds, {
      c: () => Xs,
      f: () => Gs,
      h: () => Bs,
      l: () => fs,
      p: () => Es,
      r: () => Ys,
      u: () => rs
    })
  },
  40175: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(66),
      Bs = xs(3847);

    function Gs() {
      const ss = (0, Bs.g)("lobbyLeaderboardInfo");
      return (0, fs.useMemo)((() => function(ss) {
        if (null === ss) return null;
        const ds = Object.entries(ss),
          xs = ds.filter((ss => {
            let [, ds] = ss;
            return void 0 !== ds
          }));
        if (xs.length === ds.length) return ss;
        const fs = Object.fromEntries(xs),
          Bs = Object.keys(ss).filter((ss => !Object.hasOwn(fs, ss)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Bs.join(", ")}`), fs
      }(ss)), [ss])
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);