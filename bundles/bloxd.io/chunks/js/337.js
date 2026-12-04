export const id = 337;
export const ids = [337];
export const modules = {
  44440: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => GM
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(39172),
      gs = qs(1467),
      vs = qs(1713),
      Fs = qs(5912),
      zs = qs(44448),
      Xs = qs(39136),
      ds = qs(39166),
      os = qs(1552);

    function Bs(ss) {
      let {
        badge: Ms,
        rarities: qs,
        picked: Ps,
        onPick: as,
        dragProps: bs,
        endsIn: vs = null,
        caption: Fs = null
      } = ss;
      const {
        t: Bs,
        selectedLanguage: Os
      } = (0, gs.H)(), {
        face: is
      } = Ms, Ds = Ms.tiers.length > 1, ts = qs.get(is.key), Gs = (0, zs.l)(Ms), Zs = null !== Gs, Us = [(0, ds.B)(Bs, is), ...ts ? [(0, ds.r)(Bs, Os.code, ts)] : [], ...Zs ? [Bs("achievements:toClaimTag")] : [], ...vs ? [(0, ds.l)(Bs, Os.code, vs)] : [], ...null !== Fs ? [Fs] : []].join(" \xb7 ");
      return (0, os.jsxs)("button", {
        ...bs,
        type: "button",
        className: Ys()("AchievementCabinetBadge", {
          Picked: Ps,
          ToClaim: Zs
        }),
        "aria-pressed": Ps,
        title: Us,
        onClick: ss => {
          as(ss.currentTarget)
        },
        children: [(0, os.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, os.jsx)(Xs.b, {
            scope: is.scope,
            id: is.id,
            locked: null === is.unlockedAt,
            hidden: is.hidden,
            lockBadge: !1
          }), Gs && (0, os.jsx)("span", {
            className: Ys()("AchievementCabinetBadgeClaim", {
              Here: Gs.here
            })
          }), vs && (0, os.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, ds.A)(Bs, Os.code, vs)
          }), Ds && (0, os.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: Ms.tiers.map((ss => (0, os.jsx)("span", {
              className: Ys()("AchievementCabinetBadgeTier", {
                Earned: null !== ss.unlockedAt,
                ToClaim: ss.toClaim
              })
            }, ss.key)))
          })]
        }), null !== Fs && (0, os.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: Fs
        })]
      })
    }
    var Os = qs(1785),
      is = qs(1679),
      Ds = qs(44459),
      ts = qs(44466),
      Gs = qs(747),
      Zs = qs(110);
    const Us = 5;
    var Qs = qs(4261),
      Ws = qs(4112);

    function Es(ss) {
      let {
        friends: Ms,
        achievementKey: qs,
        companion: Ps
      } = ss;
      const {
        t: as,
        selectedLanguage: Ys
      } = (0, gs.H)(), bs = function(ss, Ms, qs) {
        const Ps = (0, Zs.b)(ss.achHeld, Ms);
        if (!Ps) return null;
        const as = Ps.achNamed.map((Ms => ss.achFriends[Ms]));
        null !== Ps.achWith && (as.push(ss.achFriends[Ps.achWith]), as.sort(((ss, Ms) => ss.achName.localeCompare(Ms.achName))));
        const Ys = ss => null !== qs && ss.achName.toLowerCase() === qs.toLowerCase(),
          bs = as.some(Ys),
          gs = bs ? Ps.achCount - 1 : Ps.achCount;
        return 0 === gs ? null : {
          count: gs,
          named: as.filter((ss => !Ys(ss))).slice(0, Us),
          others: bs
        }
      }(Ms, qs, Ps);
      if (!bs) return null;
      const Fs = bs.count - bs.named.length;
      return (0, os.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, os.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, os.jsx)(vs.c, {
            name: "user-group"
          }), cs(as, bs.count.toLocaleString(Ys.code), 1 === bs.count, bs.others)]
        }), bs.named.length > 0 && (0, os.jsxs)("span", {
          className: "AchievementFriendsLineNames",
          children: [bs.named.map((ss => (0, os.jsx)(Ss, {
            friend: ss
          }, ss.achName))), Fs > 0 && (0, os.jsx)("span", {
            children: as("achievements:friendsMore", {
              count: Fs.toLocaleString(Ys.code)
            })
          })]
        })]
      })
    }

    function cs(ss, Ms, qs, Ps) {
      return Ps ? qs ? ss("achievements:otherFriendsHaveOne") : ss("achievements:otherFriendsHaveMany", {
        count: Ms
      }) : qs ? ss("achievements:friendsHaveOne") : ss("achievements:friendsHaveMany", {
        count: Ms
      })
    }

    function Ss(ss) {
      let {
        friend: Ms
      } = ss;
      const qs = (0, Ps.useRef)(null);
      return (0, Ps.useEffect)((() => () => {
        Ws.e.release(qs)
      }), []), (0, os.jsx)("button", {
        ref: qs,
        type: "button",
        className: "AchievementFriendName",
        [Ws.i]: !0,
        onClick: () => {
          const ss = (0, Qs.c)(Ms.achName);
          Ws.e.toggle(qs, {
            playerSocialPreview: null !== ss && void 0 !== ss ? ss : ps(Ms),
            isFriend: !0,
            showLocation: void 0 !== ss,
            anchor: qs.current
          })
        },
        children: Ms.achName
      })
    }

    function ps(ss) {
      return {
        isError: !1,
        name: ss.achName,
        urlId: ss.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: Gs.c,
        location: {
          status: "offline"
        }
      }
    }
    var Hs = qs(44470),
      Ks = qs(44474),
      ns = qs(44483),
      Is = qs(44485),
      ks = qs(44492);

    function xs(ss) {
      let {
        badge: Ms,
        snapshot: qs,
        context: as,
        shownKey: bs,
        onShowTier: Bs,
        onClose: is,
        nowMs: Gs
      } = ss;
      const {
        t: Zs,
        selectedLanguage: Us
      } = (0, gs.H)(), Qs = (0, zs.A)(Ms, bs), Ws = (0, zs.w)(Ms, Qs), cs = null === Qs.unlockedAt, Ss = (0, ds.g)(Zs, Qs), ps = as.rarities.get(Qs.key), Ks = cs || Qs.toClaim ? (0, ds.K)(Zs, Us.code, Qs.xp) : null, ns = (0, Hs.m)(Zs, Us.code, Qs, Gs), xs = (0, Ps.useRef)(null), As = (0, Ps.useRef)(null), {
        after: fs
      } = (0, Fs.f)(xs, "y", Qs.key);
      return (0, Ps.useEffect)((() => {
        var ss;
        null !== bs && (null === (ss = As.current) || void 0 === ss || ss.focus())
      }), [bs]), (0, os.jsxs)("div", {
        ref: xs,
        className: Ys()("AchievementCabinetDetail", (0, ts.g)(Qs.difficulty), {
          MoreBelow: fs
        }),
        children: [(0, os.jsx)(Os.J, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: Zs("notifications:close"),
          onClick: is,
          children: (0, os.jsx)(vs.c, {
            name: "xmark"
          })
        }), (0, os.jsxs)("div", {
          ref: As,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, os.jsx)(Xs.b, {
            className: "AchievementCabinetDetailIcon",
            scope: Qs.scope,
            id: Qs.id,
            locked: cs,
            hidden: Qs.hidden
          }), (0, os.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, os.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, ds.B)(Zs, Qs)
            }), (0, os.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, os.jsx)("span", {
                children: (0, ds.u)(Zs, Qs.scope)
              }), Qs.tier && (0, os.jsx)("span", {
                children: (0, ds.w)(Zs, Qs.tier)
              }), (0, os.jsx)(ts.e, {
                difficulty: Qs.difficulty
              }), null !== Ks && (0, os.jsx)("span", {
                children: Ks
              }), Qs.toClaim && (0, os.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: Zs("achievements:toClaimTag")
              }), null !== ns && (0, os.jsx)("span", {
                children: ns
              })]
            })]
          })]
        }), Ss && (0, os.jsx)("p", {
          className: "AchievementCabinetDetailDescription",
          children: Ss
        }), (0, os.jsx)(ks.e, {
          view: Qs,
          className: "AchievementCabinetDetailNote"
        }), (0, os.jsx)(Ls, {
          view: Qs
        }), ps && (0, os.jsx)(Is.e, {
          rarity: ps
        }), null !== Qs.companion && (0, os.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, os.jsx)(vs.c, {
            name: "user-group"
          }), Zs("achievements:earnedWith", {
            name: Qs.companion
          })]
        }), as.friends && (0, os.jsx)(Es, {
          friends: as.friends,
          achievementKey: Qs.key,
          companion: Qs.companion
        }), (as.claims || as.saveShowcase) && (0, os.jsxs)("div", {
          className: Ys()("AchievementCabinetDetailActions", {
            Hidden: cs
          }),
          children: [as.claims && (0, os.jsx)(Ds.g, {
            badge: Ms,
            claims: as.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== Ms.face.unlockedAt && as.saveShowcase && (0, os.jsx)(ls, {
            badge: Ms,
            snapshot: qs,
            save: as.saveShowcase
          })]
        }), Ws.length > 0 && (0, os.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: Ws.map((ss => (0, os.jsx)("li", {
            children: (0, os.jsx)(Ts, {
              view: ss,
              next: ss === Ms.next,
              onPick: () => {
                Bs(ss.key)
              }
            })
          }, ss.key)))
        })]
      })
    }

    function Ls(ss) {
      let {
        view: Ms
      } = ss;
      const {
        t: qs,
        selectedLanguage: Ps
      } = (0, gs.H)();
      return null !== Ms.unlockedAt ? (0, os.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: Ms.undated ? qs("achievements:earned") : qs("achievements:unlockedOn", {
          date: (0, ds.b)(Ps.code, Ms.unlockedAt)
        })
      }) : Ms.hidden ? (0, os.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: qs("achievements:secretProgress")
      }) : Ms.progress && (0, os.jsx)(ns.b, {
        value: Ms.progress.value,
        target: Ms.progress.target
      })
    }

    function Ts(ss) {
      let {
        view: Ms,
        next: qs,
        onPick: Ps
      } = ss;
      const {
        t: as,
        selectedLanguage: bs
      } = (0, gs.H)(), vs = null === Ms.unlockedAt, Fs = vs ? (0, ds.K)(as, bs.code, Ms.xp) : Ms.undated ? as("achievements:earned") : (0, ds.b)(bs.code, Ms.unlockedAt);
      return (0, os.jsxs)("button", {
        type: "button",
        className: Ys()("AchievementCabinetTier", (0, ts.g)(Ms.difficulty), {
          Locked: vs,
          Next: qs
        }),
        onClick: Ps,
        children: [(0, os.jsx)(Xs.b, {
          scope: Ms.scope,
          id: Ms.id,
          locked: vs,
          hidden: Ms.hidden,
          lockBadge: !1
        }), (0, os.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, os.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, os.jsx)("span", {
              children: (0, ds.B)(as, Ms)
            }), (0, os.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, os.jsx)(ts.e, {
                difficulty: Ms.difficulty
              }), null !== Fs && (0, os.jsxs)("span", {
                children: [Fs, Ms.toClaim && (0, os.jsxs)(os.Fragment, {
                  children: [" \xb7 ", (0, os.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: as("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, os.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, ds.g)(as, Ms)
          }), qs && (0, os.jsxs)(os.Fragment, {
            children: [(0, os.jsx)(ks.e, {
              view: Ms
            }), (0, os.jsx)(Ls, {
              view: Ms
            })]
          })]
        })]
      })
    }

    function ls(ss) {
      let {
        badge: Ms,
        snapshot: qs,
        save: as
      } = ss;
      const {
        t: Ys
      } = (0, gs.H)(), [Fs, Xs] = (0, Ps.useState)(!1), ds = (0, Ks.i)(), [Bs, Ds] = (0, Ps.useState)(null), ts = ss => (0, zs.d)(Ms, ss), Gs = qs.showcase.some(ts), Zs = !Gs && qs.showcase.length >= bs.i;
      return (0, os.jsxs)(os.Fragment, {
        children: [(0, os.jsx)(is.f, {
          tooltipInner: Ys("achievements:showcaseFull"),
          hideTooltip: !Zs,
          children: (0, os.jsxs)(Os.P, {
            className: "AchievementCabinetDetailAction",
            active: Gs,
            disabled: Zs || Fs || ds,
            onClick: () => {
              const ss = Ms.face.key;
              Xs(!0), Ds(null), as(Gs ? qs.showcase.filter((ss => !ts(ss))) : [...qs.showcase, ss]).catch((Ms => {
                console.warn("Couldn't save the achievement showcase", Ms), Ds(ss)
              })).finally((() => {
                Xs(!1)
              }))
            },
            children: [(0, os.jsx)(vs.c, {
              name: "star"
            }), Ys(Gs ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), Bs === Ms.face.key && (0, os.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Ys("achievements:showcaseFailed")
        })]
      })
    }

    function As(ss) {
      let {
        groups: Ms,
        rarities: qs,
        picked: Ps,
        onPick: as,
        dragProps: Ys
      } = ss;
      const {
        t: bs,
        selectedLanguage: vs
      } = (0, gs.H)();
      return (0, os.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, os.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, os.jsx)("span", {
            children: bs("achievements:limitedTime")
          })
        }), Ms.map((ss => {
          var Ms;
          let {
            set: gs,
            badges: Fs
          } = ss;
          return (0, os.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [gs && (0, os.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, ds.u)(bs, gs.scope)
            }), (0, os.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: Fs.map((ss => {
                const Ms = (0, Hs.p)(ss.face.definition);
                return (0, os.jsx)(Bs, {
                  badge: ss,
                  rarities: qs,
                  picked: ss === Ps,
                  onPick: Ms => {
                    as(ss.key, Ms)
                  },
                  dragProps: Ys(ss),
                  caption: null === Ms ? null : (0, ds.f)(vs.code, Ms)
                }, ss.key)
              }))
            })]
          }, null !== (Ms = null === gs || void 0 === gs ? void 0 : gs.scope) && void 0 !== Ms ? Ms : "")
        }))]
      })
    }
    var fs = qs(44498),
      Rs = qs(44457),
      ys = qs(44511);

    function Cs(ss) {
      let {
        snapshot: Ms,
        sets: qs,
        onPick: as,
        onCreatorGames: bs
      } = ss;
      const {
        t: vs
      } = (0, gs.H)(), zs = (0, ys.e)(Ms), Xs = (0, Ps.useRef)(null), Bs = `${qs.map((ss=>ss.scope)).join()}/${zs.length>0}`, {
        before: Os,
        after: is
      } = (0, Fs.f)(Xs, "x", Bs), Ds = (ss, Ms) => {
        const qs = Xs.current,
          Ps = ss * qs.clientWidth * .75,
          as = (0, Fs.b)(qs, "x", qs.scrollLeft + Ps),
          Ys = ss < 0 ? qs.firstElementChild : qs.lastElementChild;
        (ss < 0 ? !as.before : !as.after) && Ys instanceof HTMLElement && document.activeElement === Ms && Ms.matches(":focus-visible") && Ys.focus({
          preventScroll: !0
        }), qs.scrollBy({
          left: Ps,
          behavior: "smooth"
        })
      };
      return (0, os.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Os && (0, os.jsx)(es, {
          direction: -1,
          onClick: Ds
        }), (0, os.jsxs)("div", {
          ref: Xs,
          className: Ys()("AchievementSetPicker", {
            FadeBefore: Os,
            FadeAfter: is
          }),
          children: [qs.map((ss => {
            const qs = (0, Rs.y)(Ms, ss);
            return (0, os.jsx)(hs, {
              name: (0, ds.u)(vs, ss.scope),
              count: vs("achievements:unlockedCount", {
                unlocked: qs.unlocked,
                total: qs.total
              }),
              toClaim: qs.toClaim,
              mastered: qs.mastered,
              onClick: () => {
                as(ss.scope)
              }
            }, ss.scope)
          })), zs.length > 0 && (0, os.jsx)(hs, {
            name: vs("achievements:creatorGames"),
            count: vs("achievements:creatorUnlockedCount", {
              count: zs.reduce(((ss, Ms) => ss + Ms.unlocked), 0)
            }),
            mastered: !1,
            onClick: bs
          })]
        }), is && (0, os.jsx)(es, {
          direction: 1,
          onClick: Ds
        })]
      })
    }

    function es(ss) {
      let {
        direction: Ms,
        onClick: qs
      } = ss;
      const {
        t: Ps
      } = (0, gs.H)();
      return (0, os.jsx)("button", {
        type: "button",
        className: Ys()("AchievementSetPickerArrow", Ms < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": Ps(Ms < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: ss => {
          qs(Ms, ss.currentTarget)
        },
        children: (0, os.jsx)(vs.c, {
          name: Ms < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function hs(ss) {
      let {
        name: Ms,
        count: qs,
        toClaim: Ps = 0,
        mastered: as,
        onClick: bs
      } = ss;
      const {
        t: vs,
        selectedLanguage: Fs
      } = (0, gs.H)(), zs = vs("achievements:toClaim", {
        count: Ps.toLocaleString(Fs.code)
      });
      return (0, os.jsxs)("div", {
        ...(0, Os.X)({
          focusOnClick: !1
        }),
        className: Ys()("AchievementSetPickerChip", {
          Mastered: as
        }),
        onClick: bs,
        children: [(0, os.jsx)("span", {
          className: "AchievementSetPickerName",
          children: Ms
        }), (0, os.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: qs
        }), Ps > 0 && (0, os.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: zs,
          "aria-label": zs,
          children: Ps.toLocaleString(Fs.code)
        })]
      })
    }

    function Ns(ss, Ms, qs) {
      const Ps = [...ss];
      return qs < Ps.length ? [Ps[Ms], Ps[qs]] = [Ps[qs], Ps[Ms]] : Ps.push(...Ps.splice(Ms, 1)), Ps
    }

    function us(ss, Ms, qs) {
      let Ps;
      if ("shelf" === Ms.from) {
        if (null === Ms.badge.face.unlockedAt || "off" === qs) return null;
        Ps = function(ss, Ms, qs) {
          const Ps = ss.findIndex((ss => (0, zs.d)(Ms, ss))),
            as = [...ss];
          return -1 !== Ps ? (as[Ps] = Ms.face.key, Ns(as, Ps, qs)) : (qs < as.length ? as[qs] = Ms.face.key : as.push(Ms.face.key), as)
        }(ss, Ms.badge, qs)
      } else {
        if (Ms.index < 0 || Ms.index >= ss.length) return null;
        const {
          index: as
        } = Ms;
        Ps = "off" === qs ? ss.filter(((ss, Ms) => Ms !== as)) : Ns(ss, as, qs)
      }
      return Ps.length === ss.length && Ps.every(((Ms, qs) => Ms === ss[qs])) || Ps.length > bs.i ? null : Ps
    }
    const Vs = 400,
      ws = 8,
      rs = 24,
      ms = 48,
      sM = .84,
      MM = 50,
      qM = "data-achievement-drop",
      PM = {
        phase: "idle"
      },
      aM = {
        type: "none"
      };

    function YM(ss, Ms) {
      return {
        state: ss,
        effect: Ms
      }
    }

    function bM(ss) {
      return YM(PM, "dragging" === ss.phase ? {
        type: "cancel"
      } : "pending" === ss.phase ? {
        type: "release"
      } : aM)
    }

    function gM(ss, Ms, qs) {
      return Math.hypot(Ms - ss.startX, qs - ss.startY) > ws
    }

    function vM(ss) {
      return String(ss)
    }
    var FM = qs(10842);
    const zM = 600,
      XM = 150;

    function dM(ss, Ms) {
      var qs, Ps, as;
      return "off" === (as = null === (qs = document.elementFromPoint(ss, Ms)) || void 0 === qs || null === (Ps = qs.closest(`[${qM}]`)) || void 0 === Ps ? void 0 : Ps.getAttribute(qM)) || "row" === as ? as : null !== as && void 0 !== as && /^\d+$/.test(as) ? Number(as) : null
    }

    function oM(ss) {
      const Ms = new AbortController;
      window.addEventListener("click", (qs => {
        qs.target instanceof Node && ss.contains(qs.target) && (qs.preventDefault(), qs.stopPropagation()), Ms.abort()
      }), {
        capture: !0,
        signal: Ms.signal
      }), setTimeout((() => {
        Ms.abort()
      }), zM)
    }

    function BM(ss, Ms, qs, Ps, as, Ys, bs) {
      let gs, vs = PM,
        Fs = 0,
        zs = 0,
        Xs = null,
        ds = {
          x: ss.clientX,
          y: ss.clientY
        },
        os = !1,
        Bs = !1;
      const Os = new AbortController,
        is = ss.target instanceof Node && ss.target !== Ms ? ss.target : null;
      null === is || void 0 === is || is.addEventListener("touchmove", as, {
        passive: !1,
        signal: Os.signal
      });
      const Ds = () => {
          if (null === Xs) return null;
          const ss = (Ms = ds.x, qs = ds.y, Ps = Xs.height, {
            x: Ms,
            y: qs - rs - Ps / 2
          });
          var Ms, qs, Ps;
          Xs.moveTo(ss.x, ss.y);
          const as = dM(ss.x, ss.y);
          return Bs = "number" === typeof as || "row" === as, "row" === as ? null : as
        },
        ts = (ss, Ms) => {
          ds = {
            x: ss,
            y: Ms
          }, Ys().over(qs, Ds())
        },
        Gs = ss => {
          const Ms = ss - zs;
          if (zs = ss, Fs = requestAnimationFrame(Gs), null === Ps || !os || Bs) return;
          const qs = Ps.getBoundingClientRect(),
            as = Ps.scrollTop;
          Ps.scrollTop += function(ss, Ms, qs, Ps) {
            const as = Math.min(ms, (qs - Ms) / 3);
            if (as <= 0) return 0;
            const Ys = ss < Ms + as ? -(Ms + as - ss) : ss > qs - as ? ss - (qs - as) : 0;
            if (0 === Ys) return 0;
            const bs = Math.ceil(sM * Math.min(Ps, MM) * Math.min(1, Math.abs(Ys) / as));
            return Math.sign(Ys) * bs
          }(ds.y, qs.top, qs.bottom, Ms), Ps.scrollTop !== as && ts(ds.x, ds.y)
        },
        Zs = ss => {
          var qs;
          clearTimeout(gs), cancelAnimationFrame(Fs), Os.abort(), null === (qs = Xs) || void 0 === qs || qs.remove(), Xs = null, ss && oM(Ms), bs()
        },
        Us = ss => {
          switch (ss.type) {
            case "none":
              return;
            case "wait":
              return void(gs = setTimeout((() => {
                Qs({
                  type: "hold"
                })
              }), Vs));
            case "release":
              return void Zs(!1);
            case "pickUp":
              return FM.c.play("badgePickedUp"), Xs = function(ss) {
                var Ms, qs;
                const Ps = null !== (Ms = ss.querySelector(".AchievementIcon")) && void 0 !== Ms ? Ms : ss,
                  as = document.createElement("div");
                as.className = "AchievementShowcaseTouchDragBadge", as.style.fontSize = getComputedStyle(ss).fontSize, as.append(Ps.cloneNode(!0)), (null !== (qs = ss.closest(".AchievementCabinetView")) && void 0 !== qs ? qs : document.body).append(as);
                const Ys = as.getBoundingClientRect();
                return {
                  height: Ys.height,
                  moveTo: (ss, Ms) => {
                    as.style.transform = `translate(${ss-Ys.left-Ys.width/2}px, ${Ms-Ys.top-Ys.height/2}px)`
                  },
                  remove: () => {
                    as.remove()
                  }
                }
              }(Ms), Ys().pickUp(qs), ts(ss.x, ss.y), void(Fs = requestAnimationFrame((ss => {
                zs = ss, Gs(ss)
              })));
            case "drag":
              return os = ss.moved, void ts(ss.x, ss.y);
            case "drop": {
              ds = {
                x: ss.x,
                y: ss.y
              };
              const Ms = Ds();
              return Zs(!0), void Ys().drop(qs, Ms)
            }
            case "cancel":
              return Zs(!0), void Ys().cancel();
            case "tap":
              return Zs(!1), Ys().cancel(), Ms.click(), void oM(Ms)
          }
        },
        Qs = ss => {
          const Ms = function(ss, Ms) {
            switch (Ms.type) {
              case "press": {
                if ("idle" !== ss.phase) return YM(ss, aM);
                const {
                  pointerId: qs,
                  x: Ps,
                  y: as
                } = Ms;
                return YM({
                  phase: "pending",
                  pointerId: qs,
                  startX: Ps,
                  startY: as,
                  x: Ps,
                  y: as
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === ss.phase || Ms.pointerId === ss.pointerId ? YM(ss, aM) : bM(ss);
              case "move": {
                if ("idle" === ss.phase || Ms.pointerId !== ss.pointerId) return YM(ss, aM);
                const {
                  x: qs,
                  y: Ps
                } = Ms;
                if ("pending" === ss.phase) return gM(ss, qs, Ps) ? bM(ss) : YM({
                  ...ss,
                  x: qs,
                  y: Ps
                }, aM);
                const as = ss.moved || gM(ss, qs, Ps);
                return YM({
                  ...ss,
                  moved: as
                }, {
                  type: "drag",
                  x: qs,
                  y: Ps,
                  moved: as
                })
              }
              case "hold":
                return "pending" !== ss.phase ? YM(ss, aM) : YM({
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
                return "idle" === ss.phase || Ms.pointerId !== ss.pointerId ? YM(ss, aM) : "pending" === ss.phase ? YM(PM, {
                  type: "release"
                }) : YM(PM, ss.moved || gM(ss, Ms.x, Ms.y) ? {
                  type: "drop",
                  x: Ms.x,
                  y: Ms.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === ss.phase || void 0 !== Ms.pointerId && Ms.pointerId !== ss.pointerId ? YM(ss, aM) : bM(ss)
            }
          }(vs, ss);
          vs = Ms.state, Us(Ms.effect)
        },
        {
          signal: Ws
        } = Os;
      return window.addEventListener("pointerdown", (ss => {
        Qs({
          type: "pointerDown",
          pointerId: ss.pointerId
        })
      }), {
        capture: !0,
        signal: Ws
      }), window.addEventListener("pointermove", (ss => {
        Qs({
          type: "move",
          pointerId: ss.pointerId,
          x: ss.clientX,
          y: ss.clientY
        })
      }), {
        signal: Ws
      }), window.addEventListener("pointerup", (ss => {
        Qs({
          type: "up",
          pointerId: ss.pointerId,
          x: ss.clientX,
          y: ss.clientY
        })
      }), {
        signal: Ws
      }), window.addEventListener("pointercancel", (ss => {
        Qs({
          type: "cancel",
          pointerId: ss.pointerId
        })
      }), {
        signal: Ws
      }), window.addEventListener("contextmenu", (ss => {
        ss.preventDefault()
      }), {
        capture: !0,
        signal: Ws
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Qs({
          type: "cancel"
        })
      }), {
        signal: Ws
      }), window.addEventListener("blur", (() => {
        Qs({
          type: "cancel"
        })
      }), {
        signal: Ws
      }), Qs({
        type: "press",
        pointerId: ss.pointerId,
        x: ss.clientX,
        y: ss.clientY
      }), {
        dispatch: Qs,
        dragging: () => "dragging" === vs.phase
      }
    }

    function OM(ss, Ms, qs) {
      const [as, Ys] = (0, Ps.useState)(null), [bs, gs] = (0, Ps.useState)(null), [vs, Fs] = (0, Ps.useState)((() => window.matchMedia("(pointer: fine)").matches)), zs = (0, Ps.useRef)(void 0), Xs = () => {
        clearTimeout(zs.current), Ys(null), gs(null)
      }, ds = function(ss, Ms) {
        const qs = (0, Ps.useRef)(Ms);
        qs.current = Ms;
        const as = (0, Ps.useRef)(null),
          Ys = (0, Ps.useCallback)((() => {
            var ss;
            null === (ss = as.current) || void 0 === ss || ss.dispatch({
              type: "cancel"
            })
          }), []);
        (0, Ps.useEffect)((() => Ys), [Ys]);
        const bs = (0, Ps.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, Ps.useEffect)((() => {
          const Ms = ss.current;
          if (null === Ms) return;
          const qs = new AbortController,
            {
              signal: Ps
            } = qs;
          return Ms.addEventListener("scroll", (() => {
            bs.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: Ps
          }), Ms.addEventListener("pointercancel", (() => {
            bs.current.swiped = !0
          }), {
            signal: Ps
          }), window.addEventListener("pointerup", (() => {
            bs.current.swiped = !1
          }), {
            signal: Ps
          }), () => {
            qs.abort()
          }
        }), [ss]);
        const gs = (0, Ps.useCallback)((ss => {
            var Ms;
            null !== (Ms = as.current) && void 0 !== Ms && Ms.dragging() && ss.cancelable && ss.preventDefault()
          }), []),
          vs = (0, Ps.useCallback)((ss => {
            null === ss || void 0 === ss || ss.addEventListener("touchmove", gs, {
              passive: !1
            })
          }), [gs]);
        return {
          press: (Ms, Ps, Ys) => {
            if (!Ms.isPrimary || null !== as.current) return;
            if (bs.current.swiped && performance.now() - bs.current.lastScrollAt < XM) return;
            const vs = BM(Ms, Ps, Ys, ss.current, gs, (() => qs.current), (() => {
              as.current === vs && (as.current = null)
            }));
            as.current = vs
          },
          cancel: Ys,
          scrollBlocker: vs
        }
      }(qs, {
        pickUp: Ys,
        over: (Ms, qs) => {
          gs(null !== qs && null !== us(ss, Ms, qs) ? qs : null)
        },
        drop: (qs, Ps) => {
          const as = null === Ps ? null : us(ss, qs, Ps);
          Xs(), null !== as && (null === Ms || void 0 === Ms || Ms(as))
        },
        cancel: Xs
      }), os = ss.join("\n"), {
        cancel: Bs
      } = ds;
      (0, Ps.useEffect)((() => {
        Bs(), clearTimeout(zs.current), Ys(null), gs(null)
      }), [os, Bs]);
      const Os = Ms => null === as ? null : us(ss, as, Ms),
        is = ss => ({
          [qM]: vM(ss),
          onDragOver: Ms => {
            Ms.stopPropagation(), null !== Os(ss) ? (Ms.preventDefault(), Ms.dataTransfer.dropEffect = "move", gs(ss)) : gs(null)
          },
          onDragLeave: Ms => {
            (function(ss) {
              const {
                relatedTarget: Ms,
                currentTarget: qs,
                clientX: Ps,
                clientY: as
              } = ss;
              if (Ms instanceof Node) return !qs.contains(Ms);
              const Ys = qs.getBoundingClientRect();
              return Ps < Ys.left || Ps >= Ys.right || as < Ys.top || as >= Ys.bottom
            })(Ms) && gs((Ms => Ms === ss ? null : Ms))
          },
          onDrop: qs => {
            qs.preventDefault(), qs.stopPropagation();
            const Ps = Os(ss);
            Xs(), null !== Ps && (null === Ms || void 0 === Ms || Ms(Ps))
          }
        }),
        Ds = ss => ({
          ref: ds.scrollBlocker,
          draggable: vs,
          onPointerDown: Ms => {
            Fs("mouse" === Ms.pointerType), "mouse" !== Ms.pointerType && ds.press(Ms.nativeEvent, Ms.currentTarget, ss)
          },
          onDragStart: Ms => {
            ! function(ss) {
              ss.dataTransfer.effectAllowed = "move", ss.dataTransfer.setData("text/plain", "")
            }(Ms), clearTimeout(zs.current), zs.current = setTimeout((() => {
              Ys(ss)
            }))
          },
          onDragEnd: Xs
        });
      return {
        shelfBadge: ss => null !== Ms && null !== ss.face.unlockedAt ? Ds({
          from: "shelf",
          badge: ss
        }) : void 0,
        slot: (ss, qs) => ({
          props: null === Ms ? {} : {
            ...qs ? Ds({
              from: "showcase",
              index: ss
            }) : {},
            ...is(ss)
          },
          dragged: "showcase" === (null === as || void 0 === as ? void 0 : as.from) && as.index === ss,
          target: null !== Os(ss),
          over: bs === ss
        }),
        row: () => null === Ms ? {} : {
          [qM]: vM("row"),
          onDragOver: ss => {
            ss.stopPropagation(), gs(null)
          },
          onDrop: ss => {
            ss.stopPropagation()
          }
        },
        off: () => null === Ms ? {} : is("off")
      }
    }
    const JM = "(max-width: 600px)",
      iM = .6,
      DM = 120;

    function tM(ss, Ms) {
      return Ms.offsetHeight + (parseFloat(getComputedStyle(ss).rowGap) || 0)
    }

    function GM(ss) {
      let {
        snapshot: Ms,
        context: qs,
        openOnKey: as = null
      } = ss;
      const {
        t: Os,
        selectedLanguage: is
      } = (0, gs.H)(), [Ds, ts] = (0, Ps.useState)(null), [Gs, Zs] = (0, Ps.useState)(null), Us = (0, Ps.useRef)(new Map), Qs = (0, Ps.useRef)(null), Ws = (0, Ps.useRef)(null), Es = (0, Ps.useRef)(null), cs = (0, Ps.useRef)(null), Ss = (0, Ps.useRef)(null), ps = (0, Hs.s)(Ms.shown.sets), ns = (0, Ps.useMemo)((() => (0, zs.p)(Ms, ps)), [Ms, ps]), Is = ns.map((ss => ss.scope)).join(), ks = void 0 === Ms.otherPlayer || null !== qs.saveShowcase, Ls = function(ss, Ms) {
        const [qs, as] = (0, Ps.useState)(null), Ys = Ms && !1 !== qs, {
          cabinet: bs,
          column: gs,
          showcase: vs,
          shelves: Fs
        } = ss;
        (0, Ps.useLayoutEffect)((() => {
          const ss = bs.current,
            Ms = gs.current,
            qs = vs.current;
          if (null === ss || null === Ms || null === qs) return;
          const Ps = () => {
            const Ps = window.matchMedia(JM).matches ? ss.clientHeight * iM : 0;
            as(Ms.clientHeight - Ps - tM(Ms, qs) >= DM)
          };
          Ps();
          const Ys = new ResizeObserver(Ps);
          return Ys.observe(Ms), Ys.observe(qs), () => {
            Ys.disconnect()
          }
        }), [bs, gs, vs, Ys]);
        const zs = (0, Ps.useRef)(null);
        return (0, Ps.useLayoutEffect)((() => {
          if (null === qs) return;
          const ss = zs.current;
          if (zs.current = Ys, !1 !== ss || !Ys) return;
          const Ms = gs.current,
            Ps = vs.current,
            as = Fs.current,
            bs = null === as || void 0 === as ? void 0 : as.querySelector(".AchievementCabinetBadge.Picked");
          if (Ms && Ps && as && bs) {
            const ss = bs.getBoundingClientRect(),
              qs = as.getBoundingClientRect().top - ss.top;
            qs > 0 && qs < tM(Ms, Ps) + ss.height && (as.scrollTop -= qs)
          }
        }), [gs, vs, Fs, Ys, qs]), Ys
      }({
        cabinet: Ss,
        column: Es,
        showcase: cs,
        shelves: Ws
      }, ks && Ms.showcase.length > 0), Ts = (0, Ps.useMemo)((() => (0, Hs.j)(Ms, ps)), [Ms, ps]), {
        after: ls
      } = (0, Fs.f)(Ws, "y", `${Is}|${Ls}|${Ts.length>0}`), {
        saveShowcase: ys
      } = qs, es = (0, Ks.i)(), hs = OM(Ms.showcase, ys && !es ? ss => {
        ys(ss).catch((ss => {
          console.warn("Couldn't save the achievement showcase", ss)
        }))
      } : null, Ws), Ns = (0, Ps.useMemo)((() => ns.map((ss => ({
        set: ss,
        badges: (0, zs.y)(Ms, ss, ps),
        mastered: (0, Rs.y)(Ms, ss, ps).mastered,
        retiresAtMs: (0, Hs.r)(ss)
      })))), [Ms, ns, ps]), us = (0, Ps.useMemo)((() => [...Ns, ...Ts].flatMap((ss => ss.badges))), [Ns, Ts]), [Vs] = (0, Ps.useState)((() => null !== as && (0, zs.j)(us, as) ? as : null)), [ws, rs] = (0, Ps.useState)(null !== Vs), [ms, sM] = (0, Ps.useState)((() => ({
        withRecord: Ms.hasRecord,
        key: null !== Vs && void 0 !== Vs ? Vs : (0, zs.t)(Ms, Ns[0].badges)
      })));
      !ms.withRecord && Ms.hasRecord && sM({
        withRecord: !0,
        key: null !== Vs && void 0 !== Vs ? Vs : (0, zs.t)(Ms, Ns[0].badges)
      }), (0, Ps.useEffect)((() => {
        if (null === Vs) return;
        const ss = requestAnimationFrame((() => {
          var ss;
          const Ms = null === (ss = Ws.current) || void 0 === ss ? void 0 : ss.querySelector(".AchievementCabinetBadge.Picked");
          null === Ms || void 0 === Ms || Ms.scrollIntoView({
            block: window.matchMedia(JM).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(ss)
        }
      }), []);
      const MM = null !== Ds && void 0 !== Ds ? Ds : ms.key,
        qM = null === MM ? null : (0, zs.j)(us, MM),
        PM = (ss, Ms) => {
          ts(ss), Zs(null), rs(!0), null !== Ms && window.matchMedia(JM).matches && requestAnimationFrame((() => {
            Ms.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        aM = ks && (0, os.jsxs)("div", {
          ...hs.row(),
          ref: cs,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: bs.i
          }, ((ss, qs) => {
            const Ps = qs < Ms.showcase.length ? (0, Rs.j)(Ms, Ms.showcase[qs]) : null,
              as = hs.slot(qs, null !== Ps),
              bs = {
                ...as.props,
                className: Ys()("AchievementCabinetShowcaseSlot", {
                  Dragged: as.dragged,
                  DropTarget: as.target,
                  DropOver: as.over
                })
              };
            return Ps ? (0, os.jsx)("button", {
              ...bs,
              type: "button",
              onClick: ss => {
                PM(Ps.key, Ls ? null : ss.currentTarget)
              },
              children: (0, os.jsx)(Xs.b, {
                scope: Ps.scope,
                id: Ps.id,
                locked: !1
              })
            }, qs) : (0, os.jsx)("span", {
              ...bs
            }, qs)
          })), (0, os.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Os("achievements:showcaseLabel")
          })]
        });
      return (0, os.jsxs)("div", {
        ref: Ss,
        className: Ys()("AchievementCabinetView", {
          SheetOpen: ws && null !== qM
        }),
        children: [(0, os.jsx)(Cs, {
          snapshot: Ms,
          sets: ns,
          onPick: ss => {
            var Ms, qs, Ps;
            const as = Ns.find((Ms => Ms.set.scope === ss)).badges,
              Ys = null !== (Ms = (0, zs.q)(as)) && void 0 !== Ms ? Ms : null === (qs = as[0]) || void 0 === qs ? void 0 : qs.key;
            Ys && (ts(Ys), Zs(null)), rs(!1), null === (Ps = Us.current.get(ss)) || void 0 === Ps || Ps.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var ss;
            rs(!1), null === (ss = Qs.current) || void 0 === ss || ss.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, os.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, os.jsxs)("div", {
            ...hs.off(),
            ref: Es,
            className: "AchievementCabinetShelvesColumn",
            children: [Ls && aM, (0, os.jsxs)("div", {
              ref: Ws,
              className: Ys()("AchievementCabinetShelves", {
                MoreBelow: ls
              }),
              children: [!Ls && aM, Ns.map((ss => {
                let {
                  set: Ps,
                  badges: as,
                  mastered: Ys,
                  retiresAtMs: bs
                } = ss;
                const gs = (0, Rs.t)(Ms, Ps.scope),
                  Fs = null === bs || Ys ? null : (0, Hs.d)(bs, ps);
                return (0, os.jsxs)("section", {
                  ref: ss => {
                    ss ? Us.current.set(Ps.scope, ss) : Us.current.delete(Ps.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, os.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [Ys && (0, os.jsx)(vs.c, {
                      name: "crown"
                    }), (0, os.jsx)("span", {
                      children: (0, ds.u)(Os, Ps.scope)
                    }), gs > 0 && (0, os.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === gs ? Os("achievements:secretsEarnedOne") : Os("achievements:secretsEarnedMany", {
                        count: gs.toLocaleString(is.code)
                      })
                    }), Fs && (0, os.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, ds.l)(Os, is.code, Fs)
                    })]
                  }), (0, os.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: as.map((ss => {
                      const Ms = (0, Hs.h)(ss, ps);
                      return (0, os.jsx)(Bs, {
                        badge: ss,
                        rarities: qs.rarities,
                        picked: ss === qM,
                        onPick: Ms => {
                          PM(ss.key, Ms)
                        },
                        dragProps: hs.shelfBadge(ss),
                        endsIn: null === Ms || Ms === bs ? null : (0, Hs.d)(Ms, ps)
                      }, ss.key)
                    }))
                  })]
                }, Ps.scope)
              })), Ts.length > 0 && (0, os.jsx)(As, {
                groups: Ts,
                rarities: qs.rarities,
                picked: qM,
                onPick: PM,
                dragProps: hs.shelfBadge
              }), (0, os.jsx)("div", {
                ref: Qs,
                children: (0, os.jsx)(fs.e, {
                  snapshot: Ms
                })
              }), (0, os.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), qM && (0, os.jsx)(xs, {
            badge: qM,
            snapshot: Ms,
            context: qs,
            shownKey: (null === Gs || void 0 === Gs ? void 0 : Gs.badgeKey) === qM.key ? Gs.tierKey : null,
            onShowTier: ss => {
              Zs({
                badgeKey: qM.key,
                tierKey: ss
              })
            },
            onClose: () => {
              rs(!1)
            },
            nowMs: ps
          }, qM.key)]
        })]
      })
    }
  },
  44459: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Xs,
      g: () => zs,
      j: () => Fs
    });
    var Ps = qs(60),
      as = qs(1467),
      Ys = qs(1785),
      bs = qs(44448),
      gs = qs(39166),
      vs = qs(1552);

    function Fs(ss) {
      const [Ms, qs] = (0, Ps.useState)(null), [as, Ys] = (0, Ps.useState)(null);
      return {
        claiming: Ms === ss,
        failed: as === ss,
        send: Ms => {
          qs(ss), Ys(null), Ms().catch((Ms => {
            console.warn("Couldn't claim achievements", Ms), Ys(ss)
          })).finally((() => {
            qs((Ms => Ms === ss ? null : Ms))
          }))
        }
      }
    }

    function zs(ss) {
      let {
        badge: Ms,
        claims: qs,
        className: Ps,
        failedClassName: zs
      } = ss;
      const {
        t: Xs,
        selectedLanguage: ds
      } = (0, as.H)(), os = Fs(Ms.key), Bs = (0, bs.l)(Ms);
      return Bs ? Bs.here ? (0, vs.jsxs)(vs.Fragment, {
        children: [(0, vs.jsx)(Ys.j, {
          className: Ps,
          disabled: os.claiming,
          onClick: () => {
            os.send((() => qs.claim(Bs.keys)))
          },
          children: [Xs("achievements:claim"), ...(0, gs.D)(Xs, ds.code, Bs.xp, Bs.rewards)].join(" \xb7 ")
        }), os.failed && (0, vs.jsx)("span", {
          className: zs,
          children: Xs("achievements:claimFailed")
        })]
      }) : (0, vs.jsx)(Ys.j, {
        className: Ps,
        disabled: !0,
        children: Xs("achievements:claimIn", {
          game: (0, gs.u)(Xs, Ms.face.scope)
        })
      }) : null
    }

    function Xs(ss) {
      let {
        snapshot: Ms,
        claims: qs,
        className: Ps,
        failedClassName: bs
      } = ss;
      const {
        t: gs,
        selectedLanguage: zs
      } = (0, as.H)(), Xs = Fs("all"), ds = Ms.claimable.length;
      return 0 === ds ? null : (0, vs.jsxs)(vs.Fragment, {
        children: [(0, vs.jsx)(Ys.j, {
          className: Ps,
          disabled: Xs.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(ds)
          },
          onClick: () => {
            Xs.send(qs.claimAll)
          },
          children: gs("achievements:claimAll", {
            count: ds.toLocaleString(zs.code)
          })
        }), Xs.failed && (0, vs.jsx)("span", {
          className: bs,
          children: gs("achievements:claimFailed")
        })]
      })
    }
  },
  44498: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => os,
      g: () => Xs
    });
    qs(44502);
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1467),
      bs = qs(39136),
      gs = qs(44483),
      vs = qs(39166),
      Fs = qs(44511),
      zs = qs(1552);

    function Xs() {
      const {
        t: ss
      } = (0, Ys.H)();
      return (0, zs.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ss("achievements:unverifiedHint"),
        children: ss("achievements:unverified")
      })
    }

    function ds(ss) {
      let {
        snapshot: Ms
      } = ss;
      const {
        t: qs,
        selectedLanguage: Ps
      } = (0, Ys.H)(), bs = Ps.code, gs = (0, Fs.e)(Ms);
      return (0, zs.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, zs.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === gs.length ? qs("achievements:creatorGamesEmpty") : qs("achievements:creatorGamesNotice")
        }), gs.map((ss => (0, zs.jsxs)("section", {
          className: as()("AchievementCreatorGame", {
            Current: ss.current
          }),
          children: [(0, zs.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, zs.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ss.name
            }), (0, zs.jsx)(Xs, {}), (0, zs.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ss.total ? qs("achievements:creatorUnlockedCount", {
                count: ss.unlocked.toLocaleString(bs)
              }) : qs("achievements:unlockedCount", {
                unlocked: ss.unlocked.toLocaleString(bs),
                total: ss.total.toLocaleString(bs)
              })
            })]
          }), ss.achievements.map((ss => (0, zs.jsx)(Bs, {
            view: ss
          }, ss.key)))]
        }, ss.scope)))]
      })
    }

    function os(ss) {
      let {
        snapshot: Ms
      } = ss;
      const {
        t: qs
      } = (0, Ys.H)();
      return 0 === (0, Fs.e)(Ms).length ? null : (0, zs.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, zs.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: qs("achievements:creatorGames")
        }), (0, zs.jsx)(ds, {
          snapshot: Ms
        })]
      })
    }

    function Bs(ss) {
      let {
        view: Ms
      } = ss;
      const {
        t: qs,
        selectedLanguage: Ps
      } = (0, Ys.H)(), Fs = null === Ms.unlockedAt;
      return (0, zs.jsxs)("div", {
        className: as()("AchievementRow", {
          Locked: Fs
        }),
        children: [(0, zs.jsx)(bs.b, {
          className: "AchievementRowIcon",
          scope: Ms.scope,
          id: Ms.id,
          locked: Fs
        }), (0, zs.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, zs.jsx)("span", {
            className: "AchievementRowTitle",
            children: Ms.title
          }), (0, zs.jsx)("span", {
            className: "AchievementRowDescription",
            children: Ms.description
          }), (0, zs.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Ms.progress && (0, zs.jsx)(gs.b, {
              value: Ms.progress.value,
              target: Ms.progress.target
            }), null !== Ms.unlockedAt && (0, zs.jsx)("span", {
              children: qs("achievements:unlockedOn", {
                date: (0, vs.b)(Ps.code, Ms.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44517: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(39195),
      bs = qs(1467),
      gs = qs(1713),
      vs = qs(39166),
      Fs = qs(1552);

    function zs(ss) {
      let {
        level: Ms,
        totalXp: qs,
        wide: Ps = !1
      } = ss;
      const {
        t: zs,
        selectedLanguage: Xs
      } = (0, bs.H)();
      if (!Ys.e) return null;
      const ds = Xs.code,
        os = (0, vs.N)(zs, ds, Ms);
      let Bs;
      return Ps ? Bs = os : void 0 !== qs && (Bs = zs("achievements:xp", {
        xp: qs.toLocaleString(ds)
      })), (0, Fs.jsxs)("div", {
        className: as()("AchievementLevelChip", {
          Wide: Ps
        }),
        title: os,
        children: [(0, Fs.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Ys.i)(Ms.level)
          },
          children: [(0, Fs.jsx)(gs.c, {
            name: "trophy"
          }), zs("achievements:accountLevel", {
            level: Ms.level.toLocaleString(ds)
          })]
        }), (Ps || void 0 !== Bs) && (0, Fs.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [Ps && (0, Fs.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, Fs.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * Ms.xpIntoLevel / Ms.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Bs && (0, Fs.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Bs
          })]
        })]
      })
    }
  },
  44525: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs
    });
    const Ps = 64;
    var as = qs(1831),
      Ys = qs(1377),
      bs = qs(5458),
      gs = qs(39184);
    async function vs(ss) {
      const Ms = await Ys.userContextManager.getCurrentUserContext(),
        qs = [];
      try {
        for (let Ys = 0; Ys < ss.length; Ys += Ps) {
          const gs = {
              achKeys: ss.slice(Ys, Ys + Ps)
            },
            vs = await as.e.makeSocialApiRequest("/social/claim-achievements", Ms, gs, {
              retries: 0
            });
          if (qs.push(...vs.achClaimed), vs.achPass) {
            const {
              achPassSeasonId: ss,
              achPassXp: qs,
              achPassGainedXp: Ps
            } = vs.achPass;
            bs.b.noteClaimedXp(Ms, ss, qs, Ps)
          }
        }
      } finally {
        (0, gs.e)()
      }
      return qs
    }
  },
  44474: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Xs,
      i: () => zs
    });
    var Ps = qs(60),
      as = qs(1831),
      Ys = qs(1377),
      bs = qs(39184);
    let gs = 0;
    const vs = new Set;

    function Fs(ss) {
      gs = ss;
      for (const Ms of vs) Ms()
    }

    function zs() {
      const [ss, Ms] = (0, Ps.useState)(gs > 0);
      return (0, Ps.useEffect)((() => {
        const ss = () => {
          Ms(gs > 0)
        };
        return ss(), vs.add(ss), () => {
          vs.delete(ss)
        }
      }), []), ss
    }
    async function Xs(ss) {
      Fs(gs + 1);
      try {
        const Ms = {
            achKeys: [...ss]
          },
          qs = await as.e.makeSocialApiRequest("/social/set-achievement-showcase", await Ys.userContextManager.getCurrentUserContext(), Ms, {
            retries: 0
          });
        return (0, bs.e)(), qs.achShowcase
      } finally {
        Fs(gs - 1)
      }
    }
  },
  44511: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      e: () => Ys
    });
    var Ps = qs(39154);

    function as(ss, Ms) {
      let qs = 0;
      for (const Ys in ss.unlocks) {
        var as;
        (null === (as = (0, Ps.k)(Ys)) || void 0 === as ? void 0 : as.scope) === Ms && qs++
      }
      return qs
    }

    function Ys(ss) {
      const {
        creatorSet: Ms
      } = ss, qs = [];
      if (Ms) {
        const {
          scope: Ys,
          name: bs
        } = Ms.game, gs = Ms.achievements.map((Ms => {
          const qs = (0, Ps.h)(Ys, Ms.id),
            as = Object.hasOwn(ss.unlocks, qs) ? ss.unlocks[qs] : null,
            bs = Object.hasOwn(ss.counters, qs) ? ss.counters[qs] : 0;
          return {
            key: qs,
            scope: Ys,
            id: Ms.id,
            title: Ms.title,
            description: Ms.description,
            unlockedAt: as,
            progress: null === as && void 0 !== Ms.target ? {
              value: Math.min(bs, Ms.target),
              target: Ms.target
            } : null
          }
        }));
        qs.push({
          scope: Ys,
          name: bs,
          current: !0,
          unlocked: as(ss, Ys),
          total: gs.length,
          achievements: [...gs.filter((ss => null !== ss.unlockedAt)), ...gs.filter((ss => null === ss.unlockedAt))]
        })
      }
      for (const Ps of ss.creatorGames) Ps.scope !== (null === Ms || void 0 === Ms ? void 0 : Ms.game.scope) && qs.push({
        scope: Ps.scope,
        name: Ps.name,
        current: !1,
        unlocked: as(ss, Ps.scope),
        total: null,
        achievements: []
      });
      return qs
    }

    function bs(ss, Ms) {
      const qs = (0, Ps.k)(Ms);
      if (!qs || !(0, Ps.j)(qs.scope)) return null;
      const [as] = Ys(ss), bs = null !== as && void 0 !== as && as.current && as.scope === qs.scope ? as.achievements.find((ss => ss.key === Ms)) : void 0;
      return bs ? {
        ...bs,
        gameName: as.name
      } : null
    }
  },
  44519: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Fs,
      d: () => zs,
      f: () => Xs
    });
    var Ps = qs(60),
      as = qs(39149),
      Ys = qs(44408),
      bs = qs(44525),
      gs = qs(44474),
      vs = qs(44457);
    const Fs = {
        saveShowcase: gs.e,
        claim: bs.b
      },
      zs = {
        achAll: !0
      };

    function Xs(ss, Ms) {
      const [qs, bs] = (0, Ps.useState)(null), gs = (0, Ps.useRef)(ss);
      (0, Ps.useEffect)((() => {
        gs.current = ss
      }), [ss]);
      const Fs = (0, Ps.useMemo)((() => {
        var Ms;
        if (null === ss || void 0 === ss || !ss.achView || !ss.achAll) return null;
        const Ps = (null === qs || void 0 === qs ? void 0 : qs.over) === ss ? qs : null,
          bs = null === (Ms = ss.achOwnClaimable) || void 0 === Ms ? void 0 : Ms.filter((ss => !(null !== Ps && void 0 !== Ps && Ps.claimed.includes(ss))));
        let gs;
        if (bs && ss.achOwnAll) gs = function(ss, Ms, qs) {
          var Ps;
          const as = {
            ...Ms.achClaims
          };
          for (const Ys of Object.keys(Ms.achUnlocks)) Object.hasOwn(as, Ys) || qs.includes(Ys) || (as[Ys] = 0);
          return (0, Ys.d)({
            hasRecord: (null !== (Ps = ss.achView.achXp) && void 0 !== Ps ? Ps : 0) > 0 || Object.keys(Ms.achUnlocks).length > 0,
            releasedScopes: ss.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: Ms.achUnlocks,
            claims: as,
            counters: Ms.achCounters,
            showcase: ss.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(ss, ss.achOwnAll, bs);
        else {
          const Ms = (0, vs.e)(ss.achView, ss.achAll, ss.achReleasedScopes);
          gs = bs ? function(ss, Ms) {
            const qs = {
              ...ss.claims
            };
            for (const as of Ms) delete qs[as];
            const Ps = Ms.filter((ss => as.g.isClaimableIn(ss, [])));
            return {
              ...ss,
              hasRecord: ss.xp > 0 || Object.keys(ss.unlocks).length > 0,
              claims: qs,
              unclaimed: Ms,
              claimable: Ps
            }
          }(Ms, bs) : Ms
        }
        return null !== Ps && void 0 !== Ps && Ps.showcase ? {
          ...gs,
          showcase: Ps.showcase
        } : gs
      }), [ss, qs]);
      if (!Ms) return {
        snapshot: Fs,
        saveShowcase: null,
        claims: null
      };
      const zs = ss => {
          const Ms = gs.current;
          Ms && bs((qs => ss((null === qs || void 0 === qs ? void 0 : qs.over) === Ms ? qs : {
            over: Ms,
            showcase: null,
            claimed: []
          })))
        },
        Xs = async ss => {
          if (ss.length > 0) {
            const qs = await Ms.claim(ss);
            zs((ss => ({
              ...ss,
              claimed: [...ss.claimed, ...qs]
            })))
          }
        };
      return {
        snapshot: Fs,
        saveShowcase: async ss => {
          const qs = await Ms.saveShowcase(ss);
          zs((ss => ({
            ...ss,
            showcase: qs
          })))
        },
        claims: {
          claim: Xs,
          claimAll: () => {
            var ss;
            return Xs(null !== (ss = null === Fs || void 0 === Fs ? void 0 : Fs.claimable) && void 0 !== ss ? ss : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);