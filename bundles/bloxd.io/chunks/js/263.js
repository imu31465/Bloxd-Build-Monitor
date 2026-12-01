export const id = 263;
export const ids = [263];
export const modules = {
  43670: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      LobbyManageView: () => TH
    });
    var rx = Ox(64),
      Kx = Ox(1803),
      hx = Ox(39366),
      cx = Ox(3652),
      Jx = Ox(3655),
      tx = Ox(3633),
      Sx = Ox(39008);

    function Dx() {
      const [xx, Hx] = (0, rx.useState)(new Map);
      return {
        get: Hx => xx.get(Hx),
        hold: (0, rx.useCallback)(((xx, Ox, rx) => {
          Hx((Hx => new Map(Hx).set(xx, Ox))), rx.then((() => {
            Hx((Hx => {
              const Ox = new Map(Hx);
              return Ox.delete(xx), Ox
            }))
          }))
        }), [])
      }
    }
    var ox = Ox(1271),
      ix = Ox.n(ox),
      Xx = Ox(1360),
      Ix = Ox(1641),
      jx = Ox(1636),
      Nx = Ox(3974),
      Ax = Ox(4492),
      fx = Ox(4972);
    var Tx = Ox(2355),
      ax = Ox(1778),
      Px = Ox(39016),
      zx = Ox(3969),
      Wx = Ox(4082),
      Yx = Ox(39138),
      Fx = Ox(4623),
      ux = Ox(409);

    function dx(xx, Hx, Ox) {
      return Hx.map((Hx => {
        if ("string" === typeof Hx) return Hx;
        const rx = "str" in Hx ? Hx.str : Hx;
        return "string" === typeof rx ? rx : "entityName" in rx ? rx.entityName : "translationKey" in rx ? xx(rx.translationKey, (0, Xx.s)(rx.params, Ox)) : ""
      })).join("")
    }

    function Gx(xx, Hx, Ox, rx, Kx) {
      return Kx - rx < 6e4 ? xx(`${Ox}JustNow`) : xx(Ox, {
        time: (0, ux.ab)((0, Xx.p)(Hx, Ox), rx, Kx)
      })
    }
    var bx = Ox(2290),
      Mx = Ox(2027),
      Qx = Ox(1484);

    function mx(xx) {
      let {
        status: Hx
      } = xx;
      return (0, Qx.jsx)("span", {
        className: ix()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Hx.ok
        }),
        children: (0, Qx.jsx)(bx.e, {
          text: Hx.text
        })
      })
    }

    function sx(xx) {
      let {
        names: Hx,
        cap: Ox,
        filterFrom: Kx,
        moreLabel: hx,
        reveal: cx = null,
        renderRow: Jx
      } = xx;
      const {
        t: tx
      } = (0, Xx.D)(), [Sx, Dx] = (0, rx.useState)(!1), [ox, ix] = (0, rx.useState)(""), jx = Sx || null !== cx && Hx.indexOf(cx) >= Ox, Ax = (jx || Hx.length <= Ox) && null !== Kx && Hx.length > Kx, fx = ox.trim().toLowerCase();
      let Tx = jx ? Hx : Hx.slice(0, Ox);
      return Ax && "" !== fx && (Tx = Tx.filter((xx => xx.toLowerCase().includes(fx)))), (0, Qx.jsxs)(Qx.Fragment, {
        children: [Ax && (0, Qx.jsx)(Mx.b, {
          className: "LobbyManageFilter",
          placeholderText: tx("lobbyManage:findName"),
          ariaLabel: tx("lobbyManage:findName"),
          onValueChange: xx => {
            ix(xx)
          }
        }), Tx.length > 0 && (0, Qx.jsx)("div", {
          className: "PlayerRows",
          children: Tx.map(((xx, Hx) => Jx(xx, Tx.length - Hx)))
        }), !jx && Hx.length > Ox && (0, Qx.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Qx.jsx)(Nx.d, {
            label: (0, Qx.jsxs)(Qx.Fragment, {
              children: [hx, " ", (0, Qx.jsx)(Ix.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Dx(!0)
            }
          })
        })]
      })
    }

    function nx(xx) {
      let {
        value: Hx,
        placeholder: Ox,
        ariaLabel: Kx,
        maxLength: hx,
        wide: cx = !1,
        onSave: Jx
      } = xx;
      const tx = (0, rx.useRef)(null),
        [Sx, Dx] = (0, rx.useState)(0),
        ox = (0, rx.useRef)(!0),
        Xx = (0, rx.useRef)(null),
        Ix = (0, rx.useRef)({
          value: Hx,
          onSave: Jx
        });
      Ix.current = {
        value: Hx,
        onSave: Jx
      };
      const jx = () => {
        const xx = Xx.current;
        Xx.current = null, null !== xx && xx !== Ix.current.value && Ix.current.onSave(xx).then((() => {
          ox.current && Dx((xx => xx + 1))
        }))
      };
      return (0, rx.useEffect)((() => {
        null === Xx.current && tx.current && (tx.current.value = Hx)
      }), [Hx, Sx]), (0, rx.useEffect)((() => () => {
        ox.current = !1, jx()
      }), []), (0, Qx.jsx)("div", {
        className: ix()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: cx
        }),
        onBlur: jx,
        children: (0, Qx.jsx)(Mx.b, {
          domRef: tx,
          defaultValue: Hx,
          placeholderText: Ox,
          ariaLabel: Kx,
          maxLength: hx,
          onValueChange: xx => {
            Xx.current = xx
          },
          onEnter: jx
        })
      })
    }
    const lx = ["mod", "coOwner"],
      ex = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function px(xx) {
      var Hx, Ox, hx;
      let {
        name: cx,
        place: Jx,
        openedIn: tx,
        isYou: Sx,
        manage: ox,
        hiddenNames: ix,
        zIndex: jx
      } = xx;
      const {
        t: Nx,
        selectedLanguage: Ax
      } = (0, Xx.D)(), [fx, Tx] = (0, rx.useState)(null), {
        state: ux
      } = ox, bx = `player:${cx}`, Mx = (0, Px.g)(Jx, null !== ux.gamemodes), sx = ox.statusOf(bx), nx = ox.isPending(bx), px = Dx(), Ex = Date.now(), Rx = xx => {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = (xx => ux.roles.find((Hx => Hx.role === xx)))(xx)) || void 0 === Ox ? void 0 : Ox.label) && void 0 !== Hx ? Hx : xx
      }, Ux = xx => {
        const Hx = ex[xx];
        return void 0 === Hx ? void 0 : Nx(Hx)
      }, qx = "here" === Jx.section || "away" === Jx.section ? Jx.player : null, Lx = null !== (Hx = px.get("role")) && void 0 !== Hx ? Hx : null === qx || void 0 === qx ? void 0 : qx.role, Vx = "here" === Jx.section ? Jx.player.id : null, {
        playerSocialPreview: wx,
        isFriend: Bx
      } = null === Vx ? {
        playerSocialPreview: (0, Yx.i)(cx, null),
        isFriend: !1
      } : (0, Wx.g)(Vx, cx), Zx = function() {
        ox.send(...arguments)
      }, gx = (xx, Hx) => {
        px.hold("role", xx, ox.send({
          type: "setRole",
          name: cx,
          role: xx
        }, bx, Hx))
      };
      let Cx = null;
      if ("ban" === (null === fx || void 0 === fx ? void 0 : fx.kind)) Cx = Nx("lobbyManageEntry:banConfirm", {
        playerName: cx
      });
      else if ("role" === (null === fx || void 0 === fx ? void 0 : fx.kind)) {
        var kx;
        Cx = `${Nx("lobbyManage:roleConfirm",{playerName:cx,role:Rx(fx.role)})} ${null!==(kx=Ux(fx.role))&&void 0!==kx?kx:""}`
      } else if (sx) Cx = (0, Qx.jsx)(mx, {
        status: sx
      });
      else if (Sx) Cx = Nx("lobbyManage:you");
      else if ("here" === Jx.section) "none" === Jx.player.role && Ex - Jx.player.at < 6e5 && (Cx = Gx(Nx, Ax.code, "lobbyManage:joinedAgo", Jx.player.at, Ex));
      else if ("away" === Jx.section) {
        if (Jx.player.at > 0) {
          const xx = "kicked" === Jx.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          Cx = Gx(Nx, Ax.code, xx, Jx.player.at, Ex)
        }
      } else "banned" === Jx.section ? null !== Jx.bannedAt && (Cx = Gx(Nx, Ax.code, "lobbyManage:bannedAgo", Jx.bannedAt, Ex)) : "banned" === tx && (Cx = Nx("lobbyManageEntry:unbanned"));
      return (0, Qx.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": cx,
        children: (0, Qx.jsxs)(zx.h, {
          playerSocialPreview: wx,
          isFriend: Bx,
          status: Cx,
          opensProfileCard: !Sx && (0, Wx.j)(!0, cx, ix),
          zIndex: jx,
          children: [null !== fx && (0, Qx.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === fx.kind && (0, Qx.jsxs)(ax.M, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Tx(null), Zx({
                  type: "ban",
                  name: cx
                }, bx)
              },
              children: [(0, Qx.jsx)(Ix.e, {
                name: "gavel"
              }), (0, Qx.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Nx("lobbyManageEntry:ban")
              })]
            }), "role" === fx.kind && (0, Qx.jsx)(ax.g, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: fx.role
              },
              onClick: () => {
                Tx(null), gx(fx.role)
              },
              children: Nx("lobbyManage:makeRole", {
                role: Rx(fx.role)
              })
            }), (0, Qx.jsx)(ax.h, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Tx(null)
              },
              children: Nx("general:cancel")
            })]
          }), null === fx && (0, Qx.jsxs)(Qx.Fragment, {
            children: [(0, Qx.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Mx.gamemode && null !== qx && (0, Qx.jsx)(Fx.e, {
                options: (null !== (Ox = ux.gamemodes) && void 0 !== Ox ? Ox : []).map((xx => ({
                  value: xx.value,
                  label: dx(Nx, xx.label, ix)
                }))),
                value: null !== (hx = px.get("gamemode")) && void 0 !== hx ? hx : qx.gamemode,
                disabled: nx,
                revealOnOpen: !0,
                onChange: xx => {
                  (0, Kx.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: xx.value
                  }), px.hold("gamemode", xx.value, ox.send({
                    type: "setGamemode",
                    name: cx,
                    gamemode: xx.value
                  }, bx))
                }
              }), Mx.roles.length > 0 && null !== qx && (0, Qx.jsx)(Fx.e, {
                options: [...ux.roles].reverse().filter((xx => Mx.roles.includes(xx.role))).map((xx => ({
                  value: xx.role,
                  label: xx.label
                }))),
                value: "none" === Lx ? void 0 : Lx,
                placeholder: Nx("lobbyManageEntry:giveRole"),
                disabled: nx,
                revealOnOpen: !0,
                onChange: xx => {
                  var Hx;
                  (Hx = xx.value) !== (null === qx || void 0 === qx ? void 0 : qx.role) && (lx.includes(Hx) ? Tx({
                    kind: "role",
                    role: Hx
                  }) : ((0, Kx.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Hx
                  }), gx(Hx, Ux(Hx))))
                }
              }), null !== Mx.fixedRole && (0, Qx.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Rx(Mx.fixedRole)
              })]
            }), (0, Qx.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Mx.kick && (0, Qx.jsxs)(ax.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Nx("lobbyManageEntry:kick")} ${cx}`,
                disabled: nx,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Zx({
                    type: "kick",
                    name: cx
                  }, bx)
                },
                children: [(0, Qx.jsx)(Ix.e, {
                  name: "person-falling-burst"
                }), (0, Qx.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Nx("lobbyManageEntry:kick")
                })]
              }), Mx.ban && (0, Qx.jsxs)(ax.O, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Nx("lobbyManageEntry:ban")} ${cx}`,
                disabled: nx,
                padDestructive: !0,
                onClick: () => {
                  Tx({
                    kind: "ban"
                  })
                },
                children: [(0, Qx.jsx)(Ix.e, {
                  name: "gavel"
                }), (0, Qx.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Nx("lobbyManageEntry:ban")
                })]
              }), Mx.unban && (0, Qx.jsxs)(ax.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Nx("lobbyManageEntry:unban")} ${cx}`,
                disabled: nx,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Zx({
                    type: "unban",
                    name: cx
                  }, bx)
                },
                children: [(0, Qx.jsx)(Ix.e, {
                  name: "user-unlock"
                }), (0, Qx.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Nx("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function Ex(xx) {
      var Hx, Ox, Kx, hx;
      let {
        manage: cx,
        focusRequest: Jx,
        onFocused: tx
      } = xx;
      const {
        t: Sx
      } = (0, Xx.D)(), Dx = (0, Tx.i)("players"), ox = (0, Tx.i)("hiddenPlayerNames"), ix = (0, rx.useRef)(null), {
        state: jx
      } = cx, Ax = null === Dx.localId ? null : null !== (Hx = null === (Ox = Dx.byId[Dx.localId]) || void 0 === Ox ? void 0 : Ox.name) && void 0 !== Hx ? Hx : null, [fx] = (0, rx.useState)((() => (0, Px.r)(jx, Ax))), zx = (0, Px.k)(fx, jx, Ax), [Wx, Yx] = (0, rx.useState)(!1), Fx = (0, Px.e)(jx, Ax), ux = cx.statusOf("kickAll");
      (0, rx.useEffect)((() => {
        var xx, Hx;
        if (null === Jx) return;
        const Ox = null === (xx = ix.current) || void 0 === xx ? void 0 : xx.querySelector(`[data-lobby-manage-row="${CSS.escape(Jx.name)}"]`);
        null === Ox || void 0 === Ox || Ox.scrollIntoView({
          block: "center"
        }), null === Ox || void 0 === Ox || null === (Hx = Ox.querySelector(".ProfilePreview")) || void 0 === Hx || Hx.focus({
          preventScroll: !0
        }), tx(Jx.seq)
      }), [null === Jx || void 0 === Jx ? void 0 : Jx.seq]);
      const dx = xx => (Hx, Ox) => (0, Qx.jsx)(px, {
        name: Hx,
        place: (0, Px.d)(jx, Hx),
        openedIn: xx,
        isYou: Hx === Ax,
        manage: cx,
        hiddenNames: ox,
        zIndex: Ox
      }, Hx);
      return (0, Qx.jsxs)("div", {
        ref: ix,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [zx.here.length > 0 && (0, Qx.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Qx.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Qx.jsx)(Nx.d, {
              label: Sx("lobbyManage:here"),
              meta: jx.here.length
            }), Fx >= Px.o && !Wx && (0, Qx.jsxs)(ax.O, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: cx.isPending("kickAll"),
              onClick: () => {
                Yx(!0)
              },
              children: [(0, Qx.jsx)(Ix.e, {
                name: "person-falling-burst"
              }), " ", Sx("lobbyManage:kickAll")]
            })]
          }), Wx && Fx >= Px.o && (0, Qx.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Qx.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Sx("lobbyManage:kickAllConfirm", {
                count: Fx
              })
            }), (0, Qx.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Qx.jsx)(ax.M, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Yx(!1), cx.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Sx("lobbyManage:kickAll")
              }), (0, Qx.jsx)(ax.h, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Yx(!1)
                },
                children: Sx("general:cancel")
              })]
            })]
          }), ux && (0, Qx.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Qx.jsx)(mx, {
              status: ux
            })
          }), (0, Qx.jsx)(sx, {
            names: zx.here,
            cap: zx.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: dx("here")
          })]
        }), zx.away.length > 0 && (0, Qx.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Qx.jsx)(Nx.d, {
            label: Sx("lobbyManage:notHere"),
            meta: zx.away.length
          }), (0, Qx.jsx)(sx, {
            names: zx.away,
            cap: 5,
            filterFrom: null,
            moreLabel: Sx("lobbyManage:allCount", {
              count: zx.away.length
            }),
            reveal: null !== (Kx = null === Jx || void 0 === Jx ? void 0 : Jx.name) && void 0 !== Kx ? Kx : null,
            renderRow: dx("away")
          })]
        }), zx.banned.length > 0 && (0, Qx.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Qx.jsx)(Nx.d, {
            label: Sx("lobbyManage:banned"),
            meta: zx.banned.length
          }), (0, Qx.jsx)(sx, {
            names: zx.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: Sx("lobbyManage:allCount", {
              count: zx.banned.length
            }),
            reveal: null !== (hx = null === Jx || void 0 === Jx ? void 0 : Jx.name) && void 0 !== hx ? hx : null,
            renderRow: dx("banned")
          })]
        })]
      })
    }
    var Rx = Ox(5712),
      Ux = Ox(1979),
      qx = Ox(39111),
      Lx = Ox(39135),
      Vx = Ox(39127),
      wx = Ox(39119),
      Bx = Ox(39149),
      Zx = Ox(39140),
      gx = Ox(39147);

    function Cx(xx) {
      const Hx = new Set;
      for (const Ox of xx) Hx.add(Ox.toLowerCase());
      return Hx
    }

    function kx(xx) {
      var Hx, Ox;
      let {
        state: Kx,
        lobbyName: hx,
        listed: cx,
        isListed: Jx,
        iW: tx,
        lF: Sx,
        statusOf: Dx
      } = xx;
      const {
        t: ox,
        selectedLanguage: ix
      } = (0, Xx.D)(), Ix = (0, Ux.n)(), jx = (0, Tx.i)("players"), Ax = null === jx.localId ? null : null !== (Hx = null === (Ox = jx.byId[jx.localId]) || void 0 === Ox ? void 0 : Ox.name) && void 0 !== Hx ? Hx : null, fx = (0, rx.useMemo)((() => (0, wx.h)(Ix.friends, hx, Kx.here.map((xx => xx.name)))), [Ix.friends, hx, Kx.here]), ax = new Map(fx.map((xx => [xx.friend.name.toLowerCase(), xx]))), Px = function(xx) {
        let {
          refused: Hx,
          listed: Ox,
          here: rx,
          friends: Kx,
          excluded: hx
        } = xx;
        const cx = Cx(hx),
          Jx = xx => xx.filter((xx => {
            const Hx = xx.toLowerCase();
            return !cx.has(Hx) && (cx.add(Hx), !0)
          }));
        return {
          added: [],
          refused: Jx(Hx),
          listed: Jx(Ox),
          suggested: Jx([...rx, ...Kx])
        }
      }({
        refused: Kx.refused.map((xx => xx.name)),
        listed: cx,
        here: Kx.here.map((xx => xx.name)),
        friends: fx.flatMap((xx => "here" === xx.place ? [] : [xx.friend.name])),
        excluded: [...null === Ax ? [] : [Ax], ...[...Kx.here, ...Kx.away].flatMap((xx => "none" === xx.role || (0, wx.i)(cx, xx.name) ? [] : [xx.name]))]
      }), [zx] = (0, rx.useState)(Px), [Fx, ux] = (0, rx.useState)([]), dx = function(xx, Hx, Ox) {
        const rx = Cx(Ox),
          Kx = Cx([...Ox, ...xx.refused, ...xx.listed, ...xx.suggested]),
          hx = Ox => [...xx[Ox].filter((xx => !rx.has(xx.toLowerCase()))), ...Hx[Ox].filter((xx => {
            const Hx = xx.toLowerCase();
            return !Kx.has(Hx) && (Kx.add(Hx), !0)
          }))];
        return {
          added: [...Ox],
          refused: hx("refused"),
          listed: hx("listed"),
          suggested: hx("suggested")
        }
      }(zx, Px, Fx), bx = (xx, Hx) => {
        var Ox, rx;
        const hx = xx.toLowerCase(),
          cx = ax.get(hx),
          Sx = Kx.here.find((xx => xx.name.toLowerCase() === hx)),
          Xx = Kx.refused.find((xx => xx.name.toLowerCase() === hx)),
          Ix = null !== (Ox = null === Dx || void 0 === Dx ? void 0 : Dx(xx)) && void 0 !== Ox ? Ox : null;
        let jx = null;
        Ix ? jx = (0, Qx.jsx)(mx, {
          status: Ix
        }) : Xx ? jx = Gx(ox, ix.code, "lobbyManage:triedToJoinAgo", Xx.at, Date.now()) : cx && Sx ? jx = ox("lobbyManage:friendHere") : cx ? jx = "online" === cx.place ? ox("lobbyManage:friendOnline") : ox("lobbyManage:friend") : Sx && (jx = ox("lobbyManage:hereStatus"));
        let Nx = null !== (rx = null === cx || void 0 === cx ? void 0 : cx.friend) && void 0 !== rx ? rx : (0, Yx.i)(xx, null);
        return !cx && null !== Sx && void 0 !== Sx && Sx.id && (Nx = (0, Wx.g)(Sx.id, Sx.name).playerSocialPreview), (0, Qx.jsx)(Zx.c, {
          playerSocialPreview: Nx,
          isFriend: void 0 !== cx,
          hideFriendBadge: !0,
          status: jx,
          zIndex: Hx,
          xi: {
            on: Jx(xx),
            onChange: Hx => {
              tx(xx, Hx)
            }
          }
        }, hx)
      }, Mx = [...dx.added, ...dx.refused];
      return (0, Qx.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, Qx.jsx)(Nx.d, {
          label: ox("worldSocial:whitelist"),
          meta: cx.length
        }), (0, Qx.jsx)(gx.e, {
          label: ox("lobbyManage:add"),
          icon: "user-check",
          placeholder: ox("socialBar:enterPlayerName"),
          onSubmit: async xx => {
            const Hx = await Sx(xx);
            return Hx.ok && ux((Hx => [xx, ...Hx])), Hx
          }
        }), Mx.length > 0 && (0, Qx.jsx)("div", {
          className: "PlayerRows",
          children: Mx.map(((xx, Hx) => bx(xx, Mx.length - Hx)))
        }), (0, Qx.jsx)(sx, {
          names: dx.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: ox("lobbyManage:allOnWhitelist", {
            count: dx.listed.length
          }),
          renderRow: bx
        }), (0, Qx.jsx)(sx, {
          names: dx.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: ox("lobbyManage:allCount", {
            count: dx.suggested.length
          }),
          renderRow: bx
        })]
      })
    }

    function yx(xx) {
      let {
        manage: Hx,
        listing: Ox
      } = xx;
      const {
        t: rx
      } = (0, Xx.D)(), hx = (xx, Ox) => ((0, Kx.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: xx
      }), Hx.send({
        type: "setListing",
        field: xx,
        value: Ox
      }, `listing:${xx}`)), cx = xx => {
        const Ox = Hx.statusOf(`listing:${xx}`);
        return Ox && !Ox.ok && (0, Qx.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Qx.jsx)(mx, {
            status: Ox
          })
        })
      };
      return (0, Qx.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Qx.jsx)(Nx.d, {
          label: rx("lobbyManage:inWorldsList")
        }), (0, Qx.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Qx.jsx)("div", {
            className: "SliderText",
            children: rx("lobbyManage:description")
          }), (0, Qx.jsx)(nx, {
            value: Ox.description,
            ariaLabel: rx("lobbyManage:description"),
            wide: !0,
            onSave: xx => hx("description", xx)
          })]
        }), cx("description"), (0, Qx.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Qx.jsx)("div", {
            className: "SliderText",
            children: rx("lobbyManage:emojis")
          }), (0, Qx.jsx)(nx, {
            value: Ox.emojis,
            ariaLabel: rx("lobbyManage:emojis"),
            onSave: xx => hx("emojis", xx)
          })]
        }), cx("emojis"), (0, Qx.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Qx.jsx)("div", {
            className: "SliderText",
            children: rx("lobbyManage:colour")
          }), (0, Qx.jsx)(vx, {
            value: Ox.colour,
            ariaLabel: rx("lobbyManage:colour"),
            onSave: xx => {
              hx("colour", xx)
            }
          })]
        }), cx("colour")]
      })
    }

    function vx(xx) {
      let {
        value: Hx,
        ariaLabel: Ox,
        onSave: Kx
      } = xx;
      const hx = (0, rx.useRef)(null),
        cx = (0, rx.useRef)({
          value: Hx,
          onSave: Kx
        });
      cx.current = {
        value: Hx,
        onSave: Kx
      };
      const Jx = (0, rx.useRef)(null),
        tx = (0, rx.useRef)(!1),
        Sx = xx => {
          tx.current && xx.value !== cx.current.value && xx.value !== Jx.current && (Jx.current = xx.value, cx.current.onSave(xx.value))
        };
      return (0, rx.useEffect)((() => {
        hx.current && document.activeElement !== hx.current && (hx.current.value = Hx)
      }), [Hx]), (0, rx.useEffect)((() => {
        const xx = hx.current,
          Hx = () => {
            Sx(xx)
          };
        return xx.addEventListener("change", Hx), () => {
          xx.removeEventListener("change", Hx), Sx(xx)
        }
      }), []), (0, Qx.jsx)("input", {
        ref: hx,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Hx,
        "aria-label": Ox,
        onInput: () => {
          tx.current = !0
        },
        onBlur: xx => {
          Sx(xx.currentTarget)
        }
      })
    }

    function xH(xx) {
      let {
        manage: Hx
      } = xx;
      const {
        lobbyName: Ox,
        shownLobbyName: rx
      } = (0, Tx.i)("connectedGame");
      return Hx.state.you.canSetVisibility && null !== Ox ? (0, Qx.jsx)(OH, {
        manage: Hx,
        lobbyName: Ox,
        worldCode: null !== rx && void 0 !== rx ? rx : Ox
      }, Ox) : (0, Qx.jsx)(rH, {
        manage: Hx,
        lobbyName: null !== Ox && void 0 !== Ox ? Ox : ""
      })
    }

    function HH(xx) {
      return xx.map((xx => xx.toLowerCase())).sort().join(",")
    }

    function OH(xx) {
      var Hx;
      let {
        manage: Ox,
        lobbyName: hx,
        worldCode: cx
      } = xx;
      const {
        t: Jx
      } = (0, Xx.D)(), {
        settings: tx,
        loading: Sx,
        change: Dx,
        retry: ox,
        refresh: ix
      } = (0, qx.f)(hx), Ix = (0, Ux.n)(), {
        state: Ax
      } = Ox, fx = (0, rx.useRef)(tx);
      fx.current = tx;
      const Tx = HH(null !== (Hx = Ax.whitelist) && void 0 !== Hx ? Hx : []),
        Px = null !== Ax.whitelist;
      (0, rx.useEffect)((() => {
        const xx = fx.current;
        null !== xx && (xx.visibility !== Ax.visibility || Px && HH(xx.whitelist) !== Tx) && ix()
      }), [Ax.visibility, Tx, Px, ix]);
      const zx = async (xx, Hx) => {
        let Ox = null;
        return await Dx(xx, Hx, {
          quiet: !0,
          onAnswer: xx => {
            Ox = xx
          }
        }), Ox
      }, Wx = (xx, Hx) => {
        null !== Hx && "error" in Hx && Ox.showStatus(xx, {
          ok: !1,
          text: [Jx(Hx.error)]
        })
      }, Yx = async xx => {
        if (null === tx || xx === tx.visibility) return;
        (0, Kx.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: xx
        });
        const Hx = "whitelist" === xx ? (0, wx.f)((0, wx.h)(Ix.friends, hx, Ax.here.map((xx => xx.name))), (0, Bx.b)(hx), tx.whitelist) : [],
          Ox = await zx({
            setVisibility: xx
          }, (Hx => ({
            ...Hx,
            visibility: xx
          })));
        Wx("mode", Ox), null === Ox || "error" in Ox || await (async xx => {
          for (const Hx of (0, wx.j)(xx, Rx.z))
            if (!await Dx({
                whitelistAdd: Hx
              }, (xx => (0, wx.m)(xx, Hx, !0)))) return !1;
          return !0
        })(Hx)
      }, Fx = (0, rx.useMemo)((() => {
        var xx;
        if (null === tx) return [];
        const Hx = null !== (xx = Ax.whitelist) && void 0 !== xx ? xx : [];
        return [...Hx.filter((xx => (0, wx.i)(tx.whitelist, xx))), ...tx.whitelist.filter((xx => !(0, wx.i)(Hx, xx)))]
      }), [tx, Ax.whitelist]), ux = Ox.statusOf("mode");
      return (0, Qx.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Qx.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Qx.jsx)(Nx.d, {
            label: Jx("worldSocial:whoCanJoin")
          }), null === tx && Sx && (0, Qx.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Qx.jsx)(jx.c, {})
          }), null === tx && !Sx && (0, Qx.jsx)(ax.h, {
            className: "SmallTextLight",
            onClick: ox,
            children: Jx("worldSocial:loadFailed")
          }), null !== tx && (0, Qx.jsx)(Lx.c, {
            visibility: tx.visibility,
            onPick: xx => {
              Yx(xx)
            }
          }), ux && (0, Qx.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Qx.jsx)(mx, {
              status: ux
            })
          }), null !== tx && "private" !== tx.visibility && (0, Qx.jsx)(Vx.d, {
            worldCode: cx,
            message: null
          })]
        }), "whitelist" === (null === tx || void 0 === tx ? void 0 : tx.visibility) && (0, Qx.jsx)(kx, {
          state: Ax,
          lobbyName: hx,
          listed: Fx,
          isListed: xx => (0, wx.i)(tx.whitelist, xx),
          iW: (xx, Hx) => {
            (0, Kx.reportAnalyticsClick)(Hx ? {
              id: "lobby_manage.whitelist_add",
              value: "xi"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), zx(Hx ? {
              whitelistAdd: [xx]
            } : {
              whitelistRemove: xx
            }, (Ox => (0, wx.m)(Ox, [xx], Hx))).then((Hx => {
              Wx(`whitelist:${xx.toLowerCase()}`, Hx)
            }))
          },
          lF: async xx => {
            (0, Kx.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Hx = await zx({
              whitelistAdd: [xx]
            }, (Hx => (0, wx.m)(Hx, [xx], !0)));
            return null === Hx ? {
              ok: !1,
              error: Jx("worldSocial:changeFailed")
            } : "error" in Hx ? {
              ok: !1,
              error: Jx(Hx.error)
            } : (0, wx.i)(Hx.notFound, xx) ? {
              ok: !1,
              error: Jx("lobbyManage:noPlayerCalled", {
                playerName: xx
              })
            } : {
              ok: !0
            }
          },
          statusOf: xx => Ox.statusOf(`whitelist:${xx.toLowerCase()}`)
        }), "public" === (null === tx || void 0 === tx ? void 0 : tx.visibility) && null !== Ax.listing && (0, Qx.jsx)(yx, {
          manage: Ox,
          listing: Ax.listing
        })]
      })
    }

    function rH(xx) {
      var Hx;
      let {
        manage: Ox,
        lobbyName: rx
      } = xx;
      const {
        t: hx
      } = (0, Xx.D)(), {
        state: cx
      } = Ox, Jx = Dx(), tx = null !== (Hx = cx.whitelist) && void 0 !== Hx ? Hx : [];
      return (0, Qx.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Qx.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Qx.jsx)(Nx.d, {
            label: hx("worldSocial:whoCanJoin")
          }), (0, Qx.jsx)("div", {
            className: "LobbyManageModeText",
            children: hx(`worldSocial:${cx.visibility}`)
          })]
        }), "whitelist" === cx.visibility && cx.you.canEditWhitelist && (0, Qx.jsx)(kx, {
          state: cx,
          lobbyName: rx,
          listed: tx,
          isListed: xx => {
            var Hx;
            return null !== (Hx = Jx.get(xx.toLowerCase())) && void 0 !== Hx ? Hx : (0, wx.i)(tx, xx)
          },
          iW: (xx, Hx) => {
            (0, Kx.reportAnalyticsClick)(Hx ? {
              id: "lobby_manage.whitelist_add",
              value: "xi"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const rx = xx.toLowerCase();
            Jx.hold(rx, Hx, Ox.send(Hx ? {
              type: "whitelistAdd",
              names: [xx]
            } : {
              type: "whitelistRemove",
              name: xx
            }, `whitelist:${rx}`))
          },
          lF: async xx => {
            (0, Kx.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Hx = await Ox.send({
              type: "whitelistAdd",
              names: [xx]
            }, "whitelist-field");
            return Hx.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Qx.jsx)(bx.e, {
                text: Hx.message
              })
            }
          },
          statusOf: xx => Ox.statusOf(`whitelist:${xx.toLowerCase()}`)
        }), "public" === cx.visibility && null !== cx.listing && (0, Qx.jsx)(yx, {
          manage: Ox,
          listing: cx.listing
        })]
      })
    }
    var KH = Ox(6192),
      hH = Ox(1672);
    const cH = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const JH = (0, rx.memo)((function(xx) {
      var Hx;
      let {
        rule: Ox,
        value: rx,
        status: Kx,
        pending: hx,
        hiddenNames: cx,
        Xp: Jx,
        onAction: tx
      } = xx;
      const {
        t: Sx
      } = (0, Xx.D)(), Dx = xx => Jx(Ox, xx), ox = (xx, Hx) => {
        tx(Ox, xx, Hx)
      }, ix = dx(Sx, Ox.label, cx), Ix = Ox.info ? dx(Sx, Ox.info, cx) : void 0, jx = Ox.placeholder ? dx(Sx, Ox.placeholder, cx) : void 0, Nx = (null !== (Hx = Ox.options) && void 0 !== Hx ? Hx : []).map((xx => ({
        value: xx.value,
        label: dx(Sx, xx.label, cx)
      }))), Ax = Math.max(0, ...Nx.map((xx => function(xx) {
        let Hx = 0;
        for (const Ox of xx) Hx += cH.test(Ox) ? 2 : 1;
        return Hx
      }(xx.label)))), fx = Kx && (0, Qx.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Qx.jsx)(mx, {
          status: Kx
        })
      }), Tx = (0, Qx.jsxs)("div", {
        className: "SliderText",
        children: [ix, void 0 !== Ix && (0, Qx.jsx)(hH.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Ix
        })]
      });
      return "toggle" === Ox.kind ? (0, Qx.jsxs)(Qx.Fragment, {
        children: [(0, Qx.jsx)(KH.b, {
          label: ix,
          checked: !0 === rx,
          circleInfoText: Ix,
          disabled: hx,
          onClick: Dx
        }), fx]
      }) : "choice" === Ox.kind && Nx.length <= 3 ? (0, Qx.jsxs)(Qx.Fragment, {
        children: [(0, Qx.jsx)(KH.f, {
          label: ix,
          options: Nx,
          value: String(rx),
          circleInfoText: Ix,
          onChange: Dx
        }), fx]
      }) : (0, Qx.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Tx, "choice" === Ox.kind && (0, Qx.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": Ax
          },
          children: (0, Qx.jsx)(Fx.e, {
            options: Nx,
            value: String(rx),
            disabled: hx,
            revealOnOpen: !0,
            onChange: xx => {
              Dx(xx.value)
            }
          })
        }), ("number" === Ox.kind || "text" === Ox.kind) && (0, Qx.jsx)(nx, {
          value: null === rx ? "" : String(rx),
          placeholder: jx,
          ariaLabel: ix,
          onSave: xx => {
            const Hx = xx.trim(),
              rx = Number(Hx);
            return Dx("number" === Ox.kind && "" !== Hx && Number.isFinite(rx) ? rx : Hx)
          }
        }), "action" === Ox.kind && (0, Qx.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Nx.length > 3 && (0, Qx.jsx)(Fx.e, {
            options: Nx,
            value: {
              value: "",
              label: null !== jx && void 0 !== jx ? jx : ix
            },
            disabled: hx,
            revealOnOpen: !0,
            onChange: xx => {
              ox(xx.value)
            }
          }), Nx.length > 0 && Nx.length <= 3 && Nx.map((xx => (0, Qx.jsx)(ax.h, {
            className: "SmallTextLight",
            disabled: hx,
            onClick: () => {
              ox(xx.value)
            },
            children: xx.label
          }, xx.value))), 0 === Nx.length && (0, Qx.jsx)(ax.h, {
            className: "SmallTextLight",
            disabled: hx,
            onClick: () => {
              ox()
            },
            children: null !== jx && void 0 !== jx ? jx : ix
          })]
        }), "names" === Ox.kind && (0, Qx.jsx)(tH, {
          names: Array.isArray(rx) ? rx : [],
          pending: hx,
          onAction: ox
        }), fx]
      })
    }));

    function tH(xx) {
      let {
        names: Hx,
        pending: Ox,
        onAction: Kx
      } = xx;
      const {
        t: hx
      } = (0, Xx.D)(), cx = (0, rx.useRef)(null), [Jx, tx] = (0, rx.useState)(""), Sx = () => {
        const xx = Jx.trim();
        "" !== xx && (Kx(xx, "add"), cx.current && (cx.current.value = ""), tx(""))
      };
      return (0, Qx.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Hx.map((xx => (0, Qx.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Qx.jsx)("span", {
            className: "LobbyManageNameText",
            children: xx
          }), (0, Qx.jsx)(ax.h, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: hx("lobbyManage:removeName", {
              name: xx
            }),
            disabled: Ox,
            onClick: () => {
              Kx(xx, "remove")
            },
            children: (0, Qx.jsx)(Ix.e, {
              name: "xmark"
            })
          })]
        }, xx))), (0, Qx.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Qx.jsx)(Mx.b, {
            domRef: cx,
            placeholderText: hx("lobbyManage:namePlaceholder"),
            ariaLabel: hx("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: xx => {
              tx(xx)
            },
            onEnter: Sx
          }), (0, Qx.jsx)(ax.h, {
            className: "SmallTextLight",
            disabled: Ox || "" === Jx.trim(),
            onClick: Sx,
            children: hx("lobbyManage:addHere")
          })]
        })]
      })
    }
    const SH = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function DH(xx, Hx) {
      return SH.map((Ox => {
        let {
          group: rx,
          title: Kx
        } = Ox;
        const hx = xx.filter((xx => xx.group === rx && void 0 === xx.parent)).map((Ox => {
          const rx = !0 === Hx(Ox) ? xx.filter((xx => xx.parent === Ox.key)) : [];
          return {
            rule: Ox,
            children: rx
          }
        }));
        return {
          group: rx,
          title: Kx,
          items: hx
        }
      }))
    }

    function oH(xx) {
      return xx.flatMap((xx => {
        let {
          items: Hx
        } = xx;
        return Hx.flatMap((xx => {
          let {
            rule: Hx,
            children: Ox
          } = xx;
          return [Hx, ...Ox]
        }))
      }))
    }

    function iH(xx) {
      let {
        manage: Hx,
        rowsShown: Ox
      } = xx;
      const {
        t: hx
      } = (0, Xx.D)(), cx = (0, Tx.i)("hiddenPlayerNames"), {
        rules: Jx
      } = Hx.state, tx = Dx(), Sx = xx => {
        const Hx = tx.get(xx.key);
        return void 0 === Hx ? xx.value : Hx
      }, ox = DH(Jx, Sx), [ix] = (0, rx.useState)((() => oH(ox).map((xx => xx.key)))), Ix = Ox === 1 / 0 ? null : new Set(ix.slice(0, Ox)), jx = xx => null === Ix || Ix.has(xx.key), {
        hold: Ax
      } = tx, fx = (0, rx.useCallback)(((xx, Ox) => {
        (0, Kx.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: xx.key
        });
        const rx = Hx.send({
          type: "setRule",
          key: xx.key,
          value: Ox
        }, `rule:${xx.key}`);
        return Ax(xx.key, Ox, rx), rx
      }), [Hx, Ax]), ax = (0, rx.useCallback)(((xx, Ox, rx) => {
        (0, Kx.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: xx.key
        }), Hx.send({
          type: "ruleAction",
          key: xx.key,
          ...void 0 === Ox ? {} : {
            arg: Ox
          },
          ...void 0 === rx ? {} : {
            op: rx
          }
        }, `rule:${xx.key}`, void 0 === rx ? hx("lobbyManage:setJustNow") : void 0)
      }), [Hx, hx]), Px = xx => {
        const Ox = `rule:${xx.key}`;
        return (0, Qx.jsx)(JH, {
          rule: xx,
          value: Sx(xx),
          status: Hx.statusOf(Ox),
          pending: Hx.isPending(Ox),
          hiddenNames: cx,
          Xp: fx,
          onAction: ax
        }, xx.key)
      };
      return (0, Qx.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: ox.map((xx => {
          let {
            group: Hx,
            title: Ox,
            items: Kx
          } = xx;
          const cx = Kx.filter((xx => {
            let {
              rule: Hx
            } = xx;
            return jx(Hx)
          }));
          return 0 === cx.length ? null : (0, Qx.jsxs)(rx.Fragment, {
            children: [(0, Qx.jsx)(Nx.d, {
              label: hx(Ox)
            }), cx.map((xx => {
              let {
                rule: Hx,
                children: Ox
              } = xx;
              return 0 === Ox.length ? Px(Hx) : (0, Qx.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Px(Hx), Ox.filter(jx).map(Px)]
              }, Hx.key)
            }))]
          }, Hx)
        }))
      })
    }
    const XH = {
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
      IH = 5,
      jH = (0, rx.memo)((function(xx) {
        let {
          page: Hx,
          manage: Ox,
          leaderboard: Kx,
          focusRequest: hx,
          onFocused: cx,
          ruleRowsShown: Jx
        } = xx;
        return "leaderboard" === Hx ? (0, Qx.jsx)(rx.Suspense, {
          fallback: (0, Qx.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Qx.jsx)(jx.c, {})
          }),
          children: Kx
        }) : "joining" === Hx ? (0, Qx.jsx)(xH, {
          manage: Ox
        }) : "rules" === Hx ? (0, Qx.jsx)(iH, {
          manage: Ox,
          rowsShown: Jx
        }) : (0, Qx.jsx)(Ex, {
          manage: Ox,
          focusRequest: hx,
          onFocused: cx
        })
      }));

    function NH(xx) {
      let {
        page: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Xx.D)(), rx = XH[Hx];
      return (0, Qx.jsxs)(Qx.Fragment, {
        children: [(0, Qx.jsx)(Ix.e, {
          name: rx.icon
        }), " ", (0, Qx.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: Ox(rx.title)
        })]
      })
    }

    function AH(xx) {
      var Hx;
      const {
        t: Ox
      } = (0, Xx.D)(), {
        pages: hx,
        landing: cx
      } = xx, tx = (0, rx.useRef)(null), Sx = (0, rx.useRef)(null), Dx = (0, rx.useRef)(null), ox = (0, rx.useRef)(new Map), [Ix, jx] = (0, rx.useState)(null), Tx = (0, rx.useRef)(Ix), ax = (0, rx.useRef)(0), [Px, zx] = (0, rx.useState)(hx[0]), Wx = null !== Ix && void 0 !== Ix ? Ix : hx.includes(Px) ? Px : hx[0], [Yx] = (0, rx.useState)(null !== (Hx = null === cx || void 0 === cx ? void 0 : cx.page) && void 0 !== Hx ? Hx : null), Fx = null !== Yx && hx.includes(Yx) ? [Yx, ...hx.filter((xx => xx !== Yx))] : hx, [ux] = (0, rx.useState)((() => {
        const Hx = oH(DH(xx.manage.state.rules, (xx => xx.value)));
        return Math.max(1, Math.ceil(Hx.length / IH))
      })), dx = Fx.flatMap((xx => "rules" === xx ? Array(ux).fill(xx) : [xx])), Gx = function(xx, Hx) {
        const [Ox, Kx] = (0, rx.useState)(xx), hx = Ox >= Hx;
        return hx && Ox !== 1 / 0 && Kx(1 / 0), (0, rx.useLayoutEffect)((() => {
          if (hx) return;
          let xx = !0;
          return (0, fx.e)().then((() => {
            xx && Kx((xx => xx + 1))
          })), () => {
            xx = !1
          }
        }), [Ox, hx]), hx ? 1 / 0 : Ox
      }(1, dx.length), bx = dx.slice(0, Gx), Mx = new Set(bx), mx = Gx < dx.length, sx = mx ? bx.filter((xx => "rules" === xx)).length * IH : 1 / 0, nx = (0, rx.useRef)(xx.focusRequest);
      nx.current = xx.focusRequest;
      const lx = xx => {
          Tx.current = xx, jx(xx)
        },
        ex = () => {
          var xx, Hx;
          tx.current.style.scrollPaddingTop = `${null!==(xx=null===(Hx=Dx.current)||void 0===Hx?void 0:Hx.offsetHeight)&&void 0!==xx?xx:0}px`
        },
        px = xx => {
          const Hx = tx.current,
            Ox = ox.current.get(xx);
          if (void 0 === Ox) return;
          const rx = document.activeElement,
            Kx = nx.current,
            hx = null === Kx ? null : Ox.querySelector(`[data-lobby-manage-row="${CSS.escape(Kx.name)}"]`);
          ex(), rx instanceof HTMLElement && null !== hx && void 0 !== hx && hx.contains(rx) ? rx.scrollIntoView({
            block: "center"
          }) : null === Ox.previousElementSibling ? Hx.scrollTop = 0 : Ox.scrollIntoView({
            block: "start"
          }), ax.current = Hx.scrollTop
        },
        Ex = xx => {
          (0, Kx.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: xx
          }), lx(xx), px(xx)
        },
        Rx = () => {
          var xx, Hx;
          const Ox = tx.current,
            rx = Ox.getBoundingClientRect().top + (null !== (xx = null === (Hx = Dx.current) || void 0 === Hx ? void 0 : Hx.offsetHeight) && void 0 !== xx ? xx : 0),
            Kx = hx.map((xx => {
              var Hx, Ox;
              return (null !== (Hx = null === (Ox = ox.current.get(xx)) || void 0 === Ox ? void 0 : Ox.getBoundingClientRect().top) && void 0 !== Hx ? Hx : 1 / 0) - rx
            })),
            cx = !mx && Ox.scrollTop + Ox.clientHeight >= Ox.scrollHeight - 1;
          zx(hx[(0, Jx.j)(Kx, cx)])
        },
        Ux = () => {
          null !== Tx.current && (lx(null), Rx())
        };
      (0, rx.useLayoutEffect)((() => {
        null !== cx && hx.includes(cx.page) && Ex(cx.page)
      }), [null === cx || void 0 === cx ? void 0 : cx.seq]), (0, rx.useLayoutEffect)((() => {
        null === Tx.current || hx.includes(Tx.current) || Ux()
      }));
      const {
        onFocused: qx
      } = xx, Lx = (0, rx.useCallback)((xx => {
        null !== Tx.current && px(Tx.current), qx(xx)
      }), [qx]);
      (0, rx.useLayoutEffect)((() => {
        const xx = Tx.current;
        null !== xx && (!mx || hx.indexOf(dx[Gx - 1]) < hx.indexOf(xx)) && px(xx)
      }), [Gx]), (0, rx.useEffect)((() => {
        const xx = new ResizeObserver((() => {
          null !== Tx.current ? px(Tx.current) : ex()
        }));
        return xx.observe(tx.current), xx.observe(Sx.current), () => {
          xx.disconnect()
        }
      }), []), (0, rx.useLayoutEffect)((() => {
        const xx = Dx.current,
          Hx = null === xx || void 0 === xx ? void 0 : xx.querySelector(".SegmentedToggleOptionSelected");
        Hx && (xx.scrollLeft = Math.min(Hx.offsetLeft, Math.max(xx.scrollLeft, Hx.offsetLeft + Hx.offsetWidth - xx.clientWidth)))
      }), [Wx]);
      return (0, Qx.jsxs)("div", {
        ref: tx,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === Tx.current ? Rx() : Math.abs(tx.current.scrollTop - ax.current) > 1 && Ux()
        },
        onClick: xx => {
          var Hx;
          null !== (Hx = Dx.current) && void 0 !== Hx && Hx.contains(xx.target) || Ux()
        },
        onFocus: xx => {
          var Hx;
          const Ox = null === Tx.current ? null : ox.current.get(Tx.current);
          !Ox || Ox.contains(xx.target) || null !== (Hx = Dx.current) && void 0 !== Hx && Hx.contains(xx.target) || Ux()
        },
        children: [hx.length > 1 && (0, Qx.jsx)("div", {
          ref: Dx,
          className: "LobbyManageChips",
          children: (0, Qx.jsx)(Ax.b, {
            options: hx.map((xx => ({
              value: xx,
              label: (0, Qx.jsx)(NH, {
                page: xx
              }),
              ariaLabel: Ox(XH[xx].title)
            }))),
            value: Wx,
            padTabs: "2",
            ariaLabel: Ox("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Ex
          })
        }), (0, Qx.jsx)("div", {
          ref: Sx,
          className: ix()("LobbyManageInner", {
            Staging: mx
          }),
          children: hx.filter((xx => Mx.has(xx))).map((Hx => {
            const Ox = Hx === Ix;
            return (0, Qx.jsxs)("section", {
              ref: xx => {
                xx ? ox.current.set(Hx, xx) : ox.current.delete(Hx)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": Ox || void 0,
              children: [hx.length > 1 && (0, Qx.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": Ox || void 0,
                "data-pad-unavailable": Ox || void 0,
                children: (0, Qx.jsx)(Nx.d, {
                  label: (0, Qx.jsx)(NH, {
                    page: Hx
                  })
                })
              }), (0, Qx.jsx)(jH, {
                page: Hx,
                manage: xx.manage,
                leaderboard: xx.leaderboard,
                focusRequest: xx.focusRequest,
                onFocused: Lx,
                ruleRowsShown: "rules" === Hx ? sx : 1 / 0
              })]
            }, Hx)
          }))
        })]
      })
    }

    function fH(xx) {
      return void 0 === (null === xx || void 0 === xx ? void 0 : xx.page) ? null : {
        page: xx.page,
        seq: xx.seq
      }
    }

    function TH(xx) {
      let {
        leaderboard: Hx
      } = xx;
      const Ox = function() {
          const xx = (0, tx.k)("lobbyManage"),
            [Hx, Ox] = (0, rx.useReducer)((xx => xx + 1), 0),
            [Kx] = (0, rx.useState)((() => new Sx.c(Ox)));
          return (0, rx.useEffect)((() => {
            const xx = Kx.nextDeadline();
            if (null === xx) return;
            const Hx = setTimeout((() => {
              Kx.expire(Date.now()), Ox()
            }), Math.max(0, xx - Date.now()));
            return () => {
              clearTimeout(Hx)
            }
          })), (0, rx.useMemo)((() => null === xx ? null : {
            state: xx,
            send: (xx, Hx, rx) => {
              const hx = Kx.send(xx, Hx, null !== rx && void 0 !== rx ? rx : null);
              return Ox(), hx
            },
            statusOf: xx => Kx.statusOf(xx, Date.now()),
            showStatus: (xx, Hx) => {
              Kx.show(xx, Hx)
            },
            isPending: xx => Kx.isPending(xx)
          }), [xx, Hx, Kx])
        }(),
        Dx = (0, Jx.n)((0, hx.c)()),
        ox = (0, cx.h)(),
        [ix, Xx] = (0, rx.useState)((() => fH(ox))),
        [Ix, jx] = (0, rx.useState)(null);
      return (0, rx.useEffect)((() => {
        null === ox && (0, Kx.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, rx.useEffect)((() => {
        null !== ox && (Xx((xx => (null === xx || void 0 === xx ? void 0 : xx.seq) === ox.seq ? xx : fH(ox))), void 0 !== ox.focusName && "players" === ox.page ? jx({
          name: ox.focusName,
          seq: ox.seq
        }) : (0, cx.g)(ox.seq))
      }), [null === ox || void 0 === ox ? void 0 : ox.seq]), null === Ox ? null : (0, Qx.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, Qx.jsx)(AH, {
          pages: (0, Jx.i)(Ox.state, Dx),
          manage: Ox,
          leaderboard: Hx,
          focusRequest: Ix,
          onFocused: cx.g,
          landing: ix
        })
      })
    }
  },
  39008: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      f: () => tx
    });
    var rx = Ox(1803),
      Kx = Ox(2336),
      hx = Ox(2318);
    const cx = 1e4;
    let Jx = 0;

    function tx(xx) {
      const Hx = ++Jx;
      return new Promise((Ox => {
        const Jx = Hx => {
            tx(), clearTimeout(Sx), !1 === (null === Hx || void 0 === Hx ? void 0 : Hx.ok) && (0, rx.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: xx.type
            }), Ox(Hx)
          },
          tx = Kx.b.subscribe("lobbyManage", (xx => {
            const Ox = function(xx, Hx) {
              var Ox;
              return null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.results.find((xx => xx.requestId === Hx))) && void 0 !== Ox ? Ox : null
            }(xx, Hx);
            null !== Ox && Jx(Ox)
          })),
          Sx = setTimeout((() => {
            Jx(null)
          }), cx);
        hx.gameBridge.send("lobbyManage", {
          ...xx,
          requestId: Hx
        })
      }))
    }
    const Sx = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Dx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tx;
        this.onChange = xx, this.sendAction = Hx, this.pending = new Map, this.statuses = new Map
      }
      send(xx, Hx, Ox) {
        var rx;
        return this.statuses.delete(Hx), this.pending.set(Hx, (null !== (rx = this.pending.get(Hx)) && void 0 !== rx ? rx : 0) + 1), this.sendAction(xx).then((xx => {
          var rx;
          const Kx = null !== xx && void 0 !== xx ? xx : {
              requestId: -1,
              ok: !1,
              message: Sx
            },
            hx = (null !== (rx = this.pending.get(Hx)) && void 0 !== rx ? rx : 1) - 1;
          hx > 0 ? this.pending.set(Hx, hx) : this.pending.delete(Hx);
          const cx = !Kx.ok || Kx.message.length > 0 ? Kx.message : null === Ox ? null : [Ox];
          return null !== cx && this.statuses.set(Hx, {
            ok: Kx.ok,
            text: cx,
            until: Date.now() + 4e3
          }), this.onChange(), Kx
        }))
      }
      show(xx, Hx) {
        this.statuses.set(xx, {
          ...Hx,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(xx) {
        for (const [Hx, Ox] of this.statuses) Ox.until <= xx && this.statuses.delete(Hx)
      }
      nextDeadline() {
        let xx = null;
        for (const Ox of this.statuses.values()) {
          var Hx;
          xx = Math.min(null !== (Hx = xx) && void 0 !== Hx ? Hx : 1 / 0, Ox.until)
        }
        return xx
      }
      statusOf(xx, Hx) {
        const Ox = this.statuses.get(xx);
        return !Ox || Ox.until <= Hx ? null : {
          ok: Ox.ok,
          text: Ox.text
        }
      }
      isPending(xx) {
        return this.pending.has(xx)
      }
    }
  },
  39016: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx,
      e: () => ox,
      g: () => Dx,
      i: () => Sx,
      k: () => cx,
      o: () => rx,
      r: () => hx
    });
    const rx = 2;

    function Kx(xx, Hx, Ox) {
      const rx = xx.filter((xx => xx.name !== Hx)),
        Kx = rx.filter((xx => "none" === xx.role)).sort(((xx, Hx) => Hx.at - xx.at)),
        hx = rx.filter((xx => "none" !== xx.role)).sort(((xx, Hx) => Ox.indexOf(xx.role) - Ox.indexOf(Hx.role) || Hx.at - xx.at));
      return [...xx.some((xx => xx.name === Hx)) && null !== Hx ? [Hx] : [], ...[...Kx, ...hx].map((xx => xx.name))]
    }

    function hx(xx, Hx) {
      const Ox = xx.banned.map((xx => xx.name)),
        rx = new Set(Ox);
      return {
        here: Kx(xx.here, Hx, xx.roles.map((xx => xx.role))),
        away: xx.away.filter((xx => !rx.has(xx.name))).map((xx => xx.name)),
        banned: Ox
      }
    }

    function cx(xx, Hx, Ox) {
      const rx = new Set([...xx.here, ...xx.away, ...xx.banned]),
        Kx = hx(Hx, Ox),
        cx = Hx => {
          const Ox = Kx[Hx].filter((xx => !rx.has(xx)));
          for (const xx of Ox) rx.add(xx);
          return [...xx[Hx], ...Ox]
        };
      return {
        here: cx("here"),
        away: cx("away"),
        banned: cx("banned")
      }
    }

    function Jx(xx, Hx) {
      const Ox = xx.here.find((xx => xx.name === Hx));
      if (Ox) return {
        section: "here",
        player: Ox
      };
      const rx = xx.banned.find((xx => xx.name === Hx));
      if (rx) return {
        section: "banned",
        bannedAt: rx.at
      };
      const Kx = xx.away.find((xx => xx.name === Hx));
      return Kx ? {
        section: "away",
        player: Kx
      } : {
        section: "gone"
      }
    }
    const tx = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Sx(xx) {
      const Hx = xx.can.roles.filter((Hx => "none" !== Hx || "none" !== xx.role));
      return Hx.some((Hx => Hx !== xx.role)) ? Hx : []
    }

    function Dx(xx, Hx) {
      if ("banned" === xx.section) return {
        ...tx,
        unban: !0
      };
      if ("gone" === xx.section) return tx;
      const {
        player: Ox
      } = xx, rx = "here" === xx.section, Kx = Sx(Ox), hx = rx && Hx && null !== Ox.gamemode && Ox.can.gamemode;
      return {
        gamemode: hx,
        roles: Kx,
        fixedRole: 0 !== Kx.length || "none" === Ox.role && !hx ? null : Ox.role,
        kick: rx && Ox.can.kick,
        ban: Ox.can.ban,
        unban: !1
      }
    }

    function ox(xx, Hx) {
      return xx.here.filter((xx => xx.name !== Hx && "none" === xx.role && xx.can.kick)).length
    }
  },
  39147: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ox
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(2027),
      Jx = Ox(1778),
      tx = Ox(1636),
      Sx = Ox(1641),
      Dx = Ox(1484);

    function ox(xx) {
      let {
        label: Hx,
        icon: Ox,
        placeholder: Kx,
        onSubmit: ox
      } = xx;
      const ix = (0, rx.useRef)(null),
        [Xx, Ix] = (0, rx.useState)(""),
        [jx, Nx] = (0, rx.useState)("Enter"),
        [Ax, fx] = (0, rx.useState)(null);
      (0, rx.useEffect)((() => {
        if ("Success" !== jx && "Error" !== jx) return;
        const xx = setTimeout((() => {
          "Success" === jx && ix.current && (ix.current.value = "", Ix("")), Nx("Enter")
        }), "Success" === jx ? 1e3 : 4e3);
        return () => {
          clearTimeout(xx)
        }
      }), [jx]);
      const Tx = () => {
        const xx = Xx.trim();
        "" !== xx && "Enter" === jx && (Nx("Loading"), ox(xx).then((xx => {
          ix.current && ("error" in xx ? null === xx.error ? Nx("Enter") : (fx(xx.error), Nx("Error")) : Nx("Success"))
        })))
      };
      return (0, Dx.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: xx => {
          xx.target === ix.current && "Escape" !== xx.key && xx.stopPropagation()
        },
        children: [(0, Dx.jsxs)("div", {
          className: hx()("AddFriendBodyOverlay", `AddFriendBodyOverlay${jx}`),
          children: ["Loading" === jx && (0, Dx.jsx)(tx.c, {}), "Success" === jx && (0, Dx.jsx)(Sx.e, {
            name: "check"
          }), "Error" === jx && Ax]
        }), (0, Dx.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Dx.jsx)(cx.b, {
            className: "PlayerSearchInput",
            domRef: ix,
            maxLength: 32,
            placeholderText: Kx,
            ariaLabel: Kx,
            stopPropagation: !1,
            onValueChange: xx => {
              Ix(xx)
            },
            onEnter: Tx
          }), (0, Dx.jsxs)(Jx.g, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== jx || "" === Xx.trim(),
            onClick: Tx,
            children: [(0, Dx.jsx)(Sx.e, {
              name: Ox
            }), " ", Hx]
          })]
        })]
      })
    }
  },
  39135: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ox
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(1360),
      Jx = Ox(1641),
      tx = Ox(1484);
    const Sx = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Dx = ["unlisted", "public", "whitelist", "private"];

    function ox(xx) {
      let {
        visibility: Hx,
        onPick: Ox
      } = xx;
      const {
        t: Kx
      } = (0, cx.D)(), ox = (0, rx.useRef)([]);
      return (0, tx.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Kx("worldSocial:whoCanJoin"),
        children: Dx.map(((xx, rx) => {
          const cx = xx === Hx;
          return (0, tx.jsxs)("button", {
            ref: xx => {
              ox.current[rx] = xx
            },
            type: "button",
            className: hx()("WorldSocialTile", {
              WorldSocialTileSelected: cx
            }),
            "aria-pressed": cx,
            tabIndex: cx ? 0 : -1,
            onKeyDown: xx => {
              ((xx, Hx) => {
                const Ox = "ArrowRight" === xx.key || "ArrowDown" === xx.key ? 1 : "ArrowLeft" === xx.key || "ArrowUp" === xx.key ? -1 : 0;
                var rx;
                0 !== Ox && (xx.preventDefault(), null === (rx = ox.current[(Hx + Ox + Dx.length) % Dx.length]) || void 0 === rx || rx.focus())
              })(xx, rx)
            },
            onClick: () => {
              Ox(xx)
            },
            children: [(0, tx.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, tx.jsx)(Jx.e, {
                name: Sx[xx]
              })
            }), (0, tx.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, tx.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Kx(`worldSocial:${xx}`)
              }), (0, tx.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Kx(`worldSocial:${xx}Description`)
              })]
            })]
          }, xx)
        }))
      })
    }
  },
  39140: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx
    });
    var rx = Ox(1360),
      Kx = Ox(3969),
      hx = Ox(5416),
      cx = Ox(1484);

    function Jx(xx) {
      let {
        xi: Hx,
        children: Ox,
        ...Jx
      } = xx;
      const {
        t: tx
      } = (0, rx.D)();
      return (0, cx.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Hx.onChange(!Hx.on)
        },
        children: (0, cx.jsx)(Kx.h, {
          ...Jx,
          opensProfileCard: !1,
          children: (0, cx.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: xx => {
              xx.stopPropagation()
            },
            children: [Ox, (0, cx.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, cx.jsx)(hx.c, {
                checked: Hx.on,
                disabled: !1,
                ariaLabel: tx("worldSocial:letJoin", {
                  playerName: Jx.playerSocialPreview.name
                }),
                onChange: xx => {
                  Hx.onChange(xx.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  39127: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Ix
    });
    var rx = Ox(64),
      Kx = Ox(1360),
      hx = Ox(2242),
      cx = Ox(99),
      Jx = Ox(17),
      tx = Ox(1803),
      Sx = Ox(3999),
      Dx = Ox(35850),
      ox = Ox(1778),
      ix = Ox(1641),
      Xx = Ox(1484);

    function Ix(xx) {
      let {
        worldCode: Hx,
        message: Ox
      } = xx;
      const {
        t: Ix
      } = (0, Kx.D)(), {
        isTouchScreen: jx
      } = (0, Jx.k)(["isTouchScreen"]), Nx = cx.featureFlags.canUseInviteLinks, Ax = (0, Dx.m)(Nx && null === Ox), [fx, Tx] = (0, Sx.g)(), ax = (0, rx.useRef)(null);
      if (null !== Ox) return (0, Xx.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Xx.jsx)(ix.e, {
          name: "lock"
        }), (0, Xx.jsx)("span", {
          children: Ox
        })]
      });
      const Px = Nx ? Ax : Hx,
        zx = jx && Nx && (0, Sx.b)();
      return (0, Xx.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!Nx && (0, Xx.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Ix("worldSocial:worldCode")
        }), (0, Xx.jsx)("input", {
          ref: ax,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== Px && void 0 !== Px ? Px : "",
          "aria-label": Ix(Nx ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: xx => {
            xx.currentTarget.select()
          }
        }), (0, Xx.jsxs)(ox.g, {
          className: "WorldSocialCopy",
          disabled: null === Px,
          onClick: () => {
            null !== Px && (0, Sx.f)(Px, {
              useShareSheet: zx,
              onOutcome: xx => {
                if ((0, tx.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== xx || Nx ? xx : "code"
                  }), "copied" === xx) Tx();
                else if ("failed" === xx) {
                  var Hx;
                  null === (Hx = ax.current) || void 0 === Hx || Hx.focus(), hx.g.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, Xx.jsx)(ix.e, {
            name: fx ? "check" : zx ? "up-from-bracket" : "copy"
          }), " ", Ix(fx ? "general:copied" : zx ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  39138: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Xx,
      h: () => ix,
      i: () => ox
    });
    var rx = Ox(716),
      Kx = Ox(1360),
      hx = Ox(1979),
      cx = Ox(3969),
      Jx = Ox(3913),
      tx = Ox(1778),
      Sx = Ox(39140),
      Dx = Ox(1484);

    function ox(xx, Hx) {
      var Ox;
      return {
        isError: !1,
        name: xx,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Hx && void 0 !== Hx ? Hx : {},
        nameColour: null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.nameColour) && void 0 !== Ox ? Ox : rx.b,
        location: {
          status: "offline"
        }
      }
    }

    function ix(xx) {
      let {
        player: Hx,
        isFriend: Ox = !1,
        status: rx,
        showLocation: tx = void 0 === rx,
        xi: ox,
        onSendFriendRequest: ix,
        actions: Xx,
        zIndex: Ix
      } = xx;
      const {
        t: jx
      } = (0, Kx.D)();
      let Nx = rx;
      null !== ox && void 0 !== ox && ox.on && (Nx = (0, Dx.jsxs)(Dx.Fragment, {
        children: [null !== rx && void 0 !== rx ? rx : (0, Dx.jsx)(Jx.c, {
          socialPreview: Hx
        }), (0, Dx.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", jx("worldSocial:canJoin")]
        })]
      }));
      const Ax = {
        playerSocialPreview: Hx,
        isFriend: Ox,
        hideFriendBadge: !0,
        onFriendRemoved: Ox ? xx => {
          hx.c.removeFriendFromState(xx)
        } : void 0,
        status: Nx,
        showLocation: tx,
        onSendFriendRequest: ix,
        zIndex: Ix
      };
      return ox ? (0, Dx.jsx)(Sx.c, {
        ...Ax,
        xi: ox,
        children: Xx
      }) : (0, Dx.jsx)(cx.h, {
        ...Ax,
        opensProfileCard: !1,
        children: Xx || void 0
      })
    }

    function Xx(xx) {
      let {
        row: Hx,
        xi: Ox,
        canInvite: rx,
        invited: hx,
        onInvite: cx,
        zIndex: Jx
      } = xx;
      const {
        t: Sx
      } = (0, Kx.D)(), ox = "online" === Hx.place ? tx.g : tx.h;
      return (0, Dx.jsx)(ix, {
        player: Hx.friend,
        isFriend: !0,
        status: "here" === Hx.place ? Sx("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        xi: Ox,
        zIndex: Jx,
        actions: rx && (0, Dx.jsx)(ox, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: hx,
          onClick: cx,
          ariaLabel: `${Sx("worldSocial:invite")} ${Hx.friend.name}`,
          children: Sx(hx ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  39111: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => tx,
      e: () => cx,
      f: () => Sx
    });
    var rx = Ox(64),
      Kx = Ox(5676),
      hx = Ox(2242);

    function cx(xx) {
      const Hx = {
        lobbyName: xx,
        answer: null,
        response: Kx.d.getSocialSettings(xx)
      };
      return Hx.response.then((xx => {
        Hx.answer = xx
      })), Hx
    }
    const Jx = new Map;

    function tx(xx) {
      Jx.set(xx.lobbyName, xx)
    }

    function Sx(xx) {
      const [Hx] = (0, rx.useState)((() => function(xx) {
        var Hx;
        const Ox = null !== (Hx = Jx.get(xx)) && void 0 !== Hx ? Hx : null;
        return null !== Ox && void 0 !== Ox && Ox.answer && "error" in Ox.answer ? null : Ox
      }(xx))), [Ox, cx] = (0, rx.useState)((() => null !== Hx && void 0 !== Hx && Hx.answer && "settings" in Hx.answer ? Hx.answer.settings : null)), [tx, Sx] = (0, rx.useState)(!0), [Dx, ox] = (0, rx.useState)(null !== Ox), ix = (0, rx.useRef)(Ox);
      ix.current = Ox;
      const Xx = (0, rx.useRef)(0),
        Ix = (0, rx.useRef)(0),
        jx = (0, rx.useRef)(!1),
        Nx = (0, rx.useRef)(!0),
        Ax = (0, rx.useCallback)((async Hx => {
          const Ox = ++Xx.current,
            rx = await (null !== Hx && void 0 !== Hx ? Hx : Kx.d.getSocialSettings(xx));
          Nx.current && Ox === Xx.current && (ox(!0), Sx(!1), "error" in rx || cx(rx.settings))
        }), [xx]),
        fx = (0, rx.useCallback)((() => {
          Sx(!0), Ax()
        }), [Ax]),
        Tx = (0, rx.useCallback)((() => {
          Ix.current > 0 ? jx.current = !0 : Ax()
        }), [Ax]);
      (0, rx.useEffect)((() => (Nx.current = !0, Jx.delete(xx), Sx(!0), Ax(null === Hx || void 0 === Hx ? void 0 : Hx.response), () => {
        Nx.current = !1
      })), [Ax, xx, Hx]);
      const ax = xx => {
        Xx.current++, Sx(!1), ix.current = xx, cx(xx)
      };
      return {
        settings: Ox,
        loading: tx,
        answered: Dx,
        retry: fx,
        refresh: Tx,
        change: async function(Hx, Ox) {
          let {
            quiet: rx = !1,
            onAnswer: cx
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Jx = ix.current;
          if (null === Jx) return !1;
          ax(Ox(Jx)), Ix.current > 0 && (jx.current = !0), Ix.current++;
          const tx = await Kx.d.setSocialSettings(xx, Hx);
          Ix.current--;
          const Sx = !("error" in tx);
          if (!Nx.current) return Sx;
          if (null === cx || void 0 === cx || cx(tx), rx);
          else if ("error" in tx) hx.g.showMessage({
            translationKey: tx.error
          });
          else
            for (const xx of tx.notFound) hx.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: xx
              }
            });
          if (Ix.current > 0) return Sx;
          const Dx = jx.current;
          return jx.current = !1, !Dx && "settings" in tx ? ax(tx.settings) : (Dx || ax(Jx), Ax()), Sx
        }
      }
    }
  },
  39149: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      c: () => hx
    });
    var rx = Ox(170);
    const Kx = new Map;

    function hx(xx, Hx) {
      var Ox;
      const rx = null !== (Ox = Kx.get(xx)) && void 0 !== Ox ? Ox : new Map;
      rx.set(Hx, Date.now()), Kx.set(xx, rx)
    }

    function cx(xx) {
      const Hx = Kx.get(xx);
      if (!Hx) return [];
      const Ox = Date.now();
      for (const [Kx, hx] of Hx) Ox - hx >= rx.o && Hx.delete(Kx);
      return [...Hx.keys()]
    }
  },
  39119: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      const Ox = Hx.toLowerCase();
      for (const rx of xx)
        if (rx.toLowerCase() === Ox) return !0;
      return !1
    }

    function Kx(xx, Hx, Ox) {
      const Kx = [],
        hx = [],
        cx = [];
      for (const Jx of xx) !Jx.isError && Jx.name && ("inGame" === Jx.location.status && Jx.location.inLobbyName === Hx || rx(Ox, Jx.name) ? hx.push({
        friend: Jx,
        place: "here"
      }) : "offline" === Jx.location.status ? cx.push({
        friend: Jx,
        place: "offline"
      }) : Kx.push({
        friend: Jx,
        place: "online"
      }));
      return [...Kx, ...hx, ...cx]
    }

    function hx(xx, Hx, Ox) {
      const Kx = [],
        hx = xx.flatMap((xx => "here" === xx.place ? [xx.friend.name] : []));
      for (const cx of [...hx, ...Hx]) rx(Kx, cx) || rx(Ox, cx) || Kx.push(cx);
      return Kx
    }

    function cx(xx, Hx) {
      return null === xx || void 0 === xx || !xx.canManage || rx(xx.whitelist, Hx) ? "none" : "whitelist" === xx.visibility ? "required" : "quiet"
    }

    function Jx(xx) {
      if (null === xx) return !0;
      const {
        visibility: Hx
      } = xx;
      return "public" === Hx || "unlisted" === Hx || "whitelist" === Hx && xx.canManage
    }

    function tx(xx, Hx, Ox) {
      if (Ox) {
        const Ox = Hx.filter((Hx => !rx(xx.whitelist, Hx)));
        return {
          ...xx,
          whitelist: [...xx.whitelist, ...Ox]
        }
      }
      return {
        ...xx,
        whitelist: xx.whitelist.filter((xx => !rx(Hx, xx)))
      }
    }

    function Sx(xx, Hx) {
      const Ox = [];
      for (let rx = 0; rx < xx.length; rx += Hx) Ox.push(xx.slice(rx, rx + Hx));
      return Ox
    }
    Ox.d(Hx, {
      d: () => Jx,
      f: () => hx,
      h: () => Kx,
      i: () => rx,
      j: () => Sx,
      k: () => cx,
      m: () => tx
    })
  },
  39366: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx
    });
    var rx = Ox(64),
      Kx = Ox(3633);

    function hx() {
      const xx = (0, Kx.k)("lobbyLeaderboardInfo");
      return (0, rx.useMemo)((() => function(xx) {
        if (null === xx) return null;
        const Hx = Object.entries(xx),
          Ox = Hx.filter((xx => {
            let [, Hx] = xx;
            return void 0 !== Hx
          }));
        if (Ox.length === Hx.length) return xx;
        const rx = Object.fromEntries(Ox),
          Kx = Object.keys(xx).filter((xx => !Object.hasOwn(rx, xx)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Kx.join(", ")}`), rx
      }(xx)), [xx])
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);