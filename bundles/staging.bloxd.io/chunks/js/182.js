export const id = 182;
export const ids = [182];
export const modules = {
  9846: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      f: () => kO
    });
    var TO = MO(4925),
      SO = MO(3986),
      HO = MO(5086),
      IO = MO(1386);

    function uO(OO) {
      let {
        item: DO
      } = OO;
      if ("giftVoucher" === DO.kind) {
        const OO = (0, TO.d)(DO.pack);
        return null === OO ? null : (0, IO.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: OO,
          alt: "",
          draggable: !1
        })
      }
      const MO = function(OO) {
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
      }(DO);
      return null === MO ? null : (0, IO.jsx)(HO.c, {
        reward: MO
      })
    }

    function kO(OO, DO) {
      switch (OO.kind) {
        case "giftVoucher":
          return {
            title: (0, SO.g)(OO.pack), detail: DO("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: DO("metaInventory:xpBoostTitle", {
              multiplier: OO.multiplier
            }), detail: DO("metaInventory:xpBoostDetail", {
              minutes: OO.minutes
            })
          };
        case "gameGold":
          return {
            title: DO(`metaInventory:goldTitle_${OO.currency}`, {
              amount: OO.amount
            }), detail: DO(`metaInventory:goldArrives_${OO.currency}`)
          }
      }
    }
  },
  9813: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => NO
    });
    MO(9822);
    var TO = MO(63),
      SO = MO(702),
      HO = MO(9827),
      IO = MO(1489),
      uO = MO(2160),
      kO = MO(1844),
      aO = MO(1951),
      QO = MO(2005),
      LO = MO(1940),
      gO = MO(6557),
      zO = MO(9835),
      EO = MO(1410),
      PO = MO(6648),
      xO = MO(1552),
      XO = MO(2153),
      pO = MO(1804),
      wO = MO(3986),
      CO = MO(5299),
      ZO = MO(2236),
      KO = MO(9846),
      UO = MO(5254),
      sO = MO(1386);

    function AO(OO) {
      let {
        item: DO,
        close: MO
      } = OO;
      const {
        t: SO
      } = (0, IO.E)(), {
        userContext: HO
      } = (0, EO.d)(), {
        friends: aO
      } = (0, XO.l)(), QO = (0, TO.useMemo)((() => (0, XO.f)(aO).slice(0, 5)), [aO]), [gO, zO] = (0, TO.useState)(""), [PO, pO] = (0, TO.useState)(null), [AO, RO] = (0, TO.useState)(null), jO = (0, TO.useRef)(null), eO = async OO => {
        const TO = OO.trim();
        if ("" === TO || null !== PO) return;
        pO(TO), RO(null);
        const IO = await (0, UO.f)(HO, DO.id, TO);
        if (pO(null), "gifted" === IO) return uO.g.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: TO
          }
        }), void MO();
        RO(SO(`metaInventory:giftError_${IO}`))
      };
      return (0, sO.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, sO.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, sO.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, sO.jsx)(KO.b, {
              item: DO
            })
          }), (0, sO.jsxs)("div", {
            children: [(0, sO.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: SO("metaInventory:giftTitle", {
                name: (0, wO.g)(DO.pack)
              })
            }), (0, sO.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: SO("metaInventory:giftFree")
            })]
          })]
        }), QO.map((OO => OO.isError ? null : (0, sO.jsx)(CO.i, {
          playerSocialPreview: OO,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, sO.jsx)(LO.f, {
            disabled: null !== PO,
            loading: PO === OO.name,
            onClick: () => {
              eO(OO.name)
            },
            children: SO("metaInventory:gift")
          })
        }, OO.name))), (0, sO.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, sO.jsx)(ZO.b, {
            className: "MetaInventoryGiftPopupInput",
            domRef: jO,
            placeholderText: SO("metaInventory:giftSearch"),
            maxLength: xO.f,
            ariaLabel: SO("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: OO => {
              zO(OO)
            },
            onEnter: () => {
              eO(gO)
            }
          }), (0, sO.jsx)(LO.f, {
            disabled: null !== PO || "" === gO.trim(),
            loading: null !== PO && PO === gO.trim(),
            onClick: () => {
              eO(gO)
            },
            children: SO("metaInventory:gift")
          })]
        }), null !== AO && (0, sO.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, sO.jsx)(kO.b, {
            name: "triangle-exclamation"
          }), " ", AO]
        })]
      })
    }
    var RO = MO(5036);

    function jO(OO, DO, MO) {
      if (null === OO.expiresAt) return DO("metaInventory:noExpiry");
      if (OO.expiresAt <= MO) return DO("metaInventory:expired");
      const TO = (0, RO.c)(Math.ceil((OO.expiresAt - MO) / 6e4));
      return "blockPass" === OO.source ? DO("metaInventory:expiresWithSeason", {
        time: TO
      }) : DO("metaInventory:expiresIn", {
        time: TO
      })
    }
    var eO = MO(9855);

    function yO(OO) {
      let {
        item: DO,
        busy: MO,
        onAct: TO
      } = OO;
      const {
        t: SO
      } = (0, IO.E)(), HO = () => {
        TO(DO)
      };
      switch (DO.kind) {
        case "xpBoost":
          return (0, sO.jsx)(LO.m, {
            className: "MetaInventoryItemAction",
            disabled: MO,
            onClick: HO,
            children: SO("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, sO.jsx)(LO.f, {
            className: "MetaInventoryItemAction",
            disabled: MO,
            onClick: HO,
            children: SO("giftVoucher" === DO.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const iO = new Set;

    function YO(OO) {
      let {
        stack: DO,
        busy: MO,
        newIds: SO,
        onAct: HO
      } = OO;
      const {
        t: uO
      } = (0, IO.E)(), [kO, aO] = (0, TO.useState)(!1), [QO] = DO.items, gO = DO.items.some((OO => SO.has(OO.id))), {
        title: zO,
        detail: EO
      } = (0, KO.f)(QO, uO), PO = () => {
        aO((OO => !OO))
      };
      return (0, sO.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: PO,
        children: [gO && (0, sO.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: uO("metaInventory:new")
        }), (0, sO.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, sO.jsx)(KO.b, {
            item: QO
          }), DO.items.length > 1 && (0, sO.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", DO.items.length]
          })]
        }), (0, sO.jsxs)("div", {
          ...(0, LO.kb)(),
          "data-pad-focusable": !0,
          "aria-expanded": kO,
          className: "MetaInventoryItemText",
          onClick: OO => {
            OO.stopPropagation(), PO()
          },
          children: [(0, sO.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: zO
          }), (0, sO.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: EO
          }), kO && (0, sO.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: jO(QO, uO, Date.now())
          })]
        }), (0, sO.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: OO => {
            OO.stopPropagation()
          },
          children: (0, sO.jsx)(yO, {
            item: QO,
            busy: MO,
            onAct: HO
          })
        })]
      })
    }

    function WO(OO) {
      let {
        boost: DO
      } = OO;
      const {
        t: MO
      } = (0, IO.E)();
      return (0, sO.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: MO("metaInventory:running", {
          multiplier: DO.multiplier,
          minutes: Math.max(1, Math.ceil(DO.endsInMs / 6e4))
        })
      })
    }

    function fO(OO) {
      let {
        title: DO,
        stacks: MO,
        busy: TO,
        newIds: SO,
        onAct: HO,
        note: IO
      } = OO;
      return 0 === MO.length ? null : (0, sO.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, sO.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [DO, IO]
        }), (0, sO.jsx)("div", {
          className: "MetaInventoryGrid",
          children: MO.map((OO => (0, sO.jsx)(YO, {
            stack: OO,
            busy: TO,
            newIds: SO,
            onAct: HO
          }, OO.key)))
        })]
      })
    }

    function NO() {
      const {
        t: OO
      } = (0, IO.E)(), DO = (0, QO.useNavigatePreserveSearch)(), {
        userContext: MO,
        isUserContextUpdating: xO
      } = (0, EO.d)(), XO = (0, UO.A)(MO), wO = (0, UO.p)(), [CO, ZO] = (0, TO.useState)(!1), KO = (0, zO.d)(), RO = (0, UO.v)();
      (0, TO.useEffect)((() => {
        RO && DO((0, SO.l)({
          name: MO.getPlayerName()
        }), {
          replace: !0
        })
      }), [RO, DO, MO]);
      const [jO, yO] = (0, TO.useState)(null);
      (0, TO.useEffect)((() => {
        yO(null)
      }), [MO]), (0, TO.useEffect)((() => {
        if (null === XO || null !== jO) return;
        const OO = XO.items.filter((OO => OO.isNew));
        yO(OO.length < XO.items.length ? new Set(OO.map((OO => OO.id))) : iO), (0, UO.n)(MO, !0)
      }), [XO, jO, MO]);
      const YO = async OO => {
        if ("giftVoucher" !== OO.kind) {
          if (ZO(!0), "xpBoost" === OO.kind) {
            const DO = await (0, UO.u)(MO, OO.id);
            uO.g.showMessage("used" === DO ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(OO.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${DO}`
            })
          } else {
            const DO = await (0, UO.b)(MO, OO.id);
            uO.g.showMessage("claimed" === DO ? {
              translationKey: `metaInventory:goldClaimed_${OO.currency}`,
              params: {
                amount: String(OO.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${DO}`
            })
          }
          ZO(!1)
        } else ! function(OO) {
          pO.NotificationProvider.showCustomPopup({
            body: DO => (0, sO.jsx)(AO, {
              item: OO,
              close: DO
            })
          })
        }(OO)
      }, NO = OO => {
        YO(OO)
      }, lO = null === XO ? [] : (0, eO.e)(XO.items), dO = function() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        return lO.filter((OO => DO.includes(OO.items[0].kind)))
      }, qO = null === XO && (!wO || xO), hO = null !== jO && void 0 !== jO ? jO : iO;
      return (0, sO.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, sO.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, sO.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${HO})`
            }
          })
        }), (0, sO.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, sO.jsx)(gO.d, {
            onClick: KO,
            children: OO("general:back")
          })
        }), (0, sO.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, sO.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, sO.jsx)(PO.c, {}), OO("metaInventory:title")]
          }), qO && (0, sO.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, sO.jsx)(aO.c, {})
          }), null === XO && !qO && (0, sO.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, sO.jsx)(kO.b, {
              name: "face-dizzy"
            }), (0, sO.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: OO("metaInventory:loadFailed")
            }), (0, sO.jsx)(LO.f, {
              onClick: () => {
                (0, UO.s)(MO)
              },
              children: OO("general:tryAgain")
            })]
          }), null !== XO && 0 === lO.length && (0, sO.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, sO.jsx)(PO.c, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, sO.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: OO("metaInventory:empty")
            }), (0, sO.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: OO("metaInventory:emptyDetail")
            })]
          }), null !== XO && (0, sO.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, sO.jsx)(fO, {
              title: OO("metaInventory:boosts"),
              stacks: dO("xpBoost"),
              busy: CO,
              newIds: hO,
              onAct: NO,
              note: null !== XO.runningBoost && (0, sO.jsx)(WO, {
                boost: XO.runningBoost
              })
            }), (0, sO.jsx)(fO, {
              title: OO("metaInventory:toGift"),
              stacks: dO("giftVoucher"),
              busy: CO,
              newIds: hO,
              onAct: NO
            }), (0, sO.jsx)(fO, {
              title: OO("metaInventory:gold"),
              stacks: dO("gameGold"),
              busy: CO,
              newIds: hO,
              onAct: NO
            })]
          })]
        })]
      })
    }
  },
  9855: (OO, DO, MO) => {
    function TO(OO) {
      switch (OO.kind) {
        case "giftVoucher":
          return `voucher:${OO.pack}`;
        case "xpBoost":
          return `boost:${OO.multiplier}:${OO.minutes}`;
        case "gameGold":
          return `gold:${OO.currency}:${OO.amount}`
      }
    }

    function SO(OO) {
      const DO = new Map;
      for (const SO of OO) {
        var MO;
        const OO = TO(SO);
        DO.set(OO, [...null !== (MO = DO.get(OO)) && void 0 !== MO ? MO : [], SO])
      }
      return [...DO.entries()].map((OO => {
        let [DO, MO] = OO;
        return {
          key: DO,
          items: [...MO].sort(((OO, DO) => {
            var MO, TO;
            return (null !== (MO = OO.expiresAt) && void 0 !== MO ? MO : 1 / 0) - (null !== (TO = DO.expiresAt) && void 0 !== TO ? TO : 1 / 0) || OO.createdAt - DO.createdAt
          }))
        }
      }))
    }
    MO.d(DO, {
      e: () => SO
    })
  },
  9839: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO
    });
    var TO = MO(63),
      SO = MO(2014),
      HO = MO(2601),
      IO = MO(1357);

    function uO() {
      const OO = (0, SO.s)();
      (0, TO.useEffect)((() => {
        HO.gameBridge.send("leaveGame", {
          reloadPath: null
        }), IO.i.close({
          gameState: "landingPage"
        })
      }), [OO.key])
    }
  },
  9835: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO
    });
    var TO = MO(702),
      SO = MO(2005),
      HO = MO(7008),
      IO = MO(9839),
      uO = MO(1410);

    function kO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const DO = (0, SO.useNavigatePreserveSearch)(),
        {
          userContext: MO
        } = (0, uO.d)();
      (0, IO.e)();
      const kO = () => {
        const HO = (0, SO.getPreviousLocation)();
        null !== OO ? DO(HO === OO ? -1 : OO) : null === HO || HO.startsWith("/play") ? DO((0, TO.l)({
          name: MO.getPlayerName()
        })) : DO(-1)
      };
      return (0, HO.e)(kO), kO
    }
  },
  9822: () => {},
  9827: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);