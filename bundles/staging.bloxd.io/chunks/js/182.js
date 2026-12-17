export const id = 182;
export const ids = [182];
export const modules = {
  10213: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      f: () => TU
    });
    var nU = eU(5088),
      FU = eU(4090),
      OU = eU(5275),
      pU = eU(1435);

    function KU(UU) {
      let {
        item: jU
      } = UU;
      if ("giftVoucher" === jU.kind) {
        const UU = (0, nU.d)(jU.pack);
        return null === UU ? null : (0, pU.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: UU,
          alt: "",
          draggable: !1
        })
      }
      const eU = function(UU) {
        switch (UU.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: UU.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: UU.currency, amount: UU.amount
            };
          default:
            return null
        }
      }(jU);
      return null === eU ? null : (0, pU.jsx)(OU.d, {
        reward: eU
      })
    }

    function TU(UU, jU) {
      switch (UU.kind) {
        case "giftVoucher":
          return {
            title: (0, FU.i)(UU.pack), detail: jU("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: jU("metaInventory:xpBoostTitle", {
              multiplier: UU.multiplier
            }), detail: jU("metaInventory:xpBoostDetail", {
              minutes: UU.minutes
            })
          };
        case "gameGold":
          return {
            title: jU(`metaInventory:goldTitle_${UU.currency}`, {
              amount: UU.amount
            }), detail: jU(`metaInventory:goldArrives_${UU.currency}`)
          }
      }
    }
  },
  10185: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => IU
    });
    eU(10188);
    var nU = eU(70),
      FU = eU(803),
      OU = eU(10197),
      pU = eU(1527),
      KU = eU(2246),
      TU = eU(1899),
      wU = eU(1985),
      qU = eU(2037),
      uU = eU(1979),
      AU = eU(6735),
      lU = eU(10200),
      JU = eU(1468),
      WU = eU(6826),
      aU = eU(1609),
      zU = eU(2240),
      fU = eU(1853),
      tU = eU(4090),
      HU = eU(5468),
      DU = eU(2351),
      RU = eU(10213),
      LU = eU(5417),
      SU = eU(1435);

    function cU(UU) {
      let {
        item: jU,
        close: eU
      } = UU;
      const {
        t: FU
      } = (0, pU.P)(), {
        userContext: OU
      } = (0, JU.b)(), {
        friends: wU
      } = (0, zU.i)(), qU = (0, nU.useMemo)((() => (0, zU.e)(wU).slice(0, 5)), [wU]), [AU, lU] = (0, nU.useState)(""), [WU, fU] = (0, nU.useState)(null), [cU, NU] = (0, nU.useState)(null), XU = (0, nU.useRef)(null), oU = async UU => {
        const nU = UU.trim();
        if ("" === nU || null !== WU) return;
        fU(nU), NU(null);
        const pU = await (0, LU.h)(OU, jU.id, nU);
        if (fU(null), "gifted" === pU) return KU.h.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: nU
          }
        }), void eU();
        NU(FU(`metaInventory:giftError_${pU}`))
      };
      return (0, SU.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, SU.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, SU.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, SU.jsx)(RU.d, {
              item: jU
            })
          }), (0, SU.jsxs)("div", {
            children: [(0, SU.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: FU("metaInventory:giftTitle", {
                name: (0, tU.i)(jU.pack)
              })
            }), (0, SU.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: FU("metaInventory:giftFree")
            })]
          })]
        }), qU.map((UU => UU.isError ? null : (0, SU.jsx)(HU.f, {
          playerSocialPreview: UU,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, SU.jsx)(uU.f, {
            disabled: null !== WU,
            loading: WU === UU.name,
            onClick: () => {
              oU(UU.name)
            },
            children: FU("metaInventory:gift")
          })
        }, UU.name))), (0, SU.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, SU.jsx)(DU.c, {
            className: "MetaInventoryGiftPopupInput",
            domRef: XU,
            placeholderText: FU("metaInventory:giftSearch"),
            maxLength: aU.i,
            ariaLabel: FU("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: UU => {
              lU(UU)
            },
            onEnter: () => {
              oU(AU)
            }
          }), (0, SU.jsx)(uU.f, {
            disabled: null !== WU || "" === AU.trim(),
            loading: null !== WU && WU === AU.trim(),
            onClick: () => {
              oU(AU)
            },
            children: FU("metaInventory:gift")
          })]
        }), null !== cU && (0, SU.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, SU.jsx)(TU.c, {
            name: "triangle-exclamation"
          }), " ", cU]
        })]
      })
    }
    var NU = eU(5232);

    function XU(UU, jU, eU) {
      if (null === UU.expiresAt) return jU("metaInventory:noExpiry");
      if (UU.expiresAt <= eU) return jU("metaInventory:expired");
      const nU = (0, NU.c)(Math.ceil((UU.expiresAt - eU) / 6e4));
      return "blockPass" === UU.source ? jU("metaInventory:expiresWithSeason", {
        time: nU
      }) : jU("metaInventory:expiresIn", {
        time: nU
      })
    }
    var oU = eU(10219);

    function EU(UU) {
      let {
        item: jU,
        busy: eU,
        onAct: nU
      } = UU;
      const {
        t: FU
      } = (0, pU.P)(), OU = () => {
        nU(jU)
      };
      switch (jU.kind) {
        case "xpBoost":
          return (0, SU.jsx)(uU.o, {
            className: "MetaInventoryItemAction",
            disabled: eU,
            onClick: OU,
            children: FU("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, SU.jsx)(uU.f, {
            className: "MetaInventoryItemAction",
            disabled: eU,
            onClick: OU,
            children: FU("giftVoucher" === jU.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const BU = new Set;

    function ZU(UU) {
      let {
        stack: jU,
        busy: eU,
        newIds: FU,
        onAct: OU
      } = UU;
      const {
        t: KU
      } = (0, pU.P)(), [TU, wU] = (0, nU.useState)(!1), [qU] = jU.items, AU = jU.items.some((UU => FU.has(UU.id))), {
        title: lU,
        detail: JU
      } = (0, RU.f)(qU, KU), WU = () => {
        wU((UU => !UU))
      };
      return (0, SU.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: WU,
        children: [AU && (0, SU.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: KU("metaInventory:new")
        }), (0, SU.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, SU.jsx)(RU.d, {
            item: qU
          }), jU.items.length > 1 && (0, SU.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", jU.items.length]
          })]
        }), (0, SU.jsxs)("div", {
          ...(0, uU.jb)(),
          "data-pad-focusable": !0,
          "aria-expanded": TU,
          className: "MetaInventoryItemText",
          onClick: UU => {
            UU.stopPropagation(), WU()
          },
          children: [(0, SU.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: lU
          }), (0, SU.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: JU
          }), TU && (0, SU.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: XU(qU, KU, Date.now())
          })]
        }), (0, SU.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: UU => {
            UU.stopPropagation()
          },
          children: (0, SU.jsx)(EU, {
            item: qU,
            busy: eU,
            onAct: OU
          })
        })]
      })
    }

    function rU(UU) {
      let {
        boost: jU
      } = UU;
      const {
        t: eU
      } = (0, pU.P)();
      return (0, SU.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: eU("metaInventory:running", {
          multiplier: jU.multiplier,
          minutes: Math.max(1, Math.ceil(jU.endsInMs / 6e4))
        })
      })
    }

    function YU(UU) {
      let {
        title: jU,
        stacks: eU,
        busy: nU,
        newIds: FU,
        onAct: OU,
        note: pU
      } = UU;
      return 0 === eU.length ? null : (0, SU.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, SU.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [jU, pU]
        }), (0, SU.jsx)("div", {
          className: "MetaInventoryGrid",
          children: eU.map((UU => (0, SU.jsx)(ZU, {
            stack: UU,
            busy: nU,
            newIds: FU,
            onAct: OU
          }, UU.key)))
        })]
      })
    }

    function IU() {
      const {
        t: UU
      } = (0, pU.P)(), jU = (0, qU.useNavigatePreserveSearch)(), {
        userContext: eU,
        isUserContextUpdating: aU
      } = (0, JU.b)(), zU = (0, LU.B)(eU), tU = (0, LU.n)(), [HU, DU] = (0, nU.useState)(!1), RU = (0, lU.d)(), NU = (0, LU.y)();
      (0, nU.useEffect)((() => {
        NU && jU((0, FU.d)({
          name: eU.getPlayerName()
        }), {
          replace: !0
        })
      }), [NU, jU, eU]);
      const [XU, EU] = (0, nU.useState)(null);
      (0, nU.useEffect)((() => {
        EU(null)
      }), [eU]), (0, nU.useEffect)((() => {
        if (null === zU || null !== XU) return;
        const UU = zU.items.filter((UU => UU.isNew));
        EU(UU.length < zU.items.length ? new Set(UU.map((UU => UU.id))) : BU), (0, LU.l)(eU, !0)
      }), [zU, XU, eU]);
      const ZU = async UU => {
        if ("giftVoucher" !== UU.kind) {
          if (DU(!0), "xpBoost" === UU.kind) {
            const jU = await (0, LU.u)(eU, UU.id);
            KU.h.showMessage("used" === jU ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(UU.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${jU}`
            })
          } else {
            const jU = await (0, LU.d)(eU, UU.id);
            KU.h.showMessage("claimed" === jU ? {
              translationKey: `metaInventory:goldClaimed_${UU.currency}`,
              params: {
                amount: String(UU.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${jU}`
            })
          }
          DU(!1)
        } else ! function(UU) {
          fU.NotificationProvider.showCustomPopup({
            body: jU => (0, SU.jsx)(cU, {
              item: UU,
              close: jU
            })
          })
        }(UU)
      }, IU = UU => {
        ZU(UU)
      }, GU = null === zU ? [] : (0, oU.c)(zU.items), hU = function() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        return GU.filter((UU => jU.includes(UU.items[0].kind)))
      }, VU = null === zU && (!tU || aU), yU = null !== XU && void 0 !== XU ? XU : BU;
      return (0, SU.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, SU.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, SU.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${OU})`
            }
          })
        }), (0, SU.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, SU.jsx)(AU.d, {
            onClick: RU,
            children: UU("general:back")
          })
        }), (0, SU.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, SU.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, SU.jsx)(WU.b, {}), UU("metaInventory:title")]
          }), VU && (0, SU.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, SU.jsx)(wU.e, {})
          }), null === zU && !VU && (0, SU.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, SU.jsx)(TU.c, {
              name: "face-dizzy"
            }), (0, SU.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: UU("metaInventory:loadFailed")
            }), (0, SU.jsx)(uU.f, {
              onClick: () => {
                (0, LU.t)(eU)
              },
              children: UU("general:tryAgain")
            })]
          }), null !== zU && 0 === GU.length && (0, SU.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, SU.jsx)(WU.b, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, SU.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: UU("metaInventory:empty")
            }), (0, SU.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: UU("metaInventory:emptyDetail")
            })]
          }), null !== zU && (0, SU.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, SU.jsx)(YU, {
              title: UU("metaInventory:boosts"),
              stacks: hU("xpBoost"),
              busy: HU,
              newIds: yU,
              onAct: IU,
              note: null !== zU.runningBoost && (0, SU.jsx)(rU, {
                boost: zU.runningBoost
              })
            }), (0, SU.jsx)(YU, {
              title: UU("metaInventory:toGift"),
              stacks: hU("giftVoucher"),
              busy: HU,
              newIds: yU,
              onAct: IU
            }), (0, SU.jsx)(YU, {
              title: UU("metaInventory:gold"),
              stacks: hU("gameGold"),
              busy: HU,
              newIds: yU,
              onAct: IU
            })]
          })]
        })]
      })
    }
  },
  10219: (UU, jU, eU) => {
    function nU(UU) {
      switch (UU.kind) {
        case "giftVoucher":
          return `voucher:${UU.pack}`;
        case "xpBoost":
          return `boost:${UU.multiplier}:${UU.minutes}`;
        case "gameGold":
          return `gold:${UU.currency}:${UU.amount}`
      }
    }

    function FU(UU) {
      const jU = new Map;
      for (const FU of UU) {
        var eU;
        const UU = nU(FU);
        jU.set(UU, [...null !== (eU = jU.get(UU)) && void 0 !== eU ? eU : [], FU])
      }
      return [...jU.entries()].map((UU => {
        let [jU, eU] = UU;
        return {
          key: jU,
          items: [...eU].sort(((UU, jU) => {
            var eU, nU;
            return (null !== (eU = UU.expiresAt) && void 0 !== eU ? eU : 1 / 0) - (null !== (nU = jU.expiresAt) && void 0 !== nU ? nU : 1 / 0) || UU.createdAt - jU.createdAt
          }))
        }
      }))
    }
    eU.d(jU, {
      c: () => FU
    })
  },
  10208: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU
    });
    var nU = eU(70),
      FU = eU(2051),
      OU = eU(2690),
      pU = eU(1414);

    function KU() {
      const UU = (0, FU.u)();
      (0, nU.useEffect)((() => {
        OU.gameBridge.send("leaveGame", {
          reloadPath: null
        }), pU.d.close({
          gameState: "landingPage"
        })
      }), [UU.key])
    }
  },
  10200: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU
    });
    var nU = eU(803),
      FU = eU(2037),
      OU = eU(7170),
      pU = eU(10208),
      KU = eU(1468);

    function TU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const jU = (0, FU.useNavigatePreserveSearch)(),
        {
          userContext: eU
        } = (0, KU.b)();
      (0, pU.b)();
      const TU = () => {
        const OU = (0, FU.getPreviousLocation)();
        null !== UU ? jU(OU === UU ? -1 : UU) : null === OU || OU.startsWith("/play") ? jU((0, nU.d)({
          name: eU.getPlayerName()
        })) : jU(-1)
      };
      return (0, OU.c)(TU), TU
    }
  },
  10188: () => {},
  10197: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);