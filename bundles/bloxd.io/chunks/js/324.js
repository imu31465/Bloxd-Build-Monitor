export const id = 324;
export const ids = [324];
export const modules = {
  41951: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => zD,
      g: () => uD
    });
    var kD = FD(1902),
      sD = FD(2742),
      UD = FD(2711);
    const xD = 1e4;
    let dD = 0;

    function uD(DD) {
      const JD = ++dD;
      return new Promise((FD => {
        const dD = JD => {
            uD(), clearTimeout(pD), !1 === (null === JD || void 0 === JD ? void 0 : JD.ok) && (0, kD.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: DD.type
            }), FD(JD)
          },
          uD = sD.e.subscribe("lobbyManage", (DD => {
            const FD = function(DD, JD) {
              var FD;
              return null !== (FD = null === DD || void 0 === DD ? void 0 : DD.results.find((DD => DD.requestId === JD))) && void 0 !== FD ? FD : null
            }(DD, JD);
            null !== FD && dD(FD)
          })),
          pD = setTimeout((() => {
            dD(null)
          }), xD);
        UD.gameBridge.send("lobbyManage", {
          ...DD,
          requestId: JD
        })
      }))
    }
    const pD = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class zD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uD;
        this.onChange = DD, this.sendAction = JD, this.pending = new Map, this.statuses = new Map
      }
      send(DD, JD, FD) {
        var kD;
        return this.statuses.delete(JD), this.pending.set(JD, (null !== (kD = this.pending.get(JD)) && void 0 !== kD ? kD : 0) + 1), this.sendAction(DD).then((DD => {
          var kD;
          const sD = null !== DD && void 0 !== DD ? DD : {
              requestId: -1,
              ok: !1,
              message: pD
            },
            UD = (null !== (kD = this.pending.get(JD)) && void 0 !== kD ? kD : 1) - 1;
          UD > 0 ? this.pending.set(JD, UD) : this.pending.delete(JD);
          const xD = !sD.ok || sD.message.length > 0 ? sD.message : null === FD ? null : [FD];
          return null !== xD && this.statuses.set(JD, {
            ok: sD.ok,
            text: xD,
            until: Date.now() + 4e3
          }), this.onChange(), sD
        }))
      }
      show(DD, JD) {
        this.statuses.set(DD, {
          ...JD,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(DD) {
        for (const [JD, FD] of this.statuses) FD.until <= DD && this.statuses.delete(JD)
      }
      nextDeadline() {
        let DD = null;
        for (const FD of this.statuses.values()) {
          var JD;
          DD = Math.min(null !== (JD = DD) && void 0 !== JD ? JD : 1 / 0, FD.until)
        }
        return DD
      }
      statusOf(DD, JD) {
        const FD = this.statuses.get(DD);
        return !FD || FD.until <= JD ? null : {
          ok: FD.ok,
          text: FD.text
        }
      }
      isPending(DD) {
        return this.pending.has(DD)
      }
    }
  },
  41959: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      g: () => jD,
      h: () => zD,
      k: () => pD,
      n: () => xD,
      o: () => kD,
      r: () => UD
    });
    const kD = 2;

    function sD(DD, JD, FD) {
      const kD = DD.filter((DD => DD.name !== JD)),
        sD = kD.filter((DD => "none" === DD.role)).sort(((DD, JD) => JD.at - DD.at)),
        UD = kD.filter((DD => "none" !== DD.role)).sort(((DD, JD) => FD.indexOf(DD.role) - FD.indexOf(JD.role) || JD.at - DD.at));
      return [...DD.some((DD => DD.name === JD)) && null !== JD ? [JD] : [], ...[...sD, ...UD].map((DD => DD.name))]
    }

    function UD(DD, JD) {
      const FD = DD.banned.map((DD => DD.name)),
        kD = new Set(FD);
      return {
        here: sD(DD.here, JD, DD.roles.map((DD => DD.role))),
        away: DD.away.filter((DD => !kD.has(DD.name))).map((DD => DD.name)),
        banned: FD
      }
    }

    function xD(DD, JD, FD) {
      const kD = new Set([...DD.here, ...DD.away, ...DD.banned]),
        sD = UD(JD, FD),
        xD = JD => {
          const FD = sD[JD].filter((DD => !kD.has(DD)));
          for (const DD of FD) kD.add(DD);
          return [...DD[JD], ...FD]
        };
      return {
        here: xD("here"),
        away: xD("away"),
        banned: xD("banned")
      }
    }

    function dD(DD, JD) {
      const FD = DD.here.find((DD => DD.name === JD));
      if (FD) return {
        section: "here",
        player: FD
      };
      const kD = DD.banned.find((DD => DD.name === JD));
      if (kD) return {
        section: "banned",
        bannedAt: kD.at
      };
      const sD = DD.away.find((DD => DD.name === JD));
      return sD ? {
        section: "away",
        player: sD
      } : {
        section: "gone"
      }
    }
    const uD = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function pD(DD) {
      const JD = DD.can.roles.filter((JD => "none" !== JD || "none" !== DD.role));
      return JD.some((JD => JD !== DD.role)) ? JD : []
    }

    function zD(DD, JD) {
      if ("banned" === DD.section) return {
        ...uD,
        unban: !0
      };
      if ("gone" === DD.section) return uD;
      const {
        player: FD
      } = DD, kD = "here" === DD.section, sD = pD(FD), UD = kD && JD && null !== FD.gamemode && FD.can.gamemode;
      return {
        gamemode: UD,
        roles: sD,
        fixedRole: 0 !== sD.length || "none" === FD.role && !UD ? null : FD.role,
        kick: kD && FD.can.kick,
        ban: FD.can.ban,
        unban: !1
      }
    }

    function jD(DD, JD) {
      return DD.here.filter((DD => DD.name !== JD && "none" === DD.role && DD.can.kick)).length
    }
  },
  42306: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      f: () => dD
    });
    var kD = FD(66),
      sD = FD(4150),
      UD = FD(41951);

    function xD() {
      const DD = (0, sD.n)("lobbyManage"),
        [JD, FD] = (0, kD.useReducer)((DD => DD + 1), 0),
        [xD] = (0, kD.useState)((() => new UD.c(FD)));
      return (0, kD.useEffect)((() => {
        const DD = xD.nextDeadline();
        if (null === DD) return;
        const JD = setTimeout((() => {
          xD.expire(Date.now()), FD()
        }), Math.max(0, DD - Date.now()));
        return () => {
          clearTimeout(JD)
        }
      })), (0, kD.useMemo)((() => null === DD ? null : {
        state: DD,
        send: (DD, JD, kD) => {
          const sD = xD.send(DD, JD, null !== kD && void 0 !== kD ? kD : null);
          return FD(), sD
        },
        statusOf: DD => xD.statusOf(DD, Date.now()),
        showStatus: (DD, JD) => {
          xD.show(DD, JD)
        },
        isPending: DD => xD.isPending(DD)
      }), [DD, JD, xD])
    }

    function dD() {
      const [DD, JD] = (0, kD.useState)(new Map);
      return {
        get: JD => DD.get(JD),
        hold: (0, kD.useCallback)(((DD, FD, kD) => {
          JD((JD => new Map(JD).set(DD, FD))), kD.then((() => {
            JD((JD => {
              const FD = new Map(JD);
              return FD.delete(DD), FD
            }))
          }))
        }), [])
      }
    }
  },
  42211: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => jD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(2204),
      dD = FD(1862),
      uD = FD(1875),
      pD = FD(1788),
      zD = FD(1349);

    function jD(DD) {
      let {
        label: JD,
        icon: FD,
        placeholder: sD,
        onSubmit: jD
      } = DD;
      const tD = (0, kD.useRef)(null),
        [eD, yD] = (0, kD.useState)(""),
        [hD, rD] = (0, kD.useState)("Enter"),
        [GD, BD] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        if ("Success" !== hD && "Error" !== hD) return;
        const DD = setTimeout((() => {
          "Success" === hD && tD.current && (tD.current.value = "", yD("")), rD("Enter")
        }), "Success" === hD ? 1e3 : 4e3);
        return () => {
          clearTimeout(DD)
        }
      }), [hD]);
      const LD = () => {
        const DD = eD.trim();
        "" !== DD && "Enter" === hD && (rD("Loading"), jD(DD).then((DD => {
          tD.current && ("error" in DD ? null === DD.error ? rD("Enter") : (BD(DD.error), rD("Error")) : rD("Success"))
        })))
      };
      return (0, zD.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: DD => {
          DD.target === tD.current && "Escape" !== DD.key && DD.stopPropagation()
        },
        children: [(0, zD.jsxs)("div", {
          className: UD()("AddFriendBodyOverlay", `AddFriendBodyOverlay${hD}`),
          children: ["Loading" === hD && (0, zD.jsx)(uD.c, {}), "Success" === hD && (0, zD.jsx)(pD.e, {
            name: "check"
          }), "Error" === hD && GD]
        }), (0, zD.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, zD.jsx)(xD.b, {
            className: "PlayerSearchInput",
            domRef: tD,
            maxLength: 32,
            placeholderText: sD,
            ariaLabel: sD,
            stopPropagation: !1,
            onValueChange: DD => {
              yD(DD)
            },
            onEnter: LD
          }), (0, zD.jsxs)(dD.h, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== hD || "" === eD.trim(),
            onClick: LD,
            children: [(0, zD.jsx)(pD.e, {
              name: FD
            }), " ", JD]
          })]
        })]
      })
    }
  },
  42193: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => jD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1447),
      dD = FD(1788),
      uD = FD(1349);
    const pD = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      zD = ["unlisted", "public", "whitelist", "private"];

    function jD(DD) {
      let {
        visibility: JD,
        onPick: FD
      } = DD;
      const {
        t: sD
      } = (0, xD.I)(), jD = (0, kD.useRef)([]);
      return (0, uD.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": sD("worldSocial:whoCanJoin"),
        children: zD.map(((DD, kD) => {
          const xD = DD === JD;
          return (0, uD.jsxs)("button", {
            ref: DD => {
              jD.current[kD] = DD
            },
            type: "button",
            className: UD()("WorldSocialTile", {
              WorldSocialTileSelected: xD
            }),
            "aria-pressed": xD,
            tabIndex: xD ? 0 : -1,
            onKeyDown: DD => {
              ((DD, JD) => {
                const FD = "ArrowRight" === DD.key || "ArrowDown" === DD.key ? 1 : "ArrowLeft" === DD.key || "ArrowUp" === DD.key ? -1 : 0;
                var kD;
                0 !== FD && (DD.preventDefault(), null === (kD = jD.current[(JD + FD + zD.length) % zD.length]) || void 0 === kD || kD.focus())
              })(DD, kD)
            },
            onClick: () => {
              FD(DD)
            },
            children: [(0, uD.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, uD.jsx)(dD.e, {
                name: pD[DD]
              })
            }), (0, uD.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, uD.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: sD(`worldSocial:${DD}`)
              }), (0, uD.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: sD(`worldSocial:${DD}Description`)
              })]
            })]
          }, DD)
        }))
      })
    }
  },
  42203: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD
    });
    var kD = FD(1447),
      sD = FD(5189),
      UD = FD(6565),
      xD = FD(1349);

    function dD(DD) {
      let {
        Yj: JD,
        children: FD,
        ...dD
      } = DD;
      const {
        t: uD
      } = (0, kD.I)();
      return (0, xD.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          JD.onChange(!JD.on)
        },
        children: (0, xD.jsx)(sD.f, {
          ...dD,
          opensProfileCard: !1,
          children: (0, xD.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: DD => {
              DD.stopPropagation()
            },
            children: [FD, (0, xD.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, xD.jsx)(UD.d, {
                checked: JD.on,
                disabled: !1,
                ariaLabel: uD("worldSocial:letJoin", {
                  playerName: dD.playerSocialPreview.name
                }),
                onChange: DD => {
                  JD.onChange(DD.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42191: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => rD
    });
    var kD = FD(66),
      sD = FD(1447),
      UD = FD(2114),
      xD = FD(105),
      dD = FD(18),
      uD = FD(1902),
      pD = FD(5229),
      zD = FD(6490),
      jD = FD(38470),
      tD = FD(1862),
      eD = FD(1788),
      yD = FD(1530),
      hD = FD(1349);

    function rD(DD) {
      let {
        worldCode: JD,
        message: FD,
        discordInvite: rD
      } = DD;
      const {
        t: GD
      } = (0, sD.I)(), {
        isTouchScreen: BD
      } = (0, dD.p)(["isTouchScreen"]), LD = xD.featureFlags.canUseInviteLinks, SD = (0, jD.f)(LD && null === FD), [fD, nD] = (0, pD.g)(), qD = (0, kD.useRef)(null);
      if (null !== FD) return (0, hD.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, hD.jsx)(eD.e, {
          name: "lock"
        }), (0, hD.jsx)("span", {
          children: FD
        })]
      });
      const ID = LD ? SD : JD,
        cD = BD && LD && (0, pD.c)();
      return (0, hD.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!LD && (0, hD.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: GD("worldSocial:worldCode")
        }), (0, hD.jsx)(yD.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: qD,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== ID && void 0 !== ID ? ID : "",
          "aria-label": GD(LD ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: DD => {
            DD.currentTarget.select()
          }
        }), (0, hD.jsxs)(tD.h, {
          className: "WorldSocialCopy",
          disabled: null === ID,
          onClick: () => {
            null !== ID && (0, pD.f)(ID, {
              useShareSheet: cD,
              onOutcome: DD => {
                if ((0, uD.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== DD || LD ? DD : "code"
                  }), "copied" === DD) nD();
                else if ("failed" === DD) {
                  var JD;
                  null === (JD = qD.current) || void 0 === JD || JD.focus(), UD.h.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, hD.jsx)(eD.e, {
            name: fD ? "check" : cD ? "up-from-bracket" : "copy"
          }), " ", GD(fD ? "general:copied" : cD ? "worldSocial:share" : "general:copy")]
        }), rD && (0, hD.jsxs)(tD.h, {
          className: "WorldSocialCopy",
          onClick: zD.openDiscordInvite,
          children: [(0, hD.jsx)(eD.e, {
            name: "user-plus"
          }), " ", GD("general:invite")]
        })]
      })
    }
  },
  42200: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => eD,
      d: () => tD,
      e: () => jD
    });
    var kD = FD(702),
      sD = FD(1447),
      UD = FD(2100),
      xD = FD(5189),
      dD = FD(4724),
      uD = FD(1862),
      pD = FD(42203),
      zD = FD(1349);

    function jD(DD, JD) {
      var FD;
      return {
        isError: !1,
        name: DD,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== JD && void 0 !== JD ? JD : {},
        nameColour: null !== (FD = null === JD || void 0 === JD ? void 0 : JD.nameColour) && void 0 !== FD ? FD : kD.e,
        location: {
          status: "offline"
        }
      }
    }

    function tD(DD) {
      let {
        player: JD,
        isFriend: FD = !1,
        status: kD,
        showLocation: uD = void 0 === kD,
        Yj: jD,
        onSendFriendRequest: tD,
        actions: eD,
        zIndex: yD
      } = DD;
      const {
        t: hD
      } = (0, sD.I)();
      let rD = kD;
      null !== jD && void 0 !== jD && jD.on && (rD = (0, zD.jsxs)(zD.Fragment, {
        children: [null !== kD && void 0 !== kD ? kD : (0, zD.jsx)(dD.c, {
          socialPreview: JD
        }), (0, zD.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", hD("worldSocial:canJoin")]
        })]
      }));
      const GD = {
        playerSocialPreview: JD,
        isFriend: FD,
        hideFriendBadge: !0,
        onFriendRemoved: FD ? DD => {
          UD.c.removeFriendFromState(DD)
        } : void 0,
        status: rD,
        showLocation: uD,
        onSendFriendRequest: tD,
        zIndex: yD
      };
      return jD ? (0, zD.jsx)(pD.b, {
        ...GD,
        Yj: jD,
        children: eD
      }) : (0, zD.jsx)(xD.f, {
        ...GD,
        opensProfileCard: !1,
        children: eD || void 0
      })
    }

    function eD(DD) {
      let {
        row: JD,
        Yj: FD,
        canInvite: kD,
        invited: UD,
        onInvite: xD,
        zIndex: dD
      } = DD;
      const {
        t: pD
      } = (0, sD.I)(), jD = "online" === JD.place ? uD.h : uD.l;
      return (0, zD.jsx)(tD, {
        player: JD.friend,
        isFriend: !0,
        status: "here" === JD.place ? pD("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Yj: FD,
        zIndex: dD,
        actions: kD && (0, zD.jsx)(jD, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: UD,
          onClick: xD,
          ariaLabel: `${pD("worldSocial:invite")} ${JD.friend.name}`,
          children: pD(UD ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42180: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      g: () => xD,
      i: () => pD
    });
    var kD = FD(66),
      sD = FD(3095),
      UD = FD(2114);

    function xD(DD) {
      const JD = {
        lobbyName: DD,
        answer: null,
        response: sD.d.getSocialSettings(DD)
      };
      return JD.response.then((DD => {
        JD.answer = DD
      })), JD
    }
    const dD = new Map;

    function uD(DD) {
      dD.set(DD.lobbyName, DD)
    }

    function pD(DD) {
      const [JD] = (0, kD.useState)((() => function(DD) {
        var JD;
        const FD = null !== (JD = dD.get(DD)) && void 0 !== JD ? JD : null;
        return null !== FD && void 0 !== FD && FD.answer && "error" in FD.answer ? null : FD
      }(DD))), [FD, xD] = (0, kD.useState)((() => null !== JD && void 0 !== JD && JD.answer && "settings" in JD.answer ? JD.answer.settings : null)), [uD, pD] = (0, kD.useState)(!0), [zD, jD] = (0, kD.useState)(null !== FD), tD = (0, kD.useRef)(FD);
      tD.current = FD;
      const eD = (0, kD.useRef)(0),
        yD = (0, kD.useRef)(0),
        hD = (0, kD.useRef)(!1),
        rD = (0, kD.useRef)(!0),
        GD = (0, kD.useCallback)((async JD => {
          const FD = ++eD.current,
            kD = await (null !== JD && void 0 !== JD ? JD : sD.d.getSocialSettings(DD));
          rD.current && FD === eD.current && (jD(!0), pD(!1), "error" in kD || xD(kD.settings))
        }), [DD]),
        BD = (0, kD.useCallback)((() => {
          pD(!0), GD()
        }), [GD]),
        LD = (0, kD.useCallback)((() => {
          yD.current > 0 ? hD.current = !0 : GD()
        }), [GD]);
      (0, kD.useEffect)((() => (rD.current = !0, dD.delete(DD), pD(!0), GD(null === JD || void 0 === JD ? void 0 : JD.response), () => {
        rD.current = !1
      })), [GD, DD, JD]);
      const SD = DD => {
        eD.current++, pD(!1), tD.current = DD, xD(DD)
      };
      return {
        settings: FD,
        loading: uD,
        answered: zD,
        retry: BD,
        refresh: LD,
        change: async function(JD, FD) {
          let {
            quiet: kD = !1,
            onAnswer: xD
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const dD = tD.current;
          if (null === dD) return !1;
          SD(FD(dD)), yD.current > 0 && (hD.current = !0), yD.current++;
          const uD = await sD.d.setSocialSettings(DD, JD);
          yD.current--;
          const pD = !("error" in uD);
          if (!rD.current) return pD;
          if (null === xD || void 0 === xD || xD(uD), kD);
          else if ("error" in uD) UD.h.showMessage({
            translationKey: uD.error
          });
          else
            for (const DD of uD.notFound) UD.h.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: DD
              }
            });
          if (yD.current > 0) return pD;
          const zD = hD.current;
          return hD.current = !1, !zD && "settings" in uD ? SD(uD.settings) : (zD || SD(dD), GD()), pD
        }
      }
    }
  },
  42186: (DD, JD, FD) => {
    function kD(DD, JD) {
      const FD = JD.toLowerCase();
      for (const kD of DD)
        if (kD.toLowerCase() === FD) return !0;
      return !1
    }

    function sD(DD, JD, FD) {
      const sD = [],
        UD = [],
        xD = [];
      for (const dD of DD) !dD.isError && dD.name && ("inGame" === dD.location.status && dD.location.inLobbyName === JD || kD(FD, dD.name) ? UD.push({
        friend: dD,
        place: "here"
      }) : "offline" === dD.location.status ? xD.push({
        friend: dD,
        place: "offline"
      }) : sD.push({
        friend: dD,
        place: "online"
      }));
      return [...sD, ...UD, ...xD]
    }

    function UD(DD, JD, FD) {
      const sD = [],
        UD = DD.flatMap((DD => "here" === DD.place ? [DD.friend.name] : []));
      for (const xD of [...UD, ...JD]) kD(sD, xD) || kD(FD, xD) || sD.push(xD);
      return sD
    }

    function xD(DD, JD) {
      return null === DD || void 0 === DD || !DD.canManage || kD(DD.whitelist, JD) ? "none" : "whitelist" === DD.visibility ? "required" : "quiet"
    }

    function dD(DD) {
      if (null === DD) return !0;
      const {
        visibility: JD
      } = DD;
      return "public" === JD || "unlisted" === JD || "whitelist" === JD && DD.canManage
    }

    function uD(DD, JD, FD) {
      if (FD) {
        const FD = JD.filter((JD => !kD(DD.whitelist, JD)));
        return {
          ...DD,
          whitelist: [...DD.whitelist, ...FD]
        }
      }
      return {
        ...DD,
        whitelist: DD.whitelist.filter((DD => !kD(JD, DD)))
      }
    }

    function pD(DD, JD) {
      const FD = [];
      for (let kD = 0; kD < DD.length; kD += JD) FD.push(DD.slice(kD, kD + JD));
      return FD
    }
    FD.d(JD, {
      d: () => dD,
      h: () => UD,
      k: () => sD,
      l: () => kD,
      n: () => pD,
      p: () => xD,
      t: () => uD
    })
  },
  42447: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD
    });
    var kD = FD(66),
      sD = FD(4150);

    function UD() {
      const DD = (0, sD.n)("lobbyLeaderboardInfo");
      return (0, kD.useMemo)((() => function(DD) {
        if (null === DD) return null;
        const JD = Object.entries(DD),
          FD = JD.filter((DD => {
            let [, JD] = DD;
            return void 0 !== JD
          }));
        if (FD.length === JD.length) return DD;
        const kD = Object.fromEntries(FD),
          sD = Object.keys(DD).filter((DD => !Object.hasOwn(kD, DD)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sD.join(", ")}`), kD
      }(DD)), [DD])
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);