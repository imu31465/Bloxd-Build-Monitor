export const id = 366;
export const ids = [366];
export const modules = {
  45706: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Jw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(41611),
      pw = Uw(1527),
      ow = Uw(1853),
      Lw = Uw(7036),
      Kw = Uw(44480),
      tw = Uw(472),
      ew = Uw(38027),
      Qw = Uw(41606),
      hw = Uw(1428);
    const Ew = (0, Fw.memo)((function(ww) {
      let {
        badge: Pw,
        rarities: Uw,
        picked: Fw,
        onPick: Dw,
        dragProps: jw,
        endsIn: ow = null,
        caption: Lw = null
      } = ww;
      const {
        t: tw,
        selectedLanguage: Ew
      } = (0, pw.F)(), {
        face: Zw
      } = Pw, gw = Pw.tiers.length > 1, Ww = Uw.get(Zw.key), nw = (0, Kw.j)(Pw), sw = null !== nw, aw = [(0, Qw.H)(tw, Zw), ...Ww ? [(0, Qw.u)(tw, Ew.code, Ww)] : [], ...sw ? [tw("achievements:toClaimTag")] : [], ...ow ? [(0, Qw.n)(tw, Ew.code, ow)] : [], ...null !== Lw ? [Lw] : []].join(" \xb7 ");
      return (0, hw.jsxs)("button", {
        ...jw,
        type: "button",
        className: uw()("AchievementCabinetBadge", {
          Picked: Fw,
          ToClaim: sw
        }),
        "aria-pressed": Fw,
        title: aw,
        onClick: ww => {
          Dw(Pw.key, ww.currentTarget)
        },
        children: [(0, hw.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, hw.jsx)(ew.d, {
            scope: Zw.scope,
            id: Zw.id,
            locked: null === Zw.unlockedAt,
            hidden: Zw.hidden,
            lockBadge: !1
          }), nw && (0, hw.jsx)("span", {
            className: uw()("AchievementCabinetBadgeClaim", {
              Here: nw.here
            })
          }), ow && (0, hw.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, Qw.G)(tw, Ew.code, ow)
          }), gw && (0, hw.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: Pw.tiers.map((ww => (0, hw.jsx)("span", {
              className: uw()("AchievementCabinetBadgeTier", {
                Earned: null !== ww.unlockedAt,
                ToClaim: ww.toClaim
              })
            }, ww.key)))
          })]
        }), null !== Lw && (0, hw.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: Lw
        })]
      })
    }), Zw);

    function Zw(ww, Pw) {
      let {
        endsIn: Uw = null,
        ...Fw
      } = ww, {
        endsIn: Dw = null,
        ...uw
      } = Pw;
      return (0, tw.rd)(Fw, uw) && (0, tw.rd)(Uw, Dw)
    }
    var gw = Uw(1943),
      Ww = Uw(1825),
      nw = Uw(44485),
      sw = Uw(44488),
      aw = Uw(44497),
      Aw = Uw(44508),
      lw = Uw(44516),
      dw = Uw(44524),
      Hw = Uw(44528),
      qw = Uw(1597);

    function Mw(ww) {
      let {
        badge: Pw,
        snapshot: Uw,
        context: Dw,
        shownKey: jw,
        onShowTier: tw,
        onClose: Ew,
        nowMs: Zw
      } = ww;
      const {
        t: Ww,
        selectedLanguage: lw
      } = (0, pw.F)(), dw = (0, Kw.C)(Pw, jw), Mw = (0, Kw.u)(Pw, dw), Yw = null === dw.unlockedAt, Sw = (0, Qw.k)(Ww, dw), iw = Yw ? dw : Pw.next, kw = null === iw || null === iw.countsIn || iw.hidden ? null : (0, Qw.j)(Ww, iw.countsIn, iw.scope, iw.countsInMaxPerMinute), xw = Dw.rarities.get(dw.key), Gw = Yw || dw.toClaim ? (0, Qw.U)(Ww, lw.code, dw.xp) : null, vw = (0, Aw.m)(Ww, lw.code, dw, Zw), Cw = (0, Fw.useRef)(null), yw = (0, Fw.useRef)(null), {
        after: Rw
      } = (0, Lw.g)(Cw, "y", dw.key), Ow = (0, Fw.useRef)(!0);
      return (0, Fw.useEffect)((() => {
        var ww;
        null === jw || Ow.current || (null === (ww = yw.current) || void 0 === ww || ww.focus());
        Ow.current = !1
      }), [jw]), (0, hw.jsxs)(qw.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: Cw,
        className: uw()("AchievementCabinetDetail", (0, sw.d)(dw.difficulty), {
          MoreBelow: Rw
        }),
        children: [(0, hw.jsx)(gw.P, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: Ww("notifications:close"),
          onClick: Ew,
          children: (0, hw.jsx)(ow.b, {
            name: "xmark"
          })
        }), (0, hw.jsxs)("div", {
          ref: yw,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, hw.jsx)(ew.d, {
            className: "AchievementCabinetDetailIcon",
            scope: dw.scope,
            id: dw.id,
            locked: Yw,
            hidden: dw.hidden
          }), (0, hw.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, hw.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, Qw.H)(Ww, dw)
            }), (0, hw.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, hw.jsx)("span", {
                children: (0, Qw.y)(Ww, dw.scope)
              }), dw.tier && (0, hw.jsx)("span", {
                children: (0, Qw.C)(Ww, dw.tier)
              }), (0, hw.jsx)(sw.b, {
                difficulty: dw.difficulty
              }), null !== Gw && (0, hw.jsx)("span", {
                children: Gw
              }), dw.toClaim && (0, hw.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: Ww("achievements:toClaimTag")
              }), null !== vw && (0, hw.jsx)("span", {
                children: vw
              })]
            })]
          })]
        }), (Sw || null !== kw) && (0, hw.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Sw, null !== kw && (0, hw.jsx)(Bw, {
            text: kw
          })]
        }), (0, hw.jsx)(mw, {
          view: dw
        }), xw && (0, hw.jsx)(Hw.d, {
          rarity: xw
        }), null !== dw.companion && (0, hw.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, hw.jsx)(ow.b, {
            name: "user-group"
          }), Ww("achievements:earnedWith", {
            name: dw.companion
          })]
        }), Dw.friends && (0, hw.jsx)(aw.b, {
          friends: Dw.friends,
          achievementKey: dw.key,
          companion: dw.companion
        }), (Dw.claims || Dw.saveShowcase) && (0, hw.jsxs)("div", {
          className: uw()("AchievementCabinetDetailActions", {
            Hidden: Yw
          }),
          children: [Dw.claims && (0, hw.jsx)(nw.e, {
            badge: Pw,
            claims: Dw.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== Pw.face.unlockedAt && Dw.saveShowcase && (0, hw.jsx)(zw, {
            badge: Pw,
            snapshot: Uw,
            save: Dw.saveShowcase
          })]
        }), Mw.length > 0 && (0, hw.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: Mw.map((ww => (0, hw.jsx)("li", {
            children: (0, hw.jsx)(fw, {
              view: ww,
              next: ww === Pw.next,
              onPick: () => {
                tw(ww.key)
              }
            })
          }, ww.key)))
        })]
      })
    }

    function mw(ww) {
      let {
        view: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, pw.F)();
      return null !== Pw.unlockedAt ? (0, hw.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: Pw.undated ? Uw("achievements:earned") : Uw("achievements:unlockedOn", {
          date: (0, Qw.e)(Fw.code, Pw.unlockedAt)
        })
      }) : Pw.hidden ? (0, hw.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Uw("achievements:secretProgress")
      }) : Pw.progress && (0, hw.jsx)(dw.d, {
        value: Pw.progress.value,
        target: Pw.progress.target
      })
    }

    function fw(ww) {
      let {
        view: Pw,
        next: Uw,
        onPick: Fw
      } = ww;
      const {
        t: Dw,
        selectedLanguage: jw
      } = (0, pw.F)(), ow = null === Pw.unlockedAt, Lw = ow ? (0, Qw.U)(Dw, jw.code, Pw.xp) : Pw.undated ? Dw("achievements:earned") : (0, Qw.e)(jw.code, Pw.unlockedAt);
      return (0, hw.jsxs)("button", {
        type: "button",
        className: uw()("AchievementCabinetTier", (0, sw.d)(Pw.difficulty), {
          Locked: ow,
          Next: Uw
        }),
        onClick: Fw,
        children: [(0, hw.jsx)(ew.d, {
          scope: Pw.scope,
          id: Pw.id,
          locked: ow,
          hidden: Pw.hidden,
          lockBadge: !1
        }), (0, hw.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, hw.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, hw.jsx)("span", {
              children: (0, Qw.H)(Dw, Pw)
            }), (0, hw.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, hw.jsx)(sw.b, {
                difficulty: Pw.difficulty
              }), null !== Lw && (0, hw.jsxs)("span", {
                children: [Lw, Pw.toClaim && (0, hw.jsxs)(hw.Fragment, {
                  children: [" \xb7 ", (0, hw.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Dw("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, hw.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, Qw.k)(Dw, Pw)
          }), Uw && (0, hw.jsx)(mw, {
            view: Pw
          })]
        })]
      })
    }

    function Bw(ww) {
      let {
        text: Pw
      } = ww;
      return (0, hw.jsx)(Ww.f, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, hw.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Pw
        }),
        children: (0, hw.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": Pw,
          children: (0, hw.jsx)(ow.b, {
            name: "circle-question"
          })
        })
      })
    }

    function zw(ww) {
      let {
        badge: Pw,
        snapshot: Uw,
        save: Dw
      } = ww;
      const {
        t: uw
      } = (0, pw.F)(), [Lw, tw] = (0, Fw.useState)(!1), ew = (0, lw.e)(), [Qw, Ew] = (0, Fw.useState)(null), Zw = ww => (0, Kw.b)(Pw, ww), nw = Uw.showcase.some(Zw), sw = !nw && Uw.showcase.length >= jw.d;
      return (0, hw.jsxs)(hw.Fragment, {
        children: [(0, hw.jsx)(Ww.f, {
          tooltipInner: uw("achievements:showcaseFull"),
          hideTooltip: !sw,
          children: (0, hw.jsxs)(gw.W, {
            className: "AchievementCabinetDetailAction",
            active: nw,
            disabled: sw || Lw || ew,
            onClick: () => {
              const ww = Pw.face.key;
              tw(!0), Ew(null), Dw(nw ? Uw.showcase.filter((ww => !Zw(ww))) : [...Uw.showcase, ww]).catch((Pw => {
                console.warn("Couldn't save the achievement showcase", Pw), Ew(ww)
              })).finally((() => {
                tw(!1)
              }))
            },
            children: [(0, hw.jsx)(ow.b, {
              name: "star"
            }), uw(nw ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), Qw === Pw.face.key && (0, hw.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: uw("achievements:showcaseFailed")
        })]
      })
    }

    function Yw(ww) {
      let {
        groups: Pw,
        rarities: Uw,
        picked: Fw,
        onPick: Dw,
        dragProps: uw
      } = ww;
      const {
        t: jw,
        selectedLanguage: ow
      } = (0, pw.F)();
      return (0, hw.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, hw.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, hw.jsx)("span", {
            children: jw("achievements:limitedTime")
          })
        }), Pw.map((ww => {
          var Pw;
          let {
            set: pw,
            badges: Lw
          } = ww;
          return (0, hw.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [pw && (0, hw.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, Qw.y)(jw, pw.scope)
            }), (0, hw.jsx)(qw.d, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: Lw.map((ww => {
                const Pw = (0, Aw.o)(ww.face.definition);
                return (0, hw.jsx)(Ew, {
                  badge: ww,
                  rarities: Uw,
                  picked: ww === Fw,
                  onPick: Dw,
                  dragProps: uw(ww),
                  caption: null === Pw ? null : (0, Qw.f)(ow.code, Pw)
                }, ww.key)
              }))
            })]
          }, null !== (Pw = null === pw || void 0 === pw ? void 0 : pw.scope) && void 0 !== Pw ? Pw : "")
        }))]
      })
    }
    var Sw = Uw(44530),
      iw = Uw(44483),
      kw = Uw(44542);
    const xw = (0, Fw.memo)((function(ww) {
      let {
        snapshot: Pw,
        sets: Uw,
        onPick: Dw,
        onCreatorGames: jw
      } = ww;
      const {
        t: ow
      } = (0, pw.F)(), Kw = (0, kw.g)(Pw), tw = (0, Fw.useRef)(null), ew = `${Uw.map((ww=>ww.scope)).join()}/${Kw.length>0}`, {
        before: Ew,
        after: Zw
      } = (0, Lw.g)(tw, "x", ew), gw = (ww, Pw) => {
        const Uw = tw.current,
          Fw = ww * Uw.clientWidth * .75,
          Dw = (0, Lw.e)(Uw, "x", Uw.scrollLeft + Fw),
          uw = ww < 0 ? Uw.firstElementChild : Uw.lastElementChild;
        (ww < 0 ? !Dw.before : !Dw.after) && uw instanceof HTMLElement && document.activeElement === Pw && Pw.matches(":focus-visible") && uw.focus({
          preventScroll: !0
        }), Uw.scrollBy({
          left: Fw,
          behavior: "smooth"
        })
      };
      return (0, hw.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Ew && (0, hw.jsx)(Gw, {
          direction: -1,
          onClick: gw
        }), (0, hw.jsxs)("div", {
          ref: tw,
          className: uw()("AchievementSetPicker", {
            FadeBefore: Ew,
            FadeAfter: Zw
          }),
          children: [Uw.map((ww => {
            const Uw = (0, iw.t)(Pw, ww);
            return (0, hw.jsx)(vw, {
              name: (0, Qw.y)(ow, ww.scope),
              count: ow("achievements:unlockedCount", {
                unlocked: Uw.unlocked,
                total: Uw.total
              }),
              toClaim: Uw.toClaim,
              mastered: Uw.mastered,
              onClick: () => {
                Dw(ww.scope)
              }
            }, ww.scope)
          })), Kw.length > 0 && (0, hw.jsx)(vw, {
            name: ow("achievements:creatorGames"),
            count: ow("achievements:creatorUnlockedCount", {
              count: Kw.reduce(((ww, Pw) => ww + Pw.unlocked), 0)
            }),
            mastered: !1,
            onClick: jw
          })]
        }), Zw && (0, hw.jsx)(Gw, {
          direction: 1,
          onClick: gw
        })]
      })
    }));

    function Gw(ww) {
      let {
        direction: Pw,
        onClick: Uw
      } = ww;
      const {
        t: Fw
      } = (0, pw.F)();
      return (0, hw.jsx)("button", {
        type: "button",
        className: uw()("AchievementSetPickerArrow", Pw < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": Fw(Pw < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: ww => {
          Uw(Pw, ww.currentTarget)
        },
        children: (0, hw.jsx)(ow.b, {
          name: Pw < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function vw(ww) {
      let {
        name: Pw,
        count: Uw,
        toClaim: Fw = 0,
        mastered: Dw,
        onClick: jw
      } = ww;
      const {
        t: ow,
        selectedLanguage: Lw
      } = (0, pw.F)(), Kw = ow("achievements:toClaim", {
        count: Fw.toLocaleString(Lw.code)
      });
      return (0, hw.jsxs)("div", {
        ...(0, gw.ib)({
          focusOnClick: !1
        }),
        className: uw()("AchievementSetPickerChip", {
          Mastered: Dw
        }),
        onClick: jw,
        children: [(0, hw.jsx)("span", {
          className: "AchievementSetPickerName",
          children: Pw
        }), (0, hw.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: Uw
        }), Fw > 0 && (0, hw.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: Kw,
          "aria-label": Kw,
          children: Fw.toLocaleString(Lw.code)
        })]
      })
    }
    var Cw = Uw(44544);
    const yw = "(max-width: 600px)",
      Rw = .6,
      Ow = 120;

    function Tw(ww, Pw) {
      return Pw.offsetHeight + (parseFloat(getComputedStyle(ww).rowGap) || 0)
    }

    function Jw(ww) {
      let {
        snapshot: Pw,
        context: Uw,
        openOnKey: Dw = null
      } = ww;
      const {
        t: tw,
        selectedLanguage: Zw
      } = (0, pw.F)(), [gw, Ww] = (0, Fw.useState)(null), nw = (0, Fw.useRef)(new Map), sw = (0, Fw.useRef)(null), aw = (0, Fw.useRef)(null), dw = (0, Fw.useRef)(null), Hw = (0, Fw.useRef)(null), mw = (0, Fw.useRef)(null), fw = (0, Aw.s)(Pw.shown.sets), Bw = (0, Fw.useMemo)((() => (0, Kw.m)(Pw, fw)), [Pw, fw]), zw = Bw.map((ww => ww.scope)).join(), kw = void 0 === Pw.otherPlayer || null !== Uw.saveShowcase, Gw = function(ww, Pw) {
        const [Uw, Dw] = (0, Fw.useState)(null), uw = Pw && !1 !== Uw, {
          cabinet: jw,
          column: pw,
          showcase: ow,
          shelves: Lw
        } = ww;
        (0, Fw.useLayoutEffect)((() => {
          const ww = jw.current,
            Pw = pw.current,
            Uw = ow.current;
          if (null === ww || null === Pw || null === Uw) return;
          const Fw = () => {
            const Fw = window.matchMedia(yw).matches ? ww.clientHeight * Rw : 0;
            Dw(Pw.clientHeight - Fw - Tw(Pw, Uw) >= Ow)
          };
          Fw();
          const uw = new ResizeObserver(Fw);
          return uw.observe(Pw), uw.observe(Uw), () => {
            uw.disconnect()
          }
        }), [jw, pw, ow, uw]);
        const Kw = (0, Fw.useRef)(null);
        return (0, Fw.useLayoutEffect)((() => {
          if (null === Uw) return;
          const ww = Kw.current;
          if (Kw.current = uw, !1 !== ww || !uw) return;
          const Pw = pw.current,
            Fw = ow.current,
            Dw = Lw.current,
            jw = null === Dw || void 0 === Dw ? void 0 : Dw.querySelector(".AchievementCabinetBadge.Picked");
          if (Pw && Fw && Dw && jw) {
            const ww = jw.getBoundingClientRect(),
              Uw = Dw.getBoundingClientRect().top - ww.top;
            Uw > 0 && Uw < Tw(Pw, Fw) + ww.height && (Dw.scrollTop -= Uw)
          }
        }), [pw, ow, Lw, uw, Uw]), uw
      }({
        cabinet: mw,
        column: dw,
        showcase: Hw,
        shelves: aw
      }, kw && Pw.showcase.length > 0), vw = (0, Fw.useMemo)((() => (0, Aw.k)(Pw, fw)), [Pw, fw]), {
        after: Jw
      } = (0, Lw.g)(aw, "y", `${zw}|${Gw}|${vw.length>0}`), {
        saveShowcase: Vw
      } = Uw, rw = (0, lw.e)(), Iw = (0, Cw.b)(Pw.showcase, Vw && !rw ? ww => {
        Vw(ww).catch((ww => {
          console.warn("Couldn't save the achievement showcase", ww)
        }))
      } : null, aw), Xw = (0, Fw.useMemo)((() => Bw.map((ww => ({
        set: ww,
        badges: (0, Kw.y)(Pw, ww, fw),
        mastered: (0, iw.t)(Pw, ww, fw).mastered,
        retiresAtMs: (0, Aw.q)(ww)
      })))), [Pw, Bw, fw]), Nw = (0, Fw.useMemo)((() => [...Xw, ...vw].flatMap((ww => ww.badges))), [Xw, vw]), [bw] = (0, Fw.useState)((() => null !== Dw && (0, Kw.f)(Nw, Dw) ? Dw : null)), [wP, PP] = (0, Fw.useState)((() => {
        const ww = null === bw ? null : (0, Kw.f)(Nw, bw);
        return null === bw || null === ww || ww.face.key === bw ? null : {
          badgeKey: ww.key,
          tierKey: bw
        }
      })), [UP, FP] = (0, Fw.useState)(null !== bw), [DP, uP] = (0, Fw.useState)((() => ({
        withRecord: Pw.hasRecord,
        key: null !== bw && void 0 !== bw ? bw : (0, Kw.r)(Pw, Xw[0].badges)
      })));
      !DP.withRecord && Pw.hasRecord && uP({
        withRecord: !0,
        key: null !== bw && void 0 !== bw ? bw : (0, Kw.r)(Pw, Xw[0].badges)
      }), (0, Fw.useEffect)((() => {
        if (null === bw) return;
        const ww = requestAnimationFrame((() => {
          var ww;
          const Pw = null === (ww = aw.current) || void 0 === ww ? void 0 : ww.querySelector(".AchievementCabinetBadge.Picked");
          null === Pw || void 0 === Pw || Pw.scrollIntoView({
            block: window.matchMedia(yw).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(ww)
        }
      }), []);
      const jP = null !== gw && void 0 !== gw ? gw : DP.key,
        pP = null === jP ? null : (0, Kw.f)(Nw, jP),
        oP = (0, Fw.useCallback)(((ww, Pw) => {
          Ww(ww), PP(null), FP(!0), null !== Pw && window.matchMedia(yw).matches && requestAnimationFrame((() => {
            Pw.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        LP = (0, Fw.useCallback)((ww => {
          var Pw, Uw, Fw;
          const Dw = Xw.find((Pw => Pw.set.scope === ww)).badges,
            uw = null !== (Pw = (0, Kw.q)(Dw)) && void 0 !== Pw ? Pw : null === (Uw = Dw[0]) || void 0 === Uw ? void 0 : Uw.key;
          uw && (Ww(uw), PP(null)), FP(!1), null === (Fw = nw.current.get(ww)) || void 0 === Fw || Fw.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), [Xw]),
        KP = (0, Fw.useCallback)((() => {
          var ww;
          FP(!1), null === (ww = sw.current) || void 0 === ww || ww.scrollIntoView({
            block: "start",
            behavior: "smooth"
          })
        }), []),
        tP = kw && (0, hw.jsxs)("div", {
          ...Iw.row(),
          ref: Hw,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: jw.d
          }, ((ww, Uw) => {
            const Fw = Uw < Pw.showcase.length ? (0, iw.i)(Pw, Pw.showcase[Uw]) : null,
              Dw = Iw.slot(Uw, null !== Fw),
              jw = {
                ...Dw.props,
                className: uw()("AchievementCabinetShowcaseSlot", {
                  Dragged: Dw.dragged,
                  DropTarget: Dw.target,
                  DropOver: Dw.over
                })
              };
            return Fw ? (0, hw.jsx)("button", {
              ...jw,
              type: "button",
              onClick: ww => {
                oP(Fw.key, Gw ? null : ww.currentTarget)
              },
              children: (0, hw.jsx)(ew.d, {
                scope: Fw.scope,
                id: Fw.id,
                locked: !1
              })
            }, Uw) : (0, hw.jsx)("span", {
              ...jw
            }, Uw)
          })), (0, hw.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: tw("achievements:showcaseLabel")
          })]
        });
      return (0, hw.jsxs)("div", {
        ref: mw,
        className: uw()("AchievementCabinetView", {
          SheetOpen: UP && null !== pP
        }),
        children: [(0, hw.jsx)(xw, {
          snapshot: Pw,
          sets: Bw,
          onPick: LP,
          onCreatorGames: KP
        }), (0, hw.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, hw.jsxs)("div", {
            ...Iw.off(),
            ref: dw,
            className: "AchievementCabinetShelvesColumn",
            children: [Gw && tP, (0, hw.jsxs)("div", {
              ref: aw,
              className: uw()("AchievementCabinetShelves", {
                MoreBelow: Jw
              }),
              children: [!Gw && tP, Xw.map((ww => {
                let {
                  set: Fw,
                  badges: Dw,
                  mastered: uw,
                  retiresAtMs: jw
                } = ww;
                const pw = (0, iw.o)(Pw, Fw.scope),
                  Lw = null === jw || uw ? null : (0, Aw.d)(jw, fw);
                return (0, hw.jsxs)("section", {
                  ref: ww => {
                    ww ? nw.current.set(Fw.scope, ww) : nw.current.delete(Fw.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, hw.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [uw && (0, hw.jsx)(ow.b, {
                      name: "crown"
                    }), (0, hw.jsx)("span", {
                      children: (0, Qw.y)(tw, Fw.scope)
                    }), pw > 0 && (0, hw.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === pw ? tw("achievements:secretsEarnedOne") : tw("achievements:secretsEarnedMany", {
                        count: pw.toLocaleString(Zw.code)
                      })
                    }), Lw && (0, hw.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, Qw.n)(tw, Zw.code, Lw)
                    })]
                  }), (0, hw.jsx)(qw.d, {
                    level: 3,
                    surface: "panel",
                    className: "AchievementCabinetShelfItems",
                    children: Dw.map((ww => {
                      const Pw = (0, Aw.g)(ww, fw);
                      return (0, hw.jsx)(Ew, {
                        badge: ww,
                        rarities: Uw.rarities,
                        picked: ww === pP,
                        onPick: oP,
                        dragProps: Iw.shelfBadge(ww),
                        endsIn: null === Pw || Pw === jw ? null : (0, Aw.d)(Pw, fw)
                      }, ww.key)
                    }))
                  })]
                }, Fw.scope)
              })), vw.length > 0 && (0, hw.jsx)(Yw, {
                groups: vw,
                rarities: Uw.rarities,
                picked: pP,
                onPick: oP,
                dragProps: Iw.shelfBadge
              }), (0, hw.jsx)("div", {
                ref: sw,
                children: (0, hw.jsx)(Sw.c, {
                  snapshot: Pw
                })
              }), (0, hw.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), pP && (0, hw.jsx)(Mw, {
            badge: pP,
            snapshot: Pw,
            context: Uw,
            shownKey: (null === wP || void 0 === wP ? void 0 : wP.badgeKey) === pP.key ? wP.tierKey : null,
            onShowTier: ww => {
              PP({
                badgeKey: pP.key,
                tierKey: ww
              })
            },
            onClose: () => {
              FP(!1)
            },
            nowMs: fw
          }, pP.key)]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);