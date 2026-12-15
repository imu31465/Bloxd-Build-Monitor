export const id = 335;
export const ids = [335];
export const modules = {
  43282: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => SO
    });
    var kO = EO(58),
      LO = EO(74),
      zO = EO(1230),
      nO = EO.n(zO),
      dO = EO(4230),
      BO = EO(40964),
      HO = EO(1358),
      QO = EO(37724),
      hO = EO(6556),
      VO = EO(43285),
      tO = EO(43289),
      gO = EO(1768),
      wO = EO(1643),
      bO = EO(1674),
      DO = EO(43298),
      UO = EO(43301),
      RO = EO(43303),
      KO = EO(40940),
      cO = EO(43321),
      FO = EO(43328),
      fO = EO(43330),
      GO = EO(43339),
      ZO = EO(40957),
      vO = EO(1431),
      JO = EO(1265);

    function pO(OO) {
      let {
        badge: yO,
        snapshot: EO,
        context: LO,
        shownKey: zO,
        onShowTier: dO,
        onClose: BO,
        nowMs: QO
      } = OO;
      const {
        t: VO,
        selectedLanguage: wO
      } = (0, HO.B)(), FO = (0, tO.z)(yO, zO), fO = (0, tO.r)(yO, FO), pO = null === FO.unlockedAt, iO = (0, ZO.l)(VO, FO), lO = pO ? FO : yO.next, TO = null === lO || null === lO.countsIn || lO.hidden ? null : (0, ZO.i)(VO, lO.countsIn, lO.scope, lO.countsInMaxPerMinute), uO = LO.rarities.get(FO.key), qO = pO || FO.toClaim ? (0, ZO.V)(VO, wO.code, FO.xp) : null, xO = (0, cO.m)(VO, wO.code, FO, QO), NO = (0, kO.useRef)(null), IO = (0, kO.useRef)(null), {
        after: YO
      } = (0, hO.f)(NO, "y", FO.key), XO = (0, kO.useRef)(!0);
      return (0, kO.useEffect)((() => {
        var OO;
        null === zO || XO.current || (null === (OO = IO.current) || void 0 === OO || OO.focus());
        XO.current = !1
      }), [zO]), (0, JO.jsxs)(vO.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: NO,
        className: nO()("AchievementCabinetDetail", (0, UO.i)(FO.difficulty), {
          MoreBelow: YO
        }),
        children: [(0, JO.jsx)(gO.N, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: VO("notifications:close"),
          onClick: BO,
          children: (0, JO.jsx)(bO.c, {
            name: "xmark"
          })
        }), (0, JO.jsxs)("div", {
          ref: IO,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, JO.jsx)(KO.d, {
            className: "AchievementCabinetDetailIcon",
            scope: FO.scope,
            id: FO.id,
            locked: pO,
            hidden: FO.hidden
          }), (0, JO.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, JO.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, ZO.J)(VO, FO)
            }), (0, JO.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, JO.jsx)("span", {
                children: (0, ZO.x)(VO, FO.scope)
              }), FO.tier && (0, JO.jsx)("span", {
                children: (0, ZO.B)(VO, FO.tier)
              }), (0, JO.jsx)(UO.e, {
                difficulty: FO.difficulty
              }), null !== qO && (0, JO.jsx)("span", {
                children: qO
              }), FO.toClaim && (0, JO.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: VO("achievements:toClaimTag")
              }), null !== xO && (0, JO.jsx)("span", {
                children: xO
              })]
            })]
          })]
        }), (iO || null !== TO) && (0, JO.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [iO, null !== TO && (0, JO.jsx)(sO, {
            text: TO
          })]
        }), (0, JO.jsx)(mO, {
          view: FO
        }), uO && (0, JO.jsx)(GO.b, {
          rarity: uO
        }), null !== FO.companion && (0, JO.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, JO.jsx)(bO.c, {
            name: "user-group"
          }), VO("achievements:earnedWith", {
            name: FO.companion
          })]
        }), LO.friends && (0, JO.jsx)(RO.e, {
          friends: LO.friends,
          achievementKey: FO.key,
          companion: FO.companion
        }), (LO.claims || LO.saveShowcase) && (0, JO.jsxs)("div", {
          className: nO()("AchievementCabinetDetailActions", {
            Hidden: pO
          }),
          children: [LO.claims && (0, JO.jsx)(DO.h, {
            badge: yO,
            claims: LO.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== yO.face.unlockedAt && LO.saveShowcase && (0, JO.jsx)(oO, {
            badge: yO,
            snapshot: EO,
            save: LO.saveShowcase
          })]
        }), fO.length > 0 && (0, JO.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: fO.map((OO => (0, JO.jsx)("li", {
            children: (0, JO.jsx)(jO, {
              view: OO,
              next: OO === yO.next,
              onPick: () => {
                dO(OO.key)
              }
            })
          }, OO.key)))
        })]
      })
    }

    function mO(OO) {
      let {
        view: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: kO
      } = (0, HO.B)();
      return null !== yO.unlockedAt ? (0, JO.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: yO.undated ? EO("achievements:earned") : EO("achievements:unlockedOn", {
          date: (0, ZO.d)(kO.code, yO.unlockedAt)
        })
      }) : yO.hidden ? (0, JO.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: EO("achievements:secretProgress")
      }) : yO.progress && (0, JO.jsx)(fO.b, {
        value: yO.progress.value,
        target: yO.progress.target
      })
    }

    function jO(OO) {
      let {
        view: yO,
        next: EO,
        onPick: kO
      } = OO;
      const {
        t: LO,
        selectedLanguage: zO
      } = (0, HO.B)(), dO = null === yO.unlockedAt, BO = dO ? (0, ZO.V)(LO, zO.code, yO.xp) : yO.undated ? LO("achievements:earned") : (0, ZO.d)(zO.code, yO.unlockedAt);
      return (0, JO.jsxs)("button", {
        type: "button",
        className: nO()("AchievementCabinetTier", (0, UO.i)(yO.difficulty), {
          Locked: dO,
          Next: EO
        }),
        onClick: kO,
        children: [(0, JO.jsx)(KO.d, {
          scope: yO.scope,
          id: yO.id,
          locked: dO,
          hidden: yO.hidden,
          lockBadge: !1
        }), (0, JO.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, JO.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, JO.jsx)("span", {
              children: (0, ZO.J)(LO, yO)
            }), (0, JO.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, JO.jsx)(UO.e, {
                difficulty: yO.difficulty
              }), null !== BO && (0, JO.jsxs)("span", {
                children: [BO, yO.toClaim && (0, JO.jsxs)(JO.Fragment, {
                  children: [" \xb7 ", (0, JO.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: LO("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, JO.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, ZO.l)(LO, yO)
          }), EO && (0, JO.jsx)(mO, {
            view: yO
          })]
        })]
      })
    }

    function sO(OO) {
      let {
        text: yO
      } = OO;
      return (0, JO.jsx)(wO.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, JO.jsx)("div", {
          className: "CircleInfoTooltip",
          children: yO
        }),
        children: (0, JO.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": yO,
          children: (0, JO.jsx)(bO.c, {
            name: "circle-question"
          })
        })
      })
    }

    function oO(OO) {
      let {
        badge: yO,
        snapshot: EO,
        save: LO
      } = OO;
      const {
        t: zO
      } = (0, HO.B)(), [nO, dO] = (0, kO.useState)(!1), QO = (0, FO.f)(), [hO, VO] = (0, kO.useState)(null), DO = OO => (0, tO.e)(yO, OO), UO = EO.showcase.some(DO), RO = !UO && EO.showcase.length >= BO.d;
      return (0, JO.jsxs)(JO.Fragment, {
        children: [(0, JO.jsx)(wO.g, {
          tooltipInner: zO("achievements:showcaseFull"),
          hideTooltip: !RO,
          children: (0, JO.jsxs)(gO.X, {
            className: "AchievementCabinetDetailAction",
            active: UO,
            disabled: RO || nO || QO,
            onClick: () => {
              const OO = yO.face.key;
              dO(!0), VO(null), LO(UO ? EO.showcase.filter((OO => !DO(OO))) : [...EO.showcase, OO]).catch((yO => {
                console.warn("Couldn't save the achievement showcase", yO), VO(OO)
              })).finally((() => {
                dO(!1)
              }))
            },
            children: [(0, JO.jsx)(bO.c, {
              name: "star"
            }), zO(UO ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), hO === yO.face.key && (0, JO.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: zO("achievements:showcaseFailed")
        })]
      })
    }
    var iO = EO(404);
    const lO = (0, kO.memo)((function(OO) {
      let {
        badge: yO,
        rarities: EO,
        picked: kO,
        onPick: LO,
        dragProps: zO,
        endsIn: dO = null,
        caption: BO = null
      } = OO;
      const {
        t: QO,
        selectedLanguage: hO
      } = (0, HO.B)(), {
        face: VO
      } = yO, gO = yO.tiers.length > 1, wO = EO.get(VO.key), bO = (0, tO.h)(yO), DO = null !== bO, UO = [(0, ZO.J)(QO, VO), ...wO ? [(0, ZO.v)(QO, hO.code, wO)] : [], ...DO ? [QO("achievements:toClaimTag")] : [], ...dO ? [(0, ZO.p)(QO, hO.code, dO)] : [], ...null !== BO ? [BO] : []].join(" \xb7 ");
      return (0, JO.jsxs)("button", {
        ...zO,
        type: "button",
        className: nO()("AchievementCabinetBadge", {
          Picked: kO,
          ToClaim: DO
        }),
        "aria-pressed": kO,
        title: UO,
        onClick: OO => {
          LO(yO.key, OO.currentTarget)
        },
        children: [(0, JO.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, JO.jsx)(KO.d, {
            scope: VO.scope,
            id: VO.id,
            locked: null === VO.unlockedAt,
            hidden: VO.hidden,
            lockBadge: !1
          }), bO && (0, JO.jsx)("span", {
            className: nO()("AchievementCabinetBadgeClaim", {
              Here: bO.here
            })
          }), dO && (0, JO.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, ZO.F)(QO, hO.code, dO)
          }), gO && (0, JO.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: yO.tiers.map((OO => (0, JO.jsx)("span", {
              className: nO()("AchievementCabinetBadgeTier", {
                Earned: null !== OO.unlockedAt,
                ToClaim: OO.toClaim
              })
            }, OO.key)))
          })]
        }), null !== BO && (0, JO.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: BO
        })]
      })
    }), TO);

    function TO(OO, yO) {
      let {
        endsIn: EO = null,
        ...kO
      } = OO, {
        endsIn: LO = null,
        ...zO
      } = yO;
      return (0, iO.dd)(kO, zO) && (0, iO.dd)(EO, LO)
    }
    var uO = EO(43291);

    function qO(OO) {
      let {
        snapshot: yO,
        set: EO,
        badges: kO,
        summary: LO,
        retiresAtMs: zO,
        nowMs: dO,
        rarities: BO,
        picked: QO,
        onPick: hO,
        dragProps: VO,
        sectionRef: tO
      } = OO;
      const {
        t: gO,
        selectedLanguage: wO
      } = (0, HO.B)(), DO = wO.code, UO = (0, uO.q)(yO, EO.scope), RO = null === zO || LO.mastered ? null : (0, cO.b)(zO, dO), KO = gO("achievements:toClaim", {
        count: LO.toClaim.toLocaleString(DO)
      });
      return (0, JO.jsxs)("section", {
        ref: tO,
        className: "AchievementCabinetShelf",
        children: [(0, JO.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [LO.mastered && (0, JO.jsx)(bO.c, {
            name: "crown"
          }), (0, JO.jsx)("span", {
            children: (0, ZO.x)(gO, EO.scope)
          }), UO > 0 && (0, JO.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === UO ? gO("achievements:secretsEarnedOne") : gO("achievements:secretsEarnedMany", {
              count: UO.toLocaleString(DO)
            })
          }), RO && (0, JO.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, ZO.p)(gO, DO, RO)
          }), (0, JO.jsx)("span", {
            className: nO()("AchievementCabinetShelfCount", {
              Mastered: LO.mastered
            }),
            children: gO("achievements:unlockedCount", {
              unlocked: LO.unlocked,
              total: LO.total
            })
          }), LO.toClaim > 0 && (0, JO.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: KO,
            "aria-label": KO,
            children: LO.toClaim.toLocaleString(DO)
          })]
        }), (0, JO.jsx)(vO.b, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: kO.map((OO => {
            const yO = (0, cO.f)(OO, dO);
            return (0, JO.jsx)(lO, {
              badge: OO,
              rarities: BO,
              picked: OO === QO,
              onPick: hO,
              dragProps: VO(OO),
              endsIn: null === yO || yO === zO ? null : (0, cO.b)(yO, dO)
            }, OO.key)
          }))
        })]
      })
    }

    function xO(OO) {
      let {
        groups: yO,
        rarities: EO,
        picked: kO,
        onPick: LO,
        dragProps: zO
      } = OO;
      const {
        t: nO,
        selectedLanguage: dO
      } = (0, HO.B)();
      return (0, JO.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, JO.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, JO.jsx)("span", {
            children: nO("achievements:limitedTime")
          })
        }), yO.map((OO => {
          var yO;
          let {
            set: BO,
            badges: HO
          } = OO;
          return (0, JO.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [BO && (0, JO.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, ZO.x)(nO, BO.scope)
            }), (0, JO.jsx)(vO.b, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: HO.map((OO => {
                const yO = (0, cO.n)(OO.face.definition);
                return (0, JO.jsx)(lO, {
                  badge: OO,
                  rarities: EO,
                  picked: OO === kO,
                  onPick: LO,
                  dragProps: zO(OO),
                  caption: null === yO ? null : (0, ZO.e)(dO.code, yO)
                }, OO.key)
              }))
            })]
          }, null !== (yO = null === BO || void 0 === BO ? void 0 : BO.scope) && void 0 !== yO ? yO : "")
        }))]
      })
    }
    var NO = EO(43341),
      IO = EO(37732);

    function YO(OO) {
      let {
        tabs: yO,
        onPick: EO
      } = OO;
      const LO = (0, kO.useRef)(null),
        zO = yO.map((OO => OO.value)).join(),
        {
          before: dO,
          after: BO
        } = (0, hO.f)(LO, "x", zO),
        HO = (OO, yO) => {
          const EO = LO.current,
            kO = OO * EO.clientWidth * .75,
            zO = (0, hO.d)(EO, "x", EO.scrollLeft + kO),
            nO = OO < 0 ? EO.firstElementChild : EO.lastElementChild;
          (OO < 0 ? !zO.before : !zO.after) && nO instanceof HTMLElement && document.activeElement === yO && yO.matches(":focus-visible") && nO.focus({
            preventScroll: !0
          }), EO.scrollBy({
            left: kO,
            behavior: "smooth"
          })
        };
      return (0, JO.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [dO && (0, JO.jsx)(XO, {
          direction: -1,
          onClick: HO
        }), (0, JO.jsx)("div", {
          ref: LO,
          className: nO()("AchievementSetPicker", {
            FadeBefore: dO,
            FadeAfter: BO
          }),
          children: yO.map((OO => (0, JO.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: gO.db,
            onClick: () => {
              EO(OO.value)
            },
            children: [(0, JO.jsx)(IO.e, {
              icon: OO.icon
            }), OO.label]
          }, OO.value)))
        }), BO && (0, JO.jsx)(XO, {
          direction: 1,
          onClick: HO
        })]
      })
    }

    function XO(OO) {
      let {
        direction: yO,
        onClick: EO
      } = OO;
      const {
        t: kO
      } = (0, HO.B)();
      return (0, JO.jsx)("button", {
        type: "button",
        className: nO()("AchievementSetPickerArrow", yO < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": kO(yO < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: OO => {
          EO(yO, OO.currentTarget)
        },
        children: (0, JO.jsx)(bO.c, {
          name: yO < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var aO = EO(43355),
      CO = EO(43359);
    const PO = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      rO = .6,
      WO = 120,
      AO = "creatorGames";

    function eO(OO, yO) {
      return yO.offsetHeight + (parseFloat(getComputedStyle(OO).rowGap) || 0)
    }

    function SO(OO) {
      let {
        snapshot: yO,
        context: EO,
        openOnKey: zO = null,
        tabsInMenuBar: gO
      } = OO;
      const {
        t: wO
      } = (0, HO.B)(), [bO, DO] = (0, kO.useState)(null), UO = (0, kO.useRef)(null), RO = (0, kO.useRef)(null), fO = (0, kO.useRef)(null), GO = (0, kO.useRef)(null), vO = (0, kO.useRef)(null), mO = (0, kO.useRef)(null), jO = (0, cO.q)(yO.shown.sets), sO = (0, kO.useMemo)((() => (0, tO.l)(yO, jO)), [yO, jO]), oO = sO.map((OO => OO.scope)).join(), iO = void 0 === yO.otherPlayer || null !== EO.saveShowcase, lO = function(OO, yO) {
        const [EO, LO] = (0, kO.useState)(null), zO = yO && !1 !== EO, {
          cabinet: nO,
          column: dO,
          showcase: BO,
          shelves: HO
        } = OO;
        (0, kO.useLayoutEffect)((() => {
          const OO = nO.current,
            yO = dO.current,
            EO = BO.current;
          if (null === OO || null === yO || null === EO) return;
          const kO = () => {
            const kO = window.matchMedia(PO).matches ? OO.clientHeight * rO : 0;
            LO(yO.clientHeight - kO - eO(yO, EO) >= WO)
          };
          kO();
          const zO = new ResizeObserver(kO);
          return zO.observe(yO), zO.observe(EO), () => {
            zO.disconnect()
          }
        }), [nO, dO, BO, zO]);
        const QO = (0, kO.useRef)(null);
        return (0, kO.useLayoutEffect)((() => {
          if (null === EO) return;
          const OO = QO.current;
          if (QO.current = zO, !1 !== OO || !zO) return;
          const yO = dO.current,
            kO = BO.current,
            LO = HO.current,
            nO = null === LO || void 0 === LO ? void 0 : LO.querySelector(".AchievementCabinetBadge.Picked");
          if (yO && kO && LO && nO) {
            const OO = nO.getBoundingClientRect(),
              EO = LO.getBoundingClientRect().top - OO.top;
            EO > 0 && EO < eO(yO, kO) + OO.height && (LO.scrollTop -= EO)
          }
        }), [dO, BO, HO, zO, EO]), zO
      }({
        cabinet: vO,
        column: fO,
        showcase: GO,
        shelves: UO
      }, iO && yO.showcase.length > 0), TO = (0, kO.useMemo)((() => (0, cO.i)(yO, jO)), [yO, jO]), {
        after: IO
      } = (0, hO.f)(UO, "y", `${oO}|${lO}|${TO.length>0}`), {
        saveShowcase: XO
      } = EO, SO = (0, FO.f)(), MO = (0, CO.c)(yO.showcase, XO && !SO ? OO => {
        XO(OO).catch((OO => {
          console.warn("Couldn't save the achievement showcase", OO)
        }))
      } : null, UO), Oy = (0, kO.useMemo)((() => sO.map((OO => ({
        set: OO,
        badges: (0, tO.v)(yO, OO, jO),
        summary: (0, uO.w)(yO, OO, jO),
        retiresAtMs: (0, cO.o)(OO)
      })))), [yO, sO, jO]), yy = (0, kO.useMemo)((() => [...Oy, ...TO].flatMap((OO => OO.badges))), [Oy, TO]), [Ey] = (0, kO.useState)((() => null !== zO && (0, tO.g)(yy, zO) ? zO : null)), [ky, Ly] = (0, kO.useState)((() => {
        const OO = null === Ey ? null : (0, tO.g)(yy, Ey);
        return null === Ey || null === OO || OO.face.key === Ey ? null : {
          badgeKey: OO.key,
          tierKey: Ey
        }
      })), [zy, ny] = (0, kO.useState)(null !== Ey), [dy, By] = (0, kO.useState)((() => ({
        withRecord: yO.hasRecord,
        key: null !== Ey && void 0 !== Ey ? Ey : (0, tO.o)(yO, Oy[0].badges)
      })));
      !dy.withRecord && yO.hasRecord && By({
        withRecord: !0,
        key: null !== Ey && void 0 !== Ey ? Ey : (0, tO.o)(yO, Oy[0].badges)
      }), (0, kO.useEffect)((() => {
        if (null === Ey) return;
        const OO = requestAnimationFrame((() => {
          var OO;
          const yO = null === (OO = UO.current) || void 0 === OO ? void 0 : OO.querySelector(".AchievementCabinetBadge.Picked");
          null === yO || void 0 === yO || yO.scrollIntoView({
            block: window.matchMedia(PO).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(OO)
        }
      }), []);
      const Hy = null !== bO && void 0 !== bO ? bO : dy.key,
        Qy = null === Hy ? null : (0, tO.g)(yy, Hy),
        hy = (0, kO.useCallback)(((OO, yO) => {
          DO(OO), Ly(null), ny(!0), null !== yO && window.matchMedia(PO).matches && requestAnimationFrame((() => {
            yO.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        Vy = Oy.map((OO => {
          let {
            set: yO,
            summary: EO
          } = OO;
          return {
            value: yO.scope,
            icon: EO.mastered ? "crown" : yO.scope === dO.ib ? "user" : "gamepad",
            label: (0, ZO.x)(wO, yO.scope)
          }
        }));
      (0, aO.f)(yO).length > 0 && Vy.push({
        value: AO,
        icon: "hammer",
        label: wO("achievements:creatorGames")
      });
      const ty = (0, VO.e)({
          pages: Vy.map((OO => OO.value)),
          bodyRef: UO,
          innerRef: RO,
          tabsRef: mO,
          mountedCount: Vy.length,
          lastMounted: null
        }),
        gy = OO => {
          if (OO !== AO) {
            var yO, EO;
            const kO = Oy.find((yO => yO.set.scope === OO)).badges,
              LO = null !== (yO = (0, tO.m)(kO)) && void 0 !== yO ? yO : null === (EO = kO[0]) || void 0 === EO ? void 0 : EO.key;
            LO && (DO(LO), Ly(null))
          }(0, LO.flushSync)((() => {
            ny(!1)
          })), ty.jumpTo(OO)
        },
        wy = iO && (0, JO.jsxs)("div", {
          ...MO.row(),
          ref: GO,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: BO.d
          }, ((OO, EO) => {
            const kO = EO < yO.showcase.length ? (0, uO.h)(yO, yO.showcase[EO]) : null,
              LO = MO.slot(EO, null !== kO),
              zO = {
                ...LO.props,
                className: nO()("AchievementCabinetShowcaseSlot", {
                  Dragged: LO.dragged,
                  DropTarget: LO.target,
                  DropOver: LO.over
                })
              };
            return kO ? (0, JO.jsx)("button", {
              ...zO,
              type: "button",
              onClick: OO => {
                hy(kO.key, lO ? null : OO.currentTarget)
              },
              children: (0, JO.jsx)(KO.d, {
                scope: kO.scope,
                id: kO.id,
                locked: !1
              })
            }, EO) : (0, JO.jsx)("span", {
              ...zO
            }, EO)
          })), (0, JO.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: wO("achievements:showcaseLabel")
          })]
        });
      return (0, JO.jsxs)("div", {
        ref: vO,
        className: nO()("AchievementCabinetView", {
          SheetOpen: zy && null !== Qy
        }),
        children: [!gO && (0, JO.jsx)(YO, {
          tabs: Vy,
          onPick: gy
        }), (0, JO.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, JO.jsxs)("div", {
            ...MO.off(),
            ref: fO,
            className: "AchievementCabinetShelvesColumn",
            children: [lO && wy, (0, JO.jsx)("div", {
              ...ty.scrollerProps,
              ref: UO,
              className: nO()("AchievementCabinetShelves", {
                MoreBelow: IO
              }),
              children: (0, JO.jsxs)("div", {
                ref: RO,
                className: "AchievementCabinetShelvesInner",
                children: [gO && (0, JO.jsx)(QO.e, {
                  tabs: Vy,
                  value: ty.lit,
                  ariaLabel: wO("achievements:tab"),
                  reselectable: !0,
                  onChange: gy,
                  rowRef: mO
                }), !lO && wy, Oy.map((OO => {
                  let {
                    set: kO,
                    badges: LO,
                    summary: zO,
                    retiresAtMs: nO
                  } = OO;
                  return (0, JO.jsx)(qO, {
                    snapshot: yO,
                    set: kO,
                    badges: LO,
                    summary: zO,
                    retiresAtMs: nO,
                    nowMs: jO,
                    rarities: EO.rarities,
                    picked: Qy,
                    onPick: hy,
                    dragProps: MO.shelfBadge,
                    sectionRef: ty.sectionRef(kO.scope)
                  }, kO.scope)
                })), TO.length > 0 && (0, JO.jsx)(xO, {
                  groups: TO,
                  rarities: EO.rarities,
                  picked: Qy,
                  onPick: hy,
                  dragProps: MO.shelfBadge
                }), (0, JO.jsx)("div", {
                  ref: ty.sectionRef(AO),
                  children: (0, JO.jsx)(NO.d, {
                    snapshot: yO
                  })
                }), (0, JO.jsx)("div", {
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), Qy && (0, JO.jsx)(pO, {
            badge: Qy,
            snapshot: yO,
            context: EO,
            shownKey: (null === ky || void 0 === ky ? void 0 : ky.badgeKey) === Qy.key ? ky.tierKey : null,
            onShowTier: OO => {
              Ly({
                badgeKey: Qy.key,
                tierKey: OO
              })
            },
            onClose: () => {
              ny(!1)
            },
            nowMs: jO
          }, Qy.key)]
        })]
      })
    }
  },
  43285: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO
    });
    var kO = EO(58);

    function LO(OO) {
      let {
        pages: yO,
        bodyRef: EO,
        innerRef: LO,
        tabsRef: zO,
        mountedCount: nO,
        lastMounted: dO,
        placeFocused: BO
      } = OO;
      const HO = (0, kO.useRef)(new Map),
        [QO, hO] = (0, kO.useState)(null),
        VO = (0, kO.useRef)(QO),
        tO = (0, kO.useRef)(0),
        [gO, wO] = (0, kO.useState)(yO[0]),
        bO = null !== QO && void 0 !== QO ? QO : yO.includes(gO) ? gO : yO[0],
        DO = (0, kO.useRef)(BO);
      DO.current = BO;
      const UO = OO => {
          VO.current = OO, hO(OO)
        },
        RO = OO => {
          var yO;
          const kO = EO.current,
            LO = HO.current.get(OO);
          void 0 !== LO && (!0 !== (null === (yO = DO.current) || void 0 === yO ? void 0 : yO.call(DO, LO)) && (null === LO.previousElementSibling ? kO.scrollTop = 0 : LO.scrollIntoView({
            block: "start"
          })), tO.current = kO.scrollTop)
        },
        KO = () => {
          null !== VO.current && RO(VO.current)
        },
        cO = () => {
          const OO = EO.current,
            kO = OO.getBoundingClientRect().top,
            LO = yO.map((OO => {
              var yO, EO;
              return (null !== (yO = null === (EO = HO.current.get(OO)) || void 0 === EO ? void 0 : EO.getBoundingClientRect().top) && void 0 !== yO ? yO : 1 / 0) - kO
            })),
            zO = null === dO && OO.scrollTop + OO.clientHeight >= OO.scrollHeight - 1;
          wO(yO[function(OO, yO) {
            if (yO) return OO.length - 1;
            const EO = OO.findLastIndex((OO => OO <= 1));
            return Math.max(0, EO)
          }(LO, zO)])
        },
        FO = () => {
          null !== VO.current && (UO(null), cO())
        };
      (0, kO.useLayoutEffect)((() => {
        null === VO.current || yO.includes(VO.current) || FO()
      })), (0, kO.useLayoutEffect)((() => {
        const OO = VO.current;
        null !== OO && (null === dO || yO.indexOf(dO) < yO.indexOf(OO)) && RO(OO)
      }), [nO]), (0, kO.useEffect)((() => {
        const OO = new ResizeObserver(KO);
        return OO.observe(EO.current), OO.observe(LO.current), () => {
          OO.disconnect()
        }
      }), []);
      const fO = (0, kO.useRef)(new Map);
      return {
        lit: bO,
        held: QO,
        jumpTo: OO => {
          UO(OO), RO(OO)
        },
        placeHeld: KO,
        sectionRef: OO => {
          let yO = fO.current.get(OO);
          return void 0 === yO && (yO = yO => {
            yO ? HO.current.set(OO, yO) : HO.current.delete(OO)
          }, fO.current.set(OO, yO)), yO
        },
        scrollerProps: {
          onScroll: () => {
            null === VO.current ? cO() : Math.abs(EO.current.scrollTop - tO.current) > 1 && FO()
          },
          onClick: OO => {
            var yO;
            null !== (yO = zO.current) && void 0 !== yO && yO.contains(OO.target) || FO()
          },
          onFocus: OO => {
            var yO;
            const EO = null === VO.current ? null : HO.current.get(VO.current);
            !EO || EO.contains(OO.target) || null !== (yO = zO.current) && void 0 !== yO && yO.contains(OO.target) || FO()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);