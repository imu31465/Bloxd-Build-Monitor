export const id = 338;
export const ids = [338];
export const modules = {
  44735: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => eu
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(39582),
      nU = FU(1424),
      NU = FU(1712),
      dU = FU(6094),
      AU = FU(44743),
      oU = FU(39533),
      WU = FU(39573),
      KU = FU(1548);

    function xU(UU) {
      let {
        badge: uU,
        rarities: FU,
        picked: tU,
        onPick: aU,
        dragProps: pU
      } = UU;
      const {
        t: NU,
        selectedLanguage: dU
      } = (0, nU.C)(), {
        face: xU
      } = uU, LU = uU.tiers.length > 1, eU = FU.get(xU.key), bU = (0, AU.i)(uU), qU = null !== bU, CU = [(0, WU.q)(NU, xU), ...eU ? [(0, WU.k)(NU, dU.code, eU)] : [], ...qU ? [NU("achievements:toClaimTag")] : []].join(" \xb7 ");
      return (0, KU.jsxs)("button", {
        ...pU,
        type: "button",
        className: gU()("AchievementCabinetBadge", {
          Picked: tU,
          ToClaim: qU
        }),
        "aria-pressed": tU,
        title: CU,
        onClick: UU => {
          aU(UU.currentTarget)
        },
        children: [(0, KU.jsx)(oU.c, {
          scope: xU.scope,
          id: xU.id,
          locked: null === xU.unlockedAt,
          hidden: xU.hidden,
          lockBadge: !1
        }), bU && (0, KU.jsx)("span", {
          className: gU()("AchievementCabinetBadgeClaim", {
            Here: bU.here
          })
        }), LU && (0, KU.jsx)("span", {
          className: "AchievementCabinetBadgeTiers",
          children: uU.tiers.map((UU => (0, KU.jsx)("span", {
            className: gU()("AchievementCabinetBadgeTier", {
              Earned: null !== UU.unlockedAt,
              ToClaim: UU.toClaim
            })
          }, UU.key)))
        })]
      })
    }
    var LU = FU(1796),
      eU = FU(1679),
      bU = FU(44753),
      qU = FU(44756),
      CU = FU(703),
      vU = FU(229);
    const iU = 5;
    var sU = FU(4378),
      GU = FU(4211);

    function PU(UU) {
      let {
        friends: uU,
        achievementKey: FU,
        companion: tU
      } = UU;
      const {
        t: aU,
        selectedLanguage: gU
      } = (0, nU.C)(), pU = function(UU, uU, FU) {
        const tU = (0, vU.b)(UU.achHeld, uU);
        if (!tU) return null;
        const aU = tU.achNamed.map((uU => UU.achFriends[uU]));
        null !== tU.achWith && (aU.push(UU.achFriends[tU.achWith]), aU.sort(((UU, uU) => UU.achName.localeCompare(uU.achName))));
        const gU = UU => null !== FU && UU.achName.toLowerCase() === FU.toLowerCase(),
          pU = aU.some(gU),
          nU = pU ? tU.achCount - 1 : tU.achCount;
        return 0 === nU ? null : {
          count: nU,
          named: aU.filter((UU => !gU(UU))).slice(0, iU),
          others: pU
        }
      }(uU, FU, tU);
      if (!pU) return null;
      const dU = pU.count - pU.named.length;
      return (0, KU.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, KU.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, KU.jsx)(NU.c, {
            name: "user-group"
          }), hU(aU, pU.count.toLocaleString(gU.code), 1 === pU.count, pU.others)]
        }), pU.named.length > 0 && (0, KU.jsxs)("span", {
          className: "AchievementFriendsLineNames",
          children: [pU.named.map((UU => (0, KU.jsx)(EU, {
            friend: UU
          }, UU.achName))), dU > 0 && (0, KU.jsx)("span", {
            children: aU("achievements:friendsMore", {
              count: dU.toLocaleString(gU.code)
            })
          })]
        })]
      })
    }

    function hU(UU, uU, FU, tU) {
      return tU ? FU ? UU("achievements:otherFriendsHaveOne") : UU("achievements:otherFriendsHaveMany", {
        count: uU
      }) : FU ? UU("achievements:friendsHaveOne") : UU("achievements:friendsHaveMany", {
        count: uU
      })
    }

    function EU(UU) {
      let {
        friend: uU
      } = UU;
      const FU = (0, tU.useRef)(null);
      return (0, tU.useEffect)((() => () => {
        GU.e.release(FU)
      }), []), (0, KU.jsx)("button", {
        ref: FU,
        type: "button",
        className: "AchievementFriendName",
        [GU.g]: !0,
        onClick: () => {
          const UU = (0, sU.c)(uU.achName);
          GU.e.toggle(FU, {
            playerSocialPreview: null !== UU && void 0 !== UU ? UU : yU(uU),
            isFriend: !0,
            showLocation: void 0 !== UU,
            anchor: FU.current
          })
        },
        children: uU.achName
      })
    }

    function yU(UU) {
      return {
        isError: !1,
        name: UU.achName,
        urlId: UU.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: CU.b,
        location: {
          status: "offline"
        }
      }
    }
    var cU = FU(44760),
      zU = FU(44768),
      JU = FU(44771),
      SU = FU(44773);

    function ZU(UU) {
      let {
        badge: uU,
        snapshot: FU,
        context: aU,
        shownKey: pU,
        onShowTier: xU,
        onClose: eU
      } = UU;
      const {
        t: CU,
        selectedLanguage: vU
      } = (0, nU.C)(), iU = (0, AU.A)(uU, pU), sU = (0, AU.s)(uU, iU), GU = null === iU.unlockedAt, hU = (0, WU.f)(CU, iU), EU = aU.rarities.get(iU.key), yU = GU || iU.toClaim ? (0, WU.E)(CU, vU.code, iU.xp) : null, cU = (0, tU.useRef)(null), zU = (0, tU.useRef)(null), {
        after: ZU
      } = (0, dU.f)(cU, "y", iU.key);
      return (0, tU.useEffect)((() => {
        var UU;
        null !== pU && (null === (UU = zU.current) || void 0 === UU || UU.focus())
      }), [pU]), (0, KU.jsxs)("div", {
        ref: cU,
        className: gU()("AchievementCabinetDetail", (0, qU.g)(iU.difficulty), {
          MoreBelow: ZU
        }),
        children: [(0, KU.jsx)(LU.W, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: CU("notifications:close"),
          onClick: eU,
          children: (0, KU.jsx)(NU.c, {
            name: "xmark"
          })
        }), (0, KU.jsxs)("div", {
          ref: zU,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, KU.jsx)(oU.c, {
            className: "AchievementCabinetDetailIcon",
            scope: iU.scope,
            id: iU.id,
            locked: GU,
            hidden: iU.hidden
          }), (0, KU.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, KU.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, WU.q)(CU, iU)
            }), (0, KU.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, KU.jsx)("span", {
                children: (0, WU.l)(CU, iU.scope)
              }), iU.tier && (0, KU.jsx)("span", {
                children: (0, WU.n)(CU, iU.tier)
              }), (0, KU.jsx)(qU.d, {
                difficulty: iU.difficulty
              }), null !== yU && (0, KU.jsx)("span", {
                children: yU
              }), iU.toClaim && (0, KU.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: CU("achievements:toClaimTag")
              })]
            })]
          })]
        }), hU && (0, KU.jsx)("p", {
          className: "AchievementCabinetDetailDescription",
          children: hU
        }), (0, KU.jsx)(SU.d, {
          view: iU,
          className: "AchievementCabinetDetailNote"
        }), (0, KU.jsx)(jU, {
          view: iU
        }), EU && (0, KU.jsx)(JU.b, {
          rarity: EU
        }), null !== iU.companion && (0, KU.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, KU.jsx)(NU.c, {
            name: "user-group"
          }), CU("achievements:earnedWith", {
            name: iU.companion
          })]
        }), aU.friends && (0, KU.jsx)(PU, {
          friends: aU.friends,
          achievementKey: iU.key,
          companion: iU.companion
        }), (aU.claims || aU.saveShowcase) && (0, KU.jsxs)("div", {
          className: gU()("AchievementCabinetDetailActions", {
            Hidden: GU
          }),
          children: [aU.claims && (0, KU.jsx)(bU.c, {
            badge: uU,
            claims: aU.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== uU.face.unlockedAt && aU.saveShowcase && (0, KU.jsx)(rU, {
            badge: uU,
            snapshot: FU,
            save: aU.saveShowcase
          })]
        }), sU.length > 0 && (0, KU.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: sU.map((UU => (0, KU.jsx)("li", {
            children: (0, KU.jsx)(QU, {
              view: UU,
              next: UU === uU.next,
              onPick: () => {
                xU(UU.key)
              }
            })
          }, UU.key)))
        })]
      })
    }

    function jU(UU) {
      let {
        view: uU
      } = UU;
      const {
        t: FU,
        selectedLanguage: tU
      } = (0, nU.C)();
      return null !== uU.unlockedAt ? (0, KU.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: uU.undated ? FU("achievements:earned") : FU("achievements:unlockedOn", {
          date: (0, WU.e)(tU.code, uU.unlockedAt)
        })
      }) : uU.hidden ? (0, KU.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: FU("achievements:secretProgress")
      }) : uU.progress && (0, KU.jsx)(zU.c, {
        value: uU.progress.value,
        target: uU.progress.target
      })
    }

    function QU(UU) {
      let {
        view: uU,
        next: FU,
        onPick: tU
      } = UU;
      const {
        t: aU,
        selectedLanguage: pU
      } = (0, nU.C)(), NU = null === uU.unlockedAt, dU = NU ? (0, WU.E)(aU, pU.code, uU.xp) : uU.undated ? aU("achievements:earned") : (0, WU.e)(pU.code, uU.unlockedAt);
      return (0, KU.jsxs)("button", {
        type: "button",
        className: gU()("AchievementCabinetTier", (0, qU.g)(uU.difficulty), {
          Locked: NU,
          Next: FU
        }),
        onClick: tU,
        children: [(0, KU.jsx)(oU.c, {
          scope: uU.scope,
          id: uU.id,
          locked: NU,
          hidden: uU.hidden,
          lockBadge: !1
        }), (0, KU.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, KU.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, KU.jsx)("span", {
              children: (0, WU.q)(aU, uU)
            }), (0, KU.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, KU.jsx)(qU.d, {
                difficulty: uU.difficulty
              }), null !== dU && (0, KU.jsxs)("span", {
                children: [dU, uU.toClaim && (0, KU.jsxs)(KU.Fragment, {
                  children: [" \xb7 ", (0, KU.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: aU("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, KU.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, WU.f)(aU, uU)
          }), FU && (0, KU.jsxs)(KU.Fragment, {
            children: [(0, KU.jsx)(SU.d, {
              view: uU
            }), (0, KU.jsx)(jU, {
              view: uU
            })]
          })]
        })]
      })
    }

    function rU(UU) {
      let {
        badge: uU,
        snapshot: FU,
        save: aU
      } = UU;
      const {
        t: gU
      } = (0, nU.C)(), [dU, oU] = (0, tU.useState)(!1), WU = (0, cU.f)(), [xU, bU] = (0, tU.useState)(null), qU = UU => (0, AU.b)(uU, UU), CU = FU.showcase.some(qU), vU = !CU && FU.showcase.length >= pU.e;
      return (0, KU.jsxs)(KU.Fragment, {
        children: [(0, KU.jsx)(eU.e, {
          tooltipInner: gU("achievements:showcaseFull"),
          hideTooltip: !vU,
          children: (0, KU.jsxs)(LU.bb, {
            className: "AchievementCabinetDetailAction",
            active: CU,
            disabled: vU || dU || WU,
            onClick: () => {
              const UU = uU.face.key;
              oU(!0), bU(null), aU(CU ? FU.showcase.filter((UU => !qU(UU))) : [...FU.showcase, UU]).catch((uU => {
                console.warn("Couldn't save the achievement showcase", uU), bU(UU)
              })).finally((() => {
                oU(!1)
              }))
            },
            children: [(0, KU.jsx)(NU.c, {
              name: "star"
            }), gU(CU ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), xU === uU.face.key && (0, KU.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: gU("achievements:showcaseFailed")
        })]
      })
    }
    var IU = FU(44778),
      kU = FU(44751),
      BU = FU(44786);

    function MU(UU) {
      let {
        snapshot: uU,
        sets: FU,
        onPick: aU,
        onCreatorGames: pU
      } = UU;
      const {
        t: NU
      } = (0, nU.C)(), AU = (0, BU.d)(uU), oU = (0, tU.useRef)(null), xU = `${FU.map((UU=>UU.scope)).join()}/${AU.length>0}`, {
        before: LU,
        after: eU
      } = (0, dU.f)(oU, "x", xU), bU = (UU, uU) => {
        const FU = oU.current,
          tU = UU * FU.clientWidth * .75,
          aU = (0, dU.e)(FU, "x", FU.scrollLeft + tU),
          gU = UU < 0 ? FU.firstElementChild : FU.lastElementChild;
        (UU < 0 ? !aU.before : !aU.after) && gU instanceof HTMLElement && document.activeElement === uU && uU.matches(":focus-visible") && gU.focus({
          preventScroll: !0
        }), FU.scrollBy({
          left: tU,
          behavior: "smooth"
        })
      };
      return (0, KU.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [LU && (0, KU.jsx)(XU, {
          direction: -1,
          onClick: bU
        }), (0, KU.jsxs)("div", {
          ref: oU,
          className: gU()("AchievementSetPicker", {
            FadeBefore: LU,
            FadeAfter: eU
          }),
          children: [FU.map((UU => {
            const FU = (0, kU.x)(uU, UU);
            return (0, KU.jsx)(RU, {
              name: (0, WU.l)(NU, UU.scope),
              count: NU("achievements:unlockedCount", {
                unlocked: FU.unlocked,
                total: FU.total
              }),
              toClaim: FU.toClaim,
              mastered: FU.mastered,
              onClick: () => {
                aU(UU.scope)
              }
            }, UU.scope)
          })), AU.length > 0 && (0, KU.jsx)(RU, {
            name: NU("achievements:creatorGames"),
            count: NU("achievements:creatorUnlockedCount", {
              count: AU.reduce(((UU, uU) => UU + uU.unlocked), 0)
            }),
            mastered: !1,
            onClick: pU
          })]
        }), eU && (0, KU.jsx)(XU, {
          direction: 1,
          onClick: bU
        })]
      })
    }

    function XU(UU) {
      let {
        direction: uU,
        onClick: FU
      } = UU;
      const {
        t: tU
      } = (0, nU.C)();
      return (0, KU.jsx)("button", {
        type: "button",
        className: gU()("AchievementSetPickerArrow", uU < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": tU(uU < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: UU => {
          FU(uU, UU.currentTarget)
        },
        children: (0, KU.jsx)(NU.c, {
          name: uU < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function RU(UU) {
      let {
        name: uU,
        count: FU,
        toClaim: tU = 0,
        mastered: aU,
        onClick: pU
      } = UU;
      const {
        t: NU,
        selectedLanguage: dU
      } = (0, nU.C)(), AU = NU("achievements:toClaim", {
        count: tU.toLocaleString(dU.code)
      });
      return (0, KU.jsxs)("div", {
        ...(0, LU.ib)({
          focusOnClick: !1
        }),
        className: gU()("AchievementSetPickerChip", {
          Mastered: aU
        }),
        onClick: pU,
        children: [(0, KU.jsx)("span", {
          className: "AchievementSetPickerName",
          children: uU
        }), (0, KU.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: FU
        }), tU > 0 && (0, KU.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: AU,
          "aria-label": AU,
          children: tU.toLocaleString(dU.code)
        })]
      })
    }

    function fU(UU, uU, FU) {
      const tU = [...UU];
      return FU < tU.length ? [tU[uU], tU[FU]] = [tU[FU], tU[uU]] : tU.push(...tU.splice(uU, 1)), tU
    }

    function lU(UU, uU, FU) {
      let tU;
      if ("shelf" === uU.from) {
        if (null === uU.badge.face.unlockedAt || "off" === FU) return null;
        tU = function(UU, uU, FU) {
          const tU = UU.findIndex((UU => (0, AU.b)(uU, UU))),
            aU = [...UU];
          return -1 !== tU ? (aU[tU] = uU.face.key, fU(aU, tU, FU)) : (FU < aU.length ? aU[FU] = uU.face.key : aU.push(uU.face.key), aU)
        }(UU, uU.badge, FU)
      } else {
        if (uU.index < 0 || uU.index >= UU.length) return null;
        const {
          index: aU
        } = uU;
        tU = "off" === FU ? UU.filter(((UU, uU) => uU !== aU)) : fU(UU, aU, FU)
      }
      return tU.length === UU.length && tU.every(((uU, FU) => uU === UU[FU])) || tU.length > pU.e ? null : tU
    }
    const OU = 400,
      TU = 8,
      HU = 24,
      mU = 48,
      wU = .84,
      YU = 50,
      VU = "data-achievement-drop",
      DU = {
        phase: "idle"
      },
      Uu = {
        type: "none"
      };

    function uu(UU, uU) {
      return {
        state: UU,
        effect: uU
      }
    }

    function Fu(UU) {
      return uu(DU, "dragging" === UU.phase ? {
        type: "cancel"
      } : "pending" === UU.phase ? {
        type: "release"
      } : Uu)
    }

    function tu(UU, uU, FU) {
      return Math.hypot(uU - UU.startX, FU - UU.startY) > TU
    }

    function au(UU) {
      return String(UU)
    }
    var gu = FU(10877);
    const pu = 600,
      nu = 150;

    function Nu(UU, uU) {
      var FU, tU, aU;
      return "off" === (aU = null === (FU = document.elementFromPoint(UU, uU)) || void 0 === FU || null === (tU = FU.closest(`[${VU}]`)) || void 0 === tU ? void 0 : tU.getAttribute(VU)) || "row" === aU ? aU : null !== aU && void 0 !== aU && /^\d+$/.test(aU) ? Number(aU) : null
    }

    function du(UU) {
      const uU = new AbortController;
      window.addEventListener("click", (FU => {
        FU.target instanceof Node && UU.contains(FU.target) && (FU.preventDefault(), FU.stopPropagation()), uU.abort()
      }), {
        capture: !0,
        signal: uU.signal
      }), setTimeout((() => {
        uU.abort()
      }), pu)
    }

    function Au(UU, uU, FU, tU, aU, gU, pU) {
      let nU, NU = DU,
        dU = 0,
        AU = 0,
        oU = null,
        WU = {
          x: UU.clientX,
          y: UU.clientY
        },
        KU = !1,
        xU = !1;
      const LU = new AbortController,
        eU = UU.target instanceof Node && UU.target !== uU ? UU.target : null;
      null === eU || void 0 === eU || eU.addEventListener("touchmove", aU, {
        passive: !1,
        signal: LU.signal
      });
      const bU = () => {
          if (null === oU) return null;
          const UU = (uU = WU.x, FU = WU.y, tU = oU.height, {
            x: uU,
            y: FU - HU - tU / 2
          });
          var uU, FU, tU;
          oU.moveTo(UU.x, UU.y);
          const aU = Nu(UU.x, UU.y);
          return xU = "number" === typeof aU || "row" === aU, "row" === aU ? null : aU
        },
        qU = (UU, uU) => {
          WU = {
            x: UU,
            y: uU
          }, gU().over(FU, bU())
        },
        CU = UU => {
          const uU = UU - AU;
          if (AU = UU, dU = requestAnimationFrame(CU), null === tU || !KU || xU) return;
          const FU = tU.getBoundingClientRect(),
            aU = tU.scrollTop;
          tU.scrollTop += function(UU, uU, FU, tU) {
            const aU = Math.min(mU, (FU - uU) / 3);
            if (aU <= 0) return 0;
            const gU = UU < uU + aU ? -(uU + aU - UU) : UU > FU - aU ? UU - (FU - aU) : 0;
            if (0 === gU) return 0;
            const pU = Math.ceil(wU * Math.min(tU, YU) * Math.min(1, Math.abs(gU) / aU));
            return Math.sign(gU) * pU
          }(WU.y, FU.top, FU.bottom, uU), tU.scrollTop !== aU && qU(WU.x, WU.y)
        },
        vU = UU => {
          var FU;
          clearTimeout(nU), cancelAnimationFrame(dU), LU.abort(), null === (FU = oU) || void 0 === FU || FU.remove(), oU = null, UU && du(uU), pU()
        },
        iU = UU => {
          switch (UU.type) {
            case "none":
              return;
            case "wait":
              return void(nU = setTimeout((() => {
                sU({
                  type: "hold"
                })
              }), OU));
            case "release":
              return void vU(!1);
            case "pickUp":
              return gu.g.play("badgePickedUp"), oU = function(UU) {
                var uU, FU;
                const tU = null !== (uU = UU.querySelector(".AchievementIcon")) && void 0 !== uU ? uU : UU,
                  aU = document.createElement("div");
                aU.className = "AchievementShowcaseTouchDragBadge", aU.style.fontSize = getComputedStyle(UU).fontSize, aU.append(tU.cloneNode(!0)), (null !== (FU = UU.closest(".AchievementCabinetView")) && void 0 !== FU ? FU : document.body).append(aU);
                const gU = aU.getBoundingClientRect();
                return {
                  height: gU.height,
                  moveTo: (UU, uU) => {
                    aU.style.transform = `translate(${UU-gU.left-gU.width/2}px, ${uU-gU.top-gU.height/2}px)`
                  },
                  remove: () => {
                    aU.remove()
                  }
                }
              }(uU), gU().pickUp(FU), qU(UU.x, UU.y), void(dU = requestAnimationFrame((UU => {
                AU = UU, CU(UU)
              })));
            case "drag":
              return KU = UU.moved, void qU(UU.x, UU.y);
            case "drop": {
              WU = {
                x: UU.x,
                y: UU.y
              };
              const uU = bU();
              return vU(!0), void gU().drop(FU, uU)
            }
            case "cancel":
              return vU(!0), void gU().cancel();
            case "tap":
              return vU(!1), gU().cancel(), uU.click(), void du(uU)
          }
        },
        sU = UU => {
          const uU = function(UU, uU) {
            switch (uU.type) {
              case "press": {
                if ("idle" !== UU.phase) return uu(UU, Uu);
                const {
                  pointerId: FU,
                  x: tU,
                  y: aU
                } = uU;
                return uu({
                  phase: "pending",
                  pointerId: FU,
                  startX: tU,
                  startY: aU,
                  x: tU,
                  y: aU
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === UU.phase || uU.pointerId === UU.pointerId ? uu(UU, Uu) : Fu(UU);
              case "move": {
                if ("idle" === UU.phase || uU.pointerId !== UU.pointerId) return uu(UU, Uu);
                const {
                  x: FU,
                  y: tU
                } = uU;
                if ("pending" === UU.phase) return tu(UU, FU, tU) ? Fu(UU) : uu({
                  ...UU,
                  x: FU,
                  y: tU
                }, Uu);
                const aU = UU.moved || tu(UU, FU, tU);
                return uu({
                  ...UU,
                  moved: aU
                }, {
                  type: "drag",
                  x: FU,
                  y: tU,
                  moved: aU
                })
              }
              case "hold":
                return "pending" !== UU.phase ? uu(UU, Uu) : uu({
                  phase: "dragging",
                  pointerId: UU.pointerId,
                  startX: UU.startX,
                  startY: UU.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: UU.x,
                  y: UU.y
                });
              case "up":
                return "idle" === UU.phase || uU.pointerId !== UU.pointerId ? uu(UU, Uu) : "pending" === UU.phase ? uu(DU, {
                  type: "release"
                }) : uu(DU, UU.moved || tu(UU, uU.x, uU.y) ? {
                  type: "drop",
                  x: uU.x,
                  y: uU.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === UU.phase || void 0 !== uU.pointerId && uU.pointerId !== UU.pointerId ? uu(UU, Uu) : Fu(UU)
            }
          }(NU, UU);
          NU = uU.state, iU(uU.effect)
        },
        {
          signal: GU
        } = LU;
      return window.addEventListener("pointerdown", (UU => {
        sU({
          type: "pointerDown",
          pointerId: UU.pointerId
        })
      }), {
        capture: !0,
        signal: GU
      }), window.addEventListener("pointermove", (UU => {
        sU({
          type: "move",
          pointerId: UU.pointerId,
          x: UU.clientX,
          y: UU.clientY
        })
      }), {
        signal: GU
      }), window.addEventListener("pointerup", (UU => {
        sU({
          type: "up",
          pointerId: UU.pointerId,
          x: UU.clientX,
          y: UU.clientY
        })
      }), {
        signal: GU
      }), window.addEventListener("pointercancel", (UU => {
        sU({
          type: "cancel",
          pointerId: UU.pointerId
        })
      }), {
        signal: GU
      }), window.addEventListener("contextmenu", (UU => {
        UU.preventDefault()
      }), {
        capture: !0,
        signal: GU
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && sU({
          type: "cancel"
        })
      }), {
        signal: GU
      }), window.addEventListener("blur", (() => {
        sU({
          type: "cancel"
        })
      }), {
        signal: GU
      }), sU({
        type: "press",
        pointerId: UU.pointerId,
        x: UU.clientX,
        y: UU.clientY
      }), {
        dispatch: sU,
        dragging: () => "dragging" === NU.phase
      }
    }

    function ou(UU, uU, FU) {
      const [aU, gU] = (0, tU.useState)(null), [pU, nU] = (0, tU.useState)(null), [NU, dU] = (0, tU.useState)((() => window.matchMedia("(pointer: fine)").matches)), AU = (0, tU.useRef)(void 0), oU = () => {
        clearTimeout(AU.current), gU(null), nU(null)
      }, WU = function(UU, uU) {
        const FU = (0, tU.useRef)(uU);
        FU.current = uU;
        const aU = (0, tU.useRef)(null),
          gU = (0, tU.useCallback)((() => {
            var UU;
            null === (UU = aU.current) || void 0 === UU || UU.dispatch({
              type: "cancel"
            })
          }), []);
        (0, tU.useEffect)((() => gU), [gU]);
        const pU = (0, tU.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, tU.useEffect)((() => {
          const uU = UU.current;
          if (null === uU) return;
          const FU = new AbortController,
            {
              signal: tU
            } = FU;
          return uU.addEventListener("scroll", (() => {
            pU.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: tU
          }), uU.addEventListener("pointercancel", (() => {
            pU.current.swiped = !0
          }), {
            signal: tU
          }), window.addEventListener("pointerup", (() => {
            pU.current.swiped = !1
          }), {
            signal: tU
          }), () => {
            FU.abort()
          }
        }), [UU]);
        const nU = (0, tU.useCallback)((UU => {
            var uU;
            null !== (uU = aU.current) && void 0 !== uU && uU.dragging() && UU.cancelable && UU.preventDefault()
          }), []),
          NU = (0, tU.useCallback)((UU => {
            null === UU || void 0 === UU || UU.addEventListener("touchmove", nU, {
              passive: !1
            })
          }), [nU]);
        return {
          press: (uU, tU, gU) => {
            if (!uU.isPrimary || null !== aU.current) return;
            if (pU.current.swiped && performance.now() - pU.current.lastScrollAt < nu) return;
            const NU = Au(uU, tU, gU, UU.current, nU, (() => FU.current), (() => {
              aU.current === NU && (aU.current = null)
            }));
            aU.current = NU
          },
          cancel: gU,
          scrollBlocker: NU
        }
      }(FU, {
        pickUp: gU,
        over: (uU, FU) => {
          nU(null !== FU && null !== lU(UU, uU, FU) ? FU : null)
        },
        drop: (FU, tU) => {
          const aU = null === tU ? null : lU(UU, FU, tU);
          oU(), null !== aU && (null === uU || void 0 === uU || uU(aU))
        },
        cancel: oU
      }), KU = UU.join("\n"), {
        cancel: xU
      } = WU;
      (0, tU.useEffect)((() => {
        xU(), clearTimeout(AU.current), gU(null), nU(null)
      }), [KU, xU]);
      const LU = uU => null === aU ? null : lU(UU, aU, uU),
        eU = UU => ({
          [VU]: au(UU),
          onDragOver: uU => {
            uU.stopPropagation(), null !== LU(UU) ? (uU.preventDefault(), uU.dataTransfer.dropEffect = "move", nU(UU)) : nU(null)
          },
          onDragLeave: uU => {
            (function(UU) {
              const {
                relatedTarget: uU,
                currentTarget: FU,
                clientX: tU,
                clientY: aU
              } = UU;
              if (uU instanceof Node) return !FU.contains(uU);
              const gU = FU.getBoundingClientRect();
              return tU < gU.left || tU >= gU.right || aU < gU.top || aU >= gU.bottom
            })(uU) && nU((uU => uU === UU ? null : uU))
          },
          onDrop: FU => {
            FU.preventDefault(), FU.stopPropagation();
            const tU = LU(UU);
            oU(), null !== tU && (null === uU || void 0 === uU || uU(tU))
          }
        }),
        bU = UU => ({
          ref: WU.scrollBlocker,
          draggable: NU,
          onPointerDown: uU => {
            dU("mouse" === uU.pointerType), "mouse" !== uU.pointerType && WU.press(uU.nativeEvent, uU.currentTarget, UU)
          },
          onDragStart: uU => {
            ! function(UU) {
              UU.dataTransfer.effectAllowed = "move", UU.dataTransfer.setData("text/plain", "")
            }(uU), clearTimeout(AU.current), AU.current = setTimeout((() => {
              gU(UU)
            }))
          },
          onDragEnd: oU
        });
      return {
        shelfBadge: UU => null !== uU && null !== UU.face.unlockedAt ? bU({
          from: "shelf",
          badge: UU
        }) : void 0,
        slot: (UU, FU) => ({
          props: null === uU ? {} : {
            ...FU ? bU({
              from: "showcase",
              index: UU
            }) : {},
            ...eU(UU)
          },
          dragged: "showcase" === (null === aU || void 0 === aU ? void 0 : aU.from) && aU.index === UU,
          target: null !== LU(UU),
          over: pU === UU
        }),
        row: () => null === uU ? {} : {
          [VU]: au("row"),
          onDragOver: UU => {
            UU.stopPropagation(), nU(null)
          },
          onDrop: UU => {
            UU.stopPropagation()
          }
        },
        off: () => null === uU ? {} : eU("off")
      }
    }
    const Wu = "(max-width: 600px)",
      Ku = .6,
      xu = 120;

    function Lu(UU, uU) {
      return uU.offsetHeight + (parseFloat(getComputedStyle(UU).rowGap) || 0)
    }

    function eu(UU) {
      let {
        snapshot: uU,
        context: FU,
        openOnKey: aU = null
      } = UU;
      const {
        t: LU,
        selectedLanguage: eU
      } = (0, nU.C)(), [bU, qU] = (0, tU.useState)(null), [CU, vU] = (0, tU.useState)(null), iU = (0, tU.useRef)(new Map), sU = (0, tU.useRef)(null), GU = (0, tU.useRef)(null), PU = (0, tU.useRef)(null), hU = (0, tU.useRef)(null), EU = (0, tU.useRef)(null), yU = (0, tU.useMemo)((() => (0, AU.j)(uU)), [uU]), zU = yU.map((UU => UU.scope)).join(), JU = void 0 === uU.otherPlayer || null !== FU.saveShowcase, SU = function(UU, uU) {
        const [FU, aU] = (0, tU.useState)(null), gU = uU && !1 !== FU, {
          cabinet: pU,
          column: nU,
          showcase: NU,
          shelves: dU
        } = UU;
        (0, tU.useLayoutEffect)((() => {
          const UU = pU.current,
            uU = nU.current,
            FU = NU.current;
          if (null === UU || null === uU || null === FU) return;
          const tU = () => {
            const tU = window.matchMedia(Wu).matches ? UU.clientHeight * Ku : 0;
            aU(uU.clientHeight - tU - Lu(uU, FU) >= xu)
          };
          tU();
          const gU = new ResizeObserver(tU);
          return gU.observe(uU), gU.observe(FU), () => {
            gU.disconnect()
          }
        }), [pU, nU, NU, gU]);
        const AU = (0, tU.useRef)(null);
        return (0, tU.useLayoutEffect)((() => {
          if (null === FU) return;
          const UU = AU.current;
          if (AU.current = gU, !1 !== UU || !gU) return;
          const uU = nU.current,
            tU = NU.current,
            aU = dU.current,
            pU = null === aU || void 0 === aU ? void 0 : aU.querySelector(".AchievementCabinetBadge.Picked");
          if (uU && tU && aU && pU) {
            const UU = pU.getBoundingClientRect(),
              FU = aU.getBoundingClientRect().top - UU.top;
            FU > 0 && FU < Lu(uU, tU) + UU.height && (aU.scrollTop -= FU)
          }
        }), [nU, NU, dU, gU, FU]), gU
      }({
        cabinet: EU,
        column: PU,
        showcase: hU,
        shelves: GU
      }, JU && uU.showcase.length > 0), {
        after: jU
      } = (0, dU.f)(GU, "y", `${zU}|${SU}`), {
        saveShowcase: QU
      } = FU, rU = (0, cU.f)(), BU = ou(uU.showcase, QU && !rU ? UU => {
        QU(UU).catch((UU => {
          console.warn("Couldn't save the achievement showcase", UU)
        }))
      } : null, GU), XU = (0, tU.useMemo)((() => yU.map((UU => ({
        set: UU,
        badges: (0, AU.w)(uU, UU),
        mastered: (0, kU.x)(uU, UU).mastered
      })))), [uU, yU]), RU = (0, tU.useMemo)((() => XU.flatMap((UU => UU.badges))), [XU]), [fU] = (0, tU.useState)((() => null !== aU && (0, AU.f)(RU, aU) ? aU : null)), [lU, OU] = (0, tU.useState)(null !== fU), [TU, HU] = (0, tU.useState)((() => ({
        withRecord: uU.hasRecord,
        key: null !== fU && void 0 !== fU ? fU : (0, AU.q)(uU, XU[0].badges)
      })));
      !TU.withRecord && uU.hasRecord && HU({
        withRecord: !0,
        key: null !== fU && void 0 !== fU ? fU : (0, AU.q)(uU, XU[0].badges)
      }), (0, tU.useEffect)((() => {
        if (null === fU) return;
        const UU = requestAnimationFrame((() => {
          var UU;
          const uU = null === (UU = GU.current) || void 0 === UU ? void 0 : UU.querySelector(".AchievementCabinetBadge.Picked");
          null === uU || void 0 === uU || uU.scrollIntoView({
            block: window.matchMedia(Wu).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(UU)
        }
      }), []);
      const mU = null !== bU && void 0 !== bU ? bU : TU.key,
        wU = null === mU ? null : (0, AU.f)(RU, mU),
        YU = (UU, uU) => {
          qU(UU), vU(null), OU(!0), null !== uU && window.matchMedia(Wu).matches && requestAnimationFrame((() => {
            uU.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        VU = JU && (0, KU.jsxs)("div", {
          ...BU.row(),
          ref: hU,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: pU.e
          }, ((UU, FU) => {
            const tU = FU < uU.showcase.length ? (0, kU.k)(uU, uU.showcase[FU]) : null,
              aU = BU.slot(FU, null !== tU),
              pU = {
                ...aU.props,
                className: gU()("AchievementCabinetShowcaseSlot", {
                  Dragged: aU.dragged,
                  DropTarget: aU.target,
                  DropOver: aU.over
                })
              };
            return tU ? (0, KU.jsx)("button", {
              ...pU,
              type: "button",
              onClick: UU => {
                YU(tU.key, SU ? null : UU.currentTarget)
              },
              children: (0, KU.jsx)(oU.c, {
                scope: tU.scope,
                id: tU.id,
                locked: !1
              })
            }, FU) : (0, KU.jsx)("span", {
              ...pU
            }, FU)
          })), (0, KU.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: LU("achievements:showcaseLabel")
          })]
        });
      return (0, KU.jsxs)("div", {
        ref: EU,
        className: gU()("AchievementCabinetView", {
          SheetOpen: lU && null !== wU
        }),
        children: [(0, KU.jsx)(MU, {
          snapshot: uU,
          sets: yU,
          onPick: UU => {
            var uU, FU, tU;
            const aU = XU.find((uU => uU.set.scope === UU)).badges,
              gU = null !== (uU = (0, AU.m)(aU)) && void 0 !== uU ? uU : null === (FU = aU[0]) || void 0 === FU ? void 0 : FU.key;
            gU && (qU(gU), vU(null)), OU(!1), null === (tU = iU.current.get(UU)) || void 0 === tU || tU.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var UU;
            OU(!1), null === (UU = sU.current) || void 0 === UU || UU.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, KU.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, KU.jsxs)("div", {
            ...BU.off(),
            ref: PU,
            className: "AchievementCabinetShelvesColumn",
            children: [SU && VU, (0, KU.jsxs)("div", {
              ref: GU,
              className: gU()("AchievementCabinetShelves", {
                MoreBelow: jU
              }),
              children: [!SU && VU, XU.map((UU => {
                let {
                  set: tU,
                  badges: aU,
                  mastered: gU
                } = UU;
                const pU = (0, kU.s)(uU, tU.scope);
                return (0, KU.jsxs)("section", {
                  ref: UU => {
                    UU ? iU.current.set(tU.scope, UU) : iU.current.delete(tU.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, KU.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [gU && (0, KU.jsx)(NU.c, {
                      name: "crown"
                    }), (0, KU.jsx)("span", {
                      children: (0, WU.l)(LU, tU.scope)
                    }), pU > 0 && (0, KU.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === pU ? LU("achievements:secretsEarnedOne") : LU("achievements:secretsEarnedMany", {
                        count: pU.toLocaleString(eU.code)
                      })
                    })]
                  }), (0, KU.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: aU.map((UU => (0, KU.jsx)(xU, {
                      badge: UU,
                      rarities: FU.rarities,
                      picked: UU === wU,
                      onPick: uU => {
                        YU(UU.key, uU)
                      },
                      dragProps: BU.shelfBadge(UU)
                    }, UU.key)))
                  })]
                }, tU.scope)
              })), (0, KU.jsx)("div", {
                ref: sU,
                children: (0, KU.jsx)(IU.b, {
                  snapshot: uU
                })
              }), (0, KU.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), wU && (0, KU.jsx)(ZU, {
            badge: wU,
            snapshot: uU,
            context: FU,
            shownKey: (null === CU || void 0 === CU ? void 0 : CU.badgeKey) === wU.key ? CU.tierKey : null,
            onShowTier: UU => {
              vU({
                badgeKey: wU.key,
                tierKey: UU
              })
            },
            onClose: () => {
              OU(!1)
            }
          }, wU.key)]
        })]
      })
    }
  },
  44753: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => oU,
      c: () => AU,
      f: () => dU
    });
    var tU = FU(55),
      aU = FU(1424),
      gU = FU(1796),
      pU = FU(44743),
      nU = FU(39573),
      NU = FU(1548);

    function dU(UU) {
      const [uU, FU] = (0, tU.useState)(null), [aU, gU] = (0, tU.useState)(null);
      return {
        claiming: uU === UU,
        failed: aU === UU,
        send: uU => {
          FU(UU), gU(null), uU().catch((uU => {
            console.warn("Couldn't claim achievements", uU), gU(UU)
          })).finally((() => {
            FU((uU => uU === UU ? null : uU))
          }))
        }
      }
    }

    function AU(UU) {
      let {
        badge: uU,
        claims: FU,
        className: tU,
        failedClassName: AU
      } = UU;
      const {
        t: oU,
        selectedLanguage: WU
      } = (0, aU.C)(), KU = dU(uU.key), xU = (0, pU.i)(uU);
      return xU ? xU.here ? (0, NU.jsxs)(NU.Fragment, {
        children: [(0, NU.jsx)(gU.r, {
          className: tU,
          disabled: KU.claiming,
          onClick: () => {
            KU.send((() => FU.claim(xU.keys)))
          },
          children: [oU("achievements:claim"), ...(0, nU.y)(oU, WU.code, xU.xp, xU.rewards)].join(" \xb7 ")
        }), KU.failed && (0, NU.jsx)("span", {
          className: AU,
          children: oU("achievements:claimFailed")
        })]
      }) : (0, NU.jsx)(gU.r, {
        className: tU,
        disabled: !0,
        children: oU("achievements:claimIn", {
          game: (0, nU.l)(oU, uU.face.scope)
        })
      }) : null
    }

    function oU(UU) {
      let {
        snapshot: uU,
        claims: FU,
        className: tU,
        failedClassName: pU
      } = UU;
      const {
        t: nU,
        selectedLanguage: AU
      } = (0, aU.C)(), oU = dU("all"), WU = uU.claimable.length;
      return 0 === WU ? null : (0, NU.jsxs)(NU.Fragment, {
        children: [(0, NU.jsx)(gU.r, {
          className: tU,
          disabled: oU.claiming,
          onClick: () => {
            oU.send(FU.claimAll)
          },
          children: nU("achievements:claimAll", {
            count: WU.toLocaleString(AU.code)
          })
        }), oU.failed && (0, NU.jsx)("span", {
          className: pU,
          children: nU("achievements:claimFailed")
        })]
      })
    }
  },
  44778: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => KU,
      d: () => oU
    });
    FU(44783);
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1424),
      pU = FU(39533),
      nU = FU(44768),
      NU = FU(39573),
      dU = FU(44786),
      AU = FU(1548);

    function oU() {
      const {
        t: UU
      } = (0, gU.C)();
      return (0, AU.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: UU("achievements:unverifiedHint"),
        children: UU("achievements:unverified")
      })
    }

    function WU(UU) {
      let {
        snapshot: uU
      } = UU;
      const {
        t: FU,
        selectedLanguage: tU
      } = (0, gU.C)(), pU = tU.code, nU = (0, dU.d)(uU);
      return (0, AU.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, AU.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === nU.length ? FU("achievements:creatorGamesEmpty") : FU("achievements:creatorGamesNotice")
        }), nU.map((UU => (0, AU.jsxs)("section", {
          className: aU()("AchievementCreatorGame", {
            Current: UU.current
          }),
          children: [(0, AU.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, AU.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: UU.name
            }), (0, AU.jsx)(oU, {}), (0, AU.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === UU.total ? FU("achievements:creatorUnlockedCount", {
                count: UU.unlocked.toLocaleString(pU)
              }) : FU("achievements:unlockedCount", {
                unlocked: UU.unlocked.toLocaleString(pU),
                total: UU.total.toLocaleString(pU)
              })
            })]
          }), UU.achievements.map((UU => (0, AU.jsx)(xU, {
            view: UU
          }, UU.key)))]
        }, UU.scope)))]
      })
    }

    function KU(UU) {
      let {
        snapshot: uU
      } = UU;
      const {
        t: FU
      } = (0, gU.C)();
      return 0 === (0, dU.d)(uU).length ? null : (0, AU.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, AU.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: FU("achievements:creatorGames")
        }), (0, AU.jsx)(WU, {
          snapshot: uU
        })]
      })
    }

    function xU(UU) {
      let {
        view: uU
      } = UU;
      const {
        t: FU,
        selectedLanguage: tU
      } = (0, gU.C)(), dU = null === uU.unlockedAt;
      return (0, AU.jsxs)("div", {
        className: aU()("AchievementRow", {
          Locked: dU
        }),
        children: [(0, AU.jsx)(pU.c, {
          className: "AchievementRowIcon",
          scope: uU.scope,
          id: uU.id,
          locked: dU
        }), (0, AU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, AU.jsx)("span", {
            className: "AchievementRowTitle",
            children: uU.title
          }), (0, AU.jsx)("span", {
            className: "AchievementRowDescription",
            children: uU.description
          }), (0, AU.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [uU.progress && (0, AU.jsx)(nU.c, {
              value: uU.progress.value,
              target: uU.progress.target
            }), null !== uU.unlockedAt && (0, AU.jsx)("span", {
              children: FU("achievements:unlockedOn", {
                date: (0, NU.e)(tU.code, uU.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44793: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(39610),
      pU = FU(1424),
      nU = FU(1712),
      NU = FU(39573),
      dU = FU(1548);

    function AU(UU) {
      let {
        level: uU,
        totalXp: FU,
        wide: tU = !1
      } = UU;
      const {
        t: AU,
        selectedLanguage: oU
      } = (0, pU.C)();
      if (!gU.b) return null;
      const WU = oU.code,
        KU = (0, NU.G)(AU, WU, uU);
      let xU;
      return tU ? xU = KU : void 0 !== FU && (xU = AU("achievements:xp", {
        xp: FU.toLocaleString(WU)
      })), (0, dU.jsxs)("div", {
        className: aU()("AchievementLevelChip", {
          Wide: tU
        }),
        title: KU,
        children: [(0, dU.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, gU.c)(uU.level)
          },
          children: [(0, dU.jsx)(nU.c, {
            name: "trophy"
          }), AU("achievements:accountLevel", {
            level: uU.level.toLocaleString(WU)
          })]
        }), (tU || void 0 !== xU) && (0, dU.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [tU && (0, dU.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, dU.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * uU.xpIntoLevel / uU.xpForNextLevel + "%"
              }
            })
          }), void 0 !== xU && (0, dU.jsx)("span", {
            className: "AchievementLevelChipText",
            children: xU
          })]
        })]
      })
    }
  },
  44743: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => WU,
      b: () => oU,
      f: () => xU,
      i: () => nU,
      j: () => AU,
      m: () => LU,
      q: () => eU,
      s: () => KU,
      w: () => dU
    });
    var tU = FU(39540),
      aU = FU(44705),
      gU = FU(44751);

    function pU(UU) {
      var uU, FU;
      const tU = UU.filter((UU => null !== UU.unlockedAt)),
        aU = null !== (uU = tU.at(-1)) && void 0 !== uU ? uU : UU[0],
        gU = null !== (FU = UU.slice(null === aU.unlockedAt ? 0 : UU.indexOf(aU) + 1).find((UU => null === UU.unlockedAt))) && void 0 !== FU ? FU : null,
        pU = tU.filter((UU => UU.toClaim));
      return {
        key: UU[0].key,
        tiers: UU,
        face: aU,
        next: gU,
        toClaim: pU
      }
    }

    function nU(UU) {
      if (0 === UU.toClaim.length) return null;
      const uU = UU.toClaim.filter((UU => UU.claimableHere)),
        FU = uU.length > 0 ? uU : UU.toClaim;
      let tU = 0;
      for (const aU of FU) tU += aU.xp;
      return {
        keys: uU.map((UU => UU.key)),
        xp: tU,
        rewards: (0, aU.g)(FU.map((UU => UU.reward))),
        here: uU.length > 0
      }
    }

    function NU(UU) {
      let uU = null;
      for (const FU of UU.toClaim) FU.claimableHere && (null === uU || FU.unlockedAt > uU) && (uU = FU.unlockedAt);
      return uU
    }

    function dU(UU, uU) {
      const FU = (0, gU.q)(UU, uU),
        aU = new Map(FU.map((UU => [UU.id, UU]))),
        nU = new Map;
      for (const gU of (0, tU.S)(uU)) {
        const UU = gU.ids.flatMap((UU => {
          var uU;
          return null !== (uU = aU.get(UU)) && void 0 !== uU ? uU : []
        }));
        for (const uU of gU.ids) nU.set(uU, UU)
      }
      const NU = [];
      for (const tU of FU) {
        const UU = nU.get(tU.id);
        UU ? UU[0] === tU && NU.push(pU(UU)) : NU.push(pU([tU]))
      }
      return NU
    }

    function AU(UU) {
      const uU = UU.scopes.filter((UU => UU !== tU.ab)),
        FU = UU => {
          if (UU.scope === tU.ab) return uU.length;
          const FU = uU.indexOf(UU.scope);
          return -1 === FU ? uU.length + 1 : FU
        };
      return [...UU.shown.sets].sort(((UU, uU) => FU(UU) - FU(uU)))
    }

    function oU(UU, uU) {
      return UU.tiers.some((UU => UU.key === uU))
    }

    function WU(UU, uU) {
      var FU;
      return null !== (FU = UU.tiers.find((UU => UU.key === uU))) && void 0 !== FU ? FU : UU.face
    }

    function KU(UU, uU) {
      return UU.tiers.filter((UU => UU !== uU))
    }

    function xU(UU, uU) {
      var FU;
      return null !== (FU = UU.find((UU => oU(UU, uU)))) && void 0 !== FU ? FU : null
    }

    function LU(UU) {
      var uU, FU;
      let tU = null;
      for (const pU of UU) {
        var aU;
        const {
          next: UU
        } = pU;
        if (!UU || !(0, gU.v)(UU)) continue;
        const uU = null === (aU = tU) || void 0 === aU ? void 0 : aU.next;
        (!uU || (0, gU.h)(UU, uU) < 0) && (tU = pU)
      }
      return null !== (uU = null === (FU = tU) || void 0 === FU ? void 0 : FU.key) && void 0 !== uU ? uU : null
    }

    function eU(UU, uU) {
      var FU, tU, aU, pU, nU;
      let dU = null;
      for (const gU of uU) {
        const UU = NU(gU);
        null !== UU && (null === dU || UU > dU.at) && (dU = {
          key: gU.key,
          at: UU
        })
      }
      if (dU) return dU.key;
      const AU = null === (FU = uU[0]) || void 0 === FU ? void 0 : FU.face.scope,
        oU = void 0 !== AU && UU.scopes.includes(AU) ? LU(uU) : null;
      if (null !== oU) return oU;
      const WU = null !== (tU = null !== (aU = null !== (pU = uU.find((UU => {
        let {
          next: uU
        } = UU;
        return null !== uU && (0, gU.v)(uU)
      }))) && void 0 !== pU ? pU : uU.find((UU => {
        let {
          next: uU
        } = UU;
        return null !== uU && !uU.hidden
      }))) && void 0 !== aU ? aU : uU.find((UU => {
        let {
          next: uU
        } = UU;
        return null !== uU
      }))) && void 0 !== tU ? tU : uU[0];
      return null !== (nU = null === WU || void 0 === WU ? void 0 : WU.key) && void 0 !== nU ? nU : null
    }
  },
  44809: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => NU
    });
    const tU = 64;
    var aU = FU(1849),
      gU = FU(1345),
      pU = FU(5645),
      nU = FU(39595);
    async function NU(UU) {
      const uU = await gU.userContextManager.getCurrentUserContext(),
        FU = [];
      try {
        for (let gU = 0; gU < UU.length; gU += tU) {
          const nU = {
              achKeys: UU.slice(gU, gU + tU)
            },
            NU = await aU.e.makeSocialApiRequest("/social/claim-achievements", uU, nU, {
              retries: 0
            });
          if (FU.push(...NU.achClaimed), NU.achPass) {
            const {
              achPassSeasonId: UU,
              achPassXp: FU,
              achPassGainedXp: tU
            } = NU.achPass;
            pU.b.noteClaimedXp(uU, UU, FU, tU)
          }
        }
      } finally {
        (0, nU.f)()
      }
      return FU
    }
  },
  44760: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => oU,
      f: () => AU
    });
    var tU = FU(55),
      aU = FU(1849),
      gU = FU(1345),
      pU = FU(39595);
    let nU = 0;
    const NU = new Set;

    function dU(UU) {
      nU = UU;
      for (const uU of NU) uU()
    }

    function AU() {
      const [UU, uU] = (0, tU.useState)(nU > 0);
      return (0, tU.useEffect)((() => {
        const UU = () => {
          uU(nU > 0)
        };
        return UU(), NU.add(UU), () => {
          NU.delete(UU)
        }
      }), []), UU
    }
    async function oU(UU) {
      dU(nU + 1);
      try {
        const uU = {
            achKeys: [...UU]
          },
          FU = await aU.e.makeSocialApiRequest("/social/set-achievement-showcase", await gU.userContextManager.getCurrentUserContext(), uU, {
            retries: 0
          });
        return (0, pU.f)(), FU.achShowcase
      } finally {
        dU(nU - 1)
      }
    }
  },
  44786: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      d: () => gU
    });
    var tU = FU(39566);

    function aU(UU, uU) {
      let FU = 0;
      for (const gU in UU.unlocks) {
        var aU;
        (null === (aU = (0, tU.i)(gU)) || void 0 === aU ? void 0 : aU.scope) === uU && FU++
      }
      return FU
    }

    function gU(UU) {
      const {
        creatorSet: uU
      } = UU, FU = [];
      if (uU) {
        const {
          scope: gU,
          name: pU
        } = uU.game, nU = uU.achievements.map((uU => {
          const FU = (0, tU.f)(gU, uU.id),
            aU = Object.hasOwn(UU.unlocks, FU) ? UU.unlocks[FU] : null,
            pU = Object.hasOwn(UU.counters, FU) ? UU.counters[FU] : 0;
          return {
            key: FU,
            scope: gU,
            id: uU.id,
            title: uU.title,
            description: uU.description,
            unlockedAt: aU,
            progress: null === aU && void 0 !== uU.target ? {
              value: Math.min(pU, uU.target),
              target: uU.target
            } : null
          }
        }));
        FU.push({
          scope: gU,
          name: pU,
          current: !0,
          unlocked: aU(UU, gU),
          total: nU.length,
          achievements: [...nU.filter((UU => null !== UU.unlockedAt)), ...nU.filter((UU => null === UU.unlockedAt))]
        })
      }
      for (const tU of UU.creatorGames) tU.scope !== (null === uU || void 0 === uU ? void 0 : uU.game.scope) && FU.push({
        scope: tU.scope,
        name: tU.name,
        current: !1,
        unlocked: aU(UU, tU.scope),
        total: null,
        achievements: []
      });
      return FU
    }

    function pU(UU, uU) {
      const FU = (0, tU.i)(uU);
      if (!FU || !(0, tU.h)(FU.scope)) return null;
      const [aU] = gU(UU), pU = null !== aU && void 0 !== aU && aU.current && aU.scope === FU.scope ? aU.achievements.find((UU => UU.key === uU)) : void 0;
      return pU ? {
        ...pU,
        gameName: aU.name
      } : null
    }
  },
  44801: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => dU,
      e: () => AU
    });
    var tU = FU(55),
      aU = FU(39564),
      gU = FU(44710),
      pU = FU(44809),
      nU = FU(44760),
      NU = FU(44751);
    const dU = {
      saveShowcase: nU.e,
      claim: pU.e
    };

    function AU(UU, uU) {
      const [FU, pU] = (0, tU.useState)(null), nU = (0, tU.useRef)(UU);
      (0, tU.useEffect)((() => {
        nU.current = UU
      }), [UU]);
      const dU = (0, tU.useMemo)((() => {
        var uU;
        if (null === UU || void 0 === UU || !UU.achView || !UU.achAll) return null;
        const tU = (null === FU || void 0 === FU ? void 0 : FU.over) === UU ? FU : null,
          pU = null === (uU = UU.achOwnClaimable) || void 0 === uU ? void 0 : uU.filter((UU => !(null !== tU && void 0 !== tU && tU.claimed.includes(UU))));
        let nU;
        if (pU && UU.achOwnAll) nU = function(UU, uU, FU) {
          var tU;
          const aU = {
            ...uU.achClaims
          };
          for (const gU of Object.keys(uU.achUnlocks)) Object.hasOwn(aU, gU) || FU.includes(gU) || (aU[gU] = 0);
          return (0, gU.d)({
            hasRecord: (null !== (tU = UU.achView.achXp) && void 0 !== tU ? tU : 0) > 0 || Object.keys(uU.achUnlocks).length > 0,
            releasedScopes: UU.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: uU.achUnlocks,
            claims: aU,
            counters: uU.achCounters,
            showcase: UU.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(UU, UU.achOwnAll, pU);
        else {
          const uU = (0, NU.d)(UU.achView, UU.achAll, UU.achReleasedScopes);
          nU = pU ? function(UU, uU) {
            const FU = {
              ...UU.claims
            };
            for (const aU of uU) delete FU[aU];
            const tU = uU.filter((UU => aU.h.isClaimableIn(UU, [])));
            return {
              ...UU,
              hasRecord: UU.xp > 0 || Object.keys(UU.unlocks).length > 0,
              claims: FU,
              unclaimed: uU,
              claimable: tU
            }
          }(uU, pU) : uU
        }
        return null !== tU && void 0 !== tU && tU.showcase ? {
          ...nU,
          showcase: tU.showcase
        } : nU
      }), [UU, FU]);
      if (!uU) return {
        snapshot: dU,
        saveShowcase: null,
        claims: null
      };
      const AU = UU => {
          const uU = nU.current;
          uU && pU((FU => UU((null === FU || void 0 === FU ? void 0 : FU.over) === uU ? FU : {
            over: uU,
            showcase: null,
            claimed: []
          })))
        },
        oU = async UU => {
          if (UU.length > 0) {
            const FU = await uU.claim(UU);
            AU((UU => ({
              ...UU,
              claimed: [...UU.claimed, ...FU]
            })))
          }
        };
      return {
        snapshot: dU,
        saveShowcase: async UU => {
          const FU = await uU.saveShowcase(UU);
          AU((UU => ({
            ...UU,
            showcase: FU
          })))
        },
        claims: {
          claim: oU,
          claimAll: () => {
            var UU;
            return oU(null !== (UU = null === dU || void 0 === dU ? void 0 : dU.claimable) && void 0 !== UU ? UU : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);