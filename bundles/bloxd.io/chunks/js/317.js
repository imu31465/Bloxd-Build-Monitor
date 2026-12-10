export const id = 317;
export const ids = [317];
export const modules = {
  42432: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      LobbyManageView: () => Tt
    });
    var bf = If(77),
      ef = If(1799),
      Lf = If(40800),
      nf = If(3977),
      Ef = If(3979),
      af = If(3952),
      df = If(40347);

    function sf() {
      const [ff, tf] = (0, bf.useState)(new Map);
      return {
        get: tf => ff.get(tf),
        hold: (0, bf.useCallback)(((ff, If, bf) => {
          tf((tf => new Map(tf).set(ff, If))), bf.then((() => {
            tf((tf => {
              const If = new Map(tf);
              return If.delete(ff), If
            }))
          }))
        }), [])
      }
    }
    var Df = If(1293),
      zf = If.n(Df),
      uf = If(1379),
      Xf = If(1686),
      of = If(1776),
      Cf = If(4988),
      wf = If(4573),
      Uf = If(5750);
    var Jf = If(2455),
      rf = If(1768),
      Tf = If(40355),
      Of = If(4850),
      kf = If(4994),
      Kf = If(40589),
      lf = If(5414),
      Bf = If(452);

    function Qf(ff, tf, If) {
      return tf.map((tf => {
        if ("string" === typeof tf) return tf;
        const bf = "str" in tf ? tf.str : tf;
        return "string" === typeof bf ? bf : "entityName" in bf ? bf.entityName : "translationKey" in bf ? ff(bf.translationKey, (0, uf.r)(bf.params, If)) : ""
      })).join("")
    }

    function Yf(ff, tf, If, bf, ef) {
      return ef - bf < 6e4 ? ff(`${If}JustNow`) : ff(If, {
        time: (0, Bf.cb)((0, uf.q)(tf, If), bf, ef)
      })
    }
    var Af = If(2373),
      Sf = If(2061),
      Vf = If(1474);

    function jf(ff) {
      let {
        status: tf
      } = ff;
      return (0, Vf.jsx)("span", {
        className: zf()("LobbyManageStatus", {
          LobbyManageStatusRefused: !tf.ok
        }),
        children: (0, Vf.jsx)(Af.d, {
          text: tf.text
        })
      })
    }

    function Rf(ff) {
      let {
        names: tf,
        cap: If,
        filterFrom: ef,
        moreLabel: Lf,
        reveal: nf = null,
        renderRow: Ef
      } = ff;
      const {
        t: af
      } = (0, uf.B)(), [df, sf] = (0, bf.useState)(!1), [Df, zf] = (0, bf.useState)(""), of = df || null !== nf && tf.indexOf(nf) >= If, wf = (of || tf.length <= If) && null !== ef && tf.length > ef, Uf = Df.trim().toLowerCase();
      let Jf = of ? tf : tf.slice(0, If);
      return wf && "" !== Uf && (Jf = Jf.filter((ff => ff.toLowerCase().includes(Uf)))), (0, Vf.jsxs)(Vf.Fragment, {
        children: [wf && (0, Vf.jsx)(Sf.d, {
          className: "LobbyManageFilter",
          placeholderText: af("lobbyManage:findName"),
          ariaLabel: af("lobbyManage:findName"),
          onValueChange: ff => {
            zf(ff)
          }
        }), Jf.length > 0 && (0, Vf.jsx)("div", {
          className: "PlayerRows",
          children: Jf.map(((ff, tf) => Ef(ff, Jf.length - tf)))
        }), !of && tf.length > If && (0, Vf.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Vf.jsx)(Cf.b, {
            label: (0, Vf.jsxs)(Vf.Fragment, {
              children: [Lf, " ", (0, Vf.jsx)(Xf.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              sf(!0)
            }
          })
        })]
      })
    }

    function Pf(ff) {
      let {
        value: tf,
        placeholder: If,
        ariaLabel: ef,
        maxLength: Lf,
        wide: nf = !1,
        onSave: Ef
      } = ff;
      const af = (0, bf.useRef)(null),
        [df, sf] = (0, bf.useState)(0),
        Df = (0, bf.useRef)(!0),
        uf = (0, bf.useRef)(null),
        Xf = (0, bf.useRef)({
          value: tf,
          onSave: Ef
        });
      Xf.current = {
        value: tf,
        onSave: Ef
      };
      const of = () => {
        const ff = uf.current;
        uf.current = null, null !== ff && ff !== Xf.current.value && Xf.current.onSave(ff).then((() => {
          Df.current && sf((ff => ff + 1))
        }))
      };
      return (0, bf.useEffect)((() => {
        null === uf.current && af.current && (af.current.value = tf)
      }), [tf, df]), (0, bf.useEffect)((() => () => {
        Df.current = !1, of()
      }), []), (0, Vf.jsx)("div", {
        className: zf()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: nf
        }),
        onBlur: of,
        children: (0, Vf.jsx)(Sf.d, {
          domRef: af,
          defaultValue: tf,
          placeholderText: If,
          ariaLabel: ef,
          maxLength: Lf,
          onValueChange: ff => {
            uf.current = ff
          },
          onEnter: of
        })
      })
    }
    const yf = ["mod", "coOwner"],
      mf = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function hf(ff) {
      var tf, If, Lf;
      let {
        name: nf,
        place: Ef,
        openedIn: af,
        isYou: df,
        manage: Df,
        hiddenNames: zf,
        zIndex: of
      } = ff;
      const {
        t: Cf,
        selectedLanguage: wf
      } = (0, uf.B)(), [Uf, Jf] = (0, bf.useState)(null), {
        state: Bf
      } = Df, Af = `player:${nf}`, Sf = (0, Tf.g)(Ef, null !== Bf.gamemodes), Rf = Df.statusOf(Af), Pf = Df.isPending(Af), hf = sf(), vf = Date.now(), Nf = ff => {
        var tf, If;
        return null !== (tf = null === (If = (ff => Bf.roles.find((tf => tf.role === ff)))(ff)) || void 0 === If ? void 0 : If.label) && void 0 !== tf ? tf : ff
      }, Gf = ff => {
        const tf = mf[ff];
        return void 0 === tf ? void 0 : Cf(tf)
      }, Zf = "here" === Ef.section || "away" === Ef.section ? Ef.player : null, xf = null !== (tf = hf.get("role")) && void 0 !== tf ? tf : null === Zf || void 0 === Zf ? void 0 : Zf.role, Mf = "here" === Ef.section ? Ef.player.id : null, {
        playerSocialPreview: Wf,
        isFriend: qf
      } = null === Mf ? {
        playerSocialPreview: (0, Kf.f)(nf, null),
        isFriend: !1
      } : (0, kf.l)(Mf, nf), gf = function() {
        Df.send(...arguments)
      }, pf = (ff, tf) => {
        hf.hold("role", ff, Df.send({
          type: "setRole",
          name: nf,
          role: ff
        }, Af, tf))
      };
      let Ff = null;
      if ("ban" === (null === Uf || void 0 === Uf ? void 0 : Uf.kind)) Ff = Cf("lobbyManageEntry:banConfirm", {
        playerName: nf
      });
      else if ("role" === (null === Uf || void 0 === Uf ? void 0 : Uf.kind)) {
        var Hf;
        Ff = `${Cf("lobbyManage:roleConfirm",{playerName:nf,role:Nf(Uf.role)})} ${null!==(Hf=Gf(Uf.role))&&void 0!==Hf?Hf:""}`
      } else if (Rf) Ff = (0, Vf.jsx)(jf, {
        status: Rf
      });
      else if (df) Ff = Cf("lobbyManage:you");
      else if ("here" === Ef.section) "none" === Ef.player.role && vf - Ef.player.at < 6e5 && (Ff = Yf(Cf, wf.code, "lobbyManage:joinedAgo", Ef.player.at, vf));
      else if ("away" === Ef.section) {
        if (Ef.player.at > 0) {
          const ff = "kicked" === Ef.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          Ff = Yf(Cf, wf.code, ff, Ef.player.at, vf)
        }
      } else "banned" === Ef.section ? null !== Ef.bannedAt && (Ff = Yf(Cf, wf.code, "lobbyManage:bannedAgo", Ef.bannedAt, vf)) : "banned" === af && (Ff = Cf("lobbyManageEntry:unbanned"));
      return (0, Vf.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": nf,
        children: (0, Vf.jsxs)(Of.e, {
          playerSocialPreview: Wf,
          isFriend: qf,
          status: Ff,
          opensProfileCard: !df && (0, kf.m)(!0, nf, zf),
          zIndex: of,
          children: [null !== Uf && (0, Vf.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === Uf.kind && (0, Vf.jsxs)(rf.V, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Jf(null), gf({
                  type: "ban",
                  name: nf
                }, Af)
              },
              children: [(0, Vf.jsx)(Xf.b, {
                name: "gavel"
              }), (0, Vf.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Cf("lobbyManageEntry:ban")
              })]
            }), "role" === Uf.kind && (0, Vf.jsx)(rf.i, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: Uf.role
              },
              onClick: () => {
                Jf(null), pf(Uf.role)
              },
              children: Cf("lobbyManage:makeRole", {
                role: Nf(Uf.role)
              })
            }), (0, Vf.jsx)(rf.k, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Jf(null)
              },
              children: Cf("general:cancel")
            })]
          }), null === Uf && (0, Vf.jsxs)(Vf.Fragment, {
            children: [(0, Vf.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Sf.gamemode && null !== Zf && (0, Vf.jsx)(lf.d, {
                options: (null !== (If = Bf.gamemodes) && void 0 !== If ? If : []).map((ff => ({
                  value: ff.value,
                  label: Qf(Cf, ff.label, zf)
                }))),
                value: null !== (Lf = hf.get("gamemode")) && void 0 !== Lf ? Lf : Zf.gamemode,
                disabled: Pf,
                revealOnOpen: !0,
                onChange: ff => {
                  (0, ef.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ff.value
                  }), hf.hold("gamemode", ff.value, Df.send({
                    type: "setGamemode",
                    name: nf,
                    gamemode: ff.value
                  }, Af))
                }
              }), Sf.roles.length > 0 && null !== Zf && (0, Vf.jsx)(lf.d, {
                options: [...Bf.roles].reverse().filter((ff => Sf.roles.includes(ff.role))).map((ff => ({
                  value: ff.role,
                  label: ff.label
                }))),
                value: "none" === xf ? void 0 : xf,
                placeholder: Cf("lobbyManageEntry:giveRole"),
                disabled: Pf,
                revealOnOpen: !0,
                onChange: ff => {
                  var tf;
                  (tf = ff.value) !== (null === Zf || void 0 === Zf ? void 0 : Zf.role) && (yf.includes(tf) ? Jf({
                    kind: "role",
                    role: tf
                  }) : ((0, ef.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: tf
                  }), pf(tf, Gf(tf))))
                }
              }), null !== Sf.fixedRole && (0, Vf.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Nf(Sf.fixedRole)
              })]
            }), (0, Vf.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Sf.kick && (0, Vf.jsxs)(rf.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Cf("lobbyManageEntry:kick")} ${nf}`,
                disabled: Pf,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  gf({
                    type: "kick",
                    name: nf
                  }, Af)
                },
                children: [(0, Vf.jsx)(Xf.b, {
                  name: "person-falling-burst"
                }), (0, Vf.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Cf("lobbyManageEntry:kick")
                })]
              }), Sf.ban && (0, Vf.jsxs)(rf.X, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Cf("lobbyManageEntry:ban")} ${nf}`,
                disabled: Pf,
                padDestructive: !0,
                onClick: () => {
                  Jf({
                    kind: "ban"
                  })
                },
                children: [(0, Vf.jsx)(Xf.b, {
                  name: "gavel"
                }), (0, Vf.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Cf("lobbyManageEntry:ban")
                })]
              }), Sf.unban && (0, Vf.jsxs)(rf.k, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Cf("lobbyManageEntry:unban")} ${nf}`,
                disabled: Pf,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  gf({
                    type: "unban",
                    name: nf
                  }, Af)
                },
                children: [(0, Vf.jsx)(Xf.b, {
                  name: "user-unlock"
                }), (0, Vf.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Cf("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }

    function vf(ff) {
      var tf, If, ef, Lf;
      let {
        manage: nf,
        focusRequest: Ef,
        onFocused: af
      } = ff;
      const {
        t: df
      } = (0, uf.B)(), sf = (0, Jf.i)("players"), Df = (0, Jf.i)("hiddenPlayerNames"), zf = (0, bf.useRef)(null), {
        state: of
      } = nf, wf = null === sf.localId ? null : null !== (tf = null === (If = sf.byId[sf.localId]) || void 0 === If ? void 0 : If.name) && void 0 !== tf ? tf : null, [Uf] = (0, bf.useState)((() => (0, Tf.s)(of, wf))), Of = (0, Tf.l)(Uf, of, wf), [kf, Kf] = (0, bf.useState)(!1), lf = (0, Tf.e)(of, wf), Bf = nf.statusOf("kickAll");
      (0, bf.useEffect)((() => {
        var ff, tf;
        if (null === Ef) return;
        const If = null === (ff = zf.current) || void 0 === ff ? void 0 : ff.querySelector(`[data-lobby-manage-row="${CSS.escape(Ef.name)}"]`);
        null === If || void 0 === If || If.scrollIntoView({
          block: "center"
        }), null === If || void 0 === If || null === (tf = If.querySelector(".ProfilePreview")) || void 0 === tf || tf.focus({
          preventScroll: !0
        }), af(Ef.seq)
      }), [null === Ef || void 0 === Ef ? void 0 : Ef.seq]);
      const Qf = ff => (tf, If) => (0, Vf.jsx)(hf, {
        name: tf,
        place: (0, Tf.c)(of, tf),
        openedIn: ff,
        isYou: tf === wf,
        manage: nf,
        hiddenNames: Df,
        zIndex: If
      }, tf);
      return (0, Vf.jsxs)("div", {
        ref: zf,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Of.here.length > 0 && (0, Vf.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Vf.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Vf.jsx)(Cf.b, {
              label: df("lobbyManage:here"),
              meta: of.here.length
            }), lf >= Tf.p && !kf && (0, Vf.jsxs)(rf.X, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: nf.isPending("kickAll"),
              onClick: () => {
                Kf(!0)
              },
              children: [(0, Vf.jsx)(Xf.b, {
                name: "person-falling-burst"
              }), " ", df("lobbyManage:kickAll")]
            })]
          }), kf && lf >= Tf.p && (0, Vf.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Vf.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: df("lobbyManage:kickAllConfirm", {
                count: lf
              })
            }), (0, Vf.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Vf.jsx)(rf.V, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Kf(!1), nf.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: df("lobbyManage:kickAll")
              }), (0, Vf.jsx)(rf.k, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Kf(!1)
                },
                children: df("general:cancel")
              })]
            })]
          }), Bf && (0, Vf.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Vf.jsx)(jf, {
              status: Bf
            })
          }), (0, Vf.jsx)(Rf, {
            names: Of.here,
            cap: Of.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: Qf("here")
          })]
        }), Of.away.length > 0 && (0, Vf.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Vf.jsx)(Cf.b, {
            label: df("lobbyManage:notHere"),
            meta: Of.away.length
          }), (0, Vf.jsx)(Rf, {
            names: Of.away,
            cap: 5,
            filterFrom: null,
            moreLabel: df("lobbyManage:allCount", {
              count: Of.away.length
            }),
            reveal: null !== (ef = null === Ef || void 0 === Ef ? void 0 : Ef.name) && void 0 !== ef ? ef : null,
            renderRow: Qf("away")
          })]
        }), Of.banned.length > 0 && (0, Vf.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Vf.jsx)(Cf.b, {
            label: df("lobbyManage:banned"),
            meta: Of.banned.length
          }), (0, Vf.jsx)(Rf, {
            names: Of.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: df("lobbyManage:allCount", {
              count: Of.banned.length
            }),
            reveal: null !== (Lf = null === Ef || void 0 === Ef ? void 0 : Ef.name) && void 0 !== Lf ? Lf : null,
            renderRow: Qf("banned")
          })]
        })]
      })
    }
    var Nf = If(6368),
      Gf = If(1987),
      Zf = If(40565),
      xf = If(40583),
      Mf = If(40575),
      Wf = If(40573),
      qf = If(2791),
      gf = If(40597),
      pf = If(40601);

    function Ff(ff) {
      const tf = new Set;
      for (const If of ff) tf.add(If.toLowerCase());
      return tf
    }

    function Hf(ff) {
      var tf, If;
      let {
        state: ef,
        lobbyName: Lf,
        listed: nf,
        isListed: Ef,
        aU: af,
        aK: df,
        statusOf: sf
      } = ff;
      const {
        t: Df,
        selectedLanguage: zf
      } = (0, uf.B)(), Xf = (0, Gf.i)(), of = (0, Jf.i)("players"), wf = null === of.localId ? null : null !== (tf = null === (If = of.byId[of.localId]) || void 0 === If ? void 0 : If.name) && void 0 !== tf ? tf : null, Uf = (0, bf.useMemo)((() => (0, Wf.j)(Xf.friends, Lf, ef.here.map((ff => ff.name)))), [Xf.friends, Lf, ef.here]), rf = new Map(Uf.map((ff => [ff.friend.name.toLowerCase(), ff]))), Tf = function(ff) {
        let {
          refused: tf,
          listed: If,
          here: bf,
          friends: ef,
          excluded: Lf
        } = ff;
        const nf = Ff(Lf),
          Ef = ff => ff.filter((ff => {
            const tf = ff.toLowerCase();
            return !nf.has(tf) && (nf.add(tf), !0)
          }));
        return {
          added: [],
          refused: Ef(tf),
          listed: Ef(If),
          suggested: Ef([...bf, ...ef])
        }
      }({
        refused: ef.refused.map((ff => ff.name)),
        listed: nf,
        here: ef.here.map((ff => ff.name)),
        friends: Uf.flatMap((ff => "here" === ff.place ? [] : [ff.friend.name])),
        excluded: [...null === wf ? [] : [wf], ...[...ef.here, ...ef.away].flatMap((ff => "none" === ff.role || (0, Wf.n)(nf, ff.name) ? [] : [ff.name]))]
      }), [Of] = (0, bf.useState)(Tf), [lf, Bf] = (0, bf.useState)([]), Qf = function(ff, tf, If) {
        const bf = Ff(If),
          ef = Ff([...If, ...ff.refused, ...ff.listed, ...ff.suggested]),
          Lf = If => [...ff[If].filter((ff => !bf.has(ff.toLowerCase()))), ...tf[If].filter((ff => {
            const tf = ff.toLowerCase();
            return !ef.has(tf) && (ef.add(tf), !0)
          }))];
        return {
          added: [...If],
          refused: Lf("refused"),
          listed: Lf("listed"),
          suggested: Lf("suggested")
        }
      }(Of, Tf, lf), Af = (ff, tf) => {
        var If, bf;
        const Lf = ff.toLowerCase(),
          nf = rf.get(Lf),
          df = ef.here.find((ff => ff.name.toLowerCase() === Lf)),
          uf = ef.refused.find((ff => ff.name.toLowerCase() === Lf)),
          Xf = null !== (If = null === sf || void 0 === sf ? void 0 : sf(ff)) && void 0 !== If ? If : null;
        let of = null;
        Xf ? of = (0, Vf.jsx)(jf, {
          status: Xf
        }) : uf ? of = Yf(Df, zf.code, "lobbyManage:triedToJoinAgo", uf.at, Date.now()) : nf && df ? of = Df("lobbyManage:friendHere") : nf ? of = "online" === nf.place ? Df("lobbyManage:friendOnline") : Df("lobbyManage:friend") : df && (of = Df("lobbyManage:hereStatus"));
        let Cf = null !== (bf = null === nf || void 0 === nf ? void 0 : nf.friend) && void 0 !== bf ? bf : (0, Kf.f)(ff, null);
        return !nf && null !== df && void 0 !== df && df.id && (Cf = (0, kf.l)(df.id, df.name).playerSocialPreview), (0, Vf.jsx)(gf.d, {
          playerSocialPreview: Cf,
          isFriend: void 0 !== nf,
          hideFriendBadge: !0,
          status: of,
          zIndex: tf,
          tD: {
            on: Ef(ff),
            onChange: tf => {
              af(ff, tf)
            }
          }
        }, Lf)
      }, Sf = [...Qf.added, ...Qf.refused];
      return (0, Vf.jsxs)("div", {
        className: "LobbyManageBox",
        children: [(0, Vf.jsx)(Cf.b, {
          label: Df("worldSocial:whitelist"),
          meta: nf.length
        }), (0, Vf.jsx)(pf.e, {
          label: Df("lobbyManage:add"),
          icon: "user-check",
          placeholder: Df("socialBar:enterPlayerName"),
          onSubmit: async ff => {
            const tf = await df(ff);
            return tf.ok && Bf((tf => [ff, ...tf])), tf
          }
        }), Sf.length > 0 && (0, Vf.jsx)("div", {
          className: "PlayerRows",
          children: Sf.map(((ff, tf) => Af(ff, Sf.length - tf)))
        }), (0, Vf.jsx)(Rf, {
          names: Qf.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Df("lobbyManage:allOnWhitelist", {
            count: Qf.listed.length
          }),
          renderRow: Af
        }), (0, Vf.jsx)(Rf, {
          names: Qf.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Df("lobbyManage:allCount", {
            count: Qf.suggested.length
          }),
          renderRow: Af
        })]
      })
    }

    function ft(ff) {
      let {
        manage: tf,
        listing: If
      } = ff;
      const {
        t: bf
      } = (0, uf.B)(), Lf = (ff, If) => ((0, ef.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ff
      }), tf.send({
        type: "setListing",
        field: ff,
        value: If
      }, `listing:${ff}`)), nf = ff => {
        const If = tf.statusOf(`listing:${ff}`);
        return If && !If.ok && (0, Vf.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Vf.jsx)(jf, {
            status: If
          })
        })
      };
      return (0, Vf.jsxs)("div", {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Vf.jsx)(Cf.b, {
          label: bf("lobbyManage:inWorldsList")
        }), (0, Vf.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Vf.jsx)("div", {
            className: "SliderText",
            children: bf("lobbyManage:description")
          }), (0, Vf.jsx)(Pf, {
            value: If.description,
            ariaLabel: bf("lobbyManage:description"),
            wide: !0,
            onSave: ff => Lf("description", ff)
          })]
        }), nf("description"), (0, Vf.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Vf.jsx)("div", {
            className: "SliderText",
            children: bf("lobbyManage:emojis")
          }), (0, Vf.jsx)(Pf, {
            value: If.emojis,
            ariaLabel: bf("lobbyManage:emojis"),
            onSave: ff => Lf("emojis", ff)
          })]
        }), nf("emojis"), (0, Vf.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Vf.jsx)("div", {
            className: "SliderText",
            children: bf("lobbyManage:colour")
          }), (0, Vf.jsx)(tt, {
            value: If.colour,
            ariaLabel: bf("lobbyManage:colour"),
            onSave: ff => {
              Lf("colour", ff)
            }
          })]
        }), nf("colour")]
      })
    }

    function tt(ff) {
      let {
        value: tf,
        ariaLabel: If,
        onSave: ef
      } = ff;
      const Lf = (0, bf.useRef)(null),
        nf = (0, bf.useRef)({
          value: tf,
          onSave: ef
        });
      nf.current = {
        value: tf,
        onSave: ef
      };
      const Ef = (0, bf.useRef)(null),
        af = (0, bf.useRef)(!1),
        df = ff => {
          af.current && ff.value !== nf.current.value && ff.value !== Ef.current && (Ef.current = ff.value, nf.current.onSave(ff.value))
        };
      return (0, bf.useEffect)((() => {
        Lf.current && document.activeElement !== Lf.current && (Lf.current.value = tf)
      }), [tf]), (0, bf.useEffect)((() => {
        const ff = Lf.current,
          tf = () => {
            df(ff)
          };
        return ff.addEventListener("change", tf), () => {
          ff.removeEventListener("change", tf), df(ff)
        }
      }), []), (0, Vf.jsx)("input", {
        ref: Lf,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: tf,
        "aria-label": If,
        onInput: () => {
          af.current = !0
        },
        onBlur: ff => {
          df(ff.currentTarget)
        }
      })
    }

    function It(ff) {
      let {
        manage: tf
      } = ff;
      const {
        lobbyName: If,
        shownLobbyName: bf
      } = (0, Jf.i)("connectedGame");
      return tf.state.you.canSetVisibility && null !== If ? (0, Vf.jsx)(et, {
        manage: tf,
        lobbyName: If,
        worldCode: null !== bf && void 0 !== bf ? bf : If
      }, If) : (0, Vf.jsx)(Lt, {
        manage: tf,
        lobbyName: null !== If && void 0 !== If ? If : ""
      })
    }

    function bt(ff) {
      return ff.map((ff => ff.toLowerCase())).sort().join(",")
    }

    function et(ff) {
      var tf;
      let {
        manage: If,
        lobbyName: Lf,
        worldCode: nf
      } = ff;
      const {
        t: Ef
      } = (0, uf.B)(), {
        settings: af,
        loading: df,
        change: sf,
        retry: Df,
        refresh: zf
      } = (0, Zf.g)(Lf), Xf = (0, Gf.i)(), {
        state: wf
      } = If, Uf = (0, bf.useRef)(af);
      Uf.current = af;
      const Jf = bt(null !== (tf = wf.whitelist) && void 0 !== tf ? tf : []),
        Tf = null !== wf.whitelist;
      (0, bf.useEffect)((() => {
        const ff = Uf.current;
        null !== ff && (ff.visibility !== wf.visibility || Tf && bt(ff.whitelist) !== Jf) && zf()
      }), [wf.visibility, Jf, Tf, zf]);
      const Of = async (ff, tf) => {
        let If = null;
        return await sf(ff, tf, {
          quiet: !0,
          onAnswer: ff => {
            If = ff
          }
        }), If
      }, kf = (ff, tf) => {
        null !== tf && "error" in tf && If.showStatus(ff, {
          ok: !1,
          text: [Ef(tf.error)]
        })
      }, Kf = async ff => {
        if (null === af || ff === af.visibility) return;
        (0, ef.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ff
        });
        const tf = "whitelist" === ff ? (0, Wf.h)((0, Wf.j)(Xf.friends, Lf, wf.here.map((ff => ff.name))), qf.f.getRecentlyInvited(Lf), af.whitelist) : [],
          If = await Of({
            setVisibility: ff
          }, (tf => ({
            ...tf,
            visibility: ff
          })));
        kf("mode", If), null === If || "error" in If || await (async ff => {
          for (const tf of (0, Wf.q)(ff, Nf.A))
            if (!await sf({
                whitelistAdd: tf
              }, (ff => (0, Wf.v)(ff, tf, !0)))) return !1;
          return !0
        })(tf)
      }, lf = (0, bf.useMemo)((() => {
        var ff;
        if (null === af) return [];
        const tf = null !== (ff = wf.whitelist) && void 0 !== ff ? ff : [];
        return [...tf.filter((ff => (0, Wf.n)(af.whitelist, ff))), ...af.whitelist.filter((ff => !(0, Wf.n)(tf, ff)))]
      }), [af, wf.whitelist]), Bf = If.statusOf("mode");
      return (0, Vf.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Vf.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Vf.jsx)(Cf.b, {
            label: Ef("worldSocial:whoCanJoin")
          }), null === af && df && (0, Vf.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Vf.jsx)(of.d, {})
          }), null === af && !df && (0, Vf.jsx)(rf.k, {
            className: "SmallTextLight",
            onClick: Df,
            children: Ef("worldSocial:loadFailed")
          }), null !== af && (0, Vf.jsx)(xf.d, {
            visibility: af.visibility,
            onPick: ff => {
              Kf(ff)
            }
          }), Bf && (0, Vf.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Vf.jsx)(jf, {
              status: Bf
            })
          }), null !== af && "private" !== af.visibility && (0, Vf.jsx)(Mf.e, {
            worldCode: nf,
            message: null,
            discordInvite: !1
          })]
        }), "whitelist" === (null === af || void 0 === af ? void 0 : af.visibility) && (0, Vf.jsx)(Hf, {
          state: wf,
          lobbyName: Lf,
          listed: lf,
          isListed: ff => (0, Wf.n)(af.whitelist, ff),
          aU: (ff, tf) => {
            (0, ef.reportAnalyticsClick)(tf ? {
              id: "lobby_manage.whitelist_add",
              value: "tD"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Of(tf ? {
              whitelistAdd: [ff]
            } : {
              whitelistRemove: ff
            }, (If => (0, Wf.v)(If, [ff], tf))).then((tf => {
              kf(`whitelist:${ff.toLowerCase()}`, tf)
            }))
          },
          aK: async ff => {
            (0, ef.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const tf = await Of({
              whitelistAdd: [ff]
            }, (tf => (0, Wf.v)(tf, [ff], !0)));
            return null === tf ? {
              ok: !1,
              error: Ef("worldSocial:changeFailed")
            } : "error" in tf ? {
              ok: !1,
              error: Ef(tf.error)
            } : (0, Wf.n)(tf.notFound, ff) ? {
              ok: !1,
              error: Ef("lobbyManage:noPlayerCalled", {
                playerName: ff
              })
            } : {
              ok: !0
            }
          },
          statusOf: ff => If.statusOf(`whitelist:${ff.toLowerCase()}`)
        }), "public" === (null === af || void 0 === af ? void 0 : af.visibility) && null !== wf.listing && (0, Vf.jsx)(ft, {
          manage: If,
          listing: wf.listing
        })]
      })
    }

    function Lt(ff) {
      var tf;
      let {
        manage: If,
        lobbyName: bf
      } = ff;
      const {
        t: Lf
      } = (0, uf.B)(), {
        state: nf
      } = If, Ef = sf(), af = null !== (tf = nf.whitelist) && void 0 !== tf ? tf : [];
      return (0, Vf.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Vf.jsxs)("div", {
          className: "LobbyManageBox",
          children: [(0, Vf.jsx)(Cf.b, {
            label: Lf("worldSocial:whoCanJoin")
          }), (0, Vf.jsx)("div", {
            className: "LobbyManageModeText",
            children: Lf(`worldSocial:${nf.visibility}`)
          })]
        }), "whitelist" === nf.visibility && nf.you.canEditWhitelist && (0, Vf.jsx)(Hf, {
          state: nf,
          lobbyName: bf,
          listed: af,
          isListed: ff => {
            var tf;
            return null !== (tf = Ef.get(ff.toLowerCase())) && void 0 !== tf ? tf : (0, Wf.n)(af, ff)
          },
          aU: (ff, tf) => {
            (0, ef.reportAnalyticsClick)(tf ? {
              id: "lobby_manage.whitelist_add",
              value: "tD"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const bf = ff.toLowerCase();
            Ef.hold(bf, tf, If.send(tf ? {
              type: "whitelistAdd",
              names: [ff]
            } : {
              type: "whitelistRemove",
              name: ff
            }, `whitelist:${bf}`))
          },
          aK: async ff => {
            (0, ef.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const tf = await If.send({
              type: "whitelistAdd",
              names: [ff]
            }, "whitelist-field");
            return tf.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Vf.jsx)(Af.d, {
                text: tf.message
              })
            }
          },
          statusOf: ff => If.statusOf(`whitelist:${ff.toLowerCase()}`)
        }), "public" === nf.visibility && null !== nf.listing && (0, Vf.jsx)(ft, {
          manage: If,
          listing: nf.listing
        })]
      })
    }
    var nt = If(8814),
      Et = If(1651);
    const dt = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const ct = (0, bf.memo)((function(ff) {
      var tf;
      let {
        rule: If,
        value: bf,
        status: ef,
        pending: Lf,
        hiddenNames: nf,
        VZ: Ef,
        onAction: af
      } = ff;
      const {
        t: df
      } = (0, uf.B)(), sf = ff => Ef(If, ff), Df = (ff, tf) => {
        af(If, ff, tf)
      }, zf = Qf(df, If.label, nf), Xf = If.info ? Qf(df, If.info, nf) : void 0, of = If.placeholder ? Qf(df, If.placeholder, nf) : void 0, Cf = (null !== (tf = If.options) && void 0 !== tf ? tf : []).map((ff => ({
        value: ff.value,
        label: Qf(df, ff.label, nf)
      }))), wf = Math.max(0, ...Cf.map((ff => function(ff) {
        let tf = 0;
        for (const If of ff) tf += dt.test(If) ? 2 : 1;
        return tf
      }(ff.label)))), Uf = ef && (0, Vf.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Vf.jsx)(jf, {
          status: ef
        })
      }), Jf = (0, Vf.jsxs)("div", {
        className: "SliderText",
        children: [zf, void 0 !== Xf && (0, Vf.jsx)(Et.b, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Xf
        })]
      });
      return "toggle" === If.kind ? (0, Vf.jsxs)(Vf.Fragment, {
        children: [(0, Vf.jsx)(nt.e, {
          label: zf,
          checked: !0 === bf,
          circleInfoText: Xf,
          disabled: Lf,
          onClick: sf
        }), Uf]
      }) : "choice" === If.kind && Cf.length <= 3 ? (0, Vf.jsxs)(Vf.Fragment, {
        children: [(0, Vf.jsx)(nt.i, {
          label: zf,
          options: Cf,
          value: String(bf),
          circleInfoText: Xf,
          onChange: sf
        }), Uf]
      }) : (0, Vf.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Jf, "choice" === If.kind && (0, Vf.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": wf
          },
          children: (0, Vf.jsx)(lf.d, {
            options: Cf,
            value: String(bf),
            disabled: Lf,
            revealOnOpen: !0,
            onChange: ff => {
              sf(ff.value)
            }
          })
        }), ("number" === If.kind || "text" === If.kind) && (0, Vf.jsx)(Pf, {
          value: null === bf ? "" : String(bf),
          placeholder: of,
          ariaLabel: zf,
          onSave: ff => {
            const tf = ff.trim(),
              bf = Number(tf);
            return sf("number" === If.kind && "" !== tf && Number.isFinite(bf) ? bf : tf)
          }
        }), "action" === If.kind && (0, Vf.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Cf.length > 3 && (0, Vf.jsx)(lf.d, {
            options: Cf,
            value: {
              value: "",
              label: null !== of && void 0 !== of ? of : zf
            },
            disabled: Lf,
            revealOnOpen: !0,
            onChange: ff => {
              Df(ff.value)
            }
          }), Cf.length > 0 && Cf.length <= 3 && Cf.map((ff => (0, Vf.jsx)(rf.k, {
            className: "SmallTextLight",
            disabled: Lf,
            onClick: () => {
              Df(ff.value)
            },
            children: ff.label
          }, ff.value))), 0 === Cf.length && (0, Vf.jsx)(rf.k, {
            className: "SmallTextLight",
            disabled: Lf,
            onClick: () => {
              Df()
            },
            children: null !== of && void 0 !== of ? of : zf
          })]
        }), "names" === If.kind && (0, Vf.jsx)(st, {
          names: Array.isArray(bf) ? bf : [],
          pending: Lf,
          onAction: Df
        }), Uf]
      })
    }));

    function st(ff) {
      let {
        names: tf,
        pending: If,
        onAction: ef
      } = ff;
      const {
        t: Lf
      } = (0, uf.B)(), nf = (0, bf.useRef)(null), [Ef, af] = (0, bf.useState)(""), df = () => {
        const ff = Ef.trim();
        "" !== ff && (ef(ff, "add"), nf.current && (nf.current.value = ""), af(""))
      };
      return (0, Vf.jsxs)("div", {
        className: "LobbyManageNames",
        children: [tf.map((ff => (0, Vf.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Vf.jsx)("span", {
            className: "LobbyManageNameText",
            children: ff
          }), (0, Vf.jsx)(rf.k, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Lf("lobbyManage:removeName", {
              name: ff
            }),
            disabled: If,
            onClick: () => {
              ef(ff, "remove")
            },
            children: (0, Vf.jsx)(Xf.b, {
              name: "xmark"
            })
          })]
        }, ff))), (0, Vf.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Vf.jsx)(Sf.d, {
            domRef: nf,
            placeholderText: Lf("lobbyManage:namePlaceholder"),
            ariaLabel: Lf("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ff => {
              af(ff)
            },
            onEnter: df
          }), (0, Vf.jsx)(rf.k, {
            className: "SmallTextLight",
            disabled: If || "" === Ef.trim(),
            onClick: df,
            children: Lf("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Dt = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function zt(ff, tf) {
      return Dt.map((If => {
        let {
          group: bf,
          title: ef
        } = If;
        const Lf = ff.filter((ff => ff.group === bf && void 0 === ff.parent)).map((If => {
          const bf = !0 === tf(If) ? ff.filter((ff => ff.parent === If.key)) : [];
          return {
            rule: If,
            children: bf
          }
        }));
        return {
          group: bf,
          title: ef,
          items: Lf
        }
      }))
    }

    function ut(ff) {
      return ff.flatMap((ff => {
        let {
          items: tf
        } = ff;
        return tf.flatMap((ff => {
          let {
            rule: tf,
            children: If
          } = ff;
          return [tf, ...If]
        }))
      }))
    }

    function Xt(ff) {
      let {
        manage: tf,
        rowsShown: If
      } = ff;
      const {
        t: Lf
      } = (0, uf.B)(), nf = (0, Jf.i)("hiddenPlayerNames"), {
        rules: Ef
      } = tf.state, af = sf(), df = ff => {
        const tf = af.get(ff.key);
        return void 0 === tf ? ff.value : tf
      }, Df = zt(Ef, df), [zf] = (0, bf.useState)((() => ut(Df).map((ff => ff.key)))), Xf = If === 1 / 0 ? null : new Set(zf.slice(0, If)), of = ff => null === Xf || Xf.has(ff.key), {
        hold: wf
      } = af, Uf = (0, bf.useCallback)(((ff, If) => {
        (0, ef.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ff.key
        });
        const bf = tf.send({
          type: "setRule",
          key: ff.key,
          value: If
        }, `rule:${ff.key}`);
        return wf(ff.key, If, bf), bf
      }), [tf, wf]), rf = (0, bf.useCallback)(((ff, If, bf) => {
        (0, ef.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ff.key
        }), tf.send({
          type: "ruleAction",
          key: ff.key,
          ...void 0 === If ? {} : {
            arg: If
          },
          ...void 0 === bf ? {} : {
            op: bf
          }
        }, `rule:${ff.key}`, void 0 === bf ? Lf("lobbyManage:setJustNow") : void 0)
      }), [tf, Lf]), Tf = ff => {
        const If = `rule:${ff.key}`;
        return (0, Vf.jsx)(ct, {
          rule: ff,
          value: df(ff),
          status: tf.statusOf(If),
          pending: tf.isPending(If),
          hiddenNames: nf,
          VZ: Uf,
          onAction: rf
        }, ff.key)
      };
      return (0, Vf.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Df.map((ff => {
          let {
            group: tf,
            title: If,
            items: ef
          } = ff;
          const nf = ef.filter((ff => {
            let {
              rule: tf
            } = ff;
            return of(tf)
          }));
          return 0 === nf.length ? null : (0, Vf.jsxs)(bf.Fragment, {
            children: [(0, Vf.jsx)(Cf.b, {
              label: Lf(If)
            }), nf.map((ff => {
              let {
                rule: tf,
                children: If
              } = ff;
              return 0 === If.length ? Tf(tf) : (0, Vf.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Tf(tf), If.filter(of).map(Tf)]
              }, tf.key)
            }))]
          }, tf)
        }))
      })
    }
    const ot = {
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
      Ct = 5,
      wt = (0, bf.memo)((function(ff) {
        let {
          page: tf,
          manage: If,
          leaderboard: ef,
          focusRequest: Lf,
          onFocused: nf,
          ruleRowsShown: Ef
        } = ff;
        return "leaderboard" === tf ? (0, Vf.jsx)(bf.Suspense, {
          fallback: (0, Vf.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Vf.jsx)(of.d, {})
          }),
          children: ef
        }) : "joining" === tf ? (0, Vf.jsx)(It, {
          manage: If
        }) : "rules" === tf ? (0, Vf.jsx)(Xt, {
          manage: If,
          rowsShown: Ef
        }) : (0, Vf.jsx)(vf, {
          manage: If,
          focusRequest: Lf,
          onFocused: nf
        })
      }));

    function Ut(ff) {
      let {
        page: tf
      } = ff;
      const {
        t: If
      } = (0, uf.B)(), bf = ot[tf];
      return (0, Vf.jsxs)(Vf.Fragment, {
        children: [(0, Vf.jsx)(Xf.b, {
          name: bf.icon
        }), " ", (0, Vf.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: If(bf.title)
        })]
      })
    }

    function Jt(ff) {
      var tf;
      const {
        t: If
      } = (0, uf.B)(), {
        pages: Lf,
        landing: nf
      } = ff, af = (0, bf.useRef)(null), df = (0, bf.useRef)(null), sf = (0, bf.useRef)(null), Df = (0, bf.useRef)(new Map), [Xf, of] = (0, bf.useState)(null), Jf = (0, bf.useRef)(Xf), rf = (0, bf.useRef)(0), [Tf, Of] = (0, bf.useState)(Lf[0]), kf = null !== Xf && void 0 !== Xf ? Xf : Lf.includes(Tf) ? Tf : Lf[0], [Kf] = (0, bf.useState)(null !== (tf = null === nf || void 0 === nf ? void 0 : nf.page) && void 0 !== tf ? tf : null), lf = null !== Kf && Lf.includes(Kf) ? [Kf, ...Lf.filter((ff => ff !== Kf))] : Lf, [Bf] = (0, bf.useState)((() => {
        const tf = ut(zt(ff.manage.state.rules, (ff => ff.value)));
        return Math.max(1, Math.ceil(tf.length / Ct))
      })), Qf = lf.flatMap((ff => "rules" === ff ? Array(Bf).fill(ff) : [ff])), Yf = function(ff, tf) {
        const [If, ef] = (0, bf.useState)(ff), Lf = If >= tf;
        return Lf && If !== 1 / 0 && ef(1 / 0), (0, bf.useLayoutEffect)((() => {
          if (Lf) return;
          let ff = !0;
          return (0, Uf.f)().then((() => {
            ff && ef((ff => ff + 1))
          })), () => {
            ff = !1
          }
        }), [If, Lf]), Lf ? 1 / 0 : If
      }(1, Qf.length), Af = Qf.slice(0, Yf), Sf = new Set(Af), jf = Yf < Qf.length, Rf = jf ? Af.filter((ff => "rules" === ff)).length * Ct : 1 / 0, Pf = (0, bf.useRef)(ff.focusRequest);
      Pf.current = ff.focusRequest;
      const yf = ff => {
          Jf.current = ff, of(ff)
        },
        mf = () => {
          var ff, tf;
          af.current.style.scrollPaddingTop = `${null!==(ff=null===(tf=sf.current)||void 0===tf?void 0:tf.offsetHeight)&&void 0!==ff?ff:0}px`
        },
        hf = ff => {
          const tf = af.current,
            If = Df.current.get(ff);
          if (void 0 === If) return;
          const bf = document.activeElement,
            ef = Pf.current,
            Lf = null === ef ? null : If.querySelector(`[data-lobby-manage-row="${CSS.escape(ef.name)}"]`);
          mf(), bf instanceof HTMLElement && null !== Lf && void 0 !== Lf && Lf.contains(bf) ? bf.scrollIntoView({
            block: "center"
          }) : null === If.previousElementSibling ? tf.scrollTop = 0 : If.scrollIntoView({
            block: "start"
          }), rf.current = tf.scrollTop
        },
        vf = ff => {
          (0, ef.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ff
          }), yf(ff), hf(ff)
        },
        Nf = () => {
          var ff, tf;
          const If = af.current,
            bf = If.getBoundingClientRect().top + (null !== (ff = null === (tf = sf.current) || void 0 === tf ? void 0 : tf.offsetHeight) && void 0 !== ff ? ff : 0),
            ef = Lf.map((ff => {
              var tf, If;
              return (null !== (tf = null === (If = Df.current.get(ff)) || void 0 === If ? void 0 : If.getBoundingClientRect().top) && void 0 !== tf ? tf : 1 / 0) - bf
            })),
            nf = !jf && If.scrollTop + If.clientHeight >= If.scrollHeight - 1;
          Of(Lf[(0, Ef.k)(ef, nf)])
        },
        Gf = () => {
          null !== Jf.current && (yf(null), Nf())
        };
      (0, bf.useLayoutEffect)((() => {
        null !== nf && Lf.includes(nf.page) && vf(nf.page)
      }), [null === nf || void 0 === nf ? void 0 : nf.seq]), (0, bf.useLayoutEffect)((() => {
        null === Jf.current || Lf.includes(Jf.current) || Gf()
      }));
      const {
        onFocused: Zf
      } = ff, xf = (0, bf.useCallback)((ff => {
        null !== Jf.current && hf(Jf.current), Zf(ff)
      }), [Zf]);
      (0, bf.useLayoutEffect)((() => {
        const ff = Jf.current;
        null !== ff && (!jf || Lf.indexOf(Qf[Yf - 1]) < Lf.indexOf(ff)) && hf(ff)
      }), [Yf]), (0, bf.useEffect)((() => {
        const ff = new ResizeObserver((() => {
          null !== Jf.current ? hf(Jf.current) : mf()
        }));
        return ff.observe(af.current), ff.observe(df.current), () => {
          ff.disconnect()
        }
      }), []), (0, bf.useLayoutEffect)((() => {
        const ff = sf.current,
          tf = null === ff || void 0 === ff ? void 0 : ff.querySelector(".SegmentedToggleOptionSelected");
        tf && (ff.scrollLeft = Math.min(tf.offsetLeft, Math.max(ff.scrollLeft, tf.offsetLeft + tf.offsetWidth - ff.clientWidth)))
      }), [kf]);
      return (0, Vf.jsxs)("div", {
        ref: af,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === Jf.current ? Nf() : Math.abs(af.current.scrollTop - rf.current) > 1 && Gf()
        },
        onClick: ff => {
          var tf;
          null !== (tf = sf.current) && void 0 !== tf && tf.contains(ff.target) || Gf()
        },
        onFocus: ff => {
          var tf;
          const If = null === Jf.current ? null : Df.current.get(Jf.current);
          !If || If.contains(ff.target) || null !== (tf = sf.current) && void 0 !== tf && tf.contains(ff.target) || Gf()
        },
        children: [Lf.length > 1 && (0, Vf.jsx)("div", {
          ref: sf,
          className: "LobbyManageChips",
          children: (0, Vf.jsx)(wf.b, {
            options: Lf.map((ff => ({
              value: ff,
              label: (0, Vf.jsx)(Ut, {
                page: ff
              }),
              ariaLabel: If(ot[ff].title)
            }))),
            value: kf,
            padTabs: "2",
            ariaLabel: If("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: vf
          })
        }), (0, Vf.jsx)("div", {
          ref: df,
          className: zf()("LobbyManageInner", {
            Staging: jf
          }),
          children: Lf.filter((ff => Sf.has(ff))).map((tf => {
            const If = tf === Xf;
            return (0, Vf.jsxs)("section", {
              ref: ff => {
                ff ? Df.current.set(tf, ff) : Df.current.delete(tf)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": If || void 0,
              children: [Lf.length > 1 && (0, Vf.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": If || void 0,
                "data-pad-unavailable": If || void 0,
                children: (0, Vf.jsx)(Cf.b, {
                  label: (0, Vf.jsx)(Ut, {
                    page: tf
                  })
                })
              }), (0, Vf.jsx)(wt, {
                page: tf,
                manage: ff.manage,
                leaderboard: ff.leaderboard,
                focusRequest: ff.focusRequest,
                onFocused: xf,
                ruleRowsShown: "rules" === tf ? Rf : 1 / 0
              })]
            }, tf)
          }))
        })]
      })
    }

    function rt(ff) {
      return void 0 === (null === ff || void 0 === ff ? void 0 : ff.page) ? null : {
        page: ff.page,
        seq: ff.seq
      }
    }

    function Tt(ff) {
      let {
        leaderboard: tf
      } = ff;
      const If = function() {
          const ff = (0, af.j)("lobbyManage"),
            [tf, If] = (0, bf.useReducer)((ff => ff + 1), 0),
            [ef] = (0, bf.useState)((() => new df.d(If)));
          return (0, bf.useEffect)((() => {
            const ff = ef.nextDeadline();
            if (null === ff) return;
            const tf = setTimeout((() => {
              ef.expire(Date.now()), If()
            }), Math.max(0, ff - Date.now()));
            return () => {
              clearTimeout(tf)
            }
          })), (0, bf.useMemo)((() => null === ff ? null : {
            state: ff,
            send: (ff, tf, bf) => {
              const Lf = ef.send(ff, tf, null !== bf && void 0 !== bf ? bf : null);
              return If(), Lf
            },
            statusOf: ff => ef.statusOf(ff, Date.now()),
            showStatus: (ff, tf) => {
              ef.show(ff, tf)
            },
            isPending: ff => ef.isPending(ff)
          }), [ff, tf, ef])
        }(),
        sf = (0, Ef.m)((0, Lf.c)()),
        Df = (0, nf.l)(),
        [zf, uf] = (0, bf.useState)((() => rt(Df))),
        [Xf, of] = (0, bf.useState)(null);
      return (0, bf.useEffect)((() => {
        null === Df && (0, ef.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, bf.useEffect)((() => {
        null !== Df && (uf((ff => (null === ff || void 0 === ff ? void 0 : ff.seq) === Df.seq ? ff : rt(Df))), void 0 !== Df.focusName && "players" === Df.page ? of({
          name: Df.focusName,
          seq: Df.seq
        }) : (0, nf.j)(Df.seq))
      }), [null === Df || void 0 === Df ? void 0 : Df.seq]), null === If ? null : (0, Vf.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, Vf.jsx)(Jt, {
          pages: (0, Ef.i)(If.state, sf),
          manage: If,
          leaderboard: tf,
          focusRequest: Xf,
          onFocused: nf.j,
          landing: zf
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);