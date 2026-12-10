export const id = 351;
export const ids = [351];
export const modules = {
  45389: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Dw
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(40124),
      Ks = Gs(1389),
      bs = Gs(1656),
      os = Gs(6407),
      Zs = Gs(45395),
      Us = Gs(40099),
      Ps = Gs(40120),
      xs = Gs(1481);

    function qs(ss) {
      let {
        badge: ws,
        rarities: Gs,
        picked: us,
        onPick: ns,
        dragProps: Es,
        endsIn: bs = null,
        caption: os = null
      } = ss;
      const {
        t: qs,
        selectedLanguage: ks
      } = (0, Ks.B)(), {
        face: Qs
      } = ws, Ms = ws.tiers.length > 1, ls = Gs.get(Qs.key), Cs = (0, Zs.n)(ws), ms = null !== Cs, gs = [(0, Ps.F)(qs, Qs), ...ls ? [(0, Ps.x)(qs, ks.code, ls)] : [], ...ms ? [qs("achievements:toClaimTag")] : [], ...bs ? [(0, Ps.s)(qs, ks.code, bs)] : [], ...null !== os ? [os] : []].join(" \xb7 ");
      return (0, xs.jsxs)("button", {
        ...Es,
        type: "button",
        className: cs()("AchievementCabinetBadge", {
          Picked: us,
          ToClaim: ms
        }),
        "aria-pressed": us,
        title: gs,
        onClick: ss => {
          ns(ss.currentTarget)
        },
        children: [(0, xs.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, xs.jsx)(Us.e, {
            scope: Qs.scope,
            id: Qs.id,
            locked: null === Qs.unlockedAt,
            hidden: Qs.hidden,
            lockBadge: !1
          }), Cs && (0, xs.jsx)("span", {
            className: cs()("AchievementCabinetBadgeClaim", {
              Here: Cs.here
            })
          }), bs && (0, xs.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, Ps.C)(qs, ks.code, bs)
          }), Ms && (0, xs.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: ws.tiers.map((ss => (0, xs.jsx)("span", {
              className: cs()("AchievementCabinetBadgeTier", {
                Earned: null !== ss.unlockedAt,
                ToClaim: ss.toClaim
              })
            }, ss.key)))
          })]
        }), null !== os && (0, xs.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: os
        })]
      })
    }
    var ks = Gs(1733),
      Qs = Gs(1629),
      Ms = Gs(45410),
      ls = Gs(45417),
      Cs = Gs(674),
      ms = Gs(129);
    const gs = 5;

    function rs(ss, ws) {
      return null !== ws && ss.achName.toLowerCase() === ws.toLowerCase()
    }
    var Ds = Gs(4944),
      ys = Gs(4448),
      Fs = Gs(1311),
      zs = Gs(1945),
      Os = Gs(45424);

    function Is(ss) {
      let {
        friends: ws,
        achievementKey: Gs,
        companion: ns
      } = ss;
      const {
        t: Es,
        selectedLanguage: os
      } = (0, Ks.B)(), {
        userContext: Zs
      } = (0, Fs.d)(), [Us, Ps] = (0, us.useState)(null), [qs, ks] = (0, us.useState)(null), Qs = (0, us.useRef)(!0);
      (0, us.useEffect)((() => (Qs.current = !0, () => {
        Qs.current = !1
      })), []);
      const Ms = function(ss, ws, Gs) {
        const us = (0, ms.b)(ss.achHeld, ws);
        if (!us) return null;
        const ns = us.achNamed.map((ws => ss.achFriends[ws]));
        null !== us.achWith && (ns.push(ss.achFriends[us.achWith]), ns.sort(((ss, ws) => ss.achName.localeCompare(ws.achName))));
        const cs = ss => rs(ss, Gs),
          Es = ns.some(cs),
          Ks = Es ? us.achCount - 1 : us.achCount;
        return 0 === Ks ? null : {
          count: Ks,
          named: ns.filter((ss => !cs(ss))).slice(0, gs),
          others: Es
        }
      }(ws, Gs, ns);
      if (!Ms) return null;
      const ls = (null === Us || void 0 === Us ? void 0 : Us.key) === Gs ? function(ss, ws) {
          return ss.filter((ss => !rs(ss, ws)))
        }(Us.friends, ns) : null,
        Cs = ls && ls.length > 0 ? ls : null,
        Ds = null !== Cs && void 0 !== Cs ? Cs : Ms.named,
        ys = Cs ? 0 : Ms.count - Ms.named.length,
        Is = Cs ? Cs.length : Ms.count;
      return (0, xs.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, xs.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, xs.jsx)(bs.e, {
            name: "user-group"
          }), es(Es, Is.toLocaleString(os.code), 1 === Is, Ms.others)]
        }), Ds.length > 0 && (0, xs.jsxs)("span", {
          className: cs()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== Cs
          }),
          children: [Ds.map((ss => (0, xs.jsx)(Bs, {
            friend: ss
          }, ss.achName))), ys > 0 && (0, xs.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: qs === Gs,
            onClick: () => {
              if (qs === Gs) return;
              const ss = Gs;
              ks(ss), (0, Os.b)(Zs, ss).then((ws => {
                Qs.current && ws && ws.length > 0 && Ps({
                  key: ss,
                  friends: ws
                })
              })).catch((ss => {
                console.error("Failed to load an achievement's friends", ss), Qs.current && zs.g.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Qs.current && ks((ws => ws === ss ? null : ws))
              }))
            },
            children: Es("achievements:friendsMore", {
              count: ys.toLocaleString(os.code)
            })
          })]
        })]
      })
    }

    function es(ss, ws, Gs, us) {
      return us ? Gs ? ss("achievements:otherFriendsHaveOne") : ss("achievements:otherFriendsHaveMany", {
        count: ws
      }) : Gs ? ss("achievements:friendsHaveOne") : ss("achievements:friendsHaveMany", {
        count: ws
      })
    }

    function Bs(ss) {
      let {
        friend: ws
      } = ss;
      const Gs = (0, us.useRef)(null);
      return (0, us.useEffect)((() => () => {
        ys.e.release(Gs)
      }), []), (0, xs.jsx)("button", {
        ref: Gs,
        type: "button",
        className: "AchievementFriendName",
        [ys.g]: !0,
        onClick: () => {
          const ss = (0, Ds.c)(ws.achName);
          ys.e.toggle(Gs, {
            playerSocialPreview: null !== ss && void 0 !== ss ? ss : Hs(ws),
            isFriend: !0,
            showLocation: void 0 !== ss,
            anchor: Gs.current
          })
        },
        children: ws.achName
      })
    }

    function Hs(ss) {
      return {
        isError: !1,
        name: ss.achName,
        urlId: ss.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: Cs.b,
        location: {
          status: "offline"
        }
      }
    }
    var Ts = Gs(45430),
      hs = Gs(45434),
      Ss = Gs(45437),
      ts = Gs(45446);

    function Rs(ss) {
      let {
        badge: ws,
        snapshot: Gs,
        context: ns,
        shownKey: Es,
        onShowTier: qs,
        onClose: Qs,
        nowMs: Cs
      } = ss;
      const {
        t: ms,
        selectedLanguage: gs
      } = (0, Ks.B)(), rs = (0, Zs.C)(ws, Es), Ds = (0, Zs.x)(ws, rs), ys = null === rs.unlockedAt, Fs = (0, Ps.m)(ms, rs), zs = ys ? rs : ws.next, Os = null === zs || null === zs.countsIn || zs.hidden ? null : (0, Ps.i)(ms, zs.countsIn, zs.scope, zs.countsInMaxPerMinute), es = ns.rarities.get(rs.key), Bs = ys || rs.toClaim ? (0, Ps.P)(ms, gs.code, rs.xp) : null, Hs = (0, Ts.j)(ms, gs.code, rs, Cs), hs = (0, us.useRef)(null), Ss = (0, us.useRef)(null), {
        after: Rs
      } = (0, os.d)(hs, "y", rs.key), vs = (0, us.useRef)(!0);
      return (0, us.useEffect)((() => {
        var ss;
        null === Es || vs.current || (null === (ss = Ss.current) || void 0 === ss || ss.focus());
        vs.current = !1
      }), [Es]), (0, xs.jsxs)("div", {
        ref: hs,
        className: cs()("AchievementCabinetDetail", (0, ls.f)(rs.difficulty), {
          MoreBelow: Rs
        }),
        children: [(0, xs.jsx)(ks.X, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: ms("notifications:close"),
          onClick: Qs,
          children: (0, xs.jsx)(bs.e, {
            name: "xmark"
          })
        }), (0, xs.jsxs)("div", {
          ref: Ss,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, xs.jsx)(Us.e, {
            className: "AchievementCabinetDetailIcon",
            scope: rs.scope,
            id: rs.id,
            locked: ys,
            hidden: rs.hidden
          }), (0, xs.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, xs.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, Ps.F)(ms, rs)
            }), (0, xs.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, xs.jsx)("span", {
                children: (0, Ps.z)(ms, rs.scope)
              }), rs.tier && (0, xs.jsx)("span", {
                children: (0, Ps.A)(ms, rs.tier)
              }), (0, xs.jsx)(ls.c, {
                difficulty: rs.difficulty
              }), null !== Bs && (0, xs.jsx)("span", {
                children: Bs
              }), rs.toClaim && (0, xs.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: ms("achievements:toClaimTag")
              }), null !== Hs && (0, xs.jsx)("span", {
                children: Hs
              })]
            })]
          })]
        }), (Fs || null !== Os) && (0, xs.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Fs, null !== Os && (0, xs.jsx)(Ls, {
            text: Os
          })]
        }), (0, xs.jsx)(Ws, {
          view: rs
        }), es && (0, xs.jsx)(ts.d, {
          rarity: es
        }), null !== rs.companion && (0, xs.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, xs.jsx)(bs.e, {
            name: "user-group"
          }), ms("achievements:earnedWith", {
            name: rs.companion
          })]
        }), ns.friends && (0, xs.jsx)(Is, {
          friends: ns.friends,
          achievementKey: rs.key,
          companion: rs.companion
        }), (ns.claims || ns.saveShowcase) && (0, xs.jsxs)("div", {
          className: cs()("AchievementCabinetDetailActions", {
            Hidden: ys
          }),
          children: [ns.claims && (0, xs.jsx)(Ms.e, {
            badge: ws,
            claims: ns.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== ws.face.unlockedAt && ns.saveShowcase && (0, xs.jsx)(ps, {
            badge: ws,
            snapshot: Gs,
            save: ns.saveShowcase
          })]
        }), Ds.length > 0 && (0, xs.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: Ds.map((ss => (0, xs.jsx)("li", {
            children: (0, xs.jsx)(Vs, {
              view: ss,
              next: ss === ws.next,
              onPick: () => {
                qs(ss.key)
              }
            })
          }, ss.key)))
        })]
      })
    }

    function Ws(ss) {
      let {
        view: ws
      } = ss;
      const {
        t: Gs,
        selectedLanguage: us
      } = (0, Ks.B)();
      return null !== ws.unlockedAt ? (0, xs.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: ws.undated ? Gs("achievements:earned") : Gs("achievements:unlockedOn", {
          date: (0, Ps.c)(us.code, ws.unlockedAt)
        })
      }) : ws.hidden ? (0, xs.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Gs("achievements:secretProgress")
      }) : ws.progress && (0, xs.jsx)(Ss.c, {
        value: ws.progress.value,
        target: ws.progress.target
      })
    }

    function Vs(ss) {
      let {
        view: ws,
        next: Gs,
        onPick: us
      } = ss;
      const {
        t: ns,
        selectedLanguage: Es
      } = (0, Ks.B)(), bs = null === ws.unlockedAt, os = bs ? (0, Ps.P)(ns, Es.code, ws.xp) : ws.undated ? ns("achievements:earned") : (0, Ps.c)(Es.code, ws.unlockedAt);
      return (0, xs.jsxs)("button", {
        type: "button",
        className: cs()("AchievementCabinetTier", (0, ls.f)(ws.difficulty), {
          Locked: bs,
          Next: Gs
        }),
        onClick: us,
        children: [(0, xs.jsx)(Us.e, {
          scope: ws.scope,
          id: ws.id,
          locked: bs,
          hidden: ws.hidden,
          lockBadge: !1
        }), (0, xs.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, xs.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, xs.jsx)("span", {
              children: (0, Ps.F)(ns, ws)
            }), (0, xs.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, xs.jsx)(ls.c, {
                difficulty: ws.difficulty
              }), null !== os && (0, xs.jsxs)("span", {
                children: [os, ws.toClaim && (0, xs.jsxs)(xs.Fragment, {
                  children: [" \xb7 ", (0, xs.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: ns("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, xs.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, Ps.m)(ns, ws)
          }), Gs && (0, xs.jsx)(Ws, {
            view: ws
          })]
        })]
      })
    }

    function Ls(ss) {
      let {
        text: ws
      } = ss;
      return (0, xs.jsx)(Qs.e, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, xs.jsx)("div", {
          className: "CircleInfoTooltip",
          children: ws
        }),
        children: (0, xs.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": ws,
          children: (0, xs.jsx)(bs.e, {
            name: "circle-question"
          })
        })
      })
    }

    function ps(ss) {
      let {
        badge: ws,
        snapshot: Gs,
        save: ns
      } = ss;
      const {
        t: cs
      } = (0, Ks.B)(), [os, Us] = (0, us.useState)(!1), Ps = (0, hs.d)(), [qs, Ms] = (0, us.useState)(null), ls = ss => (0, Zs.d)(ws, ss), Cs = Gs.showcase.some(ls), ms = !Cs && Gs.showcase.length >= Es.g;
      return (0, xs.jsxs)(xs.Fragment, {
        children: [(0, xs.jsx)(Qs.e, {
          tooltipInner: cs("achievements:showcaseFull"),
          hideTooltip: !ms,
          children: (0, xs.jsxs)(ks.cb, {
            className: "AchievementCabinetDetailAction",
            active: Cs,
            disabled: ms || os || Ps,
            onClick: () => {
              const ss = ws.face.key;
              Us(!0), Ms(null), ns(Cs ? Gs.showcase.filter((ss => !ls(ss))) : [...Gs.showcase, ss]).catch((ws => {
                console.warn("Couldn't save the achievement showcase", ws), Ms(ss)
              })).finally((() => {
                Us(!1)
              }))
            },
            children: [(0, xs.jsx)(bs.e, {
              name: "star"
            }), cs(Cs ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), qs === ws.face.key && (0, xs.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: cs("achievements:showcaseFailed")
        })]
      })
    }

    function vs(ss) {
      let {
        groups: ws,
        rarities: Gs,
        picked: us,
        onPick: ns,
        dragProps: cs
      } = ss;
      const {
        t: Es,
        selectedLanguage: bs
      } = (0, Ks.B)();
      return (0, xs.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, xs.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, xs.jsx)("span", {
            children: Es("achievements:limitedTime")
          })
        }), ws.map((ss => {
          var ws;
          let {
            set: Ks,
            badges: os
          } = ss;
          return (0, xs.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Ks && (0, xs.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, Ps.z)(Es, Ks.scope)
            }), (0, xs.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: os.map((ss => {
                const ws = (0, Ts.n)(ss.face.definition);
                return (0, xs.jsx)(qs, {
                  badge: ss,
                  rarities: Gs,
                  picked: ss === us,
                  onPick: ws => {
                    ns(ss.key, ws)
                  },
                  dragProps: cs(ss),
                  caption: null === ws ? null : (0, Ps.e)(bs.code, ws)
                }, ss.key)
              }))
            })]
          }, null !== (ws = null === Ks || void 0 === Ks ? void 0 : Ks.scope) && void 0 !== ws ? ws : "")
        }))]
      })
    }
    var Ys = Gs(45454),
      as = Gs(45404),
      fs = Gs(45466);

    function Ns(ss) {
      let {
        snapshot: ws,
        sets: Gs,
        onPick: ns,
        onCreatorGames: Es
      } = ss;
      const {
        t: bs
      } = (0, Ks.B)(), Zs = (0, fs.g)(ws), Us = (0, us.useRef)(null), qs = `${Gs.map((ss=>ss.scope)).join()}/${Zs.length>0}`, {
        before: ks,
        after: Qs
      } = (0, os.d)(Us, "x", qs), Ms = (ss, ws) => {
        const Gs = Us.current,
          us = ss * Gs.clientWidth * .75,
          ns = (0, os.b)(Gs, "x", Gs.scrollLeft + us),
          cs = ss < 0 ? Gs.firstElementChild : Gs.lastElementChild;
        (ss < 0 ? !ns.before : !ns.after) && cs instanceof HTMLElement && document.activeElement === ws && ws.matches(":focus-visible") && cs.focus({
          preventScroll: !0
        }), Gs.scrollBy({
          left: us,
          behavior: "smooth"
        })
      };
      return (0, xs.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [ks && (0, xs.jsx)(Xs, {
          direction: -1,
          onClick: Ms
        }), (0, xs.jsxs)("div", {
          ref: Us,
          className: cs()("AchievementSetPicker", {
            FadeBefore: ks,
            FadeAfter: Qs
          }),
          children: [Gs.map((ss => {
            const Gs = (0, as.z)(ws, ss);
            return (0, xs.jsx)(As, {
              name: (0, Ps.z)(bs, ss.scope),
              count: bs("achievements:unlockedCount", {
                unlocked: Gs.unlocked,
                total: Gs.total
              }),
              toClaim: Gs.toClaim,
              mastered: Gs.mastered,
              onClick: () => {
                ns(ss.scope)
              }
            }, ss.scope)
          })), Zs.length > 0 && (0, xs.jsx)(As, {
            name: bs("achievements:creatorGames"),
            count: bs("achievements:creatorUnlockedCount", {
              count: Zs.reduce(((ss, ws) => ss + ws.unlocked), 0)
            }),
            mastered: !1,
            onClick: Es
          })]
        }), Qs && (0, xs.jsx)(Xs, {
          direction: 1,
          onClick: Ms
        })]
      })
    }

    function Xs(ss) {
      let {
        direction: ws,
        onClick: Gs
      } = ss;
      const {
        t: us
      } = (0, Ks.B)();
      return (0, xs.jsx)("button", {
        type: "button",
        className: cs()("AchievementSetPickerArrow", ws < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": us(ws < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: ss => {
          Gs(ws, ss.currentTarget)
        },
        children: (0, xs.jsx)(bs.e, {
          name: ws < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function As(ss) {
      let {
        name: ws,
        count: Gs,
        toClaim: us = 0,
        mastered: ns,
        onClick: Es
      } = ss;
      const {
        t: bs,
        selectedLanguage: os
      } = (0, Ks.B)(), Zs = bs("achievements:toClaim", {
        count: us.toLocaleString(os.code)
      });
      return (0, xs.jsxs)("div", {
        ...(0, ks.lb)({
          focusOnClick: !1
        }),
        className: cs()("AchievementSetPickerChip", {
          Mastered: ns
        }),
        onClick: Es,
        children: [(0, xs.jsx)("span", {
          className: "AchievementSetPickerName",
          children: ws
        }), (0, xs.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: Gs
        }), us > 0 && (0, xs.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: Zs,
          "aria-label": Zs,
          children: us.toLocaleString(os.code)
        })]
      })
    }

    function ds(ss, ws, Gs) {
      const us = [...ss];
      return Gs < us.length ? [us[ws], us[Gs]] = [us[Gs], us[ws]] : us.push(...us.splice(ws, 1)), us
    }

    function is(ss, ws, Gs) {
      let us;
      if ("shelf" === ws.from) {
        if (null === ws.badge.face.unlockedAt || "off" === Gs) return null;
        us = function(ss, ws, Gs) {
          const us = ss.findIndex((ss => (0, Zs.d)(ws, ss))),
            ns = [...ss];
          return -1 !== us ? (ns[us] = ws.face.key, ds(ns, us, Gs)) : (Gs < ns.length ? ns[Gs] = ws.face.key : ns.push(ws.face.key), ns)
        }(ss, ws.badge, Gs)
      } else {
        if (ws.index < 0 || ws.index >= ss.length) return null;
        const {
          index: ns
        } = ws;
        us = "off" === Gs ? ss.filter(((ss, ws) => ws !== ns)) : ds(ss, ns, Gs)
      }
      return us.length === ss.length && us.every(((ws, Gs) => ws === ss[Gs])) || us.length > Es.g ? null : us
    }
    const sw = 400,
      ww = 8,
      Gw = 24,
      uw = 48,
      nw = .84,
      Ew = 50,
      Jw = "data-achievement-drop",
      Kw = {
        phase: "idle"
      },
      jw = {
        type: "none"
      };

    function bw(ss, ws) {
      return {
        state: ss,
        effect: ws
      }
    }

    function ow(ss) {
      return bw(Kw, "dragging" === ss.phase ? {
        type: "cancel"
      } : "pending" === ss.phase ? {
        type: "release"
      } : jw)
    }

    function Zw(ss, ws, Gs) {
      return Math.hypot(ws - ss.startX, Gs - ss.startY) > ww
    }

    function Uw(ss) {
      return String(ss)
    }
    var Pw = Gs(11432);
    const xw = 600,
      qw = 150;

    function kw(ss, ws) {
      var Gs, us, ns;
      return "off" === (ns = null === (Gs = document.elementFromPoint(ss, ws)) || void 0 === Gs || null === (us = Gs.closest(`[${Jw}]`)) || void 0 === us ? void 0 : us.getAttribute(Jw)) || "row" === ns ? ns : null !== ns && void 0 !== ns && /^\d+$/.test(ns) ? Number(ns) : null
    }

    function Qw(ss) {
      const ws = new AbortController;
      window.addEventListener("click", (Gs => {
        Gs.target instanceof Node && ss.contains(Gs.target) && (Gs.preventDefault(), Gs.stopPropagation()), ws.abort()
      }), {
        capture: !0,
        signal: ws.signal
      }), setTimeout((() => {
        ws.abort()
      }), xw)
    }

    function Mw(ss, ws, Gs, us, ns, cs, Es) {
      let Ks, bs = Kw,
        os = 0,
        Zs = 0,
        Us = null,
        Ps = {
          x: ss.clientX,
          y: ss.clientY
        },
        xs = !1,
        qs = !1;
      const ks = new AbortController,
        Qs = ss.target instanceof Node && ss.target !== ws ? ss.target : null;
      null === Qs || void 0 === Qs || Qs.addEventListener("touchmove", ns, {
        passive: !1,
        signal: ks.signal
      });
      const Ms = () => {
          if (null === Us) return null;
          const ss = (ws = Ps.x, Gs = Ps.y, us = Us.height, {
            x: ws,
            y: Gs - Gw - us / 2
          });
          var ws, Gs, us;
          Us.moveTo(ss.x, ss.y);
          const ns = kw(ss.x, ss.y);
          return qs = "number" === typeof ns || "row" === ns, "row" === ns ? null : ns
        },
        ls = (ss, ws) => {
          Ps = {
            x: ss,
            y: ws
          }, cs().over(Gs, Ms())
        },
        Cs = ss => {
          const ws = ss - Zs;
          if (Zs = ss, os = requestAnimationFrame(Cs), null === us || !xs || qs) return;
          const Gs = us.getBoundingClientRect(),
            ns = us.scrollTop;
          us.scrollTop += function(ss, ws, Gs, us) {
            const ns = Math.min(uw, (Gs - ws) / 3);
            if (ns <= 0) return 0;
            const cs = ss < ws + ns ? -(ws + ns - ss) : ss > Gs - ns ? ss - (Gs - ns) : 0;
            if (0 === cs) return 0;
            const Es = Math.ceil(nw * Math.min(us, Ew) * Math.min(1, Math.abs(cs) / ns));
            return Math.sign(cs) * Es
          }(Ps.y, Gs.top, Gs.bottom, ws), us.scrollTop !== ns && ls(Ps.x, Ps.y)
        },
        ms = ss => {
          var Gs;
          clearTimeout(Ks), cancelAnimationFrame(os), ks.abort(), null === (Gs = Us) || void 0 === Gs || Gs.remove(), Us = null, ss && Qw(ws), Es()
        },
        gs = ss => {
          switch (ss.type) {
            case "none":
              return;
            case "wait":
              return void(Ks = setTimeout((() => {
                rs({
                  type: "hold"
                })
              }), sw));
            case "release":
              return void ms(!1);
            case "pickUp":
              return Pw.e.play("badgePickedUp"), Us = function(ss) {
                var ws, Gs;
                const us = null !== (ws = ss.querySelector(".AchievementIcon")) && void 0 !== ws ? ws : ss,
                  ns = document.createElement("div");
                ns.className = "AchievementShowcaseTouchDragBadge", ns.style.fontSize = getComputedStyle(ss).fontSize, ns.append(us.cloneNode(!0)), (null !== (Gs = ss.closest(".AchievementCabinetView")) && void 0 !== Gs ? Gs : document.body).append(ns);
                const cs = ns.getBoundingClientRect();
                return {
                  height: cs.height,
                  moveTo: (ss, ws) => {
                    ns.style.transform = `translate(${ss-cs.left-cs.width/2}px, ${ws-cs.top-cs.height/2}px)`
                  },
                  remove: () => {
                    ns.remove()
                  }
                }
              }(ws), cs().pickUp(Gs), ls(ss.x, ss.y), void(os = requestAnimationFrame((ss => {
                Zs = ss, Cs(ss)
              })));
            case "drag":
              return xs = ss.moved, void ls(ss.x, ss.y);
            case "drop": {
              Ps = {
                x: ss.x,
                y: ss.y
              };
              const ws = Ms();
              return ms(!0), void cs().drop(Gs, ws)
            }
            case "cancel":
              return ms(!0), void cs().cancel();
            case "tap":
              return ms(!1), cs().cancel(), ws.click(), void Qw(ws)
          }
        },
        rs = ss => {
          const ws = function(ss, ws) {
            switch (ws.type) {
              case "press": {
                if ("idle" !== ss.phase) return bw(ss, jw);
                const {
                  pointerId: Gs,
                  x: us,
                  y: ns
                } = ws;
                return bw({
                  phase: "pending",
                  pointerId: Gs,
                  startX: us,
                  startY: ns,
                  x: us,
                  y: ns
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === ss.phase || ws.pointerId === ss.pointerId ? bw(ss, jw) : ow(ss);
              case "move": {
                if ("idle" === ss.phase || ws.pointerId !== ss.pointerId) return bw(ss, jw);
                const {
                  x: Gs,
                  y: us
                } = ws;
                if ("pending" === ss.phase) return Zw(ss, Gs, us) ? ow(ss) : bw({
                  ...ss,
                  x: Gs,
                  y: us
                }, jw);
                const ns = ss.moved || Zw(ss, Gs, us);
                return bw({
                  ...ss,
                  moved: ns
                }, {
                  type: "drag",
                  x: Gs,
                  y: us,
                  moved: ns
                })
              }
              case "hold":
                return "pending" !== ss.phase ? bw(ss, jw) : bw({
                  phase: "dragging",
                  pointerId: ss.pointerId,
                  startX: ss.startX,
                  startY: ss.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: ss.x,
                  y: ss.y
                });
              case "up":
                return "idle" === ss.phase || ws.pointerId !== ss.pointerId ? bw(ss, jw) : "pending" === ss.phase ? bw(Kw, {
                  type: "release"
                }) : bw(Kw, ss.moved || Zw(ss, ws.x, ws.y) ? {
                  type: "drop",
                  x: ws.x,
                  y: ws.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === ss.phase || void 0 !== ws.pointerId && ws.pointerId !== ss.pointerId ? bw(ss, jw) : ow(ss)
            }
          }(bs, ss);
          bs = ws.state, gs(ws.effect)
        },
        {
          signal: Ds
        } = ks;
      return window.addEventListener("pointerdown", (ss => {
        rs({
          type: "pointerDown",
          pointerId: ss.pointerId
        })
      }), {
        capture: !0,
        signal: Ds
      }), window.addEventListener("pointermove", (ss => {
        rs({
          type: "move",
          pointerId: ss.pointerId,
          x: ss.clientX,
          y: ss.clientY
        })
      }), {
        signal: Ds
      }), window.addEventListener("pointerup", (ss => {
        rs({
          type: "up",
          pointerId: ss.pointerId,
          x: ss.clientX,
          y: ss.clientY
        })
      }), {
        signal: Ds
      }), window.addEventListener("pointercancel", (ss => {
        rs({
          type: "cancel",
          pointerId: ss.pointerId
        })
      }), {
        signal: Ds
      }), window.addEventListener("contextmenu", (ss => {
        ss.preventDefault()
      }), {
        capture: !0,
        signal: Ds
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && rs({
          type: "cancel"
        })
      }), {
        signal: Ds
      }), window.addEventListener("blur", (() => {
        rs({
          type: "cancel"
        })
      }), {
        signal: Ds
      }), rs({
        type: "press",
        pointerId: ss.pointerId,
        x: ss.clientX,
        y: ss.clientY
      }), {
        dispatch: rs,
        dragging: () => "dragging" === bs.phase
      }
    }

    function lw(ss, ws, Gs) {
      const [ns, cs] = (0, us.useState)(null), [Es, Ks] = (0, us.useState)(null), [bs, os] = (0, us.useState)((() => window.matchMedia("(pointer: fine)").matches)), Zs = (0, us.useRef)(void 0), Us = () => {
        clearTimeout(Zs.current), cs(null), Ks(null)
      }, Ps = function(ss, ws) {
        const Gs = (0, us.useRef)(ws);
        Gs.current = ws;
        const ns = (0, us.useRef)(null),
          cs = (0, us.useCallback)((() => {
            var ss;
            null === (ss = ns.current) || void 0 === ss || ss.dispatch({
              type: "cancel"
            })
          }), []);
        (0, us.useEffect)((() => cs), [cs]);
        const Es = (0, us.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, us.useEffect)((() => {
          const ws = ss.current;
          if (null === ws) return;
          const Gs = new AbortController,
            {
              signal: us
            } = Gs;
          return ws.addEventListener("scroll", (() => {
            Es.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: us
          }), ws.addEventListener("pointercancel", (() => {
            Es.current.swiped = !0
          }), {
            signal: us
          }), window.addEventListener("pointerup", (() => {
            Es.current.swiped = !1
          }), {
            signal: us
          }), () => {
            Gs.abort()
          }
        }), [ss]);
        const Ks = (0, us.useCallback)((ss => {
            var ws;
            null !== (ws = ns.current) && void 0 !== ws && ws.dragging() && ss.cancelable && ss.preventDefault()
          }), []),
          bs = (0, us.useCallback)((ss => {
            null === ss || void 0 === ss || ss.addEventListener("touchmove", Ks, {
              passive: !1
            })
          }), [Ks]);
        return {
          press: (ws, us, cs) => {
            if (!ws.isPrimary || null !== ns.current) return;
            if (Es.current.swiped && performance.now() - Es.current.lastScrollAt < qw) return;
            const bs = Mw(ws, us, cs, ss.current, Ks, (() => Gs.current), (() => {
              ns.current === bs && (ns.current = null)
            }));
            ns.current = bs
          },
          cancel: cs,
          scrollBlocker: bs
        }
      }(Gs, {
        pickUp: cs,
        over: (ws, Gs) => {
          Ks(null !== Gs && null !== is(ss, ws, Gs) ? Gs : null)
        },
        drop: (Gs, us) => {
          const ns = null === us ? null : is(ss, Gs, us);
          Us(), null !== ns && (null === ws || void 0 === ws || ws(ns))
        },
        cancel: Us
      }), xs = ss.join("\n"), {
        cancel: qs
      } = Ps;
      (0, us.useEffect)((() => {
        qs(), clearTimeout(Zs.current), cs(null), Ks(null)
      }), [xs, qs]);
      const ks = ws => null === ns ? null : is(ss, ns, ws),
        Qs = ss => ({
          [Jw]: Uw(ss),
          onDragOver: ws => {
            ws.stopPropagation(), null !== ks(ss) ? (ws.preventDefault(), ws.dataTransfer.dropEffect = "move", Ks(ss)) : Ks(null)
          },
          onDragLeave: ws => {
            (function(ss) {
              const {
                relatedTarget: ws,
                currentTarget: Gs,
                clientX: us,
                clientY: ns
              } = ss;
              if (ws instanceof Node) return !Gs.contains(ws);
              const cs = Gs.getBoundingClientRect();
              return us < cs.left || us >= cs.right || ns < cs.top || ns >= cs.bottom
            })(ws) && Ks((ws => ws === ss ? null : ws))
          },
          onDrop: Gs => {
            Gs.preventDefault(), Gs.stopPropagation();
            const us = ks(ss);
            Us(), null !== us && (null === ws || void 0 === ws || ws(us))
          }
        }),
        Ms = ss => ({
          ref: Ps.scrollBlocker,
          draggable: bs,
          onPointerDown: ws => {
            os("mouse" === ws.pointerType), "mouse" !== ws.pointerType && Ps.press(ws.nativeEvent, ws.currentTarget, ss)
          },
          onDragStart: ws => {
            ! function(ss) {
              ss.dataTransfer.effectAllowed = "move", ss.dataTransfer.setData("text/plain", "")
            }(ws), clearTimeout(Zs.current), Zs.current = setTimeout((() => {
              cs(ss)
            }))
          },
          onDragEnd: Us
        });
      return {
        shelfBadge: ss => null !== ws && null !== ss.face.unlockedAt ? Ms({
          from: "shelf",
          badge: ss
        }) : void 0,
        slot: (ss, Gs) => ({
          props: null === ws ? {} : {
            ...Gs ? Ms({
              from: "showcase",
              index: ss
            }) : {},
            ...Qs(ss)
          },
          dragged: "showcase" === (null === ns || void 0 === ns ? void 0 : ns.from) && ns.index === ss,
          target: null !== ks(ss),
          over: Es === ss
        }),
        row: () => null === ws ? {} : {
          [Jw]: Uw("row"),
          onDragOver: ss => {
            ss.stopPropagation(), Ks(null)
          },
          onDrop: ss => {
            ss.stopPropagation()
          }
        },
        off: () => null === ws ? {} : Qs("off")
      }
    }
    const Cw = "(max-width: 600px)",
      mw = .6,
      gw = 120;

    function rw(ss, ws) {
      return ws.offsetHeight + (parseFloat(getComputedStyle(ss).rowGap) || 0)
    }

    function Dw(ss) {
      let {
        snapshot: ws,
        context: Gs,
        openOnKey: ns = null
      } = ss;
      const {
        t: ks,
        selectedLanguage: Qs
      } = (0, Ks.B)(), [Ms, ls] = (0, us.useState)(null), Cs = (0, us.useRef)(new Map), ms = (0, us.useRef)(null), gs = (0, us.useRef)(null), rs = (0, us.useRef)(null), Ds = (0, us.useRef)(null), ys = (0, us.useRef)(null), Fs = (0, Ts.v)(ws.shown.sets), zs = (0, us.useMemo)((() => (0, Zs.p)(ws, Fs)), [ws, Fs]), Os = zs.map((ss => ss.scope)).join(), Is = void 0 === ws.otherPlayer || null !== Gs.saveShowcase, es = function(ss, ws) {
        const [Gs, ns] = (0, us.useState)(null), cs = ws && !1 !== Gs, {
          cabinet: Es,
          column: Ks,
          showcase: bs,
          shelves: os
        } = ss;
        (0, us.useLayoutEffect)((() => {
          const ss = Es.current,
            ws = Ks.current,
            Gs = bs.current;
          if (null === ss || null === ws || null === Gs) return;
          const us = () => {
            const us = window.matchMedia(Cw).matches ? ss.clientHeight * mw : 0;
            ns(ws.clientHeight - us - rw(ws, Gs) >= gw)
          };
          us();
          const cs = new ResizeObserver(us);
          return cs.observe(ws), cs.observe(Gs), () => {
            cs.disconnect()
          }
        }), [Es, Ks, bs, cs]);
        const Zs = (0, us.useRef)(null);
        return (0, us.useLayoutEffect)((() => {
          if (null === Gs) return;
          const ss = Zs.current;
          if (Zs.current = cs, !1 !== ss || !cs) return;
          const ws = Ks.current,
            us = bs.current,
            ns = os.current,
            Es = null === ns || void 0 === ns ? void 0 : ns.querySelector(".AchievementCabinetBadge.Picked");
          if (ws && us && ns && Es) {
            const ss = Es.getBoundingClientRect(),
              Gs = ns.getBoundingClientRect().top - ss.top;
            Gs > 0 && Gs < rw(ws, us) + ss.height && (ns.scrollTop -= Gs)
          }
        }), [Ks, bs, os, cs, Gs]), cs
      }({
        cabinet: ys,
        column: rs,
        showcase: Ds,
        shelves: gs
      }, Is && ws.showcase.length > 0), Bs = (0, us.useMemo)((() => (0, Ts.f)(ws, Fs)), [ws, Fs]), {
        after: Hs
      } = (0, os.d)(gs, "y", `${Os}|${es}|${Bs.length>0}`), {
        saveShowcase: Ss
      } = Gs, ts = (0, hs.d)(), Ws = lw(ws.showcase, Ss && !ts ? ss => {
        Ss(ss).catch((ss => {
          console.warn("Couldn't save the achievement showcase", ss)
        }))
      } : null, gs), Vs = (0, us.useMemo)((() => zs.map((ss => ({
        set: ss,
        badges: (0, Zs.z)(ws, ss, Fs),
        mastered: (0, as.z)(ws, ss, Fs).mastered,
        retiresAtMs: (0, Ts.r)(ss)
      })))), [ws, zs, Fs]), Ls = (0, us.useMemo)((() => [...Vs, ...Bs].flatMap((ss => ss.badges))), [Vs, Bs]), [ps] = (0, us.useState)((() => null !== ns && (0, Zs.j)(Ls, ns) ? ns : null)), [fs, Xs] = (0, us.useState)((() => {
        const ss = null === ps ? null : (0, Zs.j)(Ls, ps);
        return null === ps || null === ss || ss.face.key === ps ? null : {
          badgeKey: ss.key,
          tierKey: ps
        }
      })), [As, ds] = (0, us.useState)(null !== ps), [is, sw] = (0, us.useState)((() => ({
        withRecord: ws.hasRecord,
        key: null !== ps && void 0 !== ps ? ps : (0, Zs.w)(ws, Vs[0].badges)
      })));
      !is.withRecord && ws.hasRecord && sw({
        withRecord: !0,
        key: null !== ps && void 0 !== ps ? ps : (0, Zs.w)(ws, Vs[0].badges)
      }), (0, us.useEffect)((() => {
        if (null === ps) return;
        const ss = requestAnimationFrame((() => {
          var ss;
          const ws = null === (ss = gs.current) || void 0 === ss ? void 0 : ss.querySelector(".AchievementCabinetBadge.Picked");
          null === ws || void 0 === ws || ws.scrollIntoView({
            block: window.matchMedia(Cw).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(ss)
        }
      }), []);
      const ww = null !== Ms && void 0 !== Ms ? Ms : is.key,
        Gw = null === ww ? null : (0, Zs.j)(Ls, ww),
        uw = (ss, ws) => {
          ls(ss), Xs(null), ds(!0), null !== ws && window.matchMedia(Cw).matches && requestAnimationFrame((() => {
            ws.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        nw = Is && (0, xs.jsxs)("div", {
          ...Ws.row(),
          ref: Ds,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Es.g
          }, ((ss, Gs) => {
            const us = Gs < ws.showcase.length ? (0, as.j)(ws, ws.showcase[Gs]) : null,
              ns = Ws.slot(Gs, null !== us),
              Es = {
                ...ns.props,
                className: cs()("AchievementCabinetShowcaseSlot", {
                  Dragged: ns.dragged,
                  DropTarget: ns.target,
                  DropOver: ns.over
                })
              };
            return us ? (0, xs.jsx)("button", {
              ...Es,
              type: "button",
              onClick: ss => {
                uw(us.key, es ? null : ss.currentTarget)
              },
              children: (0, xs.jsx)(Us.e, {
                scope: us.scope,
                id: us.id,
                locked: !1
              })
            }, Gs) : (0, xs.jsx)("span", {
              ...Es
            }, Gs)
          })), (0, xs.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: ks("achievements:showcaseLabel")
          })]
        });
      return (0, xs.jsxs)("div", {
        ref: ys,
        className: cs()("AchievementCabinetView", {
          SheetOpen: As && null !== Gw
        }),
        children: [(0, xs.jsx)(Ns, {
          snapshot: ws,
          sets: zs,
          onPick: ss => {
            var ws, Gs, us;
            const ns = Vs.find((ws => ws.set.scope === ss)).badges,
              cs = null !== (ws = (0, Zs.t)(ns)) && void 0 !== ws ? ws : null === (Gs = ns[0]) || void 0 === Gs ? void 0 : Gs.key;
            cs && (ls(cs), Xs(null)), ds(!1), null === (us = Cs.current.get(ss)) || void 0 === us || us.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var ss;
            ds(!1), null === (ss = ms.current) || void 0 === ss || ss.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, xs.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, xs.jsxs)("div", {
            ...Ws.off(),
            ref: rs,
            className: "AchievementCabinetShelvesColumn",
            children: [es && nw, (0, xs.jsxs)("div", {
              ref: gs,
              className: cs()("AchievementCabinetShelves", {
                MoreBelow: Hs
              }),
              children: [!es && nw, Vs.map((ss => {
                let {
                  set: us,
                  badges: ns,
                  mastered: cs,
                  retiresAtMs: Es
                } = ss;
                const Ks = (0, as.v)(ws, us.scope),
                  os = null === Es || cs ? null : (0, Ts.b)(Es, Fs);
                return (0, xs.jsxs)("section", {
                  ref: ss => {
                    ss ? Cs.current.set(us.scope, ss) : Cs.current.delete(us.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, xs.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [cs && (0, xs.jsx)(bs.e, {
                      name: "crown"
                    }), (0, xs.jsx)("span", {
                      children: (0, Ps.z)(ks, us.scope)
                    }), Ks > 0 && (0, xs.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === Ks ? ks("achievements:secretsEarnedOne") : ks("achievements:secretsEarnedMany", {
                        count: Ks.toLocaleString(Qs.code)
                      })
                    }), os && (0, xs.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, Ps.s)(ks, Qs.code, os)
                    })]
                  }), (0, xs.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: ns.map((ss => {
                      const ws = (0, Ts.d)(ss, Fs);
                      return (0, xs.jsx)(qs, {
                        badge: ss,
                        rarities: Gs.rarities,
                        picked: ss === Gw,
                        onPick: ws => {
                          uw(ss.key, ws)
                        },
                        dragProps: Ws.shelfBadge(ss),
                        endsIn: null === ws || ws === Es ? null : (0, Ts.b)(ws, Fs)
                      }, ss.key)
                    }))
                  })]
                }, us.scope)
              })), Bs.length > 0 && (0, xs.jsx)(vs, {
                groups: Bs,
                rarities: Gs.rarities,
                picked: Gw,
                onPick: uw,
                dragProps: Ws.shelfBadge
              }), (0, xs.jsx)("div", {
                ref: ms,
                children: (0, xs.jsx)(Ys.e, {
                  snapshot: ws
                })
              }), (0, xs.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), Gw && (0, xs.jsx)(Rs, {
            badge: Gw,
            snapshot: ws,
            context: Gs,
            shownKey: (null === fs || void 0 === fs ? void 0 : fs.badgeKey) === Gw.key ? fs.tierKey : null,
            onShowTier: ss => {
              Xs({
                badgeKey: Gw.key,
                tierKey: ss
              })
            },
            onClose: () => {
              ds(!1)
            },
            nowMs: Fs
          }, Gw.key)]
        })]
      })
    }
  },
  45410: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Us,
      e: () => Zs,
      f: () => os
    });
    var us = Gs(67),
      ns = Gs(1389),
      cs = Gs(1733),
      Es = Gs(45395),
      Ks = Gs(40120),
      bs = Gs(1481);

    function os(ss) {
      const [ws, Gs] = (0, us.useState)(null), [ns, cs] = (0, us.useState)(null);
      return {
        claiming: ws === ss,
        failed: ns === ss,
        send: ws => {
          Gs(ss), cs(null), ws().catch((ws => {
            console.warn("Couldn't claim achievements", ws), cs(ss)
          })).finally((() => {
            Gs((ws => ws === ss ? null : ws))
          }))
        }
      }
    }

    function Zs(ss) {
      let {
        badge: ws,
        claims: Gs,
        className: us,
        failedClassName: Zs
      } = ss;
      const {
        t: Us,
        selectedLanguage: Ps
      } = (0, ns.B)(), xs = os(ws.key), qs = (0, Es.n)(ws);
      return qs ? qs.here ? (0, bs.jsxs)(bs.Fragment, {
        children: [(0, bs.jsx)(cs.q, {
          className: us,
          disabled: xs.claiming,
          onClick: () => {
            xs.send((() => Gs.claim(qs.keys)))
          },
          children: [Us("achievements:claim"), ...(0, Ks.J)(Us, Ps.code, qs.xp, qs.rewards)].join(" \xb7 ")
        }), xs.failed && (0, bs.jsx)("span", {
          className: Zs,
          children: Us("achievements:claimFailed")
        })]
      }) : (0, bs.jsx)(cs.q, {
        className: us,
        disabled: !0,
        children: Us("achievements:claimIn", {
          game: (0, Ks.z)(Us, ws.face.scope)
        })
      }) : null
    }

    function Us(ss) {
      let {
        snapshot: ws,
        claims: Gs,
        className: us,
        failedClassName: Es
      } = ss;
      const {
        t: Ks,
        selectedLanguage: Zs
      } = (0, ns.B)(), Us = os("all"), Ps = ws.claimable.length;
      return 0 === Ps ? null : (0, bs.jsxs)(bs.Fragment, {
        children: [(0, bs.jsx)(cs.q, {
          className: us,
          disabled: Us.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(Ps)
          },
          onClick: () => {
            Us.send(Gs.claimAll)
          },
          children: Ks("achievements:claimAll", {
            count: Ps.toLocaleString(Zs.code)
          })
        }), Us.failed && (0, bs.jsx)("span", {
          className: Es,
          children: Ks("achievements:claimFailed")
        })]
      })
    }
  },
  45454: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => xs,
      f: () => Us
    });
    Gs(45457);
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1389),
      Es = Gs(40099),
      Ks = Gs(45437),
      bs = Gs(40120),
      os = Gs(45466),
      Zs = Gs(1481);

    function Us() {
      const {
        t: ss
      } = (0, cs.B)();
      return (0, Zs.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ss("achievements:unverifiedHint"),
        children: ss("achievements:unverified")
      })
    }

    function Ps(ss) {
      let {
        snapshot: ws
      } = ss;
      const {
        t: Gs,
        selectedLanguage: us
      } = (0, cs.B)(), Es = us.code, Ks = (0, os.g)(ws);
      return (0, Zs.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Zs.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Ks.length ? Gs("achievements:creatorGamesEmpty") : Gs("achievements:creatorGamesNotice")
        }), Ks.map((ss => (0, Zs.jsxs)("section", {
          className: ns()("AchievementCreatorGame", {
            Current: ss.current
          }),
          children: [(0, Zs.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Zs.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ss.name
            }), (0, Zs.jsx)(Us, {}), (0, Zs.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ss.total ? Gs("achievements:creatorUnlockedCount", {
                count: ss.unlocked.toLocaleString(Es)
              }) : Gs("achievements:unlockedCount", {
                unlocked: ss.unlocked.toLocaleString(Es),
                total: ss.total.toLocaleString(Es)
              })
            })]
          }), ss.achievements.map((ss => (0, Zs.jsx)(qs, {
            view: ss
          }, ss.key)))]
        }, ss.scope)))]
      })
    }

    function xs(ss) {
      let {
        snapshot: ws
      } = ss;
      const {
        t: Gs
      } = (0, cs.B)();
      return 0 === (0, os.g)(ws).length ? null : (0, Zs.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Zs.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Gs("achievements:creatorGames")
        }), (0, Zs.jsx)(Ps, {
          snapshot: ws
        })]
      })
    }

    function qs(ss) {
      let {
        view: ws
      } = ss;
      const {
        t: Gs,
        selectedLanguage: us
      } = (0, cs.B)(), os = null === ws.unlockedAt;
      return (0, Zs.jsxs)("div", {
        className: ns()("AchievementRow", {
          Locked: os
        }),
        children: [(0, Zs.jsx)(Es.e, {
          className: "AchievementRowIcon",
          scope: ws.scope,
          id: ws.id,
          locked: os
        }), (0, Zs.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Zs.jsx)("span", {
            className: "AchievementRowTitle",
            children: ws.title
          }), (0, Zs.jsx)("span", {
            className: "AchievementRowDescription",
            children: ws.description
          }), (0, Zs.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ws.progress && (0, Zs.jsx)(Ks.c, {
              value: ws.progress.value,
              target: ws.progress.target
            }), null !== ws.unlockedAt && (0, Zs.jsx)("span", {
              children: Gs("achievements:unlockedOn", {
                date: (0, bs.c)(us.code, ws.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45470: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(40134),
      Es = Gs(1389),
      Ks = Gs(1656),
      bs = Gs(40120),
      os = Gs(1481);

    function Zs(ss) {
      let {
        level: ws,
        totalXp: Gs,
        wide: us = !1
      } = ss;
      const {
        t: Zs,
        selectedLanguage: Us
      } = (0, Es.B)();
      if (!cs.c) return null;
      const Ps = Us.code,
        xs = (0, bs.T)(Zs, Ps, ws);
      let qs;
      return us ? qs = xs : void 0 !== Gs && (qs = Zs("achievements:xp", {
        xp: Gs.toLocaleString(Ps)
      })), (0, os.jsxs)("div", {
        className: ns()("AchievementLevelChip", {
          Wide: us
        }),
        title: xs,
        children: [(0, os.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, cs.d)(ws.level)
          },
          children: [(0, os.jsx)(Ks.e, {
            name: "trophy"
          }), Zs("achievements:accountLevel", {
            level: ws.level.toLocaleString(Ps)
          })]
        }), (us || void 0 !== qs) && (0, os.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [us && (0, os.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, os.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * ws.xpIntoLevel / ws.xpForNextLevel + "%"
              }
            })
          }), void 0 !== qs && (0, os.jsx)("span", {
            className: "AchievementLevelChipText",
            children: qs
          })]
        })]
      })
    }
  },
  45484: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs
    });
    const us = 64;
    var ns = Gs(1798),
      cs = Gs(1315),
      Es = Gs(4759),
      Ks = Gs(40127);
    async function bs(ss) {
      const ws = await cs.userContextManager.getCurrentUserContext(),
        Gs = [];
      try {
        for (let cs = 0; cs < ss.length; cs += us) {
          const Ks = {
              achKeys: ss.slice(cs, cs + us)
            },
            bs = await ns.e.makeSocialApiRequest("/social/claim-achievements", ws, Ks, {
              retries: 0
            });
          if (Gs.push(...bs.achClaimed), bs.achPass) {
            const {
              achPassSeasonId: ss,
              achPassXp: Gs,
              achPassGainedXp: us
            } = bs.achPass;
            Es.b.noteClaimedXp(ws, ss, Gs, us)
          }
        }
      } finally {
        (0, Ks.c)()
      }
      return Gs
    }
  },
  45434: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Us,
      d: () => Zs
    });
    var us = Gs(67),
      ns = Gs(1798),
      cs = Gs(1315),
      Es = Gs(40127);
    let Ks = 0;
    const bs = new Set;

    function os(ss) {
      Ks = ss;
      for (const ws of bs) ws()
    }

    function Zs() {
      const [ss, ws] = (0, us.useState)(Ks > 0);
      return (0, us.useEffect)((() => {
        const ss = () => {
          ws(Ks > 0)
        };
        return ss(), bs.add(ss), () => {
          bs.delete(ss)
        }
      }), []), ss
    }
    async function Us(ss) {
      os(Ks + 1);
      try {
        const ws = {
            achKeys: [...ss]
          },
          Gs = await ns.e.makeSocialApiRequest("/social/set-achievement-showcase", await cs.userContextManager.getCurrentUserContext(), ws, {
            retries: 0
          });
        return (0, Es.c)(), Gs.achShowcase
      } finally {
        os(Ks - 1)
      }
    }
  },
  45466: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      g: () => cs
    });
    var us = Gs(4079);

    function ns(ss, ws) {
      let Gs = 0;
      for (const cs in ss.unlocks) {
        var ns;
        (null === (ns = (0, us.n)(cs)) || void 0 === ns ? void 0 : ns.scope) === ws && Gs++
      }
      return Gs
    }

    function cs(ss) {
      const {
        creatorSet: ws
      } = ss, Gs = [];
      if (ws) {
        const {
          scope: cs,
          name: Es
        } = ws.game, Ks = ws.achievements.map((ws => {
          const Gs = (0, us.h)(cs, ws.id),
            ns = Object.hasOwn(ss.unlocks, Gs) ? ss.unlocks[Gs] : null,
            Es = Object.hasOwn(ss.counters, Gs) ? ss.counters[Gs] : 0;
          return {
            key: Gs,
            scope: cs,
            id: ws.id,
            title: ws.title,
            description: ws.description,
            unlockedAt: ns,
            progress: null === ns && void 0 !== ws.target ? {
              value: Math.min(Es, ws.target),
              target: ws.target
            } : null
          }
        }));
        Gs.push({
          scope: cs,
          name: Es,
          current: !0,
          unlocked: ns(ss, cs),
          total: Ks.length,
          achievements: [...Ks.filter((ss => null !== ss.unlockedAt)), ...Ks.filter((ss => null === ss.unlockedAt))]
        })
      }
      for (const us of ss.creatorGames) us.scope !== (null === ws || void 0 === ws ? void 0 : ws.game.scope) && Gs.push({
        scope: us.scope,
        name: us.name,
        current: !1,
        unlocked: ns(ss, us.scope),
        total: null,
        achievements: []
      });
      return Gs
    }

    function Es(ss, ws) {
      const Gs = (0, us.n)(ws);
      if (!Gs || !(0, us.j)(Gs.scope)) return null;
      const [ns] = cs(ss), Es = null !== ns && void 0 !== ns && ns.current && ns.scope === Gs.scope ? ns.achievements.find((ss => ss.key === ws)) : void 0;
      return Es ? {
        ...Es,
        gameName: ns.name
      } : null
    }
  },
  45424: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Zs,
      d: () => bs
    });
    var us = Gs(67),
      ns = Gs(1798),
      cs = Gs(1311);
    const Es = 6e4;
    let Ks = null;

    function bs() {
      const {
        userContext: ss,
        isUserContextUpdating: ws
      } = (0, cs.d)(), [Gs, bs] = (0, us.useState)(null);
      return (0, us.useEffect)((() => {
        if (ws) return;
        let Gs = !0;
        return bs(null),
          function(ss, ws) {
            var Gs;
            if ((null === (Gs = Ks) || void 0 === Gs ? void 0 : Gs.userContext) === ss && ws - Ks.requestedAtMs < Es) return Ks.response;
            const us = ns.e.makeSocialApiRequest("/social/get-friends-achievements", ss, {}),
              cs = {
                userContext: ss,
                response: us,
                requestedAtMs: ws
              };
            return Ks = cs, us.catch((() => {
              Ks === cs && (Ks = null)
            })), us
          }(ss, Date.now()).then((ss => {
            Gs && null !== ss.achHeld && bs(ss)
          })).catch((ss => {
            console.error("Failed to load friends' achievements", ss)
          })), () => {
            Gs = !1
          }
      }), [ws, ss]), Gs
    }
    let os = null;

    function Zs(ss, ws) {
      if (os) return os(ws);
      const Gs = {
        achKey: ws
      };
      return ns.e.makeSocialApiRequest("/social/get-achievement-friends", ss, Gs).then((ss => ss.achFriends))
    }
  },
  45479: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      g: () => Zs,
      i: () => Us
    });
    var us = Gs(67),
      ns = Gs(40108),
      cs = Gs(45360),
      Es = Gs(45484),
      Ks = Gs(45434),
      bs = Gs(45404);
    const os = {
        saveShowcase: Ks.b,
        claim: Es.e
      },
      Zs = {
        achAll: !0
      };

    function Us(ss, ws) {
      const [Gs, Es] = (0, us.useState)(null), Ks = (0, us.useRef)(ss);
      (0, us.useEffect)((() => {
        Ks.current = ss
      }), [ss]);
      const os = (0, us.useMemo)((() => {
        var ws;
        if (null === ss || void 0 === ss || !ss.achView || !ss.achAll) return null;
        const us = (null === Gs || void 0 === Gs ? void 0 : Gs.over) === ss ? Gs : null,
          Es = null === (ws = ss.achOwnClaimable) || void 0 === ws ? void 0 : ws.filter((ss => !(null !== us && void 0 !== us && us.claimed.includes(ss))));
        let Ks;
        if (Es && ss.achOwnAll) Ks = function(ss, ws, Gs) {
          var us;
          const ns = {
            ...ws.achClaims
          };
          for (const cs of Object.keys(ws.achUnlocks)) Object.hasOwn(ns, cs) || Gs.includes(cs) || (ns[cs] = 0);
          return (0, cs.e)({
            hasRecord: (null !== (us = ss.achView.achXp) && void 0 !== us ? us : 0) > 0 || Object.keys(ws.achUnlocks).length > 0,
            releasedScopes: ss.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: ws.achUnlocks,
            claims: ns,
            counters: ws.achCounters,
            showcase: ss.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(ss, ss.achOwnAll, Es);
        else {
          const ws = (0, bs.c)(ss.achView, ss.achAll, ss.achReleasedScopes);
          Ks = Es ? function(ss, ws) {
            const Gs = {
              ...ss.claims
            };
            for (const ns of ws) delete Gs[ns];
            const us = ws.filter((ss => ns.g.isClaimableIn(ss, [])));
            return {
              ...ss,
              hasRecord: ss.xp > 0 || Object.keys(ss.unlocks).length > 0,
              claims: Gs,
              unclaimed: ws,
              claimable: us
            }
          }(ws, Es) : ws
        }
        return null !== us && void 0 !== us && us.showcase ? {
          ...Ks,
          showcase: us.showcase
        } : Ks
      }), [ss, Gs]);
      if (!ws) return {
        snapshot: os,
        saveShowcase: null,
        claims: null
      };
      const Zs = ss => {
          const ws = Ks.current;
          ws && Es((Gs => ss((null === Gs || void 0 === Gs ? void 0 : Gs.over) === ws ? Gs : {
            over: ws,
            showcase: null,
            claimed: []
          })))
        },
        Us = async ss => {
          if (ss.length > 0) {
            const Gs = await ws.claim(ss);
            Zs((ss => ({
              ...ss,
              claimed: [...ss.claimed, ...Gs]
            })))
          }
        };
      return {
        snapshot: os,
        saveShowcase: async ss => {
          const Gs = await ws.saveShowcase(ss);
          Zs((ss => ({
            ...ss,
            showcase: Gs
          })))
        },
        claims: {
          claim: Us,
          claimAll: () => {
            var ss;
            return Us(null !== (ss = null === os || void 0 === os ? void 0 : os.claimable) && void 0 !== ss ? ss : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);