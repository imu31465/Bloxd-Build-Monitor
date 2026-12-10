export const id = 317;
export const ids = [317];
export const modules = {
  42463: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      LobbyManageView: () => pW
    });
    var mr = or(68),
      xr = or(1776),
      Vr = or(40804),
      Zr = or(3967),
      dr = or(3971),
      Rr = or(3951),
      gr = or(40329);

    function Xr() {
      const [rr, Wr] = (0, mr.useState)(new Map);
      return {
        get: Wr => rr.get(Wr),
        hold: (0, mr.useCallback)(((rr, or, mr) => {
          Wr((Wr => new Map(Wr).set(rr, or))), mr.then((() => {
            Wr((Wr => {
              const or = new Map(Wr);
              return or.delete(rr), or
            }))
          }))
        }), [])
      }
    }
    var nr = or(1247),
      Sr = or.n(nr),
      Er = or(1329),
      Br = or(1644),
      Nr = or(1743),
      Ur = or(5002),
      zr = or(4618),
      Dr = or(5761);
    var pr = or(2376),
      Kr = or(1733),
      Lr = or(40336),
      lr = or(4895),
      Qr = or(5006),
      Fr = or(40582),
      ar = or(5452),
      Cr = or(423);

    function Ar(rr, Wr, or) {
      return Wr.map((Wr => {
        if ("string" === typeof Wr) return Wr;
        const mr = "str" in Wr ? Wr.str : Wr;
        return "string" === typeof mr ? mr : "entityName" in mr ? mr.entityName : "translationKey" in mr ? rr(mr.translationKey, (0, Er.n)(mr.params, or)) : ""
      })).join("")
    }

    function fr(rr, Wr, or, mr, xr) {
      return xr - mr < 6e4 ? rr(`${or}JustNow`) : rr(or, {
        time: (0, Cr.hb)((0, Er.l)(Wr, or), mr, xr)
      })
    }
    var wr = or(2286),
      Or = or(2016),
      kr = or(1425);

    function hr(rr) {
      let {
        status: Wr
      } = rr;
      return (0, kr.jsx)("span", {
        className: Sr()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Wr.ok
        }),
        children: (0, kr.jsx)(wr.d, {
          text: Wr.text
        })
      })
    }

    function cr(rr) {
      let {
        names: Wr,
        cap: or,
        filterFrom: xr,
        moreLabel: Vr,
        reveal: Zr = null,
        renderRow: dr
      } = rr;
      const {
        t: Rr
      } = (0, Er.v)(), [gr, Xr] = (0, mr.useState)(!1), [nr, Sr] = (0, mr.useState)(""), Nr = gr || null !== Zr && Wr.indexOf(Zr) >= or, zr = (Nr || Wr.length <= or) && null !== xr && Wr.length > xr, Dr = nr.trim().toLowerCase();
      let pr = Nr ? Wr : Wr.slice(0, or);
      return zr && "" !== Dr && (pr = pr.filter((rr => rr.toLowerCase().includes(Dr)))), (0, kr.jsxs)(kr.Fragment, {
        children: [zr && (0, kr.jsx)(Or.e, {
          className: "LobbyManageFilter",
          placeholderText: Rr("lobbyManage:findName"),
          ariaLabel: Rr("lobbyManage:findName"),
          onValueChange: rr => {
            Sr(rr)
          }
        }), pr.length > 0 && (0, kr.jsx)("div", {
          className: "PlayerRows",
          children: pr.map(((rr, Wr) => dr(rr, pr.length - Wr)))
        }), !Nr && Wr.length > or && (0, kr.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, kr.jsx)(Ur.c, {
            label: (0, kr.jsxs)(kr.Fragment, {
              children: [Vr, " ", (0, kr.jsx)(Br.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Xr(!0)
            }
          })
        })]
      })
    }

    function br(rr) {
      let {
        value: Wr,
        placeholder: or,
        ariaLabel: xr,
        maxLength: Vr,
        wide: Zr = !1,
        onSave: dr
      } = rr;
      const Rr = (0, mr.useRef)(null),
        [gr, Xr] = (0, mr.useState)(0),
        nr = (0, mr.useRef)(!0),
        Er = (0, mr.useRef)(null),
        Br = (0, mr.useRef)({
          value: Wr,
          onSave: dr
        });
      Br.current = {
        value: Wr,
        onSave: dr
      };
      const Nr = () => {
        const rr = Er.current;
        Er.current = null, null !== rr && rr !== Br.current.value && Br.current.onSave(rr).then((() => {
          nr.current && Xr((rr => rr + 1))
        }))
      };
      return (0, mr.useEffect)((() => {
        null === Er.current && Rr.current && (Rr.current.value = Wr)
      }), [Wr, gr]), (0, mr.useEffect)((() => () => {
        nr.current = !1, Nr()
      }), []), (0, kr.jsx)("div", {
        className: Sr()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Zr
        }),
        onBlur: Nr,
        children: (0, kr.jsx)(Or.e, {
          domRef: Rr,
          defaultValue: Wr,
          placeholderText: or,
          ariaLabel: xr,
          maxLength: Vr,
          onValueChange: rr => {
            Er.current = rr
          },
          onEnter: Nr
        })
      })
    }
    const Gr = ["mod", "coOwner"],
      tr = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function er(rr) {
      var Wr, or, Vr;
      let {
        name: Zr,
        place: dr,
        openedIn: Rr,
        isYou: gr,
        manage: nr,
        hiddenNames: Sr,
        zIndex: Nr
      } = rr;
      const {
        t: Ur,
        selectedLanguage: zr
      } = (0, Er.v)(), [Dr, pr] = (0, mr.useState)(null), {
        state: Cr
      } = nr, wr = `player:${Zr}`, Or = (0, Lr.j)(dr, null !== Cr.gamemodes), cr = nr.statusOf(wr), br = nr.isPending(wr), er = Xr(), Ir = Date.now(), vr = rr => {
        var Wr, or;
        return null !== (Wr = null === (or = (rr => Cr.roles.find((Wr => Wr.role === rr)))(rr)) || void 0 === or ? void 0 : or.label) && void 0 !== Wr ? Wr : rr
      }, Mr = rr => {
        const Wr = tr[rr];
        return void 0 === Wr ? void 0 : Ur(Wr)
      }, Jr = "here" === dr.section || "away" === dr.section ? dr.player : null, qr = null !== (Wr = er.get("role")) && void 0 !== Wr ? Wr : null === Jr || void 0 === Jr ? void 0 : Jr.role, Hr = "here" === dr.section ? dr.player.id : null, {
        playerSocialPreview: ur,
        isFriend: Tr
      } = null === Hr ? {
        playerSocialPreview: (0, Fr.e)(Zr, null),
        isFriend: !1
      } : (0, Qr.g)(Hr, Zr), Yr = function() {
        nr.send(...arguments)
      }, sr = (rr, Wr) => {
        er.hold("role", rr, nr.send({
          type: "setRole",
          name: Zr,
          role: rr
        }, wr, Wr))
      };
      let yr = null;
      if ("ban" === (null === Dr || void 0 === Dr ? void 0 : Dr.kind)) yr = Ur("lobbyManageEntry:banConfirm", {
        playerName: Zr
      });
      else if ("role" === (null === Dr || void 0 === Dr ? void 0 : Dr.kind)) {
        var ir;
        yr = `${Ur("lobbyManage:roleConfirm",{playerName:Zr,role:vr(Dr.role)})} ${null!==(ir=Mr(Dr.role))&&void 0!==ir?ir:""}`
      } else if (cr) yr = (0, kr.jsx)(hr, {
        status: cr
      });
      else if (gr) yr = Ur("lobbyManage:you");
      else if ("here" === dr.section) "none" === dr.player.role && Ir - dr.player.at < 6e5 && (yr = fr(Ur, zr.code, "lobbyManage:joinedAgo", dr.player.at, Ir));
      else if ("away" === dr.section) {
        if (dr.player.at > 0) {
          const rr = "kicked" === dr.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          yr = fr(Ur, zr.code, rr, dr.player.at, Ir)
        }
      } else "banned" === dr.section ? null !== dr.bannedAt && (yr = fr(Ur, zr.code, "lobbyManage:bannedAgo", dr.bannedAt, Ir)) : "banned" === Rr && (yr = Ur("lobbyManageEntry:unbanned"));
      return (0, kr.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Zr,
        children: (0, kr.jsxs)(lr.h, {
          playerSocialPreview: ur,
          isFriend: Tr,
          status: yr,
          opensProfileCard: !gr && (0, Qr.i)(!0, Zr, Sr),
          zIndex: Nr,
          children: [null !== Dr && (0, kr.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === Dr.kind && (0, kr.jsxs)(Kr.T, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                pr(null), Yr({
                  type: "ban",
                  name: Zr
                }, wr)
              },
              children: [(0, kr.jsx)(Br.e, {
                name: "gavel"
              }), (0, kr.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Ur("lobbyManageEntry:ban")
              })]
            }), "role" === Dr.kind && (0, kr.jsx)(Kr.e, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: Dr.role
              },
              onClick: () => {
                pr(null), sr(Dr.role)
              },
              children: Ur("lobbyManage:makeRole", {
                role: vr(Dr.role)
              })
            }), (0, kr.jsx)(Kr.g, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                pr(null)
              },
              children: Ur("general:cancel")
            })]
          }), null === Dr && (0, kr.jsxs)(kr.Fragment, {
            children: [(0, kr.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Or.gamemode && null !== Jr && (0, kr.jsx)(ar.e, {
                options: (null !== (or = Cr.gamemodes) && void 0 !== or ? or : []).map((rr => ({
                  value: rr.value,
                  label: Ar(Ur, rr.label, Sr)
                }))),
                value: null !== (Vr = er.get("gamemode")) && void 0 !== Vr ? Vr : Jr.gamemode,
                disabled: br,
                revealOnOpen: !0,
                onChange: rr => {
                  (0, xr.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: rr.value
                  }), er.hold("gamemode", rr.value, nr.send({
                    type: "setGamemode",
                    name: Zr,
                    gamemode: rr.value
                  }, wr))
                }
              }), Or.roles.length > 0 && null !== Jr && (0, kr.jsx)(ar.e, {
                options: [...Cr.roles].reverse().filter((rr => Or.roles.includes(rr.role))).map((rr => ({
                  value: rr.role,
                  label: rr.label
                }))),
                value: "none" === qr ? void 0 : qr,
                placeholder: Ur("lobbyManageEntry:giveRole"),
                disabled: br,
                revealOnOpen: !0,
                onChange: rr => {
                  var Wr;
                  (Wr = rr.value) !== (null === Jr || void 0 === Jr ? void 0 : Jr.role) && (Gr.includes(Wr) ? pr({
                    kind: "role",
                    role: Wr
                  }) : ((0, xr.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Wr
                  }), sr(Wr, Mr(Wr))))
                }
              }), null !== Or.fixedRole && (0, kr.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: vr(Or.fixedRole)
              })]
            }), (0, kr.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Or.kick && (0, kr.jsxs)(Kr.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Ur("lobbyManageEntry:kick")} ${Zr}`,
                disabled: br,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Yr({
                    type: "kick",
                    name: Zr
                  }, wr)
                },
                children: [(0, kr.jsx)(Br.e, {
                  name: "person-falling-burst"
                }), (0, kr.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ur("lobbyManageEntry:kick")
                })]
              }), Or.ban && (0, kr.jsxs)(Kr.X, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Ur("lobbyManageEntry:ban")} ${Zr}`,
                disabled: br,
                padDestructive: !0,
                onClick: () => {
                  pr({
                    kind: "ban"
                  })
                },
                children: [(0, kr.jsx)(Br.e, {
                  name: "gavel"
                }), (0, kr.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ur("lobbyManageEntry:ban")
                })]
              }), Or.unban && (0, kr.jsxs)(Kr.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Ur("lobbyManageEntry:unban")} ${Zr}`,
                disabled: br,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Yr({
                    type: "unban",
                    name: Zr
                  }, wr)
                },
                children: [(0, kr.jsx)(Br.e, {
                  name: "user-unlock"
                }), (0, kr.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ur("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function Ir(rr) {
      var Wr, or, xr, Vr;
      let {
        manage: Zr,
        focusRequest: dr,
        onFocused: Rr
      } = rr;
      const {
        t: gr
      } = (0, Er.v)(), Xr = (0, pr.j)("players"), nr = (0, pr.j)("hiddenPlayerNames"), Sr = (0, mr.useRef)(null), {
        state: Nr
      } = Zr, zr = null === Xr.localId ? null : null !== (Wr = null === (or = Xr.byId[Xr.localId]) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : null, [Dr] = (0, mr.useState)((() => (0, Lr.u)(Nr, zr))), lr = (0, Lr.n)(Dr, Nr, zr), [Qr, Fr] = (0, mr.useState)(!1), ar = (0, Lr.h)(Nr, zr), Cr = Zr.statusOf("kickAll");
      (0, mr.useEffect)((() => {
        var rr, Wr;
        if (null === dr) return;
        const or = null === (rr = Sr.current) || void 0 === rr ? void 0 : rr.querySelector(`[data-lobby-manage-row="${CSS.escape(dr.name)}"]`);
        null === or || void 0 === or || or.scrollIntoView({
          block: "center"
        }), null === or || void 0 === or || null === (Wr = or.querySelector(".ProfilePreview")) || void 0 === Wr || Wr.focus({
          preventScroll: !0
        }), Rr(dr.seq)
      }), [null === dr || void 0 === dr ? void 0 : dr.seq]);
      const Ar = rr => (Wr, or) => (0, kr.jsx)(er, {
        name: Wr,
        place: (0, Lr.e)(Nr, Wr),
        openedIn: rr,
        isYou: Wr === zr,
        manage: Zr,
        hiddenNames: nr,
        zIndex: or
      }, Wr);
      return (0, kr.jsxs)("div", {
        ref: Sr,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [lr.here.length > 0 && (0, kr.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, kr.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, kr.jsx)(Ur.c, {
              label: gr("lobbyManage:here"),
              meta: Nr.here.length
            }), ar >= Lr.q && !Qr && (0, kr.jsxs)(Kr.X, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Zr.isPending("kickAll"),
              onClick: () => {
                Fr(!0)
              },
              children: [(0, kr.jsx)(Br.e, {
                name: "person-falling-burst"
              }), " ", gr("lobbyManage:kickAll")]
            })]
          }), Qr && ar >= Lr.q && (0, kr.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, kr.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: gr("lobbyManage:kickAllConfirm", {
                count: ar
              })
            }), (0, kr.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, kr.jsx)(Kr.T, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Fr(!1), Zr.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: gr("lobbyManage:kickAll")
              }), (0, kr.jsx)(Kr.g, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Fr(!1)
                },
                children: gr("general:cancel")
              })]
            })]
          }), Cr && (0, kr.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, kr.jsx)(hr, {
              status: Cr
            })
          }), (0, kr.jsx)(cr, {
            names: lr.here,
            cap: lr.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: Ar("here")
          })]
        }), lr.away.length > 0 && (0, kr.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, kr.jsx)(Ur.c, {
            label: gr("lobbyManage:notHere"),
            meta: lr.away.length
          }), (0, kr.jsx)(cr, {
            names: lr.away,
            cap: 5,
            filterFrom: null,
            moreLabel: gr("lobbyManage:allCount", {
              count: lr.away.length
            }),
            reveal: null !== (xr = null === dr || void 0 === dr ? void 0 : dr.name) && void 0 !== xr ? xr : null,
            renderRow: Ar("away")
          })]
        }), lr.banned.length > 0 && (0, kr.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, kr.jsx)(Ur.c, {
            label: gr("lobbyManage:banned"),
            meta: lr.banned.length
          }), (0, kr.jsx)(cr, {
            names: lr.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: gr("lobbyManage:allCount", {
              count: lr.banned.length
            }),
            reveal: null !== (Vr = null === dr || void 0 === dr ? void 0 : dr.name) && void 0 !== Vr ? Vr : null,
            renderRow: Ar("banned")
          })]
        })]
      })
    }
    var vr = or(6364),
      Mr = or(1928),
      Jr = or(40553),
      qr = or(40574),
      Hr = or(40566),
      ur = or(40559),
      Tr = or(2694),
      Yr = or(40589),
      sr = or(40593);

    function yr(rr) {
      const Wr = new Set;
      for (const or of rr) Wr.add(or.toLowerCase());
      return Wr
    }

    function ir(rr) {
      var Wr, or;
      let {
        state: xr,
        lobbyName: Vr,
        listed: Zr,
        isListed: dr,
        hK: Rr,
        mw: gr,
        statusOf: Xr
      } = rr;
      const {
        t: nr,
        selectedLanguage: Sr
      } = (0, Er.v)(), Br = (0, Mr.k)(), Nr = (0, pr.j)("players"), zr = null === Nr.localId ? null : null !== (Wr = null === (or = Nr.byId[Nr.localId]) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : null, Dr = (0, mr.useMemo)((() => (0, ur.h)(Br.friends, Vr, xr.here.map((rr => rr.name)))), [Br.friends, Vr, xr.here]), Kr = new Map(Dr.map((rr => [rr.friend.name.toLowerCase(), rr]))), Lr = function(rr) {
        let {
          refused: Wr,
          listed: or,
          here: mr,
          friends: xr,
          excluded: Vr
        } = rr;
        const Zr = yr(Vr),
          dr = rr => rr.filter((rr => {
            const Wr = rr.toLowerCase();
            return !Zr.has(Wr) && (Zr.add(Wr), !0)
          }));
        return {
          added: [],
          refused: dr(Wr),
          listed: dr(or),
          suggested: dr([...mr, ...xr])
        }
      }({
        refused: xr.refused.map((rr => rr.name)),
        listed: Zr,
        here: xr.here.map((rr => rr.name)),
        friends: Dr.flatMap((rr => "here" === rr.place ? [] : [rr.friend.name])),
        excluded: [...null === zr ? [] : [zr], ...[...xr.here, ...xr.away].flatMap((rr => "none" === rr.role || (0, ur.k)(Zr, rr.name) ? [] : [rr.name]))]
      }), [lr] = (0, mr.useState)(Lr), [ar, Cr] = (0, mr.useState)([]), Ar = function(rr, Wr, or) {
        const mr = yr(or),
          xr = yr([...or, ...rr.refused, ...rr.listed, ...rr.suggested]),
          Vr = or => [...rr[or].filter((rr => !mr.has(rr.toLowerCase()))), ...Wr[or].filter((rr => {
            const Wr = rr.toLowerCase();
            return !xr.has(Wr) && (xr.add(Wr), !0)
          }))];
        return {
          added: [...or],
          refused: Vr("refused"),
          listed: Vr("listed"),
          suggested: Vr("suggested")
        }
      }(lr, Lr, ar), wr = (rr, Wr) => {
        var or, mr;
        const Vr = rr.toLowerCase(),
          Zr = Kr.get(Vr),
          gr = xr.here.find((rr => rr.name.toLowerCase() === Vr)),
          Er = xr.refused.find((rr => rr.name.toLowerCase() === Vr)),
          Br = null !== (or = null === Xr || void 0 === Xr ? void 0 : Xr(rr)) && void 0 !== or ? or : null;
        let Nr = null;
        Br ? Nr = (0, kr.jsx)(hr, {
          status: Br
        }) : Er ? Nr = fr(nr, Sr.code, "lobbyManage:triedToJoinAgo", Er.at, Date.now()) : Zr && gr ? Nr = nr("lobbyManage:friendHere") : Zr ? Nr = "online" === Zr.place ? nr("lobbyManage:friendOnline") : nr("lobbyManage:friend") : gr && (Nr = nr("lobbyManage:hereStatus"));
        let Ur = null !== (mr = null === Zr || void 0 === Zr ? void 0 : Zr.friend) && void 0 !== mr ? mr : (0, Fr.e)(rr, null);
        return !Zr && null !== gr && void 0 !== gr && gr.id && (Ur = (0, Qr.g)(gr.id, gr.name).playerSocialPreview), (0, kr.jsx)(Yr.b, {
          playerSocialPreview: Ur,
          isFriend: void 0 !== Zr,
          hideFriendBadge: !0,
          status: Nr,
          zIndex: Wr,
          yn: {
            on: dr(rr),
            onChange: Wr => {
              Rr(rr, Wr)
            }
          }
        }, Vr)
      }, Or = [...Ar.added, ...Ar.refused];
      return (0, kr.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, kr.jsx)(Ur.c, {
          label: nr("worldSocial:whitelist"),
          meta: Zr.length
        }), (0, kr.jsx)(sr.c, {
          label: nr("lobbyManage:add"),
          icon: "user-check",
          placeholder: nr("socialBar:enterPlayerName"),
          onSubmit: async rr => {
            const Wr = await gr(rr);
            return Wr.ok && Cr((Wr => [rr, ...Wr])), Wr
          }
        }), Or.length > 0 && (0, kr.jsx)("div", {
          className: "PlayerRows",
          children: Or.map(((rr, Wr) => wr(rr, Or.length - Wr)))
        }), (0, kr.jsx)(cr, {
          names: Ar.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: nr("lobbyManage:allOnWhitelist", {
            count: Ar.listed.length
          }),
          renderRow: wr
        }), (0, kr.jsx)(cr, {
          names: Ar.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: nr("lobbyManage:allCount", {
            count: Ar.suggested.length
          }),
          renderRow: wr
        })]
      })
    }

    function Pr(rr) {
      let {
        manage: Wr,
        listing: or
      } = rr;
      const {
        t: mr
      } = (0, Er.v)(), Vr = (rr, or) => ((0, xr.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: rr
      }), Wr.send({
        type: "setListing",
        field: rr,
        value: or
      }, `listing:${rr}`)), Zr = rr => {
        const or = Wr.statusOf(`listing:${rr}`);
        return or && !or.ok && (0, kr.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, kr.jsx)(hr, {
            status: or
          })
        })
      };
      return (0, kr.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, kr.jsx)(Ur.c, {
          label: mr("lobbyManage:inWorldsList")
        }), (0, kr.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, kr.jsx)("div", {
            className: "SliderText",
            children: mr("lobbyManage:description")
          }), (0, kr.jsx)(br, {
            value: or.description,
            ariaLabel: mr("lobbyManage:description"),
            wide: !0,
            onSave: rr => Vr("description", rr)
          })]
        }), Zr("description"), (0, kr.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, kr.jsx)("div", {
            className: "SliderText",
            children: mr("lobbyManage:emojis")
          }), (0, kr.jsx)(br, {
            value: or.emojis,
            ariaLabel: mr("lobbyManage:emojis"),
            onSave: rr => Vr("emojis", rr)
          })]
        }), Zr("emojis"), (0, kr.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, kr.jsx)("div", {
            className: "SliderText",
            children: mr("lobbyManage:colour")
          }), (0, kr.jsx)(jr, {
            value: or.colour,
            ariaLabel: mr("lobbyManage:colour"),
            onSave: rr => {
              Vr("colour", rr)
            }
          })]
        }), Zr("colour")]
      })
    }

    function jr(rr) {
      let {
        value: Wr,
        ariaLabel: or,
        onSave: xr
      } = rr;
      const Vr = (0, mr.useRef)(null),
        Zr = (0, mr.useRef)({
          value: Wr,
          onSave: xr
        });
      Zr.current = {
        value: Wr,
        onSave: xr
      };
      const dr = (0, mr.useRef)(null),
        Rr = (0, mr.useRef)(!1),
        gr = rr => {
          Rr.current && rr.value !== Zr.current.value && rr.value !== dr.current && (dr.current = rr.value, Zr.current.onSave(rr.value))
        };
      return (0, mr.useEffect)((() => {
        Vr.current && document.activeElement !== Vr.current && (Vr.current.value = Wr)
      }), [Wr]), (0, mr.useEffect)((() => {
        const rr = Vr.current,
          Wr = () => {
            gr(rr)
          };
        return rr.addEventListener("change", Wr), () => {
          rr.removeEventListener("change", Wr), gr(rr)
        }
      }), []), (0, kr.jsx)("input", {
        ref: Vr,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Wr,
        "aria-label": or,
        onInput: () => {
          Rr.current = !0
        },
        onBlur: rr => {
          gr(rr.currentTarget)
        }
      })
    }

    function rW(rr) {
      let {
        manage: Wr
      } = rr;
      const {
        lobbyName: or,
        shownLobbyName: mr
      } = (0, pr.j)("connectedGame");
      return Wr.state.you.canSetVisibility && null !== or ? (0, kr.jsx)(oW, {
        manage: Wr,
        lobbyName: or,
        worldCode: null !== mr && void 0 !== mr ? mr : or
      }, or) : (0, kr.jsx)(mW, {
        manage: Wr,
        lobbyName: null !== or && void 0 !== or ? or : ""
      })
    }

    function WW(rr) {
      return rr.map((rr => rr.toLowerCase())).sort().join(",")
    }

    function oW(rr) {
      var Wr;
      let {
        manage: or,
        lobbyName: Vr,
        worldCode: Zr
      } = rr;
      const {
        t: dr
      } = (0, Er.v)(), {
        settings: Rr,
        loading: gr,
        change: Xr,
        retry: nr,
        refresh: Sr
      } = (0, Jr.f)(Vr), Br = (0, Mr.k)(), {
        state: zr
      } = or, Dr = (0, mr.useRef)(Rr);
      Dr.current = Rr;
      const pr = WW(null !== (Wr = zr.whitelist) && void 0 !== Wr ? Wr : []),
        Lr = null !== zr.whitelist;
      (0, mr.useEffect)((() => {
        const rr = Dr.current;
        null !== rr && (rr.visibility !== zr.visibility || Lr && WW(rr.whitelist) !== pr) && Sr()
      }), [zr.visibility, pr, Lr, Sr]);
      const lr = async (rr, Wr) => {
        let or = null;
        return await Xr(rr, Wr, {
          quiet: !0,
          onAnswer: rr => {
            or = rr
          }
        }), or
      }, Qr = (rr, Wr) => {
        null !== Wr && "error" in Wr && or.showStatus(rr, {
          ok: !1,
          text: [dr(Wr.error)]
        })
      }, Fr = async rr => {
        if (null === Rr || rr === Rr.visibility) return;
        (0, xr.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: rr
        });
        const Wr = "whitelist" === rr ? (0, ur.f)((0, ur.h)(Br.friends, Vr, zr.here.map((rr => rr.name))), Tr.g.getRecentlyInvited(Vr), Rr.whitelist) : [],
          or = await lr({
            setVisibility: rr
          }, (Wr => ({
            ...Wr,
            visibility: rr
          })));
        Qr("mode", or), null === or || "error" in or || await (async rr => {
          for (const Wr of (0, ur.l)(rr, vr.B))
            if (!await Xr({
                whitelistAdd: Wr
              }, (rr => (0, ur.s)(rr, Wr, !0)))) return !1;
          return !0
        })(Wr)
      }, ar = (0, mr.useMemo)((() => {
        var rr;
        if (null === Rr) return [];
        const Wr = null !== (rr = zr.whitelist) && void 0 !== rr ? rr : [];
        return [...Wr.filter((rr => (0, ur.k)(Rr.whitelist, rr))), ...Rr.whitelist.filter((rr => !(0, ur.k)(Wr, rr)))]
      }), [Rr, zr.whitelist]), Cr = or.statusOf("mode");
      return (0, kr.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, kr.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, kr.jsx)(Ur.c, {
            label: dr("worldSocial:whoCanJoin")
          }), null === Rr && gr && (0, kr.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, kr.jsx)(Nr.d, {})
          }), null === Rr && !gr && (0, kr.jsx)(Kr.g, {
            className: "SmallTextLight",
            onClick: nr,
            children: dr("worldSocial:loadFailed")
          }), null !== Rr && (0, kr.jsx)(qr.d, {
            visibility: Rr.visibility,
            onPick: rr => {
              Fr(rr)
            }
          }), Cr && (0, kr.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, kr.jsx)(hr, {
              status: Cr
            })
          }), null !== Rr && "private" !== Rr.visibility && (0, kr.jsx)(Hr.c, {
            worldCode: Zr,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === Rr || void 0 === Rr ? void 0 : Rr.visibility) && (0, kr.jsx)(ir, {
          state: zr,
          lobbyName: Vr,
          listed: ar,
          isListed: rr => (0, ur.k)(Rr.whitelist, rr),
          hK: (rr, Wr) => {
            (0, xr.reportAnalyticsClick)(Wr ? {
              id: "lobby_manage.whitelist_add",
              value: "yn"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), lr(Wr ? {
              whitelistAdd: [rr]
            } : {
              whitelistRemove: rr
            }, (or => (0, ur.s)(or, [rr], Wr))).then((Wr => {
              Qr(`whitelist:${rr.toLowerCase()}`, Wr)
            }))
          },
          mw: async rr => {
            (0, xr.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Wr = await lr({
              whitelistAdd: [rr]
            }, (Wr => (0, ur.s)(Wr, [rr], !0)));
            return null === Wr ? {
              ok: !1,
              error: dr("worldSocial:changeFailed")
            } : "error" in Wr ? {
              ok: !1,
              error: dr(Wr.error)
            } : (0, ur.k)(Wr.notFound, rr) ? {
              ok: !1,
              error: dr("lobbyManage:noPlayerCalled", {
                playerName: rr
              })
            } : {
              ok: !0
            }
          },
          statusOf: rr => or.statusOf(`whitelist:${rr.toLowerCase()}`)
        }), "public" === (null === Rr || void 0 === Rr ? void 0 : Rr.visibility) && null !== zr.listing && (0, kr.jsx)(Pr, {
          manage: or,
          listing: zr.listing
        })]
      })
    }

    function mW(rr) {
      var Wr;
      let {
        manage: or,
        lobbyName: mr
      } = rr;
      const {
        t: Vr
      } = (0, Er.v)(), {
        state: Zr
      } = or, dr = Xr(), Rr = null !== (Wr = Zr.whitelist) && void 0 !== Wr ? Wr : [];
      return (0, kr.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, kr.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, kr.jsx)(Ur.c, {
            label: Vr("worldSocial:whoCanJoin")
          }), (0, kr.jsx)("div", {
            className: "LobbyManageModeText",
            children: Vr(`worldSocial:${Zr.visibility}`)
          })]
        }), "whitelist" === Zr.visibility && Zr.you.canEditWhitelist && (0, kr.jsx)(ir, {
          state: Zr,
          lobbyName: mr,
          listed: Rr,
          isListed: rr => {
            var Wr;
            return null !== (Wr = dr.get(rr.toLowerCase())) && void 0 !== Wr ? Wr : (0, ur.k)(Rr, rr)
          },
          hK: (rr, Wr) => {
            (0, xr.reportAnalyticsClick)(Wr ? {
              id: "lobby_manage.whitelist_add",
              value: "yn"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const mr = rr.toLowerCase();
            dr.hold(mr, Wr, or.send(Wr ? {
              type: "whitelistAdd",
              names: [rr]
            } : {
              type: "whitelistRemove",
              name: rr
            }, `whitelist:${mr}`))
          },
          mw: async rr => {
            (0, xr.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Wr = await or.send({
              type: "whitelistAdd",
              names: [rr]
            }, "whitelist-field");
            return Wr.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, kr.jsx)(wr.d, {
                text: Wr.message
              })
            }
          },
          statusOf: rr => or.statusOf(`whitelist:${rr.toLowerCase()}`)
        }), "public" === Zr.visibility && null !== Zr.listing && (0, kr.jsx)(Pr, {
          manage: or,
          listing: Zr.listing
        })]
      })
    }
    var xW = or(8896),
      VW = or(1618);
    const ZW = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const dW = (0, mr.memo)((function(rr) {
      var Wr;
      let {
        rule: or,
        value: mr,
        status: xr,
        pending: Vr,
        hiddenNames: Zr,
        I6: dr,
        onAction: Rr
      } = rr;
      const {
        t: gr
      } = (0, Er.v)(), Xr = rr => dr(or, rr), nr = (rr, Wr) => {
        Rr(or, rr, Wr)
      }, Sr = Ar(gr, or.label, Zr), Br = or.info ? Ar(gr, or.info, Zr) : void 0, Nr = or.placeholder ? Ar(gr, or.placeholder, Zr) : void 0, Ur = (null !== (Wr = or.options) && void 0 !== Wr ? Wr : []).map((rr => ({
        value: rr.value,
        label: Ar(gr, rr.label, Zr)
      }))), zr = Math.max(0, ...Ur.map((rr => function(rr) {
        let Wr = 0;
        for (const or of rr) Wr += ZW.test(or) ? 2 : 1;
        return Wr
      }(rr.label)))), Dr = xr && (0, kr.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, kr.jsx)(hr, {
          status: xr
        })
      }), pr = (0, kr.jsxs)("div", {
        className: "SliderText",
        children: [Sr, void 0 !== Br && (0, kr.jsx)(VW.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Br
        })]
      });
      return "toggle" === or.kind ? (0, kr.jsxs)(kr.Fragment, {
        children: [(0, kr.jsx)(xW.b, {
          label: Sr,
          checked: !0 === mr,
          circleInfoText: Br,
          disabled: Vr,
          onClick: Xr
        }), Dr]
      }) : "choice" === or.kind && Ur.length <= 3 ? (0, kr.jsxs)(kr.Fragment, {
        children: [(0, kr.jsx)(xW.f, {
          label: Sr,
          options: Ur,
          value: String(mr),
          circleInfoText: Br,
          onChange: Xr
        }), Dr]
      }) : (0, kr.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [pr, "choice" === or.kind && (0, kr.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": zr
          },
          children: (0, kr.jsx)(ar.e, {
            options: Ur,
            value: String(mr),
            disabled: Vr,
            revealOnOpen: !0,
            onChange: rr => {
              Xr(rr.value)
            }
          })
        }), ("number" === or.kind || "text" === or.kind) && (0, kr.jsx)(br, {
          value: null === mr ? "" : String(mr),
          placeholder: Nr,
          ariaLabel: Sr,
          onSave: rr => {
            const Wr = rr.trim(),
              mr = Number(Wr);
            return Xr("number" === or.kind && "" !== Wr && Number.isFinite(mr) ? mr : Wr)
          }
        }), "action" === or.kind && (0, kr.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Ur.length > 3 && (0, kr.jsx)(ar.e, {
            options: Ur,
            value: {
              value: "",
              label: null !== Nr && void 0 !== Nr ? Nr : Sr
            },
            disabled: Vr,
            revealOnOpen: !0,
            onChange: rr => {
              nr(rr.value)
            }
          }), Ur.length > 0 && Ur.length <= 3 && Ur.map((rr => (0, kr.jsx)(Kr.g, {
            className: "SmallTextLight",
            disabled: Vr,
            onClick: () => {
              nr(rr.value)
            },
            children: rr.label
          }, rr.value))), 0 === Ur.length && (0, kr.jsx)(Kr.g, {
            className: "SmallTextLight",
            disabled: Vr,
            onClick: () => {
              nr()
            },
            children: null !== Nr && void 0 !== Nr ? Nr : Sr
          })]
        }), "names" === or.kind && (0, kr.jsx)(RW, {
          names: Array.isArray(mr) ? mr : [],
          pending: Vr,
          onAction: nr
        }), Dr]
      })
    }));

    function RW(rr) {
      let {
        names: Wr,
        pending: or,
        onAction: xr
      } = rr;
      const {
        t: Vr
      } = (0, Er.v)(), Zr = (0, mr.useRef)(null), [dr, Rr] = (0, mr.useState)(""), gr = () => {
        const rr = dr.trim();
        "" !== rr && (xr(rr, "add"), Zr.current && (Zr.current.value = ""), Rr(""))
      };
      return (0, kr.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Wr.map((rr => (0, kr.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, kr.jsx)("span", {
            className: "LobbyManageNameText",
            children: rr
          }), (0, kr.jsx)(Kr.g, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Vr("lobbyManage:removeName", {
              name: rr
            }),
            disabled: or,
            onClick: () => {
              xr(rr, "remove")
            },
            children: (0, kr.jsx)(Br.e, {
              name: "xmark"
            })
          })]
        }, rr))), (0, kr.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, kr.jsx)(Or.e, {
            domRef: Zr,
            placeholderText: Vr("lobbyManage:namePlaceholder"),
            ariaLabel: Vr("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: rr => {
              Rr(rr)
            },
            onEnter: gr
          }), (0, kr.jsx)(Kr.g, {
            className: "SmallTextLight",
            disabled: or || "" === dr.trim(),
            onClick: gr,
            children: Vr("lobbyManage:addHere")
          })]
        })]
      })
    }
    const gW = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function XW(rr, Wr) {
      return gW.map((or => {
        let {
          group: mr,
          title: xr
        } = or;
        const Vr = rr.filter((rr => rr.group === mr && void 0 === rr.parent)).map((or => {
          const mr = !0 === Wr(or) ? rr.filter((rr => rr.parent === or.key)) : [];
          return {
            rule: or,
            children: mr
          }
        }));
        return {
          group: mr,
          title: xr,
          items: Vr
        }
      }))
    }

    function nW(rr) {
      return rr.flatMap((rr => {
        let {
          items: Wr
        } = rr;
        return Wr.flatMap((rr => {
          let {
            rule: Wr,
            children: or
          } = rr;
          return [Wr, ...or]
        }))
      }))
    }

    function SW(rr) {
      let {
        manage: Wr,
        rowsShown: or
      } = rr;
      const {
        t: Vr
      } = (0, Er.v)(), Zr = (0, pr.j)("hiddenPlayerNames"), {
        rules: dr
      } = Wr.state, Rr = Xr(), gr = rr => {
        const Wr = Rr.get(rr.key);
        return void 0 === Wr ? rr.value : Wr
      }, nr = XW(dr, gr), [Sr] = (0, mr.useState)((() => nW(nr).map((rr => rr.key)))), Br = or === 1 / 0 ? null : new Set(Sr.slice(0, or)), Nr = rr => null === Br || Br.has(rr.key), {
        hold: zr
      } = Rr, Dr = (0, mr.useCallback)(((rr, or) => {
        (0, xr.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: rr.key
        });
        const mr = Wr.send({
          type: "setRule",
          key: rr.key,
          value: or
        }, `rule:${rr.key}`);
        return zr(rr.key, or, mr), mr
      }), [Wr, zr]), Kr = (0, mr.useCallback)(((rr, or, mr) => {
        (0, xr.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: rr.key
        }), Wr.send({
          type: "ruleAction",
          key: rr.key,
          ...void 0 === or ? {} : {
            arg: or
          },
          ...void 0 === mr ? {} : {
            op: mr
          }
        }, `rule:${rr.key}`, void 0 === mr ? Vr("lobbyManage:setJustNow") : void 0)
      }), [Wr, Vr]), Lr = rr => {
        const or = `rule:${rr.key}`;
        return (0, kr.jsx)(dW, {
          rule: rr,
          value: gr(rr),
          status: Wr.statusOf(or),
          pending: Wr.isPending(or),
          hiddenNames: Zr,
          I6: Dr,
          onAction: Kr
        }, rr.key)
      };
      return (0, kr.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: nr.map((rr => {
          let {
            group: Wr,
            title: or,
            items: xr
          } = rr;
          const Zr = xr.filter((rr => {
            let {
              rule: Wr
            } = rr;
            return Nr(Wr)
          }));
          return 0 === Zr.length ? null : (0, kr.jsxs)(mr.Fragment, {
            children: [(0, kr.jsx)(Ur.c, {
              label: Vr(or)
            }), Zr.map((rr => {
              let {
                rule: Wr,
                children: or
              } = rr;
              return 0 === or.length ? Lr(Wr) : (0, kr.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Lr(Wr), or.filter(Nr).map(Lr)]
              }, Wr.key)
            }))]
          }, Wr)
        }))
      })
    }
    const EW = {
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
      BW = 5,
      NW = (0, mr.memo)((function(rr) {
        let {
          page: Wr,
          manage: or,
          leaderboard: xr,
          focusRequest: Vr,
          onFocused: Zr,
          ruleRowsShown: dr
        } = rr;
        return "leaderboard" === Wr ? (0, kr.jsx)(mr.Suspense, {
          fallback: (0, kr.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, kr.jsx)(Nr.d, {})
          }),
          children: xr
        }) : "joining" === Wr ? (0, kr.jsx)(rW, {
          manage: or
        }) : "rules" === Wr ? (0, kr.jsx)(SW, {
          manage: or,
          rowsShown: dr
        }) : (0, kr.jsx)(Ir, {
          manage: or,
          focusRequest: Vr,
          onFocused: Zr
        })
      }));

    function UW(rr) {
      let {
        page: Wr
      } = rr;
      const {
        t: or
      } = (0, Er.v)(), mr = EW[Wr];
      return (0, kr.jsxs)(kr.Fragment, {
        children: [(0, kr.jsx)(Br.e, {
          name: mr.icon
        }), " ", (0, kr.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: or(mr.title)
        })]
      })
    }

    function zW(rr) {
      var Wr;
      const {
        t: or
      } = (0, Er.v)(), {
        pages: Vr,
        landing: Zr
      } = rr, Rr = (0, mr.useRef)(null), gr = (0, mr.useRef)(null), Xr = (0, mr.useRef)(null), nr = (0, mr.useRef)(new Map), [Br, Nr] = (0, mr.useState)(null), pr = (0, mr.useRef)(Br), Kr = (0, mr.useRef)(0), [Lr, lr] = (0, mr.useState)(Vr[0]), Qr = null !== Br && void 0 !== Br ? Br : Vr.includes(Lr) ? Lr : Vr[0], [Fr] = (0, mr.useState)(null !== (Wr = null === Zr || void 0 === Zr ? void 0 : Zr.page) && void 0 !== Wr ? Wr : null), ar = null !== Fr && Vr.includes(Fr) ? [Fr, ...Vr.filter((rr => rr !== Fr))] : Vr, [Cr] = (0, mr.useState)((() => {
        const Wr = nW(XW(rr.manage.state.rules, (rr => rr.value)));
        return Math.max(1, Math.ceil(Wr.length / BW))
      })), Ar = ar.flatMap((rr => "rules" === rr ? Array(Cr).fill(rr) : [rr])), fr = function(rr, Wr) {
        const [or, xr] = (0, mr.useState)(rr), Vr = or >= Wr;
        return Vr && or !== 1 / 0 && xr(1 / 0), (0, mr.useLayoutEffect)((() => {
          if (Vr) return;
          let rr = !0;
          return (0, Dr.f)().then((() => {
            rr && xr((rr => rr + 1))
          })), () => {
            rr = !1
          }
        }), [or, Vr]), Vr ? 1 / 0 : or
      }(1, Ar.length), wr = Ar.slice(0, fr), Or = new Set(wr), hr = fr < Ar.length, cr = hr ? wr.filter((rr => "rules" === rr)).length * BW : 1 / 0, br = (0, mr.useRef)(rr.focusRequest);
      br.current = rr.focusRequest;
      const Gr = rr => {
          pr.current = rr, Nr(rr)
        },
        tr = () => {
          var rr, Wr;
          Rr.current.style.scrollPaddingTop = `${null!==(rr=null===(Wr=Xr.current)||void 0===Wr?void 0:Wr.offsetHeight)&&void 0!==rr?rr:0}px`
        },
        er = rr => {
          const Wr = Rr.current,
            or = nr.current.get(rr);
          if (void 0 === or) return;
          const mr = document.activeElement,
            xr = br.current,
            Vr = null === xr ? null : or.querySelector(`[data-lobby-manage-row="${CSS.escape(xr.name)}"]`);
          tr(), mr instanceof HTMLElement && null !== Vr && void 0 !== Vr && Vr.contains(mr) ? mr.scrollIntoView({
            block: "center"
          }) : null === or.previousElementSibling ? Wr.scrollTop = 0 : or.scrollIntoView({
            block: "start"
          }), Kr.current = Wr.scrollTop
        },
        Ir = rr => {
          (0, xr.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: rr
          }), Gr(rr), er(rr)
        },
        vr = () => {
          var rr, Wr;
          const or = Rr.current,
            mr = or.getBoundingClientRect().top + (null !== (rr = null === (Wr = Xr.current) || void 0 === Wr ? void 0 : Wr.offsetHeight) && void 0 !== rr ? rr : 0),
            xr = Vr.map((rr => {
              var Wr, or;
              return (null !== (Wr = null === (or = nr.current.get(rr)) || void 0 === or ? void 0 : or.getBoundingClientRect().top) && void 0 !== Wr ? Wr : 1 / 0) - mr
            })),
            Zr = !hr && or.scrollTop + or.clientHeight >= or.scrollHeight - 1;
          lr(Vr[(0, dr.f)(xr, Zr)])
        },
        Mr = () => {
          null !== pr.current && (Gr(null), vr())
        };
      (0, mr.useLayoutEffect)((() => {
        null !== Zr && Vr.includes(Zr.page) && Ir(Zr.page)
      }), [null === Zr || void 0 === Zr ? void 0 : Zr.seq]), (0, mr.useLayoutEffect)((() => {
        null === pr.current || Vr.includes(pr.current) || Mr()
      }));
      const {
        onFocused: Jr
      } = rr, qr = (0, mr.useCallback)((rr => {
        null !== pr.current && er(pr.current), Jr(rr)
      }), [Jr]);
      (0, mr.useLayoutEffect)((() => {
        const rr = pr.current;
        null !== rr && (!hr || Vr.indexOf(Ar[fr - 1]) < Vr.indexOf(rr)) && er(rr)
      }), [fr]), (0, mr.useEffect)((() => {
        const rr = new ResizeObserver((() => {
          null !== pr.current ? er(pr.current) : tr()
        }));
        return rr.observe(Rr.current), rr.observe(gr.current), () => {
          rr.disconnect()
        }
      }), []), (0, mr.useLayoutEffect)((() => {
        const rr = Xr.current,
          Wr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".SegmentedToggleOptionSelected");
        Wr && (rr.scrollLeft = Math.min(Wr.offsetLeft, Math.max(rr.scrollLeft, Wr.offsetLeft + Wr.offsetWidth - rr.clientWidth)))
      }), [Qr]);
      return (0, kr.jsxs)("div", {
        ref: Rr,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === pr.current ? vr() : Math.abs(Rr.current.scrollTop - Kr.current) > 1 && Mr()
        },
        onClick: rr => {
          var Wr;
          null !== (Wr = Xr.current) && void 0 !== Wr && Wr.contains(rr.target) || Mr()
        },
        onFocus: rr => {
          var Wr;
          const or = null === pr.current ? null : nr.current.get(pr.current);
          !or || or.contains(rr.target) || null !== (Wr = Xr.current) && void 0 !== Wr && Wr.contains(rr.target) || Mr()
        },
        children: [Vr.length > 1 && (0, kr.jsx)("div", {
          ref: Xr,
          className: "LobbyManageChips",
          children: (0, kr.jsx)(zr.e, {
            options: Vr.map((rr => ({
              value: rr,
              label: (0, kr.jsx)(UW, {
                page: rr
              }),
              ariaLabel: or(EW[rr].title)
            }))),
            value: Qr,
            padTabs: "2",
            ariaLabel: or("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Ir
          })
        }), (0, kr.jsx)("div", {
          ref: gr,
          className: Sr()("LobbyManageInner", {
            Staging: hr
          }),
          children: Vr.filter((rr => Or.has(rr))).map((Wr => {
            const or = Wr === Br;
            return (0, kr.jsxs)("section", {
              ref: rr => {
                rr ? nr.current.set(Wr, rr) : nr.current.delete(Wr)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": or || void 0,
              children: [Vr.length > 1 && (0, kr.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": or || void 0,
                "data-pad-unavailable": or || void 0,
                children: (0, kr.jsx)(Ur.c, {
                  label: (0, kr.jsx)(UW, {
                    page: Wr
                  })
                })
              }), (0, kr.jsx)(NW, {
                page: Wr,
                manage: rr.manage,
                leaderboard: rr.leaderboard,
                focusRequest: rr.focusRequest,
                onFocused: qr,
                ruleRowsShown: "rules" === Wr ? cr : 1 / 0
              })]
            }, Wr)
          }))
        })]
      })
    }

    function DW(rr) {
      return void 0 === (null === rr || void 0 === rr ? void 0 : rr.page) ? null : {
        page: rr.page,
        seq: rr.seq
      }
    }

    function pW(rr) {
      let {
        leaderboard: Wr
      } = rr;
      const or = function() {
          const rr = (0, Rr.n)("lobbyManage"),
            [Wr, or] = (0, mr.useReducer)((rr => rr + 1), 0),
            [xr] = (0, mr.useState)((() => new gr.b(or)));
          return (0, mr.useEffect)((() => {
            const rr = xr.nextDeadline();
            if (null === rr) return;
            const Wr = setTimeout((() => {
              xr.expire(Date.now()), or()
            }), Math.max(0, rr - Date.now()));
            return () => {
              clearTimeout(Wr)
            }
          })), (0, mr.useMemo)((() => null === rr ? null : {
            state: rr,
            send: (rr, Wr, mr) => {
              const Vr = xr.send(rr, Wr, null !== mr && void 0 !== mr ? mr : null);
              return or(), Vr
            },
            statusOf: rr => xr.statusOf(rr, Date.now()),
            showStatus: (rr, Wr) => {
              xr.show(rr, Wr)
            },
            isPending: rr => xr.isPending(rr)
          }), [rr, Wr, xr])
        }(),
        Xr = (0, dr.j)((0, Vr.b)()),
        nr = (0, Zr.j)(),
        [Sr, Er] = (0, mr.useState)((() => DW(nr))),
        [Br, Nr] = (0, mr.useState)(null);
      return (0, mr.useEffect)((() => {
        null === nr && (0, xr.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, mr.useEffect)((() => {
        null !== nr && (Er((rr => (null === rr || void 0 === rr ? void 0 : rr.seq) === nr.seq ? rr : DW(nr))), void 0 !== nr.focusName && "players" === nr.page ? Nr({
          name: nr.focusName,
          seq: nr.seq
        }) : (0, Zr.h)(nr.seq))
      }), [null === nr || void 0 === nr ? void 0 : nr.seq]), null === or ? null : (0, kr.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, kr.jsx)(zW, {
          pages: (0, dr.c)(or.state, Xr),
          manage: or,
          leaderboard: Wr,
          focusRequest: Br,
          onFocused: Zr.h,
          landing: Sr
        })
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);