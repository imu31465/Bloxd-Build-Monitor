export const id = 270;
export const ids = [270];
export const modules = {
  43672: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      LobbyManageView: () => wL
    });
    var pr = tr(72),
      sr = tr(1703),
      Kr = tr(39192),
      Cr = tr(3664),
      br = tr(3669),
      kr = tr(3644),
      Sr = tr(38790);

    function Rr() {
      const [rr, Lr] = (0, pr.useState)(new Map);
      return {
        get: Lr => rr.get(Lr),
        hold: (0, pr.useCallback)(((rr, tr, pr) => {
          Lr((Lr => new Map(Lr).set(rr, tr))), pr.then((() => {
            Lr((Lr => {
              const tr = new Map(Lr);
              return tr.delete(rr), tr
            }))
          }))
        }), [])
      }
    }
    var Nr = tr(1218),
      yr = tr.n(Nr),
      qr = tr(1317),
      Br = tr(1554),
      ar = tr(1548),
      er = tr(4005),
      Zr = tr(4556),
      vr = tr(5004);
    var wr = tr(2282),
      xr = tr(1678),
      jr = tr(38796),
      gr = tr(3994),
      cr = tr(4111),
      lr = tr(38938),
      fr = tr(4672),
      ur = tr(388);

    function Hr(rr, Lr, tr) {
      return Lr.map((Lr => {
        if ("string" === typeof Lr) return Lr;
        const pr = "str" in Lr ? Lr.str : Lr;
        return "string" === typeof pr ? pr : "entityName" in pr ? pr.entityName : "translationKey" in pr ? rr(pr.translationKey, (0, qr.n)(pr.params, tr)) : ""
      })).join("")
    }

    function Er(rr, Lr, tr, pr, sr) {
      return sr - pr < 6e4 ? rr(`${tr}JustNow`) : rr(tr, {
        time: (0, ur.mb)((0, qr.m)(Lr, tr), pr, sr)
      })
    }
    var Yr = tr(2207),
      Fr = tr(1920),
      ir = tr(1423);

    function nr(rr) {
      let {
        status: Lr
      } = rr;
      return (0, ir.jsx)("span", {
        className: yr()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Lr.ok
        }),
        children: (0, ir.jsx)(Yr.c, {
          text: Lr.text
        })
      })
    }

    function Dr(rr) {
      let {
        names: Lr,
        cap: tr,
        filterFrom: sr,
        moreLabel: Kr,
        reveal: Cr = null,
        renderRow: br
      } = rr;
      const {
        t: kr
      } = (0, qr.z)(), [Sr, Rr] = (0, pr.useState)(!1), [Nr, yr] = (0, pr.useState)(""), ar = Sr || null !== Cr && Lr.indexOf(Cr) >= tr, Zr = (ar || Lr.length <= tr) && null !== sr && Lr.length > sr, vr = Nr.trim().toLowerCase();
      let wr = ar ? Lr : Lr.slice(0, tr);
      return Zr && "" !== vr && (wr = wr.filter((rr => rr.toLowerCase().includes(vr)))), (0, ir.jsxs)(ir.Fragment, {
        children: [Zr && (0, ir.jsx)(Fr.b, {
          className: "LobbyManageFilter",
          placeholderText: kr("lobbyManage:findName"),
          ariaLabel: kr("lobbyManage:findName"),
          onValueChange: rr => {
            yr(rr)
          }
        }), wr.length > 0 && (0, ir.jsx)("div", {
          className: "PlayerRows",
          children: wr.map(((rr, Lr) => br(rr, wr.length - Lr)))
        }), !ar && Lr.length > tr && (0, ir.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, ir.jsx)(er.e, {
            label: (0, ir.jsxs)(ir.Fragment, {
              children: [Kr, " ", (0, ir.jsx)(Br.d, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Rr(!0)
            }
          })
        })]
      })
    }

    function Tr(rr) {
      let {
        value: Lr,
        placeholder: tr,
        ariaLabel: sr,
        maxLength: Kr,
        wide: Cr = !1,
        onSave: br
      } = rr;
      const kr = (0, pr.useRef)(null),
        [Sr, Rr] = (0, pr.useState)(0),
        Nr = (0, pr.useRef)(!0),
        qr = (0, pr.useRef)(null),
        Br = (0, pr.useRef)({
          value: Lr,
          onSave: br
        });
      Br.current = {
        value: Lr,
        onSave: br
      };
      const ar = () => {
        const rr = qr.current;
        qr.current = null, null !== rr && rr !== Br.current.value && Br.current.onSave(rr).then((() => {
          Nr.current && Rr((rr => rr + 1))
        }))
      };
      return (0, pr.useEffect)((() => {
        null === qr.current && kr.current && (kr.current.value = Lr)
      }), [Lr, Sr]), (0, pr.useEffect)((() => () => {
        Nr.current = !1, ar()
      }), []), (0, ir.jsx)("div", {
        className: yr()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Cr
        }),
        onBlur: ar,
        children: (0, ir.jsx)(Fr.b, {
          domRef: kr,
          defaultValue: Lr,
          placeholderText: tr,
          ariaLabel: sr,
          maxLength: Kr,
          onValueChange: rr => {
            qr.current = rr
          },
          onEnter: ar
        })
      })
    }
    const Jr = ["mod", "coOwner"],
      Wr = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function Pr(rr) {
      var Lr, tr, Kr;
      let {
        name: Cr,
        place: br,
        openedIn: kr,
        isYou: Sr,
        manage: Nr,
        hiddenNames: yr,
        zIndex: ar
      } = rr;
      const {
        t: er,
        selectedLanguage: Zr
      } = (0, qr.z)(), [vr, wr] = (0, pr.useState)(null), {
        state: ur
      } = Nr, Yr = `player:${Cr}`, Fr = (0, jr.j)(br, null !== ur.gamemodes), Dr = Nr.statusOf(Yr), Tr = Nr.isPending(Yr), Pr = Rr(), or = Date.now(), Or = rr => {
        var Lr, tr;
        return null !== (Lr = null === (tr = (rr => ur.roles.find((Lr => Lr.role === rr)))(rr)) || void 0 === tr ? void 0 : tr.label) && void 0 !== Lr ? Lr : rr
      }, Ar = rr => {
        const Lr = Wr[rr];
        return void 0 === Lr ? void 0 : er(Lr)
      }, dr = "here" === br.section || "away" === br.section ? br.player : null, Ir = null !== (Lr = Pr.get("role")) && void 0 !== Lr ? Lr : null === dr || void 0 === dr ? void 0 : dr.role, Xr = "here" === br.section ? br.player.id : null, {
        playerSocialPreview: Mr,
        isFriend: hr
      } = null === Xr ? {
        playerSocialPreview: (0, lr.h)(Cr, null),
        isFriend: !1
      } : (0, cr.e)(Xr, Cr), mr = function() {
        Nr.send(...arguments)
      }, Gr = (rr, Lr) => {
        Pr.hold("role", rr, Nr.send({
          type: "setRole",
          name: Cr,
          role: rr
        }, Yr, Lr))
      };
      let Qr = null;
      if ("ban" === (null === vr || void 0 === vr ? void 0 : vr.kind)) Qr = er("lobbyManageEntry:banConfirm", {
        playerName: Cr
      });
      else if ("role" === (null === vr || void 0 === vr ? void 0 : vr.kind)) {
        var Vr;
        Qr = `${er("lobbyManage:roleConfirm",{playerName:Cr,role:Or(vr.role)})} ${null!==(Vr=Ar(vr.role))&&void 0!==Vr?Vr:""}`
      } else if (Dr) Qr = (0, ir.jsx)(nr, {
        status: Dr
      });
      else if (Sr) Qr = er("lobbyManage:you");
      else if ("here" === br.section) "none" === br.player.role && or - br.player.at < 6e5 && (Qr = Er(er, Zr.code, "lobbyManage:joinedAgo", br.player.at, or));
      else if ("away" === br.section) {
        if (br.player.at > 0) {
          const rr = "kicked" === br.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          Qr = Er(er, Zr.code, rr, br.player.at, or)
        }
      } else "banned" === br.section ? null !== br.bannedAt && (Qr = Er(er, Zr.code, "lobbyManage:bannedAgo", br.bannedAt, or)) : "banned" === kr && (Qr = er("lobbyManageEntry:unbanned"));
      return (0, ir.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Cr,
        children: (0, ir.jsxs)(gr.g, {
          playerSocialPreview: Mr,
          isFriend: hr,
          status: Qr,
          opensProfileCard: !Sr && (0, cr.i)(!0, Cr, yr),
          zIndex: ar,
          children: [null !== vr && (0, ir.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === vr.kind && (0, ir.jsxs)(xr.F, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                wr(null), mr({
                  type: "ban",
                  name: Cr
                }, Yr)
              },
              children: [(0, ir.jsx)(Br.d, {
                name: "gavel"
              }), (0, ir.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: er("lobbyManageEntry:ban")
              })]
            }), "role" === vr.kind && (0, ir.jsx)(xr.d, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: vr.role
              },
              onClick: () => {
                wr(null), Gr(vr.role)
              },
              children: er("lobbyManage:makeRole", {
                role: Or(vr.role)
              })
            }), (0, ir.jsx)(xr.e, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                wr(null)
              },
              children: er("general:cancel")
            })]
          }), null === vr && (0, ir.jsxs)(ir.Fragment, {
            children: [(0, ir.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Fr.gamemode && null !== dr && (0, ir.jsx)(fr.b, {
                options: (null !== (tr = ur.gamemodes) && void 0 !== tr ? tr : []).map((rr => ({
                  value: rr.value,
                  label: Hr(er, rr.label, yr)
                }))),
                value: null !== (Kr = Pr.get("gamemode")) && void 0 !== Kr ? Kr : dr.gamemode,
                disabled: Tr,
                revealOnOpen: !0,
                onChange: rr => {
                  (0, sr.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: rr.value
                  }), Pr.hold("gamemode", rr.value, Nr.send({
                    type: "setGamemode",
                    name: Cr,
                    gamemode: rr.value
                  }, Yr))
                }
              }), Fr.roles.length > 0 && null !== dr && (0, ir.jsx)(fr.b, {
                options: [...ur.roles].reverse().filter((rr => Fr.roles.includes(rr.role))).map((rr => ({
                  value: rr.role,
                  label: rr.label
                }))),
                value: "none" === Ir ? void 0 : Ir,
                placeholder: er("lobbyManageEntry:giveRole"),
                disabled: Tr,
                revealOnOpen: !0,
                onChange: rr => {
                  var Lr;
                  (Lr = rr.value) !== (null === dr || void 0 === dr ? void 0 : dr.role) && (Jr.includes(Lr) ? wr({
                    kind: "role",
                    role: Lr
                  }) : ((0, sr.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Lr
                  }), Gr(Lr, Ar(Lr))))
                }
              }), null !== Fr.fixedRole && (0, ir.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Or(Fr.fixedRole)
              })]
            }), (0, ir.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Fr.kick && (0, ir.jsxs)(xr.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${er("lobbyManageEntry:kick")} ${Cr}`,
                disabled: Tr,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  mr({
                    type: "kick",
                    name: Cr
                  }, Yr)
                },
                children: [(0, ir.jsx)(Br.d, {
                  name: "person-falling-burst"
                }), (0, ir.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: er("lobbyManageEntry:kick")
                })]
              }), Fr.ban && (0, ir.jsxs)(xr.G, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${er("lobbyManageEntry:ban")} ${Cr}`,
                disabled: Tr,
                padDestructive: !0,
                onClick: () => {
                  wr({
                    kind: "ban"
                  })
                },
                children: [(0, ir.jsx)(Br.d, {
                  name: "gavel"
                }), (0, ir.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: er("lobbyManageEntry:ban")
                })]
              }), Fr.unban && (0, ir.jsxs)(xr.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${er("lobbyManageEntry:unban")} ${Cr}`,
                disabled: Tr,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  mr({
                    type: "unban",
                    name: Cr
                  }, Yr)
                },
                children: [(0, ir.jsx)(Br.d, {
                  name: "user-unlock"
                }), (0, ir.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: er("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function or(rr) {
      var Lr, tr, sr, Kr;
      let {
        manage: Cr,
        focusRequest: br,
        onFocused: kr
      } = rr;
      const {
        t: Sr
      } = (0, qr.z)(), Rr = (0, wr.i)("players"), Nr = (0, wr.i)("hiddenPlayerNames"), yr = (0, pr.useRef)(null), {
        state: ar
      } = Cr, Zr = null === Rr.localId ? null : null !== (Lr = null === (tr = Rr.byId[Rr.localId]) || void 0 === tr ? void 0 : tr.name) && void 0 !== Lr ? Lr : null, [vr] = (0, pr.useState)((() => (0, jr.u)(ar, Zr))), gr = (0, jr.q)(vr, ar, Zr), [cr, lr] = (0, pr.useState)(!1), fr = (0, jr.g)(ar, Zr), ur = Cr.statusOf("kickAll");
      (0, pr.useEffect)((() => {
        var rr, Lr;
        if (null === br) return;
        const tr = null === (rr = yr.current) || void 0 === rr ? void 0 : rr.querySelector(`[data-lobby-manage-row="${CSS.escape(br.name)}"]`);
        null === tr || void 0 === tr || tr.scrollIntoView({
          block: "center"
        }), null === tr || void 0 === tr || null === (Lr = tr.querySelector(".ProfilePreview")) || void 0 === Lr || Lr.focus({
          preventScroll: !0
        }), kr(br.seq)
      }), [null === br || void 0 === br ? void 0 : br.seq]);
      const Hr = rr => (Lr, tr) => (0, ir.jsx)(Pr, {
        name: Lr,
        place: (0, jr.e)(ar, Lr),
        openedIn: rr,
        isYou: Lr === Zr,
        manage: Cr,
        hiddenNames: Nr,
        zIndex: tr
      }, Lr);
      return (0, ir.jsxs)("div", {
        ref: yr,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [gr.here.length > 0 && (0, ir.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ir.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, ir.jsx)(er.e, {
              label: Sr("lobbyManage:here"),
              meta: ar.here.length
            }), fr >= jr.t && !cr && (0, ir.jsxs)(xr.G, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Cr.isPending("kickAll"),
              onClick: () => {
                lr(!0)
              },
              children: [(0, ir.jsx)(Br.d, {
                name: "person-falling-burst"
              }), " ", Sr("lobbyManage:kickAll")]
            })]
          }), cr && fr >= jr.t && (0, ir.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, ir.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Sr("lobbyManage:kickAllConfirm", {
                count: fr
              })
            }), (0, ir.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, ir.jsx)(xr.F, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  lr(!1), Cr.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Sr("lobbyManage:kickAll")
              }), (0, ir.jsx)(xr.e, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  lr(!1)
                },
                children: Sr("general:cancel")
              })]
            })]
          }), ur && (0, ir.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, ir.jsx)(nr, {
              status: ur
            })
          }), (0, ir.jsx)(Dr, {
            names: gr.here,
            cap: gr.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: Hr("here")
          })]
        }), gr.away.length > 0 && (0, ir.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ir.jsx)(er.e, {
            label: Sr("lobbyManage:notHere"),
            meta: gr.away.length
          }), (0, ir.jsx)(Dr, {
            names: gr.away,
            cap: 5,
            filterFrom: null,
            moreLabel: Sr("lobbyManage:allCount", {
              count: gr.away.length
            }),
            reveal: null !== (sr = null === br || void 0 === br ? void 0 : br.name) && void 0 !== sr ? sr : null,
            renderRow: Hr("away")
          })]
        }), gr.banned.length > 0 && (0, ir.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ir.jsx)(er.e, {
            label: Sr("lobbyManage:banned"),
            meta: gr.banned.length
          }), (0, ir.jsx)(Dr, {
            names: gr.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: Sr("lobbyManage:allCount", {
              count: gr.banned.length
            }),
            reveal: null !== (Kr = null === br || void 0 === br ? void 0 : br.name) && void 0 !== Kr ? Kr : null,
            renderRow: Hr("banned")
          })]
        })]
      })
    }
    var Or = tr(5780),
      Ar = tr(1873),
      dr = tr(38919),
      Ir = tr(38933),
      Xr = tr(38926),
      Mr = tr(38921),
      hr = tr(38952),
      mr = tr(38942),
      Gr = tr(38949);

    function Qr(rr) {
      const Lr = new Set;
      for (const tr of rr) Lr.add(tr.toLowerCase());
      return Lr
    }

    function Vr(rr) {
      var Lr, tr;
      let {
        state: sr,
        lobbyName: Kr,
        listed: Cr,
        isListed: br,
        sH: kr,
        ZY: Sr,
        statusOf: Rr
      } = rr;
      const {
        t: Nr,
        selectedLanguage: yr
      } = (0, qr.z)(), Br = (0, Ar.g)(), ar = (0, wr.i)("players"), Zr = null === ar.localId ? null : null !== (Lr = null === (tr = ar.byId[ar.localId]) || void 0 === tr ? void 0 : tr.name) && void 0 !== Lr ? Lr : null, vr = (0, pr.useMemo)((() => (0, Mr.f)(Br.friends, Kr, sr.here.map((rr => rr.name)))), [Br.friends, Kr, sr.here]), xr = new Map(vr.map((rr => [rr.friend.name.toLowerCase(), rr]))), jr = function(rr) {
        let {
          refused: Lr,
          listed: tr,
          here: pr,
          friends: sr,
          excluded: Kr
        } = rr;
        const Cr = Qr(Kr),
          br = rr => rr.filter((rr => {
            const Lr = rr.toLowerCase();
            return !Cr.has(Lr) && (Cr.add(Lr), !0)
          }));
        return {
          added: [],
          refused: br(Lr),
          listed: br(tr),
          suggested: br([...pr, ...sr])
        }
      }({
        refused: sr.refused.map((rr => rr.name)),
        listed: Cr,
        here: sr.here.map((rr => rr.name)),
        friends: vr.flatMap((rr => "here" === rr.place ? [] : [rr.friend.name])),
        excluded: [...null === Zr ? [] : [Zr], ...[...sr.here, ...sr.away].flatMap((rr => "none" === rr.role || (0, Mr.g)(Cr, rr.name) ? [] : [rr.name]))]
      }), [gr] = (0, pr.useState)(jr), [fr, ur] = (0, pr.useState)([]), Hr = function(rr, Lr, tr) {
        const pr = Qr(tr),
          sr = Qr([...tr, ...rr.refused, ...rr.listed, ...rr.suggested]),
          Kr = tr => [...rr[tr].filter((rr => !pr.has(rr.toLowerCase()))), ...Lr[tr].filter((rr => {
            const Lr = rr.toLowerCase();
            return !sr.has(Lr) && (sr.add(Lr), !0)
          }))];
        return {
          added: [...tr],
          refused: Kr("refused"),
          listed: Kr("listed"),
          suggested: Kr("suggested")
        }
      }(gr, jr, fr), Yr = (rr, Lr) => {
        var tr, pr;
        const Kr = rr.toLowerCase(),
          Cr = xr.get(Kr),
          Sr = sr.here.find((rr => rr.name.toLowerCase() === Kr)),
          qr = sr.refused.find((rr => rr.name.toLowerCase() === Kr)),
          Br = null !== (tr = null === Rr || void 0 === Rr ? void 0 : Rr(rr)) && void 0 !== tr ? tr : null;
        let ar = null;
        Br ? ar = (0, ir.jsx)(nr, {
          status: Br
        }) : qr ? ar = Er(Nr, yr.code, "lobbyManage:triedToJoinAgo", qr.at, Date.now()) : Cr && Sr ? ar = Nr("lobbyManage:friendHere") : Cr ? ar = "online" === Cr.place ? Nr("lobbyManage:friendOnline") : Nr("lobbyManage:friend") : Sr && (ar = Nr("lobbyManage:hereStatus"));
        let er = null !== (pr = null === Cr || void 0 === Cr ? void 0 : Cr.friend) && void 0 !== pr ? pr : (0, lr.h)(rr, null);
        return !Cr && null !== Sr && void 0 !== Sr && Sr.id && (er = (0, cr.e)(Sr.id, Sr.name).playerSocialPreview), (0, ir.jsx)(mr.b, {
          playerSocialPreview: er,
          isFriend: void 0 !== Cr,
          hideFriendBadge: !0,
          status: ar,
          zIndex: Lr,
          ON: {
            on: br(rr),
            onChange: Lr => {
              kr(rr, Lr)
            }
          }
        }, Kr)
      }, Fr = [...Hr.added, ...Hr.refused];
      return (0, ir.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, ir.jsx)(er.e, {
          label: Nr("worldSocial:whitelist"),
          meta: Cr.length
        }), (0, ir.jsx)(Gr.b, {
          label: Nr("lobbyManage:add"),
          icon: "user-check",
          placeholder: Nr("socialBar:enterPlayerName"),
          onSubmit: async rr => {
            const Lr = await Sr(rr);
            return Lr.ok && ur((Lr => [rr, ...Lr])), Lr
          }
        }), Fr.length > 0 && (0, ir.jsx)("div", {
          className: "PlayerRows",
          children: Fr.map(((rr, Lr) => Yr(rr, Fr.length - Lr)))
        }), (0, ir.jsx)(Dr, {
          names: Hr.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Nr("lobbyManage:allOnWhitelist", {
            count: Hr.listed.length
          }),
          renderRow: Yr
        }), (0, ir.jsx)(Dr, {
          names: Hr.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Nr("lobbyManage:allCount", {
            count: Hr.suggested.length
          }),
          renderRow: Yr
        })]
      })
    }

    function zr(rr) {
      let {
        manage: Lr,
        listing: tr
      } = rr;
      const {
        t: pr
      } = (0, qr.z)(), Kr = (rr, tr) => ((0, sr.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: rr
      }), Lr.send({
        type: "setListing",
        field: rr,
        value: tr
      }, `listing:${rr}`)), Cr = rr => {
        const tr = Lr.statusOf(`listing:${rr}`);
        return tr && !tr.ok && (0, ir.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, ir.jsx)(nr, {
            status: tr
          })
        })
      };
      return (0, ir.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, ir.jsx)(er.e, {
          label: pr("lobbyManage:inWorldsList")
        }), (0, ir.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ir.jsx)("div", {
            className: "SliderText",
            children: pr("lobbyManage:description")
          }), (0, ir.jsx)(Tr, {
            value: tr.description,
            ariaLabel: pr("lobbyManage:description"),
            wide: !0,
            onSave: rr => Kr("description", rr)
          })]
        }), Cr("description"), (0, ir.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ir.jsx)("div", {
            className: "SliderText",
            children: pr("lobbyManage:emojis")
          }), (0, ir.jsx)(Tr, {
            value: tr.emojis,
            ariaLabel: pr("lobbyManage:emojis"),
            onSave: rr => Kr("emojis", rr)
          })]
        }), Cr("emojis"), (0, ir.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, ir.jsx)("div", {
            className: "SliderText",
            children: pr("lobbyManage:colour")
          }), (0, ir.jsx)(Ur, {
            value: tr.colour,
            ariaLabel: pr("lobbyManage:colour"),
            onSave: rr => {
              Kr("colour", rr)
            }
          })]
        }), Cr("colour")]
      })
    }

    function Ur(rr) {
      let {
        value: Lr,
        ariaLabel: tr,
        onSave: sr
      } = rr;
      const Kr = (0, pr.useRef)(null),
        Cr = (0, pr.useRef)({
          value: Lr,
          onSave: sr
        });
      Cr.current = {
        value: Lr,
        onSave: sr
      };
      const br = (0, pr.useRef)(null),
        kr = (0, pr.useRef)(!1),
        Sr = rr => {
          kr.current && rr.value !== Cr.current.value && rr.value !== br.current && (br.current = rr.value, Cr.current.onSave(rr.value))
        };
      return (0, pr.useEffect)((() => {
        Kr.current && document.activeElement !== Kr.current && (Kr.current.value = Lr)
      }), [Lr]), (0, pr.useEffect)((() => {
        const rr = Kr.current,
          Lr = () => {
            Sr(rr)
          };
        return rr.addEventListener("change", Lr), () => {
          rr.removeEventListener("change", Lr), Sr(rr)
        }
      }), []), (0, ir.jsx)("input", {
        ref: Kr,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Lr,
        "aria-label": tr,
        onInput: () => {
          kr.current = !0
        },
        onBlur: rr => {
          Sr(rr.currentTarget)
        }
      })
    }

    function rL(rr) {
      let {
        manage: Lr
      } = rr;
      const {
        lobbyName: tr,
        shownLobbyName: pr
      } = (0, wr.i)("connectedGame");
      return Lr.state.you.canSetVisibility && null !== tr ? (0, ir.jsx)(tL, {
        manage: Lr,
        lobbyName: tr,
        worldCode: null !== pr && void 0 !== pr ? pr : tr
      }, tr) : (0, ir.jsx)(pL, {
        manage: Lr,
        lobbyName: null !== tr && void 0 !== tr ? tr : ""
      })
    }

    function LL(rr) {
      return rr.map((rr => rr.toLowerCase())).sort().join(",")
    }

    function tL(rr) {
      var Lr;
      let {
        manage: tr,
        lobbyName: Kr,
        worldCode: Cr
      } = rr;
      const {
        t: br
      } = (0, qr.z)(), {
        settings: kr,
        loading: Sr,
        change: Rr,
        retry: Nr,
        refresh: yr
      } = (0, dr.g)(Kr), Br = (0, Ar.g)(), {
        state: Zr
      } = tr, vr = (0, pr.useRef)(kr);
      vr.current = kr;
      const wr = LL(null !== (Lr = Zr.whitelist) && void 0 !== Lr ? Lr : []),
        jr = null !== Zr.whitelist;
      (0, pr.useEffect)((() => {
        const rr = vr.current;
        null !== rr && (rr.visibility !== Zr.visibility || jr && LL(rr.whitelist) !== wr) && yr()
      }), [Zr.visibility, wr, jr, yr]);
      const gr = async (rr, Lr) => {
        let tr = null;
        return await Rr(rr, Lr, {
          quiet: !0,
          onAnswer: rr => {
            tr = rr
          }
        }), tr
      }, cr = (rr, Lr) => {
        null !== Lr && "error" in Lr && tr.showStatus(rr, {
          ok: !1,
          text: [br(Lr.error)]
        })
      }, lr = async rr => {
        if (null === kr || rr === kr.visibility) return;
        (0, sr.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: rr
        });
        const Lr = "whitelist" === rr ? (0, Mr.e)((0, Mr.f)(Br.friends, Kr, Zr.here.map((rr => rr.name))), (0, hr.b)(Kr), kr.whitelist) : [],
          tr = await gr({
            setVisibility: rr
          }, (Lr => ({
            ...Lr,
            visibility: rr
          })));
        cr("mode", tr), null === tr || "error" in tr || await (async rr => {
          for (const Lr of (0, Mr.i)(rr, Or.H))
            if (!await Rr({
                whitelistAdd: Lr
              }, (rr => (0, Mr.l)(rr, Lr, !0)))) return !1;
          return !0
        })(Lr)
      }, fr = (0, pr.useMemo)((() => {
        var rr;
        if (null === kr) return [];
        const Lr = null !== (rr = Zr.whitelist) && void 0 !== rr ? rr : [];
        return [...Lr.filter((rr => (0, Mr.g)(kr.whitelist, rr))), ...kr.whitelist.filter((rr => !(0, Mr.g)(Lr, rr)))]
      }), [kr, Zr.whitelist]), ur = tr.statusOf("mode");
      return (0, ir.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ir.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ir.jsx)(er.e, {
            label: br("worldSocial:whoCanJoin")
          }), null === kr && Sr && (0, ir.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ir.jsx)(ar.e, {})
          }), null === kr && !Sr && (0, ir.jsx)(xr.e, {
            className: "SmallTextLight",
            onClick: Nr,
            children: br("worldSocial:loadFailed")
          }), null !== kr && (0, ir.jsx)(Ir.c, {
            visibility: kr.visibility,
            onPick: rr => {
              lr(rr)
            }
          }), ur && (0, ir.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, ir.jsx)(nr, {
              status: ur
            })
          }), null !== kr && "private" !== kr.visibility && (0, ir.jsx)(Xr.b, {
            worldCode: Cr,
            message: null
          })]
        }), "whitelist" === (null === kr || void 0 === kr ? void 0 : kr.visibility) && (0, ir.jsx)(Vr, {
          state: Zr,
          lobbyName: Kr,
          listed: fr,
          isListed: rr => (0, Mr.g)(kr.whitelist, rr),
          sH: (rr, Lr) => {
            (0, sr.reportAnalyticsClick)(Lr ? {
              id: "lobby_manage.whitelist_add",
              value: "ON"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), gr(Lr ? {
              whitelistAdd: [rr]
            } : {
              whitelistRemove: rr
            }, (tr => (0, Mr.l)(tr, [rr], Lr))).then((Lr => {
              cr(`whitelist:${rr.toLowerCase()}`, Lr)
            }))
          },
          ZY: async rr => {
            (0, sr.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Lr = await gr({
              whitelistAdd: [rr]
            }, (Lr => (0, Mr.l)(Lr, [rr], !0)));
            return null === Lr ? {
              ok: !1,
              error: br("worldSocial:changeFailed")
            } : "error" in Lr ? {
              ok: !1,
              error: br(Lr.error)
            } : (0, Mr.g)(Lr.notFound, rr) ? {
              ok: !1,
              error: br("lobbyManage:noPlayerCalled", {
                playerName: rr
              })
            } : {
              ok: !0
            }
          },
          statusOf: rr => tr.statusOf(`whitelist:${rr.toLowerCase()}`)
        }), "public" === (null === kr || void 0 === kr ? void 0 : kr.visibility) && null !== Zr.listing && (0, ir.jsx)(zr, {
          manage: tr,
          listing: Zr.listing
        })]
      })
    }

    function pL(rr) {
      var Lr;
      let {
        manage: tr,
        lobbyName: pr
      } = rr;
      const {
        t: Kr
      } = (0, qr.z)(), {
        state: Cr
      } = tr, br = Rr(), kr = null !== (Lr = Cr.whitelist) && void 0 !== Lr ? Lr : [];
      return (0, ir.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, ir.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, ir.jsx)(er.e, {
            label: Kr("worldSocial:whoCanJoin")
          }), (0, ir.jsx)("div", {
            className: "LobbyManageModeText",
            children: Kr(`worldSocial:${Cr.visibility}`)
          })]
        }), "whitelist" === Cr.visibility && Cr.you.canEditWhitelist && (0, ir.jsx)(Vr, {
          state: Cr,
          lobbyName: pr,
          listed: kr,
          isListed: rr => {
            var Lr;
            return null !== (Lr = br.get(rr.toLowerCase())) && void 0 !== Lr ? Lr : (0, Mr.g)(kr, rr)
          },
          sH: (rr, Lr) => {
            (0, sr.reportAnalyticsClick)(Lr ? {
              id: "lobby_manage.whitelist_add",
              value: "ON"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const pr = rr.toLowerCase();
            br.hold(pr, Lr, tr.send(Lr ? {
              type: "whitelistAdd",
              names: [rr]
            } : {
              type: "whitelistRemove",
              name: rr
            }, `whitelist:${pr}`))
          },
          ZY: async rr => {
            (0, sr.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Lr = await tr.send({
              type: "whitelistAdd",
              names: [rr]
            }, "whitelist-field");
            return Lr.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, ir.jsx)(Yr.c, {
                text: Lr.message
              })
            }
          },
          statusOf: rr => tr.statusOf(`whitelist:${rr.toLowerCase()}`)
        }), "public" === Cr.visibility && null !== Cr.listing && (0, ir.jsx)(zr, {
          manage: tr,
          listing: Cr.listing
        })]
      })
    }
    var sL = tr(6259),
      KL = tr(1595);
    const CL = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const bL = (0, pr.memo)((function(rr) {
      var Lr;
      let {
        rule: tr,
        value: pr,
        status: sr,
        pending: Kr,
        hiddenNames: Cr,
        zD: br,
        onAction: kr
      } = rr;
      const {
        t: Sr
      } = (0, qr.z)(), Rr = rr => br(tr, rr), Nr = (rr, Lr) => {
        kr(tr, rr, Lr)
      }, yr = Hr(Sr, tr.label, Cr), Br = tr.info ? Hr(Sr, tr.info, Cr) : void 0, ar = tr.placeholder ? Hr(Sr, tr.placeholder, Cr) : void 0, er = (null !== (Lr = tr.options) && void 0 !== Lr ? Lr : []).map((rr => ({
        value: rr.value,
        label: Hr(Sr, rr.label, Cr)
      }))), Zr = Math.max(0, ...er.map((rr => function(rr) {
        let Lr = 0;
        for (const tr of rr) Lr += CL.test(tr) ? 2 : 1;
        return Lr
      }(rr.label)))), vr = sr && (0, ir.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, ir.jsx)(nr, {
          status: sr
        })
      }), wr = (0, ir.jsxs)("div", {
        className: "SliderText",
        children: [yr, void 0 !== Br && (0, ir.jsx)(KL.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Br
        })]
      });
      return "toggle" === tr.kind ? (0, ir.jsxs)(ir.Fragment, {
        children: [(0, ir.jsx)(sL.c, {
          label: yr,
          checked: !0 === pr,
          circleInfoText: Br,
          disabled: Kr,
          onClick: Rr
        }), vr]
      }) : "choice" === tr.kind && er.length <= 3 ? (0, ir.jsxs)(ir.Fragment, {
        children: [(0, ir.jsx)(sL.e, {
          label: yr,
          options: er,
          value: String(pr),
          circleInfoText: Br,
          onChange: Rr
        }), vr]
      }) : (0, ir.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [wr, "choice" === tr.kind && (0, ir.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": Zr
          },
          children: (0, ir.jsx)(fr.b, {
            options: er,
            value: String(pr),
            disabled: Kr,
            revealOnOpen: !0,
            onChange: rr => {
              Rr(rr.value)
            }
          })
        }), ("number" === tr.kind || "text" === tr.kind) && (0, ir.jsx)(Tr, {
          value: null === pr ? "" : String(pr),
          placeholder: ar,
          ariaLabel: yr,
          onSave: rr => {
            const Lr = rr.trim(),
              pr = Number(Lr);
            return Rr("number" === tr.kind && "" !== Lr && Number.isFinite(pr) ? pr : Lr)
          }
        }), "action" === tr.kind && (0, ir.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [er.length > 3 && (0, ir.jsx)(fr.b, {
            options: er,
            value: {
              value: "",
              label: null !== ar && void 0 !== ar ? ar : yr
            },
            disabled: Kr,
            revealOnOpen: !0,
            onChange: rr => {
              Nr(rr.value)
            }
          }), er.length > 0 && er.length <= 3 && er.map((rr => (0, ir.jsx)(xr.e, {
            className: "SmallTextLight",
            disabled: Kr,
            onClick: () => {
              Nr(rr.value)
            },
            children: rr.label
          }, rr.value))), 0 === er.length && (0, ir.jsx)(xr.e, {
            className: "SmallTextLight",
            disabled: Kr,
            onClick: () => {
              Nr()
            },
            children: null !== ar && void 0 !== ar ? ar : yr
          })]
        }), "names" === tr.kind && (0, ir.jsx)(kL, {
          names: Array.isArray(pr) ? pr : [],
          pending: Kr,
          onAction: Nr
        }), vr]
      })
    }));

    function kL(rr) {
      let {
        names: Lr,
        pending: tr,
        onAction: sr
      } = rr;
      const {
        t: Kr
      } = (0, qr.z)(), Cr = (0, pr.useRef)(null), [br, kr] = (0, pr.useState)(""), Sr = () => {
        const rr = br.trim();
        "" !== rr && (sr(rr, "add"), Cr.current && (Cr.current.value = ""), kr(""))
      };
      return (0, ir.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Lr.map((rr => (0, ir.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, ir.jsx)("span", {
            className: "LobbyManageNameText",
            children: rr
          }), (0, ir.jsx)(xr.e, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Kr("lobbyManage:removeName", {
              name: rr
            }),
            disabled: tr,
            onClick: () => {
              sr(rr, "remove")
            },
            children: (0, ir.jsx)(Br.d, {
              name: "xmark"
            })
          })]
        }, rr))), (0, ir.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, ir.jsx)(Fr.b, {
            domRef: Cr,
            placeholderText: Kr("lobbyManage:namePlaceholder"),
            ariaLabel: Kr("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: rr => {
              kr(rr)
            },
            onEnter: Sr
          }), (0, ir.jsx)(xr.e, {
            className: "SmallTextLight",
            disabled: tr || "" === br.trim(),
            onClick: Sr,
            children: Kr("lobbyManage:addHere")
          })]
        })]
      })
    }
    const SL = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function RL(rr, Lr) {
      return SL.map((tr => {
        let {
          group: pr,
          title: sr
        } = tr;
        const Kr = rr.filter((rr => rr.group === pr && void 0 === rr.parent)).map((tr => {
          const pr = !0 === Lr(tr) ? rr.filter((rr => rr.parent === tr.key)) : [];
          return {
            rule: tr,
            children: pr
          }
        }));
        return {
          group: pr,
          title: sr,
          items: Kr
        }
      }))
    }

    function NL(rr) {
      return rr.flatMap((rr => {
        let {
          items: Lr
        } = rr;
        return Lr.flatMap((rr => {
          let {
            rule: Lr,
            children: tr
          } = rr;
          return [Lr, ...tr]
        }))
      }))
    }

    function yL(rr) {
      let {
        manage: Lr,
        rowsShown: tr
      } = rr;
      const {
        t: Kr
      } = (0, qr.z)(), Cr = (0, wr.i)("hiddenPlayerNames"), {
        rules: br
      } = Lr.state, kr = Rr(), Sr = rr => {
        const Lr = kr.get(rr.key);
        return void 0 === Lr ? rr.value : Lr
      }, Nr = RL(br, Sr), [yr] = (0, pr.useState)((() => NL(Nr).map((rr => rr.key)))), Br = tr === 1 / 0 ? null : new Set(yr.slice(0, tr)), ar = rr => null === Br || Br.has(rr.key), {
        hold: Zr
      } = kr, vr = (0, pr.useCallback)(((rr, tr) => {
        (0, sr.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: rr.key
        });
        const pr = Lr.send({
          type: "setRule",
          key: rr.key,
          value: tr
        }, `rule:${rr.key}`);
        return Zr(rr.key, tr, pr), pr
      }), [Lr, Zr]), xr = (0, pr.useCallback)(((rr, tr, pr) => {
        (0, sr.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: rr.key
        }), Lr.send({
          type: "ruleAction",
          key: rr.key,
          ...void 0 === tr ? {} : {
            arg: tr
          },
          ...void 0 === pr ? {} : {
            op: pr
          }
        }, `rule:${rr.key}`, void 0 === pr ? Kr("lobbyManage:setJustNow") : void 0)
      }), [Lr, Kr]), jr = rr => {
        const tr = `rule:${rr.key}`;
        return (0, ir.jsx)(bL, {
          rule: rr,
          value: Sr(rr),
          status: Lr.statusOf(tr),
          pending: Lr.isPending(tr),
          hiddenNames: Cr,
          zD: vr,
          onAction: xr
        }, rr.key)
      };
      return (0, ir.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Nr.map((rr => {
          let {
            group: Lr,
            title: tr,
            items: sr
          } = rr;
          const Cr = sr.filter((rr => {
            let {
              rule: Lr
            } = rr;
            return ar(Lr)
          }));
          return 0 === Cr.length ? null : (0, ir.jsxs)(pr.Fragment, {
            children: [(0, ir.jsx)(er.e, {
              label: Kr(tr)
            }), Cr.map((rr => {
              let {
                rule: Lr,
                children: tr
              } = rr;
              return 0 === tr.length ? jr(Lr) : (0, ir.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [jr(Lr), tr.filter(ar).map(jr)]
              }, Lr.key)
            }))]
          }, Lr)
        }))
      })
    }
    const qL = {
        players: {
          icon: "user-group",
          title: "lobbyManage:players"
        },
        joining: {
          icon: "door-open",
          title: "lobbyManage:joining"
        },
        rules: {
          icon: "list",
          title: "lobbyManage:rules"
        },
        leaderboard: {
          icon: "trophy",
          title: "lobbyManage:leaderboard"
        }
      },
      BL = 5,
      aL = (0, pr.memo)((function(rr) {
        let {
          page: Lr,
          manage: tr,
          leaderboard: sr,
          focusRequest: Kr,
          onFocused: Cr,
          ruleRowsShown: br
        } = rr;
        return "leaderboard" === Lr ? (0, ir.jsx)(pr.Suspense, {
          fallback: (0, ir.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ir.jsx)(ar.e, {})
          }),
          children: sr
        }) : "joining" === Lr ? (0, ir.jsx)(rL, {
          manage: tr
        }) : "rules" === Lr ? (0, ir.jsx)(yL, {
          manage: tr,
          rowsShown: br
        }) : (0, ir.jsx)(or, {
          manage: tr,
          focusRequest: Kr,
          onFocused: Cr
        })
      }));

    function eL(rr) {
      let {
        page: Lr
      } = rr;
      const {
        t: tr
      } = (0, qr.z)(), pr = qL[Lr];
      return (0, ir.jsxs)(ir.Fragment, {
        children: [(0, ir.jsx)(Br.d, {
          name: pr.icon
        }), " ", (0, ir.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: tr(pr.title)
        })]
      })
    }

    function ZL(rr) {
      var Lr;
      const {
        t: tr
      } = (0, qr.z)(), {
        pages: Kr,
        landing: Cr
      } = rr, kr = (0, pr.useRef)(null), Sr = (0, pr.useRef)(null), Rr = (0, pr.useRef)(null), Nr = (0, pr.useRef)(new Map), [Br, ar] = (0, pr.useState)(null), wr = (0, pr.useRef)(Br), xr = (0, pr.useRef)(0), [jr, gr] = (0, pr.useState)(Kr[0]), cr = null !== Br && void 0 !== Br ? Br : Kr.includes(jr) ? jr : Kr[0], [lr] = (0, pr.useState)(null !== (Lr = null === Cr || void 0 === Cr ? void 0 : Cr.page) && void 0 !== Lr ? Lr : null), fr = null !== lr && Kr.includes(lr) ? [lr, ...Kr.filter((rr => rr !== lr))] : Kr, [ur] = (0, pr.useState)((() => {
        const Lr = NL(RL(rr.manage.state.rules, (rr => rr.value)));
        return Math.max(1, Math.ceil(Lr.length / BL))
      })), Hr = fr.flatMap((rr => "rules" === rr ? Array(ur).fill(rr) : [rr])), Er = function(rr, Lr) {
        const [tr, sr] = (0, pr.useState)(rr), Kr = tr >= Lr;
        return Kr && tr !== 1 / 0 && sr(1 / 0), (0, pr.useLayoutEffect)((() => {
          if (Kr) return;
          let rr = !0;
          return (0, vr.e)().then((() => {
            rr && sr((rr => rr + 1))
          })), () => {
            rr = !1
          }
        }), [tr, Kr]), Kr ? 1 / 0 : tr
      }(1, Hr.length), Yr = Hr.slice(0, Er), Fr = new Set(Yr), nr = Er < Hr.length, Dr = nr ? Yr.filter((rr => "rules" === rr)).length * BL : 1 / 0, Tr = (0, pr.useRef)(rr.focusRequest);
      Tr.current = rr.focusRequest;
      const Jr = rr => {
          wr.current = rr, ar(rr)
        },
        Wr = () => {
          var rr, Lr;
          kr.current.style.scrollPaddingTop = `${null!==(rr=null===(Lr=Rr.current)||void 0===Lr?void 0:Lr.offsetHeight)&&void 0!==rr?rr:0}px`
        },
        Pr = rr => {
          const Lr = kr.current,
            tr = Nr.current.get(rr);
          if (void 0 === tr) return;
          const pr = document.activeElement,
            sr = Tr.current,
            Kr = null === sr ? null : tr.querySelector(`[data-lobby-manage-row="${CSS.escape(sr.name)}"]`);
          Wr(), pr instanceof HTMLElement && null !== Kr && void 0 !== Kr && Kr.contains(pr) ? pr.scrollIntoView({
            block: "center"
          }) : null === tr.previousElementSibling ? Lr.scrollTop = 0 : tr.scrollIntoView({
            block: "start"
          }), xr.current = Lr.scrollTop
        },
        or = rr => {
          (0, sr.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: rr
          }), Jr(rr), Pr(rr)
        },
        Or = () => {
          var rr, Lr;
          const tr = kr.current,
            pr = tr.getBoundingClientRect().top + (null !== (rr = null === (Lr = Rr.current) || void 0 === Lr ? void 0 : Lr.offsetHeight) && void 0 !== rr ? rr : 0),
            sr = Kr.map((rr => {
              var Lr, tr;
              return (null !== (Lr = null === (tr = Nr.current.get(rr)) || void 0 === tr ? void 0 : tr.getBoundingClientRect().top) && void 0 !== Lr ? Lr : 1 / 0) - pr
            })),
            Cr = !nr && tr.scrollTop + tr.clientHeight >= tr.scrollHeight - 1;
          gr(Kr[(0, br.i)(sr, Cr)])
        },
        Ar = () => {
          null !== wr.current && (Jr(null), Or())
        };
      (0, pr.useLayoutEffect)((() => {
        null !== Cr && Kr.includes(Cr.page) && or(Cr.page)
      }), [null === Cr || void 0 === Cr ? void 0 : Cr.seq]), (0, pr.useLayoutEffect)((() => {
        null === wr.current || Kr.includes(wr.current) || Ar()
      }));
      const {
        onFocused: dr
      } = rr, Ir = (0, pr.useCallback)((rr => {
        null !== wr.current && Pr(wr.current), dr(rr)
      }), [dr]);
      (0, pr.useLayoutEffect)((() => {
        const rr = wr.current;
        null !== rr && (!nr || Kr.indexOf(Hr[Er - 1]) < Kr.indexOf(rr)) && Pr(rr)
      }), [Er]), (0, pr.useEffect)((() => {
        const rr = new ResizeObserver((() => {
          null !== wr.current ? Pr(wr.current) : Wr()
        }));
        return rr.observe(kr.current), rr.observe(Sr.current), () => {
          rr.disconnect()
        }
      }), []), (0, pr.useLayoutEffect)((() => {
        const rr = Rr.current,
          Lr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".SegmentedToggleOptionSelected");
        Lr && (rr.scrollLeft = Math.min(Lr.offsetLeft, Math.max(rr.scrollLeft, Lr.offsetLeft + Lr.offsetWidth - rr.clientWidth)))
      }), [cr]);
      return (0, ir.jsxs)("div", {
        ref: kr,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === wr.current ? Or() : Math.abs(kr.current.scrollTop - xr.current) > 1 && Ar()
        },
        onClick: rr => {
          var Lr;
          null !== (Lr = Rr.current) && void 0 !== Lr && Lr.contains(rr.target) || Ar()
        },
        onFocus: rr => {
          var Lr;
          const tr = null === wr.current ? null : Nr.current.get(wr.current);
          !tr || tr.contains(rr.target) || null !== (Lr = Rr.current) && void 0 !== Lr && Lr.contains(rr.target) || Ar()
        },
        children: [Kr.length > 1 && (0, ir.jsx)("div", {
          ref: Rr,
          className: "LobbyManageChips",
          children: (0, ir.jsx)(Zr.b, {
            options: Kr.map((rr => ({
              value: rr,
              label: (0, ir.jsx)(eL, {
                page: rr
              }),
              ariaLabel: tr(qL[rr].title)
            }))),
            value: cr,
            padTabs: "2",
            ariaLabel: tr("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: or
          })
        }), (0, ir.jsx)("div", {
          ref: Sr,
          className: yr()("LobbyManageInner", {
            Staging: nr
          }),
          children: Kr.filter((rr => Fr.has(rr))).map((Lr => {
            const tr = Lr === Br;
            return (0, ir.jsxs)("section", {
              ref: rr => {
                rr ? Nr.current.set(Lr, rr) : Nr.current.delete(Lr)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": tr || void 0,
              children: [Kr.length > 1 && (0, ir.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": tr || void 0,
                "data-pad-unavailable": tr || void 0,
                children: (0, ir.jsx)(er.e, {
                  label: (0, ir.jsx)(eL, {
                    page: Lr
                  })
                })
              }), (0, ir.jsx)(aL, {
                page: Lr,
                manage: rr.manage,
                leaderboard: rr.leaderboard,
                focusRequest: rr.focusRequest,
                onFocused: Ir,
                ruleRowsShown: "rules" === Lr ? Dr : 1 / 0
              })]
            }, Lr)
          }))
        })]
      })
    }

    function vL(rr) {
      return void 0 === (null === rr || void 0 === rr ? void 0 : rr.page) ? null : {
        page: rr.page,
        seq: rr.seq
      }
    }

    function wL(rr) {
      let {
        leaderboard: Lr
      } = rr;
      const tr = function() {
          const rr = (0, kr.g)("lobbyManage"),
            [Lr, tr] = (0, pr.useReducer)((rr => rr + 1), 0),
            [sr] = (0, pr.useState)((() => new Sr.d(tr)));
          return (0, pr.useEffect)((() => {
            const rr = sr.nextDeadline();
            if (null === rr) return;
            const Lr = setTimeout((() => {
              sr.expire(Date.now()), tr()
            }), Math.max(0, rr - Date.now()));
            return () => {
              clearTimeout(Lr)
            }
          })), (0, pr.useMemo)((() => null === rr ? null : {
            state: rr,
            send: (rr, Lr, pr) => {
              const Kr = sr.send(rr, Lr, null !== pr && void 0 !== pr ? pr : null);
              return tr(), Kr
            },
            statusOf: rr => sr.statusOf(rr, Date.now()),
            showStatus: (rr, Lr) => {
              sr.show(rr, Lr)
            },
            isPending: rr => sr.isPending(rr)
          }), [rr, Lr, sr])
        }(),
        Rr = (0, br.j)((0, Kr.c)()),
        Nr = (0, Cr.j)(),
        [yr, qr] = (0, pr.useState)((() => vL(Nr))),
        [Br, ar] = (0, pr.useState)(null);
      return (0, pr.useEffect)((() => {
        null === Nr && (0, sr.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, pr.useEffect)((() => {
        null !== Nr && (qr((rr => (null === rr || void 0 === rr ? void 0 : rr.seq) === Nr.seq ? rr : vL(Nr))), void 0 !== Nr.focusName && "players" === Nr.page ? ar({
          name: Nr.focusName,
          seq: Nr.seq
        }) : (0, Cr.h)(Nr.seq))
      }), [null === Nr || void 0 === Nr ? void 0 : Nr.seq]), null === tr ? null : (0, ir.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, ir.jsx)(ZL, {
          pages: (0, br.e)(tr.state, Rr),
          manage: tr,
          leaderboard: Lr,
          focusRequest: Br,
          onFocused: Cr.h,
          landing: yr
        })
      })
    }
  },
  38790: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      h: () => kr
    });
    var pr = tr(1703),
      sr = tr(2266),
      Kr = tr(2237);
    const Cr = 1e4;
    let br = 0;

    function kr(rr) {
      const Lr = ++br;
      return new Promise((tr => {
        const br = Lr => {
            kr(), clearTimeout(Sr), !1 === (null === Lr || void 0 === Lr ? void 0 : Lr.ok) && (0, pr.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: rr.type
            }), tr(Lr)
          },
          kr = sr.e.subscribe("lobbyManage", (rr => {
            const tr = function(rr, Lr) {
              var tr;
              return null !== (tr = null === rr || void 0 === rr ? void 0 : rr.results.find((rr => rr.requestId === Lr))) && void 0 !== tr ? tr : null
            }(rr, Lr);
            null !== tr && br(tr)
          })),
          Sr = setTimeout((() => {
            br(null)
          }), Cr);
        Kr.gameBridge.send("lobbyManage", {
          ...rr,
          requestId: Lr
        })
      }))
    }
    const Sr = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Rr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kr;
        this.onChange = rr, this.sendAction = Lr, this.pending = new Map, this.statuses = new Map
      }
      send(rr, Lr, tr) {
        var pr;
        return this.statuses.delete(Lr), this.pending.set(Lr, (null !== (pr = this.pending.get(Lr)) && void 0 !== pr ? pr : 0) + 1), this.sendAction(rr).then((rr => {
          var pr;
          const sr = null !== rr && void 0 !== rr ? rr : {
              requestId: -1,
              ok: !1,
              message: Sr
            },
            Kr = (null !== (pr = this.pending.get(Lr)) && void 0 !== pr ? pr : 1) - 1;
          Kr > 0 ? this.pending.set(Lr, Kr) : this.pending.delete(Lr);
          const Cr = !sr.ok || sr.message.length > 0 ? sr.message : null === tr ? null : [tr];
          return null !== Cr && this.statuses.set(Lr, {
            ok: sr.ok,
            text: Cr,
            until: Date.now() + 4e3
          }), this.onChange(), sr
        }))
      }
      show(rr, Lr) {
        this.statuses.set(rr, {
          ...Lr,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(rr) {
        for (const [Lr, tr] of this.statuses) tr.until <= rr && this.statuses.delete(Lr)
      }
      nextDeadline() {
        let rr = null;
        for (const tr of this.statuses.values()) {
          var Lr;
          rr = Math.min(null !== (Lr = rr) && void 0 !== Lr ? Lr : 1 / 0, tr.until)
        }
        return rr
      }
      statusOf(rr, Lr) {
        const tr = this.statuses.get(rr);
        return !tr || tr.until <= Lr ? null : {
          ok: tr.ok,
          text: tr.text
        }
      }
      isPending(rr) {
        return this.pending.has(rr)
      }
    }
  },
  38796: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      g: () => Nr,
      j: () => Rr,
      n: () => Sr,
      q: () => Cr,
      t: () => pr,
      u: () => Kr
    });
    const pr = 2;

    function sr(rr, Lr, tr) {
      const pr = rr.filter((rr => rr.name !== Lr)),
        sr = pr.filter((rr => "none" === rr.role)).sort(((rr, Lr) => Lr.at - rr.at)),
        Kr = pr.filter((rr => "none" !== rr.role)).sort(((rr, Lr) => tr.indexOf(rr.role) - tr.indexOf(Lr.role) || Lr.at - rr.at));
      return [...rr.some((rr => rr.name === Lr)) && null !== Lr ? [Lr] : [], ...[...sr, ...Kr].map((rr => rr.name))]
    }

    function Kr(rr, Lr) {
      const tr = rr.banned.map((rr => rr.name)),
        pr = new Set(tr);
      return {
        here: sr(rr.here, Lr, rr.roles.map((rr => rr.role))),
        away: rr.away.filter((rr => !pr.has(rr.name))).map((rr => rr.name)),
        banned: tr
      }
    }

    function Cr(rr, Lr, tr) {
      const pr = new Set([...rr.here, ...rr.away, ...rr.banned]),
        sr = Kr(Lr, tr),
        Cr = Lr => {
          const tr = sr[Lr].filter((rr => !pr.has(rr)));
          for (const rr of tr) pr.add(rr);
          return [...rr[Lr], ...tr]
        };
      return {
        here: Cr("here"),
        away: Cr("away"),
        banned: Cr("banned")
      }
    }

    function br(rr, Lr) {
      const tr = rr.here.find((rr => rr.name === Lr));
      if (tr) return {
        section: "here",
        player: tr
      };
      const pr = rr.banned.find((rr => rr.name === Lr));
      if (pr) return {
        section: "banned",
        bannedAt: pr.at
      };
      const sr = rr.away.find((rr => rr.name === Lr));
      return sr ? {
        section: "away",
        player: sr
      } : {
        section: "gone"
      }
    }
    const kr = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Sr(rr) {
      const Lr = rr.can.roles.filter((Lr => "none" !== Lr || "none" !== rr.role));
      return Lr.some((Lr => Lr !== rr.role)) ? Lr : []
    }

    function Rr(rr, Lr) {
      if ("banned" === rr.section) return {
        ...kr,
        unban: !0
      };
      if ("gone" === rr.section) return kr;
      const {
        player: tr
      } = rr, pr = "here" === rr.section, sr = Sr(tr), Kr = pr && Lr && null !== tr.gamemode && tr.can.gamemode;
      return {
        gamemode: Kr,
        roles: sr,
        fixedRole: 0 !== sr.length || "none" === tr.role && !Kr ? null : tr.role,
        kick: pr && tr.can.kick,
        ban: tr.can.ban,
        unban: !1
      }
    }

    function Nr(rr, Lr) {
      return rr.here.filter((rr => rr.name !== Lr && "none" === rr.role && rr.can.kick)).length
    }
  },
  38949: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Nr
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(1920),
      br = tr(1678),
      kr = tr(1548),
      Sr = tr(1554),
      Rr = tr(1423);

    function Nr(rr) {
      let {
        label: Lr,
        icon: tr,
        placeholder: sr,
        onSubmit: Nr
      } = rr;
      const yr = (0, pr.useRef)(null),
        [qr, Br] = (0, pr.useState)(""),
        [ar, er] = (0, pr.useState)("Enter"),
        [Zr, vr] = (0, pr.useState)(null);
      (0, pr.useEffect)((() => {
        if ("Success" !== ar && "Error" !== ar) return;
        const rr = setTimeout((() => {
          "Success" === ar && yr.current && (yr.current.value = "", Br("")), er("Enter")
        }), "Success" === ar ? 1e3 : 4e3);
        return () => {
          clearTimeout(rr)
        }
      }), [ar]);
      const wr = () => {
        const rr = qr.trim();
        "" !== rr && "Enter" === ar && (er("Loading"), Nr(rr).then((rr => {
          yr.current && ("error" in rr ? null === rr.error ? er("Enter") : (vr(rr.error), er("Error")) : er("Success"))
        })))
      };
      return (0, Rr.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: rr => {
          rr.target === yr.current && "Escape" !== rr.key && rr.stopPropagation()
        },
        children: [(0, Rr.jsxs)("div", {
          className: Kr()("AddFriendBodyOverlay", `AddFriendBodyOverlay${ar}`),
          children: ["Loading" === ar && (0, Rr.jsx)(kr.e, {}), "Success" === ar && (0, Rr.jsx)(Sr.d, {
            name: "check"
          }), "Error" === ar && Zr]
        }), (0, Rr.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Rr.jsx)(Cr.b, {
            className: "PlayerSearchInput",
            domRef: yr,
            maxLength: 32,
            placeholderText: sr,
            ariaLabel: sr,
            stopPropagation: !1,
            onValueChange: rr => {
              Br(rr)
            },
            onEnter: wr
          }), (0, Rr.jsxs)(br.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== ar || "" === qr.trim(),
            onClick: wr,
            children: [(0, Rr.jsx)(Sr.d, {
              name: tr
            }), " ", Lr]
          })]
        })]
      })
    }
  },
  38933: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Nr
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(1317),
      br = tr(1554),
      kr = tr(1423);
    const Sr = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Rr = ["unlisted", "public", "whitelist", "private"];

    function Nr(rr) {
      let {
        visibility: Lr,
        onPick: tr
      } = rr;
      const {
        t: sr
      } = (0, Cr.z)(), Nr = (0, pr.useRef)([]);
      return (0, kr.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": sr("worldSocial:whoCanJoin"),
        children: Rr.map(((rr, pr) => {
          const Cr = rr === Lr;
          return (0, kr.jsxs)("button", {
            ref: rr => {
              Nr.current[pr] = rr
            },
            type: "button",
            className: Kr()("WorldSocialTile", {
              WorldSocialTileSelected: Cr
            }),
            "aria-pressed": Cr,
            tabIndex: Cr ? 0 : -1,
            onKeyDown: rr => {
              ((rr, Lr) => {
                const tr = "ArrowRight" === rr.key || "ArrowDown" === rr.key ? 1 : "ArrowLeft" === rr.key || "ArrowUp" === rr.key ? -1 : 0;
                var pr;
                0 !== tr && (rr.preventDefault(), null === (pr = Nr.current[(Lr + tr + Rr.length) % Rr.length]) || void 0 === pr || pr.focus())
              })(rr, pr)
            },
            onClick: () => {
              tr(rr)
            },
            children: [(0, kr.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, kr.jsx)(br.d, {
                name: Sr[rr]
              })
            }), (0, kr.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, kr.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: sr(`worldSocial:${rr}`)
              }), (0, kr.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: sr(`worldSocial:${rr}Description`)
              })]
            })]
          }, rr)
        }))
      })
    }
  },
  38942: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br
    });
    var pr = tr(1317),
      sr = tr(3994),
      Kr = tr(5429),
      Cr = tr(1423);

    function br(rr) {
      let {
        ON: Lr,
        children: tr,
        ...br
      } = rr;
      const {
        t: kr
      } = (0, pr.z)();
      return (0, Cr.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Lr.onChange(!Lr.on)
        },
        children: (0, Cr.jsx)(sr.g, {
          ...br,
          opensProfileCard: !1,
          children: (0, Cr.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: rr => {
              rr.stopPropagation()
            },
            children: [tr, (0, Cr.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Cr.jsx)(Kr.b, {
                checked: Lr.on,
                disabled: !1,
                ariaLabel: kr("worldSocial:letJoin", {
                  playerName: br.playerSocialPreview.name
                }),
                onChange: rr => {
                  Lr.onChange(rr.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  38926: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Br
    });
    var pr = tr(72),
      sr = tr(1317),
      Kr = tr(2157),
      Cr = tr(107),
      br = tr(26),
      kr = tr(1703),
      Sr = tr(4030),
      Rr = tr(35831),
      Nr = tr(1678),
      yr = tr(1554),
      qr = tr(1423);

    function Br(rr) {
      let {
        worldCode: Lr,
        message: tr
      } = rr;
      const {
        t: Br
      } = (0, sr.z)(), {
        isTouchScreen: ar
      } = (0, br.q)(["isTouchScreen"]), er = Cr.featureFlags.canUseInviteLinks, Zr = (0, Rr.k)(er && null === tr), [vr, wr] = (0, Sr.j)(), xr = (0, pr.useRef)(null);
      if (null !== tr) return (0, qr.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, qr.jsx)(yr.d, {
          name: "lock"
        }), (0, qr.jsx)("span", {
          children: tr
        })]
      });
      const jr = er ? Zr : Lr,
        gr = ar && er && (0, Sr.d)();
      return (0, qr.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!er && (0, qr.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Br("worldSocial:worldCode")
        }), (0, qr.jsx)("input", {
          ref: xr,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== jr && void 0 !== jr ? jr : "",
          "aria-label": Br(er ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: rr => {
            rr.currentTarget.select()
          }
        }), (0, qr.jsxs)(Nr.d, {
          className: "WorldSocialCopy",
          disabled: null === jr,
          onClick: () => {
            null !== jr && (0, Sr.h)(jr, {
              useShareSheet: gr,
              onOutcome: rr => {
                if ((0, kr.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== rr || er ? rr : "code"
                  }), "copied" === rr) wr();
                else if ("failed" === rr) {
                  var Lr;
                  null === (Lr = xr.current) || void 0 === Lr || Lr.focus(), Kr.g.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, qr.jsx)(yr.d, {
            name: vr ? "check" : gr ? "up-from-bracket" : "copy"
          }), " ", Br(vr ? "general:copied" : gr ? "worldSocial:share" : "general:copy")]
        })]
      })
    }
  },
  38938: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => qr,
      g: () => yr,
      h: () => Nr
    });
    var pr = tr(655),
      sr = tr(1317),
      Kr = tr(1873),
      Cr = tr(3994),
      br = tr(3947),
      kr = tr(1678),
      Sr = tr(38942),
      Rr = tr(1423);

    function Nr(rr, Lr) {
      var tr;
      return {
        isError: !1,
        name: rr,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Lr && void 0 !== Lr ? Lr : {},
        nameColour: null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.nameColour) && void 0 !== tr ? tr : pr.e,
        location: {
          status: "offline"
        }
      }
    }

    function yr(rr) {
      let {
        player: Lr,
        isFriend: tr = !1,
        status: pr,
        showLocation: kr = void 0 === pr,
        ON: Nr,
        onSendFriendRequest: yr,
        actions: qr,
        zIndex: Br
      } = rr;
      const {
        t: ar
      } = (0, sr.z)();
      let er = pr;
      null !== Nr && void 0 !== Nr && Nr.on && (er = (0, Rr.jsxs)(Rr.Fragment, {
        children: [null !== pr && void 0 !== pr ? pr : (0, Rr.jsx)(br.e, {
          socialPreview: Lr
        }), (0, Rr.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", ar("worldSocial:canJoin")]
        })]
      }));
      const Zr = {
        playerSocialPreview: Lr,
        isFriend: tr,
        hideFriendBadge: !0,
        onFriendRemoved: tr ? rr => {
          Kr.b.removeFriendFromState(rr)
        } : void 0,
        status: er,
        showLocation: kr,
        onSendFriendRequest: yr,
        zIndex: Br
      };
      return Nr ? (0, Rr.jsx)(Sr.b, {
        ...Zr,
        ON: Nr,
        children: qr
      }) : (0, Rr.jsx)(Cr.g, {
        ...Zr,
        opensProfileCard: !1,
        children: qr || void 0
      })
    }

    function qr(rr) {
      let {
        row: Lr,
        ON: tr,
        canInvite: pr,
        invited: Kr,
        onInvite: Cr,
        zIndex: br
      } = rr;
      const {
        t: Sr
      } = (0, sr.z)(), Nr = "online" === Lr.place ? kr.d : kr.e;
      return (0, Rr.jsx)(yr, {
        player: Lr.friend,
        isFriend: !0,
        status: "here" === Lr.place ? Sr("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        ON: tr,
        zIndex: br,
        actions: pr && (0, Rr.jsx)(Nr, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Kr,
          onClick: Cr,
          ariaLabel: `${Sr("worldSocial:invite")} ${Lr.friend.name}`,
          children: Sr(Kr ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  38919: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => kr,
      d: () => Cr,
      g: () => Sr
    });
    var pr = tr(72),
      sr = tr(5741),
      Kr = tr(2157);

    function Cr(rr) {
      const Lr = {
        lobbyName: rr,
        answer: null,
        response: sr.c.getSocialSettings(rr)
      };
      return Lr.response.then((rr => {
        Lr.answer = rr
      })), Lr
    }
    const br = new Map;

    function kr(rr) {
      br.set(rr.lobbyName, rr)
    }

    function Sr(rr) {
      const [Lr] = (0, pr.useState)((() => function(rr) {
        var Lr;
        const tr = null !== (Lr = br.get(rr)) && void 0 !== Lr ? Lr : null;
        return null !== tr && void 0 !== tr && tr.answer && "error" in tr.answer ? null : tr
      }(rr))), [tr, Cr] = (0, pr.useState)((() => null !== Lr && void 0 !== Lr && Lr.answer && "settings" in Lr.answer ? Lr.answer.settings : null)), [kr, Sr] = (0, pr.useState)(!0), [Rr, Nr] = (0, pr.useState)(null !== tr), yr = (0, pr.useRef)(tr);
      yr.current = tr;
      const qr = (0, pr.useRef)(0),
        Br = (0, pr.useRef)(0),
        ar = (0, pr.useRef)(!1),
        er = (0, pr.useRef)(!0),
        Zr = (0, pr.useCallback)((async Lr => {
          const tr = ++qr.current,
            pr = await (null !== Lr && void 0 !== Lr ? Lr : sr.c.getSocialSettings(rr));
          er.current && tr === qr.current && (Nr(!0), Sr(!1), "error" in pr || Cr(pr.settings))
        }), [rr]),
        vr = (0, pr.useCallback)((() => {
          Sr(!0), Zr()
        }), [Zr]),
        wr = (0, pr.useCallback)((() => {
          Br.current > 0 ? ar.current = !0 : Zr()
        }), [Zr]);
      (0, pr.useEffect)((() => (er.current = !0, br.delete(rr), Sr(!0), Zr(null === Lr || void 0 === Lr ? void 0 : Lr.response), () => {
        er.current = !1
      })), [Zr, rr, Lr]);
      const xr = rr => {
        qr.current++, Sr(!1), yr.current = rr, Cr(rr)
      };
      return {
        settings: tr,
        loading: kr,
        answered: Rr,
        retry: vr,
        refresh: wr,
        change: async function(Lr, tr) {
          let {
            quiet: pr = !1,
            onAnswer: Cr
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const br = yr.current;
          if (null === br) return !1;
          xr(tr(br)), Br.current > 0 && (ar.current = !0), Br.current++;
          const kr = await sr.c.setSocialSettings(rr, Lr);
          Br.current--;
          const Sr = !("error" in kr);
          if (!er.current) return Sr;
          if (null === Cr || void 0 === Cr || Cr(kr), pr);
          else if ("error" in kr) Kr.g.showMessage({
            translationKey: kr.error
          });
          else
            for (const rr of kr.notFound) Kr.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: rr
              }
            });
          if (Br.current > 0) return Sr;
          const Rr = ar.current;
          return ar.current = !1, !Rr && "settings" in kr ? xr(kr.settings) : (Rr || xr(br), Zr()), Sr
        }
      }
    }
  },
  38952: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      e: () => Kr
    });
    var pr = tr(160);
    const sr = new Map;

    function Kr(rr, Lr) {
      var tr;
      const pr = null !== (tr = sr.get(rr)) && void 0 !== tr ? tr : new Map;
      pr.set(Lr, Date.now()), sr.set(rr, pr)
    }

    function Cr(rr) {
      const Lr = sr.get(rr);
      if (!Lr) return [];
      const tr = Date.now();
      for (const [sr, Kr] of Lr) tr - Kr >= pr.s && Lr.delete(sr);
      return [...Lr.keys()]
    }
  },
  38921: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      const tr = Lr.toLowerCase();
      for (const pr of rr)
        if (pr.toLowerCase() === tr) return !0;
      return !1
    }

    function sr(rr, Lr, tr) {
      const sr = [],
        Kr = [],
        Cr = [];
      for (const br of rr) !br.isError && br.name && ("inGame" === br.location.status && br.location.inLobbyName === Lr || pr(tr, br.name) ? Kr.push({
        friend: br,
        place: "here"
      }) : "offline" === br.location.status ? Cr.push({
        friend: br,
        place: "offline"
      }) : sr.push({
        friend: br,
        place: "online"
      }));
      return [...sr, ...Kr, ...Cr]
    }

    function Kr(rr, Lr, tr) {
      const sr = [],
        Kr = rr.flatMap((rr => "here" === rr.place ? [rr.friend.name] : []));
      for (const Cr of [...Kr, ...Lr]) pr(sr, Cr) || pr(tr, Cr) || sr.push(Cr);
      return sr
    }

    function Cr(rr, Lr) {
      return null === rr || void 0 === rr || !rr.canManage || pr(rr.whitelist, Lr) ? "none" : "whitelist" === rr.visibility ? "required" : "quiet"
    }

    function br(rr) {
      if (null === rr) return !0;
      const {
        visibility: Lr
      } = rr;
      return "public" === Lr || "unlisted" === Lr || "whitelist" === Lr && rr.canManage
    }

    function kr(rr, Lr, tr) {
      if (tr) {
        const tr = Lr.filter((Lr => !pr(rr.whitelist, Lr)));
        return {
          ...rr,
          whitelist: [...rr.whitelist, ...tr]
        }
      }
      return {
        ...rr,
        whitelist: rr.whitelist.filter((rr => !pr(Lr, rr)))
      }
    }

    function Sr(rr, Lr) {
      const tr = [];
      for (let pr = 0; pr < rr.length; pr += Lr) tr.push(rr.slice(pr, pr + Lr));
      return tr
    }
    tr.d(Lr, {
      c: () => br,
      e: () => Kr,
      f: () => sr,
      g: () => pr,
      i: () => Sr,
      j: () => Cr,
      l: () => kr
    })
  },
  39192: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(72),
      sr = tr(3644);

    function Kr() {
      const rr = (0, sr.g)("lobbyLeaderboardInfo");
      return (0, pr.useMemo)((() => function(rr) {
        if (null === rr) return null;
        const Lr = Object.entries(rr),
          tr = Lr.filter((rr => {
            let [, Lr] = rr;
            return void 0 !== Lr
          }));
        if (tr.length === Lr.length) return rr;
        const pr = Object.fromEntries(tr),
          sr = Object.keys(rr).filter((rr => !Object.hasOwn(pr, rr)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sr.join(", ")}`), pr
      }(rr)), [rr])
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);