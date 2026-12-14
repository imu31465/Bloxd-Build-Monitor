export const id = 161;
export const ids = [161];
export const modules = {
  9334: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      e: () => VY
    });
    var lY = bY(4801),
      HY = bY(3928),
      vY = bY(4960),
      qY = bY(1418);

    function BY(YY) {
      let {
        item: QY
      } = YY;
      if ("giftVoucher" === QY.kind) {
        const YY = (0, lY.b)(QY.pack);
        return null === YY ? null : (0, qY.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: YY,
          alt: "",
          draggable: !1
        })
      }
      const bY = function(YY) {
        switch (YY.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: YY.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: YY.currency, amount: YY.amount
            };
          default:
            return null
        }
      }(QY);
      return null === bY ? null : (0, qY.jsx)(vY.c, {
        reward: bY
      })
    }

    function VY(YY, QY) {
      switch (YY.kind) {
        case "giftVoucher":
          return {
            title: (0, HY.h)(YY.pack), detail: QY("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: QY("metaInventory:xpBoostTitle", {
              multiplier: YY.multiplier
            }), detail: QY("metaInventory:xpBoostDetail", {
              minutes: YY.minutes
            })
          };
        case "gameGold":
          return {
            title: QY(`metaInventory:goldTitle_${YY.currency}`, {
              amount: YY.amount
            }), detail: QY(`metaInventory:goldArrives_${YY.currency}`)
          }
      }
    }
  },
  9314: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => WY
    });
    bY(9320);
    var lY = bY(64),
      HY = bY(1976),
      vY = bY(765),
      qY = bY(2547),
      BY = bY(9325),
      VY = bY(1517),
      yY = bY(2116),
      pY = bY(1813),
      ZY = bY(1914),
      fY = bY(1968),
      CY = bY(1900),
      oY = bY(6722),
      FY = bY(1440),
      xY = bY(6342),
      KY = bY(1577),
      eY = bY(2107),
      DY = bY(1776),
      GY = bY(3928),
      AY = bY(5119),
      LY = bY(2213),
      mY = bY(9334),
      PY = bY(5083),
      rY = bY(1418);

    function jY(YY) {
      let {
        item: QY,
        close: bY
      } = YY;
      const {
        t: HY
      } = (0, VY.B)(), {
        userContext: vY
      } = (0, FY.c)(), {
        friends: qY
      } = (0, eY.k)(), BY = (0, lY.useMemo)((() => (0, eY.e)(qY).slice(0, 5)), [qY]), [ZY, fY] = (0, lY.useState)(""), [oY, xY] = (0, lY.useState)(null), [DY, jY] = (0, lY.useState)(null), cY = (0, lY.useRef)(null), hY = async YY => {
        const lY = YY.trim();
        if ("" === lY || null !== oY) return;
        xY(lY), jY(null);
        const qY = await (0, PY.e)(vY, QY.id, lY);
        if (xY(null), "gifted" === qY) return yY.j.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: lY
          }
        }), void bY();
        jY(HY(`metaInventory:giftError_${qY}`))
      };
      return (0, rY.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, rY.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, rY.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, rY.jsx)(mY.c, {
              item: QY
            })
          }), (0, rY.jsxs)("div", {
            children: [(0, rY.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: HY("metaInventory:giftTitle", {
                name: (0, GY.h)(QY.pack)
              })
            }), (0, rY.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: HY("metaInventory:giftFree")
            })]
          })]
        }), BY.map((YY => YY.isError ? null : (0, rY.jsx)(AY.e, {
          playerSocialPreview: YY,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, rY.jsx)(CY.e, {
            disabled: null !== oY,
            loading: oY === YY.name,
            onClick: () => {
              hY(YY.name)
            },
            children: HY("metaInventory:gift")
          })
        }, YY.name))), (0, rY.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, rY.jsx)(LY.b, {
            className: "MetaInventoryGiftPopupInput",
            domRef: cY,
            placeholderText: HY("metaInventory:giftSearch"),
            maxLength: KY.j,
            ariaLabel: HY("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: YY => {
              fY(YY)
            },
            onEnter: () => {
              hY(ZY)
            }
          }), (0, rY.jsx)(CY.e, {
            disabled: null !== oY || "" === ZY.trim(),
            loading: null !== oY && oY === ZY.trim(),
            onClick: () => {
              hY(ZY)
            },
            children: HY("metaInventory:gift")
          })]
        }), null !== DY && (0, rY.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, rY.jsx)(pY.e, {
            name: "triangle-exclamation"
          }), " ", DY]
        })]
      })
    }
    var cY = bY(4911);

    function hY(YY, QY, bY) {
      if (null === YY.expiresAt) return QY("metaInventory:noExpiry");
      if (YY.expiresAt <= bY) return QY("metaInventory:expired");
      const lY = (0, cY.d)(Math.ceil((YY.expiresAt - bY) / 6e4));
      return "blockPass" === YY.source ? QY("metaInventory:expiresWithSeason", {
        time: lY
      }) : QY("metaInventory:expiresIn", {
        time: lY
      })
    }
    var wY = bY(9339),
      dY = bY(9343);

    function gY(YY) {
      let {
        item: QY,
        busy: bY,
        onAct: lY
      } = YY;
      const {
        t: HY
      } = (0, VY.B)(), vY = () => {
        lY(QY)
      };
      switch (QY.kind) {
        case "xpBoost":
          return (0, rY.jsx)(CY.n, {
            className: "MetaInventoryItemAction",
            disabled: bY,
            onClick: vY,
            children: HY("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, rY.jsx)(CY.e, {
            className: "MetaInventoryItemAction",
            disabled: bY,
            onClick: vY,
            children: HY("giftVoucher" === QY.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const zY = new Set;

    function iY(YY) {
      let {
        stack: QY,
        busy: bY,
        newIds: HY,
        onAct: vY
      } = YY;
      const {
        t: qY
      } = (0, VY.B)(), [BY, yY] = (0, lY.useState)(!1), [pY] = QY.items, ZY = QY.items.some((YY => HY.has(YY.id))), {
        title: fY,
        detail: oY
      } = (0, mY.e)(pY, qY), FY = () => {
        yY((YY => !YY))
      };
      return (0, rY.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: FY,
        children: [ZY && (0, rY.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: qY("metaInventory:new")
        }), (0, rY.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, rY.jsx)(mY.c, {
            item: pY
          }), QY.items.length > 1 && (0, rY.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", QY.items.length]
          })]
        }), (0, rY.jsxs)("div", {
          ...(0, CY.fb)(),
          "data-pad-focusable": !0,
          "aria-expanded": BY,
          className: "MetaInventoryItemText",
          onClick: YY => {
            YY.stopPropagation(), FY()
          },
          children: [(0, rY.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: fY
          }), (0, rY.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: oY
          }), BY && (0, rY.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: hY(pY, qY, Date.now())
          })]
        }), (0, rY.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: YY => {
            YY.stopPropagation()
          },
          children: (0, rY.jsx)(gY, {
            item: pY,
            busy: bY,
            onAct: vY
          })
        })]
      })
    }

    function uY(YY) {
      let {
        boost: QY
      } = YY;
      const {
        t: bY
      } = (0, VY.B)();
      return (0, rY.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: bY("metaInventory:running", {
          multiplier: QY.multiplier,
          minutes: Math.max(1, Math.ceil(QY.endsInMs / 6e4))
        })
      })
    }

    function OY(YY) {
      let {
        title: QY,
        stacks: bY,
        busy: lY,
        newIds: HY,
        onAct: vY,
        note: qY
      } = YY;
      return 0 === bY.length ? null : (0, rY.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, rY.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [QY, qY]
        }), (0, rY.jsx)("div", {
          className: "MetaInventoryGrid",
          children: bY.map((YY => (0, rY.jsx)(iY, {
            stack: YY,
            busy: lY,
            newIds: HY,
            onAct: vY
          }, YY.key)))
        })]
      })
    }

    function WY() {
      const {
        t: YY
      } = (0, VY.B)(), QY = (0, fY.useNavigatePreserveSearch)(), bY = (0, HY.r)(), {
        userContext: KY,
        isUserContextUpdating: eY
      } = (0, FY.c)(), GY = (0, PY.A)(KY), AY = (0, PY.j)(), [LY, mY] = (0, lY.useState)(!1);
      (0, lY.useEffect)((() => {
        qY.gameBridge.send("leaveGame", {
          reloadPath: null
        }), (0, wY.d)()
      }), [bY.key]);
      const cY = () => {
        const YY = (0, fY.getPreviousLocation)();
        null === YY || YY.startsWith("/play") ? QY((0, vY.g)({
          name: KY.getPlayerName()
        })) : QY(-1)
      };
      (0, oY.b)(cY);
      const hY = (0, PY.w)();
      (0, lY.useEffect)((() => {
        hY && QY((0, vY.g)({
          name: KY.getPlayerName()
        }), {
          replace: !0
        })
      }), [hY, QY, KY]);
      const [gY, iY] = (0, lY.useState)(null);
      (0, lY.useEffect)((() => {
        iY(null)
      }), [KY]), (0, lY.useEffect)((() => {
        if (null === GY || null !== gY) return;
        const YY = GY.items.filter((YY => YY.isNew));
        iY(YY.length < GY.items.length ? new Set(YY.map((YY => YY.id))) : zY), (0, PY.i)(KY, !0)
      }), [GY, gY, KY]);
      const WY = async YY => {
        if ("giftVoucher" !== YY.kind) {
          if (mY(!0), "xpBoost" === YY.kind) {
            const QY = await (0, PY.t)(KY, YY.id);
            yY.j.showMessage("used" === QY ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(YY.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${QY}`
            })
          } else {
            const QY = await (0, PY.d)(KY, YY.id);
            yY.j.showMessage("claimed" === QY ? {
              translationKey: `metaInventory:goldClaimed_${YY.currency}`,
              params: {
                amount: String(YY.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${QY}`
            })
          }
          mY(!1)
        } else ! function(YY) {
          DY.NotificationProvider.showCustomPopup({
            body: QY => (0, rY.jsx)(jY, {
              item: YY,
              close: QY
            })
          })
        }(YY)
      }, tY = YY => {
        WY(YY)
      }, EY = null === GY ? [] : (0, dY.b)(GY.items), UY = function() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        return EY.filter((YY => QY.includes(YY.items[0].kind)))
      }, NY = null === GY && (!AY || eY), IY = null !== gY && void 0 !== gY ? gY : zY;
      return (0, rY.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, rY.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, rY.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${BY})`
            }
          })
        }), (0, rY.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, rY.jsx)(CY.c, {
            onClick: cY,
            children: YY("general:back")
          })
        }), (0, rY.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, rY.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, rY.jsx)(xY.d, {}), YY("metaInventory:title")]
          }), NY && (0, rY.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, rY.jsx)(ZY.d, {})
          }), null === GY && !NY && (0, rY.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, rY.jsx)(pY.e, {
              name: "face-dizzy"
            }), (0, rY.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: YY("metaInventory:loadFailed")
            }), (0, rY.jsx)(CY.e, {
              onClick: () => {
                (0, PY.q)(KY)
              },
              children: YY("general:tryAgain")
            })]
          }), null !== GY && 0 === EY.length && (0, rY.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, rY.jsx)(xY.d, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, rY.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: YY("metaInventory:empty")
            }), (0, rY.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: YY("metaInventory:emptyDetail")
            })]
          }), null !== GY && (0, rY.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, rY.jsx)(OY, {
              title: YY("metaInventory:boosts"),
              stacks: UY("xpBoost"),
              busy: LY,
              newIds: IY,
              onAct: tY,
              note: null !== GY.runningBoost && (0, rY.jsx)(uY, {
                boost: GY.runningBoost
              })
            }), (0, rY.jsx)(OY, {
              title: YY("metaInventory:toGift"),
              stacks: UY("giftVoucher"),
              busy: LY,
              newIds: IY,
              onAct: tY
            }), (0, rY.jsx)(OY, {
              title: YY("metaInventory:gold"),
              stacks: UY("gameGold"),
              busy: LY,
              newIds: IY,
              onAct: tY
            })]
          })]
        })]
      })
    }
  },
  9339: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      f: () => yY
    });
    var lY = bY(64),
      HY = bY(438),
      vY = bY(1393),
      qY = bY(1406),
      BY = bY(1776),
      VY = bY(5083);

    function yY() {
      const YY = (0, vY.h)();
      if (function() {
          const [YY, QY] = (0, lY.useState)((() => BY.NotificationProvider.hasPopup()));
          return (0, lY.useEffect)((() => {
            const YY = () => {
              QY(BY.NotificationProvider.hasPopup())
            };
            return YY(), BY.NotificationProvider.subscribePopupChanges(YY)
          }), []), YY
        }()) return "other";
      if (0 === YY.length) return null;
      if ((0, qY.l)(YY)) return "hub";
      const QY = (0, qY.w)(YY);
      return QY === HY.n.SETTINGS ? "settings" : QY === HY.n.SEASON_PASS && (0, VY.C)() ? "blockPass" : "other"
    }

    function pY() {
      vY.c.close({
        gameState: "landingPage"
      })
    }
  },
  9343: (YY, QY, bY) => {
    function lY(YY) {
      switch (YY.kind) {
        case "giftVoucher":
          return `voucher:${YY.pack}`;
        case "xpBoost":
          return `boost:${YY.multiplier}:${YY.minutes}`;
        case "gameGold":
          return `gold:${YY.currency}:${YY.amount}`
      }
    }

    function HY(YY) {
      const QY = new Map;
      for (const HY of YY) {
        var bY;
        const YY = lY(HY);
        QY.set(YY, [...null !== (bY = QY.get(YY)) && void 0 !== bY ? bY : [], HY])
      }
      return [...QY.entries()].map((YY => {
        let [QY, bY] = YY;
        return {
          key: QY,
          items: [...bY].sort(((YY, QY) => {
            var bY, lY;
            return (null !== (bY = YY.expiresAt) && void 0 !== bY ? bY : 1 / 0) - (null !== (lY = QY.expiresAt) && void 0 !== lY ? lY : 1 / 0) || YY.createdAt - QY.createdAt
          }))
        }
      }))
    }
    bY.d(QY, {
      b: () => HY
    })
  },
  9320: () => {},
  9325: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);