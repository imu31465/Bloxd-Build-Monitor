export const id = 335;
export const ids = [335];
export const modules = {
  43326: (pp, op, gp) => {
    gp.d(op, {
      b: () => Np
    });
    var Zp = gp(64),
      Tp = gp(79),
      zp = gp(1396),
      Op = gp.n(zp),
      Dp = gp(4406),
      ap = gp(41080),
      Bp = gp(1521),
      Ip = gp(37855),
      lp = gp(6706),
      bp = gp(43332),
      jp = gp(43339),
      qp = gp(1954),
      Cp = gp(1847),
      ip = gp(1875),
      Up = gp(43348),
      rp = gp(43356),
      dp = gp(43363),
      Vp = gp(41056),
      vp = gp(43374),
      Sp = gp(43381),
      Rp = gp(43388),
      Fp = gp(43396),
      Ap = gp(41077),
      yp = gp(1607),
      sp = gp(1620);

    function Jp(pp) {
      let {
        badge: op,
        snapshot: gp,
        context: Tp,
        shownKey: zp,
        onShowTier: Dp,
        onClose: ap,
        nowMs: Ip
      } = pp;
      const {
        t: bp,
        selectedLanguage: Cp
      } = (0, Bp.D)(), Sp = (0, jp.w)(op, zp), Rp = (0, jp.r)(op, Sp), Jp = null === Sp.unlockedAt, Xp = (0, Ap.l)(bp, Sp), mp = Jp ? Sp : op.next, Wp = null === mp || null === mp.countsIn || mp.hidden ? null : (0, Ap.j)(bp, mp.countsIn, mp.scope, mp.countsInMaxPerMinute), cp = Tp.rarities.get(Sp.key), Gp = Jp || Sp.toClaim ? (0, Ap.L)(bp, Cp.code, Sp.xp) : null, wp = (0, vp.h)(bp, Cp.code, Sp, Ip), Pp = (0, Zp.useRef)(null), Hp = (0, Zp.useRef)(null), {
        after: Yp
      } = (0, lp.e)(Pp, "y", Sp.key), xp = (0, Zp.useRef)(!0);
      return (0, Zp.useEffect)((() => {
        var pp;
        null === zp || xp.current || (null === (pp = Hp.current) || void 0 === pp || pp.focus());
        xp.current = !1
      }), [zp]), (0, sp.jsxs)(yp.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: Pp,
        className: Op()("AchievementCabinetDetail", (0, rp.h)(Sp.difficulty), {
          MoreBelow: Yp
        }),
        children: [(0, sp.jsx)(qp.T, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: bp("notifications:close"),
          onClick: ap,
          children: (0, sp.jsx)(ip.e, {
            name: "xmark"
          })
        }), (0, sp.jsxs)("div", {
          ref: Hp,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, sp.jsx)(Vp.b, {
            className: "AchievementCabinetDetailIcon",
            scope: Sp.scope,
            id: Sp.id,
            locked: Jp,
            hidden: Sp.hidden
          }), (0, sp.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, sp.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, Ap.C)(bp, Sp)
            }), (0, sp.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, sp.jsx)("span", {
                children: (0, Ap.v)(bp, Sp.scope)
              }), Sp.tier && (0, sp.jsx)("span", {
                children: (0, Ap.z)(bp, Sp.tier)
              }), (0, sp.jsx)(rp.e, {
                difficulty: Sp.difficulty
              }), null !== Gp && (0, sp.jsx)("span", {
                children: Gp
              }), Sp.toClaim && (0, sp.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: bp("achievements:toClaimTag")
              }), null !== wp && (0, sp.jsx)("span", {
                children: wp
              })]
            })]
          })]
        }), (Xp || null !== Wp) && (0, sp.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Xp, null !== Wp && (0, sp.jsx)(Mp, {
            text: Wp
          })]
        }), (0, sp.jsx)(Lp, {
          view: Sp
        }), cp && (0, sp.jsx)(Fp.c, {
          rarity: cp
        }), null !== Sp.companion && (0, sp.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, sp.jsx)(ip.e, {
            name: "user-group"
          }), bp("achievements:earnedWith", {
            name: Sp.companion
          })]
        }), Tp.friends && (0, sp.jsx)(dp.d, {
          friends: Tp.friends,
          achievementKey: Sp.key,
          companion: Sp.companion
        }), (Tp.claims || Tp.saveShowcase) && (0, sp.jsxs)("div", {
          className: Op()("AchievementCabinetDetailActions", {
            Hidden: Jp
          }),
          children: [Tp.claims && (0, sp.jsx)(Up.d, {
            badge: op,
            claims: Tp.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== op.face.unlockedAt && Tp.saveShowcase && (0, sp.jsx)(np, {
            badge: op,
            snapshot: gp,
            save: Tp.saveShowcase
          })]
        }), Rp.length > 0 && (0, sp.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: Rp.map((pp => (0, sp.jsx)("li", {
            children: (0, sp.jsx)(kp, {
              view: pp,
              next: pp === op.next,
              onPick: () => {
                Dp(pp.key)
              }
            })
          }, pp.key)))
        })]
      })
    }

    function Lp(pp) {
      let {
        view: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, Bp.D)();
      return null !== op.unlockedAt ? (0, sp.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: op.undated ? gp("achievements:earned") : gp("achievements:unlockedOn", {
          date: (0, Ap.d)(Zp.code, op.unlockedAt)
        })
      }) : op.hidden ? (0, sp.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: gp("achievements:secretProgress")
      }) : op.progress && (0, sp.jsx)(Rp.c, {
        value: op.progress.value,
        target: op.progress.target
      })
    }

    function kp(pp) {
      let {
        view: op,
        next: gp,
        onPick: Zp
      } = pp;
      const {
        t: Tp,
        selectedLanguage: zp
      } = (0, Bp.D)(), Dp = null === op.unlockedAt, ap = Dp ? (0, Ap.L)(Tp, zp.code, op.xp) : op.undated ? Tp("achievements:earned") : (0, Ap.d)(zp.code, op.unlockedAt);
      return (0, sp.jsxs)("button", {
        type: "button",
        className: Op()("AchievementCabinetTier", (0, rp.h)(op.difficulty), {
          Locked: Dp,
          Next: gp
        }),
        onClick: Zp,
        children: [(0, sp.jsx)(Vp.b, {
          scope: op.scope,
          id: op.id,
          locked: Dp,
          hidden: op.hidden,
          lockBadge: !1
        }), (0, sp.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, sp.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, sp.jsx)("span", {
              children: (0, Ap.C)(Tp, op)
            }), (0, sp.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, sp.jsx)(rp.e, {
                difficulty: op.difficulty
              }), null !== ap && (0, sp.jsxs)("span", {
                children: [ap, op.toClaim && (0, sp.jsxs)(sp.Fragment, {
                  children: [" \xb7 ", (0, sp.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Tp("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, sp.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, Ap.l)(Tp, op)
          }), gp && (0, sp.jsx)(Lp, {
            view: op
          })]
        })]
      })
    }

    function Mp(pp) {
      let {
        text: op
      } = pp;
      return (0, sp.jsx)(Cp.d, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, sp.jsx)("div", {
          className: "CircleInfoTooltip",
          children: op
        }),
        children: (0, sp.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": op,
          children: (0, sp.jsx)(ip.e, {
            name: "circle-question"
          })
        })
      })
    }

    function np(pp) {
      let {
        badge: op,
        snapshot: gp,
        save: Tp
      } = pp;
      const {
        t: zp
      } = (0, Bp.D)(), [Op, Dp] = (0, Zp.useState)(!1), Ip = (0, Sp.f)(), [lp, bp] = (0, Zp.useState)(null), Up = pp => (0, jp.b)(op, pp), rp = gp.showcase.some(Up), dp = !rp && gp.showcase.length >= ap.h;
      return (0, sp.jsxs)(sp.Fragment, {
        children: [(0, sp.jsx)(Cp.d, {
          tooltipInner: zp("achievements:showcaseFull"),
          hideTooltip: !dp,
          children: (0, sp.jsxs)(qp.Y, {
            className: "AchievementCabinetDetailAction",
            active: rp,
            disabled: dp || Op || Ip,
            onClick: () => {
              const pp = op.face.key;
              Dp(!0), bp(null), Tp(rp ? gp.showcase.filter((pp => !Up(pp))) : [...gp.showcase, pp]).catch((op => {
                console.warn("Couldn't save the achievement showcase", op), bp(pp)
              })).finally((() => {
                Dp(!1)
              }))
            },
            children: [(0, sp.jsx)(ip.e, {
              name: "star"
            }), zp(rp ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), lp === op.face.key && (0, sp.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: zp("achievements:showcaseFailed")
        })]
      })
    }
    var Xp = gp(441);
    const mp = (0, Zp.memo)((function(pp) {
      let {
        badge: op,
        rarities: gp,
        picked: Zp,
        onPick: Tp,
        dragProps: zp,
        endsIn: Dp = null,
        caption: ap = null
      } = pp;
      const {
        t: Ip,
        selectedLanguage: lp
      } = (0, Bp.D)(), {
        face: bp
      } = op, qp = op.tiers.length > 1, Cp = gp.get(bp.key), ip = (0, jp.i)(op), Up = null !== ip, rp = [(0, Ap.C)(Ip, bp), ...Cp ? [(0, Ap.t)(Ip, lp.code, Cp)] : [], ...Up ? [Ip("achievements:toClaimTag")] : [], ...Dp ? [(0, Ap.p)(Ip, lp.code, Dp)] : [], ...null !== ap ? [ap] : []].join(" \xb7 ");
      return (0, sp.jsxs)("button", {
        ...zp,
        type: "button",
        className: Op()("AchievementCabinetBadge", {
          Picked: Zp,
          ToClaim: Up
        }),
        "aria-pressed": Zp,
        title: rp,
        onClick: pp => {
          Tp(op.key, pp.currentTarget)
        },
        children: [(0, sp.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, sp.jsx)(Vp.b, {
            scope: bp.scope,
            id: bp.id,
            locked: null === bp.unlockedAt,
            hidden: bp.hidden,
            lockBadge: !1
          }), ip && (0, sp.jsx)("span", {
            className: Op()("AchievementCabinetBadgeClaim", {
              Here: ip.here
            })
          }), Dp && (0, sp.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, Ap.A)(Ip, lp.code, Dp)
          }), qp && (0, sp.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: op.tiers.map((pp => (0, sp.jsx)("span", {
              className: Op()("AchievementCabinetBadgeTier", {
                Earned: null !== pp.unlockedAt,
                ToClaim: pp.toClaim
              })
            }, pp.key)))
          })]
        }), null !== ap && (0, sp.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: ap
        })]
      })
    }), Wp);

    function Wp(pp, op) {
      let {
        endsIn: gp = null,
        ...Zp
      } = pp, {
        endsIn: Tp = null,
        ...zp
      } = op;
      return (0, Xp.wd)(Zp, zp) && (0, Xp.wd)(gp, Tp)
    }
    var cp = gp(43343);

    function Gp(pp) {
      let {
        snapshot: op,
        set: gp,
        badges: Zp,
        summary: Tp,
        retiresAtMs: zp,
        nowMs: Dp,
        rarities: ap,
        picked: Ip,
        onPick: lp,
        dragProps: bp,
        sectionRef: jp
      } = pp;
      const {
        t: qp,
        selectedLanguage: Cp
      } = (0, Bp.D)(), Up = Cp.code, rp = (0, cp.u)(op, gp.scope), dp = null === zp || Tp.mastered ? null : (0, vp.b)(zp, Dp), Vp = qp("achievements:toClaim", {
        count: Tp.toClaim.toLocaleString(Up)
      });
      return (0, sp.jsxs)("section", {
        ref: jp,
        className: "AchievementCabinetShelf",
        children: [(0, sp.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [Tp.mastered && (0, sp.jsx)(ip.e, {
            name: "crown"
          }), (0, sp.jsx)("span", {
            children: (0, Ap.v)(qp, gp.scope)
          }), rp > 0 && (0, sp.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === rp ? qp("achievements:secretsEarnedOne") : qp("achievements:secretsEarnedMany", {
              count: rp.toLocaleString(Up)
            })
          }), dp && (0, sp.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, Ap.p)(qp, Up, dp)
          }), (0, sp.jsx)("span", {
            className: Op()("AchievementCabinetShelfCount", {
              Mastered: Tp.mastered
            }),
            children: qp("achievements:unlockedCount", {
              unlocked: Tp.unlocked,
              total: Tp.total
            })
          }), Tp.toClaim > 0 && (0, sp.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: Vp,
            "aria-label": Vp,
            children: Tp.toClaim.toLocaleString(Up)
          })]
        }), (0, sp.jsx)(yp.b, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: Zp.map((pp => {
            const op = (0, vp.c)(pp, Dp);
            return (0, sp.jsx)(mp, {
              badge: pp,
              rarities: ap,
              picked: pp === Ip,
              onPick: lp,
              dragProps: bp(pp),
              endsIn: null === op || op === zp ? null : (0, vp.b)(op, Dp)
            }, pp.key)
          }))
        })]
      })
    }

    function wp(pp) {
      let {
        groups: op,
        rarities: gp,
        picked: Zp,
        onPick: Tp,
        dragProps: zp
      } = pp;
      const {
        t: Op,
        selectedLanguage: Dp
      } = (0, Bp.D)();
      return (0, sp.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, sp.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, sp.jsx)("span", {
            children: Op("achievements:limitedTime")
          })
        }), op.map((pp => {
          var op;
          let {
            set: ap,
            badges: Bp
          } = pp;
          return (0, sp.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [ap && (0, sp.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, Ap.v)(Op, ap.scope)
            }), (0, sp.jsx)(yp.b, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: Bp.map((pp => {
                const op = (0, vp.i)(pp.face.definition);
                return (0, sp.jsx)(mp, {
                  badge: pp,
                  rarities: gp,
                  picked: pp === Zp,
                  onPick: Tp,
                  dragProps: zp(pp),
                  caption: null === op ? null : (0, Ap.g)(Dp.code, op)
                }, pp.key)
              }))
            })]
          }, null !== (op = null === ap || void 0 === ap ? void 0 : ap.scope) && void 0 !== op ? op : "")
        }))]
      })
    }
    var Pp = gp(43401),
      Hp = gp(37864);

    function Yp(pp) {
      let {
        tabs: op,
        onPick: gp
      } = pp;
      const Tp = (0, Zp.useRef)(null),
        zp = op.map((pp => pp.value)).join(),
        {
          before: Dp,
          after: ap
        } = (0, lp.e)(Tp, "x", zp),
        Bp = (pp, op) => {
          const gp = Tp.current,
            Zp = pp * gp.clientWidth * .75,
            zp = (0, lp.c)(gp, "x", gp.scrollLeft + Zp),
            Op = pp < 0 ? gp.firstElementChild : gp.lastElementChild;
          (pp < 0 ? !zp.before : !zp.after) && Op instanceof HTMLElement && document.activeElement === op && op.matches(":focus-visible") && Op.focus({
            preventScroll: !0
          }), gp.scrollBy({
            left: Zp,
            behavior: "smooth"
          })
        };
      return (0, sp.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Dp && (0, sp.jsx)(xp, {
          direction: -1,
          onClick: Bp
        }), (0, sp.jsx)("div", {
          ref: Tp,
          className: Op()("AchievementSetPicker", {
            FadeBefore: Dp,
            FadeAfter: ap
          }),
          children: op.map((pp => (0, sp.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: qp.db,
            onClick: () => {
              gp(pp.value)
            },
            children: [(0, sp.jsx)(Hp.c, {
              icon: pp.icon
            }), pp.label]
          }, pp.value)))
        }), ap && (0, sp.jsx)(xp, {
          direction: 1,
          onClick: Bp
        })]
      })
    }

    function xp(pp) {
      let {
        direction: op,
        onClick: gp
      } = pp;
      const {
        t: Zp
      } = (0, Bp.D)();
      return (0, sp.jsx)("button", {
        type: "button",
        className: Op()("AchievementSetPickerArrow", op < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": Zp(op < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: pp => {
          gp(op, pp.currentTarget)
        },
        children: (0, sp.jsx)(ip.e, {
          name: op < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var Qp = gp(43411),
      Ep = gp(43420);
    const hp = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      tp = .6,
      ep = 120,
      fp = "creatorGames";

    function Kp(pp, op) {
      return op.offsetHeight + (parseFloat(getComputedStyle(pp).rowGap) || 0)
    }

    function Np(pp) {
      let {
        snapshot: op,
        context: gp,
        openOnKey: zp = null,
        tabsInMenuBar: qp
      } = pp;
      const {
        t: Cp
      } = (0, Bp.D)(), [ip, Up] = (0, Zp.useState)(null), rp = (0, Zp.useRef)(null), dp = (0, Zp.useRef)(null), Rp = (0, Zp.useRef)(null), Fp = (0, Zp.useRef)(null), yp = (0, Zp.useRef)(null), Lp = (0, Zp.useRef)(null), kp = (0, vp.n)(op.shown.sets), Mp = (0, Zp.useMemo)((() => (0, jp.k)(op, kp)), [op, kp]), np = Mp.map((pp => pp.scope)).join(), Xp = void 0 === op.otherPlayer || null !== gp.saveShowcase, mp = function(pp, op) {
        const [gp, Tp] = (0, Zp.useState)(null), zp = op && !1 !== gp, {
          cabinet: Op,
          column: Dp,
          showcase: ap,
          shelves: Bp
        } = pp;
        (0, Zp.useLayoutEffect)((() => {
          const pp = Op.current,
            op = Dp.current,
            gp = ap.current;
          if (null === pp || null === op || null === gp) return;
          const Zp = () => {
            const Zp = window.matchMedia(hp).matches ? pp.clientHeight * tp : 0;
            Tp(op.clientHeight - Zp - Kp(op, gp) >= ep)
          };
          Zp();
          const zp = new ResizeObserver(Zp);
          return zp.observe(op), zp.observe(gp), () => {
            zp.disconnect()
          }
        }), [Op, Dp, ap, zp]);
        const Ip = (0, Zp.useRef)(null);
        return (0, Zp.useLayoutEffect)((() => {
          if (null === gp) return;
          const pp = Ip.current;
          if (Ip.current = zp, !1 !== pp || !zp) return;
          const op = Dp.current,
            Zp = ap.current,
            Tp = Bp.current,
            Op = null === Tp || void 0 === Tp ? void 0 : Tp.querySelector(".AchievementCabinetBadge.Picked");
          if (op && Zp && Tp && Op) {
            const pp = Op.getBoundingClientRect(),
              gp = Tp.getBoundingClientRect().top - pp.top;
            gp > 0 && gp < Kp(op, Zp) + pp.height && (Tp.scrollTop -= gp)
          }
        }), [Dp, ap, Bp, zp, gp]), zp
      }({
        cabinet: yp,
        column: Rp,
        showcase: Fp,
        shelves: rp
      }, Xp && op.showcase.length > 0), Wp = (0, Zp.useMemo)((() => (0, vp.g)(op, kp)), [op, kp]), {
        after: Hp
      } = (0, lp.e)(rp, "y", `${np}|${mp}|${Wp.length>0}`), {
        saveShowcase: xp
      } = gp, Np = (0, Sp.f)(), po = (0, Ep.e)(op.showcase, xp && !Np ? pp => {
        xp(pp).catch((pp => {
          console.warn("Couldn't save the achievement showcase", pp)
        }))
      } : null, rp), oo = (0, Zp.useMemo)((() => Mp.map((pp => ({
        set: pp,
        badges: (0, jp.s)(op, pp, kp),
        summary: (0, cp.y)(op, pp, kp),
        retiresAtMs: (0, vp.l)(pp)
      })))), [op, Mp, kp]), go = (0, Zp.useMemo)((() => [...oo, ...Wp].flatMap((pp => pp.badges))), [oo, Wp]), [Zo] = (0, Zp.useState)((() => null !== zp && (0, jp.f)(go, zp) ? zp : null)), [To, zo] = (0, Zp.useState)((() => {
        const pp = null === Zo ? null : (0, jp.f)(go, Zo);
        return null === Zo || null === pp || pp.face.key === Zo ? null : {
          badgeKey: pp.key,
          tierKey: Zo
        }
      })), [Oo, Do] = (0, Zp.useState)(null !== Zo), [ao, Bo] = (0, Zp.useState)((() => ({
        withRecord: op.hasRecord,
        key: null !== Zo && void 0 !== Zo ? Zo : (0, jp.o)(op, oo[0].badges)
      })));
      !ao.withRecord && op.hasRecord && Bo({
        withRecord: !0,
        key: null !== Zo && void 0 !== Zo ? Zo : (0, jp.o)(op, oo[0].badges)
      }), (0, Zp.useEffect)((() => {
        if (null === Zo) return;
        const pp = requestAnimationFrame((() => {
          var pp;
          const op = null === (pp = rp.current) || void 0 === pp ? void 0 : pp.querySelector(".AchievementCabinetBadge.Picked");
          null === op || void 0 === op || op.scrollIntoView({
            block: window.matchMedia(hp).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(pp)
        }
      }), []);
      const Io = null !== ip && void 0 !== ip ? ip : ao.key,
        bo = null === Io ? null : (0, jp.f)(go, Io),
        jo = (0, Zp.useCallback)(((pp, op) => {
          Up(pp), zo(null), Do(!0), null !== op && window.matchMedia(hp).matches && requestAnimationFrame((() => {
            op.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        qo = oo.map((pp => {
          let {
            set: op,
            summary: gp
          } = pp;
          return {
            value: op.scope,
            icon: gp.mastered ? "crown" : op.scope === Dp.kb ? "user" : "gamepad",
            label: (0, Ap.v)(Cp, op.scope)
          }
        }));
      (0, Qp.d)(op).length > 0 && qo.push({
        value: fp,
        icon: "hammer",
        label: Cp("achievements:creatorGames")
      });
      const Co = (0, bp.b)({
          pages: qo.map((pp => pp.value)),
          bodyRef: rp,
          innerRef: dp,
          tabsRef: Lp,
          mountedCount: qo.length,
          lastMounted: null
        }),
        io = pp => {
          if (pp !== fp) {
            var op, gp;
            const Zp = oo.find((op => op.set.scope === pp)).badges,
              Tp = null !== (op = (0, jp.l)(Zp)) && void 0 !== op ? op : null === (gp = Zp[0]) || void 0 === gp ? void 0 : gp.key;
            Tp && (Up(Tp), zo(null))
          }(0, Tp.flushSync)((() => {
            Do(!1)
          })), Co.jumpTo(pp)
        },
        Uo = Xp && (0, sp.jsxs)("div", {
          ...po.row(),
          ref: Fp,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: ap.h
          }, ((pp, gp) => {
            const Zp = gp < op.showcase.length ? (0, cp.j)(op, op.showcase[gp]) : null,
              Tp = po.slot(gp, null !== Zp),
              zp = {
                ...Tp.props,
                className: Op()("AchievementCabinetShowcaseSlot", {
                  Dragged: Tp.dragged,
                  DropTarget: Tp.target,
                  DropOver: Tp.over
                })
              };
            return Zp ? (0, sp.jsx)("button", {
              ...zp,
              type: "button",
              onClick: pp => {
                jo(Zp.key, mp ? null : pp.currentTarget)
              },
              children: (0, sp.jsx)(Vp.b, {
                scope: Zp.scope,
                id: Zp.id,
                locked: !1
              })
            }, gp) : (0, sp.jsx)("span", {
              ...zp
            }, gp)
          })), (0, sp.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Cp("achievements:showcaseLabel")
          })]
        });
      return (0, sp.jsxs)("div", {
        ref: yp,
        className: Op()("AchievementCabinetView", {
          SheetOpen: Oo && null !== bo
        }),
        children: [!qp && (0, sp.jsx)(Yp, {
          tabs: qo,
          onPick: io
        }), (0, sp.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, sp.jsxs)("div", {
            ...po.off(),
            ref: Rp,
            className: "AchievementCabinetShelvesColumn",
            children: [mp && Uo, (0, sp.jsx)("div", {
              ...Co.scrollerProps,
              ref: rp,
              className: Op()("AchievementCabinetShelves", {
                MoreBelow: Hp
              }),
              children: (0, sp.jsxs)("div", {
                ref: dp,
                className: "AchievementCabinetShelvesInner",
                children: [qp && (0, sp.jsx)(Ip.b, {
                  tabs: qo,
                  value: Co.lit,
                  ariaLabel: Cp("achievements:tab"),
                  reselectable: !0,
                  onChange: io,
                  rowRef: Lp
                }), !mp && Uo, oo.map((pp => {
                  let {
                    set: Zp,
                    badges: Tp,
                    summary: zp,
                    retiresAtMs: Op
                  } = pp;
                  return (0, sp.jsx)(Gp, {
                    snapshot: op,
                    set: Zp,
                    badges: Tp,
                    summary: zp,
                    retiresAtMs: Op,
                    nowMs: kp,
                    rarities: gp.rarities,
                    picked: bo,
                    onPick: jo,
                    dragProps: po.shelfBadge,
                    sectionRef: Co.sectionRef(Zp.scope)
                  }, Zp.scope)
                })), Wp.length > 0 && (0, sp.jsx)(wp, {
                  groups: Wp,
                  rarities: gp.rarities,
                  picked: bo,
                  onPick: jo,
                  dragProps: po.shelfBadge
                }), (0, sp.jsx)("div", {
                  ref: Co.sectionRef(fp),
                  children: (0, sp.jsx)(Pp.b, {
                    snapshot: op
                  })
                }), (0, sp.jsx)("div", {
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), bo && (0, sp.jsx)(Jp, {
            badge: bo,
            snapshot: op,
            context: gp,
            shownKey: (null === To || void 0 === To ? void 0 : To.badgeKey) === bo.key ? To.tierKey : null,
            onShowTier: pp => {
              zo({
                badgeKey: bo.key,
                tierKey: pp
              })
            },
            onClose: () => {
              Do(!1)
            },
            nowMs: kp
          }, bo.key)]
        })]
      })
    }
  },
  43332: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp
    });
    var Zp = gp(64);

    function Tp(pp) {
      let {
        pages: op,
        bodyRef: gp,
        innerRef: Tp,
        tabsRef: zp,
        mountedCount: Op,
        lastMounted: Dp,
        placeFocused: ap
      } = pp;
      const Bp = (0, Zp.useRef)(new Map),
        [Ip, lp] = (0, Zp.useState)(null),
        bp = (0, Zp.useRef)(Ip),
        jp = (0, Zp.useRef)(0),
        [qp, Cp] = (0, Zp.useState)(op[0]),
        ip = null !== Ip && void 0 !== Ip ? Ip : op.includes(qp) ? qp : op[0],
        Up = (0, Zp.useRef)(ap);
      Up.current = ap;
      const rp = pp => {
          bp.current = pp, lp(pp)
        },
        dp = pp => {
          var op;
          const Zp = gp.current,
            Tp = Bp.current.get(pp);
          void 0 !== Tp && (!0 !== (null === (op = Up.current) || void 0 === op ? void 0 : op.call(Up, Tp)) && (null === Tp.previousElementSibling ? Zp.scrollTop = 0 : Tp.scrollIntoView({
            block: "start"
          })), jp.current = Zp.scrollTop)
        },
        Vp = () => {
          null !== bp.current && dp(bp.current)
        },
        vp = () => {
          const pp = gp.current,
            Zp = pp.getBoundingClientRect().top,
            Tp = op.map((pp => {
              var op, gp;
              return (null !== (op = null === (gp = Bp.current.get(pp)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().top) && void 0 !== op ? op : 1 / 0) - Zp
            })),
            zp = null === Dp && pp.scrollTop + pp.clientHeight >= pp.scrollHeight - 1;
          Cp(op[function(pp, op) {
            if (op) return pp.length - 1;
            const gp = pp.findLastIndex((pp => pp <= 1));
            return Math.max(0, gp)
          }(Tp, zp)])
        },
        Sp = () => {
          null !== bp.current && (rp(null), vp())
        };
      (0, Zp.useLayoutEffect)((() => {
        null === bp.current || op.includes(bp.current) || Sp()
      })), (0, Zp.useLayoutEffect)((() => {
        const pp = bp.current;
        null !== pp && (null === Dp || op.indexOf(Dp) < op.indexOf(pp)) && dp(pp)
      }), [Op]), (0, Zp.useEffect)((() => {
        const pp = new ResizeObserver(Vp);
        return pp.observe(gp.current), pp.observe(Tp.current), () => {
          pp.disconnect()
        }
      }), []);
      const Rp = (0, Zp.useRef)(new Map);
      return {
        lit: ip,
        held: Ip,
        jumpTo: pp => {
          rp(pp), dp(pp)
        },
        placeHeld: Vp,
        sectionRef: pp => {
          let op = Rp.current.get(pp);
          return void 0 === op && (op = op => {
            op ? Bp.current.set(pp, op) : Bp.current.delete(pp)
          }, Rp.current.set(pp, op)), op
        },
        scrollerProps: {
          onScroll: () => {
            null === bp.current ? vp() : Math.abs(gp.current.scrollTop - jp.current) > 1 && Sp()
          },
          onClick: pp => {
            var op;
            null !== (op = zp.current) && void 0 !== op && op.contains(pp.target) || Sp()
          },
          onFocus: pp => {
            var op;
            const gp = null === bp.current ? null : Bp.current.get(bp.current);
            !gp || gp.contains(pp.target) || null !== (op = zp.current) && void 0 !== op && op.contains(pp.target) || Sp()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);