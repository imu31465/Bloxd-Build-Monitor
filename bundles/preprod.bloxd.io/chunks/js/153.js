export const id = 153;
export const ids = [150, 153];
export const modules = {
  45324: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      LobbyManageView: () => Ue
    });
    var Xk = Ck(62),
      Sk = Ck(2043),
      Tk = Ck(43412),
      wk = Ck(4780),
      ik = Ck(4788),
      Gk = Ck(43242),
      Vk = Ck(1363),
      Yk = Ck.n(Vk),
      dk = Ck(1510),
      uk = Ck(40152),
      Kk = Ck(1917),
      Qk = Ck(2019),
      Jk = Ck(1175);
    var Pk = Ck(2816),
      xk = Ck(6183),
      ck = Ck(2007),
      Ak = Ck(43025),
      yk = Ck(6028),
      Uk = Ck(6188),
      Rk = Ck(2808),
      lk = Ck(43138),
      pk = Ck(2261),
      nk = Ck(5887),
      fk = Ck(43409),
      Zk = Ck(2721),
      ak = Ck(2391),
      qk = Ck(1402);

    function bk(kk) {
      let {
        status: ek
      } = kk;
      return (0, qk.jsx)("span", {
        className: Yk()("LobbyManageStatus", {
          LobbyManageStatusRefused: !ek.ok
        }),
        children: (0, qk.jsx)(Zk.c, {
          text: ek.text
        })
      })
    }

    function rk(kk) {
      let {
        names: ek,
        cap: Ck,
        filterFrom: Sk,
        moreLabel: Tk,
        reveal: wk = null,
        renderRow: ik
      } = kk;
      const {
        t: Gk
      } = (0, dk.D)(), [Vk, Yk] = (0, Xk.useState)(!1), [uk, Qk] = (0, Xk.useState)(""), Jk = Vk || null !== wk && ek.indexOf(wk) >= Ck, Pk = (Jk || ek.length <= Ck) && null !== Sk && ek.length > Sk, ck = uk.trim().toLowerCase();
      let Ak = Jk ? ek : ek.slice(0, Ck);
      return Pk && "" !== ck && (Ak = Ak.filter((kk => kk.toLowerCase().includes(ck)))), (0, qk.jsxs)(qk.Fragment, {
        children: [Pk && (0, qk.jsx)(ak.c, {
          className: "LobbyManageFilter",
          placeholderText: Gk("lobbyManage:findName"),
          ariaLabel: Gk("lobbyManage:findName"),
          onValueChange: kk => {
            Qk(kk)
          }
        }), Ak.length > 0 && (0, qk.jsx)("div", {
          className: "PlayerRows",
          children: Ak.map(((kk, ek) => ik(kk, Ak.length - ek)))
        }), !Jk && ek.length > Ck && (0, qk.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, qk.jsx)(xk.e, {
            label: (0, qk.jsxs)(qk.Fragment, {
              children: [Tk, " ", (0, qk.jsx)(Kk.c, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Yk(!0)
            }
          })
        })]
      })
    }

    function Mk(kk) {
      let {
        value: ek,
        placeholder: Ck,
        ariaLabel: Sk,
        maxLength: Tk,
        wide: wk = !1,
        onSave: ik
      } = kk;
      const Gk = (0, Xk.useRef)(null),
        [Vk, dk] = (0, Xk.useState)(0),
        uk = (0, Xk.useRef)(!0),
        Kk = (0, Xk.useRef)(null),
        Qk = (0, Xk.useRef)({
          value: ek,
          onSave: ik
        });
      Qk.current = {
        value: ek,
        onSave: ik
      };
      const Jk = () => {
        const kk = Kk.current;
        Kk.current = null, null !== kk && kk !== Qk.current.value && Qk.current.onSave(kk).then((() => {
          uk.current && dk((kk => kk + 1))
        }))
      };
      return (0, Xk.useEffect)((() => {
        null === Kk.current && Gk.current && (Gk.current.value = ek)
      }), [ek, Vk]), (0, Xk.useEffect)((() => () => {
        uk.current = !1, Jk()
      }), []), (0, qk.jsx)("div", {
        className: Yk()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: wk
        }),
        onBlur: Jk,
        children: (0, qk.jsx)(ak.c, {
          domRef: Gk,
          defaultValue: ek,
          placeholderText: Ck,
          ariaLabel: Sk,
          maxLength: Tk,
          onValueChange: kk => {
            Kk.current = kk
          },
          onEnter: Jk
        })
      })
    }
    const jk = ["mod", "coOwner"],
      Lk = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function zk(kk) {
      var ek, Ck, Tk, wk;
      let {
        name: ik,
        place: Vk,
        openedIn: Yk,
        isYou: uk,
        manage: Qk,
        hiddenNames: Jk,
        zIndex: Pk
      } = kk;
      const {
        t: xk,
        selectedLanguage: Zk
      } = (0, dk.D)(), [ak, rk] = (0, Xk.useState)(null), {
        state: Mk
      } = Qk, zk = `player:${ik}`, hk = (0, Ak.i)(Vk, null !== Mk.gamemodes), Dk = Qk.statusOf(zk), Ek = Qk.isPending(zk), sk = (0, Gk.f)(), Ik = Date.now(), tk = kk => {
        var ek, Ck;
        return null !== (ek = null === (Ck = (kk => Mk.roles.find((ek => ek.role === kk)))(kk)) || void 0 === Ck ? void 0 : Ck.label) && void 0 !== ek ? ek : kk
      }, Wk = kk => {
        const ek = Lk[kk];
        return void 0 === ek ? void 0 : xk(ek)
      }, Hk = "here" === Vk.section || "away" === Vk.section ? Vk.player : null, vk = null !== (ek = sk.get("role")) && void 0 !== ek ? ek : null === Hk || void 0 === Hk ? void 0 : Hk.role, mk = "here" === Vk.section ? Vk.player.id : null, Ok = (0, Rk.c)(ik), gk = null === mk ? null !== (Ck = (0, Uk.d)(ik)) && void 0 !== Ck ? Ck : (0, lk.g)(ik, null) : (0, Uk.i)(mk, ik).playerSocialPreview, Nk = function() {
        Qk.send(...arguments)
      }, Bk = (kk, ek) => {
        sk.hold("role", kk, Qk.send({
          type: "setRole",
          name: ik,
          role: kk
        }, zk, ek))
      };
      let Fk = null;
      if ("ban" === (null === ak || void 0 === ak ? void 0 : ak.kind)) Fk = xk("lobbyManageEntry:banConfirm", {
        playerName: ik
      });
      else if ("role" === (null === ak || void 0 === ak ? void 0 : ak.kind)) {
        var ke;
        Fk = `${xk("lobbyManage:roleConfirm",{playerName:ik,role:tk(ak.role)})} ${null!==(ke=Wk(ak.role))&&void 0!==ke?ke:""}`
      } else if (Dk) Fk = (0, qk.jsx)(bk, {
        status: Dk
      });
      else if (uk) Fk = xk("lobbyManage:you");
      else if ("here" === Vk.section) "none" === Vk.player.role && Ik - Vk.player.at < 6e5 && (Fk = (0, fk.f)(xk, Zk.code, "lobbyManage:joinedAgo", Vk.player.at, Ik));
      else if ("away" === Vk.section) {
        if (Vk.player.at > 0) {
          const kk = "kicked" === Vk.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          Fk = (0, fk.f)(xk, Zk.code, kk, Vk.player.at, Ik)
        }
      } else "banned" === Vk.section ? null !== Vk.bannedAt && (Fk = (0, fk.f)(xk, Zk.code, "lobbyManage:bannedAgo", Vk.bannedAt, Ik)) : "banned" === Yk && (Fk = xk("lobbyManageEntry:unbanned"));
      return (0, qk.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": ik,
        children: (0, qk.jsxs)(yk.g, {
          playerSocialPreview: gk,
          isFriend: Ok,
          onFriendRemoved: kk => {
            pk.e.removeFriendFromState(kk)
          },
          status: Fk,
          opensProfileCard: !uk && (0, Uk.m)(!0, ik, Jk),
          zIndex: Pk,
          children: [null !== ak && (0, qk.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === ak.kind && (0, qk.jsxs)(ck.S, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                rk(null), Nk({
                  type: "ban",
                  name: ik
                }, zk)
              },
              children: [(0, qk.jsx)(Kk.c, {
                name: "gavel"
              }), (0, qk.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: xk("lobbyManageEntry:ban")
              })]
            }), "role" === ak.kind && (0, qk.jsx)(ck.d, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: ak.role
              },
              onClick: () => {
                rk(null), Bk(ak.role)
              },
              children: xk("lobbyManage:makeRole", {
                role: tk(ak.role)
              })
            }), (0, qk.jsx)(ck.g, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                rk(null)
              },
              children: xk("general:cancel")
            })]
          }), null === ak && (0, qk.jsxs)(qk.Fragment, {
            children: [(0, qk.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [hk.gamemode && null !== Hk && (0, qk.jsx)(nk.c, {
                options: (null !== (Tk = Mk.gamemodes) && void 0 !== Tk ? Tk : []).map((kk => ({
                  value: kk.value,
                  label: (0, fk.b)(xk, kk.label, Jk)
                }))),
                value: null !== (wk = sk.get("gamemode")) && void 0 !== wk ? wk : Hk.gamemode,
                disabled: Ek,
                revealOnOpen: !0,
                onChange: kk => {
                  (0, Sk.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: kk.value
                  }), sk.hold("gamemode", kk.value, Qk.send({
                    type: "setGamemode",
                    name: ik,
                    gamemode: kk.value
                  }, zk))
                }
              }), hk.roles.length > 0 && null !== Hk && (0, qk.jsx)(nk.c, {
                options: [...Mk.roles].reverse().filter((kk => hk.roles.includes(kk.role))).map((kk => ({
                  value: kk.role,
                  label: kk.label
                }))),
                value: "none" === vk ? void 0 : vk,
                placeholder: xk("lobbyManageEntry:giveRole"),
                disabled: Ek,
                revealOnOpen: !0,
                onChange: kk => {
                  var ek;
                  (ek = kk.value) !== (null === Hk || void 0 === Hk ? void 0 : Hk.role) && (jk.includes(ek) ? rk({
                    kind: "role",
                    role: ek
                  }) : ((0, Sk.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: ek
                  }), Bk(ek, Wk(ek))))
                }
              }), null !== hk.fixedRole && (0, qk.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: tk(hk.fixedRole)
              })]
            }), (0, qk.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [hk.kick && (0, qk.jsxs)(ck.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${xk("lobbyManageEntry:kick")} ${ik}`,
                disabled: Ek,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Nk({
                    type: "kick",
                    name: ik
                  }, zk)
                },
                children: [(0, qk.jsx)(Kk.c, {
                  name: "person-falling-burst"
                }), (0, qk.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: xk("lobbyManageEntry:kick")
                })]
              }), hk.ban && (0, qk.jsxs)(ck.V, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${xk("lobbyManageEntry:ban")} ${ik}`,
                disabled: Ek,
                padDestructive: !0,
                onClick: () => {
                  rk({
                    kind: "ban"
                  })
                },
                children: [(0, qk.jsx)(Kk.c, {
                  name: "gavel"
                }), (0, qk.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: xk("lobbyManageEntry:ban")
                })]
              }), hk.unban && (0, qk.jsxs)(ck.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${xk("lobbyManageEntry:unban")} ${ik}`,
                disabled: Ek,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Nk({
                    type: "unban",
                    name: ik
                  }, zk)
                },
                children: [(0, qk.jsx)(Kk.c, {
                  name: "user-unlock"
                }), (0, qk.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: xk("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var hk = Ck(6279);

    function Dk(kk) {
      var ek, Ck, Sk, Tk;
      let {
        manage: wk,
        focusRequest: ik,
        onFocused: Gk
      } = kk;
      const {
        t: Vk
      } = (0, dk.D)(), Yk = (0, Pk.i)("players"), uk = (0, Pk.i)("hiddenPlayerNames"), Qk = (0, Xk.useRef)(null), {
        state: Jk
      } = wk, yk = null === Yk.localId ? null : null !== (ek = null === (Ck = Yk.byId[Yk.localId]) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : null, [Uk] = (0, Xk.useState)((() => (0, Ak.t)(Jk, yk))), Rk = (0, Ak.n)(Uk, Jk, yk), [lk, pk] = (0, Xk.useState)(!1), nk = (0, Ak.g)(Jk, yk), fk = wk.statusOf("kickAll");
      (0, Xk.useEffect)((() => {
        var kk, ek;
        if (null === ik) return;
        const Ck = null === (kk = Qk.current) || void 0 === kk ? void 0 : kk.querySelector(`[data-lobby-manage-row="${CSS.escape(ik.name)}"]`);
        null === Ck || void 0 === Ck || Ck.scrollIntoView({
          block: "center"
        }), null === Ck || void 0 === Ck || null === (ek = Ck.querySelector(".ProfilePreview")) || void 0 === ek || ek.focus({
          preventScroll: !0
        }), Gk(ik.seq)
      }), [null === ik || void 0 === ik ? void 0 : ik.seq]);
      const Zk = kk => (ek, Ck) => (0, qk.jsx)(zk, {
        name: ek,
        place: (0, Ak.c)(Jk, ek),
        openedIn: kk,
        isYou: ek === yk,
        manage: wk,
        hiddenNames: uk,
        zIndex: Ck
      }, ek);
      return (0, qk.jsxs)("div", {
        ref: Qk,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Rk.here.length > 0 && (0, qk.jsxs)(hk.b, {
          className: "LobbyManageBox",
          children: [(0, qk.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, qk.jsx)(xk.e, {
              label: Vk("lobbyManage:here"),
              meta: Jk.here.length
            }), nk >= Ak.p && !lk && (0, qk.jsxs)(ck.V, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: wk.isPending("kickAll"),
              onClick: () => {
                pk(!0)
              },
              children: [(0, qk.jsx)(Kk.c, {
                name: "person-falling-burst"
              }), " ", Vk("lobbyManage:kickAll")]
            })]
          }), lk && nk >= Ak.p && (0, qk.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, qk.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Vk("lobbyManage:kickAllConfirm", {
                count: nk
              })
            }), (0, qk.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, qk.jsx)(ck.S, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  pk(!1), wk.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Vk("lobbyManage:kickAll")
              }), (0, qk.jsx)(ck.g, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  pk(!1)
                },
                children: Vk("general:cancel")
              })]
            })]
          }), fk && (0, qk.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, qk.jsx)(bk, {
              status: fk
            })
          }), (0, qk.jsx)(rk, {
            names: Rk.here,
            cap: Rk.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: Zk("here")
          })]
        }), Rk.away.length > 0 && (0, qk.jsxs)(hk.b, {
          className: "LobbyManageBox",
          children: [(0, qk.jsx)(xk.e, {
            label: Vk("lobbyManage:notHere"),
            meta: Rk.away.length
          }), (0, qk.jsx)(rk, {
            names: Rk.away,
            cap: 5,
            filterFrom: null,
            moreLabel: Vk("lobbyManage:allCount", {
              count: Rk.away.length
            }),
            reveal: null !== (Sk = null === ik || void 0 === ik ? void 0 : ik.name) && void 0 !== Sk ? Sk : null,
            renderRow: Zk("away")
          })]
        }), Rk.banned.length > 0 && (0, qk.jsxs)(hk.b, {
          className: "LobbyManageBox",
          children: [(0, qk.jsx)(xk.e, {
            label: Vk("lobbyManage:banned"),
            meta: Rk.banned.length
          }), (0, qk.jsx)(rk, {
            names: Rk.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: Vk("lobbyManage:allCount", {
              count: Rk.banned.length
            }),
            reveal: null !== (Tk = null === ik || void 0 === ik ? void 0 : ik.name) && void 0 !== Tk ? Tk : null,
            renderRow: Zk("banned")
          })]
        })]
      })
    }
    var Ek = Ck(8779),
      sk = Ck(43119),
      Ik = Ck(43133),
      tk = Ck(43130),
      Wk = Ck(43121),
      Hk = Ck(3239),
      vk = Ck(43140),
      mk = Ck(43148);

    function Ok(kk) {
      const ek = new Set;
      for (const Ck of kk) ek.add(Ck.toLowerCase());
      return ek
    }

    function gk(kk) {
      var ek, Ck;
      let {
        state: Sk,
        lobbyName: Tk,
        listed: wk,
        isListed: ik,
        Iy: Gk,
        YL: Vk,
        statusOf: Yk
      } = kk;
      const {
        t: uk,
        selectedLanguage: Kk
      } = (0, dk.D)(), Qk = (0, pk.m)(), Jk = (0, Pk.i)("players"), ck = null === Jk.localId ? null : null !== (ek = null === (Ck = Jk.byId[Jk.localId]) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : null, Ak = (0, Xk.useMemo)((() => (0, Wk.h)(Qk.friends, Tk, Sk.here.map((kk => kk.name)))), [Qk.friends, Tk, Sk.here]), yk = new Map(Ak.map((kk => [kk.friend.name.toLowerCase(), kk]))), Rk = function(kk) {
        let {
          refused: ek,
          listed: Ck,
          here: Xk,
          friends: Sk,
          excluded: Tk
        } = kk;
        const wk = Ok(Tk),
          ik = kk => kk.filter((kk => {
            const ek = kk.toLowerCase();
            return !wk.has(ek) && (wk.add(ek), !0)
          }));
        return {
          added: [],
          refused: ik(ek),
          listed: ik(Ck),
          suggested: ik([...Xk, ...Sk])
        }
      }({
        refused: Sk.refused.map((kk => kk.name)),
        listed: wk,
        here: Sk.here.map((kk => kk.name)),
        friends: Ak.flatMap((kk => "here" === kk.place ? [] : [kk.friend.name])),
        excluded: [...null === ck ? [] : [ck], ...[...Sk.here, ...Sk.away].flatMap((kk => "none" === kk.role || (0, Wk.l)(wk, kk.name) ? [] : [kk.name]))]
      }), [nk] = (0, Xk.useState)(Rk), [Zk, ak] = (0, Xk.useState)([]), Mk = function(kk, ek, Ck) {
        const Xk = Ok(Ck),
          Sk = Ok([...Ck, ...kk.refused, ...kk.listed, ...kk.suggested]),
          Tk = Ck => [...kk[Ck].filter((kk => !Xk.has(kk.toLowerCase()))), ...ek[Ck].filter((kk => {
            const ek = kk.toLowerCase();
            return !Sk.has(ek) && (Sk.add(ek), !0)
          }))];
        return {
          added: [...Ck],
          refused: Tk("refused"),
          listed: Tk("listed"),
          suggested: Tk("suggested")
        }
      }(nk, Rk, Zk), jk = (kk, ek) => {
        var Ck, Xk;
        const Tk = kk.toLowerCase(),
          wk = yk.get(Tk),
          Vk = Sk.here.find((kk => kk.name.toLowerCase() === Tk)),
          dk = Sk.refused.find((kk => kk.name.toLowerCase() === Tk)),
          Qk = null !== (Ck = null === Yk || void 0 === Yk ? void 0 : Yk(kk)) && void 0 !== Ck ? Ck : null;
        let Jk = null;
        Qk ? Jk = (0, qk.jsx)(bk, {
          status: Qk
        }) : dk ? Jk = (0, fk.f)(uk, Kk.code, "lobbyManage:triedToJoinAgo", dk.at, Date.now()) : wk && Vk ? Jk = uk("lobbyManage:friendHere") : wk ? Jk = "online" === wk.place ? uk("lobbyManage:friendOnline") : uk("lobbyManage:friend") : Vk && (Jk = uk("lobbyManage:hereStatus"));
        let Pk = null !== (Xk = null === wk || void 0 === wk ? void 0 : wk.friend) && void 0 !== Xk ? Xk : (0, lk.g)(kk, null);
        return !wk && null !== Vk && void 0 !== Vk && Vk.id && (Pk = (0, Uk.i)(Vk.id, Vk.name).playerSocialPreview), (0, qk.jsx)(vk.d, {
          playerSocialPreview: Pk,
          isFriend: void 0 !== wk,
          hideFriendBadge: !0,
          status: Jk,
          zIndex: ek,
          pd: {
            on: ik(kk),
            onChange: ek => {
              Gk(kk, ek)
            }
          }
        }, Tk)
      }, Lk = [...Mk.added, ...Mk.refused];
      return (0, qk.jsxs)(hk.b, {
        className: "LobbyManageBox",
        children: [(0, qk.jsx)(xk.e, {
          label: uk("worldSocial:whitelist"),
          meta: wk.length
        }), (0, qk.jsx)(mk.d, {
          label: uk("lobbyManage:add"),
          icon: "user-check",
          placeholder: uk("socialBar:enterPlayerName"),
          onSubmit: async kk => {
            const ek = await Vk(kk);
            return ek.ok && ak((ek => [kk, ...ek])), ek
          }
        }), Lk.length > 0 && (0, qk.jsx)("div", {
          className: "PlayerRows",
          children: Lk.map(((kk, ek) => jk(kk, Lk.length - ek)))
        }), (0, qk.jsx)(rk, {
          names: Mk.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: uk("lobbyManage:allOnWhitelist", {
            count: Mk.listed.length
          }),
          renderRow: jk
        }), (0, qk.jsx)(rk, {
          names: Mk.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: uk("lobbyManage:allCount", {
            count: Mk.suggested.length
          }),
          renderRow: jk
        })]
      })
    }

    function Nk(kk) {
      let {
        manage: ek,
        listing: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)(), Tk = (kk, Ck) => ((0, Sk.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: kk
      }), ek.send({
        type: "setListing",
        field: kk,
        value: Ck
      }, `listing:${kk}`)), wk = kk => {
        const Ck = ek.statusOf(`listing:${kk}`);
        return Ck && !Ck.ok && (0, qk.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, qk.jsx)(bk, {
            status: Ck
          })
        })
      };
      return (0, qk.jsxs)(hk.b, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, qk.jsx)(xk.e, {
          label: Xk("lobbyManage:inWorldsList")
        }), (0, qk.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, qk.jsx)("div", {
            className: "SliderText",
            children: Xk("lobbyManage:description")
          }), (0, qk.jsx)(Mk, {
            value: Ck.description,
            ariaLabel: Xk("lobbyManage:description"),
            wide: !0,
            onSave: kk => Tk("description", kk)
          })]
        }), wk("description"), (0, qk.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, qk.jsx)("div", {
            className: "SliderText",
            children: Xk("lobbyManage:emojis")
          }), (0, qk.jsx)(Mk, {
            value: Ck.emojis,
            ariaLabel: Xk("lobbyManage:emojis"),
            onSave: kk => Tk("emojis", kk)
          })]
        }), wk("emojis"), (0, qk.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, qk.jsx)("div", {
            className: "SliderText",
            children: Xk("lobbyManage:colour")
          }), (0, qk.jsx)(Bk, {
            value: Ck.colour,
            ariaLabel: Xk("lobbyManage:colour"),
            onSave: kk => {
              Tk("colour", kk)
            }
          })]
        }), wk("colour")]
      })
    }

    function Bk(kk) {
      let {
        value: ek,
        ariaLabel: Ck,
        onSave: Sk
      } = kk;
      const Tk = (0, Xk.useRef)(null),
        wk = (0, Xk.useRef)({
          value: ek,
          onSave: Sk
        });
      wk.current = {
        value: ek,
        onSave: Sk
      };
      const ik = (0, Xk.useRef)(null),
        Gk = (0, Xk.useRef)(!1),
        Vk = kk => {
          Gk.current && kk.value !== wk.current.value && kk.value !== ik.current && (ik.current = kk.value, wk.current.onSave(kk.value))
        };
      return (0, Xk.useEffect)((() => {
        Tk.current && document.activeElement !== Tk.current && (Tk.current.value = ek)
      }), [ek]), (0, Xk.useEffect)((() => {
        const kk = Tk.current,
          ek = () => {
            Vk(kk)
          };
        return kk.addEventListener("change", ek), () => {
          kk.removeEventListener("change", ek), Vk(kk)
        }
      }), []), (0, qk.jsx)("input", {
        ref: Tk,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: ek,
        "aria-label": Ck,
        onInput: () => {
          Gk.current = !0
        },
        onBlur: kk => {
          Vk(kk.currentTarget)
        }
      })
    }

    function Fk(kk) {
      let {
        manage: ek
      } = kk;
      const {
        lobbyName: Ck,
        shownLobbyName: Xk
      } = (0, Pk.i)("connectedGame");
      return ek.state.you.canSetVisibility && null !== Ck ? (0, qk.jsx)(ee, {
        manage: ek,
        lobbyName: Ck,
        worldCode: null !== Xk && void 0 !== Xk ? Xk : Ck
      }, Ck) : (0, qk.jsx)(Ce, {
        manage: ek,
        lobbyName: null !== Ck && void 0 !== Ck ? Ck : ""
      })
    }

    function ke(kk) {
      return kk.map((kk => kk.toLowerCase())).sort().join(",")
    }

    function ee(kk) {
      var ek;
      let {
        manage: Ck,
        lobbyName: Tk,
        worldCode: wk
      } = kk;
      const {
        t: ik
      } = (0, dk.D)(), {
        settings: Gk,
        loading: Vk,
        change: Yk,
        retry: uk,
        refresh: Kk
      } = (0, sk.j)(Tk), Jk = (0, pk.m)(), {
        state: Pk
      } = Ck, Ak = (0, Xk.useRef)(Gk);
      Ak.current = Gk;
      const yk = ke(null !== (ek = Pk.whitelist) && void 0 !== ek ? ek : []),
        Uk = null !== Pk.whitelist;
      (0, Xk.useEffect)((() => {
        const kk = Ak.current;
        null !== kk && (kk.visibility !== Pk.visibility || Uk && ke(kk.whitelist) !== yk) && Kk()
      }), [Pk.visibility, yk, Uk, Kk]);
      const Rk = async (kk, ek) => {
        let Ck = null;
        return await Yk(kk, ek, {
          quiet: !0,
          onAnswer: kk => {
            Ck = kk
          }
        }), Ck
      }, lk = (kk, ek) => {
        null !== ek && "error" in ek && Ck.showStatus(kk, {
          ok: !1,
          text: [ik(ek.error)]
        })
      }, nk = async kk => {
        if (null === Gk || kk === Gk.visibility) return;
        (0, Sk.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: kk
        });
        const ek = "whitelist" === kk ? (0, Wk.g)((0, Wk.h)(Jk.friends, Tk, Pk.here.map((kk => kk.name))), Hk.e.getRecentlyInvited(Tk), Gk.whitelist) : [],
          Ck = await Rk({
            setVisibility: kk
          }, (ek => ({
            ...ek,
            visibility: kk
          })));
        lk("mode", Ck), null === Ck || "error" in Ck || await (async kk => {
          for (const ek of (0, Wk.n)(kk, Ek.A))
            if (!await Yk({
                whitelistAdd: ek
              }, (kk => (0, Wk.t)(kk, ek, !0)))) return !1;
          return !0
        })(ek)
      }, fk = (0, Xk.useMemo)((() => {
        var kk;
        if (null === Gk) return [];
        const ek = null !== (kk = Pk.whitelist) && void 0 !== kk ? kk : [];
        return [...ek.filter((kk => (0, Wk.l)(Gk.whitelist, kk))), ...Gk.whitelist.filter((kk => !(0, Wk.l)(ek, kk)))]
      }), [Gk, Pk.whitelist]), Zk = Ck.statusOf("mode");
      return (0, qk.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, qk.jsxs)(hk.b, {
          className: "LobbyManageBox",
          children: [(0, qk.jsx)(xk.e, {
            label: ik("worldSocial:whoCanJoin")
          }), null === Gk && Vk && (0, qk.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, qk.jsx)(Qk.b, {})
          }), null === Gk && !Vk && (0, qk.jsx)(ck.g, {
            className: "SmallTextLight",
            onClick: uk,
            children: ik("worldSocial:loadFailed")
          }), null !== Gk && (0, qk.jsx)(Ik.d, {
            visibility: Gk.visibility,
            onPick: kk => {
              nk(kk)
            }
          }), Zk && (0, qk.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, qk.jsx)(bk, {
              status: Zk
            })
          }), null !== Gk && "private" !== Gk.visibility && (0, qk.jsx)(tk.b, {
            worldCode: wk,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === Gk || void 0 === Gk ? void 0 : Gk.visibility) && (0, qk.jsx)(gk, {
          state: Pk,
          lobbyName: Tk,
          listed: fk,
          isListed: kk => (0, Wk.l)(Gk.whitelist, kk),
          Iy: (kk, ek) => {
            (0, Sk.reportAnalyticsClick)(ek ? {
              id: "lobby_manage.whitelist_add",
              value: "pd"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Rk(ek ? {
              whitelistAdd: [kk]
            } : {
              whitelistRemove: kk
            }, (Ck => (0, Wk.t)(Ck, [kk], ek))).then((ek => {
              lk(`whitelist:${kk.toLowerCase()}`, ek)
            }))
          },
          YL: async kk => {
            (0, Sk.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const ek = await Rk({
              whitelistAdd: [kk]
            }, (ek => (0, Wk.t)(ek, [kk], !0)));
            return null === ek ? {
              ok: !1,
              error: ik("worldSocial:changeFailed")
            } : "error" in ek ? {
              ok: !1,
              error: ik(ek.error)
            } : (0, Wk.l)(ek.notFound, kk) ? {
              ok: !1,
              error: ik("lobbyManage:noPlayerCalled", {
                playerName: kk
              })
            } : {
              ok: !0
            }
          },
          statusOf: kk => Ck.statusOf(`whitelist:${kk.toLowerCase()}`)
        }), "public" === (null === Gk || void 0 === Gk ? void 0 : Gk.visibility) && null !== Pk.listing && (0, qk.jsx)(Nk, {
          manage: Ck,
          listing: Pk.listing
        })]
      })
    }

    function Ce(kk) {
      var ek;
      let {
        manage: Ck,
        lobbyName: Xk
      } = kk;
      const {
        t: Tk
      } = (0, dk.D)(), {
        state: wk
      } = Ck, ik = (0, Gk.f)(), Vk = null !== (ek = wk.whitelist) && void 0 !== ek ? ek : [];
      return (0, qk.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, qk.jsxs)(hk.b, {
          className: "LobbyManageBox",
          children: [(0, qk.jsx)(xk.e, {
            label: Tk("worldSocial:whoCanJoin")
          }), (0, qk.jsx)("div", {
            className: "LobbyManageModeText",
            children: Tk(`worldSocial:${wk.visibility}`)
          })]
        }), "whitelist" === wk.visibility && wk.you.canEditWhitelist && (0, qk.jsx)(gk, {
          state: wk,
          lobbyName: Xk,
          listed: Vk,
          isListed: kk => {
            var ek;
            return null !== (ek = ik.get(kk.toLowerCase())) && void 0 !== ek ? ek : (0, Wk.l)(Vk, kk)
          },
          Iy: (kk, ek) => {
            (0, Sk.reportAnalyticsClick)(ek ? {
              id: "lobby_manage.whitelist_add",
              value: "pd"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const Xk = kk.toLowerCase();
            ik.hold(Xk, ek, Ck.send(ek ? {
              type: "whitelistAdd",
              names: [kk]
            } : {
              type: "whitelistRemove",
              name: kk
            }, `whitelist:${Xk}`))
          },
          YL: async kk => {
            (0, Sk.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const ek = await Ck.send({
              type: "whitelistAdd",
              names: [kk]
            }, "whitelist-field");
            return ek.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, qk.jsx)(Zk.c, {
                text: ek.message
              })
            }
          },
          statusOf: kk => Ck.statusOf(`whitelist:${kk.toLowerCase()}`)
        }), "public" === wk.visibility && null !== wk.listing && (0, qk.jsx)(Nk, {
          manage: Ck,
          listing: wk.listing
        })]
      })
    }
    var Xe = Ck(11241),
      Se = Ck(1884);
    const oe = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const Te = (0, Xk.memo)((function(kk) {
      var ek;
      let {
        rule: Ck,
        value: Xk,
        status: Sk,
        pending: Tk,
        hiddenNames: wk,
        uB: ik,
        onAction: Gk
      } = kk;
      const {
        t: Vk
      } = (0, dk.D)(), Yk = kk => ik(Ck, kk), uk = (kk, ek) => {
        Gk(Ck, kk, ek)
      }, Kk = (0, fk.b)(Vk, Ck.label, wk), Qk = Ck.info ? (0, fk.b)(Vk, Ck.info, wk) : void 0, Jk = Ck.placeholder ? (0, fk.b)(Vk, Ck.placeholder, wk) : void 0, Pk = (null !== (ek = Ck.options) && void 0 !== ek ? ek : []).map((kk => ({
        value: kk.value,
        label: (0, fk.b)(Vk, kk.label, wk)
      }))), xk = Math.max(0, ...Pk.map((kk => function(kk) {
        let ek = 0;
        for (const Ck of kk) ek += oe.test(Ck) ? 2 : 1;
        return ek
      }(kk.label)))), Ak = Sk && (0, qk.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, qk.jsx)(bk, {
          status: Sk
        })
      }), yk = (0, qk.jsxs)("div", {
        className: "SliderText",
        children: [Kk, void 0 !== Qk && (0, qk.jsx)(Se.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Qk
        })]
      });
      return "toggle" === Ck.kind ? (0, qk.jsxs)(qk.Fragment, {
        children: [(0, qk.jsx)(Xe.d, {
          label: Kk,
          checked: !0 === Xk,
          circleInfoText: Qk,
          disabled: Tk,
          onClick: Yk
        }), Ak]
      }) : "choice" === Ck.kind && Pk.length <= 3 ? (0, qk.jsxs)(qk.Fragment, {
        children: [(0, qk.jsx)(Xe.g, {
          label: Kk,
          options: Pk,
          value: String(Xk),
          circleInfoText: Qk,
          onChange: Yk
        }), Ak]
      }) : (0, qk.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [yk, "choice" === Ck.kind && (0, qk.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": xk
          },
          children: (0, qk.jsx)(nk.c, {
            options: Pk,
            value: String(Xk),
            disabled: Tk,
            revealOnOpen: !0,
            onChange: kk => {
              Yk(kk.value)
            }
          })
        }), ("number" === Ck.kind || "text" === Ck.kind) && (0, qk.jsx)(Mk, {
          value: null === Xk ? "" : String(Xk),
          placeholder: Jk,
          ariaLabel: Kk,
          onSave: kk => {
            const ek = kk.trim(),
              Xk = Number(ek);
            return Yk("number" === Ck.kind && "" !== ek && Number.isFinite(Xk) ? Xk : ek)
          }
        }), "action" === Ck.kind && (0, qk.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Pk.length > 3 && (0, qk.jsx)(nk.c, {
            options: Pk,
            value: {
              value: "",
              label: null !== Jk && void 0 !== Jk ? Jk : Kk
            },
            disabled: Tk,
            revealOnOpen: !0,
            onChange: kk => {
              uk(kk.value)
            }
          }), Pk.length > 0 && Pk.length <= 3 && Pk.map((kk => (0, qk.jsx)(ck.g, {
            className: "SmallTextLight",
            disabled: Tk,
            onClick: () => {
              uk(kk.value)
            },
            children: kk.label
          }, kk.value))), 0 === Pk.length && (0, qk.jsx)(ck.g, {
            className: "SmallTextLight",
            disabled: Tk,
            onClick: () => {
              uk()
            },
            children: null !== Jk && void 0 !== Jk ? Jk : Kk
          })]
        }), "names" === Ck.kind && (0, qk.jsx)(we, {
          names: Array.isArray(Xk) ? Xk : [],
          pending: Tk,
          onAction: uk
        }), Ak]
      })
    }));

    function we(kk) {
      let {
        names: ek,
        pending: Ck,
        onAction: Sk
      } = kk;
      const {
        t: Tk
      } = (0, dk.D)(), wk = (0, Xk.useRef)(null), [ik, Gk] = (0, Xk.useState)(""), Vk = () => {
        const kk = ik.trim();
        "" !== kk && (Sk(kk, "add"), wk.current && (wk.current.value = ""), Gk(""))
      };
      return (0, qk.jsxs)("div", {
        className: "LobbyManageNames",
        children: [ek.map((kk => (0, qk.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, qk.jsx)("span", {
            className: "LobbyManageNameText",
            children: kk
          }), (0, qk.jsx)(ck.g, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Tk("lobbyManage:removeName", {
              name: kk
            }),
            disabled: Ck,
            onClick: () => {
              Sk(kk, "remove")
            },
            children: (0, qk.jsx)(Kk.c, {
              name: "xmark"
            })
          })]
        }, kk))), (0, qk.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, qk.jsx)(ak.c, {
            domRef: wk,
            placeholderText: Tk("lobbyManage:namePlaceholder"),
            ariaLabel: Tk("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: kk => {
              Gk(kk)
            },
            onEnter: Vk
          }), (0, qk.jsx)(ck.g, {
            className: "SmallTextLight",
            disabled: Ck || "" === ik.trim(),
            onClick: Vk,
            children: Tk("lobbyManage:addHere")
          })]
        })]
      })
    }
    const ie = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function Ge(kk, ek) {
      return ie.map((Ck => {
        let {
          group: Xk,
          title: Sk
        } = Ck;
        const Tk = kk.filter((kk => kk.group === Xk && void 0 === kk.parent)).map((Ck => {
          const Xk = !0 === ek(Ck) ? kk.filter((kk => kk.parent === Ck.key)) : [];
          return {
            rule: Ck,
            children: Xk
          }
        }));
        return {
          group: Xk,
          title: Sk,
          items: Tk
        }
      }))
    }

    function Ve(kk) {
      return kk.flatMap((kk => {
        let {
          items: ek
        } = kk;
        return ek.flatMap((kk => {
          let {
            rule: ek,
            children: Ck
          } = kk;
          return [ek, ...Ck]
        }))
      }))
    }

    function Ye(kk) {
      let {
        manage: ek,
        rowsShown: Ck
      } = kk;
      const {
        t: Tk
      } = (0, dk.D)(), wk = (0, Pk.i)("hiddenPlayerNames"), {
        rules: ik
      } = ek.state, Vk = (0, Gk.f)(), Yk = kk => {
        const ek = Vk.get(kk.key);
        return void 0 === ek ? kk.value : ek
      }, uk = Ge(ik, Yk), [Kk] = (0, Xk.useState)((() => Ve(uk).map((kk => kk.key)))), Qk = Ck === 1 / 0 ? null : new Set(Kk.slice(0, Ck)), Jk = kk => null === Qk || Qk.has(kk.key), {
        hold: ck
      } = Vk, Ak = (0, Xk.useCallback)(((kk, Ck) => {
        (0, Sk.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: kk.key
        });
        const Xk = ek.send({
          type: "setRule",
          key: kk.key,
          value: Ck
        }, `rule:${kk.key}`);
        return ck(kk.key, Ck, Xk), Xk
      }), [ek, ck]), yk = (0, Xk.useCallback)(((kk, Ck, Xk) => {
        (0, Sk.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: kk.key
        }), ek.send({
          type: "ruleAction",
          key: kk.key,
          ...void 0 === Ck ? {} : {
            arg: Ck
          },
          ...void 0 === Xk ? {} : {
            op: Xk
          }
        }, `rule:${kk.key}`, void 0 === Xk ? Tk("lobbyManage:setJustNow") : void 0)
      }), [ek, Tk]), Uk = kk => {
        const Ck = `rule:${kk.key}`;
        return (0, qk.jsx)(Te, {
          rule: kk,
          value: Yk(kk),
          status: ek.statusOf(Ck),
          pending: ek.isPending(Ck),
          hiddenNames: wk,
          uB: Ak,
          onAction: yk
        }, kk.key)
      };
      return (0, qk.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: uk.map((kk => {
          let {
            group: ek,
            title: Ck,
            items: Sk
          } = kk;
          const wk = Sk.filter((kk => {
            let {
              rule: ek
            } = kk;
            return Jk(ek)
          }));
          return 0 === wk.length ? null : (0, qk.jsxs)(Xk.Fragment, {
            children: [(0, qk.jsx)(xk.e, {
              label: Tk(Ck)
            }), wk.map((kk => {
              let {
                rule: ek,
                children: Ck
              } = kk;
              return 0 === Ck.length ? Uk(ek) : (0, qk.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Uk(ek), Ck.filter(Jk).map(Uk)]
              }, ek.key)
            }))]
          }, ek)
        }))
      })
    }
    var de = Ck(39885),
      ue = Ck(39883);

    function Ke(kk) {
      let {
        sectionRef: ek,
        held: Ck,
        heading: Xk,
        children: Sk
      } = kk;
      return (0, qk.jsxs)("section", {
        ref: ek,
        className: "ScrollSection",
        "data-pad-initial-area": Ck || void 0,
        children: [Xk && (0, qk.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": Ck || void 0,
          "data-pad-unavailable": Ck || void 0,
          children: (0, qk.jsx)(xk.e, {
            label: Xk
          })
        }), Sk]
      })
    }
    var Qe = Ck(45272);
    const Je = {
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
      Pe = 5,
      xe = (0, Xk.memo)((function(kk) {
        let {
          page: ek,
          manage: Ck,
          leaderboard: Sk,
          focusRequest: Tk,
          onFocused: wk,
          ruleRowsShown: ik
        } = kk;
        return "leaderboard" === ek ? (0, qk.jsx)(Xk.Suspense, {
          fallback: (0, qk.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, qk.jsx)(Qk.b, {})
          }),
          children: Sk
        }) : "joining" === ek ? (0, qk.jsx)(Fk, {
          manage: Ck
        }) : "rules" === ek ? (0, qk.jsx)(Ye, {
          manage: Ck,
          rowsShown: ik
        }) : (0, qk.jsx)(Dk, {
          manage: Ck,
          focusRequest: Tk,
          onFocused: wk
        })
      }));

    function ce(kk) {
      let {
        page: ek
      } = kk;
      const {
        t: Ck
      } = (0, dk.D)(), Xk = Je[ek];
      return (0, qk.jsxs)(qk.Fragment, {
        children: [(0, qk.jsx)(Kk.c, {
          name: Xk.icon
        }), " ", Ck(Xk.title)]
      })
    }

    function Ae(kk) {
      var ek;
      const {
        t: Ck
      } = (0, dk.D)(), {
        pages: Tk,
        landing: wk
      } = kk, ik = (0, Xk.useRef)(null), Gk = (0, Xk.useRef)(null), Vk = (0, Xk.useRef)(null), [Kk] = (0, Xk.useState)(null !== (ek = null === wk || void 0 === wk ? void 0 : wk.page) && void 0 !== ek ? ek : null), Qk = null !== Kk && Tk.includes(Kk) ? [Kk, ...Tk.filter((kk => kk !== Kk))] : Tk, [Pk] = (0, Xk.useState)((() => {
        const ek = Ve(Ge(kk.manage.state.rules, (kk => kk.value)));
        return Math.max(1, Math.ceil(ek.length / Pe))
      })), xk = Qk.flatMap((kk => "rules" === kk ? Array(Pk).fill(kk) : [kk])), ck = function(kk, ek) {
        const [Ck, Sk] = (0, Xk.useState)(kk), Tk = Ck >= ek;
        return Tk && Ck !== 1 / 0 && Sk(1 / 0), (0, Xk.useLayoutEffect)((() => {
          if (Tk) return;
          let kk = !0;
          return (0, Jk.g)().then((() => {
            kk && Sk((kk => kk + 1))
          })), () => {
            kk = !1
          }
        }), [Ck, Tk]), Tk ? 1 / 0 : Ck
      }(1, xk.length), Ak = xk.slice(0, ck), yk = new Set(Ak), Uk = ck < xk.length, Rk = Uk ? Ak.filter((kk => "rules" === kk)).length * Pe : 1 / 0, lk = (0, Xk.useRef)(kk.focusRequest);
      lk.current = kk.focusRequest;
      const pk = (0, Qe.e)({
          pages: Tk,
          bodyRef: ik,
          innerRef: Gk,
          tabsRef: Vk,
          mountedCount: ck,
          lastMounted: Uk ? xk[ck - 1] : null,
          placeFocused: kk => {
            const ek = document.activeElement,
              Ck = lk.current,
              Xk = null === Ck ? null : kk.querySelector(`[data-lobby-manage-row="${CSS.escape(Ck.name)}"]`);
            return !!(ek instanceof HTMLElement && null !== Xk && void 0 !== Xk && Xk.contains(ek)) && (ek.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        nk = kk => {
          (0, Sk.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: kk
          }), pk.jumpTo(kk)
        };
      (0, Xk.useLayoutEffect)((() => {
        null !== wk && Tk.includes(wk.page) && nk(wk.page)
      }), [null === wk || void 0 === wk ? void 0 : wk.seq]);
      const {
        onFocused: fk
      } = kk, {
        placeHeld: Zk
      } = pk, ak = (0, Xk.useCallback)((kk => {
        Zk(), fk(kk)
      }), [fk]);
      return (0, qk.jsx)(ue.b, {
        children: (0, qk.jsxs)("div", {
          ref: ik,
          className: "LobbyManage",
          ...pk.scrollerProps,
          children: [Tk.length > 1 && (0, qk.jsx)(de.e, {
            tabs: Tk.map((kk => ({
              value: kk,
              icon: Je[kk].icon,
              label: Ck(Je[kk].title)
            }))),
            value: pk.lit,
            ariaLabel: Ck("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: nk,
            rowRef: Vk
          }), (0, qk.jsx)(uk.c, {}), (0, qk.jsx)("div", {
            ref: Gk,
            className: Yk()("ScrollSections", {
              Staging: Uk
            }),
            children: Tk.filter((kk => yk.has(kk))).map((ek => (0, qk.jsx)(Ke, {
              sectionRef: pk.sectionRef(ek),
              held: ek === pk.held,
              heading: Tk.length > 1 && (0, qk.jsx)(ce, {
                page: ek
              }),
              children: (0, qk.jsx)(xe, {
                page: ek,
                manage: kk.manage,
                leaderboard: kk.leaderboard,
                focusRequest: kk.focusRequest,
                onFocused: ak,
                ruleRowsShown: "rules" === ek ? Rk : 1 / 0
              })
            }, ek)))
          })]
        })
      })
    }

    function ye(kk) {
      return void 0 === (null === kk || void 0 === kk ? void 0 : kk.page) ? null : {
        page: kk.page,
        seq: kk.seq
      }
    }

    function Ue(kk) {
      let {
        leaderboard: ek
      } = kk;
      const Ck = (0, Gk.b)(),
        Vk = (0, ik.g)((0, Tk.e)()),
        Yk = (0, wk.h)(),
        [dk, uk] = (0, Xk.useState)((() => ye(Yk))),
        [Kk, Qk] = (0, Xk.useState)(null);
      return (0, Xk.useEffect)((() => {
        null === Yk && (0, Sk.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Xk.useEffect)((() => {
        null !== Yk && (uk((kk => (null === kk || void 0 === kk ? void 0 : kk.seq) === Yk.seq ? kk : ye(Yk))), void 0 !== Yk.focusName && "players" === Yk.page ? Qk({
          name: Yk.focusName,
          seq: Yk.seq
        }) : (0, wk.e)(Yk.seq))
      }), [null === Yk || void 0 === Yk ? void 0 : Yk.seq]), null === Ck ? null : (0, qk.jsx)(Ae, {
        pages: (0, ik.d)(Ck.state, Vk),
        manage: Ck,
        leaderboard: ek,
        focusRequest: Kk,
        onFocused: wk.e,
        landing: dk
      })
    }
  },
  43022: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      e: () => Gk
    });
    var Xk = Ck(2043),
      Sk = Ck(2792),
      Tk = Ck(2756);
    const wk = 1e4;
    let ik = 0;

    function Gk(kk) {
      const ek = ++ik;
      return new Promise((Ck => {
        const ik = ek => {
            Gk(), clearTimeout(Vk), !1 === (null === ek || void 0 === ek ? void 0 : ek.ok) && (0, Xk.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: kk.type
            }), Ck(ek)
          },
          Gk = Sk.c.subscribe("lobbyManage", (kk => {
            const Ck = function(kk, ek) {
              var Ck;
              return null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.results.find((kk => kk.requestId === ek))) && void 0 !== Ck ? Ck : null
            }(kk, ek);
            null !== Ck && ik(Ck)
          })),
          Vk = setTimeout((() => {
            ik(null)
          }), wk);
        Tk.gameBridge.send("lobbyManage", {
          ...kk,
          requestId: ek
        })
      }))
    }
    const Vk = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Yk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gk;
        this.onChange = kk, this.sendAction = ek, this.pending = new Map, this.statuses = new Map
      }
      send(kk, ek, Ck) {
        var Xk;
        return this.statuses.delete(ek), this.pending.set(ek, (null !== (Xk = this.pending.get(ek)) && void 0 !== Xk ? Xk : 0) + 1), this.sendAction(kk).then((kk => {
          var Xk;
          const Sk = null !== kk && void 0 !== kk ? kk : {
              requestId: -1,
              ok: !1,
              message: Vk
            },
            Tk = (null !== (Xk = this.pending.get(ek)) && void 0 !== Xk ? Xk : 1) - 1;
          Tk > 0 ? this.pending.set(ek, Tk) : this.pending.delete(ek);
          const wk = !Sk.ok || Sk.message.length > 0 ? Sk.message : null === Ck ? null : [Ck];
          return null !== wk && this.statuses.set(ek, {
            ok: Sk.ok,
            text: wk,
            until: Date.now() + 4e3
          }), this.onChange(), Sk
        }))
      }
      show(kk, ek) {
        this.statuses.set(kk, {
          ...ek,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(kk) {
        for (const [ek, Ck] of this.statuses) Ck.until <= kk && this.statuses.delete(ek)
      }
      nextDeadline() {
        let kk = null;
        for (const Ck of this.statuses.values()) {
          var ek;
          kk = Math.min(null !== (ek = kk) && void 0 !== ek ? ek : 1 / 0, Ck.until)
        }
        return kk
      }
      statusOf(kk, ek) {
        const Ck = this.statuses.get(kk);
        return !Ck || Ck.until <= ek ? null : {
          ok: Ck.ok,
          text: Ck.text
        }
      }
      isPending(kk) {
        return this.pending.has(kk)
      }
    }
  },
  43409: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      f: () => wk
    });
    var Xk = Ck(156),
      Sk = Ck(1510);

    function Tk(kk, ek, Ck) {
      return ek.map((ek => {
        if ("string" === typeof ek) return ek;
        const Xk = "str" in ek ? ek.str : ek;
        return "string" === typeof Xk ? Xk : "entityName" in Xk ? Xk.entityName : "translationKey" in Xk ? kk(Xk.translationKey, (0, Sk.s)(Xk.params, Ck)) : ""
      })).join("")
    }

    function wk(kk, ek, Ck, Tk, wk) {
      return wk - Tk < 6e4 ? kk(`${Ck}JustNow`) : kk(Ck, {
        time: (0, Xk.X)((0, Sk.r)(ek, Ck), Tk, wk)
      })
    }
  },
  43025: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      g: () => dk,
      i: () => Yk,
      m: () => Vk,
      n: () => wk,
      p: () => Xk,
      t: () => Tk
    });
    const Xk = 2;

    function Sk(kk, ek, Ck) {
      const Xk = kk.filter((kk => kk.name !== ek)),
        Sk = Xk.filter((kk => "none" === kk.role)).sort(((kk, ek) => ek.at - kk.at)),
        Tk = Xk.filter((kk => "none" !== kk.role)).sort(((kk, ek) => Ck.indexOf(kk.role) - Ck.indexOf(ek.role) || ek.at - kk.at));
      return [...kk.some((kk => kk.name === ek)) && null !== ek ? [ek] : [], ...[...Sk, ...Tk].map((kk => kk.name))]
    }

    function Tk(kk, ek) {
      const Ck = kk.banned.map((kk => kk.name)),
        Xk = new Set(Ck);
      return {
        here: Sk(kk.here, ek, kk.roles.map((kk => kk.role))),
        away: kk.away.filter((kk => !Xk.has(kk.name))).map((kk => kk.name)),
        banned: Ck
      }
    }

    function wk(kk, ek, Ck) {
      const Xk = new Set([...kk.here, ...kk.away, ...kk.banned]),
        Sk = Tk(ek, Ck),
        wk = ek => {
          const Ck = Sk[ek].filter((kk => !Xk.has(kk)));
          for (const kk of Ck) Xk.add(kk);
          return [...kk[ek], ...Ck]
        };
      return {
        here: wk("here"),
        away: wk("away"),
        banned: wk("banned")
      }
    }

    function ik(kk, ek) {
      const Ck = kk.here.find((kk => kk.name === ek));
      if (Ck) return {
        section: "here",
        player: Ck
      };
      const Xk = kk.banned.find((kk => kk.name === ek));
      if (Xk) return {
        section: "banned",
        bannedAt: Xk.at
      };
      const Sk = kk.away.find((kk => kk.name === ek));
      return Sk ? {
        section: "away",
        player: Sk
      } : {
        section: "gone"
      }
    }
    const Gk = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Vk(kk) {
      const ek = kk.can.roles.filter((ek => "none" !== ek || "none" !== kk.role));
      return ek.some((ek => ek !== kk.role)) ? ek : []
    }

    function Yk(kk, ek) {
      if ("banned" === kk.section) return {
        ...Gk,
        unban: !0
      };
      if ("gone" === kk.section) return Gk;
      const {
        player: Ck
      } = kk, Xk = "here" === kk.section, Sk = Vk(Ck), Tk = Xk && ek && null !== Ck.gamemode && Ck.can.gamemode;
      return {
        gamemode: Tk,
        roles: Sk,
        fixedRole: 0 !== Sk.length || "none" === Ck.role && !Tk ? null : Ck.role,
        kick: Xk && Ck.can.kick,
        ban: Ck.can.ban,
        unban: !1
      }
    }

    function dk(kk, ek) {
      return kk.here.filter((kk => kk.name !== ek && "none" === kk.role && kk.can.kick)).length
    }
  },
  43242: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      f: () => ik
    });
    var Xk = Ck(62),
      Sk = Ck(4762),
      Tk = Ck(43022);

    function wk() {
      const kk = (0, Sk.i)("lobbyManage"),
        [ek, Ck] = (0, Xk.useReducer)((kk => kk + 1), 0),
        [wk] = (0, Xk.useState)((() => new Tk.b(Ck)));
      return (0, Xk.useEffect)((() => {
        const kk = wk.nextDeadline();
        if (null === kk) return;
        const ek = setTimeout((() => {
          wk.expire(Date.now()), Ck()
        }), Math.max(0, kk - Date.now()));
        return () => {
          clearTimeout(ek)
        }
      })), (0, Xk.useMemo)((() => null === kk ? null : {
        state: kk,
        send: (kk, ek, Xk) => {
          const Sk = wk.send(kk, ek, null !== Xk && void 0 !== Xk ? Xk : null);
          return Ck(), Sk
        },
        statusOf: kk => wk.statusOf(kk, Date.now()),
        showStatus: (kk, ek) => {
          wk.show(kk, ek)
        },
        isPending: kk => wk.isPending(kk)
      }), [kk, ek, wk])
    }

    function ik() {
      const [kk, ek] = (0, Xk.useState)(new Map);
      return {
        get: ek => kk.get(ek),
        hold: (0, Xk.useCallback)(((kk, Ck, Xk) => {
          ek((ek => new Map(ek).set(kk, Ck))), Xk.then((() => {
            ek((ek => {
              const Ck = new Map(ek);
              return Ck.delete(kk), Ck
            }))
          }))
        }), [])
      }
    }
  },
  45272: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(62);

    function Sk(kk) {
      let {
        pages: ek,
        bodyRef: Ck,
        innerRef: Sk,
        tabsRef: Tk,
        mountedCount: wk,
        lastMounted: ik,
        placeFocused: Gk
      } = kk;
      const Vk = (0, Xk.useRef)(new Map),
        [Yk, dk] = (0, Xk.useState)(null),
        uk = (0, Xk.useRef)(Yk),
        Kk = (0, Xk.useRef)(0),
        [Qk, Jk] = (0, Xk.useState)(ek[0]),
        Pk = null !== Yk && void 0 !== Yk ? Yk : ek.includes(Qk) ? Qk : ek[0],
        xk = (0, Xk.useRef)(Gk);
      xk.current = Gk;
      const ck = kk => {
          uk.current = kk, dk(kk)
        },
        Ak = kk => {
          var ek;
          const Xk = Ck.current,
            Sk = Vk.current.get(kk);
          void 0 !== Sk && (!0 !== (null === (ek = xk.current) || void 0 === ek ? void 0 : ek.call(xk, Sk)) && (null === Sk.previousElementSibling ? Xk.scrollTop = 0 : Sk.scrollIntoView({
            block: "start"
          })), Kk.current = Xk.scrollTop)
        },
        yk = () => {
          null !== uk.current && Ak(uk.current)
        },
        Uk = () => {
          const kk = Ck.current,
            Xk = kk.getBoundingClientRect().top,
            Sk = ek.map((kk => {
              var ek, Ck;
              return (null !== (ek = null === (Ck = Vk.current.get(kk)) || void 0 === Ck ? void 0 : Ck.getBoundingClientRect().top) && void 0 !== ek ? ek : 1 / 0) - Xk
            })),
            Tk = null === ik && kk.scrollTop + kk.clientHeight >= kk.scrollHeight - 1;
          Jk(ek[function(kk, ek) {
            if (ek) return kk.length - 1;
            const Ck = kk.findLastIndex((kk => kk <= 1));
            return Math.max(0, Ck)
          }(Sk, Tk)])
        },
        Rk = () => {
          null !== uk.current && (ck(null), Uk())
        };
      (0, Xk.useLayoutEffect)((() => {
        null === uk.current || ek.includes(uk.current) || Rk()
      })), (0, Xk.useLayoutEffect)((() => {
        const kk = uk.current;
        null !== kk && (null === ik || ek.indexOf(ik) < ek.indexOf(kk)) && Ak(kk)
      }), [wk]), (0, Xk.useEffect)((() => {
        const kk = new ResizeObserver(yk);
        return kk.observe(Ck.current), kk.observe(Sk.current), () => {
          kk.disconnect()
        }
      }), []);
      const lk = (0, Xk.useRef)(new Map);
      return {
        lit: Pk,
        held: Yk,
        jumpTo: kk => {
          ck(kk), Ak(kk)
        },
        placeHeld: yk,
        sectionRef: kk => {
          let ek = lk.current.get(kk);
          return void 0 === ek && (ek = ek => {
            ek ? Vk.current.set(kk, ek) : Vk.current.delete(kk)
          }, lk.current.set(kk, ek)), ek
        },
        scrollerProps: {
          onScroll: () => {
            null === uk.current ? Uk() : Math.abs(Ck.current.scrollTop - Kk.current) > 1 && Rk()
          },
          onClick: kk => {
            var ek;
            null !== (ek = Tk.current) && void 0 !== ek && ek.contains(kk.target) || Rk()
          },
          onFocus: kk => {
            var ek;
            const Ck = null === uk.current ? null : Vk.current.get(uk.current);
            !Ck || Ck.contains(kk.target) || null !== (ek = Tk.current) && void 0 !== ek && ek.contains(kk.target) || Rk()
          }
        }
      }
    }
  },
  43148: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => dk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(2391),
      ik = Ck(2007),
      Gk = Ck(2019),
      Vk = Ck(1917),
      Yk = Ck(1402);

    function dk(kk) {
      let {
        label: ek,
        icon: Ck,
        placeholder: Sk,
        onSubmit: dk
      } = kk;
      const uk = (0, Xk.useRef)(null),
        [Kk, Qk] = (0, Xk.useState)(""),
        [Jk, Pk] = (0, Xk.useState)("Enter"),
        [xk, ck] = (0, Xk.useState)(null);
      (0, Xk.useEffect)((() => {
        if ("Success" !== Jk && "Error" !== Jk) return;
        const kk = setTimeout((() => {
          "Success" === Jk && uk.current && (uk.current.value = "", Qk("")), Pk("Enter")
        }), "Success" === Jk ? 1e3 : 4e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Jk]);
      const Ak = () => {
        const kk = Kk.trim();
        "" !== kk && "Enter" === Jk && (Pk("Loading"), dk(kk).then((kk => {
          uk.current && ("error" in kk ? null === kk.error ? Pk("Enter") : (ck(kk.error), Pk("Error")) : Pk("Success"))
        })))
      };
      return (0, Yk.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: kk => {
          kk.target === uk.current && "Escape" !== kk.key && kk.stopPropagation()
        },
        children: [(0, Yk.jsxs)("div", {
          className: Tk()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Jk}`),
          children: ["Loading" === Jk && (0, Yk.jsx)(Gk.b, {}), "Success" === Jk && (0, Yk.jsx)(Vk.c, {
            name: "check"
          }), "Error" === Jk && xk]
        }), (0, Yk.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Yk.jsx)(wk.c, {
            className: "PlayerSearchInput",
            domRef: uk,
            maxLength: 32,
            placeholderText: Sk,
            ariaLabel: Sk,
            stopPropagation: !1,
            onValueChange: kk => {
              Qk(kk)
            },
            onEnter: Ak
          }), (0, Yk.jsxs)(ik.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Jk || "" === Kk.trim(),
            onClick: Ak,
            children: [(0, Yk.jsx)(Vk.c, {
              name: Ck
            }), " ", ek]
          })]
        })]
      })
    }
  },
  43133: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => dk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(1917),
      Gk = Ck(1402);
    const Vk = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Yk = ["unlisted", "public", "whitelist", "private"];

    function dk(kk) {
      let {
        visibility: ek,
        onPick: Ck
      } = kk;
      const {
        t: Sk
      } = (0, wk.D)(), dk = (0, Xk.useRef)([]);
      return (0, Gk.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Sk("worldSocial:whoCanJoin"),
        children: Yk.map(((kk, Xk) => {
          const wk = kk === ek;
          return (0, Gk.jsxs)("button", {
            ref: kk => {
              dk.current[Xk] = kk
            },
            type: "button",
            className: Tk()("WorldSocialTile", {
              WorldSocialTileSelected: wk
            }),
            "aria-pressed": wk,
            tabIndex: wk ? 0 : -1,
            onKeyDown: kk => {
              ((kk, ek) => {
                const Ck = "ArrowRight" === kk.key || "ArrowDown" === kk.key ? 1 : "ArrowLeft" === kk.key || "ArrowUp" === kk.key ? -1 : 0;
                var Xk;
                0 !== Ck && (kk.preventDefault(), null === (Xk = dk.current[(ek + Ck + Yk.length) % Yk.length]) || void 0 === Xk || Xk.focus())
              })(kk, Xk)
            },
            onClick: () => {
              Ck(kk)
            },
            children: [(0, Gk.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Gk.jsx)(ik.c, {
                name: Vk[kk]
              })
            }), (0, Gk.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Gk.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Sk(`worldSocial:${kk}`)
              }), (0, Gk.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Sk(`worldSocial:${kk}Description`)
              })]
            })]
          }, kk)
        }))
      })
    }
  },
  43140: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik
    });
    var Xk = Ck(1510),
      Sk = Ck(6028),
      Tk = Ck(7495),
      wk = Ck(1402);

    function ik(kk) {
      let {
        pd: ek,
        children: Ck,
        ...ik
      } = kk;
      const {
        t: Gk
      } = (0, Xk.D)();
      return (0, wk.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          ek.onChange(!ek.on)
        },
        children: (0, wk.jsx)(Sk.g, {
          ...ik,
          opensProfileCard: !1,
          children: (0, wk.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: kk => {
              kk.stopPropagation()
            },
            children: [Ck, (0, wk.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, wk.jsx)(Tk.b, {
                checked: ek.on,
                disabled: !1,
                ariaLabel: Gk("worldSocial:letJoin", {
                  playerName: ik.playerSocialPreview.name
                }),
                onChange: kk => {
                  ek.onChange(kk.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  43130: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ck
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(2278),
      Gk = Ck(116),
      Vk = Ck(21),
      Yk = Ck(2043),
      dk = Ck(6077),
      uk = Ck(7410),
      Kk = Ck(39969),
      Qk = Ck(2007),
      Jk = Ck(1917),
      Pk = Ck(1579),
      xk = Ck(1402);

    function ck(kk) {
      let {
        worldCode: ek,
        message: Ck,
        discordInvite: Sk,
        pending: ck
      } = kk;
      const {
        t: Ak
      } = (0, wk.D)(), {
        isTouchScreen: yk
      } = (0, Vk.r)(["isTouchScreen"]), [Uk] = (0, Xk.useState)(yk), Rk = Gk.featureFlags.canUseInviteLinks || (0, dk.d)(), lk = (0, Kk.j)(Rk && null === Ck), [pk, nk] = (0, dk.k)(), fk = (0, Xk.useRef)(null);
      if (null !== Ck) return (0, xk.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, xk.jsx)(Jk.c, {
          name: "lock"
        }), (0, xk.jsx)("span", {
          children: Ck
        })]
      });
      const Zk = Rk ? lk : ek,
        ak = Uk && Rk && (0, dk.e)(),
        qk = kk => {
          null !== Zk && (0, dk.g)(Zk, {
            useShareSheet: kk,
            shareText: Ak("socialBar:worldLinkShareText"),
            onOutcome: kk => {
              if ((0, Yk.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== kk || Rk ? kk : "code"
                }), "copied" === kk) nk();
              else if ("failed" === kk) {
                var ek;
                null === (ek = fk.current) || void 0 === ek || ek.focus(), ik.i.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, xk.jsxs)("div", {
        className: Tk()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: ak
        }),
        children: [!Rk && (0, xk.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Ak("worldSocial:worldCode")
        }), (0, xk.jsx)(Pk.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: fk,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== Zk && void 0 !== Zk ? Zk : "",
          "aria-label": Ak(Rk ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: kk => {
            kk.currentTarget.select()
          }
        }), (0, xk.jsxs)(Qk.d, {
          className: "WorldSocialCopy",
          disabled: ck || null === Zk,
          onClick: () => {
            qk(!1)
          },
          children: [(0, xk.jsx)(Jk.c, {
            name: pk ? "check" : "copy"
          }), " ", Ak(pk ? "general:copied" : "general:copy")]
        }), Sk && (0, xk.jsxs)(Qk.d, {
          className: "WorldSocialCopy",
          disabled: ck,
          onClick: uk.openDiscordInvite,
          children: [(0, xk.jsx)(Jk.c, {
            name: "user-plus"
          }), " ", Ak("general:invite")]
        }), ak && (0, xk.jsxs)(Qk.d, {
          className: "WorldSocialShare",
          disabled: ck || null === Zk,
          onClick: () => {
            qk(!0)
          },
          children: [(0, xk.jsx)(Jk.c, {
            name: "up-from-bracket"
          }), " ", Ak("worldSocial:share")]
        })]
      })
    }
  },
  43138: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Kk,
      d: () => uk,
      g: () => dk
    });
    var Xk = Ck(413),
      Sk = Ck(1510),
      Tk = Ck(2261),
      wk = Ck(6028),
      ik = Ck(5535),
      Gk = Ck(2007),
      Vk = Ck(43140),
      Yk = Ck(1402);

    function dk(kk, ek) {
      var Ck;
      return {
        isError: !1,
        name: kk,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== ek && void 0 !== ek ? ek : {},
        nameColour: null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.nameColour) && void 0 !== Ck ? Ck : Xk.d,
        location: {
          status: "offline"
        }
      }
    }

    function uk(kk) {
      let {
        player: ek,
        isFriend: Ck = !1,
        status: Xk,
        showLocation: Gk = void 0 === Xk,
        pd: dk,
        onSendFriendRequest: uk,
        actions: Kk,
        zIndex: Qk
      } = kk;
      const {
        t: Jk
      } = (0, Sk.D)();
      let Pk = Xk;
      null !== dk && void 0 !== dk && dk.on && (Pk = (0, Yk.jsxs)(Yk.Fragment, {
        children: [null !== Xk && void 0 !== Xk ? Xk : (0, Yk.jsx)(ik.e, {
          socialPreview: ek
        }), (0, Yk.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Jk("worldSocial:canJoin")]
        })]
      }));
      const xk = {
        playerSocialPreview: ek,
        isFriend: Ck,
        hideFriendBadge: !0,
        onFriendRemoved: Ck ? kk => {
          Tk.e.removeFriendFromState(kk)
        } : void 0,
        status: Pk,
        showLocation: Gk,
        onSendFriendRequest: uk,
        zIndex: Qk
      };
      return dk ? (0, Yk.jsx)(Vk.d, {
        ...xk,
        pd: dk,
        children: Kk
      }) : (0, Yk.jsx)(wk.g, {
        ...xk,
        opensProfileCard: !1,
        children: Kk || void 0
      })
    }

    function Kk(kk) {
      let {
        row: ek,
        pd: Ck,
        canInvite: Xk,
        pending: Tk,
        invited: wk,
        onInvite: ik,
        zIndex: Vk
      } = kk;
      const {
        t: dk
      } = (0, Sk.D)(), Kk = "online" === ek.place ? Gk.d : Gk.g;
      return (0, Yk.jsx)(uk, {
        player: ek.friend,
        isFriend: !0,
        status: "here" === ek.place ? dk("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        pd: Ck,
        zIndex: Vk,
        actions: Xk && (0, Yk.jsx)(Kk, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Tk || wk,
          onClick: ik,
          ariaLabel: `${dk("worldSocial:invite")} ${ek.friend.name}`,
          children: dk(wk ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  43119: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk,
      f: () => Gk,
      j: () => Kk
    });
    var Xk = Ck(62),
      Sk = Ck(3259),
      Tk = Ck(2792),
      wk = Ck(1420),
      ik = Ck(2278);

    function Gk(kk) {
      const ek = {
        lobbyName: kk,
        answer: null,
        response: Sk.d.getSocialSettings(kk)
      };
      return ek.response.then((kk => {
        ek.answer = kk
      })), ek
    }
    const Vk = new Map;

    function Yk(kk) {
      Vk.set(kk.lobbyName, kk)
    }
    const dk = new Map;

    function uk() {
      var kk, ek;
      return null !== (kk = null === (ek = wk.userContextManager.peekCurrentUserContextOwner()) || void 0 === ek ? void 0 : ek.whamm) && void 0 !== kk ? kk : null
    }

    function Kk(kk) {
      const [ek] = (0, Xk.useState)((() => function(kk) {
        var ek;
        const Ck = null !== (ek = Vk.get(kk)) && void 0 !== ek ? ek : null;
        return null !== Ck && void 0 !== Ck && Ck.answer && "error" in Ck.answer ? null : Ck
      }(kk))), [Ck] = (0, Xk.useState)((() => function(kk, ek) {
        if (null !== ek && void 0 !== ek && ek.answer && "settings" in ek.answer) return {
          settings: ek.answer.settings,
          cached: !1
        };
        const Ck = function(kk) {
          var ek;
          if (!kk) return null;
          const Ck = "owner" === kk.you.role || "coOwner" === kk.you.role;
          return {
            visibility: kk.visibility,
            canManage: Ck,
            whitelist: Ck ? [...null !== (ek = kk.whitelist) && void 0 !== ek ? ek : []] : []
          }
        }(Tk.c.get("lobbyManage"));
        if (Ck) return {
          settings: Ck,
          cached: !1
        };
        const Xk = dk.get(kk),
          Sk = uk(),
          wk = Xk && null !== Sk && Xk.account === Sk && !Xk.settings.canManage ? Xk.settings : null;
        return {
          settings: wk,
          cached: null !== wk
        }
      }(kk, ek))), [wk, Gk] = (0, Xk.useState)(Ck.settings), [Yk, Kk] = (0, Xk.useState)(null === Ck.settings || Ck.cached), [Qk, Jk] = (0, Xk.useState)(!0), Pk = (0, Xk.useRef)(wk);
      Pk.current = wk;
      const xk = (0, Xk.useRef)(Ck.cached),
        ck = (0, Xk.useRef)(0),
        Ak = (0, Xk.useRef)(0),
        yk = (0, Xk.useRef)(!1),
        Uk = (0, Xk.useRef)(!0),
        Rk = (0, Xk.useCallback)(((ek, Ck) => {
          xk.current = !1, null !== Ck && Ck === uk() && dk.set(kk, {
            account: Ck,
            settings: ek
          })
        }), [kk]),
        lk = (0, Xk.useCallback)((async ek => {
          const Ck = ++ck.current,
            Xk = uk(),
            Tk = await (null !== ek && void 0 !== ek ? ek : Sk.d.getSocialSettings(kk));
          Uk.current && Ck === ck.current && (Jk(!1), Kk(!1), "error" in Tk ? xk.current && (xk.current = !1, dk.delete(kk), Pk.current = null, Gk(null)) : (Rk(Tk.settings, Xk), Gk(Tk.settings)))
        }), [kk, Rk]),
        pk = (0, Xk.useCallback)((() => {
          Jk(!0), lk()
        }), [lk]),
        nk = (0, Xk.useCallback)((() => {
          Ak.current > 0 ? yk.current = !0 : lk()
        }), [lk]);
      (0, Xk.useEffect)((() => (Uk.current = !0, Vk.delete(kk), Jk(!0), lk(null === ek || void 0 === ek ? void 0 : ek.response), () => {
        Uk.current = !1
      })), [lk, kk, ek]);
      const fk = kk => {
        ck.current++, xk.current = !1, Jk(!1), Kk(!1), Pk.current = kk, Gk(kk)
      };
      return {
        settings: wk,
        unconfirmed: Yk,
        loading: Qk,
        retry: pk,
        refresh: nk,
        change: async function(ek, Ck) {
          let {
            quiet: Xk = !1,
            onAnswer: Tk
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const wk = Pk.current;
          if (null === wk) return !1;
          const Gk = uk();
          fk(Ck(wk)), Ak.current > 0 && (yk.current = !0), Ak.current++;
          const Vk = await Sk.d.setSocialSettings(kk, ek);
          Ak.current--;
          const Yk = !("error" in Vk);
          if (!Uk.current) return Yk;
          if (null === Tk || void 0 === Tk || Tk(Vk), Xk);
          else if ("error" in Vk) ik.i.showMessage({
            translationKey: Vk.error
          });
          else
            for (const kk of Vk.notFound) ik.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: kk
              }
            });
          if (Ak.current > 0) return Yk;
          const dk = yk.current;
          return yk.current = !1, !dk && "settings" in Vk ? (Rk(Vk.settings, Gk), fk(Vk.settings)) : (dk || fk(wk), lk()), Yk
        }
      }
    }
  },
  43121: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      const Ck = ek.toLowerCase();
      for (const Xk of kk)
        if (Xk.toLowerCase() === Ck) return !0;
      return !1
    }

    function Sk(kk, ek, Ck) {
      const Sk = [],
        Tk = [],
        wk = [];
      for (const ik of kk) !ik.isError && ik.name && ("inGame" === ik.location.status && ik.location.inLobbyName === ek || Xk(Ck, ik.name) ? Tk.push({
        friend: ik,
        place: "here"
      }) : "offline" === ik.location.status ? wk.push({
        friend: ik,
        place: "offline"
      }) : Sk.push({
        friend: ik,
        place: "online"
      }));
      return [...Sk, ...Tk, ...wk]
    }

    function Tk(kk, ek, Ck) {
      const Sk = [],
        Tk = kk.flatMap((kk => "here" === kk.place ? [kk.friend.name] : []));
      for (const wk of [...Tk, ...ek]) Xk(Sk, wk) || Xk(Ck, wk) || Sk.push(wk);
      return Sk
    }

    function wk(kk, ek) {
      return null === kk || void 0 === kk || !kk.canManage || Xk(kk.whitelist, ek) ? "none" : "whitelist" === kk.visibility ? "required" : "quiet"
    }

    function ik(kk) {
      if (null === kk) return !0;
      const {
        visibility: ek
      } = kk;
      return "public" === ek || "unlisted" === ek || "whitelist" === ek && kk.canManage
    }

    function Gk(kk, ek, Ck) {
      if (Ck) {
        const Ck = ek.filter((ek => !Xk(kk.whitelist, ek)));
        return {
          ...kk,
          whitelist: [...kk.whitelist, ...Ck]
        }
      }
      return {
        ...kk,
        whitelist: kk.whitelist.filter((kk => !Xk(ek, kk)))
      }
    }

    function Vk(kk, ek) {
      const Ck = [];
      for (let Xk = 0; Xk < kk.length; Xk += ek) Ck.push(kk.slice(Xk, Xk + ek));
      return Ck
    }
    Ck.d(ek, {
      e: () => ik,
      g: () => Tk,
      h: () => Sk,
      l: () => Xk,
      n: () => Vk,
      p: () => wk,
      t: () => Gk
    })
  },
  43412: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk
    });
    var Xk = Ck(62),
      Sk = Ck(4762);

    function Tk() {
      const kk = (0, Sk.i)("lobbyLeaderboardInfo");
      return (0, Xk.useMemo)((() => function(kk) {
        if (null === kk) return null;
        const ek = Object.entries(kk),
          Ck = ek.filter((kk => {
            let [, ek] = kk;
            return void 0 !== ek
          }));
        if (Ck.length === ek.length) return kk;
        const Xk = Object.fromEntries(Ck),
          Sk = Object.keys(kk).filter((kk => !Object.hasOwn(Xk, kk)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Sk.join(", ")}`), Xk
      }(kk)), [kk])
    }
  },
  8779: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Tk,
      D: () => ik,
      F: () => Vk,
      b: () => wk,
      e: () => Sk,
      f: () => dk,
      h: () => uk,
      i: () => Pk,
      l: () => Gk,
      p: () => Xk,
      t: () => Kk,
      v: () => Qk,
      x: () => Jk
    });
    const Xk = ["public", "unlisted", "private"],
      Sk = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Tk = 20,
      wk = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      ik = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Gk = ["default", "customSchematic"],
      Vk = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Yk = ["survival", "peaceful", "creative"],
      dk = ["default", "flat", "twoDimensions", "skyGrid"],
      uk = ["dayNight", "fallDamage", "survivalGuns"],
      Kk = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Qk(kk) {
      return Yk.includes(kk)
    }

    function Jk(kk) {
      return dk.includes(kk)
    }
    const Pk = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);