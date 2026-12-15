export const id = 171;
export const ids = [171];
export const modules = {
  9375: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      e: () => uD
    });
    var kD = FD(4801),
      sD = FD(3940),
      UD = FD(4975),
      xD = FD(1349);

    function dD(DD) {
      let {
        item: JD
      } = DD;
      if ("giftVoucher" === JD.kind) {
        const DD = (0, kD.e)(JD.pack);
        return null === DD ? null : (0, xD.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: DD,
          alt: "",
          draggable: !1
        })
      }
      const FD = function(DD) {
        switch (DD.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: DD.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: DD.currency, amount: DD.amount
            };
          default:
            return null
        }
      }(JD);
      return null === FD ? null : (0, xD.jsx)(UD.d, {
        reward: FD
      })
    }

    function uD(DD, JD) {
      switch (DD.kind) {
        case "giftVoucher":
          return {
            title: (0, sD.j)(DD.pack), detail: JD("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: JD("metaInventory:xpBoostTitle", {
              multiplier: DD.multiplier
            }), detail: JD("metaInventory:xpBoostDetail", {
              minutes: DD.minutes
            })
          };
        case "gameGold":
          return {
            title: JD(`metaInventory:goldTitle_${DD.currency}`, {
              amount: DD.amount
            }), detail: JD(`metaInventory:goldArrives_${DD.currency}`)
          }
      }
    }
  },
  9361: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => ND
    });
    FD(9366);
    var kD = FD(66),
      sD = FD(1952),
      UD = FD(748),
      xD = FD(2711),
      dD = FD(9368),
      uD = FD(1447),
      pD = FD(2114),
      zD = FD(1788),
      jD = FD(1875),
      tD = FD(1942),
      eD = FD(1862),
      yD = FD(6352),
      hD = FD(6770),
      rD = FD(1385),
      GD = FD(6440),
      BD = FD(1517),
      LD = FD(2100),
      SD = FD(1748),
      fD = FD(3940),
      nD = FD(5189),
      qD = FD(2204),
      ID = FD(9375),
      cD = FD(5141),
      CD = FD(1349);

    function ZD(DD) {
      let {
        item: JD,
        close: FD
      } = DD;
      const {
        t: sD
      } = (0, uD.I)(), {
        userContext: UD
      } = (0, rD.b)(), {
        friends: xD
      } = (0, LD.j)(), dD = (0, kD.useMemo)((() => (0, LD.f)(xD).slice(0, 5)), [xD]), [jD, tD] = (0, kD.useState)(""), [yD, hD] = (0, kD.useState)(null), [GD, SD] = (0, kD.useState)(null), ZD = (0, kD.useRef)(null), VD = async DD => {
        const kD = DD.trim();
        if ("" === kD || null !== yD) return;
        hD(kD), SD(null);
        const xD = await (0, cD.f)(UD, JD.id, kD);
        if (hD(null), "gifted" === xD) return pD.h.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: kD
          }
        }), void FD();
        SD(sD(`metaInventory:giftError_${xD}`))
      };
      return (0, CD.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, CD.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, CD.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, CD.jsx)(ID.d, {
              item: JD
            })
          }), (0, CD.jsxs)("div", {
            children: [(0, CD.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: sD("metaInventory:giftTitle", {
                name: (0, fD.j)(JD.pack)
              })
            }), (0, CD.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: sD("metaInventory:giftFree")
            })]
          })]
        }), dD.map((DD => DD.isError ? null : (0, CD.jsx)(nD.f, {
          playerSocialPreview: DD,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, CD.jsx)(eD.h, {
            disabled: null !== yD,
            loading: yD === DD.name,
            onClick: () => {
              VD(DD.name)
            },
            children: sD("metaInventory:gift")
          })
        }, DD.name))), (0, CD.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, CD.jsx)(qD.b, {
            className: "MetaInventoryGiftPopupInput",
            domRef: ZD,
            placeholderText: sD("metaInventory:giftSearch"),
            maxLength: BD.l,
            ariaLabel: sD("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: DD => {
              tD(DD)
            },
            onEnter: () => {
              VD(jD)
            }
          }), (0, CD.jsx)(eD.h, {
            disabled: null !== yD || "" === jD.trim(),
            loading: null !== yD && yD === jD.trim(),
            onClick: () => {
              VD(jD)
            },
            children: sD("metaInventory:gift")
          })]
        }), null !== GD && (0, CD.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, CD.jsx)(zD.e, {
            name: "triangle-exclamation"
          }), " ", GD]
        })]
      })
    }
    var VD = FD(4923);

    function bD(DD, JD, FD) {
      if (null === DD.expiresAt) return JD("metaInventory:noExpiry");
      if (DD.expiresAt <= FD) return JD("metaInventory:expired");
      const kD = (0, VD.c)(Math.ceil((DD.expiresAt - FD) / 6e4));
      return "blockPass" === DD.source ? JD("metaInventory:expiresWithSeason", {
        time: kD
      }) : JD("metaInventory:expiresIn", {
        time: kD
      })
    }
    var TD = FD(9381),
      iD = FD(9387);

    function mD(DD) {
      let {
        item: JD,
        busy: FD,
        onAct: kD
      } = DD;
      const {
        t: sD
      } = (0, uD.I)(), UD = () => {
        kD(JD)
      };
      switch (JD.kind) {
        case "xpBoost":
          return (0, CD.jsx)(eD.q, {
            className: "MetaInventoryItemAction",
            disabled: FD,
            onClick: UD,
            children: sD("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, CD.jsx)(eD.h, {
            className: "MetaInventoryItemAction",
            disabled: FD,
            onClick: UD,
            children: sD("giftVoucher" === JD.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const KD = new Set;

    function ED(DD) {
      let {
        stack: JD,
        busy: FD,
        newIds: sD,
        onAct: UD
      } = DD;
      const {
        t: xD
      } = (0, uD.I)(), [dD, pD] = (0, kD.useState)(!1), [zD] = JD.items, jD = JD.items.some((DD => sD.has(DD.id))), {
        title: tD,
        detail: yD
      } = (0, ID.e)(zD, xD), hD = () => {
        pD((DD => !DD))
      };
      return (0, CD.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: hD,
        children: [jD && (0, CD.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: xD("metaInventory:new")
        }), (0, CD.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, CD.jsx)(ID.d, {
            item: zD
          }), JD.items.length > 1 && (0, CD.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", JD.items.length]
          })]
        }), (0, CD.jsxs)("div", {
          ...(0, eD.gb)(),
          "data-pad-focusable": !0,
          "aria-expanded": dD,
          className: "MetaInventoryItemText",
          onClick: DD => {
            DD.stopPropagation(), hD()
          },
          children: [(0, CD.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: tD
          }), (0, CD.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: yD
          }), dD && (0, CD.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: bD(zD, xD, Date.now())
          })]
        }), (0, CD.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: DD => {
            DD.stopPropagation()
          },
          children: (0, CD.jsx)(mD, {
            item: zD,
            busy: FD,
            onAct: UD
          })
        })]
      })
    }

    function YD(DD) {
      let {
        boost: JD
      } = DD;
      const {
        t: FD
      } = (0, uD.I)();
      return (0, CD.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: FD("metaInventory:running", {
          multiplier: JD.multiplier,
          minutes: Math.max(1, Math.ceil(JD.endsInMs / 6e4))
        })
      })
    }

    function MD(DD) {
      let {
        title: JD,
        stacks: FD,
        busy: kD,
        newIds: sD,
        onAct: UD,
        note: xD
      } = DD;
      return 0 === FD.length ? null : (0, CD.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, CD.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [JD, xD]
        }), (0, CD.jsx)("div", {
          className: "MetaInventoryGrid",
          children: FD.map((DD => (0, CD.jsx)(ED, {
            stack: DD,
            busy: kD,
            newIds: sD,
            onAct: UD
          }, DD.key)))
        })]
      })
    }

    function ND() {
      const {
        t: DD
      } = (0, uD.I)(), JD = (0, tD.useNavigatePreserveSearch)(), FD = (0, sD.p)(), {
        userContext: BD,
        isUserContextUpdating: LD
      } = (0, rD.b)(), fD = (0, cD.z)(BD), nD = (0, cD.p)(), [qD, ID] = (0, kD.useState)(!1);
      (0, kD.useEffect)((() => {
        xD.gameBridge.send("leaveGame", {
          reloadPath: null
        }), (0, TD.e)()
      }), [FD.key]);
      const VD = () => {
        const DD = (0, tD.getPreviousLocation)();
        null === DD || DD.startsWith("/play") ? JD((0, UD.k)({
          name: BD.getPlayerName()
        })) : JD(-1)
      };
      (0, hD.c)(VD);
      const bD = (0, cD.w)();
      (0, kD.useEffect)((() => {
        bD && JD((0, UD.k)({
          name: BD.getPlayerName()
        }), {
          replace: !0
        })
      }), [bD, JD, BD]);
      const [mD, ED] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        ED(null)
      }), [BD]), (0, kD.useEffect)((() => {
        if (null === fD || null !== mD) return;
        const DD = fD.items.filter((DD => DD.isNew));
        ED(DD.length < fD.items.length ? new Set(DD.map((DD => DD.id))) : KD), (0, cD.m)(BD, !0)
      }), [fD, mD, BD]);
      const ND = async DD => {
        if ("giftVoucher" !== DD.kind) {
          if (ID(!0), "xpBoost" === DD.kind) {
            const JD = await (0, cD.t)(BD, DD.id);
            pD.h.showMessage("used" === JD ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(DD.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${JD}`
            })
          } else {
            const JD = await (0, cD.b)(BD, DD.id);
            pD.h.showMessage("claimed" === JD ? {
              translationKey: `metaInventory:goldClaimed_${DD.currency}`,
              params: {
                amount: String(DD.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${JD}`
            })
          }
          ID(!1)
        } else ! function(DD) {
          SD.NotificationProvider.showCustomPopup({
            body: JD => (0, CD.jsx)(ZD, {
              item: DD,
              close: JD
            })
          })
        }(DD)
      }, aD = DD => {
        ND(DD)
      }, RD = null === fD ? [] : (0, iD.c)(fD.items), HD = function() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        return RD.filter((DD => JD.includes(DD.items[0].kind)))
      }, oD = null === fD && (!nD || LD), gD = null !== mD && void 0 !== mD ? mD : KD;
      return (0, CD.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, CD.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, CD.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${dD})`
            }
          })
        }), (0, CD.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, CD.jsx)(yD.d, {
            onClick: VD,
            children: DD("general:back")
          })
        }), (0, CD.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, CD.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, CD.jsx)(GD.b, {}), DD("metaInventory:title")]
          }), oD && (0, CD.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, CD.jsx)(jD.c, {})
          }), null === fD && !oD && (0, CD.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, CD.jsx)(zD.e, {
              name: "face-dizzy"
            }), (0, CD.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: DD("metaInventory:loadFailed")
            }), (0, CD.jsx)(eD.h, {
              onClick: () => {
                (0, cD.s)(BD)
              },
              children: DD("general:tryAgain")
            })]
          }), null !== fD && 0 === RD.length && (0, CD.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, CD.jsx)(GD.b, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, CD.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: DD("metaInventory:empty")
            }), (0, CD.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: DD("metaInventory:emptyDetail")
            })]
          }), null !== fD && (0, CD.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, CD.jsx)(MD, {
              title: DD("metaInventory:boosts"),
              stacks: HD("xpBoost"),
              busy: qD,
              newIds: gD,
              onAct: aD,
              note: null !== fD.runningBoost && (0, CD.jsx)(YD, {
                boost: fD.runningBoost
              })
            }), (0, CD.jsx)(MD, {
              title: DD("metaInventory:toGift"),
              stacks: HD("giftVoucher"),
              busy: qD,
              newIds: gD,
              onAct: aD
            }), (0, CD.jsx)(MD, {
              title: DD("metaInventory:gold"),
              stacks: HD("gameGold"),
              busy: qD,
              newIds: gD,
              onAct: aD
            })]
          })]
        })]
      })
    }
  },
  9381: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD,
      f: () => pD
    });
    var kD = FD(66),
      sD = FD(414),
      UD = FD(1324),
      xD = FD(1334),
      dD = FD(1748),
      uD = FD(5141);

    function pD() {
      const DD = (0, UD.h)();
      if (function() {
          const [DD, JD] = (0, kD.useState)((() => dD.NotificationProvider.hasPopup()));
          return (0, kD.useEffect)((() => {
            const DD = () => {
              JD(dD.NotificationProvider.hasPopup())
            };
            return DD(), dD.NotificationProvider.subscribePopupChanges(DD)
          }), []), DD
        }()) return "other";
      if (0 === DD.length) return null;
      if ((0, xD.n)(DD)) return "hub";
      const JD = (0, xD.y)(DD);
      return JD === sD.n.SETTINGS ? "settings" : JD === sD.n.SEASON_PASS && (0, uD.A)() ? "blockPass" : "other"
    }

    function zD() {
      UD.d.close({
        gameState: "landingPage"
      })
    }
  },
  9387: (DD, JD, FD) => {
    function kD(DD) {
      switch (DD.kind) {
        case "giftVoucher":
          return `voucher:${DD.pack}`;
        case "xpBoost":
          return `boost:${DD.multiplier}:${DD.minutes}`;
        case "gameGold":
          return `gold:${DD.currency}:${DD.amount}`
      }
    }

    function sD(DD) {
      const JD = new Map;
      for (const sD of DD) {
        var FD;
        const DD = kD(sD);
        JD.set(DD, [...null !== (FD = JD.get(DD)) && void 0 !== FD ? FD : [], sD])
      }
      return [...JD.entries()].map((DD => {
        let [JD, FD] = DD;
        return {
          key: JD,
          items: [...FD].sort(((DD, JD) => {
            var FD, kD;
            return (null !== (FD = DD.expiresAt) && void 0 !== FD ? FD : 1 / 0) - (null !== (kD = JD.expiresAt) && void 0 !== kD ? kD : 1 / 0) || DD.createdAt - JD.createdAt
          }))
        }
      }))
    }
    FD.d(JD, {
      c: () => sD
    })
  },
  9366: () => {},
  9368: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);