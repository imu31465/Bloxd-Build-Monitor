export const id = 291;
export const ids = [291];
export const modules = {
  40329: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Xr,
      c: () => Rr
    });
    var mr = or(1776),
      xr = or(2347),
      Vr = or(2321);
    const Zr = 1e4;
    let dr = 0;

    function Rr(rr) {
      const Wr = ++dr;
      return new Promise((or => {
        const dr = Wr => {
            Rr(), clearTimeout(gr), !1 === (null === Wr || void 0 === Wr ? void 0 : Wr.ok) && (0, mr.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: rr.type
            }), or(Wr)
          },
          Rr = xr.c.subscribe("lobbyManage", (rr => {
            const or = function(rr, Wr) {
              var or;
              return null !== (or = null === rr || void 0 === rr ? void 0 : rr.results.find((rr => rr.requestId === Wr))) && void 0 !== or ? or : null
            }(rr, Wr);
            null !== or && dr(or)
          })),
          gr = setTimeout((() => {
            dr(null)
          }), Zr);
        Vr.gameBridge.send("lobbyManage", {
          ...rr,
          requestId: Wr
        })
      }))
    }
    const gr = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Xr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rr;
        this.onChange = rr, this.sendAction = Wr, this.pending = new Map, this.statuses = new Map
      }
      send(rr, Wr, or) {
        var mr;
        return this.statuses.delete(Wr), this.pending.set(Wr, (null !== (mr = this.pending.get(Wr)) && void 0 !== mr ? mr : 0) + 1), this.sendAction(rr).then((rr => {
          var mr;
          const xr = null !== rr && void 0 !== rr ? rr : {
              requestId: -1,
              ok: !1,
              message: gr
            },
            Vr = (null !== (mr = this.pending.get(Wr)) && void 0 !== mr ? mr : 1) - 1;
          Vr > 0 ? this.pending.set(Wr, Vr) : this.pending.delete(Wr);
          const Zr = !xr.ok || xr.message.length > 0 ? xr.message : null === or ? null : [or];
          return null !== Zr && this.statuses.set(Wr, {
            ok: xr.ok,
            text: Zr,
            until: Date.now() + 4e3
          }), this.onChange(), xr
        }))
      }
      show(rr, Wr) {
        this.statuses.set(rr, {
          ...Wr,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(rr) {
        for (const [Wr, or] of this.statuses) or.until <= rr && this.statuses.delete(Wr)
      }
      nextDeadline() {
        let rr = null;
        for (const or of this.statuses.values()) {
          var Wr;
          rr = Math.min(null !== (Wr = rr) && void 0 !== Wr ? Wr : 1 / 0, or.until)
        }
        return rr
      }
      statusOf(rr, Wr) {
        const or = this.statuses.get(rr);
        return !or || or.until <= Wr ? null : {
          ok: or.ok,
          text: or.text
        }
      }
      isPending(rr) {
        return this.pending.has(rr)
      }
    }
  },
  40336: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr,
      h: () => nr,
      j: () => Xr,
      m: () => gr,
      n: () => Zr,
      q: () => mr,
      u: () => Vr
    });
    const mr = 2;

    function xr(rr, Wr, or) {
      const mr = rr.filter((rr => rr.name !== Wr)),
        xr = mr.filter((rr => "none" === rr.role)).sort(((rr, Wr) => Wr.at - rr.at)),
        Vr = mr.filter((rr => "none" !== rr.role)).sort(((rr, Wr) => or.indexOf(rr.role) - or.indexOf(Wr.role) || Wr.at - rr.at));
      return [...rr.some((rr => rr.name === Wr)) && null !== Wr ? [Wr] : [], ...[...xr, ...Vr].map((rr => rr.name))]
    }

    function Vr(rr, Wr) {
      const or = rr.banned.map((rr => rr.name)),
        mr = new Set(or);
      return {
        here: xr(rr.here, Wr, rr.roles.map((rr => rr.role))),
        away: rr.away.filter((rr => !mr.has(rr.name))).map((rr => rr.name)),
        banned: or
      }
    }

    function Zr(rr, Wr, or) {
      const mr = new Set([...rr.here, ...rr.away, ...rr.banned]),
        xr = Vr(Wr, or),
        Zr = Wr => {
          const or = xr[Wr].filter((rr => !mr.has(rr)));
          for (const rr of or) mr.add(rr);
          return [...rr[Wr], ...or]
        };
      return {
        here: Zr("here"),
        away: Zr("away"),
        banned: Zr("banned")
      }
    }

    function dr(rr, Wr) {
      const or = rr.here.find((rr => rr.name === Wr));
      if (or) return {
        section: "here",
        player: or
      };
      const mr = rr.banned.find((rr => rr.name === Wr));
      if (mr) return {
        section: "banned",
        bannedAt: mr.at
      };
      const xr = rr.away.find((rr => rr.name === Wr));
      return xr ? {
        section: "away",
        player: xr
      } : {
        section: "gone"
      }
    }
    const Rr = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function gr(rr) {
      const Wr = rr.can.roles.filter((Wr => "none" !== Wr || "none" !== rr.role));
      return Wr.some((Wr => Wr !== rr.role)) ? Wr : []
    }

    function Xr(rr, Wr) {
      if ("banned" === rr.section) return {
        ...Rr,
        unban: !0
      };
      if ("gone" === rr.section) return Rr;
      const {
        player: or
      } = rr, mr = "here" === rr.section, xr = gr(or), Vr = mr && Wr && null !== or.gamemode && or.can.gamemode;
      return {
        gamemode: Vr,
        roles: xr,
        fixedRole: 0 !== xr.length || "none" === or.role && !Vr ? null : or.role,
        kick: mr && or.can.kick,
        ban: or.can.ban,
        unban: !1
      }
    }

    function nr(rr, Wr) {
      return rr.here.filter((rr => rr.name !== Wr && "none" === rr.role && rr.can.kick)).length
    }
  },
  40593: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => nr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(2016),
      dr = or(1733),
      Rr = or(1743),
      gr = or(1644),
      Xr = or(1425);

    function nr(rr) {
      let {
        label: Wr,
        icon: or,
        placeholder: xr,
        onSubmit: nr
      } = rr;
      const Sr = (0, mr.useRef)(null),
        [Er, Br] = (0, mr.useState)(""),
        [Nr, Ur] = (0, mr.useState)("Enter"),
        [zr, Dr] = (0, mr.useState)(null);
      (0, mr.useEffect)((() => {
        if ("Success" !== Nr && "Error" !== Nr) return;
        const rr = setTimeout((() => {
          "Success" === Nr && Sr.current && (Sr.current.value = "", Br("")), Ur("Enter")
        }), "Success" === Nr ? 1e3 : 4e3);
        return () => {
          clearTimeout(rr)
        }
      }), [Nr]);
      const pr = () => {
        const rr = Er.trim();
        "" !== rr && "Enter" === Nr && (Ur("Loading"), nr(rr).then((rr => {
          Sr.current && ("error" in rr ? null === rr.error ? Ur("Enter") : (Dr(rr.error), Ur("Error")) : Ur("Success"))
        })))
      };
      return (0, Xr.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: rr => {
          rr.target === Sr.current && "Escape" !== rr.key && rr.stopPropagation()
        },
        children: [(0, Xr.jsxs)("div", {
          className: Vr()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Nr}`),
          children: ["Loading" === Nr && (0, Xr.jsx)(Rr.d, {}), "Success" === Nr && (0, Xr.jsx)(gr.e, {
            name: "check"
          }), "Error" === Nr && zr]
        }), (0, Xr.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Xr.jsx)(Zr.e, {
            className: "PlayerSearchInput",
            domRef: Sr,
            maxLength: 32,
            placeholderText: xr,
            ariaLabel: xr,
            stopPropagation: !1,
            onValueChange: rr => {
              Br(rr)
            },
            onEnter: pr
          }), (0, Xr.jsxs)(dr.e, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Nr || "" === Er.trim(),
            onClick: pr,
            children: [(0, Xr.jsx)(gr.e, {
              name: or
            }), " ", Wr]
          })]
        })]
      })
    }
  },
  40574: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => nr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(1329),
      dr = or(1644),
      Rr = or(1425);
    const gr = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Xr = ["unlisted", "public", "whitelist", "private"];

    function nr(rr) {
      let {
        visibility: Wr,
        onPick: or
      } = rr;
      const {
        t: xr
      } = (0, Zr.v)(), nr = (0, mr.useRef)([]);
      return (0, Rr.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": xr("worldSocial:whoCanJoin"),
        children: Xr.map(((rr, mr) => {
          const Zr = rr === Wr;
          return (0, Rr.jsxs)("button", {
            ref: rr => {
              nr.current[mr] = rr
            },
            type: "button",
            className: Vr()("WorldSocialTile", {
              WorldSocialTileSelected: Zr
            }),
            "aria-pressed": Zr,
            tabIndex: Zr ? 0 : -1,
            onKeyDown: rr => {
              ((rr, Wr) => {
                const or = "ArrowRight" === rr.key || "ArrowDown" === rr.key ? 1 : "ArrowLeft" === rr.key || "ArrowUp" === rr.key ? -1 : 0;
                var mr;
                0 !== or && (rr.preventDefault(), null === (mr = nr.current[(Wr + or + Xr.length) % Xr.length]) || void 0 === mr || mr.focus())
              })(rr, mr)
            },
            onClick: () => {
              or(rr)
            },
            children: [(0, Rr.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Rr.jsx)(dr.e, {
                name: gr[rr]
              })
            }), (0, Rr.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Rr.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: xr(`worldSocial:${rr}`)
              }), (0, Rr.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: xr(`worldSocial:${rr}Description`)
              })]
            })]
          }, rr)
        }))
      })
    }
  },
  40589: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr
    });
    var mr = or(1329),
      xr = or(4895),
      Vr = or(6137),
      Zr = or(1425);

    function dr(rr) {
      let {
        yn: Wr,
        children: or,
        ...dr
      } = rr;
      const {
        t: Rr
      } = (0, mr.v)();
      return (0, Zr.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Wr.onChange(!Wr.on)
        },
        children: (0, Zr.jsx)(xr.h, {
          ...dr,
          opensProfileCard: !1,
          children: (0, Zr.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: rr => {
              rr.stopPropagation()
            },
            children: [or, (0, Zr.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Zr.jsx)(Vr.e, {
                checked: Wr.on,
                disabled: !1,
                ariaLabel: Rr("worldSocial:letJoin", {
                  playerName: dr.playerSocialPreview.name
                }),
                onChange: rr => {
                  Wr.onChange(rr.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  40566: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Nr
    });
    var mr = or(68),
      xr = or(1329),
      Vr = or(1933),
      Zr = or(103),
      dr = or(20),
      Rr = or(1776),
      gr = or(4936),
      Xr = or(6032),
      nr = or(37237),
      Sr = or(1733),
      Er = or(1644),
      Br = or(1425);

    function Nr(rr) {
      let {
        worldCode: Wr,
        message: or,
        discordInvite: Nr
      } = rr;
      const {
        t: Ur
      } = (0, xr.v)(), {
        isTouchScreen: zr
      } = (0, dr.s)(["isTouchScreen"]), Dr = Zr.featureFlags.canUseInviteLinks, pr = (0, nr.f)(Dr && null === or), [Kr, Lr] = (0, gr.j)(), lr = (0, mr.useRef)(null);
      if (null !== or) return (0, Br.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Br.jsx)(Er.e, {
          name: "lock"
        }), (0, Br.jsx)("span", {
          children: or
        })]
      });
      const Qr = Dr ? pr : Wr,
        Fr = zr && Dr && (0, gr.c)();
      return (0, Br.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!Dr && (0, Br.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Ur("worldSocial:worldCode")
        }), (0, Br.jsx)("input", {
          ref: lr,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== Qr && void 0 !== Qr ? Qr : "",
          "aria-label": Ur(Dr ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: rr => {
            rr.currentTarget.select()
          }
        }), (0, Br.jsxs)(Sr.e, {
          className: "WorldSocialCopy",
          disabled: null === Qr,
          onClick: () => {
            null !== Qr && (0, gr.f)(Qr, {
              useShareSheet: Fr,
              onOutcome: rr => {
                if ((0, Rr.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== rr || Dr ? rr : "code"
                  }), "copied" === rr) Lr();
                else if ("failed" === rr) {
                  var Wr;
                  null === (Wr = lr.current) || void 0 === Wr || Wr.focus(), Vr.i.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, Br.jsx)(Er.e, {
            name: Kr ? "check" : Fr ? "up-from-bracket" : "copy"
          }), " ", Ur(Kr ? "general:copied" : Fr ? "worldSocial:share" : "general:copy")]
        }), Nr && (0, Br.jsxs)(Sr.e, {
          className: "WorldSocialCopy",
          onClick: Xr.openDiscordInvite,
          children: [(0, Br.jsx)(Er.e, {
            name: "user-plus"
          }), " ", Ur("general:invite")]
        })]
      })
    }
  },
  40582: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Er,
      d: () => Sr,
      e: () => nr
    });
    var mr = or(682),
      xr = or(1329),
      Vr = or(1928),
      Zr = or(4895),
      dr = or(4494),
      Rr = or(1733),
      gr = or(40589),
      Xr = or(1425);

    function nr(rr, Wr) {
      var or;
      return {
        isError: !1,
        name: rr,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Wr && void 0 !== Wr ? Wr : {},
        nameColour: null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.nameColour) && void 0 !== or ? or : mr.e,
        location: {
          status: "offline"
        }
      }
    }

    function Sr(rr) {
      let {
        player: Wr,
        isFriend: or = !1,
        status: mr,
        showLocation: Rr = void 0 === mr,
        yn: nr,
        onSendFriendRequest: Sr,
        actions: Er,
        zIndex: Br
      } = rr;
      const {
        t: Nr
      } = (0, xr.v)();
      let Ur = mr;
      null !== nr && void 0 !== nr && nr.on && (Ur = (0, Xr.jsxs)(Xr.Fragment, {
        children: [null !== mr && void 0 !== mr ? mr : (0, Xr.jsx)(dr.c, {
          socialPreview: Wr
        }), (0, Xr.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Nr("worldSocial:canJoin")]
        })]
      }));
      const zr = {
        playerSocialPreview: Wr,
        isFriend: or,
        hideFriendBadge: !0,
        onFriendRemoved: or ? rr => {
          Vr.e.removeFriendFromState(rr)
        } : void 0,
        status: Ur,
        showLocation: Rr,
        onSendFriendRequest: Sr,
        zIndex: Br
      };
      return nr ? (0, Xr.jsx)(gr.b, {
        ...zr,
        yn: nr,
        children: Er
      }) : (0, Xr.jsx)(Zr.h, {
        ...zr,
        opensProfileCard: !1,
        children: Er || void 0
      })
    }

    function Er(rr) {
      let {
        row: Wr,
        yn: or,
        canInvite: mr,
        invited: Vr,
        onInvite: Zr,
        zIndex: dr
      } = rr;
      const {
        t: gr
      } = (0, xr.v)(), nr = "online" === Wr.place ? Rr.e : Rr.g;
      return (0, Xr.jsx)(Sr, {
        player: Wr.friend,
        isFriend: !0,
        status: "here" === Wr.place ? gr("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        yn: or,
        zIndex: dr,
        actions: mr && (0, Xr.jsx)(nr, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Vr,
          onClick: Zr,
          ariaLabel: `${gr("worldSocial:invite")} ${Wr.friend.name}`,
          children: gr(Vr ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  40553: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Rr,
      d: () => Zr,
      f: () => gr
    });
    var mr = or(68),
      xr = or(2713),
      Vr = or(1933);

    function Zr(rr) {
      const Wr = {
        lobbyName: rr,
        answer: null,
        response: xr.d.getSocialSettings(rr)
      };
      return Wr.response.then((rr => {
        Wr.answer = rr
      })), Wr
    }
    const dr = new Map;

    function Rr(rr) {
      dr.set(rr.lobbyName, rr)
    }

    function gr(rr) {
      const [Wr] = (0, mr.useState)((() => function(rr) {
        var Wr;
        const or = null !== (Wr = dr.get(rr)) && void 0 !== Wr ? Wr : null;
        return null !== or && void 0 !== or && or.answer && "error" in or.answer ? null : or
      }(rr))), [or, Zr] = (0, mr.useState)((() => null !== Wr && void 0 !== Wr && Wr.answer && "settings" in Wr.answer ? Wr.answer.settings : null)), [Rr, gr] = (0, mr.useState)(!0), [Xr, nr] = (0, mr.useState)(null !== or), Sr = (0, mr.useRef)(or);
      Sr.current = or;
      const Er = (0, mr.useRef)(0),
        Br = (0, mr.useRef)(0),
        Nr = (0, mr.useRef)(!1),
        Ur = (0, mr.useRef)(!0),
        zr = (0, mr.useCallback)((async Wr => {
          const or = ++Er.current,
            mr = await (null !== Wr && void 0 !== Wr ? Wr : xr.d.getSocialSettings(rr));
          Ur.current && or === Er.current && (nr(!0), gr(!1), "error" in mr || Zr(mr.settings))
        }), [rr]),
        Dr = (0, mr.useCallback)((() => {
          gr(!0), zr()
        }), [zr]),
        pr = (0, mr.useCallback)((() => {
          Br.current > 0 ? Nr.current = !0 : zr()
        }), [zr]);
      (0, mr.useEffect)((() => (Ur.current = !0, dr.delete(rr), gr(!0), zr(null === Wr || void 0 === Wr ? void 0 : Wr.response), () => {
        Ur.current = !1
      })), [zr, rr, Wr]);
      const Kr = rr => {
        Er.current++, gr(!1), Sr.current = rr, Zr(rr)
      };
      return {
        settings: or,
        loading: Rr,
        answered: Xr,
        retry: Dr,
        refresh: pr,
        change: async function(Wr, or) {
          let {
            quiet: mr = !1,
            onAnswer: Zr
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const dr = Sr.current;
          if (null === dr) return !1;
          Kr(or(dr)), Br.current > 0 && (Nr.current = !0), Br.current++;
          const Rr = await xr.d.setSocialSettings(rr, Wr);
          Br.current--;
          const gr = !("error" in Rr);
          if (!Ur.current) return gr;
          if (null === Zr || void 0 === Zr || Zr(Rr), mr);
          else if ("error" in Rr) Vr.i.showMessage({
            translationKey: Rr.error
          });
          else
            for (const rr of Rr.notFound) Vr.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: rr
              }
            });
          if (Br.current > 0) return gr;
          const Xr = Nr.current;
          return Nr.current = !1, !Xr && "settings" in Rr ? Kr(Rr.settings) : (Xr || Kr(dr), zr()), gr
        }
      }
    }
  },
  40559: (rr, Wr, or) => {
    function mr(rr, Wr) {
      const or = Wr.toLowerCase();
      for (const mr of rr)
        if (mr.toLowerCase() === or) return !0;
      return !1
    }

    function xr(rr, Wr, or) {
      const xr = [],
        Vr = [],
        Zr = [];
      for (const dr of rr) !dr.isError && dr.name && ("inGame" === dr.location.status && dr.location.inLobbyName === Wr || mr(or, dr.name) ? Vr.push({
        friend: dr,
        place: "here"
      }) : "offline" === dr.location.status ? Zr.push({
        friend: dr,
        place: "offline"
      }) : xr.push({
        friend: dr,
        place: "online"
      }));
      return [...xr, ...Vr, ...Zr]
    }

    function Vr(rr, Wr, or) {
      const xr = [],
        Vr = rr.flatMap((rr => "here" === rr.place ? [rr.friend.name] : []));
      for (const Zr of [...Vr, ...Wr]) mr(xr, Zr) || mr(or, Zr) || xr.push(Zr);
      return xr
    }

    function Zr(rr, Wr) {
      return null === rr || void 0 === rr || !rr.canManage || mr(rr.whitelist, Wr) ? "none" : "whitelist" === rr.visibility ? "required" : "quiet"
    }

    function dr(rr) {
      if (null === rr) return !0;
      const {
        visibility: Wr
      } = rr;
      return "public" === Wr || "unlisted" === Wr || "whitelist" === Wr && rr.canManage
    }

    function Rr(rr, Wr, or) {
      if (or) {
        const or = Wr.filter((Wr => !mr(rr.whitelist, Wr)));
        return {
          ...rr,
          whitelist: [...rr.whitelist, ...or]
        }
      }
      return {
        ...rr,
        whitelist: rr.whitelist.filter((rr => !mr(Wr, rr)))
      }
    }

    function gr(rr, Wr) {
      const or = [];
      for (let mr = 0; mr < rr.length; mr += Wr) or.push(rr.slice(mr, mr + Wr));
      return or
    }
    or.d(Wr, {
      c: () => dr,
      f: () => Vr,
      h: () => xr,
      k: () => mr,
      l: () => gr,
      o: () => Zr,
      s: () => Rr
    })
  },
  40804: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr
    });
    var mr = or(68),
      xr = or(3951);

    function Vr() {
      const rr = (0, xr.n)("lobbyLeaderboardInfo");
      return (0, mr.useMemo)((() => function(rr) {
        if (null === rr) return null;
        const Wr = Object.entries(rr),
          or = Wr.filter((rr => {
            let [, Wr] = rr;
            return void 0 !== Wr
          }));
        if (or.length === Wr.length) return rr;
        const mr = Object.fromEntries(or),
          xr = Object.keys(rr).filter((rr => !Object.hasOwn(mr, rr)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${xr.join(", ")}`), mr
      }(rr)), [rr])
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);