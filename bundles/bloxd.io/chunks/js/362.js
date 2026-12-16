export const id = 362;
export const ids = [362];
export const modules = {
  44665: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Yw
    });
    var Fw = Uw(76),
      Dw = Uw(7080),
      uw = Uw(1527),
      jw = Uw(2683),
      pw = Uw(2180),
      ow = Uw(1972),
      Lw = Uw(5480),
      Kw = Uw(1943),
      tw = Uw(1951),
      ew = Uw(2581),
      Qw = Uw(42064),
      hw = Uw(42079),
      Ew = Uw(42075),
      Zw = Uw(42068),
      gw = Uw(3074),
      Ww = Uw(42186),
      nw = Uw(5488),
      sw = Uw(42084),
      aw = Uw(42086),
      Aw = Uw(42092);
    const lw = 8;

    function dw(ww) {
      const Pw = new Set;
      for (const Uw of ww) Pw.add(Uw.toLowerCase());
      return Pw
    }
    var Hw = Uw(44652),
      qw = Uw(44659),
      Mw = Uw(5565),
      mw = Uw(1428);

    function fw(ww) {
      var Pw, Uw;
      let {
        state: Dw,
        lobbyName: ow,
        listed: Kw,
        isListed: tw,
        uH: ew,
        EY: Qw,
        statusOf: hw
      } = ww;
      const {
        t: Ew,
        selectedLanguage: gw
      } = (0, uw.F)(), Ww = (0, pw.l)(), fw = (0, jw.i)("players"), Bw = null === fw.localId ? null : null !== (Pw = null === (Uw = fw.byId[fw.localId]) || void 0 === Uw ? void 0 : Uw.name) && void 0 !== Pw ? Pw : null, zw = (0, Fw.useMemo)((() => (0, Zw.k)(Ww.friends, ow, Dw.here.map((ww => ww.name)))), [Ww.friends, ow, Dw.here]), Yw = new Map(zw.map((ww => [ww.friend.name.toLowerCase(), ww]))), Sw = function(ww) {
        let {
          refused: Pw,
          listed: Uw,
          here: Fw,
          friends: Dw,
          excluded: uw
        } = ww;
        const jw = dw(uw),
          pw = ww => ww.filter((ww => {
            const Pw = ww.toLowerCase();
            return !jw.has(Pw) && (jw.add(Pw), !0)
          }));
        return {
          added: [],
          refused: pw(Pw),
          listed: pw(Uw),
          suggested: pw([...Fw, ...Dw])
        }
      }({
        refused: Dw.refused.map((ww => ww.name)),
        listed: Kw,
        here: Dw.here.map((ww => ww.name)),
        friends: zw.flatMap((ww => "here" === ww.place ? [] : [ww.friend.name])),
        excluded: [...null === Bw ? [] : [Bw], ...[...Dw.here, ...Dw.away].flatMap((ww => "none" === ww.role || (0, Zw.m)(Kw, ww.name) ? [] : [ww.name]))]
      }), [iw] = (0, Fw.useState)(Sw), [kw, xw] = (0, Fw.useState)([]), Gw = function(ww, Pw, Uw) {
        const Fw = dw(Uw),
          Dw = dw([...Uw, ...ww.refused, ...ww.listed, ...ww.suggested]),
          uw = Uw => [...ww[Uw].filter((ww => !Fw.has(ww.toLowerCase()))), ...Pw[Uw].filter((ww => {
            const Pw = ww.toLowerCase();
            return !Dw.has(Pw) && (Dw.add(Pw), !0)
          }))];
        return {
          added: [...Uw],
          refused: uw("refused"),
          listed: uw("listed"),
          suggested: uw("suggested")
        }
      }(iw, Sw, kw), vw = (ww, Pw) => {
        var Uw, Fw;
        const uw = ww.toLowerCase(),
          jw = Yw.get(uw),
          pw = Dw.here.find((ww => ww.name.toLowerCase() === uw)),
          ow = Dw.refused.find((ww => ww.name.toLowerCase() === uw)),
          Lw = null !== (Uw = null === hw || void 0 === hw ? void 0 : hw(ww)) && void 0 !== Uw ? Uw : null;
        let Kw = null;
        Lw ? Kw = (0, mw.jsx)(qw.f, {
          status: Lw
        }) : ow ? Kw = (0, Hw.f)(Ew, gw.code, "lobbyManage:triedToJoinAgo", ow.at, Date.now()) : jw && pw ? Kw = Ew("lobbyManage:friendHere") : jw ? Kw = "online" === jw.place ? Ew("lobbyManage:friendOnline") : Ew("lobbyManage:friend") : pw && (Kw = Ew("lobbyManage:hereStatus"));
        let Qw = null !== (Fw = null === jw || void 0 === jw ? void 0 : jw.friend) && void 0 !== Fw ? Fw : (0, sw.h)(ww, null);
        return !jw && null !== pw && void 0 !== pw && pw.id && (Qw = (0, nw.j)(pw.id, pw.name).playerSocialPreview), (0, mw.jsx)(aw.b, {
          playerSocialPreview: Qw,
          isFriend: void 0 !== jw,
          hideFriendBadge: !0,
          status: Kw,
          zIndex: Pw,
          yt: {
            on: tw(ww),
            onChange: Pw => {
              ew(ww, Pw)
            }
          }
        }, uw)
      }, Cw = [...Gw.added, ...Gw.refused];
      return (0, mw.jsxs)(Mw.c, {
        className: "LobbyManageBox",
        children: [(0, mw.jsx)(Lw.e, {
          label: Ew("worldSocial:whitelist"),
          meta: Kw.length
        }), (0, mw.jsx)(Aw.d, {
          label: Ew("lobbyManage:add"),
          icon: "user-check",
          placeholder: Ew("socialBar:enterPlayerName"),
          onSubmit: async ww => {
            const Pw = await Qw(ww);
            return Pw.ok && xw((Pw => [ww, ...Pw])), Pw
          }
        }), Cw.length > 0 && (0, mw.jsx)("div", {
          className: "PlayerRows",
          children: Cw.map(((ww, Pw) => vw(ww, Cw.length - Pw)))
        }), (0, mw.jsx)(qw.e, {
          names: Gw.listed,
          cap: lw,
          filterFrom: lw,
          moreLabel: Ew("lobbyManage:allOnWhitelist", {
            count: Gw.listed.length
          }),
          renderRow: vw
        }), (0, mw.jsx)(qw.e, {
          names: Gw.suggested,
          cap: lw,
          filterFrom: null,
          moreLabel: Ew("lobbyManage:allCount", {
            count: Gw.suggested.length
          }),
          renderRow: vw
        })]
      })
    }

    function Bw(ww) {
      let {
        manage: Pw,
        listing: Uw
      } = ww;
      const {
        t: Fw
      } = (0, uw.F)(), Dw = (ww, Uw) => ((0, ow.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ww
      }), Pw.send({
        type: "setListing",
        field: ww,
        value: Uw
      }, `listing:${ww}`)), jw = ww => {
        const Uw = Pw.statusOf(`listing:${ww}`);
        return Uw && !Uw.ok && (0, mw.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, mw.jsx)(qw.f, {
            status: Uw
          })
        })
      };
      return (0, mw.jsxs)(Mw.c, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, mw.jsx)(Lw.e, {
          label: Fw("lobbyManage:inWorldsList")
        }), (0, mw.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, mw.jsx)("div", {
            className: "SliderText",
            children: Fw("lobbyManage:description")
          }), (0, mw.jsx)(qw.j, {
            value: Uw.description,
            ariaLabel: Fw("lobbyManage:description"),
            wide: !0,
            onSave: ww => Dw("description", ww)
          })]
        }), jw("description"), (0, mw.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, mw.jsx)("div", {
            className: "SliderText",
            children: Fw("lobbyManage:emojis")
          }), (0, mw.jsx)(qw.j, {
            value: Uw.emojis,
            ariaLabel: Fw("lobbyManage:emojis"),
            onSave: ww => Dw("emojis", ww)
          })]
        }), jw("emojis"), (0, mw.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, mw.jsx)("div", {
            className: "SliderText",
            children: Fw("lobbyManage:colour")
          }), (0, mw.jsx)(zw, {
            value: Uw.colour,
            ariaLabel: Fw("lobbyManage:colour"),
            onSave: ww => {
              Dw("colour", ww)
            }
          })]
        }), jw("colour")]
      })
    }

    function zw(ww) {
      let {
        value: Pw,
        ariaLabel: Uw,
        onSave: Dw
      } = ww;
      const uw = (0, Fw.useRef)(null),
        jw = (0, Fw.useRef)({
          value: Pw,
          onSave: Dw
        });
      jw.current = {
        value: Pw,
        onSave: Dw
      };
      const pw = (0, Fw.useRef)(null),
        ow = (0, Fw.useRef)(!1),
        Lw = ww => {
          ow.current && ww.value !== jw.current.value && ww.value !== pw.current && (pw.current = ww.value, jw.current.onSave(ww.value))
        };
      return (0, Fw.useEffect)((() => {
        uw.current && document.activeElement !== uw.current && (uw.current.value = Pw)
      }), [Pw]), (0, Fw.useEffect)((() => {
        const ww = uw.current,
          Pw = () => {
            Lw(ww)
          };
        return ww.addEventListener("change", Pw), () => {
          ww.removeEventListener("change", Pw), Lw(ww)
        }
      }), []), (0, mw.jsx)("input", {
        ref: uw,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Pw,
        "aria-label": Uw,
        onInput: () => {
          ow.current = !0
        },
        onBlur: ww => {
          Lw(ww.currentTarget)
        }
      })
    }

    function Yw(ww) {
      let {
        manage: Pw
      } = ww;
      const {
        lobbyName: Uw,
        shownLobbyName: Fw
      } = (0, jw.i)("connectedGame");
      return Pw.state.you.canSetVisibility && null !== Uw ? (0, mw.jsx)(iw, {
        manage: Pw,
        lobbyName: Uw,
        worldCode: null !== Fw && void 0 !== Fw ? Fw : Uw
      }, Uw) : (0, mw.jsx)(kw, {
        manage: Pw,
        lobbyName: null !== Uw && void 0 !== Uw ? Uw : ""
      })
    }

    function Sw(ww) {
      return ww.map((ww => ww.toLowerCase())).sort().join(",")
    }

    function iw(ww) {
      var Pw;
      let {
        manage: Uw,
        lobbyName: jw,
        worldCode: ew
      } = ww;
      const {
        t: Ww
      } = (0, uw.F)(), {
        settings: nw,
        loading: sw,
        change: aw,
        retry: Aw,
        refresh: lw
      } = (0, Qw.j)(jw), dw = (0, pw.l)(), {
        state: Hw
      } = Uw, zw = (0, Fw.useRef)(nw);
      zw.current = nw;
      const Yw = Sw(null !== (Pw = Hw.whitelist) && void 0 !== Pw ? Pw : []),
        iw = null !== Hw.whitelist;
      (0, Fw.useEffect)((() => {
        const ww = zw.current;
        null !== ww && (ww.visibility !== Hw.visibility || iw && Sw(ww.whitelist) !== Yw) && lw()
      }), [Hw.visibility, Yw, iw, lw]);
      const kw = async (ww, Pw) => {
        let Uw = null;
        return await aw(ww, Pw, {
          quiet: !0,
          onAnswer: ww => {
            Uw = ww
          }
        }), Uw
      }, xw = (ww, Pw) => {
        null !== Pw && "error" in Pw && Uw.showStatus(ww, {
          ok: !1,
          text: [Ww(Pw.error)]
        })
      }, Gw = async ww => {
        if (null === nw || ww === nw.visibility) return;
        (0, ow.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ww
        });
        const Pw = "whitelist" === ww ? (0, Zw.h)((0, Zw.k)(dw.friends, jw, Hw.here.map((ww => ww.name))), gw.g.getRecentlyInvited(jw), nw.whitelist) : [],
          Uw = await kw({
            setVisibility: ww
          }, (Pw => ({
            ...Pw,
            visibility: ww
          })));
        xw("mode", Uw), null === Uw || "error" in Uw || await (async ww => {
          for (const Pw of (0, Zw.q)(ww, Dw.y))
            if (!await aw({
                whitelistAdd: Pw
              }, (ww => (0, Zw.w)(ww, Pw, !0)))) return !1;
          return !0
        })(Pw)
      }, vw = (0, Fw.useMemo)((() => {
        var ww;
        if (null === nw) return [];
        const Pw = null !== (ww = Hw.whitelist) && void 0 !== ww ? ww : [];
        return [...Pw.filter((ww => (0, Zw.m)(nw.whitelist, ww))), ...nw.whitelist.filter((ww => !(0, Zw.m)(Pw, ww)))]
      }), [nw, Hw.whitelist]), Cw = Uw.statusOf("mode");
      return (0, mw.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, mw.jsxs)(Mw.c, {
          className: "LobbyManageBox",
          children: [(0, mw.jsx)(Lw.e, {
            label: Ww("worldSocial:whoCanJoin")
          }), null === nw && sw && (0, mw.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, mw.jsx)(tw.d, {})
          }), null === nw && !sw && (0, mw.jsx)(Kw.k, {
            className: "SmallTextLight",
            onClick: Aw,
            children: Ww("worldSocial:loadFailed")
          }), null !== nw && (0, mw.jsx)(hw.d, {
            visibility: nw.visibility,
            onPick: ww => {
              Gw(ww)
            }
          }), Cw && (0, mw.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, mw.jsx)(qw.f, {
              status: Cw
            })
          }), null !== nw && "private" !== nw.visibility && (0, mw.jsx)(Ew.d, {
            worldCode: ew,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === nw || void 0 === nw ? void 0 : nw.visibility) && (0, mw.jsx)(fw, {
          state: Hw,
          lobbyName: jw,
          listed: vw,
          isListed: ww => (0, Zw.m)(nw.whitelist, ww),
          uH: (ww, Pw) => {
            (0, ow.reportAnalyticsClick)(Pw ? {
              id: "lobby_manage.whitelist_add",
              value: "yt"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), kw(Pw ? {
              whitelistAdd: [ww]
            } : {
              whitelistRemove: ww
            }, (Uw => (0, Zw.w)(Uw, [ww], Pw))).then((Pw => {
              xw(`whitelist:${ww.toLowerCase()}`, Pw)
            }))
          },
          EY: async ww => {
            (0, ow.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Pw = await kw({
              whitelistAdd: [ww]
            }, (Pw => (0, Zw.w)(Pw, [ww], !0)));
            return null === Pw ? {
              ok: !1,
              error: Ww("worldSocial:changeFailed")
            } : "error" in Pw ? {
              ok: !1,
              error: Ww(Pw.error)
            } : (0, Zw.m)(Pw.notFound, ww) ? {
              ok: !1,
              error: Ww("lobbyManage:noPlayerCalled", {
                playerName: ww
              })
            } : {
              ok: !0
            }
          },
          statusOf: ww => Uw.statusOf(`whitelist:${ww.toLowerCase()}`)
        }), "public" === (null === nw || void 0 === nw ? void 0 : nw.visibility) && null !== Hw.listing && (0, mw.jsx)(Bw, {
          manage: Uw,
          listing: Hw.listing
        })]
      })
    }

    function kw(ww) {
      var Pw;
      let {
        manage: Uw,
        lobbyName: Fw
      } = ww;
      const {
        t: Dw
      } = (0, uw.F)(), {
        state: jw
      } = Uw, pw = (0, Ww.d)(), Kw = null !== (Pw = jw.whitelist) && void 0 !== Pw ? Pw : [];
      return (0, mw.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, mw.jsxs)(Mw.c, {
          className: "LobbyManageBox",
          children: [(0, mw.jsx)(Lw.e, {
            label: Dw("worldSocial:whoCanJoin")
          }), (0, mw.jsx)("div", {
            className: "LobbyManageModeText",
            children: Dw(`worldSocial:${jw.visibility}`)
          })]
        }), "whitelist" === jw.visibility && jw.you.canEditWhitelist && (0, mw.jsx)(fw, {
          state: jw,
          lobbyName: Fw,
          listed: Kw,
          isListed: ww => {
            var Pw;
            return null !== (Pw = pw.get(ww.toLowerCase())) && void 0 !== Pw ? Pw : (0, Zw.m)(Kw, ww)
          },
          uH: (ww, Pw) => {
            (0, ow.reportAnalyticsClick)(Pw ? {
              id: "lobby_manage.whitelist_add",
              value: "yt"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const Fw = ww.toLowerCase();
            pw.hold(Fw, Pw, Uw.send(Pw ? {
              type: "whitelistAdd",
              names: [ww]
            } : {
              type: "whitelistRemove",
              name: ww
            }, `whitelist:${Fw}`))
          },
          EY: async ww => {
            (0, ow.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Pw = await Uw.send({
              type: "whitelistAdd",
              names: [ww]
            }, "whitelist-field");
            return Pw.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, mw.jsx)(ew.d, {
                text: Pw.message
              })
            }
          },
          statusOf: ww => Uw.statusOf(`whitelist:${ww.toLowerCase()}`)
        }), "public" === jw.visibility && null !== jw.listing && (0, mw.jsx)(Bw, {
          manage: Uw,
          listing: jw.listing
        })]
      })
    }
  },
  44659: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Qw,
      f: () => ew,
      j: () => hw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1527),
      pw = Uw(2581),
      ow = Uw(2289),
      Lw = Uw(5480),
      Kw = Uw(1853),
      tw = Uw(1428);

    function ew(ww) {
      let {
        status: Pw
      } = ww;
      return (0, tw.jsx)("span", {
        className: uw()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Pw.ok
        }),
        children: (0, tw.jsx)(pw.d, {
          text: Pw.text
        })
      })
    }

    function Qw(ww) {
      let {
        names: Pw,
        cap: Uw,
        filterFrom: Dw,
        moreLabel: uw,
        reveal: pw = null,
        renderRow: ew
      } = ww;
      const {
        t: Qw
      } = (0, jw.F)(), [hw, Ew] = (0, Fw.useState)(!1), [Zw, gw] = (0, Fw.useState)(""), Ww = hw || null !== pw && Pw.indexOf(pw) >= Uw, nw = (Ww || Pw.length <= Uw) && null !== Dw && Pw.length > Dw, sw = Zw.trim().toLowerCase();
      let aw = Ww ? Pw : Pw.slice(0, Uw);
      return nw && "" !== sw && (aw = aw.filter((ww => ww.toLowerCase().includes(sw)))), (0, tw.jsxs)(tw.Fragment, {
        children: [nw && (0, tw.jsx)(ow.e, {
          className: "LobbyManageFilter",
          placeholderText: Qw("lobbyManage:findName"),
          ariaLabel: Qw("lobbyManage:findName"),
          onValueChange: ww => {
            gw(ww)
          }
        }), aw.length > 0 && (0, tw.jsx)("div", {
          className: "PlayerRows",
          children: aw.map(((ww, Pw) => ew(ww, aw.length - Pw)))
        }), !Ww && Pw.length > Uw && (0, tw.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, tw.jsx)(Lw.e, {
            label: (0, tw.jsxs)(tw.Fragment, {
              children: [uw, " ", (0, tw.jsx)(Kw.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Ew(!0)
            }
          })
        })]
      })
    }

    function hw(ww) {
      let {
        value: Pw,
        placeholder: Uw,
        ariaLabel: Dw,
        maxLength: jw,
        wide: pw = !1,
        onSave: Lw
      } = ww;
      const Kw = (0, Fw.useRef)(null),
        [ew, Qw] = (0, Fw.useState)(0),
        hw = (0, Fw.useRef)(!0),
        Ew = (0, Fw.useRef)(null),
        Zw = (0, Fw.useRef)({
          value: Pw,
          onSave: Lw
        });
      Zw.current = {
        value: Pw,
        onSave: Lw
      };
      const gw = () => {
        const ww = Ew.current;
        Ew.current = null, null !== ww && ww !== Zw.current.value && Zw.current.onSave(ww).then((() => {
          hw.current && Qw((ww => ww + 1))
        }))
      };
      return (0, Fw.useEffect)((() => {
        null === Ew.current && Kw.current && (Kw.current.value = Pw)
      }), [Pw, ew]), (0, Fw.useEffect)((() => () => {
        hw.current = !1, gw()
      }), []), (0, tw.jsx)("div", {
        className: uw()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: pw
        }),
        onBlur: gw,
        children: (0, tw.jsx)(ow.e, {
          domRef: Kw,
          defaultValue: Pw,
          placeholderText: Uw,
          ariaLabel: Dw,
          maxLength: jw,
          onValueChange: ww => {
            Ew.current = ww
          },
          onEnter: gw
        })
      })
    }
  },
  44643: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => mw
    });
    var Fw = Uw(76),
      Dw = Uw(1527),
      uw = Uw(2683),
      jw = Uw(5480),
      pw = Uw(1943),
      ow = Uw(1853),
      Lw = Uw(41836),
      Kw = Uw(1972),
      tw = Uw(5353),
      ew = Uw(5488),
      Qw = Uw(2675),
      hw = Uw(42084),
      Ew = Uw(2180),
      Zw = Uw(5241),
      gw = Uw(42186),
      Ww = Uw(44652),
      nw = Uw(44659),
      sw = Uw(1428);
    const aw = ["mod", "coOwner"],
      Aw = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function lw(ww) {
      var Pw, Uw, uw, jw;
      let {
        name: lw,
        place: dw,
        openedIn: Hw,
        isYou: qw,
        manage: Mw,
        hiddenNames: mw,
        zIndex: fw
      } = ww;
      const {
        t: Bw,
        selectedLanguage: zw
      } = (0, Dw.F)(), [Yw, Sw] = (0, Fw.useState)(null), {
        state: iw
      } = Mw, kw = `player:${lw}`, xw = (0, Lw.g)(dw, null !== iw.gamemodes), Gw = Mw.statusOf(kw), vw = Mw.isPending(kw), Cw = (0, gw.d)(), yw = Date.now(), Rw = ww => {
        var Pw, Uw;
        return null !== (Pw = null === (Uw = (ww => iw.roles.find((Pw => Pw.role === ww)))(ww)) || void 0 === Uw ? void 0 : Uw.label) && void 0 !== Pw ? Pw : ww
      }, Ow = ww => {
        const Pw = Aw[ww];
        return void 0 === Pw ? void 0 : Bw(Pw)
      }, Tw = "here" === dw.section || "away" === dw.section ? dw.player : null, Jw = null !== (Pw = Cw.get("role")) && void 0 !== Pw ? Pw : null === Tw || void 0 === Tw ? void 0 : Tw.role, Vw = "here" === dw.section ? dw.player.id : null, rw = (0, Qw.d)(lw), Iw = null === Vw ? null !== (Uw = (0, ew.e)(lw)) && void 0 !== Uw ? Uw : (0, hw.h)(lw, null) : (0, ew.j)(Vw, lw).playerSocialPreview, Xw = function() {
        Mw.send(...arguments)
      }, Nw = (ww, Pw) => {
        Cw.hold("role", ww, Mw.send({
          type: "setRole",
          name: lw,
          role: ww
        }, kw, Pw))
      };
      let bw = null;
      if ("ban" === (null === Yw || void 0 === Yw ? void 0 : Yw.kind)) bw = Bw("lobbyManageEntry:banConfirm", {
        playerName: lw
      });
      else if ("role" === (null === Yw || void 0 === Yw ? void 0 : Yw.kind)) {
        var wP;
        bw = `${Bw("lobbyManage:roleConfirm",{playerName:lw,role:Rw(Yw.role)})} ${null!==(wP=Ow(Yw.role))&&void 0!==wP?wP:""}`
      } else if (Gw) bw = (0, sw.jsx)(nw.f, {
        status: Gw
      });
      else if (qw) bw = Bw("lobbyManage:you");
      else if ("here" === dw.section) "none" === dw.player.role && yw - dw.player.at < 6e5 && (bw = (0, Ww.f)(Bw, zw.code, "lobbyManage:joinedAgo", dw.player.at, yw));
      else if ("away" === dw.section) {
        if (dw.player.at > 0) {
          const ww = "kicked" === dw.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          bw = (0, Ww.f)(Bw, zw.code, ww, dw.player.at, yw)
        }
      } else "banned" === dw.section ? null !== dw.bannedAt && (bw = (0, Ww.f)(Bw, zw.code, "lobbyManage:bannedAgo", dw.bannedAt, yw)) : "banned" === Hw && (bw = Bw("lobbyManageEntry:unbanned"));
      return (0, sw.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": lw,
        children: (0, sw.jsxs)(tw.e, {
          playerSocialPreview: Iw,
          isFriend: rw,
          onFriendRemoved: ww => {
            Ew.d.removeFriendFromState(ww)
          },
          status: bw,
          opensProfileCard: !qw && (0, ew.m)(!0, lw, mw),
          zIndex: fw,
          children: [null !== Yw && (0, sw.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === Yw.kind && (0, sw.jsxs)(pw.P, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Sw(null), Xw({
                  type: "ban",
                  name: lw
                }, kw)
              },
              children: [(0, sw.jsx)(ow.b, {
                name: "gavel"
              }), (0, sw.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Bw("lobbyManageEntry:ban")
              })]
            }), "role" === Yw.kind && (0, sw.jsx)(pw.g, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: Yw.role
              },
              onClick: () => {
                Sw(null), Nw(Yw.role)
              },
              children: Bw("lobbyManage:makeRole", {
                role: Rw(Yw.role)
              })
            }), (0, sw.jsx)(pw.k, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Sw(null)
              },
              children: Bw("general:cancel")
            })]
          }), null === Yw && (0, sw.jsxs)(sw.Fragment, {
            children: [(0, sw.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [xw.gamemode && null !== Tw && (0, sw.jsx)(Zw.b, {
                options: (null !== (uw = iw.gamemodes) && void 0 !== uw ? uw : []).map((ww => ({
                  value: ww.value,
                  label: (0, Ww.c)(Bw, ww.label, mw)
                }))),
                value: null !== (jw = Cw.get("gamemode")) && void 0 !== jw ? jw : Tw.gamemode,
                disabled: vw,
                revealOnOpen: !0,
                onChange: ww => {
                  (0, Kw.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ww.value
                  }), Cw.hold("gamemode", ww.value, Mw.send({
                    type: "setGamemode",
                    name: lw,
                    gamemode: ww.value
                  }, kw))
                }
              }), xw.roles.length > 0 && null !== Tw && (0, sw.jsx)(Zw.b, {
                options: [...iw.roles].reverse().filter((ww => xw.roles.includes(ww.role))).map((ww => ({
                  value: ww.role,
                  label: ww.label
                }))),
                value: "none" === Jw ? void 0 : Jw,
                placeholder: Bw("lobbyManageEntry:giveRole"),
                disabled: vw,
                revealOnOpen: !0,
                onChange: ww => {
                  var Pw;
                  (Pw = ww.value) !== (null === Tw || void 0 === Tw ? void 0 : Tw.role) && (aw.includes(Pw) ? Sw({
                    kind: "role",
                    role: Pw
                  }) : ((0, Kw.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Pw
                  }), Nw(Pw, Ow(Pw))))
                }
              }), null !== xw.fixedRole && (0, sw.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Rw(xw.fixedRole)
              })]
            }), (0, sw.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [xw.kick && (0, sw.jsxs)(pw.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Bw("lobbyManageEntry:kick")} ${lw}`,
                disabled: vw,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Xw({
                    type: "kick",
                    name: lw
                  }, kw)
                },
                children: [(0, sw.jsx)(ow.b, {
                  name: "person-falling-burst"
                }), (0, sw.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Bw("lobbyManageEntry:kick")
                })]
              }), xw.ban && (0, sw.jsxs)(pw.T, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Bw("lobbyManageEntry:ban")} ${lw}`,
                disabled: vw,
                padDestructive: !0,
                onClick: () => {
                  Sw({
                    kind: "ban"
                  })
                },
                children: [(0, sw.jsx)(ow.b, {
                  name: "gavel"
                }), (0, sw.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Bw("lobbyManageEntry:ban")
                })]
              }), xw.unban && (0, sw.jsxs)(pw.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Bw("lobbyManageEntry:unban")} ${lw}`,
                disabled: vw,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Xw({
                    type: "unban",
                    name: lw
                  }, kw)
                },
                children: [(0, sw.jsx)(ow.b, {
                  name: "user-unlock"
                }), (0, sw.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Bw("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var dw = Uw(5565);
    const Hw = 5,
      qw = 20,
      Mw = 20;

    function mw(ww) {
      var Pw, Uw, Kw, tw;
      let {
        manage: ew,
        focusRequest: Qw,
        onFocused: hw
      } = ww;
      const {
        t: Ew
      } = (0, Dw.F)(), Zw = (0, uw.i)("players"), gw = (0, uw.i)("hiddenPlayerNames"), Ww = (0, Fw.useRef)(null), {
        state: aw
      } = ew, Aw = null === Zw.localId ? null : null !== (Pw = null === (Uw = Zw.byId[Zw.localId]) || void 0 === Uw ? void 0 : Uw.name) && void 0 !== Pw ? Pw : null, [mw] = (0, Fw.useState)((() => (0, Lw.p)(aw, Aw))), fw = (0, Lw.j)(mw, aw, Aw), [Bw, zw] = (0, Fw.useState)(!1), Yw = (0, Lw.c)(aw, Aw), Sw = ew.statusOf("kickAll");
      (0, Fw.useEffect)((() => {
        var ww, Pw;
        if (null === Qw) return;
        const Uw = null === (ww = Ww.current) || void 0 === ww ? void 0 : ww.querySelector(`[data-lobby-manage-row="${CSS.escape(Qw.name)}"]`);
        null === Uw || void 0 === Uw || Uw.scrollIntoView({
          block: "center"
        }), null === Uw || void 0 === Uw || null === (Pw = Uw.querySelector(".ProfilePreview")) || void 0 === Pw || Pw.focus({
          preventScroll: !0
        }), hw(Qw.seq)
      }), [null === Qw || void 0 === Qw ? void 0 : Qw.seq]);
      const iw = ww => (Pw, Uw) => (0, sw.jsx)(lw, {
        name: Pw,
        place: (0, Lw.b)(aw, Pw),
        openedIn: ww,
        isYou: Pw === Aw,
        manage: ew,
        hiddenNames: gw,
        zIndex: Uw
      }, Pw);
      return (0, sw.jsxs)("div", {
        ref: Ww,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [fw.here.length > 0 && (0, sw.jsxs)(dw.c, {
          className: "LobbyManageBox",
          children: [(0, sw.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, sw.jsx)(jw.e, {
              label: Ew("lobbyManage:here"),
              meta: aw.here.length
            }), Yw >= Lw.n && !Bw && (0, sw.jsxs)(pw.T, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: ew.isPending("kickAll"),
              onClick: () => {
                zw(!0)
              },
              children: [(0, sw.jsx)(ow.b, {
                name: "person-falling-burst"
              }), " ", Ew("lobbyManage:kickAll")]
            })]
          }), Bw && Yw >= Lw.n && (0, sw.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, sw.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Ew("lobbyManage:kickAllConfirm", {
                count: Yw
              })
            }), (0, sw.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, sw.jsx)(pw.P, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  zw(!1), ew.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Ew("lobbyManage:kickAll")
              }), (0, sw.jsx)(pw.k, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  zw(!1)
                },
                children: Ew("general:cancel")
              })]
            })]
          }), Sw && (0, sw.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, sw.jsx)(nw.f, {
              status: Sw
            })
          }), (0, sw.jsx)(nw.e, {
            names: fw.here,
            cap: fw.here.length,
            filterFrom: Mw,
            moreLabel: "",
            renderRow: iw("here")
          })]
        }), fw.away.length > 0 && (0, sw.jsxs)(dw.c, {
          className: "LobbyManageBox",
          children: [(0, sw.jsx)(jw.e, {
            label: Ew("lobbyManage:notHere"),
            meta: fw.away.length
          }), (0, sw.jsx)(nw.e, {
            names: fw.away,
            cap: Hw,
            filterFrom: null,
            moreLabel: Ew("lobbyManage:allCount", {
              count: fw.away.length
            }),
            reveal: null !== (Kw = null === Qw || void 0 === Qw ? void 0 : Qw.name) && void 0 !== Kw ? Kw : null,
            renderRow: iw("away")
          })]
        }), fw.banned.length > 0 && (0, sw.jsxs)(dw.c, {
          className: "LobbyManageBox",
          children: [(0, sw.jsx)(jw.e, {
            label: Ew("lobbyManage:banned"),
            meta: fw.banned.length
          }), (0, sw.jsx)(nw.e, {
            names: fw.banned,
            cap: Hw,
            filterFrom: qw,
            moreLabel: Ew("lobbyManage:allCount", {
              count: fw.banned.length
            }),
            reveal: null !== (tw = null === Qw || void 0 === Qw ? void 0 : Qw.name) && void 0 !== tw ? tw : null,
            renderRow: iw("banned")
          })]
        })]
      })
    }
  },
  44672: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Aw
    });
    var Fw = Uw(76),
      Dw = Uw(1527),
      uw = Uw(2683),
      jw = Uw(1972),
      pw = Uw(5480),
      ow = Uw(42186),
      Lw = Uw(9697),
      Kw = Uw(1825),
      tw = Uw(1943),
      ew = Uw(5241),
      Qw = Uw(2289),
      hw = Uw(1853),
      Ew = Uw(44652),
      Zw = Uw(44659),
      gw = Uw(1428);
    const Ww = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const nw = (0, Fw.memo)((function(ww) {
      var Pw;
      let {
        rule: Uw,
        value: Fw,
        status: uw,
        pending: jw,
        hiddenNames: pw,
        Xow: ow,
        onAction: Qw
      } = ww;
      const {
        t: hw
      } = (0, Dw.F)(), nw = ww => ow(Uw, ww), aw = (ww, Pw) => {
        Qw(Uw, ww, Pw)
      }, Aw = (0, Ew.c)(hw, Uw.label, pw), lw = Uw.info ? (0, Ew.c)(hw, Uw.info, pw) : void 0, dw = Uw.placeholder ? (0, Ew.c)(hw, Uw.placeholder, pw) : void 0, Hw = (null !== (Pw = Uw.options) && void 0 !== Pw ? Pw : []).map((ww => ({
        value: ww.value,
        label: (0, Ew.c)(hw, ww.label, pw)
      }))), qw = Math.max(0, ...Hw.map((ww => function(ww) {
        let Pw = 0;
        for (const Uw of ww) Pw += Ww.test(Uw) ? 2 : 1;
        return Pw
      }(ww.label)))), Mw = uw && (0, gw.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, gw.jsx)(Zw.f, {
          status: uw
        })
      }), mw = (0, gw.jsxs)("div", {
        className: "SliderText",
        children: [Aw, void 0 !== lw && (0, gw.jsx)(Kw.b, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: lw
        })]
      });
      return "toggle" === Uw.kind ? (0, gw.jsxs)(gw.Fragment, {
        children: [(0, gw.jsx)(Lw.e, {
          label: Aw,
          checked: !0 === Fw,
          circleInfoText: lw,
          disabled: jw,
          onClick: nw
        }), Mw]
      }) : "choice" === Uw.kind && Hw.length <= 3 ? (0, gw.jsxs)(gw.Fragment, {
        children: [(0, gw.jsx)(Lw.f, {
          label: Aw,
          options: Hw,
          value: String(Fw),
          circleInfoText: lw,
          onChange: nw
        }), Mw]
      }) : (0, gw.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [mw, "choice" === Uw.kind && (0, gw.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": qw
          },
          children: (0, gw.jsx)(ew.b, {
            options: Hw,
            value: String(Fw),
            disabled: jw,
            revealOnOpen: !0,
            onChange: ww => {
              nw(ww.value)
            }
          })
        }), ("number" === Uw.kind || "text" === Uw.kind) && (0, gw.jsx)(Zw.j, {
          value: null === Fw ? "" : String(Fw),
          placeholder: dw,
          ariaLabel: Aw,
          onSave: ww => {
            const Pw = ww.trim(),
              Fw = Number(Pw);
            return nw("number" === Uw.kind && "" !== Pw && Number.isFinite(Fw) ? Fw : Pw)
          }
        }), "action" === Uw.kind && (0, gw.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Hw.length > 3 && (0, gw.jsx)(ew.b, {
            options: Hw,
            value: {
              value: "",
              label: null !== dw && void 0 !== dw ? dw : Aw
            },
            disabled: jw,
            revealOnOpen: !0,
            onChange: ww => {
              aw(ww.value)
            }
          }), Hw.length > 0 && Hw.length <= 3 && Hw.map((ww => (0, gw.jsx)(tw.k, {
            className: "SmallTextLight",
            disabled: jw,
            onClick: () => {
              aw(ww.value)
            },
            children: ww.label
          }, ww.value))), 0 === Hw.length && (0, gw.jsx)(tw.k, {
            className: "SmallTextLight",
            disabled: jw,
            onClick: () => {
              aw()
            },
            children: null !== dw && void 0 !== dw ? dw : Aw
          })]
        }), "names" === Uw.kind && (0, gw.jsx)(sw, {
          names: Array.isArray(Fw) ? Fw : [],
          pending: jw,
          onAction: aw
        }), Mw]
      })
    }));

    function sw(ww) {
      let {
        names: Pw,
        pending: Uw,
        onAction: uw
      } = ww;
      const {
        t: jw
      } = (0, Dw.F)(), pw = (0, Fw.useRef)(null), [ow, Lw] = (0, Fw.useState)(""), Kw = () => {
        const ww = ow.trim();
        "" !== ww && (uw(ww, "add"), pw.current && (pw.current.value = ""), Lw(""))
      };
      return (0, gw.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Pw.map((ww => (0, gw.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, gw.jsx)("span", {
            className: "LobbyManageNameText",
            children: ww
          }), (0, gw.jsx)(tw.k, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: jw("lobbyManage:removeName", {
              name: ww
            }),
            disabled: Uw,
            onClick: () => {
              uw(ww, "remove")
            },
            children: (0, gw.jsx)(hw.b, {
              name: "xmark"
            })
          })]
        }, ww))), (0, gw.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, gw.jsx)(Qw.e, {
            domRef: pw,
            placeholderText: jw("lobbyManage:namePlaceholder"),
            ariaLabel: jw("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ww => {
              Lw(ww)
            },
            onEnter: Kw
          }), (0, gw.jsx)(tw.k, {
            className: "SmallTextLight",
            disabled: Uw || "" === ow.trim(),
            onClick: Kw,
            children: jw("lobbyManage:addHere")
          })]
        })]
      })
    }
    var aw = Uw(44674);

    function Aw(ww) {
      let {
        manage: Pw,
        rowsShown: Uw
      } = ww;
      const {
        t: Lw
      } = (0, Dw.F)(), Kw = (0, uw.i)("hiddenPlayerNames"), {
        rules: tw
      } = Pw.state, ew = (0, ow.d)(), Qw = ww => {
        const Pw = ew.get(ww.key);
        return void 0 === Pw ? ww.value : Pw
      }, hw = (0, aw.h)(tw, Qw), [Ew] = (0, Fw.useState)((() => (0, aw.e)(hw).map((ww => ww.key)))), Zw = Uw === 1 / 0 ? null : new Set(Ew.slice(0, Uw)), Ww = ww => null === Zw || Zw.has(ww.key), {
        hold: sw
      } = ew, Aw = (0, Fw.useCallback)(((ww, Uw) => {
        (0, jw.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ww.key
        });
        const Fw = Pw.send({
          type: "setRule",
          key: ww.key,
          value: Uw
        }, `rule:${ww.key}`);
        return sw(ww.key, Uw, Fw), Fw
      }), [Pw, sw]), lw = (0, Fw.useCallback)(((ww, Uw, Fw) => {
        (0, jw.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ww.key
        }), Pw.send({
          type: "ruleAction",
          key: ww.key,
          ...void 0 === Uw ? {} : {
            arg: Uw
          },
          ...void 0 === Fw ? {} : {
            op: Fw
          }
        }, `rule:${ww.key}`, void 0 === Fw ? Lw("lobbyManage:setJustNow") : void 0)
      }), [Pw, Lw]), dw = ww => {
        const Uw = `rule:${ww.key}`;
        return (0, gw.jsx)(nw, {
          rule: ww,
          value: Qw(ww),
          status: Pw.statusOf(Uw),
          pending: Pw.isPending(Uw),
          hiddenNames: Kw,
          Xow: Aw,
          onAction: lw
        }, ww.key)
      };
      return (0, gw.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: hw.map((ww => {
          let {
            group: Pw,
            title: Uw,
            items: Dw
          } = ww;
          const uw = Dw.filter((ww => {
            let {
              rule: Pw
            } = ww;
            return Ww(Pw)
          }));
          return 0 === uw.length ? null : (0, gw.jsxs)(Fw.Fragment, {
            children: [(0, gw.jsx)(pw.e, {
              label: Lw(Uw)
            }), uw.map((ww => {
              let {
                rule: Pw,
                children: Uw
              } = ww;
              return 0 === Uw.length ? dw(Pw) : (0, gw.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [dw(Pw), Uw.filter(Ww).map(dw)]
              }, Pw.key)
            }))]
          }, Pw)
        }))
      })
    }
  },
  44652: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      f: () => jw
    });
    var Fw = Uw(472),
      Dw = Uw(1527);

    function uw(ww, Pw, Uw) {
      return Pw.map((Pw => {
        if ("string" === typeof Pw) return Pw;
        const Fw = "str" in Pw ? Pw.str : Pw;
        return "string" === typeof Fw ? Fw : "entityName" in Fw ? Fw.entityName : "translationKey" in Fw ? ww(Fw.translationKey, (0, Dw.u)(Fw.params, Uw)) : ""
      })).join("")
    }

    function jw(ww, Pw, Uw, uw, jw) {
      return jw - uw < 6e4 ? ww(`${Uw}JustNow`) : ww(Uw, {
        time: (0, Fw.fb)((0, Dw.r)(Pw, Uw), uw, jw)
      })
    }
  },
  44674: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      h: () => Dw
    });
    const Fw = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function Dw(ww, Pw) {
      return Fw.map((Uw => {
        let {
          group: Fw,
          title: Dw
        } = Uw;
        const uw = ww.filter((ww => ww.group === Fw && void 0 === ww.parent)).map((Uw => {
          const Fw = !0 === Pw(Uw) ? ww.filter((ww => ww.parent === Uw.key)) : [];
          return {
            rule: Uw,
            children: Fw
          }
        }));
        return {
          group: Fw,
          title: Dw,
          items: uw
        }
      }))
    }

    function uw(ww) {
      return ww.flatMap((ww => {
        let {
          items: Pw
        } = ww;
        return Pw.flatMap((ww => {
          let {
            rule: Pw,
            children: Uw
          } = ww;
          return [Pw, ...Uw]
        }))
      }))
    }
  },
  44636: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(6345);

    function uw(ww, Pw) {
      const [Uw, uw] = (0, Fw.useState)(ww), jw = Uw >= Pw;
      return jw && Uw !== 1 / 0 && uw(1 / 0), (0, Fw.useLayoutEffect)((() => {
        if (jw) return;
        let ww = !0;
        return (0, Dw.c)().then((() => {
          ww && uw((ww => ww + 1))
        })), () => {
          ww = !1
        }
      }), [Uw, jw]), jw ? 1 / 0 : Uw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);