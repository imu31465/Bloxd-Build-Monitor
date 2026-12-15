export const id = 342;
export const ids = [342];
export const modules = {
  43464: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => oO
    });
    var kO = EO(58),
      LO = EO(6594),
      zO = EO(1358),
      nO = EO(2498),
      dO = EO(1973),
      BO = EO(1787),
      HO = EO(5161),
      QO = EO(1768),
      hO = EO(1772),
      VO = EO(2391),
      tO = EO(41440),
      gO = EO(41452),
      wO = EO(41447),
      bO = EO(41443),
      DO = EO(2833),
      UO = EO(43433),
      RO = EO(5167),
      KO = EO(41455),
      cO = EO(41462),
      FO = EO(41471);
    const fO = 8;

    function GO(OO) {
      const yO = new Set;
      for (const EO of OO) yO.add(EO.toLowerCase());
      return yO
    }
    var ZO = EO(43455),
      vO = EO(43460),
      JO = EO(5245),
      pO = EO(1265);

    function mO(OO) {
      var yO, EO;
      let {
        state: LO,
        lobbyName: BO,
        listed: QO,
        isListed: hO,
        pR: VO,
        lG: tO,
        statusOf: gO
      } = OO;
      const {
        t: wO,
        selectedLanguage: DO
      } = (0, zO.B)(), UO = (0, dO.l)(), mO = (0, nO.k)("players"), jO = null === mO.localId ? null : null !== (yO = null === (EO = mO.byId[mO.localId]) || void 0 === EO ? void 0 : EO.name) && void 0 !== yO ? yO : null, sO = (0, kO.useMemo)((() => (0, bO.l)(UO.friends, BO, LO.here.map((OO => OO.name)))), [UO.friends, BO, LO.here]), oO = new Map(sO.map((OO => [OO.friend.name.toLowerCase(), OO]))), iO = function(OO) {
        let {
          refused: yO,
          listed: EO,
          here: kO,
          friends: LO,
          excluded: zO
        } = OO;
        const nO = GO(zO),
          dO = OO => OO.filter((OO => {
            const yO = OO.toLowerCase();
            return !nO.has(yO) && (nO.add(yO), !0)
          }));
        return {
          added: [],
          refused: dO(yO),
          listed: dO(EO),
          suggested: dO([...kO, ...LO])
        }
      }({
        refused: LO.refused.map((OO => OO.name)),
        listed: QO,
        here: LO.here.map((OO => OO.name)),
        friends: sO.flatMap((OO => "here" === OO.place ? [] : [OO.friend.name])),
        excluded: [...null === jO ? [] : [jO], ...[...LO.here, ...LO.away].flatMap((OO => "none" === OO.role || (0, bO.n)(QO, OO.name) ? [] : [OO.name]))]
      }), [lO] = (0, kO.useState)(iO), [TO, uO] = (0, kO.useState)([]), qO = function(OO, yO, EO) {
        const kO = GO(EO),
          LO = GO([...EO, ...OO.refused, ...OO.listed, ...OO.suggested]),
          zO = EO => [...OO[EO].filter((OO => !kO.has(OO.toLowerCase()))), ...yO[EO].filter((OO => {
            const yO = OO.toLowerCase();
            return !LO.has(yO) && (LO.add(yO), !0)
          }))];
        return {
          added: [...EO],
          refused: zO("refused"),
          listed: zO("listed"),
          suggested: zO("suggested")
        }
      }(lO, iO, TO), xO = (OO, yO) => {
        var EO, kO;
        const zO = OO.toLowerCase(),
          nO = oO.get(zO),
          dO = LO.here.find((OO => OO.name.toLowerCase() === zO)),
          BO = LO.refused.find((OO => OO.name.toLowerCase() === zO)),
          HO = null !== (EO = null === gO || void 0 === gO ? void 0 : gO(OO)) && void 0 !== EO ? EO : null;
        let QO = null;
        HO ? QO = (0, pO.jsx)(vO.c, {
          status: HO
        }) : BO ? QO = (0, ZO.f)(wO, DO.code, "lobbyManage:triedToJoinAgo", BO.at, Date.now()) : nO && dO ? QO = wO("lobbyManage:friendHere") : nO ? QO = "online" === nO.place ? wO("lobbyManage:friendOnline") : wO("lobbyManage:friend") : dO && (QO = wO("lobbyManage:hereStatus"));
        let tO = null !== (kO = null === nO || void 0 === nO ? void 0 : nO.friend) && void 0 !== kO ? kO : (0, KO.d)(OO, null);
        return !nO && null !== dO && void 0 !== dO && dO.id && (tO = (0, RO.i)(dO.id, dO.name).playerSocialPreview), (0, pO.jsx)(cO.d, {
          playerSocialPreview: tO,
          isFriend: void 0 !== nO,
          hideFriendBadge: !0,
          status: QO,
          zIndex: yO,
          xh: {
            on: hO(OO),
            onChange: yO => {
              VO(OO, yO)
            }
          }
        }, zO)
      }, NO = [...qO.added, ...qO.refused];
      return (0, pO.jsxs)(JO.e, {
        className: "LobbyManageBox",
        children: [(0, pO.jsx)(HO.i, {
          label: wO("worldSocial:whitelist"),
          meta: QO.length
        }), (0, pO.jsx)(FO.c, {
          label: wO("lobbyManage:add"),
          icon: "user-check",
          placeholder: wO("socialBar:enterPlayerName"),
          onSubmit: async OO => {
            const yO = await tO(OO);
            return yO.ok && uO((yO => [OO, ...yO])), yO
          }
        }), NO.length > 0 && (0, pO.jsx)("div", {
          className: "PlayerRows",
          children: NO.map(((OO, yO) => xO(OO, NO.length - yO)))
        }), (0, pO.jsx)(vO.b, {
          names: qO.listed,
          cap: fO,
          filterFrom: fO,
          moreLabel: wO("lobbyManage:allOnWhitelist", {
            count: qO.listed.length
          }),
          renderRow: xO
        }), (0, pO.jsx)(vO.b, {
          names: qO.suggested,
          cap: fO,
          filterFrom: null,
          moreLabel: wO("lobbyManage:allCount", {
            count: qO.suggested.length
          }),
          renderRow: xO
        })]
      })
    }

    function jO(OO) {
      let {
        manage: yO,
        listing: EO
      } = OO;
      const {
        t: kO
      } = (0, zO.B)(), LO = (OO, EO) => ((0, BO.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: OO
      }), yO.send({
        type: "setListing",
        field: OO,
        value: EO
      }, `listing:${OO}`)), nO = OO => {
        const EO = yO.statusOf(`listing:${OO}`);
        return EO && !EO.ok && (0, pO.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, pO.jsx)(vO.c, {
            status: EO
          })
        })
      };
      return (0, pO.jsxs)(JO.e, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, pO.jsx)(HO.i, {
          label: kO("lobbyManage:inWorldsList")
        }), (0, pO.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, pO.jsx)("div", {
            className: "SliderText",
            children: kO("lobbyManage:description")
          }), (0, pO.jsx)(vO.d, {
            value: EO.description,
            ariaLabel: kO("lobbyManage:description"),
            wide: !0,
            onSave: OO => LO("description", OO)
          })]
        }), nO("description"), (0, pO.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, pO.jsx)("div", {
            className: "SliderText",
            children: kO("lobbyManage:emojis")
          }), (0, pO.jsx)(vO.d, {
            value: EO.emojis,
            ariaLabel: kO("lobbyManage:emojis"),
            onSave: OO => LO("emojis", OO)
          })]
        }), nO("emojis"), (0, pO.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, pO.jsx)("div", {
            className: "SliderText",
            children: kO("lobbyManage:colour")
          }), (0, pO.jsx)(sO, {
            value: EO.colour,
            ariaLabel: kO("lobbyManage:colour"),
            onSave: OO => {
              LO("colour", OO)
            }
          })]
        }), nO("colour")]
      })
    }

    function sO(OO) {
      let {
        value: yO,
        ariaLabel: EO,
        onSave: LO
      } = OO;
      const zO = (0, kO.useRef)(null),
        nO = (0, kO.useRef)({
          value: yO,
          onSave: LO
        });
      nO.current = {
        value: yO,
        onSave: LO
      };
      const dO = (0, kO.useRef)(null),
        BO = (0, kO.useRef)(!1),
        HO = OO => {
          BO.current && OO.value !== nO.current.value && OO.value !== dO.current && (dO.current = OO.value, nO.current.onSave(OO.value))
        };
      return (0, kO.useEffect)((() => {
        zO.current && document.activeElement !== zO.current && (zO.current.value = yO)
      }), [yO]), (0, kO.useEffect)((() => {
        const OO = zO.current,
          yO = () => {
            HO(OO)
          };
        return OO.addEventListener("change", yO), () => {
          OO.removeEventListener("change", yO), HO(OO)
        }
      }), []), (0, pO.jsx)("input", {
        ref: zO,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: yO,
        "aria-label": EO,
        onInput: () => {
          BO.current = !0
        },
        onBlur: OO => {
          HO(OO.currentTarget)
        }
      })
    }

    function oO(OO) {
      let {
        manage: yO
      } = OO;
      const {
        lobbyName: EO,
        shownLobbyName: kO
      } = (0, nO.k)("connectedGame");
      return yO.state.you.canSetVisibility && null !== EO ? (0, pO.jsx)(lO, {
        manage: yO,
        lobbyName: EO,
        worldCode: null !== kO && void 0 !== kO ? kO : EO
      }, EO) : (0, pO.jsx)(TO, {
        manage: yO,
        lobbyName: null !== EO && void 0 !== EO ? EO : ""
      })
    }

    function iO(OO) {
      return OO.map((OO => OO.toLowerCase())).sort().join(",")
    }

    function lO(OO) {
      var yO;
      let {
        manage: EO,
        lobbyName: nO,
        worldCode: VO
      } = OO;
      const {
        t: UO
      } = (0, zO.B)(), {
        settings: RO,
        loading: KO,
        change: cO,
        retry: FO,
        refresh: fO
      } = (0, tO.d)(nO), GO = (0, dO.l)(), {
        state: ZO
      } = EO, sO = (0, kO.useRef)(RO);
      sO.current = RO;
      const oO = iO(null !== (yO = ZO.whitelist) && void 0 !== yO ? yO : []),
        lO = null !== ZO.whitelist;
      (0, kO.useEffect)((() => {
        const OO = sO.current;
        null !== OO && (OO.visibility !== ZO.visibility || lO && iO(OO.whitelist) !== oO) && fO()
      }), [ZO.visibility, oO, lO, fO]);
      const TO = async (OO, yO) => {
        let EO = null;
        return await cO(OO, yO, {
          quiet: !0,
          onAnswer: OO => {
            EO = OO
          }
        }), EO
      }, uO = (OO, yO) => {
        null !== yO && "error" in yO && EO.showStatus(OO, {
          ok: !1,
          text: [UO(yO.error)]
        })
      }, qO = async OO => {
        if (null === RO || OO === RO.visibility) return;
        (0, BO.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: OO
        });
        const yO = "whitelist" === OO ? (0, bO.i)((0, bO.l)(GO.friends, nO, ZO.here.map((OO => OO.name))), DO.g.getRecentlyInvited(nO), RO.whitelist) : [],
          EO = await TO({
            setVisibility: OO
          }, (yO => ({
            ...yO,
            visibility: OO
          })));
        uO("mode", EO), null === EO || "error" in EO || await (async OO => {
          for (const yO of (0, bO.p)(OO, LO.A))
            if (!await cO({
                whitelistAdd: yO
              }, (OO => (0, bO.t)(OO, yO, !0)))) return !1;
          return !0
        })(yO)
      }, xO = (0, kO.useMemo)((() => {
        var OO;
        if (null === RO) return [];
        const yO = null !== (OO = ZO.whitelist) && void 0 !== OO ? OO : [];
        return [...yO.filter((OO => (0, bO.n)(RO.whitelist, OO))), ...RO.whitelist.filter((OO => !(0, bO.n)(yO, OO)))]
      }), [RO, ZO.whitelist]), NO = EO.statusOf("mode");
      return (0, pO.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, pO.jsxs)(JO.e, {
          className: "LobbyManageBox",
          children: [(0, pO.jsx)(HO.i, {
            label: UO("worldSocial:whoCanJoin")
          }), null === RO && KO && (0, pO.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, pO.jsx)(hO.d, {})
          }), null === RO && !KO && (0, pO.jsx)(QO.g, {
            className: "SmallTextLight",
            onClick: FO,
            children: UO("worldSocial:loadFailed")
          }), null !== RO && (0, pO.jsx)(gO.e, {
            visibility: RO.visibility,
            onPick: OO => {
              qO(OO)
            }
          }), NO && (0, pO.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, pO.jsx)(vO.c, {
              status: NO
            })
          }), null !== RO && "private" !== RO.visibility && (0, pO.jsx)(wO.c, {
            worldCode: VO,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === RO || void 0 === RO ? void 0 : RO.visibility) && (0, pO.jsx)(mO, {
          state: ZO,
          lobbyName: nO,
          listed: xO,
          isListed: OO => (0, bO.n)(RO.whitelist, OO),
          pR: (OO, yO) => {
            (0, BO.reportAnalyticsClick)(yO ? {
              id: "lobby_manage.whitelist_add",
              value: "xh"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), TO(yO ? {
              whitelistAdd: [OO]
            } : {
              whitelistRemove: OO
            }, (EO => (0, bO.t)(EO, [OO], yO))).then((yO => {
              uO(`whitelist:${OO.toLowerCase()}`, yO)
            }))
          },
          lG: async OO => {
            (0, BO.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const yO = await TO({
              whitelistAdd: [OO]
            }, (yO => (0, bO.t)(yO, [OO], !0)));
            return null === yO ? {
              ok: !1,
              error: UO("worldSocial:changeFailed")
            } : "error" in yO ? {
              ok: !1,
              error: UO(yO.error)
            } : (0, bO.n)(yO.notFound, OO) ? {
              ok: !1,
              error: UO("lobbyManage:noPlayerCalled", {
                playerName: OO
              })
            } : {
              ok: !0
            }
          },
          statusOf: OO => EO.statusOf(`whitelist:${OO.toLowerCase()}`)
        }), "public" === (null === RO || void 0 === RO ? void 0 : RO.visibility) && null !== ZO.listing && (0, pO.jsx)(jO, {
          manage: EO,
          listing: ZO.listing
        })]
      })
    }

    function TO(OO) {
      var yO;
      let {
        manage: EO,
        lobbyName: kO
      } = OO;
      const {
        t: LO
      } = (0, zO.B)(), {
        state: nO
      } = EO, dO = (0, UO.f)(), QO = null !== (yO = nO.whitelist) && void 0 !== yO ? yO : [];
      return (0, pO.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, pO.jsxs)(JO.e, {
          className: "LobbyManageBox",
          children: [(0, pO.jsx)(HO.i, {
            label: LO("worldSocial:whoCanJoin")
          }), (0, pO.jsx)("div", {
            className: "LobbyManageModeText",
            children: LO(`worldSocial:${nO.visibility}`)
          })]
        }), "whitelist" === nO.visibility && nO.you.canEditWhitelist && (0, pO.jsx)(mO, {
          state: nO,
          lobbyName: kO,
          listed: QO,
          isListed: OO => {
            var yO;
            return null !== (yO = dO.get(OO.toLowerCase())) && void 0 !== yO ? yO : (0, bO.n)(QO, OO)
          },
          pR: (OO, yO) => {
            (0, BO.reportAnalyticsClick)(yO ? {
              id: "lobby_manage.whitelist_add",
              value: "xh"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const kO = OO.toLowerCase();
            dO.hold(kO, yO, EO.send(yO ? {
              type: "whitelistAdd",
              names: [OO]
            } : {
              type: "whitelistRemove",
              name: OO
            }, `whitelist:${kO}`))
          },
          lG: async OO => {
            (0, BO.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const yO = await EO.send({
              type: "whitelistAdd",
              names: [OO]
            }, "whitelist-field");
            return yO.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, pO.jsx)(VO.b, {
                text: yO.message
              })
            }
          },
          statusOf: OO => EO.statusOf(`whitelist:${OO.toLowerCase()}`)
        }), "public" === nO.visibility && null !== nO.listing && (0, pO.jsx)(jO, {
          manage: EO,
          listing: nO.listing
        })]
      })
    }
  },
  43460: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => tO,
      c: () => VO,
      d: () => gO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1358),
      dO = EO(2391),
      BO = EO(2086),
      HO = EO(5161),
      QO = EO(1674),
      hO = EO(1265);

    function VO(OO) {
      let {
        status: yO
      } = OO;
      return (0, hO.jsx)("span", {
        className: zO()("LobbyManageStatus", {
          LobbyManageStatusRefused: !yO.ok
        }),
        children: (0, hO.jsx)(dO.b, {
          text: yO.text
        })
      })
    }

    function tO(OO) {
      let {
        names: yO,
        cap: EO,
        filterFrom: LO,
        moreLabel: zO,
        reveal: dO = null,
        renderRow: VO
      } = OO;
      const {
        t: tO
      } = (0, nO.B)(), [gO, wO] = (0, kO.useState)(!1), [bO, DO] = (0, kO.useState)(""), UO = gO || null !== dO && yO.indexOf(dO) >= EO, RO = (UO || yO.length <= EO) && null !== LO && yO.length > LO, KO = bO.trim().toLowerCase();
      let cO = UO ? yO : yO.slice(0, EO);
      return RO && "" !== KO && (cO = cO.filter((OO => OO.toLowerCase().includes(KO)))), (0, hO.jsxs)(hO.Fragment, {
        children: [RO && (0, hO.jsx)(BO.d, {
          className: "LobbyManageFilter",
          placeholderText: tO("lobbyManage:findName"),
          ariaLabel: tO("lobbyManage:findName"),
          onValueChange: OO => {
            DO(OO)
          }
        }), cO.length > 0 && (0, hO.jsx)("div", {
          className: "PlayerRows",
          children: cO.map(((OO, yO) => VO(OO, cO.length - yO)))
        }), !UO && yO.length > EO && (0, hO.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, hO.jsx)(HO.i, {
            label: (0, hO.jsxs)(hO.Fragment, {
              children: [zO, " ", (0, hO.jsx)(QO.c, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              wO(!0)
            }
          })
        })]
      })
    }

    function gO(OO) {
      let {
        value: yO,
        placeholder: EO,
        ariaLabel: LO,
        maxLength: nO,
        wide: dO = !1,
        onSave: HO
      } = OO;
      const QO = (0, kO.useRef)(null),
        [VO, tO] = (0, kO.useState)(0),
        gO = (0, kO.useRef)(!0),
        wO = (0, kO.useRef)(null),
        bO = (0, kO.useRef)({
          value: yO,
          onSave: HO
        });
      bO.current = {
        value: yO,
        onSave: HO
      };
      const DO = () => {
        const OO = wO.current;
        wO.current = null, null !== OO && OO !== bO.current.value && bO.current.onSave(OO).then((() => {
          gO.current && tO((OO => OO + 1))
        }))
      };
      return (0, kO.useEffect)((() => {
        null === wO.current && QO.current && (QO.current.value = yO)
      }), [yO, VO]), (0, kO.useEffect)((() => () => {
        gO.current = !1, DO()
      }), []), (0, hO.jsx)("div", {
        className: zO()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: dO
        }),
        onBlur: DO,
        children: (0, hO.jsx)(BO.d, {
          domRef: QO,
          defaultValue: yO,
          placeholderText: EO,
          ariaLabel: LO,
          maxLength: nO,
          onValueChange: OO => {
            wO.current = OO
          },
          onEnter: DO
        })
      })
    }
  },
  43447: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => vO
    });
    var kO = EO(58),
      LO = EO(1358),
      zO = EO(2498),
      nO = EO(5161),
      dO = EO(1768),
      BO = EO(1674),
      HO = EO(41211),
      QO = EO(1787),
      hO = EO(5008),
      VO = EO(5167),
      tO = EO(41455),
      gO = EO(5107),
      wO = EO(43433),
      bO = EO(43455),
      DO = EO(43460),
      UO = EO(1265);
    const RO = ["mod", "coOwner"],
      KO = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function cO(OO) {
      var yO, EO, zO;
      let {
        name: nO,
        place: cO,
        openedIn: FO,
        isYou: fO,
        manage: GO,
        hiddenNames: ZO,
        zIndex: vO
      } = OO;
      const {
        t: JO,
        selectedLanguage: pO
      } = (0, LO.B)(), [mO, jO] = (0, kO.useState)(null), {
        state: sO
      } = GO, oO = `player:${nO}`, iO = (0, HO.g)(cO, null !== sO.gamemodes), lO = GO.statusOf(oO), TO = GO.isPending(oO), uO = (0, wO.f)(), qO = Date.now(), xO = OO => {
        var yO, EO;
        return null !== (yO = null === (EO = (OO => sO.roles.find((yO => yO.role === OO)))(OO)) || void 0 === EO ? void 0 : EO.label) && void 0 !== yO ? yO : OO
      }, NO = OO => {
        const yO = KO[OO];
        return void 0 === yO ? void 0 : JO(yO)
      }, IO = "here" === cO.section || "away" === cO.section ? cO.player : null, YO = null !== (yO = uO.get("role")) && void 0 !== yO ? yO : null === IO || void 0 === IO ? void 0 : IO.role, XO = "here" === cO.section ? cO.player.id : null, {
        playerSocialPreview: aO,
        isFriend: CO
      } = null === XO ? {
        playerSocialPreview: (0, tO.d)(nO, null),
        isFriend: !1
      } : (0, VO.i)(XO, nO), PO = function() {
        GO.send(...arguments)
      }, rO = (OO, yO) => {
        uO.hold("role", OO, GO.send({
          type: "setRole",
          name: nO,
          role: OO
        }, oO, yO))
      };
      let WO = null;
      if ("ban" === (null === mO || void 0 === mO ? void 0 : mO.kind)) WO = JO("lobbyManageEntry:banConfirm", {
        playerName: nO
      });
      else if ("role" === (null === mO || void 0 === mO ? void 0 : mO.kind)) {
        var AO;
        WO = `${JO("lobbyManage:roleConfirm",{playerName:nO,role:xO(mO.role)})} ${null!==(AO=NO(mO.role))&&void 0!==AO?AO:""}`
      } else if (lO) WO = (0, UO.jsx)(DO.c, {
        status: lO
      });
      else if (fO) WO = JO("lobbyManage:you");
      else if ("here" === cO.section) "none" === cO.player.role && qO - cO.player.at < 6e5 && (WO = (0, bO.f)(JO, pO.code, "lobbyManage:joinedAgo", cO.player.at, qO));
      else if ("away" === cO.section) {
        if (cO.player.at > 0) {
          const OO = "kicked" === cO.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          WO = (0, bO.f)(JO, pO.code, OO, cO.player.at, qO)
        }
      } else "banned" === cO.section ? null !== cO.bannedAt && (WO = (0, bO.f)(JO, pO.code, "lobbyManage:bannedAgo", cO.bannedAt, qO)) : "banned" === FO && (WO = JO("lobbyManageEntry:unbanned"));
      return (0, UO.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": nO,
        children: (0, UO.jsxs)(hO.f, {
          playerSocialPreview: aO,
          isFriend: CO,
          status: WO,
          opensProfileCard: !fO && (0, VO.m)(!0, nO, ZO),
          zIndex: vO,
          children: [null !== mO && (0, UO.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === mO.kind && (0, UO.jsxs)(dO.N, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                jO(null), PO({
                  type: "ban",
                  name: nO
                }, oO)
              },
              children: [(0, UO.jsx)(BO.c, {
                name: "gavel"
              }), (0, UO.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: JO("lobbyManageEntry:ban")
              })]
            }), "role" === mO.kind && (0, UO.jsx)(dO.d, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: mO.role
              },
              onClick: () => {
                jO(null), rO(mO.role)
              },
              children: JO("lobbyManage:makeRole", {
                role: xO(mO.role)
              })
            }), (0, UO.jsx)(dO.g, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                jO(null)
              },
              children: JO("general:cancel")
            })]
          }), null === mO && (0, UO.jsxs)(UO.Fragment, {
            children: [(0, UO.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [iO.gamemode && null !== IO && (0, UO.jsx)(gO.c, {
                options: (null !== (EO = sO.gamemodes) && void 0 !== EO ? EO : []).map((OO => ({
                  value: OO.value,
                  label: (0, bO.b)(JO, OO.label, ZO)
                }))),
                value: null !== (zO = uO.get("gamemode")) && void 0 !== zO ? zO : IO.gamemode,
                disabled: TO,
                revealOnOpen: !0,
                onChange: OO => {
                  (0, QO.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: OO.value
                  }), uO.hold("gamemode", OO.value, GO.send({
                    type: "setGamemode",
                    name: nO,
                    gamemode: OO.value
                  }, oO))
                }
              }), iO.roles.length > 0 && null !== IO && (0, UO.jsx)(gO.c, {
                options: [...sO.roles].reverse().filter((OO => iO.roles.includes(OO.role))).map((OO => ({
                  value: OO.role,
                  label: OO.label
                }))),
                value: "none" === YO ? void 0 : YO,
                placeholder: JO("lobbyManageEntry:giveRole"),
                disabled: TO,
                revealOnOpen: !0,
                onChange: OO => {
                  var yO;
                  (yO = OO.value) !== (null === IO || void 0 === IO ? void 0 : IO.role) && (RO.includes(yO) ? jO({
                    kind: "role",
                    role: yO
                  }) : ((0, QO.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: yO
                  }), rO(yO, NO(yO))))
                }
              }), null !== iO.fixedRole && (0, UO.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: xO(iO.fixedRole)
              })]
            }), (0, UO.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [iO.kick && (0, UO.jsxs)(dO.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${JO("lobbyManageEntry:kick")} ${nO}`,
                disabled: TO,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  PO({
                    type: "kick",
                    name: nO
                  }, oO)
                },
                children: [(0, UO.jsx)(BO.c, {
                  name: "person-falling-burst"
                }), (0, UO.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: JO("lobbyManageEntry:kick")
                })]
              }), iO.ban && (0, UO.jsxs)(dO.R, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${JO("lobbyManageEntry:ban")} ${nO}`,
                disabled: TO,
                padDestructive: !0,
                onClick: () => {
                  jO({
                    kind: "ban"
                  })
                },
                children: [(0, UO.jsx)(BO.c, {
                  name: "gavel"
                }), (0, UO.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: JO("lobbyManageEntry:ban")
                })]
              }), iO.unban && (0, UO.jsxs)(dO.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${JO("lobbyManageEntry:unban")} ${nO}`,
                disabled: TO,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  PO({
                    type: "unban",
                    name: nO
                  }, oO)
                },
                children: [(0, UO.jsx)(BO.c, {
                  name: "user-unlock"
                }), (0, UO.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: JO("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var FO = EO(5245);
    const fO = 5,
      GO = 20,
      ZO = 20;

    function vO(OO) {
      var yO, EO, QO, hO;
      let {
        manage: VO,
        focusRequest: tO,
        onFocused: gO
      } = OO;
      const {
        t: wO
      } = (0, LO.B)(), bO = (0, zO.k)("players"), RO = (0, zO.k)("hiddenPlayerNames"), KO = (0, kO.useRef)(null), {
        state: vO
      } = VO, JO = null === bO.localId ? null : null !== (yO = null === (EO = bO.byId[bO.localId]) || void 0 === EO ? void 0 : EO.name) && void 0 !== yO ? yO : null, [pO] = (0, kO.useState)((() => (0, HO.s)(vO, JO))), mO = (0, HO.m)(pO, vO, JO), [jO, sO] = (0, kO.useState)(!1), oO = (0, HO.f)(vO, JO), iO = VO.statusOf("kickAll");
      (0, kO.useEffect)((() => {
        var OO, yO;
        if (null === tO) return;
        const EO = null === (OO = KO.current) || void 0 === OO ? void 0 : OO.querySelector(`[data-lobby-manage-row="${CSS.escape(tO.name)}"]`);
        null === EO || void 0 === EO || EO.scrollIntoView({
          block: "center"
        }), null === EO || void 0 === EO || null === (yO = EO.querySelector(".ProfilePreview")) || void 0 === yO || yO.focus({
          preventScroll: !0
        }), gO(tO.seq)
      }), [null === tO || void 0 === tO ? void 0 : tO.seq]);
      const lO = OO => (yO, EO) => (0, UO.jsx)(cO, {
        name: yO,
        place: (0, HO.c)(vO, yO),
        openedIn: OO,
        isYou: yO === JO,
        manage: VO,
        hiddenNames: RO,
        zIndex: EO
      }, yO);
      return (0, UO.jsxs)("div", {
        ref: KO,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [mO.here.length > 0 && (0, UO.jsxs)(FO.e, {
          className: "LobbyManageBox",
          children: [(0, UO.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, UO.jsx)(nO.i, {
              label: wO("lobbyManage:here"),
              meta: vO.here.length
            }), oO >= HO.o && !jO && (0, UO.jsxs)(dO.R, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: VO.isPending("kickAll"),
              onClick: () => {
                sO(!0)
              },
              children: [(0, UO.jsx)(BO.c, {
                name: "person-falling-burst"
              }), " ", wO("lobbyManage:kickAll")]
            })]
          }), jO && oO >= HO.o && (0, UO.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, UO.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: wO("lobbyManage:kickAllConfirm", {
                count: oO
              })
            }), (0, UO.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, UO.jsx)(dO.N, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  sO(!1), VO.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: wO("lobbyManage:kickAll")
              }), (0, UO.jsx)(dO.g, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  sO(!1)
                },
                children: wO("general:cancel")
              })]
            })]
          }), iO && (0, UO.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, UO.jsx)(DO.c, {
              status: iO
            })
          }), (0, UO.jsx)(DO.b, {
            names: mO.here,
            cap: mO.here.length,
            filterFrom: ZO,
            moreLabel: "",
            renderRow: lO("here")
          })]
        }), mO.away.length > 0 && (0, UO.jsxs)(FO.e, {
          className: "LobbyManageBox",
          children: [(0, UO.jsx)(nO.i, {
            label: wO("lobbyManage:notHere"),
            meta: mO.away.length
          }), (0, UO.jsx)(DO.b, {
            names: mO.away,
            cap: fO,
            filterFrom: null,
            moreLabel: wO("lobbyManage:allCount", {
              count: mO.away.length
            }),
            reveal: null !== (QO = null === tO || void 0 === tO ? void 0 : tO.name) && void 0 !== QO ? QO : null,
            renderRow: lO("away")
          })]
        }), mO.banned.length > 0 && (0, UO.jsxs)(FO.e, {
          className: "LobbyManageBox",
          children: [(0, UO.jsx)(nO.i, {
            label: wO("lobbyManage:banned"),
            meta: mO.banned.length
          }), (0, UO.jsx)(DO.b, {
            names: mO.banned,
            cap: fO,
            filterFrom: GO,
            moreLabel: wO("lobbyManage:allCount", {
              count: mO.banned.length
            }),
            reveal: null !== (hO = null === tO || void 0 === tO ? void 0 : tO.name) && void 0 !== hO ? hO : null,
            renderRow: lO("banned")
          })]
        })]
      })
    }
  },
  43470: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => FO
    });
    var kO = EO(58),
      LO = EO(1358),
      zO = EO(2498),
      nO = EO(1787),
      dO = EO(5161),
      BO = EO(43433),
      HO = EO(9224),
      QO = EO(1643),
      hO = EO(1768),
      VO = EO(5107),
      tO = EO(2086),
      gO = EO(1674),
      wO = EO(43455),
      bO = EO(43460),
      DO = EO(1265);
    const UO = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const RO = (0, kO.memo)((function(OO) {
      var yO;
      let {
        rule: EO,
        value: kO,
        status: zO,
        pending: nO,
        hiddenNames: dO,
        nHO: BO,
        onAction: tO
      } = OO;
      const {
        t: gO
      } = (0, LO.B)(), RO = OO => BO(EO, OO), cO = (OO, yO) => {
        tO(EO, OO, yO)
      }, FO = (0, wO.b)(gO, EO.label, dO), fO = EO.info ? (0, wO.b)(gO, EO.info, dO) : void 0, GO = EO.placeholder ? (0, wO.b)(gO, EO.placeholder, dO) : void 0, ZO = (null !== (yO = EO.options) && void 0 !== yO ? yO : []).map((OO => ({
        value: OO.value,
        label: (0, wO.b)(gO, OO.label, dO)
      }))), vO = Math.max(0, ...ZO.map((OO => function(OO) {
        let yO = 0;
        for (const EO of OO) yO += UO.test(EO) ? 2 : 1;
        return yO
      }(OO.label)))), JO = zO && (0, DO.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, DO.jsx)(bO.c, {
          status: zO
        })
      }), pO = (0, DO.jsxs)("div", {
        className: "SliderText",
        children: [FO, void 0 !== fO && (0, DO.jsx)(QO.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: fO
        })]
      });
      return "toggle" === EO.kind ? (0, DO.jsxs)(DO.Fragment, {
        children: [(0, DO.jsx)(HO.d, {
          label: FO,
          checked: !0 === kO,
          circleInfoText: fO,
          disabled: nO,
          onClick: RO
        }), JO]
      }) : "choice" === EO.kind && ZO.length <= 3 ? (0, DO.jsxs)(DO.Fragment, {
        children: [(0, DO.jsx)(HO.e, {
          label: FO,
          options: ZO,
          value: String(kO),
          circleInfoText: fO,
          onChange: RO
        }), JO]
      }) : (0, DO.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [pO, "choice" === EO.kind && (0, DO.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": vO
          },
          children: (0, DO.jsx)(VO.c, {
            options: ZO,
            value: String(kO),
            disabled: nO,
            revealOnOpen: !0,
            onChange: OO => {
              RO(OO.value)
            }
          })
        }), ("number" === EO.kind || "text" === EO.kind) && (0, DO.jsx)(bO.d, {
          value: null === kO ? "" : String(kO),
          placeholder: GO,
          ariaLabel: FO,
          onSave: OO => {
            const yO = OO.trim(),
              kO = Number(yO);
            return RO("number" === EO.kind && "" !== yO && Number.isFinite(kO) ? kO : yO)
          }
        }), "action" === EO.kind && (0, DO.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [ZO.length > 3 && (0, DO.jsx)(VO.c, {
            options: ZO,
            value: {
              value: "",
              label: null !== GO && void 0 !== GO ? GO : FO
            },
            disabled: nO,
            revealOnOpen: !0,
            onChange: OO => {
              cO(OO.value)
            }
          }), ZO.length > 0 && ZO.length <= 3 && ZO.map((OO => (0, DO.jsx)(hO.g, {
            className: "SmallTextLight",
            disabled: nO,
            onClick: () => {
              cO(OO.value)
            },
            children: OO.label
          }, OO.value))), 0 === ZO.length && (0, DO.jsx)(hO.g, {
            className: "SmallTextLight",
            disabled: nO,
            onClick: () => {
              cO()
            },
            children: null !== GO && void 0 !== GO ? GO : FO
          })]
        }), "names" === EO.kind && (0, DO.jsx)(KO, {
          names: Array.isArray(kO) ? kO : [],
          pending: nO,
          onAction: cO
        }), JO]
      })
    }));

    function KO(OO) {
      let {
        names: yO,
        pending: EO,
        onAction: zO
      } = OO;
      const {
        t: nO
      } = (0, LO.B)(), dO = (0, kO.useRef)(null), [BO, HO] = (0, kO.useState)(""), QO = () => {
        const OO = BO.trim();
        "" !== OO && (zO(OO, "add"), dO.current && (dO.current.value = ""), HO(""))
      };
      return (0, DO.jsxs)("div", {
        className: "LobbyManageNames",
        children: [yO.map((OO => (0, DO.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, DO.jsx)("span", {
            className: "LobbyManageNameText",
            children: OO
          }), (0, DO.jsx)(hO.g, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: nO("lobbyManage:removeName", {
              name: OO
            }),
            disabled: EO,
            onClick: () => {
              zO(OO, "remove")
            },
            children: (0, DO.jsx)(gO.c, {
              name: "xmark"
            })
          })]
        }, OO))), (0, DO.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, DO.jsx)(tO.d, {
            domRef: dO,
            placeholderText: nO("lobbyManage:namePlaceholder"),
            ariaLabel: nO("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: OO => {
              HO(OO)
            },
            onEnter: QO
          }), (0, DO.jsx)(hO.g, {
            className: "SmallTextLight",
            disabled: EO || "" === BO.trim(),
            onClick: QO,
            children: nO("lobbyManage:addHere")
          })]
        })]
      })
    }
    var cO = EO(43478);

    function FO(OO) {
      let {
        manage: yO,
        rowsShown: EO
      } = OO;
      const {
        t: HO
      } = (0, LO.B)(), QO = (0, zO.k)("hiddenPlayerNames"), {
        rules: hO
      } = yO.state, VO = (0, BO.f)(), tO = OO => {
        const yO = VO.get(OO.key);
        return void 0 === yO ? OO.value : yO
      }, gO = (0, cO.g)(hO, tO), [wO] = (0, kO.useState)((() => (0, cO.c)(gO).map((OO => OO.key)))), bO = EO === 1 / 0 ? null : new Set(wO.slice(0, EO)), UO = OO => null === bO || bO.has(OO.key), {
        hold: KO
      } = VO, FO = (0, kO.useCallback)(((OO, EO) => {
        (0, nO.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: OO.key
        });
        const kO = yO.send({
          type: "setRule",
          key: OO.key,
          value: EO
        }, `rule:${OO.key}`);
        return KO(OO.key, EO, kO), kO
      }), [yO, KO]), fO = (0, kO.useCallback)(((OO, EO, kO) => {
        (0, nO.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: OO.key
        }), yO.send({
          type: "ruleAction",
          key: OO.key,
          ...void 0 === EO ? {} : {
            arg: EO
          },
          ...void 0 === kO ? {} : {
            op: kO
          }
        }, `rule:${OO.key}`, void 0 === kO ? HO("lobbyManage:setJustNow") : void 0)
      }), [yO, HO]), GO = OO => {
        const EO = `rule:${OO.key}`;
        return (0, DO.jsx)(RO, {
          rule: OO,
          value: tO(OO),
          status: yO.statusOf(EO),
          pending: yO.isPending(EO),
          hiddenNames: QO,
          nHO: FO,
          onAction: fO
        }, OO.key)
      };
      return (0, DO.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: gO.map((OO => {
          let {
            group: yO,
            title: EO,
            items: LO
          } = OO;
          const zO = LO.filter((OO => {
            let {
              rule: yO
            } = OO;
            return UO(yO)
          }));
          return 0 === zO.length ? null : (0, DO.jsxs)(kO.Fragment, {
            children: [(0, DO.jsx)(dO.i, {
              label: HO(EO)
            }), zO.map((OO => {
              let {
                rule: yO,
                children: EO
              } = OO;
              return 0 === EO.length ? GO(yO) : (0, DO.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [GO(yO), EO.filter(UO).map(GO)]
              }, yO.key)
            }))]
          }, yO)
        }))
      })
    }
  },
  43455: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      f: () => nO
    });
    var kO = EO(404),
      LO = EO(1358);

    function zO(OO, yO, EO) {
      return yO.map((yO => {
        if ("string" === typeof yO) return yO;
        const kO = "str" in yO ? yO.str : yO;
        return "string" === typeof kO ? kO : "entityName" in kO ? kO.entityName : "translationKey" in kO ? OO(kO.translationKey, (0, LO.r)(kO.params, EO)) : ""
      })).join("")
    }

    function nO(OO, yO, EO, zO, nO) {
      return nO - zO < 6e4 ? OO(`${EO}JustNow`) : OO(EO, {
        time: (0, kO.W)((0, LO.q)(yO, EO), zO, nO)
      })
    }
  },
  43478: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      g: () => LO
    });
    const kO = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function LO(OO, yO) {
      return kO.map((EO => {
        let {
          group: kO,
          title: LO
        } = EO;
        const zO = OO.filter((OO => OO.group === kO && void 0 === OO.parent)).map((EO => {
          const kO = !0 === yO(EO) ? OO.filter((OO => OO.parent === EO.key)) : [];
          return {
            rule: EO,
            children: kO
          }
        }));
        return {
          group: kO,
          title: LO,
          items: zO
        }
      }))
    }

    function zO(OO) {
      return OO.flatMap((OO => {
        let {
          items: yO
        } = OO;
        return yO.flatMap((OO => {
          let {
            rule: yO,
            children: EO
          } = OO;
          return [yO, ...EO]
        }))
      }))
    }
  },
  43433: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      f: () => dO
    });
    var kO = EO(58),
      LO = EO(4082),
      zO = EO(41202);

    function nO() {
      const OO = (0, LO.k)("lobbyManage"),
        [yO, EO] = (0, kO.useReducer)((OO => OO + 1), 0),
        [nO] = (0, kO.useState)((() => new zO.b(EO)));
      return (0, kO.useEffect)((() => {
        const OO = nO.nextDeadline();
        if (null === OO) return;
        const yO = setTimeout((() => {
          nO.expire(Date.now()), EO()
        }), Math.max(0, OO - Date.now()));
        return () => {
          clearTimeout(yO)
        }
      })), (0, kO.useMemo)((() => null === OO ? null : {
        state: OO,
        send: (OO, yO, kO) => {
          const LO = nO.send(OO, yO, null !== kO && void 0 !== kO ? kO : null);
          return EO(), LO
        },
        statusOf: OO => nO.statusOf(OO, Date.now()),
        showStatus: (OO, yO) => {
          nO.show(OO, yO)
        },
        isPending: OO => nO.isPending(OO)
      }), [OO, yO, nO])
    }

    function dO() {
      const [OO, yO] = (0, kO.useState)(new Map);
      return {
        get: yO => OO.get(yO),
        hold: (0, kO.useCallback)(((OO, EO, kO) => {
          yO((yO => new Map(yO).set(OO, EO))), kO.then((() => {
            yO((yO => {
              const EO = new Map(yO);
              return EO.delete(OO), EO
            }))
          }))
        }), [])
      }
    }
  },
  43438: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO
    });
    var kO = EO(58),
      LO = EO(5947);

    function zO(OO, yO) {
      const [EO, zO] = (0, kO.useState)(OO), nO = EO >= yO;
      return nO && EO !== 1 / 0 && zO(1 / 0), (0, kO.useLayoutEffect)((() => {
        if (nO) return;
        let OO = !0;
        return (0, LO.c)().then((() => {
          OO && zO((OO => OO + 1))
        })), () => {
          OO = !1
        }
      }), [EO, nO]), nO ? 1 / 0 : EO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);