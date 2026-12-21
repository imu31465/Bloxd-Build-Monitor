export const id = 333;
export const ids = [333];
export const modules = {
  44755: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      LobbyManageView: () => nR
    });
    var rk = jk(76),
      Yk = jk(1995),
      Qk = jk(42588),
      wk = jk(4334),
      Tk = jk(4337),
      ck = jk(42446),
      yk = jk(1383),
      Uk = jk.n(yk),
      Ak = jk(1528),
      Ck = jk(39140),
      Ek = jk(1867),
      Gk = jk(1982),
      Lk = jk(2177);
    var Dk = jk(2663),
      bk = jk(5503),
      Bk = jk(1970),
      Ik = jk(42081),
      dk = jk(5367),
      lk = jk(5505),
      Sk = jk(2656),
      qk = jk(42327),
      nk = jk(2205),
      Kk = jk(5237),
      ak = jk(472);

    function pk(kk, Rk, jk) {
      return Rk.map((Rk => {
        if ("string" === typeof Rk) return Rk;
        const rk = "str" in Rk ? Rk.str : Rk;
        return "string" === typeof rk ? rk : "entityName" in rk ? rk.entityName : "translationKey" in rk ? kk(rk.translationKey, (0, Ak.o)(rk.params, jk)) : ""
      })).join("")
    }

    function zk(kk, Rk, jk, rk, Yk) {
      return Yk - rk < 6e4 ? kk(`${jk}JustNow`) : kk(jk, {
        time: (0, ak.ab)((0, Ak.n)(Rk, jk), rk, Yk)
      })
    }
    var Fk = jk(2571),
      Hk = jk(2307),
      Zk = jk(1413);

    function tk(kk) {
      let {
        status: Rk
      } = kk;
      return (0, Zk.jsx)("span", {
        className: Uk()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Rk.ok
        }),
        children: (0, Zk.jsx)(Fk.e, {
          text: Rk.text
        })
      })
    }

    function Xk(kk) {
      let {
        names: Rk,
        cap: jk,
        filterFrom: Yk,
        moreLabel: Qk,
        reveal: wk = null,
        renderRow: Tk
      } = kk;
      const {
        t: ck
      } = (0, Ak.D)(), [yk, Uk] = (0, rk.useState)(!1), [Ck, Gk] = (0, rk.useState)(""), Lk = yk || null !== wk && Rk.indexOf(wk) >= jk, Dk = (Lk || Rk.length <= jk) && null !== Yk && Rk.length > Yk, Bk = Ck.trim().toLowerCase();
      let Ik = Lk ? Rk : Rk.slice(0, jk);
      return Dk && "" !== Bk && (Ik = Ik.filter((kk => kk.toLowerCase().includes(Bk)))), (0, Zk.jsxs)(Zk.Fragment, {
        children: [Dk && (0, Zk.jsx)(Hk.d, {
          className: "LobbyManageFilter",
          placeholderText: ck("lobbyManage:findName"),
          ariaLabel: ck("lobbyManage:findName"),
          onValueChange: kk => {
            Gk(kk)
          }
        }), Ik.length > 0 && (0, Zk.jsx)("div", {
          className: "PlayerRows",
          children: Ik.map(((kk, Rk) => Tk(kk, Ik.length - Rk)))
        }), !Lk && Rk.length > jk && (0, Zk.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Zk.jsx)(bk.f, {
            label: (0, Zk.jsxs)(Zk.Fragment, {
              children: [Qk, " ", (0, Zk.jsx)(Ek.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Uk(!0)
            }
          })
        })]
      })
    }

    function xk(kk) {
      let {
        value: Rk,
        placeholder: jk,
        ariaLabel: Yk,
        maxLength: Qk,
        wide: wk = !1,
        onSave: Tk
      } = kk;
      const ck = (0, rk.useRef)(null),
        [yk, Ak] = (0, rk.useState)(0),
        Ck = (0, rk.useRef)(!0),
        Ek = (0, rk.useRef)(null),
        Gk = (0, rk.useRef)({
          value: Rk,
          onSave: Tk
        });
      Gk.current = {
        value: Rk,
        onSave: Tk
      };
      const Lk = () => {
        const kk = Ek.current;
        Ek.current = null, null !== kk && kk !== Gk.current.value && Gk.current.onSave(kk).then((() => {
          Ck.current && Ak((kk => kk + 1))
        }))
      };
      return (0, rk.useEffect)((() => {
        null === Ek.current && ck.current && (ck.current.value = Rk)
      }), [Rk, yk]), (0, rk.useEffect)((() => () => {
        Ck.current = !1, Lk()
      }), []), (0, Zk.jsx)("div", {
        className: Uk()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: wk
        }),
        onBlur: Lk,
        children: (0, Zk.jsx)(Hk.d, {
          domRef: ck,
          defaultValue: Rk,
          placeholderText: jk,
          ariaLabel: Yk,
          maxLength: Qk,
          onValueChange: kk => {
            Ek.current = kk
          },
          onEnter: Lk
        })
      })
    }
    const Jk = ["mod", "coOwner"],
      Nk = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function vk(kk) {
      var Rk, jk, Qk, wk;
      let {
        name: Tk,
        place: yk,
        openedIn: Uk,
        isYou: Ck,
        manage: Gk,
        hiddenNames: Lk,
        zIndex: Dk
      } = kk;
      const {
        t: bk,
        selectedLanguage: ak
      } = (0, Ak.D)(), [Fk, Hk] = (0, rk.useState)(null), {
        state: Xk
      } = Gk, xk = `player:${Tk}`, vk = (0, Ik.i)(yk, null !== Xk.gamemodes), fk = Gk.statusOf(xk), ik = Gk.isPending(xk), Vk = (0, ck.g)(), sk = Date.now(), uk = kk => {
        var Rk, jk;
        return null !== (Rk = null === (jk = (kk => Xk.roles.find((Rk => Rk.role === kk)))(kk)) || void 0 === jk ? void 0 : jk.label) && void 0 !== Rk ? Rk : kk
      }, Pk = kk => {
        const Rk = Nk[kk];
        return void 0 === Rk ? void 0 : bk(Rk)
      }, mk = "here" === yk.section || "away" === yk.section ? yk.player : null, hk = null !== (Rk = Vk.get("role")) && void 0 !== Rk ? Rk : null === mk || void 0 === mk ? void 0 : mk.role, gk = "here" === yk.section ? yk.player.id : null, ek = (0, Sk.b)(Tk), Wk = null === gk ? null !== (jk = (0, lk.e)(Tk)) && void 0 !== jk ? jk : (0, qk.i)(Tk, null) : (0, lk.j)(gk, Tk).playerSocialPreview, Ok = function() {
        Gk.send(...arguments)
      }, Mk = (kk, Rk) => {
        Vk.hold("role", kk, Gk.send({
          type: "setRole",
          name: Tk,
          role: kk
        }, xk, Rk))
      };
      let kR = null;
      if ("ban" === (null === Fk || void 0 === Fk ? void 0 : Fk.kind)) kR = bk("lobbyManageEntry:banConfirm", {
        playerName: Tk
      });
      else if ("role" === (null === Fk || void 0 === Fk ? void 0 : Fk.kind)) {
        var RR;
        kR = `${bk("lobbyManage:roleConfirm",{playerName:Tk,role:uk(Fk.role)})} ${null!==(RR=Pk(Fk.role))&&void 0!==RR?RR:""}`
      } else if (fk) kR = (0, Zk.jsx)(tk, {
        status: fk
      });
      else if (Ck) kR = bk("lobbyManage:you");
      else if ("here" === yk.section) "none" === yk.player.role && sk - yk.player.at < 6e5 && (kR = zk(bk, ak.code, "lobbyManage:joinedAgo", yk.player.at, sk));
      else if ("away" === yk.section) {
        if (yk.player.at > 0) {
          const kk = "kicked" === yk.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          kR = zk(bk, ak.code, kk, yk.player.at, sk)
        }
      } else "banned" === yk.section ? null !== yk.bannedAt && (kR = zk(bk, ak.code, "lobbyManage:bannedAgo", yk.bannedAt, sk)) : "banned" === Uk && (kR = bk("lobbyManageEntry:unbanned"));
      return (0, Zk.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Tk,
        children: (0, Zk.jsxs)(dk.d, {
          playerSocialPreview: Wk,
          isFriend: ek,
          onFriendRemoved: kk => {
            nk.d.removeFriendFromState(kk)
          },
          status: kR,
          opensProfileCard: !Ck && (0, lk.l)(!0, Tk, Lk),
          zIndex: Dk,
          children: [null !== Fk && (0, Zk.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === Fk.kind && (0, Zk.jsxs)(Bk.T, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Hk(null), Ok({
                  type: "ban",
                  name: Tk
                }, xk)
              },
              children: [(0, Zk.jsx)(Ek.e, {
                name: "gavel"
              }), (0, Zk.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: bk("lobbyManageEntry:ban")
              })]
            }), "role" === Fk.kind && (0, Zk.jsx)(Bk.d, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: Fk.role
              },
              onClick: () => {
                Hk(null), Mk(Fk.role)
              },
              children: bk("lobbyManage:makeRole", {
                role: uk(Fk.role)
              })
            }), (0, Zk.jsx)(Bk.e, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Hk(null)
              },
              children: bk("general:cancel")
            })]
          }), null === Fk && (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [vk.gamemode && null !== mk && (0, Zk.jsx)(Kk.c, {
                options: (null !== (Qk = Xk.gamemodes) && void 0 !== Qk ? Qk : []).map((kk => ({
                  value: kk.value,
                  label: pk(bk, kk.label, Lk)
                }))),
                value: null !== (wk = Vk.get("gamemode")) && void 0 !== wk ? wk : mk.gamemode,
                disabled: ik,
                revealOnOpen: !0,
                onChange: kk => {
                  (0, Yk.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: kk.value
                  }), Vk.hold("gamemode", kk.value, Gk.send({
                    type: "setGamemode",
                    name: Tk,
                    gamemode: kk.value
                  }, xk))
                }
              }), vk.roles.length > 0 && null !== mk && (0, Zk.jsx)(Kk.c, {
                options: [...Xk.roles].reverse().filter((kk => vk.roles.includes(kk.role))).map((kk => ({
                  value: kk.role,
                  label: kk.label
                }))),
                value: "none" === hk ? void 0 : hk,
                placeholder: bk("lobbyManageEntry:giveRole"),
                disabled: ik,
                revealOnOpen: !0,
                onChange: kk => {
                  var Rk;
                  (Rk = kk.value) !== (null === mk || void 0 === mk ? void 0 : mk.role) && (Jk.includes(Rk) ? Hk({
                    kind: "role",
                    role: Rk
                  }) : ((0, Yk.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Rk
                  }), Mk(Rk, Pk(Rk))))
                }
              }), null !== vk.fixedRole && (0, Zk.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: uk(vk.fixedRole)
              })]
            }), (0, Zk.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [vk.kick && (0, Zk.jsxs)(Bk.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${bk("lobbyManageEntry:kick")} ${Tk}`,
                disabled: ik,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Ok({
                    type: "kick",
                    name: Tk
                  }, xk)
                },
                children: [(0, Zk.jsx)(Ek.e, {
                  name: "person-falling-burst"
                }), (0, Zk.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: bk("lobbyManageEntry:kick")
                })]
              }), vk.ban && (0, Zk.jsxs)(Bk.V, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${bk("lobbyManageEntry:ban")} ${Tk}`,
                disabled: ik,
                padDestructive: !0,
                onClick: () => {
                  Hk({
                    kind: "ban"
                  })
                },
                children: [(0, Zk.jsx)(Ek.e, {
                  name: "gavel"
                }), (0, Zk.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: bk("lobbyManageEntry:ban")
                })]
              }), vk.unban && (0, Zk.jsxs)(Bk.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${bk("lobbyManageEntry:unban")} ${Tk}`,
                disabled: ik,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Ok({
                    type: "unban",
                    name: Tk
                  }, xk)
                },
                children: [(0, Zk.jsx)(Ek.e, {
                  name: "user-unlock"
                }), (0, Zk.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: bk("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var fk = jk(5580);

    function ik(kk) {
      var Rk, jk, Yk, Qk;
      let {
        manage: wk,
        focusRequest: Tk,
        onFocused: ck
      } = kk;
      const {
        t: yk
      } = (0, Ak.D)(), Uk = (0, Dk.i)("players"), Ck = (0, Dk.i)("hiddenPlayerNames"), Gk = (0, rk.useRef)(null), {
        state: Lk
      } = wk, dk = null === Uk.localId ? null : null !== (Rk = null === (jk = Uk.byId[Uk.localId]) || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : null, [lk] = (0, rk.useState)((() => (0, Ik.w)(Lk, dk))), Sk = (0, Ik.p)(lk, Lk, dk), [qk, nk] = (0, rk.useState)(!1), Kk = (0, Ik.e)(Lk, dk), ak = wk.statusOf("kickAll");
      (0, rk.useEffect)((() => {
        var kk, Rk;
        if (null === Tk) return;
        const jk = null === (kk = Gk.current) || void 0 === kk ? void 0 : kk.querySelector(`[data-lobby-manage-row="${CSS.escape(Tk.name)}"]`);
        null === jk || void 0 === jk || jk.scrollIntoView({
          block: "center"
        }), null === jk || void 0 === jk || null === (Rk = jk.querySelector(".ProfilePreview")) || void 0 === Rk || Rk.focus({
          preventScroll: !0
        }), ck(Tk.seq)
      }), [null === Tk || void 0 === Tk ? void 0 : Tk.seq]);
      const pk = kk => (Rk, jk) => (0, Zk.jsx)(vk, {
        name: Rk,
        place: (0, Ik.b)(Lk, Rk),
        openedIn: kk,
        isYou: Rk === dk,
        manage: wk,
        hiddenNames: Ck,
        zIndex: jk
      }, Rk);
      return (0, Zk.jsxs)("div", {
        ref: Gk,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Sk.here.length > 0 && (0, Zk.jsxs)(fk.c, {
          className: "LobbyManageBox",
          children: [(0, Zk.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Zk.jsx)(bk.f, {
              label: yk("lobbyManage:here"),
              meta: Lk.here.length
            }), Kk >= Ik.t && !qk && (0, Zk.jsxs)(Bk.V, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: wk.isPending("kickAll"),
              onClick: () => {
                nk(!0)
              },
              children: [(0, Zk.jsx)(Ek.e, {
                name: "person-falling-burst"
              }), " ", yk("lobbyManage:kickAll")]
            })]
          }), qk && Kk >= Ik.t && (0, Zk.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Zk.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: yk("lobbyManage:kickAllConfirm", {
                count: Kk
              })
            }), (0, Zk.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Zk.jsx)(Bk.T, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  nk(!1), wk.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: yk("lobbyManage:kickAll")
              }), (0, Zk.jsx)(Bk.e, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  nk(!1)
                },
                children: yk("general:cancel")
              })]
            })]
          }), ak && (0, Zk.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Zk.jsx)(tk, {
              status: ak
            })
          }), (0, Zk.jsx)(Xk, {
            names: Sk.here,
            cap: Sk.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: pk("here")
          })]
        }), Sk.away.length > 0 && (0, Zk.jsxs)(fk.c, {
          className: "LobbyManageBox",
          children: [(0, Zk.jsx)(bk.f, {
            label: yk("lobbyManage:notHere"),
            meta: Sk.away.length
          }), (0, Zk.jsx)(Xk, {
            names: Sk.away,
            cap: 5,
            filterFrom: null,
            moreLabel: yk("lobbyManage:allCount", {
              count: Sk.away.length
            }),
            reveal: null !== (Yk = null === Tk || void 0 === Tk ? void 0 : Tk.name) && void 0 !== Yk ? Yk : null,
            renderRow: pk("away")
          })]
        }), Sk.banned.length > 0 && (0, Zk.jsxs)(fk.c, {
          className: "LobbyManageBox",
          children: [(0, Zk.jsx)(bk.f, {
            label: yk("lobbyManage:banned"),
            meta: Sk.banned.length
          }), (0, Zk.jsx)(Xk, {
            names: Sk.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: yk("lobbyManage:allCount", {
              count: Sk.banned.length
            }),
            reveal: null !== (Qk = null === Tk || void 0 === Tk ? void 0 : Tk.name) && void 0 !== Qk ? Qk : null,
            renderRow: pk("banned")
          })]
        })]
      })
    }
    var Vk = jk(7094),
      sk = jk(42306),
      uk = jk(42320),
      Pk = jk(42316),
      mk = jk(42308),
      hk = jk(3078),
      gk = jk(42332),
      ek = jk(42339);

    function Wk(kk) {
      const Rk = new Set;
      for (const jk of kk) Rk.add(jk.toLowerCase());
      return Rk
    }

    function Ok(kk) {
      var Rk, jk;
      let {
        state: Yk,
        lobbyName: Qk,
        listed: wk,
        isListed: Tk,
        xI: ck,
        SF: yk,
        statusOf: Uk
      } = kk;
      const {
        t: Ck,
        selectedLanguage: Ek
      } = (0, Ak.D)(), Gk = (0, nk.k)(), Lk = (0, Dk.i)("players"), Bk = null === Lk.localId ? null : null !== (Rk = null === (jk = Lk.byId[Lk.localId]) || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : null, Ik = (0, rk.useMemo)((() => (0, mk.h)(Gk.friends, Qk, Yk.here.map((kk => kk.name)))), [Gk.friends, Qk, Yk.here]), dk = new Map(Ik.map((kk => [kk.friend.name.toLowerCase(), kk]))), Sk = function(kk) {
        let {
          refused: Rk,
          listed: jk,
          here: rk,
          friends: Yk,
          excluded: Qk
        } = kk;
        const wk = Wk(Qk),
          Tk = kk => kk.filter((kk => {
            const Rk = kk.toLowerCase();
            return !wk.has(Rk) && (wk.add(Rk), !0)
          }));
        return {
          added: [],
          refused: Tk(Rk),
          listed: Tk(jk),
          suggested: Tk([...rk, ...Yk])
        }
      }({
        refused: Yk.refused.map((kk => kk.name)),
        listed: wk,
        here: Yk.here.map((kk => kk.name)),
        friends: Ik.flatMap((kk => "here" === kk.place ? [] : [kk.friend.name])),
        excluded: [...null === Bk ? [] : [Bk], ...[...Yk.here, ...Yk.away].flatMap((kk => "none" === kk.role || (0, mk.k)(wk, kk.name) ? [] : [kk.name]))]
      }), [Kk] = (0, rk.useState)(Sk), [ak, pk] = (0, rk.useState)([]), Fk = function(kk, Rk, jk) {
        const rk = Wk(jk),
          Yk = Wk([...jk, ...kk.refused, ...kk.listed, ...kk.suggested]),
          Qk = jk => [...kk[jk].filter((kk => !rk.has(kk.toLowerCase()))), ...Rk[jk].filter((kk => {
            const Rk = kk.toLowerCase();
            return !Yk.has(Rk) && (Yk.add(Rk), !0)
          }))];
        return {
          added: [...jk],
          refused: Qk("refused"),
          listed: Qk("listed"),
          suggested: Qk("suggested")
        }
      }(Kk, Sk, ak), Hk = (kk, Rk) => {
        var jk, rk;
        const Qk = kk.toLowerCase(),
          wk = dk.get(Qk),
          yk = Yk.here.find((kk => kk.name.toLowerCase() === Qk)),
          Ak = Yk.refused.find((kk => kk.name.toLowerCase() === Qk)),
          Gk = null !== (jk = null === Uk || void 0 === Uk ? void 0 : Uk(kk)) && void 0 !== jk ? jk : null;
        let Lk = null;
        Gk ? Lk = (0, Zk.jsx)(tk, {
          status: Gk
        }) : Ak ? Lk = zk(Ck, Ek.code, "lobbyManage:triedToJoinAgo", Ak.at, Date.now()) : wk && yk ? Lk = Ck("lobbyManage:friendHere") : wk ? Lk = "online" === wk.place ? Ck("lobbyManage:friendOnline") : Ck("lobbyManage:friend") : yk && (Lk = Ck("lobbyManage:hereStatus"));
        let Dk = null !== (rk = null === wk || void 0 === wk ? void 0 : wk.friend) && void 0 !== rk ? rk : (0, qk.i)(kk, null);
        return !wk && null !== yk && void 0 !== yk && yk.id && (Dk = (0, lk.j)(yk.id, yk.name).playerSocialPreview), (0, Zk.jsx)(gk.d, {
          playerSocialPreview: Dk,
          isFriend: void 0 !== wk,
          hideFriendBadge: !0,
          status: Lk,
          zIndex: Rk,
          vA: {
            on: Tk(kk),
            onChange: Rk => {
              ck(kk, Rk)
            }
          }
        }, Qk)
      }, xk = [...Fk.added, ...Fk.refused];
      return (0, Zk.jsxs)(fk.c, {
        className: "LobbyManageBox",
        children: [(0, Zk.jsx)(bk.f, {
          label: Ck("worldSocial:whitelist"),
          meta: wk.length
        }), (0, Zk.jsx)(ek.e, {
          label: Ck("lobbyManage:add"),
          icon: "user-check",
          placeholder: Ck("socialBar:enterPlayerName"),
          onSubmit: async kk => {
            const Rk = await yk(kk);
            return Rk.ok && pk((Rk => [kk, ...Rk])), Rk
          }
        }), xk.length > 0 && (0, Zk.jsx)("div", {
          className: "PlayerRows",
          children: xk.map(((kk, Rk) => Hk(kk, xk.length - Rk)))
        }), (0, Zk.jsx)(Xk, {
          names: Fk.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Ck("lobbyManage:allOnWhitelist", {
            count: Fk.listed.length
          }),
          renderRow: Hk
        }), (0, Zk.jsx)(Xk, {
          names: Fk.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Ck("lobbyManage:allCount", {
            count: Fk.suggested.length
          }),
          renderRow: Hk
        })]
      })
    }

    function Mk(kk) {
      let {
        manage: Rk,
        listing: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)(), Qk = (kk, jk) => ((0, Yk.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: kk
      }), Rk.send({
        type: "setListing",
        field: kk,
        value: jk
      }, `listing:${kk}`)), wk = kk => {
        const jk = Rk.statusOf(`listing:${kk}`);
        return jk && !jk.ok && (0, Zk.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Zk.jsx)(tk, {
            status: jk
          })
        })
      };
      return (0, Zk.jsxs)(fk.c, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Zk.jsx)(bk.f, {
          label: rk("lobbyManage:inWorldsList")
        }), (0, Zk.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Zk.jsx)("div", {
            className: "SliderText",
            children: rk("lobbyManage:description")
          }), (0, Zk.jsx)(xk, {
            value: jk.description,
            ariaLabel: rk("lobbyManage:description"),
            wide: !0,
            onSave: kk => Qk("description", kk)
          })]
        }), wk("description"), (0, Zk.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Zk.jsx)("div", {
            className: "SliderText",
            children: rk("lobbyManage:emojis")
          }), (0, Zk.jsx)(xk, {
            value: jk.emojis,
            ariaLabel: rk("lobbyManage:emojis"),
            onSave: kk => Qk("emojis", kk)
          })]
        }), wk("emojis"), (0, Zk.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Zk.jsx)("div", {
            className: "SliderText",
            children: rk("lobbyManage:colour")
          }), (0, Zk.jsx)(kR, {
            value: jk.colour,
            ariaLabel: rk("lobbyManage:colour"),
            onSave: kk => {
              Qk("colour", kk)
            }
          })]
        }), wk("colour")]
      })
    }

    function kR(kk) {
      let {
        value: Rk,
        ariaLabel: jk,
        onSave: Yk
      } = kk;
      const Qk = (0, rk.useRef)(null),
        wk = (0, rk.useRef)({
          value: Rk,
          onSave: Yk
        });
      wk.current = {
        value: Rk,
        onSave: Yk
      };
      const Tk = (0, rk.useRef)(null),
        ck = (0, rk.useRef)(!1),
        yk = kk => {
          ck.current && kk.value !== wk.current.value && kk.value !== Tk.current && (Tk.current = kk.value, wk.current.onSave(kk.value))
        };
      return (0, rk.useEffect)((() => {
        Qk.current && document.activeElement !== Qk.current && (Qk.current.value = Rk)
      }), [Rk]), (0, rk.useEffect)((() => {
        const kk = Qk.current,
          Rk = () => {
            yk(kk)
          };
        return kk.addEventListener("change", Rk), () => {
          kk.removeEventListener("change", Rk), yk(kk)
        }
      }), []), (0, Zk.jsx)("input", {
        ref: Qk,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Rk,
        "aria-label": jk,
        onInput: () => {
          ck.current = !0
        },
        onBlur: kk => {
          yk(kk.currentTarget)
        }
      })
    }

    function RR(kk) {
      let {
        manage: Rk
      } = kk;
      const {
        lobbyName: jk,
        shownLobbyName: rk
      } = (0, Dk.i)("connectedGame");
      return Rk.state.you.canSetVisibility && null !== jk ? (0, Zk.jsx)(rR, {
        manage: Rk,
        lobbyName: jk,
        worldCode: null !== rk && void 0 !== rk ? rk : jk
      }, jk) : (0, Zk.jsx)(YR, {
        manage: Rk,
        lobbyName: null !== jk && void 0 !== jk ? jk : ""
      })
    }

    function jR(kk) {
      return kk.map((kk => kk.toLowerCase())).sort().join(",")
    }

    function rR(kk) {
      var Rk;
      let {
        manage: jk,
        lobbyName: Qk,
        worldCode: wk
      } = kk;
      const {
        t: Tk
      } = (0, Ak.D)(), {
        settings: ck,
        loading: yk,
        change: Uk,
        retry: Ck,
        refresh: Ek
      } = (0, sk.i)(Qk), Lk = (0, nk.k)(), {
        state: Dk
      } = jk, Ik = (0, rk.useRef)(ck);
      Ik.current = ck;
      const dk = jR(null !== (Rk = Dk.whitelist) && void 0 !== Rk ? Rk : []),
        lk = null !== Dk.whitelist;
      (0, rk.useEffect)((() => {
        const kk = Ik.current;
        null !== kk && (kk.visibility !== Dk.visibility || lk && jR(kk.whitelist) !== dk) && Ek()
      }), [Dk.visibility, dk, lk, Ek]);
      const Sk = async (kk, Rk) => {
        let jk = null;
        return await Uk(kk, Rk, {
          quiet: !0,
          onAnswer: kk => {
            jk = kk
          }
        }), jk
      }, qk = (kk, Rk) => {
        null !== Rk && "error" in Rk && jk.showStatus(kk, {
          ok: !1,
          text: [Tk(Rk.error)]
        })
      }, Kk = async kk => {
        if (null === ck || kk === ck.visibility) return;
        (0, Yk.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: kk
        });
        const Rk = "whitelist" === kk ? (0, mk.g)((0, mk.h)(Lk.friends, Qk, Dk.here.map((kk => kk.name))), hk.i.getRecentlyInvited(Qk), ck.whitelist) : [],
          jk = await Sk({
            setVisibility: kk
          }, (Rk => ({
            ...Rk,
            visibility: kk
          })));
        qk("mode", jk), null === jk || "error" in jk || await (async kk => {
          for (const Rk of (0, mk.o)(kk, Vk.G))
            if (!await Uk({
                whitelistAdd: Rk
              }, (kk => (0, mk.t)(kk, Rk, !0)))) return !1;
          return !0
        })(Rk)
      }, ak = (0, rk.useMemo)((() => {
        var kk;
        if (null === ck) return [];
        const Rk = null !== (kk = Dk.whitelist) && void 0 !== kk ? kk : [];
        return [...Rk.filter((kk => (0, mk.k)(ck.whitelist, kk))), ...ck.whitelist.filter((kk => !(0, mk.k)(Rk, kk)))]
      }), [ck, Dk.whitelist]), pk = jk.statusOf("mode");
      return (0, Zk.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Zk.jsxs)(fk.c, {
          className: "LobbyManageBox",
          children: [(0, Zk.jsx)(bk.f, {
            label: Tk("worldSocial:whoCanJoin")
          }), null === ck && yk && (0, Zk.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Zk.jsx)(Gk.c, {})
          }), null === ck && !yk && (0, Zk.jsx)(Bk.e, {
            className: "SmallTextLight",
            onClick: Ck,
            children: Tk("worldSocial:loadFailed")
          }), null !== ck && (0, Zk.jsx)(uk.c, {
            visibility: ck.visibility,
            onPick: kk => {
              Kk(kk)
            }
          }), pk && (0, Zk.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Zk.jsx)(tk, {
              status: pk
            })
          }), null !== ck && "private" !== ck.visibility && (0, Zk.jsx)(Pk.e, {
            worldCode: wk,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === ck || void 0 === ck ? void 0 : ck.visibility) && (0, Zk.jsx)(Ok, {
          state: Dk,
          lobbyName: Qk,
          listed: ak,
          isListed: kk => (0, mk.k)(ck.whitelist, kk),
          xI: (kk, Rk) => {
            (0, Yk.reportAnalyticsClick)(Rk ? {
              id: "lobby_manage.whitelist_add",
              value: "vA"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Sk(Rk ? {
              whitelistAdd: [kk]
            } : {
              whitelistRemove: kk
            }, (jk => (0, mk.t)(jk, [kk], Rk))).then((Rk => {
              qk(`whitelist:${kk.toLowerCase()}`, Rk)
            }))
          },
          SF: async kk => {
            (0, Yk.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Rk = await Sk({
              whitelistAdd: [kk]
            }, (Rk => (0, mk.t)(Rk, [kk], !0)));
            return null === Rk ? {
              ok: !1,
              error: Tk("worldSocial:changeFailed")
            } : "error" in Rk ? {
              ok: !1,
              error: Tk(Rk.error)
            } : (0, mk.k)(Rk.notFound, kk) ? {
              ok: !1,
              error: Tk("lobbyManage:noPlayerCalled", {
                playerName: kk
              })
            } : {
              ok: !0
            }
          },
          statusOf: kk => jk.statusOf(`whitelist:${kk.toLowerCase()}`)
        }), "public" === (null === ck || void 0 === ck ? void 0 : ck.visibility) && null !== Dk.listing && (0, Zk.jsx)(Mk, {
          manage: jk,
          listing: Dk.listing
        })]
      })
    }

    function YR(kk) {
      var Rk;
      let {
        manage: jk,
        lobbyName: rk
      } = kk;
      const {
        t: Qk
      } = (0, Ak.D)(), {
        state: wk
      } = jk, Tk = (0, ck.g)(), yk = null !== (Rk = wk.whitelist) && void 0 !== Rk ? Rk : [];
      return (0, Zk.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Zk.jsxs)(fk.c, {
          className: "LobbyManageBox",
          children: [(0, Zk.jsx)(bk.f, {
            label: Qk("worldSocial:whoCanJoin")
          }), (0, Zk.jsx)("div", {
            className: "LobbyManageModeText",
            children: Qk(`worldSocial:${wk.visibility}`)
          })]
        }), "whitelist" === wk.visibility && wk.you.canEditWhitelist && (0, Zk.jsx)(Ok, {
          state: wk,
          lobbyName: rk,
          listed: yk,
          isListed: kk => {
            var Rk;
            return null !== (Rk = Tk.get(kk.toLowerCase())) && void 0 !== Rk ? Rk : (0, mk.k)(yk, kk)
          },
          xI: (kk, Rk) => {
            (0, Yk.reportAnalyticsClick)(Rk ? {
              id: "lobby_manage.whitelist_add",
              value: "vA"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const rk = kk.toLowerCase();
            Tk.hold(rk, Rk, jk.send(Rk ? {
              type: "whitelistAdd",
              names: [kk]
            } : {
              type: "whitelistRemove",
              name: kk
            }, `whitelist:${rk}`))
          },
          SF: async kk => {
            (0, Yk.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Rk = await jk.send({
              type: "whitelistAdd",
              names: [kk]
            }, "whitelist-field");
            return Rk.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Zk.jsx)(Fk.e, {
                text: Rk.message
              })
            }
          },
          statusOf: kk => jk.statusOf(`whitelist:${kk.toLowerCase()}`)
        }), "public" === wk.visibility && null !== wk.listing && (0, Zk.jsx)(Mk, {
          manage: jk,
          listing: wk.listing
        })]
      })
    }
    var QR = jk(10170),
      wR = jk(1842);
    const TR = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const cR = (0, rk.memo)((function(kk) {
      var Rk;
      let {
        rule: jk,
        value: rk,
        status: Yk,
        pending: Qk,
        hiddenNames: wk,
        r_: Tk,
        onAction: ck
      } = kk;
      const {
        t: yk
      } = (0, Ak.D)(), Uk = kk => Tk(jk, kk), Ck = (kk, Rk) => {
        ck(jk, kk, Rk)
      }, Ek = pk(yk, jk.label, wk), Gk = jk.info ? pk(yk, jk.info, wk) : void 0, Lk = jk.placeholder ? pk(yk, jk.placeholder, wk) : void 0, Dk = (null !== (Rk = jk.options) && void 0 !== Rk ? Rk : []).map((kk => ({
        value: kk.value,
        label: pk(yk, kk.label, wk)
      }))), bk = Math.max(0, ...Dk.map((kk => function(kk) {
        let Rk = 0;
        for (const jk of kk) Rk += TR.test(jk) ? 2 : 1;
        return Rk
      }(kk.label)))), Ik = Yk && (0, Zk.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Zk.jsx)(tk, {
          status: Yk
        })
      }), dk = (0, Zk.jsxs)("div", {
        className: "SliderText",
        children: [Ek, void 0 !== Gk && (0, Zk.jsx)(wR.b, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Gk
        })]
      });
      return "toggle" === jk.kind ? (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsx)(QR.d, {
          label: Ek,
          checked: !0 === rk,
          circleInfoText: Gk,
          disabled: Qk,
          onClick: Uk
        }), Ik]
      }) : "choice" === jk.kind && Dk.length <= 3 ? (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsx)(QR.f, {
          label: Ek,
          options: Dk,
          value: String(rk),
          circleInfoText: Gk,
          onChange: Uk
        }), Ik]
      }) : (0, Zk.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [dk, "choice" === jk.kind && (0, Zk.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": bk
          },
          children: (0, Zk.jsx)(Kk.c, {
            options: Dk,
            value: String(rk),
            disabled: Qk,
            revealOnOpen: !0,
            onChange: kk => {
              Uk(kk.value)
            }
          })
        }), ("number" === jk.kind || "text" === jk.kind) && (0, Zk.jsx)(xk, {
          value: null === rk ? "" : String(rk),
          placeholder: Lk,
          ariaLabel: Ek,
          onSave: kk => {
            const Rk = kk.trim(),
              rk = Number(Rk);
            return Uk("number" === jk.kind && "" !== Rk && Number.isFinite(rk) ? rk : Rk)
          }
        }), "action" === jk.kind && (0, Zk.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Dk.length > 3 && (0, Zk.jsx)(Kk.c, {
            options: Dk,
            value: {
              value: "",
              label: null !== Lk && void 0 !== Lk ? Lk : Ek
            },
            disabled: Qk,
            revealOnOpen: !0,
            onChange: kk => {
              Ck(kk.value)
            }
          }), Dk.length > 0 && Dk.length <= 3 && Dk.map((kk => (0, Zk.jsx)(Bk.e, {
            className: "SmallTextLight",
            disabled: Qk,
            onClick: () => {
              Ck(kk.value)
            },
            children: kk.label
          }, kk.value))), 0 === Dk.length && (0, Zk.jsx)(Bk.e, {
            className: "SmallTextLight",
            disabled: Qk,
            onClick: () => {
              Ck()
            },
            children: null !== Lk && void 0 !== Lk ? Lk : Ek
          })]
        }), "names" === jk.kind && (0, Zk.jsx)(yR, {
          names: Array.isArray(rk) ? rk : [],
          pending: Qk,
          onAction: Ck
        }), Ik]
      })
    }));

    function yR(kk) {
      let {
        names: Rk,
        pending: jk,
        onAction: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Ak.D)(), wk = (0, rk.useRef)(null), [Tk, ck] = (0, rk.useState)(""), yk = () => {
        const kk = Tk.trim();
        "" !== kk && (Yk(kk, "add"), wk.current && (wk.current.value = ""), ck(""))
      };
      return (0, Zk.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Rk.map((kk => (0, Zk.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Zk.jsx)("span", {
            className: "LobbyManageNameText",
            children: kk
          }), (0, Zk.jsx)(Bk.e, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Qk("lobbyManage:removeName", {
              name: kk
            }),
            disabled: jk,
            onClick: () => {
              Yk(kk, "remove")
            },
            children: (0, Zk.jsx)(Ek.e, {
              name: "xmark"
            })
          })]
        }, kk))), (0, Zk.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Zk.jsx)(Hk.d, {
            domRef: wk,
            placeholderText: Qk("lobbyManage:namePlaceholder"),
            ariaLabel: Qk("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: kk => {
              ck(kk)
            },
            onEnter: yk
          }), (0, Zk.jsx)(Bk.e, {
            className: "SmallTextLight",
            disabled: jk || "" === Tk.trim(),
            onClick: yk,
            children: Qk("lobbyManage:addHere")
          })]
        })]
      })
    }
    const UR = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function AR(kk, Rk) {
      return UR.map((jk => {
        let {
          group: rk,
          title: Yk
        } = jk;
        const Qk = kk.filter((kk => kk.group === rk && void 0 === kk.parent)).map((jk => {
          const rk = !0 === Rk(jk) ? kk.filter((kk => kk.parent === jk.key)) : [];
          return {
            rule: jk,
            children: rk
          }
        }));
        return {
          group: rk,
          title: Yk,
          items: Qk
        }
      }))
    }

    function CR(kk) {
      return kk.flatMap((kk => {
        let {
          items: Rk
        } = kk;
        return Rk.flatMap((kk => {
          let {
            rule: Rk,
            children: jk
          } = kk;
          return [Rk, ...jk]
        }))
      }))
    }

    function ER(kk) {
      let {
        manage: Rk,
        rowsShown: jk
      } = kk;
      const {
        t: Qk
      } = (0, Ak.D)(), wk = (0, Dk.i)("hiddenPlayerNames"), {
        rules: Tk
      } = Rk.state, yk = (0, ck.g)(), Uk = kk => {
        const Rk = yk.get(kk.key);
        return void 0 === Rk ? kk.value : Rk
      }, Ck = AR(Tk, Uk), [Ek] = (0, rk.useState)((() => CR(Ck).map((kk => kk.key)))), Gk = jk === 1 / 0 ? null : new Set(Ek.slice(0, jk)), Lk = kk => null === Gk || Gk.has(kk.key), {
        hold: Bk
      } = yk, Ik = (0, rk.useCallback)(((kk, jk) => {
        (0, Yk.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: kk.key
        });
        const rk = Rk.send({
          type: "setRule",
          key: kk.key,
          value: jk
        }, `rule:${kk.key}`);
        return Bk(kk.key, jk, rk), rk
      }), [Rk, Bk]), dk = (0, rk.useCallback)(((kk, jk, rk) => {
        (0, Yk.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: kk.key
        }), Rk.send({
          type: "ruleAction",
          key: kk.key,
          ...void 0 === jk ? {} : {
            arg: jk
          },
          ...void 0 === rk ? {} : {
            op: rk
          }
        }, `rule:${kk.key}`, void 0 === rk ? Qk("lobbyManage:setJustNow") : void 0)
      }), [Rk, Qk]), lk = kk => {
        const jk = `rule:${kk.key}`;
        return (0, Zk.jsx)(cR, {
          rule: kk,
          value: Uk(kk),
          status: Rk.statusOf(jk),
          pending: Rk.isPending(jk),
          hiddenNames: wk,
          r_: Ik,
          onAction: dk
        }, kk.key)
      };
      return (0, Zk.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Ck.map((kk => {
          let {
            group: Rk,
            title: jk,
            items: Yk
          } = kk;
          const wk = Yk.filter((kk => {
            let {
              rule: Rk
            } = kk;
            return Lk(Rk)
          }));
          return 0 === wk.length ? null : (0, Zk.jsxs)(rk.Fragment, {
            children: [(0, Zk.jsx)(bk.f, {
              label: Qk(jk)
            }), wk.map((kk => {
              let {
                rule: Rk,
                children: jk
              } = kk;
              return 0 === jk.length ? lk(Rk) : (0, Zk.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [lk(Rk), jk.filter(Lk).map(lk)]
              }, Rk.key)
            }))]
          }, Rk)
        }))
      })
    }
    var GR = jk(38898),
      LR = jk(38891);

    function DR(kk) {
      let {
        sectionRef: Rk,
        held: jk,
        heading: rk,
        children: Yk
      } = kk;
      return (0, Zk.jsxs)("section", {
        ref: Rk,
        className: "ScrollSection",
        "data-pad-initial-area": jk || void 0,
        children: [rk && (0, Zk.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": jk || void 0,
          "data-pad-unavailable": jk || void 0,
          children: (0, Zk.jsx)(bk.f, {
            label: rk
          })
        }), Yk]
      })
    }
    var bR = jk(44684);
    const BR = {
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
      IR = 5,
      dR = (0, rk.memo)((function(kk) {
        let {
          page: Rk,
          manage: jk,
          leaderboard: Yk,
          focusRequest: Qk,
          onFocused: wk,
          ruleRowsShown: Tk
        } = kk;
        return "leaderboard" === Rk ? (0, Zk.jsx)(rk.Suspense, {
          fallback: (0, Zk.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Zk.jsx)(Gk.c, {})
          }),
          children: Yk
        }) : "joining" === Rk ? (0, Zk.jsx)(RR, {
          manage: jk
        }) : "rules" === Rk ? (0, Zk.jsx)(ER, {
          manage: jk,
          rowsShown: Tk
        }) : (0, Zk.jsx)(ik, {
          manage: jk,
          focusRequest: Qk,
          onFocused: wk
        })
      }));

    function lR(kk) {
      let {
        page: Rk
      } = kk;
      const {
        t: jk
      } = (0, Ak.D)(), rk = BR[Rk];
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsx)(Ek.e, {
          name: rk.icon
        }), " ", jk(rk.title)]
      })
    }

    function SR(kk) {
      var Rk;
      const {
        t: jk
      } = (0, Ak.D)(), {
        pages: Qk,
        landing: wk
      } = kk, Tk = (0, rk.useRef)(null), ck = (0, rk.useRef)(null), yk = (0, rk.useRef)(null), [Ek] = (0, rk.useState)(null !== (Rk = null === wk || void 0 === wk ? void 0 : wk.page) && void 0 !== Rk ? Rk : null), Gk = null !== Ek && Qk.includes(Ek) ? [Ek, ...Qk.filter((kk => kk !== Ek))] : Qk, [Dk] = (0, rk.useState)((() => {
        const Rk = CR(AR(kk.manage.state.rules, (kk => kk.value)));
        return Math.max(1, Math.ceil(Rk.length / IR))
      })), bk = Gk.flatMap((kk => "rules" === kk ? Array(Dk).fill(kk) : [kk])), Bk = function(kk, Rk) {
        const [jk, Yk] = (0, rk.useState)(kk), Qk = jk >= Rk;
        return Qk && jk !== 1 / 0 && Yk(1 / 0), (0, rk.useLayoutEffect)((() => {
          if (Qk) return;
          let kk = !0;
          return (0, Lk.i)().then((() => {
            kk && Yk((kk => kk + 1))
          })), () => {
            kk = !1
          }
        }), [jk, Qk]), Qk ? 1 / 0 : jk
      }(1, bk.length), Ik = bk.slice(0, Bk), dk = new Set(Ik), lk = Bk < bk.length, Sk = lk ? Ik.filter((kk => "rules" === kk)).length * IR : 1 / 0, qk = (0, rk.useRef)(kk.focusRequest);
      qk.current = kk.focusRequest;
      const nk = (0, bR.d)({
          pages: Qk,
          bodyRef: Tk,
          innerRef: ck,
          tabsRef: yk,
          mountedCount: Bk,
          lastMounted: lk ? bk[Bk - 1] : null,
          placeFocused: kk => {
            const Rk = document.activeElement,
              jk = qk.current,
              rk = null === jk ? null : kk.querySelector(`[data-lobby-manage-row="${CSS.escape(jk.name)}"]`);
            return !!(Rk instanceof HTMLElement && null !== rk && void 0 !== rk && rk.contains(Rk)) && (Rk.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        Kk = kk => {
          (0, Yk.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: kk
          }), nk.jumpTo(kk)
        };
      (0, rk.useLayoutEffect)((() => {
        null !== wk && Qk.includes(wk.page) && Kk(wk.page)
      }), [null === wk || void 0 === wk ? void 0 : wk.seq]);
      const {
        onFocused: ak
      } = kk, {
        placeHeld: pk
      } = nk, zk = (0, rk.useCallback)((kk => {
        pk(), ak(kk)
      }), [ak]);
      return (0, Zk.jsx)(LR.b, {
        children: (0, Zk.jsxs)("div", {
          ref: Tk,
          className: "LobbyManage",
          ...nk.scrollerProps,
          children: [Qk.length > 1 && (0, Zk.jsx)(GR.e, {
            tabs: Qk.map((kk => ({
              value: kk,
              icon: BR[kk].icon,
              label: jk(BR[kk].title)
            }))),
            value: nk.lit,
            ariaLabel: jk("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Kk,
            rowRef: yk
          }), (0, Zk.jsx)(Ck.e, {}), (0, Zk.jsx)("div", {
            ref: ck,
            className: Uk()("ScrollSections", {
              Staging: lk
            }),
            children: Qk.filter((kk => dk.has(kk))).map((Rk => (0, Zk.jsx)(DR, {
              sectionRef: nk.sectionRef(Rk),
              held: Rk === nk.held,
              heading: Qk.length > 1 && (0, Zk.jsx)(lR, {
                page: Rk
              }),
              children: (0, Zk.jsx)(dR, {
                page: Rk,
                manage: kk.manage,
                leaderboard: kk.leaderboard,
                focusRequest: kk.focusRequest,
                onFocused: zk,
                ruleRowsShown: "rules" === Rk ? Sk : 1 / 0
              })
            }, Rk)))
          })]
        })
      })
    }

    function qR(kk) {
      return void 0 === (null === kk || void 0 === kk ? void 0 : kk.page) ? null : {
        page: kk.page,
        seq: kk.seq
      }
    }

    function nR(kk) {
      let {
        leaderboard: Rk
      } = kk;
      const jk = (0, ck.d)(),
        yk = (0, Tk.m)((0, Qk.e)()),
        Uk = (0, wk.m)(),
        [Ak, Ck] = (0, rk.useState)((() => qR(Uk))),
        [Ek, Gk] = (0, rk.useState)(null);
      return (0, rk.useEffect)((() => {
        null === Uk && (0, Yk.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, rk.useEffect)((() => {
        null !== Uk && (Ck((kk => (null === kk || void 0 === kk ? void 0 : kk.seq) === Uk.seq ? kk : qR(Uk))), void 0 !== Uk.focusName && "players" === Uk.page ? Gk({
          name: Uk.focusName,
          seq: Uk.seq
        }) : (0, wk.j)(Uk.seq))
      }), [null === Uk || void 0 === Uk ? void 0 : Uk.seq]), null === jk ? null : (0, Zk.jsx)(SR, {
        pages: (0, Tk.i)(jk.state, yk),
        manage: jk,
        leaderboard: Rk,
        focusRequest: Ek,
        onFocused: wk.j,
        landing: Ak
      })
    }
  },
  42072: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Uk,
      f: () => ck
    });
    var rk = jk(1995),
      Yk = jk(2633),
      Qk = jk(2604);
    const wk = 1e4;
    let Tk = 0;

    function ck(kk) {
      const Rk = ++Tk;
      return new Promise((jk => {
        const Tk = Rk => {
            ck(), clearTimeout(yk), !1 === (null === Rk || void 0 === Rk ? void 0 : Rk.ok) && (0, rk.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: kk.type
            }), jk(Rk)
          },
          ck = Yk.c.subscribe("lobbyManage", (kk => {
            const jk = function(kk, Rk) {
              var jk;
              return null !== (jk = null === kk || void 0 === kk ? void 0 : kk.results.find((kk => kk.requestId === Rk))) && void 0 !== jk ? jk : null
            }(kk, Rk);
            null !== jk && Tk(jk)
          })),
          yk = setTimeout((() => {
            Tk(null)
          }), wk);
        Qk.gameBridge.send("lobbyManage", {
          ...kk,
          requestId: Rk
        })
      }))
    }
    const yk = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Uk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck;
        this.onChange = kk, this.sendAction = Rk, this.pending = new Map, this.statuses = new Map
      }
      send(kk, Rk, jk) {
        var rk;
        return this.statuses.delete(Rk), this.pending.set(Rk, (null !== (rk = this.pending.get(Rk)) && void 0 !== rk ? rk : 0) + 1), this.sendAction(kk).then((kk => {
          var rk;
          const Yk = null !== kk && void 0 !== kk ? kk : {
              requestId: -1,
              ok: !1,
              message: yk
            },
            Qk = (null !== (rk = this.pending.get(Rk)) && void 0 !== rk ? rk : 1) - 1;
          Qk > 0 ? this.pending.set(Rk, Qk) : this.pending.delete(Rk);
          const wk = !Yk.ok || Yk.message.length > 0 ? Yk.message : null === jk ? null : [jk];
          return null !== wk && this.statuses.set(Rk, {
            ok: Yk.ok,
            text: wk,
            until: Date.now() + 4e3
          }), this.onChange(), Yk
        }))
      }
      show(kk, Rk) {
        this.statuses.set(kk, {
          ...Rk,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(kk) {
        for (const [Rk, jk] of this.statuses) jk.until <= kk && this.statuses.delete(Rk)
      }
      nextDeadline() {
        let kk = null;
        for (const jk of this.statuses.values()) {
          var Rk;
          kk = Math.min(null !== (Rk = kk) && void 0 !== Rk ? Rk : 1 / 0, jk.until)
        }
        return kk
      }
      statusOf(kk, Rk) {
        const jk = this.statuses.get(kk);
        return !jk || jk.until <= Rk ? null : {
          ok: jk.ok,
          text: jk.text
        }
      }
      isPending(kk) {
        return this.pending.has(kk)
      }
    }
  },
  42081: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      e: () => Ak,
      i: () => Uk,
      l: () => yk,
      p: () => wk,
      t: () => rk,
      w: () => Qk
    });
    const rk = 2;

    function Yk(kk, Rk, jk) {
      const rk = kk.filter((kk => kk.name !== Rk)),
        Yk = rk.filter((kk => "none" === kk.role)).sort(((kk, Rk) => Rk.at - kk.at)),
        Qk = rk.filter((kk => "none" !== kk.role)).sort(((kk, Rk) => jk.indexOf(kk.role) - jk.indexOf(Rk.role) || Rk.at - kk.at));
      return [...kk.some((kk => kk.name === Rk)) && null !== Rk ? [Rk] : [], ...[...Yk, ...Qk].map((kk => kk.name))]
    }

    function Qk(kk, Rk) {
      const jk = kk.banned.map((kk => kk.name)),
        rk = new Set(jk);
      return {
        here: Yk(kk.here, Rk, kk.roles.map((kk => kk.role))),
        away: kk.away.filter((kk => !rk.has(kk.name))).map((kk => kk.name)),
        banned: jk
      }
    }

    function wk(kk, Rk, jk) {
      const rk = new Set([...kk.here, ...kk.away, ...kk.banned]),
        Yk = Qk(Rk, jk),
        wk = Rk => {
          const jk = Yk[Rk].filter((kk => !rk.has(kk)));
          for (const kk of jk) rk.add(kk);
          return [...kk[Rk], ...jk]
        };
      return {
        here: wk("here"),
        away: wk("away"),
        banned: wk("banned")
      }
    }

    function Tk(kk, Rk) {
      const jk = kk.here.find((kk => kk.name === Rk));
      if (jk) return {
        section: "here",
        player: jk
      };
      const rk = kk.banned.find((kk => kk.name === Rk));
      if (rk) return {
        section: "banned",
        bannedAt: rk.at
      };
      const Yk = kk.away.find((kk => kk.name === Rk));
      return Yk ? {
        section: "away",
        player: Yk
      } : {
        section: "gone"
      }
    }
    const ck = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function yk(kk) {
      const Rk = kk.can.roles.filter((Rk => "none" !== Rk || "none" !== kk.role));
      return Rk.some((Rk => Rk !== kk.role)) ? Rk : []
    }

    function Uk(kk, Rk) {
      if ("banned" === kk.section) return {
        ...ck,
        unban: !0
      };
      if ("gone" === kk.section) return ck;
      const {
        player: jk
      } = kk, rk = "here" === kk.section, Yk = yk(jk), Qk = rk && Rk && null !== jk.gamemode && jk.can.gamemode;
      return {
        gamemode: Qk,
        roles: Yk,
        fixedRole: 0 !== Yk.length || "none" === jk.role && !Qk ? null : jk.role,
        kick: rk && jk.can.kick,
        ban: jk.can.ban,
        unban: !1
      }
    }

    function Ak(kk, Rk) {
      return kk.here.filter((kk => kk.name !== Rk && "none" === kk.role && kk.can.kick)).length
    }
  },
  42446: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      g: () => Tk
    });
    var rk = jk(76),
      Yk = jk(4311),
      Qk = jk(42072);

    function wk() {
      const kk = (0, Yk.i)("lobbyManage"),
        [Rk, jk] = (0, rk.useReducer)((kk => kk + 1), 0),
        [wk] = (0, rk.useState)((() => new Qk.e(jk)));
      return (0, rk.useEffect)((() => {
        const kk = wk.nextDeadline();
        if (null === kk) return;
        const Rk = setTimeout((() => {
          wk.expire(Date.now()), jk()
        }), Math.max(0, kk - Date.now()));
        return () => {
          clearTimeout(Rk)
        }
      })), (0, rk.useMemo)((() => null === kk ? null : {
        state: kk,
        send: (kk, Rk, rk) => {
          const Yk = wk.send(kk, Rk, null !== rk && void 0 !== rk ? rk : null);
          return jk(), Yk
        },
        statusOf: kk => wk.statusOf(kk, Date.now()),
        showStatus: (kk, Rk) => {
          wk.show(kk, Rk)
        },
        isPending: kk => wk.isPending(kk)
      }), [kk, Rk, wk])
    }

    function Tk() {
      const [kk, Rk] = (0, rk.useState)(new Map);
      return {
        get: Rk => kk.get(Rk),
        hold: (0, rk.useCallback)(((kk, jk, rk) => {
          Rk((Rk => new Map(Rk).set(kk, jk))), rk.then((() => {
            Rk((Rk => {
              const jk = new Map(Rk);
              return jk.delete(kk), jk
            }))
          }))
        }), [])
      }
    }
  },
  44684: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    var rk = jk(76);

    function Yk(kk) {
      let {
        pages: Rk,
        bodyRef: jk,
        innerRef: Yk,
        tabsRef: Qk,
        mountedCount: wk,
        lastMounted: Tk,
        placeFocused: ck
      } = kk;
      const yk = (0, rk.useRef)(new Map),
        [Uk, Ak] = (0, rk.useState)(null),
        Ck = (0, rk.useRef)(Uk),
        Ek = (0, rk.useRef)(0),
        [Gk, Lk] = (0, rk.useState)(Rk[0]),
        Dk = null !== Uk && void 0 !== Uk ? Uk : Rk.includes(Gk) ? Gk : Rk[0],
        bk = (0, rk.useRef)(ck);
      bk.current = ck;
      const Bk = kk => {
          Ck.current = kk, Ak(kk)
        },
        Ik = kk => {
          var Rk;
          const rk = jk.current,
            Yk = yk.current.get(kk);
          void 0 !== Yk && (!0 !== (null === (Rk = bk.current) || void 0 === Rk ? void 0 : Rk.call(bk, Yk)) && (null === Yk.previousElementSibling ? rk.scrollTop = 0 : Yk.scrollIntoView({
            block: "start"
          })), Ek.current = rk.scrollTop)
        },
        dk = () => {
          null !== Ck.current && Ik(Ck.current)
        },
        lk = () => {
          const kk = jk.current,
            rk = kk.getBoundingClientRect().top,
            Yk = Rk.map((kk => {
              var Rk, jk;
              return (null !== (Rk = null === (jk = yk.current.get(kk)) || void 0 === jk ? void 0 : jk.getBoundingClientRect().top) && void 0 !== Rk ? Rk : 1 / 0) - rk
            })),
            Qk = null === Tk && kk.scrollTop + kk.clientHeight >= kk.scrollHeight - 1;
          Lk(Rk[function(kk, Rk) {
            if (Rk) return kk.length - 1;
            const jk = kk.findLastIndex((kk => kk <= 1));
            return Math.max(0, jk)
          }(Yk, Qk)])
        },
        Sk = () => {
          null !== Ck.current && (Bk(null), lk())
        };
      (0, rk.useLayoutEffect)((() => {
        null === Ck.current || Rk.includes(Ck.current) || Sk()
      })), (0, rk.useLayoutEffect)((() => {
        const kk = Ck.current;
        null !== kk && (null === Tk || Rk.indexOf(Tk) < Rk.indexOf(kk)) && Ik(kk)
      }), [wk]), (0, rk.useEffect)((() => {
        const kk = new ResizeObserver(dk);
        return kk.observe(jk.current), kk.observe(Yk.current), () => {
          kk.disconnect()
        }
      }), []);
      const qk = (0, rk.useRef)(new Map);
      return {
        lit: Dk,
        held: Uk,
        jumpTo: kk => {
          Bk(kk), Ik(kk)
        },
        placeHeld: dk,
        sectionRef: kk => {
          let Rk = qk.current.get(kk);
          return void 0 === Rk && (Rk = Rk => {
            Rk ? yk.current.set(kk, Rk) : yk.current.delete(kk)
          }, qk.current.set(kk, Rk)), Rk
        },
        scrollerProps: {
          onScroll: () => {
            null === Ck.current ? lk() : Math.abs(jk.current.scrollTop - Ek.current) > 1 && Sk()
          },
          onClick: kk => {
            var Rk;
            null !== (Rk = Qk.current) && void 0 !== Rk && Rk.contains(kk.target) || Sk()
          },
          onFocus: kk => {
            var Rk;
            const jk = null === Ck.current ? null : yk.current.get(Ck.current);
            !jk || jk.contains(kk.target) || null !== (Rk = Qk.current) && void 0 !== Rk && Rk.contains(kk.target) || Sk()
          }
        }
      }
    }
  },
  42339: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ak
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(2307),
      Tk = jk(1970),
      ck = jk(1982),
      yk = jk(1867),
      Uk = jk(1413);

    function Ak(kk) {
      let {
        label: Rk,
        icon: jk,
        placeholder: Yk,
        onSubmit: Ak
      } = kk;
      const Ck = (0, rk.useRef)(null),
        [Ek, Gk] = (0, rk.useState)(""),
        [Lk, Dk] = (0, rk.useState)("Enter"),
        [bk, Bk] = (0, rk.useState)(null);
      (0, rk.useEffect)((() => {
        if ("Success" !== Lk && "Error" !== Lk) return;
        const kk = setTimeout((() => {
          "Success" === Lk && Ck.current && (Ck.current.value = "", Gk("")), Dk("Enter")
        }), "Success" === Lk ? 1e3 : 4e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Lk]);
      const Ik = () => {
        const kk = Ek.trim();
        "" !== kk && "Enter" === Lk && (Dk("Loading"), Ak(kk).then((kk => {
          Ck.current && ("error" in kk ? null === kk.error ? Dk("Enter") : (Bk(kk.error), Dk("Error")) : Dk("Success"))
        })))
      };
      return (0, Uk.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: kk => {
          kk.target === Ck.current && "Escape" !== kk.key && kk.stopPropagation()
        },
        children: [(0, Uk.jsxs)("div", {
          className: Qk()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Lk}`),
          children: ["Loading" === Lk && (0, Uk.jsx)(ck.c, {}), "Success" === Lk && (0, Uk.jsx)(yk.e, {
            name: "check"
          }), "Error" === Lk && bk]
        }), (0, Uk.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Uk.jsx)(wk.d, {
            className: "PlayerSearchInput",
            domRef: Ck,
            maxLength: 32,
            placeholderText: Yk,
            ariaLabel: Yk,
            stopPropagation: !1,
            onValueChange: kk => {
              Gk(kk)
            },
            onEnter: Ik
          }), (0, Uk.jsxs)(Tk.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Lk || "" === Ek.trim(),
            onClick: Ik,
            children: [(0, Uk.jsx)(yk.e, {
              name: jk
            }), " ", Rk]
          })]
        })]
      })
    }
  },
  42320: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1528),
      Tk = jk(1867),
      ck = jk(1413);
    const yk = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Uk = ["unlisted", "public", "whitelist", "private"];

    function Ak(kk) {
      let {
        visibility: Rk,
        onPick: jk
      } = kk;
      const {
        t: Yk
      } = (0, wk.D)(), Ak = (0, rk.useRef)([]);
      return (0, ck.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Yk("worldSocial:whoCanJoin"),
        children: Uk.map(((kk, rk) => {
          const wk = kk === Rk;
          return (0, ck.jsxs)("button", {
            ref: kk => {
              Ak.current[rk] = kk
            },
            type: "button",
            className: Qk()("WorldSocialTile", {
              WorldSocialTileSelected: wk
            }),
            "aria-pressed": wk,
            tabIndex: wk ? 0 : -1,
            onKeyDown: kk => {
              ((kk, Rk) => {
                const jk = "ArrowRight" === kk.key || "ArrowDown" === kk.key ? 1 : "ArrowLeft" === kk.key || "ArrowUp" === kk.key ? -1 : 0;
                var rk;
                0 !== jk && (kk.preventDefault(), null === (rk = Ak.current[(Rk + jk + Uk.length) % Uk.length]) || void 0 === rk || rk.focus())
              })(kk, rk)
            },
            onClick: () => {
              jk(kk)
            },
            children: [(0, ck.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, ck.jsx)(Tk.e, {
                name: yk[kk]
              })
            }), (0, ck.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, ck.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Yk(`worldSocial:${kk}`)
              }), (0, ck.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Yk(`worldSocial:${kk}Description`)
              })]
            })]
          }, kk)
        }))
      })
    }
  },
  42332: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk
    });
    var rk = jk(1528),
      Yk = jk(5367),
      Qk = jk(6816),
      wk = jk(1413);

    function Tk(kk) {
      let {
        vA: Rk,
        children: jk,
        ...Tk
      } = kk;
      const {
        t: ck
      } = (0, rk.D)();
      return (0, wk.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Rk.onChange(!Rk.on)
        },
        children: (0, wk.jsx)(Yk.d, {
          ...Tk,
          opensProfileCard: !1,
          children: (0, wk.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: kk => {
              kk.stopPropagation()
            },
            children: [jk, (0, wk.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, wk.jsx)(Qk.c, {
                checked: Rk.on,
                disabled: !1,
                ariaLabel: ck("worldSocial:letJoin", {
                  playerName: Tk.playerSocialPreview.name
                }),
                onChange: kk => {
                  Rk.onChange(kk.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42316: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dk
    });
    var rk = jk(76),
      Yk = jk(1528),
      Qk = jk(2220),
      wk = jk(117),
      Tk = jk(21),
      ck = jk(1995),
      yk = jk(5415),
      Uk = jk(6719),
      Ak = jk(38977),
      Ck = jk(1970),
      Ek = jk(1867),
      Gk = jk(1606),
      Lk = jk(1413);

    function Dk(kk) {
      let {
        worldCode: Rk,
        message: jk,
        discordInvite: Dk
      } = kk;
      const {
        t: bk
      } = (0, Yk.D)(), {
        isTouchScreen: Bk
      } = (0, Tk.p)(["isTouchScreen"]), Ik = wk.featureFlags.canUseInviteLinks || (0, yk.d)(), dk = (0, Ak.g)(Ik && null === jk), [lk, Sk] = (0, yk.j)(), qk = (0, rk.useRef)(null);
      if (null !== jk) return (0, Lk.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Lk.jsx)(Ek.e, {
          name: "lock"
        }), (0, Lk.jsx)("span", {
          children: jk
        })]
      });
      const nk = Ik ? dk : Rk,
        Kk = Bk && Ik && (0, yk.e)();
      return (0, Lk.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!Ik && (0, Lk.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: bk("worldSocial:worldCode")
        }), (0, Lk.jsx)(Gk.b, {
          as: "input",
          level: 2,
          surface: "input",
          ref: qk,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== nk && void 0 !== nk ? nk : "",
          "aria-label": bk(Ik ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: kk => {
            kk.currentTarget.select()
          }
        }), (0, Lk.jsxs)(Ck.d, {
          className: "WorldSocialCopy",
          disabled: null === nk,
          onClick: () => {
            null !== nk && (0, yk.g)(nk, {
              useShareSheet: Kk,
              onOutcome: kk => {
                if ((0, ck.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== kk || Ik ? kk : "code"
                  }), "copied" === kk) Sk();
                else if ("failed" === kk) {
                  var Rk;
                  null === (Rk = qk.current) || void 0 === Rk || Rk.focus(), Qk.e.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, Lk.jsx)(Ek.e, {
            name: lk ? "check" : Kk ? "up-from-bracket" : "copy"
          }), " ", bk(lk ? "general:copied" : Kk ? "worldSocial:share" : "general:copy")]
        }), Dk && (0, Lk.jsxs)(Ck.d, {
          className: "WorldSocialCopy",
          onClick: Uk.openDiscordInvite,
          children: [(0, Lk.jsx)(Ek.e, {
            name: "user-plus"
          }), " ", bk("general:invite")]
        })]
      })
    }
  },
  42327: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ek,
      f: () => Ck,
      i: () => Ak
    });
    var rk = jk(757),
      Yk = jk(1528),
      Qk = jk(2205),
      wk = jk(5367),
      Tk = jk(4940),
      ck = jk(1970),
      yk = jk(42332),
      Uk = jk(1413);

    function Ak(kk, Rk) {
      var jk;
      return {
        isError: !1,
        name: kk,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Rk && void 0 !== Rk ? Rk : {},
        nameColour: null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.nameColour) && void 0 !== jk ? jk : rk.e,
        location: {
          status: "offline"
        }
      }
    }

    function Ck(kk) {
      let {
        player: Rk,
        isFriend: jk = !1,
        status: rk,
        showLocation: ck = void 0 === rk,
        vA: Ak,
        onSendFriendRequest: Ck,
        actions: Ek,
        zIndex: Gk
      } = kk;
      const {
        t: Lk
      } = (0, Yk.D)();
      let Dk = rk;
      null !== Ak && void 0 !== Ak && Ak.on && (Dk = (0, Uk.jsxs)(Uk.Fragment, {
        children: [null !== rk && void 0 !== rk ? rk : (0, Uk.jsx)(Tk.b, {
          socialPreview: Rk
        }), (0, Uk.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Lk("worldSocial:canJoin")]
        })]
      }));
      const bk = {
        playerSocialPreview: Rk,
        isFriend: jk,
        hideFriendBadge: !0,
        onFriendRemoved: jk ? kk => {
          Qk.d.removeFriendFromState(kk)
        } : void 0,
        status: Dk,
        showLocation: ck,
        onSendFriendRequest: Ck,
        zIndex: Gk
      };
      return Ak ? (0, Uk.jsx)(yk.d, {
        ...bk,
        vA: Ak,
        children: Ek
      }) : (0, Uk.jsx)(wk.d, {
        ...bk,
        opensProfileCard: !1,
        children: Ek || void 0
      })
    }

    function Ek(kk) {
      let {
        row: Rk,
        vA: jk,
        canInvite: rk,
        invited: Qk,
        onInvite: wk,
        zIndex: Tk
      } = kk;
      const {
        t: yk
      } = (0, Yk.D)(), Ak = "online" === Rk.place ? ck.d : ck.e;
      return (0, Uk.jsx)(Ck, {
        player: Rk.friend,
        isFriend: !0,
        status: "here" === Rk.place ? yk("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        vA: jk,
        zIndex: Tk,
        actions: rk && (0, Uk.jsx)(Ak, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Qk,
          onClick: wk,
          ariaLabel: `${yk("worldSocial:invite")} ${Rk.friend.name}`,
          children: yk(Qk ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42306: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      g: () => wk,
      i: () => yk
    });
    var rk = jk(76),
      Yk = jk(3089),
      Qk = jk(2220);

    function wk(kk) {
      const Rk = {
        lobbyName: kk,
        answer: null,
        response: Yk.c.getSocialSettings(kk)
      };
      return Rk.response.then((kk => {
        Rk.answer = kk
      })), Rk
    }
    const Tk = new Map;

    function ck(kk) {
      Tk.set(kk.lobbyName, kk)
    }

    function yk(kk) {
      const [Rk] = (0, rk.useState)((() => function(kk) {
        var Rk;
        const jk = null !== (Rk = Tk.get(kk)) && void 0 !== Rk ? Rk : null;
        return null !== jk && void 0 !== jk && jk.answer && "error" in jk.answer ? null : jk
      }(kk))), [jk, wk] = (0, rk.useState)((() => null !== Rk && void 0 !== Rk && Rk.answer && "settings" in Rk.answer ? Rk.answer.settings : null)), [ck, yk] = (0, rk.useState)(!0), [Uk, Ak] = (0, rk.useState)(null !== jk), Ck = (0, rk.useRef)(jk);
      Ck.current = jk;
      const Ek = (0, rk.useRef)(0),
        Gk = (0, rk.useRef)(0),
        Lk = (0, rk.useRef)(!1),
        Dk = (0, rk.useRef)(!0),
        bk = (0, rk.useCallback)((async Rk => {
          const jk = ++Ek.current,
            rk = await (null !== Rk && void 0 !== Rk ? Rk : Yk.c.getSocialSettings(kk));
          Dk.current && jk === Ek.current && (Ak(!0), yk(!1), "error" in rk || wk(rk.settings))
        }), [kk]),
        Bk = (0, rk.useCallback)((() => {
          yk(!0), bk()
        }), [bk]),
        Ik = (0, rk.useCallback)((() => {
          Gk.current > 0 ? Lk.current = !0 : bk()
        }), [bk]);
      (0, rk.useEffect)((() => (Dk.current = !0, Tk.delete(kk), yk(!0), bk(null === Rk || void 0 === Rk ? void 0 : Rk.response), () => {
        Dk.current = !1
      })), [bk, kk, Rk]);
      const dk = kk => {
        Ek.current++, yk(!1), Ck.current = kk, wk(kk)
      };
      return {
        settings: jk,
        loading: ck,
        answered: Uk,
        retry: Bk,
        refresh: Ik,
        change: async function(Rk, jk) {
          let {
            quiet: rk = !1,
            onAnswer: wk
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Tk = Ck.current;
          if (null === Tk) return !1;
          dk(jk(Tk)), Gk.current > 0 && (Lk.current = !0), Gk.current++;
          const ck = await Yk.c.setSocialSettings(kk, Rk);
          Gk.current--;
          const yk = !("error" in ck);
          if (!Dk.current) return yk;
          if (null === wk || void 0 === wk || wk(ck), rk);
          else if ("error" in ck) Qk.e.showMessage({
            translationKey: ck.error
          });
          else
            for (const kk of ck.notFound) Qk.e.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: kk
              }
            });
          if (Gk.current > 0) return yk;
          const Uk = Lk.current;
          return Lk.current = !1, !Uk && "settings" in ck ? dk(ck.settings) : (Uk || dk(Tk), bk()), yk
        }
      }
    }
  },
  42308: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      const jk = Rk.toLowerCase();
      for (const rk of kk)
        if (rk.toLowerCase() === jk) return !0;
      return !1
    }

    function Yk(kk, Rk, jk) {
      const Yk = [],
        Qk = [],
        wk = [];
      for (const Tk of kk) !Tk.isError && Tk.name && ("inGame" === Tk.location.status && Tk.location.inLobbyName === Rk || rk(jk, Tk.name) ? Qk.push({
        friend: Tk,
        place: "here"
      }) : "offline" === Tk.location.status ? wk.push({
        friend: Tk,
        place: "offline"
      }) : Yk.push({
        friend: Tk,
        place: "online"
      }));
      return [...Yk, ...Qk, ...wk]
    }

    function Qk(kk, Rk, jk) {
      const Yk = [],
        Qk = kk.flatMap((kk => "here" === kk.place ? [kk.friend.name] : []));
      for (const wk of [...Qk, ...Rk]) rk(Yk, wk) || rk(jk, wk) || Yk.push(wk);
      return Yk
    }

    function wk(kk, Rk) {
      return null === kk || void 0 === kk || !kk.canManage || rk(kk.whitelist, Rk) ? "none" : "whitelist" === kk.visibility ? "required" : "quiet"
    }

    function Tk(kk) {
      if (null === kk) return !0;
      const {
        visibility: Rk
      } = kk;
      return "public" === Rk || "unlisted" === Rk || "whitelist" === Rk && kk.canManage
    }

    function ck(kk, Rk, jk) {
      if (jk) {
        const jk = Rk.filter((Rk => !rk(kk.whitelist, Rk)));
        return {
          ...kk,
          whitelist: [...kk.whitelist, ...jk]
        }
      }
      return {
        ...kk,
        whitelist: kk.whitelist.filter((kk => !rk(Rk, kk)))
      }
    }

    function yk(kk, Rk) {
      const jk = [];
      for (let rk = 0; rk < kk.length; rk += Rk) jk.push(kk.slice(rk, rk + Rk));
      return jk
    }
    jk.d(Rk, {
      c: () => Tk,
      g: () => Qk,
      h: () => Yk,
      k: () => rk,
      o: () => yk,
      q: () => wk,
      t: () => ck
    })
  },
  42588: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk
    });
    var rk = jk(76),
      Yk = jk(4311);

    function Qk() {
      const kk = (0, Yk.i)("lobbyLeaderboardInfo");
      return (0, rk.useMemo)((() => function(kk) {
        if (null === kk) return null;
        const Rk = Object.entries(kk),
          jk = Rk.filter((kk => {
            let [, Rk] = kk;
            return void 0 !== Rk
          }));
        if (jk.length === Rk.length) return kk;
        const rk = Object.fromEntries(jk),
          Yk = Object.keys(kk).filter((kk => !Object.hasOwn(rk, kk)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Yk.join(", ")}`), rk
      }(kk)), [kk])
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);