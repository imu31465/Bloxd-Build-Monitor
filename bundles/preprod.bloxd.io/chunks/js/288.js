export const id = 288;
export const ids = [288];
export const modules = {
  45175: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      LobbyManageView: () => lL
    });
    var Yb = Qb(73),
      Vb = Qb(1852),
      Hb = Qb(40528),
      Sb = Qb(3838),
      rb = Qb(3846),
      fb = Qb(3813),
      mb = Qb(40020);

    function Ab() {
      const [bb, Lb] = (0, Yb.useState)(new Map);
      return {
        get: Lb => bb.get(Lb),
        hold: (0, Yb.useCallback)(((bb, Qb, Yb) => {
          Lb((Lb => new Map(Lb).set(bb, Qb))), Yb.then((() => {
            Lb((Lb => {
              const Qb = new Map(Lb);
              return Qb.delete(bb), Qb
            }))
          }))
        }), [])
      }
    }
    var Fb = Qb(1385),
      wb = Qb.n(Fb),
      Xb = Qb(1477),
      Gb = Qb(1729),
      Tb = Qb(1821),
      kb = Qb(4662),
      ib = Qb(4449),
      ab = Qb(5503);
    var lb = Qb(2476),
      Nb = Qb(1811),
      sb = Qb(40028),
      xb = Qb(4655),
      zb = Qb(4755),
      Pb = Qb(40278),
      gb = Qb(5169),
      Jb = Qb(445);

    function eb(bb, Lb, Qb) {
      return Lb.map((Lb => {
        if ("string" === typeof Lb) return Lb;
        const Yb = "str" in Lb ? Lb.str : Lb;
        return "string" === typeof Yb ? Yb : "entityName" in Yb ? Yb.entityName : "translationKey" in Yb ? bb(Yb.translationKey, (0, Xb.t)(Yb.params, Qb)) : ""
      })).join("")
    }

    function Kb(bb, Lb, Qb, Yb, Vb) {
      return Vb - Yb < 6e4 ? bb(`${Qb}JustNow`) : bb(Qb, {
        time: (0, Jb.fb)((0, Xb.p)(Lb, Qb), Yb, Vb)
      })
    }
    var pb = Qb(2367),
      Mb = Qb(2100),
      ob = Qb(1569);

    function jb(bb) {
      let {
        status: Lb
      } = bb;
      return (0, ob.jsx)("span", {
        className: wb()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Lb.ok
        }),
        children: (0, ob.jsx)(pb.d, {
          text: Lb.text
        })
      })
    }

    function Ib(bb) {
      let {
        names: Lb,
        cap: Qb,
        filterFrom: Vb,
        moreLabel: Hb,
        reveal: Sb = null,
        renderRow: rb
      } = bb;
      const {
        t: fb
      } = (0, Xb.F)(), [mb, Ab] = (0, Yb.useState)(!1), [Fb, wb] = (0, Yb.useState)(""), Tb = mb || null !== Sb && Lb.indexOf(Sb) >= Qb, ib = (Tb || Lb.length <= Qb) && null !== Vb && Lb.length > Vb, ab = Fb.trim().toLowerCase();
      let lb = Tb ? Lb : Lb.slice(0, Qb);
      return ib && "" !== ab && (lb = lb.filter((bb => bb.toLowerCase().includes(ab)))), (0, ob.jsxs)(ob.Fragment, {
        children: [ib && (0, ob.jsx)(Mb.d, {
          className: "LobbyManageFilter",
          placeholderText: fb("lobbyManage:findName"),
          ariaLabel: fb("lobbyManage:findName"),
          onValueChange: bb => {
            wb(bb)
          }
        }), lb.length > 0 && (0, ob.jsx)("div", {
          className: "PlayerRows",
          children: lb.map(((bb, Lb) => rb(bb, lb.length - Lb)))
        }), !Tb && Lb.length > Qb && (0, ob.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, ob.jsx)(kb.e, {
            label: (0, ob.jsxs)(ob.Fragment, {
              children: [Hb, " ", (0, ob.jsx)(Gb.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Ab(!0)
            }
          })
        })]
      })
    }

    function Eb(bb) {
      let {
        value: Lb,
        placeholder: Qb,
        ariaLabel: Vb,
        maxLength: Hb,
        wide: Sb = !1,
        onSave: rb
      } = bb;
      const fb = (0, Yb.useRef)(null),
        [mb, Ab] = (0, Yb.useState)(0),
        Fb = (0, Yb.useRef)(!0),
        Xb = (0, Yb.useRef)(null),
        Gb = (0, Yb.useRef)({
          value: Lb,
          onSave: rb
        });
      Gb.current = {
        value: Lb,
        onSave: rb
      };
      const Tb = () => {
        const bb = Xb.current;
        Xb.current = null, null !== bb && bb !== Gb.current.value && Gb.current.onSave(bb).then((() => {
          Fb.current && Ab((bb => bb + 1))
        }))
      };
      return (0, Yb.useEffect)((() => {
        null === Xb.current && fb.current && (fb.current.value = Lb)
      }), [Lb, mb]), (0, Yb.useEffect)((() => () => {
        Fb.current = !1, Tb()
      }), []), (0, ob.jsx)("div", {
        className: wb()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Sb
        }),
        onBlur: Tb,
        children: (0, ob.jsx)(Mb.d, {
          domRef: fb,
          defaultValue: Lb,
          placeholderText: Qb,
          ariaLabel: Vb,
          maxLength: Hb,
          onValueChange: bb => {
            Xb.current = bb
          },
          onEnter: Tb
        })
      })
    }
    const Ob = ["mod", "coOwner"],
      Bb = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function hb(bb) {
      var Lb, Qb, Hb;
      let {
        name: Sb,
        place: rb,
        openedIn: fb,
        isYou: mb,
        manage: Fb,
        hiddenNames: wb,
        zIndex: Tb
      } = bb;
      const {
        t: kb,
        selectedLanguage: ib
      } = (0, Xb.F)(), [ab, lb] = (0, Yb.useState)(null), {
        state: Jb
      } = Fb, pb = `player:${Sb}`, Mb = (0, sb.h)(rb, null !== Jb.gamemodes), Ib = Fb.statusOf(pb), Eb = Fb.isPending(pb), hb = Ab(), tb = Date.now(), Cb = bb => {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = (bb => Jb.roles.find((Lb => Lb.role === bb)))(bb)) || void 0 === Qb ? void 0 : Qb.label) && void 0 !== Lb ? Lb : bb
      }, qb = bb => {
        const Lb = Bb[bb];
        return void 0 === Lb ? void 0 : kb(Lb)
      }, ub = "here" === rb.section || "away" === rb.section ? rb.player : null, cb = null !== (Lb = hb.get("role")) && void 0 !== Lb ? Lb : null === ub || void 0 === ub ? void 0 : ub.role, yb = "here" === rb.section ? rb.player.id : null, {
        playerSocialPreview: Wb,
        isFriend: Db
      } = null === yb ? {
        playerSocialPreview: (0, Pb.j)(Sb, null),
        isFriend: !1
      } : (0, zb.i)(yb, Sb), Ub = function() {
        Fb.send(...arguments)
      }, Zb = (bb, Lb) => {
        hb.hold("role", bb, Fb.send({
          type: "setRole",
          name: Sb,
          role: bb
        }, pb, Lb))
      };
      let nb = null;
      if ("ban" === (null === ab || void 0 === ab ? void 0 : ab.kind)) nb = kb("lobbyManageEntry:banConfirm", {
        playerName: Sb
      });
      else if ("role" === (null === ab || void 0 === ab ? void 0 : ab.kind)) {
        var vb;
        nb = `${kb("lobbyManage:roleConfirm",{playerName:Sb,role:Cb(ab.role)})} ${null!==(vb=qb(ab.role))&&void 0!==vb?vb:""}`
      } else if (Ib) nb = (0, ob.jsx)(jb, {
        status: Ib
      });
      else if (mb) nb = kb("lobbyManage:you");
      else if ("here" === rb.section) "none" === rb.player.role && tb - rb.player.at < 6e5 && (nb = Kb(kb, ib.code, "lobbyManage:joinedAgo", rb.player.at, tb));
      else if ("away" === rb.section) {
        if (rb.player.at > 0) {
          const bb = "kicked" === rb.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          nb = Kb(kb, ib.code, bb, rb.player.at, tb)
        }
      } else "banned" === rb.section ? null !== rb.bannedAt && (nb = Kb(kb, ib.code, "lobbyManage:bannedAgo", rb.bannedAt, tb)) : "banned" === fb && (nb = kb("lobbyManageEntry:unbanned"));
      return (0, ob.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Sb,
        children: (0, ob.jsxs)(xb.h, {
          playerSocialPreview: Wb,
          isFriend: Db,
          status: nb,
          opensProfileCard: !mb && (0, zb.k)(!0, Sb, wb),
          zIndex: Tb,
          children: [null !== ab && (0, ob.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === ab.kind && (0, ob.jsxs)(Nb.S, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                lb(null), Ub({
                  type: "ban",
                  name: Sb
                }, pb)
              },
              children: [(0, ob.jsx)(Gb.b, {
                name: "gavel"
              }), (0, ob.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: kb("lobbyManageEntry:ban")
              })]
            }), "role" === ab.kind && (0, ob.jsx)(Nb.e, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: ab.role
              },
              onClick: () => {
                lb(null), Zb(ab.role)
              },
              children: kb("lobbyManage:makeRole", {
                role: Cb(ab.role)
              })
            }), (0, ob.jsx)(Nb.f, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                lb(null)
              },
              children: kb("general:cancel")
            })]
          }), null === ab && (0, ob.jsxs)(ob.Fragment, {
            children: [(0, ob.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Mb.gamemode && null !== ub && (0, ob.jsx)(gb.e, {
                options: (null !== (Qb = Jb.gamemodes) && void 0 !== Qb ? Qb : []).map((bb => ({
                  value: bb.value,
                  label: eb(kb, bb.label, wb)
                }))),
                value: null !== (Hb = hb.get("gamemode")) && void 0 !== Hb ? Hb : ub.gamemode,
                disabled: Eb,
                revealOnOpen: !0,
                onChange: bb => {
                  (0, Vb.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: bb.value
                  }), hb.hold("gamemode", bb.value, Fb.send({
                    type: "setGamemode",
                    name: Sb,
                    gamemode: bb.value
                  }, pb))
                }
              }), Mb.roles.length > 0 && null !== ub && (0, ob.jsx)(gb.e, {
                options: [...Jb.roles].reverse().filter((bb => Mb.roles.includes(bb.role))).map((bb => ({
                  value: bb.role,
                  label: bb.label
                }))),
                value: "none" === cb ? void 0 : cb,
                placeholder: kb("lobbyManageEntry:giveRole"),
                disabled: Eb,
                revealOnOpen: !0,
                onChange: bb => {
                  var Lb;
                  (Lb = bb.value) !== (null === ub || void 0 === ub ? void 0 : ub.role) && (Ob.includes(Lb) ? lb({
                    kind: "role",
                    role: Lb
                  }) : ((0, Vb.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Lb
                  }), Zb(Lb, qb(Lb))))
                }
              }), null !== Mb.fixedRole && (0, ob.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Cb(Mb.fixedRole)
              })]
            }), (0, ob.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Mb.kick && (0, ob.jsxs)(Nb.f, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${kb("lobbyManageEntry:kick")} ${Sb}`,
                disabled: Eb,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Ub({
                    type: "kick",
                    name: Sb
                  }, pb)
                },
                children: [(0, ob.jsx)(Gb.b, {
                  name: "person-falling-burst"
                }), (0, ob.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: kb("lobbyManageEntry:kick")
                })]
              }), Mb.ban && (0, ob.jsxs)(Nb.U, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${kb("lobbyManageEntry:ban")} ${Sb}`,
                disabled: Eb,
                padDestructive: !0,
                onClick: () => {
                  lb({
                    kind: "ban"
                  })
                },
                children: [(0, ob.jsx)(Gb.b, {
                  name: "gavel"
                }), (0, ob.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: kb("lobbyManageEntry:ban")
                })]
              }), Mb.unban && (0, ob.jsxs)(Nb.f, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${kb("lobbyManageEntry:unban")} ${Sb}`,
                disabled: Eb,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Ub({
                    type: "unban",
                    name: Sb
                  }, pb)
                },
                children: [(0, ob.jsx)(Gb.b, {
                  name: "user-unlock"
                }), (0, ob.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: kb("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function tb(bb) {
      var Lb, Qb, Vb, Hb;
      let {
        manage: Sb,
        focusRequest: rb,
        onFocused: fb
      } = bb;
      const {
        t: mb
      } = (0, Xb.F)(), Ab = (0, lb.g)("players"), Fb = (0, lb.g)("hiddenPlayerNames"), wb = (0, Yb.useRef)(null), {
        state: Tb
      } = Sb, ib = null === Ab.localId ? null : null !== (Lb = null === (Qb = Ab.byId[Ab.localId]) || void 0 === Qb ? void 0 : Qb.name) && void 0 !== Lb ? Lb : null, [ab] = (0, Yb.useState)((() => (0, sb.r)(Tb, ib))), xb = (0, sb.n)(ab, Tb, ib), [zb, Pb] = (0, Yb.useState)(!1), gb = (0, sb.g)(Tb, ib), Jb = Sb.statusOf("kickAll");
      (0, Yb.useEffect)((() => {
        var bb, Lb;
        if (null === rb) return;
        const Qb = null === (bb = wb.current) || void 0 === bb ? void 0 : bb.querySelector(`[data-lobby-manage-row="${CSS.escape(rb.name)}"]`);
        null === Qb || void 0 === Qb || Qb.scrollIntoView({
          block: "center"
        }), null === Qb || void 0 === Qb || null === (Lb = Qb.querySelector(".ProfilePreview")) || void 0 === Lb || Lb.focus({
          preventScroll: !0
        }), fb(rb.seq)
      }), [null === rb || void 0 === rb ? void 0 : rb.seq]);
      const eb = bb => (Lb, Qb) => (0, ob.jsx)(hb, {
        name: Lb,
        place: (0, sb.d)(Tb, Lb),
        openedIn: bb,
        isYou: Lb === ib,
        manage: Sb,
        hiddenNames: Fb,
        zIndex: Qb
      }, Lb);
      return (0, ob.jsxs)("div", {
        ref: wb,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [xb.here.length > 0 && (0, ob.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ob.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, ob.jsx)(kb.e, {
              label: mb("lobbyManage:here"),
              meta: Tb.here.length
            }), gb >= sb.o && !zb && (0, ob.jsxs)(Nb.U, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Sb.isPending("kickAll"),
              onClick: () => {
                Pb(!0)
              },
              children: [(0, ob.jsx)(Gb.b, {
                name: "person-falling-burst"
              }), " ", mb("lobbyManage:kickAll")]
            })]
          }), zb && gb >= sb.o && (0, ob.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, ob.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: mb("lobbyManage:kickAllConfirm", {
                count: gb
              })
            }), (0, ob.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, ob.jsx)(Nb.S, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Pb(!1), Sb.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: mb("lobbyManage:kickAll")
              }), (0, ob.jsx)(Nb.f, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Pb(!1)
                },
                children: mb("general:cancel")
              })]
            })]
          }), Jb && (0, ob.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, ob.jsx)(jb, {
              status: Jb
            })
          }), (0, ob.jsx)(Ib, {
            names: xb.here,
            cap: xb.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: eb("here")
          })]
        }), xb.away.length > 0 && (0, ob.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ob.jsx)(kb.e, {
            label: mb("lobbyManage:notHere"),
            meta: xb.away.length
          }), (0, ob.jsx)(Ib, {
            names: xb.away,
            cap: 5,
            filterFrom: null,
            moreLabel: mb("lobbyManage:allCount", {
              count: xb.away.length
            }),
            reveal: null !== (Vb = null === rb || void 0 === rb ? void 0 : rb.name) && void 0 !== Vb ? Vb : null,
            renderRow: eb("away")
          })]
        }), xb.banned.length > 0 && (0, ob.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ob.jsx)(kb.e, {
            label: mb("lobbyManage:banned"),
            meta: xb.banned.length
          }), (0, ob.jsx)(Ib, {
            names: xb.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: mb("lobbyManage:allCount", {
              count: xb.banned.length
            }),
            reveal: null !== (Hb = null === rb || void 0 === rb ? void 0 : rb.name) && void 0 !== Hb ? Hb : null,
            renderRow: eb("banned")
          })]
        })]
      })
    }
    var Cb = Qb(6206),
      qb = Qb(2028),
      ub = Qb(40257),
      cb = Qb(40275),
      yb = Qb(40269),
      Wb = Qb(40262),
      Db = Qb(40294),
      Ub = Qb(40282),
      Zb = Qb(40285);

    function nb(bb) {
      const Lb = new Set;
      for (const Qb of bb) Lb.add(Qb.toLowerCase());
      return Lb
    }

    function vb(bb) {
      var Lb, Qb;
      let {
        state: Vb,
        lobbyName: Hb,
        listed: Sb,
        isListed: rb,
        PJ: fb,
        pE: mb,
        statusOf: Ab
      } = bb;
      const {
        t: Fb,
        selectedLanguage: wb
      } = (0, Xb.F)(), Gb = (0, qb.m)(), Tb = (0, lb.g)("players"), ib = null === Tb.localId ? null : null !== (Lb = null === (Qb = Tb.byId[Tb.localId]) || void 0 === Qb ? void 0 : Qb.name) && void 0 !== Lb ? Lb : null, ab = (0, Yb.useMemo)((() => (0, Wb.h)(Gb.friends, Hb, Vb.here.map((bb => bb.name)))), [Gb.friends, Hb, Vb.here]), Nb = new Map(ab.map((bb => [bb.friend.name.toLowerCase(), bb]))), sb = function(bb) {
        let {
          refused: Lb,
          listed: Qb,
          here: Yb,
          friends: Vb,
          excluded: Hb
        } = bb;
        const Sb = nb(Hb),
          rb = bb => bb.filter((bb => {
            const Lb = bb.toLowerCase();
            return !Sb.has(Lb) && (Sb.add(Lb), !0)
          }));
        return {
          added: [],
          refused: rb(Lb),
          listed: rb(Qb),
          suggested: rb([...Yb, ...Vb])
        }
      }({
        refused: Vb.refused.map((bb => bb.name)),
        listed: Sb,
        here: Vb.here.map((bb => bb.name)),
        friends: ab.flatMap((bb => "here" === bb.place ? [] : [bb.friend.name])),
        excluded: [...null === ib ? [] : [ib], ...[...Vb.here, ...Vb.away].flatMap((bb => "none" === bb.role || (0, Wb.i)(Sb, bb.name) ? [] : [bb.name]))]
      }), [xb] = (0, Yb.useState)(sb), [gb, Jb] = (0, Yb.useState)([]), eb = function(bb, Lb, Qb) {
        const Yb = nb(Qb),
          Vb = nb([...Qb, ...bb.refused, ...bb.listed, ...bb.suggested]),
          Hb = Qb => [...bb[Qb].filter((bb => !Yb.has(bb.toLowerCase()))), ...Lb[Qb].filter((bb => {
            const Lb = bb.toLowerCase();
            return !Vb.has(Lb) && (Vb.add(Lb), !0)
          }))];
        return {
          added: [...Qb],
          refused: Hb("refused"),
          listed: Hb("listed"),
          suggested: Hb("suggested")
        }
      }(xb, sb, gb), pb = (bb, Lb) => {
        var Qb, Yb;
        const Hb = bb.toLowerCase(),
          Sb = Nb.get(Hb),
          mb = Vb.here.find((bb => bb.name.toLowerCase() === Hb)),
          Xb = Vb.refused.find((bb => bb.name.toLowerCase() === Hb)),
          Gb = null !== (Qb = null === Ab || void 0 === Ab ? void 0 : Ab(bb)) && void 0 !== Qb ? Qb : null;
        let Tb = null;
        Gb ? Tb = (0, ob.jsx)(jb, {
          status: Gb
        }) : Xb ? Tb = Kb(Fb, wb.code, "lobbyManage:triedToJoinAgo", Xb.at, Date.now()) : Sb && mb ? Tb = Fb("lobbyManage:friendHere") : Sb ? Tb = "online" === Sb.place ? Fb("lobbyManage:friendOnline") : Fb("lobbyManage:friend") : mb && (Tb = Fb("lobbyManage:hereStatus"));
        let kb = null !== (Yb = null === Sb || void 0 === Sb ? void 0 : Sb.friend) && void 0 !== Yb ? Yb : (0, Pb.j)(bb, null);
        return !Sb && null !== mb && void 0 !== mb && mb.id && (kb = (0, zb.i)(mb.id, mb.name).playerSocialPreview), (0, ob.jsx)(Ub.e, {
          playerSocialPreview: kb,
          isFriend: void 0 !== Sb,
          hideFriendBadge: !0,
          status: Tb,
          zIndex: Lb,
          pF: {
            on: rb(bb),
            onChange: Lb => {
              fb(bb, Lb)
            }
          }
        }, Hb)
      }, Mb = [...eb.added, ...eb.refused];
      return (0, ob.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, ob.jsx)(kb.e, {
          label: Fb("worldSocial:whitelist"),
          meta: Sb.length
        }), (0, ob.jsx)(Zb.b, {
          label: Fb("lobbyManage:add"),
          icon: "user-check",
          placeholder: Fb("socialBar:enterPlayerName"),
          onSubmit: async bb => {
            const Lb = await mb(bb);
            return Lb.ok && Jb((Lb => [bb, ...Lb])), Lb
          }
        }), Mb.length > 0 && (0, ob.jsx)("div", {
          className: "PlayerRows",
          children: Mb.map(((bb, Lb) => pb(bb, Mb.length - Lb)))
        }), (0, ob.jsx)(Ib, {
          names: eb.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Fb("lobbyManage:allOnWhitelist", {
            count: eb.listed.length
          }),
          renderRow: pb
        }), (0, ob.jsx)(Ib, {
          names: eb.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Fb("lobbyManage:allCount", {
            count: eb.suggested.length
          }),
          renderRow: pb
        })]
      })
    }

    function Rb(bb) {
      let {
        manage: Lb,
        listing: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Xb.F)(), Hb = (bb, Qb) => ((0, Vb.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: bb
      }), Lb.send({
        type: "setListing",
        field: bb,
        value: Qb
      }, `listing:${bb}`)), Sb = bb => {
        const Qb = Lb.statusOf(`listing:${bb}`);
        return Qb && !Qb.ok && (0, ob.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, ob.jsx)(jb, {
            status: Qb
          })
        })
      };
      return (0, ob.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, ob.jsx)(kb.e, {
          label: Yb("lobbyManage:inWorldsList")
        }), (0, ob.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ob.jsx)("div", {
            className: "SliderText",
            children: Yb("lobbyManage:description")
          }), (0, ob.jsx)(Eb, {
            value: Qb.description,
            ariaLabel: Yb("lobbyManage:description"),
            wide: !0,
            onSave: bb => Hb("description", bb)
          })]
        }), Sb("description"), (0, ob.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ob.jsx)("div", {
            className: "SliderText",
            children: Yb("lobbyManage:emojis")
          }), (0, ob.jsx)(Eb, {
            value: Qb.emojis,
            ariaLabel: Yb("lobbyManage:emojis"),
            onSave: bb => Hb("emojis", bb)
          })]
        }), Sb("emojis"), (0, ob.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ob.jsx)("div", {
            className: "SliderText",
            children: Yb("lobbyManage:colour")
          }), (0, ob.jsx)(db, {
            value: Qb.colour,
            ariaLabel: Yb("lobbyManage:colour"),
            onSave: bb => {
              Hb("colour", bb)
            }
          })]
        }), Sb("colour")]
      })
    }

    function db(bb) {
      let {
        value: Lb,
        ariaLabel: Qb,
        onSave: Vb
      } = bb;
      const Hb = (0, Yb.useRef)(null),
        Sb = (0, Yb.useRef)({
          value: Lb,
          onSave: Vb
        });
      Sb.current = {
        value: Lb,
        onSave: Vb
      };
      const rb = (0, Yb.useRef)(null),
        fb = (0, Yb.useRef)(!1),
        mb = bb => {
          fb.current && bb.value !== Sb.current.value && bb.value !== rb.current && (rb.current = bb.value, Sb.current.onSave(bb.value))
        };
      return (0, Yb.useEffect)((() => {
        Hb.current && document.activeElement !== Hb.current && (Hb.current.value = Lb)
      }), [Lb]), (0, Yb.useEffect)((() => {
        const bb = Hb.current,
          Lb = () => {
            mb(bb)
          };
        return bb.addEventListener("change", Lb), () => {
          bb.removeEventListener("change", Lb), mb(bb)
        }
      }), []), (0, ob.jsx)("input", {
        ref: Hb,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Lb,
        "aria-label": Qb,
        onInput: () => {
          fb.current = !0
        },
        onBlur: bb => {
          mb(bb.currentTarget)
        }
      })
    }

    function bL(bb) {
      let {
        manage: Lb
      } = bb;
      const {
        lobbyName: Qb,
        shownLobbyName: Yb
      } = (0, lb.g)("connectedGame");
      return Lb.state.you.canSetVisibility && null !== Qb ? (0, ob.jsx)(QL, {
        manage: Lb,
        lobbyName: Qb,
        worldCode: null !== Yb && void 0 !== Yb ? Yb : Qb
      }, Qb) : (0, ob.jsx)(YL, {
        manage: Lb,
        lobbyName: null !== Qb && void 0 !== Qb ? Qb : ""
      })
    }

    function LL(bb) {
      return bb.map((bb => bb.toLowerCase())).sort().join(",")
    }

    function QL(bb) {
      var Lb;
      let {
        manage: Qb,
        lobbyName: Hb,
        worldCode: Sb
      } = bb;
      const {
        t: rb
      } = (0, Xb.F)(), {
        settings: fb,
        loading: mb,
        change: Ab,
        retry: Fb,
        refresh: wb
      } = (0, ub.i)(Hb), Gb = (0, qb.m)(), {
        state: ib
      } = Qb, ab = (0, Yb.useRef)(fb);
      ab.current = fb;
      const lb = LL(null !== (Lb = ib.whitelist) && void 0 !== Lb ? Lb : []),
        sb = null !== ib.whitelist;
      (0, Yb.useEffect)((() => {
        const bb = ab.current;
        null !== bb && (bb.visibility !== ib.visibility || sb && LL(bb.whitelist) !== lb) && wb()
      }), [ib.visibility, lb, sb, wb]);
      const xb = async (bb, Lb) => {
        let Qb = null;
        return await Ab(bb, Lb, {
          quiet: !0,
          onAnswer: bb => {
            Qb = bb
          }
        }), Qb
      }, zb = (bb, Lb) => {
        null !== Lb && "error" in Lb && Qb.showStatus(bb, {
          ok: !1,
          text: [rb(Lb.error)]
        })
      }, Pb = async bb => {
        if (null === fb || bb === fb.visibility) return;
        (0, Vb.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: bb
        });
        const Lb = "whitelist" === bb ? (0, Wb.d)((0, Wb.h)(Gb.friends, Hb, ib.here.map((bb => bb.name))), (0, Db.d)(Hb), fb.whitelist) : [],
          Qb = await xb({
            setVisibility: bb
          }, (Lb => ({
            ...Lb,
            visibility: bb
          })));
        zb("mode", Qb), null === Qb || "error" in Qb || await (async bb => {
          for (const Lb of (0, Wb.m)(bb, Cb.y))
            if (!await Ab({
                whitelistAdd: Lb
              }, (bb => (0, Wb.r)(bb, Lb, !0)))) return !1;
          return !0
        })(Lb)
      }, gb = (0, Yb.useMemo)((() => {
        var bb;
        if (null === fb) return [];
        const Lb = null !== (bb = ib.whitelist) && void 0 !== bb ? bb : [];
        return [...Lb.filter((bb => (0, Wb.i)(fb.whitelist, bb))), ...fb.whitelist.filter((bb => !(0, Wb.i)(Lb, bb)))]
      }), [fb, ib.whitelist]), Jb = Qb.statusOf("mode");
      return (0, ob.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ob.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ob.jsx)(kb.e, {
            label: rb("worldSocial:whoCanJoin")
          }), null === fb && mb && (0, ob.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ob.jsx)(Tb.c, {})
          }), null === fb && !mb && (0, ob.jsx)(Nb.f, {
            className: "SmallTextLight",
            onClick: Fb,
            children: rb("worldSocial:loadFailed")
          }), null !== fb && (0, ob.jsx)(cb.c, {
            visibility: fb.visibility,
            onPick: bb => {
              Pb(bb)
            }
          }), Jb && (0, ob.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, ob.jsx)(jb, {
              status: Jb
            })
          }), null !== fb && "private" !== fb.visibility && (0, ob.jsx)(yb.d, {
            worldCode: Sb,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === fb || void 0 === fb ? void 0 : fb.visibility) && (0, ob.jsx)(vb, {
          state: ib,
          lobbyName: Hb,
          listed: gb,
          isListed: bb => (0, Wb.i)(fb.whitelist, bb),
          PJ: (bb, Lb) => {
            (0, Vb.reportAnalyticsClick)(Lb ? {
              id: "lobby_manage.whitelist_add",
              value: "pF"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), xb(Lb ? {
              whitelistAdd: [bb]
            } : {
              whitelistRemove: bb
            }, (Qb => (0, Wb.r)(Qb, [bb], Lb))).then((Lb => {
              zb(`whitelist:${bb.toLowerCase()}`, Lb)
            }))
          },
          pE: async bb => {
            (0, Vb.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Lb = await xb({
              whitelistAdd: [bb]
            }, (Lb => (0, Wb.r)(Lb, [bb], !0)));
            return null === Lb ? {
              ok: !1,
              error: rb("worldSocial:changeFailed")
            } : "error" in Lb ? {
              ok: !1,
              error: rb(Lb.error)
            } : (0, Wb.i)(Lb.notFound, bb) ? {
              ok: !1,
              error: rb("lobbyManage:noPlayerCalled", {
                playerName: bb
              })
            } : {
              ok: !0
            }
          },
          statusOf: bb => Qb.statusOf(`whitelist:${bb.toLowerCase()}`)
        }), "public" === (null === fb || void 0 === fb ? void 0 : fb.visibility) && null !== ib.listing && (0, ob.jsx)(Rb, {
          manage: Qb,
          listing: ib.listing
        })]
      })
    }

    function YL(bb) {
      var Lb;
      let {
        manage: Qb,
        lobbyName: Yb
      } = bb;
      const {
        t: Hb
      } = (0, Xb.F)(), {
        state: Sb
      } = Qb, rb = Ab(), fb = null !== (Lb = Sb.whitelist) && void 0 !== Lb ? Lb : [];
      return (0, ob.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ob.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ob.jsx)(kb.e, {
            label: Hb("worldSocial:whoCanJoin")
          }), (0, ob.jsx)("div", {
            className: "LobbyManageModeText",
            children: Hb(`worldSocial:${Sb.visibility}`)
          })]
        }), "whitelist" === Sb.visibility && Sb.you.canEditWhitelist && (0, ob.jsx)(vb, {
          state: Sb,
          lobbyName: Yb,
          listed: fb,
          isListed: bb => {
            var Lb;
            return null !== (Lb = rb.get(bb.toLowerCase())) && void 0 !== Lb ? Lb : (0, Wb.i)(fb, bb)
          },
          PJ: (bb, Lb) => {
            (0, Vb.reportAnalyticsClick)(Lb ? {
              id: "lobby_manage.whitelist_add",
              value: "pF"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const Yb = bb.toLowerCase();
            rb.hold(Yb, Lb, Qb.send(Lb ? {
              type: "whitelistAdd",
              names: [bb]
            } : {
              type: "whitelistRemove",
              name: bb
            }, `whitelist:${Yb}`))
          },
          pE: async bb => {
            (0, Vb.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Lb = await Qb.send({
              type: "whitelistAdd",
              names: [bb]
            }, "whitelist-field");
            return Lb.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, ob.jsx)(pb.d, {
                text: Lb.message
              })
            }
          },
          statusOf: bb => Qb.statusOf(`whitelist:${bb.toLowerCase()}`)
        }), "public" === Sb.visibility && null !== Sb.listing && (0, ob.jsx)(Rb, {
          manage: Qb,
          listing: Sb.listing
        })]
      })
    }
    var VL = Qb(7026),
      HL = Qb(1710);
    const SL = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const rL = (0, Yb.memo)((function(bb) {
      var Lb;
      let {
        rule: Qb,
        value: Yb,
        status: Vb,
        pending: Hb,
        hiddenNames: Sb,
        Uy: rb,
        onAction: fb
      } = bb;
      const {
        t: mb
      } = (0, Xb.F)(), Ab = bb => rb(Qb, bb), Fb = (bb, Lb) => {
        fb(Qb, bb, Lb)
      }, wb = eb(mb, Qb.label, Sb), Gb = Qb.info ? eb(mb, Qb.info, Sb) : void 0, Tb = Qb.placeholder ? eb(mb, Qb.placeholder, Sb) : void 0, kb = (null !== (Lb = Qb.options) && void 0 !== Lb ? Lb : []).map((bb => ({
        value: bb.value,
        label: eb(mb, bb.label, Sb)
      }))), ib = Math.max(0, ...kb.map((bb => function(bb) {
        let Lb = 0;
        for (const Qb of bb) Lb += SL.test(Qb) ? 2 : 1;
        return Lb
      }(bb.label)))), ab = Vb && (0, ob.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, ob.jsx)(jb, {
          status: Vb
        })
      }), lb = (0, ob.jsxs)("div", {
        className: "SliderText",
        children: [wb, void 0 !== Gb && (0, ob.jsx)(HL.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Gb
        })]
      });
      return "toggle" === Qb.kind ? (0, ob.jsxs)(ob.Fragment, {
        children: [(0, ob.jsx)(VL.c, {
          label: wb,
          checked: !0 === Yb,
          circleInfoText: Gb,
          disabled: Hb,
          onClick: Ab
        }), ab]
      }) : "choice" === Qb.kind && kb.length <= 3 ? (0, ob.jsxs)(ob.Fragment, {
        children: [(0, ob.jsx)(VL.g, {
          label: wb,
          options: kb,
          value: String(Yb),
          circleInfoText: Gb,
          onChange: Ab
        }), ab]
      }) : (0, ob.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [lb, "choice" === Qb.kind && (0, ob.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": ib
          },
          children: (0, ob.jsx)(gb.e, {
            options: kb,
            value: String(Yb),
            disabled: Hb,
            revealOnOpen: !0,
            onChange: bb => {
              Ab(bb.value)
            }
          })
        }), ("number" === Qb.kind || "text" === Qb.kind) && (0, ob.jsx)(Eb, {
          value: null === Yb ? "" : String(Yb),
          placeholder: Tb,
          ariaLabel: wb,
          onSave: bb => {
            const Lb = bb.trim(),
              Yb = Number(Lb);
            return Ab("number" === Qb.kind && "" !== Lb && Number.isFinite(Yb) ? Yb : Lb)
          }
        }), "action" === Qb.kind && (0, ob.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [kb.length > 3 && (0, ob.jsx)(gb.e, {
            options: kb,
            value: {
              value: "",
              label: null !== Tb && void 0 !== Tb ? Tb : wb
            },
            disabled: Hb,
            revealOnOpen: !0,
            onChange: bb => {
              Fb(bb.value)
            }
          }), kb.length > 0 && kb.length <= 3 && kb.map((bb => (0, ob.jsx)(Nb.f, {
            className: "SmallTextLight",
            disabled: Hb,
            onClick: () => {
              Fb(bb.value)
            },
            children: bb.label
          }, bb.value))), 0 === kb.length && (0, ob.jsx)(Nb.f, {
            className: "SmallTextLight",
            disabled: Hb,
            onClick: () => {
              Fb()
            },
            children: null !== Tb && void 0 !== Tb ? Tb : wb
          })]
        }), "names" === Qb.kind && (0, ob.jsx)(fL, {
          names: Array.isArray(Yb) ? Yb : [],
          pending: Hb,
          onAction: Fb
        }), ab]
      })
    }));

    function fL(bb) {
      let {
        names: Lb,
        pending: Qb,
        onAction: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Xb.F)(), Sb = (0, Yb.useRef)(null), [rb, fb] = (0, Yb.useState)(""), mb = () => {
        const bb = rb.trim();
        "" !== bb && (Vb(bb, "add"), Sb.current && (Sb.current.value = ""), fb(""))
      };
      return (0, ob.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Lb.map((bb => (0, ob.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, ob.jsx)("span", {
            className: "LobbyManageNameText",
            children: bb
          }), (0, ob.jsx)(Nb.f, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Hb("lobbyManage:removeName", {
              name: bb
            }),
            disabled: Qb,
            onClick: () => {
              Vb(bb, "remove")
            },
            children: (0, ob.jsx)(Gb.b, {
              name: "xmark"
            })
          })]
        }, bb))), (0, ob.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, ob.jsx)(Mb.d, {
            domRef: Sb,
            placeholderText: Hb("lobbyManage:namePlaceholder"),
            ariaLabel: Hb("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: bb => {
              fb(bb)
            },
            onEnter: mb
          }), (0, ob.jsx)(Nb.f, {
            className: "SmallTextLight",
            disabled: Qb || "" === rb.trim(),
            onClick: mb,
            children: Hb("lobbyManage:addHere")
          })]
        })]
      })
    }
    const mL = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function AL(bb, Lb) {
      return mL.map((Qb => {
        let {
          group: Yb,
          title: Vb
        } = Qb;
        const Hb = bb.filter((bb => bb.group === Yb && void 0 === bb.parent)).map((Qb => {
          const Yb = !0 === Lb(Qb) ? bb.filter((bb => bb.parent === Qb.key)) : [];
          return {
            rule: Qb,
            children: Yb
          }
        }));
        return {
          group: Yb,
          title: Vb,
          items: Hb
        }
      }))
    }

    function FL(bb) {
      return bb.flatMap((bb => {
        let {
          items: Lb
        } = bb;
        return Lb.flatMap((bb => {
          let {
            rule: Lb,
            children: Qb
          } = bb;
          return [Lb, ...Qb]
        }))
      }))
    }

    function wL(bb) {
      let {
        manage: Lb,
        rowsShown: Qb
      } = bb;
      const {
        t: Hb
      } = (0, Xb.F)(), Sb = (0, lb.g)("hiddenPlayerNames"), {
        rules: rb
      } = Lb.state, fb = Ab(), mb = bb => {
        const Lb = fb.get(bb.key);
        return void 0 === Lb ? bb.value : Lb
      }, Fb = AL(rb, mb), [wb] = (0, Yb.useState)((() => FL(Fb).map((bb => bb.key)))), Gb = Qb === 1 / 0 ? null : new Set(wb.slice(0, Qb)), Tb = bb => null === Gb || Gb.has(bb.key), {
        hold: ib
      } = fb, ab = (0, Yb.useCallback)(((bb, Qb) => {
        (0, Vb.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: bb.key
        });
        const Yb = Lb.send({
          type: "setRule",
          key: bb.key,
          value: Qb
        }, `rule:${bb.key}`);
        return ib(bb.key, Qb, Yb), Yb
      }), [Lb, ib]), Nb = (0, Yb.useCallback)(((bb, Qb, Yb) => {
        (0, Vb.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: bb.key
        }), Lb.send({
          type: "ruleAction",
          key: bb.key,
          ...void 0 === Qb ? {} : {
            arg: Qb
          },
          ...void 0 === Yb ? {} : {
            op: Yb
          }
        }, `rule:${bb.key}`, void 0 === Yb ? Hb("lobbyManage:setJustNow") : void 0)
      }), [Lb, Hb]), sb = bb => {
        const Qb = `rule:${bb.key}`;
        return (0, ob.jsx)(rL, {
          rule: bb,
          value: mb(bb),
          status: Lb.statusOf(Qb),
          pending: Lb.isPending(Qb),
          hiddenNames: Sb,
          Uy: ab,
          onAction: Nb
        }, bb.key)
      };
      return (0, ob.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Fb.map((bb => {
          let {
            group: Lb,
            title: Qb,
            items: Vb
          } = bb;
          const Sb = Vb.filter((bb => {
            let {
              rule: Lb
            } = bb;
            return Tb(Lb)
          }));
          return 0 === Sb.length ? null : (0, ob.jsxs)(Yb.Fragment, {
            children: [(0, ob.jsx)(kb.e, {
              label: Hb(Qb)
            }), Sb.map((bb => {
              let {
                rule: Lb,
                children: Qb
              } = bb;
              return 0 === Qb.length ? sb(Lb) : (0, ob.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [sb(Lb), Qb.filter(Tb).map(sb)]
              }, Lb.key)
            }))]
          }, Lb)
        }))
      })
    }
    const XL = {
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
      GL = 5,
      TL = (0, Yb.memo)((function(bb) {
        let {
          page: Lb,
          manage: Qb,
          leaderboard: Vb,
          focusRequest: Hb,
          onFocused: Sb,
          ruleRowsShown: rb
        } = bb;
        return "leaderboard" === Lb ? (0, ob.jsx)(Yb.Suspense, {
          fallback: (0, ob.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ob.jsx)(Tb.c, {})
          }),
          children: Vb
        }) : "joining" === Lb ? (0, ob.jsx)(bL, {
          manage: Qb
        }) : "rules" === Lb ? (0, ob.jsx)(wL, {
          manage: Qb,
          rowsShown: rb
        }) : (0, ob.jsx)(tb, {
          manage: Qb,
          focusRequest: Hb,
          onFocused: Sb
        })
      }));

    function kL(bb) {
      let {
        page: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Xb.F)(), Yb = XL[Lb];
      return (0, ob.jsxs)(ob.Fragment, {
        children: [(0, ob.jsx)(Gb.b, {
          name: Yb.icon
        }), " ", (0, ob.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: Qb(Yb.title)
        })]
      })
    }

    function iL(bb) {
      var Lb;
      const {
        t: Qb
      } = (0, Xb.F)(), {
        pages: Hb,
        landing: Sb
      } = bb, fb = (0, Yb.useRef)(null), mb = (0, Yb.useRef)(null), Ab = (0, Yb.useRef)(null), Fb = (0, Yb.useRef)(new Map), [Gb, Tb] = (0, Yb.useState)(null), lb = (0, Yb.useRef)(Gb), Nb = (0, Yb.useRef)(0), [sb, xb] = (0, Yb.useState)(Hb[0]), zb = null !== Gb && void 0 !== Gb ? Gb : Hb.includes(sb) ? sb : Hb[0], [Pb] = (0, Yb.useState)(null !== (Lb = null === Sb || void 0 === Sb ? void 0 : Sb.page) && void 0 !== Lb ? Lb : null), gb = null !== Pb && Hb.includes(Pb) ? [Pb, ...Hb.filter((bb => bb !== Pb))] : Hb, [Jb] = (0, Yb.useState)((() => {
        const Lb = FL(AL(bb.manage.state.rules, (bb => bb.value)));
        return Math.max(1, Math.ceil(Lb.length / GL))
      })), eb = gb.flatMap((bb => "rules" === bb ? Array(Jb).fill(bb) : [bb])), Kb = function(bb, Lb) {
        const [Qb, Vb] = (0, Yb.useState)(bb), Hb = Qb >= Lb;
        return Hb && Qb !== 1 / 0 && Vb(1 / 0), (0, Yb.useLayoutEffect)((() => {
          if (Hb) return;
          let bb = !0;
          return (0, ab.g)().then((() => {
            bb && Vb((bb => bb + 1))
          })), () => {
            bb = !1
          }
        }), [Qb, Hb]), Hb ? 1 / 0 : Qb
      }(1, eb.length), pb = eb.slice(0, Kb), Mb = new Set(pb), jb = Kb < eb.length, Ib = jb ? pb.filter((bb => "rules" === bb)).length * GL : 1 / 0, Eb = (0, Yb.useRef)(bb.focusRequest);
      Eb.current = bb.focusRequest;
      const Ob = bb => {
          lb.current = bb, Tb(bb)
        },
        Bb = () => {
          var bb, Lb;
          fb.current.style.scrollPaddingTop = `${null!==(bb=null===(Lb=Ab.current)||void 0===Lb?void 0:Lb.offsetHeight)&&void 0!==bb?bb:0}px`
        },
        hb = bb => {
          const Lb = fb.current,
            Qb = Fb.current.get(bb);
          if (void 0 === Qb) return;
          const Yb = document.activeElement,
            Vb = Eb.current,
            Hb = null === Vb ? null : Qb.querySelector(`[data-lobby-manage-row="${CSS.escape(Vb.name)}"]`);
          Bb(), Yb instanceof HTMLElement && null !== Hb && void 0 !== Hb && Hb.contains(Yb) ? Yb.scrollIntoView({
            block: "center"
          }) : null === Qb.previousElementSibling ? Lb.scrollTop = 0 : Qb.scrollIntoView({
            block: "start"
          }), Nb.current = Lb.scrollTop
        },
        tb = bb => {
          (0, Vb.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: bb
          }), Ob(bb), hb(bb)
        },
        Cb = () => {
          var bb, Lb;
          const Qb = fb.current,
            Yb = Qb.getBoundingClientRect().top + (null !== (bb = null === (Lb = Ab.current) || void 0 === Lb ? void 0 : Lb.offsetHeight) && void 0 !== bb ? bb : 0),
            Vb = Hb.map((bb => {
              var Lb, Qb;
              return (null !== (Lb = null === (Qb = Fb.current.get(bb)) || void 0 === Qb ? void 0 : Qb.getBoundingClientRect().top) && void 0 !== Lb ? Lb : 1 / 0) - Yb
            })),
            Sb = !jb && Qb.scrollTop + Qb.clientHeight >= Qb.scrollHeight - 1;
          xb(Hb[(0, rb.g)(Vb, Sb)])
        },
        qb = () => {
          null !== lb.current && (Ob(null), Cb())
        };
      (0, Yb.useLayoutEffect)((() => {
        null !== Sb && Hb.includes(Sb.page) && tb(Sb.page)
      }), [null === Sb || void 0 === Sb ? void 0 : Sb.seq]), (0, Yb.useLayoutEffect)((() => {
        null === lb.current || Hb.includes(lb.current) || qb()
      }));
      const {
        onFocused: ub
      } = bb, cb = (0, Yb.useCallback)((bb => {
        null !== lb.current && hb(lb.current), ub(bb)
      }), [ub]);
      (0, Yb.useLayoutEffect)((() => {
        const bb = lb.current;
        null !== bb && (!jb || Hb.indexOf(eb[Kb - 1]) < Hb.indexOf(bb)) && hb(bb)
      }), [Kb]), (0, Yb.useEffect)((() => {
        const bb = new ResizeObserver((() => {
          null !== lb.current ? hb(lb.current) : Bb()
        }));
        return bb.observe(fb.current), bb.observe(mb.current), () => {
          bb.disconnect()
        }
      }), []), (0, Yb.useLayoutEffect)((() => {
        const bb = Ab.current,
          Lb = null === bb || void 0 === bb ? void 0 : bb.querySelector(".SegmentedToggleOptionSelected");
        Lb && (bb.scrollLeft = Math.min(Lb.offsetLeft, Math.max(bb.scrollLeft, Lb.offsetLeft + Lb.offsetWidth - bb.clientWidth)))
      }), [zb]);
      return (0, ob.jsxs)("div", {
        ref: fb,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === lb.current ? Cb() : Math.abs(fb.current.scrollTop - Nb.current) > 1 && qb()
        },
        onClick: bb => {
          var Lb;
          null !== (Lb = Ab.current) && void 0 !== Lb && Lb.contains(bb.target) || qb()
        },
        onFocus: bb => {
          var Lb;
          const Qb = null === lb.current ? null : Fb.current.get(lb.current);
          !Qb || Qb.contains(bb.target) || null !== (Lb = Ab.current) && void 0 !== Lb && Lb.contains(bb.target) || qb()
        },
        children: [Hb.length > 1 && (0, ob.jsx)("div", {
          ref: Ab,
          className: "LobbyManageChips",
          children: (0, ob.jsx)(ib.d, {
            options: Hb.map((bb => ({
              value: bb,
              label: (0, ob.jsx)(kL, {
                page: bb
              }),
              ariaLabel: Qb(XL[bb].title)
            }))),
            value: zb,
            padTabs: "2",
            ariaLabel: Qb("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: tb
          })
        }), (0, ob.jsx)("div", {
          ref: mb,
          className: wb()("LobbyManageInner", {
            Staging: jb
          }),
          children: Hb.filter((bb => Mb.has(bb))).map((Lb => {
            const Qb = Lb === Gb;
            return (0, ob.jsxs)("section", {
              ref: bb => {
                bb ? Fb.current.set(Lb, bb) : Fb.current.delete(Lb)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": Qb || void 0,
              children: [Hb.length > 1 && (0, ob.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": Qb || void 0,
                "data-pad-unavailable": Qb || void 0,
                children: (0, ob.jsx)(kb.e, {
                  label: (0, ob.jsx)(kL, {
                    page: Lb
                  })
                })
              }), (0, ob.jsx)(TL, {
                page: Lb,
                manage: bb.manage,
                leaderboard: bb.leaderboard,
                focusRequest: bb.focusRequest,
                onFocused: cb,
                ruleRowsShown: "rules" === Lb ? Ib : 1 / 0
              })]
            }, Lb)
          }))
        })]
      })
    }

    function aL(bb) {
      return void 0 === (null === bb || void 0 === bb ? void 0 : bb.page) ? null : {
        page: bb.page,
        seq: bb.seq
      }
    }

    function lL(bb) {
      let {
        leaderboard: Lb
      } = bb;
      const Qb = function() {
          const bb = (0, fb.j)("lobbyManage"),
            [Lb, Qb] = (0, Yb.useReducer)((bb => bb + 1), 0),
            [Vb] = (0, Yb.useState)((() => new mb.d(Qb)));
          return (0, Yb.useEffect)((() => {
            const bb = Vb.nextDeadline();
            if (null === bb) return;
            const Lb = setTimeout((() => {
              Vb.expire(Date.now()), Qb()
            }), Math.max(0, bb - Date.now()));
            return () => {
              clearTimeout(Lb)
            }
          })), (0, Yb.useMemo)((() => null === bb ? null : {
            state: bb,
            send: (bb, Lb, Yb) => {
              const Hb = Vb.send(bb, Lb, null !== Yb && void 0 !== Yb ? Yb : null);
              return Qb(), Hb
            },
            statusOf: bb => Vb.statusOf(bb, Date.now()),
            showStatus: (bb, Lb) => {
              Vb.show(bb, Lb)
            },
            isPending: bb => Vb.isPending(bb)
          }), [bb, Lb, Vb])
        }(),
        Ab = (0, rb.i)((0, Hb.b)()),
        Fb = (0, Sb.m)(),
        [wb, Xb] = (0, Yb.useState)((() => aL(Fb))),
        [Gb, Tb] = (0, Yb.useState)(null);
      return (0, Yb.useEffect)((() => {
        null === Fb && (0, Vb.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Yb.useEffect)((() => {
        null !== Fb && (Xb((bb => (null === bb || void 0 === bb ? void 0 : bb.seq) === Fb.seq ? bb : aL(Fb))), void 0 !== Fb.focusName && "players" === Fb.page ? Tb({
          name: Fb.focusName,
          seq: Fb.seq
        }) : (0, Sb.i)(Fb.seq))
      }), [null === Fb || void 0 === Fb ? void 0 : Fb.seq]), null === Qb ? null : (0, ob.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, ob.jsx)(iL, {
          pages: (0, rb.f)(Qb.state, Ab),
          manage: Qb,
          leaderboard: Lb,
          focusRequest: Gb,
          onFocused: Sb.i,
          landing: wb
        })
      })
    }
  },
  40020: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Ab,
      f: () => fb
    });
    var Yb = Qb(1852),
      Vb = Qb(2454),
      Hb = Qb(2415);
    const Sb = 1e4;
    let rb = 0;

    function fb(bb) {
      const Lb = ++rb;
      return new Promise((Qb => {
        const rb = Lb => {
            fb(), clearTimeout(mb), !1 === (null === Lb || void 0 === Lb ? void 0 : Lb.ok) && (0, Yb.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: bb.type
            }), Qb(Lb)
          },
          fb = Vb.b.subscribe("lobbyManage", (bb => {
            const Qb = function(bb, Lb) {
              var Qb;
              return null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.results.find((bb => bb.requestId === Lb))) && void 0 !== Qb ? Qb : null
            }(bb, Lb);
            null !== Qb && rb(Qb)
          })),
          mb = setTimeout((() => {
            rb(null)
          }), Sb);
        Hb.gameBridge.send("lobbyManage", {
          ...bb,
          requestId: Lb
        })
      }))
    }
    const mb = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Ab {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fb;
        this.onChange = bb, this.sendAction = Lb, this.pending = new Map, this.statuses = new Map
      }
      send(bb, Lb, Qb) {
        var Yb;
        return this.statuses.delete(Lb), this.pending.set(Lb, (null !== (Yb = this.pending.get(Lb)) && void 0 !== Yb ? Yb : 0) + 1), this.sendAction(bb).then((bb => {
          var Yb;
          const Vb = null !== bb && void 0 !== bb ? bb : {
              requestId: -1,
              ok: !1,
              message: mb
            },
            Hb = (null !== (Yb = this.pending.get(Lb)) && void 0 !== Yb ? Yb : 1) - 1;
          Hb > 0 ? this.pending.set(Lb, Hb) : this.pending.delete(Lb);
          const Sb = !Vb.ok || Vb.message.length > 0 ? Vb.message : null === Qb ? null : [Qb];
          return null !== Sb && this.statuses.set(Lb, {
            ok: Vb.ok,
            text: Sb,
            until: Date.now() + 4e3
          }), this.onChange(), Vb
        }))
      }
      show(bb, Lb) {
        this.statuses.set(bb, {
          ...Lb,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(bb) {
        for (const [Lb, Qb] of this.statuses) Qb.until <= bb && this.statuses.delete(Lb)
      }
      nextDeadline() {
        let bb = null;
        for (const Qb of this.statuses.values()) {
          var Lb;
          bb = Math.min(null !== (Lb = bb) && void 0 !== Lb ? Lb : 1 / 0, Qb.until)
        }
        return bb
      }
      statusOf(bb, Lb) {
        const Qb = this.statuses.get(bb);
        return !Qb || Qb.until <= Lb ? null : {
          ok: Qb.ok,
          text: Qb.text
        }
      }
      isPending(bb) {
        return this.pending.has(bb)
      }
    }
  },
  40028: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      g: () => Fb,
      h: () => Ab,
      j: () => mb,
      n: () => Sb,
      o: () => Yb,
      r: () => Hb
    });
    const Yb = 2;

    function Vb(bb, Lb, Qb) {
      const Yb = bb.filter((bb => bb.name !== Lb)),
        Vb = Yb.filter((bb => "none" === bb.role)).sort(((bb, Lb) => Lb.at - bb.at)),
        Hb = Yb.filter((bb => "none" !== bb.role)).sort(((bb, Lb) => Qb.indexOf(bb.role) - Qb.indexOf(Lb.role) || Lb.at - bb.at));
      return [...bb.some((bb => bb.name === Lb)) && null !== Lb ? [Lb] : [], ...[...Vb, ...Hb].map((bb => bb.name))]
    }

    function Hb(bb, Lb) {
      const Qb = bb.banned.map((bb => bb.name)),
        Yb = new Set(Qb);
      return {
        here: Vb(bb.here, Lb, bb.roles.map((bb => bb.role))),
        away: bb.away.filter((bb => !Yb.has(bb.name))).map((bb => bb.name)),
        banned: Qb
      }
    }

    function Sb(bb, Lb, Qb) {
      const Yb = new Set([...bb.here, ...bb.away, ...bb.banned]),
        Vb = Hb(Lb, Qb),
        Sb = Lb => {
          const Qb = Vb[Lb].filter((bb => !Yb.has(bb)));
          for (const bb of Qb) Yb.add(bb);
          return [...bb[Lb], ...Qb]
        };
      return {
        here: Sb("here"),
        away: Sb("away"),
        banned: Sb("banned")
      }
    }

    function rb(bb, Lb) {
      const Qb = bb.here.find((bb => bb.name === Lb));
      if (Qb) return {
        section: "here",
        player: Qb
      };
      const Yb = bb.banned.find((bb => bb.name === Lb));
      if (Yb) return {
        section: "banned",
        bannedAt: Yb.at
      };
      const Vb = bb.away.find((bb => bb.name === Lb));
      return Vb ? {
        section: "away",
        player: Vb
      } : {
        section: "gone"
      }
    }
    const fb = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function mb(bb) {
      const Lb = bb.can.roles.filter((Lb => "none" !== Lb || "none" !== bb.role));
      return Lb.some((Lb => Lb !== bb.role)) ? Lb : []
    }

    function Ab(bb, Lb) {
      if ("banned" === bb.section) return {
        ...fb,
        unban: !0
      };
      if ("gone" === bb.section) return fb;
      const {
        player: Qb
      } = bb, Yb = "here" === bb.section, Vb = mb(Qb), Hb = Yb && Lb && null !== Qb.gamemode && Qb.can.gamemode;
      return {
        gamemode: Hb,
        roles: Vb,
        fixedRole: 0 !== Vb.length || "none" === Qb.role && !Hb ? null : Qb.role,
        kick: Yb && Qb.can.kick,
        ban: Qb.can.ban,
        unban: !1
      }
    }

    function Fb(bb, Lb) {
      return bb.here.filter((bb => bb.name !== Lb && "none" === bb.role && bb.can.kick)).length
    }
  },
  40285: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Fb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(2100),
      rb = Qb(1811),
      fb = Qb(1821),
      mb = Qb(1729),
      Ab = Qb(1569);

    function Fb(bb) {
      let {
        label: Lb,
        icon: Qb,
        placeholder: Vb,
        onSubmit: Fb
      } = bb;
      const wb = (0, Yb.useRef)(null),
        [Xb, Gb] = (0, Yb.useState)(""),
        [Tb, kb] = (0, Yb.useState)("Enter"),
        [ib, ab] = (0, Yb.useState)(null);
      (0, Yb.useEffect)((() => {
        if ("Success" !== Tb && "Error" !== Tb) return;
        const bb = setTimeout((() => {
          "Success" === Tb && wb.current && (wb.current.value = "", Gb("")), kb("Enter")
        }), "Success" === Tb ? 1e3 : 4e3);
        return () => {
          clearTimeout(bb)
        }
      }), [Tb]);
      const lb = () => {
        const bb = Xb.trim();
        "" !== bb && "Enter" === Tb && (kb("Loading"), Fb(bb).then((bb => {
          wb.current && ("error" in bb ? null === bb.error ? kb("Enter") : (ab(bb.error), kb("Error")) : kb("Success"))
        })))
      };
      return (0, Ab.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: bb => {
          bb.target === wb.current && "Escape" !== bb.key && bb.stopPropagation()
        },
        children: [(0, Ab.jsxs)("div", {
          className: Hb()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Tb}`),
          children: ["Loading" === Tb && (0, Ab.jsx)(fb.c, {}), "Success" === Tb && (0, Ab.jsx)(mb.b, {
            name: "check"
          }), "Error" === Tb && ib]
        }), (0, Ab.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Ab.jsx)(Sb.d, {
            className: "PlayerSearchInput",
            domRef: wb,
            maxLength: 32,
            placeholderText: Vb,
            ariaLabel: Vb,
            stopPropagation: !1,
            onValueChange: bb => {
              Gb(bb)
            },
            onEnter: lb
          }), (0, Ab.jsxs)(rb.e, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Tb || "" === Xb.trim(),
            onClick: lb,
            children: [(0, Ab.jsx)(mb.b, {
              name: Qb
            }), " ", Lb]
          })]
        })]
      })
    }
  },
  40275: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Fb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1477),
      rb = Qb(1729),
      fb = Qb(1569);
    const mb = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Ab = ["unlisted", "public", "whitelist", "private"];

    function Fb(bb) {
      let {
        visibility: Lb,
        onPick: Qb
      } = bb;
      const {
        t: Vb
      } = (0, Sb.F)(), Fb = (0, Yb.useRef)([]);
      return (0, fb.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Vb("worldSocial:whoCanJoin"),
        children: Ab.map(((bb, Yb) => {
          const Sb = bb === Lb;
          return (0, fb.jsxs)("button", {
            ref: bb => {
              Fb.current[Yb] = bb
            },
            type: "button",
            className: Hb()("WorldSocialTile", {
              WorldSocialTileSelected: Sb
            }),
            "aria-pressed": Sb,
            tabIndex: Sb ? 0 : -1,
            onKeyDown: bb => {
              ((bb, Lb) => {
                const Qb = "ArrowRight" === bb.key || "ArrowDown" === bb.key ? 1 : "ArrowLeft" === bb.key || "ArrowUp" === bb.key ? -1 : 0;
                var Yb;
                0 !== Qb && (bb.preventDefault(), null === (Yb = Fb.current[(Lb + Qb + Ab.length) % Ab.length]) || void 0 === Yb || Yb.focus())
              })(bb, Yb)
            },
            onClick: () => {
              Qb(bb)
            },
            children: [(0, fb.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, fb.jsx)(rb.b, {
                name: mb[bb]
              })
            }), (0, fb.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, fb.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Vb(`worldSocial:${bb}`)
              }), (0, fb.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Vb(`worldSocial:${bb}Description`)
              })]
            })]
          }, bb)
        }))
      })
    }
  },
  40282: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb
    });
    var Yb = Qb(1477),
      Vb = Qb(4655),
      Hb = Qb(5878),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        pF: Lb,
        children: Qb,
        ...rb
      } = bb;
      const {
        t: fb
      } = (0, Yb.F)();
      return (0, Sb.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Lb.onChange(!Lb.on)
        },
        children: (0, Sb.jsx)(Vb.h, {
          ...rb,
          opensProfileCard: !1,
          children: (0, Sb.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: bb => {
              bb.stopPropagation()
            },
            children: [Qb, (0, Sb.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Sb.jsx)(Hb.c, {
                checked: Lb.on,
                disabled: !1,
                ariaLabel: fb("worldSocial:letJoin", {
                  playerName: rb.playerSocialPreview.name
                }),
                onChange: bb => {
                  Lb.onChange(bb.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  40269: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Tb
    });
    var Yb = Qb(73),
      Vb = Qb(1477),
      Hb = Qb(2033),
      Sb = Qb(111),
      rb = Qb(23),
      fb = Qb(1852),
      mb = Qb(4687),
      Ab = Qb(5786),
      Fb = Qb(36664),
      wb = Qb(1811),
      Xb = Qb(1729),
      Gb = Qb(1569);

    function Tb(bb) {
      let {
        worldCode: Lb,
        message: Qb,
        discordInvite: Tb
      } = bb;
      const {
        t: kb
      } = (0, Vb.F)(), {
        isTouchScreen: ib
      } = (0, rb.m)(["isTouchScreen"]), ab = Sb.featureFlags.canUseInviteLinks, lb = (0, Fb.h)(ab && null === Qb), [Nb, sb] = (0, mb.k)(), xb = (0, Yb.useRef)(null);
      if (null !== Qb) return (0, Gb.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Gb.jsx)(Xb.b, {
          name: "lock"
        }), (0, Gb.jsx)("span", {
          children: Qb
        })]
      });
      const zb = ab ? lb : Lb,
        Pb = ib && ab && (0, mb.c)();
      return (0, Gb.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!ab && (0, Gb.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: kb("worldSocial:worldCode")
        }), (0, Gb.jsx)("input", {
          ref: xb,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== zb && void 0 !== zb ? zb : "",
          "aria-label": kb(ab ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: bb => {
            bb.currentTarget.select()
          }
        }), (0, Gb.jsxs)(wb.e, {
          className: "WorldSocialCopy",
          disabled: null === zb,
          onClick: () => {
            null !== zb && (0, mb.g)(zb, {
              useShareSheet: Pb,
              onOutcome: bb => {
                if ((0, fb.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== bb || ab ? bb : "code"
                  }), "copied" === bb) sb();
                else if ("failed" === bb) {
                  var Lb;
                  null === (Lb = xb.current) || void 0 === Lb || Lb.focus(), Hb.h.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, Gb.jsx)(Xb.b, {
            name: Nb ? "check" : Pb ? "up-from-bracket" : "copy"
          }), " ", kb(Nb ? "general:copied" : Pb ? "worldSocial:share" : "general:copy")]
        }), Tb && (0, Gb.jsxs)(wb.e, {
          className: "WorldSocialCopy",
          onClick: Ab.openDiscordInvite,
          children: [(0, Gb.jsx)(Xb.b, {
            name: "user-plus"
          }), " ", kb("general:invite")]
        })]
      })
    }
  },
  40278: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Xb,
      h: () => wb,
      j: () => Fb
    });
    var Yb = Qb(717),
      Vb = Qb(1477),
      Hb = Qb(2028),
      Sb = Qb(4655),
      rb = Qb(4343),
      fb = Qb(1811),
      mb = Qb(40282),
      Ab = Qb(1569);

    function Fb(bb, Lb) {
      var Qb;
      return {
        isError: !1,
        name: bb,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Lb && void 0 !== Lb ? Lb : {},
        nameColour: null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.nameColour) && void 0 !== Qb ? Qb : Yb.d,
        location: {
          status: "offline"
        }
      }
    }

    function wb(bb) {
      let {
        player: Lb,
        isFriend: Qb = !1,
        status: Yb,
        showLocation: fb = void 0 === Yb,
        pF: Fb,
        onSendFriendRequest: wb,
        actions: Xb,
        zIndex: Gb
      } = bb;
      const {
        t: Tb
      } = (0, Vb.F)();
      let kb = Yb;
      null !== Fb && void 0 !== Fb && Fb.on && (kb = (0, Ab.jsxs)(Ab.Fragment, {
        children: [null !== Yb && void 0 !== Yb ? Yb : (0, Ab.jsx)(rb.b, {
          socialPreview: Lb
        }), (0, Ab.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Tb("worldSocial:canJoin")]
        })]
      }));
      const ib = {
        playerSocialPreview: Lb,
        isFriend: Qb,
        hideFriendBadge: !0,
        onFriendRemoved: Qb ? bb => {
          Hb.b.removeFriendFromState(bb)
        } : void 0,
        status: kb,
        showLocation: fb,
        onSendFriendRequest: wb,
        zIndex: Gb
      };
      return Fb ? (0, Ab.jsx)(mb.e, {
        ...ib,
        pF: Fb,
        children: Xb
      }) : (0, Ab.jsx)(Sb.h, {
        ...ib,
        opensProfileCard: !1,
        children: Xb || void 0
      })
    }

    function Xb(bb) {
      let {
        row: Lb,
        pF: Qb,
        canInvite: Yb,
        invited: Hb,
        onInvite: Sb,
        zIndex: rb
      } = bb;
      const {
        t: mb
      } = (0, Vb.F)(), Fb = "online" === Lb.place ? fb.e : fb.f;
      return (0, Ab.jsx)(wb, {
        player: Lb.friend,
        isFriend: !0,
        status: "here" === Lb.place ? mb("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        pF: Qb,
        zIndex: rb,
        actions: Yb && (0, Ab.jsx)(Fb, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Hb,
          onClick: Sb,
          ariaLabel: `${mb("worldSocial:invite")} ${Lb.friend.name}`,
          children: mb(Hb ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  40257: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      g: () => Sb,
      i: () => mb
    });
    var Yb = Qb(73),
      Vb = Qb(6168),
      Hb = Qb(2033);

    function Sb(bb) {
      const Lb = {
        lobbyName: bb,
        answer: null,
        response: Vb.d.getSocialSettings(bb)
      };
      return Lb.response.then((bb => {
        Lb.answer = bb
      })), Lb
    }
    const rb = new Map;

    function fb(bb) {
      rb.set(bb.lobbyName, bb)
    }

    function mb(bb) {
      const [Lb] = (0, Yb.useState)((() => function(bb) {
        var Lb;
        const Qb = null !== (Lb = rb.get(bb)) && void 0 !== Lb ? Lb : null;
        return null !== Qb && void 0 !== Qb && Qb.answer && "error" in Qb.answer ? null : Qb
      }(bb))), [Qb, Sb] = (0, Yb.useState)((() => null !== Lb && void 0 !== Lb && Lb.answer && "settings" in Lb.answer ? Lb.answer.settings : null)), [fb, mb] = (0, Yb.useState)(!0), [Ab, Fb] = (0, Yb.useState)(null !== Qb), wb = (0, Yb.useRef)(Qb);
      wb.current = Qb;
      const Xb = (0, Yb.useRef)(0),
        Gb = (0, Yb.useRef)(0),
        Tb = (0, Yb.useRef)(!1),
        kb = (0, Yb.useRef)(!0),
        ib = (0, Yb.useCallback)((async Lb => {
          const Qb = ++Xb.current,
            Yb = await (null !== Lb && void 0 !== Lb ? Lb : Vb.d.getSocialSettings(bb));
          kb.current && Qb === Xb.current && (Fb(!0), mb(!1), "error" in Yb || Sb(Yb.settings))
        }), [bb]),
        ab = (0, Yb.useCallback)((() => {
          mb(!0), ib()
        }), [ib]),
        lb = (0, Yb.useCallback)((() => {
          Gb.current > 0 ? Tb.current = !0 : ib()
        }), [ib]);
      (0, Yb.useEffect)((() => (kb.current = !0, rb.delete(bb), mb(!0), ib(null === Lb || void 0 === Lb ? void 0 : Lb.response), () => {
        kb.current = !1
      })), [ib, bb, Lb]);
      const Nb = bb => {
        Xb.current++, mb(!1), wb.current = bb, Sb(bb)
      };
      return {
        settings: Qb,
        loading: fb,
        answered: Ab,
        retry: ab,
        refresh: lb,
        change: async function(Lb, Qb) {
          let {
            quiet: Yb = !1,
            onAnswer: Sb
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const rb = wb.current;
          if (null === rb) return !1;
          Nb(Qb(rb)), Gb.current > 0 && (Tb.current = !0), Gb.current++;
          const fb = await Vb.d.setSocialSettings(bb, Lb);
          Gb.current--;
          const mb = !("error" in fb);
          if (!kb.current) return mb;
          if (null === Sb || void 0 === Sb || Sb(fb), Yb);
          else if ("error" in fb) Hb.h.showMessage({
            translationKey: fb.error
          });
          else
            for (const bb of fb.notFound) Hb.h.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: bb
              }
            });
          if (Gb.current > 0) return mb;
          const Ab = Tb.current;
          return Tb.current = !1, !Ab && "settings" in fb ? Nb(fb.settings) : (Ab || Nb(rb), ib()), mb
        }
      }
    }
  },
  40294: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      f: () => Hb
    });
    var Yb = Qb(725);
    const Vb = new Map;

    function Hb(bb, Lb) {
      var Qb;
      const Yb = null !== (Qb = Vb.get(bb)) && void 0 !== Qb ? Qb : new Map;
      Yb.set(Lb, Date.now()), Vb.set(bb, Yb)
    }

    function Sb(bb) {
      const Lb = Vb.get(bb);
      if (!Lb) return [];
      const Qb = Date.now();
      for (const [Vb, Hb] of Lb) Qb - Hb >= Yb.u && Lb.delete(Vb);
      return [...Lb.keys()]
    }
  },
  40262: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      const Qb = Lb.toLowerCase();
      for (const Yb of bb)
        if (Yb.toLowerCase() === Qb) return !0;
      return !1
    }

    function Vb(bb, Lb, Qb) {
      const Vb = [],
        Hb = [],
        Sb = [];
      for (const rb of bb) !rb.isError && rb.name && ("inGame" === rb.location.status && rb.location.inLobbyName === Lb || Yb(Qb, rb.name) ? Hb.push({
        friend: rb,
        place: "here"
      }) : "offline" === rb.location.status ? Sb.push({
        friend: rb,
        place: "offline"
      }) : Vb.push({
        friend: rb,
        place: "online"
      }));
      return [...Vb, ...Hb, ...Sb]
    }

    function Hb(bb, Lb, Qb) {
      const Vb = [],
        Hb = bb.flatMap((bb => "here" === bb.place ? [bb.friend.name] : []));
      for (const Sb of [...Hb, ...Lb]) Yb(Vb, Sb) || Yb(Qb, Sb) || Vb.push(Sb);
      return Vb
    }

    function Sb(bb, Lb) {
      return null === bb || void 0 === bb || !bb.canManage || Yb(bb.whitelist, Lb) ? "none" : "whitelist" === bb.visibility ? "required" : "quiet"
    }

    function rb(bb) {
      if (null === bb) return !0;
      const {
        visibility: Lb
      } = bb;
      return "public" === Lb || "unlisted" === Lb || "whitelist" === Lb && bb.canManage
    }

    function fb(bb, Lb, Qb) {
      if (Qb) {
        const Qb = Lb.filter((Lb => !Yb(bb.whitelist, Lb)));
        return {
          ...bb,
          whitelist: [...bb.whitelist, ...Qb]
        }
      }
      return {
        ...bb,
        whitelist: bb.whitelist.filter((bb => !Yb(Lb, bb)))
      }
    }

    function mb(bb, Lb) {
      const Qb = [];
      for (let Yb = 0; Yb < bb.length; Yb += Lb) Qb.push(bb.slice(Yb, Yb + Lb));
      return Qb
    }
    Qb.d(Lb, {
      b: () => rb,
      d: () => Hb,
      h: () => Vb,
      i: () => Yb,
      m: () => mb,
      p: () => Sb,
      r: () => fb
    })
  },
  40528: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb
    });
    var Yb = Qb(73),
      Vb = Qb(3813);

    function Hb() {
      const bb = (0, Vb.j)("lobbyLeaderboardInfo");
      return (0, Yb.useMemo)((() => function(bb) {
        if (null === bb) return null;
        const Lb = Object.entries(bb),
          Qb = Lb.filter((bb => {
            let [, Lb] = bb;
            return void 0 !== Lb
          }));
        if (Qb.length === Lb.length) return bb;
        const Yb = Object.fromEntries(Qb),
          Vb = Object.keys(bb).filter((bb => !Object.hasOwn(Yb, bb)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Vb.join(", ")}`), Yb
      }(bb)), [bb])
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);