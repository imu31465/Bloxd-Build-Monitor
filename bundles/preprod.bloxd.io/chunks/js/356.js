export const id = 356;
export const ids = [356];
export const modules = {
  45012: (II, JI, iI) => {
    iI.d(JI, {
      c: () => BI
    });
    var pI = iI(66),
      rI = iI(88),
      mI = iI(1427),
      EI = iI.n(mI),
      gI = iI(4572),
      wI = iI(42073),
      MI = iI(1566),
      uI = iI(4646),
      xI = iI(38629),
      kI = iI(7136),
      eI = iI(45015),
      PI = iI(45023),
      DI = iI(2008),
      LI = iI(1868),
      XI = iI(1908),
      HI = iI(45036),
      qI = iI(45045),
      hI = iI(45049),
      ZI = iI(38350),
      KI = iI(45060),
      yI = iI(45063),
      cI = iI(45066),
      nI = iI(45074),
      CI = iI(42071),
      FI = iI(1639),
      NI = iI(1453);

    function AI(II) {
      let {
        badge: JI,
        snapshot: iI,
        context: rI,
        shownKey: mI,
        onShowTier: gI,
        onClose: wI,
        nowMs: uI
      } = II;
      const {
        t: xI,
        selectedLanguage: eI
      } = (0, MI.D)(), LI = (0, PI.z)(JI, mI), yI = (0, PI.s)(JI, LI), cI = null === LI.unlockedAt, AI = (0, CI.l)(xI, LI), jI = cI ? LI : JI.next, oI = null === jI || null === jI.countsIn || jI.hidden ? null : (0, CI.j)(xI, jI.countsIn, jI.scope, jI.countsInMaxPerMinute), fI = rI.rarities.get(LI.key), sI = cI || LI.toClaim ? (0, CI.M)(xI, eI.code, LI.xp) : null, tI = (0, KI.i)(xI, eI.code, LI, uI), SI = (0, pI.useRef)(null), TI = (0, pI.useRef)(null), {
        after: dI
      } = (0, kI.e)(SI, "y", LI.key), aI = (0, pI.useRef)(!0);
      return (0, pI.useEffect)((() => {
        var II;
        null === mI || aI.current || (null === (II = TI.current) || void 0 === II || II.focus());
        aI.current = !1
      }), [mI]), (0, NI.jsxs)(FI.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: SI,
        className: EI()("AchievementCabinetDetail", (0, qI.h)(LI.difficulty), {
          MoreBelow: dI
        }),
        children: [(0, NI.jsx)(DI.Q, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: xI("notifications:close"),
          onClick: wI,
          children: (0, NI.jsx)(XI.d, {
            name: "xmark"
          })
        }), (0, NI.jsxs)("div", {
          ref: TI,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, NI.jsx)(ZI.b, {
            className: "AchievementCabinetDetailIcon",
            scope: LI.scope,
            id: LI.id,
            locked: cI,
            hidden: LI.hidden
          }), (0, NI.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, NI.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, CI.G)(xI, LI)
            }), (0, NI.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, NI.jsx)("span", {
                children: (0, CI.A)(xI, LI.scope)
              }), LI.tier && (0, NI.jsx)("span", {
                children: (0, CI.E)(xI, LI.tier)
              }), (0, NI.jsx)(qI.e, {
                difficulty: LI.difficulty
              }), null !== sI && (0, NI.jsx)("span", {
                children: sI
              }), LI.toClaim && (0, NI.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: xI("achievements:toClaimTag")
              }), null !== tI && (0, NI.jsx)("span", {
                children: tI
              })]
            })]
          })]
        }), (AI || null !== oI) && (0, NI.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [AI, null !== oI && (0, NI.jsx)(WI, {
            text: oI
          })]
        }), (0, NI.jsx)(VI, {
          view: LI
        }), fI && (0, NI.jsx)(nI.e, {
          rarity: fI
        }), null !== LI.companion && (0, NI.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, NI.jsx)(XI.d, {
            name: "user-group"
          }), xI("achievements:earnedWith", {
            name: LI.companion
          })]
        }), rI.friends && (0, NI.jsx)(hI.b, {
          friends: rI.friends,
          achievementKey: LI.key,
          companion: LI.companion
        }), (rI.claims || rI.saveShowcase) && (0, NI.jsxs)("div", {
          className: EI()("AchievementCabinetDetailActions", {
            Hidden: cI
          }),
          children: [rI.claims && (0, NI.jsx)(HI.d, {
            badge: JI,
            claims: rI.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== JI.face.unlockedAt && rI.saveShowcase && (0, NI.jsx)(GI, {
            badge: JI,
            snapshot: iI,
            save: rI.saveShowcase
          })]
        }), yI.length > 0 && (0, NI.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: yI.map((II => (0, NI.jsx)("li", {
            children: (0, NI.jsx)(bI, {
              view: II,
              next: II === JI.next,
              onPick: () => {
                gI(II.key)
              }
            })
          }, II.key)))
        })]
      })
    }

    function VI(II) {
      let {
        view: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, MI.D)();
      return null !== JI.unlockedAt ? (0, NI.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: JI.undated ? iI("achievements:earned") : iI("achievements:unlockedOn", {
          date: (0, CI.b)(pI.code, JI.unlockedAt)
        })
      }) : JI.hidden ? (0, NI.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: iI("achievements:secretProgress")
      }) : JI.progress && (0, NI.jsx)(cI.e, {
        value: JI.progress.value,
        target: JI.progress.target
      })
    }

    function bI(II) {
      let {
        view: JI,
        next: iI,
        onPick: pI
      } = II;
      const {
        t: rI,
        selectedLanguage: mI
      } = (0, MI.D)(), gI = null === JI.unlockedAt, wI = gI ? (0, CI.M)(rI, mI.code, JI.xp) : JI.undated ? rI("achievements:earned") : (0, CI.b)(mI.code, JI.unlockedAt);
      return (0, NI.jsxs)("button", {
        type: "button",
        className: EI()("AchievementCabinetTier", (0, qI.h)(JI.difficulty), {
          Locked: gI,
          Next: iI
        }),
        onClick: pI,
        children: [(0, NI.jsx)(ZI.b, {
          scope: JI.scope,
          id: JI.id,
          locked: gI,
          hidden: JI.hidden,
          lockBadge: !1
        }), (0, NI.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, NI.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, NI.jsx)("span", {
              children: (0, CI.G)(rI, JI)
            }), (0, NI.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, NI.jsx)(qI.e, {
                difficulty: JI.difficulty
              }), null !== wI && (0, NI.jsxs)("span", {
                children: [wI, JI.toClaim && (0, NI.jsxs)(NI.Fragment, {
                  children: [" \xb7 ", (0, NI.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: rI("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, NI.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, CI.l)(rI, JI)
          }), iI && (0, NI.jsx)(VI, {
            view: JI
          })]
        })]
      })
    }

    function WI(II) {
      let {
        text: JI
      } = II;
      return (0, NI.jsx)(LI.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, NI.jsx)("div", {
          className: "CircleInfoTooltip",
          children: JI
        }),
        children: (0, NI.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": JI,
          children: (0, NI.jsx)(XI.d, {
            name: "circle-question"
          })
        })
      })
    }

    function GI(II) {
      let {
        badge: JI,
        snapshot: iI,
        save: rI
      } = II;
      const {
        t: mI
      } = (0, MI.D)(), [EI, gI] = (0, pI.useState)(!1), uI = (0, yI.g)(), [xI, kI] = (0, pI.useState)(null), eI = II => (0, PI.b)(JI, II), HI = iI.showcase.some(eI), qI = !HI && iI.showcase.length >= wI.e;
      return (0, NI.jsxs)(NI.Fragment, {
        children: [(0, NI.jsx)(LI.g, {
          tooltipInner: mI("achievements:showcaseFull"),
          hideTooltip: !qI,
          children: (0, NI.jsxs)(DI.V, {
            className: "AchievementCabinetDetailAction",
            active: HI,
            disabled: qI || EI || uI,
            onClick: () => {
              const II = JI.face.key;
              gI(!0), kI(null), rI(HI ? iI.showcase.filter((II => !eI(II))) : [...iI.showcase, II]).catch((JI => {
                console.warn("Couldn't save the achievement showcase", JI), kI(II)
              })).finally((() => {
                gI(!1)
              }))
            },
            children: [(0, NI.jsx)(XI.d, {
              name: "star"
            }), mI(HI ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), xI === JI.face.key && (0, NI.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: mI("achievements:showcaseFailed")
        })]
      })
    }
    var jI = iI(468);
    const oI = (0, pI.memo)((function(II) {
      let {
        badge: JI,
        rarities: iI,
        picked: pI,
        onPick: rI,
        dragProps: mI,
        endsIn: gI = null,
        caption: wI = null
      } = II;
      const {
        t: uI,
        selectedLanguage: xI
      } = (0, MI.D)(), {
        face: kI
      } = JI, eI = JI.tiers.length > 1, DI = iI.get(kI.key), LI = (0, PI.i)(JI), XI = null !== LI, HI = [(0, CI.G)(uI, kI), ...DI ? [(0, CI.x)(uI, xI.code, DI)] : [], ...XI ? [uI("achievements:toClaimTag")] : [], ...gI ? [(0, CI.r)(uI, xI.code, gI)] : [], ...null !== wI ? [wI] : []].join(" \xb7 ");
      return (0, NI.jsxs)("button", {
        ...mI,
        type: "button",
        className: EI()("AchievementCabinetBadge", {
          Picked: pI,
          ToClaim: XI
        }),
        "aria-pressed": pI,
        title: HI,
        onClick: II => {
          rI(JI.key, II.currentTarget)
        },
        children: [(0, NI.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, NI.jsx)(ZI.b, {
            scope: kI.scope,
            id: kI.id,
            locked: null === kI.unlockedAt,
            hidden: kI.hidden,
            lockBadge: !1
          }), LI && (0, NI.jsx)("span", {
            className: EI()("AchievementCabinetBadgeClaim", {
              Here: LI.here
            })
          }), gI && (0, NI.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, CI.F)(uI, xI.code, gI)
          }), eI && (0, NI.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: JI.tiers.map((II => (0, NI.jsx)("span", {
              className: EI()("AchievementCabinetBadgeTier", {
                Earned: null !== II.unlockedAt,
                ToClaim: II.toClaim
              })
            }, II.key)))
          })]
        }), null !== wI && (0, NI.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: wI
        })]
      })
    }), fI);

    function fI(II, JI) {
      let {
        endsIn: iI = null,
        ...pI
      } = II, {
        endsIn: rI = null,
        ...mI
      } = JI;
      return (0, jI.yd)(pI, mI) && (0, jI.yd)(iI, rI)
    }
    var sI = iI(45028);

    function tI(II) {
      let {
        snapshot: JI,
        set: iI,
        badges: pI,
        summary: rI,
        retiresAtMs: mI,
        nowMs: gI,
        rarities: wI,
        picked: uI,
        onPick: xI,
        dragProps: kI,
        sectionRef: eI
      } = II;
      const {
        t: PI,
        selectedLanguage: DI
      } = (0, MI.D)(), LI = DI.code, HI = (0, sI.r)(JI, iI.scope), qI = null === mI || rI.mastered ? null : (0, KI.c)(mI, gI), hI = PI("achievements:toClaim", {
        count: rI.toClaim.toLocaleString(LI)
      });
      return (0, NI.jsxs)("section", {
        ref: eI,
        className: "AchievementCabinetShelf",
        children: [(0, NI.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [rI.mastered && (0, NI.jsx)(XI.d, {
            name: "crown"
          }), (0, NI.jsx)("span", {
            children: (0, CI.A)(PI, iI.scope)
          }), HI > 0 && (0, NI.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === HI ? PI("achievements:secretsEarnedOne") : PI("achievements:secretsEarnedMany", {
              count: HI.toLocaleString(LI)
            })
          }), qI && (0, NI.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, CI.r)(PI, LI, qI)
          }), (0, NI.jsx)("span", {
            className: EI()("AchievementCabinetShelfCount", {
              Mastered: rI.mastered
            }),
            children: PI("achievements:unlockedCount", {
              unlocked: rI.unlocked,
              total: rI.total
            })
          }), rI.toClaim > 0 && (0, NI.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: hI,
            "aria-label": hI,
            children: rI.toClaim.toLocaleString(LI)
          })]
        }), (0, NI.jsx)(FI.d, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: pI.map((II => {
            const JI = (0, KI.d)(II, gI);
            return (0, NI.jsx)(oI, {
              badge: II,
              rarities: wI,
              picked: II === uI,
              onPick: xI,
              dragProps: kI(II),
              endsIn: null === JI || JI === mI ? null : (0, KI.c)(JI, gI)
            }, II.key)
          }))
        })]
      })
    }

    function SI(II) {
      let {
        groups: JI,
        rarities: iI,
        picked: pI,
        onPick: rI,
        dragProps: mI
      } = II;
      const {
        t: EI,
        selectedLanguage: gI
      } = (0, MI.D)();
      return (0, NI.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, NI.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, NI.jsx)("span", {
            children: EI("achievements:limitedTime")
          })
        }), JI.map((II => {
          var JI;
          let {
            set: wI,
            badges: MI
          } = II;
          return (0, NI.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [wI && (0, NI.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, CI.A)(EI, wI.scope)
            }), (0, NI.jsx)(FI.d, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: MI.map((II => {
                const JI = (0, KI.l)(II.face.definition);
                return (0, NI.jsx)(oI, {
                  badge: II,
                  rarities: iI,
                  picked: II === pI,
                  onPick: rI,
                  dragProps: mI(II),
                  caption: null === JI ? null : (0, CI.f)(gI.code, JI)
                }, II.key)
              }))
            })]
          }, null !== (JI = null === wI || void 0 === wI ? void 0 : wI.scope) && void 0 !== JI ? JI : "")
        }))]
      })
    }
    var TI = iI(45082),
      dI = iI(38638);

    function aI(II) {
      let {
        tabs: JI,
        onPick: iI
      } = II;
      const rI = (0, pI.useRef)(null),
        mI = JI.map((II => II.value)).join(),
        {
          before: gI,
          after: wI
        } = (0, kI.e)(rI, "x", mI),
        MI = (II, JI) => {
          const iI = rI.current,
            pI = II * iI.clientWidth * .75,
            mI = (0, kI.c)(iI, "x", iI.scrollLeft + pI),
            EI = II < 0 ? iI.firstElementChild : iI.lastElementChild;
          (II < 0 ? !mI.before : !mI.after) && EI instanceof HTMLElement && document.activeElement === JI && JI.matches(":focus-visible") && EI.focus({
            preventScroll: !0
          }), iI.scrollBy({
            left: pI,
            behavior: "smooth"
          })
        };
      return (0, NI.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [gI && (0, NI.jsx)(OI, {
          direction: -1,
          onClick: MI
        }), (0, NI.jsx)("div", {
          ref: rI,
          className: EI()("AchievementSetPicker", {
            FadeBefore: gI,
            FadeAfter: wI
          }),
          children: JI.map((II => (0, NI.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: DI.cb,
            onClick: () => {
              iI(II.value)
            },
            children: [(0, NI.jsx)(dI.b, {
              icon: II.icon
            }), II.label]
          }, II.value)))
        }), wI && (0, NI.jsx)(OI, {
          direction: 1,
          onClick: MI
        })]
      })
    }

    function OI(II) {
      let {
        direction: JI,
        onClick: iI
      } = II;
      const {
        t: pI
      } = (0, MI.D)();
      return (0, NI.jsx)("button", {
        type: "button",
        className: EI()("AchievementSetPickerArrow", JI < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": pI(JI < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: II => {
          iI(JI, II.currentTarget)
        },
        children: (0, NI.jsx)(XI.d, {
          name: JI < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var YI = iI(45091),
      RI = iI(45099);
    const QI = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      UI = .6,
      lI = 120,
      vI = "creatorGames";

    function zI(II, JI) {
      return JI.offsetHeight + (parseFloat(getComputedStyle(II).rowGap) || 0)
    }

    function BI(II) {
      let {
        snapshot: JI,
        context: iI,
        openOnKey: mI = null,
        tabsInMenuBar: DI
      } = II;
      const {
        t: LI
      } = (0, MI.D)(), [XI, HI] = (0, pI.useState)(null), qI = (0, pI.useRef)(null), hI = (0, pI.useRef)(null), cI = (0, pI.useRef)(null), nI = (0, pI.useRef)(null), FI = (0, pI.useRef)(null), VI = (0, pI.useRef)(null), bI = (0, KI.r)(JI.shown.sets), WI = (0, pI.useMemo)((() => (0, PI.l)(JI, bI)), [JI, bI]), GI = WI.map((II => II.scope)).join(), jI = void 0 === JI.otherPlayer || null !== iI.saveShowcase, oI = function(II, JI) {
        const [iI, rI] = (0, pI.useState)(null), mI = JI && !1 !== iI, {
          cabinet: EI,
          column: gI,
          showcase: wI,
          shelves: MI
        } = II;
        (0, pI.useLayoutEffect)((() => {
          const II = EI.current,
            JI = gI.current,
            iI = wI.current;
          if (null === II || null === JI || null === iI) return;
          const pI = () => {
            const pI = window.matchMedia(QI).matches ? II.clientHeight * UI : 0;
            rI(JI.clientHeight - pI - zI(JI, iI) >= lI)
          };
          pI();
          const mI = new ResizeObserver(pI);
          return mI.observe(JI), mI.observe(iI), () => {
            mI.disconnect()
          }
        }), [EI, gI, wI, mI]);
        const uI = (0, pI.useRef)(null);
        return (0, pI.useLayoutEffect)((() => {
          if (null === iI) return;
          const II = uI.current;
          if (uI.current = mI, !1 !== II || !mI) return;
          const JI = gI.current,
            pI = wI.current,
            rI = MI.current,
            EI = null === rI || void 0 === rI ? void 0 : rI.querySelector(".AchievementCabinetBadge.Picked");
          if (JI && pI && rI && EI) {
            const II = EI.getBoundingClientRect(),
              iI = rI.getBoundingClientRect().top - II.top;
            iI > 0 && iI < zI(JI, pI) + II.height && (rI.scrollTop -= iI)
          }
        }), [gI, wI, MI, mI, iI]), mI
      }({
        cabinet: FI,
        column: cI,
        showcase: nI,
        shelves: qI
      }, jI && JI.showcase.length > 0), fI = (0, pI.useMemo)((() => (0, KI.f)(JI, bI)), [JI, bI]), {
        after: dI
      } = (0, kI.e)(qI, "y", `${GI}|${oI}|${fI.length>0}`), {
        saveShowcase: OI
      } = iI, BI = (0, yI.g)(), IJ = (0, RI.e)(JI.showcase, OI && !BI ? II => {
        OI(II).catch((II => {
          console.warn("Couldn't save the achievement showcase", II)
        }))
      } : null, qI), JJ = (0, pI.useMemo)((() => WI.map((II => ({
        set: II,
        badges: (0, PI.w)(JI, II, bI),
        summary: (0, sI.w)(JI, II, bI),
        retiresAtMs: (0, KI.p)(II)
      })))), [JI, WI, bI]), iJ = (0, pI.useMemo)((() => [...JJ, ...fI].flatMap((II => II.badges))), [JJ, fI]), [pJ] = (0, pI.useState)((() => null !== mI && (0, PI.h)(iJ, mI) ? mI : null)), [rJ, mJ] = (0, pI.useState)((() => {
        const II = null === pJ ? null : (0, PI.h)(iJ, pJ);
        return null === pJ || null === II || II.face.key === pJ ? null : {
          badgeKey: II.key,
          tierKey: pJ
        }
      })), [EJ, gJ] = (0, pI.useState)(null !== pJ), [wJ, MJ] = (0, pI.useState)((() => ({
        withRecord: JI.hasRecord,
        key: null !== pJ && void 0 !== pJ ? pJ : (0, PI.r)(JI, JJ[0].badges)
      })));
      !wJ.withRecord && JI.hasRecord && MJ({
        withRecord: !0,
        key: null !== pJ && void 0 !== pJ ? pJ : (0, PI.r)(JI, JJ[0].badges)
      }), (0, pI.useEffect)((() => {
        if (null === pJ) return;
        const II = requestAnimationFrame((() => {
          var II;
          const JI = null === (II = qI.current) || void 0 === II ? void 0 : II.querySelector(".AchievementCabinetBadge.Picked");
          null === JI || void 0 === JI || JI.scrollIntoView({
            block: window.matchMedia(QI).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(II)
        }
      }), []);
      const uJ = null !== XI && void 0 !== XI ? XI : wJ.key,
        xJ = null === uJ ? null : (0, PI.h)(iJ, uJ),
        kJ = (0, pI.useCallback)(((II, JI) => {
          HI(II), mJ(null), gJ(!0), null !== JI && window.matchMedia(QI).matches && requestAnimationFrame((() => {
            var II;
            !0 === (null === (II = (0, uI.r)()) || void 0 === II ? void 0 : II.badgePickScrollsOnlyUnderSheet) ? function(II, JI) {
              const iI = null === JI || void 0 === JI ? void 0 : JI.querySelector(".AchievementCabinetDetail");
              if (!JI || !iI) return void console.warn("Achievement cabinet: no sheet to lift the picked badge clear of");
              const pI = JI.getBoundingClientRect().bottom - iI.offsetHeight,
                rI = II.getBoundingClientRect().bottom + 8 - pI;
              var mI;
              rI > 0 && (null === (mI = II.closest(".AchievementCabinetShelves")) || void 0 === mI || mI.scrollBy({
                top: rI,
                behavior: "smooth"
              }))
            }(JI, FI.current) : JI.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        eJ = JJ.map((II => {
          let {
            set: JI,
            summary: iI
          } = II;
          return {
            value: JI.scope,
            icon: iI.mastered ? "crown" : JI.scope === gI.mb ? "user" : "gamepad",
            label: (0, CI.A)(LI, JI.scope)
          }
        }));
      (0, YI.c)(JI).length > 0 && eJ.push({
        value: vI,
        icon: "hammer",
        label: LI("achievements:creatorGames")
      });
      const PJ = (0, eI.c)({
          pages: eJ.map((II => II.value)),
          bodyRef: qI,
          innerRef: hI,
          tabsRef: VI,
          mountedCount: eJ.length,
          lastMounted: null
        }),
        DJ = II => {
          if (II !== vI) {
            var JI, iI;
            const pI = JJ.find((JI => JI.set.scope === II)).badges,
              rI = null !== (JI = (0, PI.n)(pI)) && void 0 !== JI ? JI : null === (iI = pI[0]) || void 0 === iI ? void 0 : iI.key;
            rI && (HI(rI), mJ(null))
          }(0, rI.flushSync)((() => {
            gJ(!1)
          })), PJ.jumpTo(II)
        },
        LJ = jI && (0, NI.jsxs)("div", {
          ...IJ.row(),
          ref: nI,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: wI.e
          }, ((II, iI) => {
            const pI = iI < JI.showcase.length ? (0, sI.g)(JI, JI.showcase[iI]) : null,
              rI = IJ.slot(iI, null !== pI),
              mI = {
                ...rI.props,
                className: EI()("AchievementCabinetShowcaseSlot", {
                  Dragged: rI.dragged,
                  DropTarget: rI.target,
                  DropOver: rI.over
                })
              };
            return pI ? (0, NI.jsx)("button", {
              ...mI,
              type: "button",
              onClick: II => {
                kJ(pI.key, oI ? null : II.currentTarget)
              },
              children: (0, NI.jsx)(ZI.b, {
                scope: pI.scope,
                id: pI.id,
                locked: !1
              })
            }, iI) : (0, NI.jsx)("span", {
              ...mI
            }, iI)
          })), (0, NI.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: LI("achievements:showcaseLabel")
          })]
        });
      return (0, NI.jsxs)("div", {
        ref: FI,
        className: EI()("AchievementCabinetView", {
          SheetOpen: EJ && null !== xJ
        }),
        children: [!DI && (0, NI.jsx)(aI, {
          tabs: eJ,
          onPick: DJ
        }), (0, NI.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, NI.jsxs)("div", {
            ...IJ.off(),
            ref: cI,
            className: "AchievementCabinetShelvesColumn",
            children: [oI && LJ, (0, NI.jsx)("div", {
              ...PJ.scrollerProps,
              ref: qI,
              className: EI()("AchievementCabinetShelves", {
                MoreBelow: dI
              }),
              children: (0, NI.jsxs)("div", {
                ref: hI,
                className: "AchievementCabinetShelvesInner",
                children: [DI && (0, NI.jsx)(xI.c, {
                  tabs: eJ,
                  value: PJ.lit,
                  ariaLabel: LI("achievements:tab"),
                  reselectable: !0,
                  onChange: DJ,
                  rowRef: VI
                }), !oI && LJ, JJ.map((II => {
                  let {
                    set: pI,
                    badges: rI,
                    summary: mI,
                    retiresAtMs: EI
                  } = II;
                  return (0, NI.jsx)(tI, {
                    snapshot: JI,
                    set: pI,
                    badges: rI,
                    summary: mI,
                    retiresAtMs: EI,
                    nowMs: bI,
                    rarities: iI.rarities,
                    picked: xJ,
                    onPick: kJ,
                    dragProps: IJ.shelfBadge,
                    sectionRef: PJ.sectionRef(pI.scope)
                  }, pI.scope)
                })), fI.length > 0 && (0, NI.jsx)(SI, {
                  groups: fI,
                  rarities: iI.rarities,
                  picked: xJ,
                  onPick: kJ,
                  dragProps: IJ.shelfBadge
                }), (0, NI.jsx)("div", {
                  ref: PJ.sectionRef(vI),
                  children: (0, NI.jsx)(TI.e, {
                    snapshot: JI
                  })
                }), (0, NI.jsx)("div", {
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), xJ && (0, NI.jsx)(AI, {
            badge: xJ,
            snapshot: JI,
            context: iI,
            shownKey: (null === rJ || void 0 === rJ ? void 0 : rJ.badgeKey) === xJ.key ? rJ.tierKey : null,
            onShowTier: II => {
              mJ({
                badgeKey: xJ.key,
                tierKey: II
              })
            },
            onClose: () => {
              gJ(!1)
            },
            nowMs: bI
          }, xJ.key)]
        })]
      })
    }
  },
  45015: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(66);

    function rI(II) {
      let {
        pages: JI,
        bodyRef: iI,
        innerRef: rI,
        tabsRef: mI,
        mountedCount: EI,
        lastMounted: gI,
        placeFocused: wI
      } = II;
      const MI = (0, pI.useRef)(new Map),
        [uI, xI] = (0, pI.useState)(null),
        kI = (0, pI.useRef)(uI),
        eI = (0, pI.useRef)(0),
        [PI, DI] = (0, pI.useState)(JI[0]),
        LI = null !== uI && void 0 !== uI ? uI : JI.includes(PI) ? PI : JI[0],
        XI = (0, pI.useRef)(wI);
      XI.current = wI;
      const HI = II => {
          kI.current = II, xI(II)
        },
        qI = II => {
          var JI;
          const pI = iI.current,
            rI = MI.current.get(II);
          void 0 !== rI && (!0 !== (null === (JI = XI.current) || void 0 === JI ? void 0 : JI.call(XI, rI)) && (null === rI.previousElementSibling ? pI.scrollTop = 0 : rI.scrollIntoView({
            block: "start"
          })), eI.current = pI.scrollTop)
        },
        hI = () => {
          null !== kI.current && qI(kI.current)
        },
        ZI = () => {
          const II = iI.current,
            pI = II.getBoundingClientRect().top,
            rI = JI.map((II => {
              var JI, iI;
              return (null !== (JI = null === (iI = MI.current.get(II)) || void 0 === iI ? void 0 : iI.getBoundingClientRect().top) && void 0 !== JI ? JI : 1 / 0) - pI
            })),
            mI = null === gI && II.scrollTop + II.clientHeight >= II.scrollHeight - 1;
          DI(JI[function(II, JI) {
            if (JI) return II.length - 1;
            const iI = II.findLastIndex((II => II <= 1));
            return Math.max(0, iI)
          }(rI, mI)])
        },
        KI = () => {
          null !== kI.current && (HI(null), ZI())
        };
      (0, pI.useLayoutEffect)((() => {
        null === kI.current || JI.includes(kI.current) || KI()
      })), (0, pI.useLayoutEffect)((() => {
        const II = kI.current;
        null !== II && (null === gI || JI.indexOf(gI) < JI.indexOf(II)) && qI(II)
      }), [EI]), (0, pI.useEffect)((() => {
        const II = new ResizeObserver(hI);
        return II.observe(iI.current), II.observe(rI.current), () => {
          II.disconnect()
        }
      }), []);
      const yI = (0, pI.useRef)(new Map);
      return {
        lit: LI,
        held: uI,
        jumpTo: II => {
          HI(II), qI(II)
        },
        placeHeld: hI,
        sectionRef: II => {
          let JI = yI.current.get(II);
          return void 0 === JI && (JI = JI => {
            JI ? MI.current.set(II, JI) : MI.current.delete(II)
          }, yI.current.set(II, JI)), JI
        },
        scrollerProps: {
          onScroll: () => {
            null === kI.current ? ZI() : Math.abs(iI.current.scrollTop - eI.current) > 1 && KI()
          },
          onClick: II => {
            var JI;
            null !== (JI = mI.current) && void 0 !== JI && JI.contains(II.target) || KI()
          },
          onFocus: II => {
            var JI;
            const iI = null === kI.current ? null : MI.current.get(kI.current);
            !iI || iI.contains(II.target) || null !== (JI = mI.current) && void 0 !== JI && JI.contains(II.target) || KI()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);