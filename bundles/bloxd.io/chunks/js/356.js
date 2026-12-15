export const id = 356;
export const ids = [356];
export const modules = {
  44781: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => mD
    });
    var kD = FD(66),
      sD = FD(6837),
      UD = FD(1447),
      xD = FD(2772),
      dD = FD(2100),
      uD = FD(1902),
      pD = FD(5340),
      zD = FD(1862),
      jD = FD(1875),
      tD = FD(2677),
      eD = FD(42180),
      yD = FD(42193),
      hD = FD(42191),
      rD = FD(42186),
      GD = FD(3082),
      BD = FD(42306),
      LD = FD(5348),
      SD = FD(42200),
      fD = FD(42203),
      nD = FD(42211);
    const qD = 8;

    function ID(DD) {
      const JD = new Set;
      for (const FD of DD) JD.add(FD.toLowerCase());
      return JD
    }
    var cD = FD(44770),
      CD = FD(44777),
      ZD = FD(5439),
      VD = FD(1349);

    function bD(DD) {
      var JD, FD;
      let {
        state: sD,
        lobbyName: uD,
        listed: zD,
        isListed: jD,
        nB: tD,
        uZ: eD,
        statusOf: yD
      } = DD;
      const {
        t: hD,
        selectedLanguage: GD
      } = (0, UD.I)(), BD = (0, dD.j)(), bD = (0, xD.l)("players"), TD = null === bD.localId ? null : null !== (JD = null === (FD = bD.byId[bD.localId]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : null, iD = (0, kD.useMemo)((() => (0, rD.k)(BD.friends, uD, sD.here.map((DD => DD.name)))), [BD.friends, uD, sD.here]), mD = new Map(iD.map((DD => [DD.friend.name.toLowerCase(), DD]))), KD = function(DD) {
        let {
          refused: JD,
          listed: FD,
          here: kD,
          friends: sD,
          excluded: UD
        } = DD;
        const xD = ID(UD),
          dD = DD => DD.filter((DD => {
            const JD = DD.toLowerCase();
            return !xD.has(JD) && (xD.add(JD), !0)
          }));
        return {
          added: [],
          refused: dD(JD),
          listed: dD(FD),
          suggested: dD([...kD, ...sD])
        }
      }({
        refused: sD.refused.map((DD => DD.name)),
        listed: zD,
        here: sD.here.map((DD => DD.name)),
        friends: iD.flatMap((DD => "here" === DD.place ? [] : [DD.friend.name])),
        excluded: [...null === TD ? [] : [TD], ...[...sD.here, ...sD.away].flatMap((DD => "none" === DD.role || (0, rD.l)(zD, DD.name) ? [] : [DD.name]))]
      }), [ED] = (0, kD.useState)(KD), [YD, MD] = (0, kD.useState)([]), ND = function(DD, JD, FD) {
        const kD = ID(FD),
          sD = ID([...FD, ...DD.refused, ...DD.listed, ...DD.suggested]),
          UD = FD => [...DD[FD].filter((DD => !kD.has(DD.toLowerCase()))), ...JD[FD].filter((DD => {
            const JD = DD.toLowerCase();
            return !sD.has(JD) && (sD.add(JD), !0)
          }))];
        return {
          added: [...FD],
          refused: UD("refused"),
          listed: UD("listed"),
          suggested: UD("suggested")
        }
      }(ED, KD, YD), aD = (DD, JD) => {
        var FD, kD;
        const UD = DD.toLowerCase(),
          xD = mD.get(UD),
          dD = sD.here.find((DD => DD.name.toLowerCase() === UD)),
          uD = sD.refused.find((DD => DD.name.toLowerCase() === UD)),
          pD = null !== (FD = null === yD || void 0 === yD ? void 0 : yD(DD)) && void 0 !== FD ? FD : null;
        let zD = null;
        pD ? zD = (0, VD.jsx)(CD.d, {
          status: pD
        }) : uD ? zD = (0, cD.f)(hD, GD.code, "lobbyManage:triedToJoinAgo", uD.at, Date.now()) : xD && dD ? zD = hD("lobbyManage:friendHere") : xD ? zD = "online" === xD.place ? hD("lobbyManage:friendOnline") : hD("lobbyManage:friend") : dD && (zD = hD("lobbyManage:hereStatus"));
        let eD = null !== (kD = null === xD || void 0 === xD ? void 0 : xD.friend) && void 0 !== kD ? kD : (0, SD.e)(DD, null);
        return !xD && null !== dD && void 0 !== dD && dD.id && (eD = (0, LD.f)(dD.id, dD.name).playerSocialPreview), (0, VD.jsx)(fD.b, {
          playerSocialPreview: eD,
          isFriend: void 0 !== xD,
          hideFriendBadge: !0,
          status: zD,
          zIndex: JD,
          Yj: {
            on: jD(DD),
            onChange: JD => {
              tD(DD, JD)
            }
          }
        }, UD)
      }, RD = [...ND.added, ...ND.refused];
      return (0, VD.jsxs)(ZD.d, {
        className: "LobbyManageBox",
        children: [(0, VD.jsx)(pD.e, {
          label: hD("worldSocial:whitelist"),
          meta: zD.length
        }), (0, VD.jsx)(nD.c, {
          label: hD("lobbyManage:add"),
          icon: "user-check",
          placeholder: hD("socialBar:enterPlayerName"),
          onSubmit: async DD => {
            const JD = await eD(DD);
            return JD.ok && MD((JD => [DD, ...JD])), JD
          }
        }), RD.length > 0 && (0, VD.jsx)("div", {
          className: "PlayerRows",
          children: RD.map(((DD, JD) => aD(DD, RD.length - JD)))
        }), (0, VD.jsx)(CD.c, {
          names: ND.listed,
          cap: qD,
          filterFrom: qD,
          moreLabel: hD("lobbyManage:allOnWhitelist", {
            count: ND.listed.length
          }),
          renderRow: aD
        }), (0, VD.jsx)(CD.c, {
          names: ND.suggested,
          cap: qD,
          filterFrom: null,
          moreLabel: hD("lobbyManage:allCount", {
            count: ND.suggested.length
          }),
          renderRow: aD
        })]
      })
    }

    function TD(DD) {
      let {
        manage: JD,
        listing: FD
      } = DD;
      const {
        t: kD
      } = (0, UD.I)(), sD = (DD, FD) => ((0, uD.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: DD
      }), JD.send({
        type: "setListing",
        field: DD,
        value: FD
      }, `listing:${DD}`)), xD = DD => {
        const FD = JD.statusOf(`listing:${DD}`);
        return FD && !FD.ok && (0, VD.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, VD.jsx)(CD.d, {
            status: FD
          })
        })
      };
      return (0, VD.jsxs)(ZD.d, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, VD.jsx)(pD.e, {
          label: kD("lobbyManage:inWorldsList")
        }), (0, VD.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, VD.jsx)("div", {
            className: "SliderText",
            children: kD("lobbyManage:description")
          }), (0, VD.jsx)(CD.f, {
            value: FD.description,
            ariaLabel: kD("lobbyManage:description"),
            wide: !0,
            onSave: DD => sD("description", DD)
          })]
        }), xD("description"), (0, VD.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, VD.jsx)("div", {
            className: "SliderText",
            children: kD("lobbyManage:emojis")
          }), (0, VD.jsx)(CD.f, {
            value: FD.emojis,
            ariaLabel: kD("lobbyManage:emojis"),
            onSave: DD => sD("emojis", DD)
          })]
        }), xD("emojis"), (0, VD.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, VD.jsx)("div", {
            className: "SliderText",
            children: kD("lobbyManage:colour")
          }), (0, VD.jsx)(iD, {
            value: FD.colour,
            ariaLabel: kD("lobbyManage:colour"),
            onSave: DD => {
              sD("colour", DD)
            }
          })]
        }), xD("colour")]
      })
    }

    function iD(DD) {
      let {
        value: JD,
        ariaLabel: FD,
        onSave: sD
      } = DD;
      const UD = (0, kD.useRef)(null),
        xD = (0, kD.useRef)({
          value: JD,
          onSave: sD
        });
      xD.current = {
        value: JD,
        onSave: sD
      };
      const dD = (0, kD.useRef)(null),
        uD = (0, kD.useRef)(!1),
        pD = DD => {
          uD.current && DD.value !== xD.current.value && DD.value !== dD.current && (dD.current = DD.value, xD.current.onSave(DD.value))
        };
      return (0, kD.useEffect)((() => {
        UD.current && document.activeElement !== UD.current && (UD.current.value = JD)
      }), [JD]), (0, kD.useEffect)((() => {
        const DD = UD.current,
          JD = () => {
            pD(DD)
          };
        return DD.addEventListener("change", JD), () => {
          DD.removeEventListener("change", JD), pD(DD)
        }
      }), []), (0, VD.jsx)("input", {
        ref: UD,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: JD,
        "aria-label": FD,
        onInput: () => {
          uD.current = !0
        },
        onBlur: DD => {
          pD(DD.currentTarget)
        }
      })
    }

    function mD(DD) {
      let {
        manage: JD
      } = DD;
      const {
        lobbyName: FD,
        shownLobbyName: kD
      } = (0, xD.l)("connectedGame");
      return JD.state.you.canSetVisibility && null !== FD ? (0, VD.jsx)(ED, {
        manage: JD,
        lobbyName: FD,
        worldCode: null !== kD && void 0 !== kD ? kD : FD
      }, FD) : (0, VD.jsx)(YD, {
        manage: JD,
        lobbyName: null !== FD && void 0 !== FD ? FD : ""
      })
    }

    function KD(DD) {
      return DD.map((DD => DD.toLowerCase())).sort().join(",")
    }

    function ED(DD) {
      var JD;
      let {
        manage: FD,
        lobbyName: xD,
        worldCode: tD
      } = DD;
      const {
        t: BD
      } = (0, UD.I)(), {
        settings: LD,
        loading: SD,
        change: fD,
        retry: nD,
        refresh: qD
      } = (0, eD.i)(xD), ID = (0, dD.j)(), {
        state: cD
      } = FD, iD = (0, kD.useRef)(LD);
      iD.current = LD;
      const mD = KD(null !== (JD = cD.whitelist) && void 0 !== JD ? JD : []),
        ED = null !== cD.whitelist;
      (0, kD.useEffect)((() => {
        const DD = iD.current;
        null !== DD && (DD.visibility !== cD.visibility || ED && KD(DD.whitelist) !== mD) && qD()
      }), [cD.visibility, mD, ED, qD]);
      const YD = async (DD, JD) => {
        let FD = null;
        return await fD(DD, JD, {
          quiet: !0,
          onAnswer: DD => {
            FD = DD
          }
        }), FD
      }, MD = (DD, JD) => {
        null !== JD && "error" in JD && FD.showStatus(DD, {
          ok: !1,
          text: [BD(JD.error)]
        })
      }, ND = async DD => {
        if (null === LD || DD === LD.visibility) return;
        (0, uD.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: DD
        });
        const JD = "whitelist" === DD ? (0, rD.h)((0, rD.k)(ID.friends, xD, cD.here.map((DD => DD.name))), GD.e.getRecentlyInvited(xD), LD.whitelist) : [],
          FD = await YD({
            setVisibility: DD
          }, (JD => ({
            ...JD,
            visibility: DD
          })));
        MD("mode", FD), null === FD || "error" in FD || await (async DD => {
          for (const JD of (0, rD.n)(DD, sD.C))
            if (!await fD({
                whitelistAdd: JD
              }, (DD => (0, rD.t)(DD, JD, !0)))) return !1;
          return !0
        })(JD)
      }, aD = (0, kD.useMemo)((() => {
        var DD;
        if (null === LD) return [];
        const JD = null !== (DD = cD.whitelist) && void 0 !== DD ? DD : [];
        return [...JD.filter((DD => (0, rD.l)(LD.whitelist, DD))), ...LD.whitelist.filter((DD => !(0, rD.l)(JD, DD)))]
      }), [LD, cD.whitelist]), RD = FD.statusOf("mode");
      return (0, VD.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, VD.jsxs)(ZD.d, {
          className: "LobbyManageBox",
          children: [(0, VD.jsx)(pD.e, {
            label: BD("worldSocial:whoCanJoin")
          }), null === LD && SD && (0, VD.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, VD.jsx)(jD.c, {})
          }), null === LD && !SD && (0, VD.jsx)(zD.l, {
            className: "SmallTextLight",
            onClick: nD,
            children: BD("worldSocial:loadFailed")
          }), null !== LD && (0, VD.jsx)(yD.c, {
            visibility: LD.visibility,
            onPick: DD => {
              ND(DD)
            }
          }), RD && (0, VD.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, VD.jsx)(CD.d, {
              status: RD
            })
          }), null !== LD && "private" !== LD.visibility && (0, VD.jsx)(hD.b, {
            worldCode: tD,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === LD || void 0 === LD ? void 0 : LD.visibility) && (0, VD.jsx)(bD, {
          state: cD,
          lobbyName: xD,
          listed: aD,
          isListed: DD => (0, rD.l)(LD.whitelist, DD),
          nB: (DD, JD) => {
            (0, uD.reportAnalyticsClick)(JD ? {
              id: "lobby_manage.whitelist_add",
              value: "Yj"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), YD(JD ? {
              whitelistAdd: [DD]
            } : {
              whitelistRemove: DD
            }, (FD => (0, rD.t)(FD, [DD], JD))).then((JD => {
              MD(`whitelist:${DD.toLowerCase()}`, JD)
            }))
          },
          uZ: async DD => {
            (0, uD.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const JD = await YD({
              whitelistAdd: [DD]
            }, (JD => (0, rD.t)(JD, [DD], !0)));
            return null === JD ? {
              ok: !1,
              error: BD("worldSocial:changeFailed")
            } : "error" in JD ? {
              ok: !1,
              error: BD(JD.error)
            } : (0, rD.l)(JD.notFound, DD) ? {
              ok: !1,
              error: BD("lobbyManage:noPlayerCalled", {
                playerName: DD
              })
            } : {
              ok: !0
            }
          },
          statusOf: DD => FD.statusOf(`whitelist:${DD.toLowerCase()}`)
        }), "public" === (null === LD || void 0 === LD ? void 0 : LD.visibility) && null !== cD.listing && (0, VD.jsx)(TD, {
          manage: FD,
          listing: cD.listing
        })]
      })
    }

    function YD(DD) {
      var JD;
      let {
        manage: FD,
        lobbyName: kD
      } = DD;
      const {
        t: sD
      } = (0, UD.I)(), {
        state: xD
      } = FD, dD = (0, BD.f)(), zD = null !== (JD = xD.whitelist) && void 0 !== JD ? JD : [];
      return (0, VD.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, VD.jsxs)(ZD.d, {
          className: "LobbyManageBox",
          children: [(0, VD.jsx)(pD.e, {
            label: sD("worldSocial:whoCanJoin")
          }), (0, VD.jsx)("div", {
            className: "LobbyManageModeText",
            children: sD(`worldSocial:${xD.visibility}`)
          })]
        }), "whitelist" === xD.visibility && xD.you.canEditWhitelist && (0, VD.jsx)(bD, {
          state: xD,
          lobbyName: kD,
          listed: zD,
          isListed: DD => {
            var JD;
            return null !== (JD = dD.get(DD.toLowerCase())) && void 0 !== JD ? JD : (0, rD.l)(zD, DD)
          },
          nB: (DD, JD) => {
            (0, uD.reportAnalyticsClick)(JD ? {
              id: "lobby_manage.whitelist_add",
              value: "Yj"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const kD = DD.toLowerCase();
            dD.hold(kD, JD, FD.send(JD ? {
              type: "whitelistAdd",
              names: [DD]
            } : {
              type: "whitelistRemove",
              name: DD
            }, `whitelist:${kD}`))
          },
          uZ: async DD => {
            (0, uD.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const JD = await FD.send({
              type: "whitelistAdd",
              names: [DD]
            }, "whitelist-field");
            return JD.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, VD.jsx)(tD.d, {
                text: JD.message
              })
            }
          },
          statusOf: DD => FD.statusOf(`whitelist:${DD.toLowerCase()}`)
        }), "public" === xD.visibility && null !== xD.listing && (0, VD.jsx)(TD, {
          manage: FD,
          listing: xD.listing
        })]
      })
    }
  },
  44777: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => eD,
      d: () => tD,
      f: () => yD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1447),
      dD = FD(2677),
      uD = FD(2204),
      pD = FD(5340),
      zD = FD(1788),
      jD = FD(1349);

    function tD(DD) {
      let {
        status: JD
      } = DD;
      return (0, jD.jsx)("span", {
        className: UD()("LobbyManageStatus", {
          LobbyManageStatusRefused: !JD.ok
        }),
        children: (0, jD.jsx)(dD.d, {
          text: JD.text
        })
      })
    }

    function eD(DD) {
      let {
        names: JD,
        cap: FD,
        filterFrom: sD,
        moreLabel: UD,
        reveal: dD = null,
        renderRow: tD
      } = DD;
      const {
        t: eD
      } = (0, xD.I)(), [yD, hD] = (0, kD.useState)(!1), [rD, GD] = (0, kD.useState)(""), BD = yD || null !== dD && JD.indexOf(dD) >= FD, LD = (BD || JD.length <= FD) && null !== sD && JD.length > sD, SD = rD.trim().toLowerCase();
      let fD = BD ? JD : JD.slice(0, FD);
      return LD && "" !== SD && (fD = fD.filter((DD => DD.toLowerCase().includes(SD)))), (0, jD.jsxs)(jD.Fragment, {
        children: [LD && (0, jD.jsx)(uD.b, {
          className: "LobbyManageFilter",
          placeholderText: eD("lobbyManage:findName"),
          ariaLabel: eD("lobbyManage:findName"),
          onValueChange: DD => {
            GD(DD)
          }
        }), fD.length > 0 && (0, jD.jsx)("div", {
          className: "PlayerRows",
          children: fD.map(((DD, JD) => tD(DD, fD.length - JD)))
        }), !BD && JD.length > FD && (0, jD.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, jD.jsx)(pD.e, {
            label: (0, jD.jsxs)(jD.Fragment, {
              children: [UD, " ", (0, jD.jsx)(zD.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              hD(!0)
            }
          })
        })]
      })
    }

    function yD(DD) {
      let {
        value: JD,
        placeholder: FD,
        ariaLabel: sD,
        maxLength: xD,
        wide: dD = !1,
        onSave: pD
      } = DD;
      const zD = (0, kD.useRef)(null),
        [tD, eD] = (0, kD.useState)(0),
        yD = (0, kD.useRef)(!0),
        hD = (0, kD.useRef)(null),
        rD = (0, kD.useRef)({
          value: JD,
          onSave: pD
        });
      rD.current = {
        value: JD,
        onSave: pD
      };
      const GD = () => {
        const DD = hD.current;
        hD.current = null, null !== DD && DD !== rD.current.value && rD.current.onSave(DD).then((() => {
          yD.current && eD((DD => DD + 1))
        }))
      };
      return (0, kD.useEffect)((() => {
        null === hD.current && zD.current && (zD.current.value = JD)
      }), [JD, tD]), (0, kD.useEffect)((() => () => {
        yD.current = !1, GD()
      }), []), (0, jD.jsx)("div", {
        className: UD()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: dD
        }),
        onBlur: GD,
        children: (0, jD.jsx)(uD.b, {
          domRef: zD,
          defaultValue: JD,
          placeholderText: FD,
          ariaLabel: sD,
          maxLength: xD,
          onValueChange: DD => {
            hD.current = DD
          },
          onEnter: GD
        })
      })
    }
  },
  44768: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => CD
    });
    var kD = FD(66),
      sD = FD(1447),
      UD = FD(2772),
      xD = FD(5340),
      dD = FD(1862),
      uD = FD(1788),
      pD = FD(41959),
      zD = FD(1902),
      jD = FD(5189),
      tD = FD(5348),
      eD = FD(42200),
      yD = FD(5051),
      hD = FD(42306),
      rD = FD(44770),
      GD = FD(44777),
      BD = FD(1349);
    const LD = ["mod", "coOwner"],
      SD = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function fD(DD) {
      var JD, FD, UD;
      let {
        name: xD,
        place: fD,
        openedIn: nD,
        isYou: qD,
        manage: ID,
        hiddenNames: cD,
        zIndex: CD
      } = DD;
      const {
        t: ZD,
        selectedLanguage: VD
      } = (0, sD.I)(), [bD, TD] = (0, kD.useState)(null), {
        state: iD
      } = ID, mD = `player:${xD}`, KD = (0, pD.h)(fD, null !== iD.gamemodes), ED = ID.statusOf(mD), YD = ID.isPending(mD), MD = (0, hD.f)(), ND = Date.now(), aD = DD => {
        var JD, FD;
        return null !== (JD = null === (FD = (DD => iD.roles.find((JD => JD.role === DD)))(DD)) || void 0 === FD ? void 0 : FD.label) && void 0 !== JD ? JD : DD
      }, RD = DD => {
        const JD = SD[DD];
        return void 0 === JD ? void 0 : ZD(JD)
      }, HD = "here" === fD.section || "away" === fD.section ? fD.player : null, oD = null !== (JD = MD.get("role")) && void 0 !== JD ? JD : null === HD || void 0 === HD ? void 0 : HD.role, gD = "here" === fD.section ? fD.player.id : null, {
        playerSocialPreview: vD,
        isFriend: PD
      } = null === gD ? {
        playerSocialPreview: (0, eD.e)(xD, null),
        isFriend: !1
      } : (0, tD.f)(gD, xD), lD = function() {
        ID.send(...arguments)
      }, OD = (DD, JD) => {
        MD.hold("role", DD, ID.send({
          type: "setRole",
          name: xD,
          role: DD
        }, mD, JD))
      };
      let QD = null;
      if ("ban" === (null === bD || void 0 === bD ? void 0 : bD.kind)) QD = ZD("lobbyManageEntry:banConfirm", {
        playerName: xD
      });
      else if ("role" === (null === bD || void 0 === bD ? void 0 : bD.kind)) {
        var XD;
        QD = `${ZD("lobbyManage:roleConfirm",{playerName:xD,role:aD(bD.role)})} ${null!==(XD=RD(bD.role))&&void 0!==XD?XD:""}`
      } else if (ED) QD = (0, BD.jsx)(GD.d, {
        status: ED
      });
      else if (qD) QD = ZD("lobbyManage:you");
      else if ("here" === fD.section) "none" === fD.player.role && ND - fD.player.at < 6e5 && (QD = (0, rD.f)(ZD, VD.code, "lobbyManage:joinedAgo", fD.player.at, ND));
      else if ("away" === fD.section) {
        if (fD.player.at > 0) {
          const DD = "kicked" === fD.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          QD = (0, rD.f)(ZD, VD.code, DD, fD.player.at, ND)
        }
      } else "banned" === fD.section ? null !== fD.bannedAt && (QD = (0, rD.f)(ZD, VD.code, "lobbyManage:bannedAgo", fD.bannedAt, ND)) : "banned" === nD && (QD = ZD("lobbyManageEntry:unbanned"));
      return (0, BD.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": xD,
        children: (0, BD.jsxs)(jD.f, {
          playerSocialPreview: vD,
          isFriend: PD,
          status: QD,
          opensProfileCard: !qD && (0, tD.g)(!0, xD, cD),
          zIndex: CD,
          children: [null !== bD && (0, BD.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === bD.kind && (0, BD.jsxs)(dD.S, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                TD(null), lD({
                  type: "ban",
                  name: xD
                }, mD)
              },
              children: [(0, BD.jsx)(uD.e, {
                name: "gavel"
              }), (0, BD.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: ZD("lobbyManageEntry:ban")
              })]
            }), "role" === bD.kind && (0, BD.jsx)(dD.h, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: bD.role
              },
              onClick: () => {
                TD(null), OD(bD.role)
              },
              children: ZD("lobbyManage:makeRole", {
                role: aD(bD.role)
              })
            }), (0, BD.jsx)(dD.l, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                TD(null)
              },
              children: ZD("general:cancel")
            })]
          }), null === bD && (0, BD.jsxs)(BD.Fragment, {
            children: [(0, BD.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [KD.gamemode && null !== HD && (0, BD.jsx)(yD.e, {
                options: (null !== (FD = iD.gamemodes) && void 0 !== FD ? FD : []).map((DD => ({
                  value: DD.value,
                  label: (0, rD.b)(ZD, DD.label, cD)
                }))),
                value: null !== (UD = MD.get("gamemode")) && void 0 !== UD ? UD : HD.gamemode,
                disabled: YD,
                revealOnOpen: !0,
                onChange: DD => {
                  (0, zD.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: DD.value
                  }), MD.hold("gamemode", DD.value, ID.send({
                    type: "setGamemode",
                    name: xD,
                    gamemode: DD.value
                  }, mD))
                }
              }), KD.roles.length > 0 && null !== HD && (0, BD.jsx)(yD.e, {
                options: [...iD.roles].reverse().filter((DD => KD.roles.includes(DD.role))).map((DD => ({
                  value: DD.role,
                  label: DD.label
                }))),
                value: "none" === oD ? void 0 : oD,
                placeholder: ZD("lobbyManageEntry:giveRole"),
                disabled: YD,
                revealOnOpen: !0,
                onChange: DD => {
                  var JD;
                  (JD = DD.value) !== (null === HD || void 0 === HD ? void 0 : HD.role) && (LD.includes(JD) ? TD({
                    kind: "role",
                    role: JD
                  }) : ((0, zD.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: JD
                  }), OD(JD, RD(JD))))
                }
              }), null !== KD.fixedRole && (0, BD.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: aD(KD.fixedRole)
              })]
            }), (0, BD.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [KD.kick && (0, BD.jsxs)(dD.l, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${ZD("lobbyManageEntry:kick")} ${xD}`,
                disabled: YD,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  lD({
                    type: "kick",
                    name: xD
                  }, mD)
                },
                children: [(0, BD.jsx)(uD.e, {
                  name: "person-falling-burst"
                }), (0, BD.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: ZD("lobbyManageEntry:kick")
                })]
              }), KD.ban && (0, BD.jsxs)(dD.T, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${ZD("lobbyManageEntry:ban")} ${xD}`,
                disabled: YD,
                padDestructive: !0,
                onClick: () => {
                  TD({
                    kind: "ban"
                  })
                },
                children: [(0, BD.jsx)(uD.e, {
                  name: "gavel"
                }), (0, BD.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: ZD("lobbyManageEntry:ban")
                })]
              }), KD.unban && (0, BD.jsxs)(dD.l, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${ZD("lobbyManageEntry:unban")} ${xD}`,
                disabled: YD,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  lD({
                    type: "unban",
                    name: xD
                  }, mD)
                },
                children: [(0, BD.jsx)(uD.e, {
                  name: "user-unlock"
                }), (0, BD.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: ZD("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var nD = FD(5439);
    const qD = 5,
      ID = 20,
      cD = 20;

    function CD(DD) {
      var JD, FD, zD, jD;
      let {
        manage: tD,
        focusRequest: eD,
        onFocused: yD
      } = DD;
      const {
        t: hD
      } = (0, sD.I)(), rD = (0, UD.l)("players"), LD = (0, UD.l)("hiddenPlayerNames"), SD = (0, kD.useRef)(null), {
        state: CD
      } = tD, ZD = null === rD.localId ? null : null !== (JD = null === (FD = rD.byId[rD.localId]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : null, [VD] = (0, kD.useState)((() => (0, pD.r)(CD, ZD))), bD = (0, pD.n)(VD, CD, ZD), [TD, iD] = (0, kD.useState)(!1), mD = (0, pD.g)(CD, ZD), KD = tD.statusOf("kickAll");
      (0, kD.useEffect)((() => {
        var DD, JD;
        if (null === eD) return;
        const FD = null === (DD = SD.current) || void 0 === DD ? void 0 : DD.querySelector(`[data-lobby-manage-row="${CSS.escape(eD.name)}"]`);
        null === FD || void 0 === FD || FD.scrollIntoView({
          block: "center"
        }), null === FD || void 0 === FD || null === (JD = FD.querySelector(".ProfilePreview")) || void 0 === JD || JD.focus({
          preventScroll: !0
        }), yD(eD.seq)
      }), [null === eD || void 0 === eD ? void 0 : eD.seq]);
      const ED = DD => (JD, FD) => (0, BD.jsx)(fD, {
        name: JD,
        place: (0, pD.d)(CD, JD),
        openedIn: DD,
        isYou: JD === ZD,
        manage: tD,
        hiddenNames: LD,
        zIndex: FD
      }, JD);
      return (0, BD.jsxs)("div", {
        ref: SD,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [bD.here.length > 0 && (0, BD.jsxs)(nD.d, {
          className: "LobbyManageBox",
          children: [(0, BD.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, BD.jsx)(xD.e, {
              label: hD("lobbyManage:here"),
              meta: CD.here.length
            }), mD >= pD.o && !TD && (0, BD.jsxs)(dD.T, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: tD.isPending("kickAll"),
              onClick: () => {
                iD(!0)
              },
              children: [(0, BD.jsx)(uD.e, {
                name: "person-falling-burst"
              }), " ", hD("lobbyManage:kickAll")]
            })]
          }), TD && mD >= pD.o && (0, BD.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, BD.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: hD("lobbyManage:kickAllConfirm", {
                count: mD
              })
            }), (0, BD.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, BD.jsx)(dD.S, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  iD(!1), tD.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: hD("lobbyManage:kickAll")
              }), (0, BD.jsx)(dD.l, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  iD(!1)
                },
                children: hD("general:cancel")
              })]
            })]
          }), KD && (0, BD.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, BD.jsx)(GD.d, {
              status: KD
            })
          }), (0, BD.jsx)(GD.c, {
            names: bD.here,
            cap: bD.here.length,
            filterFrom: cD,
            moreLabel: "",
            renderRow: ED("here")
          })]
        }), bD.away.length > 0 && (0, BD.jsxs)(nD.d, {
          className: "LobbyManageBox",
          children: [(0, BD.jsx)(xD.e, {
            label: hD("lobbyManage:notHere"),
            meta: bD.away.length
          }), (0, BD.jsx)(GD.c, {
            names: bD.away,
            cap: qD,
            filterFrom: null,
            moreLabel: hD("lobbyManage:allCount", {
              count: bD.away.length
            }),
            reveal: null !== (zD = null === eD || void 0 === eD ? void 0 : eD.name) && void 0 !== zD ? zD : null,
            renderRow: ED("away")
          })]
        }), bD.banned.length > 0 && (0, BD.jsxs)(nD.d, {
          className: "LobbyManageBox",
          children: [(0, BD.jsx)(xD.e, {
            label: hD("lobbyManage:banned"),
            meta: bD.banned.length
          }), (0, BD.jsx)(GD.c, {
            names: bD.banned,
            cap: qD,
            filterFrom: ID,
            moreLabel: hD("lobbyManage:allCount", {
              count: bD.banned.length
            }),
            reveal: null !== (jD = null === eD || void 0 === eD ? void 0 : eD.name) && void 0 !== jD ? jD : null,
            renderRow: ED("banned")
          })]
        })]
      })
    }
  },
  44790: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => nD
    });
    var kD = FD(66),
      sD = FD(1447),
      UD = FD(2772),
      xD = FD(1902),
      dD = FD(5340),
      uD = FD(42306),
      pD = FD(9546),
      zD = FD(1761),
      jD = FD(1862),
      tD = FD(5051),
      eD = FD(2204),
      yD = FD(1788),
      hD = FD(44770),
      rD = FD(44777),
      GD = FD(1349);
    const BD = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const LD = (0, kD.memo)((function(DD) {
      var JD;
      let {
        rule: FD,
        value: kD,
        status: UD,
        pending: xD,
        hiddenNames: dD,
        PuD: uD,
        onAction: eD
      } = DD;
      const {
        t: yD
      } = (0, sD.I)(), LD = DD => uD(FD, DD), fD = (DD, JD) => {
        eD(FD, DD, JD)
      }, nD = (0, hD.b)(yD, FD.label, dD), qD = FD.info ? (0, hD.b)(yD, FD.info, dD) : void 0, ID = FD.placeholder ? (0, hD.b)(yD, FD.placeholder, dD) : void 0, cD = (null !== (JD = FD.options) && void 0 !== JD ? JD : []).map((DD => ({
        value: DD.value,
        label: (0, hD.b)(yD, DD.label, dD)
      }))), CD = Math.max(0, ...cD.map((DD => function(DD) {
        let JD = 0;
        for (const FD of DD) JD += BD.test(FD) ? 2 : 1;
        return JD
      }(DD.label)))), ZD = UD && (0, GD.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, GD.jsx)(rD.d, {
          status: UD
        })
      }), VD = (0, GD.jsxs)("div", {
        className: "SliderText",
        children: [nD, void 0 !== qD && (0, GD.jsx)(zD.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: qD
        })]
      });
      return "toggle" === FD.kind ? (0, GD.jsxs)(GD.Fragment, {
        children: [(0, GD.jsx)(pD.d, {
          label: nD,
          checked: !0 === kD,
          circleInfoText: qD,
          disabled: xD,
          onClick: LD
        }), ZD]
      }) : "choice" === FD.kind && cD.length <= 3 ? (0, GD.jsxs)(GD.Fragment, {
        children: [(0, GD.jsx)(pD.e, {
          label: nD,
          options: cD,
          value: String(kD),
          circleInfoText: qD,
          onChange: LD
        }), ZD]
      }) : (0, GD.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [VD, "choice" === FD.kind && (0, GD.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": CD
          },
          children: (0, GD.jsx)(tD.e, {
            options: cD,
            value: String(kD),
            disabled: xD,
            revealOnOpen: !0,
            onChange: DD => {
              LD(DD.value)
            }
          })
        }), ("number" === FD.kind || "text" === FD.kind) && (0, GD.jsx)(rD.f, {
          value: null === kD ? "" : String(kD),
          placeholder: ID,
          ariaLabel: nD,
          onSave: DD => {
            const JD = DD.trim(),
              kD = Number(JD);
            return LD("number" === FD.kind && "" !== JD && Number.isFinite(kD) ? kD : JD)
          }
        }), "action" === FD.kind && (0, GD.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [cD.length > 3 && (0, GD.jsx)(tD.e, {
            options: cD,
            value: {
              value: "",
              label: null !== ID && void 0 !== ID ? ID : nD
            },
            disabled: xD,
            revealOnOpen: !0,
            onChange: DD => {
              fD(DD.value)
            }
          }), cD.length > 0 && cD.length <= 3 && cD.map((DD => (0, GD.jsx)(jD.l, {
            className: "SmallTextLight",
            disabled: xD,
            onClick: () => {
              fD(DD.value)
            },
            children: DD.label
          }, DD.value))), 0 === cD.length && (0, GD.jsx)(jD.l, {
            className: "SmallTextLight",
            disabled: xD,
            onClick: () => {
              fD()
            },
            children: null !== ID && void 0 !== ID ? ID : nD
          })]
        }), "names" === FD.kind && (0, GD.jsx)(SD, {
          names: Array.isArray(kD) ? kD : [],
          pending: xD,
          onAction: fD
        }), ZD]
      })
    }));

    function SD(DD) {
      let {
        names: JD,
        pending: FD,
        onAction: UD
      } = DD;
      const {
        t: xD
      } = (0, sD.I)(), dD = (0, kD.useRef)(null), [uD, pD] = (0, kD.useState)(""), zD = () => {
        const DD = uD.trim();
        "" !== DD && (UD(DD, "add"), dD.current && (dD.current.value = ""), pD(""))
      };
      return (0, GD.jsxs)("div", {
        className: "LobbyManageNames",
        children: [JD.map((DD => (0, GD.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, GD.jsx)("span", {
            className: "LobbyManageNameText",
            children: DD
          }), (0, GD.jsx)(jD.l, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: xD("lobbyManage:removeName", {
              name: DD
            }),
            disabled: FD,
            onClick: () => {
              UD(DD, "remove")
            },
            children: (0, GD.jsx)(yD.e, {
              name: "xmark"
            })
          })]
        }, DD))), (0, GD.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, GD.jsx)(eD.b, {
            domRef: dD,
            placeholderText: xD("lobbyManage:namePlaceholder"),
            ariaLabel: xD("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: DD => {
              pD(DD)
            },
            onEnter: zD
          }), (0, GD.jsx)(jD.l, {
            className: "SmallTextLight",
            disabled: FD || "" === uD.trim(),
            onClick: zD,
            children: xD("lobbyManage:addHere")
          })]
        })]
      })
    }
    var fD = FD(44794);

    function nD(DD) {
      let {
        manage: JD,
        rowsShown: FD
      } = DD;
      const {
        t: pD
      } = (0, sD.I)(), zD = (0, UD.l)("hiddenPlayerNames"), {
        rules: jD
      } = JD.state, tD = (0, uD.f)(), eD = DD => {
        const JD = tD.get(DD.key);
        return void 0 === JD ? DD.value : JD
      }, yD = (0, fD.d)(jD, eD), [hD] = (0, kD.useState)((() => (0, fD.b)(yD).map((DD => DD.key)))), rD = FD === 1 / 0 ? null : new Set(hD.slice(0, FD)), BD = DD => null === rD || rD.has(DD.key), {
        hold: SD
      } = tD, nD = (0, kD.useCallback)(((DD, FD) => {
        (0, xD.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: DD.key
        });
        const kD = JD.send({
          type: "setRule",
          key: DD.key,
          value: FD
        }, `rule:${DD.key}`);
        return SD(DD.key, FD, kD), kD
      }), [JD, SD]), qD = (0, kD.useCallback)(((DD, FD, kD) => {
        (0, xD.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: DD.key
        }), JD.send({
          type: "ruleAction",
          key: DD.key,
          ...void 0 === FD ? {} : {
            arg: FD
          },
          ...void 0 === kD ? {} : {
            op: kD
          }
        }, `rule:${DD.key}`, void 0 === kD ? pD("lobbyManage:setJustNow") : void 0)
      }), [JD, pD]), ID = DD => {
        const FD = `rule:${DD.key}`;
        return (0, GD.jsx)(LD, {
          rule: DD,
          value: eD(DD),
          status: JD.statusOf(FD),
          pending: JD.isPending(FD),
          hiddenNames: zD,
          PuD: nD,
          onAction: qD
        }, DD.key)
      };
      return (0, GD.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: yD.map((DD => {
          let {
            group: JD,
            title: FD,
            items: sD
          } = DD;
          const UD = sD.filter((DD => {
            let {
              rule: JD
            } = DD;
            return BD(JD)
          }));
          return 0 === UD.length ? null : (0, GD.jsxs)(kD.Fragment, {
            children: [(0, GD.jsx)(dD.e, {
              label: pD(FD)
            }), UD.map((DD => {
              let {
                rule: JD,
                children: FD
              } = DD;
              return 0 === FD.length ? ID(JD) : (0, GD.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [ID(JD), FD.filter(BD).map(ID)]
              }, JD.key)
            }))]
          }, JD)
        }))
      })
    }
  },
  44770: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      f: () => xD
    });
    var kD = FD(424),
      sD = FD(1447);

    function UD(DD, JD, FD) {
      return JD.map((JD => {
        if ("string" === typeof JD) return JD;
        const kD = "str" in JD ? JD.str : JD;
        return "string" === typeof kD ? kD : "entityName" in kD ? kD.entityName : "translationKey" in kD ? DD(kD.translationKey, (0, sD.u)(kD.params, FD)) : ""
      })).join("")
    }

    function xD(DD, JD, FD, UD, xD) {
      return xD - UD < 6e4 ? DD(`${FD}JustNow`) : DD(FD, {
        time: (0, kD.hb)((0, sD.s)(JD, FD), UD, xD)
      })
    }
  },
  44794: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      d: () => sD
    });
    const kD = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function sD(DD, JD) {
      return kD.map((FD => {
        let {
          group: kD,
          title: sD
        } = FD;
        const UD = DD.filter((DD => DD.group === kD && void 0 === DD.parent)).map((FD => {
          const kD = !0 === JD(FD) ? DD.filter((DD => DD.parent === FD.key)) : [];
          return {
            rule: FD,
            children: kD
          }
        }));
        return {
          group: kD,
          title: sD,
          items: UD
        }
      }))
    }

    function UD(DD) {
      return DD.flatMap((DD => {
        let {
          items: JD
        } = DD;
        return JD.flatMap((DD => {
          let {
            rule: JD,
            children: FD
          } = DD;
          return [JD, ...FD]
        }))
      }))
    }
  },
  44760: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD
    });
    var kD = FD(66),
      sD = FD(6184);

    function UD(DD, JD) {
      const [FD, UD] = (0, kD.useState)(DD), xD = FD >= JD;
      return xD && FD !== 1 / 0 && UD(1 / 0), (0, kD.useLayoutEffect)((() => {
        if (xD) return;
        let DD = !0;
        return (0, sD.g)().then((() => {
          DD && UD((DD => DD + 1))
        })), () => {
          DD = !1
        }
      }), [FD, xD]), xD ? 1 / 0 : FD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);