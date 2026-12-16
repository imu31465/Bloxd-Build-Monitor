export const id = 331;
export const ids = [331];
export const modules = {
  41830: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw,
      g: () => ow
    });
    var Fw = Uw(1972),
      Dw = Uw(2654),
      uw = Uw(2629);
    const jw = 1e4;
    let pw = 0;

    function ow(ww) {
      const Pw = ++pw;
      return new Promise((Uw => {
        const pw = Pw => {
            ow(), clearTimeout(Lw), !1 === (null === Pw || void 0 === Pw ? void 0 : Pw.ok) && (0, Fw.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ww.type
            }), Uw(Pw)
          },
          ow = Dw.b.subscribe("lobbyManage", (ww => {
            const Uw = function(ww, Pw) {
              var Uw;
              return null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.results.find((ww => ww.requestId === Pw))) && void 0 !== Uw ? Uw : null
            }(ww, Pw);
            null !== Uw && pw(Uw)
          })),
          Lw = setTimeout((() => {
            pw(null)
          }), jw);
        uw.gameBridge.send("lobbyManage", {
          ...ww,
          requestId: Pw
        })
      }))
    }
    const Lw = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Kw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow;
        this.onChange = ww, this.sendAction = Pw, this.pending = new Map, this.statuses = new Map
      }
      send(ww, Pw, Uw) {
        var Fw;
        return this.statuses.delete(Pw), this.pending.set(Pw, (null !== (Fw = this.pending.get(Pw)) && void 0 !== Fw ? Fw : 0) + 1), this.sendAction(ww).then((ww => {
          var Fw;
          const Dw = null !== ww && void 0 !== ww ? ww : {
              requestId: -1,
              ok: !1,
              message: Lw
            },
            uw = (null !== (Fw = this.pending.get(Pw)) && void 0 !== Fw ? Fw : 1) - 1;
          uw > 0 ? this.pending.set(Pw, uw) : this.pending.delete(Pw);
          const jw = !Dw.ok || Dw.message.length > 0 ? Dw.message : null === Uw ? null : [Uw];
          return null !== jw && this.statuses.set(Pw, {
            ok: Dw.ok,
            text: jw,
            until: Date.now() + 4e3
          }), this.onChange(), Dw
        }))
      }
      show(ww, Pw) {
        this.statuses.set(ww, {
          ...Pw,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ww) {
        for (const [Pw, Uw] of this.statuses) Uw.until <= ww && this.statuses.delete(Pw)
      }
      nextDeadline() {
        let ww = null;
        for (const Uw of this.statuses.values()) {
          var Pw;
          ww = Math.min(null !== (Pw = ww) && void 0 !== Pw ? Pw : 1 / 0, Uw.until)
        }
        return ww
      }
      statusOf(ww, Pw) {
        const Uw = this.statuses.get(ww);
        return !Uw || Uw.until <= Pw ? null : {
          ok: Uw.ok,
          text: Uw.text
        }
      }
      isPending(ww) {
        return this.pending.has(ww)
      }
    }
  },
  41836: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      c: () => tw,
      g: () => Kw,
      h: () => Lw,
      j: () => jw,
      n: () => Fw,
      p: () => uw
    });
    const Fw = 2;

    function Dw(ww, Pw, Uw) {
      const Fw = ww.filter((ww => ww.name !== Pw)),
        Dw = Fw.filter((ww => "none" === ww.role)).sort(((ww, Pw) => Pw.at - ww.at)),
        uw = Fw.filter((ww => "none" !== ww.role)).sort(((ww, Pw) => Uw.indexOf(ww.role) - Uw.indexOf(Pw.role) || Pw.at - ww.at));
      return [...ww.some((ww => ww.name === Pw)) && null !== Pw ? [Pw] : [], ...[...Dw, ...uw].map((ww => ww.name))]
    }

    function uw(ww, Pw) {
      const Uw = ww.banned.map((ww => ww.name)),
        Fw = new Set(Uw);
      return {
        here: Dw(ww.here, Pw, ww.roles.map((ww => ww.role))),
        away: ww.away.filter((ww => !Fw.has(ww.name))).map((ww => ww.name)),
        banned: Uw
      }
    }

    function jw(ww, Pw, Uw) {
      const Fw = new Set([...ww.here, ...ww.away, ...ww.banned]),
        Dw = uw(Pw, Uw),
        jw = Pw => {
          const Uw = Dw[Pw].filter((ww => !Fw.has(ww)));
          for (const ww of Uw) Fw.add(ww);
          return [...ww[Pw], ...Uw]
        };
      return {
        here: jw("here"),
        away: jw("away"),
        banned: jw("banned")
      }
    }

    function pw(ww, Pw) {
      const Uw = ww.here.find((ww => ww.name === Pw));
      if (Uw) return {
        section: "here",
        player: Uw
      };
      const Fw = ww.banned.find((ww => ww.name === Pw));
      if (Fw) return {
        section: "banned",
        bannedAt: Fw.at
      };
      const Dw = ww.away.find((ww => ww.name === Pw));
      return Dw ? {
        section: "away",
        player: Dw
      } : {
        section: "gone"
      }
    }
    const ow = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Lw(ww) {
      const Pw = ww.can.roles.filter((Pw => "none" !== Pw || "none" !== ww.role));
      return Pw.some((Pw => Pw !== ww.role)) ? Pw : []
    }

    function Kw(ww, Pw) {
      if ("banned" === ww.section) return {
        ...ow,
        unban: !0
      };
      if ("gone" === ww.section) return ow;
      const {
        player: Uw
      } = ww, Fw = "here" === ww.section, Dw = Lw(Uw), uw = Fw && Pw && null !== Uw.gamemode && Uw.can.gamemode;
      return {
        gamemode: uw,
        roles: Dw,
        fixedRole: 0 !== Dw.length || "none" === Uw.role && !uw ? null : Uw.role,
        kick: Fw && Uw.can.kick,
        ban: Uw.can.ban,
        unban: !1
      }
    }

    function tw(ww, Pw) {
      return ww.here.filter((ww => ww.name !== Pw && "none" === ww.role && ww.can.kick)).length
    }
  },
  42186: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      d: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(4325),
      uw = Uw(41830);

    function jw() {
      const ww = (0, Dw.n)("lobbyManage"),
        [Pw, Uw] = (0, Fw.useReducer)((ww => ww + 1), 0),
        [jw] = (0, Fw.useState)((() => new uw.d(Uw)));
      return (0, Fw.useEffect)((() => {
        const ww = jw.nextDeadline();
        if (null === ww) return;
        const Pw = setTimeout((() => {
          jw.expire(Date.now()), Uw()
        }), Math.max(0, ww - Date.now()));
        return () => {
          clearTimeout(Pw)
        }
      })), (0, Fw.useMemo)((() => null === ww ? null : {
        state: ww,
        send: (ww, Pw, Fw) => {
          const Dw = jw.send(ww, Pw, null !== Fw && void 0 !== Fw ? Fw : null);
          return Uw(), Dw
        },
        statusOf: ww => jw.statusOf(ww, Date.now()),
        showStatus: (ww, Pw) => {
          jw.show(ww, Pw)
        },
        isPending: ww => jw.isPending(ww)
      }), [ww, Pw, jw])
    }

    function pw() {
      const [ww, Pw] = (0, Fw.useState)(new Map);
      return {
        get: Pw => ww.get(Pw),
        hold: (0, Fw.useCallback)(((ww, Uw, Fw) => {
          Pw((Pw => new Map(Pw).set(ww, Uw))), Fw.then((() => {
            Pw((Pw => {
              const Uw = new Map(Pw);
              return Uw.delete(ww), Uw
            }))
          }))
        }), [])
      }
    }
  },
  42092: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => tw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(2289),
      pw = Uw(1943),
      ow = Uw(1951),
      Lw = Uw(1853),
      Kw = Uw(1428);

    function tw(ww) {
      let {
        label: Pw,
        icon: Uw,
        placeholder: Dw,
        onSubmit: tw
      } = ww;
      const ew = (0, Fw.useRef)(null),
        [Qw, hw] = (0, Fw.useState)(""),
        [Ew, Zw] = (0, Fw.useState)("Enter"),
        [gw, Ww] = (0, Fw.useState)(null);
      (0, Fw.useEffect)((() => {
        if ("Success" !== Ew && "Error" !== Ew) return;
        const ww = setTimeout((() => {
          "Success" === Ew && ew.current && (ew.current.value = "", hw("")), Zw("Enter")
        }), "Success" === Ew ? 1e3 : 4e3);
        return () => {
          clearTimeout(ww)
        }
      }), [Ew]);
      const nw = () => {
        const ww = Qw.trim();
        "" !== ww && "Enter" === Ew && (Zw("Loading"), tw(ww).then((ww => {
          ew.current && ("error" in ww ? null === ww.error ? Zw("Enter") : (Ww(ww.error), Zw("Error")) : Zw("Success"))
        })))
      };
      return (0, Kw.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ww => {
          ww.target === ew.current && "Escape" !== ww.key && ww.stopPropagation()
        },
        children: [(0, Kw.jsxs)("div", {
          className: uw()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Ew}`),
          children: ["Loading" === Ew && (0, Kw.jsx)(ow.d, {}), "Success" === Ew && (0, Kw.jsx)(Lw.b, {
            name: "check"
          }), "Error" === Ew && gw]
        }), (0, Kw.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Kw.jsx)(jw.e, {
            className: "PlayerSearchInput",
            domRef: ew,
            maxLength: 32,
            placeholderText: Dw,
            ariaLabel: Dw,
            stopPropagation: !1,
            onValueChange: ww => {
              hw(ww)
            },
            onEnter: nw
          }), (0, Kw.jsxs)(pw.g, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Ew || "" === Qw.trim(),
            onClick: nw,
            children: [(0, Kw.jsx)(Lw.b, {
              name: Uw
            }), " ", Pw]
          })]
        })]
      })
    }
  },
  42079: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => tw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1527),
      pw = Uw(1853),
      ow = Uw(1428);
    const Lw = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Kw = ["unlisted", "public", "whitelist", "private"];

    function tw(ww) {
      let {
        visibility: Pw,
        onPick: Uw
      } = ww;
      const {
        t: Dw
      } = (0, jw.F)(), tw = (0, Fw.useRef)([]);
      return (0, ow.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Dw("worldSocial:whoCanJoin"),
        children: Kw.map(((ww, Fw) => {
          const jw = ww === Pw;
          return (0, ow.jsxs)("button", {
            ref: ww => {
              tw.current[Fw] = ww
            },
            type: "button",
            className: uw()("WorldSocialTile", {
              WorldSocialTileSelected: jw
            }),
            "aria-pressed": jw,
            tabIndex: jw ? 0 : -1,
            onKeyDown: ww => {
              ((ww, Pw) => {
                const Uw = "ArrowRight" === ww.key || "ArrowDown" === ww.key ? 1 : "ArrowLeft" === ww.key || "ArrowUp" === ww.key ? -1 : 0;
                var Fw;
                0 !== Uw && (ww.preventDefault(), null === (Fw = tw.current[(Pw + Uw + Kw.length) % Kw.length]) || void 0 === Fw || Fw.focus())
              })(ww, Fw)
            },
            onClick: () => {
              Uw(ww)
            },
            children: [(0, ow.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, ow.jsx)(pw.b, {
                name: Lw[ww]
              })
            }), (0, ow.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, ow.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Dw(`worldSocial:${ww}`)
              }), (0, ow.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Dw(`worldSocial:${ww}Description`)
              })]
            })]
          }, ww)
        }))
      })
    }
  },
  42086: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw
    });
    var Fw = Uw(1527),
      Dw = Uw(5353),
      uw = Uw(6783),
      jw = Uw(1428);

    function pw(ww) {
      let {
        yt: Pw,
        children: Uw,
        ...pw
      } = ww;
      const {
        t: ow
      } = (0, Fw.F)();
      return (0, jw.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Pw.onChange(!Pw.on)
        },
        children: (0, jw.jsx)(Dw.e, {
          ...pw,
          opensProfileCard: !1,
          children: (0, jw.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ww => {
              ww.stopPropagation()
            },
            children: [Uw, (0, jw.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, jw.jsx)(uw.b, {
                checked: Pw.on,
                disabled: !1,
                ariaLabel: ow("worldSocial:letJoin", {
                  playerName: pw.playerSocialPreview.name
                }),
                onChange: ww => {
                  Pw.onChange(ww.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42075: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw
    });
    var Fw = Uw(76),
      Dw = Uw(1527),
      uw = Uw(2191),
      jw = Uw(127),
      pw = Uw(18),
      ow = Uw(1972),
      Lw = Uw(5399),
      Kw = Uw(6685),
      tw = Uw(38438),
      ew = Uw(1943),
      Qw = Uw(1853),
      hw = Uw(1597),
      Ew = Uw(1428);

    function Zw(ww) {
      let {
        worldCode: Pw,
        message: Uw,
        discordInvite: Zw
      } = ww;
      const {
        t: gw
      } = (0, Dw.F)(), {
        isTouchScreen: Ww
      } = (0, pw.p)(["isTouchScreen"]), nw = jw.featureFlags.canUseInviteLinks, sw = (0, tw.e)(nw && null === Uw), [aw, Aw] = (0, Lw.h)(), lw = (0, Fw.useRef)(null);
      if (null !== Uw) return (0, Ew.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Ew.jsx)(Qw.b, {
          name: "lock"
        }), (0, Ew.jsx)("span", {
          children: Uw
        })]
      });
      const dw = nw ? sw : Pw,
        Hw = Ww && nw && (0, Lw.b)();
      return (0, Ew.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!nw && (0, Ew.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: gw("worldSocial:worldCode")
        }), (0, Ew.jsx)(hw.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: lw,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== dw && void 0 !== dw ? dw : "",
          "aria-label": gw(nw ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ww => {
            ww.currentTarget.select()
          }
        }), (0, Ew.jsxs)(ew.g, {
          className: "WorldSocialCopy",
          disabled: null === dw,
          onClick: () => {
            null !== dw && (0, Lw.e)(dw, {
              useShareSheet: Hw,
              onOutcome: ww => {
                if ((0, ow.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== ww || nw ? ww : "code"
                  }), "copied" === ww) Aw();
                else if ("failed" === ww) {
                  var Pw;
                  null === (Pw = lw.current) || void 0 === Pw || Pw.focus(), uw.d.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, Ew.jsx)(Qw.b, {
            name: aw ? "check" : Hw ? "up-from-bracket" : "copy"
          }), " ", gw(aw ? "general:copied" : Hw ? "worldSocial:share" : "general:copy")]
        }), Zw && (0, Ew.jsxs)(ew.g, {
          className: "WorldSocialCopy",
          onClick: Kw.openDiscordInvite,
          children: [(0, Ew.jsx)(Qw.b, {
            name: "user-plus"
          }), " ", gw("general:invite")]
        })]
      })
    }
  },
  42084: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Qw,
      e: () => ew,
      h: () => tw
    });
    var Fw = Uw(769),
      Dw = Uw(1527),
      uw = Uw(2180),
      jw = Uw(5353),
      pw = Uw(4950),
      ow = Uw(1943),
      Lw = Uw(42086),
      Kw = Uw(1428);

    function tw(ww, Pw) {
      var Uw;
      return {
        isError: !1,
        name: ww,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Pw && void 0 !== Pw ? Pw : {},
        nameColour: null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.nameColour) && void 0 !== Uw ? Uw : Fw.d,
        location: {
          status: "offline"
        }
      }
    }

    function ew(ww) {
      let {
        player: Pw,
        isFriend: Uw = !1,
        status: Fw,
        showLocation: ow = void 0 === Fw,
        yt: tw,
        onSendFriendRequest: ew,
        actions: Qw,
        zIndex: hw
      } = ww;
      const {
        t: Ew
      } = (0, Dw.F)();
      let Zw = Fw;
      null !== tw && void 0 !== tw && tw.on && (Zw = (0, Kw.jsxs)(Kw.Fragment, {
        children: [null !== Fw && void 0 !== Fw ? Fw : (0, Kw.jsx)(pw.b, {
          socialPreview: Pw
        }), (0, Kw.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Ew("worldSocial:canJoin")]
        })]
      }));
      const gw = {
        playerSocialPreview: Pw,
        isFriend: Uw,
        hideFriendBadge: !0,
        onFriendRemoved: Uw ? ww => {
          uw.d.removeFriendFromState(ww)
        } : void 0,
        status: Zw,
        showLocation: ow,
        onSendFriendRequest: ew,
        zIndex: hw
      };
      return tw ? (0, Kw.jsx)(Lw.b, {
        ...gw,
        yt: tw,
        children: Qw
      }) : (0, Kw.jsx)(jw.e, {
        ...gw,
        opensProfileCard: !1,
        children: Qw || void 0
      })
    }

    function Qw(ww) {
      let {
        row: Pw,
        yt: Uw,
        canInvite: Fw,
        invited: uw,
        onInvite: jw,
        zIndex: pw
      } = ww;
      const {
        t: Lw
      } = (0, Dw.F)(), tw = "online" === Pw.place ? ow.g : ow.k;
      return (0, Kw.jsx)(ew, {
        player: Pw.friend,
        isFriend: !0,
        status: "here" === Pw.place ? Lw("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        yt: Uw,
        zIndex: pw,
        actions: Fw && (0, Kw.jsx)(tw, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: uw,
          onClick: jw,
          ariaLabel: `${Lw("worldSocial:invite")} ${Pw.friend.name}`,
          children: Lw(uw ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42064: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      f: () => jw,
      j: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(3096),
      uw = Uw(2191);

    function jw(ww) {
      const Pw = {
        lobbyName: ww,
        answer: null,
        response: Dw.d.getSocialSettings(ww)
      };
      return Pw.response.then((ww => {
        Pw.answer = ww
      })), Pw
    }
    const pw = new Map;

    function ow(ww) {
      pw.set(ww.lobbyName, ww)
    }

    function Lw(ww) {
      const [Pw] = (0, Fw.useState)((() => function(ww) {
        var Pw;
        const Uw = null !== (Pw = pw.get(ww)) && void 0 !== Pw ? Pw : null;
        return null !== Uw && void 0 !== Uw && Uw.answer && "error" in Uw.answer ? null : Uw
      }(ww))), [Uw, jw] = (0, Fw.useState)((() => null !== Pw && void 0 !== Pw && Pw.answer && "settings" in Pw.answer ? Pw.answer.settings : null)), [ow, Lw] = (0, Fw.useState)(!0), [Kw, tw] = (0, Fw.useState)(null !== Uw), ew = (0, Fw.useRef)(Uw);
      ew.current = Uw;
      const Qw = (0, Fw.useRef)(0),
        hw = (0, Fw.useRef)(0),
        Ew = (0, Fw.useRef)(!1),
        Zw = (0, Fw.useRef)(!0),
        gw = (0, Fw.useCallback)((async Pw => {
          const Uw = ++Qw.current,
            Fw = await (null !== Pw && void 0 !== Pw ? Pw : Dw.d.getSocialSettings(ww));
          Zw.current && Uw === Qw.current && (tw(!0), Lw(!1), "error" in Fw || jw(Fw.settings))
        }), [ww]),
        Ww = (0, Fw.useCallback)((() => {
          Lw(!0), gw()
        }), [gw]),
        nw = (0, Fw.useCallback)((() => {
          hw.current > 0 ? Ew.current = !0 : gw()
        }), [gw]);
      (0, Fw.useEffect)((() => (Zw.current = !0, pw.delete(ww), Lw(!0), gw(null === Pw || void 0 === Pw ? void 0 : Pw.response), () => {
        Zw.current = !1
      })), [gw, ww, Pw]);
      const sw = ww => {
        Qw.current++, Lw(!1), ew.current = ww, jw(ww)
      };
      return {
        settings: Uw,
        loading: ow,
        answered: Kw,
        retry: Ww,
        refresh: nw,
        change: async function(Pw, Uw) {
          let {
            quiet: Fw = !1,
            onAnswer: jw
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const pw = ew.current;
          if (null === pw) return !1;
          sw(Uw(pw)), hw.current > 0 && (Ew.current = !0), hw.current++;
          const ow = await Dw.d.setSocialSettings(ww, Pw);
          hw.current--;
          const Lw = !("error" in ow);
          if (!Zw.current) return Lw;
          if (null === jw || void 0 === jw || jw(ow), Fw);
          else if ("error" in ow) uw.d.showMessage({
            translationKey: ow.error
          });
          else
            for (const ww of ow.notFound) uw.d.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ww
              }
            });
          if (hw.current > 0) return Lw;
          const Kw = Ew.current;
          return Ew.current = !1, !Kw && "settings" in ow ? sw(ow.settings) : (Kw || sw(pw), gw()), Lw
        }
      }
    }
  },
  42068: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      const Uw = Pw.toLowerCase();
      for (const Fw of ww)
        if (Fw.toLowerCase() === Uw) return !0;
      return !1
    }

    function Dw(ww, Pw, Uw) {
      const Dw = [],
        uw = [],
        jw = [];
      for (const pw of ww) !pw.isError && pw.name && ("inGame" === pw.location.status && pw.location.inLobbyName === Pw || Fw(Uw, pw.name) ? uw.push({
        friend: pw,
        place: "here"
      }) : "offline" === pw.location.status ? jw.push({
        friend: pw,
        place: "offline"
      }) : Dw.push({
        friend: pw,
        place: "online"
      }));
      return [...Dw, ...uw, ...jw]
    }

    function uw(ww, Pw, Uw) {
      const Dw = [],
        uw = ww.flatMap((ww => "here" === ww.place ? [ww.friend.name] : []));
      for (const jw of [...uw, ...Pw]) Fw(Dw, jw) || Fw(Uw, jw) || Dw.push(jw);
      return Dw
    }

    function jw(ww, Pw) {
      return null === ww || void 0 === ww || !ww.canManage || Fw(ww.whitelist, Pw) ? "none" : "whitelist" === ww.visibility ? "required" : "quiet"
    }

    function pw(ww) {
      if (null === ww) return !0;
      const {
        visibility: Pw
      } = ww;
      return "public" === Pw || "unlisted" === Pw || "whitelist" === Pw && ww.canManage
    }

    function ow(ww, Pw, Uw) {
      if (Uw) {
        const Uw = Pw.filter((Pw => !Fw(ww.whitelist, Pw)));
        return {
          ...ww,
          whitelist: [...ww.whitelist, ...Uw]
        }
      }
      return {
        ...ww,
        whitelist: ww.whitelist.filter((ww => !Fw(Pw, ww)))
      }
    }

    function Lw(ww, Pw) {
      const Uw = [];
      for (let Fw = 0; Fw < ww.length; Fw += Pw) Uw.push(ww.slice(Fw, Fw + Pw));
      return Uw
    }
    Uw.d(Pw, {
      d: () => pw,
      h: () => uw,
      k: () => Dw,
      m: () => Fw,
      q: () => Lw,
      t: () => jw,
      w: () => ow
    })
  },
  42349: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(4325);

    function uw() {
      const ww = (0, Dw.n)("lobbyLeaderboardInfo");
      return (0, Fw.useMemo)((() => function(ww) {
        if (null === ww) return null;
        const Pw = Object.entries(ww),
          Uw = Pw.filter((ww => {
            let [, Pw] = ww;
            return void 0 !== Pw
          }));
        if (Uw.length === Pw.length) return ww;
        const Fw = Object.fromEntries(Uw),
          Dw = Object.keys(ww).filter((ww => !Object.hasOwn(Fw, ww)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Dw.join(", ")}`), Fw
      }(ww)), [ww])
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);