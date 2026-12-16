export const id = 362;
export const ids = [362];
export const modules = {
  45207: (II, JI, iI) => {
    iI.d(JI, {
      b: () => WI
    });
    var pI = iI(66),
      rI = iI(7172),
      mI = iI(1566),
      EI = iI(2734),
      gI = iI(2243),
      wI = iI(2048),
      MI = iI(5605),
      uI = iI(2008),
      xI = iI(2021),
      kI = iI(2640),
      eI = iI(42526),
      PI = iI(42542),
      DI = iI(42538),
      LI = iI(42530),
      XI = iI(3112),
      HI = iI(42649),
      qI = iI(5608),
      hI = iI(42547),
      ZI = iI(42550),
      KI = iI(42558);
    const yI = 8;

    function cI(II) {
      const JI = new Set;
      for (const iI of II) JI.add(iI.toLowerCase());
      return JI
    }
    var nI = iI(45190),
      CI = iI(45199),
      FI = iI(5701),
      NI = iI(1453);

    function AI(II) {
      var JI, iI;
      let {
        state: rI,
        lobbyName: wI,
        listed: uI,
        isListed: xI,
        oq: kI,
        mC: eI,
        statusOf: PI
      } = II;
      const {
        t: DI,
        selectedLanguage: XI
      } = (0, mI.D)(), HI = (0, gI.l)(), AI = (0, EI.n)("players"), VI = null === AI.localId ? null : null !== (JI = null === (iI = AI.byId[AI.localId]) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : null, bI = (0, pI.useMemo)((() => (0, LI.h)(HI.friends, wI, rI.here.map((II => II.name)))), [HI.friends, wI, rI.here]), WI = new Map(bI.map((II => [II.friend.name.toLowerCase(), II]))), GI = function(II) {
        let {
          refused: JI,
          listed: iI,
          here: pI,
          friends: rI,
          excluded: mI
        } = II;
        const EI = cI(mI),
          gI = II => II.filter((II => {
            const JI = II.toLowerCase();
            return !EI.has(JI) && (EI.add(JI), !0)
          }));
        return {
          added: [],
          refused: gI(JI),
          listed: gI(iI),
          suggested: gI([...pI, ...rI])
        }
      }({
        refused: rI.refused.map((II => II.name)),
        listed: uI,
        here: rI.here.map((II => II.name)),
        friends: bI.flatMap((II => "here" === II.place ? [] : [II.friend.name])),
        excluded: [...null === VI ? [] : [VI], ...[...rI.here, ...rI.away].flatMap((II => "none" === II.role || (0, LI.j)(uI, II.name) ? [] : [II.name]))]
      }), [jI] = (0, pI.useState)(GI), [oI, fI] = (0, pI.useState)([]), sI = function(II, JI, iI) {
        const pI = cI(iI),
          rI = cI([...iI, ...II.refused, ...II.listed, ...II.suggested]),
          mI = iI => [...II[iI].filter((II => !pI.has(II.toLowerCase()))), ...JI[iI].filter((II => {
            const JI = II.toLowerCase();
            return !rI.has(JI) && (rI.add(JI), !0)
          }))];
        return {
          added: [...iI],
          refused: mI("refused"),
          listed: mI("listed"),
          suggested: mI("suggested")
        }
      }(jI, GI, oI), tI = (II, JI) => {
        var iI, pI;
        const mI = II.toLowerCase(),
          EI = WI.get(mI),
          gI = rI.here.find((II => II.name.toLowerCase() === mI)),
          wI = rI.refused.find((II => II.name.toLowerCase() === mI)),
          MI = null !== (iI = null === PI || void 0 === PI ? void 0 : PI(II)) && void 0 !== iI ? iI : null;
        let uI = null;
        MI ? uI = (0, NI.jsx)(CI.f, {
          status: MI
        }) : wI ? uI = (0, nI.f)(DI, XI.code, "lobbyManage:triedToJoinAgo", wI.at, Date.now()) : EI && gI ? uI = DI("lobbyManage:friendHere") : EI ? uI = "online" === EI.place ? DI("lobbyManage:friendOnline") : DI("lobbyManage:friend") : gI && (uI = DI("lobbyManage:hereStatus"));
        let eI = null !== (pI = null === EI || void 0 === EI ? void 0 : EI.friend) && void 0 !== pI ? pI : (0, hI.h)(II, null);
        return !EI && null !== gI && void 0 !== gI && gI.id && (eI = (0, qI.i)(gI.id, gI.name).playerSocialPreview), (0, NI.jsx)(ZI.d, {
          playerSocialPreview: eI,
          isFriend: void 0 !== EI,
          hideFriendBadge: !0,
          status: uI,
          zIndex: JI,
          Tx: {
            on: xI(II),
            onChange: JI => {
              kI(II, JI)
            }
          }
        }, mI)
      }, SI = [...sI.added, ...sI.refused];
      return (0, NI.jsxs)(FI.c, {
        className: "LobbyManageBox",
        children: [(0, NI.jsx)(MI.e, {
          label: DI("worldSocial:whitelist"),
          meta: uI.length
        }), (0, NI.jsx)(KI.c, {
          label: DI("lobbyManage:add"),
          icon: "user-check",
          placeholder: DI("socialBar:enterPlayerName"),
          onSubmit: async II => {
            const JI = await eI(II);
            return JI.ok && fI((JI => [II, ...JI])), JI
          }
        }), SI.length > 0 && (0, NI.jsx)("div", {
          className: "PlayerRows",
          children: SI.map(((II, JI) => tI(II, SI.length - JI)))
        }), (0, NI.jsx)(CI.c, {
          names: sI.listed,
          cap: yI,
          filterFrom: yI,
          moreLabel: DI("lobbyManage:allOnWhitelist", {
            count: sI.listed.length
          }),
          renderRow: tI
        }), (0, NI.jsx)(CI.c, {
          names: sI.suggested,
          cap: yI,
          filterFrom: null,
          moreLabel: DI("lobbyManage:allCount", {
            count: sI.suggested.length
          }),
          renderRow: tI
        })]
      })
    }

    function VI(II) {
      let {
        manage: JI,
        listing: iI
      } = II;
      const {
        t: pI
      } = (0, mI.D)(), rI = (II, iI) => ((0, wI.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: II
      }), JI.send({
        type: "setListing",
        field: II,
        value: iI
      }, `listing:${II}`)), EI = II => {
        const iI = JI.statusOf(`listing:${II}`);
        return iI && !iI.ok && (0, NI.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, NI.jsx)(CI.f, {
            status: iI
          })
        })
      };
      return (0, NI.jsxs)(FI.c, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, NI.jsx)(MI.e, {
          label: pI("lobbyManage:inWorldsList")
        }), (0, NI.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, NI.jsx)("div", {
            className: "SliderText",
            children: pI("lobbyManage:description")
          }), (0, NI.jsx)(CI.i, {
            value: iI.description,
            ariaLabel: pI("lobbyManage:description"),
            wide: !0,
            onSave: II => rI("description", II)
          })]
        }), EI("description"), (0, NI.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, NI.jsx)("div", {
            className: "SliderText",
            children: pI("lobbyManage:emojis")
          }), (0, NI.jsx)(CI.i, {
            value: iI.emojis,
            ariaLabel: pI("lobbyManage:emojis"),
            onSave: II => rI("emojis", II)
          })]
        }), EI("emojis"), (0, NI.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, NI.jsx)("div", {
            className: "SliderText",
            children: pI("lobbyManage:colour")
          }), (0, NI.jsx)(bI, {
            value: iI.colour,
            ariaLabel: pI("lobbyManage:colour"),
            onSave: II => {
              rI("colour", II)
            }
          })]
        }), EI("colour")]
      })
    }

    function bI(II) {
      let {
        value: JI,
        ariaLabel: iI,
        onSave: rI
      } = II;
      const mI = (0, pI.useRef)(null),
        EI = (0, pI.useRef)({
          value: JI,
          onSave: rI
        });
      EI.current = {
        value: JI,
        onSave: rI
      };
      const gI = (0, pI.useRef)(null),
        wI = (0, pI.useRef)(!1),
        MI = II => {
          wI.current && II.value !== EI.current.value && II.value !== gI.current && (gI.current = II.value, EI.current.onSave(II.value))
        };
      return (0, pI.useEffect)((() => {
        mI.current && document.activeElement !== mI.current && (mI.current.value = JI)
      }), [JI]), (0, pI.useEffect)((() => {
        const II = mI.current,
          JI = () => {
            MI(II)
          };
        return II.addEventListener("change", JI), () => {
          II.removeEventListener("change", JI), MI(II)
        }
      }), []), (0, NI.jsx)("input", {
        ref: mI,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: JI,
        "aria-label": iI,
        onInput: () => {
          wI.current = !0
        },
        onBlur: II => {
          MI(II.currentTarget)
        }
      })
    }

    function WI(II) {
      let {
        manage: JI
      } = II;
      const {
        lobbyName: iI,
        shownLobbyName: pI
      } = (0, EI.n)("connectedGame");
      return JI.state.you.canSetVisibility && null !== iI ? (0, NI.jsx)(jI, {
        manage: JI,
        lobbyName: iI,
        worldCode: null !== pI && void 0 !== pI ? pI : iI
      }, iI) : (0, NI.jsx)(oI, {
        manage: JI,
        lobbyName: null !== iI && void 0 !== iI ? iI : ""
      })
    }

    function GI(II) {
      return II.map((II => II.toLowerCase())).sort().join(",")
    }

    function jI(II) {
      var JI;
      let {
        manage: iI,
        lobbyName: EI,
        worldCode: kI
      } = II;
      const {
        t: HI
      } = (0, mI.D)(), {
        settings: qI,
        loading: hI,
        change: ZI,
        retry: KI,
        refresh: yI
      } = (0, eI.l)(EI), cI = (0, gI.l)(), {
        state: nI
      } = iI, bI = (0, pI.useRef)(qI);
      bI.current = qI;
      const WI = GI(null !== (JI = nI.whitelist) && void 0 !== JI ? JI : []),
        jI = null !== nI.whitelist;
      (0, pI.useEffect)((() => {
        const II = bI.current;
        null !== II && (II.visibility !== nI.visibility || jI && GI(II.whitelist) !== WI) && yI()
      }), [nI.visibility, WI, jI, yI]);
      const oI = async (II, JI) => {
        let iI = null;
        return await ZI(II, JI, {
          quiet: !0,
          onAnswer: II => {
            iI = II
          }
        }), iI
      }, fI = (II, JI) => {
        null !== JI && "error" in JI && iI.showStatus(II, {
          ok: !1,
          text: [HI(JI.error)]
        })
      }, sI = async II => {
        if (null === qI || II === qI.visibility) return;
        (0, wI.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: II
        });
        const JI = "whitelist" === II ? (0, LI.e)((0, LI.h)(cI.friends, EI, nI.here.map((II => II.name))), XI.f.getRecentlyInvited(EI), qI.whitelist) : [],
          iI = await oI({
            setVisibility: II
          }, (JI => ({
            ...JI,
            visibility: II
          })));
        fI("mode", iI), null === iI || "error" in iI || await (async II => {
          for (const JI of (0, LI.l)(II, rI.B))
            if (!await ZI({
                whitelistAdd: JI
              }, (II => (0, LI.t)(II, JI, !0)))) return !1;
          return !0
        })(JI)
      }, tI = (0, pI.useMemo)((() => {
        var II;
        if (null === qI) return [];
        const JI = null !== (II = nI.whitelist) && void 0 !== II ? II : [];
        return [...JI.filter((II => (0, LI.j)(qI.whitelist, II))), ...qI.whitelist.filter((II => !(0, LI.j)(JI, II)))]
      }), [qI, nI.whitelist]), SI = iI.statusOf("mode");
      return (0, NI.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, NI.jsxs)(FI.c, {
          className: "LobbyManageBox",
          children: [(0, NI.jsx)(MI.e, {
            label: HI("worldSocial:whoCanJoin")
          }), null === qI && hI && (0, NI.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, NI.jsx)(xI.d, {})
          }), null === qI && !hI && (0, NI.jsx)(uI.k, {
            className: "SmallTextLight",
            onClick: KI,
            children: HI("worldSocial:loadFailed")
          }), null !== qI && (0, NI.jsx)(PI.b, {
            visibility: qI.visibility,
            onPick: II => {
              sI(II)
            }
          }), SI && (0, NI.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, NI.jsx)(CI.f, {
              status: SI
            })
          }), null !== qI && "private" !== qI.visibility && (0, NI.jsx)(DI.e, {
            worldCode: kI,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === qI || void 0 === qI ? void 0 : qI.visibility) && (0, NI.jsx)(AI, {
          state: nI,
          lobbyName: EI,
          listed: tI,
          isListed: II => (0, LI.j)(qI.whitelist, II),
          oq: (II, JI) => {
            (0, wI.reportAnalyticsClick)(JI ? {
              id: "lobby_manage.whitelist_add",
              value: "Tx"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), oI(JI ? {
              whitelistAdd: [II]
            } : {
              whitelistRemove: II
            }, (iI => (0, LI.t)(iI, [II], JI))).then((JI => {
              fI(`whitelist:${II.toLowerCase()}`, JI)
            }))
          },
          mC: async II => {
            (0, wI.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const JI = await oI({
              whitelistAdd: [II]
            }, (JI => (0, LI.t)(JI, [II], !0)));
            return null === JI ? {
              ok: !1,
              error: HI("worldSocial:changeFailed")
            } : "error" in JI ? {
              ok: !1,
              error: HI(JI.error)
            } : (0, LI.j)(JI.notFound, II) ? {
              ok: !1,
              error: HI("lobbyManage:noPlayerCalled", {
                playerName: II
              })
            } : {
              ok: !0
            }
          },
          statusOf: II => iI.statusOf(`whitelist:${II.toLowerCase()}`)
        }), "public" === (null === qI || void 0 === qI ? void 0 : qI.visibility) && null !== nI.listing && (0, NI.jsx)(VI, {
          manage: iI,
          listing: nI.listing
        })]
      })
    }

    function oI(II) {
      var JI;
      let {
        manage: iI,
        lobbyName: pI
      } = II;
      const {
        t: rI
      } = (0, mI.D)(), {
        state: EI
      } = iI, gI = (0, HI.d)(), uI = null !== (JI = EI.whitelist) && void 0 !== JI ? JI : [];
      return (0, NI.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, NI.jsxs)(FI.c, {
          className: "LobbyManageBox",
          children: [(0, NI.jsx)(MI.e, {
            label: rI("worldSocial:whoCanJoin")
          }), (0, NI.jsx)("div", {
            className: "LobbyManageModeText",
            children: rI(`worldSocial:${EI.visibility}`)
          })]
        }), "whitelist" === EI.visibility && EI.you.canEditWhitelist && (0, NI.jsx)(AI, {
          state: EI,
          lobbyName: pI,
          listed: uI,
          isListed: II => {
            var JI;
            return null !== (JI = gI.get(II.toLowerCase())) && void 0 !== JI ? JI : (0, LI.j)(uI, II)
          },
          oq: (II, JI) => {
            (0, wI.reportAnalyticsClick)(JI ? {
              id: "lobby_manage.whitelist_add",
              value: "Tx"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const pI = II.toLowerCase();
            gI.hold(pI, JI, iI.send(JI ? {
              type: "whitelistAdd",
              names: [II]
            } : {
              type: "whitelistRemove",
              name: II
            }, `whitelist:${pI}`))
          },
          mC: async II => {
            (0, wI.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const JI = await iI.send({
              type: "whitelistAdd",
              names: [II]
            }, "whitelist-field");
            return JI.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, NI.jsx)(kI.c, {
                text: JI.message
              })
            }
          },
          statusOf: II => iI.statusOf(`whitelist:${II.toLowerCase()}`)
        }), "public" === EI.visibility && null !== EI.listing && (0, NI.jsx)(VI, {
          manage: iI,
          listing: EI.listing
        })]
      })
    }
  },
  45199: (II, JI, iI) => {
    iI.d(JI, {
      c: () => eI,
      f: () => kI,
      i: () => PI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1566),
      gI = iI(2640),
      wI = iI(2346),
      MI = iI(5605),
      uI = iI(1908),
      xI = iI(1453);

    function kI(II) {
      let {
        status: JI
      } = II;
      return (0, xI.jsx)("span", {
        className: mI()("LobbyManageStatus", {
          LobbyManageStatusRefused: !JI.ok
        }),
        children: (0, xI.jsx)(gI.c, {
          text: JI.text
        })
      })
    }

    function eI(II) {
      let {
        names: JI,
        cap: iI,
        filterFrom: rI,
        moreLabel: mI,
        reveal: gI = null,
        renderRow: kI
      } = II;
      const {
        t: eI
      } = (0, EI.D)(), [PI, DI] = (0, pI.useState)(!1), [LI, XI] = (0, pI.useState)(""), HI = PI || null !== gI && JI.indexOf(gI) >= iI, qI = (HI || JI.length <= iI) && null !== rI && JI.length > rI, hI = LI.trim().toLowerCase();
      let ZI = HI ? JI : JI.slice(0, iI);
      return qI && "" !== hI && (ZI = ZI.filter((II => II.toLowerCase().includes(hI)))), (0, xI.jsxs)(xI.Fragment, {
        children: [qI && (0, xI.jsx)(wI.e, {
          className: "LobbyManageFilter",
          placeholderText: eI("lobbyManage:findName"),
          ariaLabel: eI("lobbyManage:findName"),
          onValueChange: II => {
            XI(II)
          }
        }), ZI.length > 0 && (0, xI.jsx)("div", {
          className: "PlayerRows",
          children: ZI.map(((II, JI) => kI(II, ZI.length - JI)))
        }), !HI && JI.length > iI && (0, xI.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, xI.jsx)(MI.e, {
            label: (0, xI.jsxs)(xI.Fragment, {
              children: [mI, " ", (0, xI.jsx)(uI.d, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              DI(!0)
            }
          })
        })]
      })
    }

    function PI(II) {
      let {
        value: JI,
        placeholder: iI,
        ariaLabel: rI,
        maxLength: EI,
        wide: gI = !1,
        onSave: MI
      } = II;
      const uI = (0, pI.useRef)(null),
        [kI, eI] = (0, pI.useState)(0),
        PI = (0, pI.useRef)(!0),
        DI = (0, pI.useRef)(null),
        LI = (0, pI.useRef)({
          value: JI,
          onSave: MI
        });
      LI.current = {
        value: JI,
        onSave: MI
      };
      const XI = () => {
        const II = DI.current;
        DI.current = null, null !== II && II !== LI.current.value && LI.current.onSave(II).then((() => {
          PI.current && eI((II => II + 1))
        }))
      };
      return (0, pI.useEffect)((() => {
        null === DI.current && uI.current && (uI.current.value = JI)
      }), [JI, kI]), (0, pI.useEffect)((() => () => {
        PI.current = !1, XI()
      }), []), (0, xI.jsx)("div", {
        className: mI()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: gI
        }),
        onBlur: XI,
        children: (0, xI.jsx)(wI.e, {
          domRef: uI,
          defaultValue: JI,
          placeholderText: iI,
          ariaLabel: rI,
          maxLength: EI,
          onValueChange: II => {
            DI.current = II
          },
          onEnter: XI
        })
      })
    }
  },
  45185: (II, JI, iI) => {
    iI.d(JI, {
      b: () => NI
    });
    var pI = iI(66),
      rI = iI(1566),
      mI = iI(2734),
      EI = iI(5605),
      gI = iI(2008),
      wI = iI(1908),
      MI = iI(42305),
      uI = iI(2048),
      xI = iI(5473),
      kI = iI(5608),
      eI = iI(2730),
      PI = iI(42547),
      DI = iI(2243),
      LI = iI(5349),
      XI = iI(42649),
      HI = iI(45190),
      qI = iI(45199),
      hI = iI(1453);
    const ZI = ["mod", "coOwner"],
      KI = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function yI(II) {
      var JI, iI, mI, EI;
      let {
        name: yI,
        place: cI,
        openedIn: nI,
        isYou: CI,
        manage: FI,
        hiddenNames: NI,
        zIndex: AI
      } = II;
      const {
        t: VI,
        selectedLanguage: bI
      } = (0, rI.D)(), [WI, GI] = (0, pI.useState)(null), {
        state: jI
      } = FI, oI = `player:${yI}`, fI = (0, MI.g)(cI, null !== jI.gamemodes), sI = FI.statusOf(oI), tI = FI.isPending(oI), SI = (0, XI.d)(), TI = Date.now(), dI = II => {
        var JI, iI;
        return null !== (JI = null === (iI = (II => jI.roles.find((JI => JI.role === II)))(II)) || void 0 === iI ? void 0 : iI.label) && void 0 !== JI ? JI : II
      }, aI = II => {
        const JI = KI[II];
        return void 0 === JI ? void 0 : VI(JI)
      }, OI = "here" === cI.section || "away" === cI.section ? cI.player : null, YI = null !== (JI = SI.get("role")) && void 0 !== JI ? JI : null === OI || void 0 === OI ? void 0 : OI.role, RI = "here" === cI.section ? cI.player.id : null, QI = (0, eI.e)(yI), UI = null === RI ? null !== (iI = (0, kI.e)(yI)) && void 0 !== iI ? iI : (0, PI.h)(yI, null) : (0, kI.i)(RI, yI).playerSocialPreview, lI = function() {
        FI.send(...arguments)
      }, vI = (II, JI) => {
        SI.hold("role", II, FI.send({
          type: "setRole",
          name: yI,
          role: II
        }, oI, JI))
      };
      let zI = null;
      if ("ban" === (null === WI || void 0 === WI ? void 0 : WI.kind)) zI = VI("lobbyManageEntry:banConfirm", {
        playerName: yI
      });
      else if ("role" === (null === WI || void 0 === WI ? void 0 : WI.kind)) {
        var BI;
        zI = `${VI("lobbyManage:roleConfirm",{playerName:yI,role:dI(WI.role)})} ${null!==(BI=aI(WI.role))&&void 0!==BI?BI:""}`
      } else if (sI) zI = (0, hI.jsx)(qI.f, {
        status: sI
      });
      else if (CI) zI = VI("lobbyManage:you");
      else if ("here" === cI.section) "none" === cI.player.role && TI - cI.player.at < 6e5 && (zI = (0, HI.f)(VI, bI.code, "lobbyManage:joinedAgo", cI.player.at, TI));
      else if ("away" === cI.section) {
        if (cI.player.at > 0) {
          const II = "kicked" === cI.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          zI = (0, HI.f)(VI, bI.code, II, cI.player.at, TI)
        }
      } else "banned" === cI.section ? null !== cI.bannedAt && (zI = (0, HI.f)(VI, bI.code, "lobbyManage:bannedAgo", cI.bannedAt, TI)) : "banned" === nI && (zI = VI("lobbyManageEntry:unbanned"));
      return (0, hI.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": yI,
        children: (0, hI.jsxs)(xI.f, {
          playerSocialPreview: UI,
          isFriend: QI,
          onFriendRemoved: II => {
            DI.d.removeFriendFromState(II)
          },
          status: zI,
          opensProfileCard: !CI && (0, kI.l)(!0, yI, NI),
          zIndex: AI,
          children: [null !== WI && (0, hI.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === WI.kind && (0, hI.jsxs)(gI.Q, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                GI(null), lI({
                  type: "ban",
                  name: yI
                }, oI)
              },
              children: [(0, hI.jsx)(wI.d, {
                name: "gavel"
              }), (0, hI.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: VI("lobbyManageEntry:ban")
              })]
            }), "role" === WI.kind && (0, hI.jsx)(gI.g, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: WI.role
              },
              onClick: () => {
                GI(null), vI(WI.role)
              },
              children: VI("lobbyManage:makeRole", {
                role: dI(WI.role)
              })
            }), (0, hI.jsx)(gI.k, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                GI(null)
              },
              children: VI("general:cancel")
            })]
          }), null === WI && (0, hI.jsxs)(hI.Fragment, {
            children: [(0, hI.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [fI.gamemode && null !== OI && (0, hI.jsx)(LI.e, {
                options: (null !== (mI = jI.gamemodes) && void 0 !== mI ? mI : []).map((II => ({
                  value: II.value,
                  label: (0, HI.c)(VI, II.label, NI)
                }))),
                value: null !== (EI = SI.get("gamemode")) && void 0 !== EI ? EI : OI.gamemode,
                disabled: tI,
                revealOnOpen: !0,
                onChange: II => {
                  (0, uI.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: II.value
                  }), SI.hold("gamemode", II.value, FI.send({
                    type: "setGamemode",
                    name: yI,
                    gamemode: II.value
                  }, oI))
                }
              }), fI.roles.length > 0 && null !== OI && (0, hI.jsx)(LI.e, {
                options: [...jI.roles].reverse().filter((II => fI.roles.includes(II.role))).map((II => ({
                  value: II.role,
                  label: II.label
                }))),
                value: "none" === YI ? void 0 : YI,
                placeholder: VI("lobbyManageEntry:giveRole"),
                disabled: tI,
                revealOnOpen: !0,
                onChange: II => {
                  var JI;
                  (JI = II.value) !== (null === OI || void 0 === OI ? void 0 : OI.role) && (ZI.includes(JI) ? GI({
                    kind: "role",
                    role: JI
                  }) : ((0, uI.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: JI
                  }), vI(JI, aI(JI))))
                }
              }), null !== fI.fixedRole && (0, hI.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: dI(fI.fixedRole)
              })]
            }), (0, hI.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [fI.kick && (0, hI.jsxs)(gI.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${VI("lobbyManageEntry:kick")} ${yI}`,
                disabled: tI,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  lI({
                    type: "kick",
                    name: yI
                  }, oI)
                },
                children: [(0, hI.jsx)(wI.d, {
                  name: "person-falling-burst"
                }), (0, hI.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: VI("lobbyManageEntry:kick")
                })]
              }), fI.ban && (0, hI.jsxs)(gI.S, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${VI("lobbyManageEntry:ban")} ${yI}`,
                disabled: tI,
                padDestructive: !0,
                onClick: () => {
                  GI({
                    kind: "ban"
                  })
                },
                children: [(0, hI.jsx)(wI.d, {
                  name: "gavel"
                }), (0, hI.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: VI("lobbyManageEntry:ban")
                })]
              }), fI.unban && (0, hI.jsxs)(gI.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${VI("lobbyManageEntry:unban")} ${yI}`,
                disabled: tI,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  lI({
                    type: "unban",
                    name: yI
                  }, oI)
                },
                children: [(0, hI.jsx)(wI.d, {
                  name: "user-unlock"
                }), (0, hI.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: VI("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var cI = iI(5701);
    const nI = 5,
      CI = 20,
      FI = 20;

    function NI(II) {
      var JI, iI, uI, xI;
      let {
        manage: kI,
        focusRequest: eI,
        onFocused: PI
      } = II;
      const {
        t: DI
      } = (0, rI.D)(), LI = (0, mI.n)("players"), XI = (0, mI.n)("hiddenPlayerNames"), HI = (0, pI.useRef)(null), {
        state: ZI
      } = kI, KI = null === LI.localId ? null : null !== (JI = null === (iI = LI.byId[LI.localId]) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : null, [NI] = (0, pI.useState)((() => (0, MI.s)(ZI, KI))), AI = (0, MI.m)(NI, ZI, KI), [VI, bI] = (0, pI.useState)(!1), WI = (0, MI.d)(ZI, KI), GI = kI.statusOf("kickAll");
      (0, pI.useEffect)((() => {
        var II, JI;
        if (null === eI) return;
        const iI = null === (II = HI.current) || void 0 === II ? void 0 : II.querySelector(`[data-lobby-manage-row="${CSS.escape(eI.name)}"]`);
        null === iI || void 0 === iI || iI.scrollIntoView({
          block: "center"
        }), null === iI || void 0 === iI || null === (JI = iI.querySelector(".ProfilePreview")) || void 0 === JI || JI.focus({
          preventScroll: !0
        }), PI(eI.seq)
      }), [null === eI || void 0 === eI ? void 0 : eI.seq]);
      const jI = II => (JI, iI) => (0, hI.jsx)(yI, {
        name: JI,
        place: (0, MI.c)(ZI, JI),
        openedIn: II,
        isYou: JI === KI,
        manage: kI,
        hiddenNames: XI,
        zIndex: iI
      }, JI);
      return (0, hI.jsxs)("div", {
        ref: HI,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [AI.here.length > 0 && (0, hI.jsxs)(cI.c, {
          className: "LobbyManageBox",
          children: [(0, hI.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, hI.jsx)(EI.e, {
              label: DI("lobbyManage:here"),
              meta: ZI.here.length
            }), WI >= MI.q && !VI && (0, hI.jsxs)(gI.S, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: kI.isPending("kickAll"),
              onClick: () => {
                bI(!0)
              },
              children: [(0, hI.jsx)(wI.d, {
                name: "person-falling-burst"
              }), " ", DI("lobbyManage:kickAll")]
            })]
          }), VI && WI >= MI.q && (0, hI.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, hI.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: DI("lobbyManage:kickAllConfirm", {
                count: WI
              })
            }), (0, hI.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, hI.jsx)(gI.Q, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  bI(!1), kI.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: DI("lobbyManage:kickAll")
              }), (0, hI.jsx)(gI.k, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  bI(!1)
                },
                children: DI("general:cancel")
              })]
            })]
          }), GI && (0, hI.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, hI.jsx)(qI.f, {
              status: GI
            })
          }), (0, hI.jsx)(qI.c, {
            names: AI.here,
            cap: AI.here.length,
            filterFrom: FI,
            moreLabel: "",
            renderRow: jI("here")
          })]
        }), AI.away.length > 0 && (0, hI.jsxs)(cI.c, {
          className: "LobbyManageBox",
          children: [(0, hI.jsx)(EI.e, {
            label: DI("lobbyManage:notHere"),
            meta: AI.away.length
          }), (0, hI.jsx)(qI.c, {
            names: AI.away,
            cap: nI,
            filterFrom: null,
            moreLabel: DI("lobbyManage:allCount", {
              count: AI.away.length
            }),
            reveal: null !== (uI = null === eI || void 0 === eI ? void 0 : eI.name) && void 0 !== uI ? uI : null,
            renderRow: jI("away")
          })]
        }), AI.banned.length > 0 && (0, hI.jsxs)(cI.c, {
          className: "LobbyManageBox",
          children: [(0, hI.jsx)(EI.e, {
            label: DI("lobbyManage:banned"),
            meta: AI.banned.length
          }), (0, hI.jsx)(qI.c, {
            names: AI.banned,
            cap: nI,
            filterFrom: CI,
            moreLabel: DI("lobbyManage:allCount", {
              count: AI.banned.length
            }),
            reveal: null !== (xI = null === eI || void 0 === eI ? void 0 : eI.name) && void 0 !== xI ? xI : null,
            renderRow: jI("banned")
          })]
        })]
      })
    }
  },
  45215: (II, JI, iI) => {
    iI.d(JI, {
      b: () => KI
    });
    var pI = iI(66),
      rI = iI(1566),
      mI = iI(2734),
      EI = iI(2048),
      gI = iI(5605),
      wI = iI(42649),
      MI = iI(9932),
      uI = iI(1868),
      xI = iI(2008),
      kI = iI(5349),
      eI = iI(2346),
      PI = iI(1908),
      DI = iI(45190),
      LI = iI(45199),
      XI = iI(1453);
    const HI = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const qI = (0, pI.memo)((function(II) {
      var JI;
      let {
        rule: iI,
        value: pI,
        status: mI,
        pending: EI,
        hiddenNames: gI,
        swI: wI,
        onAction: eI
      } = II;
      const {
        t: PI
      } = (0, rI.D)(), qI = II => wI(iI, II), ZI = (II, JI) => {
        eI(iI, II, JI)
      }, KI = (0, DI.c)(PI, iI.label, gI), yI = iI.info ? (0, DI.c)(PI, iI.info, gI) : void 0, cI = iI.placeholder ? (0, DI.c)(PI, iI.placeholder, gI) : void 0, nI = (null !== (JI = iI.options) && void 0 !== JI ? JI : []).map((II => ({
        value: II.value,
        label: (0, DI.c)(PI, II.label, gI)
      }))), CI = Math.max(0, ...nI.map((II => function(II) {
        let JI = 0;
        for (const iI of II) JI += HI.test(iI) ? 2 : 1;
        return JI
      }(II.label)))), FI = mI && (0, XI.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, XI.jsx)(LI.f, {
          status: mI
        })
      }), NI = (0, XI.jsxs)("div", {
        className: "SliderText",
        children: [KI, void 0 !== yI && (0, XI.jsx)(uI.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: yI
        })]
      });
      return "toggle" === iI.kind ? (0, XI.jsxs)(XI.Fragment, {
        children: [(0, XI.jsx)(MI.e, {
          label: KI,
          checked: !0 === pI,
          circleInfoText: yI,
          disabled: EI,
          onClick: qI
        }), FI]
      }) : "choice" === iI.kind && nI.length <= 3 ? (0, XI.jsxs)(XI.Fragment, {
        children: [(0, XI.jsx)(MI.i, {
          label: KI,
          options: nI,
          value: String(pI),
          circleInfoText: yI,
          onChange: qI
        }), FI]
      }) : (0, XI.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [NI, "choice" === iI.kind && (0, XI.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": CI
          },
          children: (0, XI.jsx)(kI.e, {
            options: nI,
            value: String(pI),
            disabled: EI,
            revealOnOpen: !0,
            onChange: II => {
              qI(II.value)
            }
          })
        }), ("number" === iI.kind || "text" === iI.kind) && (0, XI.jsx)(LI.i, {
          value: null === pI ? "" : String(pI),
          placeholder: cI,
          ariaLabel: KI,
          onSave: II => {
            const JI = II.trim(),
              pI = Number(JI);
            return qI("number" === iI.kind && "" !== JI && Number.isFinite(pI) ? pI : JI)
          }
        }), "action" === iI.kind && (0, XI.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [nI.length > 3 && (0, XI.jsx)(kI.e, {
            options: nI,
            value: {
              value: "",
              label: null !== cI && void 0 !== cI ? cI : KI
            },
            disabled: EI,
            revealOnOpen: !0,
            onChange: II => {
              ZI(II.value)
            }
          }), nI.length > 0 && nI.length <= 3 && nI.map((II => (0, XI.jsx)(xI.k, {
            className: "SmallTextLight",
            disabled: EI,
            onClick: () => {
              ZI(II.value)
            },
            children: II.label
          }, II.value))), 0 === nI.length && (0, XI.jsx)(xI.k, {
            className: "SmallTextLight",
            disabled: EI,
            onClick: () => {
              ZI()
            },
            children: null !== cI && void 0 !== cI ? cI : KI
          })]
        }), "names" === iI.kind && (0, XI.jsx)(hI, {
          names: Array.isArray(pI) ? pI : [],
          pending: EI,
          onAction: ZI
        }), FI]
      })
    }));

    function hI(II) {
      let {
        names: JI,
        pending: iI,
        onAction: mI
      } = II;
      const {
        t: EI
      } = (0, rI.D)(), gI = (0, pI.useRef)(null), [wI, MI] = (0, pI.useState)(""), uI = () => {
        const II = wI.trim();
        "" !== II && (mI(II, "add"), gI.current && (gI.current.value = ""), MI(""))
      };
      return (0, XI.jsxs)("div", {
        className: "LobbyManageNames",
        children: [JI.map((II => (0, XI.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, XI.jsx)("span", {
            className: "LobbyManageNameText",
            children: II
          }), (0, XI.jsx)(xI.k, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: EI("lobbyManage:removeName", {
              name: II
            }),
            disabled: iI,
            onClick: () => {
              mI(II, "remove")
            },
            children: (0, XI.jsx)(PI.d, {
              name: "xmark"
            })
          })]
        }, II))), (0, XI.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, XI.jsx)(eI.e, {
            domRef: gI,
            placeholderText: EI("lobbyManage:namePlaceholder"),
            ariaLabel: EI("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: II => {
              MI(II)
            },
            onEnter: uI
          }), (0, XI.jsx)(xI.k, {
            className: "SmallTextLight",
            disabled: iI || "" === wI.trim(),
            onClick: uI,
            children: EI("lobbyManage:addHere")
          })]
        })]
      })
    }
    var ZI = iI(45223);

    function KI(II) {
      let {
        manage: JI,
        rowsShown: iI
      } = II;
      const {
        t: MI
      } = (0, rI.D)(), uI = (0, mI.n)("hiddenPlayerNames"), {
        rules: xI
      } = JI.state, kI = (0, wI.d)(), eI = II => {
        const JI = kI.get(II.key);
        return void 0 === JI ? II.value : JI
      }, PI = (0, ZI.c)(xI, eI), [DI] = (0, pI.useState)((() => (0, ZI.b)(PI).map((II => II.key)))), LI = iI === 1 / 0 ? null : new Set(DI.slice(0, iI)), HI = II => null === LI || LI.has(II.key), {
        hold: hI
      } = kI, KI = (0, pI.useCallback)(((II, iI) => {
        (0, EI.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: II.key
        });
        const pI = JI.send({
          type: "setRule",
          key: II.key,
          value: iI
        }, `rule:${II.key}`);
        return hI(II.key, iI, pI), pI
      }), [JI, hI]), yI = (0, pI.useCallback)(((II, iI, pI) => {
        (0, EI.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: II.key
        }), JI.send({
          type: "ruleAction",
          key: II.key,
          ...void 0 === iI ? {} : {
            arg: iI
          },
          ...void 0 === pI ? {} : {
            op: pI
          }
        }, `rule:${II.key}`, void 0 === pI ? MI("lobbyManage:setJustNow") : void 0)
      }), [JI, MI]), cI = II => {
        const iI = `rule:${II.key}`;
        return (0, XI.jsx)(qI, {
          rule: II,
          value: eI(II),
          status: JI.statusOf(iI),
          pending: JI.isPending(iI),
          hiddenNames: uI,
          swI: KI,
          onAction: yI
        }, II.key)
      };
      return (0, XI.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: PI.map((II => {
          let {
            group: JI,
            title: iI,
            items: rI
          } = II;
          const mI = rI.filter((II => {
            let {
              rule: JI
            } = II;
            return HI(JI)
          }));
          return 0 === mI.length ? null : (0, XI.jsxs)(pI.Fragment, {
            children: [(0, XI.jsx)(gI.e, {
              label: MI(iI)
            }), mI.map((II => {
              let {
                rule: JI,
                children: iI
              } = II;
              return 0 === iI.length ? cI(JI) : (0, XI.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [cI(JI), iI.filter(HI).map(cI)]
              }, JI.key)
            }))]
          }, JI)
        }))
      })
    }
  },
  45190: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      f: () => EI
    });
    var pI = iI(468),
      rI = iI(1566);

    function mI(II, JI, iI) {
      return JI.map((JI => {
        if ("string" === typeof JI) return JI;
        const pI = "str" in JI ? JI.str : JI;
        return "string" === typeof pI ? pI : "entityName" in pI ? pI.entityName : "translationKey" in pI ? II(pI.translationKey, (0, rI.o)(pI.params, iI)) : ""
      })).join("")
    }

    function EI(II, JI, iI, mI, EI) {
      return EI - mI < 6e4 ? II(`${iI}JustNow`) : II(iI, {
        time: (0, pI.hb)((0, rI.m)(JI, iI), mI, EI)
      })
    }
  },
  45223: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      c: () => rI
    });
    const pI = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function rI(II, JI) {
      return pI.map((iI => {
        let {
          group: pI,
          title: rI
        } = iI;
        const mI = II.filter((II => II.group === pI && void 0 === II.parent)).map((iI => {
          const pI = !0 === JI(iI) ? II.filter((II => II.parent === iI.key)) : [];
          return {
            rule: iI,
            children: pI
          }
        }));
        return {
          group: pI,
          title: rI,
          items: mI
        }
      }))
    }

    function mI(II) {
      return II.flatMap((II => {
        let {
          items: JI
        } = II;
        return JI.flatMap((II => {
          let {
            rule: JI,
            children: iI
          } = II;
          return [JI, ...iI]
        }))
      }))
    }
  },
  45180: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI
    });
    var pI = iI(66),
      rI = iI(6468);

    function mI(II, JI) {
      const [iI, mI] = (0, pI.useState)(II), EI = iI >= JI;
      return EI && iI !== 1 / 0 && mI(1 / 0), (0, pI.useLayoutEffect)((() => {
        if (EI) return;
        let II = !0;
        return (0, rI.i)().then((() => {
          II && mI((II => II + 1))
        })), () => {
          II = !1
        }
      }), [iI, EI]), EI ? 1 / 0 : iI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);