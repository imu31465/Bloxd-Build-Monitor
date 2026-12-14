export const id = 342;
export const ids = [342];
export const modules = {
  43530: (pp, op, gp) => {
    gp.d(op, {
      c: () => np
    });
    var Zp = gp(64),
      Tp = gp(6752),
      zp = gp(1521),
      Op = gp(2670),
      Dp = gp(2153),
      ap = gp(1981),
      Bp = gp(5366),
      Ip = gp(1954),
      lp = gp(1962),
      bp = gp(2552),
      jp = gp(41567),
      qp = gp(41580),
      Cp = gp(41575),
      ip = gp(41572),
      Up = gp(3017),
      rp = gp(43498),
      dp = gp(5373),
      Vp = gp(41588),
      vp = gp(41594),
      Sp = gp(41598);
    const Rp = 8;

    function Fp(pp) {
      const op = new Set;
      for (const gp of pp) op.add(gp.toLowerCase());
      return op
    }
    var Ap = gp(43517),
      yp = gp(43522),
      sp = gp(5474),
      Jp = gp(1620);

    function Lp(pp) {
      var op, gp;
      let {
        state: Tp,
        lobbyName: ap,
        listed: Ip,
        isListed: lp,
        Qv: bp,
        Qy: jp,
        statusOf: qp
      } = pp;
      const {
        t: Cp,
        selectedLanguage: Up
      } = (0, zp.D)(), rp = (0, Dp.m)(), Lp = (0, Op.i)("players"), kp = null === Lp.localId ? null : null !== (op = null === (gp = Lp.byId[Lp.localId]) || void 0 === gp ? void 0 : gp.name) && void 0 !== op ? op : null, Mp = (0, Zp.useMemo)((() => (0, ip.i)(rp.friends, ap, Tp.here.map((pp => pp.name)))), [rp.friends, ap, Tp.here]), np = new Map(Mp.map((pp => [pp.friend.name.toLowerCase(), pp]))), Xp = function(pp) {
        let {
          refused: op,
          listed: gp,
          here: Zp,
          friends: Tp,
          excluded: zp
        } = pp;
        const Op = Fp(zp),
          Dp = pp => pp.filter((pp => {
            const op = pp.toLowerCase();
            return !Op.has(op) && (Op.add(op), !0)
          }));
        return {
          added: [],
          refused: Dp(op),
          listed: Dp(gp),
          suggested: Dp([...Zp, ...Tp])
        }
      }({
        refused: Tp.refused.map((pp => pp.name)),
        listed: Ip,
        here: Tp.here.map((pp => pp.name)),
        friends: Mp.flatMap((pp => "here" === pp.place ? [] : [pp.friend.name])),
        excluded: [...null === kp ? [] : [kp], ...[...Tp.here, ...Tp.away].flatMap((pp => "none" === pp.role || (0, ip.m)(Ip, pp.name) ? [] : [pp.name]))]
      }), [mp] = (0, Zp.useState)(Xp), [Wp, cp] = (0, Zp.useState)([]), Gp = function(pp, op, gp) {
        const Zp = Fp(gp),
          Tp = Fp([...gp, ...pp.refused, ...pp.listed, ...pp.suggested]),
          zp = gp => [...pp[gp].filter((pp => !Zp.has(pp.toLowerCase()))), ...op[gp].filter((pp => {
            const op = pp.toLowerCase();
            return !Tp.has(op) && (Tp.add(op), !0)
          }))];
        return {
          added: [...gp],
          refused: zp("refused"),
          listed: zp("listed"),
          suggested: zp("suggested")
        }
      }(mp, Xp, Wp), wp = (pp, op) => {
        var gp, Zp;
        const zp = pp.toLowerCase(),
          Op = np.get(zp),
          Dp = Tp.here.find((pp => pp.name.toLowerCase() === zp)),
          ap = Tp.refused.find((pp => pp.name.toLowerCase() === zp)),
          Bp = null !== (gp = null === qp || void 0 === qp ? void 0 : qp(pp)) && void 0 !== gp ? gp : null;
        let Ip = null;
        Bp ? Ip = (0, Jp.jsx)(yp.h, {
          status: Bp
        }) : ap ? Ip = (0, Ap.e)(Cp, Up.code, "lobbyManage:triedToJoinAgo", ap.at, Date.now()) : Op && Dp ? Ip = Cp("lobbyManage:friendHere") : Op ? Ip = "online" === Op.place ? Cp("lobbyManage:friendOnline") : Cp("lobbyManage:friend") : Dp && (Ip = Cp("lobbyManage:hereStatus"));
        let jp = null !== (Zp = null === Op || void 0 === Op ? void 0 : Op.friend) && void 0 !== Zp ? Zp : (0, Vp.k)(pp, null);
        return !Op && null !== Dp && void 0 !== Dp && Dp.id && (jp = (0, dp.f)(Dp.id, Dp.name).playerSocialPreview), (0, Jp.jsx)(vp.e, {
          playerSocialPreview: jp,
          isFriend: void 0 !== Op,
          hideFriendBadge: !0,
          status: Ip,
          zIndex: op,
          Ll: {
            on: lp(pp),
            onChange: op => {
              bp(pp, op)
            }
          }
        }, zp)
      }, Pp = [...Gp.added, ...Gp.refused];
      return (0, Jp.jsxs)(sp.b, {
        className: "LobbyManageBox",
        children: [(0, Jp.jsx)(Bp.f, {
          label: Cp("worldSocial:whitelist"),
          meta: Ip.length
        }), (0, Jp.jsx)(Sp.b, {
          label: Cp("lobbyManage:add"),
          icon: "user-check",
          placeholder: Cp("socialBar:enterPlayerName"),
          onSubmit: async pp => {
            const op = await jp(pp);
            return op.ok && cp((op => [pp, ...op])), op
          }
        }), Pp.length > 0 && (0, Jp.jsx)("div", {
          className: "PlayerRows",
          children: Pp.map(((pp, op) => wp(pp, Pp.length - op)))
        }), (0, Jp.jsx)(yp.d, {
          names: Gp.listed,
          cap: Rp,
          filterFrom: Rp,
          moreLabel: Cp("lobbyManage:allOnWhitelist", {
            count: Gp.listed.length
          }),
          renderRow: wp
        }), (0, Jp.jsx)(yp.d, {
          names: Gp.suggested,
          cap: Rp,
          filterFrom: null,
          moreLabel: Cp("lobbyManage:allCount", {
            count: Gp.suggested.length
          }),
          renderRow: wp
        })]
      })
    }

    function kp(pp) {
      let {
        manage: op,
        listing: gp
      } = pp;
      const {
        t: Zp
      } = (0, zp.D)(), Tp = (pp, gp) => ((0, ap.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: pp
      }), op.send({
        type: "setListing",
        field: pp,
        value: gp
      }, `listing:${pp}`)), Op = pp => {
        const gp = op.statusOf(`listing:${pp}`);
        return gp && !gp.ok && (0, Jp.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Jp.jsx)(yp.h, {
            status: gp
          })
        })
      };
      return (0, Jp.jsxs)(sp.b, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Jp.jsx)(Bp.f, {
          label: Zp("lobbyManage:inWorldsList")
        }), (0, Jp.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Jp.jsx)("div", {
            className: "SliderText",
            children: Zp("lobbyManage:description")
          }), (0, Jp.jsx)(yp.i, {
            value: gp.description,
            ariaLabel: Zp("lobbyManage:description"),
            wide: !0,
            onSave: pp => Tp("description", pp)
          })]
        }), Op("description"), (0, Jp.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Jp.jsx)("div", {
            className: "SliderText",
            children: Zp("lobbyManage:emojis")
          }), (0, Jp.jsx)(yp.i, {
            value: gp.emojis,
            ariaLabel: Zp("lobbyManage:emojis"),
            onSave: pp => Tp("emojis", pp)
          })]
        }), Op("emojis"), (0, Jp.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Jp.jsx)("div", {
            className: "SliderText",
            children: Zp("lobbyManage:colour")
          }), (0, Jp.jsx)(Mp, {
            value: gp.colour,
            ariaLabel: Zp("lobbyManage:colour"),
            onSave: pp => {
              Tp("colour", pp)
            }
          })]
        }), Op("colour")]
      })
    }

    function Mp(pp) {
      let {
        value: op,
        ariaLabel: gp,
        onSave: Tp
      } = pp;
      const zp = (0, Zp.useRef)(null),
        Op = (0, Zp.useRef)({
          value: op,
          onSave: Tp
        });
      Op.current = {
        value: op,
        onSave: Tp
      };
      const Dp = (0, Zp.useRef)(null),
        ap = (0, Zp.useRef)(!1),
        Bp = pp => {
          ap.current && pp.value !== Op.current.value && pp.value !== Dp.current && (Dp.current = pp.value, Op.current.onSave(pp.value))
        };
      return (0, Zp.useEffect)((() => {
        zp.current && document.activeElement !== zp.current && (zp.current.value = op)
      }), [op]), (0, Zp.useEffect)((() => {
        const pp = zp.current,
          op = () => {
            Bp(pp)
          };
        return pp.addEventListener("change", op), () => {
          pp.removeEventListener("change", op), Bp(pp)
        }
      }), []), (0, Jp.jsx)("input", {
        ref: zp,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: op,
        "aria-label": gp,
        onInput: () => {
          ap.current = !0
        },
        onBlur: pp => {
          Bp(pp.currentTarget)
        }
      })
    }

    function np(pp) {
      let {
        manage: op
      } = pp;
      const {
        lobbyName: gp,
        shownLobbyName: Zp
      } = (0, Op.i)("connectedGame");
      return op.state.you.canSetVisibility && null !== gp ? (0, Jp.jsx)(mp, {
        manage: op,
        lobbyName: gp,
        worldCode: null !== Zp && void 0 !== Zp ? Zp : gp
      }, gp) : (0, Jp.jsx)(Wp, {
        manage: op,
        lobbyName: null !== gp && void 0 !== gp ? gp : ""
      })
    }

    function Xp(pp) {
      return pp.map((pp => pp.toLowerCase())).sort().join(",")
    }

    function mp(pp) {
      var op;
      let {
        manage: gp,
        lobbyName: Op,
        worldCode: bp
      } = pp;
      const {
        t: rp
      } = (0, zp.D)(), {
        settings: dp,
        loading: Vp,
        change: vp,
        retry: Sp,
        refresh: Rp
      } = (0, jp.k)(Op), Fp = (0, Dp.m)(), {
        state: Ap
      } = gp, Mp = (0, Zp.useRef)(dp);
      Mp.current = dp;
      const np = Xp(null !== (op = Ap.whitelist) && void 0 !== op ? op : []),
        mp = null !== Ap.whitelist;
      (0, Zp.useEffect)((() => {
        const pp = Mp.current;
        null !== pp && (pp.visibility !== Ap.visibility || mp && Xp(pp.whitelist) !== np) && Rp()
      }), [Ap.visibility, np, mp, Rp]);
      const Wp = async (pp, op) => {
        let gp = null;
        return await vp(pp, op, {
          quiet: !0,
          onAnswer: pp => {
            gp = pp
          }
        }), gp
      }, cp = (pp, op) => {
        null !== op && "error" in op && gp.showStatus(pp, {
          ok: !1,
          text: [rp(op.error)]
        })
      }, Gp = async pp => {
        if (null === dp || pp === dp.visibility) return;
        (0, ap.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: pp
        });
        const op = "whitelist" === pp ? (0, ip.e)((0, ip.i)(Fp.friends, Op, Ap.here.map((pp => pp.name))), Up.i.getRecentlyInvited(Op), dp.whitelist) : [],
          gp = await Wp({
            setVisibility: pp
          }, (op => ({
            ...op,
            visibility: pp
          })));
        cp("mode", gp), null === gp || "error" in gp || await (async pp => {
          for (const op of (0, ip.p)(pp, Tp.B))
            if (!await vp({
                whitelistAdd: op
              }, (pp => (0, ip.u)(pp, op, !0)))) return !1;
          return !0
        })(op)
      }, wp = (0, Zp.useMemo)((() => {
        var pp;
        if (null === dp) return [];
        const op = null !== (pp = Ap.whitelist) && void 0 !== pp ? pp : [];
        return [...op.filter((pp => (0, ip.m)(dp.whitelist, pp))), ...dp.whitelist.filter((pp => !(0, ip.m)(op, pp)))]
      }), [dp, Ap.whitelist]), Pp = gp.statusOf("mode");
      return (0, Jp.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Jp.jsxs)(sp.b, {
          className: "LobbyManageBox",
          children: [(0, Jp.jsx)(Bp.f, {
            label: rp("worldSocial:whoCanJoin")
          }), null === dp && Vp && (0, Jp.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Jp.jsx)(lp.d, {})
          }), null === dp && !Vp && (0, Jp.jsx)(Ip.f, {
            className: "SmallTextLight",
            onClick: Sp,
            children: rp("worldSocial:loadFailed")
          }), null !== dp && (0, Jp.jsx)(qp.c, {
            visibility: dp.visibility,
            onPick: pp => {
              Gp(pp)
            }
          }), Pp && (0, Jp.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Jp.jsx)(yp.h, {
              status: Pp
            })
          }), null !== dp && "private" !== dp.visibility && (0, Jp.jsx)(Cp.c, {
            worldCode: bp,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === dp || void 0 === dp ? void 0 : dp.visibility) && (0, Jp.jsx)(Lp, {
          state: Ap,
          lobbyName: Op,
          listed: wp,
          isListed: pp => (0, ip.m)(dp.whitelist, pp),
          Qv: (pp, op) => {
            (0, ap.reportAnalyticsClick)(op ? {
              id: "lobby_manage.whitelist_add",
              value: "Ll"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Wp(op ? {
              whitelistAdd: [pp]
            } : {
              whitelistRemove: pp
            }, (gp => (0, ip.u)(gp, [pp], op))).then((op => {
              cp(`whitelist:${pp.toLowerCase()}`, op)
            }))
          },
          Qy: async pp => {
            (0, ap.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const op = await Wp({
              whitelistAdd: [pp]
            }, (op => (0, ip.u)(op, [pp], !0)));
            return null === op ? {
              ok: !1,
              error: rp("worldSocial:changeFailed")
            } : "error" in op ? {
              ok: !1,
              error: rp(op.error)
            } : (0, ip.m)(op.notFound, pp) ? {
              ok: !1,
              error: rp("lobbyManage:noPlayerCalled", {
                playerName: pp
              })
            } : {
              ok: !0
            }
          },
          statusOf: pp => gp.statusOf(`whitelist:${pp.toLowerCase()}`)
        }), "public" === (null === dp || void 0 === dp ? void 0 : dp.visibility) && null !== Ap.listing && (0, Jp.jsx)(kp, {
          manage: gp,
          listing: Ap.listing
        })]
      })
    }

    function Wp(pp) {
      var op;
      let {
        manage: gp,
        lobbyName: Zp
      } = pp;
      const {
        t: Tp
      } = (0, zp.D)(), {
        state: Op
      } = gp, Dp = (0, rp.c)(), Ip = null !== (op = Op.whitelist) && void 0 !== op ? op : [];
      return (0, Jp.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Jp.jsxs)(sp.b, {
          className: "LobbyManageBox",
          children: [(0, Jp.jsx)(Bp.f, {
            label: Tp("worldSocial:whoCanJoin")
          }), (0, Jp.jsx)("div", {
            className: "LobbyManageModeText",
            children: Tp(`worldSocial:${Op.visibility}`)
          })]
        }), "whitelist" === Op.visibility && Op.you.canEditWhitelist && (0, Jp.jsx)(Lp, {
          state: Op,
          lobbyName: Zp,
          listed: Ip,
          isListed: pp => {
            var op;
            return null !== (op = Dp.get(pp.toLowerCase())) && void 0 !== op ? op : (0, ip.m)(Ip, pp)
          },
          Qv: (pp, op) => {
            (0, ap.reportAnalyticsClick)(op ? {
              id: "lobby_manage.whitelist_add",
              value: "Ll"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const Zp = pp.toLowerCase();
            Dp.hold(Zp, op, gp.send(op ? {
              type: "whitelistAdd",
              names: [pp]
            } : {
              type: "whitelistRemove",
              name: pp
            }, `whitelist:${Zp}`))
          },
          Qy: async pp => {
            (0, ap.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const op = await gp.send({
              type: "whitelistAdd",
              names: [pp]
            }, "whitelist-field");
            return op.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Jp.jsx)(bp.d, {
                text: op.message
              })
            }
          },
          statusOf: pp => gp.statusOf(`whitelist:${pp.toLowerCase()}`)
        }), "public" === Op.visibility && null !== Op.listing && (0, Jp.jsx)(kp, {
          manage: gp,
          listing: Op.listing
        })]
      })
    }
  },
  43522: (pp, op, gp) => {
    gp.d(op, {
      d: () => jp,
      h: () => bp,
      i: () => qp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1521),
      Dp = gp(2552),
      ap = gp(2279),
      Bp = gp(5366),
      Ip = gp(1875),
      lp = gp(1620);

    function bp(pp) {
      let {
        status: op
      } = pp;
      return (0, lp.jsx)("span", {
        className: zp()("LobbyManageStatus", {
          LobbyManageStatusRefused: !op.ok
        }),
        children: (0, lp.jsx)(Dp.d, {
          text: op.text
        })
      })
    }

    function jp(pp) {
      let {
        names: op,
        cap: gp,
        filterFrom: Tp,
        moreLabel: zp,
        reveal: Dp = null,
        renderRow: bp
      } = pp;
      const {
        t: jp
      } = (0, Op.D)(), [qp, Cp] = (0, Zp.useState)(!1), [ip, Up] = (0, Zp.useState)(""), rp = qp || null !== Dp && op.indexOf(Dp) >= gp, dp = (rp || op.length <= gp) && null !== Tp && op.length > Tp, Vp = ip.trim().toLowerCase();
      let vp = rp ? op : op.slice(0, gp);
      return dp && "" !== Vp && (vp = vp.filter((pp => pp.toLowerCase().includes(Vp)))), (0, lp.jsxs)(lp.Fragment, {
        children: [dp && (0, lp.jsx)(ap.b, {
          className: "LobbyManageFilter",
          placeholderText: jp("lobbyManage:findName"),
          ariaLabel: jp("lobbyManage:findName"),
          onValueChange: pp => {
            Up(pp)
          }
        }), vp.length > 0 && (0, lp.jsx)("div", {
          className: "PlayerRows",
          children: vp.map(((pp, op) => bp(pp, vp.length - op)))
        }), !rp && op.length > gp && (0, lp.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, lp.jsx)(Bp.f, {
            label: (0, lp.jsxs)(lp.Fragment, {
              children: [zp, " ", (0, lp.jsx)(Ip.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Cp(!0)
            }
          })
        })]
      })
    }

    function qp(pp) {
      let {
        value: op,
        placeholder: gp,
        ariaLabel: Tp,
        maxLength: Op,
        wide: Dp = !1,
        onSave: Bp
      } = pp;
      const Ip = (0, Zp.useRef)(null),
        [bp, jp] = (0, Zp.useState)(0),
        qp = (0, Zp.useRef)(!0),
        Cp = (0, Zp.useRef)(null),
        ip = (0, Zp.useRef)({
          value: op,
          onSave: Bp
        });
      ip.current = {
        value: op,
        onSave: Bp
      };
      const Up = () => {
        const pp = Cp.current;
        Cp.current = null, null !== pp && pp !== ip.current.value && ip.current.onSave(pp).then((() => {
          qp.current && jp((pp => pp + 1))
        }))
      };
      return (0, Zp.useEffect)((() => {
        null === Cp.current && Ip.current && (Ip.current.value = op)
      }), [op, bp]), (0, Zp.useEffect)((() => () => {
        qp.current = !1, Up()
      }), []), (0, lp.jsx)("div", {
        className: zp()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Dp
        }),
        onBlur: Up,
        children: (0, lp.jsx)(ap.b, {
          domRef: Ip,
          defaultValue: op,
          placeholderText: gp,
          ariaLabel: Tp,
          maxLength: Op,
          onValueChange: pp => {
            Cp.current = pp
          },
          onEnter: Up
        })
      })
    }
  },
  43510: (pp, op, gp) => {
    gp.d(op, {
      e: () => yp
    });
    var Zp = gp(64),
      Tp = gp(1521),
      zp = gp(2670),
      Op = gp(5366),
      Dp = gp(1954),
      ap = gp(1875),
      Bp = gp(41327),
      Ip = gp(1981),
      lp = gp(5219),
      bp = gp(5373),
      jp = gp(41588),
      qp = gp(5319),
      Cp = gp(43498),
      ip = gp(43517),
      Up = gp(43522),
      rp = gp(1620);
    const dp = ["mod", "coOwner"],
      Vp = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function vp(pp) {
      var op, gp, zp;
      let {
        name: Op,
        place: vp,
        openedIn: Sp,
        isYou: Rp,
        manage: Fp,
        hiddenNames: Ap,
        zIndex: yp
      } = pp;
      const {
        t: sp,
        selectedLanguage: Jp
      } = (0, Tp.D)(), [Lp, kp] = (0, Zp.useState)(null), {
        state: Mp
      } = Fp, np = `player:${Op}`, Xp = (0, Bp.j)(vp, null !== Mp.gamemodes), mp = Fp.statusOf(np), Wp = Fp.isPending(np), cp = (0, Cp.c)(), Gp = Date.now(), wp = pp => {
        var op, gp;
        return null !== (op = null === (gp = (pp => Mp.roles.find((op => op.role === pp)))(pp)) || void 0 === gp ? void 0 : gp.label) && void 0 !== op ? op : pp
      }, Pp = pp => {
        const op = Vp[pp];
        return void 0 === op ? void 0 : sp(op)
      }, Hp = "here" === vp.section || "away" === vp.section ? vp.player : null, Yp = null !== (op = cp.get("role")) && void 0 !== op ? op : null === Hp || void 0 === Hp ? void 0 : Hp.role, xp = "here" === vp.section ? vp.player.id : null, {
        playerSocialPreview: Qp,
        isFriend: Ep
      } = null === xp ? {
        playerSocialPreview: (0, jp.k)(Op, null),
        isFriend: !1
      } : (0, bp.f)(xp, Op), hp = function() {
        Fp.send(...arguments)
      }, tp = (pp, op) => {
        cp.hold("role", pp, Fp.send({
          type: "setRole",
          name: Op,
          role: pp
        }, np, op))
      };
      let ep = null;
      if ("ban" === (null === Lp || void 0 === Lp ? void 0 : Lp.kind)) ep = sp("lobbyManageEntry:banConfirm", {
        playerName: Op
      });
      else if ("role" === (null === Lp || void 0 === Lp ? void 0 : Lp.kind)) {
        var fp;
        ep = `${sp("lobbyManage:roleConfirm",{playerName:Op,role:wp(Lp.role)})} ${null!==(fp=Pp(Lp.role))&&void 0!==fp?fp:""}`
      } else if (mp) ep = (0, rp.jsx)(Up.h, {
        status: mp
      });
      else if (Rp) ep = sp("lobbyManage:you");
      else if ("here" === vp.section) "none" === vp.player.role && Gp - vp.player.at < 6e5 && (ep = (0, ip.e)(sp, Jp.code, "lobbyManage:joinedAgo", vp.player.at, Gp));
      else if ("away" === vp.section) {
        if (vp.player.at > 0) {
          const pp = "kicked" === vp.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          ep = (0, ip.e)(sp, Jp.code, pp, vp.player.at, Gp)
        }
      } else "banned" === vp.section ? null !== vp.bannedAt && (ep = (0, ip.e)(sp, Jp.code, "lobbyManage:bannedAgo", vp.bannedAt, Gp)) : "banned" === Sp && (ep = sp("lobbyManageEntry:unbanned"));
      return (0, rp.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Op,
        children: (0, rp.jsxs)(lp.i, {
          playerSocialPreview: Qp,
          isFriend: Ep,
          status: ep,
          opensProfileCard: !Rp && (0, bp.h)(!0, Op, Ap),
          zIndex: yp,
          children: [null !== Lp && (0, rp.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === Lp.kind && (0, rp.jsxs)(Dp.T, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                kp(null), hp({
                  type: "ban",
                  name: Op
                }, np)
              },
              children: [(0, rp.jsx)(ap.e, {
                name: "gavel"
              }), (0, rp.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: sp("lobbyManageEntry:ban")
              })]
            }), "role" === Lp.kind && (0, rp.jsx)(Dp.d, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: Lp.role
              },
              onClick: () => {
                kp(null), tp(Lp.role)
              },
              children: sp("lobbyManage:makeRole", {
                role: wp(Lp.role)
              })
            }), (0, rp.jsx)(Dp.f, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                kp(null)
              },
              children: sp("general:cancel")
            })]
          }), null === Lp && (0, rp.jsxs)(rp.Fragment, {
            children: [(0, rp.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Xp.gamemode && null !== Hp && (0, rp.jsx)(qp.d, {
                options: (null !== (gp = Mp.gamemodes) && void 0 !== gp ? gp : []).map((pp => ({
                  value: pp.value,
                  label: (0, ip.b)(sp, pp.label, Ap)
                }))),
                value: null !== (zp = cp.get("gamemode")) && void 0 !== zp ? zp : Hp.gamemode,
                disabled: Wp,
                revealOnOpen: !0,
                onChange: pp => {
                  (0, Ip.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: pp.value
                  }), cp.hold("gamemode", pp.value, Fp.send({
                    type: "setGamemode",
                    name: Op,
                    gamemode: pp.value
                  }, np))
                }
              }), Xp.roles.length > 0 && null !== Hp && (0, rp.jsx)(qp.d, {
                options: [...Mp.roles].reverse().filter((pp => Xp.roles.includes(pp.role))).map((pp => ({
                  value: pp.role,
                  label: pp.label
                }))),
                value: "none" === Yp ? void 0 : Yp,
                placeholder: sp("lobbyManageEntry:giveRole"),
                disabled: Wp,
                revealOnOpen: !0,
                onChange: pp => {
                  var op;
                  (op = pp.value) !== (null === Hp || void 0 === Hp ? void 0 : Hp.role) && (dp.includes(op) ? kp({
                    kind: "role",
                    role: op
                  }) : ((0, Ip.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: op
                  }), tp(op, Pp(op))))
                }
              }), null !== Xp.fixedRole && (0, rp.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: wp(Xp.fixedRole)
              })]
            }), (0, rp.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Xp.kick && (0, rp.jsxs)(Dp.f, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${sp("lobbyManageEntry:kick")} ${Op}`,
                disabled: Wp,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  hp({
                    type: "kick",
                    name: Op
                  }, np)
                },
                children: [(0, rp.jsx)(ap.e, {
                  name: "person-falling-burst"
                }), (0, rp.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: sp("lobbyManageEntry:kick")
                })]
              }), Xp.ban && (0, rp.jsxs)(Dp.V, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${sp("lobbyManageEntry:ban")} ${Op}`,
                disabled: Wp,
                padDestructive: !0,
                onClick: () => {
                  kp({
                    kind: "ban"
                  })
                },
                children: [(0, rp.jsx)(ap.e, {
                  name: "gavel"
                }), (0, rp.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: sp("lobbyManageEntry:ban")
                })]
              }), Xp.unban && (0, rp.jsxs)(Dp.f, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${sp("lobbyManageEntry:unban")} ${Op}`,
                disabled: Wp,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  hp({
                    type: "unban",
                    name: Op
                  }, np)
                },
                children: [(0, rp.jsx)(ap.e, {
                  name: "user-unlock"
                }), (0, rp.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: sp("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var Sp = gp(5474);
    const Rp = 5,
      Fp = 20,
      Ap = 20;

    function yp(pp) {
      var op, gp, Ip, lp;
      let {
        manage: bp,
        focusRequest: jp,
        onFocused: qp
      } = pp;
      const {
        t: Cp
      } = (0, Tp.D)(), ip = (0, zp.i)("players"), dp = (0, zp.i)("hiddenPlayerNames"), Vp = (0, Zp.useRef)(null), {
        state: yp
      } = bp, sp = null === ip.localId ? null : null !== (op = null === (gp = ip.byId[ip.localId]) || void 0 === gp ? void 0 : gp.name) && void 0 !== op ? op : null, [Jp] = (0, Zp.useState)((() => (0, Bp.t)(yp, sp))), Lp = (0, Bp.o)(Jp, yp, sp), [kp, Mp] = (0, Zp.useState)(!1), np = (0, Bp.i)(yp, sp), Xp = bp.statusOf("kickAll");
      (0, Zp.useEffect)((() => {
        var pp, op;
        if (null === jp) return;
        const gp = null === (pp = Vp.current) || void 0 === pp ? void 0 : pp.querySelector(`[data-lobby-manage-row="${CSS.escape(jp.name)}"]`);
        null === gp || void 0 === gp || gp.scrollIntoView({
          block: "center"
        }), null === gp || void 0 === gp || null === (op = gp.querySelector(".ProfilePreview")) || void 0 === op || op.focus({
          preventScroll: !0
        }), qp(jp.seq)
      }), [null === jp || void 0 === jp ? void 0 : jp.seq]);
      const mp = pp => (op, gp) => (0, rp.jsx)(vp, {
        name: op,
        place: (0, Bp.e)(yp, op),
        openedIn: pp,
        isYou: op === sp,
        manage: bp,
        hiddenNames: dp,
        zIndex: gp
      }, op);
      return (0, rp.jsxs)("div", {
        ref: Vp,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Lp.here.length > 0 && (0, rp.jsxs)(Sp.b, {
          className: "LobbyManageBox",
          children: [(0, rp.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, rp.jsx)(Op.f, {
              label: Cp("lobbyManage:here"),
              meta: yp.here.length
            }), np >= Bp.p && !kp && (0, rp.jsxs)(Dp.V, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: bp.isPending("kickAll"),
              onClick: () => {
                Mp(!0)
              },
              children: [(0, rp.jsx)(ap.e, {
                name: "person-falling-burst"
              }), " ", Cp("lobbyManage:kickAll")]
            })]
          }), kp && np >= Bp.p && (0, rp.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, rp.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Cp("lobbyManage:kickAllConfirm", {
                count: np
              })
            }), (0, rp.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, rp.jsx)(Dp.T, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Mp(!1), bp.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Cp("lobbyManage:kickAll")
              }), (0, rp.jsx)(Dp.f, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Mp(!1)
                },
                children: Cp("general:cancel")
              })]
            })]
          }), Xp && (0, rp.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, rp.jsx)(Up.h, {
              status: Xp
            })
          }), (0, rp.jsx)(Up.d, {
            names: Lp.here,
            cap: Lp.here.length,
            filterFrom: Ap,
            moreLabel: "",
            renderRow: mp("here")
          })]
        }), Lp.away.length > 0 && (0, rp.jsxs)(Sp.b, {
          className: "LobbyManageBox",
          children: [(0, rp.jsx)(Op.f, {
            label: Cp("lobbyManage:notHere"),
            meta: Lp.away.length
          }), (0, rp.jsx)(Up.d, {
            names: Lp.away,
            cap: Rp,
            filterFrom: null,
            moreLabel: Cp("lobbyManage:allCount", {
              count: Lp.away.length
            }),
            reveal: null !== (Ip = null === jp || void 0 === jp ? void 0 : jp.name) && void 0 !== Ip ? Ip : null,
            renderRow: mp("away")
          })]
        }), Lp.banned.length > 0 && (0, rp.jsxs)(Sp.b, {
          className: "LobbyManageBox",
          children: [(0, rp.jsx)(Op.f, {
            label: Cp("lobbyManage:banned"),
            meta: Lp.banned.length
          }), (0, rp.jsx)(Up.d, {
            names: Lp.banned,
            cap: Rp,
            filterFrom: Fp,
            moreLabel: Cp("lobbyManage:allCount", {
              count: Lp.banned.length
            }),
            reveal: null !== (lp = null === jp || void 0 === jp ? void 0 : jp.name) && void 0 !== lp ? lp : null,
            renderRow: mp("banned")
          })]
        })]
      })
    }
  },
  43539: (pp, op, gp) => {
    gp.d(op, {
      c: () => Sp
    });
    var Zp = gp(64),
      Tp = gp(1521),
      zp = gp(2670),
      Op = gp(1981),
      Dp = gp(5366),
      ap = gp(43498),
      Bp = gp(9338),
      Ip = gp(1847),
      lp = gp(1954),
      bp = gp(5319),
      jp = gp(2279),
      qp = gp(1875),
      Cp = gp(43517),
      ip = gp(43522),
      Up = gp(1620);
    const rp = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const dp = (0, Zp.memo)((function(pp) {
      var op;
      let {
        rule: gp,
        value: Zp,
        status: zp,
        pending: Op,
        hiddenNames: Dp,
        Wap: ap,
        onAction: jp
      } = pp;
      const {
        t: qp
      } = (0, Tp.D)(), dp = pp => ap(gp, pp), vp = (pp, op) => {
        jp(gp, pp, op)
      }, Sp = (0, Cp.b)(qp, gp.label, Dp), Rp = gp.info ? (0, Cp.b)(qp, gp.info, Dp) : void 0, Fp = gp.placeholder ? (0, Cp.b)(qp, gp.placeholder, Dp) : void 0, Ap = (null !== (op = gp.options) && void 0 !== op ? op : []).map((pp => ({
        value: pp.value,
        label: (0, Cp.b)(qp, pp.label, Dp)
      }))), yp = Math.max(0, ...Ap.map((pp => function(pp) {
        let op = 0;
        for (const gp of pp) op += rp.test(gp) ? 2 : 1;
        return op
      }(pp.label)))), sp = zp && (0, Up.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Up.jsx)(ip.h, {
          status: zp
        })
      }), Jp = (0, Up.jsxs)("div", {
        className: "SliderText",
        children: [Sp, void 0 !== Rp && (0, Up.jsx)(Ip.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Rp
        })]
      });
      return "toggle" === gp.kind ? (0, Up.jsxs)(Up.Fragment, {
        children: [(0, Up.jsx)(Bp.d, {
          label: Sp,
          checked: !0 === Zp,
          circleInfoText: Rp,
          disabled: Op,
          onClick: dp
        }), sp]
      }) : "choice" === gp.kind && Ap.length <= 3 ? (0, Up.jsxs)(Up.Fragment, {
        children: [(0, Up.jsx)(Bp.f, {
          label: Sp,
          options: Ap,
          value: String(Zp),
          circleInfoText: Rp,
          onChange: dp
        }), sp]
      }) : (0, Up.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Jp, "choice" === gp.kind && (0, Up.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": yp
          },
          children: (0, Up.jsx)(bp.d, {
            options: Ap,
            value: String(Zp),
            disabled: Op,
            revealOnOpen: !0,
            onChange: pp => {
              dp(pp.value)
            }
          })
        }), ("number" === gp.kind || "text" === gp.kind) && (0, Up.jsx)(ip.i, {
          value: null === Zp ? "" : String(Zp),
          placeholder: Fp,
          ariaLabel: Sp,
          onSave: pp => {
            const op = pp.trim(),
              Zp = Number(op);
            return dp("number" === gp.kind && "" !== op && Number.isFinite(Zp) ? Zp : op)
          }
        }), "action" === gp.kind && (0, Up.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Ap.length > 3 && (0, Up.jsx)(bp.d, {
            options: Ap,
            value: {
              value: "",
              label: null !== Fp && void 0 !== Fp ? Fp : Sp
            },
            disabled: Op,
            revealOnOpen: !0,
            onChange: pp => {
              vp(pp.value)
            }
          }), Ap.length > 0 && Ap.length <= 3 && Ap.map((pp => (0, Up.jsx)(lp.f, {
            className: "SmallTextLight",
            disabled: Op,
            onClick: () => {
              vp(pp.value)
            },
            children: pp.label
          }, pp.value))), 0 === Ap.length && (0, Up.jsx)(lp.f, {
            className: "SmallTextLight",
            disabled: Op,
            onClick: () => {
              vp()
            },
            children: null !== Fp && void 0 !== Fp ? Fp : Sp
          })]
        }), "names" === gp.kind && (0, Up.jsx)(Vp, {
          names: Array.isArray(Zp) ? Zp : [],
          pending: Op,
          onAction: vp
        }), sp]
      })
    }));

    function Vp(pp) {
      let {
        names: op,
        pending: gp,
        onAction: zp
      } = pp;
      const {
        t: Op
      } = (0, Tp.D)(), Dp = (0, Zp.useRef)(null), [ap, Bp] = (0, Zp.useState)(""), Ip = () => {
        const pp = ap.trim();
        "" !== pp && (zp(pp, "add"), Dp.current && (Dp.current.value = ""), Bp(""))
      };
      return (0, Up.jsxs)("div", {
        className: "LobbyManageNames",
        children: [op.map((pp => (0, Up.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Up.jsx)("span", {
            className: "LobbyManageNameText",
            children: pp
          }), (0, Up.jsx)(lp.f, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Op("lobbyManage:removeName", {
              name: pp
            }),
            disabled: gp,
            onClick: () => {
              zp(pp, "remove")
            },
            children: (0, Up.jsx)(qp.e, {
              name: "xmark"
            })
          })]
        }, pp))), (0, Up.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Up.jsx)(jp.b, {
            domRef: Dp,
            placeholderText: Op("lobbyManage:namePlaceholder"),
            ariaLabel: Op("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: pp => {
              Bp(pp)
            },
            onEnter: Ip
          }), (0, Up.jsx)(lp.f, {
            className: "SmallTextLight",
            disabled: gp || "" === ap.trim(),
            onClick: Ip,
            children: Op("lobbyManage:addHere")
          })]
        })]
      })
    }
    var vp = gp(43542);

    function Sp(pp) {
      let {
        manage: op,
        rowsShown: gp
      } = pp;
      const {
        t: Bp
      } = (0, Tp.D)(), Ip = (0, zp.i)("hiddenPlayerNames"), {
        rules: lp
      } = op.state, bp = (0, ap.c)(), jp = pp => {
        const op = bp.get(pp.key);
        return void 0 === op ? pp.value : op
      }, qp = (0, vp.e)(lp, jp), [Cp] = (0, Zp.useState)((() => (0, vp.b)(qp).map((pp => pp.key)))), ip = gp === 1 / 0 ? null : new Set(Cp.slice(0, gp)), rp = pp => null === ip || ip.has(pp.key), {
        hold: Vp
      } = bp, Sp = (0, Zp.useCallback)(((pp, gp) => {
        (0, Op.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: pp.key
        });
        const Zp = op.send({
          type: "setRule",
          key: pp.key,
          value: gp
        }, `rule:${pp.key}`);
        return Vp(pp.key, gp, Zp), Zp
      }), [op, Vp]), Rp = (0, Zp.useCallback)(((pp, gp, Zp) => {
        (0, Op.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: pp.key
        }), op.send({
          type: "ruleAction",
          key: pp.key,
          ...void 0 === gp ? {} : {
            arg: gp
          },
          ...void 0 === Zp ? {} : {
            op: Zp
          }
        }, `rule:${pp.key}`, void 0 === Zp ? Bp("lobbyManage:setJustNow") : void 0)
      }), [op, Bp]), Fp = pp => {
        const gp = `rule:${pp.key}`;
        return (0, Up.jsx)(dp, {
          rule: pp,
          value: jp(pp),
          status: op.statusOf(gp),
          pending: op.isPending(gp),
          hiddenNames: Ip,
          Wap: Sp,
          onAction: Rp
        }, pp.key)
      };
      return (0, Up.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: qp.map((pp => {
          let {
            group: op,
            title: gp,
            items: Tp
          } = pp;
          const zp = Tp.filter((pp => {
            let {
              rule: op
            } = pp;
            return rp(op)
          }));
          return 0 === zp.length ? null : (0, Up.jsxs)(Zp.Fragment, {
            children: [(0, Up.jsx)(Dp.f, {
              label: Bp(gp)
            }), zp.map((pp => {
              let {
                rule: op,
                children: gp
              } = pp;
              return 0 === gp.length ? Fp(op) : (0, Up.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Fp(op), gp.filter(rp).map(Fp)]
              }, op.key)
            }))]
          }, op)
        }))
      })
    }
  },
  43517: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp,
      e: () => Op
    });
    var Zp = gp(441),
      Tp = gp(1521);

    function zp(pp, op, gp) {
      return op.map((op => {
        if ("string" === typeof op) return op;
        const Zp = "str" in op ? op.str : op;
        return "string" === typeof Zp ? Zp : "entityName" in Zp ? Zp.entityName : "translationKey" in Zp ? pp(Zp.translationKey, (0, Tp.r)(Zp.params, gp)) : ""
      })).join("")
    }

    function Op(pp, op, gp, zp, Op) {
      return Op - zp < 6e4 ? pp(`${gp}JustNow`) : pp(gp, {
        time: (0, Zp.bb)((0, Tp.o)(op, gp), zp, Op)
      })
    }
  },
  43542: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp,
      e: () => Tp
    });
    const Zp = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function Tp(pp, op) {
      return Zp.map((gp => {
        let {
          group: Zp,
          title: Tp
        } = gp;
        const zp = pp.filter((pp => pp.group === Zp && void 0 === pp.parent)).map((gp => {
          const Zp = !0 === op(gp) ? pp.filter((pp => pp.parent === gp.key)) : [];
          return {
            rule: gp,
            children: Zp
          }
        }));
        return {
          group: Zp,
          title: Tp,
          items: zp
        }
      }))
    }

    function zp(pp) {
      return pp.flatMap((pp => {
        let {
          items: op
        } = pp;
        return op.flatMap((pp => {
          let {
            rule: op,
            children: gp
          } = pp;
          return [op, ...gp]
        }))
      }))
    }
  },
  43498: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      c: () => Dp
    });
    var Zp = gp(64),
      Tp = gp(4239),
      zp = gp(41323);

    function Op() {
      const pp = (0, Tp.h)("lobbyManage"),
        [op, gp] = (0, Zp.useReducer)((pp => pp + 1), 0),
        [Op] = (0, Zp.useState)((() => new zp.e(gp)));
      return (0, Zp.useEffect)((() => {
        const pp = Op.nextDeadline();
        if (null === pp) return;
        const op = setTimeout((() => {
          Op.expire(Date.now()), gp()
        }), Math.max(0, pp - Date.now()));
        return () => {
          clearTimeout(op)
        }
      })), (0, Zp.useMemo)((() => null === pp ? null : {
        state: pp,
        send: (pp, op, Zp) => {
          const Tp = Op.send(pp, op, null !== Zp && void 0 !== Zp ? Zp : null);
          return gp(), Tp
        },
        statusOf: pp => Op.statusOf(pp, Date.now()),
        showStatus: (pp, op) => {
          Op.show(pp, op)
        },
        isPending: pp => Op.isPending(pp)
      }), [pp, op, Op])
    }

    function Dp() {
      const [pp, op] = (0, Zp.useState)(new Map);
      return {
        get: op => pp.get(op),
        hold: (0, Zp.useCallback)(((pp, gp, Zp) => {
          op((op => new Map(op).set(pp, gp))), Zp.then((() => {
            op((op => {
              const gp = new Map(op);
              return gp.delete(pp), gp
            }))
          }))
        }), [])
      }
    }
  },
  43506: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = gp(64),
      Tp = gp(6194);

    function zp(pp, op) {
      const [gp, zp] = (0, Zp.useState)(pp), Op = gp >= op;
      return Op && gp !== 1 / 0 && zp(1 / 0), (0, Zp.useLayoutEffect)((() => {
        if (Op) return;
        let pp = !0;
        return (0, Tp.f)().then((() => {
          pp && zp((pp => pp + 1))
        })), () => {
          pp = !1
        }
      }), [gp, Op]), Op ? 1 / 0 : gp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);