export const id = 312;
export const ids = [312];
export const modules = {
  41540: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY,
      g: () => VY
    });
    var lY = bY(1932),
      HY = bY(2569),
      vY = bY(2547);
    const qY = 1e4;
    let BY = 0;

    function VY(YY) {
      const QY = ++BY;
      return new Promise((bY => {
        const BY = QY => {
            VY(), clearTimeout(yY), !1 === (null === QY || void 0 === QY ? void 0 : QY.ok) && (0, lY.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: YY.type
            }), bY(QY)
          },
          VY = HY.c.subscribe("lobbyManage", (YY => {
            const bY = function(YY, QY) {
              var bY;
              return null !== (bY = null === YY || void 0 === YY ? void 0 : YY.results.find((YY => YY.requestId === QY))) && void 0 !== bY ? bY : null
            }(YY, QY);
            null !== bY && BY(bY)
          })),
          yY = setTimeout((() => {
            BY(null)
          }), qY);
        vY.gameBridge.send("lobbyManage", {
          ...YY,
          requestId: QY
        })
      }))
    }
    const yY = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class pY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VY;
        this.onChange = YY, this.sendAction = QY, this.pending = new Map, this.statuses = new Map
      }
      send(YY, QY, bY) {
        var lY;
        return this.statuses.delete(QY), this.pending.set(QY, (null !== (lY = this.pending.get(QY)) && void 0 !== lY ? lY : 0) + 1), this.sendAction(YY).then((YY => {
          var lY;
          const HY = null !== YY && void 0 !== YY ? YY : {
              requestId: -1,
              ok: !1,
              message: yY
            },
            vY = (null !== (lY = this.pending.get(QY)) && void 0 !== lY ? lY : 1) - 1;
          vY > 0 ? this.pending.set(QY, vY) : this.pending.delete(QY);
          const qY = !HY.ok || HY.message.length > 0 ? HY.message : null === bY ? null : [bY];
          return null !== qY && this.statuses.set(QY, {
            ok: HY.ok,
            text: qY,
            until: Date.now() + 4e3
          }), this.onChange(), HY
        }))
      }
      show(YY, QY) {
        this.statuses.set(YY, {
          ...QY,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(YY) {
        for (const [QY, bY] of this.statuses) bY.until <= YY && this.statuses.delete(QY)
      }
      nextDeadline() {
        let YY = null;
        for (const bY of this.statuses.values()) {
          var QY;
          YY = Math.min(null !== (QY = YY) && void 0 !== QY ? QY : 1 / 0, bY.until)
        }
        return YY
      }
      statusOf(YY, QY) {
        const bY = this.statuses.get(YY);
        return !bY || bY.until <= QY ? null : {
          ok: bY.ok,
          text: bY.text
        }
      }
      isPending(YY) {
        return this.pending.has(YY)
      }
    }
  },
  41543: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      d: () => ZY,
      h: () => pY,
      l: () => yY,
      n: () => qY,
      o: () => lY,
      r: () => vY
    });
    const lY = 2;

    function HY(YY, QY, bY) {
      const lY = YY.filter((YY => YY.name !== QY)),
        HY = lY.filter((YY => "none" === YY.role)).sort(((YY, QY) => QY.at - YY.at)),
        vY = lY.filter((YY => "none" !== YY.role)).sort(((YY, QY) => bY.indexOf(YY.role) - bY.indexOf(QY.role) || QY.at - YY.at));
      return [...YY.some((YY => YY.name === QY)) && null !== QY ? [QY] : [], ...[...HY, ...vY].map((YY => YY.name))]
    }

    function vY(YY, QY) {
      const bY = YY.banned.map((YY => YY.name)),
        lY = new Set(bY);
      return {
        here: HY(YY.here, QY, YY.roles.map((YY => YY.role))),
        away: YY.away.filter((YY => !lY.has(YY.name))).map((YY => YY.name)),
        banned: bY
      }
    }

    function qY(YY, QY, bY) {
      const lY = new Set([...YY.here, ...YY.away, ...YY.banned]),
        HY = vY(QY, bY),
        qY = QY => {
          const bY = HY[QY].filter((YY => !lY.has(YY)));
          for (const YY of bY) lY.add(YY);
          return [...YY[QY], ...bY]
        };
      return {
        here: qY("here"),
        away: qY("away"),
        banned: qY("banned")
      }
    }

    function BY(YY, QY) {
      const bY = YY.here.find((YY => YY.name === QY));
      if (bY) return {
        section: "here",
        player: bY
      };
      const lY = YY.banned.find((YY => YY.name === QY));
      if (lY) return {
        section: "banned",
        bannedAt: lY.at
      };
      const HY = YY.away.find((YY => YY.name === QY));
      return HY ? {
        section: "away",
        player: HY
      } : {
        section: "gone"
      }
    }
    const VY = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function yY(YY) {
      const QY = YY.can.roles.filter((QY => "none" !== QY || "none" !== YY.role));
      return QY.some((QY => QY !== YY.role)) ? QY : []
    }

    function pY(YY, QY) {
      if ("banned" === YY.section) return {
        ...VY,
        unban: !0
      };
      if ("gone" === YY.section) return VY;
      const {
        player: bY
      } = YY, lY = "here" === YY.section, HY = yY(bY), vY = lY && QY && null !== bY.gamemode && bY.can.gamemode;
      return {
        gamemode: vY,
        roles: HY,
        fixedRole: 0 !== HY.length || "none" === bY.role && !vY ? null : bY.role,
        kick: lY && bY.can.kick,
        ban: bY.can.ban,
        unban: !1
      }
    }

    function ZY(YY, QY) {
      return YY.here.filter((YY => YY.name !== QY && "none" === YY.role && YY.can.kick)).length
    }
  },
  41816: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => ZY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(2213),
      BY = bY(1900),
      VY = bY(1914),
      yY = bY(1813),
      pY = bY(1418);

    function ZY(YY) {
      let {
        label: QY,
        icon: bY,
        placeholder: HY,
        onSubmit: ZY
      } = YY;
      const fY = (0, lY.useRef)(null),
        [CY, oY] = (0, lY.useState)(""),
        [FY, xY] = (0, lY.useState)("Enter"),
        [KY, eY] = (0, lY.useState)(null);
      (0, lY.useEffect)((() => {
        if ("Success" !== FY && "Error" !== FY) return;
        const YY = setTimeout((() => {
          "Success" === FY && fY.current && (fY.current.value = "", oY("")), xY("Enter")
        }), "Success" === FY ? 1e3 : 4e3);
        return () => {
          clearTimeout(YY)
        }
      }), [FY]);
      const DY = () => {
        const YY = CY.trim();
        "" !== YY && "Enter" === FY && (xY("Loading"), ZY(YY).then((YY => {
          fY.current && ("error" in YY ? null === YY.error ? xY("Enter") : (eY(YY.error), xY("Error")) : xY("Success"))
        })))
      };
      return (0, pY.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: YY => {
          YY.target === fY.current && "Escape" !== YY.key && YY.stopPropagation()
        },
        children: [(0, pY.jsxs)("div", {
          className: vY()("AddFriendBodyOverlay", `AddFriendBodyOverlay${FY}`),
          children: ["Loading" === FY && (0, pY.jsx)(VY.d, {}), "Success" === FY && (0, pY.jsx)(yY.e, {
            name: "check"
          }), "Error" === FY && KY]
        }), (0, pY.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, pY.jsx)(qY.b, {
            className: "PlayerSearchInput",
            domRef: fY,
            maxLength: 32,
            placeholderText: HY,
            ariaLabel: HY,
            stopPropagation: !1,
            onValueChange: YY => {
              oY(YY)
            },
            onEnter: DY
          }), (0, pY.jsxs)(BY.e, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== FY || "" === CY.trim(),
            onClick: DY,
            children: [(0, pY.jsx)(yY.e, {
              name: bY
            }), " ", QY]
          })]
        })]
      })
    }
  },
  41800: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => ZY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1517),
      BY = bY(1813),
      VY = bY(1418);
    const yY = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      pY = ["unlisted", "public", "whitelist", "private"];

    function ZY(YY) {
      let {
        visibility: QY,
        onPick: bY
      } = YY;
      const {
        t: HY
      } = (0, qY.B)(), ZY = (0, lY.useRef)([]);
      return (0, VY.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": HY("worldSocial:whoCanJoin"),
        children: pY.map(((YY, lY) => {
          const qY = YY === QY;
          return (0, VY.jsxs)("button", {
            ref: YY => {
              ZY.current[lY] = YY
            },
            type: "button",
            className: vY()("WorldSocialTile", {
              WorldSocialTileSelected: qY
            }),
            "aria-pressed": qY,
            tabIndex: qY ? 0 : -1,
            onKeyDown: YY => {
              ((YY, QY) => {
                const bY = "ArrowRight" === YY.key || "ArrowDown" === YY.key ? 1 : "ArrowLeft" === YY.key || "ArrowUp" === YY.key ? -1 : 0;
                var lY;
                0 !== bY && (YY.preventDefault(), null === (lY = ZY.current[(QY + bY + pY.length) % pY.length]) || void 0 === lY || lY.focus())
              })(YY, lY)
            },
            onClick: () => {
              bY(YY)
            },
            children: [(0, VY.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, VY.jsx)(BY.e, {
                name: yY[YY]
              })
            }), (0, VY.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, VY.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: HY(`worldSocial:${YY}`)
              }), (0, VY.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: HY(`worldSocial:${YY}Description`)
              })]
            })]
          }, YY)
        }))
      })
    }
  },
  41809: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY
    });
    var lY = bY(1517),
      HY = bY(5119),
      vY = bY(6488),
      qY = bY(1418);

    function BY(YY) {
      let {
        AZ: QY,
        children: bY,
        ...BY
      } = YY;
      const {
        t: VY
      } = (0, lY.B)();
      return (0, qY.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          QY.onChange(!QY.on)
        },
        children: (0, qY.jsx)(HY.e, {
          ...BY,
          opensProfileCard: !1,
          children: (0, qY.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: YY => {
              YY.stopPropagation()
            },
            children: [bY, (0, qY.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, qY.jsx)(vY.c, {
                checked: QY.on,
                disabled: !1,
                ariaLabel: VY("worldSocial:letJoin", {
                  playerName: BY.playerSocialPreview.name
                }),
                onChange: YY => {
                  QY.onChange(YY.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  41792: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => xY
    });
    var lY = bY(64),
      HY = bY(1517),
      vY = bY(2116),
      qY = bY(105),
      BY = bY(16),
      VY = bY(1932),
      yY = bY(5163),
      pY = bY(6394),
      ZY = bY(38144),
      fY = bY(1900),
      CY = bY(1813),
      oY = bY(1587),
      FY = bY(1418);

    function xY(YY) {
      let {
        worldCode: QY,
        message: bY,
        discordInvite: xY
      } = YY;
      const {
        t: KY
      } = (0, HY.B)(), {
        isTouchScreen: eY
      } = (0, BY.o)(["isTouchScreen"]), DY = qY.featureFlags.canUseInviteLinks, GY = (0, ZY.j)(DY && null === bY), [AY, LY] = (0, yY.j)(), mY = (0, lY.useRef)(null);
      if (null !== bY) return (0, FY.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, FY.jsx)(CY.e, {
          name: "lock"
        }), (0, FY.jsx)("span", {
          children: bY
        })]
      });
      const PY = DY ? GY : QY,
        rY = eY && DY && (0, yY.d)();
      return (0, FY.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!DY && (0, FY.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: KY("worldSocial:worldCode")
        }), (0, FY.jsx)(oY.c, {
          as: "input",
          level: 2,
          surface: "input",
          ref: mY,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== PY && void 0 !== PY ? PY : "",
          "aria-label": KY(DY ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: YY => {
            YY.currentTarget.select()
          }
        }), (0, FY.jsxs)(fY.e, {
          className: "WorldSocialCopy",
          disabled: null === PY,
          onClick: () => {
            null !== PY && (0, yY.g)(PY, {
              useShareSheet: rY,
              onOutcome: YY => {
                if ((0, VY.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== YY || DY ? YY : "code"
                  }), "copied" === YY) LY();
                else if ("failed" === YY) {
                  var QY;
                  null === (QY = mY.current) || void 0 === QY || QY.focus(), vY.j.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, FY.jsx)(CY.e, {
            name: AY ? "check" : rY ? "up-from-bracket" : "copy"
          }), " ", KY(AY ? "general:copied" : rY ? "worldSocial:share" : "general:copy")]
        }), xY && (0, FY.jsxs)(fY.e, {
          className: "WorldSocialCopy",
          onClick: pY.openDiscordInvite,
          children: [(0, FY.jsx)(CY.e, {
            name: "user-plus"
          }), " ", KY("general:invite")]
        })]
      })
    }
  },
  41802: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => CY,
      c: () => fY,
      d: () => ZY
    });
    var lY = bY(717),
      HY = bY(1517),
      vY = bY(2107),
      qY = bY(5119),
      BY = bY(4734),
      VY = bY(1900),
      yY = bY(41809),
      pY = bY(1418);

    function ZY(YY, QY) {
      var bY;
      return {
        isError: !1,
        name: YY,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== QY && void 0 !== QY ? QY : {},
        nameColour: null !== (bY = null === QY || void 0 === QY ? void 0 : QY.nameColour) && void 0 !== bY ? bY : lY.e,
        location: {
          status: "offline"
        }
      }
    }

    function fY(YY) {
      let {
        player: QY,
        isFriend: bY = !1,
        status: lY,
        showLocation: VY = void 0 === lY,
        AZ: ZY,
        onSendFriendRequest: fY,
        actions: CY,
        zIndex: oY
      } = YY;
      const {
        t: FY
      } = (0, HY.B)();
      let xY = lY;
      null !== ZY && void 0 !== ZY && ZY.on && (xY = (0, pY.jsxs)(pY.Fragment, {
        children: [null !== lY && void 0 !== lY ? lY : (0, pY.jsx)(BY.e, {
          socialPreview: QY
        }), (0, pY.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", FY("worldSocial:canJoin")]
        })]
      }));
      const KY = {
        playerSocialPreview: QY,
        isFriend: bY,
        hideFriendBadge: !0,
        onFriendRemoved: bY ? YY => {
          vY.b.removeFriendFromState(YY)
        } : void 0,
        status: xY,
        showLocation: VY,
        onSendFriendRequest: fY,
        zIndex: oY
      };
      return ZY ? (0, pY.jsx)(yY.e, {
        ...KY,
        AZ: ZY,
        children: CY
      }) : (0, pY.jsx)(qY.e, {
        ...KY,
        opensProfileCard: !1,
        children: CY || void 0
      })
    }

    function CY(YY) {
      let {
        row: QY,
        AZ: bY,
        canInvite: lY,
        invited: vY,
        onInvite: qY,
        zIndex: BY
      } = YY;
      const {
        t: yY
      } = (0, HY.B)(), ZY = "online" === QY.place ? VY.e : VY.g;
      return (0, pY.jsx)(fY, {
        player: QY.friend,
        isFriend: !0,
        status: "here" === QY.place ? yY("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        AZ: bY,
        zIndex: BY,
        actions: lY && (0, pY.jsx)(ZY, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: vY,
          onClick: qY,
          ariaLabel: `${yY("worldSocial:invite")} ${QY.friend.name}`,
          children: yY(vY ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  41780: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      f: () => qY,
      h: () => yY
    });
    var lY = bY(64),
      HY = bY(2953),
      vY = bY(2116);

    function qY(YY) {
      const QY = {
        lobbyName: YY,
        answer: null,
        response: HY.e.getSocialSettings(YY)
      };
      return QY.response.then((YY => {
        QY.answer = YY
      })), QY
    }
    const BY = new Map;

    function VY(YY) {
      BY.set(YY.lobbyName, YY)
    }

    function yY(YY) {
      const [QY] = (0, lY.useState)((() => function(YY) {
        var QY;
        const bY = null !== (QY = BY.get(YY)) && void 0 !== QY ? QY : null;
        return null !== bY && void 0 !== bY && bY.answer && "error" in bY.answer ? null : bY
      }(YY))), [bY, qY] = (0, lY.useState)((() => null !== QY && void 0 !== QY && QY.answer && "settings" in QY.answer ? QY.answer.settings : null)), [VY, yY] = (0, lY.useState)(!0), [pY, ZY] = (0, lY.useState)(null !== bY), fY = (0, lY.useRef)(bY);
      fY.current = bY;
      const CY = (0, lY.useRef)(0),
        oY = (0, lY.useRef)(0),
        FY = (0, lY.useRef)(!1),
        xY = (0, lY.useRef)(!0),
        KY = (0, lY.useCallback)((async QY => {
          const bY = ++CY.current,
            lY = await (null !== QY && void 0 !== QY ? QY : HY.e.getSocialSettings(YY));
          xY.current && bY === CY.current && (ZY(!0), yY(!1), "error" in lY || qY(lY.settings))
        }), [YY]),
        eY = (0, lY.useCallback)((() => {
          yY(!0), KY()
        }), [KY]),
        DY = (0, lY.useCallback)((() => {
          oY.current > 0 ? FY.current = !0 : KY()
        }), [KY]);
      (0, lY.useEffect)((() => (xY.current = !0, BY.delete(YY), yY(!0), KY(null === QY || void 0 === QY ? void 0 : QY.response), () => {
        xY.current = !1
      })), [KY, YY, QY]);
      const GY = YY => {
        CY.current++, yY(!1), fY.current = YY, qY(YY)
      };
      return {
        settings: bY,
        loading: VY,
        answered: pY,
        retry: eY,
        refresh: DY,
        change: async function(QY, bY) {
          let {
            quiet: lY = !1,
            onAnswer: qY
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const BY = fY.current;
          if (null === BY) return !1;
          GY(bY(BY)), oY.current > 0 && (FY.current = !0), oY.current++;
          const VY = await HY.e.setSocialSettings(YY, QY);
          oY.current--;
          const yY = !("error" in VY);
          if (!xY.current) return yY;
          if (null === qY || void 0 === qY || qY(VY), lY);
          else if ("error" in VY) vY.j.showMessage({
            translationKey: VY.error
          });
          else
            for (const YY of VY.notFound) vY.j.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: YY
              }
            });
          if (oY.current > 0) return yY;
          const pY = FY.current;
          return FY.current = !1, !pY && "settings" in VY ? GY(VY.settings) : (pY || GY(BY), KY()), yY
        }
      }
    }
  },
  41784: (YY, QY, bY) => {
    function lY(YY, QY) {
      const bY = QY.toLowerCase();
      for (const lY of YY)
        if (lY.toLowerCase() === bY) return !0;
      return !1
    }

    function HY(YY, QY, bY) {
      const HY = [],
        vY = [],
        qY = [];
      for (const BY of YY) !BY.isError && BY.name && ("inGame" === BY.location.status && BY.location.inLobbyName === QY || lY(bY, BY.name) ? vY.push({
        friend: BY,
        place: "here"
      }) : "offline" === BY.location.status ? qY.push({
        friend: BY,
        place: "offline"
      }) : HY.push({
        friend: BY,
        place: "online"
      }));
      return [...HY, ...vY, ...qY]
    }

    function vY(YY, QY, bY) {
      const HY = [],
        vY = YY.flatMap((YY => "here" === YY.place ? [YY.friend.name] : []));
      for (const qY of [...vY, ...QY]) lY(HY, qY) || lY(bY, qY) || HY.push(qY);
      return HY
    }

    function qY(YY, QY) {
      return null === YY || void 0 === YY || !YY.canManage || lY(YY.whitelist, QY) ? "none" : "whitelist" === YY.visibility ? "required" : "quiet"
    }

    function BY(YY) {
      if (null === YY) return !0;
      const {
        visibility: QY
      } = YY;
      return "public" === QY || "unlisted" === QY || "whitelist" === QY && YY.canManage
    }

    function VY(YY, QY, bY) {
      if (bY) {
        const bY = QY.filter((QY => !lY(YY.whitelist, QY)));
        return {
          ...YY,
          whitelist: [...YY.whitelist, ...bY]
        }
      }
      return {
        ...YY,
        whitelist: YY.whitelist.filter((YY => !lY(QY, YY)))
      }
    }

    function yY(YY, QY) {
      const bY = [];
      for (let lY = 0; lY < YY.length; lY += QY) bY.push(YY.slice(lY, lY + QY));
      return bY
    }
    bY.d(QY, {
      c: () => BY,
      f: () => vY,
      g: () => HY,
      i: () => lY,
      k: () => yY,
      n: () => qY,
      q: () => VY
    })
  },
  42036: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY
    });
    var lY = bY(64),
      HY = bY(4158);

    function vY() {
      const YY = (0, HY.k)("lobbyLeaderboardInfo");
      return (0, lY.useMemo)((() => function(YY) {
        if (null === YY) return null;
        const QY = Object.entries(YY),
          bY = QY.filter((YY => {
            let [, QY] = YY;
            return void 0 !== QY
          }));
        if (bY.length === QY.length) return YY;
        const lY = Object.fromEntries(bY),
          HY = Object.keys(YY).filter((YY => !Object.hasOwn(lY, YY)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${HY.join(", ")}`), lY
      }(YY)), [YY])
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);