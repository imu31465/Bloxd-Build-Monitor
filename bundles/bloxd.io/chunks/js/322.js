export const id = 322;
export const ids = [322];
export const modules = {
  42628: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      LobbyManageView: () => uE
    });
    var Kx = Hx(76),
      rx = Hx(1811),
      vx = Hx(40989),
      Bx = Hx(4049),
      ox = Hx(4053),
      fx = Hx(4028),
      cx = Hx(40522);

    function Tx() {
      const [xx, Ex] = (0, Kx.useState)(new Map);
      return {
        get: Ex => xx.get(Ex),
        hold: (0, Kx.useCallback)(((xx, Hx, Kx) => {
          Ex((Ex => new Map(Ex).set(xx, Hx))), Kx.then((() => {
            Ex((Ex => {
              const Hx = new Map(Ex);
              return Hx.delete(xx), Hx
            }))
          }))
        }), [])
      }
    }
    var px = Hx(1311),
      hx = Hx.n(px),
      Px = Hx(1391),
      Zx = Hx(1700),
      jx = Hx(1781),
      Yx = Hx(5083),
      Sx = Hx(4667),
      dx = Hx(5896);
    var Gx = Hx(2487),
      ux = Hx(1772),
      ax = Hx(40530),
      Rx = Hx(4944),
      tx = Hx(5087),
      Ax = Hx(40788),
      bx = Hx(5038),
      Qx = Hx(468);

    function nx(xx, Ex, Hx) {
      return Ex.map((Ex => {
        if ("string" === typeof Ex) return Ex;
        const Kx = "str" in Ex ? Ex.str : Ex;
        return "string" === typeof Kx ? Kx : "entityName" in Kx ? Kx.entityName : "translationKey" in Kx ? xx(Kx.translationKey, (0, Px.v)(Kx.params, Hx)) : ""
      })).join("")
    }

    function wx(xx, Ex, Hx, Kx, rx) {
      return rx - Kx < 6e4 ? xx(`${Hx}JustNow`) : xx(Hx, {
        time: (0, Qx.cb)((0, Px.r)(Ex, Hx), Kx, rx)
      })
    }
    var Dx = Hx(2395),
      Fx = Hx(2105),
      Xx = Hx(1482);

    function qx(xx) {
      let {
        status: Ex
      } = xx;
      return (0, Xx.jsx)("span", {
        className: hx()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Ex.ok
        }),
        children: (0, Xx.jsx)(Dx.c, {
          text: Ex.text
        })
      })
    }

    function gx(xx) {
      let {
        names: Ex,
        cap: Hx,
        filterFrom: rx,
        moreLabel: vx,
        reveal: Bx = null,
        renderRow: ox
      } = xx;
      const {
        t: fx
      } = (0, Px.J)(), [cx, Tx] = (0, Kx.useState)(!1), [px, hx] = (0, Kx.useState)(""), jx = cx || null !== Bx && Ex.indexOf(Bx) >= Hx, Sx = (jx || Ex.length <= Hx) && null !== rx && Ex.length > rx, dx = px.trim().toLowerCase();
      let Gx = jx ? Ex : Ex.slice(0, Hx);
      return Sx && "" !== dx && (Gx = Gx.filter((xx => xx.toLowerCase().includes(dx)))), (0, Xx.jsxs)(Xx.Fragment, {
        children: [Sx && (0, Xx.jsx)(Fx.b, {
          className: "LobbyManageFilter",
          placeholderText: fx("lobbyManage:findName"),
          ariaLabel: fx("lobbyManage:findName"),
          onValueChange: xx => {
            hx(xx)
          }
        }), Gx.length > 0 && (0, Xx.jsx)("div", {
          className: "PlayerRows",
          children: Gx.map(((xx, Ex) => ox(xx, Gx.length - Ex)))
        }), !jx && Ex.length > Hx && (0, Xx.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Xx.jsx)(Yx.e, {
            label: (0, Xx.jsxs)(Xx.Fragment, {
              children: [vx, " ", (0, Xx.jsx)(Zx.c, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Tx(!0)
            }
          })
        })]
      })
    }

    function Vx(xx) {
      let {
        value: Ex,
        placeholder: Hx,
        ariaLabel: rx,
        maxLength: vx,
        wide: Bx = !1,
        onSave: ox
      } = xx;
      const fx = (0, Kx.useRef)(null),
        [cx, Tx] = (0, Kx.useState)(0),
        px = (0, Kx.useRef)(!0),
        Px = (0, Kx.useRef)(null),
        Zx = (0, Kx.useRef)({
          value: Ex,
          onSave: ox
        });
      Zx.current = {
        value: Ex,
        onSave: ox
      };
      const jx = () => {
        const xx = Px.current;
        Px.current = null, null !== xx && xx !== Zx.current.value && Zx.current.onSave(xx).then((() => {
          px.current && Tx((xx => xx + 1))
        }))
      };
      return (0, Kx.useEffect)((() => {
        null === Px.current && fx.current && (fx.current.value = Ex)
      }), [Ex, cx]), (0, Kx.useEffect)((() => () => {
        px.current = !1, jx()
      }), []), (0, Xx.jsx)("div", {
        className: hx()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Bx
        }),
        onBlur: jx,
        children: (0, Xx.jsx)(Fx.b, {
          domRef: fx,
          defaultValue: Ex,
          placeholderText: Hx,
          ariaLabel: rx,
          maxLength: vx,
          onValueChange: xx => {
            Px.current = xx
          },
          onEnter: jx
        })
      })
    }
    const Ix = ["mod", "coOwner"],
      lx = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function yx(xx) {
      var Ex, Hx, vx;
      let {
        name: Bx,
        place: ox,
        openedIn: fx,
        isYou: cx,
        manage: px,
        hiddenNames: hx,
        zIndex: jx
      } = xx;
      const {
        t: Yx,
        selectedLanguage: Sx
      } = (0, Px.J)(), [dx, Gx] = (0, Kx.useState)(null), {
        state: Qx
      } = px, Dx = `player:${Bx}`, Fx = (0, ax.j)(ox, null !== Qx.gamemodes), gx = px.statusOf(Dx), Vx = px.isPending(Dx), yx = Tx(), Ux = Date.now(), kx = xx => {
        var Ex, Hx;
        return null !== (Ex = null === (Hx = (xx => Qx.roles.find((Ex => Ex.role === xx)))(xx)) || void 0 === Hx ? void 0 : Hx.label) && void 0 !== Ex ? Ex : xx
      }, Mx = xx => {
        const Ex = lx[xx];
        return void 0 === Ex ? void 0 : Yx(Ex)
      }, Jx = "here" === ox.section || "away" === ox.section ? ox.player : null, ex = null !== (Ex = yx.get("role")) && void 0 !== Ex ? Ex : null === Jx || void 0 === Jx ? void 0 : Jx.role, mx = "here" === ox.section ? ox.player.id : null, {
        playerSocialPreview: Lx,
        isFriend: Ox
      } = null === mx ? {
        playerSocialPreview: (0, Ax.k)(Bx, null),
        isFriend: !1
      } : (0, tx.h)(mx, Bx), Wx = function() {
        px.send(...arguments)
      }, ix = (xx, Ex) => {
        yx.hold("role", xx, px.send({
          type: "setRole",
          name: Bx,
          role: xx
        }, Dx, Ex))
      };
      let zx = null;
      if ("ban" === (null === dx || void 0 === dx ? void 0 : dx.kind)) zx = Yx("lobbyManageEntry:banConfirm", {
        playerName: Bx
      });
      else if ("role" === (null === dx || void 0 === dx ? void 0 : dx.kind)) {
        var Nx;
        zx = `${Yx("lobbyManage:roleConfirm",{playerName:Bx,role:kx(dx.role)})} ${null!==(Nx=Mx(dx.role))&&void 0!==Nx?Nx:""}`
      } else if (gx) zx = (0, Xx.jsx)(qx, {
        status: gx
      });
      else if (cx) zx = Yx("lobbyManage:you");
      else if ("here" === ox.section) "none" === ox.player.role && Ux - ox.player.at < 6e5 && (zx = wx(Yx, Sx.code, "lobbyManage:joinedAgo", ox.player.at, Ux));
      else if ("away" === ox.section) {
        if (ox.player.at > 0) {
          const xx = "kicked" === ox.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          zx = wx(Yx, Sx.code, xx, ox.player.at, Ux)
        }
      } else "banned" === ox.section ? null !== ox.bannedAt && (zx = wx(Yx, Sx.code, "lobbyManage:bannedAgo", ox.bannedAt, Ux)) : "banned" === fx && (zx = Yx("lobbyManageEntry:unbanned"));
      return (0, Xx.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Bx,
        children: (0, Xx.jsxs)(Rx.e, {
          playerSocialPreview: Lx,
          isFriend: Ox,
          status: zx,
          opensProfileCard: !cx && (0, tx.k)(!0, Bx, hx),
          zIndex: jx,
          children: [null !== dx && (0, Xx.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === dx.kind && (0, Xx.jsxs)(ux.W, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Gx(null), Wx({
                  type: "ban",
                  name: Bx
                }, Dx)
              },
              children: [(0, Xx.jsx)(Zx.c, {
                name: "gavel"
              }), (0, Xx.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Yx("lobbyManageEntry:ban")
              })]
            }), "role" === dx.kind && (0, Xx.jsx)(ux.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: dx.role
              },
              onClick: () => {
                Gx(null), ix(dx.role)
              },
              children: Yx("lobbyManage:makeRole", {
                role: kx(dx.role)
              })
            }), (0, Xx.jsx)(ux.i, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Gx(null)
              },
              children: Yx("general:cancel")
            })]
          }), null === dx && (0, Xx.jsxs)(Xx.Fragment, {
            children: [(0, Xx.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Fx.gamemode && null !== Jx && (0, Xx.jsx)(bx.d, {
                options: (null !== (Hx = Qx.gamemodes) && void 0 !== Hx ? Hx : []).map((xx => ({
                  value: xx.value,
                  label: nx(Yx, xx.label, hx)
                }))),
                value: null !== (vx = yx.get("gamemode")) && void 0 !== vx ? vx : Jx.gamemode,
                disabled: Vx,
                revealOnOpen: !0,
                onChange: xx => {
                  (0, rx.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: xx.value
                  }), yx.hold("gamemode", xx.value, px.send({
                    type: "setGamemode",
                    name: Bx,
                    gamemode: xx.value
                  }, Dx))
                }
              }), Fx.roles.length > 0 && null !== Jx && (0, Xx.jsx)(bx.d, {
                options: [...Qx.roles].reverse().filter((xx => Fx.roles.includes(xx.role))).map((xx => ({
                  value: xx.role,
                  label: xx.label
                }))),
                value: "none" === ex ? void 0 : ex,
                placeholder: Yx("lobbyManageEntry:giveRole"),
                disabled: Vx,
                revealOnOpen: !0,
                onChange: xx => {
                  var Ex;
                  (Ex = xx.value) !== (null === Jx || void 0 === Jx ? void 0 : Jx.role) && (Ix.includes(Ex) ? Gx({
                    kind: "role",
                    role: Ex
                  }) : ((0, rx.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Ex
                  }), ix(Ex, Mx(Ex))))
                }
              }), null !== Fx.fixedRole && (0, Xx.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: kx(Fx.fixedRole)
              })]
            }), (0, Xx.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Fx.kick && (0, Xx.jsxs)(ux.i, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Yx("lobbyManageEntry:kick")} ${Bx}`,
                disabled: Vx,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Wx({
                    type: "kick",
                    name: Bx
                  }, Dx)
                },
                children: [(0, Xx.jsx)(Zx.c, {
                  name: "person-falling-burst"
                }), (0, Xx.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Yx("lobbyManageEntry:kick")
                })]
              }), Fx.ban && (0, Xx.jsxs)(ux._, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Yx("lobbyManageEntry:ban")} ${Bx}`,
                disabled: Vx,
                padDestructive: !0,
                onClick: () => {
                  Gx({
                    kind: "ban"
                  })
                },
                children: [(0, Xx.jsx)(Zx.c, {
                  name: "gavel"
                }), (0, Xx.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Yx("lobbyManageEntry:ban")
                })]
              }), Fx.unban && (0, Xx.jsxs)(ux.i, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Yx("lobbyManageEntry:unban")} ${Bx}`,
                disabled: Vx,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Wx({
                    type: "unban",
                    name: Bx
                  }, Dx)
                },
                children: [(0, Xx.jsx)(Zx.c, {
                  name: "user-unlock"
                }), (0, Xx.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Yx("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var Ux = Hx(5175);

    function kx(xx) {
      var Ex, Hx, rx, vx;
      let {
        manage: Bx,
        focusRequest: ox,
        onFocused: fx
      } = xx;
      const {
        t: cx
      } = (0, Px.J)(), Tx = (0, Gx.m)("players"), px = (0, Gx.m)("hiddenPlayerNames"), hx = (0, Kx.useRef)(null), {
        state: jx
      } = Bx, Sx = null === Tx.localId ? null : null !== (Ex = null === (Hx = Tx.byId[Tx.localId]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : null, [dx] = (0, Kx.useState)((() => (0, ax.u)(jx, Sx))), Rx = (0, ax.n)(dx, jx, Sx), [tx, Ax] = (0, Kx.useState)(!1), bx = (0, ax.i)(jx, Sx), Qx = Bx.statusOf("kickAll");
      (0, Kx.useEffect)((() => {
        var xx, Ex;
        if (null === ox) return;
        const Hx = null === (xx = hx.current) || void 0 === xx ? void 0 : xx.querySelector(`[data-lobby-manage-row="${CSS.escape(ox.name)}"]`);
        null === Hx || void 0 === Hx || Hx.scrollIntoView({
          block: "center"
        }), null === Hx || void 0 === Hx || null === (Ex = Hx.querySelector(".ProfilePreview")) || void 0 === Ex || Ex.focus({
          preventScroll: !0
        }), fx(ox.seq)
      }), [null === ox || void 0 === ox ? void 0 : ox.seq]);
      const nx = xx => (Ex, Hx) => (0, Xx.jsx)(yx, {
        name: Ex,
        place: (0, ax.e)(jx, Ex),
        openedIn: xx,
        isYou: Ex === Sx,
        manage: Bx,
        hiddenNames: px,
        zIndex: Hx
      }, Ex);
      return (0, Xx.jsxs)("div", {
        ref: hx,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Rx.here.length > 0 && (0, Xx.jsxs)(Ux.e, {
          className: "LobbyManageBox",
          children: [(0, Xx.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Xx.jsx)(Yx.e, {
              label: cx("lobbyManage:here"),
              meta: jx.here.length
            }), bx >= ax.q && !tx && (0, Xx.jsxs)(ux._, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Bx.isPending("kickAll"),
              onClick: () => {
                Ax(!0)
              },
              children: [(0, Xx.jsx)(Zx.c, {
                name: "person-falling-burst"
              }), " ", cx("lobbyManage:kickAll")]
            })]
          }), tx && bx >= ax.q && (0, Xx.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Xx.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: cx("lobbyManage:kickAllConfirm", {
                count: bx
              })
            }), (0, Xx.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Xx.jsx)(ux.W, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Ax(!1), Bx.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: cx("lobbyManage:kickAll")
              }), (0, Xx.jsx)(ux.i, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Ax(!1)
                },
                children: cx("general:cancel")
              })]
            })]
          }), Qx && (0, Xx.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Xx.jsx)(qx, {
              status: Qx
            })
          }), (0, Xx.jsx)(gx, {
            names: Rx.here,
            cap: Rx.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: nx("here")
          })]
        }), Rx.away.length > 0 && (0, Xx.jsxs)(Ux.e, {
          className: "LobbyManageBox",
          children: [(0, Xx.jsx)(Yx.e, {
            label: cx("lobbyManage:notHere"),
            meta: Rx.away.length
          }), (0, Xx.jsx)(gx, {
            names: Rx.away,
            cap: 5,
            filterFrom: null,
            moreLabel: cx("lobbyManage:allCount", {
              count: Rx.away.length
            }),
            reveal: null !== (rx = null === ox || void 0 === ox ? void 0 : ox.name) && void 0 !== rx ? rx : null,
            renderRow: nx("away")
          })]
        }), Rx.banned.length > 0 && (0, Xx.jsxs)(Ux.e, {
          className: "LobbyManageBox",
          children: [(0, Xx.jsx)(Yx.e, {
            label: cx("lobbyManage:banned"),
            meta: Rx.banned.length
          }), (0, Xx.jsx)(gx, {
            names: Rx.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: cx("lobbyManage:allCount", {
              count: Rx.banned.length
            }),
            reveal: null !== (vx = null === ox || void 0 === ox ? void 0 : ox.name) && void 0 !== vx ? vx : null,
            renderRow: nx("banned")
          })]
        })]
      })
    }
    var Mx = Hx(6524),
      Jx = Hx(2003),
      ex = Hx(40761),
      mx = Hx(40783),
      Lx = Hx(40776),
      Ox = Hx(40770),
      Wx = Hx(2822),
      ix = Hx(40791),
      zx = Hx(40794);

    function Nx(xx) {
      const Ex = new Set;
      for (const Hx of xx) Ex.add(Hx.toLowerCase());
      return Ex
    }

    function Cx(xx) {
      var Ex, Hx;
      let {
        state: rx,
        lobbyName: vx,
        listed: Bx,
        isListed: ox,
        wG: fx,
        qD: cx,
        statusOf: Tx
      } = xx;
      const {
        t: px,
        selectedLanguage: hx
      } = (0, Px.J)(), Zx = (0, Jx.j)(), jx = (0, Gx.m)("players"), Sx = null === jx.localId ? null : null !== (Ex = null === (Hx = jx.byId[jx.localId]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : null, dx = (0, Kx.useMemo)((() => (0, Ox.f)(Zx.friends, vx, rx.here.map((xx => xx.name)))), [Zx.friends, vx, rx.here]), ux = new Map(dx.map((xx => [xx.friend.name.toLowerCase(), xx]))), ax = function(xx) {
        let {
          refused: Ex,
          listed: Hx,
          here: Kx,
          friends: rx,
          excluded: vx
        } = xx;
        const Bx = Nx(vx),
          ox = xx => xx.filter((xx => {
            const Ex = xx.toLowerCase();
            return !Bx.has(Ex) && (Bx.add(Ex), !0)
          }));
        return {
          added: [],
          refused: ox(Ex),
          listed: ox(Hx),
          suggested: ox([...Kx, ...rx])
        }
      }({
        refused: rx.refused.map((xx => xx.name)),
        listed: Bx,
        here: rx.here.map((xx => xx.name)),
        friends: dx.flatMap((xx => "here" === xx.place ? [] : [xx.friend.name])),
        excluded: [...null === Sx ? [] : [Sx], ...[...rx.here, ...rx.away].flatMap((xx => "none" === xx.role || (0, Ox.j)(Bx, xx.name) ? [] : [xx.name]))]
      }), [Rx] = (0, Kx.useState)(ax), [bx, Qx] = (0, Kx.useState)([]), nx = function(xx, Ex, Hx) {
        const Kx = Nx(Hx),
          rx = Nx([...Hx, ...xx.refused, ...xx.listed, ...xx.suggested]),
          vx = Hx => [...xx[Hx].filter((xx => !Kx.has(xx.toLowerCase()))), ...Ex[Hx].filter((xx => {
            const Ex = xx.toLowerCase();
            return !rx.has(Ex) && (rx.add(Ex), !0)
          }))];
        return {
          added: [...Hx],
          refused: vx("refused"),
          listed: vx("listed"),
          suggested: vx("suggested")
        }
      }(Rx, ax, bx), Dx = (xx, Ex) => {
        var Hx, Kx;
        const vx = xx.toLowerCase(),
          Bx = ux.get(vx),
          cx = rx.here.find((xx => xx.name.toLowerCase() === vx)),
          Px = rx.refused.find((xx => xx.name.toLowerCase() === vx)),
          Zx = null !== (Hx = null === Tx || void 0 === Tx ? void 0 : Tx(xx)) && void 0 !== Hx ? Hx : null;
        let jx = null;
        Zx ? jx = (0, Xx.jsx)(qx, {
          status: Zx
        }) : Px ? jx = wx(px, hx.code, "lobbyManage:triedToJoinAgo", Px.at, Date.now()) : Bx && cx ? jx = px("lobbyManage:friendHere") : Bx ? jx = "online" === Bx.place ? px("lobbyManage:friendOnline") : px("lobbyManage:friend") : cx && (jx = px("lobbyManage:hereStatus"));
        let Yx = null !== (Kx = null === Bx || void 0 === Bx ? void 0 : Bx.friend) && void 0 !== Kx ? Kx : (0, Ax.k)(xx, null);
        return !Bx && null !== cx && void 0 !== cx && cx.id && (Yx = (0, tx.h)(cx.id, cx.name).playerSocialPreview), (0, Xx.jsx)(ix.d, {
          playerSocialPreview: Yx,
          isFriend: void 0 !== Bx,
          hideFriendBadge: !0,
          status: jx,
          zIndex: Ex,
          zp: {
            on: ox(xx),
            onChange: Ex => {
              fx(xx, Ex)
            }
          }
        }, vx)
      }, Fx = [...nx.added, ...nx.refused];
      return (0, Xx.jsxs)(Ux.e, {
        className: "LobbyManageBox",
        children: [(0, Xx.jsx)(Yx.e, {
          label: px("worldSocial:whitelist"),
          meta: Bx.length
        }), (0, Xx.jsx)(zx.b, {
          label: px("lobbyManage:add"),
          icon: "user-check",
          placeholder: px("socialBar:enterPlayerName"),
          onSubmit: async xx => {
            const Ex = await cx(xx);
            return Ex.ok && Qx((Ex => [xx, ...Ex])), Ex
          }
        }), Fx.length > 0 && (0, Xx.jsx)("div", {
          className: "PlayerRows",
          children: Fx.map(((xx, Ex) => Dx(xx, Fx.length - Ex)))
        }), (0, Xx.jsx)(gx, {
          names: nx.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: px("lobbyManage:allOnWhitelist", {
            count: nx.listed.length
          }),
          renderRow: Dx
        }), (0, Xx.jsx)(gx, {
          names: nx.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: px("lobbyManage:allCount", {
            count: nx.suggested.length
          }),
          renderRow: Dx
        })]
      })
    }

    function sx(xx) {
      let {
        manage: Ex,
        listing: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Px.J)(), vx = (xx, Hx) => ((0, rx.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: xx
      }), Ex.send({
        type: "setListing",
        field: xx,
        value: Hx
      }, `listing:${xx}`)), Bx = xx => {
        const Hx = Ex.statusOf(`listing:${xx}`);
        return Hx && !Hx.ok && (0, Xx.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Xx.jsx)(qx, {
            status: Hx
          })
        })
      };
      return (0, Xx.jsxs)(Ux.e, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Xx.jsx)(Yx.e, {
          label: Kx("lobbyManage:inWorldsList")
        }), (0, Xx.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Xx.jsx)("div", {
            className: "SliderText",
            children: Kx("lobbyManage:description")
          }), (0, Xx.jsx)(Vx, {
            value: Hx.description,
            ariaLabel: Kx("lobbyManage:description"),
            wide: !0,
            onSave: xx => vx("description", xx)
          })]
        }), Bx("description"), (0, Xx.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Xx.jsx)("div", {
            className: "SliderText",
            children: Kx("lobbyManage:emojis")
          }), (0, Xx.jsx)(Vx, {
            value: Hx.emojis,
            ariaLabel: Kx("lobbyManage:emojis"),
            onSave: xx => vx("emojis", xx)
          })]
        }), Bx("emojis"), (0, Xx.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Xx.jsx)("div", {
            className: "SliderText",
            children: Kx("lobbyManage:colour")
          }), (0, Xx.jsx)(xE, {
            value: Hx.colour,
            ariaLabel: Kx("lobbyManage:colour"),
            onSave: xx => {
              vx("colour", xx)
            }
          })]
        }), Bx("colour")]
      })
    }

    function xE(xx) {
      let {
        value: Ex,
        ariaLabel: Hx,
        onSave: rx
      } = xx;
      const vx = (0, Kx.useRef)(null),
        Bx = (0, Kx.useRef)({
          value: Ex,
          onSave: rx
        });
      Bx.current = {
        value: Ex,
        onSave: rx
      };
      const ox = (0, Kx.useRef)(null),
        fx = (0, Kx.useRef)(!1),
        cx = xx => {
          fx.current && xx.value !== Bx.current.value && xx.value !== ox.current && (ox.current = xx.value, Bx.current.onSave(xx.value))
        };
      return (0, Kx.useEffect)((() => {
        vx.current && document.activeElement !== vx.current && (vx.current.value = Ex)
      }), [Ex]), (0, Kx.useEffect)((() => {
        const xx = vx.current,
          Ex = () => {
            cx(xx)
          };
        return xx.addEventListener("change", Ex), () => {
          xx.removeEventListener("change", Ex), cx(xx)
        }
      }), []), (0, Xx.jsx)("input", {
        ref: vx,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Ex,
        "aria-label": Hx,
        onInput: () => {
          fx.current = !0
        },
        onBlur: xx => {
          cx(xx.currentTarget)
        }
      })
    }

    function EE(xx) {
      let {
        manage: Ex
      } = xx;
      const {
        lobbyName: Hx,
        shownLobbyName: Kx
      } = (0, Gx.m)("connectedGame");
      return Ex.state.you.canSetVisibility && null !== Hx ? (0, Xx.jsx)(KE, {
        manage: Ex,
        lobbyName: Hx,
        worldCode: null !== Kx && void 0 !== Kx ? Kx : Hx
      }, Hx) : (0, Xx.jsx)(rE, {
        manage: Ex,
        lobbyName: null !== Hx && void 0 !== Hx ? Hx : ""
      })
    }

    function HE(xx) {
      return xx.map((xx => xx.toLowerCase())).sort().join(",")
    }

    function KE(xx) {
      var Ex;
      let {
        manage: Hx,
        lobbyName: vx,
        worldCode: Bx
      } = xx;
      const {
        t: ox
      } = (0, Px.J)(), {
        settings: fx,
        loading: cx,
        change: Tx,
        retry: px,
        refresh: hx
      } = (0, ex.e)(vx), Zx = (0, Jx.j)(), {
        state: Sx
      } = Hx, dx = (0, Kx.useRef)(fx);
      dx.current = fx;
      const Gx = HE(null !== (Ex = Sx.whitelist) && void 0 !== Ex ? Ex : []),
        ax = null !== Sx.whitelist;
      (0, Kx.useEffect)((() => {
        const xx = dx.current;
        null !== xx && (xx.visibility !== Sx.visibility || ax && HE(xx.whitelist) !== Gx) && hx()
      }), [Sx.visibility, Gx, ax, hx]);
      const Rx = async (xx, Ex) => {
        let Hx = null;
        return await Tx(xx, Ex, {
          quiet: !0,
          onAnswer: xx => {
            Hx = xx
          }
        }), Hx
      }, tx = (xx, Ex) => {
        null !== Ex && "error" in Ex && Hx.showStatus(xx, {
          ok: !1,
          text: [ox(Ex.error)]
        })
      }, Ax = async xx => {
        if (null === fx || xx === fx.visibility) return;
        (0, rx.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: xx
        });
        const Ex = "whitelist" === xx ? (0, Ox.d)((0, Ox.f)(Zx.friends, vx, Sx.here.map((xx => xx.name))), Wx.g.getRecentlyInvited(vx), fx.whitelist) : [],
          Hx = await Rx({
            setVisibility: xx
          }, (Ex => ({
            ...Ex,
            visibility: xx
          })));
        tx("mode", Hx), null === Hx || "error" in Hx || await (async xx => {
          for (const Ex of (0, Ox.m)(xx, Mx.E))
            if (!await Tx({
                whitelistAdd: Ex
              }, (xx => (0, Ox.q)(xx, Ex, !0)))) return !1;
          return !0
        })(Ex)
      }, bx = (0, Kx.useMemo)((() => {
        var xx;
        if (null === fx) return [];
        const Ex = null !== (xx = Sx.whitelist) && void 0 !== xx ? xx : [];
        return [...Ex.filter((xx => (0, Ox.j)(fx.whitelist, xx))), ...fx.whitelist.filter((xx => !(0, Ox.j)(Ex, xx)))]
      }), [fx, Sx.whitelist]), Qx = Hx.statusOf("mode");
      return (0, Xx.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Xx.jsxs)(Ux.e, {
          className: "LobbyManageBox",
          children: [(0, Xx.jsx)(Yx.e, {
            label: ox("worldSocial:whoCanJoin")
          }), null === fx && cx && (0, Xx.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Xx.jsx)(jx.d, {})
          }), null === fx && !cx && (0, Xx.jsx)(ux.i, {
            className: "SmallTextLight",
            onClick: px,
            children: ox("worldSocial:loadFailed")
          }), null !== fx && (0, Xx.jsx)(mx.d, {
            visibility: fx.visibility,
            onPick: xx => {
              Ax(xx)
            }
          }), Qx && (0, Xx.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Xx.jsx)(qx, {
              status: Qx
            })
          }), null !== fx && "private" !== fx.visibility && (0, Xx.jsx)(Lx.e, {
            worldCode: Bx,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === fx || void 0 === fx ? void 0 : fx.visibility) && (0, Xx.jsx)(Cx, {
          state: Sx,
          lobbyName: vx,
          listed: bx,
          isListed: xx => (0, Ox.j)(fx.whitelist, xx),
          wG: (xx, Ex) => {
            (0, rx.reportAnalyticsClick)(Ex ? {
              id: "lobby_manage.whitelist_add",
              value: "zp"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Rx(Ex ? {
              whitelistAdd: [xx]
            } : {
              whitelistRemove: xx
            }, (Hx => (0, Ox.q)(Hx, [xx], Ex))).then((Ex => {
              tx(`whitelist:${xx.toLowerCase()}`, Ex)
            }))
          },
          qD: async xx => {
            (0, rx.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Ex = await Rx({
              whitelistAdd: [xx]
            }, (Ex => (0, Ox.q)(Ex, [xx], !0)));
            return null === Ex ? {
              ok: !1,
              error: ox("worldSocial:changeFailed")
            } : "error" in Ex ? {
              ok: !1,
              error: ox(Ex.error)
            } : (0, Ox.j)(Ex.notFound, xx) ? {
              ok: !1,
              error: ox("lobbyManage:noPlayerCalled", {
                playerName: xx
              })
            } : {
              ok: !0
            }
          },
          statusOf: xx => Hx.statusOf(`whitelist:${xx.toLowerCase()}`)
        }), "public" === (null === fx || void 0 === fx ? void 0 : fx.visibility) && null !== Sx.listing && (0, Xx.jsx)(sx, {
          manage: Hx,
          listing: Sx.listing
        })]
      })
    }

    function rE(xx) {
      var Ex;
      let {
        manage: Hx,
        lobbyName: Kx
      } = xx;
      const {
        t: vx
      } = (0, Px.J)(), {
        state: Bx
      } = Hx, ox = Tx(), fx = null !== (Ex = Bx.whitelist) && void 0 !== Ex ? Ex : [];
      return (0, Xx.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Xx.jsxs)(Ux.e, {
          className: "LobbyManageBox",
          children: [(0, Xx.jsx)(Yx.e, {
            label: vx("worldSocial:whoCanJoin")
          }), (0, Xx.jsx)("div", {
            className: "LobbyManageModeText",
            children: vx(`worldSocial:${Bx.visibility}`)
          })]
        }), "whitelist" === Bx.visibility && Bx.you.canEditWhitelist && (0, Xx.jsx)(Cx, {
          state: Bx,
          lobbyName: Kx,
          listed: fx,
          isListed: xx => {
            var Ex;
            return null !== (Ex = ox.get(xx.toLowerCase())) && void 0 !== Ex ? Ex : (0, Ox.j)(fx, xx)
          },
          wG: (xx, Ex) => {
            (0, rx.reportAnalyticsClick)(Ex ? {
              id: "lobby_manage.whitelist_add",
              value: "zp"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const Kx = xx.toLowerCase();
            ox.hold(Kx, Ex, Hx.send(Ex ? {
              type: "whitelistAdd",
              names: [xx]
            } : {
              type: "whitelistRemove",
              name: xx
            }, `whitelist:${Kx}`))
          },
          qD: async xx => {
            (0, rx.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Ex = await Hx.send({
              type: "whitelistAdd",
              names: [xx]
            }, "whitelist-field");
            return Ex.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Xx.jsx)(Dx.c, {
                text: Ex.message
              })
            }
          },
          statusOf: xx => Hx.statusOf(`whitelist:${xx.toLowerCase()}`)
        }), "public" === Bx.visibility && null !== Bx.listing && (0, Xx.jsx)(sx, {
          manage: Hx,
          listing: Bx.listing
        })]
      })
    }
    var vE = Hx(9104),
      BE = Hx(1670);
    const oE = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const fE = (0, Kx.memo)((function(xx) {
      var Ex;
      let {
        rule: Hx,
        value: Kx,
        status: rx,
        pending: vx,
        hiddenNames: Bx,
        pC: ox,
        onAction: fx
      } = xx;
      const {
        t: cx
      } = (0, Px.J)(), Tx = xx => ox(Hx, xx), px = (xx, Ex) => {
        fx(Hx, xx, Ex)
      }, hx = nx(cx, Hx.label, Bx), Zx = Hx.info ? nx(cx, Hx.info, Bx) : void 0, jx = Hx.placeholder ? nx(cx, Hx.placeholder, Bx) : void 0, Yx = (null !== (Ex = Hx.options) && void 0 !== Ex ? Ex : []).map((xx => ({
        value: xx.value,
        label: nx(cx, xx.label, Bx)
      }))), Sx = Math.max(0, ...Yx.map((xx => function(xx) {
        let Ex = 0;
        for (const Hx of xx) Ex += oE.test(Hx) ? 2 : 1;
        return Ex
      }(xx.label)))), dx = rx && (0, Xx.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Xx.jsx)(qx, {
          status: rx
        })
      }), Gx = (0, Xx.jsxs)("div", {
        className: "SliderText",
        children: [hx, void 0 !== Zx && (0, Xx.jsx)(BE.d, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Zx
        })]
      });
      return "toggle" === Hx.kind ? (0, Xx.jsxs)(Xx.Fragment, {
        children: [(0, Xx.jsx)(vE.d, {
          label: hx,
          checked: !0 === Kx,
          circleInfoText: Zx,
          disabled: vx,
          onClick: Tx
        }), dx]
      }) : "choice" === Hx.kind && Yx.length <= 3 ? (0, Xx.jsxs)(Xx.Fragment, {
        children: [(0, Xx.jsx)(vE.h, {
          label: hx,
          options: Yx,
          value: String(Kx),
          circleInfoText: Zx,
          onChange: Tx
        }), dx]
      }) : (0, Xx.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Gx, "choice" === Hx.kind && (0, Xx.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": Sx
          },
          children: (0, Xx.jsx)(bx.d, {
            options: Yx,
            value: String(Kx),
            disabled: vx,
            revealOnOpen: !0,
            onChange: xx => {
              Tx(xx.value)
            }
          })
        }), ("number" === Hx.kind || "text" === Hx.kind) && (0, Xx.jsx)(Vx, {
          value: null === Kx ? "" : String(Kx),
          placeholder: jx,
          ariaLabel: hx,
          onSave: xx => {
            const Ex = xx.trim(),
              Kx = Number(Ex);
            return Tx("number" === Hx.kind && "" !== Ex && Number.isFinite(Kx) ? Kx : Ex)
          }
        }), "action" === Hx.kind && (0, Xx.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Yx.length > 3 && (0, Xx.jsx)(bx.d, {
            options: Yx,
            value: {
              value: "",
              label: null !== jx && void 0 !== jx ? jx : hx
            },
            disabled: vx,
            revealOnOpen: !0,
            onChange: xx => {
              px(xx.value)
            }
          }), Yx.length > 0 && Yx.length <= 3 && Yx.map((xx => (0, Xx.jsx)(ux.i, {
            className: "SmallTextLight",
            disabled: vx,
            onClick: () => {
              px(xx.value)
            },
            children: xx.label
          }, xx.value))), 0 === Yx.length && (0, Xx.jsx)(ux.i, {
            className: "SmallTextLight",
            disabled: vx,
            onClick: () => {
              px()
            },
            children: null !== jx && void 0 !== jx ? jx : hx
          })]
        }), "names" === Hx.kind && (0, Xx.jsx)(cE, {
          names: Array.isArray(Kx) ? Kx : [],
          pending: vx,
          onAction: px
        }), dx]
      })
    }));

    function cE(xx) {
      let {
        names: Ex,
        pending: Hx,
        onAction: rx
      } = xx;
      const {
        t: vx
      } = (0, Px.J)(), Bx = (0, Kx.useRef)(null), [ox, fx] = (0, Kx.useState)(""), cx = () => {
        const xx = ox.trim();
        "" !== xx && (rx(xx, "add"), Bx.current && (Bx.current.value = ""), fx(""))
      };
      return (0, Xx.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Ex.map((xx => (0, Xx.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Xx.jsx)("span", {
            className: "LobbyManageNameText",
            children: xx
          }), (0, Xx.jsx)(ux.i, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: vx("lobbyManage:removeName", {
              name: xx
            }),
            disabled: Hx,
            onClick: () => {
              rx(xx, "remove")
            },
            children: (0, Xx.jsx)(Zx.c, {
              name: "xmark"
            })
          })]
        }, xx))), (0, Xx.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Xx.jsx)(Fx.b, {
            domRef: Bx,
            placeholderText: vx("lobbyManage:namePlaceholder"),
            ariaLabel: vx("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: xx => {
              fx(xx)
            },
            onEnter: cx
          }), (0, Xx.jsx)(ux.i, {
            className: "SmallTextLight",
            disabled: Hx || "" === ox.trim(),
            onClick: cx,
            children: vx("lobbyManage:addHere")
          })]
        })]
      })
    }
    const TE = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function pE(xx, Ex) {
      return TE.map((Hx => {
        let {
          group: Kx,
          title: rx
        } = Hx;
        const vx = xx.filter((xx => xx.group === Kx && void 0 === xx.parent)).map((Hx => {
          const Kx = !0 === Ex(Hx) ? xx.filter((xx => xx.parent === Hx.key)) : [];
          return {
            rule: Hx,
            children: Kx
          }
        }));
        return {
          group: Kx,
          title: rx,
          items: vx
        }
      }))
    }

    function hE(xx) {
      return xx.flatMap((xx => {
        let {
          items: Ex
        } = xx;
        return Ex.flatMap((xx => {
          let {
            rule: Ex,
            children: Hx
          } = xx;
          return [Ex, ...Hx]
        }))
      }))
    }

    function PE(xx) {
      let {
        manage: Ex,
        rowsShown: Hx
      } = xx;
      const {
        t: vx
      } = (0, Px.J)(), Bx = (0, Gx.m)("hiddenPlayerNames"), {
        rules: ox
      } = Ex.state, fx = Tx(), cx = xx => {
        const Ex = fx.get(xx.key);
        return void 0 === Ex ? xx.value : Ex
      }, px = pE(ox, cx), [hx] = (0, Kx.useState)((() => hE(px).map((xx => xx.key)))), Zx = Hx === 1 / 0 ? null : new Set(hx.slice(0, Hx)), jx = xx => null === Zx || Zx.has(xx.key), {
        hold: Sx
      } = fx, dx = (0, Kx.useCallback)(((xx, Hx) => {
        (0, rx.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: xx.key
        });
        const Kx = Ex.send({
          type: "setRule",
          key: xx.key,
          value: Hx
        }, `rule:${xx.key}`);
        return Sx(xx.key, Hx, Kx), Kx
      }), [Ex, Sx]), ux = (0, Kx.useCallback)(((xx, Hx, Kx) => {
        (0, rx.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: xx.key
        }), Ex.send({
          type: "ruleAction",
          key: xx.key,
          ...void 0 === Hx ? {} : {
            arg: Hx
          },
          ...void 0 === Kx ? {} : {
            op: Kx
          }
        }, `rule:${xx.key}`, void 0 === Kx ? vx("lobbyManage:setJustNow") : void 0)
      }), [Ex, vx]), ax = xx => {
        const Hx = `rule:${xx.key}`;
        return (0, Xx.jsx)(fE, {
          rule: xx,
          value: cx(xx),
          status: Ex.statusOf(Hx),
          pending: Ex.isPending(Hx),
          hiddenNames: Bx,
          pC: dx,
          onAction: ux
        }, xx.key)
      };
      return (0, Xx.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: px.map((xx => {
          let {
            group: Ex,
            title: Hx,
            items: rx
          } = xx;
          const Bx = rx.filter((xx => {
            let {
              rule: Ex
            } = xx;
            return jx(Ex)
          }));
          return 0 === Bx.length ? null : (0, Xx.jsxs)(Kx.Fragment, {
            children: [(0, Xx.jsx)(Yx.e, {
              label: vx(Hx)
            }), Bx.map((xx => {
              let {
                rule: Ex,
                children: Hx
              } = xx;
              return 0 === Hx.length ? ax(Ex) : (0, Xx.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [ax(Ex), Hx.filter(jx).map(ax)]
              }, Ex.key)
            }))]
          }, Ex)
        }))
      })
    }
    const ZE = {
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
      jE = 5,
      YE = (0, Kx.memo)((function(xx) {
        let {
          page: Ex,
          manage: Hx,
          leaderboard: rx,
          focusRequest: vx,
          onFocused: Bx,
          ruleRowsShown: ox
        } = xx;
        return "leaderboard" === Ex ? (0, Xx.jsx)(Kx.Suspense, {
          fallback: (0, Xx.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Xx.jsx)(jx.d, {})
          }),
          children: rx
        }) : "joining" === Ex ? (0, Xx.jsx)(EE, {
          manage: Hx
        }) : "rules" === Ex ? (0, Xx.jsx)(PE, {
          manage: Hx,
          rowsShown: ox
        }) : (0, Xx.jsx)(kx, {
          manage: Hx,
          focusRequest: vx,
          onFocused: Bx
        })
      }));

    function SE(xx) {
      let {
        page: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Px.J)(), Kx = ZE[Ex];
      return (0, Xx.jsxs)(Xx.Fragment, {
        children: [(0, Xx.jsx)(Zx.c, {
          name: Kx.icon
        }), " ", (0, Xx.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: Hx(Kx.title)
        })]
      })
    }

    function dE(xx) {
      var Ex;
      const {
        t: Hx
      } = (0, Px.J)(), {
        pages: vx,
        landing: Bx
      } = xx, fx = (0, Kx.useRef)(null), cx = (0, Kx.useRef)(null), Tx = (0, Kx.useRef)(null), px = (0, Kx.useRef)(new Map), [Zx, jx] = (0, Kx.useState)(null), Gx = (0, Kx.useRef)(Zx), ux = (0, Kx.useRef)(0), [ax, Rx] = (0, Kx.useState)(vx[0]), tx = null !== Zx && void 0 !== Zx ? Zx : vx.includes(ax) ? ax : vx[0], [Ax] = (0, Kx.useState)(null !== (Ex = null === Bx || void 0 === Bx ? void 0 : Bx.page) && void 0 !== Ex ? Ex : null), bx = null !== Ax && vx.includes(Ax) ? [Ax, ...vx.filter((xx => xx !== Ax))] : vx, [Qx] = (0, Kx.useState)((() => {
        const Ex = hE(pE(xx.manage.state.rules, (xx => xx.value)));
        return Math.max(1, Math.ceil(Ex.length / jE))
      })), nx = bx.flatMap((xx => "rules" === xx ? Array(Qx).fill(xx) : [xx])), wx = function(xx, Ex) {
        const [Hx, rx] = (0, Kx.useState)(xx), vx = Hx >= Ex;
        return vx && Hx !== 1 / 0 && rx(1 / 0), (0, Kx.useLayoutEffect)((() => {
          if (vx) return;
          let xx = !0;
          return (0, dx.d)().then((() => {
            xx && rx((xx => xx + 1))
          })), () => {
            xx = !1
          }
        }), [Hx, vx]), vx ? 1 / 0 : Hx
      }(1, nx.length), Dx = nx.slice(0, wx), Fx = new Set(Dx), qx = wx < nx.length, gx = qx ? Dx.filter((xx => "rules" === xx)).length * jE : 1 / 0, Vx = (0, Kx.useRef)(xx.focusRequest);
      Vx.current = xx.focusRequest;
      const Ix = xx => {
          Gx.current = xx, jx(xx)
        },
        lx = () => {
          var xx, Ex;
          fx.current.style.scrollPaddingTop = `${null!==(xx=null===(Ex=Tx.current)||void 0===Ex?void 0:Ex.offsetHeight)&&void 0!==xx?xx:0}px`
        },
        yx = xx => {
          const Ex = fx.current,
            Hx = px.current.get(xx);
          if (void 0 === Hx) return;
          const Kx = document.activeElement,
            rx = Vx.current,
            vx = null === rx ? null : Hx.querySelector(`[data-lobby-manage-row="${CSS.escape(rx.name)}"]`);
          lx(), Kx instanceof HTMLElement && null !== vx && void 0 !== vx && vx.contains(Kx) ? Kx.scrollIntoView({
            block: "center"
          }) : null === Hx.previousElementSibling ? Ex.scrollTop = 0 : Hx.scrollIntoView({
            block: "start"
          }), ux.current = Ex.scrollTop
        },
        Ux = xx => {
          (0, rx.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: xx
          }), Ix(xx), yx(xx)
        },
        kx = () => {
          var xx, Ex;
          const Hx = fx.current,
            Kx = Hx.getBoundingClientRect().top + (null !== (xx = null === (Ex = Tx.current) || void 0 === Ex ? void 0 : Ex.offsetHeight) && void 0 !== xx ? xx : 0),
            rx = vx.map((xx => {
              var Ex, Hx;
              return (null !== (Ex = null === (Hx = px.current.get(xx)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().top) && void 0 !== Ex ? Ex : 1 / 0) - Kx
            })),
            Bx = !qx && Hx.scrollTop + Hx.clientHeight >= Hx.scrollHeight - 1;
          Rx(vx[(0, ox.f)(rx, Bx)])
        },
        Mx = () => {
          null !== Gx.current && (Ix(null), kx())
        };
      (0, Kx.useLayoutEffect)((() => {
        null !== Bx && vx.includes(Bx.page) && Ux(Bx.page)
      }), [null === Bx || void 0 === Bx ? void 0 : Bx.seq]), (0, Kx.useLayoutEffect)((() => {
        null === Gx.current || vx.includes(Gx.current) || Mx()
      }));
      const {
        onFocused: Jx
      } = xx, ex = (0, Kx.useCallback)((xx => {
        null !== Gx.current && yx(Gx.current), Jx(xx)
      }), [Jx]);
      (0, Kx.useLayoutEffect)((() => {
        const xx = Gx.current;
        null !== xx && (!qx || vx.indexOf(nx[wx - 1]) < vx.indexOf(xx)) && yx(xx)
      }), [wx]), (0, Kx.useEffect)((() => {
        const xx = new ResizeObserver((() => {
          null !== Gx.current ? yx(Gx.current) : lx()
        }));
        return xx.observe(fx.current), xx.observe(cx.current), () => {
          xx.disconnect()
        }
      }), []), (0, Kx.useLayoutEffect)((() => {
        const xx = Tx.current,
          Ex = null === xx || void 0 === xx ? void 0 : xx.querySelector(".SegmentedToggleOptionSelected");
        Ex && (xx.scrollLeft = Math.min(Ex.offsetLeft, Math.max(xx.scrollLeft, Ex.offsetLeft + Ex.offsetWidth - xx.clientWidth)))
      }), [tx]);
      return (0, Xx.jsxs)("div", {
        ref: fx,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === Gx.current ? kx() : Math.abs(fx.current.scrollTop - ux.current) > 1 && Mx()
        },
        onClick: xx => {
          var Ex;
          null !== (Ex = Tx.current) && void 0 !== Ex && Ex.contains(xx.target) || Mx()
        },
        onFocus: xx => {
          var Ex;
          const Hx = null === Gx.current ? null : px.current.get(Gx.current);
          !Hx || Hx.contains(xx.target) || null !== (Ex = Tx.current) && void 0 !== Ex && Ex.contains(xx.target) || Mx()
        },
        children: [vx.length > 1 && (0, Xx.jsx)("div", {
          ref: Tx,
          className: "LobbyManageChips",
          children: (0, Xx.jsx)(Sx.d, {
            options: vx.map((xx => ({
              value: xx,
              label: (0, Xx.jsx)(SE, {
                page: xx
              }),
              ariaLabel: Hx(ZE[xx].title)
            }))),
            value: tx,
            padTabs: "2",
            ariaLabel: Hx("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Ux
          })
        }), (0, Xx.jsx)("div", {
          ref: cx,
          className: hx()("LobbyManageInner", {
            Staging: qx
          }),
          children: vx.filter((xx => Fx.has(xx))).map((Ex => {
            const Hx = Ex === Zx;
            return (0, Xx.jsxs)("section", {
              ref: xx => {
                xx ? px.current.set(Ex, xx) : px.current.delete(Ex)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": Hx || void 0,
              children: [vx.length > 1 && (0, Xx.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": Hx || void 0,
                "data-pad-unavailable": Hx || void 0,
                children: (0, Xx.jsx)(Yx.e, {
                  label: (0, Xx.jsx)(SE, {
                    page: Ex
                  })
                })
              }), (0, Xx.jsx)(YE, {
                page: Ex,
                manage: xx.manage,
                leaderboard: xx.leaderboard,
                focusRequest: xx.focusRequest,
                onFocused: ex,
                ruleRowsShown: "rules" === Ex ? gx : 1 / 0
              })]
            }, Ex)
          }))
        })]
      })
    }

    function GE(xx) {
      return void 0 === (null === xx || void 0 === xx ? void 0 : xx.page) ? null : {
        page: xx.page,
        seq: xx.seq
      }
    }

    function uE(xx) {
      let {
        leaderboard: Ex
      } = xx;
      const Hx = function() {
          const xx = (0, fx.l)("lobbyManage"),
            [Ex, Hx] = (0, Kx.useReducer)((xx => xx + 1), 0),
            [rx] = (0, Kx.useState)((() => new cx.d(Hx)));
          return (0, Kx.useEffect)((() => {
            const xx = rx.nextDeadline();
            if (null === xx) return;
            const Ex = setTimeout((() => {
              rx.expire(Date.now()), Hx()
            }), Math.max(0, xx - Date.now()));
            return () => {
              clearTimeout(Ex)
            }
          })), (0, Kx.useMemo)((() => null === xx ? null : {
            state: xx,
            send: (xx, Ex, Kx) => {
              const vx = rx.send(xx, Ex, null !== Kx && void 0 !== Kx ? Kx : null);
              return Hx(), vx
            },
            statusOf: xx => rx.statusOf(xx, Date.now()),
            showStatus: (xx, Ex) => {
              rx.show(xx, Ex)
            },
            isPending: xx => rx.isPending(xx)
          }), [xx, Ex, rx])
        }(),
        Tx = (0, ox.g)((0, vx.c)()),
        px = (0, Bx.l)(),
        [hx, Px] = (0, Kx.useState)((() => GE(px))),
        [Zx, jx] = (0, Kx.useState)(null);
      return (0, Kx.useEffect)((() => {
        null === px && (0, rx.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Kx.useEffect)((() => {
        null !== px && (Px((xx => (null === xx || void 0 === xx ? void 0 : xx.seq) === px.seq ? xx : GE(px))), void 0 !== px.focusName && "players" === px.page ? jx({
          name: px.focusName,
          seq: px.seq
        }) : (0, Bx.i)(px.seq))
      }), [null === px || void 0 === px ? void 0 : px.seq]), null === Hx ? null : (0, Xx.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, Xx.jsx)(dE, {
          pages: (0, ox.e)(Hx.state, Tx),
          manage: Hx,
          leaderboard: Ex,
          focusRequest: Zx,
          onFocused: Bx.i,
          landing: hx
        })
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);