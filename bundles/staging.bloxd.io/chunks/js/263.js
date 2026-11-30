export const id = 263;
export const ids = [263];
export const modules = {
  43298: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      LobbyManageView: () => cQ
    });
    var Ts = fs(53),
      ws = fs(1636),
      Ds = fs(38982),
      Ks = fs(3534),
      ls = fs(3542),
      Fs = fs(3519),
      vs = fs(38652);

    function Us() {
      const [ss, Qs] = (0, Ts.useState)(new Map);
      return {
        get: Qs => ss.get(Qs),
        hold: (0, Ts.useCallback)(((ss, fs, Ts) => {
          Qs((Qs => new Map(Qs).set(ss, fs))), Ts.then((() => {
            Qs((Qs => {
              const fs = new Map(Qs);
              return fs.delete(ss), fs
            }))
          }))
        }), [])
      }
    }
    var Hs = fs(1165),
      as = fs.n(Hs),
      Bs = fs(1260),
      Os = fs(1500),
      As = fs(1491),
      Ms = fs(3877),
      ys = fs(4408),
      es = fs(4924);
    var ns = fs(2192),
      Ns = fs(1602),
      cs = fs(38656),
      Gs = fs(3869),
      Cs = fs(3989),
      ks = fs(38771),
      hs = fs(4549),
      Zs = fs(351);

    function Ls(ss, Qs, fs) {
      return Qs.map((Qs => {
        if ("string" === typeof Qs) return Qs;
        const Ts = "str" in Qs ? Qs.str : Qs;
        return "string" === typeof Ts ? Ts : "entityName" in Ts ? Ts.entityName : "translationKey" in Ts ? ss(Ts.translationKey, (0, Bs.u)(Ts.params, fs)) : ""
      })).join("")
    }

    function ds(ss, Qs, fs, Ts, ws) {
      return ws - Ts < 6e4 ? ss(`${fs}JustNow`) : ss(fs, {
        time: (0, Zs.hb)((0, Bs.r)(Qs, fs), Ts, ws)
      })
    }
    var ts = fs(2118),
      rs = fs(1839),
      us = fs(1357);

    function Is(ss) {
      let {
        status: Qs
      } = ss;
      return (0, us.jsx)("span", {
        className: as()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Qs.ok
        }),
        children: (0, us.jsx)(ts.e, {
          text: Qs.text
        })
      })
    }

    function ps(ss) {
      let {
        names: Qs,
        cap: fs,
        filterFrom: ws,
        moreLabel: Ds,
        reveal: Ks = null,
        renderRow: ls
      } = ss;
      const {
        t: Fs
      } = (0, Bs.D)(), [vs, Us] = (0, Ts.useState)(!1), [Hs, as] = (0, Ts.useState)(""), As = vs || null !== Ks && Qs.indexOf(Ks) >= fs, ys = (As || Qs.length <= fs) && null !== ws && Qs.length > ws, es = Hs.trim().toLowerCase();
      let ns = As ? Qs : Qs.slice(0, fs);
      return ys && "" !== es && (ns = ns.filter((ss => ss.toLowerCase().includes(es)))), (0, us.jsxs)(us.Fragment, {
        children: [ys && (0, us.jsx)(rs.e, {
          className: "LobbyManageFilter",
          placeholderText: Fs("lobbyManage:findName"),
          ariaLabel: Fs("lobbyManage:findName"),
          onValueChange: ss => {
            as(ss)
          }
        }), ns.length > 0 && (0, us.jsx)("div", {
          className: "PlayerRows",
          children: ns.map(((ss, Qs) => ls(ss, ns.length - Qs)))
        }), !As && Qs.length > fs && (0, us.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, us.jsx)(Ms.d, {
            label: (0, us.jsxs)(us.Fragment, {
              children: [Ds, " ", (0, us.jsx)(Os.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Us(!0)
            }
          })
        })]
      })
    }

    function xs(ss) {
      let {
        value: Qs,
        placeholder: fs,
        ariaLabel: ws,
        maxLength: Ds,
        wide: Ks = !1,
        onSave: ls
      } = ss;
      const Fs = (0, Ts.useRef)(null),
        [vs, Us] = (0, Ts.useState)(0),
        Hs = (0, Ts.useRef)(!0),
        Bs = (0, Ts.useRef)(null),
        Os = (0, Ts.useRef)({
          value: Qs,
          onSave: ls
        });
      Os.current = {
        value: Qs,
        onSave: ls
      };
      const As = () => {
        const ss = Bs.current;
        Bs.current = null, null !== ss && ss !== Os.current.value && Os.current.onSave(ss).then((() => {
          Hs.current && Us((ss => ss + 1))
        }))
      };
      return (0, Ts.useEffect)((() => {
        null === Bs.current && Fs.current && (Fs.current.value = Qs)
      }), [Qs, vs]), (0, Ts.useEffect)((() => () => {
        Hs.current = !1, As()
      }), []), (0, us.jsx)("div", {
        className: as()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Ks
        }),
        onBlur: As,
        children: (0, us.jsx)(rs.e, {
          domRef: Fs,
          defaultValue: Qs,
          placeholderText: fs,
          ariaLabel: ws,
          maxLength: Ds,
          onValueChange: ss => {
            Bs.current = ss
          },
          onEnter: As
        })
      })
    }
    const qs = ["mod", "coOwner"],
      ms = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function is(ss) {
      var Qs, fs, Ds;
      let {
        name: Ks,
        place: ls,
        openedIn: Fs,
        isYou: vs,
        manage: Hs,
        hiddenNames: as,
        zIndex: As
      } = ss;
      const {
        t: Ms,
        selectedLanguage: ys
      } = (0, Bs.D)(), [es, ns] = (0, Ts.useState)(null), {
        state: Zs
      } = Hs, ts = `player:${Ks}`, rs = (0, cs.g)(ls, null !== Zs.gamemodes), ps = Hs.statusOf(ts), xs = Hs.isPending(ts), is = Us(), Vs = Date.now(), Es = ss => {
        var Qs, fs;
        return null !== (Qs = null === (fs = (ss => Zs.roles.find((Qs => Qs.role === ss)))(ss)) || void 0 === fs ? void 0 : fs.label) && void 0 !== Qs ? Qs : ss
      }, zs = ss => {
        const Qs = ms[ss];
        return void 0 === Qs ? void 0 : Ms(Qs)
      }, Ys = "here" === ls.section || "away" === ls.section ? ls.player : null, gs = null !== (Qs = is.get("role")) && void 0 !== Qs ? Qs : null === Ys || void 0 === Ys ? void 0 : Ys.role, bs = "here" === ls.section ? ls.player.id : null, {
        playerSocialPreview: Ws,
        isFriend: Xs
      } = null === bs ? {
        playerSocialPreview: (0, ks.f)(Ks, null),
        isFriend: !1
      } : (0, Cs.h)(bs, Ks), Rs = function() {
        Hs.send(...arguments)
      }, Ps = (ss, Qs) => {
        is.hold("role", ss, Hs.send({
          type: "setRole",
          name: Ks,
          role: ss
        }, ts, Qs))
      };
      let os = null;
      if ("ban" === (null === es || void 0 === es ? void 0 : es.kind)) os = Ms("lobbyManageEntry:banConfirm", {
        playerName: Ks
      });
      else if ("role" === (null === es || void 0 === es ? void 0 : es.kind)) {
        var Ss;
        os = `${Ms("lobbyManage:roleConfirm",{playerName:Ks,role:Es(es.role)})} ${null!==(Ss=zs(es.role))&&void 0!==Ss?Ss:""}`
      } else if (ps) os = (0, us.jsx)(Is, {
        status: ps
      });
      else if (vs) os = Ms("lobbyManage:you");
      else if ("here" === ls.section) "none" === ls.player.role && Vs - ls.player.at < 6e5 && (os = ds(Ms, ys.code, "lobbyManage:joinedAgo", ls.player.at, Vs));
      else if ("away" === ls.section) {
        if (ls.player.at > 0) {
          const ss = "kicked" === ls.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          os = ds(Ms, ys.code, ss, ls.player.at, Vs)
        }
      } else "banned" === ls.section ? null !== ls.bannedAt && (os = ds(Ms, ys.code, "lobbyManage:bannedAgo", ls.bannedAt, Vs)) : "banned" === Fs && (os = Ms("lobbyManageEntry:unbanned"));
      return (0, us.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Ks,
        children: (0, us.jsxs)(Gs.e, {
          playerSocialPreview: Ws,
          isFriend: Xs,
          status: os,
          opensProfileCard: !vs && (0, Cs.i)(!0, Ks, as),
          zIndex: As,
          children: [null !== es && (0, us.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === es.kind && (0, us.jsxs)(Ns.J, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                ns(null), Rs({
                  type: "ban",
                  name: Ks
                }, ts)
              },
              children: [(0, us.jsx)(Os.e, {
                name: "gavel"
              }), (0, us.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Ms("lobbyManageEntry:ban")
              })]
            }), "role" === es.kind && (0, us.jsx)(Ns.h, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: es.role
              },
              onClick: () => {
                ns(null), Ps(es.role)
              },
              children: Ms("lobbyManage:makeRole", {
                role: Es(es.role)
              })
            }), (0, us.jsx)(Ns.k, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                ns(null)
              },
              children: Ms("general:cancel")
            })]
          }), null === es && (0, us.jsxs)(us.Fragment, {
            children: [(0, us.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [rs.gamemode && null !== Ys && (0, us.jsx)(hs.d, {
                options: (null !== (fs = Zs.gamemodes) && void 0 !== fs ? fs : []).map((ss => ({
                  value: ss.value,
                  label: Ls(Ms, ss.label, as)
                }))),
                value: null !== (Ds = is.get("gamemode")) && void 0 !== Ds ? Ds : Ys.gamemode,
                disabled: xs,
                revealOnOpen: !0,
                onChange: ss => {
                  (0, ws.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ss.value
                  }), is.hold("gamemode", ss.value, Hs.send({
                    type: "setGamemode",
                    name: Ks,
                    gamemode: ss.value
                  }, ts))
                }
              }), rs.roles.length > 0 && null !== Ys && (0, us.jsx)(hs.d, {
                options: [...Zs.roles].reverse().filter((ss => rs.roles.includes(ss.role))).map((ss => ({
                  value: ss.role,
                  label: ss.label
                }))),
                value: "none" === gs ? void 0 : gs,
                placeholder: Ms("lobbyManageEntry:giveRole"),
                disabled: xs,
                revealOnOpen: !0,
                onChange: ss => {
                  var Qs;
                  (Qs = ss.value) !== (null === Ys || void 0 === Ys ? void 0 : Ys.role) && (qs.includes(Qs) ? ns({
                    kind: "role",
                    role: Qs
                  }) : ((0, ws.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Qs
                  }), Ps(Qs, zs(Qs))))
                }
              }), null !== rs.fixedRole && (0, us.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Es(rs.fixedRole)
              })]
            }), (0, us.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [rs.kick && (0, us.jsxs)(Ns.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Ms("lobbyManageEntry:kick")} ${Ks}`,
                disabled: xs,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Rs({
                    type: "kick",
                    name: Ks
                  }, ts)
                },
                children: [(0, us.jsx)(Os.e, {
                  name: "person-falling-burst"
                }), (0, us.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ms("lobbyManageEntry:kick")
                })]
              }), rs.ban && (0, us.jsxs)(Ns.M, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Ms("lobbyManageEntry:ban")} ${Ks}`,
                disabled: xs,
                padDestructive: !0,
                onClick: () => {
                  ns({
                    kind: "ban"
                  })
                },
                children: [(0, us.jsx)(Os.e, {
                  name: "gavel"
                }), (0, us.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ms("lobbyManageEntry:ban")
                })]
              }), rs.unban && (0, us.jsxs)(Ns.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Ms("lobbyManageEntry:unban")} ${Ks}`,
                disabled: xs,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Rs({
                    type: "unban",
                    name: Ks
                  }, ts)
                },
                children: [(0, us.jsx)(Os.e, {
                  name: "user-unlock"
                }), (0, us.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ms("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function Vs(ss) {
      var Qs, fs, ws, Ds;
      let {
        manage: Ks,
        focusRequest: ls,
        onFocused: Fs
      } = ss;
      const {
        t: vs
      } = (0, Bs.D)(), Us = (0, ns.f)("players"), Hs = (0, ns.f)("hiddenPlayerNames"), as = (0, Ts.useRef)(null), {
        state: As
      } = Ks, ys = null === Us.localId ? null : null !== (Qs = null === (fs = Us.byId[Us.localId]) || void 0 === fs ? void 0 : fs.name) && void 0 !== Qs ? Qs : null, [es] = (0, Ts.useState)((() => (0, cs.s)(As, ys))), Gs = (0, cs.l)(es, As, ys), [Cs, ks] = (0, Ts.useState)(!1), hs = (0, cs.d)(As, ys), Zs = Ks.statusOf("kickAll");
      (0, Ts.useEffect)((() => {
        var ss, Qs;
        if (null === ls) return;
        const fs = null === (ss = as.current) || void 0 === ss ? void 0 : ss.querySelector(`[data-lobby-manage-row="${CSS.escape(ls.name)}"]`);
        null === fs || void 0 === fs || fs.scrollIntoView({
          block: "center"
        }), null === fs || void 0 === fs || null === (Qs = fs.querySelector(".ProfilePreview")) || void 0 === Qs || Qs.focus({
          preventScroll: !0
        }), Fs(ls.seq)
      }), [null === ls || void 0 === ls ? void 0 : ls.seq]);
      const Ls = ss => (Qs, fs) => (0, us.jsx)(is, {
        name: Qs,
        place: (0, cs.b)(As, Qs),
        openedIn: ss,
        isYou: Qs === ys,
        manage: Ks,
        hiddenNames: Hs,
        zIndex: fs
      }, Qs);
      return (0, us.jsxs)("div", {
        ref: as,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Gs.here.length > 0 && (0, us.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, us.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, us.jsx)(Ms.d, {
              label: vs("lobbyManage:here"),
              meta: As.here.length
            }), hs >= cs.o && !Cs && (0, us.jsxs)(Ns.M, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Ks.isPending("kickAll"),
              onClick: () => {
                ks(!0)
              },
              children: [(0, us.jsx)(Os.e, {
                name: "person-falling-burst"
              }), " ", vs("lobbyManage:kickAll")]
            })]
          }), Cs && hs >= cs.o && (0, us.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, us.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: vs("lobbyManage:kickAllConfirm", {
                count: hs
              })
            }), (0, us.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, us.jsx)(Ns.J, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  ks(!1), Ks.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: vs("lobbyManage:kickAll")
              }), (0, us.jsx)(Ns.k, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  ks(!1)
                },
                children: vs("general:cancel")
              })]
            })]
          }), Zs && (0, us.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, us.jsx)(Is, {
              status: Zs
            })
          }), (0, us.jsx)(ps, {
            names: Gs.here,
            cap: Gs.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: Ls("here")
          })]
        }), Gs.away.length > 0 && (0, us.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, us.jsx)(Ms.d, {
            label: vs("lobbyManage:notHere"),
            meta: Gs.away.length
          }), (0, us.jsx)(ps, {
            names: Gs.away,
            cap: 5,
            filterFrom: null,
            moreLabel: vs("lobbyManage:allCount", {
              count: Gs.away.length
            }),
            reveal: null !== (ws = null === ls || void 0 === ls ? void 0 : ls.name) && void 0 !== ws ? ws : null,
            renderRow: Ls("away")
          })]
        }), Gs.banned.length > 0 && (0, us.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, us.jsx)(Ms.d, {
            label: vs("lobbyManage:banned"),
            meta: Gs.banned.length
          }), (0, us.jsx)(ps, {
            names: Gs.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: vs("lobbyManage:allCount", {
              count: Gs.banned.length
            }),
            reveal: null !== (Ds = null === ls || void 0 === ls ? void 0 : ls.name) && void 0 !== Ds ? Ds : null,
            renderRow: Ls("banned")
          })]
        })]
      })
    }
    var Es = fs(5674),
      zs = fs(1796),
      Ys = fs(38751),
      gs = fs(38767),
      bs = fs(38760),
      Ws = fs(38757),
      Xs = fs(38784),
      Rs = fs(38773),
      Ps = fs(38778);

    function os(ss) {
      const Qs = new Set;
      for (const fs of ss) Qs.add(fs.toLowerCase());
      return Qs
    }

    function Ss(ss) {
      var Qs, fs;
      let {
        state: ws,
        lobbyName: Ds,
        listed: Ks,
        isListed: ls,
        iN: Fs,
        zC: vs,
        statusOf: Us
      } = ss;
      const {
        t: Hs,
        selectedLanguage: as
      } = (0, Bs.D)(), Os = (0, zs.j)(), As = (0, ns.f)("players"), ys = null === As.localId ? null : null !== (Qs = null === (fs = As.byId[As.localId]) || void 0 === fs ? void 0 : fs.name) && void 0 !== Qs ? Qs : null, es = (0, Ts.useMemo)((() => (0, Ws.g)(Os.friends, Ds, ws.here.map((ss => ss.name)))), [Os.friends, Ds, ws.here]), Ns = new Map(es.map((ss => [ss.friend.name.toLowerCase(), ss]))), cs = function(ss) {
        let {
          refused: Qs,
          listed: fs,
          here: Ts,
          friends: ws,
          excluded: Ds
        } = ss;
        const Ks = os(Ds),
          ls = ss => ss.filter((ss => {
            const Qs = ss.toLowerCase();
            return !Ks.has(Qs) && (Ks.add(Qs), !0)
          }));
        return {
          added: [],
          refused: ls(Qs),
          listed: ls(fs),
          suggested: ls([...Ts, ...ws])
        }
      }({
        refused: ws.refused.map((ss => ss.name)),
        listed: Ks,
        here: ws.here.map((ss => ss.name)),
        friends: es.flatMap((ss => "here" === ss.place ? [] : [ss.friend.name])),
        excluded: [...null === ys ? [] : [ys], ...[...ws.here, ...ws.away].flatMap((ss => "none" === ss.role || (0, Ws.j)(Ks, ss.name) ? [] : [ss.name]))]
      }), [Gs] = (0, Ts.useState)(cs), [hs, Zs] = (0, Ts.useState)([]), Ls = function(ss, Qs, fs) {
        const Ts = os(fs),
          ws = os([...fs, ...ss.refused, ...ss.listed, ...ss.suggested]),
          Ds = fs => [...ss[fs].filter((ss => !Ts.has(ss.toLowerCase()))), ...Qs[fs].filter((ss => {
            const Qs = ss.toLowerCase();
            return !ws.has(Qs) && (ws.add(Qs), !0)
          }))];
        return {
          added: [...fs],
          refused: Ds("refused"),
          listed: Ds("listed"),
          suggested: Ds("suggested")
        }
      }(Gs, cs, hs), ts = (ss, Qs) => {
        var fs, Ts;
        const Ds = ss.toLowerCase(),
          Ks = Ns.get(Ds),
          vs = ws.here.find((ss => ss.name.toLowerCase() === Ds)),
          Bs = ws.refused.find((ss => ss.name.toLowerCase() === Ds)),
          Os = null !== (fs = null === Us || void 0 === Us ? void 0 : Us(ss)) && void 0 !== fs ? fs : null;
        let As = null;
        Os ? As = (0, us.jsx)(Is, {
          status: Os
        }) : Bs ? As = ds(Hs, as.code, "lobbyManage:triedToJoinAgo", Bs.at, Date.now()) : Ks && vs ? As = Hs("lobbyManage:friendHere") : Ks ? As = "online" === Ks.place ? Hs("lobbyManage:friendOnline") : Hs("lobbyManage:friend") : vs && (As = Hs("lobbyManage:hereStatus"));
        let Ms = null !== (Ts = null === Ks || void 0 === Ks ? void 0 : Ks.friend) && void 0 !== Ts ? Ts : (0, ks.f)(ss, null);
        return !Ks && null !== vs && void 0 !== vs && vs.id && (Ms = (0, Cs.h)(vs.id, vs.name).playerSocialPreview), (0, us.jsx)(Rs.e, {
          playerSocialPreview: Ms,
          isFriend: void 0 !== Ks,
          hideFriendBadge: !0,
          status: As,
          zIndex: Qs,
          kH: {
            on: ls(ss),
            onChange: Qs => {
              Fs(ss, Qs)
            }
          }
        }, Ds)
      }, rs = [...Ls.added, ...Ls.refused];
      return (0, us.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, us.jsx)(Ms.d, {
          label: Hs("worldSocial:whitelist"),
          meta: Ks.length
        }), (0, us.jsx)(Ps.e, {
          label: Hs("lobbyManage:add"),
          icon: "user-check",
          placeholder: Hs("socialBar:enterPlayerName"),
          onSubmit: async ss => {
            const Qs = await vs(ss);
            return Qs.ok && Zs((Qs => [ss, ...Qs])), Qs
          }
        }), rs.length > 0 && (0, us.jsx)("div", {
          className: "PlayerRows",
          children: rs.map(((ss, Qs) => ts(ss, rs.length - Qs)))
        }), (0, us.jsx)(ps, {
          names: Ls.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Hs("lobbyManage:allOnWhitelist", {
            count: Ls.listed.length
          }),
          renderRow: ts
        }), (0, us.jsx)(ps, {
          names: Ls.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Hs("lobbyManage:allCount", {
            count: Ls.suggested.length
          }),
          renderRow: ts
        })]
      })
    }

    function sQ(ss) {
      let {
        manage: Qs,
        listing: fs
      } = ss;
      const {
        t: Ts
      } = (0, Bs.D)(), Ds = (ss, fs) => ((0, ws.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ss
      }), Qs.send({
        type: "setListing",
        field: ss,
        value: fs
      }, `listing:${ss}`)), Ks = ss => {
        const fs = Qs.statusOf(`listing:${ss}`);
        return fs && !fs.ok && (0, us.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, us.jsx)(Is, {
            status: fs
          })
        })
      };
      return (0, us.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, us.jsx)(Ms.d, {
          label: Ts("lobbyManage:inWorldsList")
        }), (0, us.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, us.jsx)("div", {
            className: "SliderText",
            children: Ts("lobbyManage:description")
          }), (0, us.jsx)(xs, {
            value: fs.description,
            ariaLabel: Ts("lobbyManage:description"),
            wide: !0,
            onSave: ss => Ds("description", ss)
          })]
        }), Ks("description"), (0, us.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, us.jsx)("div", {
            className: "SliderText",
            children: Ts("lobbyManage:emojis")
          }), (0, us.jsx)(xs, {
            value: fs.emojis,
            ariaLabel: Ts("lobbyManage:emojis"),
            onSave: ss => Ds("emojis", ss)
          })]
        }), Ks("emojis"), (0, us.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, us.jsx)("div", {
            className: "SliderText",
            children: Ts("lobbyManage:colour")
          }), (0, us.jsx)(QQ, {
            value: fs.colour,
            ariaLabel: Ts("lobbyManage:colour"),
            onSave: ss => {
              Ds("colour", ss)
            }
          })]
        }), Ks("colour")]
      })
    }

    function QQ(ss) {
      let {
        value: Qs,
        ariaLabel: fs,
        onSave: ws
      } = ss;
      const Ds = (0, Ts.useRef)(null),
        Ks = (0, Ts.useRef)({
          value: Qs,
          onSave: ws
        });
      Ks.current = {
        value: Qs,
        onSave: ws
      };
      const ls = (0, Ts.useRef)(null),
        Fs = (0, Ts.useRef)(!1),
        vs = ss => {
          Fs.current && ss.value !== Ks.current.value && ss.value !== ls.current && (ls.current = ss.value, Ks.current.onSave(ss.value))
        };
      return (0, Ts.useEffect)((() => {
        Ds.current && document.activeElement !== Ds.current && (Ds.current.value = Qs)
      }), [Qs]), (0, Ts.useEffect)((() => {
        const ss = Ds.current,
          Qs = () => {
            vs(ss)
          };
        return ss.addEventListener("change", Qs), () => {
          ss.removeEventListener("change", Qs), vs(ss)
        }
      }), []), (0, us.jsx)("input", {
        ref: Ds,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Qs,
        "aria-label": fs,
        onInput: () => {
          Fs.current = !0
        },
        onBlur: ss => {
          vs(ss.currentTarget)
        }
      })
    }

    function fQ(ss) {
      let {
        manage: Qs
      } = ss;
      const {
        lobbyName: fs,
        shownLobbyName: Ts
      } = (0, ns.f)("connectedGame");
      return Qs.state.you.canSetVisibility && null !== fs ? (0, us.jsx)(wQ, {
        manage: Qs,
        lobbyName: fs,
        worldCode: null !== Ts && void 0 !== Ts ? Ts : fs
      }, fs) : (0, us.jsx)(DQ, {
        manage: Qs,
        lobbyName: null !== fs && void 0 !== fs ? fs : ""
      })
    }

    function TQ(ss) {
      return ss.map((ss => ss.toLowerCase())).sort().join(",")
    }

    function wQ(ss) {
      var Qs;
      let {
        manage: fs,
        lobbyName: Ds,
        worldCode: Ks
      } = ss;
      const {
        t: ls
      } = (0, Bs.D)(), {
        settings: Fs,
        loading: vs,
        change: Us,
        retry: Hs,
        refresh: as
      } = (0, Ys.i)(Ds), Os = (0, zs.j)(), {
        state: ys
      } = fs, es = (0, Ts.useRef)(Fs);
      es.current = Fs;
      const ns = TQ(null !== (Qs = ys.whitelist) && void 0 !== Qs ? Qs : []),
        cs = null !== ys.whitelist;
      (0, Ts.useEffect)((() => {
        const ss = es.current;
        null !== ss && (ss.visibility !== ys.visibility || cs && TQ(ss.whitelist) !== ns) && as()
      }), [ys.visibility, ns, cs, as]);
      const Gs = async (ss, Qs) => {
        let fs = null;
        return await Us(ss, Qs, {
          quiet: !0,
          onAnswer: ss => {
            fs = ss
          }
        }), fs
      }, Cs = (ss, Qs) => {
        null !== Qs && "error" in Qs && fs.showStatus(ss, {
          ok: !1,
          text: [ls(Qs.error)]
        })
      }, ks = async ss => {
        if (null === Fs || ss === Fs.visibility) return;
        (0, ws.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ss
        });
        const Qs = "whitelist" === ss ? (0, Ws.c)((0, Ws.g)(Os.friends, Ds, ys.here.map((ss => ss.name))), (0, Xs.e)(Ds), Fs.whitelist) : [],
          fs = await Gs({
            setVisibility: ss
          }, (Qs => ({
            ...Qs,
            visibility: ss
          })));
        Cs("mode", fs), null === fs || "error" in fs || await (async ss => {
          for (const Qs of (0, Ws.n)(ss, Es.B))
            if (!await Us({
                whitelistAdd: Qs
              }, (ss => (0, Ws.s)(ss, Qs, !0)))) return !1;
          return !0
        })(Qs)
      }, hs = (0, Ts.useMemo)((() => {
        var ss;
        if (null === Fs) return [];
        const Qs = null !== (ss = ys.whitelist) && void 0 !== ss ? ss : [];
        return [...Qs.filter((ss => (0, Ws.j)(Fs.whitelist, ss))), ...Fs.whitelist.filter((ss => !(0, Ws.j)(Qs, ss)))]
      }), [Fs, ys.whitelist]), Zs = fs.statusOf("mode");
      return (0, us.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, us.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, us.jsx)(Ms.d, {
            label: ls("worldSocial:whoCanJoin")
          }), null === Fs && vs && (0, us.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, us.jsx)(As.c, {})
          }), null === Fs && !vs && (0, us.jsx)(Ns.k, {
            className: "SmallTextLight",
            onClick: Hs,
            children: ls("worldSocial:loadFailed")
          }), null !== Fs && (0, us.jsx)(gs.c, {
            visibility: Fs.visibility,
            onPick: ss => {
              ks(ss)
            }
          }), Zs && (0, us.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, us.jsx)(Is, {
              status: Zs
            })
          }), null !== Fs && "private" !== Fs.visibility && (0, us.jsx)(bs.c, {
            worldCode: Ks,
            message: null
          })]
        }), "whitelist" === (null === Fs || void 0 === Fs ? void 0 : Fs.visibility) && (0, us.jsx)(Ss, {
          state: ys,
          lobbyName: Ds,
          listed: hs,
          isListed: ss => (0, Ws.j)(Fs.whitelist, ss),
          iN: (ss, Qs) => {
            (0, ws.reportAnalyticsClick)(Qs ? {
              id: "lobby_manage.whitelist_add",
              value: "kH"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Gs(Qs ? {
              whitelistAdd: [ss]
            } : {
              whitelistRemove: ss
            }, (fs => (0, Ws.s)(fs, [ss], Qs))).then((Qs => {
              Cs(`whitelist:${ss.toLowerCase()}`, Qs)
            }))
          },
          zC: async ss => {
            (0, ws.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Qs = await Gs({
              whitelistAdd: [ss]
            }, (Qs => (0, Ws.s)(Qs, [ss], !0)));
            return null === Qs ? {
              ok: !1,
              error: ls("worldSocial:changeFailed")
            } : "error" in Qs ? {
              ok: !1,
              error: ls(Qs.error)
            } : (0, Ws.j)(Qs.notFound, ss) ? {
              ok: !1,
              error: ls("lobbyManage:noPlayerCalled", {
                playerName: ss
              })
            } : {
              ok: !0
            }
          },
          statusOf: ss => fs.statusOf(`whitelist:${ss.toLowerCase()}`)
        }), "public" === (null === Fs || void 0 === Fs ? void 0 : Fs.visibility) && null !== ys.listing && (0, us.jsx)(sQ, {
          manage: fs,
          listing: ys.listing
        })]
      })
    }

    function DQ(ss) {
      var Qs;
      let {
        manage: fs,
        lobbyName: Ts
      } = ss;
      const {
        t: Ds
      } = (0, Bs.D)(), {
        state: Ks
      } = fs, ls = Us(), Fs = null !== (Qs = Ks.whitelist) && void 0 !== Qs ? Qs : [];
      return (0, us.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, us.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, us.jsx)(Ms.d, {
            label: Ds("worldSocial:whoCanJoin")
          }), (0, us.jsx)("div", {
            className: "LobbyManageModeText",
            children: Ds(`worldSocial:${Ks.visibility}`)
          })]
        }), "whitelist" === Ks.visibility && Ks.you.canEditWhitelist && (0, us.jsx)(Ss, {
          state: Ks,
          lobbyName: Ts,
          listed: Fs,
          isListed: ss => {
            var Qs;
            return null !== (Qs = ls.get(ss.toLowerCase())) && void 0 !== Qs ? Qs : (0, Ws.j)(Fs, ss)
          },
          iN: (ss, Qs) => {
            (0, ws.reportAnalyticsClick)(Qs ? {
              id: "lobby_manage.whitelist_add",
              value: "kH"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const Ts = ss.toLowerCase();
            ls.hold(Ts, Qs, fs.send(Qs ? {
              type: "whitelistAdd",
              names: [ss]
            } : {
              type: "whitelistRemove",
              name: ss
            }, `whitelist:${Ts}`))
          },
          zC: async ss => {
            (0, ws.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Qs = await fs.send({
              type: "whitelistAdd",
              names: [ss]
            }, "whitelist-field");
            return Qs.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, us.jsx)(ts.e, {
                text: Qs.message
              })
            }
          },
          statusOf: ss => fs.statusOf(`whitelist:${ss.toLowerCase()}`)
        }), "public" === Ks.visibility && null !== Ks.listing && (0, us.jsx)(sQ, {
          manage: fs,
          listing: Ks.listing
        })]
      })
    }
    var KQ = fs(6123),
      lQ = fs(1531);
    const FQ = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const vQ = (0, Ts.memo)((function(ss) {
      var Qs;
      let {
        rule: fs,
        value: Ts,
        status: ws,
        pending: Ds,
        hiddenNames: Ks,
        vJ: ls,
        onAction: Fs
      } = ss;
      const {
        t: vs
      } = (0, Bs.D)(), Us = ss => ls(fs, ss), Hs = (ss, Qs) => {
        Fs(fs, ss, Qs)
      }, as = Ls(vs, fs.label, Ks), Os = fs.info ? Ls(vs, fs.info, Ks) : void 0, As = fs.placeholder ? Ls(vs, fs.placeholder, Ks) : void 0, Ms = (null !== (Qs = fs.options) && void 0 !== Qs ? Qs : []).map((ss => ({
        value: ss.value,
        label: Ls(vs, ss.label, Ks)
      }))), ys = Math.max(0, ...Ms.map((ss => function(ss) {
        let Qs = 0;
        for (const fs of ss) Qs += FQ.test(fs) ? 2 : 1;
        return Qs
      }(ss.label)))), es = ws && (0, us.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, us.jsx)(Is, {
          status: ws
        })
      }), ns = (0, us.jsxs)("div", {
        className: "SliderText",
        children: [as, void 0 !== Os && (0, us.jsx)(lQ.d, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Os
        })]
      });
      return "toggle" === fs.kind ? (0, us.jsxs)(us.Fragment, {
        children: [(0, us.jsx)(KQ.c, {
          label: as,
          checked: !0 === Ts,
          circleInfoText: Os,
          disabled: Ds,
          onClick: Us
        }), es]
      }) : "choice" === fs.kind && Ms.length <= 3 ? (0, us.jsxs)(us.Fragment, {
        children: [(0, us.jsx)(KQ.e, {
          label: as,
          options: Ms,
          value: String(Ts),
          circleInfoText: Os,
          onChange: Us
        }), es]
      }) : (0, us.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [ns, "choice" === fs.kind && (0, us.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": ys
          },
          children: (0, us.jsx)(hs.d, {
            options: Ms,
            value: String(Ts),
            disabled: Ds,
            revealOnOpen: !0,
            onChange: ss => {
              Us(ss.value)
            }
          })
        }), ("number" === fs.kind || "text" === fs.kind) && (0, us.jsx)(xs, {
          value: null === Ts ? "" : String(Ts),
          placeholder: As,
          ariaLabel: as,
          onSave: ss => {
            const Qs = ss.trim(),
              Ts = Number(Qs);
            return Us("number" === fs.kind && "" !== Qs && Number.isFinite(Ts) ? Ts : Qs)
          }
        }), "action" === fs.kind && (0, us.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Ms.length > 3 && (0, us.jsx)(hs.d, {
            options: Ms,
            value: {
              value: "",
              label: null !== As && void 0 !== As ? As : as
            },
            disabled: Ds,
            revealOnOpen: !0,
            onChange: ss => {
              Hs(ss.value)
            }
          }), Ms.length > 0 && Ms.length <= 3 && Ms.map((ss => (0, us.jsx)(Ns.k, {
            className: "SmallTextLight",
            disabled: Ds,
            onClick: () => {
              Hs(ss.value)
            },
            children: ss.label
          }, ss.value))), 0 === Ms.length && (0, us.jsx)(Ns.k, {
            className: "SmallTextLight",
            disabled: Ds,
            onClick: () => {
              Hs()
            },
            children: null !== As && void 0 !== As ? As : as
          })]
        }), "names" === fs.kind && (0, us.jsx)(UQ, {
          names: Array.isArray(Ts) ? Ts : [],
          pending: Ds,
          onAction: Hs
        }), es]
      })
    }));

    function UQ(ss) {
      let {
        names: Qs,
        pending: fs,
        onAction: ws
      } = ss;
      const {
        t: Ds
      } = (0, Bs.D)(), Ks = (0, Ts.useRef)(null), [ls, Fs] = (0, Ts.useState)(""), vs = () => {
        const ss = ls.trim();
        "" !== ss && (ws(ss, "add"), Ks.current && (Ks.current.value = ""), Fs(""))
      };
      return (0, us.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Qs.map((ss => (0, us.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, us.jsx)("span", {
            className: "LobbyManageNameText",
            children: ss
          }), (0, us.jsx)(Ns.k, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Ds("lobbyManage:removeName", {
              name: ss
            }),
            disabled: fs,
            onClick: () => {
              ws(ss, "remove")
            },
            children: (0, us.jsx)(Os.e, {
              name: "xmark"
            })
          })]
        }, ss))), (0, us.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, us.jsx)(rs.e, {
            domRef: Ks,
            placeholderText: Ds("lobbyManage:namePlaceholder"),
            ariaLabel: Ds("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ss => {
              Fs(ss)
            },
            onEnter: vs
          }), (0, us.jsx)(Ns.k, {
            className: "SmallTextLight",
            disabled: fs || "" === ls.trim(),
            onClick: vs,
            children: Ds("lobbyManage:addHere")
          })]
        })]
      })
    }
    const HQ = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function aQ(ss, Qs) {
      return HQ.map((fs => {
        let {
          group: Ts,
          title: ws
        } = fs;
        const Ds = ss.filter((ss => ss.group === Ts && void 0 === ss.parent)).map((fs => {
          const Ts = !0 === Qs(fs) ? ss.filter((ss => ss.parent === fs.key)) : [];
          return {
            rule: fs,
            children: Ts
          }
        }));
        return {
          group: Ts,
          title: ws,
          items: Ds
        }
      }))
    }

    function BQ(ss) {
      return ss.flatMap((ss => {
        let {
          items: Qs
        } = ss;
        return Qs.flatMap((ss => {
          let {
            rule: Qs,
            children: fs
          } = ss;
          return [Qs, ...fs]
        }))
      }))
    }

    function OQ(ss) {
      let {
        manage: Qs,
        rowsShown: fs
      } = ss;
      const {
        t: Ds
      } = (0, Bs.D)(), Ks = (0, ns.f)("hiddenPlayerNames"), {
        rules: ls
      } = Qs.state, Fs = Us(), vs = ss => {
        const Qs = Fs.get(ss.key);
        return void 0 === Qs ? ss.value : Qs
      }, Hs = aQ(ls, vs), [as] = (0, Ts.useState)((() => BQ(Hs).map((ss => ss.key)))), Os = fs === 1 / 0 ? null : new Set(as.slice(0, fs)), As = ss => null === Os || Os.has(ss.key), {
        hold: ys
      } = Fs, es = (0, Ts.useCallback)(((ss, fs) => {
        (0, ws.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ss.key
        });
        const Ts = Qs.send({
          type: "setRule",
          key: ss.key,
          value: fs
        }, `rule:${ss.key}`);
        return ys(ss.key, fs, Ts), Ts
      }), [Qs, ys]), Ns = (0, Ts.useCallback)(((ss, fs, Ts) => {
        (0, ws.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ss.key
        }), Qs.send({
          type: "ruleAction",
          key: ss.key,
          ...void 0 === fs ? {} : {
            arg: fs
          },
          ...void 0 === Ts ? {} : {
            op: Ts
          }
        }, `rule:${ss.key}`, void 0 === Ts ? Ds("lobbyManage:setJustNow") : void 0)
      }), [Qs, Ds]), cs = ss => {
        const fs = `rule:${ss.key}`;
        return (0, us.jsx)(vQ, {
          rule: ss,
          value: vs(ss),
          status: Qs.statusOf(fs),
          pending: Qs.isPending(fs),
          hiddenNames: Ks,
          vJ: es,
          onAction: Ns
        }, ss.key)
      };
      return (0, us.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Hs.map((ss => {
          let {
            group: Qs,
            title: fs,
            items: ws
          } = ss;
          const Ks = ws.filter((ss => {
            let {
              rule: Qs
            } = ss;
            return As(Qs)
          }));
          return 0 === Ks.length ? null : (0, us.jsxs)(Ts.Fragment, {
            children: [(0, us.jsx)(Ms.d, {
              label: Ds(fs)
            }), Ks.map((ss => {
              let {
                rule: Qs,
                children: fs
              } = ss;
              return 0 === fs.length ? cs(Qs) : (0, us.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [cs(Qs), fs.filter(As).map(cs)]
              }, Qs.key)
            }))]
          }, Qs)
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
      MQ = 5,
      yQ = (0, Ts.memo)((function(ss) {
        let {
          page: Qs,
          manage: fs,
          leaderboard: ws,
          focusRequest: Ds,
          onFocused: Ks,
          ruleRowsShown: ls
        } = ss;
        return "leaderboard" === Qs ? (0, us.jsx)(Ts.Suspense, {
          fallback: (0, us.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, us.jsx)(As.c, {})
          }),
          children: ws
        }) : "joining" === Qs ? (0, us.jsx)(fQ, {
          manage: fs
        }) : "rules" === Qs ? (0, us.jsx)(OQ, {
          manage: fs,
          rowsShown: ls
        }) : (0, us.jsx)(Vs, {
          manage: fs,
          focusRequest: Ds,
          onFocused: Ks
        })
      }));

    function eQ(ss) {
      let {
        page: Qs
      } = ss;
      const {
        t: fs
      } = (0, Bs.D)(), Ts = AQ[Qs];
      return (0, us.jsxs)(us.Fragment, {
        children: [(0, us.jsx)(Os.e, {
          name: Ts.icon
        }), " ", (0, us.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: fs(Ts.title)
        })]
      })
    }

    function nQ(ss) {
      var Qs;
      const {
        t: fs
      } = (0, Bs.D)(), {
        pages: Ds,
        landing: Ks
      } = ss, Fs = (0, Ts.useRef)(null), vs = (0, Ts.useRef)(null), Us = (0, Ts.useRef)(null), Hs = (0, Ts.useRef)(new Map), [Os, As] = (0, Ts.useState)(null), ns = (0, Ts.useRef)(Os), Ns = (0, Ts.useRef)(0), [cs, Gs] = (0, Ts.useState)(Ds[0]), Cs = null !== Os && void 0 !== Os ? Os : Ds.includes(cs) ? cs : Ds[0], [ks] = (0, Ts.useState)(null !== (Qs = null === Ks || void 0 === Ks ? void 0 : Ks.page) && void 0 !== Qs ? Qs : null), hs = null !== ks && Ds.includes(ks) ? [ks, ...Ds.filter((ss => ss !== ks))] : Ds, [Zs] = (0, Ts.useState)((() => {
        const Qs = BQ(aQ(ss.manage.state.rules, (ss => ss.value)));
        return Math.max(1, Math.ceil(Qs.length / MQ))
      })), Ls = hs.flatMap((ss => "rules" === ss ? Array(Zs).fill(ss) : [ss])), ds = function(ss, Qs) {
        const [fs, ws] = (0, Ts.useState)(ss), Ds = fs >= Qs;
        return Ds && fs !== 1 / 0 && ws(1 / 0), (0, Ts.useLayoutEffect)((() => {
          if (Ds) return;
          let ss = !0;
          return (0, es.g)().then((() => {
            ss && ws((ss => ss + 1))
          })), () => {
            ss = !1
          }
        }), [fs, Ds]), Ds ? 1 / 0 : fs
      }(1, Ls.length), ts = Ls.slice(0, ds), rs = new Set(ts), Is = ds < Ls.length, ps = Is ? ts.filter((ss => "rules" === ss)).length * MQ : 1 / 0, xs = (0, Ts.useRef)(ss.focusRequest);
      xs.current = ss.focusRequest;
      const qs = ss => {
          ns.current = ss, As(ss)
        },
        ms = () => {
          var ss, Qs;
          Fs.current.style.scrollPaddingTop = `${null!==(ss=null===(Qs=Us.current)||void 0===Qs?void 0:Qs.offsetHeight)&&void 0!==ss?ss:0}px`
        },
        is = ss => {
          const Qs = Fs.current,
            fs = Hs.current.get(ss);
          if (void 0 === fs) return;
          const Ts = document.activeElement,
            ws = xs.current,
            Ds = null === ws ? null : fs.querySelector(`[data-lobby-manage-row="${CSS.escape(ws.name)}"]`);
          ms(), Ts instanceof HTMLElement && null !== Ds && void 0 !== Ds && Ds.contains(Ts) ? Ts.scrollIntoView({
            block: "center"
          }) : null === fs.previousElementSibling ? Qs.scrollTop = 0 : fs.scrollIntoView({
            block: "start"
          }), Ns.current = Qs.scrollTop
        },
        Vs = ss => {
          (0, ws.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ss
          }), qs(ss), is(ss)
        },
        Es = () => {
          var ss, Qs;
          const fs = Fs.current,
            Ts = fs.getBoundingClientRect().top + (null !== (ss = null === (Qs = Us.current) || void 0 === Qs ? void 0 : Qs.offsetHeight) && void 0 !== ss ? ss : 0),
            ws = Ds.map((ss => {
              var Qs, fs;
              return (null !== (Qs = null === (fs = Hs.current.get(ss)) || void 0 === fs ? void 0 : fs.getBoundingClientRect().top) && void 0 !== Qs ? Qs : 1 / 0) - Ts
            })),
            Ks = !Is && fs.scrollTop + fs.clientHeight >= fs.scrollHeight - 1;
          Gs(Ds[(0, ls.e)(ws, Ks)])
        },
        zs = () => {
          null !== ns.current && (qs(null), Es())
        };
      (0, Ts.useLayoutEffect)((() => {
        null !== Ks && Ds.includes(Ks.page) && Vs(Ks.page)
      }), [null === Ks || void 0 === Ks ? void 0 : Ks.seq]), (0, Ts.useLayoutEffect)((() => {
        null === ns.current || Ds.includes(ns.current) || zs()
      }));
      const {
        onFocused: Ys
      } = ss, gs = (0, Ts.useCallback)((ss => {
        null !== ns.current && is(ns.current), Ys(ss)
      }), [Ys]);
      (0, Ts.useLayoutEffect)((() => {
        const ss = ns.current;
        null !== ss && (!Is || Ds.indexOf(Ls[ds - 1]) < Ds.indexOf(ss)) && is(ss)
      }), [ds]), (0, Ts.useEffect)((() => {
        const ss = new ResizeObserver((() => {
          null !== ns.current ? is(ns.current) : ms()
        }));
        return ss.observe(Fs.current), ss.observe(vs.current), () => {
          ss.disconnect()
        }
      }), []), (0, Ts.useLayoutEffect)((() => {
        const ss = Us.current,
          Qs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".SegmentedToggleOptionSelected");
        Qs && (ss.scrollLeft = Math.min(Qs.offsetLeft, Math.max(ss.scrollLeft, Qs.offsetLeft + Qs.offsetWidth - ss.clientWidth)))
      }), [Cs]);
      return (0, us.jsxs)("div", {
        ref: Fs,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === ns.current ? Es() : Math.abs(Fs.current.scrollTop - Ns.current) > 1 && zs()
        },
        onClick: ss => {
          var Qs;
          null !== (Qs = Us.current) && void 0 !== Qs && Qs.contains(ss.target) || zs()
        },
        onFocus: ss => {
          var Qs;
          const fs = null === ns.current ? null : Hs.current.get(ns.current);
          !fs || fs.contains(ss.target) || null !== (Qs = Us.current) && void 0 !== Qs && Qs.contains(ss.target) || zs()
        },
        children: [Ds.length > 1 && (0, us.jsx)("div", {
          ref: Us,
          className: "LobbyManageChips",
          children: (0, us.jsx)(ys.c, {
            options: Ds.map((ss => ({
              value: ss,
              label: (0, us.jsx)(eQ, {
                page: ss
              }),
              ariaLabel: fs(AQ[ss].title)
            }))),
            value: Cs,
            padTabs: "2",
            ariaLabel: fs("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Vs
          })
        }), (0, us.jsx)("div", {
          ref: vs,
          className: as()("LobbyManageInner", {
            Staging: Is
          }),
          children: Ds.filter((ss => rs.has(ss))).map((Qs => {
            const fs = Qs === Os;
            return (0, us.jsxs)("section", {
              ref: ss => {
                ss ? Hs.current.set(Qs, ss) : Hs.current.delete(Qs)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": fs || void 0,
              children: [Ds.length > 1 && (0, us.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": fs || void 0,
                "data-pad-unavailable": fs || void 0,
                children: (0, us.jsx)(Ms.d, {
                  label: (0, us.jsx)(eQ, {
                    page: Qs
                  })
                })
              }), (0, us.jsx)(yQ, {
                page: Qs,
                manage: ss.manage,
                leaderboard: ss.leaderboard,
                focusRequest: ss.focusRequest,
                onFocused: gs,
                ruleRowsShown: "rules" === Qs ? ps : 1 / 0
              })]
            }, Qs)
          }))
        })]
      })
    }

    function NQ(ss) {
      return void 0 === (null === ss || void 0 === ss ? void 0 : ss.page) ? null : {
        page: ss.page,
        seq: ss.seq
      }
    }

    function cQ(ss) {
      let {
        leaderboard: Qs
      } = ss;
      const fs = function() {
          const ss = (0, Fs.i)("lobbyManage"),
            [Qs, fs] = (0, Ts.useReducer)((ss => ss + 1), 0),
            [ws] = (0, Ts.useState)((() => new vs.c(fs)));
          return (0, Ts.useEffect)((() => {
            const ss = ws.nextDeadline();
            if (null === ss) return;
            const Qs = setTimeout((() => {
              ws.expire(Date.now()), fs()
            }), Math.max(0, ss - Date.now()));
            return () => {
              clearTimeout(Qs)
            }
          })), (0, Ts.useMemo)((() => null === ss ? null : {
            state: ss,
            send: (ss, Qs, Ts) => {
              const Ds = ws.send(ss, Qs, null !== Ts && void 0 !== Ts ? Ts : null);
              return fs(), Ds
            },
            statusOf: ss => ws.statusOf(ss, Date.now()),
            showStatus: (ss, Qs) => {
              ws.show(ss, Qs)
            },
            isPending: ss => ws.isPending(ss)
          }), [ss, Qs, ws])
        }(),
        Us = (0, ls.h)((0, Ds.e)()),
        Hs = (0, Ks.o)(),
        [as, Bs] = (0, Ts.useState)((() => NQ(Hs))),
        [Os, As] = (0, Ts.useState)(null);
      return (0, Ts.useEffect)((() => {
        null === Hs && (0, ws.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Ts.useEffect)((() => {
        null !== Hs && (Bs((ss => (null === ss || void 0 === ss ? void 0 : ss.seq) === Hs.seq ? ss : NQ(Hs))), void 0 !== Hs.focusName && "players" === Hs.page ? As({
          name: Hs.focusName,
          seq: Hs.seq
        }) : (0, Ks.k)(Hs.seq))
      }), [null === Hs || void 0 === Hs ? void 0 : Hs.seq]), null === fs ? null : (0, us.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, us.jsx)(nQ, {
          pages: (0, ls.c)(fs.state, Us),
          manage: fs,
          leaderboard: Qs,
          focusRequest: Os,
          onFocused: Ks.k,
          landing: as
        })
      })
    }
  },
  38652: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Us,
      e: () => Fs
    });
    var Ts = fs(1636),
      ws = fs(2169),
      Ds = fs(2147);
    const Ks = 1e4;
    let ls = 0;

    function Fs(ss) {
      const Qs = ++ls;
      return new Promise((fs => {
        const ls = Qs => {
            Fs(), clearTimeout(vs), !1 === (null === Qs || void 0 === Qs ? void 0 : Qs.ok) && (0, Ts.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ss.type
            }), fs(Qs)
          },
          Fs = ws.b.subscribe("lobbyManage", (ss => {
            const fs = function(ss, Qs) {
              var fs;
              return null !== (fs = null === ss || void 0 === ss ? void 0 : ss.results.find((ss => ss.requestId === Qs))) && void 0 !== fs ? fs : null
            }(ss, Qs);
            null !== fs && ls(fs)
          })),
          vs = setTimeout((() => {
            ls(null)
          }), Ks);
        Ds.gameBridge.send("lobbyManage", {
          ...ss,
          requestId: Qs
        })
      }))
    }
    const vs = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Us {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fs;
        this.onChange = ss, this.sendAction = Qs, this.pending = new Map, this.statuses = new Map
      }
      send(ss, Qs, fs) {
        var Ts;
        return this.statuses.delete(Qs), this.pending.set(Qs, (null !== (Ts = this.pending.get(Qs)) && void 0 !== Ts ? Ts : 0) + 1), this.sendAction(ss).then((ss => {
          var Ts;
          const ws = null !== ss && void 0 !== ss ? ss : {
              requestId: -1,
              ok: !1,
              message: vs
            },
            Ds = (null !== (Ts = this.pending.get(Qs)) && void 0 !== Ts ? Ts : 1) - 1;
          Ds > 0 ? this.pending.set(Qs, Ds) : this.pending.delete(Qs);
          const Ks = !ws.ok || ws.message.length > 0 ? ws.message : null === fs ? null : [fs];
          return null !== Ks && this.statuses.set(Qs, {
            ok: ws.ok,
            text: Ks,
            until: Date.now() + 4e3
          }), this.onChange(), ws
        }))
      }
      show(ss, Qs) {
        this.statuses.set(ss, {
          ...Qs,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ss) {
        for (const [Qs, fs] of this.statuses) fs.until <= ss && this.statuses.delete(Qs)
      }
      nextDeadline() {
        let ss = null;
        for (const fs of this.statuses.values()) {
          var Qs;
          ss = Math.min(null !== (Qs = ss) && void 0 !== Qs ? Qs : 1 / 0, fs.until)
        }
        return ss
      }
      statusOf(ss, Qs) {
        const fs = this.statuses.get(ss);
        return !fs || fs.until <= Qs ? null : {
          ok: fs.ok,
          text: fs.text
        }
      }
      isPending(ss) {
        return this.pending.has(ss)
      }
    }
  },
  38656: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      d: () => Hs,
      g: () => Us,
      i: () => vs,
      l: () => Ks,
      o: () => Ts,
      s: () => Ds
    });
    const Ts = 2;

    function ws(ss, Qs, fs) {
      const Ts = ss.filter((ss => ss.name !== Qs)),
        ws = Ts.filter((ss => "none" === ss.role)).sort(((ss, Qs) => Qs.at - ss.at)),
        Ds = Ts.filter((ss => "none" !== ss.role)).sort(((ss, Qs) => fs.indexOf(ss.role) - fs.indexOf(Qs.role) || Qs.at - ss.at));
      return [...ss.some((ss => ss.name === Qs)) && null !== Qs ? [Qs] : [], ...[...ws, ...Ds].map((ss => ss.name))]
    }

    function Ds(ss, Qs) {
      const fs = ss.banned.map((ss => ss.name)),
        Ts = new Set(fs);
      return {
        here: ws(ss.here, Qs, ss.roles.map((ss => ss.role))),
        away: ss.away.filter((ss => !Ts.has(ss.name))).map((ss => ss.name)),
        banned: fs
      }
    }

    function Ks(ss, Qs, fs) {
      const Ts = new Set([...ss.here, ...ss.away, ...ss.banned]),
        ws = Ds(Qs, fs),
        Ks = Qs => {
          const fs = ws[Qs].filter((ss => !Ts.has(ss)));
          for (const ss of fs) Ts.add(ss);
          return [...ss[Qs], ...fs]
        };
      return {
        here: Ks("here"),
        away: Ks("away"),
        banned: Ks("banned")
      }
    }

    function ls(ss, Qs) {
      const fs = ss.here.find((ss => ss.name === Qs));
      if (fs) return {
        section: "here",
        player: fs
      };
      const Ts = ss.banned.find((ss => ss.name === Qs));
      if (Ts) return {
        section: "banned",
        bannedAt: Ts.at
      };
      const ws = ss.away.find((ss => ss.name === Qs));
      return ws ? {
        section: "away",
        player: ws
      } : {
        section: "gone"
      }
    }
    const Fs = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function vs(ss) {
      const Qs = ss.can.roles.filter((Qs => "none" !== Qs || "none" !== ss.role));
      return Qs.some((Qs => Qs !== ss.role)) ? Qs : []
    }

    function Us(ss, Qs) {
      if ("banned" === ss.section) return {
        ...Fs,
        unban: !0
      };
      if ("gone" === ss.section) return Fs;
      const {
        player: fs
      } = ss, Ts = "here" === ss.section, ws = vs(fs), Ds = Ts && Qs && null !== fs.gamemode && fs.can.gamemode;
      return {
        gamemode: Ds,
        roles: ws,
        fixedRole: 0 !== ws.length || "none" === fs.role && !Ds ? null : fs.role,
        kick: Ts && fs.can.kick,
        ban: fs.can.ban,
        unban: !1
      }
    }

    function Hs(ss, Qs) {
      return ss.here.filter((ss => ss.name !== Qs && "none" === ss.role && ss.can.kick)).length
    }
  },
  38778: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Hs
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(1839),
      ls = fs(1602),
      Fs = fs(1491),
      vs = fs(1500),
      Us = fs(1357);

    function Hs(ss) {
      let {
        label: Qs,
        icon: fs,
        placeholder: ws,
        onSubmit: Hs
      } = ss;
      const as = (0, Ts.useRef)(null),
        [Bs, Os] = (0, Ts.useState)(""),
        [As, Ms] = (0, Ts.useState)("Enter"),
        [ys, es] = (0, Ts.useState)(null);
      (0, Ts.useEffect)((() => {
        if ("Success" !== As && "Error" !== As) return;
        const ss = setTimeout((() => {
          "Success" === As && as.current && (as.current.value = "", Os("")), Ms("Enter")
        }), "Success" === As ? 1e3 : 4e3);
        return () => {
          clearTimeout(ss)
        }
      }), [As]);
      const ns = () => {
        const ss = Bs.trim();
        "" !== ss && "Enter" === As && (Ms("Loading"), Hs(ss).then((ss => {
          as.current && ("error" in ss ? null === ss.error ? Ms("Enter") : (es(ss.error), Ms("Error")) : Ms("Success"))
        })))
      };
      return (0, Us.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ss => {
          ss.target === as.current && "Escape" !== ss.key && ss.stopPropagation()
        },
        children: [(0, Us.jsxs)("div", {
          className: Ds()("AddFriendBodyOverlay", `AddFriendBodyOverlay${As}`),
          children: ["Loading" === As && (0, Us.jsx)(Fs.c, {}), "Success" === As && (0, Us.jsx)(vs.e, {
            name: "check"
          }), "Error" === As && ys]
        }), (0, Us.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Us.jsx)(Ks.e, {
            className: "PlayerSearchInput",
            domRef: as,
            maxLength: 32,
            placeholderText: ws,
            ariaLabel: ws,
            stopPropagation: !1,
            onValueChange: ss => {
              Os(ss)
            },
            onEnter: ns
          }), (0, Us.jsxs)(ls.h, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== As || "" === Bs.trim(),
            onClick: ns,
            children: [(0, Us.jsx)(vs.e, {
              name: fs
            }), " ", Qs]
          })]
        })]
      })
    }
  },
  38767: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Hs
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(1260),
      ls = fs(1500),
      Fs = fs(1357);
    const vs = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Us = ["unlisted", "public", "whitelist", "private"];

    function Hs(ss) {
      let {
        visibility: Qs,
        onPick: fs
      } = ss;
      const {
        t: ws
      } = (0, Ks.D)(), Hs = (0, Ts.useRef)([]);
      return (0, Fs.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": ws("worldSocial:whoCanJoin"),
        children: Us.map(((ss, Ts) => {
          const Ks = ss === Qs;
          return (0, Fs.jsxs)("button", {
            ref: ss => {
              Hs.current[Ts] = ss
            },
            type: "button",
            className: Ds()("WorldSocialTile", {
              WorldSocialTileSelected: Ks
            }),
            "aria-pressed": Ks,
            tabIndex: Ks ? 0 : -1,
            onKeyDown: ss => {
              ((ss, Qs) => {
                const fs = "ArrowRight" === ss.key || "ArrowDown" === ss.key ? 1 : "ArrowLeft" === ss.key || "ArrowUp" === ss.key ? -1 : 0;
                var Ts;
                0 !== fs && (ss.preventDefault(), null === (Ts = Hs.current[(Qs + fs + Us.length) % Us.length]) || void 0 === Ts || Ts.focus())
              })(ss, Ts)
            },
            onClick: () => {
              fs(ss)
            },
            children: [(0, Fs.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Fs.jsx)(ls.e, {
                name: vs[ss]
              })
            }), (0, Fs.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Fs.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: ws(`worldSocial:${ss}`)
              }), (0, Fs.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: ws(`worldSocial:${ss}Description`)
              })]
            })]
          }, ss)
        }))
      })
    }
  },
  38773: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls
    });
    var Ts = fs(1260),
      ws = fs(3869),
      Ds = fs(5372),
      Ks = fs(1357);

    function ls(ss) {
      let {
        kH: Qs,
        children: fs,
        ...ls
      } = ss;
      const {
        t: Fs
      } = (0, Ts.D)();
      return (0, Ks.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Qs.onChange(!Qs.on)
        },
        children: (0, Ks.jsx)(ws.e, {
          ...ls,
          opensProfileCard: !1,
          children: (0, Ks.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ss => {
              ss.stopPropagation()
            },
            children: [fs, (0, Ks.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Ks.jsx)(Ds.e, {
                checked: Qs.on,
                disabled: !1,
                ariaLabel: Fs("worldSocial:letJoin", {
                  playerName: ls.playerSocialPreview.name
                }),
                onChange: ss => {
                  Qs.onChange(ss.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  38760: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Os
    });
    var Ts = fs(53),
      ws = fs(1260),
      Ds = fs(2075),
      Ks = fs(101),
      ls = fs(20),
      Fs = fs(1636),
      vs = fs(3907),
      Us = fs(35608),
      Hs = fs(1602),
      as = fs(1500),
      Bs = fs(1357);

    function Os(ss) {
      let {
        worldCode: Qs,
        message: fs
      } = ss;
      const {
        t: Os
      } = (0, ws.D)(), {
        isTouchScreen: As
      } = (0, ls.o)(["isTouchScreen"]), Ms = Ks.featureFlags.canUseInviteLinks, ys = (0, Us.k)(Ms && null === fs), [es, ns] = (0, vs.f)(), Ns = (0, Ts.useRef)(null);
      if (null !== fs) return (0, Bs.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Bs.jsx)(as.e, {
          name: "lock"
        }), (0, Bs.jsx)("span", {
          children: fs
        })]
      });
      const cs = Ms ? ys : Qs,
        Gs = As && Ms && (0, vs.c)();
      return (0, Bs.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!Ms && (0, Bs.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Os("worldSocial:worldCode")
        }), (0, Bs.jsx)("input", {
          ref: Ns,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== cs && void 0 !== cs ? cs : "",
          "aria-label": Os(Ms ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ss => {
            ss.currentTarget.select()
          }
        }), (0, Bs.jsxs)(Hs.h, {
          className: "WorldSocialCopy",
          disabled: null === cs,
          onClick: () => {
            null !== cs && (0, vs.e)(cs, {
              useShareSheet: Gs,
              onOutcome: ss => {
                if ((0, Fs.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== ss || Ms ? ss : "code"
                  }), "copied" === ss) ns();
                else if ("failed" === ss) {
                  var Qs;
                  null === (Qs = Ns.current) || void 0 === Qs || Qs.focus(), Ds.g.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, Bs.jsx)(as.e, {
            name: es ? "check" : Gs ? "up-from-bracket" : "copy"
          }), " ", Os(es ? "general:copied" : Gs ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  38771: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Bs,
      d: () => as,
      f: () => Hs
    });
    var Ts = fs(629),
      ws = fs(1260),
      Ds = fs(1796),
      Ks = fs(3869),
      ls = fs(3814),
      Fs = fs(1602),
      vs = fs(38773),
      Us = fs(1357);

    function Hs(ss, Qs) {
      var fs;
      return {
        isError: !1,
        name: ss,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Qs && void 0 !== Qs ? Qs : {},
        nameColour: null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.nameColour) && void 0 !== fs ? fs : Ts.b,
        location: {
          status: "offline"
        }
      }
    }

    function as(ss) {
      let {
        player: Qs,
        isFriend: fs = !1,
        status: Ts,
        showLocation: Fs = void 0 === Ts,
        kH: Hs,
        onSendFriendRequest: as,
        actions: Bs,
        zIndex: Os
      } = ss;
      const {
        t: As
      } = (0, ws.D)();
      let Ms = Ts;
      null !== Hs && void 0 !== Hs && Hs.on && (Ms = (0, Us.jsxs)(Us.Fragment, {
        children: [null !== Ts && void 0 !== Ts ? Ts : (0, Us.jsx)(ls.d, {
          socialPreview: Qs
        }), (0, Us.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", As("worldSocial:canJoin")]
        })]
      }));
      const ys = {
        playerSocialPreview: Qs,
        isFriend: fs,
        hideFriendBadge: !0,
        onFriendRemoved: fs ? ss => {
          Ds.d.removeFriendFromState(ss)
        } : void 0,
        status: Ms,
        showLocation: Fs,
        onSendFriendRequest: as,
        zIndex: Os
      };
      return Hs ? (0, Us.jsx)(vs.e, {
        ...ys,
        kH: Hs,
        children: Bs
      }) : (0, Us.jsx)(Ks.e, {
        ...ys,
        opensProfileCard: !1,
        children: Bs || void 0
      })
    }

    function Bs(ss) {
      let {
        row: Qs,
        kH: fs,
        canInvite: Ts,
        invited: Ds,
        onInvite: Ks,
        zIndex: ls
      } = ss;
      const {
        t: vs
      } = (0, ws.D)(), Hs = "online" === Qs.place ? Fs.h : Fs.k;
      return (0, Us.jsx)(as, {
        player: Qs.friend,
        isFriend: !0,
        status: "here" === Qs.place ? vs("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        kH: fs,
        zIndex: ls,
        actions: Ts && (0, Us.jsx)(Hs, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Ds,
          onClick: Ks,
          ariaLabel: `${vs("worldSocial:invite")} ${Qs.friend.name}`,
          children: vs(Ds ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  38751: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs,
      f: () => Ks,
      i: () => vs
    });
    var Ts = fs(53),
      ws = fs(5632),
      Ds = fs(2075);

    function Ks(ss) {
      const Qs = {
        lobbyName: ss,
        answer: null,
        response: ws.e.getSocialSettings(ss)
      };
      return Qs.response.then((ss => {
        Qs.answer = ss
      })), Qs
    }
    const ls = new Map;

    function Fs(ss) {
      ls.set(ss.lobbyName, ss)
    }

    function vs(ss) {
      const [Qs] = (0, Ts.useState)((() => function(ss) {
        var Qs;
        const fs = null !== (Qs = ls.get(ss)) && void 0 !== Qs ? Qs : null;
        return null !== fs && void 0 !== fs && fs.answer && "error" in fs.answer ? null : fs
      }(ss))), [fs, Ks] = (0, Ts.useState)((() => null !== Qs && void 0 !== Qs && Qs.answer && "settings" in Qs.answer ? Qs.answer.settings : null)), [Fs, vs] = (0, Ts.useState)(!0), [Us, Hs] = (0, Ts.useState)(null !== fs), as = (0, Ts.useRef)(fs);
      as.current = fs;
      const Bs = (0, Ts.useRef)(0),
        Os = (0, Ts.useRef)(0),
        As = (0, Ts.useRef)(!1),
        Ms = (0, Ts.useRef)(!0),
        ys = (0, Ts.useCallback)((async Qs => {
          const fs = ++Bs.current,
            Ts = await (null !== Qs && void 0 !== Qs ? Qs : ws.e.getSocialSettings(ss));
          Ms.current && fs === Bs.current && (Hs(!0), vs(!1), "error" in Ts || Ks(Ts.settings))
        }), [ss]),
        es = (0, Ts.useCallback)((() => {
          vs(!0), ys()
        }), [ys]),
        ns = (0, Ts.useCallback)((() => {
          Os.current > 0 ? As.current = !0 : ys()
        }), [ys]);
      (0, Ts.useEffect)((() => (Ms.current = !0, ls.delete(ss), vs(!0), ys(null === Qs || void 0 === Qs ? void 0 : Qs.response), () => {
        Ms.current = !1
      })), [ys, ss, Qs]);
      const Ns = ss => {
        Bs.current++, vs(!1), as.current = ss, Ks(ss)
      };
      return {
        settings: fs,
        loading: Fs,
        answered: Us,
        retry: es,
        refresh: ns,
        change: async function(Qs, fs) {
          let {
            quiet: Ts = !1,
            onAnswer: Ks
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const ls = as.current;
          if (null === ls) return !1;
          Ns(fs(ls)), Os.current > 0 && (As.current = !0), Os.current++;
          const Fs = await ws.e.setSocialSettings(ss, Qs);
          Os.current--;
          const vs = !("error" in Fs);
          if (!Ms.current) return vs;
          if (null === Ks || void 0 === Ks || Ks(Fs), Ts);
          else if ("error" in Fs) Ds.g.showMessage({
            translationKey: Fs.error
          });
          else
            for (const ss of Fs.notFound) Ds.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ss
              }
            });
          if (Os.current > 0) return vs;
          const Us = As.current;
          return As.current = !1, !Us && "settings" in Fs ? Ns(Fs.settings) : (Us || Ns(ls), ys()), vs
        }
      }
    }
  },
  38784: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks,
      h: () => Ds
    });
    var Ts = fs(155);
    const ws = new Map;

    function Ds(ss, Qs) {
      var fs;
      const Ts = null !== (fs = ws.get(ss)) && void 0 !== fs ? fs : new Map;
      Ts.set(Qs, Date.now()), ws.set(ss, Ts)
    }

    function Ks(ss) {
      const Qs = ws.get(ss);
      if (!Qs) return [];
      const fs = Date.now();
      for (const [ws, Ds] of Qs) fs - Ds >= Ts.n && Qs.delete(ws);
      return [...Qs.keys()]
    }
  },
  38757: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      const fs = Qs.toLowerCase();
      for (const Ts of ss)
        if (Ts.toLowerCase() === fs) return !0;
      return !1
    }

    function ws(ss, Qs, fs) {
      const ws = [],
        Ds = [],
        Ks = [];
      for (const ls of ss) !ls.isError && ls.name && ("inGame" === ls.location.status && ls.location.inLobbyName === Qs || Ts(fs, ls.name) ? Ds.push({
        friend: ls,
        place: "here"
      }) : "offline" === ls.location.status ? Ks.push({
        friend: ls,
        place: "offline"
      }) : ws.push({
        friend: ls,
        place: "online"
      }));
      return [...ws, ...Ds, ...Ks]
    }

    function Ds(ss, Qs, fs) {
      const ws = [],
        Ds = ss.flatMap((ss => "here" === ss.place ? [ss.friend.name] : []));
      for (const Ks of [...Ds, ...Qs]) Ts(ws, Ks) || Ts(fs, Ks) || ws.push(Ks);
      return ws
    }

    function Ks(ss, Qs) {
      return null === ss || void 0 === ss || !ss.canManage || Ts(ss.whitelist, Qs) ? "none" : "whitelist" === ss.visibility ? "required" : "quiet"
    }

    function ls(ss) {
      if (null === ss) return !0;
      const {
        visibility: Qs
      } = ss;
      return "public" === Qs || "unlisted" === Qs || "whitelist" === Qs && ss.canManage
    }

    function Fs(ss, Qs, fs) {
      if (fs) {
        const fs = Qs.filter((Qs => !Ts(ss.whitelist, Qs)));
        return {
          ...ss,
          whitelist: [...ss.whitelist, ...fs]
        }
      }
      return {
        ...ss,
        whitelist: ss.whitelist.filter((ss => !Ts(Qs, ss)))
      }
    }

    function vs(ss, Qs) {
      const fs = [];
      for (let Ts = 0; Ts < ss.length; Ts += Qs) fs.push(ss.slice(Ts, Ts + Qs));
      return fs
    }
    fs.d(Qs, {
      b: () => ls,
      c: () => Ds,
      g: () => ws,
      j: () => Ts,
      n: () => vs,
      o: () => Ks,
      s: () => Fs
    })
  },
  38982: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(53),
      ws = fs(3519);

    function Ds() {
      const ss = (0, ws.i)("lobbyLeaderboardInfo");
      return (0, Ts.useMemo)((() => function(ss) {
        if (null === ss) return null;
        const Qs = Object.entries(ss),
          fs = Qs.filter((ss => {
            let [, Qs] = ss;
            return void 0 !== Qs
          }));
        if (fs.length === Qs.length) return ss;
        const Ts = Object.fromEntries(fs),
          ws = Object.keys(ss).filter((ss => !Object.hasOwn(Ts, ss)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${ws.join(", ")}`), Ts
      }(ss)), [ss])
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);