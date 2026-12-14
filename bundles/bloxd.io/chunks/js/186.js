export const id = 186;
export const ids = [186, 279];
export const modules = {
  41254: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => xY,
      f: () => CY,
      j: () => FY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(4334),
      qY = bY(41265),
      BY = bY(41285),
      VY = bY(1517),
      yY = bY(41260),
      pY = bY(41278),
      ZY = bY(1418);

    function fY(YY) {
      let {
        achievementKey: QY,
        unlockedAt: bY
      } = YY;
      const {
        t: lY,
        selectedLanguage: HY
      } = (0, VY.B)(), BY = (0, vY.l)(QY), fY = qY.f.getDefinition(QY);
      if (!BY || !fY) return null;
      const CY = null === bY ? fY.title : `${fY.title}\n${lY("achievements:unlockedOn",{date:(0,pY.d)(HY.code,bY)})}`;
      return (0, ZY.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: CY,
        children: (0, ZY.jsx)(yY.b, {
          scope: BY.scope,
          id: BY.name,
          locked: !1
        })
      })
    }

    function CY(YY) {
      var QY;
      let {
        unlock: bY,
        onPick: lY
      } = YY;
      const {
        t: HY
      } = (0, VY.B)(), vY = null === bY.achKey ? null : qY.f.getDefinition(bY.achKey);
      if (null !== bY.achKey && !vY) return null;
      const BY = null !== bY.achKey ? (0, ZY.jsx)(fY, {
        achievementKey: bY.achKey,
        unlockedAt: bY.achUnlockedAt
      }) : (0, ZY.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: HY("achievements:secretTitle"),
        children: (0, ZY.jsx)(oY, {
          scope: bY.achScope
        })
      });
      return lY ? (0, ZY.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (QY = null === vY || void 0 === vY ? void 0 : vY.title) && void 0 !== QY ? QY : HY("achievements:secretTitle"),
        onClick: lY,
        children: BY
      }) : BY
    }

    function oY(YY) {
      let {
        scope: QY
      } = YY;
      return (0, ZY.jsx)(yY.b, {
        scope: QY,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function FY(YY) {
      return qY.f.getKnownKeys(YY)
    }

    function xY(YY) {
      let {
        showcase: QY,
        compact: bY = !1,
        showsEmptySlots: lY = !1,
        onPick: vY
      } = YY;
      const VY = FY(QY);
      return (0, ZY.jsx)("div", {
        className: HY()("AchievementShowcaseBanner", {
          Compact: bY
        }),
        children: Array.from({
          length: lY ? BY.f : VY.length
        }, ((YY, QY) => {
          const lY = QY < VY.length ? VY[QY] : null,
            BY = null === lY ? null : qY.f.getDefinition(lY),
            yY = (0, ZY.jsxs)(ZY.Fragment, {
              children: [null !== lY && (0, ZY.jsx)(fY, {
                achievementKey: lY,
                unlockedAt: null
              }), !bY && BY && (0, ZY.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: BY.title
              })]
            });
          return vY && null !== lY && BY ? (0, ZY.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": BY.title,
            onClick: () => {
              vY(lY)
            },
            children: yY
          }, lY) : (0, ZY.jsx)("div", {
            className: HY()("AchievementShowcaseSlot", {
              Empty: null === BY
            }),
            children: yY
          }, null !== lY && void 0 !== lY ? lY : `empty${QY}`)
        }))
      })
    }
  },
  54702: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      PlayerProfileAchievements: () => mY,
      default: () => LY
    });
    bY(54708), bY(41250);
    var lY = bY(64),
      HY = bY(41301),
      vY = bY(1517),
      qY = bY(43671),
      BY = bY(43683),
      VY = bY(43680),
      yY = (bY(54716), bY(1776)),
      pY = bY(43572),
      ZY = bY(43575),
      fY = bY(1621),
      CY = bY(41292),
      oY = bY(1418);

    function FY(YY) {
      let {
        player: QY,
        own: bY,
        openOnKey: lY
      } = YY;
      const HY = (0, CY.h)({
        ...(0, CY.e)(QY),
        achAll: !0
      });
      return (0, oY.jsx)(xY, {
        name: QY.name,
        state: HY,
        own: bY,
        openOnKey: lY
      })
    }

    function xY(YY) {
      let {
        name: QY,
        state: bY,
        own: lY = null,
        openOnKey: HY = null
      } = YY;
      const {
        t: BY
      } = (0, vY.B)(), yY = (0, pY.d)(), CY = "loaded" === bY.status ? bY.response : null, FY = (0, VY.f)(CY, lY), {
        snapshot: xY
      } = FY, KY = {
        claims: FY.claims,
        saveShowcase: FY.saveShowcase,
        rarities: yY,
        friends: null
      };
      return (0, oY.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, oY.jsx)(fY.e, {
          children: BY("achievements:playerAchievements", {
            name: QY
          })
        }), xY && (0, oY.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, oY.jsx)(qY.d, {
            level: xY.level
          })
        }), "loading" === bY.status && (0, oY.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === bY.status || CY && !xY) && (0, oY.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: BY("achievements:loadFailed")
        }), xY && (0, oY.jsx)(ZY.d, {
          snapshot: xY,
          context: KY,
          openOnKey: HY,
          tabsInMenuBar: !1
        })]
      })
    }
    var KY = bY(43628),
      eY = bY(41254),
      DY = bY(41278),
      GY = bY(41294),
      AY = bY(54723);

    function LY(YY) {
      let {
        player: QY,
        isOwnProfile: bY
      } = YY;
      const lY = (0, CY.h)((0, CY.e)(QY));
      return (0, oY.jsx)(mY, {
        state: lY,
        isOwnProfile: bY,
        onClaim: BY.c,
        onSeeAll: YY => {
          ! function(YY, QY) {
            let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            yY.NotificationProvider.showCustomPopup({
              body: (0, oY.jsx)(FY, {
                player: YY,
                own: QY,
                openOnKey: bY
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(QY, bY ? VY.b : null, YY)
        }
      })
    }

    function mY(YY) {
      var QY;
      let {
        state: bY,
        isOwnProfile: lY,
        onClaim: HY,
        onSeeAll: qY
      } = YY;
      const {
        t: BY
      } = (0, vY.B)(), VY = "loaded" === bY.status ? bY.response.achView : void 0;
      if (null === VY || VY && !(0, GY.n)(VY, lY)) return null;
      const yY = "loaded" === bY.status && lY ? bY.response.achOwnClaimable : null;
      return (0, oY.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, oY.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: BY("achievements:tab")
        }), "loading" === bY.status && (0, oY.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === bY.status && (0, oY.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: BY("achievements:loadFailed")
        }), VY && ((null !== (QY = VY.achXp) && void 0 !== QY ? QY : 0) > 0 || (0, GY.j)(VY) ? (0, oY.jsx)(PY, {
          view: VY,
          isOwnProfile: lY,
          claim: yY && (0, GY.e)(yY),
          onClaim: HY,
          onSeeAll: qY
        }) : (0, oY.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: BY("achievements:noRecordYet")
        }))]
      })
    }

    function PY(YY) {
      var QY;
      let {
        view: bY,
        isOwnProfile: BY,
        claim: VY,
        onClaim: yY,
        onSeeAll: pY
      } = YY;
      const {
        t: ZY,
        selectedLanguage: fY
      } = (0, vY.B)(), [CY, FY] = (0, lY.useState)(!1), xY = (0, eY.j)(bY.achShowcase), LY = (0, GY.h)(bY), mY = (0, GY.f)(LY.length), PY = (0, GY.c)(bY);
      return (0, oY.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [HY.c && (0, oY.jsx)(qY.d, {
          level: (0, HY.f)(null !== (QY = bY.achXp) && void 0 !== QY ? QY : 0),
          totalXp: BY ? bY.achXp : void 0
        }), VY && (0, oY.jsx)(AY.c, {
          claim: VY,
          onClaim: yY
        }), (xY.length > 0 || BY) && (0, oY.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, oY.jsx)(eY.d, {
            showcase: xY,
            showsEmptySlots: BY,
            onPick: pY
          }), BY && 0 === xY.length && (0, oY.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: ZY("achievements:showcaseHint")
          })]
        }), LY.length > 0 && (0, oY.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (CY ? LY : LY.slice(0, mY)).map((YY => (0, oY.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, oY.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, DY.B)(ZY, YY.achScope)
            }), (0, oY.jsx)(KY.c, {
              value: YY.achUnlocked,
              target: YY.achTotal,
              compact: !0
            })]
          }, YY.achScope)))
        }), mY < LY.length && (0, oY.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": CY,
          onClick: () => {
            FY(!CY)
          },
          children: CY ? ZY("achievements:showLess") : ZY("achievements:moreGames", {
            count: (LY.length - mY).toLocaleString(fY.code)
          })
        }), PY.length > 0 && (0, oY.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, oY.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: ZY("achievements:latest")
          }), PY.map(((YY, QY) => {
            var bY;
            return (0, oY.jsx)(eY.f, {
              unlock: YY,
              onPick: () => {
                pY(YY.achKey)
              }
            }, null !== (bY = YY.achKey) && void 0 !== bY ? bY : `secret${QY}`)
          }))]
        }), (0, oY.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            pY(null)
          },
          children: ZY("achievements:seeAll")
        })]
      })
    }
  },
  54723: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY
    });
    var lY = bY(1517),
      HY = bY(1900),
      vY = bY(43595),
      qY = bY(41278),
      BY = bY(1418);

    function VY(YY) {
      let {
        claim: QY,
        onClaim: bY
      } = YY;
      const {
        t: VY,
        selectedLanguage: yY
      } = (0, lY.B)(), pY = yY.code, ZY = (0, vY.k)(QY.keys.join()), fY = QY.keys.length, CY = fY > 0, oY = (0, qY.R)(VY, pY, QY.xp);
      let FY = null;
      if (QY.inGames > 0) {
        const YY = {
          count: QY.inGames.toLocaleString(pY)
        };
        FY = null === QY.inGameScope ? VY(CY ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", YY) : VY(CY ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...YY,
          game: (0, qY.B)(VY, QY.inGameScope)
        })
      }
      return (0, BY.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [fY > 0 && (0, BY.jsx)(HY.n, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: ZY.claiming,
          onClick: () => {
            ZY.send((() => bY(QY.keys)))
          },
          children: [1 === fY ? VY("achievements:profileClaimOne") : VY("achievements:profileClaimMany", {
            count: fY.toLocaleString(pY)
          }), ...null === oY ? [] : [oY]].join(" \xb7 ")
        }), ZY.failed && (0, BY.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: VY("achievements:claimFailed")
        }), null !== FY && (0, BY.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: FY
        })]
      })
    }
  },
  41294: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY,
      e: () => VY,
      f: () => ZY,
      h: () => yY,
      j: () => qY,
      n: () => BY
    });
    var lY = bY(41265),
      HY = bY(4343),
      vY = bY(4334);

    function qY(YY) {
      return YY.achRecent.length > 0 || YY.achSets.some((YY => YY.achUnlocked > 0))
    }

    function BY(YY, QY) {
      var bY;
      return QY || (null !== (bY = YY.achXp) && void 0 !== bY ? bY : 0) > 0 || qY(YY)
    }

    function VY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lY.f;
      const bY = [],
        qY = [];
      let BY = 0;
      for (const lY of YY) {
        const YY = QY.getDefinition(lY);
        YY && (QY.isClaimableIn(lY, []) ? (bY.push(lY), BY += (0, HY.Y)(YY)) : qY.push((0, vY.l)(lY).scope))
      }
      if (0 === bY.length && 0 === qY.length) return null;
      const VY = new Set(qY);
      return {
        keys: bY,
        xp: BY,
        inGames: qY.length,
        inGameScope: 1 === VY.size ? [...VY][0] : null
      }
    }

    function yY(YY) {
      return YY.achSets.filter((YY => YY.achScope !== HY.bb && YY.achUnlocked > 0)).sort(((YY, QY) => QY.achUnlocked - YY.achUnlocked || QY.achUnlocked / QY.achTotal - YY.achUnlocked / YY.achTotal))
    }
    const pY = 4;

    function ZY(YY) {
      return YY > pY + 1 ? pY : YY
    }

    function fY(YY) {
      return YY.achRecent.filter((QY => null === QY.achKey || !YY.achShowcase.includes(QY.achKey)))
    }
  },
  38046: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => KY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(84),
      BY = bY(38052),
      VY = bY(38036),
      yY = bY(9520),
      pY = bY(5223),
      ZY = bY(4846),
      fY = bY(1436),
      CY = bY(38055),
      oY = bY(1197),
      FY = bY(38064),
      xY = bY(1418);

    function KY(YY) {
      let {
        tabs: QY,
        value: bY,
        onChange: lY,
        ariaLabel: KY,
        reselectable: eY,
        rowRef: DY,
        swipeable: GY = !1,
        dropdown: AY = !1
      } = YY;
      const LY = (0, vY.useRef)(null),
        mY = null !== DY && void 0 !== DY ? DY : LY,
        {
          tabs: PY,
          body: rY
        } = (0, vY.useContext)(VY.m);
      (0, yY.g)(rY, GY && null !== PY, (YY => {
        const HY = QY.findIndex((YY => YY.value === bY)),
          vY = QY[HY + YY];
        void 0 !== vY && lY(vY.value)
      }));
      const jY = (0, oY.n)(fY.p) || AY;
      if ((0, CY.d)(mY, {
          attached: null !== PY
        }), (0, vY.useLayoutEffect)((() => {
          const YY = mY.current,
            QY = null === YY || void 0 === YY ? void 0 : YY.querySelector(".SegmentedToggleOptionSelected");
          YY && QY && (0, FY.c)(YY, QY, "x")
        }), [bY, PY, mY, jY]), null === PY) return null;
      const cY = QY.map((YY => ({
        value: YY.value,
        label: (0, xY.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": YY.value,
          children: [(0, xY.jsx)(BY.c, {
            icon: YY.icon
          }), (0, xY.jsx)("span", {
            className: "MenuBarTabLabel",
            children: YY.label
          })]
        }),
        ariaLabel: YY.label
      })));
      return (0, qY.createPortal)((0, xY.jsxs)("div", {
        ref: mY,
        className: HY()({
          MenuBarTabsDropdown: jY,
          MenuBarTabs: !jY
        }),
        children: [jY && (0, xY.jsx)(pY.d, {
          options: cY,
          value: bY,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: YY => {
            lY(YY.value)
          }
        }), !jY && (0, xY.jsx)(ZY.e, {
          options: cY,
          value: bY,
          padTabs: "2",
          ariaLabel: KY,
          reselectable: eY,
          onChange: lY
        })]
      }), PY)
    }
  },
  38055: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(64);

    function HY(YY) {
      let {
        attached: QY = !0,
        onWheel: bY
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const HY = (0, lY.useRef)(bY);
      HY.current = bY, (0, lY.useEffect)((() => {
        if (!QY) return;
        const bY = YY.current;

        function lY(YY) {
          var QY;
          null === (QY = HY.current) || void 0 === QY || QY.call(HY), Math.abs(YY.deltaY) <= Math.abs(YY.deltaX) || bY.scrollWidth <= bY.clientWidth || (YY.preventDefault(), bY.scrollLeft += YY.deltaY)
        }
        return bY.addEventListener("wheel", lY, {
          passive: !1
        }), () => {
          bY.removeEventListener("wheel", lY)
        }
      }), [YY, QY])
    }
  },
  38036: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      f: () => qY,
      i: () => VY,
      m: () => vY,
      p: () => pY,
      q: () => yY
    });
    var lY = bY(64),
      HY = bY(84);
    const vY = (0, lY.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        }
      }),
      qY = (0, lY.createContext)((() => {
        console.warn("useMenuBarPlayer outside EverythingMenu")
      })),
      BY = (0, lY.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function VY(YY) {
      let {
        children: QY
      } = YY;
      const bY = (0, lY.useContext)(vY).page;
      return null === bY ? null : (0, HY.createPortal)(QY, bY)
    }

    function yY(YY) {
      ZY((0, lY.useContext)(qY), YY)
    }

    function pY(YY) {
      ZY((0, lY.useContext)(BY), YY)
    }

    function ZY(YY, QY) {
      (0, lY.useLayoutEffect)((() => {
        if (QY) return YY((YY => YY + 1)), () => {
          YY((YY => YY - 1))
        }
      }), [QY, YY])
    }
  },
  38052: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY
    });
    var lY = bY(1813),
      HY = bY(1418);

    function vY(YY) {
      let {
        icon: QY
      } = YY;
      return "string" === typeof QY ? (0, HY.jsx)(lY.e, {
        name: QY
      }) : (0, HY.jsx)(QY, {})
    }
  },
  9520: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY,
      g: () => ZY
    });
    var lY = bY(64);
    const HY = "data-tab-swipe-ignore",
      vY = {
        [HY]: ""
      },
      qY = 60,
      BY = 2.5,
      VY = 700,
      yY = 24,
      pY = `input, textarea, select, [contenteditable], [${HY}]`;

    function ZY(YY, QY, bY) {
      const HY = (0, lY.useRef)(bY);
      HY.current = bY, (0, lY.useEffect)((() => {
        const bY = YY.current;
        if (!QY || null === bY) return;
        let lY = null;
        const vY = YY => {
            lY = null;
            const QY = YY.touches[0];
            1 !== YY.touches.length || !(YY.target instanceof Element) || QY.clientX < yY || QY.clientX > window.innerWidth - yY || null !== YY.target.closest(pY) || (lY = {
              x: QY.clientX,
              y: QY.clientY,
              time: YY.timeStamp,
              target: YY.target
            })
          },
          ZY = YY => {
            const QY = lY;
            if (lY = null, null === QY || YY.touches.length > 0 || YY.timeStamp - QY.time > VY) return;
            const vY = YY.changedTouches[0],
              yY = vY.clientX - QY.x,
              pY = vY.clientY - QY.y;
            Math.abs(yY) >= qY && Math.abs(yY) >= BY * Math.abs(pY) && ! function(YY, QY) {
              for (let bY = YY; null !== bY && bY !== QY; bY = bY.parentElement)
                if (bY.scrollWidth > bY.clientWidth + 1) {
                  const YY = getComputedStyle(bY).overflowX;
                  if ("auto" === YY || "scroll" === YY) return !0
                } return !1
            }(QY.target, bY) && HY.current(yY < 0 ? 1 : -1)
          },
          fY = () => {
            lY = null
          };
        return bY.addEventListener("touchstart", vY, {
          passive: !0
        }), bY.addEventListener("touchend", ZY, {
          passive: !0
        }), bY.addEventListener("touchcancel", fY, {
          passive: !0
        }), () => {
          bY.removeEventListener("touchstart", vY), bY.removeEventListener("touchend", ZY), bY.removeEventListener("touchcancel", fY)
        }
      }), [YY, QY])
    }
  },
  12062: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      h: () => VY
    });
    var lY = bY(16),
      HY = bY(1765),
      vY = bY(105);
    const qY = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function BY() {
      return (0, vY.isMobile)() && "function" === typeof navigator.vibrate
    }
    const VY = new class {
      constructor(YY) {
        this.deps = YY, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(YY, QY) {
        var bY;
        if (!this.deps.enabled()) return;
        const lY = qY[YY],
          HY = null !== QY && void 0 !== QY ? QY : lY.pattern;
        if (null === HY) return void console.warn("No vibration pattern for", YY);
        const vY = this.deps.now();
        vY - this.lastAnyAt < 40 && lY.priority < this.playingPriority || vY - (null !== (bY = this.lastAt.get(YY)) && void 0 !== bY ? bY : -1 / 0) < lY.minGapMs || vY < this.playingUntil && lY.priority < this.playingPriority || (this.lastAt.set(YY, vY), this.lastAnyAt = vY, this.playingUntil = vY + HY.reduce(((YY, QY) => YY + QY), 0), this.playingPriority = lY.priority, this.deps.vibrate(HY))
      }
    }({
      vibrate: YY => {
        navigator.vibrate([...YY])
      },
      now: () => performance.now(),
      enabled: () => BY() && lY.d.get("isTouchScreen") && lY.d.get("clientEscMenuOptions").vibration && !(0, HY.g)()
    })
  },
  38064: (YY, QY, bY) => {
    function lY(YY, QY, bY) {
      "x" === bY ? YY.scrollLeft = Math.min(QY.offsetLeft, Math.max(YY.scrollLeft, QY.offsetLeft + QY.offsetWidth - YY.clientWidth)) : YY.scrollTop = Math.min(QY.offsetTop, Math.max(YY.scrollTop, QY.offsetTop + QY.offsetHeight - YY.clientHeight))
    }
    bY.d(QY, {
      c: () => lY
    })
  },
  38588: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    const lY = 10
  },
  54716: () => {},
  54708: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);