export const id = 345;
export const ids = [345];
export const modules = {
  44828: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => MY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(41285),
      BY = bY(1517),
      VY = bY(1813),
      yY = bY(6744),
      pY = bY(43582),
      ZY = bY(446),
      fY = bY(41260),
      CY = bY(41278),
      oY = bY(1418);
    const FY = (0, lY.memo)((function(YY) {
      let {
        badge: QY,
        rarities: bY,
        picked: lY,
        onPick: HY,
        dragProps: qY,
        endsIn: VY = null,
        caption: yY = null
      } = YY;
      const {
        t: ZY,
        selectedLanguage: FY
      } = (0, BY.B)(), {
        face: xY
      } = QY, KY = QY.tiers.length > 1, eY = bY.get(xY.key), DY = (0, pY.l)(QY), GY = null !== DY, AY = [(0, CY.J)(ZY, xY), ...eY ? [(0, CY.x)(ZY, FY.code, eY)] : [], ...GY ? [ZY("achievements:toClaimTag")] : [], ...VY ? [(0, CY.r)(ZY, FY.code, VY)] : [], ...null !== yY ? [yY] : []].join(" \xb7 ");
      return (0, oY.jsxs)("button", {
        ...qY,
        type: "button",
        className: vY()("AchievementCabinetBadge", {
          Picked: lY,
          ToClaim: GY
        }),
        "aria-pressed": lY,
        title: AY,
        onClick: YY => {
          HY(QY.key, YY.currentTarget)
        },
        children: [(0, oY.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, oY.jsx)(fY.b, {
            scope: xY.scope,
            id: xY.id,
            locked: null === xY.unlockedAt,
            hidden: xY.hidden,
            lockBadge: !1
          }), DY && (0, oY.jsx)("span", {
            className: vY()("AchievementCabinetBadgeClaim", {
              Here: DY.here
            })
          }), VY && (0, oY.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, CY.H)(ZY, FY.code, VY)
          }), KY && (0, oY.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: QY.tiers.map((YY => (0, oY.jsx)("span", {
              className: vY()("AchievementCabinetBadgeTier", {
                Earned: null !== YY.unlockedAt,
                ToClaim: YY.toClaim
              })
            }, YY.key)))
          })]
        }), null !== yY && (0, oY.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: yY
        })]
      })
    }), xY);

    function xY(YY, QY) {
      let {
        endsIn: bY = null,
        ...lY
      } = YY, {
        endsIn: HY = null,
        ...vY
      } = QY;
      return (0, ZY.Cd)(lY, vY) && (0, ZY.Cd)(bY, HY)
    }
    var KY = bY(1900),
      eY = bY(1792),
      DY = bY(43595),
      GY = bY(43601),
      AY = bY(43604),
      LY = bY(43612),
      mY = bY(43619),
      PY = bY(43628),
      rY = bY(43634),
      jY = bY(1587);

    function cY(YY) {
      let {
        badge: QY,
        snapshot: bY,
        context: HY,
        shownKey: qY,
        onShowTier: ZY,
        onClose: FY,
        nowMs: xY
      } = YY;
      const {
        t: eY,
        selectedLanguage: mY
      } = (0, BY.B)(), PY = (0, pY.x)(QY, qY), cY = (0, pY.u)(QY, PY), zY = null === PY.unlockedAt, iY = (0, CY.j)(eY, PY), uY = zY ? PY : QY.next, OY = null === uY || null === uY.countsIn || uY.hidden ? null : (0, CY.f)(eY, uY.countsIn, uY.scope, uY.countsInMaxPerMinute), WY = HY.rarities.get(PY.key), tY = zY || PY.toClaim ? (0, CY.R)(eY, mY.code, PY.xp) : null, EY = (0, LY.i)(eY, mY.code, PY, xY), UY = (0, lY.useRef)(null), NY = (0, lY.useRef)(null), {
        after: IY
      } = (0, yY.f)(UY, "y", PY.key), sY = (0, lY.useRef)(!0);
      return (0, lY.useEffect)((() => {
        var YY;
        null === qY || sY.current || (null === (YY = NY.current) || void 0 === YY || YY.focus());
        sY.current = !1
      }), [qY]), (0, oY.jsxs)(jY.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: UY,
        className: vY()("AchievementCabinetDetail", (0, GY.d)(PY.difficulty), {
          MoreBelow: IY
        }),
        children: [(0, oY.jsx)(KY.R, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: eY("notifications:close"),
          onClick: FY,
          children: (0, oY.jsx)(VY.e, {
            name: "xmark"
          })
        }), (0, oY.jsxs)("div", {
          ref: NY,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, oY.jsx)(fY.b, {
            className: "AchievementCabinetDetailIcon",
            scope: PY.scope,
            id: PY.id,
            locked: zY,
            hidden: PY.hidden
          }), (0, oY.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, oY.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, CY.J)(eY, PY)
            }), (0, oY.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, oY.jsx)("span", {
                children: (0, CY.B)(eY, PY.scope)
              }), PY.tier && (0, oY.jsx)("span", {
                children: (0, CY.F)(eY, PY.tier)
              }), (0, oY.jsx)(GY.b, {
                difficulty: PY.difficulty
              }), null !== tY && (0, oY.jsx)("span", {
                children: tY
              }), PY.toClaim && (0, oY.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: eY("achievements:toClaimTag")
              }), null !== EY && (0, oY.jsx)("span", {
                children: EY
              })]
            })]
          })]
        }), (iY || null !== OY) && (0, oY.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [iY, null !== OY && (0, oY.jsx)(dY, {
            text: OY
          })]
        }), (0, oY.jsx)(hY, {
          view: PY
        }), WY && (0, oY.jsx)(rY.d, {
          rarity: WY
        }), null !== PY.companion && (0, oY.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, oY.jsx)(VY.e, {
            name: "user-group"
          }), eY("achievements:earnedWith", {
            name: PY.companion
          })]
        }), HY.friends && (0, oY.jsx)(AY.c, {
          friends: HY.friends,
          achievementKey: PY.key,
          companion: PY.companion
        }), (HY.claims || HY.saveShowcase) && (0, oY.jsxs)("div", {
          className: vY()("AchievementCabinetDetailActions", {
            Hidden: zY
          }),
          children: [HY.claims && (0, oY.jsx)(DY.g, {
            badge: QY,
            claims: HY.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== QY.face.unlockedAt && HY.saveShowcase && (0, oY.jsx)(gY, {
            badge: QY,
            snapshot: bY,
            save: HY.saveShowcase
          })]
        }), cY.length > 0 && (0, oY.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: cY.map((YY => (0, oY.jsx)("li", {
            children: (0, oY.jsx)(wY, {
              view: YY,
              next: YY === QY.next,
              onPick: () => {
                ZY(YY.key)
              }
            })
          }, YY.key)))
        })]
      })
    }

    function hY(YY) {
      let {
        view: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: lY
      } = (0, BY.B)();
      return null !== QY.unlockedAt ? (0, oY.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: QY.undated ? bY("achievements:earned") : bY("achievements:unlockedOn", {
          date: (0, CY.d)(lY.code, QY.unlockedAt)
        })
      }) : QY.hidden ? (0, oY.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: bY("achievements:secretProgress")
      }) : QY.progress && (0, oY.jsx)(PY.c, {
        value: QY.progress.value,
        target: QY.progress.target
      })
    }

    function wY(YY) {
      let {
        view: QY,
        next: bY,
        onPick: lY
      } = YY;
      const {
        t: HY,
        selectedLanguage: qY
      } = (0, BY.B)(), VY = null === QY.unlockedAt, yY = VY ? (0, CY.R)(HY, qY.code, QY.xp) : QY.undated ? HY("achievements:earned") : (0, CY.d)(qY.code, QY.unlockedAt);
      return (0, oY.jsxs)("button", {
        type: "button",
        className: vY()("AchievementCabinetTier", (0, GY.d)(QY.difficulty), {
          Locked: VY,
          Next: bY
        }),
        onClick: lY,
        children: [(0, oY.jsx)(fY.b, {
          scope: QY.scope,
          id: QY.id,
          locked: VY,
          hidden: QY.hidden,
          lockBadge: !1
        }), (0, oY.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, oY.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, oY.jsx)("span", {
              children: (0, CY.J)(HY, QY)
            }), (0, oY.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, oY.jsx)(GY.b, {
                difficulty: QY.difficulty
              }), null !== yY && (0, oY.jsxs)("span", {
                children: [yY, QY.toClaim && (0, oY.jsxs)(oY.Fragment, {
                  children: [" \xb7 ", (0, oY.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: HY("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, oY.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, CY.j)(HY, QY)
          }), bY && (0, oY.jsx)(hY, {
            view: QY
          })]
        })]
      })
    }

    function dY(YY) {
      let {
        text: QY
      } = YY;
      return (0, oY.jsx)(eY.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, oY.jsx)("div", {
          className: "CircleInfoTooltip",
          children: QY
        }),
        children: (0, oY.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": QY,
          children: (0, oY.jsx)(VY.e, {
            name: "circle-question"
          })
        })
      })
    }

    function gY(YY) {
      let {
        badge: QY,
        snapshot: bY,
        save: HY
      } = YY;
      const {
        t: vY
      } = (0, BY.B)(), [yY, ZY] = (0, lY.useState)(!1), fY = (0, mY.i)(), [CY, FY] = (0, lY.useState)(null), xY = YY => (0, pY.d)(QY, YY), DY = bY.showcase.some(xY), GY = !DY && bY.showcase.length >= qY.f;
      return (0, oY.jsxs)(oY.Fragment, {
        children: [(0, oY.jsx)(eY.g, {
          tooltipInner: vY("achievements:showcaseFull"),
          hideTooltip: !GY,
          children: (0, oY.jsxs)(KY.Y, {
            className: "AchievementCabinetDetailAction",
            active: DY,
            disabled: GY || yY || fY,
            onClick: () => {
              const YY = QY.face.key;
              ZY(!0), FY(null), HY(DY ? bY.showcase.filter((YY => !xY(YY))) : [...bY.showcase, YY]).catch((QY => {
                console.warn("Couldn't save the achievement showcase", QY), FY(YY)
              })).finally((() => {
                ZY(!1)
              }))
            },
            children: [(0, oY.jsx)(VY.e, {
              name: "star"
            }), vY(DY ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), CY === QY.face.key && (0, oY.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: vY("achievements:showcaseFailed")
        })]
      })
    }

    function zY(YY) {
      let {
        groups: QY,
        rarities: bY,
        picked: lY,
        onPick: HY,
        dragProps: vY
      } = YY;
      const {
        t: qY,
        selectedLanguage: VY
      } = (0, BY.B)();
      return (0, oY.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, oY.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, oY.jsx)("span", {
            children: qY("achievements:limitedTime")
          })
        }), QY.map((YY => {
          var QY;
          let {
            set: BY,
            badges: yY
          } = YY;
          return (0, oY.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [BY && (0, oY.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, CY.B)(qY, BY.scope)
            }), (0, oY.jsx)(jY.c, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: yY.map((YY => {
                const QY = (0, LY.k)(YY.face.definition);
                return (0, oY.jsx)(FY, {
                  badge: YY,
                  rarities: bY,
                  picked: YY === lY,
                  onPick: HY,
                  dragProps: vY(YY),
                  caption: null === QY ? null : (0, CY.e)(VY.code, QY)
                }, YY.key)
              }))
            })]
          }, null !== (QY = null === BY || void 0 === BY ? void 0 : BY.scope) && void 0 !== QY ? QY : "")
        }))]
      })
    }
    var iY = bY(43638),
      uY = bY(43587),
      OY = bY(43654);
    const WY = (0, lY.memo)((function(YY) {
      let {
        snapshot: QY,
        sets: bY,
        onPick: HY,
        onCreatorGames: qY
      } = YY;
      const {
        t: VY
      } = (0, BY.B)(), pY = (0, OY.f)(QY), ZY = (0, lY.useRef)(null), fY = `${bY.map((YY=>YY.scope)).join()}/${pY.length>0}`, {
        before: FY,
        after: xY
      } = (0, yY.f)(ZY, "x", fY), KY = (YY, QY) => {
        const bY = ZY.current,
          lY = YY * bY.clientWidth * .75,
          HY = (0, yY.d)(bY, "x", bY.scrollLeft + lY),
          vY = YY < 0 ? bY.firstElementChild : bY.lastElementChild;
        (YY < 0 ? !HY.before : !HY.after) && vY instanceof HTMLElement && document.activeElement === QY && QY.matches(":focus-visible") && vY.focus({
          preventScroll: !0
        }), bY.scrollBy({
          left: lY,
          behavior: "smooth"
        })
      };
      return (0, oY.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [FY && (0, oY.jsx)(tY, {
          direction: -1,
          onClick: KY
        }), (0, oY.jsxs)("div", {
          ref: ZY,
          className: vY()("AchievementSetPicker", {
            FadeBefore: FY,
            FadeAfter: xY
          }),
          children: [bY.map((YY => {
            const bY = (0, uY.y)(QY, YY);
            return (0, oY.jsx)(EY, {
              name: (0, CY.B)(VY, YY.scope),
              count: VY("achievements:unlockedCount", {
                unlocked: bY.unlocked,
                total: bY.total
              }),
              toClaim: bY.toClaim,
              mastered: bY.mastered,
              onClick: () => {
                HY(YY.scope)
              }
            }, YY.scope)
          })), pY.length > 0 && (0, oY.jsx)(EY, {
            name: VY("achievements:creatorGames"),
            count: VY("achievements:creatorUnlockedCount", {
              count: pY.reduce(((YY, QY) => YY + QY.unlocked), 0)
            }),
            mastered: !1,
            onClick: qY
          })]
        }), xY && (0, oY.jsx)(tY, {
          direction: 1,
          onClick: KY
        })]
      })
    }));

    function tY(YY) {
      let {
        direction: QY,
        onClick: bY
      } = YY;
      const {
        t: lY
      } = (0, BY.B)();
      return (0, oY.jsx)("button", {
        type: "button",
        className: vY()("AchievementSetPickerArrow", QY < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": lY(QY < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: YY => {
          bY(QY, YY.currentTarget)
        },
        children: (0, oY.jsx)(VY.e, {
          name: QY < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function EY(YY) {
      let {
        name: QY,
        count: bY,
        toClaim: lY = 0,
        mastered: HY,
        onClick: qY
      } = YY;
      const {
        t: VY,
        selectedLanguage: yY
      } = (0, BY.B)(), pY = VY("achievements:toClaim", {
        count: lY.toLocaleString(yY.code)
      });
      return (0, oY.jsxs)("div", {
        ...(0, KY.fb)({
          focusOnClick: !1
        }),
        className: vY()("AchievementSetPickerChip", {
          Mastered: HY
        }),
        onClick: qY,
        children: [(0, oY.jsx)("span", {
          className: "AchievementSetPickerName",
          children: QY
        }), (0, oY.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: bY
        }), lY > 0 && (0, oY.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: pY,
          "aria-label": pY,
          children: lY.toLocaleString(yY.code)
        })]
      })
    }
    var UY = bY(43662);
    const NY = "(max-width: 600px)",
      IY = .6,
      sY = 120;

    function nY(YY, QY) {
      return QY.offsetHeight + (parseFloat(getComputedStyle(YY).rowGap) || 0)
    }

    function MY(YY) {
      let {
        snapshot: QY,
        context: bY,
        openOnKey: HY = null
      } = YY;
      const {
        t: ZY,
        selectedLanguage: xY
      } = (0, BY.B)(), [KY, eY] = (0, lY.useState)(null), DY = (0, lY.useRef)(new Map), GY = (0, lY.useRef)(null), AY = (0, lY.useRef)(null), PY = (0, lY.useRef)(null), rY = (0, lY.useRef)(null), hY = (0, lY.useRef)(null), wY = (0, LY.n)(QY.shown.sets), dY = (0, lY.useMemo)((() => (0, pY.m)(QY, wY)), [QY, wY]), gY = dY.map((YY => YY.scope)).join(), OY = void 0 === QY.otherPlayer || null !== bY.saveShowcase, tY = function(YY, QY) {
        const [bY, HY] = (0, lY.useState)(null), vY = QY && !1 !== bY, {
          cabinet: qY,
          column: BY,
          showcase: VY,
          shelves: yY
        } = YY;
        (0, lY.useLayoutEffect)((() => {
          const YY = qY.current,
            QY = BY.current,
            bY = VY.current;
          if (null === YY || null === QY || null === bY) return;
          const lY = () => {
            const lY = window.matchMedia(NY).matches ? YY.clientHeight * IY : 0;
            HY(QY.clientHeight - lY - nY(QY, bY) >= sY)
          };
          lY();
          const vY = new ResizeObserver(lY);
          return vY.observe(QY), vY.observe(bY), () => {
            vY.disconnect()
          }
        }), [qY, BY, VY, vY]);
        const pY = (0, lY.useRef)(null);
        return (0, lY.useLayoutEffect)((() => {
          if (null === bY) return;
          const YY = pY.current;
          if (pY.current = vY, !1 !== YY || !vY) return;
          const QY = BY.current,
            lY = VY.current,
            HY = yY.current,
            qY = null === HY || void 0 === HY ? void 0 : HY.querySelector(".AchievementCabinetBadge.Picked");
          if (QY && lY && HY && qY) {
            const YY = qY.getBoundingClientRect(),
              bY = HY.getBoundingClientRect().top - YY.top;
            bY > 0 && bY < nY(QY, lY) + YY.height && (HY.scrollTop -= bY)
          }
        }), [BY, VY, yY, vY, bY]), vY
      }({
        cabinet: hY,
        column: PY,
        showcase: rY,
        shelves: AY
      }, OY && QY.showcase.length > 0), EY = (0, lY.useMemo)((() => (0, LY.h)(QY, wY)), [QY, wY]), {
        after: MY
      } = (0, yY.f)(AY, "y", `${gY}|${tY}|${EY.length>0}`), {
        saveShowcase: aY
      } = bY, XY = (0, mY.i)(), TY = (0, UY.b)(QY.showcase, aY && !XY ? YY => {
        aY(YY).catch((YY => {
          console.warn("Couldn't save the achievement showcase", YY)
        }))
      } : null, AY), RY = (0, lY.useMemo)((() => dY.map((YY => ({
        set: YY,
        badges: (0, pY.w)(QY, YY, wY),
        mastered: (0, uY.y)(QY, YY, wY).mastered,
        retiresAtMs: (0, LY.l)(YY)
      })))), [QY, dY, wY]), SY = (0, lY.useMemo)((() => [...RY, ...EY].flatMap((YY => YY.badges))), [RY, EY]), [JY] = (0, lY.useState)((() => null !== HY && (0, pY.h)(SY, HY) ? HY : null)), [kY, YQ] = (0, lY.useState)((() => {
        const YY = null === JY ? null : (0, pY.h)(SY, JY);
        return null === JY || null === YY || YY.face.key === JY ? null : {
          badgeKey: YY.key,
          tierKey: JY
        }
      })), [QQ, bQ] = (0, lY.useState)(null !== JY), [lQ, HQ] = (0, lY.useState)((() => ({
        withRecord: QY.hasRecord,
        key: null !== JY && void 0 !== JY ? JY : (0, pY.r)(QY, RY[0].badges)
      })));
      !lQ.withRecord && QY.hasRecord && HQ({
        withRecord: !0,
        key: null !== JY && void 0 !== JY ? JY : (0, pY.r)(QY, RY[0].badges)
      }), (0, lY.useEffect)((() => {
        if (null === JY) return;
        const YY = requestAnimationFrame((() => {
          var YY;
          const QY = null === (YY = AY.current) || void 0 === YY ? void 0 : YY.querySelector(".AchievementCabinetBadge.Picked");
          null === QY || void 0 === QY || QY.scrollIntoView({
            block: window.matchMedia(NY).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(YY)
        }
      }), []);
      const vQ = null !== KY && void 0 !== KY ? KY : lQ.key,
        qQ = null === vQ ? null : (0, pY.h)(SY, vQ),
        BQ = (0, lY.useCallback)(((YY, QY) => {
          eY(YY), YQ(null), bQ(!0), null !== QY && window.matchMedia(NY).matches && requestAnimationFrame((() => {
            QY.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        VQ = (0, lY.useCallback)((YY => {
          var QY, bY, lY;
          const HY = RY.find((QY => QY.set.scope === YY)).badges,
            vY = null !== (QY = (0, pY.o)(HY)) && void 0 !== QY ? QY : null === (bY = HY[0]) || void 0 === bY ? void 0 : bY.key;
          vY && (eY(vY), YQ(null)), bQ(!1), null === (lY = DY.current.get(YY)) || void 0 === lY || lY.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), [RY]),
        yQ = (0, lY.useCallback)((() => {
          var YY;
          bQ(!1), null === (YY = GY.current) || void 0 === YY || YY.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), []),
        pQ = OY && (0, oY.jsxs)("div", {
          ...TY.row(),
          ref: rY,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: qY.f
          }, ((YY, bY) => {
            const lY = bY < QY.showcase.length ? (0, uY.j)(QY, QY.showcase[bY]) : null,
              HY = TY.slot(bY, null !== lY),
              qY = {
                ...HY.props,
                className: vY()("AchievementCabinetShowcaseSlot", {
                  Dragged: HY.dragged,
                  DropTarget: HY.target,
                  DropOver: HY.over
                })
              };
            return lY ? (0, oY.jsx)("button", {
              ...qY,
              type: "button",
              onClick: YY => {
                BQ(lY.key, tY ? null : YY.currentTarget)
              },
              children: (0, oY.jsx)(fY.b, {
                scope: lY.scope,
                id: lY.id,
                locked: !1
              })
            }, bY) : (0, oY.jsx)("span", {
              ...qY
            }, bY)
          })), (0, oY.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: ZY("achievements:showcaseLabel")
          })]
        });
      return (0, oY.jsxs)("div", {
        ref: hY,
        className: vY()("AchievementCabinetView", {
          SheetOpen: QQ && null !== qQ
        }),
        children: [(0, oY.jsx)(WY, {
          snapshot: QY,
          sets: dY,
          onPick: VQ,
          onCreatorGames: yQ
        }), (0, oY.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, oY.jsxs)("div", {
            ...TY.off(),
            ref: PY,
            className: "AchievementCabinetShelvesColumn",
            children: [tY && pQ, (0, oY.jsxs)("div", {
              ref: AY,
              className: vY()("AchievementCabinetShelves", {
                MoreBelow: MY
              }),
              children: [!tY && pQ, RY.map((YY => {
                let {
                  set: lY,
                  badges: HY,
                  mastered: vY,
                  retiresAtMs: qY
                } = YY;
                const BY = (0, uY.u)(QY, lY.scope),
                  yY = null === qY || vY ? null : (0, LY.d)(qY, wY);
                return (0, oY.jsxs)("section", {
                  ref: YY => {
                    YY ? DY.current.set(lY.scope, YY) : DY.current.delete(lY.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, oY.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [vY && (0, oY.jsx)(VY.e, {
                      name: "crown"
                    }), (0, oY.jsx)("span", {
                      children: (0, CY.B)(ZY, lY.scope)
                    }), BY > 0 && (0, oY.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === BY ? ZY("achievements:secretsEarnedOne") : ZY("achievements:secretsEarnedMany", {
                        count: BY.toLocaleString(xY.code)
                      })
                    }), yY && (0, oY.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, CY.r)(ZY, xY.code, yY)
                    })]
                  }), (0, oY.jsx)(jY.c, {
                    level: 3,
                    surface: "panel",
                    className: "AchievementCabinetShelfItems",
                    children: HY.map((YY => {
                      const QY = (0, LY.f)(YY, wY);
                      return (0, oY.jsx)(FY, {
                        badge: YY,
                        rarities: bY.rarities,
                        picked: YY === qQ,
                        onPick: BQ,
                        dragProps: TY.shelfBadge(YY),
                        endsIn: null === QY || QY === qY ? null : (0, LY.d)(QY, wY)
                      }, YY.key)
                    }))
                  })]
                }, lY.scope)
              })), EY.length > 0 && (0, oY.jsx)(zY, {
                groups: EY,
                rarities: bY.rarities,
                picked: qQ,
                onPick: BQ,
                dragProps: TY.shelfBadge
              }), (0, oY.jsx)("div", {
                ref: GY,
                children: (0, oY.jsx)(iY.e, {
                  snapshot: QY
                })
              }), (0, oY.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), qQ && (0, oY.jsx)(cY, {
            badge: qQ,
            snapshot: QY,
            context: bY,
            shownKey: (null === kY || void 0 === kY ? void 0 : kY.badgeKey) === qQ.key ? kY.tierKey : null,
            onShowTier: YY => {
              YQ({
                badgeKey: qQ.key,
                tierKey: YY
              })
            },
            onClose: () => {
              bQ(!1)
            },
            nowMs: wY
          }, qQ.key)]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);