export const id = 160;
export const ids = [160];
export const modules = {
  8925: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      c: () => GT
    });
    var dT = NT(4709),
      yT = NT(3867),
      rT = NT(4861),
      xT = NT(1513);

    function YT(TT) {
      let {
        item: wT
      } = TT;
      if ("giftVoucher" === wT.kind) {
        const TT = (0, dT.d)(wT.pack);
        return null === TT ? null : (0, xT.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: TT,
          alt: "",
          draggable: !1
        })
      }
      const NT = function(TT) {
        switch (TT.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: TT.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: TT.currency, amount: TT.amount
            };
          default:
            return null
        }
      }(wT);
      return null === NT ? null : (0, xT.jsx)(rT.d, {
        reward: NT
      })
    }

    function GT(TT, wT) {
      switch (TT.kind) {
        case "giftVoucher":
          return {
            title: (0, yT.e)(TT.pack), detail: wT("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: wT("metaInventory:xpBoostTitle", {
              multiplier: TT.multiplier
            }), detail: wT("metaInventory:xpBoostDetail", {
              minutes: TT.minutes
            })
          };
        case "gameGold":
          return {
            title: wT(`metaInventory:goldTitle_${TT.currency}`, {
              amount: TT.amount
            }), detail: wT(`metaInventory:goldArrives_${TT.currency}`)
          }
      }
    }
  },
  8906: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => PT
    });
    NT(8915);
    var dT = NT(78),
      yT = NT(1901),
      rT = NT(753),
      xT = NT(2496),
      YT = NT(8918),
      GT = NT(1414),
      oT = NT(2051),
      VT = NT(1763),
      hT = NT(1842),
      mT = NT(1891),
      WT = NT(1828),
      BT = NT(6524),
      FT = NT(1337),
      RT = NT(6188),
      ST = NT(1492),
      AT = NT(2035),
      DT = NT(1720),
      MT = NT(3867),
      uT = NT(5032),
      fT = NT(2139),
      kT = NT(8925),
      XT = NT(4991),
      UT = NT(1513);

    function lT(TT) {
      let {
        item: wT,
        close: NT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), {
        userContext: rT
      } = (0, FT.b)(), {
        friends: xT
      } = (0, AT.i)(), YT = (0, dT.useMemo)((() => (0, AT.e)(xT).slice(0, 5)), [xT]), [hT, mT] = (0, dT.useState)(""), [BT, RT] = (0, dT.useState)(null), [DT, lT] = (0, dT.useState)(null), bT = (0, dT.useRef)(null), gT = async TT => {
        const dT = TT.trim();
        if ("" === dT || null !== BT) return;
        RT(dT), lT(null);
        const xT = await (0, XT.h)(rT, wT.id, dT);
        if (RT(null), "gifted" === xT) return oT.f.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: dT
          }
        }), void NT();
        lT(yT(`metaInventory:giftError_${xT}`))
      };
      return (0, UT.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, UT.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, UT.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, UT.jsx)(kT.b, {
              item: wT
            })
          }), (0, UT.jsxs)("div", {
            children: [(0, UT.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: yT("metaInventory:giftTitle", {
                name: (0, MT.e)(wT.pack)
              })
            }), (0, UT.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: yT("metaInventory:giftFree")
            })]
          })]
        }), YT.map((TT => TT.isError ? null : (0, UT.jsx)(uT.g, {
          playerSocialPreview: TT,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, UT.jsx)(WT.f, {
            disabled: null !== BT,
            loading: BT === TT.name,
            onClick: () => {
              gT(TT.name)
            },
            children: yT("metaInventory:gift")
          })
        }, TT.name))), (0, UT.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, UT.jsx)(fT.b, {
            className: "MetaInventoryGiftPopupInput",
            domRef: bT,
            placeholderText: yT("metaInventory:giftSearch"),
            maxLength: ST.i,
            ariaLabel: yT("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: TT => {
              mT(TT)
            },
            onEnter: () => {
              gT(hT)
            }
          }), (0, UT.jsx)(WT.f, {
            disabled: null !== BT || "" === hT.trim(),
            loading: null !== BT && BT === hT.trim(),
            onClick: () => {
              gT(hT)
            },
            children: yT("metaInventory:gift")
          })]
        }), null !== DT && (0, UT.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, UT.jsx)(VT.d, {
            name: "triangle-exclamation"
          }), " ", DT]
        })]
      })
    }
    var bT = NT(4820);

    function gT(TT, wT, NT) {
      if (null === TT.expiresAt) return wT("metaInventory:noExpiry");
      if (TT.expiresAt <= NT) return wT("metaInventory:expired");
      const dT = (0, bT.b)(Math.ceil((TT.expiresAt - NT) / 6e4));
      return "blockPass" === TT.source ? wT("metaInventory:expiresWithSeason", {
        time: dT
      }) : wT("metaInventory:expiresIn", {
        time: dT
      })
    }
    var eT = NT(8928),
      LT = NT(8936);

    function ET(TT) {
      let {
        item: wT,
        busy: NT,
        onAct: dT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), rT = () => {
        dT(wT)
      };
      switch (wT.kind) {
        case "xpBoost":
          return (0, UT.jsx)(WT.m, {
            className: "MetaInventoryItemAction",
            disabled: NT,
            onClick: rT,
            children: yT("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, UT.jsx)(WT.f, {
            className: "MetaInventoryItemAction",
            disabled: NT,
            onClick: rT,
            children: yT("giftVoucher" === wT.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const iT = new Set;

    function cT(TT) {
      let {
        stack: wT,
        busy: NT,
        newIds: yT,
        onAct: rT
      } = TT;
      const {
        t: xT
      } = (0, GT.G)(), [YT, oT] = (0, dT.useState)(!1), [VT] = wT.items, hT = wT.items.some((TT => yT.has(TT.id))), {
        title: mT,
        detail: BT
      } = (0, kT.c)(VT, xT), FT = () => {
        oT((TT => !TT))
      };
      return (0, UT.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: FT,
        children: [hT && (0, UT.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: xT("metaInventory:new")
        }), (0, UT.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, UT.jsx)(kT.b, {
            item: VT
          }), wT.items.length > 1 && (0, UT.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", wT.items.length]
          })]
        }), (0, UT.jsxs)("div", {
          ...(0, WT.ab)(),
          "data-pad-focusable": !0,
          "aria-expanded": YT,
          className: "MetaInventoryItemText",
          onClick: TT => {
            TT.stopPropagation(), FT()
          },
          children: [(0, UT.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: mT
          }), (0, UT.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: BT
          }), YT && (0, UT.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: gT(VT, xT, Date.now())
          })]
        }), (0, UT.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: TT => {
            TT.stopPropagation()
          },
          children: (0, UT.jsx)(ET, {
            item: VT,
            busy: NT,
            onAct: rT
          })
        })]
      })
    }

    function KT(TT) {
      let {
        boost: wT
      } = TT;
      const {
        t: NT
      } = (0, GT.G)();
      return (0, UT.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: NT("metaInventory:running", {
          multiplier: wT.multiplier,
          minutes: Math.max(1, Math.ceil(wT.endsInMs / 6e4))
        })
      })
    }

    function jT(TT) {
      let {
        title: wT,
        stacks: NT,
        busy: dT,
        newIds: yT,
        onAct: rT,
        note: xT
      } = TT;
      return 0 === NT.length ? null : (0, UT.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, UT.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [wT, xT]
        }), (0, UT.jsx)("div", {
          className: "MetaInventoryGrid",
          children: NT.map((TT => (0, UT.jsx)(cT, {
            stack: TT,
            busy: dT,
            newIds: yT,
            onAct: rT
          }, TT.key)))
        })]
      })
    }

    function PT() {
      const {
        t: TT
      } = (0, GT.G)(), wT = (0, mT.useNavigatePreserveSearch)(), NT = (0, yT.z)(), {
        userContext: ST,
        isUserContextUpdating: AT
      } = (0, FT.b)(), MT = (0, XT.x)(ST), uT = (0, XT.p)(), [fT, kT] = (0, dT.useState)(!1);
      (0, dT.useEffect)((() => {
        xT.gameBridge.send("leaveGame", {
          reloadPath: null
        }), (0, eT.d)()
      }), [NT.key]);
      const bT = () => {
        const TT = (0, mT.getPreviousLocation)();
        null === TT || TT.startsWith("/play") ? wT((0, rT.h)({
          name: ST.getPlayerName()
        })) : wT(-1)
      };
      (0, BT.e)(bT);
      const gT = (0, XT.u)();
      (0, dT.useEffect)((() => {
        gT && wT((0, rT.h)({
          name: ST.getPlayerName()
        }), {
          replace: !0
        })
      }), [gT, wT, ST]);
      const [ET, cT] = (0, dT.useState)(null);
      (0, dT.useEffect)((() => {
        cT(null)
      }), [ST]), (0, dT.useEffect)((() => {
        if (null === MT || null !== ET) return;
        const TT = MT.items.filter((TT => TT.isNew));
        cT(TT.length < MT.items.length ? new Set(TT.map((TT => TT.id))) : iT), (0, XT.o)(ST, !0)
      }), [MT, ET, ST]);
      const PT = async TT => {
        if ("giftVoucher" !== TT.kind) {
          if (kT(!0), "xpBoost" === TT.kind) {
            const wT = await (0, XT.t)(ST, TT.id);
            oT.f.showMessage("used" === wT ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(TT.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${wT}`
            })
          } else {
            const wT = await (0, XT.d)(ST, TT.id);
            oT.f.showMessage("claimed" === wT ? {
              translationKey: `metaInventory:goldClaimed_${TT.currency}`,
              params: {
                amount: String(TT.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${wT}`
            })
          }
          kT(!1)
        } else ! function(TT) {
          DT.NotificationProvider.showCustomPopup({
            body: wT => (0, UT.jsx)(lT, {
              item: TT,
              close: wT
            })
          })
        }(TT)
      }, qT = TT => {
        PT(TT)
      }, zT = null === MT ? [] : (0, LT.e)(MT.items), sT = function() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        return zT.filter((TT => wT.includes(TT.items[0].kind)))
      }, aT = null === MT && (!uT || AT), pT = null !== ET && void 0 !== ET ? ET : iT;
      return (0, UT.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, UT.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, UT.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${YT})`
            }
          })
        }), (0, UT.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, UT.jsx)(WT.e, {
            onClick: bT,
            children: TT("general:back")
          })
        }), (0, UT.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, UT.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, UT.jsx)(RT.c, {}), TT("metaInventory:title")]
          }), aT && (0, UT.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, UT.jsx)(hT.b, {})
          }), null === MT && !aT && (0, UT.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, UT.jsx)(VT.d, {
              name: "face-dizzy"
            }), (0, UT.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: TT("metaInventory:loadFailed")
            }), (0, UT.jsx)(WT.f, {
              onClick: () => {
                (0, XT.s)(ST)
              },
              children: TT("general:tryAgain")
            })]
          }), null !== MT && 0 === zT.length && (0, UT.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, UT.jsx)(RT.c, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, UT.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: TT("metaInventory:empty")
            }), (0, UT.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: TT("metaInventory:emptyDetail")
            })]
          }), null !== MT && (0, UT.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, UT.jsx)(jT, {
              title: TT("metaInventory:boosts"),
              stacks: sT("xpBoost"),
              busy: fT,
              newIds: pT,
              onAct: qT,
              note: null !== MT.runningBoost && (0, UT.jsx)(KT, {
                boost: MT.runningBoost
              })
            }), (0, UT.jsx)(jT, {
              title: TT("metaInventory:toGift"),
              stacks: sT("giftVoucher"),
              busy: fT,
              newIds: pT,
              onAct: qT
            }), (0, UT.jsx)(jT, {
              title: TT("metaInventory:gold"),
              stacks: sT("gameGold"),
              busy: fT,
              newIds: pT,
              onAct: qT
            })]
          })]
        })]
      })
    }
  },
  8928: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => oT,
      h: () => GT
    });
    var dT = NT(78),
      yT = NT(425),
      rT = NT(26),
      xT = NT(1720),
      YT = NT(4991);

    function GT() {
      const {
        openEverythingMenuName: TT
      } = (0, rT.i)(["openEverythingMenuName"]), wT = function() {
        const [TT, wT] = (0, dT.useState)((() => xT.NotificationProvider.hasPopup()));
        return (0, dT.useEffect)((() => {
          const TT = () => {
            wT(xT.NotificationProvider.hasPopup())
          };
          return TT(), xT.NotificationProvider.subscribePopupChanges(TT)
        }), []), TT
      }(), NT = TT === yT.i.SETTINGS, GT = TT === yT.i.SEASON_PASS && (0, YT.y)();
      return {
        settingsOpen: NT,
        blockPassOpen: GT,
        otherMenuOpen: null !== TT && !NT && !GT || wT
      }
    }

    function oT() {
      rT.b.set({
        gameState: "landingPage",
        openEverythingMenuName: null,
        openInGameMenuName: null
      })
    }
  },
  8936: (TT, wT, NT) => {
    function dT(TT) {
      switch (TT.kind) {
        case "giftVoucher":
          return `voucher:${TT.pack}`;
        case "xpBoost":
          return `boost:${TT.multiplier}:${TT.minutes}`;
        case "gameGold":
          return `gold:${TT.currency}:${TT.amount}`
      }
    }

    function yT(TT) {
      const wT = new Map;
      for (const yT of TT) {
        var NT;
        const TT = dT(yT);
        wT.set(TT, [...null !== (NT = wT.get(TT)) && void 0 !== NT ? NT : [], yT])
      }
      return [...wT.entries()].map((TT => {
        let [wT, NT] = TT;
        return {
          key: wT,
          items: [...NT].sort(((TT, wT) => {
            var NT, dT;
            return (null !== (NT = TT.expiresAt) && void 0 !== NT ? NT : 1 / 0) - (null !== (dT = wT.expiresAt) && void 0 !== dT ? dT : 1 / 0) || TT.createdAt - wT.createdAt
          }))
        }
      }))
    }
    NT.d(wT, {
      e: () => yT
    })
  },
  8915: () => {},
  8918: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);