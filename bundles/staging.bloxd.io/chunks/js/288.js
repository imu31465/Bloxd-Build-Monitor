export const id = 288;
export const ids = [288];
export const modules = {
  45145: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      LobbyManageView: () => dp
    });
    var Zx = gx(74),
      Px = gx(1812),
      Ux = gx(40586),
      bx = gx(3899),
      Fx = gx(3901),
      fx = gx(3876),
      zx = gx(40045);

    function kx() {
      const [xx, px] = (0, Zx.useState)(new Map);
      return {
        get: px => xx.get(px),
        hold: (0, Zx.useCallback)(((xx, gx, Zx) => {
          px((px => new Map(px).set(xx, gx))), Zx.then((() => {
            px((px => {
              const gx = new Map(px);
              return gx.delete(xx), gx
            }))
          }))
        }), [])
      }
    }
    var sx = gx(1352),
      ax = gx.n(sx),
      wx = gx(1429),
      Nx = gx(1693),
      lx = gx(1780),
      Ix = gx(4693),
      cx = gx(4507),
      vx = gx(5493);
    var dx = gx(2473),
      Yx = gx(1770),
      qx = gx(40048),
      hx = gx(4687),
      nx = gx(4801),
      ox = gx(40299),
      Lx = gx(5152),
      Tx = gx(488);

    function Cx(xx, px, gx) {
      return px.map((px => {
        if ("string" === typeof px) return px;
        const Zx = "str" in px ? px.str : px;
        return "string" === typeof Zx ? Zx : "entityName" in Zx ? Zx.entityName : "translationKey" in Zx ? xx(Zx.translationKey, (0, wx.s)(Zx.params, gx)) : ""
      })).join("")
    }

    function Hx(xx, px, gx, Zx, Px) {
      return Px - Zx < 6e4 ? xx(`${gx}JustNow`) : xx(gx, {
        time: (0, Tx.bb)((0, wx.o)(px, gx), Zx, Px)
      })
    }
    var Bx = gx(2357),
      ex = gx(2074),
      Xx = gx(1526);

    function yx(xx) {
      let {
        status: px
      } = xx;
      return (0, Xx.jsx)("span", {
        className: ax()("LobbyManageStatus", {
          LobbyManageStatusRefused: !px.ok
        }),
        children: (0, Xx.jsx)(Bx.e, {
          text: px.text
        })
      })
    }

    function Dx(xx) {
      let {
        names: px,
        cap: gx,
        filterFrom: Px,
        moreLabel: Ux,
        reveal: bx = null,
        renderRow: Fx
      } = xx;
      const {
        t: fx
      } = (0, wx.D)(), [zx, kx] = (0, Zx.useState)(!1), [sx, ax] = (0, Zx.useState)(""), lx = zx || null !== bx && px.indexOf(bx) >= gx, cx = (lx || px.length <= gx) && null !== Px && px.length > Px, vx = sx.trim().toLowerCase();
      let dx = lx ? px : px.slice(0, gx);
      return cx && "" !== vx && (dx = dx.filter((xx => xx.toLowerCase().includes(vx)))), (0, Xx.jsxs)(Xx.Fragment, {
        children: [cx && (0, Xx.jsx)(ex.d, {
          className: "LobbyManageFilter",
          placeholderText: fx("lobbyManage:findName"),
          ariaLabel: fx("lobbyManage:findName"),
          onValueChange: xx => {
            ax(xx)
          }
        }), dx.length > 0 && (0, Xx.jsx)("div", {
          className: "PlayerRows",
          children: dx.map(((xx, px) => Fx(xx, dx.length - px)))
        }), !lx && px.length > gx && (0, Xx.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Xx.jsx)(Ix.d, {
            label: (0, Xx.jsxs)(Xx.Fragment, {
              children: [Ux, " ", (0, Xx.jsx)(Nx.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              kx(!0)
            }
          })
        })]
      })
    }

    function Jx(xx) {
      let {
        value: px,
        placeholder: gx,
        ariaLabel: Px,
        maxLength: Ux,
        wide: bx = !1,
        onSave: Fx
      } = xx;
      const fx = (0, Zx.useRef)(null),
        [zx, kx] = (0, Zx.useState)(0),
        sx = (0, Zx.useRef)(!0),
        wx = (0, Zx.useRef)(null),
        Nx = (0, Zx.useRef)({
          value: px,
          onSave: Fx
        });
      Nx.current = {
        value: px,
        onSave: Fx
      };
      const lx = () => {
        const xx = wx.current;
        wx.current = null, null !== xx && xx !== Nx.current.value && Nx.current.onSave(xx).then((() => {
          sx.current && kx((xx => xx + 1))
        }))
      };
      return (0, Zx.useEffect)((() => {
        null === wx.current && fx.current && (fx.current.value = px)
      }), [px, zx]), (0, Zx.useEffect)((() => () => {
        sx.current = !1, lx()
      }), []), (0, Xx.jsx)("div", {
        className: ax()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: bx
        }),
        onBlur: lx,
        children: (0, Xx.jsx)(ex.d, {
          domRef: fx,
          defaultValue: px,
          placeholderText: gx,
          ariaLabel: Px,
          maxLength: Ux,
          onValueChange: xx => {
            wx.current = xx
          },
          onEnter: lx
        })
      })
    }
    const Qx = ["mod", "coOwner"],
      Kx = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function Wx(xx) {
      var px, gx, Ux;
      let {
        name: bx,
        place: Fx,
        openedIn: fx,
        isYou: zx,
        manage: sx,
        hiddenNames: ax,
        zIndex: lx
      } = xx;
      const {
        t: Ix,
        selectedLanguage: cx
      } = (0, wx.D)(), [vx, dx] = (0, Zx.useState)(null), {
        state: Tx
      } = sx, Bx = `player:${bx}`, ex = (0, qx.j)(Fx, null !== Tx.gamemodes), Dx = sx.statusOf(Bx), Jx = sx.isPending(Bx), Wx = kx(), tx = Date.now(), Ox = xx => {
        var px, gx;
        return null !== (px = null === (gx = (xx => Tx.roles.find((px => px.role === xx)))(xx)) || void 0 === gx ? void 0 : gx.label) && void 0 !== px ? px : xx
      }, Vx = xx => {
        const px = Kx[xx];
        return void 0 === px ? void 0 : Ix(px)
      }, Mx = "here" === Fx.section || "away" === Fx.section ? Fx.player : null, Gx = null !== (px = Wx.get("role")) && void 0 !== px ? px : null === Mx || void 0 === Mx ? void 0 : Mx.role, Sx = "here" === Fx.section ? Fx.player.id : null, {
        playerSocialPreview: ux,
        isFriend: ix
      } = null === Sx ? {
        playerSocialPreview: (0, ox.i)(bx, null),
        isFriend: !1
      } : (0, nx.h)(Sx, bx), rx = function() {
        sx.send(...arguments)
      }, mx = (xx, px) => {
        Wx.hold("role", xx, sx.send({
          type: "setRole",
          name: bx,
          role: xx
        }, Bx, px))
      };
      let Ex = null;
      if ("ban" === (null === vx || void 0 === vx ? void 0 : vx.kind)) Ex = Ix("lobbyManageEntry:banConfirm", {
        playerName: bx
      });
      else if ("role" === (null === vx || void 0 === vx ? void 0 : vx.kind)) {
        var jx;
        Ex = `${Ix("lobbyManage:roleConfirm",{playerName:bx,role:Ox(vx.role)})} ${null!==(jx=Vx(vx.role))&&void 0!==jx?jx:""}`
      } else if (Dx) Ex = (0, Xx.jsx)(yx, {
        status: Dx
      });
      else if (zx) Ex = Ix("lobbyManage:you");
      else if ("here" === Fx.section) "none" === Fx.player.role && tx - Fx.player.at < 6e5 && (Ex = Hx(Ix, cx.code, "lobbyManage:joinedAgo", Fx.player.at, tx));
      else if ("away" === Fx.section) {
        if (Fx.player.at > 0) {
          const xx = "kicked" === Fx.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          Ex = Hx(Ix, cx.code, xx, Fx.player.at, tx)
        }
      } else "banned" === Fx.section ? null !== Fx.bannedAt && (Ex = Hx(Ix, cx.code, "lobbyManage:bannedAgo", Fx.bannedAt, tx)) : "banned" === fx && (Ex = Ix("lobbyManageEntry:unbanned"));
      return (0, Xx.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": bx,
        children: (0, Xx.jsxs)(hx.f, {
          playerSocialPreview: ux,
          isFriend: ix,
          status: Ex,
          opensProfileCard: !zx && (0, nx.i)(!0, bx, ax),
          zIndex: lx,
          children: [null !== vx && (0, Xx.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === vx.kind && (0, Xx.jsxs)(Yx.L, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                dx(null), rx({
                  type: "ban",
                  name: bx
                }, Bx)
              },
              children: [(0, Xx.jsx)(Nx.b, {
                name: "gavel"
              }), (0, Xx.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Ix("lobbyManageEntry:ban")
              })]
            }), "role" === vx.kind && (0, Xx.jsx)(Yx.g, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: vx.role
              },
              onClick: () => {
                dx(null), mx(vx.role)
              },
              children: Ix("lobbyManage:makeRole", {
                role: Ox(vx.role)
              })
            }), (0, Xx.jsx)(Yx.j, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                dx(null)
              },
              children: Ix("general:cancel")
            })]
          }), null === vx && (0, Xx.jsxs)(Xx.Fragment, {
            children: [(0, Xx.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [ex.gamemode && null !== Mx && (0, Xx.jsx)(Lx.e, {
                options: (null !== (gx = Tx.gamemodes) && void 0 !== gx ? gx : []).map((xx => ({
                  value: xx.value,
                  label: Cx(Ix, xx.label, ax)
                }))),
                value: null !== (Ux = Wx.get("gamemode")) && void 0 !== Ux ? Ux : Mx.gamemode,
                disabled: Jx,
                revealOnOpen: !0,
                onChange: xx => {
                  (0, Px.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: xx.value
                  }), Wx.hold("gamemode", xx.value, sx.send({
                    type: "setGamemode",
                    name: bx,
                    gamemode: xx.value
                  }, Bx))
                }
              }), ex.roles.length > 0 && null !== Mx && (0, Xx.jsx)(Lx.e, {
                options: [...Tx.roles].reverse().filter((xx => ex.roles.includes(xx.role))).map((xx => ({
                  value: xx.role,
                  label: xx.label
                }))),
                value: "none" === Gx ? void 0 : Gx,
                placeholder: Ix("lobbyManageEntry:giveRole"),
                disabled: Jx,
                revealOnOpen: !0,
                onChange: xx => {
                  var px;
                  (px = xx.value) !== (null === Mx || void 0 === Mx ? void 0 : Mx.role) && (Qx.includes(px) ? dx({
                    kind: "role",
                    role: px
                  }) : ((0, Px.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: px
                  }), mx(px, Vx(px))))
                }
              }), null !== ex.fixedRole && (0, Xx.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Ox(ex.fixedRole)
              })]
            }), (0, Xx.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [ex.kick && (0, Xx.jsxs)(Yx.j, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Ix("lobbyManageEntry:kick")} ${bx}`,
                disabled: Jx,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  rx({
                    type: "kick",
                    name: bx
                  }, Bx)
                },
                children: [(0, Xx.jsx)(Nx.b, {
                  name: "person-falling-burst"
                }), (0, Xx.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ix("lobbyManageEntry:kick")
                })]
              }), ex.ban && (0, Xx.jsxs)(Yx.M, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Ix("lobbyManageEntry:ban")} ${bx}`,
                disabled: Jx,
                padDestructive: !0,
                onClick: () => {
                  dx({
                    kind: "ban"
                  })
                },
                children: [(0, Xx.jsx)(Nx.b, {
                  name: "gavel"
                }), (0, Xx.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ix("lobbyManageEntry:ban")
                })]
              }), ex.unban && (0, Xx.jsxs)(Yx.j, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Ix("lobbyManageEntry:unban")} ${bx}`,
                disabled: Jx,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  rx({
                    type: "unban",
                    name: bx
                  }, Bx)
                },
                children: [(0, Xx.jsx)(Nx.b, {
                  name: "user-unlock"
                }), (0, Xx.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Ix("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function tx(xx) {
      var px, gx, Px, Ux;
      let {
        manage: bx,
        focusRequest: Fx,
        onFocused: fx
      } = xx;
      const {
        t: zx
      } = (0, wx.D)(), kx = (0, dx.g)("players"), sx = (0, dx.g)("hiddenPlayerNames"), ax = (0, Zx.useRef)(null), {
        state: lx
      } = bx, cx = null === kx.localId ? null : null !== (px = null === (gx = kx.byId[kx.localId]) || void 0 === gx ? void 0 : gx.name) && void 0 !== px ? px : null, [vx] = (0, Zx.useState)((() => (0, qx.v)(lx, cx))), hx = (0, qx.q)(vx, lx, cx), [nx, ox] = (0, Zx.useState)(!1), Lx = (0, qx.h)(lx, cx), Tx = bx.statusOf("kickAll");
      (0, Zx.useEffect)((() => {
        var xx, px;
        if (null === Fx) return;
        const gx = null === (xx = ax.current) || void 0 === xx ? void 0 : xx.querySelector(`[data-lobby-manage-row="${CSS.escape(Fx.name)}"]`);
        null === gx || void 0 === gx || gx.scrollIntoView({
          block: "center"
        }), null === gx || void 0 === gx || null === (px = gx.querySelector(".ProfilePreview")) || void 0 === px || px.focus({
          preventScroll: !0
        }), fx(Fx.seq)
      }), [null === Fx || void 0 === Fx ? void 0 : Fx.seq]);
      const Cx = xx => (px, gx) => (0, Xx.jsx)(Wx, {
        name: px,
        place: (0, qx.d)(lx, px),
        openedIn: xx,
        isYou: px === cx,
        manage: bx,
        hiddenNames: sx,
        zIndex: gx
      }, px);
      return (0, Xx.jsxs)("div", {
        ref: ax,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [hx.here.length > 0 && (0, Xx.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Xx.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Xx.jsx)(Ix.d, {
              label: zx("lobbyManage:here"),
              meta: lx.here.length
            }), Lx >= qx.t && !nx && (0, Xx.jsxs)(Yx.M, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: bx.isPending("kickAll"),
              onClick: () => {
                ox(!0)
              },
              children: [(0, Xx.jsx)(Nx.b, {
                name: "person-falling-burst"
              }), " ", zx("lobbyManage:kickAll")]
            })]
          }), nx && Lx >= qx.t && (0, Xx.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Xx.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: zx("lobbyManage:kickAllConfirm", {
                count: Lx
              })
            }), (0, Xx.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Xx.jsx)(Yx.L, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  ox(!1), bx.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: zx("lobbyManage:kickAll")
              }), (0, Xx.jsx)(Yx.j, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  ox(!1)
                },
                children: zx("general:cancel")
              })]
            })]
          }), Tx && (0, Xx.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Xx.jsx)(yx, {
              status: Tx
            })
          }), (0, Xx.jsx)(Dx, {
            names: hx.here,
            cap: hx.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: Cx("here")
          })]
        }), hx.away.length > 0 && (0, Xx.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Xx.jsx)(Ix.d, {
            label: zx("lobbyManage:notHere"),
            meta: hx.away.length
          }), (0, Xx.jsx)(Dx, {
            names: hx.away,
            cap: 5,
            filterFrom: null,
            moreLabel: zx("lobbyManage:allCount", {
              count: hx.away.length
            }),
            reveal: null !== (Px = null === Fx || void 0 === Fx ? void 0 : Fx.name) && void 0 !== Px ? Px : null,
            renderRow: Cx("away")
          })]
        }), hx.banned.length > 0 && (0, Xx.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Xx.jsx)(Ix.d, {
            label: zx("lobbyManage:banned"),
            meta: hx.banned.length
          }), (0, Xx.jsx)(Dx, {
            names: hx.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: zx("lobbyManage:allCount", {
              count: hx.banned.length
            }),
            reveal: null !== (Ux = null === Fx || void 0 === Fx ? void 0 : Fx.name) && void 0 !== Ux ? Ux : null,
            renderRow: Cx("banned")
          })]
        })]
      })
    }
    var Ox = gx(6198),
      Vx = gx(1986),
      Mx = gx(40276),
      Gx = gx(40291),
      Sx = gx(40286),
      ux = gx(40284),
      ix = gx(40316),
      rx = gx(40306),
      mx = gx(40310);

    function Ex(xx) {
      const px = new Set;
      for (const gx of xx) px.add(gx.toLowerCase());
      return px
    }

    function jx(xx) {
      var px, gx;
      let {
        state: Px,
        lobbyName: Ux,
        listed: bx,
        isListed: Fx,
        Iq: fx,
        mC: zx,
        statusOf: kx
      } = xx;
      const {
        t: sx,
        selectedLanguage: ax
      } = (0, wx.D)(), Nx = (0, Vx.n)(), lx = (0, dx.g)("players"), cx = null === lx.localId ? null : null !== (px = null === (gx = lx.byId[lx.localId]) || void 0 === gx ? void 0 : gx.name) && void 0 !== px ? px : null, vx = (0, Zx.useMemo)((() => (0, ux.m)(Nx.friends, Ux, Px.here.map((xx => xx.name)))), [Nx.friends, Ux, Px.here]), Yx = new Map(vx.map((xx => [xx.friend.name.toLowerCase(), xx]))), qx = function(xx) {
        let {
          refused: px,
          listed: gx,
          here: Zx,
          friends: Px,
          excluded: Ux
        } = xx;
        const bx = Ex(Ux),
          Fx = xx => xx.filter((xx => {
            const px = xx.toLowerCase();
            return !bx.has(px) && (bx.add(px), !0)
          }));
        return {
          added: [],
          refused: Fx(px),
          listed: Fx(gx),
          suggested: Fx([...Zx, ...Px])
        }
      }({
        refused: Px.refused.map((xx => xx.name)),
        listed: bx,
        here: Px.here.map((xx => xx.name)),
        friends: vx.flatMap((xx => "here" === xx.place ? [] : [xx.friend.name])),
        excluded: [...null === cx ? [] : [cx], ...[...Px.here, ...Px.away].flatMap((xx => "none" === xx.role || (0, ux.n)(bx, xx.name) ? [] : [xx.name]))]
      }), [hx] = (0, Zx.useState)(qx), [Lx, Tx] = (0, Zx.useState)([]), Cx = function(xx, px, gx) {
        const Zx = Ex(gx),
          Px = Ex([...gx, ...xx.refused, ...xx.listed, ...xx.suggested]),
          Ux = gx => [...xx[gx].filter((xx => !Zx.has(xx.toLowerCase()))), ...px[gx].filter((xx => {
            const px = xx.toLowerCase();
            return !Px.has(px) && (Px.add(px), !0)
          }))];
        return {
          added: [...gx],
          refused: Ux("refused"),
          listed: Ux("listed"),
          suggested: Ux("suggested")
        }
      }(hx, qx, Lx), Bx = (xx, px) => {
        var gx, Zx;
        const Ux = xx.toLowerCase(),
          bx = Yx.get(Ux),
          zx = Px.here.find((xx => xx.name.toLowerCase() === Ux)),
          wx = Px.refused.find((xx => xx.name.toLowerCase() === Ux)),
          Nx = null !== (gx = null === kx || void 0 === kx ? void 0 : kx(xx)) && void 0 !== gx ? gx : null;
        let lx = null;
        Nx ? lx = (0, Xx.jsx)(yx, {
          status: Nx
        }) : wx ? lx = Hx(sx, ax.code, "lobbyManage:triedToJoinAgo", wx.at, Date.now()) : bx && zx ? lx = sx("lobbyManage:friendHere") : bx ? lx = "online" === bx.place ? sx("lobbyManage:friendOnline") : sx("lobbyManage:friend") : zx && (lx = sx("lobbyManage:hereStatus"));
        let Ix = null !== (Zx = null === bx || void 0 === bx ? void 0 : bx.friend) && void 0 !== Zx ? Zx : (0, ox.i)(xx, null);
        return !bx && null !== zx && void 0 !== zx && zx.id && (Ix = (0, nx.h)(zx.id, zx.name).playerSocialPreview), (0, Xx.jsx)(rx.d, {
          playerSocialPreview: Ix,
          isFriend: void 0 !== bx,
          hideFriendBadge: !0,
          status: lx,
          zIndex: px,
          Hs: {
            on: Fx(xx),
            onChange: px => {
              fx(xx, px)
            }
          }
        }, Ux)
      }, ex = [...Cx.added, ...Cx.refused];
      return (0, Xx.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, Xx.jsx)(Ix.d, {
          label: sx("worldSocial:whitelist"),
          meta: bx.length
        }), (0, Xx.jsx)(mx.e, {
          label: sx("lobbyManage:add"),
          icon: "user-check",
          placeholder: sx("socialBar:enterPlayerName"),
          onSubmit: async xx => {
            const px = await zx(xx);
            return px.ok && Tx((px => [xx, ...px])), px
          }
        }), ex.length > 0 && (0, Xx.jsx)("div", {
          className: "PlayerRows",
          children: ex.map(((xx, px) => Bx(xx, ex.length - px)))
        }), (0, Xx.jsx)(Dx, {
          names: Cx.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: sx("lobbyManage:allOnWhitelist", {
            count: Cx.listed.length
          }),
          renderRow: Bx
        }), (0, Xx.jsx)(Dx, {
          names: Cx.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: sx("lobbyManage:allCount", {
            count: Cx.suggested.length
          }),
          renderRow: Bx
        })]
      })
    }

    function Rx(xx) {
      let {
        manage: px,
        listing: gx
      } = xx;
      const {
        t: Zx
      } = (0, wx.D)(), Ux = (xx, gx) => ((0, Px.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: xx
      }), px.send({
        type: "setListing",
        field: xx,
        value: gx
      }, `listing:${xx}`)), bx = xx => {
        const gx = px.statusOf(`listing:${xx}`);
        return gx && !gx.ok && (0, Xx.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Xx.jsx)(yx, {
            status: gx
          })
        })
      };
      return (0, Xx.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Xx.jsx)(Ix.d, {
          label: Zx("lobbyManage:inWorldsList")
        }), (0, Xx.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Xx.jsx)("div", {
            className: "SliderText",
            children: Zx("lobbyManage:description")
          }), (0, Xx.jsx)(Jx, {
            value: gx.description,
            ariaLabel: Zx("lobbyManage:description"),
            wide: !0,
            onSave: xx => Ux("description", xx)
          })]
        }), bx("description"), (0, Xx.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Xx.jsx)("div", {
            className: "SliderText",
            children: Zx("lobbyManage:emojis")
          }), (0, Xx.jsx)(Jx, {
            value: gx.emojis,
            ariaLabel: Zx("lobbyManage:emojis"),
            onSave: xx => Ux("emojis", xx)
          })]
        }), bx("emojis"), (0, Xx.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Xx.jsx)("div", {
            className: "SliderText",
            children: Zx("lobbyManage:colour")
          }), (0, Xx.jsx)(Ax, {
            value: gx.colour,
            ariaLabel: Zx("lobbyManage:colour"),
            onSave: xx => {
              Ux("colour", xx)
            }
          })]
        }), bx("colour")]
      })
    }

    function Ax(xx) {
      let {
        value: px,
        ariaLabel: gx,
        onSave: Px
      } = xx;
      const Ux = (0, Zx.useRef)(null),
        bx = (0, Zx.useRef)({
          value: px,
          onSave: Px
        });
      bx.current = {
        value: px,
        onSave: Px
      };
      const Fx = (0, Zx.useRef)(null),
        fx = (0, Zx.useRef)(!1),
        zx = xx => {
          fx.current && xx.value !== bx.current.value && xx.value !== Fx.current && (Fx.current = xx.value, bx.current.onSave(xx.value))
        };
      return (0, Zx.useEffect)((() => {
        Ux.current && document.activeElement !== Ux.current && (Ux.current.value = px)
      }), [px]), (0, Zx.useEffect)((() => {
        const xx = Ux.current,
          px = () => {
            zx(xx)
          };
        return xx.addEventListener("change", px), () => {
          xx.removeEventListener("change", px), zx(xx)
        }
      }), []), (0, Xx.jsx)("input", {
        ref: Ux,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: px,
        "aria-label": gx,
        onInput: () => {
          fx.current = !0
        },
        onBlur: xx => {
          zx(xx.currentTarget)
        }
      })
    }

    function xp(xx) {
      let {
        manage: px
      } = xx;
      const {
        lobbyName: gx,
        shownLobbyName: Zx
      } = (0, dx.g)("connectedGame");
      return px.state.you.canSetVisibility && null !== gx ? (0, Xx.jsx)(gp, {
        manage: px,
        lobbyName: gx,
        worldCode: null !== Zx && void 0 !== Zx ? Zx : gx
      }, gx) : (0, Xx.jsx)(Zp, {
        manage: px,
        lobbyName: null !== gx && void 0 !== gx ? gx : ""
      })
    }

    function pp(xx) {
      return xx.map((xx => xx.toLowerCase())).sort().join(",")
    }

    function gp(xx) {
      var px;
      let {
        manage: gx,
        lobbyName: Ux,
        worldCode: bx
      } = xx;
      const {
        t: Fx
      } = (0, wx.D)(), {
        settings: fx,
        loading: zx,
        change: kx,
        retry: sx,
        refresh: ax
      } = (0, Mx.h)(Ux), Nx = (0, Vx.n)(), {
        state: cx
      } = gx, vx = (0, Zx.useRef)(fx);
      vx.current = fx;
      const dx = pp(null !== (px = cx.whitelist) && void 0 !== px ? px : []),
        qx = null !== cx.whitelist;
      (0, Zx.useEffect)((() => {
        const xx = vx.current;
        null !== xx && (xx.visibility !== cx.visibility || qx && pp(xx.whitelist) !== dx) && ax()
      }), [cx.visibility, dx, qx, ax]);
      const hx = async (xx, px) => {
        let gx = null;
        return await kx(xx, px, {
          quiet: !0,
          onAnswer: xx => {
            gx = xx
          }
        }), gx
      }, nx = (xx, px) => {
        null !== px && "error" in px && gx.showStatus(xx, {
          ok: !1,
          text: [Fx(px.error)]
        })
      }, ox = async xx => {
        if (null === fx || xx === fx.visibility) return;
        (0, Px.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: xx
        });
        const px = "whitelist" === xx ? (0, ux.i)((0, ux.m)(Nx.friends, Ux, cx.here.map((xx => xx.name))), (0, ix.b)(Ux), fx.whitelist) : [],
          gx = await hx({
            setVisibility: xx
          }, (px => ({
            ...px,
            visibility: xx
          })));
        nx("mode", gx), null === gx || "error" in gx || await (async xx => {
          for (const px of (0, ux.p)(xx, Ox.H))
            if (!await kx({
                whitelistAdd: px
              }, (xx => (0, ux.s)(xx, px, !0)))) return !1;
          return !0
        })(px)
      }, Lx = (0, Zx.useMemo)((() => {
        var xx;
        if (null === fx) return [];
        const px = null !== (xx = cx.whitelist) && void 0 !== xx ? xx : [];
        return [...px.filter((xx => (0, ux.n)(fx.whitelist, xx))), ...fx.whitelist.filter((xx => !(0, ux.n)(px, xx)))]
      }), [fx, cx.whitelist]), Tx = gx.statusOf("mode");
      return (0, Xx.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Xx.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Xx.jsx)(Ix.d, {
            label: Fx("worldSocial:whoCanJoin")
          }), null === fx && zx && (0, Xx.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Xx.jsx)(lx.e, {})
          }), null === fx && !zx && (0, Xx.jsx)(Yx.j, {
            className: "SmallTextLight",
            onClick: sx,
            children: Fx("worldSocial:loadFailed")
          }), null !== fx && (0, Xx.jsx)(Gx.c, {
            visibility: fx.visibility,
            onPick: xx => {
              ox(xx)
            }
          }), Tx && (0, Xx.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Xx.jsx)(yx, {
              status: Tx
            })
          }), null !== fx && "private" !== fx.visibility && (0, Xx.jsx)(Sx.c, {
            worldCode: bx,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === fx || void 0 === fx ? void 0 : fx.visibility) && (0, Xx.jsx)(jx, {
          state: cx,
          lobbyName: Ux,
          listed: Lx,
          isListed: xx => (0, ux.n)(fx.whitelist, xx),
          Iq: (xx, px) => {
            (0, Px.reportAnalyticsClick)(px ? {
              id: "lobby_manage.whitelist_add",
              value: "Hs"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), hx(px ? {
              whitelistAdd: [xx]
            } : {
              whitelistRemove: xx
            }, (gx => (0, ux.s)(gx, [xx], px))).then((px => {
              nx(`whitelist:${xx.toLowerCase()}`, px)
            }))
          },
          mC: async xx => {
            (0, Px.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const px = await hx({
              whitelistAdd: [xx]
            }, (px => (0, ux.s)(px, [xx], !0)));
            return null === px ? {
              ok: !1,
              error: Fx("worldSocial:changeFailed")
            } : "error" in px ? {
              ok: !1,
              error: Fx(px.error)
            } : (0, ux.n)(px.notFound, xx) ? {
              ok: !1,
              error: Fx("lobbyManage:noPlayerCalled", {
                playerName: xx
              })
            } : {
              ok: !0
            }
          },
          statusOf: xx => gx.statusOf(`whitelist:${xx.toLowerCase()}`)
        }), "public" === (null === fx || void 0 === fx ? void 0 : fx.visibility) && null !== cx.listing && (0, Xx.jsx)(Rx, {
          manage: gx,
          listing: cx.listing
        })]
      })
    }

    function Zp(xx) {
      var px;
      let {
        manage: gx,
        lobbyName: Zx
      } = xx;
      const {
        t: Ux
      } = (0, wx.D)(), {
        state: bx
      } = gx, Fx = kx(), fx = null !== (px = bx.whitelist) && void 0 !== px ? px : [];
      return (0, Xx.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Xx.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Xx.jsx)(Ix.d, {
            label: Ux("worldSocial:whoCanJoin")
          }), (0, Xx.jsx)("div", {
            className: "LobbyManageModeText",
            children: Ux(`worldSocial:${bx.visibility}`)
          })]
        }), "whitelist" === bx.visibility && bx.you.canEditWhitelist && (0, Xx.jsx)(jx, {
          state: bx,
          lobbyName: Zx,
          listed: fx,
          isListed: xx => {
            var px;
            return null !== (px = Fx.get(xx.toLowerCase())) && void 0 !== px ? px : (0, ux.n)(fx, xx)
          },
          Iq: (xx, px) => {
            (0, Px.reportAnalyticsClick)(px ? {
              id: "lobby_manage.whitelist_add",
              value: "Hs"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const Zx = xx.toLowerCase();
            Fx.hold(Zx, px, gx.send(px ? {
              type: "whitelistAdd",
              names: [xx]
            } : {
              type: "whitelistRemove",
              name: xx
            }, `whitelist:${Zx}`))
          },
          mC: async xx => {
            (0, Px.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const px = await gx.send({
              type: "whitelistAdd",
              names: [xx]
            }, "whitelist-field");
            return px.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Xx.jsx)(Bx.e, {
                text: px.message
              })
            }
          },
          statusOf: xx => gx.statusOf(`whitelist:${xx.toLowerCase()}`)
        }), "public" === bx.visibility && null !== bx.listing && (0, Xx.jsx)(Rx, {
          manage: gx,
          listing: bx.listing
        })]
      })
    }
    var Pp = gx(7045),
      Up = gx(1662);
    const bp = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const Fp = (0, Zx.memo)((function(xx) {
      var px;
      let {
        rule: gx,
        value: Zx,
        status: Px,
        pending: Ux,
        hiddenNames: bx,
        nD: Fx,
        onAction: fx
      } = xx;
      const {
        t: zx
      } = (0, wx.D)(), kx = xx => Fx(gx, xx), sx = (xx, px) => {
        fx(gx, xx, px)
      }, ax = Cx(zx, gx.label, bx), Nx = gx.info ? Cx(zx, gx.info, bx) : void 0, lx = gx.placeholder ? Cx(zx, gx.placeholder, bx) : void 0, Ix = (null !== (px = gx.options) && void 0 !== px ? px : []).map((xx => ({
        value: xx.value,
        label: Cx(zx, xx.label, bx)
      }))), cx = Math.max(0, ...Ix.map((xx => function(xx) {
        let px = 0;
        for (const gx of xx) px += bp.test(gx) ? 2 : 1;
        return px
      }(xx.label)))), vx = Px && (0, Xx.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Xx.jsx)(yx, {
          status: Px
        })
      }), dx = (0, Xx.jsxs)("div", {
        className: "SliderText",
        children: [ax, void 0 !== Nx && (0, Xx.jsx)(Up.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Nx
        })]
      });
      return "toggle" === gx.kind ? (0, Xx.jsxs)(Xx.Fragment, {
        children: [(0, Xx.jsx)(Pp.b, {
          label: ax,
          checked: !0 === Zx,
          circleInfoText: Nx,
          disabled: Ux,
          onClick: kx
        }), vx]
      }) : "choice" === gx.kind && Ix.length <= 3 ? (0, Xx.jsxs)(Xx.Fragment, {
        children: [(0, Xx.jsx)(Pp.f, {
          label: ax,
          options: Ix,
          value: String(Zx),
          circleInfoText: Nx,
          onChange: kx
        }), vx]
      }) : (0, Xx.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [dx, "choice" === gx.kind && (0, Xx.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": cx
          },
          children: (0, Xx.jsx)(Lx.e, {
            options: Ix,
            value: String(Zx),
            disabled: Ux,
            revealOnOpen: !0,
            onChange: xx => {
              kx(xx.value)
            }
          })
        }), ("number" === gx.kind || "text" === gx.kind) && (0, Xx.jsx)(Jx, {
          value: null === Zx ? "" : String(Zx),
          placeholder: lx,
          ariaLabel: ax,
          onSave: xx => {
            const px = xx.trim(),
              Zx = Number(px);
            return kx("number" === gx.kind && "" !== px && Number.isFinite(Zx) ? Zx : px)
          }
        }), "action" === gx.kind && (0, Xx.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Ix.length > 3 && (0, Xx.jsx)(Lx.e, {
            options: Ix,
            value: {
              value: "",
              label: null !== lx && void 0 !== lx ? lx : ax
            },
            disabled: Ux,
            revealOnOpen: !0,
            onChange: xx => {
              sx(xx.value)
            }
          }), Ix.length > 0 && Ix.length <= 3 && Ix.map((xx => (0, Xx.jsx)(Yx.j, {
            className: "SmallTextLight",
            disabled: Ux,
            onClick: () => {
              sx(xx.value)
            },
            children: xx.label
          }, xx.value))), 0 === Ix.length && (0, Xx.jsx)(Yx.j, {
            className: "SmallTextLight",
            disabled: Ux,
            onClick: () => {
              sx()
            },
            children: null !== lx && void 0 !== lx ? lx : ax
          })]
        }), "names" === gx.kind && (0, Xx.jsx)(fp, {
          names: Array.isArray(Zx) ? Zx : [],
          pending: Ux,
          onAction: sx
        }), vx]
      })
    }));

    function fp(xx) {
      let {
        names: px,
        pending: gx,
        onAction: Px
      } = xx;
      const {
        t: Ux
      } = (0, wx.D)(), bx = (0, Zx.useRef)(null), [Fx, fx] = (0, Zx.useState)(""), zx = () => {
        const xx = Fx.trim();
        "" !== xx && (Px(xx, "add"), bx.current && (bx.current.value = ""), fx(""))
      };
      return (0, Xx.jsxs)("div", {
        className: "LobbyManageNames",
        children: [px.map((xx => (0, Xx.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Xx.jsx)("span", {
            className: "LobbyManageNameText",
            children: xx
          }), (0, Xx.jsx)(Yx.j, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Ux("lobbyManage:removeName", {
              name: xx
            }),
            disabled: gx,
            onClick: () => {
              Px(xx, "remove")
            },
            children: (0, Xx.jsx)(Nx.b, {
              name: "xmark"
            })
          })]
        }, xx))), (0, Xx.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Xx.jsx)(ex.d, {
            domRef: bx,
            placeholderText: Ux("lobbyManage:namePlaceholder"),
            ariaLabel: Ux("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: xx => {
              fx(xx)
            },
            onEnter: zx
          }), (0, Xx.jsx)(Yx.j, {
            className: "SmallTextLight",
            disabled: gx || "" === Fx.trim(),
            onClick: zx,
            children: Ux("lobbyManage:addHere")
          })]
        })]
      })
    }
    const zp = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function kp(xx, px) {
      return zp.map((gx => {
        let {
          group: Zx,
          title: Px
        } = gx;
        const Ux = xx.filter((xx => xx.group === Zx && void 0 === xx.parent)).map((gx => {
          const Zx = !0 === px(gx) ? xx.filter((xx => xx.parent === gx.key)) : [];
          return {
            rule: gx,
            children: Zx
          }
        }));
        return {
          group: Zx,
          title: Px,
          items: Ux
        }
      }))
    }

    function sp(xx) {
      return xx.flatMap((xx => {
        let {
          items: px
        } = xx;
        return px.flatMap((xx => {
          let {
            rule: px,
            children: gx
          } = xx;
          return [px, ...gx]
        }))
      }))
    }

    function ap(xx) {
      let {
        manage: px,
        rowsShown: gx
      } = xx;
      const {
        t: Ux
      } = (0, wx.D)(), bx = (0, dx.g)("hiddenPlayerNames"), {
        rules: Fx
      } = px.state, fx = kx(), zx = xx => {
        const px = fx.get(xx.key);
        return void 0 === px ? xx.value : px
      }, sx = kp(Fx, zx), [ax] = (0, Zx.useState)((() => sp(sx).map((xx => xx.key)))), Nx = gx === 1 / 0 ? null : new Set(ax.slice(0, gx)), lx = xx => null === Nx || Nx.has(xx.key), {
        hold: cx
      } = fx, vx = (0, Zx.useCallback)(((xx, gx) => {
        (0, Px.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: xx.key
        });
        const Zx = px.send({
          type: "setRule",
          key: xx.key,
          value: gx
        }, `rule:${xx.key}`);
        return cx(xx.key, gx, Zx), Zx
      }), [px, cx]), Yx = (0, Zx.useCallback)(((xx, gx, Zx) => {
        (0, Px.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: xx.key
        }), px.send({
          type: "ruleAction",
          key: xx.key,
          ...void 0 === gx ? {} : {
            arg: gx
          },
          ...void 0 === Zx ? {} : {
            op: Zx
          }
        }, `rule:${xx.key}`, void 0 === Zx ? Ux("lobbyManage:setJustNow") : void 0)
      }), [px, Ux]), qx = xx => {
        const gx = `rule:${xx.key}`;
        return (0, Xx.jsx)(Fp, {
          rule: xx,
          value: zx(xx),
          status: px.statusOf(gx),
          pending: px.isPending(gx),
          hiddenNames: bx,
          nD: vx,
          onAction: Yx
        }, xx.key)
      };
      return (0, Xx.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: sx.map((xx => {
          let {
            group: px,
            title: gx,
            items: Px
          } = xx;
          const bx = Px.filter((xx => {
            let {
              rule: px
            } = xx;
            return lx(px)
          }));
          return 0 === bx.length ? null : (0, Xx.jsxs)(Zx.Fragment, {
            children: [(0, Xx.jsx)(Ix.d, {
              label: Ux(gx)
            }), bx.map((xx => {
              let {
                rule: px,
                children: gx
              } = xx;
              return 0 === gx.length ? qx(px) : (0, Xx.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [qx(px), gx.filter(lx).map(qx)]
              }, px.key)
            }))]
          }, px)
        }))
      })
    }
    const wp = {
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
      Np = 5,
      lp = (0, Zx.memo)((function(xx) {
        let {
          page: px,
          manage: gx,
          leaderboard: Px,
          focusRequest: Ux,
          onFocused: bx,
          ruleRowsShown: Fx
        } = xx;
        return "leaderboard" === px ? (0, Xx.jsx)(Zx.Suspense, {
          fallback: (0, Xx.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Xx.jsx)(lx.e, {})
          }),
          children: Px
        }) : "joining" === px ? (0, Xx.jsx)(xp, {
          manage: gx
        }) : "rules" === px ? (0, Xx.jsx)(ap, {
          manage: gx,
          rowsShown: Fx
        }) : (0, Xx.jsx)(tx, {
          manage: gx,
          focusRequest: Ux,
          onFocused: bx
        })
      }));

    function Ip(xx) {
      let {
        page: px
      } = xx;
      const {
        t: gx
      } = (0, wx.D)(), Zx = wp[px];
      return (0, Xx.jsxs)(Xx.Fragment, {
        children: [(0, Xx.jsx)(Nx.b, {
          name: Zx.icon
        }), " ", (0, Xx.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: gx(Zx.title)
        })]
      })
    }

    function cp(xx) {
      var px;
      const {
        t: gx
      } = (0, wx.D)(), {
        pages: Ux,
        landing: bx
      } = xx, fx = (0, Zx.useRef)(null), zx = (0, Zx.useRef)(null), kx = (0, Zx.useRef)(null), sx = (0, Zx.useRef)(new Map), [Nx, lx] = (0, Zx.useState)(null), dx = (0, Zx.useRef)(Nx), Yx = (0, Zx.useRef)(0), [qx, hx] = (0, Zx.useState)(Ux[0]), nx = null !== Nx && void 0 !== Nx ? Nx : Ux.includes(qx) ? qx : Ux[0], [ox] = (0, Zx.useState)(null !== (px = null === bx || void 0 === bx ? void 0 : bx.page) && void 0 !== px ? px : null), Lx = null !== ox && Ux.includes(ox) ? [ox, ...Ux.filter((xx => xx !== ox))] : Ux, [Tx] = (0, Zx.useState)((() => {
        const px = sp(kp(xx.manage.state.rules, (xx => xx.value)));
        return Math.max(1, Math.ceil(px.length / Np))
      })), Cx = Lx.flatMap((xx => "rules" === xx ? Array(Tx).fill(xx) : [xx])), Hx = function(xx, px) {
        const [gx, Px] = (0, Zx.useState)(xx), Ux = gx >= px;
        return Ux && gx !== 1 / 0 && Px(1 / 0), (0, Zx.useLayoutEffect)((() => {
          if (Ux) return;
          let xx = !0;
          return (0, vx.g)().then((() => {
            xx && Px((xx => xx + 1))
          })), () => {
            xx = !1
          }
        }), [gx, Ux]), Ux ? 1 / 0 : gx
      }(1, Cx.length), Bx = Cx.slice(0, Hx), ex = new Set(Bx), yx = Hx < Cx.length, Dx = yx ? Bx.filter((xx => "rules" === xx)).length * Np : 1 / 0, Jx = (0, Zx.useRef)(xx.focusRequest);
      Jx.current = xx.focusRequest;
      const Qx = xx => {
          dx.current = xx, lx(xx)
        },
        Kx = () => {
          var xx, px;
          fx.current.style.scrollPaddingTop = `${null!==(xx=null===(px=kx.current)||void 0===px?void 0:px.offsetHeight)&&void 0!==xx?xx:0}px`
        },
        Wx = xx => {
          const px = fx.current,
            gx = sx.current.get(xx);
          if (void 0 === gx) return;
          const Zx = document.activeElement,
            Px = Jx.current,
            Ux = null === Px ? null : gx.querySelector(`[data-lobby-manage-row="${CSS.escape(Px.name)}"]`);
          Kx(), Zx instanceof HTMLElement && null !== Ux && void 0 !== Ux && Ux.contains(Zx) ? Zx.scrollIntoView({
            block: "center"
          }) : null === gx.previousElementSibling ? px.scrollTop = 0 : gx.scrollIntoView({
            block: "start"
          }), Yx.current = px.scrollTop
        },
        tx = xx => {
          (0, Px.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: xx
          }), Qx(xx), Wx(xx)
        },
        Ox = () => {
          var xx, px;
          const gx = fx.current,
            Zx = gx.getBoundingClientRect().top + (null !== (xx = null === (px = kx.current) || void 0 === px ? void 0 : px.offsetHeight) && void 0 !== xx ? xx : 0),
            Px = Ux.map((xx => {
              var px, gx;
              return (null !== (px = null === (gx = sx.current.get(xx)) || void 0 === gx ? void 0 : gx.getBoundingClientRect().top) && void 0 !== px ? px : 1 / 0) - Zx
            })),
            bx = !yx && gx.scrollTop + gx.clientHeight >= gx.scrollHeight - 1;
          hx(Ux[(0, Fx.f)(Px, bx)])
        },
        Vx = () => {
          null !== dx.current && (Qx(null), Ox())
        };
      (0, Zx.useLayoutEffect)((() => {
        null !== bx && Ux.includes(bx.page) && tx(bx.page)
      }), [null === bx || void 0 === bx ? void 0 : bx.seq]), (0, Zx.useLayoutEffect)((() => {
        null === dx.current || Ux.includes(dx.current) || Vx()
      }));
      const {
        onFocused: Mx
      } = xx, Gx = (0, Zx.useCallback)((xx => {
        null !== dx.current && Wx(dx.current), Mx(xx)
      }), [Mx]);
      (0, Zx.useLayoutEffect)((() => {
        const xx = dx.current;
        null !== xx && (!yx || Ux.indexOf(Cx[Hx - 1]) < Ux.indexOf(xx)) && Wx(xx)
      }), [Hx]), (0, Zx.useEffect)((() => {
        const xx = new ResizeObserver((() => {
          null !== dx.current ? Wx(dx.current) : Kx()
        }));
        return xx.observe(fx.current), xx.observe(zx.current), () => {
          xx.disconnect()
        }
      }), []), (0, Zx.useLayoutEffect)((() => {
        const xx = kx.current,
          px = null === xx || void 0 === xx ? void 0 : xx.querySelector(".SegmentedToggleOptionSelected");
        px && (xx.scrollLeft = Math.min(px.offsetLeft, Math.max(xx.scrollLeft, px.offsetLeft + px.offsetWidth - xx.clientWidth)))
      }), [nx]);
      return (0, Xx.jsxs)("div", {
        ref: fx,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === dx.current ? Ox() : Math.abs(fx.current.scrollTop - Yx.current) > 1 && Vx()
        },
        onClick: xx => {
          var px;
          null !== (px = kx.current) && void 0 !== px && px.contains(xx.target) || Vx()
        },
        onFocus: xx => {
          var px;
          const gx = null === dx.current ? null : sx.current.get(dx.current);
          !gx || gx.contains(xx.target) || null !== (px = kx.current) && void 0 !== px && px.contains(xx.target) || Vx()
        },
        children: [Ux.length > 1 && (0, Xx.jsx)("div", {
          ref: kx,
          className: "LobbyManageChips",
          children: (0, Xx.jsx)(cx.e, {
            options: Ux.map((xx => ({
              value: xx,
              label: (0, Xx.jsx)(Ip, {
                page: xx
              }),
              ariaLabel: gx(wp[xx].title)
            }))),
            value: nx,
            padTabs: "2",
            ariaLabel: gx("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: tx
          })
        }), (0, Xx.jsx)("div", {
          ref: zx,
          className: ax()("LobbyManageInner", {
            Staging: yx
          }),
          children: Ux.filter((xx => ex.has(xx))).map((px => {
            const gx = px === Nx;
            return (0, Xx.jsxs)("section", {
              ref: xx => {
                xx ? sx.current.set(px, xx) : sx.current.delete(px)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": gx || void 0,
              children: [Ux.length > 1 && (0, Xx.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": gx || void 0,
                "data-pad-unavailable": gx || void 0,
                children: (0, Xx.jsx)(Ix.d, {
                  label: (0, Xx.jsx)(Ip, {
                    page: px
                  })
                })
              }), (0, Xx.jsx)(lp, {
                page: px,
                manage: xx.manage,
                leaderboard: xx.leaderboard,
                focusRequest: xx.focusRequest,
                onFocused: Gx,
                ruleRowsShown: "rules" === px ? Dx : 1 / 0
              })]
            }, px)
          }))
        })]
      })
    }

    function vp(xx) {
      return void 0 === (null === xx || void 0 === xx ? void 0 : xx.page) ? null : {
        page: xx.page,
        seq: xx.seq
      }
    }

    function dp(xx) {
      let {
        leaderboard: px
      } = xx;
      const gx = function() {
          const xx = (0, fx.p)("lobbyManage"),
            [px, gx] = (0, Zx.useReducer)((xx => xx + 1), 0),
            [Px] = (0, Zx.useState)((() => new zx.e(gx)));
          return (0, Zx.useEffect)((() => {
            const xx = Px.nextDeadline();
            if (null === xx) return;
            const px = setTimeout((() => {
              Px.expire(Date.now()), gx()
            }), Math.max(0, xx - Date.now()));
            return () => {
              clearTimeout(px)
            }
          })), (0, Zx.useMemo)((() => null === xx ? null : {
            state: xx,
            send: (xx, px, Zx) => {
              const Ux = Px.send(xx, px, null !== Zx && void 0 !== Zx ? Zx : null);
              return gx(), Ux
            },
            statusOf: xx => Px.statusOf(xx, Date.now()),
            showStatus: (xx, px) => {
              Px.show(xx, px)
            },
            isPending: xx => Px.isPending(xx)
          }), [xx, px, Px])
        }(),
        kx = (0, Fx.i)((0, Ux.b)()),
        sx = (0, bx.n)(),
        [ax, wx] = (0, Zx.useState)((() => vp(sx))),
        [Nx, lx] = (0, Zx.useState)(null);
      return (0, Zx.useEffect)((() => {
        null === sx && (0, Px.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Zx.useEffect)((() => {
        null !== sx && (wx((xx => (null === xx || void 0 === xx ? void 0 : xx.seq) === sx.seq ? xx : vp(sx))), void 0 !== sx.focusName && "players" === sx.page ? lx({
          name: sx.focusName,
          seq: sx.seq
        }) : (0, bx.j)(sx.seq))
      }), [null === sx || void 0 === sx ? void 0 : sx.seq]), null === gx ? null : (0, Xx.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, Xx.jsx)(cp, {
          pages: (0, Fx.e)(gx.state, kx),
          manage: gx,
          leaderboard: px,
          focusRequest: Nx,
          onFocused: bx.j,
          landing: ax
        })
      })
    }
  },
  40045: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      g: () => fx
    });
    var Zx = gx(1812),
      Px = gx(2431),
      Ux = gx(2406);
    const bx = 1e4;
    let Fx = 0;

    function fx(xx) {
      const px = ++Fx;
      return new Promise((gx => {
        const Fx = px => {
            fx(), clearTimeout(zx), !1 === (null === px || void 0 === px ? void 0 : px.ok) && (0, Zx.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: xx.type
            }), gx(px)
          },
          fx = Px.d.subscribe("lobbyManage", (xx => {
            const gx = function(xx, px) {
              var gx;
              return null !== (gx = null === xx || void 0 === xx ? void 0 : xx.results.find((xx => xx.requestId === px))) && void 0 !== gx ? gx : null
            }(xx, px);
            null !== gx && Fx(gx)
          })),
          zx = setTimeout((() => {
            Fx(null)
          }), bx);
        Ux.gameBridge.send("lobbyManage", {
          ...xx,
          requestId: px
        })
      }))
    }
    const zx = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class kx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fx;
        this.onChange = xx, this.sendAction = px, this.pending = new Map, this.statuses = new Map
      }
      send(xx, px, gx) {
        var Zx;
        return this.statuses.delete(px), this.pending.set(px, (null !== (Zx = this.pending.get(px)) && void 0 !== Zx ? Zx : 0) + 1), this.sendAction(xx).then((xx => {
          var Zx;
          const Px = null !== xx && void 0 !== xx ? xx : {
              requestId: -1,
              ok: !1,
              message: zx
            },
            Ux = (null !== (Zx = this.pending.get(px)) && void 0 !== Zx ? Zx : 1) - 1;
          Ux > 0 ? this.pending.set(px, Ux) : this.pending.delete(px);
          const bx = !Px.ok || Px.message.length > 0 ? Px.message : null === gx ? null : [gx];
          return null !== bx && this.statuses.set(px, {
            ok: Px.ok,
            text: bx,
            until: Date.now() + 4e3
          }), this.onChange(), Px
        }))
      }
      show(xx, px) {
        this.statuses.set(xx, {
          ...px,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(xx) {
        for (const [px, gx] of this.statuses) gx.until <= xx && this.statuses.delete(px)
      }
      nextDeadline() {
        let xx = null;
        for (const gx of this.statuses.values()) {
          var px;
          xx = Math.min(null !== (px = xx) && void 0 !== px ? px : 1 / 0, gx.until)
        }
        return xx
      }
      statusOf(xx, px) {
        const gx = this.statuses.get(xx);
        return !gx || gx.until <= px ? null : {
          ok: gx.ok,
          text: gx.text
        }
      }
      isPending(xx) {
        return this.pending.has(xx)
      }
    }
  },
  40048: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      h: () => sx,
      j: () => kx,
      m: () => zx,
      q: () => bx,
      t: () => Zx,
      v: () => Ux
    });
    const Zx = 2;

    function Px(xx, px, gx) {
      const Zx = xx.filter((xx => xx.name !== px)),
        Px = Zx.filter((xx => "none" === xx.role)).sort(((xx, px) => px.at - xx.at)),
        Ux = Zx.filter((xx => "none" !== xx.role)).sort(((xx, px) => gx.indexOf(xx.role) - gx.indexOf(px.role) || px.at - xx.at));
      return [...xx.some((xx => xx.name === px)) && null !== px ? [px] : [], ...[...Px, ...Ux].map((xx => xx.name))]
    }

    function Ux(xx, px) {
      const gx = xx.banned.map((xx => xx.name)),
        Zx = new Set(gx);
      return {
        here: Px(xx.here, px, xx.roles.map((xx => xx.role))),
        away: xx.away.filter((xx => !Zx.has(xx.name))).map((xx => xx.name)),
        banned: gx
      }
    }

    function bx(xx, px, gx) {
      const Zx = new Set([...xx.here, ...xx.away, ...xx.banned]),
        Px = Ux(px, gx),
        bx = px => {
          const gx = Px[px].filter((xx => !Zx.has(xx)));
          for (const xx of gx) Zx.add(xx);
          return [...xx[px], ...gx]
        };
      return {
        here: bx("here"),
        away: bx("away"),
        banned: bx("banned")
      }
    }

    function Fx(xx, px) {
      const gx = xx.here.find((xx => xx.name === px));
      if (gx) return {
        section: "here",
        player: gx
      };
      const Zx = xx.banned.find((xx => xx.name === px));
      if (Zx) return {
        section: "banned",
        bannedAt: Zx.at
      };
      const Px = xx.away.find((xx => xx.name === px));
      return Px ? {
        section: "away",
        player: Px
      } : {
        section: "gone"
      }
    }
    const fx = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function zx(xx) {
      const px = xx.can.roles.filter((px => "none" !== px || "none" !== xx.role));
      return px.some((px => px !== xx.role)) ? px : []
    }

    function kx(xx, px) {
      if ("banned" === xx.section) return {
        ...fx,
        unban: !0
      };
      if ("gone" === xx.section) return fx;
      const {
        player: gx
      } = xx, Zx = "here" === xx.section, Px = zx(gx), Ux = Zx && px && null !== gx.gamemode && gx.can.gamemode;
      return {
        gamemode: Ux,
        roles: Px,
        fixedRole: 0 !== Px.length || "none" === gx.role && !Ux ? null : gx.role,
        kick: Zx && gx.can.kick,
        ban: gx.can.ban,
        unban: !1
      }
    }

    function sx(xx, px) {
      return xx.here.filter((xx => xx.name !== px && "none" === xx.role && xx.can.kick)).length
    }
  },
  40310: (xx, px, gx) => {
    gx.d(px, {
      e: () => sx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(2074),
      Fx = gx(1770),
      fx = gx(1780),
      zx = gx(1693),
      kx = gx(1526);

    function sx(xx) {
      let {
        label: px,
        icon: gx,
        placeholder: Px,
        onSubmit: sx
      } = xx;
      const ax = (0, Zx.useRef)(null),
        [wx, Nx] = (0, Zx.useState)(""),
        [lx, Ix] = (0, Zx.useState)("Enter"),
        [cx, vx] = (0, Zx.useState)(null);
      (0, Zx.useEffect)((() => {
        if ("Success" !== lx && "Error" !== lx) return;
        const xx = setTimeout((() => {
          "Success" === lx && ax.current && (ax.current.value = "", Nx("")), Ix("Enter")
        }), "Success" === lx ? 1e3 : 4e3);
        return () => {
          clearTimeout(xx)
        }
      }), [lx]);
      const dx = () => {
        const xx = wx.trim();
        "" !== xx && "Enter" === lx && (Ix("Loading"), sx(xx).then((xx => {
          ax.current && ("error" in xx ? null === xx.error ? Ix("Enter") : (vx(xx.error), Ix("Error")) : Ix("Success"))
        })))
      };
      return (0, kx.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: xx => {
          xx.target === ax.current && "Escape" !== xx.key && xx.stopPropagation()
        },
        children: [(0, kx.jsxs)("div", {
          className: Ux()("AddFriendBodyOverlay", `AddFriendBodyOverlay${lx}`),
          children: ["Loading" === lx && (0, kx.jsx)(fx.e, {}), "Success" === lx && (0, kx.jsx)(zx.b, {
            name: "check"
          }), "Error" === lx && cx]
        }), (0, kx.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, kx.jsx)(bx.d, {
            className: "PlayerSearchInput",
            domRef: ax,
            maxLength: 32,
            placeholderText: Px,
            ariaLabel: Px,
            stopPropagation: !1,
            onValueChange: xx => {
              Nx(xx)
            },
            onEnter: dx
          }), (0, kx.jsxs)(Fx.g, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== lx || "" === wx.trim(),
            onClick: dx,
            children: [(0, kx.jsx)(zx.b, {
              name: gx
            }), " ", px]
          })]
        })]
      })
    }
  },
  40291: (xx, px, gx) => {
    gx.d(px, {
      c: () => sx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1429),
      Fx = gx(1693),
      fx = gx(1526);
    const zx = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      kx = ["unlisted", "public", "whitelist", "private"];

    function sx(xx) {
      let {
        visibility: px,
        onPick: gx
      } = xx;
      const {
        t: Px
      } = (0, bx.D)(), sx = (0, Zx.useRef)([]);
      return (0, fx.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Px("worldSocial:whoCanJoin"),
        children: kx.map(((xx, Zx) => {
          const bx = xx === px;
          return (0, fx.jsxs)("button", {
            ref: xx => {
              sx.current[Zx] = xx
            },
            type: "button",
            className: Ux()("WorldSocialTile", {
              WorldSocialTileSelected: bx
            }),
            "aria-pressed": bx,
            tabIndex: bx ? 0 : -1,
            onKeyDown: xx => {
              ((xx, px) => {
                const gx = "ArrowRight" === xx.key || "ArrowDown" === xx.key ? 1 : "ArrowLeft" === xx.key || "ArrowUp" === xx.key ? -1 : 0;
                var Zx;
                0 !== gx && (xx.preventDefault(), null === (Zx = sx.current[(px + gx + kx.length) % kx.length]) || void 0 === Zx || Zx.focus())
              })(xx, Zx)
            },
            onClick: () => {
              gx(xx)
            },
            children: [(0, fx.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, fx.jsx)(Fx.b, {
                name: zx[xx]
              })
            }), (0, fx.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, fx.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Px(`worldSocial:${xx}`)
              }), (0, fx.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Px(`worldSocial:${xx}Description`)
              })]
            })]
          }, xx)
        }))
      })
    }
  },
  40306: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx
    });
    var Zx = gx(1429),
      Px = gx(4687),
      Ux = gx(5872),
      bx = gx(1526);

    function Fx(xx) {
      let {
        Hs: px,
        children: gx,
        ...Fx
      } = xx;
      const {
        t: fx
      } = (0, Zx.D)();
      return (0, bx.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          px.onChange(!px.on)
        },
        children: (0, bx.jsx)(Px.f, {
          ...Fx,
          opensProfileCard: !1,
          children: (0, bx.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: xx => {
              xx.stopPropagation()
            },
            children: [gx, (0, bx.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, bx.jsx)(Ux.b, {
                checked: px.on,
                disabled: !1,
                ariaLabel: fx("worldSocial:letJoin", {
                  playerName: Fx.playerSocialPreview.name
                }),
                onChange: xx => {
                  px.onChange(xx.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  40286: (xx, px, gx) => {
    gx.d(px, {
      c: () => lx
    });
    var Zx = gx(74),
      Px = gx(1429),
      Ux = gx(1994),
      bx = gx(110),
      Fx = gx(24),
      fx = gx(1812),
      zx = gx(4719),
      kx = gx(5802),
      sx = gx(36821),
      ax = gx(1770),
      wx = gx(1693),
      Nx = gx(1526);

    function lx(xx) {
      let {
        worldCode: px,
        message: gx,
        discordInvite: lx
      } = xx;
      const {
        t: Ix
      } = (0, Px.D)(), {
        isTouchScreen: cx
      } = (0, Fx.p)(["isTouchScreen"]), vx = bx.featureFlags.canUseInviteLinks, dx = (0, sx.i)(vx && null === gx), [Yx, qx] = (0, zx.f)(), hx = (0, Zx.useRef)(null);
      if (null !== gx) return (0, Nx.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Nx.jsx)(wx.b, {
          name: "lock"
        }), (0, Nx.jsx)("span", {
          children: gx
        })]
      });
      const nx = vx ? dx : px,
        ox = cx && vx && (0, zx.d)();
      return (0, Nx.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!vx && (0, Nx.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Ix("worldSocial:worldCode")
        }), (0, Nx.jsx)("input", {
          ref: hx,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== nx && void 0 !== nx ? nx : "",
          "aria-label": Ix(vx ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: xx => {
            xx.currentTarget.select()
          }
        }), (0, Nx.jsxs)(ax.g, {
          className: "WorldSocialCopy",
          disabled: null === nx,
          onClick: () => {
            null !== nx && (0, zx.e)(nx, {
              useShareSheet: ox,
              onOutcome: xx => {
                if ((0, fx.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== xx || vx ? xx : "code"
                  }), "copied" === xx) qx();
                else if ("failed" === xx) {
                  var px;
                  null === (px = hx.current) || void 0 === px || px.focus(), Ux.f.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, Nx.jsx)(wx.b, {
            name: Yx ? "check" : ox ? "up-from-bracket" : "copy"
          }), " ", Ix(Yx ? "general:copied" : ox ? "worldSocial:share" : "general:copy")]
        }), lx && (0, Nx.jsxs)(ax.g, {
          className: "WorldSocialCopy",
          onClick: kx.openDiscordInvite,
          children: [(0, Nx.jsx)(wx.b, {
            name: "user-plus"
          }), " ", Ix("general:invite")]
        })]
      })
    }
  },
  40299: (xx, px, gx) => {
    gx.d(px, {
      e: () => wx,
      f: () => ax,
      i: () => sx
    });
    var Zx = gx(734),
      Px = gx(1429),
      Ux = gx(1986),
      bx = gx(4687),
      Fx = gx(4384),
      fx = gx(1770),
      zx = gx(40306),
      kx = gx(1526);

    function sx(xx, px) {
      var gx;
      return {
        isError: !1,
        name: xx,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== px && void 0 !== px ? px : {},
        nameColour: null !== (gx = null === px || void 0 === px ? void 0 : px.nameColour) && void 0 !== gx ? gx : Zx.e,
        location: {
          status: "offline"
        }
      }
    }

    function ax(xx) {
      let {
        player: px,
        isFriend: gx = !1,
        status: Zx,
        showLocation: fx = void 0 === Zx,
        Hs: sx,
        onSendFriendRequest: ax,
        actions: wx,
        zIndex: Nx
      } = xx;
      const {
        t: lx
      } = (0, Px.D)();
      let Ix = Zx;
      null !== sx && void 0 !== sx && sx.on && (Ix = (0, kx.jsxs)(kx.Fragment, {
        children: [null !== Zx && void 0 !== Zx ? Zx : (0, kx.jsx)(Fx.c, {
          socialPreview: px
        }), (0, kx.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", lx("worldSocial:canJoin")]
        })]
      }));
      const cx = {
        playerSocialPreview: px,
        isFriend: gx,
        hideFriendBadge: !0,
        onFriendRemoved: gx ? xx => {
          Ux.e.removeFriendFromState(xx)
        } : void 0,
        status: Ix,
        showLocation: fx,
        onSendFriendRequest: ax,
        zIndex: Nx
      };
      return sx ? (0, kx.jsx)(zx.d, {
        ...cx,
        Hs: sx,
        children: wx
      }) : (0, kx.jsx)(bx.f, {
        ...cx,
        opensProfileCard: !1,
        children: wx || void 0
      })
    }

    function wx(xx) {
      let {
        row: px,
        Hs: gx,
        canInvite: Zx,
        invited: Ux,
        onInvite: bx,
        zIndex: Fx
      } = xx;
      const {
        t: zx
      } = (0, Px.D)(), sx = "online" === px.place ? fx.g : fx.j;
      return (0, kx.jsx)(ax, {
        player: px.friend,
        isFriend: !0,
        status: "here" === px.place ? zx("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Hs: gx,
        zIndex: Fx,
        actions: Zx && (0, kx.jsx)(sx, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Ux,
          onClick: bx,
          ariaLabel: `${zx("worldSocial:invite")} ${px.friend.name}`,
          children: zx(Ux ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  40276: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      e: () => bx,
      h: () => zx
    });
    var Zx = gx(74),
      Px = gx(6167),
      Ux = gx(1994);

    function bx(xx) {
      const px = {
        lobbyName: xx,
        answer: null,
        response: Px.b.getSocialSettings(xx)
      };
      return px.response.then((xx => {
        px.answer = xx
      })), px
    }
    const Fx = new Map;

    function fx(xx) {
      Fx.set(xx.lobbyName, xx)
    }

    function zx(xx) {
      const [px] = (0, Zx.useState)((() => function(xx) {
        var px;
        const gx = null !== (px = Fx.get(xx)) && void 0 !== px ? px : null;
        return null !== gx && void 0 !== gx && gx.answer && "error" in gx.answer ? null : gx
      }(xx))), [gx, bx] = (0, Zx.useState)((() => null !== px && void 0 !== px && px.answer && "settings" in px.answer ? px.answer.settings : null)), [fx, zx] = (0, Zx.useState)(!0), [kx, sx] = (0, Zx.useState)(null !== gx), ax = (0, Zx.useRef)(gx);
      ax.current = gx;
      const wx = (0, Zx.useRef)(0),
        Nx = (0, Zx.useRef)(0),
        lx = (0, Zx.useRef)(!1),
        Ix = (0, Zx.useRef)(!0),
        cx = (0, Zx.useCallback)((async px => {
          const gx = ++wx.current,
            Zx = await (null !== px && void 0 !== px ? px : Px.b.getSocialSettings(xx));
          Ix.current && gx === wx.current && (sx(!0), zx(!1), "error" in Zx || bx(Zx.settings))
        }), [xx]),
        vx = (0, Zx.useCallback)((() => {
          zx(!0), cx()
        }), [cx]),
        dx = (0, Zx.useCallback)((() => {
          Nx.current > 0 ? lx.current = !0 : cx()
        }), [cx]);
      (0, Zx.useEffect)((() => (Ix.current = !0, Fx.delete(xx), zx(!0), cx(null === px || void 0 === px ? void 0 : px.response), () => {
        Ix.current = !1
      })), [cx, xx, px]);
      const Yx = xx => {
        wx.current++, zx(!1), ax.current = xx, bx(xx)
      };
      return {
        settings: gx,
        loading: fx,
        answered: kx,
        retry: vx,
        refresh: dx,
        change: async function(px, gx) {
          let {
            quiet: Zx = !1,
            onAnswer: bx
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Fx = ax.current;
          if (null === Fx) return !1;
          Yx(gx(Fx)), Nx.current > 0 && (lx.current = !0), Nx.current++;
          const fx = await Px.b.setSocialSettings(xx, px);
          Nx.current--;
          const zx = !("error" in fx);
          if (!Ix.current) return zx;
          if (null === bx || void 0 === bx || bx(fx), Zx);
          else if ("error" in fx) Ux.f.showMessage({
            translationKey: fx.error
          });
          else
            for (const xx of fx.notFound) Ux.f.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: xx
              }
            });
          if (Nx.current > 0) return zx;
          const kx = lx.current;
          return lx.current = !1, !kx && "settings" in fx ? Yx(fx.settings) : (kx || Yx(Fx), cx()), zx
        }
      }
    }
  },
  40316: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      c: () => Ux
    });
    var Zx = gx(739);
    const Px = new Map;

    function Ux(xx, px) {
      var gx;
      const Zx = null !== (gx = Px.get(xx)) && void 0 !== gx ? gx : new Map;
      Zx.set(px, Date.now()), Px.set(xx, Zx)
    }

    function bx(xx) {
      const px = Px.get(xx);
      if (!px) return [];
      const gx = Date.now();
      for (const [Px, Ux] of px) gx - Ux >= Zx.p && px.delete(Px);
      return [...px.keys()]
    }
  },
  40284: (xx, px, gx) => {
    function Zx(xx, px) {
      const gx = px.toLowerCase();
      for (const Zx of xx)
        if (Zx.toLowerCase() === gx) return !0;
      return !1
    }

    function Px(xx, px, gx) {
      const Px = [],
        Ux = [],
        bx = [];
      for (const Fx of xx) !Fx.isError && Fx.name && ("inGame" === Fx.location.status && Fx.location.inLobbyName === px || Zx(gx, Fx.name) ? Ux.push({
        friend: Fx,
        place: "here"
      }) : "offline" === Fx.location.status ? bx.push({
        friend: Fx,
        place: "offline"
      }) : Px.push({
        friend: Fx,
        place: "online"
      }));
      return [...Px, ...Ux, ...bx]
    }

    function Ux(xx, px, gx) {
      const Px = [],
        Ux = xx.flatMap((xx => "here" === xx.place ? [xx.friend.name] : []));
      for (const bx of [...Ux, ...px]) Zx(Px, bx) || Zx(gx, bx) || Px.push(bx);
      return Px
    }

    function bx(xx, px) {
      return null === xx || void 0 === xx || !xx.canManage || Zx(xx.whitelist, px) ? "none" : "whitelist" === xx.visibility ? "required" : "quiet"
    }

    function Fx(xx) {
      if (null === xx) return !0;
      const {
        visibility: px
      } = xx;
      return "public" === px || "unlisted" === px || "whitelist" === px && xx.canManage
    }

    function fx(xx, px, gx) {
      if (gx) {
        const gx = px.filter((px => !Zx(xx.whitelist, px)));
        return {
          ...xx,
          whitelist: [...xx.whitelist, ...gx]
        }
      }
      return {
        ...xx,
        whitelist: xx.whitelist.filter((xx => !Zx(px, xx)))
      }
    }

    function zx(xx, px) {
      const gx = [];
      for (let Zx = 0; Zx < xx.length; Zx += px) gx.push(xx.slice(Zx, Zx + px));
      return gx
    }
    gx.d(px, {
      e: () => Fx,
      i: () => Ux,
      m: () => Px,
      n: () => Zx,
      p: () => zx,
      r: () => bx,
      s: () => fx
    })
  },
  40586: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(74),
      Px = gx(3876);

    function Ux() {
      const xx = (0, Px.p)("lobbyLeaderboardInfo");
      return (0, Zx.useMemo)((() => function(xx) {
        if (null === xx) return null;
        const px = Object.entries(xx),
          gx = px.filter((xx => {
            let [, px] = xx;
            return void 0 !== px
          }));
        if (gx.length === px.length) return xx;
        const Zx = Object.fromEntries(gx),
          Px = Object.keys(xx).filter((xx => !Object.hasOwn(Zx, xx)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Px.join(", ")}`), Zx
      }(xx)), [xx])
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);