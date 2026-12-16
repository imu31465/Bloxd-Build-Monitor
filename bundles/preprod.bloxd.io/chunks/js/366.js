export const id = 366;
export const ids = [366];
export const modules = {
  46264: (II, JI, iI) => {
    iI.d(JI, {
      b: () => YI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(42073),
      gI = iI(1566),
      wI = iI(1908),
      MI = iI(7136),
      uI = iI(45023),
      xI = iI(468),
      kI = iI(38350),
      eI = iI(42071),
      PI = iI(1453);
    const DI = (0, pI.memo)((function(II) {
      let {
        badge: JI,
        rarities: iI,
        picked: pI,
        onPick: rI,
        dragProps: EI,
        endsIn: wI = null,
        caption: MI = null
      } = II;
      const {
        t: xI,
        selectedLanguage: DI
      } = (0, gI.D)(), {
        face: LI
      } = JI, XI = JI.tiers.length > 1, HI = iI.get(LI.key), qI = (0, uI.i)(JI), hI = null !== qI, ZI = [(0, eI.G)(xI, LI), ...HI ? [(0, eI.x)(xI, DI.code, HI)] : [], ...hI ? [xI("achievements:toClaimTag")] : [], ...wI ? [(0, eI.r)(xI, DI.code, wI)] : [], ...null !== MI ? [MI] : []].join(" \xb7 ");
      return (0, PI.jsxs)("button", {
        ...EI,
        type: "button",
        className: mI()("AchievementCabinetBadge", {
          Picked: pI,
          ToClaim: hI
        }),
        "aria-pressed": pI,
        title: ZI,
        onClick: II => {
          rI(JI.key, II.currentTarget)
        },
        children: [(0, PI.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, PI.jsx)(kI.b, {
            scope: LI.scope,
            id: LI.id,
            locked: null === LI.unlockedAt,
            hidden: LI.hidden,
            lockBadge: !1
          }), qI && (0, PI.jsx)("span", {
            className: mI()("AchievementCabinetBadgeClaim", {
              Here: qI.here
            })
          }), wI && (0, PI.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, eI.F)(xI, DI.code, wI)
          }), XI && (0, PI.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: JI.tiers.map((II => (0, PI.jsx)("span", {
              className: mI()("AchievementCabinetBadgeTier", {
                Earned: null !== II.unlockedAt,
                ToClaim: II.toClaim
              })
            }, II.key)))
          })]
        }), null !== MI && (0, PI.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: MI
        })]
      })
    }), LI);

    function LI(II, JI) {
      let {
        endsIn: iI = null,
        ...pI
      } = II, {
        endsIn: rI = null,
        ...mI
      } = JI;
      return (0, xI.yd)(pI, mI) && (0, xI.yd)(iI, rI)
    }
    var XI = iI(2008),
      HI = iI(1868),
      qI = iI(45036),
      hI = iI(45045),
      ZI = iI(45049),
      KI = iI(45060),
      yI = iI(45063),
      cI = iI(45066),
      nI = iI(45074),
      CI = iI(1639);

    function FI(II) {
      let {
        badge: JI,
        snapshot: iI,
        context: rI,
        shownKey: EI,
        onShowTier: xI,
        onClose: DI,
        nowMs: LI
      } = II;
      const {
        t: HI,
        selectedLanguage: yI
      } = (0, gI.D)(), cI = (0, uI.z)(JI, EI), FI = (0, uI.s)(JI, cI), WI = null === cI.unlockedAt, GI = (0, eI.l)(HI, cI), jI = WI ? cI : JI.next, oI = null === jI || null === jI.countsIn || jI.hidden ? null : (0, eI.j)(HI, jI.countsIn, jI.scope, jI.countsInMaxPerMinute), fI = rI.rarities.get(cI.key), sI = WI || cI.toClaim ? (0, eI.M)(HI, yI.code, cI.xp) : null, tI = (0, KI.i)(HI, yI.code, cI, LI), SI = (0, pI.useRef)(null), TI = (0, pI.useRef)(null), {
        after: dI
      } = (0, MI.e)(SI, "y", cI.key), aI = (0, pI.useRef)(!0);
      return (0, pI.useEffect)((() => {
        var II;
        null === EI || aI.current || (null === (II = TI.current) || void 0 === II || II.focus());
        aI.current = !1
      }), [EI]), (0, PI.jsxs)(CI.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: SI,
        className: mI()("AchievementCabinetDetail", (0, hI.h)(cI.difficulty), {
          MoreBelow: dI
        }),
        children: [(0, PI.jsx)(XI.Q, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: HI("notifications:close"),
          onClick: DI,
          children: (0, PI.jsx)(wI.d, {
            name: "xmark"
          })
        }), (0, PI.jsxs)("div", {
          ref: TI,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, PI.jsx)(kI.b, {
            className: "AchievementCabinetDetailIcon",
            scope: cI.scope,
            id: cI.id,
            locked: WI,
            hidden: cI.hidden
          }), (0, PI.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, PI.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, eI.G)(HI, cI)
            }), (0, PI.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, PI.jsx)("span", {
                children: (0, eI.A)(HI, cI.scope)
              }), cI.tier && (0, PI.jsx)("span", {
                children: (0, eI.E)(HI, cI.tier)
              }), (0, PI.jsx)(hI.e, {
                difficulty: cI.difficulty
              }), null !== sI && (0, PI.jsx)("span", {
                children: sI
              }), cI.toClaim && (0, PI.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: HI("achievements:toClaimTag")
              }), null !== tI && (0, PI.jsx)("span", {
                children: tI
              })]
            })]
          })]
        }), (GI || null !== oI) && (0, PI.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [GI, null !== oI && (0, PI.jsx)(VI, {
            text: oI
          })]
        }), (0, PI.jsx)(NI, {
          view: cI
        }), fI && (0, PI.jsx)(nI.e, {
          rarity: fI
        }), null !== cI.companion && (0, PI.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, PI.jsx)(wI.d, {
            name: "user-group"
          }), HI("achievements:earnedWith", {
            name: cI.companion
          })]
        }), rI.friends && (0, PI.jsx)(ZI.b, {
          friends: rI.friends,
          achievementKey: cI.key,
          companion: cI.companion
        }), (rI.claims || rI.saveShowcase) && (0, PI.jsxs)("div", {
          className: mI()("AchievementCabinetDetailActions", {
            Hidden: WI
          }),
          children: [rI.claims && (0, PI.jsx)(qI.d, {
            badge: JI,
            claims: rI.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== JI.face.unlockedAt && rI.saveShowcase && (0, PI.jsx)(bI, {
            badge: JI,
            snapshot: iI,
            save: rI.saveShowcase
          })]
        }), FI.length > 0 && (0, PI.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: FI.map((II => (0, PI.jsx)("li", {
            children: (0, PI.jsx)(AI, {
              view: II,
              next: II === JI.next,
              onPick: () => {
                xI(II.key)
              }
            })
          }, II.key)))
        })]
      })
    }

    function NI(II) {
      let {
        view: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, gI.D)();
      return null !== JI.unlockedAt ? (0, PI.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: JI.undated ? iI("achievements:earned") : iI("achievements:unlockedOn", {
          date: (0, eI.b)(pI.code, JI.unlockedAt)
        })
      }) : JI.hidden ? (0, PI.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: iI("achievements:secretProgress")
      }) : JI.progress && (0, PI.jsx)(cI.e, {
        value: JI.progress.value,
        target: JI.progress.target
      })
    }

    function AI(II) {
      let {
        view: JI,
        next: iI,
        onPick: pI
      } = II;
      const {
        t: rI,
        selectedLanguage: EI
      } = (0, gI.D)(), wI = null === JI.unlockedAt, MI = wI ? (0, eI.M)(rI, EI.code, JI.xp) : JI.undated ? rI("achievements:earned") : (0, eI.b)(EI.code, JI.unlockedAt);
      return (0, PI.jsxs)("button", {
        type: "button",
        className: mI()("AchievementCabinetTier", (0, hI.h)(JI.difficulty), {
          Locked: wI,
          Next: iI
        }),
        onClick: pI,
        children: [(0, PI.jsx)(kI.b, {
          scope: JI.scope,
          id: JI.id,
          locked: wI,
          hidden: JI.hidden,
          lockBadge: !1
        }), (0, PI.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, PI.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, PI.jsx)("span", {
              children: (0, eI.G)(rI, JI)
            }), (0, PI.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, PI.jsx)(hI.e, {
                difficulty: JI.difficulty
              }), null !== MI && (0, PI.jsxs)("span", {
                children: [MI, JI.toClaim && (0, PI.jsxs)(PI.Fragment, {
                  children: [" \xb7 ", (0, PI.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: rI("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, PI.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, eI.l)(rI, JI)
          }), iI && (0, PI.jsx)(NI, {
            view: JI
          })]
        })]
      })
    }

    function VI(II) {
      let {
        text: JI
      } = II;
      return (0, PI.jsx)(HI.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, PI.jsx)("div", {
          className: "CircleInfoTooltip",
          children: JI
        }),
        children: (0, PI.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": JI,
          children: (0, PI.jsx)(wI.d, {
            name: "circle-question"
          })
        })
      })
    }

    function bI(II) {
      let {
        badge: JI,
        snapshot: iI,
        save: rI
      } = II;
      const {
        t: mI
      } = (0, gI.D)(), [MI, xI] = (0, pI.useState)(!1), kI = (0, yI.g)(), [eI, DI] = (0, pI.useState)(null), LI = II => (0, uI.b)(JI, II), qI = iI.showcase.some(LI), hI = !qI && iI.showcase.length >= EI.e;
      return (0, PI.jsxs)(PI.Fragment, {
        children: [(0, PI.jsx)(HI.g, {
          tooltipInner: mI("achievements:showcaseFull"),
          hideTooltip: !hI,
          children: (0, PI.jsxs)(XI.V, {
            className: "AchievementCabinetDetailAction",
            active: qI,
            disabled: hI || MI || kI,
            onClick: () => {
              const II = JI.face.key;
              xI(!0), DI(null), rI(qI ? iI.showcase.filter((II => !LI(II))) : [...iI.showcase, II]).catch((JI => {
                console.warn("Couldn't save the achievement showcase", JI), DI(II)
              })).finally((() => {
                xI(!1)
              }))
            },
            children: [(0, PI.jsx)(wI.d, {
              name: "star"
            }), mI(qI ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), eI === JI.face.key && (0, PI.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: mI("achievements:showcaseFailed")
        })]
      })
    }

    function WI(II) {
      let {
        groups: JI,
        rarities: iI,
        picked: pI,
        onPick: rI,
        dragProps: mI
      } = II;
      const {
        t: EI,
        selectedLanguage: wI
      } = (0, gI.D)();
      return (0, PI.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, PI.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, PI.jsx)("span", {
            children: EI("achievements:limitedTime")
          })
        }), JI.map((II => {
          var JI;
          let {
            set: gI,
            badges: MI
          } = II;
          return (0, PI.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [gI && (0, PI.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, eI.A)(EI, gI.scope)
            }), (0, PI.jsx)(CI.d, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: MI.map((II => {
                const JI = (0, KI.l)(II.face.definition);
                return (0, PI.jsx)(DI, {
                  badge: II,
                  rarities: iI,
                  picked: II === pI,
                  onPick: rI,
                  dragProps: mI(II),
                  caption: null === JI ? null : (0, eI.f)(wI.code, JI)
                }, II.key)
              }))
            })]
          }, null !== (JI = null === gI || void 0 === gI ? void 0 : gI.scope) && void 0 !== JI ? JI : "")
        }))]
      })
    }
    var GI = iI(45082),
      jI = iI(45028),
      oI = iI(45091);
    const fI = (0, pI.memo)((function(II) {
      let {
        snapshot: JI,
        sets: iI,
        onPick: rI,
        onCreatorGames: EI
      } = II;
      const {
        t: wI
      } = (0, gI.D)(), uI = (0, oI.c)(JI), xI = (0, pI.useRef)(null), kI = `${iI.map((II=>II.scope)).join()}/${uI.length>0}`, {
        before: DI,
        after: LI
      } = (0, MI.e)(xI, "x", kI), XI = (II, JI) => {
        const iI = xI.current,
          pI = II * iI.clientWidth * .75,
          rI = (0, MI.c)(iI, "x", iI.scrollLeft + pI),
          mI = II < 0 ? iI.firstElementChild : iI.lastElementChild;
        (II < 0 ? !rI.before : !rI.after) && mI instanceof HTMLElement && document.activeElement === JI && JI.matches(":focus-visible") && mI.focus({
          preventScroll: !0
        }), iI.scrollBy({
          left: pI,
          behavior: "smooth"
        })
      };
      return (0, PI.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [DI && (0, PI.jsx)(sI, {
          direction: -1,
          onClick: XI
        }), (0, PI.jsxs)("div", {
          ref: xI,
          className: mI()("AchievementSetPicker", {
            FadeBefore: DI,
            FadeAfter: LI
          }),
          children: [iI.map((II => {
            const iI = (0, jI.w)(JI, II);
            return (0, PI.jsx)(tI, {
              name: (0, eI.A)(wI, II.scope),
              count: wI("achievements:unlockedCount", {
                unlocked: iI.unlocked,
                total: iI.total
              }),
              toClaim: iI.toClaim,
              mastered: iI.mastered,
              onClick: () => {
                rI(II.scope)
              }
            }, II.scope)
          })), uI.length > 0 && (0, PI.jsx)(tI, {
            name: wI("achievements:creatorGames"),
            count: wI("achievements:creatorUnlockedCount", {
              count: uI.reduce(((II, JI) => II + JI.unlocked), 0)
            }),
            mastered: !1,
            onClick: EI
          })]
        }), LI && (0, PI.jsx)(sI, {
          direction: 1,
          onClick: XI
        })]
      })
    }));

    function sI(II) {
      let {
        direction: JI,
        onClick: iI
      } = II;
      const {
        t: pI
      } = (0, gI.D)();
      return (0, PI.jsx)("button", {
        type: "button",
        className: mI()("AchievementSetPickerArrow", JI < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": pI(JI < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: II => {
          iI(JI, II.currentTarget)
        },
        children: (0, PI.jsx)(wI.d, {
          name: JI < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function tI(II) {
      let {
        name: JI,
        count: iI,
        toClaim: pI = 0,
        mastered: rI,
        onClick: EI
      } = II;
      const {
        t: wI,
        selectedLanguage: MI
      } = (0, gI.D)(), uI = wI("achievements:toClaim", {
        count: pI.toLocaleString(MI.code)
      });
      return (0, PI.jsxs)("div", {
        ...(0, XI.fb)({
          focusOnClick: !1
        }),
        className: mI()("AchievementSetPickerChip", {
          Mastered: rI
        }),
        onClick: EI,
        children: [(0, PI.jsx)("span", {
          className: "AchievementSetPickerName",
          children: JI
        }), (0, PI.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: iI
        }), pI > 0 && (0, PI.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: uI,
          "aria-label": uI,
          children: pI.toLocaleString(MI.code)
        })]
      })
    }
    var SI = iI(45099);
    const TI = "(max-width: 600px)",
      dI = .6,
      aI = 120;

    function OI(II, JI) {
      return JI.offsetHeight + (parseFloat(getComputedStyle(II).rowGap) || 0)
    }

    function YI(II) {
      let {
        snapshot: JI,
        context: iI,
        openOnKey: rI = null
      } = II;
      const {
        t: xI,
        selectedLanguage: LI
      } = (0, gI.D)(), [XI, HI] = (0, pI.useState)(null), qI = (0, pI.useRef)(new Map), hI = (0, pI.useRef)(null), ZI = (0, pI.useRef)(null), cI = (0, pI.useRef)(null), nI = (0, pI.useRef)(null), NI = (0, pI.useRef)(null), AI = (0, KI.r)(JI.shown.sets), VI = (0, pI.useMemo)((() => (0, uI.l)(JI, AI)), [JI, AI]), bI = VI.map((II => II.scope)).join(), oI = void 0 === JI.otherPlayer || null !== iI.saveShowcase, sI = function(II, JI) {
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
            const pI = window.matchMedia(TI).matches ? II.clientHeight * dI : 0;
            rI(JI.clientHeight - pI - OI(JI, iI) >= aI)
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
            iI > 0 && iI < OI(JI, pI) + II.height && (rI.scrollTop -= iI)
          }
        }), [gI, wI, MI, mI, iI]), mI
      }({
        cabinet: NI,
        column: cI,
        showcase: nI,
        shelves: ZI
      }, oI && JI.showcase.length > 0), tI = (0, pI.useMemo)((() => (0, KI.f)(JI, AI)), [JI, AI]), {
        after: YI
      } = (0, MI.e)(ZI, "y", `${bI}|${sI}|${tI.length>0}`), {
        saveShowcase: RI
      } = iI, QI = (0, yI.g)(), UI = (0, SI.e)(JI.showcase, RI && !QI ? II => {
        RI(II).catch((II => {
          console.warn("Couldn't save the achievement showcase", II)
        }))
      } : null, ZI), lI = (0, pI.useMemo)((() => VI.map((II => ({
        set: II,
        badges: (0, uI.w)(JI, II, AI),
        mastered: (0, jI.w)(JI, II, AI).mastered,
        retiresAtMs: (0, KI.p)(II)
      })))), [JI, VI, AI]), vI = (0, pI.useMemo)((() => [...lI, ...tI].flatMap((II => II.badges))), [lI, tI]), [zI] = (0, pI.useState)((() => null !== rI && (0, uI.h)(vI, rI) ? rI : null)), [BI, IJ] = (0, pI.useState)((() => {
        const II = null === zI ? null : (0, uI.h)(vI, zI);
        return null === zI || null === II || II.face.key === zI ? null : {
          badgeKey: II.key,
          tierKey: zI
        }
      })), [JJ, iJ] = (0, pI.useState)(null !== zI), [pJ, rJ] = (0, pI.useState)((() => ({
        withRecord: JI.hasRecord,
        key: null !== zI && void 0 !== zI ? zI : (0, uI.r)(JI, lI[0].badges)
      })));
      !pJ.withRecord && JI.hasRecord && rJ({
        withRecord: !0,
        key: null !== zI && void 0 !== zI ? zI : (0, uI.r)(JI, lI[0].badges)
      }), (0, pI.useEffect)((() => {
        if (null === zI) return;
        const II = requestAnimationFrame((() => {
          var II;
          const JI = null === (II = ZI.current) || void 0 === II ? void 0 : II.querySelector(".AchievementCabinetBadge.Picked");
          null === JI || void 0 === JI || JI.scrollIntoView({
            block: window.matchMedia(TI).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(II)
        }
      }), []);
      const mJ = null !== XI && void 0 !== XI ? XI : pJ.key,
        EJ = null === mJ ? null : (0, uI.h)(vI, mJ),
        gJ = (0, pI.useCallback)(((II, JI) => {
          HI(II), IJ(null), iJ(!0), null !== JI && window.matchMedia(TI).matches && requestAnimationFrame((() => {
            JI.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        wJ = (0, pI.useCallback)((II => {
          var JI, iI, pI;
          const rI = lI.find((JI => JI.set.scope === II)).badges,
            mI = null !== (JI = (0, uI.n)(rI)) && void 0 !== JI ? JI : null === (iI = rI[0]) || void 0 === iI ? void 0 : iI.key;
          mI && (HI(mI), IJ(null)), iJ(!1), null === (pI = qI.current.get(II)) || void 0 === pI || pI.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), [lI]),
        MJ = (0, pI.useCallback)((() => {
          var II;
          iJ(!1), null === (II = hI.current) || void 0 === II || II.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), []),
        uJ = oI && (0, PI.jsxs)("div", {
          ...UI.row(),
          ref: nI,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: EI.e
          }, ((II, iI) => {
            const pI = iI < JI.showcase.length ? (0, jI.g)(JI, JI.showcase[iI]) : null,
              rI = UI.slot(iI, null !== pI),
              EI = {
                ...rI.props,
                className: mI()("AchievementCabinetShowcaseSlot", {
                  Dragged: rI.dragged,
                  DropTarget: rI.target,
                  DropOver: rI.over
                })
              };
            return pI ? (0, PI.jsx)("button", {
              ...EI,
              type: "button",
              onClick: II => {
                gJ(pI.key, sI ? null : II.currentTarget)
              },
              children: (0, PI.jsx)(kI.b, {
                scope: pI.scope,
                id: pI.id,
                locked: !1
              })
            }, iI) : (0, PI.jsx)("span", {
              ...EI
            }, iI)
          })), (0, PI.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: xI("achievements:showcaseLabel")
          })]
        });
      return (0, PI.jsxs)("div", {
        ref: NI,
        className: mI()("AchievementCabinetView", {
          SheetOpen: JJ && null !== EJ
        }),
        children: [(0, PI.jsx)(fI, {
          snapshot: JI,
          sets: VI,
          onPick: wJ,
          onCreatorGames: MJ
        }), (0, PI.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, PI.jsxs)("div", {
            ...UI.off(),
            ref: cI,
            className: "AchievementCabinetShelvesColumn",
            children: [sI && uJ, (0, PI.jsxs)("div", {
              ref: ZI,
              className: mI()("AchievementCabinetShelves", {
                MoreBelow: YI
              }),
              children: [!sI && uJ, lI.map((II => {
                let {
                  set: pI,
                  badges: rI,
                  mastered: mI,
                  retiresAtMs: EI
                } = II;
                const gI = (0, jI.r)(JI, pI.scope),
                  MI = null === EI || mI ? null : (0, KI.c)(EI, AI);
                return (0, PI.jsxs)("section", {
                  ref: II => {
                    II ? qI.current.set(pI.scope, II) : qI.current.delete(pI.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, PI.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [mI && (0, PI.jsx)(wI.d, {
                      name: "crown"
                    }), (0, PI.jsx)("span", {
                      children: (0, eI.A)(xI, pI.scope)
                    }), gI > 0 && (0, PI.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === gI ? xI("achievements:secretsEarnedOne") : xI("achievements:secretsEarnedMany", {
                        count: gI.toLocaleString(LI.code)
                      })
                    }), MI && (0, PI.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, eI.r)(xI, LI.code, MI)
                    })]
                  }), (0, PI.jsx)(CI.d, {
                    level: 3,
                    surface: "panel",
                    className: "AchievementCabinetShelfItems",
                    children: rI.map((II => {
                      const JI = (0, KI.d)(II, AI);
                      return (0, PI.jsx)(DI, {
                        badge: II,
                        rarities: iI.rarities,
                        picked: II === EJ,
                        onPick: gJ,
                        dragProps: UI.shelfBadge(II),
                        endsIn: null === JI || JI === EI ? null : (0, KI.c)(JI, AI)
                      }, II.key)
                    }))
                  })]
                }, pI.scope)
              })), tI.length > 0 && (0, PI.jsx)(WI, {
                groups: tI,
                rarities: iI.rarities,
                picked: EJ,
                onPick: gJ,
                dragProps: UI.shelfBadge
              }), (0, PI.jsx)("div", {
                ref: hI,
                children: (0, PI.jsx)(GI.e, {
                  snapshot: JI
                })
              }), (0, PI.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), EJ && (0, PI.jsx)(FI, {
            badge: EJ,
            snapshot: JI,
            context: iI,
            shownKey: (null === BI || void 0 === BI ? void 0 : BI.badgeKey) === EJ.key ? BI.tierKey : null,
            onShowTier: II => {
              IJ({
                badgeKey: EJ.key,
                tierKey: II
              })
            },
            onClose: () => {
              iJ(!1)
            },
            nowMs: AI
          }, EJ.key)]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);