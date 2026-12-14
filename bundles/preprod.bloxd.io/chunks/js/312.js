export const id = 312;
export const ids = [312];
export const modules = {
  41323: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip,
      g: () => ap
    });
    var Zp = gp(1981),
      Tp = gp(2637),
      zp = gp(2611);
    const Op = 1e4;
    let Dp = 0;

    function ap(pp) {
      const op = ++Dp;
      return new Promise((gp => {
        const Dp = op => {
            ap(), clearTimeout(Bp), !1 === (null === op || void 0 === op ? void 0 : op.ok) && (0, Zp.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: pp.type
            }), gp(op)
          },
          ap = Tp.d.subscribe("lobbyManage", (pp => {
            const gp = function(pp, op) {
              var gp;
              return null !== (gp = null === pp || void 0 === pp ? void 0 : pp.results.find((pp => pp.requestId === op))) && void 0 !== gp ? gp : null
            }(pp, op);
            null !== gp && Dp(gp)
          })),
          Bp = setTimeout((() => {
            Dp(null)
          }), Op);
        zp.gameBridge.send("lobbyManage", {
          ...pp,
          requestId: op
        })
      }))
    }
    const Bp = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Ip {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ap;
        this.onChange = pp, this.sendAction = op, this.pending = new Map, this.statuses = new Map
      }
      send(pp, op, gp) {
        var Zp;
        return this.statuses.delete(op), this.pending.set(op, (null !== (Zp = this.pending.get(op)) && void 0 !== Zp ? Zp : 0) + 1), this.sendAction(pp).then((pp => {
          var Zp;
          const Tp = null !== pp && void 0 !== pp ? pp : {
              requestId: -1,
              ok: !1,
              message: Bp
            },
            zp = (null !== (Zp = this.pending.get(op)) && void 0 !== Zp ? Zp : 1) - 1;
          zp > 0 ? this.pending.set(op, zp) : this.pending.delete(op);
          const Op = !Tp.ok || Tp.message.length > 0 ? Tp.message : null === gp ? null : [gp];
          return null !== Op && this.statuses.set(op, {
            ok: Tp.ok,
            text: Op,
            until: Date.now() + 4e3
          }), this.onChange(), Tp
        }))
      }
      show(pp, op) {
        this.statuses.set(pp, {
          ...op,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(pp) {
        for (const [op, gp] of this.statuses) gp.until <= pp && this.statuses.delete(op)
      }
      nextDeadline() {
        let pp = null;
        for (const gp of this.statuses.values()) {
          var op;
          pp = Math.min(null !== (op = pp) && void 0 !== op ? op : 1 / 0, gp.until)
        }
        return pp
      }
      statusOf(pp, op) {
        const gp = this.statuses.get(pp);
        return !gp || gp.until <= op ? null : {
          ok: gp.ok,
          text: gp.text
        }
      }
      isPending(pp) {
        return this.pending.has(pp)
      }
    }
  },
  41327: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      i: () => lp,
      j: () => Ip,
      k: () => Bp,
      o: () => Op,
      p: () => Zp,
      t: () => zp
    });
    const Zp = 2;

    function Tp(pp, op, gp) {
      const Zp = pp.filter((pp => pp.name !== op)),
        Tp = Zp.filter((pp => "none" === pp.role)).sort(((pp, op) => op.at - pp.at)),
        zp = Zp.filter((pp => "none" !== pp.role)).sort(((pp, op) => gp.indexOf(pp.role) - gp.indexOf(op.role) || op.at - pp.at));
      return [...pp.some((pp => pp.name === op)) && null !== op ? [op] : [], ...[...Tp, ...zp].map((pp => pp.name))]
    }

    function zp(pp, op) {
      const gp = pp.banned.map((pp => pp.name)),
        Zp = new Set(gp);
      return {
        here: Tp(pp.here, op, pp.roles.map((pp => pp.role))),
        away: pp.away.filter((pp => !Zp.has(pp.name))).map((pp => pp.name)),
        banned: gp
      }
    }

    function Op(pp, op, gp) {
      const Zp = new Set([...pp.here, ...pp.away, ...pp.banned]),
        Tp = zp(op, gp),
        Op = op => {
          const gp = Tp[op].filter((pp => !Zp.has(pp)));
          for (const pp of gp) Zp.add(pp);
          return [...pp[op], ...gp]
        };
      return {
        here: Op("here"),
        away: Op("away"),
        banned: Op("banned")
      }
    }

    function Dp(pp, op) {
      const gp = pp.here.find((pp => pp.name === op));
      if (gp) return {
        section: "here",
        player: gp
      };
      const Zp = pp.banned.find((pp => pp.name === op));
      if (Zp) return {
        section: "banned",
        bannedAt: Zp.at
      };
      const Tp = pp.away.find((pp => pp.name === op));
      return Tp ? {
        section: "away",
        player: Tp
      } : {
        section: "gone"
      }
    }
    const ap = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Bp(pp) {
      const op = pp.can.roles.filter((op => "none" !== op || "none" !== pp.role));
      return op.some((op => op !== pp.role)) ? op : []
    }

    function Ip(pp, op) {
      if ("banned" === pp.section) return {
        ...ap,
        unban: !0
      };
      if ("gone" === pp.section) return ap;
      const {
        player: gp
      } = pp, Zp = "here" === pp.section, Tp = Bp(gp), zp = Zp && op && null !== gp.gamemode && gp.can.gamemode;
      return {
        gamemode: zp,
        roles: Tp,
        fixedRole: 0 !== Tp.length || "none" === gp.role && !zp ? null : gp.role,
        kick: Zp && gp.can.kick,
        ban: gp.can.ban,
        unban: !1
      }
    }

    function lp(pp, op) {
      return pp.here.filter((pp => pp.name !== op && "none" === pp.role && pp.can.kick)).length
    }
  },
  41598: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(2279),
      Dp = gp(1954),
      ap = gp(1962),
      Bp = gp(1875),
      Ip = gp(1620);

    function lp(pp) {
      let {
        label: op,
        icon: gp,
        placeholder: Tp,
        onSubmit: lp
      } = pp;
      const bp = (0, Zp.useRef)(null),
        [jp, qp] = (0, Zp.useState)(""),
        [Cp, ip] = (0, Zp.useState)("Enter"),
        [Up, rp] = (0, Zp.useState)(null);
      (0, Zp.useEffect)((() => {
        if ("Success" !== Cp && "Error" !== Cp) return;
        const pp = setTimeout((() => {
          "Success" === Cp && bp.current && (bp.current.value = "", qp("")), ip("Enter")
        }), "Success" === Cp ? 1e3 : 4e3);
        return () => {
          clearTimeout(pp)
        }
      }), [Cp]);
      const dp = () => {
        const pp = jp.trim();
        "" !== pp && "Enter" === Cp && (ip("Loading"), lp(pp).then((pp => {
          bp.current && ("error" in pp ? null === pp.error ? ip("Enter") : (rp(pp.error), ip("Error")) : ip("Success"))
        })))
      };
      return (0, Ip.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: pp => {
          pp.target === bp.current && "Escape" !== pp.key && pp.stopPropagation()
        },
        children: [(0, Ip.jsxs)("div", {
          className: zp()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Cp}`),
          children: ["Loading" === Cp && (0, Ip.jsx)(ap.d, {}), "Success" === Cp && (0, Ip.jsx)(Bp.e, {
            name: "check"
          }), "Error" === Cp && Up]
        }), (0, Ip.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Ip.jsx)(Op.b, {
            className: "PlayerSearchInput",
            domRef: bp,
            maxLength: 32,
            placeholderText: Tp,
            ariaLabel: Tp,
            stopPropagation: !1,
            onValueChange: pp => {
              qp(pp)
            },
            onEnter: dp
          }), (0, Ip.jsxs)(Dp.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Cp || "" === jp.trim(),
            onClick: dp,
            children: [(0, Ip.jsx)(Bp.e, {
              name: gp
            }), " ", op]
          })]
        })]
      })
    }
  },
  41580: (pp, op, gp) => {
    gp.d(op, {
      c: () => lp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1521),
      Dp = gp(1875),
      ap = gp(1620);
    const Bp = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Ip = ["unlisted", "public", "whitelist", "private"];

    function lp(pp) {
      let {
        visibility: op,
        onPick: gp
      } = pp;
      const {
        t: Tp
      } = (0, Op.D)(), lp = (0, Zp.useRef)([]);
      return (0, ap.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Tp("worldSocial:whoCanJoin"),
        children: Ip.map(((pp, Zp) => {
          const Op = pp === op;
          return (0, ap.jsxs)("button", {
            ref: pp => {
              lp.current[Zp] = pp
            },
            type: "button",
            className: zp()("WorldSocialTile", {
              WorldSocialTileSelected: Op
            }),
            "aria-pressed": Op,
            tabIndex: Op ? 0 : -1,
            onKeyDown: pp => {
              ((pp, op) => {
                const gp = "ArrowRight" === pp.key || "ArrowDown" === pp.key ? 1 : "ArrowLeft" === pp.key || "ArrowUp" === pp.key ? -1 : 0;
                var Zp;
                0 !== gp && (pp.preventDefault(), null === (Zp = lp.current[(op + gp + Ip.length) % Ip.length]) || void 0 === Zp || Zp.focus())
              })(pp, Zp)
            },
            onClick: () => {
              gp(pp)
            },
            children: [(0, ap.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, ap.jsx)(Dp.e, {
                name: Bp[pp]
              })
            }), (0, ap.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, ap.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Tp(`worldSocial:${pp}`)
              }), (0, ap.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Tp(`worldSocial:${pp}Description`)
              })]
            })]
          }, pp)
        }))
      })
    }
  },
  41594: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp
    });
    var Zp = gp(1521),
      Tp = gp(5219),
      zp = gp(6499),
      Op = gp(1620);

    function Dp(pp) {
      let {
        Ll: op,
        children: gp,
        ...Dp
      } = pp;
      const {
        t: ap
      } = (0, Zp.D)();
      return (0, Op.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          op.onChange(!op.on)
        },
        children: (0, Op.jsx)(Tp.i, {
          ...Dp,
          opensProfileCard: !1,
          children: (0, Op.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: pp => {
              pp.stopPropagation()
            },
            children: [gp, (0, Op.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Op.jsx)(zp.d, {
                checked: op.on,
                disabled: !1,
                ariaLabel: ap("worldSocial:letJoin", {
                  playerName: Dp.playerSocialPreview.name
                }),
                onChange: pp => {
                  op.onChange(pp.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  41575: (pp, op, gp) => {
    gp.d(op, {
      c: () => ip
    });
    var Zp = gp(64),
      Tp = gp(1521),
      zp = gp(2167),
      Op = gp(106),
      Dp = gp(18),
      ap = gp(1981),
      Bp = gp(5257),
      Ip = gp(6429),
      lp = gp(37975),
      bp = gp(1954),
      jp = gp(1875),
      qp = gp(1607),
      Cp = gp(1620);

    function ip(pp) {
      let {
        worldCode: op,
        message: gp,
        discordInvite: ip
      } = pp;
      const {
        t: Up
      } = (0, Tp.D)(), {
        isTouchScreen: rp
      } = (0, Dp.m)(["isTouchScreen"]), dp = Op.featureFlags.canUseInviteLinks, Vp = (0, lp.l)(dp && null === gp), [vp, Sp] = (0, Bp.g)(), Rp = (0, Zp.useRef)(null);
      if (null !== gp) return (0, Cp.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Cp.jsx)(jp.e, {
          name: "lock"
        }), (0, Cp.jsx)("span", {
          children: gp
        })]
      });
      const Fp = dp ? Vp : op,
        Ap = rp && dp && (0, Bp.b)();
      return (0, Cp.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!dp && (0, Cp.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Up("worldSocial:worldCode")
        }), (0, Cp.jsx)(qp.b, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Rp,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== Fp && void 0 !== Fp ? Fp : "",
          "aria-label": Up(dp ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: pp => {
            pp.currentTarget.select()
          }
        }), (0, Cp.jsxs)(bp.d, {
          className: "WorldSocialCopy",
          disabled: null === Fp,
          onClick: () => {
            null !== Fp && (0, Bp.f)(Fp, {
              useShareSheet: Ap,
              onOutcome: pp => {
                if ((0, ap.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== pp || dp ? pp : "code"
                  }), "copied" === pp) Sp();
                else if ("failed" === pp) {
                  var op;
                  null === (op = Rp.current) || void 0 === op || op.focus(), zp.i.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, Cp.jsx)(jp.e, {
            name: vp ? "check" : Ap ? "up-from-bracket" : "copy"
          }), " ", Up(vp ? "general:copied" : Ap ? "worldSocial:share" : "general:copy")]
        }), ip && (0, Cp.jsxs)(bp.d, {
          className: "WorldSocialCopy",
          onClick: Ip.openDiscordInvite,
          children: [(0, Cp.jsx)(jp.e, {
            name: "user-plus"
          }), " ", Up("general:invite")]
        })]
      })
    }
  },
  41588: (pp, op, gp) => {
    gp.d(op, {
      d: () => jp,
      h: () => bp,
      k: () => lp
    });
    var Zp = gp(756),
      Tp = gp(1521),
      zp = gp(2153),
      Op = gp(5219),
      Dp = gp(4782),
      ap = gp(1954),
      Bp = gp(41594),
      Ip = gp(1620);

    function lp(pp, op) {
      var gp;
      return {
        isError: !1,
        name: pp,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== op && void 0 !== op ? op : {},
        nameColour: null !== (gp = null === op || void 0 === op ? void 0 : op.nameColour) && void 0 !== gp ? gp : Zp.c,
        location: {
          status: "offline"
        }
      }
    }

    function bp(pp) {
      let {
        player: op,
        isFriend: gp = !1,
        status: Zp,
        showLocation: ap = void 0 === Zp,
        Ll: lp,
        onSendFriendRequest: bp,
        actions: jp,
        zIndex: qp
      } = pp;
      const {
        t: Cp
      } = (0, Tp.D)();
      let ip = Zp;
      null !== lp && void 0 !== lp && lp.on && (ip = (0, Ip.jsxs)(Ip.Fragment, {
        children: [null !== Zp && void 0 !== Zp ? Zp : (0, Ip.jsx)(Dp.e, {
          socialPreview: op
        }), (0, Ip.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Cp("worldSocial:canJoin")]
        })]
      }));
      const Up = {
        playerSocialPreview: op,
        isFriend: gp,
        hideFriendBadge: !0,
        onFriendRemoved: gp ? pp => {
          zp.e.removeFriendFromState(pp)
        } : void 0,
        status: ip,
        showLocation: ap,
        onSendFriendRequest: bp,
        zIndex: qp
      };
      return lp ? (0, Ip.jsx)(Bp.e, {
        ...Up,
        Ll: lp,
        children: jp
      }) : (0, Ip.jsx)(Op.i, {
        ...Up,
        opensProfileCard: !1,
        children: jp || void 0
      })
    }

    function jp(pp) {
      let {
        row: op,
        Ll: gp,
        canInvite: Zp,
        invited: zp,
        onInvite: Op,
        zIndex: Dp
      } = pp;
      const {
        t: Bp
      } = (0, Tp.D)(), lp = "online" === op.place ? ap.d : ap.f;
      return (0, Ip.jsx)(bp, {
        player: op.friend,
        isFriend: !0,
        status: "here" === op.place ? Bp("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Ll: gp,
        zIndex: Dp,
        actions: Zp && (0, Ip.jsx)(lp, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: zp,
          onClick: Op,
          ariaLabel: `${Bp("worldSocial:invite")} ${op.friend.name}`,
          children: Bp(zp ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  41567: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      h: () => Op,
      k: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(3033),
      zp = gp(2167);

    function Op(pp) {
      const op = {
        lobbyName: pp,
        answer: null,
        response: Tp.e.getSocialSettings(pp)
      };
      return op.response.then((pp => {
        op.answer = pp
      })), op
    }
    const Dp = new Map;

    function ap(pp) {
      Dp.set(pp.lobbyName, pp)
    }

    function Bp(pp) {
      const [op] = (0, Zp.useState)((() => function(pp) {
        var op;
        const gp = null !== (op = Dp.get(pp)) && void 0 !== op ? op : null;
        return null !== gp && void 0 !== gp && gp.answer && "error" in gp.answer ? null : gp
      }(pp))), [gp, Op] = (0, Zp.useState)((() => null !== op && void 0 !== op && op.answer && "settings" in op.answer ? op.answer.settings : null)), [ap, Bp] = (0, Zp.useState)(!0), [Ip, lp] = (0, Zp.useState)(null !== gp), bp = (0, Zp.useRef)(gp);
      bp.current = gp;
      const jp = (0, Zp.useRef)(0),
        qp = (0, Zp.useRef)(0),
        Cp = (0, Zp.useRef)(!1),
        ip = (0, Zp.useRef)(!0),
        Up = (0, Zp.useCallback)((async op => {
          const gp = ++jp.current,
            Zp = await (null !== op && void 0 !== op ? op : Tp.e.getSocialSettings(pp));
          ip.current && gp === jp.current && (lp(!0), Bp(!1), "error" in Zp || Op(Zp.settings))
        }), [pp]),
        rp = (0, Zp.useCallback)((() => {
          Bp(!0), Up()
        }), [Up]),
        dp = (0, Zp.useCallback)((() => {
          qp.current > 0 ? Cp.current = !0 : Up()
        }), [Up]);
      (0, Zp.useEffect)((() => (ip.current = !0, Dp.delete(pp), Bp(!0), Up(null === op || void 0 === op ? void 0 : op.response), () => {
        ip.current = !1
      })), [Up, pp, op]);
      const Vp = pp => {
        jp.current++, Bp(!1), bp.current = pp, Op(pp)
      };
      return {
        settings: gp,
        loading: ap,
        answered: Ip,
        retry: rp,
        refresh: dp,
        change: async function(op, gp) {
          let {
            quiet: Zp = !1,
            onAnswer: Op
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Dp = bp.current;
          if (null === Dp) return !1;
          Vp(gp(Dp)), qp.current > 0 && (Cp.current = !0), qp.current++;
          const ap = await Tp.e.setSocialSettings(pp, op);
          qp.current--;
          const Bp = !("error" in ap);
          if (!ip.current) return Bp;
          if (null === Op || void 0 === Op || Op(ap), Zp);
          else if ("error" in ap) zp.i.showMessage({
            translationKey: ap.error
          });
          else
            for (const pp of ap.notFound) zp.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: pp
              }
            });
          if (qp.current > 0) return Bp;
          const Ip = Cp.current;
          return Cp.current = !1, !Ip && "settings" in ap ? Vp(ap.settings) : (Ip || Vp(Dp), Up()), Bp
        }
      }
    }
  },
  41572: (pp, op, gp) => {
    function Zp(pp, op) {
      const gp = op.toLowerCase();
      for (const Zp of pp)
        if (Zp.toLowerCase() === gp) return !0;
      return !1
    }

    function Tp(pp, op, gp) {
      const Tp = [],
        zp = [],
        Op = [];
      for (const Dp of pp) !Dp.isError && Dp.name && ("inGame" === Dp.location.status && Dp.location.inLobbyName === op || Zp(gp, Dp.name) ? zp.push({
        friend: Dp,
        place: "here"
      }) : "offline" === Dp.location.status ? Op.push({
        friend: Dp,
        place: "offline"
      }) : Tp.push({
        friend: Dp,
        place: "online"
      }));
      return [...Tp, ...zp, ...Op]
    }

    function zp(pp, op, gp) {
      const Tp = [],
        zp = pp.flatMap((pp => "here" === pp.place ? [pp.friend.name] : []));
      for (const Op of [...zp, ...op]) Zp(Tp, Op) || Zp(gp, Op) || Tp.push(Op);
      return Tp
    }

    function Op(pp, op) {
      return null === pp || void 0 === pp || !pp.canManage || Zp(pp.whitelist, op) ? "none" : "whitelist" === pp.visibility ? "required" : "quiet"
    }

    function Dp(pp) {
      if (null === pp) return !0;
      const {
        visibility: op
      } = pp;
      return "public" === op || "unlisted" === op || "whitelist" === op && pp.canManage
    }

    function ap(pp, op, gp) {
      if (gp) {
        const gp = op.filter((op => !Zp(pp.whitelist, op)));
        return {
          ...pp,
          whitelist: [...pp.whitelist, ...gp]
        }
      }
      return {
        ...pp,
        whitelist: pp.whitelist.filter((pp => !Zp(op, pp)))
      }
    }

    function Bp(pp, op) {
      const gp = [];
      for (let Zp = 0; Zp < pp.length; Zp += op) gp.push(pp.slice(Zp, Zp + op));
      return gp
    }
    gp.d(op, {
      d: () => Dp,
      e: () => zp,
      i: () => Tp,
      m: () => Zp,
      p: () => Bp,
      r: () => Op,
      u: () => ap
    })
  },
  41785: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = gp(64),
      Tp = gp(4239);

    function zp() {
      const pp = (0, Tp.h)("lobbyLeaderboardInfo");
      return (0, Zp.useMemo)((() => function(pp) {
        if (null === pp) return null;
        const op = Object.entries(pp),
          gp = op.filter((pp => {
            let [, op] = pp;
            return void 0 !== op
          }));
        if (gp.length === op.length) return pp;
        const Zp = Object.fromEntries(gp),
          Tp = Object.keys(pp).filter((pp => !Object.hasOwn(Zp, pp)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Tp.join(", ")}`), Zp
      }(pp)), [pp])
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);