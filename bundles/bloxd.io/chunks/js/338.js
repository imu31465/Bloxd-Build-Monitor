export const id = 338;
export const ids = [338];
export const modules = {
  44682: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Oj
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(39407),
      Xs = xs(1418),
      rs = xs(1676),
      Es = xs(5980),
      qs = xs(44686),
      Ns = xs(39366),
      Ks = xs(39398),
      ws = xs(1518);

    function Ls(ss) {
      let {
        badge: ds,
        rarities: xs,
        picked: fs,
        onPick: Bs,
        dragProps: Ys,
        endsIn: rs = null,
        caption: Es = null
      } = ss;
      const {
        t: Ls,
        selectedLanguage: Vs
      } = (0, Xs.I)(), {
        face: Fs
      } = ds, is = ds.tiers.length > 1, Os = xs.get(Fs.key), ps = (0, qs.l)(ds), us = null !== ps, gs = [(0, Ks.C)(Ls, Fs), ...Os ? [(0, Ks.s)(Ls, Vs.code, Os)] : [], ...us ? [Ls("achievements:toClaimTag")] : [], ...rs ? [(0, Ks.n)(Ls, Vs.code, rs)] : [], ...null !== Es ? [Es] : []].join(" \xb7 ");
      return (0, ws.jsxs)("button", {
        ...Ys,
        type: "button",
        className: Gs()("AchievementCabinetBadge", {
          Picked: fs,
          ToClaim: us
        }),
        "aria-pressed": fs,
        title: gs,
        onClick: ss => {
          Bs(ss.currentTarget)
        },
        children: [(0, ws.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, ws.jsx)(Ns.d, {
            scope: Fs.scope,
            id: Fs.id,
            locked: null === Fs.unlockedAt,
            hidden: Fs.hidden,
            lockBadge: !1
          }), ps && (0, ws.jsx)("span", {
            className: Gs()("AchievementCabinetBadgeClaim", {
              Here: ps.here
            })
          }), rs && (0, ws.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, Ks.y)(Ls, Vs.code, rs)
          }), is && (0, ws.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: ds.tiers.map((ss => (0, ws.jsx)("span", {
              className: Gs()("AchievementCabinetBadgeTier", {
                Earned: null !== ss.unlockedAt,
                ToClaim: ss.toClaim
              })
            }, ss.key)))
          })]
        }), null !== Es && (0, ws.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: Es
        })]
      })
    }
    var Vs = xs(1774),
      Fs = xs(1646),
      is = xs(44697),
      Os = xs(44706),
      ps = xs(721),
      us = xs(139);
    const gs = 5;
    var es = xs(4286),
      Rs = xs(4137);

    function Ss(ss) {
      let {
        friends: ds,
        achievementKey: xs,
        companion: fs
      } = ss;
      const {
        t: Bs,
        selectedLanguage: Gs
      } = (0, Xs.I)(), Ys = function(ss, ds, xs) {
        const fs = (0, us.b)(ss.achHeld, ds);
        if (!fs) return null;
        const Bs = fs.achNamed.map((ds => ss.achFriends[ds]));
        null !== fs.achWith && (Bs.push(ss.achFriends[fs.achWith]), Bs.sort(((ss, ds) => ss.achName.localeCompare(ds.achName))));
        const Gs = ss => null !== xs && ss.achName.toLowerCase() === xs.toLowerCase(),
          Ys = Bs.some(Gs),
          Xs = Ys ? fs.achCount - 1 : fs.achCount;
        return 0 === Xs ? null : {
          count: Xs,
          named: Bs.filter((ss => !Gs(ss))).slice(0, gs),
          others: Ys
        }
      }(ds, xs, fs);
      if (!Ys) return null;
      const Es = Ys.count - Ys.named.length;
      return (0, ws.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, ws.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, ws.jsx)(rs.e, {
            name: "user-group"
          }), bs(Bs, Ys.count.toLocaleString(Gs.code), 1 === Ys.count, Ys.others)]
        }), Ys.named.length > 0 && (0, ws.jsxs)("span", {
          className: "AchievementFriendsLineNames",
          children: [Ys.named.map((ss => (0, ws.jsx)(Ws, {
            friend: ss
          }, ss.achName))), Es > 0 && (0, ws.jsx)("span", {
            children: Bs("achievements:friendsMore", {
              count: Es.toLocaleString(Gs.code)
            })
          })]
        })]
      })
    }

    function bs(ss, ds, xs, fs) {
      return fs ? xs ? ss("achievements:otherFriendsHaveOne") : ss("achievements:otherFriendsHaveMany", {
        count: ds
      }) : xs ? ss("achievements:friendsHaveOne") : ss("achievements:friendsHaveMany", {
        count: ds
      })
    }

    function Ws(ss) {
      let {
        friend: ds
      } = ss;
      const xs = (0, fs.useRef)(null);
      return (0, fs.useEffect)((() => () => {
        Rs.c.release(xs)
      }), []), (0, ws.jsx)("button", {
        ref: xs,
        type: "button",
        className: "AchievementFriendName",
        [Rs.d]: !0,
        onClick: () => {
          const ss = (0, es.d)(ds.achName);
          Rs.c.toggle(xs, {
            playerSocialPreview: null !== ss && void 0 !== ss ? ss : cs(ds),
            isFriend: !0,
            showLocation: void 0 !== ss,
            anchor: xs.current
          })
        },
        children: ds.achName
      })
    }

    function cs(ss) {
      return {
        isError: !1,
        name: ss.achName,
        urlId: ss.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: ps.d,
        location: {
          status: "offline"
        }
      }
    }
    var Hs = xs(44710),
      vs = xs(44716),
      Us = xs(44725),
      Ts = xs(44727),
      ys = xs(44735);

    function Zs(ss) {
      let {
        badge: ds,
        snapshot: xs,
        context: Bs,
        shownKey: Ys,
        onShowTier: Ls,
        onClose: Fs,
        nowMs: ps
      } = ss;
      const {
        t: us,
        selectedLanguage: gs
      } = (0, Xs.I)(), es = (0, qs.A)(ds, Ys), Rs = (0, qs.v)(ds, es), bs = null === es.unlockedAt, Ws = (0, Ks.g)(us, es), cs = Bs.rarities.get(es.key), vs = bs || es.toClaim ? (0, Ks.N)(us, gs.code, es.xp) : null, Us = (0, Hs.m)(us, gs.code, es, ps), Zs = (0, fs.useRef)(null), as = (0, fs.useRef)(null), {
        after: ls
      } = (0, Es.f)(Zs, "y", es.key);
      return (0, fs.useEffect)((() => {
        var ss;
        null !== Ys && (null === (ss = as.current) || void 0 === ss || ss.focus())
      }), [Ys]), (0, ws.jsxs)("div", {
        ref: Zs,
        className: Gs()("AchievementCabinetDetail", (0, Os.g)(es.difficulty), {
          MoreBelow: ls
        }),
        children: [(0, ws.jsx)(Vs.Q, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: us("notifications:close"),
          onClick: Fs,
          children: (0, ws.jsx)(rs.e, {
            name: "xmark"
          })
        }), (0, ws.jsxs)("div", {
          ref: as,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, ws.jsx)(Ns.d, {
            className: "AchievementCabinetDetailIcon",
            scope: es.scope,
            id: es.id,
            locked: bs,
            hidden: es.hidden
          }), (0, ws.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, ws.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, Ks.C)(us, es)
            }), (0, ws.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, ws.jsx)("span", {
                children: (0, Ks.t)(us, es.scope)
              }), es.tier && (0, ws.jsx)("span", {
                children: (0, Ks.v)(us, es.tier)
              }), (0, ws.jsx)(Os.e, {
                difficulty: es.difficulty
              }), null !== vs && (0, ws.jsx)("span", {
                children: vs
              }), es.toClaim && (0, ws.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: us("achievements:toClaimTag")
              }), null !== Us && (0, ws.jsx)("span", {
                children: Us
              })]
            })]
          })]
        }), Ws && (0, ws.jsx)("p", {
          className: "AchievementCabinetDetailDescription",
          children: Ws
        }), (0, ws.jsx)(ys.d, {
          view: es,
          className: "AchievementCabinetDetailNote"
        }), (0, ws.jsx)(Cs, {
          view: es
        }), cs && (0, ws.jsx)(Ts.c, {
          rarity: cs
        }), null !== es.companion && (0, ws.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, ws.jsx)(rs.e, {
            name: "user-group"
          }), us("achievements:earnedWith", {
            name: es.companion
          })]
        }), Bs.friends && (0, ws.jsx)(Ss, {
          friends: Bs.friends,
          achievementKey: es.key,
          companion: es.companion
        }), (Bs.claims || Bs.saveShowcase) && (0, ws.jsxs)("div", {
          className: Gs()("AchievementCabinetDetailActions", {
            Hidden: bs
          }),
          children: [Bs.claims && (0, ws.jsx)(is.e, {
            badge: ds,
            claims: Bs.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== ds.face.unlockedAt && Bs.saveShowcase && (0, ws.jsx)(zs, {
            badge: ds,
            snapshot: xs,
            save: Bs.saveShowcase
          })]
        }), Rs.length > 0 && (0, ws.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: Rs.map((ss => (0, ws.jsx)("li", {
            children: (0, ws.jsx)(As, {
              view: ss,
              next: ss === ds.next,
              onPick: () => {
                Ls(ss.key)
              }
            })
          }, ss.key)))
        })]
      })
    }

    function Cs(ss) {
      let {
        view: ds
      } = ss;
      const {
        t: xs,
        selectedLanguage: fs
      } = (0, Xs.I)();
      return null !== ds.unlockedAt ? (0, ws.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: ds.undated ? xs("achievements:earned") : xs("achievements:unlockedOn", {
          date: (0, Ks.b)(fs.code, ds.unlockedAt)
        })
      }) : ds.hidden ? (0, ws.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: xs("achievements:secretProgress")
      }) : ds.progress && (0, ws.jsx)(Us.d, {
        value: ds.progress.value,
        target: ds.progress.target
      })
    }

    function As(ss) {
      let {
        view: ds,
        next: xs,
        onPick: fs
      } = ss;
      const {
        t: Bs,
        selectedLanguage: Ys
      } = (0, Xs.I)(), rs = null === ds.unlockedAt, Es = rs ? (0, Ks.N)(Bs, Ys.code, ds.xp) : ds.undated ? Bs("achievements:earned") : (0, Ks.b)(Ys.code, ds.unlockedAt);
      return (0, ws.jsxs)("button", {
        type: "button",
        className: Gs()("AchievementCabinetTier", (0, Os.g)(ds.difficulty), {
          Locked: rs,
          Next: xs
        }),
        onClick: fs,
        children: [(0, ws.jsx)(Ns.d, {
          scope: ds.scope,
          id: ds.id,
          locked: rs,
          hidden: ds.hidden,
          lockBadge: !1
        }), (0, ws.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, ws.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, ws.jsx)("span", {
              children: (0, Ks.C)(Bs, ds)
            }), (0, ws.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, ws.jsx)(Os.e, {
                difficulty: ds.difficulty
              }), null !== Es && (0, ws.jsxs)("span", {
                children: [Es, ds.toClaim && (0, ws.jsxs)(ws.Fragment, {
                  children: [" \xb7 ", (0, ws.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Bs("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, ws.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, Ks.g)(Bs, ds)
          }), xs && (0, ws.jsxs)(ws.Fragment, {
            children: [(0, ws.jsx)(ys.d, {
              view: ds
            }), (0, ws.jsx)(Cs, {
              view: ds
            })]
          })]
        })]
      })
    }

    function zs(ss) {
      let {
        badge: ds,
        snapshot: xs,
        save: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Xs.I)(), [Es, Ns] = (0, fs.useState)(!1), Ks = (0, vs.e)(), [Ls, is] = (0, fs.useState)(null), Os = ss => (0, qs.c)(ds, ss), ps = xs.showcase.some(Os), us = !ps && xs.showcase.length >= Ys.g;
      return (0, ws.jsxs)(ws.Fragment, {
        children: [(0, ws.jsx)(Fs.e, {
          tooltipInner: Gs("achievements:showcaseFull"),
          hideTooltip: !us,
          children: (0, ws.jsxs)(Vs.Z, {
            className: "AchievementCabinetDetailAction",
            active: ps,
            disabled: us || Es || Ks,
            onClick: () => {
              const ss = ds.face.key;
              Ns(!0), is(null), Bs(ps ? xs.showcase.filter((ss => !Os(ss))) : [...xs.showcase, ss]).catch((ds => {
                console.warn("Couldn't save the achievement showcase", ds), is(ss)
              })).finally((() => {
                Ns(!1)
              }))
            },
            children: [(0, ws.jsx)(rs.e, {
              name: "star"
            }), Gs(ps ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), Ls === ds.face.key && (0, ws.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Gs("achievements:showcaseFailed")
        })]
      })
    }

    function as(ss) {
      let {
        groups: ds,
        rarities: xs,
        picked: fs,
        onPick: Bs,
        dragProps: Gs
      } = ss;
      const {
        t: Ys,
        selectedLanguage: rs
      } = (0, Xs.I)();
      return (0, ws.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, ws.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, ws.jsx)("span", {
            children: Ys("achievements:limitedTime")
          })
        }), ds.map((ss => {
          var ds;
          let {
            set: Xs,
            badges: Es
          } = ss;
          return (0, ws.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Xs && (0, ws.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, Ks.t)(Ys, Xs.scope)
            }), (0, ws.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: Es.map((ss => {
                const ds = (0, Hs.q)(ss.face.definition);
                return (0, ws.jsx)(Ls, {
                  badge: ss,
                  rarities: xs,
                  picked: ss === fs,
                  onPick: ds => {
                    Bs(ss.key, ds)
                  },
                  dragProps: Gs(ss),
                  caption: null === ds ? null : (0, Ks.c)(rs.code, ds)
                }, ss.key)
              }))
            })]
          }, null !== (ds = null === Xs || void 0 === Xs ? void 0 : Xs.scope) && void 0 !== ds ? ds : "")
        }))]
      })
    }
    var ls = xs(44743),
      os = xs(44691),
      ms = xs(44754);

    function Is(ss) {
      let {
        snapshot: ds,
        sets: xs,
        onPick: Bs,
        onCreatorGames: Ys
      } = ss;
      const {
        t: rs
      } = (0, Xs.I)(), qs = (0, ms.h)(ds), Ns = (0, fs.useRef)(null), Ls = `${xs.map((ss=>ss.scope)).join()}/${qs.length>0}`, {
        before: Vs,
        after: Fs
      } = (0, Es.f)(Ns, "x", Ls), is = (ss, ds) => {
        const xs = Ns.current,
          fs = ss * xs.clientWidth * .75,
          Bs = (0, Es.d)(xs, "x", xs.scrollLeft + fs),
          Gs = ss < 0 ? xs.firstElementChild : xs.lastElementChild;
        (ss < 0 ? !Bs.before : !Bs.after) && Gs instanceof HTMLElement && document.activeElement === ds && ds.matches(":focus-visible") && Gs.focus({
          preventScroll: !0
        }), xs.scrollBy({
          left: fs,
          behavior: "smooth"
        })
      };
      return (0, ws.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Vs && (0, ws.jsx)(Qs, {
          direction: -1,
          onClick: is
        }), (0, ws.jsxs)("div", {
          ref: Ns,
          className: Gs()("AchievementSetPicker", {
            FadeBefore: Vs,
            FadeAfter: Fs
          }),
          children: [xs.map((ss => {
            const xs = (0, os.y)(ds, ss);
            return (0, ws.jsx)(ks, {
              name: (0, Ks.t)(rs, ss.scope),
              count: rs("achievements:unlockedCount", {
                unlocked: xs.unlocked,
                total: xs.total
              }),
              toClaim: xs.toClaim,
              mastered: xs.mastered,
              onClick: () => {
                Bs(ss.scope)
              }
            }, ss.scope)
          })), qs.length > 0 && (0, ws.jsx)(ks, {
            name: rs("achievements:creatorGames"),
            count: rs("achievements:creatorUnlockedCount", {
              count: qs.reduce(((ss, ds) => ss + ds.unlocked), 0)
            }),
            mastered: !1,
            onClick: Ys
          })]
        }), Fs && (0, ws.jsx)(Qs, {
          direction: 1,
          onClick: is
        })]
      })
    }

    function Qs(ss) {
      let {
        direction: ds,
        onClick: xs
      } = ss;
      const {
        t: fs
      } = (0, Xs.I)();
      return (0, ws.jsx)("button", {
        type: "button",
        className: Gs()("AchievementSetPickerArrow", ds < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": fs(ds < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: ss => {
          xs(ds, ss.currentTarget)
        },
        children: (0, ws.jsx)(rs.e, {
          name: ds < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function ks(ss) {
      let {
        name: ds,
        count: xs,
        toClaim: fs = 0,
        mastered: Bs,
        onClick: Ys
      } = ss;
      const {
        t: rs,
        selectedLanguage: Es
      } = (0, Xs.I)(), qs = rs("achievements:toClaim", {
        count: fs.toLocaleString(Es.code)
      });
      return (0, ws.jsxs)("div", {
        ...(0, Vs.ib)({
          focusOnClick: !1
        }),
        className: Gs()("AchievementSetPickerChip", {
          Mastered: Bs
        }),
        onClick: Ys,
        children: [(0, ws.jsx)("span", {
          className: "AchievementSetPickerName",
          children: ds
        }), (0, ws.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: xs
        }), fs > 0 && (0, ws.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: qs,
          "aria-label": qs,
          children: fs.toLocaleString(Es.code)
        })]
      })
    }

    function Ps(ss, ds, xs) {
      const fs = [...ss];
      return xs < fs.length ? [fs[ds], fs[xs]] = [fs[xs], fs[ds]] : fs.push(...fs.splice(ds, 1)), fs
    }

    function ns(ss, ds, xs) {
      let fs;
      if ("shelf" === ds.from) {
        if (null === ds.badge.face.unlockedAt || "off" === xs) return null;
        fs = function(ss, ds, xs) {
          const fs = ss.findIndex((ss => (0, qs.c)(ds, ss))),
            Bs = [...ss];
          return -1 !== fs ? (Bs[fs] = ds.face.key, Ps(Bs, fs, xs)) : (xs < Bs.length ? Bs[xs] = ds.face.key : Bs.push(ds.face.key), Bs)
        }(ss, ds.badge, xs)
      } else {
        if (ds.index < 0 || ds.index >= ss.length) return null;
        const {
          index: Bs
        } = ds;
        fs = "off" === xs ? ss.filter(((ss, ds) => ds !== Bs)) : Ps(ss, Bs, xs)
      }
      return fs.length === ss.length && fs.every(((ds, xs) => ds === ss[xs])) || fs.length > Ys.g ? null : fs
    }
    const Ms = 400,
      ts = 8,
      hs = 24,
      Ds = 48,
      sj = .84,
      jj = 50,
      dj = "data-achievement-drop",
      xj = {
        phase: "idle"
      },
      fj = {
        type: "none"
      };

    function Jj(ss, ds) {
      return {
        state: ss,
        effect: ds
      }
    }

    function Bj(ss) {
      return Jj(xj, "dragging" === ss.phase ? {
        type: "cancel"
      } : "pending" === ss.phase ? {
        type: "release"
      } : fj)
    }

    function Gj(ss, ds, xs) {
      return Math.hypot(ds - ss.startX, xs - ss.startY) > ts
    }

    function Yj(ss) {
      return String(ss)
    }
    var Xj = xs(10929);
    const rj = 600,
      Ej = 150;

    function qj(ss, ds) {
      var xs, fs, Bs;
      return "off" === (Bs = null === (xs = document.elementFromPoint(ss, ds)) || void 0 === xs || null === (fs = xs.closest(`[${dj}]`)) || void 0 === fs ? void 0 : fs.getAttribute(dj)) || "row" === Bs ? Bs : null !== Bs && void 0 !== Bs && /^\d+$/.test(Bs) ? Number(Bs) : null
    }

    function Nj(ss) {
      const ds = new AbortController;
      window.addEventListener("click", (xs => {
        xs.target instanceof Node && ss.contains(xs.target) && (xs.preventDefault(), xs.stopPropagation()), ds.abort()
      }), {
        capture: !0,
        signal: ds.signal
      }), setTimeout((() => {
        ds.abort()
      }), rj)
    }

    function Kj(ss, ds, xs, fs, Bs, Gs, Ys) {
      let Xs, rs = xj,
        Es = 0,
        qs = 0,
        Ns = null,
        Ks = {
          x: ss.clientX,
          y: ss.clientY
        },
        ws = !1,
        Ls = !1;
      const Vs = new AbortController,
        Fs = ss.target instanceof Node && ss.target !== ds ? ss.target : null;
      null === Fs || void 0 === Fs || Fs.addEventListener("touchmove", Bs, {
        passive: !1,
        signal: Vs.signal
      });
      const is = () => {
          if (null === Ns) return null;
          const ss = (ds = Ks.x, xs = Ks.y, fs = Ns.height, {
            x: ds,
            y: xs - hs - fs / 2
          });
          var ds, xs, fs;
          Ns.moveTo(ss.x, ss.y);
          const Bs = qj(ss.x, ss.y);
          return Ls = "number" === typeof Bs || "row" === Bs, "row" === Bs ? null : Bs
        },
        Os = (ss, ds) => {
          Ks = {
            x: ss,
            y: ds
          }, Gs().over(xs, is())
        },
        ps = ss => {
          const ds = ss - qs;
          if (qs = ss, Es = requestAnimationFrame(ps), null === fs || !ws || Ls) return;
          const xs = fs.getBoundingClientRect(),
            Bs = fs.scrollTop;
          fs.scrollTop += function(ss, ds, xs, fs) {
            const Bs = Math.min(Ds, (xs - ds) / 3);
            if (Bs <= 0) return 0;
            const Gs = ss < ds + Bs ? -(ds + Bs - ss) : ss > xs - Bs ? ss - (xs - Bs) : 0;
            if (0 === Gs) return 0;
            const Ys = Math.ceil(sj * Math.min(fs, jj) * Math.min(1, Math.abs(Gs) / Bs));
            return Math.sign(Gs) * Ys
          }(Ks.y, xs.top, xs.bottom, ds), fs.scrollTop !== Bs && Os(Ks.x, Ks.y)
        },
        us = ss => {
          var xs;
          clearTimeout(Xs), cancelAnimationFrame(Es), Vs.abort(), null === (xs = Ns) || void 0 === xs || xs.remove(), Ns = null, ss && Nj(ds), Ys()
        },
        gs = ss => {
          switch (ss.type) {
            case "none":
              return;
            case "wait":
              return void(Xs = setTimeout((() => {
                es({
                  type: "hold"
                })
              }), Ms));
            case "release":
              return void us(!1);
            case "pickUp":
              return Xj.f.play("badgePickedUp"), Ns = function(ss) {
                var ds, xs;
                const fs = null !== (ds = ss.querySelector(".AchievementIcon")) && void 0 !== ds ? ds : ss,
                  Bs = document.createElement("div");
                Bs.className = "AchievementShowcaseTouchDragBadge", Bs.style.fontSize = getComputedStyle(ss).fontSize, Bs.append(fs.cloneNode(!0)), (null !== (xs = ss.closest(".AchievementCabinetView")) && void 0 !== xs ? xs : document.body).append(Bs);
                const Gs = Bs.getBoundingClientRect();
                return {
                  height: Gs.height,
                  moveTo: (ss, ds) => {
                    Bs.style.transform = `translate(${ss-Gs.left-Gs.width/2}px, ${ds-Gs.top-Gs.height/2}px)`
                  },
                  remove: () => {
                    Bs.remove()
                  }
                }
              }(ds), Gs().pickUp(xs), Os(ss.x, ss.y), void(Es = requestAnimationFrame((ss => {
                qs = ss, ps(ss)
              })));
            case "drag":
              return ws = ss.moved, void Os(ss.x, ss.y);
            case "drop": {
              Ks = {
                x: ss.x,
                y: ss.y
              };
              const ds = is();
              return us(!0), void Gs().drop(xs, ds)
            }
            case "cancel":
              return us(!0), void Gs().cancel();
            case "tap":
              return us(!1), Gs().cancel(), ds.click(), void Nj(ds)
          }
        },
        es = ss => {
          const ds = function(ss, ds) {
            switch (ds.type) {
              case "press": {
                if ("idle" !== ss.phase) return Jj(ss, fj);
                const {
                  pointerId: xs,
                  x: fs,
                  y: Bs
                } = ds;
                return Jj({
                  phase: "pending",
                  pointerId: xs,
                  startX: fs,
                  startY: Bs,
                  x: fs,
                  y: Bs
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === ss.phase || ds.pointerId === ss.pointerId ? Jj(ss, fj) : Bj(ss);
              case "move": {
                if ("idle" === ss.phase || ds.pointerId !== ss.pointerId) return Jj(ss, fj);
                const {
                  x: xs,
                  y: fs
                } = ds;
                if ("pending" === ss.phase) return Gj(ss, xs, fs) ? Bj(ss) : Jj({
                  ...ss,
                  x: xs,
                  y: fs
                }, fj);
                const Bs = ss.moved || Gj(ss, xs, fs);
                return Jj({
                  ...ss,
                  moved: Bs
                }, {
                  type: "drag",
                  x: xs,
                  y: fs,
                  moved: Bs
                })
              }
              case "hold":
                return "pending" !== ss.phase ? Jj(ss, fj) : Jj({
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
                return "idle" === ss.phase || ds.pointerId !== ss.pointerId ? Jj(ss, fj) : "pending" === ss.phase ? Jj(xj, {
                  type: "release"
                }) : Jj(xj, ss.moved || Gj(ss, ds.x, ds.y) ? {
                  type: "drop",
                  x: ds.x,
                  y: ds.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === ss.phase || void 0 !== ds.pointerId && ds.pointerId !== ss.pointerId ? Jj(ss, fj) : Bj(ss)
            }
          }(rs, ss);
          rs = ds.state, gs(ds.effect)
        },
        {
          signal: Rs
        } = Vs;
      return window.addEventListener("pointerdown", (ss => {
        es({
          type: "pointerDown",
          pointerId: ss.pointerId
        })
      }), {
        capture: !0,
        signal: Rs
      }), window.addEventListener("pointermove", (ss => {
        es({
          type: "move",
          pointerId: ss.pointerId,
          x: ss.clientX,
          y: ss.clientY
        })
      }), {
        signal: Rs
      }), window.addEventListener("pointerup", (ss => {
        es({
          type: "up",
          pointerId: ss.pointerId,
          x: ss.clientX,
          y: ss.clientY
        })
      }), {
        signal: Rs
      }), window.addEventListener("pointercancel", (ss => {
        es({
          type: "cancel",
          pointerId: ss.pointerId
        })
      }), {
        signal: Rs
      }), window.addEventListener("contextmenu", (ss => {
        ss.preventDefault()
      }), {
        capture: !0,
        signal: Rs
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && es({
          type: "cancel"
        })
      }), {
        signal: Rs
      }), window.addEventListener("blur", (() => {
        es({
          type: "cancel"
        })
      }), {
        signal: Rs
      }), es({
        type: "press",
        pointerId: ss.pointerId,
        x: ss.clientX,
        y: ss.clientY
      }), {
        dispatch: es,
        dragging: () => "dragging" === rs.phase
      }
    }

    function wj(ss, ds, xs) {
      const [Bs, Gs] = (0, fs.useState)(null), [Ys, Xs] = (0, fs.useState)(null), [rs, Es] = (0, fs.useState)((() => window.matchMedia("(pointer: fine)").matches)), qs = (0, fs.useRef)(void 0), Ns = () => {
        clearTimeout(qs.current), Gs(null), Xs(null)
      }, Ks = function(ss, ds) {
        const xs = (0, fs.useRef)(ds);
        xs.current = ds;
        const Bs = (0, fs.useRef)(null),
          Gs = (0, fs.useCallback)((() => {
            var ss;
            null === (ss = Bs.current) || void 0 === ss || ss.dispatch({
              type: "cancel"
            })
          }), []);
        (0, fs.useEffect)((() => Gs), [Gs]);
        const Ys = (0, fs.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, fs.useEffect)((() => {
          const ds = ss.current;
          if (null === ds) return;
          const xs = new AbortController,
            {
              signal: fs
            } = xs;
          return ds.addEventListener("scroll", (() => {
            Ys.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: fs
          }), ds.addEventListener("pointercancel", (() => {
            Ys.current.swiped = !0
          }), {
            signal: fs
          }), window.addEventListener("pointerup", (() => {
            Ys.current.swiped = !1
          }), {
            signal: fs
          }), () => {
            xs.abort()
          }
        }), [ss]);
        const Xs = (0, fs.useCallback)((ss => {
            var ds;
            null !== (ds = Bs.current) && void 0 !== ds && ds.dragging() && ss.cancelable && ss.preventDefault()
          }), []),
          rs = (0, fs.useCallback)((ss => {
            null === ss || void 0 === ss || ss.addEventListener("touchmove", Xs, {
              passive: !1
            })
          }), [Xs]);
        return {
          press: (ds, fs, Gs) => {
            if (!ds.isPrimary || null !== Bs.current) return;
            if (Ys.current.swiped && performance.now() - Ys.current.lastScrollAt < Ej) return;
            const rs = Kj(ds, fs, Gs, ss.current, Xs, (() => xs.current), (() => {
              Bs.current === rs && (Bs.current = null)
            }));
            Bs.current = rs
          },
          cancel: Gs,
          scrollBlocker: rs
        }
      }(xs, {
        pickUp: Gs,
        over: (ds, xs) => {
          Xs(null !== xs && null !== ns(ss, ds, xs) ? xs : null)
        },
        drop: (xs, fs) => {
          const Bs = null === fs ? null : ns(ss, xs, fs);
          Ns(), null !== Bs && (null === ds || void 0 === ds || ds(Bs))
        },
        cancel: Ns
      }), ws = ss.join("\n"), {
        cancel: Ls
      } = Ks;
      (0, fs.useEffect)((() => {
        Ls(), clearTimeout(qs.current), Gs(null), Xs(null)
      }), [ws, Ls]);
      const Vs = ds => null === Bs ? null : ns(ss, Bs, ds),
        Fs = ss => ({
          [dj]: Yj(ss),
          onDragOver: ds => {
            ds.stopPropagation(), null !== Vs(ss) ? (ds.preventDefault(), ds.dataTransfer.dropEffect = "move", Xs(ss)) : Xs(null)
          },
          onDragLeave: ds => {
            (function(ss) {
              const {
                relatedTarget: ds,
                currentTarget: xs,
                clientX: fs,
                clientY: Bs
              } = ss;
              if (ds instanceof Node) return !xs.contains(ds);
              const Gs = xs.getBoundingClientRect();
              return fs < Gs.left || fs >= Gs.right || Bs < Gs.top || Bs >= Gs.bottom
            })(ds) && Xs((ds => ds === ss ? null : ds))
          },
          onDrop: xs => {
            xs.preventDefault(), xs.stopPropagation();
            const fs = Vs(ss);
            Ns(), null !== fs && (null === ds || void 0 === ds || ds(fs))
          }
        }),
        is = ss => ({
          ref: Ks.scrollBlocker,
          draggable: rs,
          onPointerDown: ds => {
            Es("mouse" === ds.pointerType), "mouse" !== ds.pointerType && Ks.press(ds.nativeEvent, ds.currentTarget, ss)
          },
          onDragStart: ds => {
            ! function(ss) {
              ss.dataTransfer.effectAllowed = "move", ss.dataTransfer.setData("text/plain", "")
            }(ds), clearTimeout(qs.current), qs.current = setTimeout((() => {
              Gs(ss)
            }))
          },
          onDragEnd: Ns
        });
      return {
        shelfBadge: ss => null !== ds && null !== ss.face.unlockedAt ? is({
          from: "shelf",
          badge: ss
        }) : void 0,
        slot: (ss, xs) => ({
          props: null === ds ? {} : {
            ...xs ? is({
              from: "showcase",
              index: ss
            }) : {},
            ...Fs(ss)
          },
          dragged: "showcase" === (null === Bs || void 0 === Bs ? void 0 : Bs.from) && Bs.index === ss,
          target: null !== Vs(ss),
          over: Ys === ss
        }),
        row: () => null === ds ? {} : {
          [dj]: Yj("row"),
          onDragOver: ss => {
            ss.stopPropagation(), Xs(null)
          },
          onDrop: ss => {
            ss.stopPropagation()
          }
        },
        off: () => null === ds ? {} : Fs("off")
      }
    }
    const Lj = "(max-width: 600px)",
      Vj = .6,
      Fj = 120;

    function ij(ss, ds) {
      return ds.offsetHeight + (parseFloat(getComputedStyle(ss).rowGap) || 0)
    }

    function Oj(ss) {
      let {
        snapshot: ds,
        context: xs,
        openOnKey: Bs = null
      } = ss;
      const {
        t: Vs,
        selectedLanguage: Fs
      } = (0, Xs.I)(), [is, Os] = (0, fs.useState)(null), [ps, us] = (0, fs.useState)(null), gs = (0, fs.useRef)(new Map), es = (0, fs.useRef)(null), Rs = (0, fs.useRef)(null), Ss = (0, fs.useRef)(null), bs = (0, fs.useRef)(null), Ws = (0, fs.useRef)(null), cs = (0, Hs.w)(ds.shown.sets), Us = (0, fs.useMemo)((() => (0, qs.p)(ds, cs)), [ds, cs]), Ts = Us.map((ss => ss.scope)).join(), ys = void 0 === ds.otherPlayer || null !== xs.saveShowcase, Cs = function(ss, ds) {
        const [xs, Bs] = (0, fs.useState)(null), Gs = ds && !1 !== xs, {
          cabinet: Ys,
          column: Xs,
          showcase: rs,
          shelves: Es
        } = ss;
        (0, fs.useLayoutEffect)((() => {
          const ss = Ys.current,
            ds = Xs.current,
            xs = rs.current;
          if (null === ss || null === ds || null === xs) return;
          const fs = () => {
            const fs = window.matchMedia(Lj).matches ? ss.clientHeight * Vj : 0;
            Bs(ds.clientHeight - fs - ij(ds, xs) >= Fj)
          };
          fs();
          const Gs = new ResizeObserver(fs);
          return Gs.observe(ds), Gs.observe(xs), () => {
            Gs.disconnect()
          }
        }), [Ys, Xs, rs, Gs]);
        const qs = (0, fs.useRef)(null);
        return (0, fs.useLayoutEffect)((() => {
          if (null === xs) return;
          const ss = qs.current;
          if (qs.current = Gs, !1 !== ss || !Gs) return;
          const ds = Xs.current,
            fs = rs.current,
            Bs = Es.current,
            Ys = null === Bs || void 0 === Bs ? void 0 : Bs.querySelector(".AchievementCabinetBadge.Picked");
          if (ds && fs && Bs && Ys) {
            const ss = Ys.getBoundingClientRect(),
              xs = Bs.getBoundingClientRect().top - ss.top;
            xs > 0 && xs < ij(ds, fs) + ss.height && (Bs.scrollTop -= xs)
          }
        }), [Xs, rs, Es, Gs, xs]), Gs
      }({
        cabinet: Ws,
        column: Ss,
        showcase: bs,
        shelves: Rs
      }, ys && ds.showcase.length > 0), As = (0, fs.useMemo)((() => (0, Hs.k)(ds, cs)), [ds, cs]), {
        after: zs
      } = (0, Es.f)(Rs, "y", `${Ts}|${Cs}|${As.length>0}`), {
        saveShowcase: ms
      } = xs, Qs = (0, vs.e)(), ks = wj(ds.showcase, ms && !Qs ? ss => {
        ms(ss).catch((ss => {
          console.warn("Couldn't save the achievement showcase", ss)
        }))
      } : null, Rs), Ps = (0, fs.useMemo)((() => Us.map((ss => ({
        set: ss,
        badges: (0, qs.z)(ds, ss, cs),
        mastered: (0, os.y)(ds, ss, cs).mastered,
        retiresAtMs: (0, Hs.t)(ss)
      })))), [ds, Us, cs]), ns = (0, fs.useMemo)((() => [...Ps, ...As].flatMap((ss => ss.badges))), [Ps, As]), [Ms] = (0, fs.useState)((() => null !== Bs && (0, qs.j)(ns, Bs) ? Bs : null)), [ts, hs] = (0, fs.useState)(null !== Ms), [Ds, sj] = (0, fs.useState)((() => ({
        withRecord: ds.hasRecord,
        key: null !== Ms && void 0 !== Ms ? Ms : (0, qs.s)(ds, Ps[0].badges)
      })));
      !Ds.withRecord && ds.hasRecord && sj({
        withRecord: !0,
        key: null !== Ms && void 0 !== Ms ? Ms : (0, qs.s)(ds, Ps[0].badges)
      }), (0, fs.useEffect)((() => {
        if (null === Ms) return;
        const ss = requestAnimationFrame((() => {
          var ss;
          const ds = null === (ss = Rs.current) || void 0 === ss ? void 0 : ss.querySelector(".AchievementCabinetBadge.Picked");
          null === ds || void 0 === ds || ds.scrollIntoView({
            block: window.matchMedia(Lj).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(ss)
        }
      }), []);
      const jj = null !== is && void 0 !== is ? is : Ds.key,
        dj = null === jj ? null : (0, qs.j)(ns, jj),
        xj = (ss, ds) => {
          Os(ss), us(null), hs(!0), null !== ds && window.matchMedia(Lj).matches && requestAnimationFrame((() => {
            ds.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        fj = ys && (0, ws.jsxs)("div", {
          ...ks.row(),
          ref: bs,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Ys.g
          }, ((ss, xs) => {
            const fs = xs < ds.showcase.length ? (0, os.k)(ds, ds.showcase[xs]) : null,
              Bs = ks.slot(xs, null !== fs),
              Ys = {
                ...Bs.props,
                className: Gs()("AchievementCabinetShowcaseSlot", {
                  Dragged: Bs.dragged,
                  DropTarget: Bs.target,
                  DropOver: Bs.over
                })
              };
            return fs ? (0, ws.jsx)("button", {
              ...Ys,
              type: "button",
              onClick: ss => {
                xj(fs.key, Cs ? null : ss.currentTarget)
              },
              children: (0, ws.jsx)(Ns.d, {
                scope: fs.scope,
                id: fs.id,
                locked: !1
              })
            }, xs) : (0, ws.jsx)("span", {
              ...Ys
            }, xs)
          })), (0, ws.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Vs("achievements:showcaseLabel")
          })]
        });
      return (0, ws.jsxs)("div", {
        ref: Ws,
        className: Gs()("AchievementCabinetView", {
          SheetOpen: ts && null !== dj
        }),
        children: [(0, ws.jsx)(Is, {
          snapshot: ds,
          sets: Us,
          onPick: ss => {
            var ds, xs, fs;
            const Bs = Ps.find((ds => ds.set.scope === ss)).badges,
              Gs = null !== (ds = (0, qs.q)(Bs)) && void 0 !== ds ? ds : null === (xs = Bs[0]) || void 0 === xs ? void 0 : xs.key;
            Gs && (Os(Gs), us(null)), hs(!1), null === (fs = gs.current.get(ss)) || void 0 === fs || fs.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var ss;
            hs(!1), null === (ss = es.current) || void 0 === ss || ss.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, ws.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, ws.jsxs)("div", {
            ...ks.off(),
            ref: Ss,
            className: "AchievementCabinetShelvesColumn",
            children: [Cs && fj, (0, ws.jsxs)("div", {
              ref: Rs,
              className: Gs()("AchievementCabinetShelves", {
                MoreBelow: zs
              }),
              children: [!Cs && fj, Ps.map((ss => {
                let {
                  set: fs,
                  badges: Bs,
                  mastered: Gs,
                  retiresAtMs: Ys
                } = ss;
                const Xs = (0, os.t)(ds, fs.scope),
                  Es = null === Ys || Gs ? null : (0, Hs.e)(Ys, cs);
                return (0, ws.jsxs)("section", {
                  ref: ss => {
                    ss ? gs.current.set(fs.scope, ss) : gs.current.delete(fs.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, ws.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [Gs && (0, ws.jsx)(rs.e, {
                      name: "crown"
                    }), (0, ws.jsx)("span", {
                      children: (0, Ks.t)(Vs, fs.scope)
                    }), Xs > 0 && (0, ws.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === Xs ? Vs("achievements:secretsEarnedOne") : Vs("achievements:secretsEarnedMany", {
                        count: Xs.toLocaleString(Fs.code)
                      })
                    }), Es && (0, ws.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, Ks.n)(Vs, Fs.code, Es)
                    })]
                  }), (0, ws.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: Bs.map((ss => {
                      const ds = (0, Hs.h)(ss, cs);
                      return (0, ws.jsx)(Ls, {
                        badge: ss,
                        rarities: xs.rarities,
                        picked: ss === dj,
                        onPick: ds => {
                          xj(ss.key, ds)
                        },
                        dragProps: ks.shelfBadge(ss),
                        endsIn: null === ds || ds === Ys ? null : (0, Hs.e)(ds, cs)
                      }, ss.key)
                    }))
                  })]
                }, fs.scope)
              })), As.length > 0 && (0, ws.jsx)(as, {
                groups: As,
                rarities: xs.rarities,
                picked: dj,
                onPick: xj,
                dragProps: ks.shelfBadge
              }), (0, ws.jsx)("div", {
                ref: es,
                children: (0, ws.jsx)(ls.b, {
                  snapshot: ds
                })
              }), (0, ws.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), dj && (0, ws.jsx)(Zs, {
            badge: dj,
            snapshot: ds,
            context: xs,
            shownKey: (null === ps || void 0 === ps ? void 0 : ps.badgeKey) === dj.key ? ps.tierKey : null,
            onShowTier: ss => {
              us({
                badgeKey: dj.key,
                tierKey: ss
              })
            },
            onClose: () => {
              hs(!1)
            },
            nowMs: cs
          }, dj.key)]
        })]
      })
    }
  },
  44697: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ns,
      e: () => qs,
      f: () => Es
    });
    var fs = xs(66),
      Bs = xs(1418),
      Gs = xs(1774),
      Ys = xs(44686),
      Xs = xs(39398),
      rs = xs(1518);

    function Es(ss) {
      const [ds, xs] = (0, fs.useState)(null), [Bs, Gs] = (0, fs.useState)(null);
      return {
        claiming: ds === ss,
        failed: Bs === ss,
        send: ds => {
          xs(ss), Gs(null), ds().catch((ds => {
            console.warn("Couldn't claim achievements", ds), Gs(ss)
          })).finally((() => {
            xs((ds => ds === ss ? null : ds))
          }))
        }
      }
    }

    function qs(ss) {
      let {
        badge: ds,
        claims: xs,
        className: fs,
        failedClassName: qs
      } = ss;
      const {
        t: Ns,
        selectedLanguage: Ks
      } = (0, Bs.I)(), ws = Es(ds.key), Ls = (0, Ys.l)(ds);
      return Ls ? Ls.here ? (0, rs.jsxs)(rs.Fragment, {
        children: [(0, rs.jsx)(Gs.l, {
          className: fs,
          disabled: ws.claiming,
          onClick: () => {
            ws.send((() => xs.claim(Ls.keys)))
          },
          children: [Ns("achievements:claim"), ...(0, Xs.J)(Ns, Ks.code, Ls.xp, Ls.rewards)].join(" \xb7 ")
        }), ws.failed && (0, rs.jsx)("span", {
          className: qs,
          children: Ns("achievements:claimFailed")
        })]
      }) : (0, rs.jsx)(Gs.l, {
        className: fs,
        disabled: !0,
        children: Ns("achievements:claimIn", {
          game: (0, Xs.t)(Ns, ds.face.scope)
        })
      }) : null
    }

    function Ns(ss) {
      let {
        snapshot: ds,
        claims: xs,
        className: fs,
        failedClassName: Ys
      } = ss;
      const {
        t: Xs,
        selectedLanguage: qs
      } = (0, Bs.I)(), Ns = Es("all"), Ks = ds.claimable.length;
      return 0 === Ks ? null : (0, rs.jsxs)(rs.Fragment, {
        children: [(0, rs.jsx)(Gs.l, {
          className: fs,
          disabled: Ns.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(Ks)
          },
          onClick: () => {
            Ns.send(xs.claimAll)
          },
          children: Xs("achievements:claimAll", {
            count: Ks.toLocaleString(qs.code)
          })
        }), Ns.failed && (0, rs.jsx)("span", {
          className: Ys,
          children: Xs("achievements:claimFailed")
        })]
      })
    }
  },
  44743: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => ws,
      d: () => Ns
    });
    xs(44745);
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1418),
      Ys = xs(39366),
      Xs = xs(44725),
      rs = xs(39398),
      Es = xs(44754),
      qs = xs(1518);

    function Ns() {
      const {
        t: ss
      } = (0, Gs.I)();
      return (0, qs.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ss("achievements:unverifiedHint"),
        children: ss("achievements:unverified")
      })
    }

    function Ks(ss) {
      let {
        snapshot: ds
      } = ss;
      const {
        t: xs,
        selectedLanguage: fs
      } = (0, Gs.I)(), Ys = fs.code, Xs = (0, Es.h)(ds);
      return (0, qs.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, qs.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Xs.length ? xs("achievements:creatorGamesEmpty") : xs("achievements:creatorGamesNotice")
        }), Xs.map((ss => (0, qs.jsxs)("section", {
          className: Bs()("AchievementCreatorGame", {
            Current: ss.current
          }),
          children: [(0, qs.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, qs.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ss.name
            }), (0, qs.jsx)(Ns, {}), (0, qs.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ss.total ? xs("achievements:creatorUnlockedCount", {
                count: ss.unlocked.toLocaleString(Ys)
              }) : xs("achievements:unlockedCount", {
                unlocked: ss.unlocked.toLocaleString(Ys),
                total: ss.total.toLocaleString(Ys)
              })
            })]
          }), ss.achievements.map((ss => (0, qs.jsx)(Ls, {
            view: ss
          }, ss.key)))]
        }, ss.scope)))]
      })
    }

    function ws(ss) {
      let {
        snapshot: ds
      } = ss;
      const {
        t: xs
      } = (0, Gs.I)();
      return 0 === (0, Es.h)(ds).length ? null : (0, qs.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, qs.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: xs("achievements:creatorGames")
        }), (0, qs.jsx)(Ks, {
          snapshot: ds
        })]
      })
    }

    function Ls(ss) {
      let {
        view: ds
      } = ss;
      const {
        t: xs,
        selectedLanguage: fs
      } = (0, Gs.I)(), Es = null === ds.unlockedAt;
      return (0, qs.jsxs)("div", {
        className: Bs()("AchievementRow", {
          Locked: Es
        }),
        children: [(0, qs.jsx)(Ys.d, {
          className: "AchievementRowIcon",
          scope: ds.scope,
          id: ds.id,
          locked: Es
        }), (0, qs.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, qs.jsx)("span", {
            className: "AchievementRowTitle",
            children: ds.title
          }), (0, qs.jsx)("span", {
            className: "AchievementRowDescription",
            children: ds.description
          }), (0, qs.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ds.progress && (0, qs.jsx)(Xs.d, {
              value: ds.progress.value,
              target: ds.progress.target
            }), null !== ds.unlockedAt && (0, qs.jsx)("span", {
              children: xs("achievements:unlockedOn", {
                date: (0, rs.b)(fs.code, ds.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44763: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => qs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(39431),
      Ys = xs(1418),
      Xs = xs(1676),
      rs = xs(39398),
      Es = xs(1518);

    function qs(ss) {
      let {
        level: ds,
        totalXp: xs,
        wide: fs = !1
      } = ss;
      const {
        t: qs,
        selectedLanguage: Ns
      } = (0, Ys.I)();
      if (!Gs.c) return null;
      const Ks = Ns.code,
        ws = (0, rs.Q)(qs, Ks, ds);
      let Ls;
      return fs ? Ls = ws : void 0 !== xs && (Ls = qs("achievements:xp", {
        xp: xs.toLocaleString(Ks)
      })), (0, Es.jsxs)("div", {
        className: Bs()("AchievementLevelChip", {
          Wide: fs
        }),
        title: ws,
        children: [(0, Es.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Gs.g)(ds.level)
          },
          children: [(0, Es.jsx)(Xs.e, {
            name: "trophy"
          }), qs("achievements:accountLevel", {
            level: ds.level.toLocaleString(Ks)
          })]
        }), (fs || void 0 !== Ls) && (0, Es.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [fs && (0, Es.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, Es.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * ds.xpIntoLevel / ds.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Ls && (0, Es.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Ls
          })]
        })]
      })
    }
  },
  44773: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs
    });
    const fs = 64;
    var Bs = xs(1831),
      Gs = xs(1339),
      Ys = xs(5489),
      Xs = xs(39424);
    async function rs(ss) {
      const ds = await Gs.userContextManager.getCurrentUserContext(),
        xs = [];
      try {
        for (let Gs = 0; Gs < ss.length; Gs += fs) {
          const Xs = {
              achKeys: ss.slice(Gs, Gs + fs)
            },
            rs = await Bs.b.makeSocialApiRequest("/social/claim-achievements", ds, Xs, {
              retries: 0
            });
          if (xs.push(...rs.achClaimed), rs.achPass) {
            const {
              achPassSeasonId: ss,
              achPassXp: xs,
              achPassGainedXp: fs
            } = rs.achPass;
            Ys.e.noteClaimedXp(ds, ss, xs, fs)
          }
        }
      } finally {
        (0, Xs.g)()
      }
      return xs
    }
  },
  44716: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ns,
      e: () => qs
    });
    var fs = xs(66),
      Bs = xs(1831),
      Gs = xs(1339),
      Ys = xs(39424);
    let Xs = 0;
    const rs = new Set;

    function Es(ss) {
      Xs = ss;
      for (const ds of rs) ds()
    }

    function qs() {
      const [ss, ds] = (0, fs.useState)(Xs > 0);
      return (0, fs.useEffect)((() => {
        const ss = () => {
          ds(Xs > 0)
        };
        return ss(), rs.add(ss), () => {
          rs.delete(ss)
        }
      }), []), ss
    }
    async function Ns(ss) {
      Es(Xs + 1);
      try {
        const ds = {
            achKeys: [...ss]
          },
          xs = await Bs.b.makeSocialApiRequest("/social/set-achievement-showcase", await Gs.userContextManager.getCurrentUserContext(), ds, {
            retries: 0
          });
        return (0, Ys.g)(), xs.achShowcase
      } finally {
        Es(Xs - 1)
      }
    }
  },
  44754: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Gs
    });
    var fs = xs(39395);

    function Bs(ss, ds) {
      let xs = 0;
      for (const Gs in ss.unlocks) {
        var Bs;
        (null === (Bs = (0, fs.k)(Gs)) || void 0 === Bs ? void 0 : Bs.scope) === ds && xs++
      }
      return xs
    }

    function Gs(ss) {
      const {
        creatorSet: ds
      } = ss, xs = [];
      if (ds) {
        const {
          scope: Gs,
          name: Ys
        } = ds.game, Xs = ds.achievements.map((ds => {
          const xs = (0, fs.c)(Gs, ds.id),
            Bs = Object.hasOwn(ss.unlocks, xs) ? ss.unlocks[xs] : null,
            Ys = Object.hasOwn(ss.counters, xs) ? ss.counters[xs] : 0;
          return {
            key: xs,
            scope: Gs,
            id: ds.id,
            title: ds.title,
            description: ds.description,
            unlockedAt: Bs,
            progress: null === Bs && void 0 !== ds.target ? {
              value: Math.min(Ys, ds.target),
              target: ds.target
            } : null
          }
        }));
        xs.push({
          scope: Gs,
          name: Ys,
          current: !0,
          unlocked: Bs(ss, Gs),
          total: Xs.length,
          achievements: [...Xs.filter((ss => null !== ss.unlockedAt)), ...Xs.filter((ss => null === ss.unlockedAt))]
        })
      }
      for (const fs of ss.creatorGames) fs.scope !== (null === ds || void 0 === ds ? void 0 : ds.game.scope) && xs.push({
        scope: fs.scope,
        name: fs.name,
        current: !1,
        unlocked: Bs(ss, fs.scope),
        total: null,
        achievements: []
      });
      return xs
    }

    function Ys(ss, ds) {
      const xs = (0, fs.k)(ds);
      if (!xs || !(0, fs.g)(xs.scope)) return null;
      const [Bs] = Gs(ss), Ys = null !== Bs && void 0 !== Bs && Bs.current && Bs.scope === xs.scope ? Bs.achievements.find((ss => ss.key === ds)) : void 0;
      return Ys ? {
        ...Ys,
        gameName: Bs.name
      } : null
    }
  },
  44765: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es,
      f: () => qs,
      g: () => Ns
    });
    var fs = xs(66),
      Bs = xs(39389),
      Gs = xs(44657),
      Ys = xs(44773),
      Xs = xs(44716),
      rs = xs(44691);
    const Es = {
        saveShowcase: Xs.b,
        claim: Ys.b
      },
      qs = {
        achAll: !0
      };

    function Ns(ss, ds) {
      const [xs, Ys] = (0, fs.useState)(null), Xs = (0, fs.useRef)(ss);
      (0, fs.useEffect)((() => {
        Xs.current = ss
      }), [ss]);
      const Es = (0, fs.useMemo)((() => {
        var ds;
        if (null === ss || void 0 === ss || !ss.achView || !ss.achAll) return null;
        const fs = (null === xs || void 0 === xs ? void 0 : xs.over) === ss ? xs : null,
          Ys = null === (ds = ss.achOwnClaimable) || void 0 === ds ? void 0 : ds.filter((ss => !(null !== fs && void 0 !== fs && fs.claimed.includes(ss))));
        let Xs;
        if (Ys && ss.achOwnAll) Xs = function(ss, ds, xs) {
          var fs;
          const Bs = {
            ...ds.achClaims
          };
          for (const Gs of Object.keys(ds.achUnlocks)) Object.hasOwn(Bs, Gs) || xs.includes(Gs) || (Bs[Gs] = 0);
          return (0, Gs.b)({
            hasRecord: (null !== (fs = ss.achView.achXp) && void 0 !== fs ? fs : 0) > 0 || Object.keys(ds.achUnlocks).length > 0,
            releasedScopes: ss.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: ds.achUnlocks,
            claims: Bs,
            counters: ds.achCounters,
            showcase: ss.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(ss, ss.achOwnAll, Ys);
        else {
          const ds = (0, rs.e)(ss.achView, ss.achAll, ss.achReleasedScopes);
          Xs = Ys ? function(ss, ds) {
            const xs = {
              ...ss.claims
            };
            for (const Bs of ds) delete xs[Bs];
            const fs = ds.filter((ss => Bs.f.isClaimableIn(ss, [])));
            return {
              ...ss,
              hasRecord: ss.xp > 0 || Object.keys(ss.unlocks).length > 0,
              claims: xs,
              unclaimed: ds,
              claimable: fs
            }
          }(ds, Ys) : ds
        }
        return null !== fs && void 0 !== fs && fs.showcase ? {
          ...Xs,
          showcase: fs.showcase
        } : Xs
      }), [ss, xs]);
      if (!ds) return {
        snapshot: Es,
        saveShowcase: null,
        claims: null
      };
      const qs = ss => {
          const ds = Xs.current;
          ds && Ys((xs => ss((null === xs || void 0 === xs ? void 0 : xs.over) === ds ? xs : {
            over: ds,
            showcase: null,
            claimed: []
          })))
        },
        Ns = async ss => {
          if (ss.length > 0) {
            const xs = await ds.claim(ss);
            qs((ss => ({
              ...ss,
              claimed: [...ss.claimed, ...xs]
            })))
          }
        };
      return {
        snapshot: Es,
        saveShowcase: async ss => {
          const xs = await ds.saveShowcase(ss);
          qs((ss => ({
            ...ss,
            showcase: xs
          })))
        },
        claims: {
          claim: Ns,
          claimAll: () => {
            var ss;
            return Ns(null !== (ss = null === Es || void 0 === Es ? void 0 : Es.claimable) && void 0 !== ss ? ss : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);