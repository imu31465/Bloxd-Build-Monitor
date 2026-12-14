export const id = 305;
export const ids = [305];
export const modules = {
  40305: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT,
      f: () => GT
    });
    var dT = NT(1860),
      yT = NT(2517),
      rT = NT(2496);
    const xT = 1e4;
    let YT = 0;

    function GT(TT) {
      const wT = ++YT;
      return new Promise((NT => {
        const YT = wT => {
            GT(), clearTimeout(oT), !1 === (null === wT || void 0 === wT ? void 0 : wT.ok) && (0, dT.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: TT.type
            }), NT(wT)
          },
          GT = yT.b.subscribe("lobbyManage", (TT => {
            const NT = function(TT, wT) {
              var NT;
              return null !== (NT = null === TT || void 0 === TT ? void 0 : TT.results.find((TT => TT.requestId === wT))) && void 0 !== NT ? NT : null
            }(TT, wT);
            null !== NT && YT(NT)
          })),
          oT = setTimeout((() => {
            YT(null)
          }), xT);
        rT.gameBridge.send("lobbyManage", {
          ...TT,
          requestId: wT
        })
      }))
    }
    const oT = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class VT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GT;
        this.onChange = TT, this.sendAction = wT, this.pending = new Map, this.statuses = new Map
      }
      send(TT, wT, NT) {
        var dT;
        return this.statuses.delete(wT), this.pending.set(wT, (null !== (dT = this.pending.get(wT)) && void 0 !== dT ? dT : 0) + 1), this.sendAction(TT).then((TT => {
          var dT;
          const yT = null !== TT && void 0 !== TT ? TT : {
              requestId: -1,
              ok: !1,
              message: oT
            },
            rT = (null !== (dT = this.pending.get(wT)) && void 0 !== dT ? dT : 1) - 1;
          rT > 0 ? this.pending.set(wT, rT) : this.pending.delete(wT);
          const xT = !yT.ok || yT.message.length > 0 ? yT.message : null === NT ? null : [NT];
          return null !== xT && this.statuses.set(wT, {
            ok: yT.ok,
            text: xT,
            until: Date.now() + 4e3
          }), this.onChange(), yT
        }))
      }
      show(TT, wT) {
        this.statuses.set(TT, {
          ...wT,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(TT) {
        for (const [wT, NT] of this.statuses) NT.until <= TT && this.statuses.delete(wT)
      }
      nextDeadline() {
        let TT = null;
        for (const NT of this.statuses.values()) {
          var wT;
          TT = Math.min(null !== (wT = TT) && void 0 !== wT ? wT : 1 / 0, NT.until)
        }
        return TT
      }
      statusOf(TT, wT) {
        const NT = this.statuses.get(TT);
        return !NT || NT.until <= wT ? null : {
          ok: NT.ok,
          text: NT.text
        }
      }
      isPending(TT) {
        return this.pending.has(TT)
      }
    }
  },
  40312: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      i: () => hT,
      j: () => VT,
      l: () => oT,
      m: () => xT,
      p: () => dT,
      t: () => rT
    });
    const dT = 2;

    function yT(TT, wT, NT) {
      const dT = TT.filter((TT => TT.name !== wT)),
        yT = dT.filter((TT => "none" === TT.role)).sort(((TT, wT) => wT.at - TT.at)),
        rT = dT.filter((TT => "none" !== TT.role)).sort(((TT, wT) => NT.indexOf(TT.role) - NT.indexOf(wT.role) || wT.at - TT.at));
      return [...TT.some((TT => TT.name === wT)) && null !== wT ? [wT] : [], ...[...yT, ...rT].map((TT => TT.name))]
    }

    function rT(TT, wT) {
      const NT = TT.banned.map((TT => TT.name)),
        dT = new Set(NT);
      return {
        here: yT(TT.here, wT, TT.roles.map((TT => TT.role))),
        away: TT.away.filter((TT => !dT.has(TT.name))).map((TT => TT.name)),
        banned: NT
      }
    }

    function xT(TT, wT, NT) {
      const dT = new Set([...TT.here, ...TT.away, ...TT.banned]),
        yT = rT(wT, NT),
        xT = wT => {
          const NT = yT[wT].filter((TT => !dT.has(TT)));
          for (const TT of NT) dT.add(TT);
          return [...TT[wT], ...NT]
        };
      return {
        here: xT("here"),
        away: xT("away"),
        banned: xT("banned")
      }
    }

    function YT(TT, wT) {
      const NT = TT.here.find((TT => TT.name === wT));
      if (NT) return {
        section: "here",
        player: NT
      };
      const dT = TT.banned.find((TT => TT.name === wT));
      if (dT) return {
        section: "banned",
        bannedAt: dT.at
      };
      const yT = TT.away.find((TT => TT.name === wT));
      return yT ? {
        section: "away",
        player: yT
      } : {
        section: "gone"
      }
    }
    const GT = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function oT(TT) {
      const wT = TT.can.roles.filter((wT => "none" !== wT || "none" !== TT.role));
      return wT.some((wT => wT !== TT.role)) ? wT : []
    }

    function VT(TT, wT) {
      if ("banned" === TT.section) return {
        ...GT,
        unban: !0
      };
      if ("gone" === TT.section) return GT;
      const {
        player: NT
      } = TT, dT = "here" === TT.section, yT = oT(NT), rT = dT && wT && null !== NT.gamemode && NT.can.gamemode;
      return {
        gamemode: rT,
        roles: yT,
        fixedRole: 0 !== yT.length || "none" === NT.role && !rT ? null : NT.role,
        kick: dT && NT.can.kick,
        ban: NT.can.ban,
        unban: !1
      }
    }

    function hT(TT, wT) {
      return TT.here.filter((TT => TT.name !== wT && "none" === TT.role && TT.can.kick)).length
    }
  },
  40578: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => hT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(2139),
      YT = NT(1828),
      GT = NT(1842),
      oT = NT(1763),
      VT = NT(1513);

    function hT(TT) {
      let {
        label: wT,
        icon: NT,
        placeholder: yT,
        onSubmit: hT
      } = TT;
      const mT = (0, dT.useRef)(null),
        [WT, BT] = (0, dT.useState)(""),
        [FT, RT] = (0, dT.useState)("Enter"),
        [ST, AT] = (0, dT.useState)(null);
      (0, dT.useEffect)((() => {
        if ("Success" !== FT && "Error" !== FT) return;
        const TT = setTimeout((() => {
          "Success" === FT && mT.current && (mT.current.value = "", BT("")), RT("Enter")
        }), "Success" === FT ? 1e3 : 4e3);
        return () => {
          clearTimeout(TT)
        }
      }), [FT]);
      const DT = () => {
        const TT = WT.trim();
        "" !== TT && "Enter" === FT && (RT("Loading"), hT(TT).then((TT => {
          mT.current && ("error" in TT ? null === TT.error ? RT("Enter") : (AT(TT.error), RT("Error")) : RT("Success"))
        })))
      };
      return (0, VT.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: TT => {
          TT.target === mT.current && "Escape" !== TT.key && TT.stopPropagation()
        },
        children: [(0, VT.jsxs)("div", {
          className: rT()("AddFriendBodyOverlay", `AddFriendBodyOverlay${FT}`),
          children: ["Loading" === FT && (0, VT.jsx)(GT.b, {}), "Success" === FT && (0, VT.jsx)(oT.d, {
            name: "check"
          }), "Error" === FT && ST]
        }), (0, VT.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, VT.jsx)(xT.b, {
            className: "PlayerSearchInput",
            domRef: mT,
            maxLength: 32,
            placeholderText: yT,
            ariaLabel: yT,
            stopPropagation: !1,
            onValueChange: TT => {
              BT(TT)
            },
            onEnter: DT
          }), (0, VT.jsxs)(YT.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== FT || "" === WT.trim(),
            onClick: DT,
            children: [(0, VT.jsx)(oT.d, {
              name: NT
            }), " ", wT]
          })]
        })]
      })
    }
  },
  40558: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => hT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1414),
      YT = NT(1763),
      GT = NT(1513);
    const oT = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      VT = ["unlisted", "public", "whitelist", "private"];

    function hT(TT) {
      let {
        visibility: wT,
        onPick: NT
      } = TT;
      const {
        t: yT
      } = (0, xT.G)(), hT = (0, dT.useRef)([]);
      return (0, GT.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": yT("worldSocial:whoCanJoin"),
        children: VT.map(((TT, dT) => {
          const xT = TT === wT;
          return (0, GT.jsxs)("button", {
            ref: TT => {
              hT.current[dT] = TT
            },
            type: "button",
            className: rT()("WorldSocialTile", {
              WorldSocialTileSelected: xT
            }),
            "aria-pressed": xT,
            tabIndex: xT ? 0 : -1,
            onKeyDown: TT => {
              ((TT, wT) => {
                const NT = "ArrowRight" === TT.key || "ArrowDown" === TT.key ? 1 : "ArrowLeft" === TT.key || "ArrowUp" === TT.key ? -1 : 0;
                var dT;
                0 !== NT && (TT.preventDefault(), null === (dT = hT.current[(wT + NT + VT.length) % VT.length]) || void 0 === dT || dT.focus())
              })(TT, dT)
            },
            onClick: () => {
              NT(TT)
            },
            children: [(0, GT.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, GT.jsx)(YT.d, {
                name: oT[TT]
              })
            }), (0, GT.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, GT.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: yT(`worldSocial:${TT}`)
              }), (0, GT.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: yT(`worldSocial:${TT}Description`)
              })]
            })]
          }, TT)
        }))
      })
    }
  },
  40570: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT
    });
    var dT = NT(1414),
      yT = NT(5032),
      rT = NT(6327),
      xT = NT(1513);

    function YT(TT) {
      let {
        wm: wT,
        children: NT,
        ...YT
      } = TT;
      const {
        t: GT
      } = (0, dT.G)();
      return (0, xT.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          wT.onChange(!wT.on)
        },
        children: (0, xT.jsx)(yT.g, {
          ...YT,
          opensProfileCard: !1,
          children: (0, xT.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: TT => {
              TT.stopPropagation()
            },
            children: [NT, (0, xT.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, xT.jsx)(rT.e, {
                checked: wT.on,
                disabled: !1,
                ariaLabel: GT("worldSocial:letJoin", {
                  playerName: YT.playerSocialPreview.name
                }),
                onChange: TT => {
                  wT.onChange(TT.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  40549: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => RT
    });
    var dT = NT(78),
      yT = NT(1414),
      rT = NT(2051),
      xT = NT(120),
      YT = NT(26),
      GT = NT(1860),
      oT = NT(5072),
      VT = NT(6219),
      hT = NT(37216),
      mT = NT(1828),
      WT = NT(1763),
      BT = NT(1501),
      FT = NT(1513);

    function RT(TT) {
      let {
        worldCode: wT,
        message: NT,
        discordInvite: RT
      } = TT;
      const {
        t: ST
      } = (0, yT.G)(), {
        isTouchScreen: AT
      } = (0, YT.i)(["isTouchScreen"]), DT = xT.featureFlags.canUseInviteLinks, MT = (0, hT.g)(DT && null === NT), [uT, fT] = (0, oT.i)(), kT = (0, dT.useRef)(null);
      if (null !== NT) return (0, FT.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, FT.jsx)(WT.d, {
          name: "lock"
        }), (0, FT.jsx)("span", {
          children: NT
        })]
      });
      const XT = DT ? MT : wT,
        UT = AT && DT && (0, oT.e)();
      return (0, FT.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!DT && (0, FT.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: ST("worldSocial:worldCode")
        }), (0, FT.jsx)(BT.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: kT,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== XT && void 0 !== XT ? XT : "",
          "aria-label": ST(DT ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: TT => {
            TT.currentTarget.select()
          }
        }), (0, FT.jsxs)(mT.f, {
          className: "WorldSocialCopy",
          disabled: null === XT,
          onClick: () => {
            null !== XT && (0, oT.h)(XT, {
              useShareSheet: UT,
              onOutcome: TT => {
                if ((0, GT.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== TT || DT ? TT : "code"
                  }), "copied" === TT) fT();
                else if ("failed" === TT) {
                  var wT;
                  null === (wT = kT.current) || void 0 === wT || wT.focus(), rT.f.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, FT.jsx)(WT.d, {
            name: uT ? "check" : UT ? "up-from-bracket" : "copy"
          }), " ", ST(uT ? "general:copied" : UT ? "worldSocial:share" : "general:copy")]
        }), RT && (0, FT.jsxs)(mT.f, {
          className: "WorldSocialCopy",
          onClick: VT.openDiscordInvite,
          children: [(0, FT.jsx)(WT.d, {
            name: "user-plus"
          }), " ", ST("general:invite")]
        })]
      })
    }
  },
  40564: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => WT,
      e: () => mT,
      i: () => hT
    });
    var dT = NT(706),
      yT = NT(1414),
      rT = NT(2035),
      xT = NT(5032),
      YT = NT(4643),
      GT = NT(1828),
      oT = NT(40570),
      VT = NT(1513);

    function hT(TT, wT) {
      var NT;
      return {
        isError: !1,
        name: TT,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== wT && void 0 !== wT ? wT : {},
        nameColour: null !== (NT = null === wT || void 0 === wT ? void 0 : wT.nameColour) && void 0 !== NT ? NT : dT.c,
        location: {
          status: "offline"
        }
      }
    }

    function mT(TT) {
      let {
        player: wT,
        isFriend: NT = !1,
        status: dT,
        showLocation: GT = void 0 === dT,
        wm: hT,
        onSendFriendRequest: mT,
        actions: WT,
        zIndex: BT
      } = TT;
      const {
        t: FT
      } = (0, yT.G)();
      let RT = dT;
      null !== hT && void 0 !== hT && hT.on && (RT = (0, VT.jsxs)(VT.Fragment, {
        children: [null !== dT && void 0 !== dT ? dT : (0, VT.jsx)(YT.e, {
          socialPreview: wT
        }), (0, VT.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", FT("worldSocial:canJoin")]
        })]
      }));
      const ST = {
        playerSocialPreview: wT,
        isFriend: NT,
        hideFriendBadge: !0,
        onFriendRemoved: NT ? TT => {
          rT.d.removeFriendFromState(TT)
        } : void 0,
        status: RT,
        showLocation: GT,
        onSendFriendRequest: mT,
        zIndex: BT
      };
      return hT ? (0, VT.jsx)(oT.d, {
        ...ST,
        wm: hT,
        children: WT
      }) : (0, VT.jsx)(xT.g, {
        ...ST,
        opensProfileCard: !1,
        children: WT || void 0
      })
    }

    function WT(TT) {
      let {
        row: wT,
        wm: NT,
        canInvite: dT,
        invited: rT,
        onInvite: xT,
        zIndex: YT
      } = TT;
      const {
        t: oT
      } = (0, yT.G)(), hT = "online" === wT.place ? GT.f : GT.j;
      return (0, VT.jsx)(mT, {
        player: wT.friend,
        isFriend: !0,
        status: "here" === wT.place ? oT("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        wm: NT,
        zIndex: YT,
        actions: dT && (0, VT.jsx)(hT, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: rT,
          onClick: xT,
          ariaLabel: `${oT("worldSocial:invite")} ${wT.friend.name}`,
          children: oT(rT ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  40541: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => GT,
      d: () => xT,
      h: () => oT
    });
    var dT = NT(78),
      yT = NT(2918),
      rT = NT(2051);

    function xT(TT) {
      const wT = {
        lobbyName: TT,
        answer: null,
        response: yT.d.getSocialSettings(TT)
      };
      return wT.response.then((TT => {
        wT.answer = TT
      })), wT
    }
    const YT = new Map;

    function GT(TT) {
      YT.set(TT.lobbyName, TT)
    }

    function oT(TT) {
      const [wT] = (0, dT.useState)((() => function(TT) {
        var wT;
        const NT = null !== (wT = YT.get(TT)) && void 0 !== wT ? wT : null;
        return null !== NT && void 0 !== NT && NT.answer && "error" in NT.answer ? null : NT
      }(TT))), [NT, xT] = (0, dT.useState)((() => null !== wT && void 0 !== wT && wT.answer && "settings" in wT.answer ? wT.answer.settings : null)), [GT, oT] = (0, dT.useState)(!0), [VT, hT] = (0, dT.useState)(null !== NT), mT = (0, dT.useRef)(NT);
      mT.current = NT;
      const WT = (0, dT.useRef)(0),
        BT = (0, dT.useRef)(0),
        FT = (0, dT.useRef)(!1),
        RT = (0, dT.useRef)(!0),
        ST = (0, dT.useCallback)((async wT => {
          const NT = ++WT.current,
            dT = await (null !== wT && void 0 !== wT ? wT : yT.d.getSocialSettings(TT));
          RT.current && NT === WT.current && (hT(!0), oT(!1), "error" in dT || xT(dT.settings))
        }), [TT]),
        AT = (0, dT.useCallback)((() => {
          oT(!0), ST()
        }), [ST]),
        DT = (0, dT.useCallback)((() => {
          BT.current > 0 ? FT.current = !0 : ST()
        }), [ST]);
      (0, dT.useEffect)((() => (RT.current = !0, YT.delete(TT), oT(!0), ST(null === wT || void 0 === wT ? void 0 : wT.response), () => {
        RT.current = !1
      })), [ST, TT, wT]);
      const MT = TT => {
        WT.current++, oT(!1), mT.current = TT, xT(TT)
      };
      return {
        settings: NT,
        loading: GT,
        answered: VT,
        retry: AT,
        refresh: DT,
        change: async function(wT, NT) {
          let {
            quiet: dT = !1,
            onAnswer: xT
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const YT = mT.current;
          if (null === YT) return !1;
          MT(NT(YT)), BT.current > 0 && (FT.current = !0), BT.current++;
          const GT = await yT.d.setSocialSettings(TT, wT);
          BT.current--;
          const oT = !("error" in GT);
          if (!RT.current) return oT;
          if (null === xT || void 0 === xT || xT(GT), dT);
          else if ("error" in GT) rT.f.showMessage({
            translationKey: GT.error
          });
          else
            for (const TT of GT.notFound) rT.f.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: TT
              }
            });
          if (BT.current > 0) return oT;
          const VT = FT.current;
          return FT.current = !1, !VT && "settings" in GT ? MT(GT.settings) : (VT || MT(YT), ST()), oT
        }
      }
    }
  },
  40547: (TT, wT, NT) => {
    function dT(TT, wT) {
      const NT = wT.toLowerCase();
      for (const dT of TT)
        if (dT.toLowerCase() === NT) return !0;
      return !1
    }

    function yT(TT, wT, NT) {
      const yT = [],
        rT = [],
        xT = [];
      for (const YT of TT) !YT.isError && YT.name && ("inGame" === YT.location.status && YT.location.inLobbyName === wT || dT(NT, YT.name) ? rT.push({
        friend: YT,
        place: "here"
      }) : "offline" === YT.location.status ? xT.push({
        friend: YT,
        place: "offline"
      }) : yT.push({
        friend: YT,
        place: "online"
      }));
      return [...yT, ...rT, ...xT]
    }

    function rT(TT, wT, NT) {
      const yT = [],
        rT = TT.flatMap((TT => "here" === TT.place ? [TT.friend.name] : []));
      for (const xT of [...rT, ...wT]) dT(yT, xT) || dT(NT, xT) || yT.push(xT);
      return yT
    }

    function xT(TT, wT) {
      return null === TT || void 0 === TT || !TT.canManage || dT(TT.whitelist, wT) ? "none" : "whitelist" === TT.visibility ? "required" : "quiet"
    }

    function YT(TT) {
      if (null === TT) return !0;
      const {
        visibility: wT
      } = TT;
      return "public" === wT || "unlisted" === wT || "whitelist" === wT && TT.canManage
    }

    function GT(TT, wT, NT) {
      if (NT) {
        const NT = wT.filter((wT => !dT(TT.whitelist, wT)));
        return {
          ...TT,
          whitelist: [...TT.whitelist, ...NT]
        }
      }
      return {
        ...TT,
        whitelist: TT.whitelist.filter((TT => !dT(wT, TT)))
      }
    }

    function oT(TT, wT) {
      const NT = [];
      for (let dT = 0; dT < TT.length; dT += wT) NT.push(TT.slice(dT, dT + wT));
      return NT
    }
    NT.d(wT, {
      b: () => YT,
      d: () => rT,
      f: () => yT,
      j: () => dT,
      k: () => oT,
      n: () => xT,
      q: () => GT
    })
  },
  40763: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT
    });
    var dT = NT(78),
      yT = NT(4081);

    function rT() {
      const TT = (0, yT.l)("lobbyLeaderboardInfo");
      return (0, dT.useMemo)((() => function(TT) {
        if (null === TT) return null;
        const wT = Object.entries(TT),
          NT = wT.filter((TT => {
            let [, wT] = TT;
            return void 0 !== wT
          }));
        if (NT.length === wT.length) return TT;
        const dT = Object.fromEntries(NT),
          yT = Object.keys(TT).filter((TT => !Object.hasOwn(dT, TT)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${yT.join(", ")}`), dT
      }(TT)), [TT])
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);