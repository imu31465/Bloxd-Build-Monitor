export const id = 345;
export const ids = [345];
export const modules = {
  44590: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ep
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(41080),
      Dp = gp(1521),
      ap = gp(1875),
      Bp = gp(6706),
      Ip = gp(43339),
      lp = gp(441),
      bp = gp(41056),
      jp = gp(41077),
      qp = gp(1620);
    const Cp = (0, Zp.memo)((function(pp) {
      let {
        badge: op,
        rarities: gp,
        picked: Zp,
        onPick: Tp,
        dragProps: Op,
        endsIn: ap = null,
        caption: Bp = null
      } = pp;
      const {
        t: lp,
        selectedLanguage: Cp
      } = (0, Dp.D)(), {
        face: ip
      } = op, Up = op.tiers.length > 1, rp = gp.get(ip.key), dp = (0, Ip.i)(op), Vp = null !== dp, vp = [(0, jp.C)(lp, ip), ...rp ? [(0, jp.t)(lp, Cp.code, rp)] : [], ...Vp ? [lp("achievements:toClaimTag")] : [], ...ap ? [(0, jp.p)(lp, Cp.code, ap)] : [], ...null !== Bp ? [Bp] : []].join(" \xb7 ");
      return (0, qp.jsxs)("button", {
        ...Op,
        type: "button",
        className: zp()("AchievementCabinetBadge", {
          Picked: Zp,
          ToClaim: Vp
        }),
        "aria-pressed": Zp,
        title: vp,
        onClick: pp => {
          Tp(op.key, pp.currentTarget)
        },
        children: [(0, qp.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, qp.jsx)(bp.b, {
            scope: ip.scope,
            id: ip.id,
            locked: null === ip.unlockedAt,
            hidden: ip.hidden,
            lockBadge: !1
          }), dp && (0, qp.jsx)("span", {
            className: zp()("AchievementCabinetBadgeClaim", {
              Here: dp.here
            })
          }), ap && (0, qp.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, jp.A)(lp, Cp.code, ap)
          }), Up && (0, qp.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: op.tiers.map((pp => (0, qp.jsx)("span", {
              className: zp()("AchievementCabinetBadgeTier", {
                Earned: null !== pp.unlockedAt,
                ToClaim: pp.toClaim
              })
            }, pp.key)))
          })]
        }), null !== Bp && (0, qp.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: Bp
        })]
      })
    }), ip);

    function ip(pp, op) {
      let {
        endsIn: gp = null,
        ...Zp
      } = pp, {
        endsIn: Tp = null,
        ...zp
      } = op;
      return (0, lp.wd)(Zp, zp) && (0, lp.wd)(gp, Tp)
    }
    var Up = gp(1954),
      rp = gp(1847),
      dp = gp(43348),
      Vp = gp(43356),
      vp = gp(43363),
      Sp = gp(43374),
      Rp = gp(43381),
      Fp = gp(43388),
      Ap = gp(43396),
      yp = gp(1607);

    function sp(pp) {
      let {
        badge: op,
        snapshot: gp,
        context: Tp,
        shownKey: Op,
        onShowTier: lp,
        onClose: Cp,
        nowMs: ip
      } = pp;
      const {
        t: rp,
        selectedLanguage: Rp
      } = (0, Dp.D)(), Fp = (0, Ip.w)(op, Op), sp = (0, Ip.r)(op, Fp), np = null === Fp.unlockedAt, Xp = (0, jp.l)(rp, Fp), mp = np ? Fp : op.next, Wp = null === mp || null === mp.countsIn || mp.hidden ? null : (0, jp.j)(rp, mp.countsIn, mp.scope, mp.countsInMaxPerMinute), cp = Tp.rarities.get(Fp.key), Gp = np || Fp.toClaim ? (0, jp.L)(rp, Rp.code, Fp.xp) : null, wp = (0, Sp.h)(rp, Rp.code, Fp, ip), Pp = (0, Zp.useRef)(null), Hp = (0, Zp.useRef)(null), {
        after: Yp
      } = (0, Bp.e)(Pp, "y", Fp.key), xp = (0, Zp.useRef)(!0);
      return (0, Zp.useEffect)((() => {
        var pp;
        null === Op || xp.current || (null === (pp = Hp.current) || void 0 === pp || pp.focus());
        xp.current = !1
      }), [Op]), (0, qp.jsxs)(yp.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: Pp,
        className: zp()("AchievementCabinetDetail", (0, Vp.h)(Fp.difficulty), {
          MoreBelow: Yp
        }),
        children: [(0, qp.jsx)(Up.T, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: rp("notifications:close"),
          onClick: Cp,
          children: (0, qp.jsx)(ap.e, {
            name: "xmark"
          })
        }), (0, qp.jsxs)("div", {
          ref: Hp,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, qp.jsx)(bp.b, {
            className: "AchievementCabinetDetailIcon",
            scope: Fp.scope,
            id: Fp.id,
            locked: np,
            hidden: Fp.hidden
          }), (0, qp.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, qp.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, jp.C)(rp, Fp)
            }), (0, qp.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, qp.jsx)("span", {
                children: (0, jp.v)(rp, Fp.scope)
              }), Fp.tier && (0, qp.jsx)("span", {
                children: (0, jp.z)(rp, Fp.tier)
              }), (0, qp.jsx)(Vp.e, {
                difficulty: Fp.difficulty
              }), null !== Gp && (0, qp.jsx)("span", {
                children: Gp
              }), Fp.toClaim && (0, qp.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: rp("achievements:toClaimTag")
              }), null !== wp && (0, qp.jsx)("span", {
                children: wp
              })]
            })]
          })]
        }), (Xp || null !== Wp) && (0, qp.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Xp, null !== Wp && (0, qp.jsx)(kp, {
            text: Wp
          })]
        }), (0, qp.jsx)(Jp, {
          view: Fp
        }), cp && (0, qp.jsx)(Ap.c, {
          rarity: cp
        }), null !== Fp.companion && (0, qp.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, qp.jsx)(ap.e, {
            name: "user-group"
          }), rp("achievements:earnedWith", {
            name: Fp.companion
          })]
        }), Tp.friends && (0, qp.jsx)(vp.d, {
          friends: Tp.friends,
          achievementKey: Fp.key,
          companion: Fp.companion
        }), (Tp.claims || Tp.saveShowcase) && (0, qp.jsxs)("div", {
          className: zp()("AchievementCabinetDetailActions", {
            Hidden: np
          }),
          children: [Tp.claims && (0, qp.jsx)(dp.d, {
            badge: op,
            claims: Tp.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== op.face.unlockedAt && Tp.saveShowcase && (0, qp.jsx)(Mp, {
            badge: op,
            snapshot: gp,
            save: Tp.saveShowcase
          })]
        }), sp.length > 0 && (0, qp.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: sp.map((pp => (0, qp.jsx)("li", {
            children: (0, qp.jsx)(Lp, {
              view: pp,
              next: pp === op.next,
              onPick: () => {
                lp(pp.key)
              }
            })
          }, pp.key)))
        })]
      })
    }

    function Jp(pp) {
      let {
        view: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, Dp.D)();
      return null !== op.unlockedAt ? (0, qp.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: op.undated ? gp("achievements:earned") : gp("achievements:unlockedOn", {
          date: (0, jp.d)(Zp.code, op.unlockedAt)
        })
      }) : op.hidden ? (0, qp.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: gp("achievements:secretProgress")
      }) : op.progress && (0, qp.jsx)(Fp.c, {
        value: op.progress.value,
        target: op.progress.target
      })
    }

    function Lp(pp) {
      let {
        view: op,
        next: gp,
        onPick: Zp
      } = pp;
      const {
        t: Tp,
        selectedLanguage: Op
      } = (0, Dp.D)(), ap = null === op.unlockedAt, Bp = ap ? (0, jp.L)(Tp, Op.code, op.xp) : op.undated ? Tp("achievements:earned") : (0, jp.d)(Op.code, op.unlockedAt);
      return (0, qp.jsxs)("button", {
        type: "button",
        className: zp()("AchievementCabinetTier", (0, Vp.h)(op.difficulty), {
          Locked: ap,
          Next: gp
        }),
        onClick: Zp,
        children: [(0, qp.jsx)(bp.b, {
          scope: op.scope,
          id: op.id,
          locked: ap,
          hidden: op.hidden,
          lockBadge: !1
        }), (0, qp.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, qp.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, qp.jsx)("span", {
              children: (0, jp.C)(Tp, op)
            }), (0, qp.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, qp.jsx)(Vp.e, {
                difficulty: op.difficulty
              }), null !== Bp && (0, qp.jsxs)("span", {
                children: [Bp, op.toClaim && (0, qp.jsxs)(qp.Fragment, {
                  children: [" \xb7 ", (0, qp.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Tp("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, qp.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, jp.l)(Tp, op)
          }), gp && (0, qp.jsx)(Jp, {
            view: op
          })]
        })]
      })
    }

    function kp(pp) {
      let {
        text: op
      } = pp;
      return (0, qp.jsx)(rp.d, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, qp.jsx)("div", {
          className: "CircleInfoTooltip",
          children: op
        }),
        children: (0, qp.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": op,
          children: (0, qp.jsx)(ap.e, {
            name: "circle-question"
          })
        })
      })
    }

    function Mp(pp) {
      let {
        badge: op,
        snapshot: gp,
        save: Tp
      } = pp;
      const {
        t: zp
      } = (0, Dp.D)(), [Bp, lp] = (0, Zp.useState)(!1), bp = (0, Rp.f)(), [jp, Cp] = (0, Zp.useState)(null), ip = pp => (0, Ip.b)(op, pp), dp = gp.showcase.some(ip), Vp = !dp && gp.showcase.length >= Op.h;
      return (0, qp.jsxs)(qp.Fragment, {
        children: [(0, qp.jsx)(rp.d, {
          tooltipInner: zp("achievements:showcaseFull"),
          hideTooltip: !Vp,
          children: (0, qp.jsxs)(Up.Y, {
            className: "AchievementCabinetDetailAction",
            active: dp,
            disabled: Vp || Bp || bp,
            onClick: () => {
              const pp = op.face.key;
              lp(!0), Cp(null), Tp(dp ? gp.showcase.filter((pp => !ip(pp))) : [...gp.showcase, pp]).catch((op => {
                console.warn("Couldn't save the achievement showcase", op), Cp(pp)
              })).finally((() => {
                lp(!1)
              }))
            },
            children: [(0, qp.jsx)(ap.e, {
              name: "star"
            }), zp(dp ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), jp === op.face.key && (0, qp.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: zp("achievements:showcaseFailed")
        })]
      })
    }

    function np(pp) {
      let {
        groups: op,
        rarities: gp,
        picked: Zp,
        onPick: Tp,
        dragProps: zp
      } = pp;
      const {
        t: Op,
        selectedLanguage: ap
      } = (0, Dp.D)();
      return (0, qp.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, qp.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, qp.jsx)("span", {
            children: Op("achievements:limitedTime")
          })
        }), op.map((pp => {
          var op;
          let {
            set: Dp,
            badges: Bp
          } = pp;
          return (0, qp.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Dp && (0, qp.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, jp.v)(Op, Dp.scope)
            }), (0, qp.jsx)(yp.b, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: Bp.map((pp => {
                const op = (0, Sp.i)(pp.face.definition);
                return (0, qp.jsx)(Cp, {
                  badge: pp,
                  rarities: gp,
                  picked: pp === Zp,
                  onPick: Tp,
                  dragProps: zp(pp),
                  caption: null === op ? null : (0, jp.g)(ap.code, op)
                }, pp.key)
              }))
            })]
          }, null !== (op = null === Dp || void 0 === Dp ? void 0 : Dp.scope) && void 0 !== op ? op : "")
        }))]
      })
    }
    var Xp = gp(43401),
      mp = gp(43343),
      Wp = gp(43411);
    const cp = (0, Zp.memo)((function(pp) {
      let {
        snapshot: op,
        sets: gp,
        onPick: Tp,
        onCreatorGames: Op
      } = pp;
      const {
        t: ap
      } = (0, Dp.D)(), Ip = (0, Wp.d)(op), lp = (0, Zp.useRef)(null), bp = `${gp.map((pp=>pp.scope)).join()}/${Ip.length>0}`, {
        before: Cp,
        after: ip
      } = (0, Bp.e)(lp, "x", bp), Up = (pp, op) => {
        const gp = lp.current,
          Zp = pp * gp.clientWidth * .75,
          Tp = (0, Bp.c)(gp, "x", gp.scrollLeft + Zp),
          zp = pp < 0 ? gp.firstElementChild : gp.lastElementChild;
        (pp < 0 ? !Tp.before : !Tp.after) && zp instanceof HTMLElement && document.activeElement === op && op.matches(":focus-visible") && zp.focus({
          preventScroll: !0
        }), gp.scrollBy({
          left: Zp,
          behavior: "smooth"
        })
      };
      return (0, qp.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Cp && (0, qp.jsx)(Gp, {
          direction: -1,
          onClick: Up
        }), (0, qp.jsxs)("div", {
          ref: lp,
          className: zp()("AchievementSetPicker", {
            FadeBefore: Cp,
            FadeAfter: ip
          }),
          children: [gp.map((pp => {
            const gp = (0, mp.y)(op, pp);
            return (0, qp.jsx)(wp, {
              name: (0, jp.v)(ap, pp.scope),
              count: ap("achievements:unlockedCount", {
                unlocked: gp.unlocked,
                total: gp.total
              }),
              toClaim: gp.toClaim,
              mastered: gp.mastered,
              onClick: () => {
                Tp(pp.scope)
              }
            }, pp.scope)
          })), Ip.length > 0 && (0, qp.jsx)(wp, {
            name: ap("achievements:creatorGames"),
            count: ap("achievements:creatorUnlockedCount", {
              count: Ip.reduce(((pp, op) => pp + op.unlocked), 0)
            }),
            mastered: !1,
            onClick: Op
          })]
        }), ip && (0, qp.jsx)(Gp, {
          direction: 1,
          onClick: Up
        })]
      })
    }));

    function Gp(pp) {
      let {
        direction: op,
        onClick: gp
      } = pp;
      const {
        t: Zp
      } = (0, Dp.D)();
      return (0, qp.jsx)("button", {
        type: "button",
        className: zp()("AchievementSetPickerArrow", op < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": Zp(op < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: pp => {
          gp(op, pp.currentTarget)
        },
        children: (0, qp.jsx)(ap.e, {
          name: op < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function wp(pp) {
      let {
        name: op,
        count: gp,
        toClaim: Zp = 0,
        mastered: Tp,
        onClick: Op
      } = pp;
      const {
        t: ap,
        selectedLanguage: Bp
      } = (0, Dp.D)(), Ip = ap("achievements:toClaim", {
        count: Zp.toLocaleString(Bp.code)
      });
      return (0, qp.jsxs)("div", {
        ...(0, Up.fb)({
          focusOnClick: !1
        }),
        className: zp()("AchievementSetPickerChip", {
          Mastered: Tp
        }),
        onClick: Op,
        children: [(0, qp.jsx)("span", {
          className: "AchievementSetPickerName",
          children: op
        }), (0, qp.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: gp
        }), Zp > 0 && (0, qp.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: Ip,
          "aria-label": Ip,
          children: Zp.toLocaleString(Bp.code)
        })]
      })
    }
    var Pp = gp(43420);
    const Hp = "(max-width: 600px)",
      Yp = .6,
      xp = 120;

    function Qp(pp, op) {
      return op.offsetHeight + (parseFloat(getComputedStyle(pp).rowGap) || 0)
    }

    function Ep(pp) {
      let {
        snapshot: op,
        context: gp,
        openOnKey: Tp = null
      } = pp;
      const {
        t: lp,
        selectedLanguage: ip
      } = (0, Dp.D)(), [Up, rp] = (0, Zp.useState)(null), dp = (0, Zp.useRef)(new Map), Vp = (0, Zp.useRef)(null), vp = (0, Zp.useRef)(null), Fp = (0, Zp.useRef)(null), Ap = (0, Zp.useRef)(null), Jp = (0, Zp.useRef)(null), Lp = (0, Sp.n)(op.shown.sets), kp = (0, Zp.useMemo)((() => (0, Ip.k)(op, Lp)), [op, Lp]), Mp = kp.map((pp => pp.scope)).join(), Wp = void 0 === op.otherPlayer || null !== gp.saveShowcase, Gp = function(pp, op) {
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
            const Zp = window.matchMedia(Hp).matches ? pp.clientHeight * Yp : 0;
            Tp(op.clientHeight - Zp - Qp(op, gp) >= xp)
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
            gp > 0 && gp < Qp(op, Zp) + pp.height && (Tp.scrollTop -= gp)
          }
        }), [Dp, ap, Bp, zp, gp]), zp
      }({
        cabinet: Jp,
        column: Fp,
        showcase: Ap,
        shelves: vp
      }, Wp && op.showcase.length > 0), wp = (0, Zp.useMemo)((() => (0, Sp.g)(op, Lp)), [op, Lp]), {
        after: Ep
      } = (0, Bp.e)(vp, "y", `${Mp}|${Gp}|${wp.length>0}`), {
        saveShowcase: hp
      } = gp, tp = (0, Rp.f)(), ep = (0, Pp.e)(op.showcase, hp && !tp ? pp => {
        hp(pp).catch((pp => {
          console.warn("Couldn't save the achievement showcase", pp)
        }))
      } : null, vp), fp = (0, Zp.useMemo)((() => kp.map((pp => ({
        set: pp,
        badges: (0, Ip.s)(op, pp, Lp),
        mastered: (0, mp.y)(op, pp, Lp).mastered,
        retiresAtMs: (0, Sp.l)(pp)
      })))), [op, kp, Lp]), Kp = (0, Zp.useMemo)((() => [...fp, ...wp].flatMap((pp => pp.badges))), [fp, wp]), [Np] = (0, Zp.useState)((() => null !== Tp && (0, Ip.f)(Kp, Tp) ? Tp : null)), [po, oo] = (0, Zp.useState)((() => {
        const pp = null === Np ? null : (0, Ip.f)(Kp, Np);
        return null === Np || null === pp || pp.face.key === Np ? null : {
          badgeKey: pp.key,
          tierKey: Np
        }
      })), [go, Zo] = (0, Zp.useState)(null !== Np), [To, zo] = (0, Zp.useState)((() => ({
        withRecord: op.hasRecord,
        key: null !== Np && void 0 !== Np ? Np : (0, Ip.o)(op, fp[0].badges)
      })));
      !To.withRecord && op.hasRecord && zo({
        withRecord: !0,
        key: null !== Np && void 0 !== Np ? Np : (0, Ip.o)(op, fp[0].badges)
      }), (0, Zp.useEffect)((() => {
        if (null === Np) return;
        const pp = requestAnimationFrame((() => {
          var pp;
          const op = null === (pp = vp.current) || void 0 === pp ? void 0 : pp.querySelector(".AchievementCabinetBadge.Picked");
          null === op || void 0 === op || op.scrollIntoView({
            block: window.matchMedia(Hp).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(pp)
        }
      }), []);
      const Oo = null !== Up && void 0 !== Up ? Up : To.key,
        Do = null === Oo ? null : (0, Ip.f)(Kp, Oo),
        ao = (0, Zp.useCallback)(((pp, op) => {
          rp(pp), oo(null), Zo(!0), null !== op && window.matchMedia(Hp).matches && requestAnimationFrame((() => {
            op.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        Bo = (0, Zp.useCallback)((pp => {
          var op, gp, Zp;
          const Tp = fp.find((op => op.set.scope === pp)).badges,
            zp = null !== (op = (0, Ip.l)(Tp)) && void 0 !== op ? op : null === (gp = Tp[0]) || void 0 === gp ? void 0 : gp.key;
          zp && (rp(zp), oo(null)), Zo(!1), null === (Zp = dp.current.get(pp)) || void 0 === Zp || Zp.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), [fp]),
        Io = (0, Zp.useCallback)((() => {
          var pp;
          Zo(!1), null === (pp = Vp.current) || void 0 === pp || pp.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), []),
        bo = Wp && (0, qp.jsxs)("div", {
          ...ep.row(),
          ref: Ap,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Op.h
          }, ((pp, gp) => {
            const Zp = gp < op.showcase.length ? (0, mp.j)(op, op.showcase[gp]) : null,
              Tp = ep.slot(gp, null !== Zp),
              Op = {
                ...Tp.props,
                className: zp()("AchievementCabinetShowcaseSlot", {
                  Dragged: Tp.dragged,
                  DropTarget: Tp.target,
                  DropOver: Tp.over
                })
              };
            return Zp ? (0, qp.jsx)("button", {
              ...Op,
              type: "button",
              onClick: pp => {
                ao(Zp.key, Gp ? null : pp.currentTarget)
              },
              children: (0, qp.jsx)(bp.b, {
                scope: Zp.scope,
                id: Zp.id,
                locked: !1
              })
            }, gp) : (0, qp.jsx)("span", {
              ...Op
            }, gp)
          })), (0, qp.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: lp("achievements:showcaseLabel")
          })]
        });
      return (0, qp.jsxs)("div", {
        ref: Jp,
        className: zp()("AchievementCabinetView", {
          SheetOpen: go && null !== Do
        }),
        children: [(0, qp.jsx)(cp, {
          snapshot: op,
          sets: kp,
          onPick: Bo,
          onCreatorGames: Io
        }), (0, qp.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, qp.jsxs)("div", {
            ...ep.off(),
            ref: Fp,
            className: "AchievementCabinetShelvesColumn",
            children: [Gp && bo, (0, qp.jsxs)("div", {
              ref: vp,
              className: zp()("AchievementCabinetShelves", {
                MoreBelow: Ep
              }),
              children: [!Gp && bo, fp.map((pp => {
                let {
                  set: Zp,
                  badges: Tp,
                  mastered: zp,
                  retiresAtMs: Op
                } = pp;
                const Dp = (0, mp.u)(op, Zp.scope),
                  Bp = null === Op || zp ? null : (0, Sp.b)(Op, Lp);
                return (0, qp.jsxs)("section", {
                  ref: pp => {
                    pp ? dp.current.set(Zp.scope, pp) : dp.current.delete(Zp.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, qp.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [zp && (0, qp.jsx)(ap.e, {
                      name: "crown"
                    }), (0, qp.jsx)("span", {
                      children: (0, jp.v)(lp, Zp.scope)
                    }), Dp > 0 && (0, qp.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === Dp ? lp("achievements:secretsEarnedOne") : lp("achievements:secretsEarnedMany", {
                        count: Dp.toLocaleString(ip.code)
                      })
                    }), Bp && (0, qp.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, jp.p)(lp, ip.code, Bp)
                    })]
                  }), (0, qp.jsx)(yp.b, {
                    level: 3,
                    surface: "panel",
                    className: "AchievementCabinetShelfItems",
                    children: Tp.map((pp => {
                      const op = (0, Sp.c)(pp, Lp);
                      return (0, qp.jsx)(Cp, {
                        badge: pp,
                        rarities: gp.rarities,
                        picked: pp === Do,
                        onPick: ao,
                        dragProps: ep.shelfBadge(pp),
                        endsIn: null === op || op === Op ? null : (0, Sp.b)(op, Lp)
                      }, pp.key)
                    }))
                  })]
                }, Zp.scope)
              })), wp.length > 0 && (0, qp.jsx)(np, {
                groups: wp,
                rarities: gp.rarities,
                picked: Do,
                onPick: ao,
                dragProps: ep.shelfBadge
              }), (0, qp.jsx)("div", {
                ref: Vp,
                children: (0, qp.jsx)(Xp.b, {
                  snapshot: op
                })
              }), (0, qp.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), Do && (0, qp.jsx)(sp, {
            badge: Do,
            snapshot: op,
            context: gp,
            shownKey: (null === po || void 0 === po ? void 0 : po.badgeKey) === Do.key ? po.tierKey : null,
            onShowTier: pp => {
              oo({
                badgeKey: Do.key,
                tierKey: pp
              })
            },
            onClose: () => {
              Zo(!1)
            },
            nowMs: Lp
          }, Do.key)]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);