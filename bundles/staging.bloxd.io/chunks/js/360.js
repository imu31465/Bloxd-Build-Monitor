export const id = 360;
export const ids = [360];
export const modules = {
  45791: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => PD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(41676),
      dD = FD(1447),
      uD = FD(1788),
      pD = FD(6797),
      zD = FD(44616),
      jD = FD(424),
      tD = FD(12636),
      eD = FD(41669),
      yD = FD(1349);
    const hD = (0, kD.memo)((function(DD) {
      let {
        badge: JD,
        rarities: FD,
        picked: kD,
        onPick: sD,
        dragProps: xD,
        endsIn: uD = null,
        caption: pD = null
      } = DD;
      const {
        t: jD,
        selectedLanguage: hD
      } = (0, dD.I)(), {
        face: rD
      } = JD, GD = JD.tiers.length > 1, BD = FD.get(rD.key), LD = (0, zD.l)(JD), SD = null !== LD, fD = [(0, eD.E)(jD, rD), ...BD ? [(0, eD.t)(jD, hD.code, BD)] : [], ...SD ? [jD("achievements:toClaimTag")] : [], ...uD ? [(0, eD.n)(jD, hD.code, uD)] : [], ...null !== pD ? [pD] : []].join(" \xb7 ");
      return (0, yD.jsxs)("button", {
        ...xD,
        type: "button",
        className: UD()("AchievementCabinetBadge", {
          Picked: kD,
          ToClaim: SD
        }),
        "aria-pressed": kD,
        title: fD,
        onClick: DD => {
          sD(JD.key, DD.currentTarget)
        },
        children: [(0, yD.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, yD.jsx)(tD.d, {
            scope: rD.scope,
            id: rD.id,
            locked: null === rD.unlockedAt,
            hidden: rD.hidden,
            lockBadge: !1
          }), LD && (0, yD.jsx)("span", {
            className: UD()("AchievementCabinetBadgeClaim", {
              Here: LD.here
            })
          }), uD && (0, yD.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, eD.A)(jD, hD.code, uD)
          }), GD && (0, yD.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: JD.tiers.map((DD => (0, yD.jsx)("span", {
              className: UD()("AchievementCabinetBadgeTier", {
                Earned: null !== DD.unlockedAt,
                ToClaim: DD.toClaim
              })
            }, DD.key)))
          })]
        }), null !== pD && (0, yD.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: pD
        })]
      })
    }), rD);

    function rD(DD, JD) {
      let {
        endsIn: FD = null,
        ...kD
      } = DD, {
        endsIn: sD = null,
        ...UD
      } = JD;
      return (0, jD.Ed)(kD, UD) && (0, jD.Ed)(FD, sD)
    }
    var GD = FD(1862),
      BD = FD(1761),
      LD = FD(44632),
      SD = FD(44634),
      fD = FD(44637),
      nD = FD(44647),
      qD = FD(44652),
      ID = FD(44657),
      cD = FD(44665),
      CD = FD(1530);

    function ZD(DD) {
      let {
        badge: JD,
        snapshot: FD,
        context: sD,
        shownKey: xD,
        onShowTier: jD,
        onClose: hD,
        nowMs: rD
      } = DD;
      const {
        t: BD,
        selectedLanguage: qD
      } = (0, dD.I)(), ID = (0, zD.A)(JD, xD), ZD = (0, zD.t)(JD, ID), mD = null === ID.unlockedAt, KD = (0, eD.k)(BD, ID), ED = mD ? ID : JD.next, YD = null === ED || null === ED.countsIn || ED.hidden ? null : (0, eD.g)(BD, ED.countsIn, ED.scope, ED.countsInMaxPerMinute), MD = sD.rarities.get(ID.key), ND = mD || ID.toClaim ? (0, eD.S)(BD, qD.code, ID.xp) : null, aD = (0, nD.l)(BD, qD.code, ID, rD), RD = (0, kD.useRef)(null), HD = (0, kD.useRef)(null), {
        after: oD
      } = (0, pD.f)(RD, "y", ID.key), gD = (0, kD.useRef)(!0);
      return (0, kD.useEffect)((() => {
        var DD;
        null === xD || gD.current || (null === (DD = HD.current) || void 0 === DD || DD.focus());
        gD.current = !1
      }), [xD]), (0, yD.jsxs)(CD.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: RD,
        className: UD()("AchievementCabinetDetail", (0, SD.h)(ID.difficulty), {
          MoreBelow: oD
        }),
        children: [(0, yD.jsx)(GD.S, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: BD("notifications:close"),
          onClick: hD,
          children: (0, yD.jsx)(uD.e, {
            name: "xmark"
          })
        }), (0, yD.jsxs)("div", {
          ref: HD,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, yD.jsx)(tD.d, {
            className: "AchievementCabinetDetailIcon",
            scope: ID.scope,
            id: ID.id,
            locked: mD,
            hidden: ID.hidden
          }), (0, yD.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, yD.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, eD.E)(BD, ID)
            }), (0, yD.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, yD.jsx)("span", {
                children: (0, eD.u)(BD, ID.scope)
              }), ID.tier && (0, yD.jsx)("span", {
                children: (0, eD.x)(BD, ID.tier)
              }), (0, yD.jsx)(SD.d, {
                difficulty: ID.difficulty
              }), null !== ND && (0, yD.jsx)("span", {
                children: ND
              }), ID.toClaim && (0, yD.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: BD("achievements:toClaimTag")
              }), null !== aD && (0, yD.jsx)("span", {
                children: aD
              })]
            })]
          })]
        }), (KD || null !== YD) && (0, yD.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [KD, null !== YD && (0, yD.jsx)(TD, {
            text: YD
          })]
        }), (0, yD.jsx)(VD, {
          view: ID
        }), MD && (0, yD.jsx)(cD.b, {
          rarity: MD
        }), null !== ID.companion && (0, yD.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, yD.jsx)(uD.e, {
            name: "user-group"
          }), BD("achievements:earnedWith", {
            name: ID.companion
          })]
        }), sD.friends && (0, yD.jsx)(fD.d, {
          friends: sD.friends,
          achievementKey: ID.key,
          companion: ID.companion
        }), (sD.claims || sD.saveShowcase) && (0, yD.jsxs)("div", {
          className: UD()("AchievementCabinetDetailActions", {
            Hidden: mD
          }),
          children: [sD.claims && (0, yD.jsx)(LD.e, {
            badge: JD,
            claims: sD.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== JD.face.unlockedAt && sD.saveShowcase && (0, yD.jsx)(iD, {
            badge: JD,
            snapshot: FD,
            save: sD.saveShowcase
          })]
        }), ZD.length > 0 && (0, yD.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: ZD.map((DD => (0, yD.jsx)("li", {
            children: (0, yD.jsx)(bD, {
              view: DD,
              next: DD === JD.next,
              onPick: () => {
                jD(DD.key)
              }
            })
          }, DD.key)))
        })]
      })
    }

    function VD(DD) {
      let {
        view: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, dD.I)();
      return null !== JD.unlockedAt ? (0, yD.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: JD.undated ? FD("achievements:earned") : FD("achievements:unlockedOn", {
          date: (0, eD.c)(kD.code, JD.unlockedAt)
        })
      }) : JD.hidden ? (0, yD.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: FD("achievements:secretProgress")
      }) : JD.progress && (0, yD.jsx)(ID.c, {
        value: JD.progress.value,
        target: JD.progress.target
      })
    }

    function bD(DD) {
      let {
        view: JD,
        next: FD,
        onPick: kD
      } = DD;
      const {
        t: sD,
        selectedLanguage: xD
      } = (0, dD.I)(), uD = null === JD.unlockedAt, pD = uD ? (0, eD.S)(sD, xD.code, JD.xp) : JD.undated ? sD("achievements:earned") : (0, eD.c)(xD.code, JD.unlockedAt);
      return (0, yD.jsxs)("button", {
        type: "button",
        className: UD()("AchievementCabinetTier", (0, SD.h)(JD.difficulty), {
          Locked: uD,
          Next: FD
        }),
        onClick: kD,
        children: [(0, yD.jsx)(tD.d, {
          scope: JD.scope,
          id: JD.id,
          locked: uD,
          hidden: JD.hidden,
          lockBadge: !1
        }), (0, yD.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, yD.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, yD.jsx)("span", {
              children: (0, eD.E)(sD, JD)
            }), (0, yD.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, yD.jsx)(SD.d, {
                difficulty: JD.difficulty
              }), null !== pD && (0, yD.jsxs)("span", {
                children: [pD, JD.toClaim && (0, yD.jsxs)(yD.Fragment, {
                  children: [" \xb7 ", (0, yD.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: sD("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, yD.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, eD.k)(sD, JD)
          }), FD && (0, yD.jsx)(VD, {
            view: JD
          })]
        })]
      })
    }

    function TD(DD) {
      let {
        text: JD
      } = DD;
      return (0, yD.jsx)(BD.f, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, yD.jsx)("div", {
          className: "CircleInfoTooltip",
          children: JD
        }),
        children: (0, yD.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": JD,
          children: (0, yD.jsx)(uD.e, {
            name: "circle-question"
          })
        })
      })
    }

    function iD(DD) {
      let {
        badge: JD,
        snapshot: FD,
        save: sD
      } = DD;
      const {
        t: UD
      } = (0, dD.I)(), [pD, jD] = (0, kD.useState)(!1), tD = (0, qD.f)(), [eD, hD] = (0, kD.useState)(null), rD = DD => (0, zD.c)(JD, DD), LD = FD.showcase.some(rD), SD = !LD && FD.showcase.length >= xD.h;
      return (0, yD.jsxs)(yD.Fragment, {
        children: [(0, yD.jsx)(BD.f, {
          tooltipInner: UD("achievements:showcaseFull"),
          hideTooltip: !SD,
          children: (0, yD.jsxs)(GD.X, {
            className: "AchievementCabinetDetailAction",
            active: LD,
            disabled: SD || pD || tD,
            onClick: () => {
              const DD = JD.face.key;
              jD(!0), hD(null), sD(LD ? FD.showcase.filter((DD => !rD(DD))) : [...FD.showcase, DD]).catch((JD => {
                console.warn("Couldn't save the achievement showcase", JD), hD(DD)
              })).finally((() => {
                jD(!1)
              }))
            },
            children: [(0, yD.jsx)(uD.e, {
              name: "star"
            }), UD(LD ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), eD === JD.face.key && (0, yD.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: UD("achievements:showcaseFailed")
        })]
      })
    }

    function mD(DD) {
      let {
        groups: JD,
        rarities: FD,
        picked: kD,
        onPick: sD,
        dragProps: UD
      } = DD;
      const {
        t: xD,
        selectedLanguage: uD
      } = (0, dD.I)();
      return (0, yD.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, yD.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, yD.jsx)("span", {
            children: xD("achievements:limitedTime")
          })
        }), JD.map((DD => {
          var JD;
          let {
            set: dD,
            badges: pD
          } = DD;
          return (0, yD.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [dD && (0, yD.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, eD.u)(xD, dD.scope)
            }), (0, yD.jsx)(CD.e, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: pD.map((DD => {
                const JD = (0, nD.m)(DD.face.definition);
                return (0, yD.jsx)(hD, {
                  badge: DD,
                  rarities: FD,
                  picked: DD === kD,
                  onPick: sD,
                  dragProps: UD(DD),
                  caption: null === JD ? null : (0, eD.f)(uD.code, JD)
                }, DD.key)
              }))
            })]
          }, null !== (JD = null === dD || void 0 === dD ? void 0 : dD.scope) && void 0 !== JD ? JD : "")
        }))]
      })
    }
    var KD = FD(44670),
      ED = FD(44625),
      YD = FD(44685);
    const MD = (0, kD.memo)((function(DD) {
      let {
        snapshot: JD,
        sets: FD,
        onPick: sD,
        onCreatorGames: xD
      } = DD;
      const {
        t: uD
      } = (0, dD.I)(), zD = (0, YD.e)(JD), jD = (0, kD.useRef)(null), tD = `${FD.map((DD=>DD.scope)).join()}/${zD.length>0}`, {
        before: hD,
        after: rD
      } = (0, pD.f)(jD, "x", tD), GD = (DD, JD) => {
        const FD = jD.current,
          kD = DD * FD.clientWidth * .75,
          sD = (0, pD.c)(FD, "x", FD.scrollLeft + kD),
          UD = DD < 0 ? FD.firstElementChild : FD.lastElementChild;
        (DD < 0 ? !sD.before : !sD.after) && UD instanceof HTMLElement && document.activeElement === JD && JD.matches(":focus-visible") && UD.focus({
          preventScroll: !0
        }), FD.scrollBy({
          left: kD,
          behavior: "smooth"
        })
      };
      return (0, yD.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [hD && (0, yD.jsx)(ND, {
          direction: -1,
          onClick: GD
        }), (0, yD.jsxs)("div", {
          ref: jD,
          className: UD()("AchievementSetPicker", {
            FadeBefore: hD,
            FadeAfter: rD
          }),
          children: [FD.map((DD => {
            const FD = (0, ED.x)(JD, DD);
            return (0, yD.jsx)(aD, {
              name: (0, eD.u)(uD, DD.scope),
              count: uD("achievements:unlockedCount", {
                unlocked: FD.unlocked,
                total: FD.total
              }),
              toClaim: FD.toClaim,
              mastered: FD.mastered,
              onClick: () => {
                sD(DD.scope)
              }
            }, DD.scope)
          })), zD.length > 0 && (0, yD.jsx)(aD, {
            name: uD("achievements:creatorGames"),
            count: uD("achievements:creatorUnlockedCount", {
              count: zD.reduce(((DD, JD) => DD + JD.unlocked), 0)
            }),
            mastered: !1,
            onClick: xD
          })]
        }), rD && (0, yD.jsx)(ND, {
          direction: 1,
          onClick: GD
        })]
      })
    }));

    function ND(DD) {
      let {
        direction: JD,
        onClick: FD
      } = DD;
      const {
        t: kD
      } = (0, dD.I)();
      return (0, yD.jsx)("button", {
        type: "button",
        className: UD()("AchievementSetPickerArrow", JD < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": kD(JD < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: DD => {
          FD(JD, DD.currentTarget)
        },
        children: (0, yD.jsx)(uD.e, {
          name: JD < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function aD(DD) {
      let {
        name: JD,
        count: FD,
        toClaim: kD = 0,
        mastered: sD,
        onClick: xD
      } = DD;
      const {
        t: uD,
        selectedLanguage: pD
      } = (0, dD.I)(), zD = uD("achievements:toClaim", {
        count: kD.toLocaleString(pD.code)
      });
      return (0, yD.jsxs)("div", {
        ...(0, GD.gb)({
          focusOnClick: !1
        }),
        className: UD()("AchievementSetPickerChip", {
          Mastered: sD
        }),
        onClick: xD,
        children: [(0, yD.jsx)("span", {
          className: "AchievementSetPickerName",
          children: JD
        }), (0, yD.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: FD
        }), kD > 0 && (0, yD.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: zD,
          "aria-label": zD,
          children: kD.toLocaleString(pD.code)
        })]
      })
    }
    var RD = FD(44688);
    const HD = "(max-width: 600px)",
      oD = .6,
      gD = 120;

    function vD(DD, JD) {
      return JD.offsetHeight + (parseFloat(getComputedStyle(DD).rowGap) || 0)
    }

    function PD(DD) {
      let {
        snapshot: JD,
        context: FD,
        openOnKey: sD = null
      } = DD;
      const {
        t: jD,
        selectedLanguage: rD
      } = (0, dD.I)(), [GD, BD] = (0, kD.useState)(null), LD = (0, kD.useRef)(new Map), SD = (0, kD.useRef)(null), fD = (0, kD.useRef)(null), ID = (0, kD.useRef)(null), cD = (0, kD.useRef)(null), VD = (0, kD.useRef)(null), bD = (0, nD.r)(JD.shown.sets), TD = (0, kD.useMemo)((() => (0, zD.m)(JD, bD)), [JD, bD]), iD = TD.map((DD => DD.scope)).join(), YD = void 0 === JD.otherPlayer || null !== FD.saveShowcase, ND = function(DD, JD) {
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
            const kD = window.matchMedia(HD).matches ? DD.clientHeight * oD : 0;
            sD(JD.clientHeight - kD - vD(JD, FD) >= gD)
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
            FD > 0 && FD < vD(JD, kD) + DD.height && (sD.scrollTop -= FD)
          }
        }), [dD, uD, pD, UD, FD]), UD
      }({
        cabinet: VD,
        column: ID,
        showcase: cD,
        shelves: fD
      }, YD && JD.showcase.length > 0), aD = (0, kD.useMemo)((() => (0, nD.i)(JD, bD)), [JD, bD]), {
        after: PD
      } = (0, pD.f)(fD, "y", `${iD}|${ND}|${aD.length>0}`), {
        saveShowcase: lD
      } = FD, OD = (0, qD.f)(), QD = (0, RD.c)(JD.showcase, lD && !OD ? DD => {
        lD(DD).catch((DD => {
          console.warn("Couldn't save the achievement showcase", DD)
        }))
      } : null, fD), XD = (0, kD.useMemo)((() => TD.map((DD => ({
        set: DD,
        badges: (0, zD.x)(JD, DD, bD),
        mastered: (0, ED.x)(JD, DD, bD).mastered,
        retiresAtMs: (0, nD.q)(DD)
      })))), [JD, TD, bD]), wD = (0, kD.useMemo)((() => [...XD, ...aD].flatMap((DD => DD.badges))), [XD, aD]), [WD] = (0, kD.useState)((() => null !== sD && (0, zD.j)(wD, sD) ? sD : null)), [AD, DJ] = (0, kD.useState)((() => {
        const DD = null === WD ? null : (0, zD.j)(wD, WD);
        return null === WD || null === DD || DD.face.key === WD ? null : {
          badgeKey: DD.key,
          tierKey: WD
        }
      })), [JJ, FJ] = (0, kD.useState)(null !== WD), [kJ, sJ] = (0, kD.useState)((() => ({
        withRecord: JD.hasRecord,
        key: null !== WD && void 0 !== WD ? WD : (0, zD.r)(JD, XD[0].badges)
      })));
      !kJ.withRecord && JD.hasRecord && sJ({
        withRecord: !0,
        key: null !== WD && void 0 !== WD ? WD : (0, zD.r)(JD, XD[0].badges)
      }), (0, kD.useEffect)((() => {
        if (null === WD) return;
        const DD = requestAnimationFrame((() => {
          var DD;
          const JD = null === (DD = fD.current) || void 0 === DD ? void 0 : DD.querySelector(".AchievementCabinetBadge.Picked");
          null === JD || void 0 === JD || JD.scrollIntoView({
            block: window.matchMedia(HD).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(DD)
        }
      }), []);
      const UJ = null !== GD && void 0 !== GD ? GD : kJ.key,
        xJ = null === UJ ? null : (0, zD.j)(wD, UJ),
        dJ = (0, kD.useCallback)(((DD, JD) => {
          BD(DD), DJ(null), FJ(!0), null !== JD && window.matchMedia(HD).matches && requestAnimationFrame((() => {
            JD.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        uJ = (0, kD.useCallback)((DD => {
          var JD, FD, kD;
          const sD = XD.find((JD => JD.set.scope === DD)).badges,
            UD = null !== (JD = (0, zD.n)(sD)) && void 0 !== JD ? JD : null === (FD = sD[0]) || void 0 === FD ? void 0 : FD.key;
          UD && (BD(UD), DJ(null)), FJ(!1), null === (kD = LD.current.get(DD)) || void 0 === kD || kD.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), [XD]),
        pJ = (0, kD.useCallback)((() => {
          var DD;
          FJ(!1), null === (DD = SD.current) || void 0 === DD || DD.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), []),
        zJ = YD && (0, yD.jsxs)("div", {
          ...QD.row(),
          ref: cD,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: xD.h
          }, ((DD, FD) => {
            const kD = FD < JD.showcase.length ? (0, ED.i)(JD, JD.showcase[FD]) : null,
              sD = QD.slot(FD, null !== kD),
              xD = {
                ...sD.props,
                className: UD()("AchievementCabinetShowcaseSlot", {
                  Dragged: sD.dragged,
                  DropTarget: sD.target,
                  DropOver: sD.over
                })
              };
            return kD ? (0, yD.jsx)("button", {
              ...xD,
              type: "button",
              onClick: DD => {
                dJ(kD.key, ND ? null : DD.currentTarget)
              },
              children: (0, yD.jsx)(tD.d, {
                scope: kD.scope,
                id: kD.id,
                locked: !1
              })
            }, FD) : (0, yD.jsx)("span", {
              ...xD
            }, FD)
          })), (0, yD.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: jD("achievements:showcaseLabel")
          })]
        });
      return (0, yD.jsxs)("div", {
        ref: VD,
        className: UD()("AchievementCabinetView", {
          SheetOpen: JJ && null !== xJ
        }),
        children: [(0, yD.jsx)(MD, {
          snapshot: JD,
          sets: TD,
          onPick: uJ,
          onCreatorGames: pJ
        }), (0, yD.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, yD.jsxs)("div", {
            ...QD.off(),
            ref: ID,
            className: "AchievementCabinetShelvesColumn",
            children: [ND && zJ, (0, yD.jsxs)("div", {
              ref: fD,
              className: UD()("AchievementCabinetShelves", {
                MoreBelow: PD
              }),
              children: [!ND && zJ, XD.map((DD => {
                let {
                  set: kD,
                  badges: sD,
                  mastered: UD,
                  retiresAtMs: xD
                } = DD;
                const dD = (0, ED.s)(JD, kD.scope),
                  pD = null === xD || UD ? null : (0, nD.b)(xD, bD);
                return (0, yD.jsxs)("section", {
                  ref: DD => {
                    DD ? LD.current.set(kD.scope, DD) : LD.current.delete(kD.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, yD.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [UD && (0, yD.jsx)(uD.e, {
                      name: "crown"
                    }), (0, yD.jsx)("span", {
                      children: (0, eD.u)(jD, kD.scope)
                    }), dD > 0 && (0, yD.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === dD ? jD("achievements:secretsEarnedOne") : jD("achievements:secretsEarnedMany", {
                        count: dD.toLocaleString(rD.code)
                      })
                    }), pD && (0, yD.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, eD.n)(jD, rD.code, pD)
                    })]
                  }), (0, yD.jsx)(CD.e, {
                    level: 3,
                    surface: "panel",
                    className: "AchievementCabinetShelfItems",
                    children: sD.map((DD => {
                      const JD = (0, nD.e)(DD, bD);
                      return (0, yD.jsx)(hD, {
                        badge: DD,
                        rarities: FD.rarities,
                        picked: DD === xJ,
                        onPick: dJ,
                        dragProps: QD.shelfBadge(DD),
                        endsIn: null === JD || JD === xD ? null : (0, nD.b)(JD, bD)
                      }, DD.key)
                    }))
                  })]
                }, kD.scope)
              })), aD.length > 0 && (0, yD.jsx)(mD, {
                groups: aD,
                rarities: FD.rarities,
                picked: xJ,
                onPick: dJ,
                dragProps: QD.shelfBadge
              }), (0, yD.jsx)("div", {
                ref: SD,
                children: (0, yD.jsx)(KD.d, {
                  snapshot: JD
                })
              }), (0, yD.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), xJ && (0, yD.jsx)(ZD, {
            badge: xJ,
            snapshot: JD,
            context: FD,
            shownKey: (null === AD || void 0 === AD ? void 0 : AD.badgeKey) === xJ.key ? AD.tierKey : null,
            onShowTier: DD => {
              DJ({
                badgeKey: xJ.key,
                tierKey: DD
              })
            },
            onClose: () => {
              FJ(!1)
            },
            nowMs: bD
          }, xJ.key)]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);