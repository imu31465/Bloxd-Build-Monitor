export const id = 161;
export const ids = [161];
export const modules = {
  9055: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      h: () => BO
    });
    var kO = EO(4684),
      LO = EO(3871),
      zO = EO(4849),
      nO = EO(1265);

    function dO(OO) {
      let {
        item: yO
      } = OO;
      if ("giftVoucher" === yO.kind) {
        const OO = (0, kO.c)(yO.pack);
        return null === OO ? null : (0, nO.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: OO,
          alt: "",
          draggable: !1
        })
      }
      const EO = function(OO) {
        switch (OO.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: OO.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: OO.currency, amount: OO.amount
            };
          default:
            return null
        }
      }(yO);
      return null === EO ? null : (0, nO.jsx)(zO.b, {
        reward: EO
      })
    }

    function BO(OO, yO) {
      switch (OO.kind) {
        case "giftVoucher":
          return {
            title: (0, LO.f)(OO.pack), detail: yO("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: yO("metaInventory:xpBoostTitle", {
              multiplier: OO.multiplier
            }), detail: yO("metaInventory:xpBoostDetail", {
              minutes: OO.minutes
            })
          };
        case "gameGold":
          return {
            title: yO(`metaInventory:goldTitle_${OO.currency}`, {
              amount: OO.amount
            }), detail: yO(`metaInventory:goldArrives_${OO.currency}`)
          }
      }
    }
  },
  9035: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => uO
    });
    EO(9043);
    var kO = EO(58),
      LO = EO(1836),
      zO = EO(704),
      nO = EO(2436),
      dO = EO(9052),
      BO = EO(1358),
      HO = EO(1986),
      QO = EO(1674),
      hO = EO(1772),
      VO = EO(1829),
      tO = EO(1768),
      gO = EO(6534),
      wO = EO(1284),
      bO = EO(6180),
      DO = EO(1418),
      UO = EO(1973),
      RO = EO(1631),
      KO = EO(3871),
      cO = EO(5008),
      FO = EO(2086),
      fO = EO(9055),
      GO = EO(4976),
      ZO = EO(1265);

    function vO(OO) {
      let {
        item: yO,
        close: EO
      } = OO;
      const {
        t: LO
      } = (0, BO.B)(), {
        userContext: zO
      } = (0, wO.d)(), {
        friends: nO
      } = (0, UO.l)(), dO = (0, kO.useMemo)((() => (0, UO.g)(nO).slice(0, 5)), [nO]), [hO, VO] = (0, kO.useState)(""), [gO, bO] = (0, kO.useState)(null), [RO, vO] = (0, kO.useState)(null), JO = (0, kO.useRef)(null), pO = async OO => {
        const kO = OO.trim();
        if ("" === kO || null !== gO) return;
        bO(kO), vO(null);
        const nO = await (0, GO.g)(zO, yO.id, kO);
        if (bO(null), "gifted" === nO) return HO.k.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: kO
          }
        }), void EO();
        vO(LO(`metaInventory:giftError_${nO}`))
      };
      return (0, ZO.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, ZO.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, ZO.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, ZO.jsx)(fO.e, {
              item: yO
            })
          }), (0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: LO("metaInventory:giftTitle", {
                name: (0, KO.f)(yO.pack)
              })
            }), (0, ZO.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: LO("metaInventory:giftFree")
            })]
          })]
        }), dO.map((OO => OO.isError ? null : (0, ZO.jsx)(cO.f, {
          playerSocialPreview: OO,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, ZO.jsx)(tO.d, {
            disabled: null !== gO,
            loading: gO === OO.name,
            onClick: () => {
              pO(OO.name)
            },
            children: LO("metaInventory:gift")
          })
        }, OO.name))), (0, ZO.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, ZO.jsx)(FO.d, {
            className: "MetaInventoryGiftPopupInput",
            domRef: JO,
            placeholderText: LO("metaInventory:giftSearch"),
            maxLength: DO.i,
            ariaLabel: LO("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: OO => {
              VO(OO)
            },
            onEnter: () => {
              pO(hO)
            }
          }), (0, ZO.jsx)(tO.d, {
            disabled: null !== gO || "" === hO.trim(),
            loading: null !== gO && gO === hO.trim(),
            onClick: () => {
              pO(hO)
            },
            children: LO("metaInventory:gift")
          })]
        }), null !== RO && (0, ZO.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, ZO.jsx)(QO.c, {
            name: "triangle-exclamation"
          }), " ", RO]
        })]
      })
    }
    var JO = EO(4802);

    function pO(OO, yO, EO) {
      if (null === OO.expiresAt) return yO("metaInventory:noExpiry");
      if (OO.expiresAt <= EO) return yO("metaInventory:expired");
      const kO = (0, JO.c)(Math.ceil((OO.expiresAt - EO) / 6e4));
      return "blockPass" === OO.source ? yO("metaInventory:expiresWithSeason", {
        time: kO
      }) : yO("metaInventory:expiresIn", {
        time: kO
      })
    }
    var mO = EO(9060),
      jO = EO(9069);

    function sO(OO) {
      let {
        item: yO,
        busy: EO,
        onAct: kO
      } = OO;
      const {
        t: LO
      } = (0, BO.B)(), zO = () => {
        kO(yO)
      };
      switch (yO.kind) {
        case "xpBoost":
          return (0, ZO.jsx)(tO.j, {
            className: "MetaInventoryItemAction",
            disabled: EO,
            onClick: zO,
            children: LO("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, ZO.jsx)(tO.d, {
            className: "MetaInventoryItemAction",
            disabled: EO,
            onClick: zO,
            children: LO("giftVoucher" === yO.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const oO = new Set;

    function iO(OO) {
      let {
        stack: yO,
        busy: EO,
        newIds: LO,
        onAct: zO
      } = OO;
      const {
        t: nO
      } = (0, BO.B)(), [dO, HO] = (0, kO.useState)(!1), [QO] = yO.items, hO = yO.items.some((OO => LO.has(OO.id))), {
        title: VO,
        detail: gO
      } = (0, fO.h)(QO, nO), wO = () => {
        HO((OO => !OO))
      };
      return (0, ZO.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: wO,
        children: [hO && (0, ZO.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: nO("metaInventory:new")
        }), (0, ZO.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, ZO.jsx)(fO.e, {
            item: QO
          }), yO.items.length > 1 && (0, ZO.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", yO.items.length]
          })]
        }), (0, ZO.jsxs)("div", {
          ...(0, tO.gb)(),
          "data-pad-focusable": !0,
          "aria-expanded": dO,
          className: "MetaInventoryItemText",
          onClick: OO => {
            OO.stopPropagation(), wO()
          },
          children: [(0, ZO.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: VO
          }), (0, ZO.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: gO
          }), dO && (0, ZO.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: pO(QO, nO, Date.now())
          })]
        }), (0, ZO.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: OO => {
            OO.stopPropagation()
          },
          children: (0, ZO.jsx)(sO, {
            item: QO,
            busy: EO,
            onAct: zO
          })
        })]
      })
    }

    function lO(OO) {
      let {
        boost: yO
      } = OO;
      const {
        t: EO
      } = (0, BO.B)();
      return (0, ZO.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: EO("metaInventory:running", {
          multiplier: yO.multiplier,
          minutes: Math.max(1, Math.ceil(yO.endsInMs / 6e4))
        })
      })
    }

    function TO(OO) {
      let {
        title: yO,
        stacks: EO,
        busy: kO,
        newIds: LO,
        onAct: zO,
        note: nO
      } = OO;
      return 0 === EO.length ? null : (0, ZO.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, ZO.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [yO, nO]
        }), (0, ZO.jsx)("div", {
          className: "MetaInventoryGrid",
          children: EO.map((OO => (0, ZO.jsx)(iO, {
            stack: OO,
            busy: kO,
            newIds: LO,
            onAct: zO
          }, OO.key)))
        })]
      })
    }

    function uO() {
      const {
        t: OO
      } = (0, BO.B)(), yO = (0, VO.useNavigatePreserveSearch)(), EO = (0, LO.s)(), {
        userContext: DO,
        isUserContextUpdating: UO
      } = (0, wO.d)(), KO = (0, GO.E)(DO), cO = (0, GO.p)(), [FO, fO] = (0, kO.useState)(!1);
      (0, kO.useEffect)((() => {
        nO.gameBridge.send("leaveGame", {
          reloadPath: null
        }), (0, mO.b)()
      }), [EO.key]);
      const JO = () => {
        const OO = (0, VO.getPreviousLocation)();
        null === OO || OO.startsWith("/play") ? yO((0, zO.i)({
          name: DO.getPlayerName()
        })) : yO(-1)
      };
      (0, gO.b)(JO);
      const pO = (0, GO.z)();
      (0, kO.useEffect)((() => {
        pO && yO((0, zO.i)({
          name: DO.getPlayerName()
        }), {
          replace: !0
        })
      }), [pO, yO, DO]);
      const [sO, iO] = (0, kO.useState)(null);
      (0, kO.useEffect)((() => {
        iO(null)
      }), [DO]), (0, kO.useEffect)((() => {
        if (null === KO || null !== sO) return;
        const OO = KO.items.filter((OO => OO.isNew));
        iO(OO.length < KO.items.length ? new Set(OO.map((OO => OO.id))) : oO), (0, GO.l)(DO, !0)
      }), [KO, sO, DO]);
      const uO = async OO => {
        if ("giftVoucher" !== OO.kind) {
          if (fO(!0), "xpBoost" === OO.kind) {
            const yO = await (0, GO.x)(DO, OO.id);
            HO.k.showMessage("used" === yO ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(OO.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${yO}`
            })
          } else {
            const yO = await (0, GO.c)(DO, OO.id);
            HO.k.showMessage("claimed" === yO ? {
              translationKey: `metaInventory:goldClaimed_${OO.currency}`,
              params: {
                amount: String(OO.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${yO}`
            })
          }
          fO(!1)
        } else ! function(OO) {
          RO.NotificationProvider.showCustomPopup({
            body: yO => (0, ZO.jsx)(vO, {
              item: OO,
              close: yO
            })
          })
        }(OO)
      }, qO = OO => {
        uO(OO)
      }, xO = null === KO ? [] : (0, jO.b)(KO.items), NO = function() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        return xO.filter((OO => yO.includes(OO.items[0].kind)))
      }, IO = null === KO && (!cO || UO), YO = null !== sO && void 0 !== sO ? sO : oO;
      return (0, ZO.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, ZO.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, ZO.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${dO})`
            }
          })
        }), (0, ZO.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, ZO.jsx)(tO.c, {
            onClick: JO,
            children: OO("general:back")
          })
        }), (0, ZO.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, ZO.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, ZO.jsx)(bO.d, {}), OO("metaInventory:title")]
          }), IO && (0, ZO.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, ZO.jsx)(hO.d, {})
          }), null === KO && !IO && (0, ZO.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, ZO.jsx)(QO.c, {
              name: "face-dizzy"
            }), (0, ZO.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: OO("metaInventory:loadFailed")
            }), (0, ZO.jsx)(tO.d, {
              onClick: () => {
                (0, GO.w)(DO)
              },
              children: OO("general:tryAgain")
            })]
          }), null !== KO && 0 === xO.length && (0, ZO.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, ZO.jsx)(bO.d, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, ZO.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: OO("metaInventory:empty")
            }), (0, ZO.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: OO("metaInventory:emptyDetail")
            })]
          }), null !== KO && (0, ZO.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, ZO.jsx)(TO, {
              title: OO("metaInventory:boosts"),
              stacks: NO("xpBoost"),
              busy: FO,
              newIds: YO,
              onAct: qO,
              note: null !== KO.runningBoost && (0, ZO.jsx)(lO, {
                boost: KO.runningBoost
              })
            }), (0, ZO.jsx)(TO, {
              title: OO("metaInventory:toGift"),
              stacks: NO("giftVoucher"),
              busy: FO,
              newIds: YO,
              onAct: qO
            }), (0, ZO.jsx)(TO, {
              title: OO("metaInventory:gold"),
              stacks: NO("gameGold"),
              busy: FO,
              newIds: YO,
              onAct: qO
            })]
          })]
        })]
      })
    }
  },
  9060: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      e: () => HO
    });
    var kO = EO(58),
      LO = EO(399),
      zO = EO(1235),
      nO = EO(1245),
      dO = EO(1631),
      BO = EO(4976);

    function HO() {
      const OO = (0, zO.h)();
      if (function() {
          const [OO, yO] = (0, kO.useState)((() => dO.NotificationProvider.hasPopup()));
          return (0, kO.useEffect)((() => {
            const OO = () => {
              yO(dO.NotificationProvider.hasPopup())
            };
            return OO(), dO.NotificationProvider.subscribePopupChanges(OO)
          }), []), OO
        }()) return "other";
      if (0 === OO.length) return null;
      if ((0, nO.m)(OO)) return "hub";
      const yO = (0, nO.u)(OO);
      return yO === LO.m.SETTINGS ? "settings" : yO === LO.m.SEASON_PASS && (0, BO.G)() ? "blockPass" : "other"
    }

    function QO() {
      zO.c.close({
        gameState: "landingPage"
      })
    }
  },
  9069: (OO, yO, EO) => {
    function kO(OO) {
      switch (OO.kind) {
        case "giftVoucher":
          return `voucher:${OO.pack}`;
        case "xpBoost":
          return `boost:${OO.multiplier}:${OO.minutes}`;
        case "gameGold":
          return `gold:${OO.currency}:${OO.amount}`
      }
    }

    function LO(OO) {
      const yO = new Map;
      for (const LO of OO) {
        var EO;
        const OO = kO(LO);
        yO.set(OO, [...null !== (EO = yO.get(OO)) && void 0 !== EO ? EO : [], LO])
      }
      return [...yO.entries()].map((OO => {
        let [yO, EO] = OO;
        return {
          key: yO,
          items: [...EO].sort(((OO, yO) => {
            var EO, kO;
            return (null !== (EO = OO.expiresAt) && void 0 !== EO ? EO : 1 / 0) - (null !== (kO = yO.expiresAt) && void 0 !== kO ? kO : 1 / 0) || OO.createdAt - yO.createdAt
          }))
        }
      }))
    }
    EO.d(yO, {
      b: () => LO
    })
  },
  9043: () => {},
  9052: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);