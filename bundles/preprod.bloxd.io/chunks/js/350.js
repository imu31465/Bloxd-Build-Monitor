export const id = 350;
export const ids = [350];
export const modules = {
  44607: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => AD
    });
    var kD = FD(66),
      sD = FD(84),
      UD = FD(1319),
      xD = FD.n(UD),
      dD = FD(4323),
      uD = FD(41676),
      pD = FD(1447),
      zD = FD(2458),
      jD = FD(38277),
      tD = FD(6797),
      eD = FD(44609),
      yD = FD(44616),
      hD = FD(1862),
      rD = FD(1761),
      GD = FD(1788),
      BD = FD(44632),
      LD = FD(44634),
      SD = FD(44637),
      fD = FD(12636),
      nD = FD(44647),
      qD = FD(44652),
      ID = FD(44657),
      cD = FD(44665),
      CD = FD(41669),
      ZD = FD(1530),
      VD = FD(1349);

    function bD(DD) {
      let {
        badge: JD,
        snapshot: FD,
        context: sD,
        shownKey: UD,
        onShowTier: dD,
        onClose: uD,
        nowMs: zD
      } = DD;
      const {
        t: jD,
        selectedLanguage: eD
      } = (0, pD.I)(), rD = (0, yD.A)(JD, UD), qD = (0, yD.t)(JD, rD), ID = null === rD.unlockedAt, bD = (0, CD.k)(jD, rD), ED = ID ? rD : JD.next, YD = null === ED || null === ED.countsIn || ED.hidden ? null : (0, CD.g)(jD, ED.countsIn, ED.scope, ED.countsInMaxPerMinute), MD = sD.rarities.get(rD.key), ND = ID || rD.toClaim ? (0, CD.S)(jD, eD.code, rD.xp) : null, aD = (0, nD.l)(jD, eD.code, rD, zD), RD = (0, kD.useRef)(null), HD = (0, kD.useRef)(null), {
        after: oD
      } = (0, tD.f)(RD, "y", rD.key), gD = (0, kD.useRef)(!0);
      return (0, kD.useEffect)((() => {
        var DD;
        null === UD || gD.current || (null === (DD = HD.current) || void 0 === DD || DD.focus());
        gD.current = !1
      }), [UD]), (0, VD.jsxs)(ZD.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: RD,
        className: xD()("AchievementCabinetDetail", (0, LD.h)(rD.difficulty), {
          MoreBelow: oD
        }),
        children: [(0, VD.jsx)(hD.S, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: jD("notifications:close"),
          onClick: uD,
          children: (0, VD.jsx)(GD.e, {
            name: "xmark"
          })
        }), (0, VD.jsxs)("div", {
          ref: HD,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, VD.jsx)(fD.d, {
            className: "AchievementCabinetDetailIcon",
            scope: rD.scope,
            id: rD.id,
            locked: ID,
            hidden: rD.hidden
          }), (0, VD.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, VD.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, CD.E)(jD, rD)
            }), (0, VD.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, VD.jsx)("span", {
                children: (0, CD.u)(jD, rD.scope)
              }), rD.tier && (0, VD.jsx)("span", {
                children: (0, CD.x)(jD, rD.tier)
              }), (0, VD.jsx)(LD.d, {
                difficulty: rD.difficulty
              }), null !== ND && (0, VD.jsx)("span", {
                children: ND
              }), rD.toClaim && (0, VD.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: jD("achievements:toClaimTag")
              }), null !== aD && (0, VD.jsx)("span", {
                children: aD
              })]
            })]
          })]
        }), (bD || null !== YD) && (0, VD.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [bD, null !== YD && (0, VD.jsx)(mD, {
            text: YD
          })]
        }), (0, VD.jsx)(TD, {
          view: rD
        }), MD && (0, VD.jsx)(cD.b, {
          rarity: MD
        }), null !== rD.companion && (0, VD.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, VD.jsx)(GD.e, {
            name: "user-group"
          }), jD("achievements:earnedWith", {
            name: rD.companion
          })]
        }), sD.friends && (0, VD.jsx)(SD.d, {
          friends: sD.friends,
          achievementKey: rD.key,
          companion: rD.companion
        }), (sD.claims || sD.saveShowcase) && (0, VD.jsxs)("div", {
          className: xD()("AchievementCabinetDetailActions", {
            Hidden: ID
          }),
          children: [sD.claims && (0, VD.jsx)(BD.e, {
            badge: JD,
            claims: sD.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== JD.face.unlockedAt && sD.saveShowcase && (0, VD.jsx)(KD, {
            badge: JD,
            snapshot: FD,
            save: sD.saveShowcase
          })]
        }), qD.length > 0 && (0, VD.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: qD.map((DD => (0, VD.jsx)("li", {
            children: (0, VD.jsx)(iD, {
              view: DD,
              next: DD === JD.next,
              onPick: () => {
                dD(DD.key)
              }
            })
          }, DD.key)))
        })]
      })
    }

    function TD(DD) {
      let {
        view: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, pD.I)();
      return null !== JD.unlockedAt ? (0, VD.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: JD.undated ? FD("achievements:earned") : FD("achievements:unlockedOn", {
          date: (0, CD.c)(kD.code, JD.unlockedAt)
        })
      }) : JD.hidden ? (0, VD.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: FD("achievements:secretProgress")
      }) : JD.progress && (0, VD.jsx)(ID.c, {
        value: JD.progress.value,
        target: JD.progress.target
      })
    }

    function iD(DD) {
      let {
        view: JD,
        next: FD,
        onPick: kD
      } = DD;
      const {
        t: sD,
        selectedLanguage: UD
      } = (0, pD.I)(), dD = null === JD.unlockedAt, uD = dD ? (0, CD.S)(sD, UD.code, JD.xp) : JD.undated ? sD("achievements:earned") : (0, CD.c)(UD.code, JD.unlockedAt);
      return (0, VD.jsxs)("button", {
        type: "button",
        className: xD()("AchievementCabinetTier", (0, LD.h)(JD.difficulty), {
          Locked: dD,
          Next: FD
        }),
        onClick: kD,
        children: [(0, VD.jsx)(fD.d, {
          scope: JD.scope,
          id: JD.id,
          locked: dD,
          hidden: JD.hidden,
          lockBadge: !1
        }), (0, VD.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, VD.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, VD.jsx)("span", {
              children: (0, CD.E)(sD, JD)
            }), (0, VD.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, VD.jsx)(LD.d, {
                difficulty: JD.difficulty
              }), null !== uD && (0, VD.jsxs)("span", {
                children: [uD, JD.toClaim && (0, VD.jsxs)(VD.Fragment, {
                  children: [" \xb7 ", (0, VD.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: sD("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, VD.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, CD.k)(sD, JD)
          }), FD && (0, VD.jsx)(TD, {
            view: JD
          })]
        })]
      })
    }

    function mD(DD) {
      let {
        text: JD
      } = DD;
      return (0, VD.jsx)(rD.f, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, VD.jsx)("div", {
          className: "CircleInfoTooltip",
          children: JD
        }),
        children: (0, VD.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": JD,
          children: (0, VD.jsx)(GD.e, {
            name: "circle-question"
          })
        })
      })
    }

    function KD(DD) {
      let {
        badge: JD,
        snapshot: FD,
        save: sD
      } = DD;
      const {
        t: UD
      } = (0, pD.I)(), [xD, dD] = (0, kD.useState)(!1), zD = (0, qD.f)(), [jD, tD] = (0, kD.useState)(null), eD = DD => (0, yD.c)(JD, DD), BD = FD.showcase.some(eD), LD = !BD && FD.showcase.length >= uD.h;
      return (0, VD.jsxs)(VD.Fragment, {
        children: [(0, VD.jsx)(rD.f, {
          tooltipInner: UD("achievements:showcaseFull"),
          hideTooltip: !LD,
          children: (0, VD.jsxs)(hD.X, {
            className: "AchievementCabinetDetailAction",
            active: BD,
            disabled: LD || xD || zD,
            onClick: () => {
              const DD = JD.face.key;
              dD(!0), tD(null), sD(BD ? FD.showcase.filter((DD => !eD(DD))) : [...FD.showcase, DD]).catch((JD => {
                console.warn("Couldn't save the achievement showcase", JD), tD(DD)
              })).finally((() => {
                dD(!1)
              }))
            },
            children: [(0, VD.jsx)(GD.e, {
              name: "star"
            }), UD(BD ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), jD === JD.face.key && (0, VD.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: UD("achievements:showcaseFailed")
        })]
      })
    }
    var ED = FD(424);
    const YD = (0, kD.memo)((function(DD) {
      let {
        badge: JD,
        rarities: FD,
        picked: kD,
        onPick: sD,
        dragProps: UD,
        endsIn: dD = null,
        caption: uD = null
      } = DD;
      const {
        t: zD,
        selectedLanguage: jD
      } = (0, pD.I)(), {
        face: tD
      } = JD, eD = JD.tiers.length > 1, hD = FD.get(tD.key), rD = (0, yD.l)(JD), GD = null !== rD, BD = [(0, CD.E)(zD, tD), ...hD ? [(0, CD.t)(zD, jD.code, hD)] : [], ...GD ? [zD("achievements:toClaimTag")] : [], ...dD ? [(0, CD.n)(zD, jD.code, dD)] : [], ...null !== uD ? [uD] : []].join(" \xb7 ");
      return (0, VD.jsxs)("button", {
        ...UD,
        type: "button",
        className: xD()("AchievementCabinetBadge", {
          Picked: kD,
          ToClaim: GD
        }),
        "aria-pressed": kD,
        title: BD,
        onClick: DD => {
          sD(JD.key, DD.currentTarget)
        },
        children: [(0, VD.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, VD.jsx)(fD.d, {
            scope: tD.scope,
            id: tD.id,
            locked: null === tD.unlockedAt,
            hidden: tD.hidden,
            lockBadge: !1
          }), rD && (0, VD.jsx)("span", {
            className: xD()("AchievementCabinetBadgeClaim", {
              Here: rD.here
            })
          }), dD && (0, VD.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, CD.A)(zD, jD.code, dD)
          }), eD && (0, VD.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: JD.tiers.map((DD => (0, VD.jsx)("span", {
              className: xD()("AchievementCabinetBadgeTier", {
                Earned: null !== DD.unlockedAt,
                ToClaim: DD.toClaim
              })
            }, DD.key)))
          })]
        }), null !== uD && (0, VD.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: uD
        })]
      })
    }), MD);

    function MD(DD, JD) {
      let {
        endsIn: FD = null,
        ...kD
      } = DD, {
        endsIn: sD = null,
        ...UD
      } = JD;
      return (0, ED.Ed)(kD, UD) && (0, ED.Ed)(FD, sD)
    }
    var ND = FD(44625);

    function aD(DD) {
      let {
        snapshot: JD,
        set: FD,
        badges: kD,
        summary: sD,
        retiresAtMs: UD,
        nowMs: dD,
        rarities: uD,
        picked: zD,
        onPick: jD,
        dragProps: tD,
        sectionRef: eD
      } = DD;
      const {
        t: yD,
        selectedLanguage: hD
      } = (0, pD.I)(), rD = hD.code, BD = (0, ND.s)(JD, FD.scope), LD = null === UD || sD.mastered ? null : (0, nD.b)(UD, dD), SD = yD("achievements:toClaim", {
        count: sD.toClaim.toLocaleString(rD)
      });
      return (0, VD.jsxs)("section", {
        ref: eD,
        className: "AchievementCabinetShelf",
        children: [(0, VD.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [sD.mastered && (0, VD.jsx)(GD.e, {
            name: "crown"
          }), (0, VD.jsx)("span", {
            children: (0, CD.u)(yD, FD.scope)
          }), BD > 0 && (0, VD.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === BD ? yD("achievements:secretsEarnedOne") : yD("achievements:secretsEarnedMany", {
              count: BD.toLocaleString(rD)
            })
          }), LD && (0, VD.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, CD.n)(yD, rD, LD)
          }), (0, VD.jsx)("span", {
            className: xD()("AchievementCabinetShelfCount", {
              Mastered: sD.mastered
            }),
            children: yD("achievements:unlockedCount", {
              unlocked: sD.unlocked,
              total: sD.total
            })
          }), sD.toClaim > 0 && (0, VD.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: SD,
            "aria-label": SD,
            children: sD.toClaim.toLocaleString(rD)
          })]
        }), (0, VD.jsx)(ZD.e, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: kD.map((DD => {
            const JD = (0, nD.e)(DD, dD);
            return (0, VD.jsx)(YD, {
              badge: DD,
              rarities: uD,
              picked: DD === zD,
              onPick: jD,
              dragProps: tD(DD),
              endsIn: null === JD || JD === UD ? null : (0, nD.b)(JD, dD)
            }, DD.key)
          }))
        })]
      })
    }

    function RD(DD) {
      let {
        groups: JD,
        rarities: FD,
        picked: kD,
        onPick: sD,
        dragProps: UD
      } = DD;
      const {
        t: xD,
        selectedLanguage: dD
      } = (0, pD.I)();
      return (0, VD.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, VD.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, VD.jsx)("span", {
            children: xD("achievements:limitedTime")
          })
        }), JD.map((DD => {
          var JD;
          let {
            set: uD,
            badges: pD
          } = DD;
          return (0, VD.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [uD && (0, VD.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, CD.u)(xD, uD.scope)
            }), (0, VD.jsx)(ZD.e, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: pD.map((DD => {
                const JD = (0, nD.m)(DD.face.definition);
                return (0, VD.jsx)(YD, {
                  badge: DD,
                  rarities: FD,
                  picked: DD === kD,
                  onPick: sD,
                  dragProps: UD(DD),
                  caption: null === JD ? null : (0, CD.f)(dD.code, JD)
                }, DD.key)
              }))
            })]
          }, null !== (JD = null === uD || void 0 === uD ? void 0 : uD.scope) && void 0 !== JD ? JD : "")
        }))]
      })
    }
    var HD = FD(44670),
      oD = FD(38283);

    function gD(DD) {
      let {
        tabs: JD,
        onPick: FD
      } = DD;
      const sD = (0, kD.useRef)(null),
        UD = JD.map((DD => DD.value)).join(),
        {
          before: dD,
          after: uD
        } = (0, tD.f)(sD, "x", UD),
        pD = (DD, JD) => {
          const FD = sD.current,
            kD = DD * FD.clientWidth * .75,
            UD = (0, tD.c)(FD, "x", FD.scrollLeft + kD),
            xD = DD < 0 ? FD.firstElementChild : FD.lastElementChild;
          (DD < 0 ? !UD.before : !UD.after) && xD instanceof HTMLElement && document.activeElement === JD && JD.matches(":focus-visible") && xD.focus({
            preventScroll: !0
          }), FD.scrollBy({
            left: kD,
            behavior: "smooth"
          })
        };
      return (0, VD.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [dD && (0, VD.jsx)(vD, {
          direction: -1,
          onClick: pD
        }), (0, VD.jsx)("div", {
          ref: sD,
          className: xD()("AchievementSetPicker", {
            FadeBefore: dD,
            FadeAfter: uD
          }),
          children: JD.map((DD => (0, VD.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: hD.eb,
            onClick: () => {
              FD(DD.value)
            },
            children: [(0, VD.jsx)(oD.b, {
              icon: DD.icon
            }), DD.label]
          }, DD.value)))
        }), uD && (0, VD.jsx)(vD, {
          direction: 1,
          onClick: pD
        })]
      })
    }

    function vD(DD) {
      let {
        direction: JD,
        onClick: FD
      } = DD;
      const {
        t: kD
      } = (0, pD.I)();
      return (0, VD.jsx)("button", {
        type: "button",
        className: xD()("AchievementSetPickerArrow", JD < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": kD(JD < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: DD => {
          FD(JD, DD.currentTarget)
        },
        children: (0, VD.jsx)(GD.e, {
          name: JD < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var PD = FD(44685),
      lD = FD(44688);
    const OD = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      QD = .6,
      XD = 120,
      wD = "creatorGames";

    function WD(DD, JD) {
      return JD.offsetHeight + (parseFloat(getComputedStyle(DD).rowGap) || 0)
    }

    function AD(DD) {
      let {
        snapshot: JD,
        context: FD,
        openOnKey: UD = null,
        tabsInMenuBar: hD
      } = DD;
      const {
        t: rD
      } = (0, pD.I)(), [GD, BD] = (0, kD.useState)(null), LD = (0, kD.useRef)(null), SD = (0, kD.useRef)(null), ID = (0, kD.useRef)(null), cD = (0, kD.useRef)(null), ZD = (0, kD.useRef)(null), TD = (0, kD.useRef)(null), iD = (0, nD.r)(JD.shown.sets), mD = (0, kD.useMemo)((() => (0, yD.m)(JD, iD)), [JD, iD]), KD = mD.map((DD => DD.scope)).join(), ED = void 0 === JD.otherPlayer || null !== FD.saveShowcase, YD = function(DD, JD) {
        const [FD, sD] = (0, kD.useState)(null), UD = JD && !1 !== FD, {
          cabinet: xD,
          column: dD,
          showcase: uD,
          shelves: pD
        } = DD;
        (0, kD.useLayoutEffect)((() => {
          const DD = xD.current,
            JD = dD.current,
            FD = uD.current;
          if (null === DD || null === JD || null === FD) return;
          const kD = () => {
            const kD = window.matchMedia(OD).matches ? DD.clientHeight * QD : 0;
            sD(JD.clientHeight - kD - WD(JD, FD) >= XD)
          };
          kD();
          const UD = new ResizeObserver(kD);
          return UD.observe(JD), UD.observe(FD), () => {
            UD.disconnect()
          }
        }), [xD, dD, uD, UD]);
        const zD = (0, kD.useRef)(null);
        return (0, kD.useLayoutEffect)((() => {
          if (null === FD) return;
          const DD = zD.current;
          if (zD.current = UD, !1 !== DD || !UD) return;
          const JD = dD.current,
            kD = uD.current,
            sD = pD.current,
            xD = null === sD || void 0 === sD ? void 0 : sD.querySelector(".AchievementCabinetBadge.Picked");
          if (JD && kD && sD && xD) {
            const DD = xD.getBoundingClientRect(),
              FD = sD.getBoundingClientRect().top - DD.top;
            FD > 0 && FD < WD(JD, kD) + DD.height && (sD.scrollTop -= FD)
          }
        }), [dD, uD, pD, UD, FD]), UD
      }({
        cabinet: ZD,
        column: ID,
        showcase: cD,
        shelves: LD
      }, ED && JD.showcase.length > 0), MD = (0, kD.useMemo)((() => (0, nD.i)(JD, iD)), [JD, iD]), {
        after: oD
      } = (0, tD.f)(LD, "y", `${KD}|${YD}|${MD.length>0}`), {
        saveShowcase: vD
      } = FD, AD = (0, qD.f)(), DJ = (0, lD.c)(JD.showcase, vD && !AD ? DD => {
        vD(DD).catch((DD => {
          console.warn("Couldn't save the achievement showcase", DD)
        }))
      } : null, LD), JJ = (0, kD.useMemo)((() => mD.map((DD => ({
        set: DD,
        badges: (0, yD.x)(JD, DD, iD),
        summary: (0, ND.x)(JD, DD, iD),
        retiresAtMs: (0, nD.q)(DD)
      })))), [JD, mD, iD]), FJ = (0, kD.useMemo)((() => [...JJ, ...MD].flatMap((DD => DD.badges))), [JJ, MD]), [kJ] = (0, kD.useState)((() => null !== UD && (0, yD.j)(FJ, UD) ? UD : null)), [sJ, UJ] = (0, kD.useState)((() => {
        const DD = null === kJ ? null : (0, yD.j)(FJ, kJ);
        return null === kJ || null === DD || DD.face.key === kJ ? null : {
          badgeKey: DD.key,
          tierKey: kJ
        }
      })), [xJ, dJ] = (0, kD.useState)(null !== kJ), [uJ, pJ] = (0, kD.useState)((() => ({
        withRecord: JD.hasRecord,
        key: null !== kJ && void 0 !== kJ ? kJ : (0, yD.r)(JD, JJ[0].badges)
      })));
      !uJ.withRecord && JD.hasRecord && pJ({
        withRecord: !0,
        key: null !== kJ && void 0 !== kJ ? kJ : (0, yD.r)(JD, JJ[0].badges)
      }), (0, kD.useEffect)((() => {
        if (null === kJ) return;
        const DD = requestAnimationFrame((() => {
          var DD;
          const JD = null === (DD = LD.current) || void 0 === DD ? void 0 : DD.querySelector(".AchievementCabinetBadge.Picked");
          null === JD || void 0 === JD || JD.scrollIntoView({
            block: window.matchMedia(OD).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(DD)
        }
      }), []);
      const zJ = null !== GD && void 0 !== GD ? GD : uJ.key,
        jJ = null === zJ ? null : (0, yD.j)(FJ, zJ),
        tJ = (0, kD.useCallback)(((DD, JD) => {
          BD(DD), UJ(null), dJ(!0), null !== JD && window.matchMedia(OD).matches && requestAnimationFrame((() => {
            var DD;
            !0 === (null === (DD = (0, zD.g)()) || void 0 === DD ? void 0 : DD.badgePickScrollsOnlyUnderSheet) ? function(DD, JD) {
              const FD = null === JD || void 0 === JD ? void 0 : JD.querySelector(".AchievementCabinetDetail");
              if (!JD || !FD) return void console.warn("Achievement cabinet: no sheet to lift the picked badge clear of");
              const kD = JD.getBoundingClientRect().bottom - FD.offsetHeight,
                sD = DD.getBoundingClientRect().bottom + 8 - kD;
              var UD;
              sD > 0 && (null === (UD = DD.closest(".AchievementCabinetShelves")) || void 0 === UD || UD.scrollBy({
                top: sD,
                behavior: "smooth"
              }))
            }(JD, ZD.current) : JD.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        eJ = JJ.map((DD => {
          let {
            set: JD,
            summary: FD
          } = DD;
          return {
            value: JD.scope,
            icon: FD.mastered ? "crown" : JD.scope === dD.W ? "user" : "gamepad",
            label: (0, CD.u)(rD, JD.scope)
          }
        }));
      (0, PD.e)(JD).length > 0 && eJ.push({
        value: wD,
        icon: "hammer",
        label: rD("achievements:creatorGames")
      });
      const yJ = (0, eD.b)({
          pages: eJ.map((DD => DD.value)),
          bodyRef: LD,
          innerRef: SD,
          tabsRef: TD,
          mountedCount: eJ.length,
          lastMounted: null
        }),
        hJ = DD => {
          if (DD !== wD) {
            var JD, FD;
            const kD = JJ.find((JD => JD.set.scope === DD)).badges,
              sD = null !== (JD = (0, yD.n)(kD)) && void 0 !== JD ? JD : null === (FD = kD[0]) || void 0 === FD ? void 0 : FD.key;
            sD && (BD(sD), UJ(null))
          }(0, sD.flushSync)((() => {
            dJ(!1)
          })), yJ.jumpTo(DD)
        },
        rJ = ED && (0, VD.jsxs)("div", {
          ...DJ.row(),
          ref: cD,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: uD.h
          }, ((DD, FD) => {
            const kD = FD < JD.showcase.length ? (0, ND.i)(JD, JD.showcase[FD]) : null,
              sD = DJ.slot(FD, null !== kD),
              UD = {
                ...sD.props,
                className: xD()("AchievementCabinetShowcaseSlot", {
                  Dragged: sD.dragged,
                  DropTarget: sD.target,
                  DropOver: sD.over
                })
              };
            return kD ? (0, VD.jsx)("button", {
              ...UD,
              type: "button",
              onClick: DD => {
                tJ(kD.key, YD ? null : DD.currentTarget)
              },
              children: (0, VD.jsx)(fD.d, {
                scope: kD.scope,
                id: kD.id,
                locked: !1
              })
            }, FD) : (0, VD.jsx)("span", {
              ...UD
            }, FD)
          })), (0, VD.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: rD("achievements:showcaseLabel")
          })]
        });
      return (0, VD.jsxs)("div", {
        ref: ZD,
        className: xD()("AchievementCabinetView", {
          SheetOpen: xJ && null !== jJ
        }),
        children: [!hD && (0, VD.jsx)(gD, {
          tabs: eJ,
          onPick: hJ
        }), (0, VD.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, VD.jsxs)("div", {
            ...DJ.off(),
            ref: ID,
            className: "AchievementCabinetShelvesColumn",
            children: [YD && rJ, (0, VD.jsx)("div", {
              ...yJ.scrollerProps,
              ref: LD,
              className: xD()("AchievementCabinetShelves", {
                MoreBelow: oD
              }),
              children: (0, VD.jsxs)("div", {
                ref: SD,
                className: "AchievementCabinetShelvesInner",
                children: [hD && (0, VD.jsx)(jD.b, {
                  tabs: eJ,
                  value: yJ.lit,
                  ariaLabel: rD("achievements:tab"),
                  reselectable: !0,
                  onChange: hJ,
                  rowRef: TD
                }), !YD && rJ, JJ.map((DD => {
                  let {
                    set: kD,
                    badges: sD,
                    summary: UD,
                    retiresAtMs: xD
                  } = DD;
                  return (0, VD.jsx)(aD, {
                    snapshot: JD,
                    set: kD,
                    badges: sD,
                    summary: UD,
                    retiresAtMs: xD,
                    nowMs: iD,
                    rarities: FD.rarities,
                    picked: jJ,
                    onPick: tJ,
                    dragProps: DJ.shelfBadge,
                    sectionRef: yJ.sectionRef(kD.scope)
                  }, kD.scope)
                })), MD.length > 0 && (0, VD.jsx)(RD, {
                  groups: MD,
                  rarities: FD.rarities,
                  picked: jJ,
                  onPick: tJ,
                  dragProps: DJ.shelfBadge
                }), (0, VD.jsx)("div", {
                  ref: yJ.sectionRef(wD),
                  children: (0, VD.jsx)(HD.d, {
                    snapshot: JD
                  })
                }), (0, VD.jsx)("div", {
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), jJ && (0, VD.jsx)(bD, {
            badge: jJ,
            snapshot: JD,
            context: FD,
            shownKey: (null === sJ || void 0 === sJ ? void 0 : sJ.badgeKey) === jJ.key ? sJ.tierKey : null,
            onShowTier: DD => {
              UJ({
                badgeKey: jJ.key,
                tierKey: DD
              })
            },
            onClose: () => {
              dJ(!1)
            },
            nowMs: iD
          }, jJ.key)]
        })]
      })
    }
  },
  44609: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(66);

    function sD(DD) {
      let {
        pages: JD,
        bodyRef: FD,
        innerRef: sD,
        tabsRef: UD,
        mountedCount: xD,
        lastMounted: dD,
        placeFocused: uD
      } = DD;
      const pD = (0, kD.useRef)(new Map),
        [zD, jD] = (0, kD.useState)(null),
        tD = (0, kD.useRef)(zD),
        eD = (0, kD.useRef)(0),
        [yD, hD] = (0, kD.useState)(JD[0]),
        rD = null !== zD && void 0 !== zD ? zD : JD.includes(yD) ? yD : JD[0],
        GD = (0, kD.useRef)(uD);
      GD.current = uD;
      const BD = DD => {
          tD.current = DD, jD(DD)
        },
        LD = DD => {
          var JD;
          const kD = FD.current,
            sD = pD.current.get(DD);
          void 0 !== sD && (!0 !== (null === (JD = GD.current) || void 0 === JD ? void 0 : JD.call(GD, sD)) && (null === sD.previousElementSibling ? kD.scrollTop = 0 : sD.scrollIntoView({
            block: "start"
          })), eD.current = kD.scrollTop)
        },
        SD = () => {
          null !== tD.current && LD(tD.current)
        },
        fD = () => {
          const DD = FD.current,
            kD = DD.getBoundingClientRect().top,
            sD = JD.map((DD => {
              var JD, FD;
              return (null !== (JD = null === (FD = pD.current.get(DD)) || void 0 === FD ? void 0 : FD.getBoundingClientRect().top) && void 0 !== JD ? JD : 1 / 0) - kD
            })),
            UD = null === dD && DD.scrollTop + DD.clientHeight >= DD.scrollHeight - 1;
          hD(JD[function(DD, JD) {
            if (JD) return DD.length - 1;
            const FD = DD.findLastIndex((DD => DD <= 1));
            return Math.max(0, FD)
          }(sD, UD)])
        },
        nD = () => {
          null !== tD.current && (BD(null), fD())
        };
      (0, kD.useLayoutEffect)((() => {
        null === tD.current || JD.includes(tD.current) || nD()
      })), (0, kD.useLayoutEffect)((() => {
        const DD = tD.current;
        null !== DD && (null === dD || JD.indexOf(dD) < JD.indexOf(DD)) && LD(DD)
      }), [xD]), (0, kD.useEffect)((() => {
        const DD = new ResizeObserver(SD);
        return DD.observe(FD.current), DD.observe(sD.current), () => {
          DD.disconnect()
        }
      }), []);
      const qD = (0, kD.useRef)(new Map);
      return {
        lit: rD,
        held: zD,
        jumpTo: DD => {
          BD(DD), LD(DD)
        },
        placeHeld: SD,
        sectionRef: DD => {
          let JD = qD.current.get(DD);
          return void 0 === JD && (JD = JD => {
            JD ? pD.current.set(DD, JD) : pD.current.delete(DD)
          }, qD.current.set(DD, JD)), JD
        },
        scrollerProps: {
          onScroll: () => {
            null === tD.current ? fD() : Math.abs(FD.current.scrollTop - eD.current) > 1 && nD()
          },
          onClick: DD => {
            var JD;
            null !== (JD = UD.current) && void 0 !== JD && JD.contains(DD.target) || nD()
          },
          onFocus: DD => {
            var JD;
            const FD = null === tD.current ? null : pD.current.get(tD.current);
            !FD || FD.contains(DD.target) || null !== (JD = UD.current) && void 0 !== JD && JD.contains(DD.target) || nD()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);