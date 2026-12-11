export const id = 297;
export const ids = [297];
export const modules = {
  40522: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Tx,
      h: () => fx
    });
    var Kx = Hx(1811),
      rx = Hx(2460),
      vx = Hx(2437);
    const Bx = 1e4;
    let ox = 0;

    function fx(xx) {
      const Ex = ++ox;
      return new Promise((Hx => {
        const ox = Ex => {
            fx(), clearTimeout(cx), !1 === (null === Ex || void 0 === Ex ? void 0 : Ex.ok) && (0, Kx.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: xx.type
            }), Hx(Ex)
          },
          fx = rx.d.subscribe("lobbyManage", (xx => {
            const Hx = function(xx, Ex) {
              var Hx;
              return null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.results.find((xx => xx.requestId === Ex))) && void 0 !== Hx ? Hx : null
            }(xx, Ex);
            null !== Hx && ox(Hx)
          })),
          cx = setTimeout((() => {
            ox(null)
          }), Bx);
        vx.gameBridge.send("lobbyManage", {
          ...xx,
          requestId: Ex
        })
      }))
    }
    const cx = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Tx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fx;
        this.onChange = xx, this.sendAction = Ex, this.pending = new Map, this.statuses = new Map
      }
      send(xx, Ex, Hx) {
        var Kx;
        return this.statuses.delete(Ex), this.pending.set(Ex, (null !== (Kx = this.pending.get(Ex)) && void 0 !== Kx ? Kx : 0) + 1), this.sendAction(xx).then((xx => {
          var Kx;
          const rx = null !== xx && void 0 !== xx ? xx : {
              requestId: -1,
              ok: !1,
              message: cx
            },
            vx = (null !== (Kx = this.pending.get(Ex)) && void 0 !== Kx ? Kx : 1) - 1;
          vx > 0 ? this.pending.set(Ex, vx) : this.pending.delete(Ex);
          const Bx = !rx.ok || rx.message.length > 0 ? rx.message : null === Hx ? null : [Hx];
          return null !== Bx && this.statuses.set(Ex, {
            ok: rx.ok,
            text: Bx,
            until: Date.now() + 4e3
          }), this.onChange(), rx
        }))
      }
      show(xx, Ex) {
        this.statuses.set(xx, {
          ...Ex,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(xx) {
        for (const [Ex, Hx] of this.statuses) Hx.until <= xx && this.statuses.delete(Ex)
      }
      nextDeadline() {
        let xx = null;
        for (const Hx of this.statuses.values()) {
          var Ex;
          xx = Math.min(null !== (Ex = xx) && void 0 !== Ex ? Ex : 1 / 0, Hx.until)
        }
        return xx
      }
      statusOf(xx, Ex) {
        const Hx = this.statuses.get(xx);
        return !Hx || Hx.until <= Ex ? null : {
          ok: Hx.ok,
          text: Hx.text
        }
      }
      isPending(xx) {
        return this.pending.has(xx)
      }
    }
  },
  40530: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox,
      i: () => px,
      j: () => Tx,
      m: () => cx,
      n: () => Bx,
      q: () => Kx,
      u: () => vx
    });
    const Kx = 2;

    function rx(xx, Ex, Hx) {
      const Kx = xx.filter((xx => xx.name !== Ex)),
        rx = Kx.filter((xx => "none" === xx.role)).sort(((xx, Ex) => Ex.at - xx.at)),
        vx = Kx.filter((xx => "none" !== xx.role)).sort(((xx, Ex) => Hx.indexOf(xx.role) - Hx.indexOf(Ex.role) || Ex.at - xx.at));
      return [...xx.some((xx => xx.name === Ex)) && null !== Ex ? [Ex] : [], ...[...rx, ...vx].map((xx => xx.name))]
    }

    function vx(xx, Ex) {
      const Hx = xx.banned.map((xx => xx.name)),
        Kx = new Set(Hx);
      return {
        here: rx(xx.here, Ex, xx.roles.map((xx => xx.role))),
        away: xx.away.filter((xx => !Kx.has(xx.name))).map((xx => xx.name)),
        banned: Hx
      }
    }

    function Bx(xx, Ex, Hx) {
      const Kx = new Set([...xx.here, ...xx.away, ...xx.banned]),
        rx = vx(Ex, Hx),
        Bx = Ex => {
          const Hx = rx[Ex].filter((xx => !Kx.has(xx)));
          for (const xx of Hx) Kx.add(xx);
          return [...xx[Ex], ...Hx]
        };
      return {
        here: Bx("here"),
        away: Bx("away"),
        banned: Bx("banned")
      }
    }

    function ox(xx, Ex) {
      const Hx = xx.here.find((xx => xx.name === Ex));
      if (Hx) return {
        section: "here",
        player: Hx
      };
      const Kx = xx.banned.find((xx => xx.name === Ex));
      if (Kx) return {
        section: "banned",
        bannedAt: Kx.at
      };
      const rx = xx.away.find((xx => xx.name === Ex));
      return rx ? {
        section: "away",
        player: rx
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

    function cx(xx) {
      const Ex = xx.can.roles.filter((Ex => "none" !== Ex || "none" !== xx.role));
      return Ex.some((Ex => Ex !== xx.role)) ? Ex : []
    }

    function Tx(xx, Ex) {
      if ("banned" === xx.section) return {
        ...fx,
        unban: !0
      };
      if ("gone" === xx.section) return fx;
      const {
        player: Hx
      } = xx, Kx = "here" === xx.section, rx = cx(Hx), vx = Kx && Ex && null !== Hx.gamemode && Hx.can.gamemode;
      return {
        gamemode: vx,
        roles: rx,
        fixedRole: 0 !== rx.length || "none" === Hx.role && !vx ? null : Hx.role,
        kick: Kx && Hx.can.kick,
        ban: Hx.can.ban,
        unban: !1
      }
    }

    function px(xx, Ex) {
      return xx.here.filter((xx => xx.name !== Ex && "none" === xx.role && xx.can.kick)).length
    }
  },
  40794: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => px
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(2105),
      ox = Hx(1772),
      fx = Hx(1781),
      cx = Hx(1700),
      Tx = Hx(1482);

    function px(xx) {
      let {
        label: Ex,
        icon: Hx,
        placeholder: rx,
        onSubmit: px
      } = xx;
      const hx = (0, Kx.useRef)(null),
        [Px, Zx] = (0, Kx.useState)(""),
        [jx, Yx] = (0, Kx.useState)("Enter"),
        [Sx, dx] = (0, Kx.useState)(null);
      (0, Kx.useEffect)((() => {
        if ("Success" !== jx && "Error" !== jx) return;
        const xx = setTimeout((() => {
          "Success" === jx && hx.current && (hx.current.value = "", Zx("")), Yx("Enter")
        }), "Success" === jx ? 1e3 : 4e3);
        return () => {
          clearTimeout(xx)
        }
      }), [jx]);
      const Gx = () => {
        const xx = Px.trim();
        "" !== xx && "Enter" === jx && (Yx("Loading"), px(xx).then((xx => {
          hx.current && ("error" in xx ? null === xx.error ? Yx("Enter") : (dx(xx.error), Yx("Error")) : Yx("Success"))
        })))
      };
      return (0, Tx.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: xx => {
          xx.target === hx.current && "Escape" !== xx.key && xx.stopPropagation()
        },
        children: [(0, Tx.jsxs)("div", {
          className: vx()("AddFriendBodyOverlay", `AddFriendBodyOverlay${jx}`),
          children: ["Loading" === jx && (0, Tx.jsx)(fx.d, {}), "Success" === jx && (0, Tx.jsx)(cx.c, {
            name: "check"
          }), "Error" === jx && Sx]
        }), (0, Tx.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Tx.jsx)(Bx.b, {
            className: "PlayerSearchInput",
            domRef: hx,
            maxLength: 32,
            placeholderText: rx,
            ariaLabel: rx,
            stopPropagation: !1,
            onValueChange: xx => {
              Zx(xx)
            },
            onEnter: Gx
          }), (0, Tx.jsxs)(ox.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== jx || "" === Px.trim(),
            onClick: Gx,
            children: [(0, Tx.jsx)(cx.c, {
              name: Hx
            }), " ", Ex]
          })]
        })]
      })
    }
  },
  40783: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => px
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1391),
      ox = Hx(1700),
      fx = Hx(1482);
    const cx = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Tx = ["unlisted", "public", "whitelist", "private"];

    function px(xx) {
      let {
        visibility: Ex,
        onPick: Hx
      } = xx;
      const {
        t: rx
      } = (0, Bx.J)(), px = (0, Kx.useRef)([]);
      return (0, fx.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": rx("worldSocial:whoCanJoin"),
        children: Tx.map(((xx, Kx) => {
          const Bx = xx === Ex;
          return (0, fx.jsxs)("button", {
            ref: xx => {
              px.current[Kx] = xx
            },
            type: "button",
            className: vx()("WorldSocialTile", {
              WorldSocialTileSelected: Bx
            }),
            "aria-pressed": Bx,
            tabIndex: Bx ? 0 : -1,
            onKeyDown: xx => {
              ((xx, Ex) => {
                const Hx = "ArrowRight" === xx.key || "ArrowDown" === xx.key ? 1 : "ArrowLeft" === xx.key || "ArrowUp" === xx.key ? -1 : 0;
                var Kx;
                0 !== Hx && (xx.preventDefault(), null === (Kx = px.current[(Ex + Hx + Tx.length) % Tx.length]) || void 0 === Kx || Kx.focus())
              })(xx, Kx)
            },
            onClick: () => {
              Hx(xx)
            },
            children: [(0, fx.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, fx.jsx)(ox.c, {
                name: cx[xx]
              })
            }), (0, fx.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, fx.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: rx(`worldSocial:${xx}`)
              }), (0, fx.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: rx(`worldSocial:${xx}Description`)
              })]
            })]
          }, xx)
        }))
      })
    }
  },
  40791: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox
    });
    var Kx = Hx(1391),
      rx = Hx(4944),
      vx = Hx(6256),
      Bx = Hx(1482);

    function ox(xx) {
      let {
        zp: Ex,
        children: Hx,
        ...ox
      } = xx;
      const {
        t: fx
      } = (0, Kx.J)();
      return (0, Bx.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Ex.onChange(!Ex.on)
        },
        children: (0, Bx.jsx)(rx.e, {
          ...ox,
          opensProfileCard: !1,
          children: (0, Bx.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: xx => {
              xx.stopPropagation()
            },
            children: [Hx, (0, Bx.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Bx.jsx)(vx.d, {
                checked: Ex.on,
                disabled: !1,
                ariaLabel: fx("worldSocial:letJoin", {
                  playerName: ox.playerSocialPreview.name
                }),
                onChange: xx => {
                  Ex.onChange(xx.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  40776: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Yx
    });
    var Kx = Hx(76),
      rx = Hx(1391),
      vx = Hx(2011),
      Bx = Hx(113),
      ox = Hx(25),
      fx = Hx(1811),
      cx = Hx(4991),
      Tx = Hx(6179),
      px = Hx(37344),
      hx = Hx(1772),
      Px = Hx(1700),
      Zx = Hx(1475),
      jx = Hx(1482);

    function Yx(xx) {
      let {
        worldCode: Ex,
        message: Hx,
        discordInvite: Yx
      } = xx;
      const {
        t: Sx
      } = (0, rx.J)(), {
        isTouchScreen: dx
      } = (0, ox.j)(["isTouchScreen"]), Gx = Bx.featureFlags.canUseInviteLinks, ux = (0, px.j)(Gx && null === Hx), [ax, Rx] = (0, cx.h)(), tx = (0, Kx.useRef)(null);
      if (null !== Hx) return (0, jx.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, jx.jsx)(Px.c, {
          name: "lock"
        }), (0, jx.jsx)("span", {
          children: Hx
        })]
      });
      const Ax = Gx ? ux : Ex,
        bx = dx && Gx && (0, cx.b)();
      return (0, jx.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!Gx && (0, jx.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Sx("worldSocial:worldCode")
        }), (0, jx.jsx)(Zx.b, {
          as: "input",
          level: 2,
          surface: "input",
          ref: tx,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== Ax && void 0 !== Ax ? Ax : "",
          "aria-label": Sx(Gx ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: xx => {
            xx.currentTarget.select()
          }
        }), (0, jx.jsxs)(hx.f, {
          className: "WorldSocialCopy",
          disabled: null === Ax,
          onClick: () => {
            null !== Ax && (0, cx.f)(Ax, {
              useShareSheet: bx,
              onOutcome: xx => {
                if ((0, fx.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== xx || Gx ? xx : "code"
                  }), "copied" === xx) Rx();
                else if ("failed" === xx) {
                  var Ex;
                  null === (Ex = tx.current) || void 0 === Ex || Ex.focus(), vx.l.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, jx.jsx)(Px.c, {
            name: ax ? "check" : bx ? "up-from-bracket" : "copy"
          }), " ", Sx(ax ? "general:copied" : bx ? "worldSocial:share" : "general:copy")]
        }), Yx && (0, jx.jsxs)(hx.f, {
          className: "WorldSocialCopy",
          onClick: Tx.openDiscordInvite,
          children: [(0, jx.jsx)(Px.c, {
            name: "user-plus"
          }), " ", Sx("general:invite")]
        })]
      })
    }
  },
  40788: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Px,
      g: () => hx,
      k: () => px
    });
    var Kx = Hx(720),
      rx = Hx(1391),
      vx = Hx(2003),
      Bx = Hx(4944),
      ox = Hx(4559),
      fx = Hx(1772),
      cx = Hx(40791),
      Tx = Hx(1482);

    function px(xx, Ex) {
      var Hx;
      return {
        isError: !1,
        name: xx,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Ex && void 0 !== Ex ? Ex : {},
        nameColour: null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.nameColour) && void 0 !== Hx ? Hx : Kx.b,
        location: {
          status: "offline"
        }
      }
    }

    function hx(xx) {
      let {
        player: Ex,
        isFriend: Hx = !1,
        status: Kx,
        showLocation: fx = void 0 === Kx,
        zp: px,
        onSendFriendRequest: hx,
        actions: Px,
        zIndex: Zx
      } = xx;
      const {
        t: jx
      } = (0, rx.J)();
      let Yx = Kx;
      null !== px && void 0 !== px && px.on && (Yx = (0, Tx.jsxs)(Tx.Fragment, {
        children: [null !== Kx && void 0 !== Kx ? Kx : (0, Tx.jsx)(ox.b, {
          socialPreview: Ex
        }), (0, Tx.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", jx("worldSocial:canJoin")]
        })]
      }));
      const Sx = {
        playerSocialPreview: Ex,
        isFriend: Hx,
        hideFriendBadge: !0,
        onFriendRemoved: Hx ? xx => {
          vx.c.removeFriendFromState(xx)
        } : void 0,
        status: Yx,
        showLocation: fx,
        onSendFriendRequest: hx,
        zIndex: Zx
      };
      return px ? (0, Tx.jsx)(cx.d, {
        ...Sx,
        zp: px,
        children: Px
      }) : (0, Tx.jsx)(Bx.e, {
        ...Sx,
        opensProfileCard: !1,
        children: Px || void 0
      })
    }

    function Px(xx) {
      let {
        row: Ex,
        zp: Hx,
        canInvite: Kx,
        invited: vx,
        onInvite: Bx,
        zIndex: ox
      } = xx;
      const {
        t: cx
      } = (0, rx.J)(), px = "online" === Ex.place ? fx.f : fx.i;
      return (0, Tx.jsx)(hx, {
        player: Ex.friend,
        isFriend: !0,
        status: "here" === Ex.place ? cx("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        zp: Hx,
        zIndex: ox,
        actions: Kx && (0, Tx.jsx)(px, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: vx,
          onClick: Bx,
          ariaLabel: `${cx("worldSocial:invite")} ${Ex.friend.name}`,
          children: cx(vx ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  40761: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      d: () => Bx,
      e: () => cx
    });
    var Kx = Hx(76),
      rx = Hx(2837),
      vx = Hx(2011);

    function Bx(xx) {
      const Ex = {
        lobbyName: xx,
        answer: null,
        response: rx.c.getSocialSettings(xx)
      };
      return Ex.response.then((xx => {
        Ex.answer = xx
      })), Ex
    }
    const ox = new Map;

    function fx(xx) {
      ox.set(xx.lobbyName, xx)
    }

    function cx(xx) {
      const [Ex] = (0, Kx.useState)((() => function(xx) {
        var Ex;
        const Hx = null !== (Ex = ox.get(xx)) && void 0 !== Ex ? Ex : null;
        return null !== Hx && void 0 !== Hx && Hx.answer && "error" in Hx.answer ? null : Hx
      }(xx))), [Hx, Bx] = (0, Kx.useState)((() => null !== Ex && void 0 !== Ex && Ex.answer && "settings" in Ex.answer ? Ex.answer.settings : null)), [fx, cx] = (0, Kx.useState)(!0), [Tx, px] = (0, Kx.useState)(null !== Hx), hx = (0, Kx.useRef)(Hx);
      hx.current = Hx;
      const Px = (0, Kx.useRef)(0),
        Zx = (0, Kx.useRef)(0),
        jx = (0, Kx.useRef)(!1),
        Yx = (0, Kx.useRef)(!0),
        Sx = (0, Kx.useCallback)((async Ex => {
          const Hx = ++Px.current,
            Kx = await (null !== Ex && void 0 !== Ex ? Ex : rx.c.getSocialSettings(xx));
          Yx.current && Hx === Px.current && (px(!0), cx(!1), "error" in Kx || Bx(Kx.settings))
        }), [xx]),
        dx = (0, Kx.useCallback)((() => {
          cx(!0), Sx()
        }), [Sx]),
        Gx = (0, Kx.useCallback)((() => {
          Zx.current > 0 ? jx.current = !0 : Sx()
        }), [Sx]);
      (0, Kx.useEffect)((() => (Yx.current = !0, ox.delete(xx), cx(!0), Sx(null === Ex || void 0 === Ex ? void 0 : Ex.response), () => {
        Yx.current = !1
      })), [Sx, xx, Ex]);
      const ux = xx => {
        Px.current++, cx(!1), hx.current = xx, Bx(xx)
      };
      return {
        settings: Hx,
        loading: fx,
        answered: Tx,
        retry: dx,
        refresh: Gx,
        change: async function(Ex, Hx) {
          let {
            quiet: Kx = !1,
            onAnswer: Bx
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const ox = hx.current;
          if (null === ox) return !1;
          ux(Hx(ox)), Zx.current > 0 && (jx.current = !0), Zx.current++;
          const fx = await rx.c.setSocialSettings(xx, Ex);
          Zx.current--;
          const cx = !("error" in fx);
          if (!Yx.current) return cx;
          if (null === Bx || void 0 === Bx || Bx(fx), Kx);
          else if ("error" in fx) vx.l.showMessage({
            translationKey: fx.error
          });
          else
            for (const xx of fx.notFound) vx.l.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: xx
              }
            });
          if (Zx.current > 0) return cx;
          const Tx = jx.current;
          return jx.current = !1, !Tx && "settings" in fx ? ux(fx.settings) : (Tx || ux(ox), Sx()), cx
        }
      }
    }
  },
  40770: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      const Hx = Ex.toLowerCase();
      for (const Kx of xx)
        if (Kx.toLowerCase() === Hx) return !0;
      return !1
    }

    function rx(xx, Ex, Hx) {
      const rx = [],
        vx = [],
        Bx = [];
      for (const ox of xx) !ox.isError && ox.name && ("inGame" === ox.location.status && ox.location.inLobbyName === Ex || Kx(Hx, ox.name) ? vx.push({
        friend: ox,
        place: "here"
      }) : "offline" === ox.location.status ? Bx.push({
        friend: ox,
        place: "offline"
      }) : rx.push({
        friend: ox,
        place: "online"
      }));
      return [...rx, ...vx, ...Bx]
    }

    function vx(xx, Ex, Hx) {
      const rx = [],
        vx = xx.flatMap((xx => "here" === xx.place ? [xx.friend.name] : []));
      for (const Bx of [...vx, ...Ex]) Kx(rx, Bx) || Kx(Hx, Bx) || rx.push(Bx);
      return rx
    }

    function Bx(xx, Ex) {
      return null === xx || void 0 === xx || !xx.canManage || Kx(xx.whitelist, Ex) ? "none" : "whitelist" === xx.visibility ? "required" : "quiet"
    }

    function ox(xx) {
      if (null === xx) return !0;
      const {
        visibility: Ex
      } = xx;
      return "public" === Ex || "unlisted" === Ex || "whitelist" === Ex && xx.canManage
    }

    function fx(xx, Ex, Hx) {
      if (Hx) {
        const Hx = Ex.filter((Ex => !Kx(xx.whitelist, Ex)));
        return {
          ...xx,
          whitelist: [...xx.whitelist, ...Hx]
        }
      }
      return {
        ...xx,
        whitelist: xx.whitelist.filter((xx => !Kx(Ex, xx)))
      }
    }

    function cx(xx, Ex) {
      const Hx = [];
      for (let Kx = 0; Kx < xx.length; Kx += Ex) Hx.push(xx.slice(Kx, Kx + Ex));
      return Hx
    }
    Hx.d(Ex, {
      b: () => ox,
      d: () => vx,
      f: () => rx,
      j: () => Kx,
      m: () => cx,
      n: () => Bx,
      q: () => fx
    })
  },
  40989: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    var Kx = Hx(76),
      rx = Hx(4028);

    function vx() {
      const xx = (0, rx.l)("lobbyLeaderboardInfo");
      return (0, Kx.useMemo)((() => function(xx) {
        if (null === xx) return null;
        const Ex = Object.entries(xx),
          Hx = Ex.filter((xx => {
            let [, Ex] = xx;
            return void 0 !== Ex
          }));
        if (Hx.length === Ex.length) return xx;
        const Kx = Object.fromEntries(Hx),
          rx = Object.keys(xx).filter((xx => !Object.hasOwn(Kx, xx)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${rx.join(", ")}`), Kx
      }(xx)), [xx])
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);