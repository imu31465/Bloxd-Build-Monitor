export const id = 291;
export const ids = [291];
export const modules = {
  40347: (ff, tf, If) => {
    If.d(tf, {
      d: () => sf,
      e: () => af
    });
    var bf = If(1799),
      ef = If(2439),
      Lf = If(2412);
    const nf = 1e4;
    let Ef = 0;

    function af(ff) {
      const tf = ++Ef;
      return new Promise((If => {
        const Ef = tf => {
            af(), clearTimeout(df), !1 === (null === tf || void 0 === tf ? void 0 : tf.ok) && (0, bf.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ff.type
            }), If(tf)
          },
          af = ef.d.subscribe("lobbyManage", (ff => {
            const If = function(ff, tf) {
              var If;
              return null !== (If = null === ff || void 0 === ff ? void 0 : ff.results.find((ff => ff.requestId === tf))) && void 0 !== If ? If : null
            }(ff, tf);
            null !== If && Ef(If)
          })),
          df = setTimeout((() => {
            Ef(null)
          }), nf);
        Lf.gameBridge.send("lobbyManage", {
          ...ff,
          requestId: tf
        })
      }))
    }
    const df = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class sf {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : af;
        this.onChange = ff, this.sendAction = tf, this.pending = new Map, this.statuses = new Map
      }
      send(ff, tf, If) {
        var bf;
        return this.statuses.delete(tf), this.pending.set(tf, (null !== (bf = this.pending.get(tf)) && void 0 !== bf ? bf : 0) + 1), this.sendAction(ff).then((ff => {
          var bf;
          const ef = null !== ff && void 0 !== ff ? ff : {
              requestId: -1,
              ok: !1,
              message: df
            },
            Lf = (null !== (bf = this.pending.get(tf)) && void 0 !== bf ? bf : 1) - 1;
          Lf > 0 ? this.pending.set(tf, Lf) : this.pending.delete(tf);
          const nf = !ef.ok || ef.message.length > 0 ? ef.message : null === If ? null : [If];
          return null !== nf && this.statuses.set(tf, {
            ok: ef.ok,
            text: nf,
            until: Date.now() + 4e3
          }), this.onChange(), ef
        }))
      }
      show(ff, tf) {
        this.statuses.set(ff, {
          ...tf,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ff) {
        for (const [tf, If] of this.statuses) If.until <= ff && this.statuses.delete(tf)
      }
      nextDeadline() {
        let ff = null;
        for (const If of this.statuses.values()) {
          var tf;
          ff = Math.min(null !== (tf = ff) && void 0 !== tf ? tf : 1 / 0, If.until)
        }
        return ff
      }
      statusOf(ff, tf) {
        const If = this.statuses.get(ff);
        return !If || If.until <= tf ? null : {
          ok: If.ok,
          text: If.text
        }
      }
      isPending(ff) {
        return this.pending.has(ff)
      }
    }
  },
  40355: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef,
      e: () => Df,
      g: () => sf,
      i: () => df,
      l: () => nf,
      p: () => bf,
      s: () => Lf
    });
    const bf = 2;

    function ef(ff, tf, If) {
      const bf = ff.filter((ff => ff.name !== tf)),
        ef = bf.filter((ff => "none" === ff.role)).sort(((ff, tf) => tf.at - ff.at)),
        Lf = bf.filter((ff => "none" !== ff.role)).sort(((ff, tf) => If.indexOf(ff.role) - If.indexOf(tf.role) || tf.at - ff.at));
      return [...ff.some((ff => ff.name === tf)) && null !== tf ? [tf] : [], ...[...ef, ...Lf].map((ff => ff.name))]
    }

    function Lf(ff, tf) {
      const If = ff.banned.map((ff => ff.name)),
        bf = new Set(If);
      return {
        here: ef(ff.here, tf, ff.roles.map((ff => ff.role))),
        away: ff.away.filter((ff => !bf.has(ff.name))).map((ff => ff.name)),
        banned: If
      }
    }

    function nf(ff, tf, If) {
      const bf = new Set([...ff.here, ...ff.away, ...ff.banned]),
        ef = Lf(tf, If),
        nf = tf => {
          const If = ef[tf].filter((ff => !bf.has(ff)));
          for (const ff of If) bf.add(ff);
          return [...ff[tf], ...If]
        };
      return {
        here: nf("here"),
        away: nf("away"),
        banned: nf("banned")
      }
    }

    function Ef(ff, tf) {
      const If = ff.here.find((ff => ff.name === tf));
      if (If) return {
        section: "here",
        player: If
      };
      const bf = ff.banned.find((ff => ff.name === tf));
      if (bf) return {
        section: "banned",
        bannedAt: bf.at
      };
      const ef = ff.away.find((ff => ff.name === tf));
      return ef ? {
        section: "away",
        player: ef
      } : {
        section: "gone"
      }
    }
    const af = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function df(ff) {
      const tf = ff.can.roles.filter((tf => "none" !== tf || "none" !== ff.role));
      return tf.some((tf => tf !== ff.role)) ? tf : []
    }

    function sf(ff, tf) {
      if ("banned" === ff.section) return {
        ...af,
        unban: !0
      };
      if ("gone" === ff.section) return af;
      const {
        player: If
      } = ff, bf = "here" === ff.section, ef = df(If), Lf = bf && tf && null !== If.gamemode && If.can.gamemode;
      return {
        gamemode: Lf,
        roles: ef,
        fixedRole: 0 !== ef.length || "none" === If.role && !Lf ? null : If.role,
        kick: bf && If.can.kick,
        ban: If.can.ban,
        unban: !1
      }
    }

    function Df(ff, tf) {
      return ff.here.filter((ff => ff.name !== tf && "none" === ff.role && ff.can.kick)).length
    }
  },
  40601: (ff, tf, If) => {
    If.d(tf, {
      e: () => Df
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(2061),
      Ef = If(1768),
      af = If(1776),
      df = If(1686),
      sf = If(1474);

    function Df(ff) {
      let {
        label: tf,
        icon: If,
        placeholder: ef,
        onSubmit: Df
      } = ff;
      const zf = (0, bf.useRef)(null),
        [uf, Xf] = (0, bf.useState)(""),
        [of, Cf] = (0, bf.useState)("Enter"),
        [wf, Uf] = (0, bf.useState)(null);
      (0, bf.useEffect)((() => {
        if ("Success" !== of && "Error" !== of) return;
        const ff = setTimeout((() => {
          "Success" === of && zf.current && (zf.current.value = "", Xf("")), Cf("Enter")
        }), "Success" === of ? 1e3 : 4e3);
        return () => {
          clearTimeout(ff)
        }
      }), [of]);
      const Jf = () => {
        const ff = uf.trim();
        "" !== ff && "Enter" === of && (Cf("Loading"), Df(ff).then((ff => {
          zf.current && ("error" in ff ? null === ff.error ? Cf("Enter") : (Uf(ff.error), Cf("Error")) : Cf("Success"))
        })))
      };
      return (0, sf.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ff => {
          ff.target === zf.current && "Escape" !== ff.key && ff.stopPropagation()
        },
        children: [(0, sf.jsxs)("div", {
          className: Lf()("AddFriendBodyOverlay", `AddFriendBodyOverlay${of}`),
          children: ["Loading" === of && (0, sf.jsx)(af.d, {}), "Success" === of && (0, sf.jsx)(df.b, {
            name: "check"
          }), "Error" === of && wf]
        }), (0, sf.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, sf.jsx)(nf.d, {
            className: "PlayerSearchInput",
            domRef: zf,
            maxLength: 32,
            placeholderText: ef,
            ariaLabel: ef,
            stopPropagation: !1,
            onValueChange: ff => {
              Xf(ff)
            },
            onEnter: Jf
          }), (0, sf.jsxs)(Ef.i, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== of || "" === uf.trim(),
            onClick: Jf,
            children: [(0, sf.jsx)(df.b, {
              name: If
            }), " ", tf]
          })]
        })]
      })
    }
  },
  40583: (ff, tf, If) => {
    If.d(tf, {
      d: () => Df
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(1379),
      Ef = If(1686),
      af = If(1474);
    const df = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      sf = ["unlisted", "public", "whitelist", "private"];

    function Df(ff) {
      let {
        visibility: tf,
        onPick: If
      } = ff;
      const {
        t: ef
      } = (0, nf.B)(), Df = (0, bf.useRef)([]);
      return (0, af.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": ef("worldSocial:whoCanJoin"),
        children: sf.map(((ff, bf) => {
          const nf = ff === tf;
          return (0, af.jsxs)("button", {
            ref: ff => {
              Df.current[bf] = ff
            },
            type: "button",
            className: Lf()("WorldSocialTile", {
              WorldSocialTileSelected: nf
            }),
            "aria-pressed": nf,
            tabIndex: nf ? 0 : -1,
            onKeyDown: ff => {
              ((ff, tf) => {
                const If = "ArrowRight" === ff.key || "ArrowDown" === ff.key ? 1 : "ArrowLeft" === ff.key || "ArrowUp" === ff.key ? -1 : 0;
                var bf;
                0 !== If && (ff.preventDefault(), null === (bf = Df.current[(tf + If + sf.length) % sf.length]) || void 0 === bf || bf.focus())
              })(ff, bf)
            },
            onClick: () => {
              If(ff)
            },
            children: [(0, af.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, af.jsx)(Ef.b, {
                name: df[ff]
              })
            }), (0, af.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, af.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: ef(`worldSocial:${ff}`)
              }), (0, af.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: ef(`worldSocial:${ff}Description`)
              })]
            })]
          }, ff)
        }))
      })
    }
  },
  40597: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef
    });
    var bf = If(1379),
      ef = If(4850),
      Lf = If(6115),
      nf = If(1474);

    function Ef(ff) {
      let {
        tD: tf,
        children: If,
        ...Ef
      } = ff;
      const {
        t: af
      } = (0, bf.B)();
      return (0, nf.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          tf.onChange(!tf.on)
        },
        children: (0, nf.jsx)(ef.e, {
          ...Ef,
          opensProfileCard: !1,
          children: (0, nf.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ff => {
              ff.stopPropagation()
            },
            children: [If, (0, nf.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, nf.jsx)(Lf.c, {
                checked: tf.on,
                disabled: !1,
                ariaLabel: af("worldSocial:letJoin", {
                  playerName: Ef.playerSocialPreview.name
                }),
                onChange: ff => {
                  tf.onChange(ff.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  40575: (ff, tf, If) => {
    If.d(tf, {
      e: () => of
    });
    var bf = If(77),
      ef = If(1379),
      Lf = If(1990),
      nf = If(99),
      Ef = If(22),
      af = If(1799),
      df = If(4901),
      sf = If(6026),
      Df = If(37238),
      zf = If(1768),
      uf = If(1686),
      Xf = If(1474);

    function of(ff) {
      let {
        worldCode: tf,
        message: If,
        discordInvite: of
      } = ff;
      const {
        t: Cf
      } = (0, ef.B)(), {
        isTouchScreen: wf
      } = (0, Ef.m)(["isTouchScreen"]), Uf = nf.featureFlags.canUseInviteLinks, Jf = (0, Df.i)(Uf && null === If), [rf, Tf] = (0, df.g)(), Of = (0, bf.useRef)(null);
      if (null !== If) return (0, Xf.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Xf.jsx)(uf.b, {
          name: "lock"
        }), (0, Xf.jsx)("span", {
          children: If
        })]
      });
      const kf = Uf ? Jf : tf,
        Kf = wf && Uf && (0, df.c)();
      return (0, Xf.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!Uf && (0, Xf.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Cf("worldSocial:worldCode")
        }), (0, Xf.jsx)("input", {
          ref: Of,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== kf && void 0 !== kf ? kf : "",
          "aria-label": Cf(Uf ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ff => {
            ff.currentTarget.select()
          }
        }), (0, Xf.jsxs)(zf.i, {
          className: "WorldSocialCopy",
          disabled: null === kf,
          onClick: () => {
            null !== kf && (0, df.e)(kf, {
              useShareSheet: Kf,
              onOutcome: ff => {
                if ((0, af.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== ff || Uf ? ff : "code"
                  }), "copied" === ff) Tf();
                else if ("failed" === ff) {
                  var tf;
                  null === (tf = Of.current) || void 0 === tf || tf.focus(), Lf.j.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, Xf.jsx)(uf.b, {
            name: rf ? "check" : Kf ? "up-from-bracket" : "copy"
          }), " ", Cf(rf ? "general:copied" : Kf ? "worldSocial:share" : "general:copy")]
        }), of && (0, Xf.jsxs)(zf.i, {
          className: "WorldSocialCopy",
          onClick: sf.openDiscordInvite,
          children: [(0, Xf.jsx)(uf.b, {
            name: "user-plus"
          }), " ", Cf("general:invite")]
        })]
      })
    }
  },
  40589: (ff, tf, If) => {
    If.d(tf, {
      b: () => uf,
      c: () => zf,
      f: () => Df
    });
    var bf = If(716),
      ef = If(1379),
      Lf = If(1987),
      nf = If(4850),
      Ef = If(4472),
      af = If(1768),
      df = If(40597),
      sf = If(1474);

    function Df(ff, tf) {
      var If;
      return {
        isError: !1,
        name: ff,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== tf && void 0 !== tf ? tf : {},
        nameColour: null !== (If = null === tf || void 0 === tf ? void 0 : tf.nameColour) && void 0 !== If ? If : bf.d,
        location: {
          status: "offline"
        }
      }
    }

    function zf(ff) {
      let {
        player: tf,
        isFriend: If = !1,
        status: bf,
        showLocation: af = void 0 === bf,
        tD: Df,
        onSendFriendRequest: zf,
        actions: uf,
        zIndex: Xf
      } = ff;
      const {
        t: of
      } = (0, ef.B)();
      let Cf = bf;
      null !== Df && void 0 !== Df && Df.on && (Cf = (0, sf.jsxs)(sf.Fragment, {
        children: [null !== bf && void 0 !== bf ? bf : (0, sf.jsx)(Ef.b, {
          socialPreview: tf
        }), (0, sf.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", of("worldSocial:canJoin")]
        })]
      }));
      const wf = {
        playerSocialPreview: tf,
        isFriend: If,
        hideFriendBadge: !0,
        onFriendRemoved: If ? ff => {
          Lf.c.removeFriendFromState(ff)
        } : void 0,
        status: Cf,
        showLocation: af,
        onSendFriendRequest: zf,
        zIndex: Xf
      };
      return Df ? (0, sf.jsx)(df.d, {
        ...wf,
        tD: Df,
        children: uf
      }) : (0, sf.jsx)(nf.e, {
        ...wf,
        opensProfileCard: !1,
        children: uf || void 0
      })
    }

    function uf(ff) {
      let {
        row: tf,
        tD: If,
        canInvite: bf,
        invited: Lf,
        onInvite: nf,
        zIndex: Ef
      } = ff;
      const {
        t: df
      } = (0, ef.B)(), Df = "online" === tf.place ? af.i : af.k;
      return (0, sf.jsx)(zf, {
        player: tf.friend,
        isFriend: !0,
        status: "here" === tf.place ? df("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        tD: If,
        zIndex: Ef,
        actions: bf && (0, sf.jsx)(Df, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Lf,
          onClick: nf,
          ariaLabel: `${df("worldSocial:invite")} ${tf.friend.name}`,
          children: df(Lf ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  40565: (ff, tf, If) => {
    If.d(tf, {
      c: () => af,
      d: () => nf,
      g: () => df
    });
    var bf = If(77),
      ef = If(2802),
      Lf = If(1990);

    function nf(ff) {
      const tf = {
        lobbyName: ff,
        answer: null,
        response: ef.e.getSocialSettings(ff)
      };
      return tf.response.then((ff => {
        tf.answer = ff
      })), tf
    }
    const Ef = new Map;

    function af(ff) {
      Ef.set(ff.lobbyName, ff)
    }

    function df(ff) {
      const [tf] = (0, bf.useState)((() => function(ff) {
        var tf;
        const If = null !== (tf = Ef.get(ff)) && void 0 !== tf ? tf : null;
        return null !== If && void 0 !== If && If.answer && "error" in If.answer ? null : If
      }(ff))), [If, nf] = (0, bf.useState)((() => null !== tf && void 0 !== tf && tf.answer && "settings" in tf.answer ? tf.answer.settings : null)), [af, df] = (0, bf.useState)(!0), [sf, Df] = (0, bf.useState)(null !== If), zf = (0, bf.useRef)(If);
      zf.current = If;
      const uf = (0, bf.useRef)(0),
        Xf = (0, bf.useRef)(0),
        of = (0, bf.useRef)(!1),
        Cf = (0, bf.useRef)(!0),
        wf = (0, bf.useCallback)((async tf => {
          const If = ++uf.current,
            bf = await (null !== tf && void 0 !== tf ? tf : ef.e.getSocialSettings(ff));
          Cf.current && If === uf.current && (Df(!0), df(!1), "error" in bf || nf(bf.settings))
        }), [ff]),
        Uf = (0, bf.useCallback)((() => {
          df(!0), wf()
        }), [wf]),
        Jf = (0, bf.useCallback)((() => {
          Xf.current > 0 ? of.current = !0 : wf()
        }), [wf]);
      (0, bf.useEffect)((() => (Cf.current = !0, Ef.delete(ff), df(!0), wf(null === tf || void 0 === tf ? void 0 : tf.response), () => {
        Cf.current = !1
      })), [wf, ff, tf]);
      const rf = ff => {
        uf.current++, df(!1), zf.current = ff, nf(ff)
      };
      return {
        settings: If,
        loading: af,
        answered: sf,
        retry: Uf,
        refresh: Jf,
        change: async function(tf, If) {
          let {
            quiet: bf = !1,
            onAnswer: nf
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Ef = zf.current;
          if (null === Ef) return !1;
          rf(If(Ef)), Xf.current > 0 && (of.current = !0), Xf.current++;
          const af = await ef.e.setSocialSettings(ff, tf);
          Xf.current--;
          const df = !("error" in af);
          if (!Cf.current) return df;
          if (null === nf || void 0 === nf || nf(af), bf);
          else if ("error" in af) Lf.j.showMessage({
            translationKey: af.error
          });
          else
            for (const ff of af.notFound) Lf.j.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ff
              }
            });
          if (Xf.current > 0) return df;
          const sf = of.current;
          return of.current = !1, !sf && "settings" in af ? rf(af.settings) : (sf || rf(Ef), wf()), df
        }
      }
    }
  },
  40573: (ff, tf, If) => {
    function bf(ff, tf) {
      const If = tf.toLowerCase();
      for (const bf of ff)
        if (bf.toLowerCase() === If) return !0;
      return !1
    }

    function ef(ff, tf, If) {
      const ef = [],
        Lf = [],
        nf = [];
      for (const Ef of ff) !Ef.isError && Ef.name && ("inGame" === Ef.location.status && Ef.location.inLobbyName === tf || bf(If, Ef.name) ? Lf.push({
        friend: Ef,
        place: "here"
      }) : "offline" === Ef.location.status ? nf.push({
        friend: Ef,
        place: "offline"
      }) : ef.push({
        friend: Ef,
        place: "online"
      }));
      return [...ef, ...Lf, ...nf]
    }

    function Lf(ff, tf, If) {
      const ef = [],
        Lf = ff.flatMap((ff => "here" === ff.place ? [ff.friend.name] : []));
      for (const nf of [...Lf, ...tf]) bf(ef, nf) || bf(If, nf) || ef.push(nf);
      return ef
    }

    function nf(ff, tf) {
      return null === ff || void 0 === ff || !ff.canManage || bf(ff.whitelist, tf) ? "none" : "whitelist" === ff.visibility ? "required" : "quiet"
    }

    function Ef(ff) {
      if (null === ff) return !0;
      const {
        visibility: tf
      } = ff;
      return "public" === tf || "unlisted" === tf || "whitelist" === tf && ff.canManage
    }

    function af(ff, tf, If) {
      if (If) {
        const If = tf.filter((tf => !bf(ff.whitelist, tf)));
        return {
          ...ff,
          whitelist: [...ff.whitelist, ...If]
        }
      }
      return {
        ...ff,
        whitelist: ff.whitelist.filter((ff => !bf(tf, ff)))
      }
    }

    function df(ff, tf) {
      const If = [];
      for (let bf = 0; bf < ff.length; bf += tf) If.push(ff.slice(bf, bf + tf));
      return If
    }
    If.d(tf, {
      d: () => Ef,
      h: () => Lf,
      j: () => ef,
      n: () => bf,
      q: () => df,
      u: () => nf,
      v: () => af
    })
  },
  40800: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(77),
      ef = If(3952);

    function Lf() {
      const ff = (0, ef.j)("lobbyLeaderboardInfo");
      return (0, bf.useMemo)((() => function(ff) {
        if (null === ff) return null;
        const tf = Object.entries(ff),
          If = tf.filter((ff => {
            let [, tf] = ff;
            return void 0 !== tf
          }));
        if (If.length === tf.length) return ff;
        const bf = Object.fromEntries(If),
          ef = Object.keys(ff).filter((ff => !Object.hasOwn(bf, ff)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${ef.join(", ")}`), bf
      }(ff)), [ff])
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);