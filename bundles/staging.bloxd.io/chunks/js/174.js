export const id = 174;
export const ids = [174];
export const modules = {
  9729: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      e: () => wI
    });
    var pI = iI(5093),
      rI = iI(4115),
      mI = iI(5273),
      EI = iI(1453);

    function gI(II) {
      let {
        item: JI
      } = II;
      if ("giftVoucher" === JI.kind) {
        const II = (0, pI.e)(JI.pack);
        return null === II ? null : (0, EI.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: II,
          alt: "",
          draggable: !1
        })
      }
      const iI = function(II) {
        switch (II.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: II.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: II.currency, amount: II.amount
            };
          default:
            return null
        }
      }(JI);
      return null === iI ? null : (0, EI.jsx)(mI.b, {
        reward: iI
      })
    }

    function wI(II, JI) {
      switch (II.kind) {
        case "giftVoucher":
          return {
            title: (0, rI.h)(II.pack), detail: JI("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: JI("metaInventory:xpBoostTitle", {
              multiplier: II.multiplier
            }), detail: JI("metaInventory:xpBoostDetail", {
              minutes: II.minutes
            })
          };
        case "gameGold":
          return {
            title: JI(`metaInventory:goldTitle_${II.currency}`, {
              amount: II.amount
            }), detail: JI(`metaInventory:goldArrives_${II.currency}`)
          }
      }
    }
  },
  9714: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => sI
    });
    iI(9720);
    var pI = iI(66),
      rI = iI(2089),
      mI = iI(805),
      EI = iI(2679),
      gI = iI(9727),
      wI = iI(1566),
      MI = iI(2253),
      uI = iI(1908),
      xI = iI(2021),
      kI = iI(2083),
      eI = iI(2008),
      PI = iI(6638),
      DI = iI(7113),
      LI = iI(1481),
      XI = iI(6729),
      HI = iI(1630),
      qI = iI(2243),
      hI = iI(1857),
      ZI = iI(4115),
      KI = iI(5473),
      yI = iI(2346),
      cI = iI(9729),
      nI = iI(5422),
      CI = iI(1453);

    function FI(II) {
      let {
        item: JI,
        close: iI
      } = II;
      const {
        t: rI
      } = (0, wI.D)(), {
        userContext: mI
      } = (0, LI.b)(), {
        friends: EI
      } = (0, qI.l)(), gI = (0, pI.useMemo)((() => (0, qI.f)(EI).slice(0, 5)), [EI]), [xI, kI] = (0, pI.useState)(""), [PI, DI] = (0, pI.useState)(null), [XI, hI] = (0, pI.useState)(null), FI = (0, pI.useRef)(null), NI = async II => {
        const pI = II.trim();
        if ("" === pI || null !== PI) return;
        DI(pI), hI(null);
        const EI = await (0, nI.e)(mI, JI.id, pI);
        if (DI(null), "gifted" === EI) return MI.k.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: pI
          }
        }), void iI();
        hI(rI(`metaInventory:giftError_${EI}`))
      };
      return (0, CI.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, CI.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, CI.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, CI.jsx)(cI.d, {
              item: JI
            })
          }), (0, CI.jsxs)("div", {
            children: [(0, CI.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: rI("metaInventory:giftTitle", {
                name: (0, ZI.h)(JI.pack)
              })
            }), (0, CI.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: rI("metaInventory:giftFree")
            })]
          })]
        }), gI.map((II => II.isError ? null : (0, CI.jsx)(KI.f, {
          playerSocialPreview: II,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, CI.jsx)(eI.g, {
            disabled: null !== PI,
            loading: PI === II.name,
            onClick: () => {
              NI(II.name)
            },
            children: rI("metaInventory:gift")
          })
        }, II.name))), (0, CI.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, CI.jsx)(yI.e, {
            className: "MetaInventoryGiftPopupInput",
            domRef: FI,
            placeholderText: rI("metaInventory:giftSearch"),
            maxLength: HI.j,
            ariaLabel: rI("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: II => {
              kI(II)
            },
            onEnter: () => {
              NI(xI)
            }
          }), (0, CI.jsx)(eI.g, {
            disabled: null !== PI || "" === xI.trim(),
            loading: null !== PI && PI === xI.trim(),
            onClick: () => {
              NI(xI)
            },
            children: rI("metaInventory:gift")
          })]
        }), null !== XI && (0, CI.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, CI.jsx)(uI.d, {
            name: "triangle-exclamation"
          }), " ", XI]
        })]
      })
    }
    var NI = iI(5220);

    function AI(II, JI, iI) {
      if (null === II.expiresAt) return JI("metaInventory:noExpiry");
      if (II.expiresAt <= iI) return JI("metaInventory:expired");
      const pI = (0, NI.d)(Math.ceil((II.expiresAt - iI) / 6e4));
      return "blockPass" === II.source ? JI("metaInventory:expiresWithSeason", {
        time: pI
      }) : JI("metaInventory:expiresIn", {
        time: pI
      })
    }
    var VI = iI(9736),
      bI = iI(9743);

    function WI(II) {
      let {
        item: JI,
        busy: iI,
        onAct: pI
      } = II;
      const {
        t: rI
      } = (0, wI.D)(), mI = () => {
        pI(JI)
      };
      switch (JI.kind) {
        case "xpBoost":
          return (0, CI.jsx)(eI.p, {
            className: "MetaInventoryItemAction",
            disabled: iI,
            onClick: mI,
            children: rI("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, CI.jsx)(eI.g, {
            className: "MetaInventoryItemAction",
            disabled: iI,
            onClick: mI,
            children: rI("giftVoucher" === JI.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const GI = new Set;

    function jI(II) {
      let {
        stack: JI,
        busy: iI,
        newIds: rI,
        onAct: mI
      } = II;
      const {
        t: EI
      } = (0, wI.D)(), [gI, MI] = (0, pI.useState)(!1), [uI] = JI.items, xI = JI.items.some((II => rI.has(II.id))), {
        title: kI,
        detail: PI
      } = (0, cI.e)(uI, EI), DI = () => {
        MI((II => !II))
      };
      return (0, CI.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: DI,
        children: [xI && (0, CI.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: EI("metaInventory:new")
        }), (0, CI.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, CI.jsx)(cI.d, {
            item: uI
          }), JI.items.length > 1 && (0, CI.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", JI.items.length]
          })]
        }), (0, CI.jsxs)("div", {
          ...(0, eI.fb)(),
          "data-pad-focusable": !0,
          "aria-expanded": gI,
          className: "MetaInventoryItemText",
          onClick: II => {
            II.stopPropagation(), DI()
          },
          children: [(0, CI.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: kI
          }), (0, CI.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: PI
          }), gI && (0, CI.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: AI(uI, EI, Date.now())
          })]
        }), (0, CI.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: II => {
            II.stopPropagation()
          },
          children: (0, CI.jsx)(WI, {
            item: uI,
            busy: iI,
            onAct: mI
          })
        })]
      })
    }

    function oI(II) {
      let {
        boost: JI
      } = II;
      const {
        t: iI
      } = (0, wI.D)();
      return (0, CI.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: iI("metaInventory:running", {
          multiplier: JI.multiplier,
          minutes: Math.max(1, Math.ceil(JI.endsInMs / 6e4))
        })
      })
    }

    function fI(II) {
      let {
        title: JI,
        stacks: iI,
        busy: pI,
        newIds: rI,
        onAct: mI,
        note: EI
      } = II;
      return 0 === iI.length ? null : (0, CI.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, CI.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [JI, EI]
        }), (0, CI.jsx)("div", {
          className: "MetaInventoryGrid",
          children: iI.map((II => (0, CI.jsx)(jI, {
            stack: II,
            busy: pI,
            newIds: rI,
            onAct: mI
          }, II.key)))
        })]
      })
    }

    function sI() {
      const {
        t: II
      } = (0, wI.D)(), JI = (0, kI.useNavigatePreserveSearch)(), iI = (0, rI.r)(), {
        userContext: HI,
        isUserContextUpdating: qI
      } = (0, LI.b)(), ZI = (0, nI.z)(HI), KI = (0, nI.l)(), [yI, cI] = (0, pI.useState)(!1);
      (0, pI.useEffect)((() => {
        EI.gameBridge.send("leaveGame", {
          reloadPath: null
        }), (0, VI.d)()
      }), [iI.key]);
      const NI = () => {
        const II = (0, kI.getPreviousLocation)();
        null === II || II.startsWith("/play") ? JI((0, mI.i)({
          name: HI.getPlayerName()
        })) : JI(-1)
      };
      (0, DI.b)(NI);
      const AI = (0, nI.u)();
      (0, pI.useEffect)((() => {
        AI && JI((0, mI.i)({
          name: HI.getPlayerName()
        }), {
          replace: !0
        })
      }), [AI, JI, HI]);
      const [WI, jI] = (0, pI.useState)(null);
      (0, pI.useEffect)((() => {
        jI(null)
      }), [HI]), (0, pI.useEffect)((() => {
        if (null === ZI || null !== WI) return;
        const II = ZI.items.filter((II => II.isNew));
        jI(II.length < ZI.items.length ? new Set(II.map((II => II.id))) : GI), (0, nI.h)(HI, !0)
      }), [ZI, WI, HI]);
      const sI = async II => {
        if ("giftVoucher" !== II.kind) {
          if (cI(!0), "xpBoost" === II.kind) {
            const JI = await (0, nI.s)(HI, II.id);
            MI.k.showMessage("used" === JI ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(II.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${JI}`
            })
          } else {
            const JI = await (0, nI.b)(HI, II.id);
            MI.k.showMessage("claimed" === JI ? {
              translationKey: `metaInventory:goldClaimed_${II.currency}`,
              params: {
                amount: String(II.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${JI}`
            })
          }
          cI(!1)
        } else ! function(II) {
          hI.NotificationProvider.showCustomPopup({
            body: JI => (0, CI.jsx)(FI, {
              item: II,
              close: JI
            })
          })
        }(II)
      }, tI = II => {
        sI(II)
      }, SI = null === ZI ? [] : (0, bI.b)(ZI.items), TI = function() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        return SI.filter((II => JI.includes(II.items[0].kind)))
      }, dI = null === ZI && (!KI || qI), aI = null !== WI && void 0 !== WI ? WI : GI;
      return (0, CI.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, CI.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, CI.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${gI})`
            }
          })
        }), (0, CI.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, CI.jsx)(PI.d, {
            onClick: NI,
            children: II("general:back")
          })
        }), (0, CI.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, CI.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, CI.jsx)(XI.c, {}), II("metaInventory:title")]
          }), dI && (0, CI.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, CI.jsx)(xI.d, {})
          }), null === ZI && !dI && (0, CI.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, CI.jsx)(uI.d, {
              name: "face-dizzy"
            }), (0, CI.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: II("metaInventory:loadFailed")
            }), (0, CI.jsx)(eI.g, {
              onClick: () => {
                (0, nI.q)(HI)
              },
              children: II("general:tryAgain")
            })]
          }), null !== ZI && 0 === SI.length && (0, CI.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, CI.jsx)(XI.c, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, CI.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: II("metaInventory:empty")
            }), (0, CI.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: II("metaInventory:emptyDetail")
            })]
          }), null !== ZI && (0, CI.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, CI.jsx)(fI, {
              title: II("metaInventory:boosts"),
              stacks: TI("xpBoost"),
              busy: yI,
              newIds: aI,
              onAct: tI,
              note: null !== ZI.runningBoost && (0, CI.jsx)(oI, {
                boost: ZI.runningBoost
              })
            }), (0, CI.jsx)(fI, {
              title: II("metaInventory:toGift"),
              stacks: TI("giftVoucher"),
              busy: yI,
              newIds: aI,
              onAct: tI
            }), (0, CI.jsx)(fI, {
              title: II("metaInventory:gold"),
              stacks: TI("gameGold"),
              busy: yI,
              newIds: aI,
              onAct: tI
            })]
          })]
        })]
      })
    }
  },
  9736: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      g: () => MI
    });
    var pI = iI(66),
      rI = iI(453),
      mI = iI(1429),
      EI = iI(1441),
      gI = iI(1857),
      wI = iI(5422);

    function MI() {
      const II = (0, mI.f)();
      if (function() {
          const [II, JI] = (0, pI.useState)((() => gI.NotificationProvider.hasPopup()));
          return (0, pI.useEffect)((() => {
            const II = () => {
              JI(gI.NotificationProvider.hasPopup())
            };
            return II(), gI.NotificationProvider.subscribePopupChanges(II)
          }), []), II
        }()) return "other";
      if (0 === II.length) return null;
      if ((0, EI.l)(II)) return "hub";
      const JI = (0, EI.r)(II);
      return JI === rI.r.SETTINGS ? "settings" : JI === rI.r.SEASON_PASS && (0, wI.C)() ? "blockPass" : "other"
    }

    function uI() {
      mI.b.close({
        gameState: "landingPage"
      })
    }
  },
  9743: (II, JI, iI) => {
    function pI(II) {
      switch (II.kind) {
        case "giftVoucher":
          return `voucher:${II.pack}`;
        case "xpBoost":
          return `boost:${II.multiplier}:${II.minutes}`;
        case "gameGold":
          return `gold:${II.currency}:${II.amount}`
      }
    }

    function rI(II) {
      const JI = new Map;
      for (const rI of II) {
        var iI;
        const II = pI(rI);
        JI.set(II, [...null !== (iI = JI.get(II)) && void 0 !== iI ? iI : [], rI])
      }
      return [...JI.entries()].map((II => {
        let [JI, iI] = II;
        return {
          key: JI,
          items: [...iI].sort(((II, JI) => {
            var iI, pI;
            return (null !== (iI = II.expiresAt) && void 0 !== iI ? iI : 1 / 0) - (null !== (pI = JI.expiresAt) && void 0 !== pI ? pI : 1 / 0) || II.createdAt - JI.createdAt
          }))
        }
      }))
    }
    iI.d(JI, {
      b: () => rI
    })
  },
  9720: () => {},
  9727: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);