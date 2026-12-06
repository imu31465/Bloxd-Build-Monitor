export const id = 337;
export const ids = [337];
export const modules = {
  44493: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => AC
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(39316),
      Os = ts(1428),
      zs = ts(1679),
      hs = ts(6018),
      ps = ts(44499),
      xs = ts(39292),
      Ds = ts(39314),
      qs = ts(1516);

    function fs(ss) {
      let {
        badge: Cs,
        rarities: ts,
        picked: ks,
        onPick: os,
        dragProps: Ps,
        endsIn: zs = null,
        caption: hs = null
      } = ss;
      const {
        t: fs,
        selectedLanguage: Hs
      } = (0, Os.F)(), {
        face: Ts
      } = Cs, Ms = Cs.tiers.length > 1, ws = ts.get(Ts.key), Xs = (0, ps.j)(Cs), As = null !== Xs, Ss = [(0, Ds.H)(fs, Ts), ...ws ? [(0, Ds.w)(fs, Hs.code, ws)] : [], ...As ? [fs("achievements:toClaimTag")] : [], ...zs ? [(0, Ds.q)(fs, Hs.code, zs)] : [], ...null !== hs ? [hs] : []].join(" \xb7 ");
      return (0, qs.jsxs)("button", {
        ...Ps,
        type: "button",
        className: Es()("AchievementCabinetBadge", {
          Picked: ks,
          ToClaim: As
        }),
        "aria-pressed": ks,
        title: Ss,
        onClick: ss => {
          os(ss.currentTarget)
        },
        children: [(0, qs.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, qs.jsx)(xs.e, {
            scope: Ts.scope,
            id: Ts.id,
            locked: null === Ts.unlockedAt,
            hidden: Ts.hidden,
            lockBadge: !1
          }), Xs && (0, qs.jsx)("span", {
            className: Es()("AchievementCabinetBadgeClaim", {
              Here: Xs.here
            })
          }), zs && (0, qs.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, Ds.F)(fs, Hs.code, zs)
          }), Ms && (0, qs.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: Cs.tiers.map((ss => (0, qs.jsx)("span", {
              className: Es()("AchievementCabinetBadgeTier", {
                Earned: null !== ss.unlockedAt,
                ToClaim: ss.toClaim
              })
            }, ss.key)))
          })]
        }), null !== hs && (0, qs.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: hs
        })]
      })
    }
    var Hs = ts(1766),
      Ts = ts(1649),
      Ms = ts(44509),
      ws = ts(44512),
      Xs = ts(685),
      As = ts(110);
    const Ss = 5;
    var us = ts(4333),
      ns = ts(4170);

    function vs(ss) {
      let {
        friends: Cs,
        achievementKey: ts,
        companion: ks
      } = ss;
      const {
        t: os,
        selectedLanguage: Es
      } = (0, Os.F)(), Ps = function(ss, Cs, ts) {
        const ks = (0, As.b)(ss.achHeld, Cs);
        if (!ks) return null;
        const os = ks.achNamed.map((Cs => ss.achFriends[Cs]));
        null !== ks.achWith && (os.push(ss.achFriends[ks.achWith]), os.sort(((ss, Cs) => ss.achName.localeCompare(Cs.achName))));
        const Es = ss => null !== ts && ss.achName.toLowerCase() === ts.toLowerCase(),
          Ps = os.some(Es),
          Os = Ps ? ks.achCount - 1 : ks.achCount;
        return 0 === Os ? null : {
          count: Os,
          named: os.filter((ss => !Es(ss))).slice(0, Ss),
          others: Ps
        }
      }(Cs, ts, ks);
      if (!Ps) return null;
      const hs = Ps.count - Ps.named.length;
      return (0, qs.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, qs.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, qs.jsx)(zs.c, {
            name: "user-group"
          }), ls(os, Ps.count.toLocaleString(Es.code), 1 === Ps.count, Ps.others)]
        }), Ps.named.length > 0 && (0, qs.jsxs)("span", {
          className: "AchievementFriendsLineNames",
          children: [Ps.named.map((ss => (0, qs.jsx)(Vs, {
            friend: ss
          }, ss.achName))), hs > 0 && (0, qs.jsx)("span", {
            children: os("achievements:friendsMore", {
              count: hs.toLocaleString(Es.code)
            })
          })]
        })]
      })
    }

    function ls(ss, Cs, ts, ks) {
      return ks ? ts ? ss("achievements:otherFriendsHaveOne") : ss("achievements:otherFriendsHaveMany", {
        count: Cs
      }) : ts ? ss("achievements:friendsHaveOne") : ss("achievements:friendsHaveMany", {
        count: Cs
      })
    }

    function Vs(ss) {
      let {
        friend: Cs
      } = ss;
      const ts = (0, ks.useRef)(null);
      return (0, ks.useEffect)((() => () => {
        ns.c.release(ts)
      }), []), (0, qs.jsx)("button", {
        ref: ts,
        type: "button",
        className: "AchievementFriendName",
        [ns.e]: !0,
        onClick: () => {
          const ss = (0, us.e)(Cs.achName);
          ns.c.toggle(ts, {
            playerSocialPreview: null !== ss && void 0 !== ss ? ss : Gs(Cs),
            isFriend: !0,
            showLocation: void 0 !== ss,
            anchor: ts.current
          })
        },
        children: Cs.achName
      })
    }

    function Gs(ss) {
      return {
        isError: !1,
        name: ss.achName,
        urlId: ss.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: Xs.b,
        location: {
          status: "offline"
        }
      }
    }
    var as = ts(44514),
      Fs = ts(44521),
      Bs = ts(44529),
      bs = ts(44538),
      cs = ts(44543);

    function Ks(ss) {
      let {
        badge: Cs,
        snapshot: ts,
        context: os,
        shownKey: Ps,
        onShowTier: fs,
        onClose: Ts,
        nowMs: Xs
      } = ss;
      const {
        t: As,
        selectedLanguage: Ss
      } = (0, Os.F)(), us = (0, ps.u)(Cs, Ps), ns = (0, ps.q)(Cs, us), ls = null === us.unlockedAt, Vs = (0, Ds.i)(As, us), Gs = os.rarities.get(us.key), Fs = ls || us.toClaim ? (0, Ds.O)(As, Ss.code, us.xp) : null, Bs = (0, as.m)(As, Ss.code, us, Xs), Ks = (0, ks.useRef)(null), Us = (0, ks.useRef)(null), {
        after: ys
      } = (0, hs.e)(Ks, "y", us.key);
      return (0, ks.useEffect)((() => {
        var ss;
        null !== Ps && (null === (ss = Us.current) || void 0 === ss || ss.focus())
      }), [Ps]), (0, qs.jsxs)("div", {
        ref: Ks,
        className: Es()("AchievementCabinetDetail", (0, ws.d)(us.difficulty), {
          MoreBelow: ys
        }),
        children: [(0, qs.jsx)(Hs.H, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: As("notifications:close"),
          onClick: Ts,
          children: (0, qs.jsx)(zs.c, {
            name: "xmark"
          })
        }), (0, qs.jsxs)("div", {
          ref: Us,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, qs.jsx)(xs.e, {
            className: "AchievementCabinetDetailIcon",
            scope: us.scope,
            id: us.id,
            locked: ls,
            hidden: us.hidden
          }), (0, qs.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, qs.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, Ds.H)(As, us)
            }), (0, qs.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, qs.jsx)("span", {
                children: (0, Ds.A)(As, us.scope)
              }), us.tier && (0, qs.jsx)("span", {
                children: (0, Ds.C)(As, us.tier)
              }), (0, qs.jsx)(ws.c, {
                difficulty: us.difficulty
              }), null !== Fs && (0, qs.jsx)("span", {
                children: Fs
              }), us.toClaim && (0, qs.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: As("achievements:toClaimTag")
              }), null !== Bs && (0, qs.jsx)("span", {
                children: Bs
              })]
            })]
          })]
        }), Vs && (0, qs.jsx)("p", {
          className: "AchievementCabinetDetailDescription",
          children: Vs
        }), (0, qs.jsx)(cs.b, {
          view: us,
          className: "AchievementCabinetDetailNote"
        }), (0, qs.jsx)(Rs, {
          view: us
        }), Gs && (0, qs.jsx)(bs.d, {
          rarity: Gs
        }), null !== us.companion && (0, qs.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, qs.jsx)(zs.c, {
            name: "user-group"
          }), As("achievements:earnedWith", {
            name: us.companion
          })]
        }), os.friends && (0, qs.jsx)(vs, {
          friends: os.friends,
          achievementKey: us.key,
          companion: us.companion
        }), (os.claims || os.saveShowcase) && (0, qs.jsxs)("div", {
          className: Es()("AchievementCabinetDetailActions", {
            Hidden: ls
          }),
          children: [os.claims && (0, qs.jsx)(Ms.e, {
            badge: Cs,
            claims: os.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== Cs.face.unlockedAt && os.saveShowcase && (0, qs.jsx)(gs, {
            badge: Cs,
            snapshot: ts,
            save: os.saveShowcase
          })]
        }), ns.length > 0 && (0, qs.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: ns.map((ss => (0, qs.jsx)("li", {
            children: (0, qs.jsx)(Ls, {
              view: ss,
              next: ss === Cs.next,
              onPick: () => {
                fs(ss.key)
              }
            })
          }, ss.key)))
        })]
      })
    }

    function Rs(ss) {
      let {
        view: Cs
      } = ss;
      const {
        t: ts,
        selectedLanguage: ks
      } = (0, Os.F)();
      return null !== Cs.unlockedAt ? (0, qs.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: Cs.undated ? ts("achievements:earned") : ts("achievements:unlockedOn", {
          date: (0, Ds.d)(ks.code, Cs.unlockedAt)
        })
      }) : Cs.hidden ? (0, qs.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: ts("achievements:secretProgress")
      }) : Cs.progress && (0, qs.jsx)(Bs.e, {
        value: Cs.progress.value,
        target: Cs.progress.target
      })
    }

    function Ls(ss) {
      let {
        view: Cs,
        next: ts,
        onPick: ks
      } = ss;
      const {
        t: os,
        selectedLanguage: Ps
      } = (0, Os.F)(), zs = null === Cs.unlockedAt, hs = zs ? (0, Ds.O)(os, Ps.code, Cs.xp) : Cs.undated ? os("achievements:earned") : (0, Ds.d)(Ps.code, Cs.unlockedAt);
      return (0, qs.jsxs)("button", {
        type: "button",
        className: Es()("AchievementCabinetTier", (0, ws.d)(Cs.difficulty), {
          Locked: zs,
          Next: ts
        }),
        onClick: ks,
        children: [(0, qs.jsx)(xs.e, {
          scope: Cs.scope,
          id: Cs.id,
          locked: zs,
          hidden: Cs.hidden,
          lockBadge: !1
        }), (0, qs.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, qs.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, qs.jsx)("span", {
              children: (0, Ds.H)(os, Cs)
            }), (0, qs.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, qs.jsx)(ws.c, {
                difficulty: Cs.difficulty
              }), null !== hs && (0, qs.jsxs)("span", {
                children: [hs, Cs.toClaim && (0, qs.jsxs)(qs.Fragment, {
                  children: [" \xb7 ", (0, qs.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: os("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, qs.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, Ds.i)(os, Cs)
          }), ts && (0, qs.jsxs)(qs.Fragment, {
            children: [(0, qs.jsx)(cs.b, {
              view: Cs
            }), (0, qs.jsx)(Rs, {
              view: Cs
            })]
          })]
        })]
      })
    }

    function gs(ss) {
      let {
        badge: Cs,
        snapshot: ts,
        save: os
      } = ss;
      const {
        t: Es
      } = (0, Os.F)(), [hs, xs] = (0, ks.useState)(!1), Ds = (0, Fs.e)(), [fs, Ms] = (0, ks.useState)(null), ws = ss => (0, ps.c)(Cs, ss), Xs = ts.showcase.some(ws), As = !Xs && ts.showcase.length >= Ps.h;
      return (0, qs.jsxs)(qs.Fragment, {
        children: [(0, qs.jsx)(Ts.g, {
          tooltipInner: Es("achievements:showcaseFull"),
          hideTooltip: !As,
          children: (0, qs.jsxs)(Hs.P, {
            className: "AchievementCabinetDetailAction",
            active: Xs,
            disabled: As || hs || Ds,
            onClick: () => {
              const ss = Cs.face.key;
              xs(!0), Ms(null), os(Xs ? ts.showcase.filter((ss => !ws(ss))) : [...ts.showcase, ss]).catch((Cs => {
                console.warn("Couldn't save the achievement showcase", Cs), Ms(ss)
              })).finally((() => {
                xs(!1)
              }))
            },
            children: [(0, qs.jsx)(zs.c, {
              name: "star"
            }), Es(Xs ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), fs === Cs.face.key && (0, qs.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Es("achievements:showcaseFailed")
        })]
      })
    }

    function Us(ss) {
      let {
        groups: Cs,
        rarities: ts,
        picked: ks,
        onPick: os,
        dragProps: Es
      } = ss;
      const {
        t: Ps,
        selectedLanguage: zs
      } = (0, Os.F)();
      return (0, qs.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, qs.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, qs.jsx)("span", {
            children: Ps("achievements:limitedTime")
          })
        }), Cs.map((ss => {
          var Cs;
          let {
            set: Os,
            badges: hs
          } = ss;
          return (0, qs.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Os && (0, qs.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, Ds.A)(Ps, Os.scope)
            }), (0, qs.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: hs.map((ss => {
                const Cs = (0, as.n)(ss.face.definition);
                return (0, qs.jsx)(fs, {
                  badge: ss,
                  rarities: ts,
                  picked: ss === ks,
                  onPick: Cs => {
                    os(ss.key, Cs)
                  },
                  dragProps: Es(ss),
                  caption: null === Cs ? null : (0, Ds.g)(zs.code, Cs)
                }, ss.key)
              }))
            })]
          }, null !== (Cs = null === Os || void 0 === Os ? void 0 : Os.scope) && void 0 !== Cs ? Cs : "")
        }))]
      })
    }
    var ys = ts(44551),
      Ws = ts(44505),
      is = ts(44555);

    function rs(ss) {
      let {
        snapshot: Cs,
        sets: ts,
        onPick: os,
        onCreatorGames: Ps
      } = ss;
      const {
        t: zs
      } = (0, Os.F)(), ps = (0, is.d)(Cs), xs = (0, ks.useRef)(null), fs = `${ts.map((ss=>ss.scope)).join()}/${ps.length>0}`, {
        before: Hs,
        after: Ts
      } = (0, hs.e)(xs, "x", fs), Ms = (ss, Cs) => {
        const ts = xs.current,
          ks = ss * ts.clientWidth * .75,
          os = (0, hs.c)(ts, "x", ts.scrollLeft + ks),
          Es = ss < 0 ? ts.firstElementChild : ts.lastElementChild;
        (ss < 0 ? !os.before : !os.after) && Es instanceof HTMLElement && document.activeElement === Cs && Cs.matches(":focus-visible") && Es.focus({
          preventScroll: !0
        }), ts.scrollBy({
          left: ks,
          behavior: "smooth"
        })
      };
      return (0, qs.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Hs && (0, qs.jsx)(Zs, {
          direction: -1,
          onClick: Ms
        }), (0, qs.jsxs)("div", {
          ref: xs,
          className: Es()("AchievementSetPicker", {
            FadeBefore: Hs,
            FadeAfter: Ts
          }),
          children: [ts.map((ss => {
            const ts = (0, Ws.z)(Cs, ss);
            return (0, qs.jsx)(Qs, {
              name: (0, Ds.A)(zs, ss.scope),
              count: zs("achievements:unlockedCount", {
                unlocked: ts.unlocked,
                total: ts.total
              }),
              toClaim: ts.toClaim,
              mastered: ts.mastered,
              onClick: () => {
                os(ss.scope)
              }
            }, ss.scope)
          })), ps.length > 0 && (0, qs.jsx)(Qs, {
            name: zs("achievements:creatorGames"),
            count: zs("achievements:creatorUnlockedCount", {
              count: ps.reduce(((ss, Cs) => ss + Cs.unlocked), 0)
            }),
            mastered: !1,
            onClick: Ps
          })]
        }), Ts && (0, qs.jsx)(Zs, {
          direction: 1,
          onClick: Ms
        })]
      })
    }

    function Zs(ss) {
      let {
        direction: Cs,
        onClick: ts
      } = ss;
      const {
        t: ks
      } = (0, Os.F)();
      return (0, qs.jsx)("button", {
        type: "button",
        className: Es()("AchievementSetPickerArrow", Cs < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": ks(Cs < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: ss => {
          ts(Cs, ss.currentTarget)
        },
        children: (0, qs.jsx)(zs.c, {
          name: Cs < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function Qs(ss) {
      let {
        name: Cs,
        count: ts,
        toClaim: ks = 0,
        mastered: os,
        onClick: Ps
      } = ss;
      const {
        t: zs,
        selectedLanguage: hs
      } = (0, Os.F)(), ps = zs("achievements:toClaim", {
        count: ks.toLocaleString(hs.code)
      });
      return (0, qs.jsxs)("div", {
        ...(0, Hs.X)({
          focusOnClick: !1
        }),
        className: Es()("AchievementSetPickerChip", {
          Mastered: os
        }),
        onClick: Ps,
        children: [(0, qs.jsx)("span", {
          className: "AchievementSetPickerName",
          children: Cs
        }), (0, qs.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: ts
        }), ks > 0 && (0, qs.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: ps,
          "aria-label": ps,
          children: ks.toLocaleString(hs.code)
        })]
      })
    }

    function Is(ss, Cs, ts) {
      const ks = [...ss];
      return ts < ks.length ? [ks[Cs], ks[ts]] = [ks[ts], ks[Cs]] : ks.push(...ks.splice(Cs, 1)), ks
    }

    function Ys(ss, Cs, ts) {
      let ks;
      if ("shelf" === Cs.from) {
        if (null === Cs.badge.face.unlockedAt || "off" === ts) return null;
        ks = function(ss, Cs, ts) {
          const ks = ss.findIndex((ss => (0, ps.c)(Cs, ss))),
            os = [...ss];
          return -1 !== ks ? (os[ks] = Cs.face.key, Is(os, ks, ts)) : (ts < os.length ? os[ts] = Cs.face.key : os.push(Cs.face.key), os)
        }(ss, Cs.badge, ts)
      } else {
        if (Cs.index < 0 || Cs.index >= ss.length) return null;
        const {
          index: os
        } = Cs;
        ks = "off" === ts ? ss.filter(((ss, Cs) => Cs !== os)) : Is(ss, os, ts)
      }
      return ks.length === ss.length && ks.every(((Cs, ts) => Cs === ss[ts])) || ks.length > Ps.h ? null : ks
    }
    const ds = 400,
      es = 8,
      Ns = 24,
      ms = 48,
      sC = .84,
      CC = 50,
      tC = "data-achievement-drop",
      kC = {
        phase: "idle"
      },
      oC = {
        type: "none"
      };

    function EC(ss, Cs) {
      return {
        state: ss,
        effect: Cs
      }
    }

    function PC(ss) {
      return EC(kC, "dragging" === ss.phase ? {
        type: "cancel"
      } : "pending" === ss.phase ? {
        type: "release"
      } : oC)
    }

    function OC(ss, Cs, ts) {
      return Math.hypot(Cs - ss.startX, ts - ss.startY) > es
    }

    function zC(ss) {
      return String(ss)
    }
    var hC = ts(11087);
    const pC = 600,
      xC = 150;

    function DC(ss, Cs) {
      var ts, ks, os;
      return "off" === (os = null === (ts = document.elementFromPoint(ss, Cs)) || void 0 === ts || null === (ks = ts.closest(`[${tC}]`)) || void 0 === ks ? void 0 : ks.getAttribute(tC)) || "row" === os ? os : null !== os && void 0 !== os && /^\d+$/.test(os) ? Number(os) : null
    }

    function qC(ss) {
      const Cs = new AbortController;
      window.addEventListener("click", (ts => {
        ts.target instanceof Node && ss.contains(ts.target) && (ts.preventDefault(), ts.stopPropagation()), Cs.abort()
      }), {
        capture: !0,
        signal: Cs.signal
      }), setTimeout((() => {
        Cs.abort()
      }), pC)
    }

    function fC(ss, Cs, ts, ks, os, Es, Ps) {
      let Os, zs = kC,
        hs = 0,
        ps = 0,
        xs = null,
        Ds = {
          x: ss.clientX,
          y: ss.clientY
        },
        qs = !1,
        fs = !1;
      const Hs = new AbortController,
        Ts = ss.target instanceof Node && ss.target !== Cs ? ss.target : null;
      null === Ts || void 0 === Ts || Ts.addEventListener("touchmove", os, {
        passive: !1,
        signal: Hs.signal
      });
      const Ms = () => {
          if (null === xs) return null;
          const ss = (Cs = Ds.x, ts = Ds.y, ks = xs.height, {
            x: Cs,
            y: ts - Ns - ks / 2
          });
          var Cs, ts, ks;
          xs.moveTo(ss.x, ss.y);
          const os = DC(ss.x, ss.y);
          return fs = "number" === typeof os || "row" === os, "row" === os ? null : os
        },
        ws = (ss, Cs) => {
          Ds = {
            x: ss,
            y: Cs
          }, Es().over(ts, Ms())
        },
        Xs = ss => {
          const Cs = ss - ps;
          if (ps = ss, hs = requestAnimationFrame(Xs), null === ks || !qs || fs) return;
          const ts = ks.getBoundingClientRect(),
            os = ks.scrollTop;
          ks.scrollTop += function(ss, Cs, ts, ks) {
            const os = Math.min(ms, (ts - Cs) / 3);
            if (os <= 0) return 0;
            const Es = ss < Cs + os ? -(Cs + os - ss) : ss > ts - os ? ss - (ts - os) : 0;
            if (0 === Es) return 0;
            const Ps = Math.ceil(sC * Math.min(ks, CC) * Math.min(1, Math.abs(Es) / os));
            return Math.sign(Es) * Ps
          }(Ds.y, ts.top, ts.bottom, Cs), ks.scrollTop !== os && ws(Ds.x, Ds.y)
        },
        As = ss => {
          var ts;
          clearTimeout(Os), cancelAnimationFrame(hs), Hs.abort(), null === (ts = xs) || void 0 === ts || ts.remove(), xs = null, ss && qC(Cs), Ps()
        },
        Ss = ss => {
          switch (ss.type) {
            case "none":
              return;
            case "wait":
              return void(Os = setTimeout((() => {
                us({
                  type: "hold"
                })
              }), ds));
            case "release":
              return void As(!1);
            case "pickUp":
              return hC.e.play("badgePickedUp"), xs = function(ss) {
                var Cs, ts;
                const ks = null !== (Cs = ss.querySelector(".AchievementIcon")) && void 0 !== Cs ? Cs : ss,
                  os = document.createElement("div");
                os.className = "AchievementShowcaseTouchDragBadge", os.style.fontSize = getComputedStyle(ss).fontSize, os.append(ks.cloneNode(!0)), (null !== (ts = ss.closest(".AchievementCabinetView")) && void 0 !== ts ? ts : document.body).append(os);
                const Es = os.getBoundingClientRect();
                return {
                  height: Es.height,
                  moveTo: (ss, Cs) => {
                    os.style.transform = `translate(${ss-Es.left-Es.width/2}px, ${Cs-Es.top-Es.height/2}px)`
                  },
                  remove: () => {
                    os.remove()
                  }
                }
              }(Cs), Es().pickUp(ts), ws(ss.x, ss.y), void(hs = requestAnimationFrame((ss => {
                ps = ss, Xs(ss)
              })));
            case "drag":
              return qs = ss.moved, void ws(ss.x, ss.y);
            case "drop": {
              Ds = {
                x: ss.x,
                y: ss.y
              };
              const Cs = Ms();
              return As(!0), void Es().drop(ts, Cs)
            }
            case "cancel":
              return As(!0), void Es().cancel();
            case "tap":
              return As(!1), Es().cancel(), Cs.click(), void qC(Cs)
          }
        },
        us = ss => {
          const Cs = function(ss, Cs) {
            switch (Cs.type) {
              case "press": {
                if ("idle" !== ss.phase) return EC(ss, oC);
                const {
                  pointerId: ts,
                  x: ks,
                  y: os
                } = Cs;
                return EC({
                  phase: "pending",
                  pointerId: ts,
                  startX: ks,
                  startY: os,
                  x: ks,
                  y: os
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === ss.phase || Cs.pointerId === ss.pointerId ? EC(ss, oC) : PC(ss);
              case "move": {
                if ("idle" === ss.phase || Cs.pointerId !== ss.pointerId) return EC(ss, oC);
                const {
                  x: ts,
                  y: ks
                } = Cs;
                if ("pending" === ss.phase) return OC(ss, ts, ks) ? PC(ss) : EC({
                  ...ss,
                  x: ts,
                  y: ks
                }, oC);
                const os = ss.moved || OC(ss, ts, ks);
                return EC({
                  ...ss,
                  moved: os
                }, {
                  type: "drag",
                  x: ts,
                  y: ks,
                  moved: os
                })
              }
              case "hold":
                return "pending" !== ss.phase ? EC(ss, oC) : EC({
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
                return "idle" === ss.phase || Cs.pointerId !== ss.pointerId ? EC(ss, oC) : "pending" === ss.phase ? EC(kC, {
                  type: "release"
                }) : EC(kC, ss.moved || OC(ss, Cs.x, Cs.y) ? {
                  type: "drop",
                  x: Cs.x,
                  y: Cs.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === ss.phase || void 0 !== Cs.pointerId && Cs.pointerId !== ss.pointerId ? EC(ss, oC) : PC(ss)
            }
          }(zs, ss);
          zs = Cs.state, Ss(Cs.effect)
        },
        {
          signal: ns
        } = Hs;
      return window.addEventListener("pointerdown", (ss => {
        us({
          type: "pointerDown",
          pointerId: ss.pointerId
        })
      }), {
        capture: !0,
        signal: ns
      }), window.addEventListener("pointermove", (ss => {
        us({
          type: "move",
          pointerId: ss.pointerId,
          x: ss.clientX,
          y: ss.clientY
        })
      }), {
        signal: ns
      }), window.addEventListener("pointerup", (ss => {
        us({
          type: "up",
          pointerId: ss.pointerId,
          x: ss.clientX,
          y: ss.clientY
        })
      }), {
        signal: ns
      }), window.addEventListener("pointercancel", (ss => {
        us({
          type: "cancel",
          pointerId: ss.pointerId
        })
      }), {
        signal: ns
      }), window.addEventListener("contextmenu", (ss => {
        ss.preventDefault()
      }), {
        capture: !0,
        signal: ns
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && us({
          type: "cancel"
        })
      }), {
        signal: ns
      }), window.addEventListener("blur", (() => {
        us({
          type: "cancel"
        })
      }), {
        signal: ns
      }), us({
        type: "press",
        pointerId: ss.pointerId,
        x: ss.clientX,
        y: ss.clientY
      }), {
        dispatch: us,
        dragging: () => "dragging" === zs.phase
      }
    }

    function HC(ss, Cs, ts) {
      const [os, Es] = (0, ks.useState)(null), [Ps, Os] = (0, ks.useState)(null), [zs, hs] = (0, ks.useState)((() => window.matchMedia("(pointer: fine)").matches)), ps = (0, ks.useRef)(void 0), xs = () => {
        clearTimeout(ps.current), Es(null), Os(null)
      }, Ds = function(ss, Cs) {
        const ts = (0, ks.useRef)(Cs);
        ts.current = Cs;
        const os = (0, ks.useRef)(null),
          Es = (0, ks.useCallback)((() => {
            var ss;
            null === (ss = os.current) || void 0 === ss || ss.dispatch({
              type: "cancel"
            })
          }), []);
        (0, ks.useEffect)((() => Es), [Es]);
        const Ps = (0, ks.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, ks.useEffect)((() => {
          const Cs = ss.current;
          if (null === Cs) return;
          const ts = new AbortController,
            {
              signal: ks
            } = ts;
          return Cs.addEventListener("scroll", (() => {
            Ps.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: ks
          }), Cs.addEventListener("pointercancel", (() => {
            Ps.current.swiped = !0
          }), {
            signal: ks
          }), window.addEventListener("pointerup", (() => {
            Ps.current.swiped = !1
          }), {
            signal: ks
          }), () => {
            ts.abort()
          }
        }), [ss]);
        const Os = (0, ks.useCallback)((ss => {
            var Cs;
            null !== (Cs = os.current) && void 0 !== Cs && Cs.dragging() && ss.cancelable && ss.preventDefault()
          }), []),
          zs = (0, ks.useCallback)((ss => {
            null === ss || void 0 === ss || ss.addEventListener("touchmove", Os, {
              passive: !1
            })
          }), [Os]);
        return {
          press: (Cs, ks, Es) => {
            if (!Cs.isPrimary || null !== os.current) return;
            if (Ps.current.swiped && performance.now() - Ps.current.lastScrollAt < xC) return;
            const zs = fC(Cs, ks, Es, ss.current, Os, (() => ts.current), (() => {
              os.current === zs && (os.current = null)
            }));
            os.current = zs
          },
          cancel: Es,
          scrollBlocker: zs
        }
      }(ts, {
        pickUp: Es,
        over: (Cs, ts) => {
          Os(null !== ts && null !== Ys(ss, Cs, ts) ? ts : null)
        },
        drop: (ts, ks) => {
          const os = null === ks ? null : Ys(ss, ts, ks);
          xs(), null !== os && (null === Cs || void 0 === Cs || Cs(os))
        },
        cancel: xs
      }), qs = ss.join("\n"), {
        cancel: fs
      } = Ds;
      (0, ks.useEffect)((() => {
        fs(), clearTimeout(ps.current), Es(null), Os(null)
      }), [qs, fs]);
      const Hs = Cs => null === os ? null : Ys(ss, os, Cs),
        Ts = ss => ({
          [tC]: zC(ss),
          onDragOver: Cs => {
            Cs.stopPropagation(), null !== Hs(ss) ? (Cs.preventDefault(), Cs.dataTransfer.dropEffect = "move", Os(ss)) : Os(null)
          },
          onDragLeave: Cs => {
            (function(ss) {
              const {
                relatedTarget: Cs,
                currentTarget: ts,
                clientX: ks,
                clientY: os
              } = ss;
              if (Cs instanceof Node) return !ts.contains(Cs);
              const Es = ts.getBoundingClientRect();
              return ks < Es.left || ks >= Es.right || os < Es.top || os >= Es.bottom
            })(Cs) && Os((Cs => Cs === ss ? null : Cs))
          },
          onDrop: ts => {
            ts.preventDefault(), ts.stopPropagation();
            const ks = Hs(ss);
            xs(), null !== ks && (null === Cs || void 0 === Cs || Cs(ks))
          }
        }),
        Ms = ss => ({
          ref: Ds.scrollBlocker,
          draggable: zs,
          onPointerDown: Cs => {
            hs("mouse" === Cs.pointerType), "mouse" !== Cs.pointerType && Ds.press(Cs.nativeEvent, Cs.currentTarget, ss)
          },
          onDragStart: Cs => {
            ! function(ss) {
              ss.dataTransfer.effectAllowed = "move", ss.dataTransfer.setData("text/plain", "")
            }(Cs), clearTimeout(ps.current), ps.current = setTimeout((() => {
              Es(ss)
            }))
          },
          onDragEnd: xs
        });
      return {
        shelfBadge: ss => null !== Cs && null !== ss.face.unlockedAt ? Ms({
          from: "shelf",
          badge: ss
        }) : void 0,
        slot: (ss, ts) => ({
          props: null === Cs ? {} : {
            ...ts ? Ms({
              from: "showcase",
              index: ss
            }) : {},
            ...Ts(ss)
          },
          dragged: "showcase" === (null === os || void 0 === os ? void 0 : os.from) && os.index === ss,
          target: null !== Hs(ss),
          over: Ps === ss
        }),
        row: () => null === Cs ? {} : {
          [tC]: zC("row"),
          onDragOver: ss => {
            ss.stopPropagation(), Os(null)
          },
          onDrop: ss => {
            ss.stopPropagation()
          }
        },
        off: () => null === Cs ? {} : Ts("off")
      }
    }
    const TC = "(max-width: 600px)",
      MC = .6,
      wC = 120;

    function XC(ss, Cs) {
      return Cs.offsetHeight + (parseFloat(getComputedStyle(ss).rowGap) || 0)
    }

    function AC(ss) {
      let {
        snapshot: Cs,
        context: ts,
        openOnKey: os = null
      } = ss;
      const {
        t: Hs,
        selectedLanguage: Ts
      } = (0, Os.F)(), [Ms, ws] = (0, ks.useState)(null), [Xs, As] = (0, ks.useState)(null), Ss = (0, ks.useRef)(new Map), us = (0, ks.useRef)(null), ns = (0, ks.useRef)(null), vs = (0, ks.useRef)(null), ls = (0, ks.useRef)(null), Vs = (0, ks.useRef)(null), Gs = (0, as.s)(Cs.shown.sets), Bs = (0, ks.useMemo)((() => (0, ps.k)(Cs, Gs)), [Cs, Gs]), bs = Bs.map((ss => ss.scope)).join(), cs = void 0 === Cs.otherPlayer || null !== ts.saveShowcase, Rs = function(ss, Cs) {
        const [ts, os] = (0, ks.useState)(null), Es = Cs && !1 !== ts, {
          cabinet: Ps,
          column: Os,
          showcase: zs,
          shelves: hs
        } = ss;
        (0, ks.useLayoutEffect)((() => {
          const ss = Ps.current,
            Cs = Os.current,
            ts = zs.current;
          if (null === ss || null === Cs || null === ts) return;
          const ks = () => {
            const ks = window.matchMedia(TC).matches ? ss.clientHeight * MC : 0;
            os(Cs.clientHeight - ks - XC(Cs, ts) >= wC)
          };
          ks();
          const Es = new ResizeObserver(ks);
          return Es.observe(Cs), Es.observe(ts), () => {
            Es.disconnect()
          }
        }), [Ps, Os, zs, Es]);
        const ps = (0, ks.useRef)(null);
        return (0, ks.useLayoutEffect)((() => {
          if (null === ts) return;
          const ss = ps.current;
          if (ps.current = Es, !1 !== ss || !Es) return;
          const Cs = Os.current,
            ks = zs.current,
            os = hs.current,
            Ps = null === os || void 0 === os ? void 0 : os.querySelector(".AchievementCabinetBadge.Picked");
          if (Cs && ks && os && Ps) {
            const ss = Ps.getBoundingClientRect(),
              ts = os.getBoundingClientRect().top - ss.top;
            ts > 0 && ts < XC(Cs, ks) + ss.height && (os.scrollTop -= ts)
          }
        }), [Os, zs, hs, Es, ts]), Es
      }({
        cabinet: Vs,
        column: vs,
        showcase: ls,
        shelves: ns
      }, cs && Cs.showcase.length > 0), Ls = (0, ks.useMemo)((() => (0, as.j)(Cs, Gs)), [Cs, Gs]), {
        after: gs
      } = (0, hs.e)(ns, "y", `${bs}|${Rs}|${Ls.length>0}`), {
        saveShowcase: is
      } = ts, Zs = (0, Fs.e)(), Qs = HC(Cs.showcase, is && !Zs ? ss => {
        is(ss).catch((ss => {
          console.warn("Couldn't save the achievement showcase", ss)
        }))
      } : null, ns), Is = (0, ks.useMemo)((() => Bs.map((ss => ({
        set: ss,
        badges: (0, ps.r)(Cs, ss, Gs),
        mastered: (0, Ws.z)(Cs, ss, Gs).mastered,
        retiresAtMs: (0, as.q)(ss)
      })))), [Cs, Bs, Gs]), Ys = (0, ks.useMemo)((() => [...Is, ...Ls].flatMap((ss => ss.badges))), [Is, Ls]), [ds] = (0, ks.useState)((() => null !== os && (0, ps.h)(Ys, os) ? os : null)), [es, Ns] = (0, ks.useState)(null !== ds), [ms, sC] = (0, ks.useState)((() => ({
        withRecord: Cs.hasRecord,
        key: null !== ds && void 0 !== ds ? ds : (0, ps.m)(Cs, Is[0].badges)
      })));
      !ms.withRecord && Cs.hasRecord && sC({
        withRecord: !0,
        key: null !== ds && void 0 !== ds ? ds : (0, ps.m)(Cs, Is[0].badges)
      }), (0, ks.useEffect)((() => {
        if (null === ds) return;
        const ss = requestAnimationFrame((() => {
          var ss;
          const Cs = null === (ss = ns.current) || void 0 === ss ? void 0 : ss.querySelector(".AchievementCabinetBadge.Picked");
          null === Cs || void 0 === Cs || Cs.scrollIntoView({
            block: window.matchMedia(TC).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(ss)
        }
      }), []);
      const CC = null !== Ms && void 0 !== Ms ? Ms : ms.key,
        tC = null === CC ? null : (0, ps.h)(Ys, CC),
        kC = (ss, Cs) => {
          ws(ss), As(null), Ns(!0), null !== Cs && window.matchMedia(TC).matches && requestAnimationFrame((() => {
            Cs.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        oC = cs && (0, qs.jsxs)("div", {
          ...Qs.row(),
          ref: ls,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Ps.h
          }, ((ss, ts) => {
            const ks = ts < Cs.showcase.length ? (0, Ws.k)(Cs, Cs.showcase[ts]) : null,
              os = Qs.slot(ts, null !== ks),
              Ps = {
                ...os.props,
                className: Es()("AchievementCabinetShowcaseSlot", {
                  Dragged: os.dragged,
                  DropTarget: os.target,
                  DropOver: os.over
                })
              };
            return ks ? (0, qs.jsx)("button", {
              ...Ps,
              type: "button",
              onClick: ss => {
                kC(ks.key, Rs ? null : ss.currentTarget)
              },
              children: (0, qs.jsx)(xs.e, {
                scope: ks.scope,
                id: ks.id,
                locked: !1
              })
            }, ts) : (0, qs.jsx)("span", {
              ...Ps
            }, ts)
          })), (0, qs.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Hs("achievements:showcaseLabel")
          })]
        });
      return (0, qs.jsxs)("div", {
        ref: Vs,
        className: Es()("AchievementCabinetView", {
          SheetOpen: es && null !== tC
        }),
        children: [(0, qs.jsx)(rs, {
          snapshot: Cs,
          sets: Bs,
          onPick: ss => {
            var Cs, ts, ks;
            const os = Is.find((Cs => Cs.set.scope === ss)).badges,
              Es = null !== (Cs = (0, ps.l)(os)) && void 0 !== Cs ? Cs : null === (ts = os[0]) || void 0 === ts ? void 0 : ts.key;
            Es && (ws(Es), As(null)), Ns(!1), null === (ks = Ss.current.get(ss)) || void 0 === ks || ks.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var ss;
            Ns(!1), null === (ss = us.current) || void 0 === ss || ss.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, qs.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, qs.jsxs)("div", {
            ...Qs.off(),
            ref: vs,
            className: "AchievementCabinetShelvesColumn",
            children: [Rs && oC, (0, qs.jsxs)("div", {
              ref: ns,
              className: Es()("AchievementCabinetShelves", {
                MoreBelow: gs
              }),
              children: [!Rs && oC, Is.map((ss => {
                let {
                  set: ks,
                  badges: os,
                  mastered: Es,
                  retiresAtMs: Ps
                } = ss;
                const Os = (0, Ws.s)(Cs, ks.scope),
                  hs = null === Ps || Es ? null : (0, as.d)(Ps, Gs);
                return (0, qs.jsxs)("section", {
                  ref: ss => {
                    ss ? Ss.current.set(ks.scope, ss) : Ss.current.delete(ks.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, qs.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [Es && (0, qs.jsx)(zs.c, {
                      name: "crown"
                    }), (0, qs.jsx)("span", {
                      children: (0, Ds.A)(Hs, ks.scope)
                    }), Os > 0 && (0, qs.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === Os ? Hs("achievements:secretsEarnedOne") : Hs("achievements:secretsEarnedMany", {
                        count: Os.toLocaleString(Ts.code)
                      })
                    }), hs && (0, qs.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, Ds.q)(Hs, Ts.code, hs)
                    })]
                  }), (0, qs.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: os.map((ss => {
                      const Cs = (0, as.f)(ss, Gs);
                      return (0, qs.jsx)(fs, {
                        badge: ss,
                        rarities: ts.rarities,
                        picked: ss === tC,
                        onPick: Cs => {
                          kC(ss.key, Cs)
                        },
                        dragProps: Qs.shelfBadge(ss),
                        endsIn: null === Cs || Cs === Ps ? null : (0, as.d)(Cs, Gs)
                      }, ss.key)
                    }))
                  })]
                }, ks.scope)
              })), Ls.length > 0 && (0, qs.jsx)(Us, {
                groups: Ls,
                rarities: ts.rarities,
                picked: tC,
                onPick: kC,
                dragProps: Qs.shelfBadge
              }), (0, qs.jsx)("div", {
                ref: us,
                children: (0, qs.jsx)(ys.d, {
                  snapshot: Cs
                })
              }), (0, qs.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), tC && (0, qs.jsx)(Ks, {
            badge: tC,
            snapshot: Cs,
            context: ts,
            shownKey: (null === Xs || void 0 === Xs ? void 0 : Xs.badgeKey) === tC.key ? Xs.tierKey : null,
            onShowTier: ss => {
              As({
                badgeKey: tC.key,
                tierKey: ss
              })
            },
            onClose: () => {
              Ns(!1)
            },
            nowMs: Gs
          }, tC.key)]
        })]
      })
    }
  },
  44509: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => xs,
      e: () => ps,
      i: () => hs
    });
    var ks = ts(49),
      os = ts(1428),
      Es = ts(1766),
      Ps = ts(44499),
      Os = ts(39314),
      zs = ts(1516);

    function hs(ss) {
      const [Cs, ts] = (0, ks.useState)(null), [os, Es] = (0, ks.useState)(null);
      return {
        claiming: Cs === ss,
        failed: os === ss,
        send: Cs => {
          ts(ss), Es(null), Cs().catch((Cs => {
            console.warn("Couldn't claim achievements", Cs), Es(ss)
          })).finally((() => {
            ts((Cs => Cs === ss ? null : Cs))
          }))
        }
      }
    }

    function ps(ss) {
      let {
        badge: Cs,
        claims: ts,
        className: ks,
        failedClassName: ps
      } = ss;
      const {
        t: xs,
        selectedLanguage: Ds
      } = (0, os.F)(), qs = hs(Cs.key), fs = (0, Ps.j)(Cs);
      return fs ? fs.here ? (0, zs.jsxs)(zs.Fragment, {
        children: [(0, zs.jsx)(Es.h, {
          className: ks,
          disabled: qs.claiming,
          onClick: () => {
            qs.send((() => ts.claim(fs.keys)))
          },
          children: [xs("achievements:claim"), ...(0, Os.M)(xs, Ds.code, fs.xp, fs.rewards)].join(" \xb7 ")
        }), qs.failed && (0, zs.jsx)("span", {
          className: ps,
          children: xs("achievements:claimFailed")
        })]
      }) : (0, zs.jsx)(Es.h, {
        className: ks,
        disabled: !0,
        children: xs("achievements:claimIn", {
          game: (0, Os.A)(xs, Cs.face.scope)
        })
      }) : null
    }

    function xs(ss) {
      let {
        snapshot: Cs,
        claims: ts,
        className: ks,
        failedClassName: Ps
      } = ss;
      const {
        t: Os,
        selectedLanguage: ps
      } = (0, os.F)(), xs = hs("all"), Ds = Cs.claimable.length;
      return 0 === Ds ? null : (0, zs.jsxs)(zs.Fragment, {
        children: [(0, zs.jsx)(Es.h, {
          className: ks,
          disabled: xs.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(Ds)
          },
          onClick: () => {
            xs.send(ts.claimAll)
          },
          children: Os("achievements:claimAll", {
            count: Ds.toLocaleString(ps.code)
          })
        }), xs.failed && (0, zs.jsx)("span", {
          className: Ps,
          children: Os("achievements:claimFailed")
        })]
      })
    }
  },
  44551: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => qs,
      g: () => xs
    });
    ts(44553);
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1428),
      Ps = ts(39292),
      Os = ts(44529),
      zs = ts(39314),
      hs = ts(44555),
      ps = ts(1516);

    function xs() {
      const {
        t: ss
      } = (0, Es.F)();
      return (0, ps.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ss("achievements:unverifiedHint"),
        children: ss("achievements:unverified")
      })
    }

    function Ds(ss) {
      let {
        snapshot: Cs
      } = ss;
      const {
        t: ts,
        selectedLanguage: ks
      } = (0, Es.F)(), Ps = ks.code, Os = (0, hs.d)(Cs);
      return (0, ps.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, ps.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Os.length ? ts("achievements:creatorGamesEmpty") : ts("achievements:creatorGamesNotice")
        }), Os.map((ss => (0, ps.jsxs)("section", {
          className: os()("AchievementCreatorGame", {
            Current: ss.current
          }),
          children: [(0, ps.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, ps.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ss.name
            }), (0, ps.jsx)(xs, {}), (0, ps.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ss.total ? ts("achievements:creatorUnlockedCount", {
                count: ss.unlocked.toLocaleString(Ps)
              }) : ts("achievements:unlockedCount", {
                unlocked: ss.unlocked.toLocaleString(Ps),
                total: ss.total.toLocaleString(Ps)
              })
            })]
          }), ss.achievements.map((ss => (0, ps.jsx)(fs, {
            view: ss
          }, ss.key)))]
        }, ss.scope)))]
      })
    }

    function qs(ss) {
      let {
        snapshot: Cs
      } = ss;
      const {
        t: ts
      } = (0, Es.F)();
      return 0 === (0, hs.d)(Cs).length ? null : (0, ps.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, ps.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: ts("achievements:creatorGames")
        }), (0, ps.jsx)(Ds, {
          snapshot: Cs
        })]
      })
    }

    function fs(ss) {
      let {
        view: Cs
      } = ss;
      const {
        t: ts,
        selectedLanguage: ks
      } = (0, Es.F)(), hs = null === Cs.unlockedAt;
      return (0, ps.jsxs)("div", {
        className: os()("AchievementRow", {
          Locked: hs
        }),
        children: [(0, ps.jsx)(Ps.e, {
          className: "AchievementRowIcon",
          scope: Cs.scope,
          id: Cs.id,
          locked: hs
        }), (0, ps.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, ps.jsx)("span", {
            className: "AchievementRowTitle",
            children: Cs.title
          }), (0, ps.jsx)("span", {
            className: "AchievementRowDescription",
            children: Cs.description
          }), (0, ps.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Cs.progress && (0, ps.jsx)(Os.e, {
              value: Cs.progress.value,
              target: Cs.progress.target
            }), null !== Cs.unlockedAt && (0, ps.jsx)("span", {
              children: ts("achievements:unlockedOn", {
                date: (0, zs.d)(ks.code, Cs.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44564: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ps
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(39333),
      Ps = ts(1428),
      Os = ts(1679),
      zs = ts(39314),
      hs = ts(1516);

    function ps(ss) {
      let {
        level: Cs,
        totalXp: ts,
        wide: ks = !1
      } = ss;
      const {
        t: ps,
        selectedLanguage: xs
      } = (0, Ps.F)();
      if (!Es.e) return null;
      const Ds = xs.code,
        qs = (0, zs.R)(ps, Ds, Cs);
      let fs;
      return ks ? fs = qs : void 0 !== ts && (fs = ps("achievements:xp", {
        xp: ts.toLocaleString(Ds)
      })), (0, hs.jsxs)("div", {
        className: os()("AchievementLevelChip", {
          Wide: ks
        }),
        title: qs,
        children: [(0, hs.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Es.g)(Cs.level)
          },
          children: [(0, hs.jsx)(Os.c, {
            name: "trophy"
          }), ps("achievements:accountLevel", {
            level: Cs.level.toLocaleString(Ds)
          })]
        }), (ks || void 0 !== fs) && (0, hs.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [ks && (0, hs.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, hs.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * Cs.xpIntoLevel / Cs.xpForNextLevel + "%"
              }
            })
          }), void 0 !== fs && (0, hs.jsx)("span", {
            className: "AchievementLevelChipText",
            children: fs
          })]
        })]
      })
    }
  },
  44574: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs
    });
    const ks = 64;
    var os = ts(1824),
      Es = ts(1350),
      Ps = ts(5536),
      Os = ts(39328);
    async function zs(ss) {
      const Cs = await Es.userContextManager.getCurrentUserContext(),
        ts = [];
      try {
        for (let Es = 0; Es < ss.length; Es += ks) {
          const Os = {
              achKeys: ss.slice(Es, Es + ks)
            },
            zs = await os.e.makeSocialApiRequest("/social/claim-achievements", Cs, Os, {
              retries: 0
            });
          if (ts.push(...zs.achClaimed), zs.achPass) {
            const {
              achPassSeasonId: ss,
              achPassXp: ts,
              achPassGainedXp: ks
            } = zs.achPass;
            Ps.c.noteClaimedXp(Cs, ss, ts, ks)
          }
        }
      } finally {
        (0, Os.g)()
      }
      return ts
    }
  },
  44521: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => xs,
      e: () => ps
    });
    var ks = ts(49),
      os = ts(1824),
      Es = ts(1350),
      Ps = ts(39328);
    let Os = 0;
    const zs = new Set;

    function hs(ss) {
      Os = ss;
      for (const Cs of zs) Cs()
    }

    function ps() {
      const [ss, Cs] = (0, ks.useState)(Os > 0);
      return (0, ks.useEffect)((() => {
        const ss = () => {
          Cs(Os > 0)
        };
        return ss(), zs.add(ss), () => {
          zs.delete(ss)
        }
      }), []), ss
    }
    async function xs(ss) {
      hs(Os + 1);
      try {
        const Cs = {
            achKeys: [...ss]
          },
          ts = await os.e.makeSocialApiRequest("/social/set-achievement-showcase", await Es.userContextManager.getCurrentUserContext(), Cs, {
            retries: 0
          });
        return (0, Ps.g)(), ts.achShowcase
      } finally {
        hs(Os - 1)
      }
    }
  },
  44555: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      d: () => Es
    });
    var ks = ts(39305);

    function os(ss, Cs) {
      let ts = 0;
      for (const Es in ss.unlocks) {
        var os;
        (null === (os = (0, ks.j)(Es)) || void 0 === os ? void 0 : os.scope) === Cs && ts++
      }
      return ts
    }

    function Es(ss) {
      const {
        creatorSet: Cs
      } = ss, ts = [];
      if (Cs) {
        const {
          scope: Es,
          name: Ps
        } = Cs.game, Os = Cs.achievements.map((Cs => {
          const ts = (0, ks.e)(Es, Cs.id),
            os = Object.hasOwn(ss.unlocks, ts) ? ss.unlocks[ts] : null,
            Ps = Object.hasOwn(ss.counters, ts) ? ss.counters[ts] : 0;
          return {
            key: ts,
            scope: Es,
            id: Cs.id,
            title: Cs.title,
            description: Cs.description,
            unlockedAt: os,
            progress: null === os && void 0 !== Cs.target ? {
              value: Math.min(Ps, Cs.target),
              target: Cs.target
            } : null
          }
        }));
        ts.push({
          scope: Es,
          name: Ps,
          current: !0,
          unlocked: os(ss, Es),
          total: Os.length,
          achievements: [...Os.filter((ss => null !== ss.unlockedAt)), ...Os.filter((ss => null === ss.unlockedAt))]
        })
      }
      for (const ks of ss.creatorGames) ks.scope !== (null === Cs || void 0 === Cs ? void 0 : Cs.game.scope) && ts.push({
        scope: ks.scope,
        name: ks.name,
        current: !1,
        unlocked: os(ss, ks.scope),
        total: null,
        achievements: []
      });
      return ts
    }

    function Ps(ss, Cs) {
      const ts = (0, ks.j)(Cs);
      if (!ts || !(0, ks.h)(ts.scope)) return null;
      const [os] = Es(ss), Ps = null !== os && void 0 !== os && os.current && os.scope === ts.scope ? os.achievements.find((ss => ss.key === Cs)) : void 0;
      return Ps ? {
        ...Ps,
        gameName: os.name
      } : null
    }
  },
  44570: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => hs,
      f: () => ps,
      g: () => xs
    });
    var ks = ts(49),
      os = ts(39297),
      Es = ts(44472),
      Ps = ts(44574),
      Os = ts(44521),
      zs = ts(44505);
    const hs = {
        saveShowcase: Os.c,
        claim: Ps.c
      },
      ps = {
        achAll: !0
      };

    function xs(ss, Cs) {
      const [ts, Ps] = (0, ks.useState)(null), Os = (0, ks.useRef)(ss);
      (0, ks.useEffect)((() => {
        Os.current = ss
      }), [ss]);
      const hs = (0, ks.useMemo)((() => {
        var Cs;
        if (null === ss || void 0 === ss || !ss.achView || !ss.achAll) return null;
        const ks = (null === ts || void 0 === ts ? void 0 : ts.over) === ss ? ts : null,
          Ps = null === (Cs = ss.achOwnClaimable) || void 0 === Cs ? void 0 : Cs.filter((ss => !(null !== ks && void 0 !== ks && ks.claimed.includes(ss))));
        let Os;
        if (Ps && ss.achOwnAll) Os = function(ss, Cs, ts) {
          var ks;
          const os = {
            ...Cs.achClaims
          };
          for (const Es of Object.keys(Cs.achUnlocks)) Object.hasOwn(os, Es) || ts.includes(Es) || (os[Es] = 0);
          return (0, Es.d)({
            hasRecord: (null !== (ks = ss.achView.achXp) && void 0 !== ks ? ks : 0) > 0 || Object.keys(Cs.achUnlocks).length > 0,
            releasedScopes: ss.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: Cs.achUnlocks,
            claims: os,
            counters: Cs.achCounters,
            showcase: ss.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(ss, ss.achOwnAll, Ps);
        else {
          const Cs = (0, zs.e)(ss.achView, ss.achAll, ss.achReleasedScopes);
          Os = Ps ? function(ss, Cs) {
            const ts = {
              ...ss.claims
            };
            for (const os of Cs) delete ts[os];
            const ks = Cs.filter((ss => os.c.isClaimableIn(ss, [])));
            return {
              ...ss,
              hasRecord: ss.xp > 0 || Object.keys(ss.unlocks).length > 0,
              claims: ts,
              unclaimed: Cs,
              claimable: ks
            }
          }(Cs, Ps) : Cs
        }
        return null !== ks && void 0 !== ks && ks.showcase ? {
          ...Os,
          showcase: ks.showcase
        } : Os
      }), [ss, ts]);
      if (!Cs) return {
        snapshot: hs,
        saveShowcase: null,
        claims: null
      };
      const ps = ss => {
          const Cs = Os.current;
          Cs && Ps((ts => ss((null === ts || void 0 === ts ? void 0 : ts.over) === Cs ? ts : {
            over: Cs,
            showcase: null,
            claimed: []
          })))
        },
        xs = async ss => {
          if (ss.length > 0) {
            const ts = await Cs.claim(ss);
            ps((ss => ({
              ...ss,
              claimed: [...ss.claimed, ...ts]
            })))
          }
        };
      return {
        snapshot: hs,
        saveShowcase: async ss => {
          const ts = await Cs.saveShowcase(ss);
          ps((ss => ({
            ...ss,
            showcase: ts
          })))
        },
        claims: {
          claim: xs,
          claimAll: () => {
            var ss;
            return xs(null !== (ss = null === hs || void 0 === hs ? void 0 : hs.claimable) && void 0 !== ss ? ss : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);