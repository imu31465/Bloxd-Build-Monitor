export const id = 331;
export const ids = [331];
export const modules = {
  42299: (II, JI, iI) => {
    iI.d(JI, {
      b: () => uI,
      d: () => wI
    });
    var pI = iI(2048),
      rI = iI(2706),
      mI = iI(2679);
    const EI = 1e4;
    let gI = 0;

    function wI(II) {
      const JI = ++gI;
      return new Promise((iI => {
        const gI = JI => {
            wI(), clearTimeout(MI), !1 === (null === JI || void 0 === JI ? void 0 : JI.ok) && (0, pI.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: II.type
            }), iI(JI)
          },
          wI = rI.d.subscribe("lobbyManage", (II => {
            const iI = function(II, JI) {
              var iI;
              return null !== (iI = null === II || void 0 === II ? void 0 : II.results.find((II => II.requestId === JI))) && void 0 !== iI ? iI : null
            }(II, JI);
            null !== iI && gI(iI)
          })),
          MI = setTimeout((() => {
            gI(null)
          }), EI);
        mI.gameBridge.send("lobbyManage", {
          ...II,
          requestId: JI
        })
      }))
    }
    const MI = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class uI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wI;
        this.onChange = II, this.sendAction = JI, this.pending = new Map, this.statuses = new Map
      }
      send(II, JI, iI) {
        var pI;
        return this.statuses.delete(JI), this.pending.set(JI, (null !== (pI = this.pending.get(JI)) && void 0 !== pI ? pI : 0) + 1), this.sendAction(II).then((II => {
          var pI;
          const rI = null !== II && void 0 !== II ? II : {
              requestId: -1,
              ok: !1,
              message: MI
            },
            mI = (null !== (pI = this.pending.get(JI)) && void 0 !== pI ? pI : 1) - 1;
          mI > 0 ? this.pending.set(JI, mI) : this.pending.delete(JI);
          const EI = !rI.ok || rI.message.length > 0 ? rI.message : null === iI ? null : [iI];
          return null !== EI && this.statuses.set(JI, {
            ok: rI.ok,
            text: EI,
            until: Date.now() + 4e3
          }), this.onChange(), rI
        }))
      }
      show(II, JI) {
        this.statuses.set(II, {
          ...JI,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(II) {
        for (const [JI, iI] of this.statuses) iI.until <= II && this.statuses.delete(JI)
      }
      nextDeadline() {
        let II = null;
        for (const iI of this.statuses.values()) {
          var JI;
          II = Math.min(null !== (JI = II) && void 0 !== JI ? JI : 1 / 0, iI.until)
        }
        return II
      }
      statusOf(II, JI) {
        const iI = this.statuses.get(II);
        return !iI || iI.until <= JI ? null : {
          ok: iI.ok,
          text: iI.text
        }
      }
      isPending(II) {
        return this.pending.has(II)
      }
    }
  },
  42305: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      d: () => xI,
      g: () => uI,
      j: () => MI,
      m: () => EI,
      q: () => pI,
      s: () => mI
    });
    const pI = 2;

    function rI(II, JI, iI) {
      const pI = II.filter((II => II.name !== JI)),
        rI = pI.filter((II => "none" === II.role)).sort(((II, JI) => JI.at - II.at)),
        mI = pI.filter((II => "none" !== II.role)).sort(((II, JI) => iI.indexOf(II.role) - iI.indexOf(JI.role) || JI.at - II.at));
      return [...II.some((II => II.name === JI)) && null !== JI ? [JI] : [], ...[...rI, ...mI].map((II => II.name))]
    }

    function mI(II, JI) {
      const iI = II.banned.map((II => II.name)),
        pI = new Set(iI);
      return {
        here: rI(II.here, JI, II.roles.map((II => II.role))),
        away: II.away.filter((II => !pI.has(II.name))).map((II => II.name)),
        banned: iI
      }
    }

    function EI(II, JI, iI) {
      const pI = new Set([...II.here, ...II.away, ...II.banned]),
        rI = mI(JI, iI),
        EI = JI => {
          const iI = rI[JI].filter((II => !pI.has(II)));
          for (const II of iI) pI.add(II);
          return [...II[JI], ...iI]
        };
      return {
        here: EI("here"),
        away: EI("away"),
        banned: EI("banned")
      }
    }

    function gI(II, JI) {
      const iI = II.here.find((II => II.name === JI));
      if (iI) return {
        section: "here",
        player: iI
      };
      const pI = II.banned.find((II => II.name === JI));
      if (pI) return {
        section: "banned",
        bannedAt: pI.at
      };
      const rI = II.away.find((II => II.name === JI));
      return rI ? {
        section: "away",
        player: rI
      } : {
        section: "gone"
      }
    }
    const wI = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function MI(II) {
      const JI = II.can.roles.filter((JI => "none" !== JI || "none" !== II.role));
      return JI.some((JI => JI !== II.role)) ? JI : []
    }

    function uI(II, JI) {
      if ("banned" === II.section) return {
        ...wI,
        unban: !0
      };
      if ("gone" === II.section) return wI;
      const {
        player: iI
      } = II, pI = "here" === II.section, rI = MI(iI), mI = pI && JI && null !== iI.gamemode && iI.can.gamemode;
      return {
        gamemode: mI,
        roles: rI,
        fixedRole: 0 !== rI.length || "none" === iI.role && !mI ? null : iI.role,
        kick: pI && iI.can.kick,
        ban: iI.can.ban,
        unban: !1
      }
    }

    function xI(II, JI) {
      return II.here.filter((II => II.name !== JI && "none" === II.role && II.can.kick)).length
    }
  },
  42649: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      d: () => gI
    });
    var pI = iI(66),
      rI = iI(4376),
      mI = iI(42299);

    function EI() {
      const II = (0, rI.m)("lobbyManage"),
        [JI, iI] = (0, pI.useReducer)((II => II + 1), 0),
        [EI] = (0, pI.useState)((() => new mI.b(iI)));
      return (0, pI.useEffect)((() => {
        const II = EI.nextDeadline();
        if (null === II) return;
        const JI = setTimeout((() => {
          EI.expire(Date.now()), iI()
        }), Math.max(0, II - Date.now()));
        return () => {
          clearTimeout(JI)
        }
      })), (0, pI.useMemo)((() => null === II ? null : {
        state: II,
        send: (II, JI, pI) => {
          const rI = EI.send(II, JI, null !== pI && void 0 !== pI ? pI : null);
          return iI(), rI
        },
        statusOf: II => EI.statusOf(II, Date.now()),
        showStatus: (II, JI) => {
          EI.show(II, JI)
        },
        isPending: II => EI.isPending(II)
      }), [II, JI, EI])
    }

    function gI() {
      const [II, JI] = (0, pI.useState)(new Map);
      return {
        get: JI => II.get(JI),
        hold: (0, pI.useCallback)(((II, iI, pI) => {
          JI((JI => new Map(JI).set(II, iI))), pI.then((() => {
            JI((JI => {
              const iI = new Map(JI);
              return iI.delete(II), iI
            }))
          }))
        }), [])
      }
    }
  },
  42558: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(2346),
      gI = iI(2008),
      wI = iI(2021),
      MI = iI(1908),
      uI = iI(1453);

    function xI(II) {
      let {
        label: JI,
        icon: iI,
        placeholder: rI,
        onSubmit: xI
      } = II;
      const kI = (0, pI.useRef)(null),
        [eI, PI] = (0, pI.useState)(""),
        [DI, LI] = (0, pI.useState)("Enter"),
        [XI, HI] = (0, pI.useState)(null);
      (0, pI.useEffect)((() => {
        if ("Success" !== DI && "Error" !== DI) return;
        const II = setTimeout((() => {
          "Success" === DI && kI.current && (kI.current.value = "", PI("")), LI("Enter")
        }), "Success" === DI ? 1e3 : 4e3);
        return () => {
          clearTimeout(II)
        }
      }), [DI]);
      const qI = () => {
        const II = eI.trim();
        "" !== II && "Enter" === DI && (LI("Loading"), xI(II).then((II => {
          kI.current && ("error" in II ? null === II.error ? LI("Enter") : (HI(II.error), LI("Error")) : LI("Success"))
        })))
      };
      return (0, uI.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: II => {
          II.target === kI.current && "Escape" !== II.key && II.stopPropagation()
        },
        children: [(0, uI.jsxs)("div", {
          className: mI()("AddFriendBodyOverlay", `AddFriendBodyOverlay${DI}`),
          children: ["Loading" === DI && (0, uI.jsx)(wI.d, {}), "Success" === DI && (0, uI.jsx)(MI.d, {
            name: "check"
          }), "Error" === DI && XI]
        }), (0, uI.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, uI.jsx)(EI.e, {
            className: "PlayerSearchInput",
            domRef: kI,
            maxLength: 32,
            placeholderText: rI,
            ariaLabel: rI,
            stopPropagation: !1,
            onValueChange: II => {
              PI(II)
            },
            onEnter: qI
          }), (0, uI.jsxs)(gI.g, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== DI || "" === eI.trim(),
            onClick: qI,
            children: [(0, uI.jsx)(MI.d, {
              name: iI
            }), " ", JI]
          })]
        })]
      })
    }
  },
  42542: (II, JI, iI) => {
    iI.d(JI, {
      b: () => xI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1566),
      gI = iI(1908),
      wI = iI(1453);
    const MI = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      uI = ["unlisted", "public", "whitelist", "private"];

    function xI(II) {
      let {
        visibility: JI,
        onPick: iI
      } = II;
      const {
        t: rI
      } = (0, EI.D)(), xI = (0, pI.useRef)([]);
      return (0, wI.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": rI("worldSocial:whoCanJoin"),
        children: uI.map(((II, pI) => {
          const EI = II === JI;
          return (0, wI.jsxs)("button", {
            ref: II => {
              xI.current[pI] = II
            },
            type: "button",
            className: mI()("WorldSocialTile", {
              WorldSocialTileSelected: EI
            }),
            "aria-pressed": EI,
            tabIndex: EI ? 0 : -1,
            onKeyDown: II => {
              ((II, JI) => {
                const iI = "ArrowRight" === II.key || "ArrowDown" === II.key ? 1 : "ArrowLeft" === II.key || "ArrowUp" === II.key ? -1 : 0;
                var pI;
                0 !== iI && (II.preventDefault(), null === (pI = xI.current[(JI + iI + uI.length) % uI.length]) || void 0 === pI || pI.focus())
              })(II, pI)
            },
            onClick: () => {
              iI(II)
            },
            children: [(0, wI.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, wI.jsx)(gI.d, {
                name: MI[II]
              })
            }), (0, wI.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, wI.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: rI(`worldSocial:${II}`)
              }), (0, wI.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: rI(`worldSocial:${II}Description`)
              })]
            })]
          }, II)
        }))
      })
    }
  },
  42550: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI
    });
    var pI = iI(1566),
      rI = iI(5473),
      mI = iI(6857),
      EI = iI(1453);

    function gI(II) {
      let {
        Tx: JI,
        children: iI,
        ...gI
      } = II;
      const {
        t: wI
      } = (0, pI.D)();
      return (0, EI.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          JI.onChange(!JI.on)
        },
        children: (0, EI.jsx)(rI.f, {
          ...gI,
          opensProfileCard: !1,
          children: (0, EI.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: II => {
              II.stopPropagation()
            },
            children: [iI, (0, EI.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, EI.jsx)(mI.b, {
                checked: JI.on,
                disabled: !1,
                ariaLabel: wI("worldSocial:letJoin", {
                  playerName: gI.playerSocialPreview.name
                }),
                onChange: II => {
                  JI.onChange(II.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42538: (II, JI, iI) => {
    iI.d(JI, {
      e: () => LI
    });
    var pI = iI(66),
      rI = iI(1566),
      mI = iI(2253),
      EI = iI(114),
      gI = iI(12),
      wI = iI(2048),
      MI = iI(5520),
      uI = iI(6772),
      xI = iI(38810),
      kI = iI(2008),
      eI = iI(1908),
      PI = iI(1639),
      DI = iI(1453);

    function LI(II) {
      let {
        worldCode: JI,
        message: iI,
        discordInvite: LI
      } = II;
      const {
        t: XI
      } = (0, rI.D)(), {
        isTouchScreen: HI
      } = (0, gI.o)(["isTouchScreen"]), qI = EI.featureFlags.canUseInviteLinks, hI = (0, xI.g)(qI && null === iI), [ZI, KI] = (0, MI.g)(), yI = (0, pI.useRef)(null);
      if (null !== iI) return (0, DI.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, DI.jsx)(eI.d, {
          name: "lock"
        }), (0, DI.jsx)("span", {
          children: iI
        })]
      });
      const cI = qI ? hI : JI,
        nI = HI && qI && (0, MI.b)();
      return (0, DI.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!qI && (0, DI.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: XI("worldSocial:worldCode")
        }), (0, DI.jsx)(PI.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: yI,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== cI && void 0 !== cI ? cI : "",
          "aria-label": XI(qI ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: II => {
            II.currentTarget.select()
          }
        }), (0, DI.jsxs)(kI.g, {
          className: "WorldSocialCopy",
          disabled: null === cI,
          onClick: () => {
            null !== cI && (0, MI.f)(cI, {
              useShareSheet: nI,
              onOutcome: II => {
                if ((0, wI.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== II || qI ? II : "code"
                  }), "copied" === II) KI();
                else if ("failed" === II) {
                  var JI;
                  null === (JI = yI.current) || void 0 === JI || JI.focus(), mI.k.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, DI.jsx)(eI.d, {
            name: ZI ? "check" : nI ? "up-from-bracket" : "copy"
          }), " ", XI(ZI ? "general:copied" : nI ? "worldSocial:share" : "general:copy")]
        }), LI && (0, DI.jsxs)(kI.g, {
          className: "WorldSocialCopy",
          onClick: uI.openDiscordInvite,
          children: [(0, DI.jsx)(eI.d, {
            name: "user-plus"
          }), " ", XI("general:invite")]
        })]
      })
    }
  },
  42547: (II, JI, iI) => {
    iI.d(JI, {
      c: () => eI,
      e: () => kI,
      h: () => xI
    });
    var pI = iI(756),
      rI = iI(1566),
      mI = iI(2243),
      EI = iI(5473),
      gI = iI(5030),
      wI = iI(2008),
      MI = iI(42550),
      uI = iI(1453);

    function xI(II, JI) {
      var iI;
      return {
        isError: !1,
        name: II,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== JI && void 0 !== JI ? JI : {},
        nameColour: null !== (iI = null === JI || void 0 === JI ? void 0 : JI.nameColour) && void 0 !== iI ? iI : pI.e,
        location: {
          status: "offline"
        }
      }
    }

    function kI(II) {
      let {
        player: JI,
        isFriend: iI = !1,
        status: pI,
        showLocation: wI = void 0 === pI,
        Tx: xI,
        onSendFriendRequest: kI,
        actions: eI,
        zIndex: PI
      } = II;
      const {
        t: DI
      } = (0, rI.D)();
      let LI = pI;
      null !== xI && void 0 !== xI && xI.on && (LI = (0, uI.jsxs)(uI.Fragment, {
        children: [null !== pI && void 0 !== pI ? pI : (0, uI.jsx)(gI.b, {
          socialPreview: JI
        }), (0, uI.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", DI("worldSocial:canJoin")]
        })]
      }));
      const XI = {
        playerSocialPreview: JI,
        isFriend: iI,
        hideFriendBadge: !0,
        onFriendRemoved: iI ? II => {
          mI.d.removeFriendFromState(II)
        } : void 0,
        status: LI,
        showLocation: wI,
        onSendFriendRequest: kI,
        zIndex: PI
      };
      return xI ? (0, uI.jsx)(MI.d, {
        ...XI,
        Tx: xI,
        children: eI
      }) : (0, uI.jsx)(EI.f, {
        ...XI,
        opensProfileCard: !1,
        children: eI || void 0
      })
    }

    function eI(II) {
      let {
        row: JI,
        Tx: iI,
        canInvite: pI,
        invited: mI,
        onInvite: EI,
        zIndex: gI
      } = II;
      const {
        t: MI
      } = (0, rI.D)(), xI = "online" === JI.place ? wI.g : wI.k;
      return (0, uI.jsx)(kI, {
        player: JI.friend,
        isFriend: !0,
        status: "here" === JI.place ? MI("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Tx: iI,
        zIndex: gI,
        actions: pI && (0, uI.jsx)(xI, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: mI,
          onClick: EI,
          ariaLabel: `${MI("worldSocial:invite")} ${JI.friend.name}`,
          children: MI(mI ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42526: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      h: () => EI,
      l: () => MI
    });
    var pI = iI(66),
      rI = iI(3132),
      mI = iI(2253);

    function EI(II) {
      const JI = {
        lobbyName: II,
        answer: null,
        response: rI.d.getSocialSettings(II)
      };
      return JI.response.then((II => {
        JI.answer = II
      })), JI
    }
    const gI = new Map;

    function wI(II) {
      gI.set(II.lobbyName, II)
    }

    function MI(II) {
      const [JI] = (0, pI.useState)((() => function(II) {
        var JI;
        const iI = null !== (JI = gI.get(II)) && void 0 !== JI ? JI : null;
        return null !== iI && void 0 !== iI && iI.answer && "error" in iI.answer ? null : iI
      }(II))), [iI, EI] = (0, pI.useState)((() => null !== JI && void 0 !== JI && JI.answer && "settings" in JI.answer ? JI.answer.settings : null)), [wI, MI] = (0, pI.useState)(!0), [uI, xI] = (0, pI.useState)(null !== iI), kI = (0, pI.useRef)(iI);
      kI.current = iI;
      const eI = (0, pI.useRef)(0),
        PI = (0, pI.useRef)(0),
        DI = (0, pI.useRef)(!1),
        LI = (0, pI.useRef)(!0),
        XI = (0, pI.useCallback)((async JI => {
          const iI = ++eI.current,
            pI = await (null !== JI && void 0 !== JI ? JI : rI.d.getSocialSettings(II));
          LI.current && iI === eI.current && (xI(!0), MI(!1), "error" in pI || EI(pI.settings))
        }), [II]),
        HI = (0, pI.useCallback)((() => {
          MI(!0), XI()
        }), [XI]),
        qI = (0, pI.useCallback)((() => {
          PI.current > 0 ? DI.current = !0 : XI()
        }), [XI]);
      (0, pI.useEffect)((() => (LI.current = !0, gI.delete(II), MI(!0), XI(null === JI || void 0 === JI ? void 0 : JI.response), () => {
        LI.current = !1
      })), [XI, II, JI]);
      const hI = II => {
        eI.current++, MI(!1), kI.current = II, EI(II)
      };
      return {
        settings: iI,
        loading: wI,
        answered: uI,
        retry: HI,
        refresh: qI,
        change: async function(JI, iI) {
          let {
            quiet: pI = !1,
            onAnswer: EI
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const gI = kI.current;
          if (null === gI) return !1;
          hI(iI(gI)), PI.current > 0 && (DI.current = !0), PI.current++;
          const wI = await rI.d.setSocialSettings(II, JI);
          PI.current--;
          const MI = !("error" in wI);
          if (!LI.current) return MI;
          if (null === EI || void 0 === EI || EI(wI), pI);
          else if ("error" in wI) mI.k.showMessage({
            translationKey: wI.error
          });
          else
            for (const II of wI.notFound) mI.k.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: II
              }
            });
          if (PI.current > 0) return MI;
          const uI = DI.current;
          return DI.current = !1, !uI && "settings" in wI ? hI(wI.settings) : (uI || hI(gI), XI()), MI
        }
      }
    }
  },
  42530: (II, JI, iI) => {
    function pI(II, JI) {
      const iI = JI.toLowerCase();
      for (const pI of II)
        if (pI.toLowerCase() === iI) return !0;
      return !1
    }

    function rI(II, JI, iI) {
      const rI = [],
        mI = [],
        EI = [];
      for (const gI of II) !gI.isError && gI.name && ("inGame" === gI.location.status && gI.location.inLobbyName === JI || pI(iI, gI.name) ? mI.push({
        friend: gI,
        place: "here"
      }) : "offline" === gI.location.status ? EI.push({
        friend: gI,
        place: "offline"
      }) : rI.push({
        friend: gI,
        place: "online"
      }));
      return [...rI, ...mI, ...EI]
    }

    function mI(II, JI, iI) {
      const rI = [],
        mI = II.flatMap((II => "here" === II.place ? [II.friend.name] : []));
      for (const EI of [...mI, ...JI]) pI(rI, EI) || pI(iI, EI) || rI.push(EI);
      return rI
    }

    function EI(II, JI) {
      return null === II || void 0 === II || !II.canManage || pI(II.whitelist, JI) ? "none" : "whitelist" === II.visibility ? "required" : "quiet"
    }

    function gI(II) {
      if (null === II) return !0;
      const {
        visibility: JI
      } = II;
      return "public" === JI || "unlisted" === JI || "whitelist" === JI && II.canManage
    }

    function wI(II, JI, iI) {
      if (iI) {
        const iI = JI.filter((JI => !pI(II.whitelist, JI)));
        return {
          ...II,
          whitelist: [...II.whitelist, ...iI]
        }
      }
      return {
        ...II,
        whitelist: II.whitelist.filter((II => !pI(JI, II)))
      }
    }

    function MI(II, JI) {
      const iI = [];
      for (let pI = 0; pI < II.length; pI += JI) iI.push(II.slice(pI, pI + JI));
      return iI
    }
    iI.d(JI, {
      d: () => gI,
      e: () => mI,
      h: () => rI,
      j: () => pI,
      l: () => MI,
      p: () => EI,
      t: () => wI
    })
  },
  42792: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI
    });
    var pI = iI(66),
      rI = iI(4376);

    function mI() {
      const II = (0, rI.m)("lobbyLeaderboardInfo");
      return (0, pI.useMemo)((() => function(II) {
        if (null === II) return null;
        const JI = Object.entries(II),
          iI = JI.filter((II => {
            let [, JI] = II;
            return void 0 !== JI
          }));
        if (iI.length === JI.length) return II;
        const pI = Object.fromEntries(iI),
          rI = Object.keys(II).filter((II => !Object.hasOwn(pI, II)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${rI.join(", ")}`), pI
      }(II)), [II])
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);