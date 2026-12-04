export const id = 283;
export const ids = [283];
export const modules = {
  44550: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      LobbyManageView: () => ZM
    });
    var Ps = qs(60),
      as = qs(1814),
      Ys = qs(39980),
      bs = qs(3834),
      gs = qs(3837),
      vs = qs(3819),
      Fs = qs(39534);

    function zs() {
      const [ss, Ms] = (0, Ps.useState)(new Map);
      return {
        get: Ms => ss.get(Ms),
        hold: (0, Ps.useCallback)(((ss, qs, Ps) => {
          Ms((Ms => new Map(Ms).set(ss, qs))), Ps.then((() => {
            Ms((Ms => {
              const qs = new Map(Ms);
              return qs.delete(ss), qs
            }))
          }))
        }), [])
      }
    }
    var Xs = qs(1345),
      ds = qs.n(Xs),
      os = qs(1467),
      Bs = qs(1713),
      Os = qs(1796),
      is = qs(4171),
      Ds = qs(4808),
      ts = qs(5257);
    var Gs = qs(2431),
      Zs = qs(1785),
      Us = qs(39537),
      Qs = qs(4157),
      Ws = qs(4261),
      Es = qs(39717),
      cs = qs(4947),
      Ss = qs(450);

    function ps(ss, Ms, qs) {
      return Ms.map((Ms => {
        if ("string" === typeof Ms) return Ms;
        const Ps = "str" in Ms ? Ms.str : Ms;
        return "string" === typeof Ps ? Ps : "entityName" in Ps ? Ps.entityName : "translationKey" in Ps ? ss(Ps.translationKey, (0, os.t)(Ps.params, qs)) : ""
      })).join("")
    }

    function Hs(ss, Ms, qs, Ps, as) {
      return as - Ps < 6e4 ? ss(`${qs}JustNow`) : ss(qs, {
        time: (0, Ss.jb)((0, os.p)(Ms, qs), Ps, as)
      })
    }
    var Ks = qs(2334),
      ns = qs(2052),
      Is = qs(1552);

    function ks(ss) {
      let {
        status: Ms
      } = ss;
      return (0, Is.jsx)("span", {
        className: ds()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Ms.ok
        }),
        children: (0, Is.jsx)(Ks.c, {
          text: Ms.text
        })
      })
    }

    function xs(ss) {
      let {
        names: Ms,
        cap: qs,
        filterFrom: as,
        moreLabel: Ys,
        reveal: bs = null,
        renderRow: gs
      } = ss;
      const {
        t: vs
      } = (0, os.H)(), [Fs, zs] = (0, Ps.useState)(!1), [Xs, ds] = (0, Ps.useState)(""), Os = Fs || null !== bs && Ms.indexOf(bs) >= qs, Ds = (Os || Ms.length <= qs) && null !== as && Ms.length > as, ts = Xs.trim().toLowerCase();
      let Gs = Os ? Ms : Ms.slice(0, qs);
      return Ds && "" !== ts && (Gs = Gs.filter((ss => ss.toLowerCase().includes(ts)))), (0, Is.jsxs)(Is.Fragment, {
        children: [Ds && (0, Is.jsx)(ns.e, {
          className: "LobbyManageFilter",
          placeholderText: vs("lobbyManage:findName"),
          ariaLabel: vs("lobbyManage:findName"),
          onValueChange: ss => {
            ds(ss)
          }
        }), Gs.length > 0 && (0, Is.jsx)("div", {
          className: "PlayerRows",
          children: Gs.map(((ss, Ms) => gs(ss, Gs.length - Ms)))
        }), !Os && Ms.length > qs && (0, Is.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Is.jsx)(is.e, {
            label: (0, Is.jsxs)(Is.Fragment, {
              children: [Ys, " ", (0, Is.jsx)(Bs.c, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              zs(!0)
            }
          })
        })]
      })
    }

    function Ls(ss) {
      let {
        value: Ms,
        placeholder: qs,
        ariaLabel: as,
        maxLength: Ys,
        wide: bs = !1,
        onSave: gs
      } = ss;
      const vs = (0, Ps.useRef)(null),
        [Fs, zs] = (0, Ps.useState)(0),
        Xs = (0, Ps.useRef)(!0),
        os = (0, Ps.useRef)(null),
        Bs = (0, Ps.useRef)({
          value: Ms,
          onSave: gs
        });
      Bs.current = {
        value: Ms,
        onSave: gs
      };
      const Os = () => {
        const ss = os.current;
        os.current = null, null !== ss && ss !== Bs.current.value && Bs.current.onSave(ss).then((() => {
          Xs.current && zs((ss => ss + 1))
        }))
      };
      return (0, Ps.useEffect)((() => {
        null === os.current && vs.current && (vs.current.value = Ms)
      }), [Ms, Fs]), (0, Ps.useEffect)((() => () => {
        Xs.current = !1, Os()
      }), []), (0, Is.jsx)("div", {
        className: ds()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: bs
        }),
        onBlur: Os,
        children: (0, Is.jsx)(ns.e, {
          domRef: vs,
          defaultValue: Ms,
          placeholderText: qs,
          ariaLabel: as,
          maxLength: Ys,
          onValueChange: ss => {
            os.current = ss
          },
          onEnter: Os
        })
      })
    }
    const Ts = ["mod", "coOwner"],
      ls = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function As(ss) {
      var Ms, qs, Ys;
      let {
        name: bs,
        place: gs,
        openedIn: vs,
        isYou: Fs,
        manage: Xs,
        hiddenNames: ds,
        zIndex: Os
      } = ss;
      const {
        t: is,
        selectedLanguage: Ds
      } = (0, os.H)(), [ts, Gs] = (0, Ps.useState)(null), {
        state: Ss
      } = Xs, Ks = `player:${bs}`, ns = (0, Us.h)(gs, null !== Ss.gamemodes), xs = Xs.statusOf(Ks), Ls = Xs.isPending(Ks), As = zs(), fs = Date.now(), Rs = ss => {
        var Ms, qs;
        return null !== (Ms = null === (qs = (ss => Ss.roles.find((Ms => Ms.role === ss)))(ss)) || void 0 === qs ? void 0 : qs.label) && void 0 !== Ms ? Ms : ss
      }, ys = ss => {
        const Ms = ls[ss];
        return void 0 === Ms ? void 0 : is(Ms)
      }, Cs = "here" === gs.section || "away" === gs.section ? gs.player : null, es = null !== (Ms = As.get("role")) && void 0 !== Ms ? Ms : null === Cs || void 0 === Cs ? void 0 : Cs.role, hs = "here" === gs.section ? gs.player.id : null, {
        playerSocialPreview: Ns,
        isFriend: us
      } = null === hs ? {
        playerSocialPreview: (0, Es.e)(bs, null),
        isFriend: !1
      } : (0, Ws.h)(hs, bs), Vs = function() {
        Xs.send(...arguments)
      }, ws = (ss, Ms) => {
        As.hold("role", ss, Xs.send({
          type: "setRole",
          name: bs,
          role: ss
        }, Ks, Ms))
      };
      let rs = null;
      if ("ban" === (null === ts || void 0 === ts ? void 0 : ts.kind)) rs = is("lobbyManageEntry:banConfirm", {
        playerName: bs
      });
      else if ("role" === (null === ts || void 0 === ts ? void 0 : ts.kind)) {
        var ms;
        rs = `${is("lobbyManage:roleConfirm",{playerName:bs,role:Rs(ts.role)})} ${null!==(ms=ys(ts.role))&&void 0!==ms?ms:""}`
      } else if (xs) rs = (0, Is.jsx)(ks, {
        status: xs
      });
      else if (Fs) rs = is("lobbyManage:you");
      else if ("here" === gs.section) "none" === gs.player.role && fs - gs.player.at < 6e5 && (rs = Hs(is, Ds.code, "lobbyManage:joinedAgo", gs.player.at, fs));
      else if ("away" === gs.section) {
        if (gs.player.at > 0) {
          const ss = "kicked" === gs.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          rs = Hs(is, Ds.code, ss, gs.player.at, fs)
        }
      } else "banned" === gs.section ? null !== gs.bannedAt && (rs = Hs(is, Ds.code, "lobbyManage:bannedAgo", gs.bannedAt, fs)) : "banned" === vs && (rs = is("lobbyManageEntry:unbanned"));
      return (0, Is.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": bs,
        children: (0, Is.jsxs)(Qs.e, {
          playerSocialPreview: Ns,
          isFriend: us,
          status: rs,
          opensProfileCard: !Fs && (0, Ws.i)(!0, bs, ds),
          zIndex: Os,
          children: [null !== ts && (0, Is.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === ts.kind && (0, Is.jsxs)(Zs.J, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Gs(null), Vs({
                  type: "ban",
                  name: bs
                }, Ks)
              },
              children: [(0, Is.jsx)(Bs.c, {
                name: "gavel"
              }), (0, Is.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: is("lobbyManageEntry:ban")
              })]
            }), "role" === ts.kind && (0, Is.jsx)(Zs.c, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: ts.role
              },
              onClick: () => {
                Gs(null), ws(ts.role)
              },
              children: is("lobbyManage:makeRole", {
                role: Rs(ts.role)
              })
            }), (0, Is.jsx)(Zs.d, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Gs(null)
              },
              children: is("general:cancel")
            })]
          }), null === ts && (0, Is.jsxs)(Is.Fragment, {
            children: [(0, Is.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [ns.gamemode && null !== Cs && (0, Is.jsx)(cs.d, {
                options: (null !== (qs = Ss.gamemodes) && void 0 !== qs ? qs : []).map((ss => ({
                  value: ss.value,
                  label: ps(is, ss.label, ds)
                }))),
                value: null !== (Ys = As.get("gamemode")) && void 0 !== Ys ? Ys : Cs.gamemode,
                disabled: Ls,
                revealOnOpen: !0,
                onChange: ss => {
                  (0, as.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ss.value
                  }), As.hold("gamemode", ss.value, Xs.send({
                    type: "setGamemode",
                    name: bs,
                    gamemode: ss.value
                  }, Ks))
                }
              }), ns.roles.length > 0 && null !== Cs && (0, Is.jsx)(cs.d, {
                options: [...Ss.roles].reverse().filter((ss => ns.roles.includes(ss.role))).map((ss => ({
                  value: ss.role,
                  label: ss.label
                }))),
                value: "none" === es ? void 0 : es,
                placeholder: is("lobbyManageEntry:giveRole"),
                disabled: Ls,
                revealOnOpen: !0,
                onChange: ss => {
                  var Ms;
                  (Ms = ss.value) !== (null === Cs || void 0 === Cs ? void 0 : Cs.role) && (Ts.includes(Ms) ? Gs({
                    kind: "role",
                    role: Ms
                  }) : ((0, as.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Ms
                  }), ws(Ms, ys(Ms))))
                }
              }), null !== ns.fixedRole && (0, Is.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Rs(ns.fixedRole)
              })]
            }), (0, Is.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [ns.kick && (0, Is.jsxs)(Zs.d, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${is("lobbyManageEntry:kick")} ${bs}`,
                disabled: Ls,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Vs({
                    type: "kick",
                    name: bs
                  }, Ks)
                },
                children: [(0, Is.jsx)(Bs.c, {
                  name: "person-falling-burst"
                }), (0, Is.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: is("lobbyManageEntry:kick")
                })]
              }), ns.ban && (0, Is.jsxs)(Zs.L, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${is("lobbyManageEntry:ban")} ${bs}`,
                disabled: Ls,
                padDestructive: !0,
                onClick: () => {
                  Gs({
                    kind: "ban"
                  })
                },
                children: [(0, Is.jsx)(Bs.c, {
                  name: "gavel"
                }), (0, Is.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: is("lobbyManageEntry:ban")
                })]
              }), ns.unban && (0, Is.jsxs)(Zs.d, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${is("lobbyManageEntry:unban")} ${bs}`,
                disabled: Ls,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Vs({
                    type: "unban",
                    name: bs
                  }, Ks)
                },
                children: [(0, Is.jsx)(Bs.c, {
                  name: "user-unlock"
                }), (0, Is.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: is("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function fs(ss) {
      var Ms, qs, as, Ys;
      let {
        manage: bs,
        focusRequest: gs,
        onFocused: vs
      } = ss;
      const {
        t: Fs
      } = (0, os.H)(), zs = (0, Gs.h)("players"), Xs = (0, Gs.h)("hiddenPlayerNames"), ds = (0, Ps.useRef)(null), {
        state: Os
      } = bs, Ds = null === zs.localId ? null : null !== (Ms = null === (qs = zs.byId[zs.localId]) || void 0 === qs ? void 0 : qs.name) && void 0 !== Ms ? Ms : null, [ts] = (0, Ps.useState)((() => (0, Us.r)(Os, Ds))), Qs = (0, Us.m)(ts, Os, Ds), [Ws, Es] = (0, Ps.useState)(!1), cs = (0, Us.d)(Os, Ds), Ss = bs.statusOf("kickAll");
      (0, Ps.useEffect)((() => {
        var ss, Ms;
        if (null === gs) return;
        const qs = null === (ss = ds.current) || void 0 === ss ? void 0 : ss.querySelector(`[data-lobby-manage-row="${CSS.escape(gs.name)}"]`);
        null === qs || void 0 === qs || qs.scrollIntoView({
          block: "center"
        }), null === qs || void 0 === qs || null === (Ms = qs.querySelector(".ProfilePreview")) || void 0 === Ms || Ms.focus({
          preventScroll: !0
        }), vs(gs.seq)
      }), [null === gs || void 0 === gs ? void 0 : gs.seq]);
      const ps = ss => (Ms, qs) => (0, Is.jsx)(As, {
        name: Ms,
        place: (0, Us.c)(Os, Ms),
        openedIn: ss,
        isYou: Ms === Ds,
        manage: bs,
        hiddenNames: Xs,
        zIndex: qs
      }, Ms);
      return (0, Is.jsxs)("div", {
        ref: ds,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Qs.here.length > 0 && (0, Is.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Is.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Is.jsx)(is.e, {
              label: Fs("lobbyManage:here"),
              meta: Os.here.length
            }), cs >= Us.p && !Ws && (0, Is.jsxs)(Zs.L, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: bs.isPending("kickAll"),
              onClick: () => {
                Es(!0)
              },
              children: [(0, Is.jsx)(Bs.c, {
                name: "person-falling-burst"
              }), " ", Fs("lobbyManage:kickAll")]
            })]
          }), Ws && cs >= Us.p && (0, Is.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Is.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Fs("lobbyManage:kickAllConfirm", {
                count: cs
              })
            }), (0, Is.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Is.jsx)(Zs.J, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Es(!1), bs.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Fs("lobbyManage:kickAll")
              }), (0, Is.jsx)(Zs.d, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Es(!1)
                },
                children: Fs("general:cancel")
              })]
            })]
          }), Ss && (0, Is.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Is.jsx)(ks, {
              status: Ss
            })
          }), (0, Is.jsx)(xs, {
            names: Qs.here,
            cap: Qs.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: ps("here")
          })]
        }), Qs.away.length > 0 && (0, Is.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Is.jsx)(is.e, {
            label: Fs("lobbyManage:notHere"),
            meta: Qs.away.length
          }), (0, Is.jsx)(xs, {
            names: Qs.away,
            cap: 5,
            filterFrom: null,
            moreLabel: Fs("lobbyManage:allCount", {
              count: Qs.away.length
            }),
            reveal: null !== (as = null === gs || void 0 === gs ? void 0 : gs.name) && void 0 !== as ? as : null,
            renderRow: ps("away")
          })]
        }), Qs.banned.length > 0 && (0, Is.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Is.jsx)(is.e, {
            label: Fs("lobbyManage:banned"),
            meta: Qs.banned.length
          }), (0, Is.jsx)(xs, {
            names: Qs.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: Fs("lobbyManage:allCount", {
              count: Qs.banned.length
            }),
            reveal: null !== (Ys = null === gs || void 0 === gs ? void 0 : gs.name) && void 0 !== Ys ? Ys : null,
            renderRow: ps("banned")
          })]
        })]
      })
    }
    var Rs = qs(5949),
      ys = qs(1991),
      Cs = qs(39698),
      es = qs(39710),
      hs = qs(39708),
      Ns = qs(39703),
      us = qs(39743),
      Vs = qs(39726),
      ws = qs(39734);

    function rs(ss) {
      const Ms = new Set;
      for (const qs of ss) Ms.add(qs.toLowerCase());
      return Ms
    }

    function ms(ss) {
      var Ms, qs;
      let {
        state: as,
        lobbyName: Ys,
        listed: bs,
        isListed: gs,
        nG: vs,
        WE: Fs,
        statusOf: zs
      } = ss;
      const {
        t: Xs,
        selectedLanguage: ds
      } = (0, os.H)(), Bs = (0, ys.o)(), Os = (0, Gs.h)("players"), Ds = null === Os.localId ? null : null !== (Ms = null === (qs = Os.byId[Os.localId]) || void 0 === qs ? void 0 : qs.name) && void 0 !== Ms ? Ms : null, ts = (0, Ps.useMemo)((() => (0, Ns.g)(Bs.friends, Ys, as.here.map((ss => ss.name)))), [Bs.friends, Ys, as.here]), Zs = new Map(ts.map((ss => [ss.friend.name.toLowerCase(), ss]))), Us = function(ss) {
        let {
          refused: Ms,
          listed: qs,
          here: Ps,
          friends: as,
          excluded: Ys
        } = ss;
        const bs = rs(Ys),
          gs = ss => ss.filter((ss => {
            const Ms = ss.toLowerCase();
            return !bs.has(Ms) && (bs.add(Ms), !0)
          }));
        return {
          added: [],
          refused: gs(Ms),
          listed: gs(qs),
          suggested: gs([...Ps, ...as])
        }
      }({
        refused: as.refused.map((ss => ss.name)),
        listed: bs,
        here: as.here.map((ss => ss.name)),
        friends: ts.flatMap((ss => "here" === ss.place ? [] : [ss.friend.name])),
        excluded: [...null === Ds ? [] : [Ds], ...[...as.here, ...as.away].flatMap((ss => "none" === ss.role || (0, Ns.h)(bs, ss.name) ? [] : [ss.name]))]
      }), [Qs] = (0, Ps.useState)(Us), [cs, Ss] = (0, Ps.useState)([]), ps = function(ss, Ms, qs) {
        const Ps = rs(qs),
          as = rs([...qs, ...ss.refused, ...ss.listed, ...ss.suggested]),
          Ys = qs => [...ss[qs].filter((ss => !Ps.has(ss.toLowerCase()))), ...Ms[qs].filter((ss => {
            const Ms = ss.toLowerCase();
            return !as.has(Ms) && (as.add(Ms), !0)
          }))];
        return {
          added: [...qs],
          refused: Ys("refused"),
          listed: Ys("listed"),
          suggested: Ys("suggested")
        }
      }(Qs, Us, cs), Ks = (ss, Ms) => {
        var qs, Ps;
        const Ys = ss.toLowerCase(),
          bs = Zs.get(Ys),
          Fs = as.here.find((ss => ss.name.toLowerCase() === Ys)),
          os = as.refused.find((ss => ss.name.toLowerCase() === Ys)),
          Bs = null !== (qs = null === zs || void 0 === zs ? void 0 : zs(ss)) && void 0 !== qs ? qs : null;
        let Os = null;
        Bs ? Os = (0, Is.jsx)(ks, {
          status: Bs
        }) : os ? Os = Hs(Xs, ds.code, "lobbyManage:triedToJoinAgo", os.at, Date.now()) : bs && Fs ? Os = Xs("lobbyManage:friendHere") : bs ? Os = "online" === bs.place ? Xs("lobbyManage:friendOnline") : Xs("lobbyManage:friend") : Fs && (Os = Xs("lobbyManage:hereStatus"));
        let is = null !== (Ps = null === bs || void 0 === bs ? void 0 : bs.friend) && void 0 !== Ps ? Ps : (0, Es.e)(ss, null);
        return !bs && null !== Fs && void 0 !== Fs && Fs.id && (is = (0, Ws.h)(Fs.id, Fs.name).playerSocialPreview), (0, Is.jsx)(Vs.d, {
          playerSocialPreview: is,
          isFriend: void 0 !== bs,
          hideFriendBadge: !0,
          status: Os,
          zIndex: Ms,
          iX: {
            on: gs(ss),
            onChange: Ms => {
              vs(ss, Ms)
            }
          }
        }, Ys)
      }, ns = [...ps.added, ...ps.refused];
      return (0, Is.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, Is.jsx)(is.e, {
          label: Xs("worldSocial:whitelist"),
          meta: bs.length
        }), (0, Is.jsx)(ws.c, {
          label: Xs("lobbyManage:add"),
          icon: "user-check",
          placeholder: Xs("socialBar:enterPlayerName"),
          onSubmit: async ss => {
            const Ms = await Fs(ss);
            return Ms.ok && Ss((Ms => [ss, ...Ms])), Ms
          }
        }), ns.length > 0 && (0, Is.jsx)("div", {
          className: "PlayerRows",
          children: ns.map(((ss, Ms) => Ks(ss, ns.length - Ms)))
        }), (0, Is.jsx)(xs, {
          names: ps.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Xs("lobbyManage:allOnWhitelist", {
            count: ps.listed.length
          }),
          renderRow: Ks
        }), (0, Is.jsx)(xs, {
          names: ps.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Xs("lobbyManage:allCount", {
            count: ps.suggested.length
          }),
          renderRow: Ks
        })]
      })
    }

    function sM(ss) {
      let {
        manage: Ms,
        listing: qs
      } = ss;
      const {
        t: Ps
      } = (0, os.H)(), Ys = (ss, qs) => ((0, as.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ss
      }), Ms.send({
        type: "setListing",
        field: ss,
        value: qs
      }, `listing:${ss}`)), bs = ss => {
        const qs = Ms.statusOf(`listing:${ss}`);
        return qs && !qs.ok && (0, Is.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Is.jsx)(ks, {
            status: qs
          })
        })
      };
      return (0, Is.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Is.jsx)(is.e, {
          label: Ps("lobbyManage:inWorldsList")
        }), (0, Is.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Is.jsx)("div", {
            className: "SliderText",
            children: Ps("lobbyManage:description")
          }), (0, Is.jsx)(Ls, {
            value: qs.description,
            ariaLabel: Ps("lobbyManage:description"),
            wide: !0,
            onSave: ss => Ys("description", ss)
          })]
        }), bs("description"), (0, Is.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Is.jsx)("div", {
            className: "SliderText",
            children: Ps("lobbyManage:emojis")
          }), (0, Is.jsx)(Ls, {
            value: qs.emojis,
            ariaLabel: Ps("lobbyManage:emojis"),
            onSave: ss => Ys("emojis", ss)
          })]
        }), bs("emojis"), (0, Is.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Is.jsx)("div", {
            className: "SliderText",
            children: Ps("lobbyManage:colour")
          }), (0, Is.jsx)(MM, {
            value: qs.colour,
            ariaLabel: Ps("lobbyManage:colour"),
            onSave: ss => {
              Ys("colour", ss)
            }
          })]
        }), bs("colour")]
      })
    }

    function MM(ss) {
      let {
        value: Ms,
        ariaLabel: qs,
        onSave: as
      } = ss;
      const Ys = (0, Ps.useRef)(null),
        bs = (0, Ps.useRef)({
          value: Ms,
          onSave: as
        });
      bs.current = {
        value: Ms,
        onSave: as
      };
      const gs = (0, Ps.useRef)(null),
        vs = (0, Ps.useRef)(!1),
        Fs = ss => {
          vs.current && ss.value !== bs.current.value && ss.value !== gs.current && (gs.current = ss.value, bs.current.onSave(ss.value))
        };
      return (0, Ps.useEffect)((() => {
        Ys.current && document.activeElement !== Ys.current && (Ys.current.value = Ms)
      }), [Ms]), (0, Ps.useEffect)((() => {
        const ss = Ys.current,
          Ms = () => {
            Fs(ss)
          };
        return ss.addEventListener("change", Ms), () => {
          ss.removeEventListener("change", Ms), Fs(ss)
        }
      }), []), (0, Is.jsx)("input", {
        ref: Ys,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Ms,
        "aria-label": qs,
        onInput: () => {
          vs.current = !0
        },
        onBlur: ss => {
          Fs(ss.currentTarget)
        }
      })
    }

    function qM(ss) {
      let {
        manage: Ms
      } = ss;
      const {
        lobbyName: qs,
        shownLobbyName: Ps
      } = (0, Gs.h)("connectedGame");
      return Ms.state.you.canSetVisibility && null !== qs ? (0, Is.jsx)(aM, {
        manage: Ms,
        lobbyName: qs,
        worldCode: null !== Ps && void 0 !== Ps ? Ps : qs
      }, qs) : (0, Is.jsx)(YM, {
        manage: Ms,
        lobbyName: null !== qs && void 0 !== qs ? qs : ""
      })
    }

    function PM(ss) {
      return ss.map((ss => ss.toLowerCase())).sort().join(",")
    }

    function aM(ss) {
      var Ms;
      let {
        manage: qs,
        lobbyName: Ys,
        worldCode: bs
      } = ss;
      const {
        t: gs
      } = (0, os.H)(), {
        settings: vs,
        loading: Fs,
        change: zs,
        retry: Xs,
        refresh: ds
      } = (0, Cs.i)(Ys), Bs = (0, ys.o)(), {
        state: Ds
      } = qs, ts = (0, Ps.useRef)(vs);
      ts.current = vs;
      const Gs = PM(null !== (Ms = Ds.whitelist) && void 0 !== Ms ? Ms : []),
        Us = null !== Ds.whitelist;
      (0, Ps.useEffect)((() => {
        const ss = ts.current;
        null !== ss && (ss.visibility !== Ds.visibility || Us && PM(ss.whitelist) !== Gs) && ds()
      }), [Ds.visibility, Gs, Us, ds]);
      const Qs = async (ss, Ms) => {
        let qs = null;
        return await zs(ss, Ms, {
          quiet: !0,
          onAnswer: ss => {
            qs = ss
          }
        }), qs
      }, Ws = (ss, Ms) => {
        null !== Ms && "error" in Ms && qs.showStatus(ss, {
          ok: !1,
          text: [gs(Ms.error)]
        })
      }, Es = async ss => {
        if (null === vs || ss === vs.visibility) return;
        (0, as.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ss
        });
        const Ms = "whitelist" === ss ? (0, Ns.f)((0, Ns.g)(Bs.friends, Ys, Ds.here.map((ss => ss.name))), (0, us.d)(Ys), vs.whitelist) : [],
          qs = await Qs({
            setVisibility: ss
          }, (Ms => ({
            ...Ms,
            visibility: ss
          })));
        Ws("mode", qs), null === qs || "error" in qs || await (async ss => {
          for (const Ms of (0, Ns.j)(ss, Rs.y))
            if (!await zs({
                whitelistAdd: Ms
              }, (ss => (0, Ns.m)(ss, Ms, !0)))) return !1;
          return !0
        })(Ms)
      }, cs = (0, Ps.useMemo)((() => {
        var ss;
        if (null === vs) return [];
        const Ms = null !== (ss = Ds.whitelist) && void 0 !== ss ? ss : [];
        return [...Ms.filter((ss => (0, Ns.h)(vs.whitelist, ss))), ...vs.whitelist.filter((ss => !(0, Ns.h)(Ms, ss)))]
      }), [vs, Ds.whitelist]), Ss = qs.statusOf("mode");
      return (0, Is.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Is.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Is.jsx)(is.e, {
            label: gs("worldSocial:whoCanJoin")
          }), null === vs && Fs && (0, Is.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Is.jsx)(Os.c, {})
          }), null === vs && !Fs && (0, Is.jsx)(Zs.d, {
            className: "SmallTextLight",
            onClick: Xs,
            children: gs("worldSocial:loadFailed")
          }), null !== vs && (0, Is.jsx)(es.b, {
            visibility: vs.visibility,
            onPick: ss => {
              Es(ss)
            }
          }), Ss && (0, Is.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Is.jsx)(ks, {
              status: Ss
            })
          }), null !== vs && "private" !== vs.visibility && (0, Is.jsx)(hs.b, {
            worldCode: bs,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === vs || void 0 === vs ? void 0 : vs.visibility) && (0, Is.jsx)(ms, {
          state: Ds,
          lobbyName: Ys,
          listed: cs,
          isListed: ss => (0, Ns.h)(vs.whitelist, ss),
          nG: (ss, Ms) => {
            (0, as.reportAnalyticsClick)(Ms ? {
              id: "lobby_manage.whitelist_add",
              value: "iX"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Qs(Ms ? {
              whitelistAdd: [ss]
            } : {
              whitelistRemove: ss
            }, (qs => (0, Ns.m)(qs, [ss], Ms))).then((Ms => {
              Ws(`whitelist:${ss.toLowerCase()}`, Ms)
            }))
          },
          WE: async ss => {
            (0, as.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Ms = await Qs({
              whitelistAdd: [ss]
            }, (Ms => (0, Ns.m)(Ms, [ss], !0)));
            return null === Ms ? {
              ok: !1,
              error: gs("worldSocial:changeFailed")
            } : "error" in Ms ? {
              ok: !1,
              error: gs(Ms.error)
            } : (0, Ns.h)(Ms.notFound, ss) ? {
              ok: !1,
              error: gs("lobbyManage:noPlayerCalled", {
                playerName: ss
              })
            } : {
              ok: !0
            }
          },
          statusOf: ss => qs.statusOf(`whitelist:${ss.toLowerCase()}`)
        }), "public" === (null === vs || void 0 === vs ? void 0 : vs.visibility) && null !== Ds.listing && (0, Is.jsx)(sM, {
          manage: qs,
          listing: Ds.listing
        })]
      })
    }

    function YM(ss) {
      var Ms;
      let {
        manage: qs,
        lobbyName: Ps
      } = ss;
      const {
        t: Ys
      } = (0, os.H)(), {
        state: bs
      } = qs, gs = zs(), vs = null !== (Ms = bs.whitelist) && void 0 !== Ms ? Ms : [];
      return (0, Is.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Is.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Is.jsx)(is.e, {
            label: Ys("worldSocial:whoCanJoin")
          }), (0, Is.jsx)("div", {
            className: "LobbyManageModeText",
            children: Ys(`worldSocial:${bs.visibility}`)
          })]
        }), "whitelist" === bs.visibility && bs.you.canEditWhitelist && (0, Is.jsx)(ms, {
          state: bs,
          lobbyName: Ps,
          listed: vs,
          isListed: ss => {
            var Ms;
            return null !== (Ms = gs.get(ss.toLowerCase())) && void 0 !== Ms ? Ms : (0, Ns.h)(vs, ss)
          },
          nG: (ss, Ms) => {
            (0, as.reportAnalyticsClick)(Ms ? {
              id: "lobby_manage.whitelist_add",
              value: "iX"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const Ps = ss.toLowerCase();
            gs.hold(Ps, Ms, qs.send(Ms ? {
              type: "whitelistAdd",
              names: [ss]
            } : {
              type: "whitelistRemove",
              name: ss
            }, `whitelist:${Ps}`))
          },
          WE: async ss => {
            (0, as.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Ms = await qs.send({
              type: "whitelistAdd",
              names: [ss]
            }, "whitelist-field");
            return Ms.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Is.jsx)(Ks.c, {
                text: Ms.message
              })
            }
          },
          statusOf: ss => qs.statusOf(`whitelist:${ss.toLowerCase()}`)
        }), "public" === bs.visibility && null !== bs.listing && (0, Is.jsx)(sM, {
          manage: qs,
          listing: bs.listing
        })]
      })
    }
    var bM = qs(6707),
      gM = qs(1679);
    const vM = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const FM = (0, Ps.memo)((function(ss) {
      var Ms;
      let {
        rule: qs,
        value: Ps,
        status: as,
        pending: Ys,
        hiddenNames: bs,
        Fk: gs,
        onAction: vs
      } = ss;
      const {
        t: Fs
      } = (0, os.H)(), zs = ss => gs(qs, ss), Xs = (ss, Ms) => {
        vs(qs, ss, Ms)
      }, ds = ps(Fs, qs.label, bs), Bs = qs.info ? ps(Fs, qs.info, bs) : void 0, Os = qs.placeholder ? ps(Fs, qs.placeholder, bs) : void 0, is = (null !== (Ms = qs.options) && void 0 !== Ms ? Ms : []).map((ss => ({
        value: ss.value,
        label: ps(Fs, ss.label, bs)
      }))), Ds = Math.max(0, ...is.map((ss => function(ss) {
        let Ms = 0;
        for (const qs of ss) Ms += vM.test(qs) ? 2 : 1;
        return Ms
      }(ss.label)))), ts = as && (0, Is.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Is.jsx)(ks, {
          status: as
        })
      }), Gs = (0, Is.jsxs)("div", {
        className: "SliderText",
        children: [ds, void 0 !== Bs && (0, Is.jsx)(gM.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Bs
        })]
      });
      return "toggle" === qs.kind ? (0, Is.jsxs)(Is.Fragment, {
        children: [(0, Is.jsx)(bM.b, {
          label: ds,
          checked: !0 === Ps,
          circleInfoText: Bs,
          disabled: Ys,
          onClick: zs
        }), ts]
      }) : "choice" === qs.kind && is.length <= 3 ? (0, Is.jsxs)(Is.Fragment, {
        children: [(0, Is.jsx)(bM.c, {
          label: ds,
          options: is,
          value: String(Ps),
          circleInfoText: Bs,
          onChange: zs
        }), ts]
      }) : (0, Is.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Gs, "choice" === qs.kind && (0, Is.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": Ds
          },
          children: (0, Is.jsx)(cs.d, {
            options: is,
            value: String(Ps),
            disabled: Ys,
            revealOnOpen: !0,
            onChange: ss => {
              zs(ss.value)
            }
          })
        }), ("number" === qs.kind || "text" === qs.kind) && (0, Is.jsx)(Ls, {
          value: null === Ps ? "" : String(Ps),
          placeholder: Os,
          ariaLabel: ds,
          onSave: ss => {
            const Ms = ss.trim(),
              Ps = Number(Ms);
            return zs("number" === qs.kind && "" !== Ms && Number.isFinite(Ps) ? Ps : Ms)
          }
        }), "action" === qs.kind && (0, Is.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [is.length > 3 && (0, Is.jsx)(cs.d, {
            options: is,
            value: {
              value: "",
              label: null !== Os && void 0 !== Os ? Os : ds
            },
            disabled: Ys,
            revealOnOpen: !0,
            onChange: ss => {
              Xs(ss.value)
            }
          }), is.length > 0 && is.length <= 3 && is.map((ss => (0, Is.jsx)(Zs.d, {
            className: "SmallTextLight",
            disabled: Ys,
            onClick: () => {
              Xs(ss.value)
            },
            children: ss.label
          }, ss.value))), 0 === is.length && (0, Is.jsx)(Zs.d, {
            className: "SmallTextLight",
            disabled: Ys,
            onClick: () => {
              Xs()
            },
            children: null !== Os && void 0 !== Os ? Os : ds
          })]
        }), "names" === qs.kind && (0, Is.jsx)(zM, {
          names: Array.isArray(Ps) ? Ps : [],
          pending: Ys,
          onAction: Xs
        }), ts]
      })
    }));

    function zM(ss) {
      let {
        names: Ms,
        pending: qs,
        onAction: as
      } = ss;
      const {
        t: Ys
      } = (0, os.H)(), bs = (0, Ps.useRef)(null), [gs, vs] = (0, Ps.useState)(""), Fs = () => {
        const ss = gs.trim();
        "" !== ss && (as(ss, "add"), bs.current && (bs.current.value = ""), vs(""))
      };
      return (0, Is.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Ms.map((ss => (0, Is.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Is.jsx)("span", {
            className: "LobbyManageNameText",
            children: ss
          }), (0, Is.jsx)(Zs.d, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Ys("lobbyManage:removeName", {
              name: ss
            }),
            disabled: qs,
            onClick: () => {
              as(ss, "remove")
            },
            children: (0, Is.jsx)(Bs.c, {
              name: "xmark"
            })
          })]
        }, ss))), (0, Is.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Is.jsx)(ns.e, {
            domRef: bs,
            placeholderText: Ys("lobbyManage:namePlaceholder"),
            ariaLabel: Ys("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ss => {
              vs(ss)
            },
            onEnter: Fs
          }), (0, Is.jsx)(Zs.d, {
            className: "SmallTextLight",
            disabled: qs || "" === gs.trim(),
            onClick: Fs,
            children: Ys("lobbyManage:addHere")
          })]
        })]
      })
    }
    const XM = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function dM(ss, Ms) {
      return XM.map((qs => {
        let {
          group: Ps,
          title: as
        } = qs;
        const Ys = ss.filter((ss => ss.group === Ps && void 0 === ss.parent)).map((qs => {
          const Ps = !0 === Ms(qs) ? ss.filter((ss => ss.parent === qs.key)) : [];
          return {
            rule: qs,
            children: Ps
          }
        }));
        return {
          group: Ps,
          title: as,
          items: Ys
        }
      }))
    }

    function oM(ss) {
      return ss.flatMap((ss => {
        let {
          items: Ms
        } = ss;
        return Ms.flatMap((ss => {
          let {
            rule: Ms,
            children: qs
          } = ss;
          return [Ms, ...qs]
        }))
      }))
    }

    function BM(ss) {
      let {
        manage: Ms,
        rowsShown: qs
      } = ss;
      const {
        t: Ys
      } = (0, os.H)(), bs = (0, Gs.h)("hiddenPlayerNames"), {
        rules: gs
      } = Ms.state, vs = zs(), Fs = ss => {
        const Ms = vs.get(ss.key);
        return void 0 === Ms ? ss.value : Ms
      }, Xs = dM(gs, Fs), [ds] = (0, Ps.useState)((() => oM(Xs).map((ss => ss.key)))), Bs = qs === 1 / 0 ? null : new Set(ds.slice(0, qs)), Os = ss => null === Bs || Bs.has(ss.key), {
        hold: Ds
      } = vs, ts = (0, Ps.useCallback)(((ss, qs) => {
        (0, as.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ss.key
        });
        const Ps = Ms.send({
          type: "setRule",
          key: ss.key,
          value: qs
        }, `rule:${ss.key}`);
        return Ds(ss.key, qs, Ps), Ps
      }), [Ms, Ds]), Zs = (0, Ps.useCallback)(((ss, qs, Ps) => {
        (0, as.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ss.key
        }), Ms.send({
          type: "ruleAction",
          key: ss.key,
          ...void 0 === qs ? {} : {
            arg: qs
          },
          ...void 0 === Ps ? {} : {
            op: Ps
          }
        }, `rule:${ss.key}`, void 0 === Ps ? Ys("lobbyManage:setJustNow") : void 0)
      }), [Ms, Ys]), Us = ss => {
        const qs = `rule:${ss.key}`;
        return (0, Is.jsx)(FM, {
          rule: ss,
          value: Fs(ss),
          status: Ms.statusOf(qs),
          pending: Ms.isPending(qs),
          hiddenNames: bs,
          Fk: ts,
          onAction: Zs
        }, ss.key)
      };
      return (0, Is.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Xs.map((ss => {
          let {
            group: Ms,
            title: qs,
            items: as
          } = ss;
          const bs = as.filter((ss => {
            let {
              rule: Ms
            } = ss;
            return Os(Ms)
          }));
          return 0 === bs.length ? null : (0, Is.jsxs)(Ps.Fragment, {
            children: [(0, Is.jsx)(is.e, {
              label: Ys(qs)
            }), bs.map((ss => {
              let {
                rule: Ms,
                children: qs
              } = ss;
              return 0 === qs.length ? Us(Ms) : (0, Is.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Us(Ms), qs.filter(Os).map(Us)]
              }, Ms.key)
            }))]
          }, Ms)
        }))
      })
    }
    const OM = {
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
      JM = 5,
      iM = (0, Ps.memo)((function(ss) {
        let {
          page: Ms,
          manage: qs,
          leaderboard: as,
          focusRequest: Ys,
          onFocused: bs,
          ruleRowsShown: gs
        } = ss;
        return "leaderboard" === Ms ? (0, Is.jsx)(Ps.Suspense, {
          fallback: (0, Is.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Is.jsx)(Os.c, {})
          }),
          children: as
        }) : "joining" === Ms ? (0, Is.jsx)(qM, {
          manage: qs
        }) : "rules" === Ms ? (0, Is.jsx)(BM, {
          manage: qs,
          rowsShown: gs
        }) : (0, Is.jsx)(fs, {
          manage: qs,
          focusRequest: Ys,
          onFocused: bs
        })
      }));

    function DM(ss) {
      let {
        page: Ms
      } = ss;
      const {
        t: qs
      } = (0, os.H)(), Ps = OM[Ms];
      return (0, Is.jsxs)(Is.Fragment, {
        children: [(0, Is.jsx)(Bs.c, {
          name: Ps.icon
        }), " ", (0, Is.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: qs(Ps.title)
        })]
      })
    }

    function tM(ss) {
      var Ms;
      const {
        t: qs
      } = (0, os.H)(), {
        pages: Ys,
        landing: bs
      } = ss, vs = (0, Ps.useRef)(null), Fs = (0, Ps.useRef)(null), zs = (0, Ps.useRef)(null), Xs = (0, Ps.useRef)(new Map), [Bs, Os] = (0, Ps.useState)(null), Gs = (0, Ps.useRef)(Bs), Zs = (0, Ps.useRef)(0), [Us, Qs] = (0, Ps.useState)(Ys[0]), Ws = null !== Bs && void 0 !== Bs ? Bs : Ys.includes(Us) ? Us : Ys[0], [Es] = (0, Ps.useState)(null !== (Ms = null === bs || void 0 === bs ? void 0 : bs.page) && void 0 !== Ms ? Ms : null), cs = null !== Es && Ys.includes(Es) ? [Es, ...Ys.filter((ss => ss !== Es))] : Ys, [Ss] = (0, Ps.useState)((() => {
        const Ms = oM(dM(ss.manage.state.rules, (ss => ss.value)));
        return Math.max(1, Math.ceil(Ms.length / JM))
      })), ps = cs.flatMap((ss => "rules" === ss ? Array(Ss).fill(ss) : [ss])), Hs = function(ss, Ms) {
        const [qs, as] = (0, Ps.useState)(ss), Ys = qs >= Ms;
        return Ys && qs !== 1 / 0 && as(1 / 0), (0, Ps.useLayoutEffect)((() => {
          if (Ys) return;
          let ss = !0;
          return (0, ts.f)().then((() => {
            ss && as((ss => ss + 1))
          })), () => {
            ss = !1
          }
        }), [qs, Ys]), Ys ? 1 / 0 : qs
      }(1, ps.length), Ks = ps.slice(0, Hs), ns = new Set(Ks), ks = Hs < ps.length, xs = ks ? Ks.filter((ss => "rules" === ss)).length * JM : 1 / 0, Ls = (0, Ps.useRef)(ss.focusRequest);
      Ls.current = ss.focusRequest;
      const Ts = ss => {
          Gs.current = ss, Os(ss)
        },
        ls = () => {
          var ss, Ms;
          vs.current.style.scrollPaddingTop = `${null!==(ss=null===(Ms=zs.current)||void 0===Ms?void 0:Ms.offsetHeight)&&void 0!==ss?ss:0}px`
        },
        As = ss => {
          const Ms = vs.current,
            qs = Xs.current.get(ss);
          if (void 0 === qs) return;
          const Ps = document.activeElement,
            as = Ls.current,
            Ys = null === as ? null : qs.querySelector(`[data-lobby-manage-row="${CSS.escape(as.name)}"]`);
          ls(), Ps instanceof HTMLElement && null !== Ys && void 0 !== Ys && Ys.contains(Ps) ? Ps.scrollIntoView({
            block: "center"
          }) : null === qs.previousElementSibling ? Ms.scrollTop = 0 : qs.scrollIntoView({
            block: "start"
          }), Zs.current = Ms.scrollTop
        },
        fs = ss => {
          (0, as.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ss
          }), Ts(ss), As(ss)
        },
        Rs = () => {
          var ss, Ms;
          const qs = vs.current,
            Ps = qs.getBoundingClientRect().top + (null !== (ss = null === (Ms = zs.current) || void 0 === Ms ? void 0 : Ms.offsetHeight) && void 0 !== ss ? ss : 0),
            as = Ys.map((ss => {
              var Ms, qs;
              return (null !== (Ms = null === (qs = Xs.current.get(ss)) || void 0 === qs ? void 0 : qs.getBoundingClientRect().top) && void 0 !== Ms ? Ms : 1 / 0) - Ps
            })),
            bs = !ks && qs.scrollTop + qs.clientHeight >= qs.scrollHeight - 1;
          Qs(Ys[(0, gs.i)(as, bs)])
        },
        ys = () => {
          null !== Gs.current && (Ts(null), Rs())
        };
      (0, Ps.useLayoutEffect)((() => {
        null !== bs && Ys.includes(bs.page) && fs(bs.page)
      }), [null === bs || void 0 === bs ? void 0 : bs.seq]), (0, Ps.useLayoutEffect)((() => {
        null === Gs.current || Ys.includes(Gs.current) || ys()
      }));
      const {
        onFocused: Cs
      } = ss, es = (0, Ps.useCallback)((ss => {
        null !== Gs.current && As(Gs.current), Cs(ss)
      }), [Cs]);
      (0, Ps.useLayoutEffect)((() => {
        const ss = Gs.current;
        null !== ss && (!ks || Ys.indexOf(ps[Hs - 1]) < Ys.indexOf(ss)) && As(ss)
      }), [Hs]), (0, Ps.useEffect)((() => {
        const ss = new ResizeObserver((() => {
          null !== Gs.current ? As(Gs.current) : ls()
        }));
        return ss.observe(vs.current), ss.observe(Fs.current), () => {
          ss.disconnect()
        }
      }), []), (0, Ps.useLayoutEffect)((() => {
        const ss = zs.current,
          Ms = null === ss || void 0 === ss ? void 0 : ss.querySelector(".SegmentedToggleOptionSelected");
        Ms && (ss.scrollLeft = Math.min(Ms.offsetLeft, Math.max(ss.scrollLeft, Ms.offsetLeft + Ms.offsetWidth - ss.clientWidth)))
      }), [Ws]);
      return (0, Is.jsxs)("div", {
        ref: vs,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === Gs.current ? Rs() : Math.abs(vs.current.scrollTop - Zs.current) > 1 && ys()
        },
        onClick: ss => {
          var Ms;
          null !== (Ms = zs.current) && void 0 !== Ms && Ms.contains(ss.target) || ys()
        },
        onFocus: ss => {
          var Ms;
          const qs = null === Gs.current ? null : Xs.current.get(Gs.current);
          !qs || qs.contains(ss.target) || null !== (Ms = zs.current) && void 0 !== Ms && Ms.contains(ss.target) || ys()
        },
        children: [Ys.length > 1 && (0, Is.jsx)("div", {
          ref: zs,
          className: "LobbyManageChips",
          children: (0, Is.jsx)(Ds.c, {
            options: Ys.map((ss => ({
              value: ss,
              label: (0, Is.jsx)(DM, {
                page: ss
              }),
              ariaLabel: qs(OM[ss].title)
            }))),
            value: Ws,
            padTabs: "2",
            ariaLabel: qs("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: fs
          })
        }), (0, Is.jsx)("div", {
          ref: Fs,
          className: ds()("LobbyManageInner", {
            Staging: ks
          }),
          children: Ys.filter((ss => ns.has(ss))).map((Ms => {
            const qs = Ms === Bs;
            return (0, Is.jsxs)("section", {
              ref: ss => {
                ss ? Xs.current.set(Ms, ss) : Xs.current.delete(Ms)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": qs || void 0,
              children: [Ys.length > 1 && (0, Is.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": qs || void 0,
                "data-pad-unavailable": qs || void 0,
                children: (0, Is.jsx)(is.e, {
                  label: (0, Is.jsx)(DM, {
                    page: Ms
                  })
                })
              }), (0, Is.jsx)(iM, {
                page: Ms,
                manage: ss.manage,
                leaderboard: ss.leaderboard,
                focusRequest: ss.focusRequest,
                onFocused: es,
                ruleRowsShown: "rules" === Ms ? xs : 1 / 0
              })]
            }, Ms)
          }))
        })]
      })
    }

    function GM(ss) {
      return void 0 === (null === ss || void 0 === ss ? void 0 : ss.page) ? null : {
        page: ss.page,
        seq: ss.seq
      }
    }

    function ZM(ss) {
      let {
        leaderboard: Ms
      } = ss;
      const qs = function() {
          const ss = (0, vs.i)("lobbyManage"),
            [Ms, qs] = (0, Ps.useReducer)((ss => ss + 1), 0),
            [as] = (0, Ps.useState)((() => new Fs.d(qs)));
          return (0, Ps.useEffect)((() => {
            const ss = as.nextDeadline();
            if (null === ss) return;
            const Ms = setTimeout((() => {
              as.expire(Date.now()), qs()
            }), Math.max(0, ss - Date.now()));
            return () => {
              clearTimeout(Ms)
            }
          })), (0, Ps.useMemo)((() => null === ss ? null : {
            state: ss,
            send: (ss, Ms, Ps) => {
              const Ys = as.send(ss, Ms, null !== Ps && void 0 !== Ps ? Ps : null);
              return qs(), Ys
            },
            statusOf: ss => as.statusOf(ss, Date.now()),
            showStatus: (ss, Ms) => {
              as.show(ss, Ms)
            },
            isPending: ss => as.isPending(ss)
          }), [ss, Ms, as])
        }(),
        zs = (0, gs.m)((0, Ys.b)()),
        Xs = (0, bs.f)(),
        [ds, os] = (0, Ps.useState)((() => GM(Xs))),
        [Bs, Os] = (0, Ps.useState)(null);
      return (0, Ps.useEffect)((() => {
        null === Xs && (0, as.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Ps.useEffect)((() => {
        null !== Xs && (os((ss => (null === ss || void 0 === ss ? void 0 : ss.seq) === Xs.seq ? ss : GM(Xs))), void 0 !== Xs.focusName && "players" === Xs.page ? Os({
          name: Xs.focusName,
          seq: Xs.seq
        }) : (0, bs.e)(Xs.seq))
      }), [null === Xs || void 0 === Xs ? void 0 : Xs.seq]), null === qs ? null : (0, Is.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, Is.jsx)(tM, {
          pages: (0, gs.e)(qs.state, zs),
          manage: qs,
          leaderboard: Ms,
          focusRequest: Bs,
          onFocused: bs.e,
          landing: ds
        })
      })
    }
  },
  39534: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      g: () => vs
    });
    var Ps = qs(1814),
      as = qs(2402),
      Ys = qs(2375);
    const bs = 1e4;
    let gs = 0;

    function vs(ss) {
      const Ms = ++gs;
      return new Promise((qs => {
        const gs = Ms => {
            vs(), clearTimeout(Fs), !1 === (null === Ms || void 0 === Ms ? void 0 : Ms.ok) && (0, Ps.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ss.type
            }), qs(Ms)
          },
          vs = as.d.subscribe("lobbyManage", (ss => {
            const qs = function(ss, Ms) {
              var qs;
              return null !== (qs = null === ss || void 0 === ss ? void 0 : ss.results.find((ss => ss.requestId === Ms))) && void 0 !== qs ? qs : null
            }(ss, Ms);
            null !== qs && gs(qs)
          })),
          Fs = setTimeout((() => {
            gs(null)
          }), bs);
        Ys.gameBridge.send("lobbyManage", {
          ...ss,
          requestId: Ms
        })
      }))
    }
    const Fs = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class zs {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vs;
        this.onChange = ss, this.sendAction = Ms, this.pending = new Map, this.statuses = new Map
      }
      send(ss, Ms, qs) {
        var Ps;
        return this.statuses.delete(Ms), this.pending.set(Ms, (null !== (Ps = this.pending.get(Ms)) && void 0 !== Ps ? Ps : 0) + 1), this.sendAction(ss).then((ss => {
          var Ps;
          const as = null !== ss && void 0 !== ss ? ss : {
              requestId: -1,
              ok: !1,
              message: Fs
            },
            Ys = (null !== (Ps = this.pending.get(Ms)) && void 0 !== Ps ? Ps : 1) - 1;
          Ys > 0 ? this.pending.set(Ms, Ys) : this.pending.delete(Ms);
          const bs = !as.ok || as.message.length > 0 ? as.message : null === qs ? null : [qs];
          return null !== bs && this.statuses.set(Ms, {
            ok: as.ok,
            text: bs,
            until: Date.now() + 4e3
          }), this.onChange(), as
        }))
      }
      show(ss, Ms) {
        this.statuses.set(ss, {
          ...Ms,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ss) {
        for (const [Ms, qs] of this.statuses) qs.until <= ss && this.statuses.delete(Ms)
      }
      nextDeadline() {
        let ss = null;
        for (const qs of this.statuses.values()) {
          var Ms;
          ss = Math.min(null !== (Ms = ss) && void 0 !== Ms ? Ms : 1 / 0, qs.until)
        }
        return ss
      }
      statusOf(ss, Ms) {
        const qs = this.statuses.get(ss);
        return !qs || qs.until <= Ms ? null : {
          ok: qs.ok,
          text: qs.text
        }
      }
      isPending(ss) {
        return this.pending.has(ss)
      }
    }
  },
  39537: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      d: () => Xs,
      h: () => zs,
      i: () => Fs,
      m: () => bs,
      p: () => Ps,
      r: () => Ys
    });
    const Ps = 2;

    function as(ss, Ms, qs) {
      const Ps = ss.filter((ss => ss.name !== Ms)),
        as = Ps.filter((ss => "none" === ss.role)).sort(((ss, Ms) => Ms.at - ss.at)),
        Ys = Ps.filter((ss => "none" !== ss.role)).sort(((ss, Ms) => qs.indexOf(ss.role) - qs.indexOf(Ms.role) || Ms.at - ss.at));
      return [...ss.some((ss => ss.name === Ms)) && null !== Ms ? [Ms] : [], ...[...as, ...Ys].map((ss => ss.name))]
    }

    function Ys(ss, Ms) {
      const qs = ss.banned.map((ss => ss.name)),
        Ps = new Set(qs);
      return {
        here: as(ss.here, Ms, ss.roles.map((ss => ss.role))),
        away: ss.away.filter((ss => !Ps.has(ss.name))).map((ss => ss.name)),
        banned: qs
      }
    }

    function bs(ss, Ms, qs) {
      const Ps = new Set([...ss.here, ...ss.away, ...ss.banned]),
        as = Ys(Ms, qs),
        bs = Ms => {
          const qs = as[Ms].filter((ss => !Ps.has(ss)));
          for (const ss of qs) Ps.add(ss);
          return [...ss[Ms], ...qs]
        };
      return {
        here: bs("here"),
        away: bs("away"),
        banned: bs("banned")
      }
    }

    function gs(ss, Ms) {
      const qs = ss.here.find((ss => ss.name === Ms));
      if (qs) return {
        section: "here",
        player: qs
      };
      const Ps = ss.banned.find((ss => ss.name === Ms));
      if (Ps) return {
        section: "banned",
        bannedAt: Ps.at
      };
      const as = ss.away.find((ss => ss.name === Ms));
      return as ? {
        section: "away",
        player: as
      } : {
        section: "gone"
      }
    }
    const vs = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Fs(ss) {
      const Ms = ss.can.roles.filter((Ms => "none" !== Ms || "none" !== ss.role));
      return Ms.some((Ms => Ms !== ss.role)) ? Ms : []
    }

    function zs(ss, Ms) {
      if ("banned" === ss.section) return {
        ...vs,
        unban: !0
      };
      if ("gone" === ss.section) return vs;
      const {
        player: qs
      } = ss, Ps = "here" === ss.section, as = Fs(qs), Ys = Ps && Ms && null !== qs.gamemode && qs.can.gamemode;
      return {
        gamemode: Ys,
        roles: as,
        fixedRole: 0 !== as.length || "none" === qs.role && !Ys ? null : qs.role,
        kick: Ps && qs.can.kick,
        ban: qs.can.ban,
        unban: !1
      }
    }

    function Xs(ss, Ms) {
      return ss.here.filter((ss => ss.name !== Ms && "none" === ss.role && ss.can.kick)).length
    }
  },
  39734: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Xs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(2052),
      gs = qs(1785),
      vs = qs(1796),
      Fs = qs(1713),
      zs = qs(1552);

    function Xs(ss) {
      let {
        label: Ms,
        icon: qs,
        placeholder: as,
        onSubmit: Xs
      } = ss;
      const ds = (0, Ps.useRef)(null),
        [os, Bs] = (0, Ps.useState)(""),
        [Os, is] = (0, Ps.useState)("Enter"),
        [Ds, ts] = (0, Ps.useState)(null);
      (0, Ps.useEffect)((() => {
        if ("Success" !== Os && "Error" !== Os) return;
        const ss = setTimeout((() => {
          "Success" === Os && ds.current && (ds.current.value = "", Bs("")), is("Enter")
        }), "Success" === Os ? 1e3 : 4e3);
        return () => {
          clearTimeout(ss)
        }
      }), [Os]);
      const Gs = () => {
        const ss = os.trim();
        "" !== ss && "Enter" === Os && (is("Loading"), Xs(ss).then((ss => {
          ds.current && ("error" in ss ? null === ss.error ? is("Enter") : (ts(ss.error), is("Error")) : is("Success"))
        })))
      };
      return (0, zs.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ss => {
          ss.target === ds.current && "Escape" !== ss.key && ss.stopPropagation()
        },
        children: [(0, zs.jsxs)("div", {
          className: Ys()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Os}`),
          children: ["Loading" === Os && (0, zs.jsx)(vs.c, {}), "Success" === Os && (0, zs.jsx)(Fs.c, {
            name: "check"
          }), "Error" === Os && Ds]
        }), (0, zs.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, zs.jsx)(bs.e, {
            className: "PlayerSearchInput",
            domRef: ds,
            maxLength: 32,
            placeholderText: as,
            ariaLabel: as,
            stopPropagation: !1,
            onValueChange: ss => {
              Bs(ss)
            },
            onEnter: Gs
          }), (0, zs.jsxs)(gs.c, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Os || "" === os.trim(),
            onClick: Gs,
            children: [(0, zs.jsx)(Fs.c, {
              name: qs
            }), " ", Ms]
          })]
        })]
      })
    }
  },
  39710: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Xs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1467),
      gs = qs(1713),
      vs = qs(1552);
    const Fs = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      zs = ["unlisted", "public", "whitelist", "private"];

    function Xs(ss) {
      let {
        visibility: Ms,
        onPick: qs
      } = ss;
      const {
        t: as
      } = (0, bs.H)(), Xs = (0, Ps.useRef)([]);
      return (0, vs.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": as("worldSocial:whoCanJoin"),
        children: zs.map(((ss, Ps) => {
          const bs = ss === Ms;
          return (0, vs.jsxs)("button", {
            ref: ss => {
              Xs.current[Ps] = ss
            },
            type: "button",
            className: Ys()("WorldSocialTile", {
              WorldSocialTileSelected: bs
            }),
            "aria-pressed": bs,
            tabIndex: bs ? 0 : -1,
            onKeyDown: ss => {
              ((ss, Ms) => {
                const qs = "ArrowRight" === ss.key || "ArrowDown" === ss.key ? 1 : "ArrowLeft" === ss.key || "ArrowUp" === ss.key ? -1 : 0;
                var Ps;
                0 !== qs && (ss.preventDefault(), null === (Ps = Xs.current[(Ms + qs + zs.length) % zs.length]) || void 0 === Ps || Ps.focus())
              })(ss, Ps)
            },
            onClick: () => {
              qs(ss)
            },
            children: [(0, vs.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, vs.jsx)(gs.c, {
                name: Fs[ss]
              })
            }), (0, vs.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, vs.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: as(`worldSocial:${ss}`)
              }), (0, vs.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: as(`worldSocial:${ss}Description`)
              })]
            })]
          }, ss)
        }))
      })
    }
  },
  39726: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs
    });
    var Ps = qs(1467),
      as = qs(4157),
      Ys = qs(5654),
      bs = qs(1552);

    function gs(ss) {
      let {
        iX: Ms,
        children: qs,
        ...gs
      } = ss;
      const {
        t: vs
      } = (0, Ps.H)();
      return (0, bs.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Ms.onChange(!Ms.on)
        },
        children: (0, bs.jsx)(as.e, {
          ...gs,
          opensProfileCard: !1,
          children: (0, bs.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ss => {
              ss.stopPropagation()
            },
            children: [qs, (0, bs.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, bs.jsx)(Ys.e, {
                checked: Ms.on,
                disabled: !1,
                ariaLabel: vs("worldSocial:letJoin", {
                  playerName: gs.playerSocialPreview.name
                }),
                onChange: ss => {
                  Ms.onChange(ss.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  39708: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Os
    });
    var Ps = qs(60),
      as = qs(1467),
      Ys = qs(2297),
      bs = qs(90),
      gs = qs(25),
      vs = qs(1814),
      Fs = qs(4198),
      zs = qs(5587),
      Xs = qs(36313),
      ds = qs(1785),
      os = qs(1713),
      Bs = qs(1552);

    function Os(ss) {
      let {
        worldCode: Ms,
        message: qs,
        discordInvite: Os
      } = ss;
      const {
        t: is
      } = (0, as.H)(), {
        isTouchScreen: Ds
      } = (0, gs.p)(["isTouchScreen"]), ts = bs.featureFlags.canUseInviteLinks, Gs = (0, Xs.l)(ts && null === qs), [Zs, Us] = (0, Fs.h)(), Qs = (0, Ps.useRef)(null);
      if (null !== qs) return (0, Bs.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Bs.jsx)(os.c, {
          name: "lock"
        }), (0, Bs.jsx)("span", {
          children: qs
        })]
      });
      const Ws = ts ? Gs : Ms,
        Es = Ds && ts && (0, Fs.c)();
      return (0, Bs.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!ts && (0, Bs.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: is("worldSocial:worldCode")
        }), (0, Bs.jsx)("input", {
          ref: Qs,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== Ws && void 0 !== Ws ? Ws : "",
          "aria-label": is(ts ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ss => {
            ss.currentTarget.select()
          }
        }), (0, Bs.jsxs)(ds.c, {
          className: "WorldSocialCopy",
          disabled: null === Ws,
          onClick: () => {
            null !== Ws && (0, Fs.g)(Ws, {
              useShareSheet: Es,
              onOutcome: ss => {
                if ((0, vs.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== ss || ts ? ss : "code"
                  }), "copied" === ss) Us();
                else if ("failed" === ss) {
                  var Ms;
                  null === (Ms = Qs.current) || void 0 === Ms || Ms.focus(), Ys.i.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, Bs.jsx)(os.c, {
            name: Zs ? "check" : Es ? "up-from-bracket" : "copy"
          }), " ", is(Zs ? "general:copied" : Es ? "worldSocial:share" : "general:copy")]
        }), Os && (0, Bs.jsxs)(ds.c, {
          className: "WorldSocialCopy",
          onClick: zs.openDiscordInvite,
          children: [(0, Bs.jsx)(os.c, {
            name: "user-plus"
          }), " ", is("general:invite")]
        })]
      })
    }
  },
  39717: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => os,
      c: () => ds,
      e: () => Xs
    });
    var Ps = qs(747),
      as = qs(1467),
      Ys = qs(1991),
      bs = qs(4157),
      gs = qs(4109),
      vs = qs(1785),
      Fs = qs(39726),
      zs = qs(1552);

    function Xs(ss, Ms) {
      var qs;
      return {
        isError: !1,
        name: ss,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Ms && void 0 !== Ms ? Ms : {},
        nameColour: null !== (qs = null === Ms || void 0 === Ms ? void 0 : Ms.nameColour) && void 0 !== qs ? qs : Ps.c,
        location: {
          status: "offline"
        }
      }
    }

    function ds(ss) {
      let {
        player: Ms,
        isFriend: qs = !1,
        status: Ps,
        showLocation: vs = void 0 === Ps,
        iX: Xs,
        onSendFriendRequest: ds,
        actions: os,
        zIndex: Bs
      } = ss;
      const {
        t: Os
      } = (0, as.H)();
      let is = Ps;
      null !== Xs && void 0 !== Xs && Xs.on && (is = (0, zs.jsxs)(zs.Fragment, {
        children: [null !== Ps && void 0 !== Ps ? Ps : (0, zs.jsx)(gs.c, {
          socialPreview: Ms
        }), (0, zs.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Os("worldSocial:canJoin")]
        })]
      }));
      const Ds = {
        playerSocialPreview: Ms,
        isFriend: qs,
        hideFriendBadge: !0,
        onFriendRemoved: qs ? ss => {
          Ys.e.removeFriendFromState(ss)
        } : void 0,
        status: is,
        showLocation: vs,
        onSendFriendRequest: ds,
        zIndex: Bs
      };
      return Xs ? (0, zs.jsx)(Fs.d, {
        ...Ds,
        iX: Xs,
        children: os
      }) : (0, zs.jsx)(bs.e, {
        ...Ds,
        opensProfileCard: !1,
        children: os || void 0
      })
    }

    function os(ss) {
      let {
        row: Ms,
        iX: qs,
        canInvite: Ps,
        invited: Ys,
        onInvite: bs,
        zIndex: gs
      } = ss;
      const {
        t: Fs
      } = (0, as.H)(), Xs = "online" === Ms.place ? vs.c : vs.d;
      return (0, zs.jsx)(ds, {
        player: Ms.friend,
        isFriend: !0,
        status: "here" === Ms.place ? Fs("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        iX: qs,
        zIndex: gs,
        actions: Ps && (0, zs.jsx)(Xs, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Ys,
          onClick: bs,
          ariaLabel: `${Fs("worldSocial:invite")} ${Ms.friend.name}`,
          children: Fs(Ys ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  39698: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs,
      h: () => bs,
      i: () => Fs
    });
    var Ps = qs(60),
      as = qs(5916),
      Ys = qs(2297);

    function bs(ss) {
      const Ms = {
        lobbyName: ss,
        answer: null,
        response: as.b.getSocialSettings(ss)
      };
      return Ms.response.then((ss => {
        Ms.answer = ss
      })), Ms
    }
    const gs = new Map;

    function vs(ss) {
      gs.set(ss.lobbyName, ss)
    }

    function Fs(ss) {
      const [Ms] = (0, Ps.useState)((() => function(ss) {
        var Ms;
        const qs = null !== (Ms = gs.get(ss)) && void 0 !== Ms ? Ms : null;
        return null !== qs && void 0 !== qs && qs.answer && "error" in qs.answer ? null : qs
      }(ss))), [qs, bs] = (0, Ps.useState)((() => null !== Ms && void 0 !== Ms && Ms.answer && "settings" in Ms.answer ? Ms.answer.settings : null)), [vs, Fs] = (0, Ps.useState)(!0), [zs, Xs] = (0, Ps.useState)(null !== qs), ds = (0, Ps.useRef)(qs);
      ds.current = qs;
      const os = (0, Ps.useRef)(0),
        Bs = (0, Ps.useRef)(0),
        Os = (0, Ps.useRef)(!1),
        is = (0, Ps.useRef)(!0),
        Ds = (0, Ps.useCallback)((async Ms => {
          const qs = ++os.current,
            Ps = await (null !== Ms && void 0 !== Ms ? Ms : as.b.getSocialSettings(ss));
          is.current && qs === os.current && (Xs(!0), Fs(!1), "error" in Ps || bs(Ps.settings))
        }), [ss]),
        ts = (0, Ps.useCallback)((() => {
          Fs(!0), Ds()
        }), [Ds]),
        Gs = (0, Ps.useCallback)((() => {
          Bs.current > 0 ? Os.current = !0 : Ds()
        }), [Ds]);
      (0, Ps.useEffect)((() => (is.current = !0, gs.delete(ss), Fs(!0), Ds(null === Ms || void 0 === Ms ? void 0 : Ms.response), () => {
        is.current = !1
      })), [Ds, ss, Ms]);
      const Zs = ss => {
        os.current++, Fs(!1), ds.current = ss, bs(ss)
      };
      return {
        settings: qs,
        loading: vs,
        answered: zs,
        retry: ts,
        refresh: Gs,
        change: async function(Ms, qs) {
          let {
            quiet: Ps = !1,
            onAnswer: bs
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const gs = ds.current;
          if (null === gs) return !1;
          Zs(qs(gs)), Bs.current > 0 && (Os.current = !0), Bs.current++;
          const vs = await as.b.setSocialSettings(ss, Ms);
          Bs.current--;
          const Fs = !("error" in vs);
          if (!is.current) return Fs;
          if (null === bs || void 0 === bs || bs(vs), Ps);
          else if ("error" in vs) Ys.i.showMessage({
            translationKey: vs.error
          });
          else
            for (const ss of vs.notFound) Ys.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ss
              }
            });
          if (Bs.current > 0) return Fs;
          const zs = Os.current;
          return Os.current = !1, !zs && "settings" in vs ? Zs(vs.settings) : (zs || Zs(gs), Ds()), Fs
        }
      }
    }
  },
  39743: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      g: () => Ys
    });
    var Ps = qs(753);
    const as = new Map;

    function Ys(ss, Ms) {
      var qs;
      const Ps = null !== (qs = as.get(ss)) && void 0 !== qs ? qs : new Map;
      Ps.set(Ms, Date.now()), as.set(ss, Ps)
    }

    function bs(ss) {
      const Ms = as.get(ss);
      if (!Ms) return [];
      const qs = Date.now();
      for (const [as, Ys] of Ms) qs - Ys >= Ps.p && Ms.delete(as);
      return [...Ms.keys()]
    }
  },
  39703: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      const qs = Ms.toLowerCase();
      for (const Ps of ss)
        if (Ps.toLowerCase() === qs) return !0;
      return !1
    }

    function as(ss, Ms, qs) {
      const as = [],
        Ys = [],
        bs = [];
      for (const gs of ss) !gs.isError && gs.name && ("inGame" === gs.location.status && gs.location.inLobbyName === Ms || Ps(qs, gs.name) ? Ys.push({
        friend: gs,
        place: "here"
      }) : "offline" === gs.location.status ? bs.push({
        friend: gs,
        place: "offline"
      }) : as.push({
        friend: gs,
        place: "online"
      }));
      return [...as, ...Ys, ...bs]
    }

    function Ys(ss, Ms, qs) {
      const as = [],
        Ys = ss.flatMap((ss => "here" === ss.place ? [ss.friend.name] : []));
      for (const bs of [...Ys, ...Ms]) Ps(as, bs) || Ps(qs, bs) || as.push(bs);
      return as
    }

    function bs(ss, Ms) {
      return null === ss || void 0 === ss || !ss.canManage || Ps(ss.whitelist, Ms) ? "none" : "whitelist" === ss.visibility ? "required" : "quiet"
    }

    function gs(ss) {
      if (null === ss) return !0;
      const {
        visibility: Ms
      } = ss;
      return "public" === Ms || "unlisted" === Ms || "whitelist" === Ms && ss.canManage
    }

    function vs(ss, Ms, qs) {
      if (qs) {
        const qs = Ms.filter((Ms => !Ps(ss.whitelist, Ms)));
        return {
          ...ss,
          whitelist: [...ss.whitelist, ...qs]
        }
      }
      return {
        ...ss,
        whitelist: ss.whitelist.filter((ss => !Ps(Ms, ss)))
      }
    }

    function Fs(ss, Ms) {
      const qs = [];
      for (let Ps = 0; Ps < ss.length; Ps += Ms) qs.push(ss.slice(Ps, Ps + Ms));
      return qs
    }
    qs.d(Ms, {
      e: () => gs,
      f: () => Ys,
      g: () => as,
      h: () => Ps,
      j: () => Fs,
      l: () => bs,
      m: () => vs
    })
  },
  39980: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(60),
      as = qs(3819);

    function Ys() {
      const ss = (0, as.i)("lobbyLeaderboardInfo");
      return (0, Ps.useMemo)((() => function(ss) {
        if (null === ss) return null;
        const Ms = Object.entries(ss),
          qs = Ms.filter((ss => {
            let [, Ms] = ss;
            return void 0 !== Ms
          }));
        if (qs.length === Ms.length) return ss;
        const Ps = Object.fromEntries(qs),
          as = Object.keys(ss).filter((ss => !Object.hasOwn(Ps, ss)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${as.join(", ")}`), Ps
      }(ss)), [ss])
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);