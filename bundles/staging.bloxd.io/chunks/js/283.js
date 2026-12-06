export const id = 283;
export const ids = [283];
export const modules = {
  44607: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      LobbyManageView: () => SC
    });
    var ks = ts(49),
      os = ts(1803),
      Es = ts(40098),
      Ps = ts(3859),
      Os = ts(3863),
      zs = ts(3846),
      hs = ts(39644);

    function ps() {
      const [ss, Cs] = (0, ks.useState)(new Map);
      return {
        get: Cs => ss.get(Cs),
        hold: (0, ks.useCallback)(((ss, ts, ks) => {
          Cs((Cs => new Map(Cs).set(ss, ts))), ks.then((() => {
            Cs((Cs => {
              const ts = new Map(Cs);
              return ts.delete(ss), ts
            }))
          }))
        }), [])
      }
    }
    var xs = ts(1325),
      Ds = ts.n(xs),
      qs = ts(1428),
      fs = ts(1679),
      Hs = ts(1778),
      Ts = ts(4224),
      Ms = ts(4910),
      ws = ts(5368);
    var Xs = ts(2418),
      As = ts(1766),
      Ss = ts(39653),
      us = ts(4219),
      ns = ts(4333),
      vs = ts(39836),
      ls = ts(5070),
      Vs = ts(404);

    function Gs(ss, Cs, ts) {
      return Cs.map((Cs => {
        if ("string" === typeof Cs) return Cs;
        const ks = "str" in Cs ? Cs.str : Cs;
        return "string" === typeof ks ? ks : "entityName" in ks ? ks.entityName : "translationKey" in ks ? ss(ks.translationKey, (0, qs.s)(ks.params, ts)) : ""
      })).join("")
    }

    function as(ss, Cs, ts, ks, os) {
      return os - ks < 6e4 ? ss(`${ts}JustNow`) : ss(ts, {
        time: (0, Vs.nb)((0, qs.q)(Cs, ts), ks, os)
      })
    }
    var Fs = ts(2295),
      Bs = ts(2025),
      bs = ts(1516);

    function cs(ss) {
      let {
        status: Cs
      } = ss;
      return (0, bs.jsx)("span", {
        className: Ds()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Cs.ok
        }),
        children: (0, bs.jsx)(Fs.c, {
          text: Cs.text
        })
      })
    }

    function Ks(ss) {
      let {
        names: Cs,
        cap: ts,
        filterFrom: os,
        moreLabel: Es,
        reveal: Ps = null,
        renderRow: Os
      } = ss;
      const {
        t: zs
      } = (0, qs.F)(), [hs, ps] = (0, ks.useState)(!1), [xs, Ds] = (0, ks.useState)(""), Hs = hs || null !== Ps && Cs.indexOf(Ps) >= ts, Ms = (Hs || Cs.length <= ts) && null !== os && Cs.length > os, ws = xs.trim().toLowerCase();
      let Xs = Hs ? Cs : Cs.slice(0, ts);
      return Ms && "" !== ws && (Xs = Xs.filter((ss => ss.toLowerCase().includes(ws)))), (0, bs.jsxs)(bs.Fragment, {
        children: [Ms && (0, bs.jsx)(Bs.c, {
          className: "LobbyManageFilter",
          placeholderText: zs("lobbyManage:findName"),
          ariaLabel: zs("lobbyManage:findName"),
          onValueChange: ss => {
            Ds(ss)
          }
        }), Xs.length > 0 && (0, bs.jsx)("div", {
          className: "PlayerRows",
          children: Xs.map(((ss, Cs) => Os(ss, Xs.length - Cs)))
        }), !Hs && Cs.length > ts && (0, bs.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, bs.jsx)(Ts.c, {
            label: (0, bs.jsxs)(bs.Fragment, {
              children: [Es, " ", (0, bs.jsx)(fs.c, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              ps(!0)
            }
          })
        })]
      })
    }

    function Rs(ss) {
      let {
        value: Cs,
        placeholder: ts,
        ariaLabel: os,
        maxLength: Es,
        wide: Ps = !1,
        onSave: Os
      } = ss;
      const zs = (0, ks.useRef)(null),
        [hs, ps] = (0, ks.useState)(0),
        xs = (0, ks.useRef)(!0),
        qs = (0, ks.useRef)(null),
        fs = (0, ks.useRef)({
          value: Cs,
          onSave: Os
        });
      fs.current = {
        value: Cs,
        onSave: Os
      };
      const Hs = () => {
        const ss = qs.current;
        qs.current = null, null !== ss && ss !== fs.current.value && fs.current.onSave(ss).then((() => {
          xs.current && ps((ss => ss + 1))
        }))
      };
      return (0, ks.useEffect)((() => {
        null === qs.current && zs.current && (zs.current.value = Cs)
      }), [Cs, hs]), (0, ks.useEffect)((() => () => {
        xs.current = !1, Hs()
      }), []), (0, bs.jsx)("div", {
        className: Ds()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Ps
        }),
        onBlur: Hs,
        children: (0, bs.jsx)(Bs.c, {
          domRef: zs,
          defaultValue: Cs,
          placeholderText: ts,
          ariaLabel: os,
          maxLength: Es,
          onValueChange: ss => {
            qs.current = ss
          },
          onEnter: Hs
        })
      })
    }
    const Ls = ["mod", "coOwner"],
      gs = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function Us(ss) {
      var Cs, ts, Es;
      let {
        name: Ps,
        place: Os,
        openedIn: zs,
        isYou: hs,
        manage: xs,
        hiddenNames: Ds,
        zIndex: Hs
      } = ss;
      const {
        t: Ts,
        selectedLanguage: Ms
      } = (0, qs.F)(), [ws, Xs] = (0, ks.useState)(null), {
        state: Vs
      } = xs, Fs = `player:${Ps}`, Bs = (0, Ss.i)(Os, null !== Vs.gamemodes), Ks = xs.statusOf(Fs), Rs = xs.isPending(Fs), Us = ps(), ys = Date.now(), Ws = ss => {
        var Cs, ts;
        return null !== (Cs = null === (ts = (ss => Vs.roles.find((Cs => Cs.role === ss)))(ss)) || void 0 === ts ? void 0 : ts.label) && void 0 !== Cs ? Cs : ss
      }, is = ss => {
        const Cs = gs[ss];
        return void 0 === Cs ? void 0 : Ts(Cs)
      }, rs = "here" === Os.section || "away" === Os.section ? Os.player : null, Zs = null !== (Cs = Us.get("role")) && void 0 !== Cs ? Cs : null === rs || void 0 === rs ? void 0 : rs.role, Qs = "here" === Os.section ? Os.player.id : null, {
        playerSocialPreview: Is,
        isFriend: Ys
      } = null === Qs ? {
        playerSocialPreview: (0, vs.e)(Ps, null),
        isFriend: !1
      } : (0, ns.l)(Qs, Ps), ds = function() {
        xs.send(...arguments)
      }, es = (ss, Cs) => {
        Us.hold("role", ss, xs.send({
          type: "setRole",
          name: Ps,
          role: ss
        }, Fs, Cs))
      };
      let Ns = null;
      if ("ban" === (null === ws || void 0 === ws ? void 0 : ws.kind)) Ns = Ts("lobbyManageEntry:banConfirm", {
        playerName: Ps
      });
      else if ("role" === (null === ws || void 0 === ws ? void 0 : ws.kind)) {
        var ms;
        Ns = `${Ts("lobbyManage:roleConfirm",{playerName:Ps,role:Ws(ws.role)})} ${null!==(ms=is(ws.role))&&void 0!==ms?ms:""}`
      } else if (Ks) Ns = (0, bs.jsx)(cs, {
        status: Ks
      });
      else if (hs) Ns = Ts("lobbyManage:you");
      else if ("here" === Os.section) "none" === Os.player.role && ys - Os.player.at < 6e5 && (Ns = as(Ts, Ms.code, "lobbyManage:joinedAgo", Os.player.at, ys));
      else if ("away" === Os.section) {
        if (Os.player.at > 0) {
          const ss = "kicked" === Os.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          Ns = as(Ts, Ms.code, ss, Os.player.at, ys)
        }
      } else "banned" === Os.section ? null !== Os.bannedAt && (Ns = as(Ts, Ms.code, "lobbyManage:bannedAgo", Os.bannedAt, ys)) : "banned" === zs && (Ns = Ts("lobbyManageEntry:unbanned"));
      return (0, bs.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Ps,
        children: (0, bs.jsxs)(us.d, {
          playerSocialPreview: Is,
          isFriend: Ys,
          status: Ns,
          opensProfileCard: !hs && (0, ns.o)(!0, Ps, Ds),
          zIndex: Hs,
          children: [null !== ws && (0, bs.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === ws.kind && (0, bs.jsxs)(As.H, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Xs(null), ds({
                  type: "ban",
                  name: Ps
                }, Fs)
              },
              children: [(0, bs.jsx)(fs.c, {
                name: "gavel"
              }), (0, bs.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Ts("lobbyManageEntry:ban")
              })]
            }), "role" === ws.kind && (0, bs.jsx)(As.c, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: ws.role
              },
              onClick: () => {
                Xs(null), es(ws.role)
              },
              children: Ts("lobbyManage:makeRole", {
                role: Ws(ws.role)
              })
            }), (0, bs.jsx)(As.d, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Xs(null)
              },
              children: Ts("general:cancel")
            })]
          }), null === ws && (0, bs.jsxs)(bs.Fragment, {
            children: [(0, bs.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Bs.gamemode && null !== rs && (0, bs.jsx)(ls.b, {
                options: (null !== (ts = Vs.gamemodes) && void 0 !== ts ? ts : []).map((ss => ({
                  value: ss.value,
                  label: Gs(Ts, ss.label, Ds)
                }))),
                value: null !== (Es = Us.get("gamemode")) && void 0 !== Es ? Es : rs.gamemode,
                disabled: Rs,
                revealOnOpen: !0,
                onChange: ss => {
                  (0, os.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ss.value
                  }), Us.hold("gamemode", ss.value, xs.send({
                    type: "setGamemode",
                    name: Ps,
                    gamemode: ss.value
                  }, Fs))
                }
              }), Bs.roles.length > 0 && null !== rs && (0, bs.jsx)(ls.b, {
                options: [...Vs.roles].reverse().filter((ss => Bs.roles.includes(ss.role))).map((ss => ({
                  value: ss.role,
                  label: ss.label
                }))),
                value: "none" === Zs ? void 0 : Zs,
                placeholder: Ts("lobbyManageEntry:giveRole"),
                disabled: Rs,
                revealOnOpen: !0,
                onChange: ss => {
                  var Cs;
                  (Cs = ss.value) !== (null === rs || void 0 === rs ? void 0 : rs.role) && (Ls.includes(Cs) ? Xs({
                    kind: "role",
                    role: Cs
                  }) : ((0, os.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Cs
                  }), es(Cs, is(Cs))))
                }
              }), null !== Bs.fixedRole && (0, bs.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Ws(Bs.fixedRole)
              })]
            }), (0, bs.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Bs.kick && (0, bs.jsxs)(As.d, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Ts("lobbyManageEntry:kick")} ${Ps}`,
                disabled: Rs,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  ds({
                    type: "kick",
                    name: Ps
                  }, Fs)
                },
                children: [(0, bs.jsx)(fs.c, {
                  name: "person-falling-burst"
                }), (0, bs.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ts("lobbyManageEntry:kick")
                })]
              }), Bs.ban && (0, bs.jsxs)(As.K, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Ts("lobbyManageEntry:ban")} ${Ps}`,
                disabled: Rs,
                padDestructive: !0,
                onClick: () => {
                  Xs({
                    kind: "ban"
                  })
                },
                children: [(0, bs.jsx)(fs.c, {
                  name: "gavel"
                }), (0, bs.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ts("lobbyManageEntry:ban")
                })]
              }), Bs.unban && (0, bs.jsxs)(As.d, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Ts("lobbyManageEntry:unban")} ${Ps}`,
                disabled: Rs,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  ds({
                    type: "unban",
                    name: Ps
                  }, Fs)
                },
                children: [(0, bs.jsx)(fs.c, {
                  name: "user-unlock"
                }), (0, bs.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ts("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function ys(ss) {
      var Cs, ts, os, Es;
      let {
        manage: Ps,
        focusRequest: Os,
        onFocused: zs
      } = ss;
      const {
        t: hs
      } = (0, qs.F)(), ps = (0, Xs.g)("players"), xs = (0, Xs.g)("hiddenPlayerNames"), Ds = (0, ks.useRef)(null), {
        state: Hs
      } = Ps, Ms = null === ps.localId ? null : null !== (Cs = null === (ts = ps.byId[ps.localId]) || void 0 === ts ? void 0 : ts.name) && void 0 !== Cs ? Cs : null, [ws] = (0, ks.useState)((() => (0, Ss.w)(Hs, Ms))), us = (0, Ss.q)(ws, Hs, Ms), [ns, vs] = (0, ks.useState)(!1), ls = (0, Ss.e)(Hs, Ms), Vs = Ps.statusOf("kickAll");
      (0, ks.useEffect)((() => {
        var ss, Cs;
        if (null === Os) return;
        const ts = null === (ss = Ds.current) || void 0 === ss ? void 0 : ss.querySelector(`[data-lobby-manage-row="${CSS.escape(Os.name)}"]`);
        null === ts || void 0 === ts || ts.scrollIntoView({
          block: "center"
        }), null === ts || void 0 === ts || null === (Cs = ts.querySelector(".ProfilePreview")) || void 0 === Cs || Cs.focus({
          preventScroll: !0
        }), zs(Os.seq)
      }), [null === Os || void 0 === Os ? void 0 : Os.seq]);
      const Gs = ss => (Cs, ts) => (0, bs.jsx)(Us, {
        name: Cs,
        place: (0, Ss.d)(Hs, Cs),
        openedIn: ss,
        isYou: Cs === Ms,
        manage: Ps,
        hiddenNames: xs,
        zIndex: ts
      }, Cs);
      return (0, bs.jsxs)("div", {
        ref: Ds,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [us.here.length > 0 && (0, bs.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, bs.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, bs.jsx)(Ts.c, {
              label: hs("lobbyManage:here"),
              meta: Hs.here.length
            }), ls >= Ss.u && !ns && (0, bs.jsxs)(As.K, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Ps.isPending("kickAll"),
              onClick: () => {
                vs(!0)
              },
              children: [(0, bs.jsx)(fs.c, {
                name: "person-falling-burst"
              }), " ", hs("lobbyManage:kickAll")]
            })]
          }), ns && ls >= Ss.u && (0, bs.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, bs.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: hs("lobbyManage:kickAllConfirm", {
                count: ls
              })
            }), (0, bs.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, bs.jsx)(As.H, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  vs(!1), Ps.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: hs("lobbyManage:kickAll")
              }), (0, bs.jsx)(As.d, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  vs(!1)
                },
                children: hs("general:cancel")
              })]
            })]
          }), Vs && (0, bs.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, bs.jsx)(cs, {
              status: Vs
            })
          }), (0, bs.jsx)(Ks, {
            names: us.here,
            cap: us.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: Gs("here")
          })]
        }), us.away.length > 0 && (0, bs.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, bs.jsx)(Ts.c, {
            label: hs("lobbyManage:notHere"),
            meta: us.away.length
          }), (0, bs.jsx)(Ks, {
            names: us.away,
            cap: 5,
            filterFrom: null,
            moreLabel: hs("lobbyManage:allCount", {
              count: us.away.length
            }),
            reveal: null !== (os = null === Os || void 0 === Os ? void 0 : Os.name) && void 0 !== os ? os : null,
            renderRow: Gs("away")
          })]
        }), us.banned.length > 0 && (0, bs.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, bs.jsx)(Ts.c, {
            label: hs("lobbyManage:banned"),
            meta: us.banned.length
          }), (0, bs.jsx)(Ks, {
            names: us.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: hs("lobbyManage:allCount", {
              count: us.banned.length
            }),
            reveal: null !== (Es = null === Os || void 0 === Os ? void 0 : Os.name) && void 0 !== Es ? Es : null,
            renderRow: Gs("banned")
          })]
        })]
      })
    }
    var Ws = ts(6071),
      is = ts(1978),
      rs = ts(39813),
      Zs = ts(39832),
      Qs = ts(39825),
      Is = ts(39819),
      Ys = ts(39859),
      ds = ts(39843),
      es = ts(39850);

    function Ns(ss) {
      const Cs = new Set;
      for (const ts of ss) Cs.add(ts.toLowerCase());
      return Cs
    }

    function ms(ss) {
      var Cs, ts;
      let {
        state: os,
        lobbyName: Es,
        listed: Ps,
        isListed: Os,
        VV: zs,
        YF: hs,
        statusOf: ps
      } = ss;
      const {
        t: xs,
        selectedLanguage: Ds
      } = (0, qs.F)(), fs = (0, is.i)(), Hs = (0, Xs.g)("players"), Ms = null === Hs.localId ? null : null !== (Cs = null === (ts = Hs.byId[Hs.localId]) || void 0 === ts ? void 0 : ts.name) && void 0 !== Cs ? Cs : null, ws = (0, ks.useMemo)((() => (0, Is.j)(fs.friends, Es, os.here.map((ss => ss.name)))), [fs.friends, Es, os.here]), As = new Map(ws.map((ss => [ss.friend.name.toLowerCase(), ss]))), Ss = function(ss) {
        let {
          refused: Cs,
          listed: ts,
          here: ks,
          friends: os,
          excluded: Es
        } = ss;
        const Ps = Ns(Es),
          Os = ss => ss.filter((ss => {
            const Cs = ss.toLowerCase();
            return !Ps.has(Cs) && (Ps.add(Cs), !0)
          }));
        return {
          added: [],
          refused: Os(Cs),
          listed: Os(ts),
          suggested: Os([...ks, ...os])
        }
      }({
        refused: os.refused.map((ss => ss.name)),
        listed: Ps,
        here: os.here.map((ss => ss.name)),
        friends: ws.flatMap((ss => "here" === ss.place ? [] : [ss.friend.name])),
        excluded: [...null === Ms ? [] : [Ms], ...[...os.here, ...os.away].flatMap((ss => "none" === ss.role || (0, Is.k)(Ps, ss.name) ? [] : [ss.name]))]
      }), [us] = (0, ks.useState)(Ss), [ls, Vs] = (0, ks.useState)([]), Gs = function(ss, Cs, ts) {
        const ks = Ns(ts),
          os = Ns([...ts, ...ss.refused, ...ss.listed, ...ss.suggested]),
          Es = ts => [...ss[ts].filter((ss => !ks.has(ss.toLowerCase()))), ...Cs[ts].filter((ss => {
            const Cs = ss.toLowerCase();
            return !os.has(Cs) && (os.add(Cs), !0)
          }))];
        return {
          added: [...ts],
          refused: Es("refused"),
          listed: Es("listed"),
          suggested: Es("suggested")
        }
      }(us, Ss, ls), Fs = (ss, Cs) => {
        var ts, ks;
        const Es = ss.toLowerCase(),
          Ps = As.get(Es),
          hs = os.here.find((ss => ss.name.toLowerCase() === Es)),
          qs = os.refused.find((ss => ss.name.toLowerCase() === Es)),
          fs = null !== (ts = null === ps || void 0 === ps ? void 0 : ps(ss)) && void 0 !== ts ? ts : null;
        let Hs = null;
        fs ? Hs = (0, bs.jsx)(cs, {
          status: fs
        }) : qs ? Hs = as(xs, Ds.code, "lobbyManage:triedToJoinAgo", qs.at, Date.now()) : Ps && hs ? Hs = xs("lobbyManage:friendHere") : Ps ? Hs = "online" === Ps.place ? xs("lobbyManage:friendOnline") : xs("lobbyManage:friend") : hs && (Hs = xs("lobbyManage:hereStatus"));
        let Ts = null !== (ks = null === Ps || void 0 === Ps ? void 0 : Ps.friend) && void 0 !== ks ? ks : (0, vs.e)(ss, null);
        return !Ps && null !== hs && void 0 !== hs && hs.id && (Ts = (0, ns.l)(hs.id, hs.name).playerSocialPreview), (0, bs.jsx)(ds.b, {
          playerSocialPreview: Ts,
          isFriend: void 0 !== Ps,
          hideFriendBadge: !0,
          status: Hs,
          zIndex: Cs,
          kD: {
            on: Os(ss),
            onChange: Cs => {
              zs(ss, Cs)
            }
          }
        }, Es)
      }, Bs = [...Gs.added, ...Gs.refused];
      return (0, bs.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, bs.jsx)(Ts.c, {
          label: xs("worldSocial:whitelist"),
          meta: Ps.length
        }), (0, bs.jsx)(es.b, {
          label: xs("lobbyManage:add"),
          icon: "user-check",
          placeholder: xs("socialBar:enterPlayerName"),
          onSubmit: async ss => {
            const Cs = await hs(ss);
            return Cs.ok && Vs((Cs => [ss, ...Cs])), Cs
          }
        }), Bs.length > 0 && (0, bs.jsx)("div", {
          className: "PlayerRows",
          children: Bs.map(((ss, Cs) => Fs(ss, Bs.length - Cs)))
        }), (0, bs.jsx)(Ks, {
          names: Gs.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: xs("lobbyManage:allOnWhitelist", {
            count: Gs.listed.length
          }),
          renderRow: Fs
        }), (0, bs.jsx)(Ks, {
          names: Gs.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: xs("lobbyManage:allCount", {
            count: Gs.suggested.length
          }),
          renderRow: Fs
        })]
      })
    }

    function sC(ss) {
      let {
        manage: Cs,
        listing: ts
      } = ss;
      const {
        t: ks
      } = (0, qs.F)(), Es = (ss, ts) => ((0, os.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ss
      }), Cs.send({
        type: "setListing",
        field: ss,
        value: ts
      }, `listing:${ss}`)), Ps = ss => {
        const ts = Cs.statusOf(`listing:${ss}`);
        return ts && !ts.ok && (0, bs.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, bs.jsx)(cs, {
            status: ts
          })
        })
      };
      return (0, bs.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, bs.jsx)(Ts.c, {
          label: ks("lobbyManage:inWorldsList")
        }), (0, bs.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, bs.jsx)("div", {
            className: "SliderText",
            children: ks("lobbyManage:description")
          }), (0, bs.jsx)(Rs, {
            value: ts.description,
            ariaLabel: ks("lobbyManage:description"),
            wide: !0,
            onSave: ss => Es("description", ss)
          })]
        }), Ps("description"), (0, bs.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, bs.jsx)("div", {
            className: "SliderText",
            children: ks("lobbyManage:emojis")
          }), (0, bs.jsx)(Rs, {
            value: ts.emojis,
            ariaLabel: ks("lobbyManage:emojis"),
            onSave: ss => Es("emojis", ss)
          })]
        }), Ps("emojis"), (0, bs.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, bs.jsx)("div", {
            className: "SliderText",
            children: ks("lobbyManage:colour")
          }), (0, bs.jsx)(CC, {
            value: ts.colour,
            ariaLabel: ks("lobbyManage:colour"),
            onSave: ss => {
              Es("colour", ss)
            }
          })]
        }), Ps("colour")]
      })
    }

    function CC(ss) {
      let {
        value: Cs,
        ariaLabel: ts,
        onSave: os
      } = ss;
      const Es = (0, ks.useRef)(null),
        Ps = (0, ks.useRef)({
          value: Cs,
          onSave: os
        });
      Ps.current = {
        value: Cs,
        onSave: os
      };
      const Os = (0, ks.useRef)(null),
        zs = (0, ks.useRef)(!1),
        hs = ss => {
          zs.current && ss.value !== Ps.current.value && ss.value !== Os.current && (Os.current = ss.value, Ps.current.onSave(ss.value))
        };
      return (0, ks.useEffect)((() => {
        Es.current && document.activeElement !== Es.current && (Es.current.value = Cs)
      }), [Cs]), (0, ks.useEffect)((() => {
        const ss = Es.current,
          Cs = () => {
            hs(ss)
          };
        return ss.addEventListener("change", Cs), () => {
          ss.removeEventListener("change", Cs), hs(ss)
        }
      }), []), (0, bs.jsx)("input", {
        ref: Es,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Cs,
        "aria-label": ts,
        onInput: () => {
          zs.current = !0
        },
        onBlur: ss => {
          hs(ss.currentTarget)
        }
      })
    }

    function tC(ss) {
      let {
        manage: Cs
      } = ss;
      const {
        lobbyName: ts,
        shownLobbyName: ks
      } = (0, Xs.g)("connectedGame");
      return Cs.state.you.canSetVisibility && null !== ts ? (0, bs.jsx)(oC, {
        manage: Cs,
        lobbyName: ts,
        worldCode: null !== ks && void 0 !== ks ? ks : ts
      }, ts) : (0, bs.jsx)(EC, {
        manage: Cs,
        lobbyName: null !== ts && void 0 !== ts ? ts : ""
      })
    }

    function kC(ss) {
      return ss.map((ss => ss.toLowerCase())).sort().join(",")
    }

    function oC(ss) {
      var Cs;
      let {
        manage: ts,
        lobbyName: Es,
        worldCode: Ps
      } = ss;
      const {
        t: Os
      } = (0, qs.F)(), {
        settings: zs,
        loading: hs,
        change: ps,
        retry: xs,
        refresh: Ds
      } = (0, rs.f)(Es), fs = (0, is.i)(), {
        state: Ms
      } = ts, ws = (0, ks.useRef)(zs);
      ws.current = zs;
      const Xs = kC(null !== (Cs = Ms.whitelist) && void 0 !== Cs ? Cs : []),
        Ss = null !== Ms.whitelist;
      (0, ks.useEffect)((() => {
        const ss = ws.current;
        null !== ss && (ss.visibility !== Ms.visibility || Ss && kC(ss.whitelist) !== Xs) && Ds()
      }), [Ms.visibility, Xs, Ss, Ds]);
      const us = async (ss, Cs) => {
        let ts = null;
        return await ps(ss, Cs, {
          quiet: !0,
          onAnswer: ss => {
            ts = ss
          }
        }), ts
      }, ns = (ss, Cs) => {
        null !== Cs && "error" in Cs && ts.showStatus(ss, {
          ok: !1,
          text: [Os(Cs.error)]
        })
      }, vs = async ss => {
        if (null === zs || ss === zs.visibility) return;
        (0, os.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ss
        });
        const Cs = "whitelist" === ss ? (0, Is.f)((0, Is.j)(fs.friends, Es, Ms.here.map((ss => ss.name))), (0, Ys.c)(Es), zs.whitelist) : [],
          ts = await us({
            setVisibility: ss
          }, (Cs => ({
            ...Cs,
            visibility: ss
          })));
        ns("mode", ts), null === ts || "error" in ts || await (async ss => {
          for (const Cs of (0, Is.l)(ss, Ws.H))
            if (!await ps({
                whitelistAdd: Cs
              }, (ss => (0, Is.q)(ss, Cs, !0)))) return !1;
          return !0
        })(Cs)
      }, ls = (0, ks.useMemo)((() => {
        var ss;
        if (null === zs) return [];
        const Cs = null !== (ss = Ms.whitelist) && void 0 !== ss ? ss : [];
        return [...Cs.filter((ss => (0, Is.k)(zs.whitelist, ss))), ...zs.whitelist.filter((ss => !(0, Is.k)(Cs, ss)))]
      }), [zs, Ms.whitelist]), Vs = ts.statusOf("mode");
      return (0, bs.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, bs.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, bs.jsx)(Ts.c, {
            label: Os("worldSocial:whoCanJoin")
          }), null === zs && hs && (0, bs.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, bs.jsx)(Hs.b, {})
          }), null === zs && !hs && (0, bs.jsx)(As.d, {
            className: "SmallTextLight",
            onClick: xs,
            children: Os("worldSocial:loadFailed")
          }), null !== zs && (0, bs.jsx)(Zs.d, {
            visibility: zs.visibility,
            onPick: ss => {
              vs(ss)
            }
          }), Vs && (0, bs.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, bs.jsx)(cs, {
              status: Vs
            })
          }), null !== zs && "private" !== zs.visibility && (0, bs.jsx)(Qs.c, {
            worldCode: Ps,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === zs || void 0 === zs ? void 0 : zs.visibility) && (0, bs.jsx)(ms, {
          state: Ms,
          lobbyName: Es,
          listed: ls,
          isListed: ss => (0, Is.k)(zs.whitelist, ss),
          VV: (ss, Cs) => {
            (0, os.reportAnalyticsClick)(Cs ? {
              id: "lobby_manage.whitelist_add",
              value: "kD"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), us(Cs ? {
              whitelistAdd: [ss]
            } : {
              whitelistRemove: ss
            }, (ts => (0, Is.q)(ts, [ss], Cs))).then((Cs => {
              ns(`whitelist:${ss.toLowerCase()}`, Cs)
            }))
          },
          YF: async ss => {
            (0, os.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Cs = await us({
              whitelistAdd: [ss]
            }, (Cs => (0, Is.q)(Cs, [ss], !0)));
            return null === Cs ? {
              ok: !1,
              error: Os("worldSocial:changeFailed")
            } : "error" in Cs ? {
              ok: !1,
              error: Os(Cs.error)
            } : (0, Is.k)(Cs.notFound, ss) ? {
              ok: !1,
              error: Os("lobbyManage:noPlayerCalled", {
                playerName: ss
              })
            } : {
              ok: !0
            }
          },
          statusOf: ss => ts.statusOf(`whitelist:${ss.toLowerCase()}`)
        }), "public" === (null === zs || void 0 === zs ? void 0 : zs.visibility) && null !== Ms.listing && (0, bs.jsx)(sC, {
          manage: ts,
          listing: Ms.listing
        })]
      })
    }

    function EC(ss) {
      var Cs;
      let {
        manage: ts,
        lobbyName: ks
      } = ss;
      const {
        t: Es
      } = (0, qs.F)(), {
        state: Ps
      } = ts, Os = ps(), zs = null !== (Cs = Ps.whitelist) && void 0 !== Cs ? Cs : [];
      return (0, bs.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, bs.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, bs.jsx)(Ts.c, {
            label: Es("worldSocial:whoCanJoin")
          }), (0, bs.jsx)("div", {
            className: "LobbyManageModeText",
            children: Es(`worldSocial:${Ps.visibility}`)
          })]
        }), "whitelist" === Ps.visibility && Ps.you.canEditWhitelist && (0, bs.jsx)(ms, {
          state: Ps,
          lobbyName: ks,
          listed: zs,
          isListed: ss => {
            var Cs;
            return null !== (Cs = Os.get(ss.toLowerCase())) && void 0 !== Cs ? Cs : (0, Is.k)(zs, ss)
          },
          VV: (ss, Cs) => {
            (0, os.reportAnalyticsClick)(Cs ? {
              id: "lobby_manage.whitelist_add",
              value: "kD"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const ks = ss.toLowerCase();
            Os.hold(ks, Cs, ts.send(Cs ? {
              type: "whitelistAdd",
              names: [ss]
            } : {
              type: "whitelistRemove",
              name: ss
            }, `whitelist:${ks}`))
          },
          YF: async ss => {
            (0, os.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Cs = await ts.send({
              type: "whitelistAdd",
              names: [ss]
            }, "whitelist-field");
            return Cs.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, bs.jsx)(Fs.c, {
                text: Cs.message
              })
            }
          },
          statusOf: ss => ts.statusOf(`whitelist:${ss.toLowerCase()}`)
        }), "public" === Ps.visibility && null !== Ps.listing && (0, bs.jsx)(sC, {
          manage: ts,
          listing: Ps.listing
        })]
      })
    }
    var PC = ts(6876),
      OC = ts(1649);
    const zC = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const hC = (0, ks.memo)((function(ss) {
      var Cs;
      let {
        rule: ts,
        value: ks,
        status: os,
        pending: Es,
        hiddenNames: Ps,
        rU: Os,
        onAction: zs
      } = ss;
      const {
        t: hs
      } = (0, qs.F)(), ps = ss => Os(ts, ss), xs = (ss, Cs) => {
        zs(ts, ss, Cs)
      }, Ds = Gs(hs, ts.label, Ps), fs = ts.info ? Gs(hs, ts.info, Ps) : void 0, Hs = ts.placeholder ? Gs(hs, ts.placeholder, Ps) : void 0, Ts = (null !== (Cs = ts.options) && void 0 !== Cs ? Cs : []).map((ss => ({
        value: ss.value,
        label: Gs(hs, ss.label, Ps)
      }))), Ms = Math.max(0, ...Ts.map((ss => function(ss) {
        let Cs = 0;
        for (const ts of ss) Cs += zC.test(ts) ? 2 : 1;
        return Cs
      }(ss.label)))), ws = os && (0, bs.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, bs.jsx)(cs, {
          status: os
        })
      }), Xs = (0, bs.jsxs)("div", {
        className: "SliderText",
        children: [Ds, void 0 !== fs && (0, bs.jsx)(OC.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: fs
        })]
      });
      return "toggle" === ts.kind ? (0, bs.jsxs)(bs.Fragment, {
        children: [(0, bs.jsx)(PC.d, {
          label: Ds,
          checked: !0 === ks,
          circleInfoText: fs,
          disabled: Es,
          onClick: ps
        }), ws]
      }) : "choice" === ts.kind && Ts.length <= 3 ? (0, bs.jsxs)(bs.Fragment, {
        children: [(0, bs.jsx)(PC.f, {
          label: Ds,
          options: Ts,
          value: String(ks),
          circleInfoText: fs,
          onChange: ps
        }), ws]
      }) : (0, bs.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Xs, "choice" === ts.kind && (0, bs.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": Ms
          },
          children: (0, bs.jsx)(ls.b, {
            options: Ts,
            value: String(ks),
            disabled: Es,
            revealOnOpen: !0,
            onChange: ss => {
              ps(ss.value)
            }
          })
        }), ("number" === ts.kind || "text" === ts.kind) && (0, bs.jsx)(Rs, {
          value: null === ks ? "" : String(ks),
          placeholder: Hs,
          ariaLabel: Ds,
          onSave: ss => {
            const Cs = ss.trim(),
              ks = Number(Cs);
            return ps("number" === ts.kind && "" !== Cs && Number.isFinite(ks) ? ks : Cs)
          }
        }), "action" === ts.kind && (0, bs.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Ts.length > 3 && (0, bs.jsx)(ls.b, {
            options: Ts,
            value: {
              value: "",
              label: null !== Hs && void 0 !== Hs ? Hs : Ds
            },
            disabled: Es,
            revealOnOpen: !0,
            onChange: ss => {
              xs(ss.value)
            }
          }), Ts.length > 0 && Ts.length <= 3 && Ts.map((ss => (0, bs.jsx)(As.d, {
            className: "SmallTextLight",
            disabled: Es,
            onClick: () => {
              xs(ss.value)
            },
            children: ss.label
          }, ss.value))), 0 === Ts.length && (0, bs.jsx)(As.d, {
            className: "SmallTextLight",
            disabled: Es,
            onClick: () => {
              xs()
            },
            children: null !== Hs && void 0 !== Hs ? Hs : Ds
          })]
        }), "names" === ts.kind && (0, bs.jsx)(pC, {
          names: Array.isArray(ks) ? ks : [],
          pending: Es,
          onAction: xs
        }), ws]
      })
    }));

    function pC(ss) {
      let {
        names: Cs,
        pending: ts,
        onAction: os
      } = ss;
      const {
        t: Es
      } = (0, qs.F)(), Ps = (0, ks.useRef)(null), [Os, zs] = (0, ks.useState)(""), hs = () => {
        const ss = Os.trim();
        "" !== ss && (os(ss, "add"), Ps.current && (Ps.current.value = ""), zs(""))
      };
      return (0, bs.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Cs.map((ss => (0, bs.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, bs.jsx)("span", {
            className: "LobbyManageNameText",
            children: ss
          }), (0, bs.jsx)(As.d, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Es("lobbyManage:removeName", {
              name: ss
            }),
            disabled: ts,
            onClick: () => {
              os(ss, "remove")
            },
            children: (0, bs.jsx)(fs.c, {
              name: "xmark"
            })
          })]
        }, ss))), (0, bs.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, bs.jsx)(Bs.c, {
            domRef: Ps,
            placeholderText: Es("lobbyManage:namePlaceholder"),
            ariaLabel: Es("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ss => {
              zs(ss)
            },
            onEnter: hs
          }), (0, bs.jsx)(As.d, {
            className: "SmallTextLight",
            disabled: ts || "" === Os.trim(),
            onClick: hs,
            children: Es("lobbyManage:addHere")
          })]
        })]
      })
    }
    const xC = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function DC(ss, Cs) {
      return xC.map((ts => {
        let {
          group: ks,
          title: os
        } = ts;
        const Es = ss.filter((ss => ss.group === ks && void 0 === ss.parent)).map((ts => {
          const ks = !0 === Cs(ts) ? ss.filter((ss => ss.parent === ts.key)) : [];
          return {
            rule: ts,
            children: ks
          }
        }));
        return {
          group: ks,
          title: os,
          items: Es
        }
      }))
    }

    function qC(ss) {
      return ss.flatMap((ss => {
        let {
          items: Cs
        } = ss;
        return Cs.flatMap((ss => {
          let {
            rule: Cs,
            children: ts
          } = ss;
          return [Cs, ...ts]
        }))
      }))
    }

    function fC(ss) {
      let {
        manage: Cs,
        rowsShown: ts
      } = ss;
      const {
        t: Es
      } = (0, qs.F)(), Ps = (0, Xs.g)("hiddenPlayerNames"), {
        rules: Os
      } = Cs.state, zs = ps(), hs = ss => {
        const Cs = zs.get(ss.key);
        return void 0 === Cs ? ss.value : Cs
      }, xs = DC(Os, hs), [Ds] = (0, ks.useState)((() => qC(xs).map((ss => ss.key)))), fs = ts === 1 / 0 ? null : new Set(Ds.slice(0, ts)), Hs = ss => null === fs || fs.has(ss.key), {
        hold: Ms
      } = zs, ws = (0, ks.useCallback)(((ss, ts) => {
        (0, os.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ss.key
        });
        const ks = Cs.send({
          type: "setRule",
          key: ss.key,
          value: ts
        }, `rule:${ss.key}`);
        return Ms(ss.key, ts, ks), ks
      }), [Cs, Ms]), As = (0, ks.useCallback)(((ss, ts, ks) => {
        (0, os.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ss.key
        }), Cs.send({
          type: "ruleAction",
          key: ss.key,
          ...void 0 === ts ? {} : {
            arg: ts
          },
          ...void 0 === ks ? {} : {
            op: ks
          }
        }, `rule:${ss.key}`, void 0 === ks ? Es("lobbyManage:setJustNow") : void 0)
      }), [Cs, Es]), Ss = ss => {
        const ts = `rule:${ss.key}`;
        return (0, bs.jsx)(hC, {
          rule: ss,
          value: hs(ss),
          status: Cs.statusOf(ts),
          pending: Cs.isPending(ts),
          hiddenNames: Ps,
          rU: ws,
          onAction: As
        }, ss.key)
      };
      return (0, bs.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: xs.map((ss => {
          let {
            group: Cs,
            title: ts,
            items: os
          } = ss;
          const Ps = os.filter((ss => {
            let {
              rule: Cs
            } = ss;
            return Hs(Cs)
          }));
          return 0 === Ps.length ? null : (0, bs.jsxs)(ks.Fragment, {
            children: [(0, bs.jsx)(Ts.c, {
              label: Es(ts)
            }), Ps.map((ss => {
              let {
                rule: Cs,
                children: ts
              } = ss;
              return 0 === ts.length ? Ss(Cs) : (0, bs.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Ss(Cs), ts.filter(Hs).map(Ss)]
              }, Cs.key)
            }))]
          }, Cs)
        }))
      })
    }
    const HC = {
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
      TC = 5,
      MC = (0, ks.memo)((function(ss) {
        let {
          page: Cs,
          manage: ts,
          leaderboard: os,
          focusRequest: Es,
          onFocused: Ps,
          ruleRowsShown: Os
        } = ss;
        return "leaderboard" === Cs ? (0, bs.jsx)(ks.Suspense, {
          fallback: (0, bs.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, bs.jsx)(Hs.b, {})
          }),
          children: os
        }) : "joining" === Cs ? (0, bs.jsx)(tC, {
          manage: ts
        }) : "rules" === Cs ? (0, bs.jsx)(fC, {
          manage: ts,
          rowsShown: Os
        }) : (0, bs.jsx)(ys, {
          manage: ts,
          focusRequest: Es,
          onFocused: Ps
        })
      }));

    function wC(ss) {
      let {
        page: Cs
      } = ss;
      const {
        t: ts
      } = (0, qs.F)(), ks = HC[Cs];
      return (0, bs.jsxs)(bs.Fragment, {
        children: [(0, bs.jsx)(fs.c, {
          name: ks.icon
        }), " ", (0, bs.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: ts(ks.title)
        })]
      })
    }

    function XC(ss) {
      var Cs;
      const {
        t: ts
      } = (0, qs.F)(), {
        pages: Es,
        landing: Ps
      } = ss, zs = (0, ks.useRef)(null), hs = (0, ks.useRef)(null), ps = (0, ks.useRef)(null), xs = (0, ks.useRef)(new Map), [fs, Hs] = (0, ks.useState)(null), Xs = (0, ks.useRef)(fs), As = (0, ks.useRef)(0), [Ss, us] = (0, ks.useState)(Es[0]), ns = null !== fs && void 0 !== fs ? fs : Es.includes(Ss) ? Ss : Es[0], [vs] = (0, ks.useState)(null !== (Cs = null === Ps || void 0 === Ps ? void 0 : Ps.page) && void 0 !== Cs ? Cs : null), ls = null !== vs && Es.includes(vs) ? [vs, ...Es.filter((ss => ss !== vs))] : Es, [Vs] = (0, ks.useState)((() => {
        const Cs = qC(DC(ss.manage.state.rules, (ss => ss.value)));
        return Math.max(1, Math.ceil(Cs.length / TC))
      })), Gs = ls.flatMap((ss => "rules" === ss ? Array(Vs).fill(ss) : [ss])), as = function(ss, Cs) {
        const [ts, os] = (0, ks.useState)(ss), Es = ts >= Cs;
        return Es && ts !== 1 / 0 && os(1 / 0), (0, ks.useLayoutEffect)((() => {
          if (Es) return;
          let ss = !0;
          return (0, ws.e)().then((() => {
            ss && os((ss => ss + 1))
          })), () => {
            ss = !1
          }
        }), [ts, Es]), Es ? 1 / 0 : ts
      }(1, Gs.length), Fs = Gs.slice(0, as), Bs = new Set(Fs), cs = as < Gs.length, Ks = cs ? Fs.filter((ss => "rules" === ss)).length * TC : 1 / 0, Rs = (0, ks.useRef)(ss.focusRequest);
      Rs.current = ss.focusRequest;
      const Ls = ss => {
          Xs.current = ss, Hs(ss)
        },
        gs = () => {
          var ss, Cs;
          zs.current.style.scrollPaddingTop = `${null!==(ss=null===(Cs=ps.current)||void 0===Cs?void 0:Cs.offsetHeight)&&void 0!==ss?ss:0}px`
        },
        Us = ss => {
          const Cs = zs.current,
            ts = xs.current.get(ss);
          if (void 0 === ts) return;
          const ks = document.activeElement,
            os = Rs.current,
            Es = null === os ? null : ts.querySelector(`[data-lobby-manage-row="${CSS.escape(os.name)}"]`);
          gs(), ks instanceof HTMLElement && null !== Es && void 0 !== Es && Es.contains(ks) ? ks.scrollIntoView({
            block: "center"
          }) : null === ts.previousElementSibling ? Cs.scrollTop = 0 : ts.scrollIntoView({
            block: "start"
          }), As.current = Cs.scrollTop
        },
        ys = ss => {
          (0, os.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ss
          }), Ls(ss), Us(ss)
        },
        Ws = () => {
          var ss, Cs;
          const ts = zs.current,
            ks = ts.getBoundingClientRect().top + (null !== (ss = null === (Cs = ps.current) || void 0 === Cs ? void 0 : Cs.offsetHeight) && void 0 !== ss ? ss : 0),
            os = Es.map((ss => {
              var Cs, ts;
              return (null !== (Cs = null === (ts = xs.current.get(ss)) || void 0 === ts ? void 0 : ts.getBoundingClientRect().top) && void 0 !== Cs ? Cs : 1 / 0) - ks
            })),
            Ps = !cs && ts.scrollTop + ts.clientHeight >= ts.scrollHeight - 1;
          us(Es[(0, Os.l)(os, Ps)])
        },
        is = () => {
          null !== Xs.current && (Ls(null), Ws())
        };
      (0, ks.useLayoutEffect)((() => {
        null !== Ps && Es.includes(Ps.page) && ys(Ps.page)
      }), [null === Ps || void 0 === Ps ? void 0 : Ps.seq]), (0, ks.useLayoutEffect)((() => {
        null === Xs.current || Es.includes(Xs.current) || is()
      }));
      const {
        onFocused: rs
      } = ss, Zs = (0, ks.useCallback)((ss => {
        null !== Xs.current && Us(Xs.current), rs(ss)
      }), [rs]);
      (0, ks.useLayoutEffect)((() => {
        const ss = Xs.current;
        null !== ss && (!cs || Es.indexOf(Gs[as - 1]) < Es.indexOf(ss)) && Us(ss)
      }), [as]), (0, ks.useEffect)((() => {
        const ss = new ResizeObserver((() => {
          null !== Xs.current ? Us(Xs.current) : gs()
        }));
        return ss.observe(zs.current), ss.observe(hs.current), () => {
          ss.disconnect()
        }
      }), []), (0, ks.useLayoutEffect)((() => {
        const ss = ps.current,
          Cs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".SegmentedToggleOptionSelected");
        Cs && (ss.scrollLeft = Math.min(Cs.offsetLeft, Math.max(ss.scrollLeft, Cs.offsetLeft + Cs.offsetWidth - ss.clientWidth)))
      }), [ns]);
      return (0, bs.jsxs)("div", {
        ref: zs,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === Xs.current ? Ws() : Math.abs(zs.current.scrollTop - As.current) > 1 && is()
        },
        onClick: ss => {
          var Cs;
          null !== (Cs = ps.current) && void 0 !== Cs && Cs.contains(ss.target) || is()
        },
        onFocus: ss => {
          var Cs;
          const ts = null === Xs.current ? null : xs.current.get(Xs.current);
          !ts || ts.contains(ss.target) || null !== (Cs = ps.current) && void 0 !== Cs && Cs.contains(ss.target) || is()
        },
        children: [Es.length > 1 && (0, bs.jsx)("div", {
          ref: ps,
          className: "LobbyManageChips",
          children: (0, bs.jsx)(Ms.c, {
            options: Es.map((ss => ({
              value: ss,
              label: (0, bs.jsx)(wC, {
                page: ss
              }),
              ariaLabel: ts(HC[ss].title)
            }))),
            value: ns,
            padTabs: "2",
            ariaLabel: ts("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: ys
          })
        }), (0, bs.jsx)("div", {
          ref: hs,
          className: Ds()("LobbyManageInner", {
            Staging: cs
          }),
          children: Es.filter((ss => Bs.has(ss))).map((Cs => {
            const ts = Cs === fs;
            return (0, bs.jsxs)("section", {
              ref: ss => {
                ss ? xs.current.set(Cs, ss) : xs.current.delete(Cs)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": ts || void 0,
              children: [Es.length > 1 && (0, bs.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": ts || void 0,
                "data-pad-unavailable": ts || void 0,
                children: (0, bs.jsx)(Ts.c, {
                  label: (0, bs.jsx)(wC, {
                    page: Cs
                  })
                })
              }), (0, bs.jsx)(MC, {
                page: Cs,
                manage: ss.manage,
                leaderboard: ss.leaderboard,
                focusRequest: ss.focusRequest,
                onFocused: Zs,
                ruleRowsShown: "rules" === Cs ? Ks : 1 / 0
              })]
            }, Cs)
          }))
        })]
      })
    }

    function AC(ss) {
      return void 0 === (null === ss || void 0 === ss ? void 0 : ss.page) ? null : {
        page: ss.page,
        seq: ss.seq
      }
    }

    function SC(ss) {
      let {
        leaderboard: Cs
      } = ss;
      const ts = function() {
          const ss = (0, zs.i)("lobbyManage"),
            [Cs, ts] = (0, ks.useReducer)((ss => ss + 1), 0),
            [os] = (0, ks.useState)((() => new hs.c(ts)));
          return (0, ks.useEffect)((() => {
            const ss = os.nextDeadline();
            if (null === ss) return;
            const Cs = setTimeout((() => {
              os.expire(Date.now()), ts()
            }), Math.max(0, ss - Date.now()));
            return () => {
              clearTimeout(Cs)
            }
          })), (0, ks.useMemo)((() => null === ss ? null : {
            state: ss,
            send: (ss, Cs, ks) => {
              const Es = os.send(ss, Cs, null !== ks && void 0 !== ks ? ks : null);
              return ts(), Es
            },
            statusOf: ss => os.statusOf(ss, Date.now()),
            showStatus: (ss, Cs) => {
              os.show(ss, Cs)
            },
            isPending: ss => os.isPending(ss)
          }), [ss, Cs, os])
        }(),
        ps = (0, Os.o)((0, Es.d)()),
        xs = (0, Ps.l)(),
        [Ds, qs] = (0, ks.useState)((() => AC(xs))),
        [fs, Hs] = (0, ks.useState)(null);
      return (0, ks.useEffect)((() => {
        null === xs && (0, os.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, ks.useEffect)((() => {
        null !== xs && (qs((ss => (null === ss || void 0 === ss ? void 0 : ss.seq) === xs.seq ? ss : AC(xs))), void 0 !== xs.focusName && "players" === xs.page ? Hs({
          name: xs.focusName,
          seq: xs.seq
        }) : (0, Ps.j)(xs.seq))
      }), [null === xs || void 0 === xs ? void 0 : xs.seq]), null === ts ? null : (0, bs.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, bs.jsx)(XC, {
          pages: (0, Os.i)(ts.state, ps),
          manage: ts,
          leaderboard: Cs,
          focusRequest: fs,
          onFocused: Ps.j,
          landing: Ds
        })
      })
    }
  },
  39644: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ps,
      g: () => zs
    });
    var ks = ts(1803),
      os = ts(2380),
      Es = ts(2347);
    const Ps = 1e4;
    let Os = 0;

    function zs(ss) {
      const Cs = ++Os;
      return new Promise((ts => {
        const Os = Cs => {
            zs(), clearTimeout(hs), !1 === (null === Cs || void 0 === Cs ? void 0 : Cs.ok) && (0, ks.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ss.type
            }), ts(Cs)
          },
          zs = os.e.subscribe("lobbyManage", (ss => {
            const ts = function(ss, Cs) {
              var ts;
              return null !== (ts = null === ss || void 0 === ss ? void 0 : ss.results.find((ss => ss.requestId === Cs))) && void 0 !== ts ? ts : null
            }(ss, Cs);
            null !== ts && Os(ts)
          })),
          hs = setTimeout((() => {
            Os(null)
          }), Ps);
        Es.gameBridge.send("lobbyManage", {
          ...ss,
          requestId: Cs
        })
      }))
    }
    const hs = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class ps {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zs;
        this.onChange = ss, this.sendAction = Cs, this.pending = new Map, this.statuses = new Map
      }
      send(ss, Cs, ts) {
        var ks;
        return this.statuses.delete(Cs), this.pending.set(Cs, (null !== (ks = this.pending.get(Cs)) && void 0 !== ks ? ks : 0) + 1), this.sendAction(ss).then((ss => {
          var ks;
          const os = null !== ss && void 0 !== ss ? ss : {
              requestId: -1,
              ok: !1,
              message: hs
            },
            Es = (null !== (ks = this.pending.get(Cs)) && void 0 !== ks ? ks : 1) - 1;
          Es > 0 ? this.pending.set(Cs, Es) : this.pending.delete(Cs);
          const Ps = !os.ok || os.message.length > 0 ? os.message : null === ts ? null : [ts];
          return null !== Ps && this.statuses.set(Cs, {
            ok: os.ok,
            text: Ps,
            until: Date.now() + 4e3
          }), this.onChange(), os
        }))
      }
      show(ss, Cs) {
        this.statuses.set(ss, {
          ...Cs,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ss) {
        for (const [Cs, ts] of this.statuses) ts.until <= ss && this.statuses.delete(Cs)
      }
      nextDeadline() {
        let ss = null;
        for (const ts of this.statuses.values()) {
          var Cs;
          ss = Math.min(null !== (Cs = ss) && void 0 !== Cs ? Cs : 1 / 0, ts.until)
        }
        return ss
      }
      statusOf(ss, Cs) {
        const ts = this.statuses.get(ss);
        return !ts || ts.until <= Cs ? null : {
          ok: ts.ok,
          text: ts.text
        }
      }
      isPending(ss) {
        return this.pending.has(ss)
      }
    }
  },
  39653: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      e: () => xs,
      i: () => ps,
      m: () => hs,
      q: () => Ps,
      u: () => ks,
      w: () => Es
    });
    const ks = 2;

    function os(ss, Cs, ts) {
      const ks = ss.filter((ss => ss.name !== Cs)),
        os = ks.filter((ss => "none" === ss.role)).sort(((ss, Cs) => Cs.at - ss.at)),
        Es = ks.filter((ss => "none" !== ss.role)).sort(((ss, Cs) => ts.indexOf(ss.role) - ts.indexOf(Cs.role) || Cs.at - ss.at));
      return [...ss.some((ss => ss.name === Cs)) && null !== Cs ? [Cs] : [], ...[...os, ...Es].map((ss => ss.name))]
    }

    function Es(ss, Cs) {
      const ts = ss.banned.map((ss => ss.name)),
        ks = new Set(ts);
      return {
        here: os(ss.here, Cs, ss.roles.map((ss => ss.role))),
        away: ss.away.filter((ss => !ks.has(ss.name))).map((ss => ss.name)),
        banned: ts
      }
    }

    function Ps(ss, Cs, ts) {
      const ks = new Set([...ss.here, ...ss.away, ...ss.banned]),
        os = Es(Cs, ts),
        Ps = Cs => {
          const ts = os[Cs].filter((ss => !ks.has(ss)));
          for (const ss of ts) ks.add(ss);
          return [...ss[Cs], ...ts]
        };
      return {
        here: Ps("here"),
        away: Ps("away"),
        banned: Ps("banned")
      }
    }

    function Os(ss, Cs) {
      const ts = ss.here.find((ss => ss.name === Cs));
      if (ts) return {
        section: "here",
        player: ts
      };
      const ks = ss.banned.find((ss => ss.name === Cs));
      if (ks) return {
        section: "banned",
        bannedAt: ks.at
      };
      const os = ss.away.find((ss => ss.name === Cs));
      return os ? {
        section: "away",
        player: os
      } : {
        section: "gone"
      }
    }
    const zs = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function hs(ss) {
      const Cs = ss.can.roles.filter((Cs => "none" !== Cs || "none" !== ss.role));
      return Cs.some((Cs => Cs !== ss.role)) ? Cs : []
    }

    function ps(ss, Cs) {
      if ("banned" === ss.section) return {
        ...zs,
        unban: !0
      };
      if ("gone" === ss.section) return zs;
      const {
        player: ts
      } = ss, ks = "here" === ss.section, os = hs(ts), Es = ks && Cs && null !== ts.gamemode && ts.can.gamemode;
      return {
        gamemode: Es,
        roles: os,
        fixedRole: 0 !== os.length || "none" === ts.role && !Es ? null : ts.role,
        kick: ks && ts.can.kick,
        ban: ts.can.ban,
        unban: !1
      }
    }

    function xs(ss, Cs) {
      return ss.here.filter((ss => ss.name !== Cs && "none" === ss.role && ss.can.kick)).length
    }
  },
  39850: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => xs
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(2025),
      Os = ts(1766),
      zs = ts(1778),
      hs = ts(1679),
      ps = ts(1516);

    function xs(ss) {
      let {
        label: Cs,
        icon: ts,
        placeholder: os,
        onSubmit: xs
      } = ss;
      const Ds = (0, ks.useRef)(null),
        [qs, fs] = (0, ks.useState)(""),
        [Hs, Ts] = (0, ks.useState)("Enter"),
        [Ms, ws] = (0, ks.useState)(null);
      (0, ks.useEffect)((() => {
        if ("Success" !== Hs && "Error" !== Hs) return;
        const ss = setTimeout((() => {
          "Success" === Hs && Ds.current && (Ds.current.value = "", fs("")), Ts("Enter")
        }), "Success" === Hs ? 1e3 : 4e3);
        return () => {
          clearTimeout(ss)
        }
      }), [Hs]);
      const Xs = () => {
        const ss = qs.trim();
        "" !== ss && "Enter" === Hs && (Ts("Loading"), xs(ss).then((ss => {
          Ds.current && ("error" in ss ? null === ss.error ? Ts("Enter") : (ws(ss.error), Ts("Error")) : Ts("Success"))
        })))
      };
      return (0, ps.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ss => {
          ss.target === Ds.current && "Escape" !== ss.key && ss.stopPropagation()
        },
        children: [(0, ps.jsxs)("div", {
          className: Es()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Hs}`),
          children: ["Loading" === Hs && (0, ps.jsx)(zs.b, {}), "Success" === Hs && (0, ps.jsx)(hs.c, {
            name: "check"
          }), "Error" === Hs && Ms]
        }), (0, ps.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, ps.jsx)(Ps.c, {
            className: "PlayerSearchInput",
            domRef: Ds,
            maxLength: 32,
            placeholderText: os,
            ariaLabel: os,
            stopPropagation: !1,
            onValueChange: ss => {
              fs(ss)
            },
            onEnter: Xs
          }), (0, ps.jsxs)(Os.c, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Hs || "" === qs.trim(),
            onClick: Xs,
            children: [(0, ps.jsx)(hs.c, {
              name: ts
            }), " ", Cs]
          })]
        })]
      })
    }
  },
  39832: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => xs
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1428),
      Os = ts(1679),
      zs = ts(1516);
    const hs = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      ps = ["unlisted", "public", "whitelist", "private"];

    function xs(ss) {
      let {
        visibility: Cs,
        onPick: ts
      } = ss;
      const {
        t: os
      } = (0, Ps.F)(), xs = (0, ks.useRef)([]);
      return (0, zs.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": os("worldSocial:whoCanJoin"),
        children: ps.map(((ss, ks) => {
          const Ps = ss === Cs;
          return (0, zs.jsxs)("button", {
            ref: ss => {
              xs.current[ks] = ss
            },
            type: "button",
            className: Es()("WorldSocialTile", {
              WorldSocialTileSelected: Ps
            }),
            "aria-pressed": Ps,
            tabIndex: Ps ? 0 : -1,
            onKeyDown: ss => {
              ((ss, Cs) => {
                const ts = "ArrowRight" === ss.key || "ArrowDown" === ss.key ? 1 : "ArrowLeft" === ss.key || "ArrowUp" === ss.key ? -1 : 0;
                var ks;
                0 !== ts && (ss.preventDefault(), null === (ks = xs.current[(Cs + ts + ps.length) % ps.length]) || void 0 === ks || ks.focus())
              })(ss, ks)
            },
            onClick: () => {
              ts(ss)
            },
            children: [(0, zs.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, zs.jsx)(Os.c, {
                name: hs[ss]
              })
            }), (0, zs.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, zs.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: os(`worldSocial:${ss}`)
              }), (0, zs.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: os(`worldSocial:${ss}Description`)
              })]
            })]
          }, ss)
        }))
      })
    }
  },
  39843: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os
    });
    var ks = ts(1428),
      os = ts(4219),
      Es = ts(5747),
      Ps = ts(1516);

    function Os(ss) {
      let {
        kD: Cs,
        children: ts,
        ...Os
      } = ss;
      const {
        t: zs
      } = (0, ks.F)();
      return (0, Ps.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Cs.onChange(!Cs.on)
        },
        children: (0, Ps.jsx)(os.d, {
          ...Os,
          opensProfileCard: !1,
          children: (0, Ps.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ss => {
              ss.stopPropagation()
            },
            children: [ts, (0, Ps.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Ps.jsx)(Es.d, {
                checked: Cs.on,
                disabled: !1,
                ariaLabel: zs("worldSocial:letJoin", {
                  playerName: Os.playerSocialPreview.name
                }),
                onChange: ss => {
                  Cs.onChange(ss.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  39825: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Hs
    });
    var ks = ts(49),
      os = ts(1428),
      Es = ts(2249),
      Ps = ts(91),
      Os = ts(12),
      zs = ts(1803),
      hs = ts(4248),
      ps = ts(5666),
      xs = ts(36378),
      Ds = ts(1766),
      qs = ts(1679),
      fs = ts(1516);

    function Hs(ss) {
      let {
        worldCode: Cs,
        message: ts,
        discordInvite: Hs
      } = ss;
      const {
        t: Ts
      } = (0, os.F)(), {
        isTouchScreen: Ms
      } = (0, Os.j)(["isTouchScreen"]), ws = Ps.featureFlags.canUseInviteLinks, Xs = (0, xs.i)(ws && null === ts), [As, Ss] = (0, hs.g)(), us = (0, ks.useRef)(null);
      if (null !== ts) return (0, fs.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, fs.jsx)(qs.c, {
          name: "lock"
        }), (0, fs.jsx)("span", {
          children: ts
        })]
      });
      const ns = ws ? Xs : Cs,
        vs = Ms && ws && (0, hs.d)();
      return (0, fs.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!ws && (0, fs.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Ts("worldSocial:worldCode")
        }), (0, fs.jsx)("input", {
          ref: us,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== ns && void 0 !== ns ? ns : "",
          "aria-label": Ts(ws ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ss => {
            ss.currentTarget.select()
          }
        }), (0, fs.jsxs)(Ds.c, {
          className: "WorldSocialCopy",
          disabled: null === ns,
          onClick: () => {
            null !== ns && (0, hs.f)(ns, {
              useShareSheet: vs,
              onOutcome: ss => {
                if ((0, zs.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== ss || ws ? ss : "code"
                  }), "copied" === ss) Ss();
                else if ("failed" === ss) {
                  var Cs;
                  null === (Cs = us.current) || void 0 === Cs || Cs.focus(), Es.j.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, fs.jsx)(qs.c, {
            name: As ? "check" : vs ? "up-from-bracket" : "copy"
          }), " ", Ts(As ? "general:copied" : vs ? "worldSocial:share" : "general:copy")]
        }), Hs && (0, fs.jsxs)(Ds.c, {
          className: "WorldSocialCopy",
          onClick: ps.openDiscordInvite,
          children: [(0, fs.jsx)(qs.c, {
            name: "user-plus"
          }), " ", Ts("general:invite")]
        })]
      })
    }
  },
  39836: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => qs,
      c: () => Ds,
      e: () => xs
    });
    var ks = ts(685),
      os = ts(1428),
      Es = ts(1978),
      Ps = ts(4219),
      Os = ts(4168),
      zs = ts(1766),
      hs = ts(39843),
      ps = ts(1516);

    function xs(ss, Cs) {
      var ts;
      return {
        isError: !1,
        name: ss,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Cs && void 0 !== Cs ? Cs : {},
        nameColour: null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.nameColour) && void 0 !== ts ? ts : ks.b,
        location: {
          status: "offline"
        }
      }
    }

    function Ds(ss) {
      let {
        player: Cs,
        isFriend: ts = !1,
        status: ks,
        showLocation: zs = void 0 === ks,
        kD: xs,
        onSendFriendRequest: Ds,
        actions: qs,
        zIndex: fs
      } = ss;
      const {
        t: Hs
      } = (0, os.F)();
      let Ts = ks;
      null !== xs && void 0 !== xs && xs.on && (Ts = (0, ps.jsxs)(ps.Fragment, {
        children: [null !== ks && void 0 !== ks ? ks : (0, ps.jsx)(Os.c, {
          socialPreview: Cs
        }), (0, ps.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Hs("worldSocial:canJoin")]
        })]
      }));
      const Ms = {
        playerSocialPreview: Cs,
        isFriend: ts,
        hideFriendBadge: !0,
        onFriendRemoved: ts ? ss => {
          Es.b.removeFriendFromState(ss)
        } : void 0,
        status: Ts,
        showLocation: zs,
        onSendFriendRequest: Ds,
        zIndex: fs
      };
      return xs ? (0, ps.jsx)(hs.b, {
        ...Ms,
        kD: xs,
        children: qs
      }) : (0, ps.jsx)(Ps.d, {
        ...Ms,
        opensProfileCard: !1,
        children: qs || void 0
      })
    }

    function qs(ss) {
      let {
        row: Cs,
        kD: ts,
        canInvite: ks,
        invited: Es,
        onInvite: Ps,
        zIndex: Os
      } = ss;
      const {
        t: hs
      } = (0, os.F)(), xs = "online" === Cs.place ? zs.c : zs.d;
      return (0, ps.jsx)(Ds, {
        player: Cs.friend,
        isFriend: !0,
        status: "here" === Cs.place ? hs("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        kD: ts,
        zIndex: Os,
        actions: ks && (0, ps.jsx)(xs, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Es,
          onClick: Ps,
          ariaLabel: `${hs("worldSocial:invite")} ${Cs.friend.name}`,
          children: hs(Es ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  39813: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => zs,
      e: () => Ps,
      f: () => hs
    });
    var ks = ts(49),
      os = ts(6027),
      Es = ts(2249);

    function Ps(ss) {
      const Cs = {
        lobbyName: ss,
        answer: null,
        response: os.d.getSocialSettings(ss)
      };
      return Cs.response.then((ss => {
        Cs.answer = ss
      })), Cs
    }
    const Os = new Map;

    function zs(ss) {
      Os.set(ss.lobbyName, ss)
    }

    function hs(ss) {
      const [Cs] = (0, ks.useState)((() => function(ss) {
        var Cs;
        const ts = null !== (Cs = Os.get(ss)) && void 0 !== Cs ? Cs : null;
        return null !== ts && void 0 !== ts && ts.answer && "error" in ts.answer ? null : ts
      }(ss))), [ts, Ps] = (0, ks.useState)((() => null !== Cs && void 0 !== Cs && Cs.answer && "settings" in Cs.answer ? Cs.answer.settings : null)), [zs, hs] = (0, ks.useState)(!0), [ps, xs] = (0, ks.useState)(null !== ts), Ds = (0, ks.useRef)(ts);
      Ds.current = ts;
      const qs = (0, ks.useRef)(0),
        fs = (0, ks.useRef)(0),
        Hs = (0, ks.useRef)(!1),
        Ts = (0, ks.useRef)(!0),
        Ms = (0, ks.useCallback)((async Cs => {
          const ts = ++qs.current,
            ks = await (null !== Cs && void 0 !== Cs ? Cs : os.d.getSocialSettings(ss));
          Ts.current && ts === qs.current && (xs(!0), hs(!1), "error" in ks || Ps(ks.settings))
        }), [ss]),
        ws = (0, ks.useCallback)((() => {
          hs(!0), Ms()
        }), [Ms]),
        Xs = (0, ks.useCallback)((() => {
          fs.current > 0 ? Hs.current = !0 : Ms()
        }), [Ms]);
      (0, ks.useEffect)((() => (Ts.current = !0, Os.delete(ss), hs(!0), Ms(null === Cs || void 0 === Cs ? void 0 : Cs.response), () => {
        Ts.current = !1
      })), [Ms, ss, Cs]);
      const As = ss => {
        qs.current++, hs(!1), Ds.current = ss, Ps(ss)
      };
      return {
        settings: ts,
        loading: zs,
        answered: ps,
        retry: ws,
        refresh: Xs,
        change: async function(Cs, ts) {
          let {
            quiet: ks = !1,
            onAnswer: Ps
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Os = Ds.current;
          if (null === Os) return !1;
          As(ts(Os)), fs.current > 0 && (Hs.current = !0), fs.current++;
          const zs = await os.d.setSocialSettings(ss, Cs);
          fs.current--;
          const hs = !("error" in zs);
          if (!Ts.current) return hs;
          if (null === Ps || void 0 === Ps || Ps(zs), ks);
          else if ("error" in zs) Es.j.showMessage({
            translationKey: zs.error
          });
          else
            for (const ss of zs.notFound) Es.j.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ss
              }
            });
          if (fs.current > 0) return hs;
          const ps = Hs.current;
          return Hs.current = !1, !ps && "settings" in zs ? As(zs.settings) : (ps || As(Os), Ms()), hs
        }
      }
    }
  },
  39859: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      g: () => Es
    });
    var ks = ts(692);
    const os = new Map;

    function Es(ss, Cs) {
      var ts;
      const ks = null !== (ts = os.get(ss)) && void 0 !== ts ? ts : new Map;
      ks.set(Cs, Date.now()), os.set(ss, ks)
    }

    function Ps(ss) {
      const Cs = os.get(ss);
      if (!Cs) return [];
      const ts = Date.now();
      for (const [os, Es] of Cs) ts - Es >= ks.r && Cs.delete(os);
      return [...Cs.keys()]
    }
  },
  39819: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      const ts = Cs.toLowerCase();
      for (const ks of ss)
        if (ks.toLowerCase() === ts) return !0;
      return !1
    }

    function os(ss, Cs, ts) {
      const os = [],
        Es = [],
        Ps = [];
      for (const Os of ss) !Os.isError && Os.name && ("inGame" === Os.location.status && Os.location.inLobbyName === Cs || ks(ts, Os.name) ? Es.push({
        friend: Os,
        place: "here"
      }) : "offline" === Os.location.status ? Ps.push({
        friend: Os,
        place: "offline"
      }) : os.push({
        friend: Os,
        place: "online"
      }));
      return [...os, ...Es, ...Ps]
    }

    function Es(ss, Cs, ts) {
      const os = [],
        Es = ss.flatMap((ss => "here" === ss.place ? [ss.friend.name] : []));
      for (const Ps of [...Es, ...Cs]) ks(os, Ps) || ks(ts, Ps) || os.push(Ps);
      return os
    }

    function Ps(ss, Cs) {
      return null === ss || void 0 === ss || !ss.canManage || ks(ss.whitelist, Cs) ? "none" : "whitelist" === ss.visibility ? "required" : "quiet"
    }

    function Os(ss) {
      if (null === ss) return !0;
      const {
        visibility: Cs
      } = ss;
      return "public" === Cs || "unlisted" === Cs || "whitelist" === Cs && ss.canManage
    }

    function zs(ss, Cs, ts) {
      if (ts) {
        const ts = Cs.filter((Cs => !ks(ss.whitelist, Cs)));
        return {
          ...ss,
          whitelist: [...ss.whitelist, ...ts]
        }
      }
      return {
        ...ss,
        whitelist: ss.whitelist.filter((ss => !ks(Cs, ss)))
      }
    }

    function hs(ss, Cs) {
      const ts = [];
      for (let ks = 0; ks < ss.length; ks += Cs) ts.push(ss.slice(ks, ks + Cs));
      return ts
    }
    ts.d(Cs, {
      c: () => Os,
      f: () => Es,
      j: () => os,
      k: () => ks,
      l: () => hs,
      m: () => Ps,
      q: () => zs
    })
  },
  40098: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    var ks = ts(49),
      os = ts(3846);

    function Es() {
      const ss = (0, os.i)("lobbyLeaderboardInfo");
      return (0, ks.useMemo)((() => function(ss) {
        if (null === ss) return null;
        const Cs = Object.entries(ss),
          ts = Cs.filter((ss => {
            let [, Cs] = ss;
            return void 0 !== Cs
          }));
        if (ts.length === Cs.length) return ss;
        const ks = Object.fromEntries(ts),
          os = Object.keys(ss).filter((ss => !Object.hasOwn(ks, ss)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${os.join(", ")}`), ks
      }(ss)), [ss])
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);