export const id = 312;
export const ids = [312];
export const modules = {
  41202: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      f: () => BO
    });
    var kO = EO(1787),
      LO = EO(2463),
      zO = EO(2436);
    const nO = 1e4;
    let dO = 0;

    function BO(OO) {
      const yO = ++dO;
      return new Promise((EO => {
        const dO = yO => {
            BO(), clearTimeout(HO), !1 === (null === yO || void 0 === yO ? void 0 : yO.ok) && (0, kO.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: OO.type
            }), EO(yO)
          },
          BO = LO.e.subscribe("lobbyManage", (OO => {
            const EO = function(OO, yO) {
              var EO;
              return null !== (EO = null === OO || void 0 === OO ? void 0 : OO.results.find((OO => OO.requestId === yO))) && void 0 !== EO ? EO : null
            }(OO, yO);
            null !== EO && dO(EO)
          })),
          HO = setTimeout((() => {
            dO(null)
          }), nO);
        zO.gameBridge.send("lobbyManage", {
          ...OO,
          requestId: yO
        })
      }))
    }
    const HO = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class QO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BO;
        this.onChange = OO, this.sendAction = yO, this.pending = new Map, this.statuses = new Map
      }
      send(OO, yO, EO) {
        var kO;
        return this.statuses.delete(yO), this.pending.set(yO, (null !== (kO = this.pending.get(yO)) && void 0 !== kO ? kO : 0) + 1), this.sendAction(OO).then((OO => {
          var kO;
          const LO = null !== OO && void 0 !== OO ? OO : {
              requestId: -1,
              ok: !1,
              message: HO
            },
            zO = (null !== (kO = this.pending.get(yO)) && void 0 !== kO ? kO : 1) - 1;
          zO > 0 ? this.pending.set(yO, zO) : this.pending.delete(yO);
          const nO = !LO.ok || LO.message.length > 0 ? LO.message : null === EO ? null : [EO];
          return null !== nO && this.statuses.set(yO, {
            ok: LO.ok,
            text: nO,
            until: Date.now() + 4e3
          }), this.onChange(), LO
        }))
      }
      show(OO, yO) {
        this.statuses.set(OO, {
          ...yO,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(OO) {
        for (const [yO, EO] of this.statuses) EO.until <= OO && this.statuses.delete(yO)
      }
      nextDeadline() {
        let OO = null;
        for (const EO of this.statuses.values()) {
          var yO;
          OO = Math.min(null !== (yO = OO) && void 0 !== yO ? yO : 1 / 0, EO.until)
        }
        return OO
      }
      statusOf(OO, yO) {
        const EO = this.statuses.get(OO);
        return !EO || EO.until <= yO ? null : {
          ok: EO.ok,
          text: EO.text
        }
      }
      isPending(OO) {
        return this.pending.has(OO)
      }
    }
  },
  41211: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      f: () => hO,
      g: () => QO,
      k: () => HO,
      m: () => nO,
      o: () => kO,
      s: () => zO
    });
    const kO = 2;

    function LO(OO, yO, EO) {
      const kO = OO.filter((OO => OO.name !== yO)),
        LO = kO.filter((OO => "none" === OO.role)).sort(((OO, yO) => yO.at - OO.at)),
        zO = kO.filter((OO => "none" !== OO.role)).sort(((OO, yO) => EO.indexOf(OO.role) - EO.indexOf(yO.role) || yO.at - OO.at));
      return [...OO.some((OO => OO.name === yO)) && null !== yO ? [yO] : [], ...[...LO, ...zO].map((OO => OO.name))]
    }

    function zO(OO, yO) {
      const EO = OO.banned.map((OO => OO.name)),
        kO = new Set(EO);
      return {
        here: LO(OO.here, yO, OO.roles.map((OO => OO.role))),
        away: OO.away.filter((OO => !kO.has(OO.name))).map((OO => OO.name)),
        banned: EO
      }
    }

    function nO(OO, yO, EO) {
      const kO = new Set([...OO.here, ...OO.away, ...OO.banned]),
        LO = zO(yO, EO),
        nO = yO => {
          const EO = LO[yO].filter((OO => !kO.has(OO)));
          for (const OO of EO) kO.add(OO);
          return [...OO[yO], ...EO]
        };
      return {
        here: nO("here"),
        away: nO("away"),
        banned: nO("banned")
      }
    }

    function dO(OO, yO) {
      const EO = OO.here.find((OO => OO.name === yO));
      if (EO) return {
        section: "here",
        player: EO
      };
      const kO = OO.banned.find((OO => OO.name === yO));
      if (kO) return {
        section: "banned",
        bannedAt: kO.at
      };
      const LO = OO.away.find((OO => OO.name === yO));
      return LO ? {
        section: "away",
        player: LO
      } : {
        section: "gone"
      }
    }
    const BO = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function HO(OO) {
      const yO = OO.can.roles.filter((yO => "none" !== yO || "none" !== OO.role));
      return yO.some((yO => yO !== OO.role)) ? yO : []
    }

    function QO(OO, yO) {
      if ("banned" === OO.section) return {
        ...BO,
        unban: !0
      };
      if ("gone" === OO.section) return BO;
      const {
        player: EO
      } = OO, kO = "here" === OO.section, LO = HO(EO), zO = kO && yO && null !== EO.gamemode && EO.can.gamemode;
      return {
        gamemode: zO,
        roles: LO,
        fixedRole: 0 !== LO.length || "none" === EO.role && !zO ? null : EO.role,
        kick: kO && EO.can.kick,
        ban: EO.can.ban,
        unban: !1
      }
    }

    function hO(OO, yO) {
      return OO.here.filter((OO => OO.name !== yO && "none" === OO.role && OO.can.kick)).length
    }
  },
  41471: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => hO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(2086),
      dO = EO(1768),
      BO = EO(1772),
      HO = EO(1674),
      QO = EO(1265);

    function hO(OO) {
      let {
        label: yO,
        icon: EO,
        placeholder: LO,
        onSubmit: hO
      } = OO;
      const VO = (0, kO.useRef)(null),
        [tO, gO] = (0, kO.useState)(""),
        [wO, bO] = (0, kO.useState)("Enter"),
        [DO, UO] = (0, kO.useState)(null);
      (0, kO.useEffect)((() => {
        if ("Success" !== wO && "Error" !== wO) return;
        const OO = setTimeout((() => {
          "Success" === wO && VO.current && (VO.current.value = "", gO("")), bO("Enter")
        }), "Success" === wO ? 1e3 : 4e3);
        return () => {
          clearTimeout(OO)
        }
      }), [wO]);
      const RO = () => {
        const OO = tO.trim();
        "" !== OO && "Enter" === wO && (bO("Loading"), hO(OO).then((OO => {
          VO.current && ("error" in OO ? null === OO.error ? bO("Enter") : (UO(OO.error), bO("Error")) : bO("Success"))
        })))
      };
      return (0, QO.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: OO => {
          OO.target === VO.current && "Escape" !== OO.key && OO.stopPropagation()
        },
        children: [(0, QO.jsxs)("div", {
          className: zO()("AddFriendBodyOverlay", `AddFriendBodyOverlay${wO}`),
          children: ["Loading" === wO && (0, QO.jsx)(BO.d, {}), "Success" === wO && (0, QO.jsx)(HO.c, {
            name: "check"
          }), "Error" === wO && DO]
        }), (0, QO.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, QO.jsx)(nO.d, {
            className: "PlayerSearchInput",
            domRef: VO,
            maxLength: 32,
            placeholderText: LO,
            ariaLabel: LO,
            stopPropagation: !1,
            onValueChange: OO => {
              gO(OO)
            },
            onEnter: RO
          }), (0, QO.jsxs)(dO.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== wO || "" === tO.trim(),
            onClick: RO,
            children: [(0, QO.jsx)(HO.c, {
              name: EO
            }), " ", yO]
          })]
        })]
      })
    }
  },
  41452: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => hO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1358),
      dO = EO(1674),
      BO = EO(1265);
    const HO = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      QO = ["unlisted", "public", "whitelist", "private"];

    function hO(OO) {
      let {
        visibility: yO,
        onPick: EO
      } = OO;
      const {
        t: LO
      } = (0, nO.B)(), hO = (0, kO.useRef)([]);
      return (0, BO.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": LO("worldSocial:whoCanJoin"),
        children: QO.map(((OO, kO) => {
          const nO = OO === yO;
          return (0, BO.jsxs)("button", {
            ref: OO => {
              hO.current[kO] = OO
            },
            type: "button",
            className: zO()("WorldSocialTile", {
              WorldSocialTileSelected: nO
            }),
            "aria-pressed": nO,
            tabIndex: nO ? 0 : -1,
            onKeyDown: OO => {
              ((OO, yO) => {
                const EO = "ArrowRight" === OO.key || "ArrowDown" === OO.key ? 1 : "ArrowLeft" === OO.key || "ArrowUp" === OO.key ? -1 : 0;
                var kO;
                0 !== EO && (OO.preventDefault(), null === (kO = hO.current[(yO + EO + QO.length) % QO.length]) || void 0 === kO || kO.focus())
              })(OO, kO)
            },
            onClick: () => {
              EO(OO)
            },
            children: [(0, BO.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, BO.jsx)(dO.c, {
                name: HO[OO]
              })
            }), (0, BO.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, BO.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: LO(`worldSocial:${OO}`)
              }), (0, BO.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: LO(`worldSocial:${OO}Description`)
              })]
            })]
          }, OO)
        }))
      })
    }
  },
  41462: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO
    });
    var kO = EO(1358),
      LO = EO(5008),
      zO = EO(6302),
      nO = EO(1265);

    function dO(OO) {
      let {
        xh: yO,
        children: EO,
        ...dO
      } = OO;
      const {
        t: BO
      } = (0, kO.B)();
      return (0, nO.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          yO.onChange(!yO.on)
        },
        children: (0, nO.jsx)(LO.f, {
          ...dO,
          opensProfileCard: !1,
          children: (0, nO.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: OO => {
              OO.stopPropagation()
            },
            children: [EO, (0, nO.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, nO.jsx)(zO.d, {
                checked: yO.on,
                disabled: !1,
                ariaLabel: BO("worldSocial:letJoin", {
                  playerName: dO.playerSocialPreview.name
                }),
                onChange: OO => {
                  yO.onChange(OO.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  41447: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => bO
    });
    var kO = EO(58),
      LO = EO(1358),
      zO = EO(1986),
      nO = EO(92),
      dO = EO(21),
      BO = EO(1787),
      HO = EO(5056),
      QO = EO(6223),
      hO = EO(37829),
      VO = EO(1768),
      tO = EO(1674),
      gO = EO(1431),
      wO = EO(1265);

    function bO(OO) {
      let {
        worldCode: yO,
        message: EO,
        discordInvite: bO
      } = OO;
      const {
        t: DO
      } = (0, LO.B)(), {
        isTouchScreen: UO
      } = (0, dO.r)(["isTouchScreen"]), RO = nO.featureFlags.canUseInviteLinks, KO = (0, hO.e)(RO && null === EO), [cO, FO] = (0, HO.h)(), fO = (0, kO.useRef)(null);
      if (null !== EO) return (0, wO.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, wO.jsx)(tO.c, {
          name: "lock"
        }), (0, wO.jsx)("span", {
          children: EO
        })]
      });
      const GO = RO ? KO : yO,
        ZO = UO && RO && (0, HO.e)();
      return (0, wO.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!RO && (0, wO.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: DO("worldSocial:worldCode")
        }), (0, wO.jsx)(gO.b, {
          as: "input",
          level: 2,
          surface: "input",
          ref: fO,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== GO && void 0 !== GO ? GO : "",
          "aria-label": DO(RO ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: OO => {
            OO.currentTarget.select()
          }
        }), (0, wO.jsxs)(VO.d, {
          className: "WorldSocialCopy",
          disabled: null === GO,
          onClick: () => {
            null !== GO && (0, HO.g)(GO, {
              useShareSheet: ZO,
              onOutcome: OO => {
                if ((0, BO.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== OO || RO ? OO : "code"
                  }), "copied" === OO) FO();
                else if ("failed" === OO) {
                  var yO;
                  null === (yO = fO.current) || void 0 === yO || yO.focus(), zO.k.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, wO.jsx)(tO.c, {
            name: cO ? "check" : ZO ? "up-from-bracket" : "copy"
          }), " ", DO(cO ? "general:copied" : ZO ? "worldSocial:share" : "general:copy")]
        }), bO && (0, wO.jsxs)(VO.d, {
          className: "WorldSocialCopy",
          onClick: QO.openDiscordInvite,
          children: [(0, wO.jsx)(tO.c, {
            name: "user-plus"
          }), " ", DO("general:invite")]
        })]
      })
    }
  },
  41455: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => tO,
      c: () => VO,
      d: () => hO
    });
    var kO = EO(681),
      LO = EO(1358),
      zO = EO(1973),
      nO = EO(5008),
      dO = EO(4626),
      BO = EO(1768),
      HO = EO(41462),
      QO = EO(1265);

    function hO(OO, yO) {
      var EO;
      return {
        isError: !1,
        name: OO,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== yO && void 0 !== yO ? yO : {},
        nameColour: null !== (EO = null === yO || void 0 === yO ? void 0 : yO.nameColour) && void 0 !== EO ? EO : kO.e,
        location: {
          status: "offline"
        }
      }
    }

    function VO(OO) {
      let {
        player: yO,
        isFriend: EO = !1,
        status: kO,
        showLocation: BO = void 0 === kO,
        xh: hO,
        onSendFriendRequest: VO,
        actions: tO,
        zIndex: gO
      } = OO;
      const {
        t: wO
      } = (0, LO.B)();
      let bO = kO;
      null !== hO && void 0 !== hO && hO.on && (bO = (0, QO.jsxs)(QO.Fragment, {
        children: [null !== kO && void 0 !== kO ? kO : (0, QO.jsx)(dO.b, {
          socialPreview: yO
        }), (0, QO.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", wO("worldSocial:canJoin")]
        })]
      }));
      const DO = {
        playerSocialPreview: yO,
        isFriend: EO,
        hideFriendBadge: !0,
        onFriendRemoved: EO ? OO => {
          zO.e.removeFriendFromState(OO)
        } : void 0,
        status: bO,
        showLocation: BO,
        onSendFriendRequest: VO,
        zIndex: gO
      };
      return hO ? (0, QO.jsx)(HO.d, {
        ...DO,
        xh: hO,
        children: tO
      }) : (0, QO.jsx)(nO.f, {
        ...DO,
        opensProfileCard: !1,
        children: tO || void 0
      })
    }

    function tO(OO) {
      let {
        row: yO,
        xh: EO,
        canInvite: kO,
        invited: zO,
        onInvite: nO,
        zIndex: dO
      } = OO;
      const {
        t: HO
      } = (0, LO.B)(), hO = "online" === yO.place ? BO.d : BO.g;
      return (0, QO.jsx)(VO, {
        player: yO.friend,
        isFriend: !0,
        status: "here" === yO.place ? HO("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        xh: EO,
        zIndex: dO,
        actions: kO && (0, QO.jsx)(hO, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: zO,
          onClick: nO,
          ariaLabel: `${HO("worldSocial:invite")} ${yO.friend.name}`,
          children: HO(zO ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  41440: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      c: () => nO,
      d: () => HO
    });
    var kO = EO(58),
      LO = EO(2854),
      zO = EO(1986);

    function nO(OO) {
      const yO = {
        lobbyName: OO,
        answer: null,
        response: LO.b.getSocialSettings(OO)
      };
      return yO.response.then((OO => {
        yO.answer = OO
      })), yO
    }
    const dO = new Map;

    function BO(OO) {
      dO.set(OO.lobbyName, OO)
    }

    function HO(OO) {
      const [yO] = (0, kO.useState)((() => function(OO) {
        var yO;
        const EO = null !== (yO = dO.get(OO)) && void 0 !== yO ? yO : null;
        return null !== EO && void 0 !== EO && EO.answer && "error" in EO.answer ? null : EO
      }(OO))), [EO, nO] = (0, kO.useState)((() => null !== yO && void 0 !== yO && yO.answer && "settings" in yO.answer ? yO.answer.settings : null)), [BO, HO] = (0, kO.useState)(!0), [QO, hO] = (0, kO.useState)(null !== EO), VO = (0, kO.useRef)(EO);
      VO.current = EO;
      const tO = (0, kO.useRef)(0),
        gO = (0, kO.useRef)(0),
        wO = (0, kO.useRef)(!1),
        bO = (0, kO.useRef)(!0),
        DO = (0, kO.useCallback)((async yO => {
          const EO = ++tO.current,
            kO = await (null !== yO && void 0 !== yO ? yO : LO.b.getSocialSettings(OO));
          bO.current && EO === tO.current && (hO(!0), HO(!1), "error" in kO || nO(kO.settings))
        }), [OO]),
        UO = (0, kO.useCallback)((() => {
          HO(!0), DO()
        }), [DO]),
        RO = (0, kO.useCallback)((() => {
          gO.current > 0 ? wO.current = !0 : DO()
        }), [DO]);
      (0, kO.useEffect)((() => (bO.current = !0, dO.delete(OO), HO(!0), DO(null === yO || void 0 === yO ? void 0 : yO.response), () => {
        bO.current = !1
      })), [DO, OO, yO]);
      const KO = OO => {
        tO.current++, HO(!1), VO.current = OO, nO(OO)
      };
      return {
        settings: EO,
        loading: BO,
        answered: QO,
        retry: UO,
        refresh: RO,
        change: async function(yO, EO) {
          let {
            quiet: kO = !1,
            onAnswer: nO
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const dO = VO.current;
          if (null === dO) return !1;
          KO(EO(dO)), gO.current > 0 && (wO.current = !0), gO.current++;
          const BO = await LO.b.setSocialSettings(OO, yO);
          gO.current--;
          const HO = !("error" in BO);
          if (!bO.current) return HO;
          if (null === nO || void 0 === nO || nO(BO), kO);
          else if ("error" in BO) zO.k.showMessage({
            translationKey: BO.error
          });
          else
            for (const OO of BO.notFound) zO.k.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: OO
              }
            });
          if (gO.current > 0) return HO;
          const QO = wO.current;
          return wO.current = !1, !QO && "settings" in BO ? KO(BO.settings) : (QO || KO(dO), DO()), HO
        }
      }
    }
  },
  41443: (OO, yO, EO) => {
    function kO(OO, yO) {
      const EO = yO.toLowerCase();
      for (const kO of OO)
        if (kO.toLowerCase() === EO) return !0;
      return !1
    }

    function LO(OO, yO, EO) {
      const LO = [],
        zO = [],
        nO = [];
      for (const dO of OO) !dO.isError && dO.name && ("inGame" === dO.location.status && dO.location.inLobbyName === yO || kO(EO, dO.name) ? zO.push({
        friend: dO,
        place: "here"
      }) : "offline" === dO.location.status ? nO.push({
        friend: dO,
        place: "offline"
      }) : LO.push({
        friend: dO,
        place: "online"
      }));
      return [...LO, ...zO, ...nO]
    }

    function zO(OO, yO, EO) {
      const LO = [],
        zO = OO.flatMap((OO => "here" === OO.place ? [OO.friend.name] : []));
      for (const nO of [...zO, ...yO]) kO(LO, nO) || kO(EO, nO) || LO.push(nO);
      return LO
    }

    function nO(OO, yO) {
      return null === OO || void 0 === OO || !OO.canManage || kO(OO.whitelist, yO) ? "none" : "whitelist" === OO.visibility ? "required" : "quiet"
    }

    function dO(OO) {
      if (null === OO) return !0;
      const {
        visibility: yO
      } = OO;
      return "public" === yO || "unlisted" === yO || "whitelist" === yO && OO.canManage
    }

    function BO(OO, yO, EO) {
      if (EO) {
        const EO = yO.filter((yO => !kO(OO.whitelist, yO)));
        return {
          ...OO,
          whitelist: [...OO.whitelist, ...EO]
        }
      }
      return {
        ...OO,
        whitelist: OO.whitelist.filter((OO => !kO(yO, OO)))
      }
    }

    function HO(OO, yO) {
      const EO = [];
      for (let kO = 0; kO < OO.length; kO += yO) EO.push(OO.slice(kO, kO + yO));
      return EO
    }
    EO.d(yO, {
      e: () => dO,
      i: () => zO,
      l: () => LO,
      n: () => kO,
      p: () => HO,
      q: () => nO,
      t: () => BO
    })
  },
  41691: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO
    });
    var kO = EO(58),
      LO = EO(4082);

    function zO() {
      const OO = (0, LO.k)("lobbyLeaderboardInfo");
      return (0, kO.useMemo)((() => function(OO) {
        if (null === OO) return null;
        const yO = Object.entries(OO),
          EO = yO.filter((OO => {
            let [, yO] = OO;
            return void 0 !== yO
          }));
        if (EO.length === yO.length) return OO;
        const kO = Object.fromEntries(EO),
          LO = Object.keys(OO).filter((OO => !Object.hasOwn(kO, OO)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${LO.join(", ")}`), kO
      }(OO)), [OO])
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);