export const id = 342;
export const ids = [342];
export const modules = {
  43783: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => zY
    });
    var lY = bY(64),
      HY = bY(6793),
      vY = bY(1517),
      qY = bY(2596),
      BY = bY(2107),
      VY = bY(1932),
      yY = bY(5275),
      pY = bY(1900),
      ZY = bY(1914),
      fY = bY(2503),
      CY = bY(41780),
      oY = bY(41800),
      FY = bY(41792),
      xY = bY(41784),
      KY = bY(2932),
      eY = bY(43749),
      DY = bY(5279),
      GY = bY(41802),
      AY = bY(41809),
      LY = bY(41816);
    const mY = 8;

    function PY(YY) {
      const QY = new Set;
      for (const bY of YY) QY.add(bY.toLowerCase());
      return QY
    }
    var rY = bY(43769),
      jY = bY(43774),
      cY = bY(5363),
      hY = bY(1418);

    function wY(YY) {
      var QY, bY;
      let {
        state: HY,
        lobbyName: VY,
        listed: pY,
        isListed: ZY,
        eD: fY,
        RP: CY,
        statusOf: oY
      } = YY;
      const {
        t: FY,
        selectedLanguage: KY
      } = (0, vY.B)(), eY = (0, BY.k)(), wY = (0, qY.k)("players"), dY = null === wY.localId ? null : null !== (QY = null === (bY = wY.byId[wY.localId]) || void 0 === bY ? void 0 : bY.name) && void 0 !== QY ? QY : null, gY = (0, lY.useMemo)((() => (0, xY.g)(eY.friends, VY, HY.here.map((YY => YY.name)))), [eY.friends, VY, HY.here]), zY = new Map(gY.map((YY => [YY.friend.name.toLowerCase(), YY]))), iY = function(YY) {
        let {
          refused: QY,
          listed: bY,
          here: lY,
          friends: HY,
          excluded: vY
        } = YY;
        const qY = PY(vY),
          BY = YY => YY.filter((YY => {
            const QY = YY.toLowerCase();
            return !qY.has(QY) && (qY.add(QY), !0)
          }));
        return {
          added: [],
          refused: BY(QY),
          listed: BY(bY),
          suggested: BY([...lY, ...HY])
        }
      }({
        refused: HY.refused.map((YY => YY.name)),
        listed: pY,
        here: HY.here.map((YY => YY.name)),
        friends: gY.flatMap((YY => "here" === YY.place ? [] : [YY.friend.name])),
        excluded: [...null === dY ? [] : [dY], ...[...HY.here, ...HY.away].flatMap((YY => "none" === YY.role || (0, xY.i)(pY, YY.name) ? [] : [YY.name]))]
      }), [uY] = (0, lY.useState)(iY), [OY, WY] = (0, lY.useState)([]), tY = function(YY, QY, bY) {
        const lY = PY(bY),
          HY = PY([...bY, ...YY.refused, ...YY.listed, ...YY.suggested]),
          vY = bY => [...YY[bY].filter((YY => !lY.has(YY.toLowerCase()))), ...QY[bY].filter((YY => {
            const QY = YY.toLowerCase();
            return !HY.has(QY) && (HY.add(QY), !0)
          }))];
        return {
          added: [...bY],
          refused: vY("refused"),
          listed: vY("listed"),
          suggested: vY("suggested")
        }
      }(uY, iY, OY), EY = (YY, QY) => {
        var bY, lY;
        const vY = YY.toLowerCase(),
          qY = zY.get(vY),
          BY = HY.here.find((YY => YY.name.toLowerCase() === vY)),
          VY = HY.refused.find((YY => YY.name.toLowerCase() === vY)),
          yY = null !== (bY = null === oY || void 0 === oY ? void 0 : oY(YY)) && void 0 !== bY ? bY : null;
        let pY = null;
        yY ? pY = (0, hY.jsx)(jY.e, {
          status: yY
        }) : VY ? pY = (0, rY.e)(FY, KY.code, "lobbyManage:triedToJoinAgo", VY.at, Date.now()) : qY && BY ? pY = FY("lobbyManage:friendHere") : qY ? pY = "online" === qY.place ? FY("lobbyManage:friendOnline") : FY("lobbyManage:friend") : BY && (pY = FY("lobbyManage:hereStatus"));
        let CY = null !== (lY = null === qY || void 0 === qY ? void 0 : qY.friend) && void 0 !== lY ? lY : (0, GY.d)(YY, null);
        return !qY && null !== BY && void 0 !== BY && BY.id && (CY = (0, DY.f)(BY.id, BY.name).playerSocialPreview), (0, hY.jsx)(AY.e, {
          playerSocialPreview: CY,
          isFriend: void 0 !== qY,
          hideFriendBadge: !0,
          status: pY,
          zIndex: QY,
          AZ: {
            on: ZY(YY),
            onChange: QY => {
              fY(YY, QY)
            }
          }
        }, vY)
      }, UY = [...tY.added, ...tY.refused];
      return (0, hY.jsxs)(cY.c, {
        className: "LobbyManageBox",
        children: [(0, hY.jsx)(yY.e, {
          label: FY("worldSocial:whitelist"),
          meta: pY.length
        }), (0, hY.jsx)(LY.e, {
          label: FY("lobbyManage:add"),
          icon: "user-check",
          placeholder: FY("socialBar:enterPlayerName"),
          onSubmit: async YY => {
            const QY = await CY(YY);
            return QY.ok && WY((QY => [YY, ...QY])), QY
          }
        }), UY.length > 0 && (0, hY.jsx)("div", {
          className: "PlayerRows",
          children: UY.map(((YY, QY) => EY(YY, UY.length - QY)))
        }), (0, hY.jsx)(jY.c, {
          names: tY.listed,
          cap: mY,
          filterFrom: mY,
          moreLabel: FY("lobbyManage:allOnWhitelist", {
            count: tY.listed.length
          }),
          renderRow: EY
        }), (0, hY.jsx)(jY.c, {
          names: tY.suggested,
          cap: mY,
          filterFrom: null,
          moreLabel: FY("lobbyManage:allCount", {
            count: tY.suggested.length
          }),
          renderRow: EY
        })]
      })
    }

    function dY(YY) {
      let {
        manage: QY,
        listing: bY
      } = YY;
      const {
        t: lY
      } = (0, vY.B)(), HY = (YY, bY) => ((0, VY.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: YY
      }), QY.send({
        type: "setListing",
        field: YY,
        value: bY
      }, `listing:${YY}`)), qY = YY => {
        const bY = QY.statusOf(`listing:${YY}`);
        return bY && !bY.ok && (0, hY.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, hY.jsx)(jY.e, {
            status: bY
          })
        })
      };
      return (0, hY.jsxs)(cY.c, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, hY.jsx)(yY.e, {
          label: lY("lobbyManage:inWorldsList")
        }), (0, hY.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, hY.jsx)("div", {
            className: "SliderText",
            children: lY("lobbyManage:description")
          }), (0, hY.jsx)(jY.i, {
            value: bY.description,
            ariaLabel: lY("lobbyManage:description"),
            wide: !0,
            onSave: YY => HY("description", YY)
          })]
        }), qY("description"), (0, hY.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, hY.jsx)("div", {
            className: "SliderText",
            children: lY("lobbyManage:emojis")
          }), (0, hY.jsx)(jY.i, {
            value: bY.emojis,
            ariaLabel: lY("lobbyManage:emojis"),
            onSave: YY => HY("emojis", YY)
          })]
        }), qY("emojis"), (0, hY.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, hY.jsx)("div", {
            className: "SliderText",
            children: lY("lobbyManage:colour")
          }), (0, hY.jsx)(gY, {
            value: bY.colour,
            ariaLabel: lY("lobbyManage:colour"),
            onSave: YY => {
              HY("colour", YY)
            }
          })]
        }), qY("colour")]
      })
    }

    function gY(YY) {
      let {
        value: QY,
        ariaLabel: bY,
        onSave: HY
      } = YY;
      const vY = (0, lY.useRef)(null),
        qY = (0, lY.useRef)({
          value: QY,
          onSave: HY
        });
      qY.current = {
        value: QY,
        onSave: HY
      };
      const BY = (0, lY.useRef)(null),
        VY = (0, lY.useRef)(!1),
        yY = YY => {
          VY.current && YY.value !== qY.current.value && YY.value !== BY.current && (BY.current = YY.value, qY.current.onSave(YY.value))
        };
      return (0, lY.useEffect)((() => {
        vY.current && document.activeElement !== vY.current && (vY.current.value = QY)
      }), [QY]), (0, lY.useEffect)((() => {
        const YY = vY.current,
          QY = () => {
            yY(YY)
          };
        return YY.addEventListener("change", QY), () => {
          YY.removeEventListener("change", QY), yY(YY)
        }
      }), []), (0, hY.jsx)("input", {
        ref: vY,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: QY,
        "aria-label": bY,
        onInput: () => {
          VY.current = !0
        },
        onBlur: YY => {
          yY(YY.currentTarget)
        }
      })
    }

    function zY(YY) {
      let {
        manage: QY
      } = YY;
      const {
        lobbyName: bY,
        shownLobbyName: lY
      } = (0, qY.k)("connectedGame");
      return QY.state.you.canSetVisibility && null !== bY ? (0, hY.jsx)(uY, {
        manage: QY,
        lobbyName: bY,
        worldCode: null !== lY && void 0 !== lY ? lY : bY
      }, bY) : (0, hY.jsx)(OY, {
        manage: QY,
        lobbyName: null !== bY && void 0 !== bY ? bY : ""
      })
    }

    function iY(YY) {
      return YY.map((YY => YY.toLowerCase())).sort().join(",")
    }

    function uY(YY) {
      var QY;
      let {
        manage: bY,
        lobbyName: qY,
        worldCode: fY
      } = YY;
      const {
        t: eY
      } = (0, vY.B)(), {
        settings: DY,
        loading: GY,
        change: AY,
        retry: LY,
        refresh: mY
      } = (0, CY.h)(qY), PY = (0, BY.k)(), {
        state: rY
      } = bY, gY = (0, lY.useRef)(DY);
      gY.current = DY;
      const zY = iY(null !== (QY = rY.whitelist) && void 0 !== QY ? QY : []),
        uY = null !== rY.whitelist;
      (0, lY.useEffect)((() => {
        const YY = gY.current;
        null !== YY && (YY.visibility !== rY.visibility || uY && iY(YY.whitelist) !== zY) && mY()
      }), [rY.visibility, zY, uY, mY]);
      const OY = async (YY, QY) => {
        let bY = null;
        return await AY(YY, QY, {
          quiet: !0,
          onAnswer: YY => {
            bY = YY
          }
        }), bY
      }, WY = (YY, QY) => {
        null !== QY && "error" in QY && bY.showStatus(YY, {
          ok: !1,
          text: [eY(QY.error)]
        })
      }, tY = async YY => {
        if (null === DY || YY === DY.visibility) return;
        (0, VY.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: YY
        });
        const QY = "whitelist" === YY ? (0, xY.f)((0, xY.g)(PY.friends, qY, rY.here.map((YY => YY.name))), KY.f.getRecentlyInvited(qY), DY.whitelist) : [],
          bY = await OY({
            setVisibility: YY
          }, (QY => ({
            ...QY,
            visibility: YY
          })));
        WY("mode", bY), null === bY || "error" in bY || await (async YY => {
          for (const QY of (0, xY.k)(YY, HY.A))
            if (!await AY({
                whitelistAdd: QY
              }, (YY => (0, xY.q)(YY, QY, !0)))) return !1;
          return !0
        })(QY)
      }, EY = (0, lY.useMemo)((() => {
        var YY;
        if (null === DY) return [];
        const QY = null !== (YY = rY.whitelist) && void 0 !== YY ? YY : [];
        return [...QY.filter((YY => (0, xY.i)(DY.whitelist, YY))), ...DY.whitelist.filter((YY => !(0, xY.i)(QY, YY)))]
      }), [DY, rY.whitelist]), UY = bY.statusOf("mode");
      return (0, hY.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, hY.jsxs)(cY.c, {
          className: "LobbyManageBox",
          children: [(0, hY.jsx)(yY.e, {
            label: eY("worldSocial:whoCanJoin")
          }), null === DY && GY && (0, hY.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, hY.jsx)(ZY.d, {})
          }), null === DY && !GY && (0, hY.jsx)(pY.g, {
            className: "SmallTextLight",
            onClick: LY,
            children: eY("worldSocial:loadFailed")
          }), null !== DY && (0, hY.jsx)(oY.c, {
            visibility: DY.visibility,
            onPick: YY => {
              tY(YY)
            }
          }), UY && (0, hY.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, hY.jsx)(jY.e, {
              status: UY
            })
          }), null !== DY && "private" !== DY.visibility && (0, hY.jsx)(FY.d, {
            worldCode: fY,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === DY || void 0 === DY ? void 0 : DY.visibility) && (0, hY.jsx)(wY, {
          state: rY,
          lobbyName: qY,
          listed: EY,
          isListed: YY => (0, xY.i)(DY.whitelist, YY),
          eD: (YY, QY) => {
            (0, VY.reportAnalyticsClick)(QY ? {
              id: "lobby_manage.whitelist_add",
              value: "AZ"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), OY(QY ? {
              whitelistAdd: [YY]
            } : {
              whitelistRemove: YY
            }, (bY => (0, xY.q)(bY, [YY], QY))).then((QY => {
              WY(`whitelist:${YY.toLowerCase()}`, QY)
            }))
          },
          RP: async YY => {
            (0, VY.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const QY = await OY({
              whitelistAdd: [YY]
            }, (QY => (0, xY.q)(QY, [YY], !0)));
            return null === QY ? {
              ok: !1,
              error: eY("worldSocial:changeFailed")
            } : "error" in QY ? {
              ok: !1,
              error: eY(QY.error)
            } : (0, xY.i)(QY.notFound, YY) ? {
              ok: !1,
              error: eY("lobbyManage:noPlayerCalled", {
                playerName: YY
              })
            } : {
              ok: !0
            }
          },
          statusOf: YY => bY.statusOf(`whitelist:${YY.toLowerCase()}`)
        }), "public" === (null === DY || void 0 === DY ? void 0 : DY.visibility) && null !== rY.listing && (0, hY.jsx)(dY, {
          manage: bY,
          listing: rY.listing
        })]
      })
    }

    function OY(YY) {
      var QY;
      let {
        manage: bY,
        lobbyName: lY
      } = YY;
      const {
        t: HY
      } = (0, vY.B)(), {
        state: qY
      } = bY, BY = (0, eY.d)(), pY = null !== (QY = qY.whitelist) && void 0 !== QY ? QY : [];
      return (0, hY.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, hY.jsxs)(cY.c, {
          className: "LobbyManageBox",
          children: [(0, hY.jsx)(yY.e, {
            label: HY("worldSocial:whoCanJoin")
          }), (0, hY.jsx)("div", {
            className: "LobbyManageModeText",
            children: HY(`worldSocial:${qY.visibility}`)
          })]
        }), "whitelist" === qY.visibility && qY.you.canEditWhitelist && (0, hY.jsx)(wY, {
          state: qY,
          lobbyName: lY,
          listed: pY,
          isListed: YY => {
            var QY;
            return null !== (QY = BY.get(YY.toLowerCase())) && void 0 !== QY ? QY : (0, xY.i)(pY, YY)
          },
          eD: (YY, QY) => {
            (0, VY.reportAnalyticsClick)(QY ? {
              id: "lobby_manage.whitelist_add",
              value: "AZ"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const lY = YY.toLowerCase();
            BY.hold(lY, QY, bY.send(QY ? {
              type: "whitelistAdd",
              names: [YY]
            } : {
              type: "whitelistRemove",
              name: YY
            }, `whitelist:${lY}`))
          },
          RP: async YY => {
            (0, VY.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const QY = await bY.send({
              type: "whitelistAdd",
              names: [YY]
            }, "whitelist-field");
            return QY.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, hY.jsx)(fY.b, {
                text: QY.message
              })
            }
          },
          statusOf: YY => bY.statusOf(`whitelist:${YY.toLowerCase()}`)
        }), "public" === qY.visibility && null !== qY.listing && (0, hY.jsx)(dY, {
          manage: bY,
          listing: qY.listing
        })]
      })
    }
  },
  43774: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => CY,
      e: () => fY,
      i: () => oY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1517),
      BY = bY(2503),
      VY = bY(2213),
      yY = bY(5275),
      pY = bY(1813),
      ZY = bY(1418);

    function fY(YY) {
      let {
        status: QY
      } = YY;
      return (0, ZY.jsx)("span", {
        className: vY()("LobbyManageStatus", {
          LobbyManageStatusRefused: !QY.ok
        }),
        children: (0, ZY.jsx)(BY.b, {
          text: QY.text
        })
      })
    }

    function CY(YY) {
      let {
        names: QY,
        cap: bY,
        filterFrom: HY,
        moreLabel: vY,
        reveal: BY = null,
        renderRow: fY
      } = YY;
      const {
        t: CY
      } = (0, qY.B)(), [oY, FY] = (0, lY.useState)(!1), [xY, KY] = (0, lY.useState)(""), eY = oY || null !== BY && QY.indexOf(BY) >= bY, DY = (eY || QY.length <= bY) && null !== HY && QY.length > HY, GY = xY.trim().toLowerCase();
      let AY = eY ? QY : QY.slice(0, bY);
      return DY && "" !== GY && (AY = AY.filter((YY => YY.toLowerCase().includes(GY)))), (0, ZY.jsxs)(ZY.Fragment, {
        children: [DY && (0, ZY.jsx)(VY.b, {
          className: "LobbyManageFilter",
          placeholderText: CY("lobbyManage:findName"),
          ariaLabel: CY("lobbyManage:findName"),
          onValueChange: YY => {
            KY(YY)
          }
        }), AY.length > 0 && (0, ZY.jsx)("div", {
          className: "PlayerRows",
          children: AY.map(((YY, QY) => fY(YY, AY.length - QY)))
        }), !eY && QY.length > bY && (0, ZY.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, ZY.jsx)(yY.e, {
            label: (0, ZY.jsxs)(ZY.Fragment, {
              children: [vY, " ", (0, ZY.jsx)(pY.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              FY(!0)
            }
          })
        })]
      })
    }

    function oY(YY) {
      let {
        value: QY,
        placeholder: bY,
        ariaLabel: HY,
        maxLength: qY,
        wide: BY = !1,
        onSave: yY
      } = YY;
      const pY = (0, lY.useRef)(null),
        [fY, CY] = (0, lY.useState)(0),
        oY = (0, lY.useRef)(!0),
        FY = (0, lY.useRef)(null),
        xY = (0, lY.useRef)({
          value: QY,
          onSave: yY
        });
      xY.current = {
        value: QY,
        onSave: yY
      };
      const KY = () => {
        const YY = FY.current;
        FY.current = null, null !== YY && YY !== xY.current.value && xY.current.onSave(YY).then((() => {
          oY.current && CY((YY => YY + 1))
        }))
      };
      return (0, lY.useEffect)((() => {
        null === FY.current && pY.current && (pY.current.value = QY)
      }), [QY, fY]), (0, lY.useEffect)((() => () => {
        oY.current = !1, KY()
      }), []), (0, ZY.jsx)("div", {
        className: vY()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: BY
        }),
        onBlur: KY,
        children: (0, ZY.jsx)(VY.b, {
          domRef: pY,
          defaultValue: QY,
          placeholderText: bY,
          ariaLabel: HY,
          maxLength: qY,
          onValueChange: YY => {
            FY.current = YY
          },
          onEnter: KY
        })
      })
    }
  },
  43760: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => jY
    });
    var lY = bY(64),
      HY = bY(1517),
      vY = bY(2596),
      qY = bY(5275),
      BY = bY(1900),
      VY = bY(1813),
      yY = bY(41543),
      pY = bY(1932),
      ZY = bY(5119),
      fY = bY(5279),
      CY = bY(41802),
      oY = bY(5223),
      FY = bY(43749),
      xY = bY(43769),
      KY = bY(43774),
      eY = bY(1418);
    const DY = ["mod", "coOwner"],
      GY = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function AY(YY) {
      var QY, bY, vY;
      let {
        name: qY,
        place: AY,
        openedIn: LY,
        isYou: mY,
        manage: PY,
        hiddenNames: rY,
        zIndex: jY
      } = YY;
      const {
        t: cY,
        selectedLanguage: hY
      } = (0, HY.B)(), [wY, dY] = (0, lY.useState)(null), {
        state: gY
      } = PY, zY = `player:${qY}`, iY = (0, yY.h)(AY, null !== gY.gamemodes), uY = PY.statusOf(zY), OY = PY.isPending(zY), WY = (0, FY.d)(), tY = Date.now(), EY = YY => {
        var QY, bY;
        return null !== (QY = null === (bY = (YY => gY.roles.find((QY => QY.role === YY)))(YY)) || void 0 === bY ? void 0 : bY.label) && void 0 !== QY ? QY : YY
      }, UY = YY => {
        const QY = GY[YY];
        return void 0 === QY ? void 0 : cY(QY)
      }, NY = "here" === AY.section || "away" === AY.section ? AY.player : null, IY = null !== (QY = WY.get("role")) && void 0 !== QY ? QY : null === NY || void 0 === NY ? void 0 : NY.role, sY = "here" === AY.section ? AY.player.id : null, {
        playerSocialPreview: nY,
        isFriend: MY
      } = null === sY ? {
        playerSocialPreview: (0, CY.d)(qY, null),
        isFriend: !1
      } : (0, fY.f)(sY, qY), aY = function() {
        PY.send(...arguments)
      }, XY = (YY, QY) => {
        WY.hold("role", YY, PY.send({
          type: "setRole",
          name: qY,
          role: YY
        }, zY, QY))
      };
      let TY = null;
      if ("ban" === (null === wY || void 0 === wY ? void 0 : wY.kind)) TY = cY("lobbyManageEntry:banConfirm", {
        playerName: qY
      });
      else if ("role" === (null === wY || void 0 === wY ? void 0 : wY.kind)) {
        var RY;
        TY = `${cY("lobbyManage:roleConfirm",{playerName:qY,role:EY(wY.role)})} ${null!==(RY=UY(wY.role))&&void 0!==RY?RY:""}`
      } else if (uY) TY = (0, eY.jsx)(KY.e, {
        status: uY
      });
      else if (mY) TY = cY("lobbyManage:you");
      else if ("here" === AY.section) "none" === AY.player.role && tY - AY.player.at < 6e5 && (TY = (0, xY.e)(cY, hY.code, "lobbyManage:joinedAgo", AY.player.at, tY));
      else if ("away" === AY.section) {
        if (AY.player.at > 0) {
          const YY = "kicked" === AY.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          TY = (0, xY.e)(cY, hY.code, YY, AY.player.at, tY)
        }
      } else "banned" === AY.section ? null !== AY.bannedAt && (TY = (0, xY.e)(cY, hY.code, "lobbyManage:bannedAgo", AY.bannedAt, tY)) : "banned" === LY && (TY = cY("lobbyManageEntry:unbanned"));
      return (0, eY.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": qY,
        children: (0, eY.jsxs)(ZY.e, {
          playerSocialPreview: nY,
          isFriend: MY,
          status: TY,
          opensProfileCard: !mY && (0, fY.j)(!0, qY, rY),
          zIndex: jY,
          children: [null !== wY && (0, eY.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === wY.kind && (0, eY.jsxs)(BY.R, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                dY(null), aY({
                  type: "ban",
                  name: qY
                }, zY)
              },
              children: [(0, eY.jsx)(VY.e, {
                name: "gavel"
              }), (0, eY.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: cY("lobbyManageEntry:ban")
              })]
            }), "role" === wY.kind && (0, eY.jsx)(BY.e, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: wY.role
              },
              onClick: () => {
                dY(null), XY(wY.role)
              },
              children: cY("lobbyManage:makeRole", {
                role: EY(wY.role)
              })
            }), (0, eY.jsx)(BY.g, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                dY(null)
              },
              children: cY("general:cancel")
            })]
          }), null === wY && (0, eY.jsxs)(eY.Fragment, {
            children: [(0, eY.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [iY.gamemode && null !== NY && (0, eY.jsx)(oY.d, {
                options: (null !== (bY = gY.gamemodes) && void 0 !== bY ? bY : []).map((YY => ({
                  value: YY.value,
                  label: (0, xY.d)(cY, YY.label, rY)
                }))),
                value: null !== (vY = WY.get("gamemode")) && void 0 !== vY ? vY : NY.gamemode,
                disabled: OY,
                revealOnOpen: !0,
                onChange: YY => {
                  (0, pY.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: YY.value
                  }), WY.hold("gamemode", YY.value, PY.send({
                    type: "setGamemode",
                    name: qY,
                    gamemode: YY.value
                  }, zY))
                }
              }), iY.roles.length > 0 && null !== NY && (0, eY.jsx)(oY.d, {
                options: [...gY.roles].reverse().filter((YY => iY.roles.includes(YY.role))).map((YY => ({
                  value: YY.role,
                  label: YY.label
                }))),
                value: "none" === IY ? void 0 : IY,
                placeholder: cY("lobbyManageEntry:giveRole"),
                disabled: OY,
                revealOnOpen: !0,
                onChange: YY => {
                  var QY;
                  (QY = YY.value) !== (null === NY || void 0 === NY ? void 0 : NY.role) && (DY.includes(QY) ? dY({
                    kind: "role",
                    role: QY
                  }) : ((0, pY.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: QY
                  }), XY(QY, UY(QY))))
                }
              }), null !== iY.fixedRole && (0, eY.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: EY(iY.fixedRole)
              })]
            }), (0, eY.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [iY.kick && (0, eY.jsxs)(BY.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${cY("lobbyManageEntry:kick")} ${qY}`,
                disabled: OY,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  aY({
                    type: "kick",
                    name: qY
                  }, zY)
                },
                children: [(0, eY.jsx)(VY.e, {
                  name: "person-falling-burst"
                }), (0, eY.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: cY("lobbyManageEntry:kick")
                })]
              }), iY.ban && (0, eY.jsxs)(BY.U, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${cY("lobbyManageEntry:ban")} ${qY}`,
                disabled: OY,
                padDestructive: !0,
                onClick: () => {
                  dY({
                    kind: "ban"
                  })
                },
                children: [(0, eY.jsx)(VY.e, {
                  name: "gavel"
                }), (0, eY.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: cY("lobbyManageEntry:ban")
                })]
              }), iY.unban && (0, eY.jsxs)(BY.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${cY("lobbyManageEntry:unban")} ${qY}`,
                disabled: OY,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  aY({
                    type: "unban",
                    name: qY
                  }, zY)
                },
                children: [(0, eY.jsx)(VY.e, {
                  name: "user-unlock"
                }), (0, eY.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: cY("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var LY = bY(5363);
    const mY = 5,
      PY = 20,
      rY = 20;

    function jY(YY) {
      var QY, bY, pY, ZY;
      let {
        manage: fY,
        focusRequest: CY,
        onFocused: oY
      } = YY;
      const {
        t: FY
      } = (0, HY.B)(), xY = (0, vY.k)("players"), DY = (0, vY.k)("hiddenPlayerNames"), GY = (0, lY.useRef)(null), {
        state: jY
      } = fY, cY = null === xY.localId ? null : null !== (QY = null === (bY = xY.byId[xY.localId]) || void 0 === bY ? void 0 : bY.name) && void 0 !== QY ? QY : null, [hY] = (0, lY.useState)((() => (0, yY.r)(jY, cY))), wY = (0, yY.n)(hY, jY, cY), [dY, gY] = (0, lY.useState)(!1), zY = (0, yY.d)(jY, cY), iY = fY.statusOf("kickAll");
      (0, lY.useEffect)((() => {
        var YY, QY;
        if (null === CY) return;
        const bY = null === (YY = GY.current) || void 0 === YY ? void 0 : YY.querySelector(`[data-lobby-manage-row="${CSS.escape(CY.name)}"]`);
        null === bY || void 0 === bY || bY.scrollIntoView({
          block: "center"
        }), null === bY || void 0 === bY || null === (QY = bY.querySelector(".ProfilePreview")) || void 0 === QY || QY.focus({
          preventScroll: !0
        }), oY(CY.seq)
      }), [null === CY || void 0 === CY ? void 0 : CY.seq]);
      const uY = YY => (QY, bY) => (0, eY.jsx)(AY, {
        name: QY,
        place: (0, yY.c)(jY, QY),
        openedIn: YY,
        isYou: QY === cY,
        manage: fY,
        hiddenNames: DY,
        zIndex: bY
      }, QY);
      return (0, eY.jsxs)("div", {
        ref: GY,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [wY.here.length > 0 && (0, eY.jsxs)(LY.c, {
          className: "LobbyManageBox",
          children: [(0, eY.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, eY.jsx)(qY.e, {
              label: FY("lobbyManage:here"),
              meta: jY.here.length
            }), zY >= yY.o && !dY && (0, eY.jsxs)(BY.U, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: fY.isPending("kickAll"),
              onClick: () => {
                gY(!0)
              },
              children: [(0, eY.jsx)(VY.e, {
                name: "person-falling-burst"
              }), " ", FY("lobbyManage:kickAll")]
            })]
          }), dY && zY >= yY.o && (0, eY.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, eY.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: FY("lobbyManage:kickAllConfirm", {
                count: zY
              })
            }), (0, eY.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, eY.jsx)(BY.R, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  gY(!1), fY.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: FY("lobbyManage:kickAll")
              }), (0, eY.jsx)(BY.g, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  gY(!1)
                },
                children: FY("general:cancel")
              })]
            })]
          }), iY && (0, eY.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, eY.jsx)(KY.e, {
              status: iY
            })
          }), (0, eY.jsx)(KY.c, {
            names: wY.here,
            cap: wY.here.length,
            filterFrom: rY,
            moreLabel: "",
            renderRow: uY("here")
          })]
        }), wY.away.length > 0 && (0, eY.jsxs)(LY.c, {
          className: "LobbyManageBox",
          children: [(0, eY.jsx)(qY.e, {
            label: FY("lobbyManage:notHere"),
            meta: wY.away.length
          }), (0, eY.jsx)(KY.c, {
            names: wY.away,
            cap: mY,
            filterFrom: null,
            moreLabel: FY("lobbyManage:allCount", {
              count: wY.away.length
            }),
            reveal: null !== (pY = null === CY || void 0 === CY ? void 0 : CY.name) && void 0 !== pY ? pY : null,
            renderRow: uY("away")
          })]
        }), wY.banned.length > 0 && (0, eY.jsxs)(LY.c, {
          className: "LobbyManageBox",
          children: [(0, eY.jsx)(qY.e, {
            label: FY("lobbyManage:banned"),
            meta: wY.banned.length
          }), (0, eY.jsx)(KY.c, {
            names: wY.banned,
            cap: mY,
            filterFrom: PY,
            moreLabel: FY("lobbyManage:allCount", {
              count: wY.banned.length
            }),
            reveal: null !== (ZY = null === CY || void 0 === CY ? void 0 : CY.name) && void 0 !== ZY ? ZY : null,
            renderRow: uY("banned")
          })]
        })]
      })
    }
  },
  43792: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => LY
    });
    var lY = bY(64),
      HY = bY(1517),
      vY = bY(2596),
      qY = bY(1932),
      BY = bY(5275),
      VY = bY(43749),
      yY = bY(9493),
      pY = bY(1792),
      ZY = bY(1900),
      fY = bY(5223),
      CY = bY(2213),
      oY = bY(1813),
      FY = bY(43769),
      xY = bY(43774),
      KY = bY(1418);
    const eY = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const DY = (0, lY.memo)((function(YY) {
      var QY;
      let {
        rule: bY,
        value: lY,
        status: vY,
        pending: qY,
        hiddenNames: BY,
        kVY: VY,
        onAction: CY
      } = YY;
      const {
        t: oY
      } = (0, HY.B)(), DY = YY => VY(bY, YY), AY = (YY, QY) => {
        CY(bY, YY, QY)
      }, LY = (0, FY.d)(oY, bY.label, BY), mY = bY.info ? (0, FY.d)(oY, bY.info, BY) : void 0, PY = bY.placeholder ? (0, FY.d)(oY, bY.placeholder, BY) : void 0, rY = (null !== (QY = bY.options) && void 0 !== QY ? QY : []).map((YY => ({
        value: YY.value,
        label: (0, FY.d)(oY, YY.label, BY)
      }))), jY = Math.max(0, ...rY.map((YY => function(YY) {
        let QY = 0;
        for (const bY of YY) QY += eY.test(bY) ? 2 : 1;
        return QY
      }(YY.label)))), cY = vY && (0, KY.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, KY.jsx)(xY.e, {
          status: vY
        })
      }), hY = (0, KY.jsxs)("div", {
        className: "SliderText",
        children: [LY, void 0 !== mY && (0, KY.jsx)(pY.d, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: mY
        })]
      });
      return "toggle" === bY.kind ? (0, KY.jsxs)(KY.Fragment, {
        children: [(0, KY.jsx)(yY.c, {
          label: LY,
          checked: !0 === lY,
          circleInfoText: mY,
          disabled: qY,
          onClick: DY
        }), cY]
      }) : "choice" === bY.kind && rY.length <= 3 ? (0, KY.jsxs)(KY.Fragment, {
        children: [(0, KY.jsx)(yY.g, {
          label: LY,
          options: rY,
          value: String(lY),
          circleInfoText: mY,
          onChange: DY
        }), cY]
      }) : (0, KY.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [hY, "choice" === bY.kind && (0, KY.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": jY
          },
          children: (0, KY.jsx)(fY.d, {
            options: rY,
            value: String(lY),
            disabled: qY,
            revealOnOpen: !0,
            onChange: YY => {
              DY(YY.value)
            }
          })
        }), ("number" === bY.kind || "text" === bY.kind) && (0, KY.jsx)(xY.i, {
          value: null === lY ? "" : String(lY),
          placeholder: PY,
          ariaLabel: LY,
          onSave: YY => {
            const QY = YY.trim(),
              lY = Number(QY);
            return DY("number" === bY.kind && "" !== QY && Number.isFinite(lY) ? lY : QY)
          }
        }), "action" === bY.kind && (0, KY.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [rY.length > 3 && (0, KY.jsx)(fY.d, {
            options: rY,
            value: {
              value: "",
              label: null !== PY && void 0 !== PY ? PY : LY
            },
            disabled: qY,
            revealOnOpen: !0,
            onChange: YY => {
              AY(YY.value)
            }
          }), rY.length > 0 && rY.length <= 3 && rY.map((YY => (0, KY.jsx)(ZY.g, {
            className: "SmallTextLight",
            disabled: qY,
            onClick: () => {
              AY(YY.value)
            },
            children: YY.label
          }, YY.value))), 0 === rY.length && (0, KY.jsx)(ZY.g, {
            className: "SmallTextLight",
            disabled: qY,
            onClick: () => {
              AY()
            },
            children: null !== PY && void 0 !== PY ? PY : LY
          })]
        }), "names" === bY.kind && (0, KY.jsx)(GY, {
          names: Array.isArray(lY) ? lY : [],
          pending: qY,
          onAction: AY
        }), cY]
      })
    }));

    function GY(YY) {
      let {
        names: QY,
        pending: bY,
        onAction: vY
      } = YY;
      const {
        t: qY
      } = (0, HY.B)(), BY = (0, lY.useRef)(null), [VY, yY] = (0, lY.useState)(""), pY = () => {
        const YY = VY.trim();
        "" !== YY && (vY(YY, "add"), BY.current && (BY.current.value = ""), yY(""))
      };
      return (0, KY.jsxs)("div", {
        className: "LobbyManageNames",
        children: [QY.map((YY => (0, KY.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, KY.jsx)("span", {
            className: "LobbyManageNameText",
            children: YY
          }), (0, KY.jsx)(ZY.g, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: qY("lobbyManage:removeName", {
              name: YY
            }),
            disabled: bY,
            onClick: () => {
              vY(YY, "remove")
            },
            children: (0, KY.jsx)(oY.e, {
              name: "xmark"
            })
          })]
        }, YY))), (0, KY.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, KY.jsx)(CY.b, {
            domRef: BY,
            placeholderText: qY("lobbyManage:namePlaceholder"),
            ariaLabel: qY("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: YY => {
              yY(YY)
            },
            onEnter: pY
          }), (0, KY.jsx)(ZY.g, {
            className: "SmallTextLight",
            disabled: bY || "" === VY.trim(),
            onClick: pY,
            children: qY("lobbyManage:addHere")
          })]
        })]
      })
    }
    var AY = bY(43796);

    function LY(YY) {
      let {
        manage: QY,
        rowsShown: bY
      } = YY;
      const {
        t: yY
      } = (0, HY.B)(), pY = (0, vY.k)("hiddenPlayerNames"), {
        rules: ZY
      } = QY.state, fY = (0, VY.d)(), CY = YY => {
        const QY = fY.get(YY.key);
        return void 0 === QY ? YY.value : QY
      }, oY = (0, AY.d)(ZY, CY), [FY] = (0, lY.useState)((() => (0, AY.b)(oY).map((YY => YY.key)))), xY = bY === 1 / 0 ? null : new Set(FY.slice(0, bY)), eY = YY => null === xY || xY.has(YY.key), {
        hold: GY
      } = fY, LY = (0, lY.useCallback)(((YY, bY) => {
        (0, qY.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: YY.key
        });
        const lY = QY.send({
          type: "setRule",
          key: YY.key,
          value: bY
        }, `rule:${YY.key}`);
        return GY(YY.key, bY, lY), lY
      }), [QY, GY]), mY = (0, lY.useCallback)(((YY, bY, lY) => {
        (0, qY.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: YY.key
        }), QY.send({
          type: "ruleAction",
          key: YY.key,
          ...void 0 === bY ? {} : {
            arg: bY
          },
          ...void 0 === lY ? {} : {
            op: lY
          }
        }, `rule:${YY.key}`, void 0 === lY ? yY("lobbyManage:setJustNow") : void 0)
      }), [QY, yY]), PY = YY => {
        const bY = `rule:${YY.key}`;
        return (0, KY.jsx)(DY, {
          rule: YY,
          value: CY(YY),
          status: QY.statusOf(bY),
          pending: QY.isPending(bY),
          hiddenNames: pY,
          kVY: LY,
          onAction: mY
        }, YY.key)
      };
      return (0, KY.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: oY.map((YY => {
          let {
            group: QY,
            title: bY,
            items: HY
          } = YY;
          const vY = HY.filter((YY => {
            let {
              rule: QY
            } = YY;
            return eY(QY)
          }));
          return 0 === vY.length ? null : (0, KY.jsxs)(lY.Fragment, {
            children: [(0, KY.jsx)(BY.e, {
              label: yY(bY)
            }), vY.map((YY => {
              let {
                rule: QY,
                children: bY
              } = YY;
              return 0 === bY.length ? PY(QY) : (0, KY.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [PY(QY), bY.filter(eY).map(PY)]
              }, QY.key)
            }))]
          }, QY)
        }))
      })
    }
  },
  43769: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      e: () => qY
    });
    var lY = bY(446),
      HY = bY(1517);

    function vY(YY, QY, bY) {
      return QY.map((QY => {
        if ("string" === typeof QY) return QY;
        const lY = "str" in QY ? QY.str : QY;
        return "string" === typeof lY ? lY : "entityName" in lY ? lY.entityName : "translationKey" in lY ? YY(lY.translationKey, (0, HY.q)(lY.params, bY)) : ""
      })).join("")
    }

    function qY(YY, QY, bY, vY, qY) {
      return qY - vY < 6e4 ? YY(`${bY}JustNow`) : YY(bY, {
        time: (0, lY.bb)((0, HY.p)(QY, bY), vY, qY)
      })
    }
  },
  43796: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      d: () => HY
    });
    const lY = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function HY(YY, QY) {
      return lY.map((bY => {
        let {
          group: lY,
          title: HY
        } = bY;
        const vY = YY.filter((YY => YY.group === lY && void 0 === YY.parent)).map((bY => {
          const lY = !0 === QY(bY) ? YY.filter((YY => YY.parent === bY.key)) : [];
          return {
            rule: bY,
            children: lY
          }
        }));
        return {
          group: lY,
          title: HY,
          items: vY
        }
      }))
    }

    function vY(YY) {
      return YY.flatMap((YY => {
        let {
          items: QY
        } = YY;
        return QY.flatMap((YY => {
          let {
            rule: QY,
            children: bY
          } = YY;
          return [QY, ...bY]
        }))
      }))
    }
  },
  43749: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY,
      d: () => BY
    });
    var lY = bY(64),
      HY = bY(4158),
      vY = bY(41540);

    function qY() {
      const YY = (0, HY.k)("lobbyManage"),
        [QY, bY] = (0, lY.useReducer)((YY => YY + 1), 0),
        [qY] = (0, lY.useState)((() => new vY.c(bY)));
      return (0, lY.useEffect)((() => {
        const YY = qY.nextDeadline();
        if (null === YY) return;
        const QY = setTimeout((() => {
          qY.expire(Date.now()), bY()
        }), Math.max(0, YY - Date.now()));
        return () => {
          clearTimeout(QY)
        }
      })), (0, lY.useMemo)((() => null === YY ? null : {
        state: YY,
        send: (YY, QY, lY) => {
          const HY = qY.send(YY, QY, null !== lY && void 0 !== lY ? lY : null);
          return bY(), HY
        },
        statusOf: YY => qY.statusOf(YY, Date.now()),
        showStatus: (YY, QY) => {
          qY.show(YY, QY)
        },
        isPending: YY => qY.isPending(YY)
      }), [YY, QY, qY])
    }

    function BY() {
      const [YY, QY] = (0, lY.useState)(new Map);
      return {
        get: QY => YY.get(QY),
        hold: (0, lY.useCallback)(((YY, bY, lY) => {
          QY((QY => new Map(QY).set(YY, bY))), lY.then((() => {
            QY((QY => {
              const bY = new Map(QY);
              return bY.delete(YY), bY
            }))
          }))
        }), [])
      }
    }
  },
  43757: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY
    });
    var lY = bY(64),
      HY = bY(6080);

    function vY(YY, QY) {
      const [bY, vY] = (0, lY.useState)(YY), qY = bY >= QY;
      return qY && bY !== 1 / 0 && vY(1 / 0), (0, lY.useLayoutEffect)((() => {
        if (qY) return;
        let YY = !0;
        return (0, HY.f)().then((() => {
          YY && vY((YY => YY + 1))
        })), () => {
          YY = !1
        }
      }), [bY, qY]), qY ? 1 / 0 : bY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);