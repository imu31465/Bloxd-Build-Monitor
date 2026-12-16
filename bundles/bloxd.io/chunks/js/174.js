export const id = 174;
export const ids = [174];
export const modules = {
  9504: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      h: () => ow
    });
    var Fw = Uw(5028),
      Dw = Uw(4109),
      uw = Uw(5183),
      jw = Uw(1428);

    function pw(ww) {
      let {
        item: Pw
      } = ww;
      if ("giftVoucher" === Pw.kind) {
        const ww = (0, Fw.b)(Pw.pack);
        return null === ww ? null : (0, jw.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: ww,
          alt: "",
          draggable: !1
        })
      }
      const Uw = function(ww) {
        switch (ww.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: ww.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: ww.currency, amount: ww.amount
            };
          default:
            return null
        }
      }(Pw);
      return null === Uw ? null : (0, jw.jsx)(uw.e, {
        reward: Uw
      })
    }

    function ow(ww, Pw) {
      switch (ww.kind) {
        case "giftVoucher":
          return {
            title: (0, Dw.l)(ww.pack), detail: Pw("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: Pw("metaInventory:xpBoostTitle", {
              multiplier: ww.multiplier
            }), detail: Pw("metaInventory:xpBoostDetail", {
              minutes: ww.minutes
            })
          };
        case "gameGold":
          return {
            title: Pw(`metaInventory:goldTitle_${ww.currency}`, {
              amount: ww.amount
            }), detail: Pw(`metaInventory:goldArrives_${ww.currency}`)
          }
      }
    }
  },
  9487: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Gw
    });
    Uw(9491);
    var Fw = Uw(76),
      Dw = Uw(2030),
      uw = Uw(821),
      jw = Uw(2629),
      pw = Uw(9498),
      ow = Uw(1527),
      Lw = Uw(2191),
      Kw = Uw(1853),
      tw = Uw(1951),
      ew = Uw(2014),
      Qw = Uw(1943),
      hw = Uw(6524),
      Ew = Uw(7016),
      Zw = Uw(1455),
      gw = Uw(6628),
      Ww = Uw(1591),
      nw = Uw(2180),
      sw = Uw(1813),
      aw = Uw(4109),
      Aw = Uw(5353),
      lw = Uw(2289),
      dw = Uw(9504),
      Hw = Uw(5315),
      qw = Uw(1428);

    function Mw(ww) {
      let {
        item: Pw,
        close: Uw
      } = ww;
      const {
        t: Dw
      } = (0, ow.F)(), {
        userContext: uw
      } = (0, Zw.b)(), {
        friends: jw
      } = (0, nw.l)(), pw = (0, Fw.useMemo)((() => (0, nw.f)(jw).slice(0, 5)), [jw]), [tw, ew] = (0, Fw.useState)(""), [hw, Ew] = (0, Fw.useState)(null), [gw, sw] = (0, Fw.useState)(null), Mw = (0, Fw.useRef)(null), mw = async ww => {
        const Fw = ww.trim();
        if ("" === Fw || null !== hw) return;
        Ew(Fw), sw(null);
        const jw = await (0, Hw.f)(uw, Pw.id, Fw);
        if (Ew(null), "gifted" === jw) return Lw.d.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: Fw
          }
        }), void Uw();
        sw(Dw(`metaInventory:giftError_${jw}`))
      };
      return (0, qw.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, qw.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, qw.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, qw.jsx)(dw.d, {
              item: Pw
            })
          }), (0, qw.jsxs)("div", {
            children: [(0, qw.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: Dw("metaInventory:giftTitle", {
                name: (0, aw.l)(Pw.pack)
              })
            }), (0, qw.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: Dw("metaInventory:giftFree")
            })]
          })]
        }), pw.map((ww => ww.isError ? null : (0, qw.jsx)(Aw.e, {
          playerSocialPreview: ww,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, qw.jsx)(Qw.g, {
            disabled: null !== hw,
            loading: hw === ww.name,
            onClick: () => {
              mw(ww.name)
            },
            children: Dw("metaInventory:gift")
          })
        }, ww.name))), (0, qw.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, qw.jsx)(lw.e, {
            className: "MetaInventoryGiftPopupInput",
            domRef: Mw,
            placeholderText: Dw("metaInventory:giftSearch"),
            maxLength: Ww.h,
            ariaLabel: Dw("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: ww => {
              ew(ww)
            },
            onEnter: () => {
              mw(tw)
            }
          }), (0, qw.jsx)(Qw.g, {
            disabled: null !== hw || "" === tw.trim(),
            loading: null !== hw && hw === tw.trim(),
            onClick: () => {
              mw(tw)
            },
            children: Dw("metaInventory:gift")
          })]
        }), null !== gw && (0, qw.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, qw.jsx)(Kw.b, {
            name: "triangle-exclamation"
          }), " ", gw]
        })]
      })
    }
    var mw = Uw(5127);

    function fw(ww, Pw, Uw) {
      if (null === ww.expiresAt) return Pw("metaInventory:noExpiry");
      if (ww.expiresAt <= Uw) return Pw("metaInventory:expired");
      const Fw = (0, mw.b)(Math.ceil((ww.expiresAt - Uw) / 6e4));
      return "blockPass" === ww.source ? Pw("metaInventory:expiresWithSeason", {
        time: Fw
      }) : Pw("metaInventory:expiresIn", {
        time: Fw
      })
    }
    var Bw = Uw(9506),
      zw = Uw(9514);

    function Yw(ww) {
      let {
        item: Pw,
        busy: Uw,
        onAct: Fw
      } = ww;
      const {
        t: Dw
      } = (0, ow.F)(), uw = () => {
        Fw(Pw)
      };
      switch (Pw.kind) {
        case "xpBoost":
          return (0, qw.jsx)(Qw.n, {
            className: "MetaInventoryItemAction",
            disabled: Uw,
            onClick: uw,
            children: Dw("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, qw.jsx)(Qw.g, {
            className: "MetaInventoryItemAction",
            disabled: Uw,
            onClick: uw,
            children: Dw("giftVoucher" === Pw.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const Sw = new Set;

    function iw(ww) {
      let {
        stack: Pw,
        busy: Uw,
        newIds: Dw,
        onAct: uw
      } = ww;
      const {
        t: jw
      } = (0, ow.F)(), [pw, Lw] = (0, Fw.useState)(!1), [Kw] = Pw.items, tw = Pw.items.some((ww => Dw.has(ww.id))), {
        title: ew,
        detail: hw
      } = (0, dw.h)(Kw, jw), Ew = () => {
        Lw((ww => !ww))
      };
      return (0, qw.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: Ew,
        children: [tw && (0, qw.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: jw("metaInventory:new")
        }), (0, qw.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, qw.jsx)(dw.d, {
            item: Kw
          }), Pw.items.length > 1 && (0, qw.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", Pw.items.length]
          })]
        }), (0, qw.jsxs)("div", {
          ...(0, Qw.ib)(),
          "data-pad-focusable": !0,
          "aria-expanded": pw,
          className: "MetaInventoryItemText",
          onClick: ww => {
            ww.stopPropagation(), Ew()
          },
          children: [(0, qw.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: ew
          }), (0, qw.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: hw
          }), pw && (0, qw.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: fw(Kw, jw, Date.now())
          })]
        }), (0, qw.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: ww => {
            ww.stopPropagation()
          },
          children: (0, qw.jsx)(Yw, {
            item: Kw,
            busy: Uw,
            onAct: uw
          })
        })]
      })
    }

    function kw(ww) {
      let {
        boost: Pw
      } = ww;
      const {
        t: Uw
      } = (0, ow.F)();
      return (0, qw.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: Uw("metaInventory:running", {
          multiplier: Pw.multiplier,
          minutes: Math.max(1, Math.ceil(Pw.endsInMs / 6e4))
        })
      })
    }

    function xw(ww) {
      let {
        title: Pw,
        stacks: Uw,
        busy: Fw,
        newIds: Dw,
        onAct: uw,
        note: jw
      } = ww;
      return 0 === Uw.length ? null : (0, qw.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, qw.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [Pw, jw]
        }), (0, qw.jsx)("div", {
          className: "MetaInventoryGrid",
          children: Uw.map((ww => (0, qw.jsx)(iw, {
            stack: ww,
            busy: Fw,
            newIds: Dw,
            onAct: uw
          }, ww.key)))
        })]
      })
    }

    function Gw() {
      const {
        t: ww
      } = (0, ow.F)(), Pw = (0, ew.useNavigatePreserveSearch)(), Uw = (0, Dw.t)(), {
        userContext: Ww,
        isUserContextUpdating: nw
      } = (0, Zw.b)(), aw = (0, Hw.B)(Ww), Aw = (0, Hw.o)(), [lw, dw] = (0, Fw.useState)(!1);
      (0, Fw.useEffect)((() => {
        jw.gameBridge.send("leaveGame", {
          reloadPath: null
        }), (0, Bw.e)()
      }), [Uw.key]);
      const mw = () => {
        const ww = (0, ew.getPreviousLocation)();
        null === ww || ww.startsWith("/play") ? Pw((0, uw.j)({
          name: Ww.getPlayerName()
        })) : Pw(-1)
      };
      (0, Ew.e)(mw);
      const fw = (0, Hw.v)();
      (0, Fw.useEffect)((() => {
        fw && Pw((0, uw.j)({
          name: Ww.getPlayerName()
        }), {
          replace: !0
        })
      }), [fw, Pw, Ww]);
      const [Yw, iw] = (0, Fw.useState)(null);
      (0, Fw.useEffect)((() => {
        iw(null)
      }), [Ww]), (0, Fw.useEffect)((() => {
        if (null === aw || null !== Yw) return;
        const ww = aw.items.filter((ww => ww.isNew));
        iw(ww.length < aw.items.length ? new Set(ww.map((ww => ww.id))) : Sw), (0, Hw.k)(Ww, !0)
      }), [aw, Yw, Ww]);
      const Gw = async ww => {
        if ("giftVoucher" !== ww.kind) {
          if (dw(!0), "xpBoost" === ww.kind) {
            const Pw = await (0, Hw.u)(Ww, ww.id);
            Lw.d.showMessage("used" === Pw ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(ww.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${Pw}`
            })
          } else {
            const Pw = await (0, Hw.d)(Ww, ww.id);
            Lw.d.showMessage("claimed" === Pw ? {
              translationKey: `metaInventory:goldClaimed_${ww.currency}`,
              params: {
                amount: String(ww.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${Pw}`
            })
          }
          dw(!1)
        } else ! function(ww) {
          sw.NotificationProvider.showCustomPopup({
            body: Pw => (0, qw.jsx)(Mw, {
              item: ww,
              close: Pw
            })
          })
        }(ww)
      }, vw = ww => {
        Gw(ww)
      }, Cw = null === aw ? [] : (0, zw.b)(aw.items), yw = function() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        return Cw.filter((ww => Pw.includes(ww.items[0].kind)))
      }, Rw = null === aw && (!Aw || nw), Ow = null !== Yw && void 0 !== Yw ? Yw : Sw;
      return (0, qw.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, qw.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, qw.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${pw})`
            }
          })
        }), (0, qw.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, qw.jsx)(hw.b, {
            onClick: mw,
            children: ww("general:back")
          })
        }), (0, qw.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, qw.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, qw.jsx)(gw.d, {}), ww("metaInventory:title")]
          }), Rw && (0, qw.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, qw.jsx)(tw.d, {})
          }), null === aw && !Rw && (0, qw.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, qw.jsx)(Kw.b, {
              name: "face-dizzy"
            }), (0, qw.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: ww("metaInventory:loadFailed")
            }), (0, qw.jsx)(Qw.g, {
              onClick: () => {
                (0, Hw.s)(Ww)
              },
              children: ww("general:tryAgain")
            })]
          }), null !== aw && 0 === Cw.length && (0, qw.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, qw.jsx)(gw.d, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, qw.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: ww("metaInventory:empty")
            }), (0, qw.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: ww("metaInventory:emptyDetail")
            })]
          }), null !== aw && (0, qw.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, qw.jsx)(xw, {
              title: ww("metaInventory:boosts"),
              stacks: yw("xpBoost"),
              busy: lw,
              newIds: Ow,
              onAct: vw,
              note: null !== aw.runningBoost && (0, qw.jsx)(kw, {
                boost: aw.runningBoost
              })
            }), (0, qw.jsx)(xw, {
              title: ww("metaInventory:toGift"),
              stacks: yw("giftVoucher"),
              busy: lw,
              newIds: Ow,
              onAct: vw
            }), (0, qw.jsx)(xw, {
              title: ww("metaInventory:gold"),
              stacks: yw("gameGold"),
              busy: lw,
              newIds: Ow,
              onAct: vw
            })]
          })]
        })]
      })
    }
  },
  9506: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      h: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(459),
      uw = Uw(1392),
      jw = Uw(1409),
      pw = Uw(1813),
      ow = Uw(5315);

    function Lw() {
      const ww = (0, uw.i)();
      if (function() {
          const [ww, Pw] = (0, Fw.useState)((() => pw.NotificationProvider.hasPopup()));
          return (0, Fw.useEffect)((() => {
            const ww = () => {
              Pw(pw.NotificationProvider.hasPopup())
            };
            return ww(), pw.NotificationProvider.subscribePopupChanges(ww)
          }), []), ww
        }()) return "other";
      if (0 === ww.length) return null;
      if ((0, jw.k)(ww)) return "hub";
      const Pw = (0, jw.p)(ww);
      return Pw === Dw.p.SETTINGS ? "settings" : Pw === Dw.p.SEASON_PASS && (0, ow.F)() ? "blockPass" : "other"
    }

    function Kw() {
      uw.b.close({
        gameState: "landingPage"
      })
    }
  },
  9514: (ww, Pw, Uw) => {
    function Fw(ww) {
      switch (ww.kind) {
        case "giftVoucher":
          return `voucher:${ww.pack}`;
        case "xpBoost":
          return `boost:${ww.multiplier}:${ww.minutes}`;
        case "gameGold":
          return `gold:${ww.currency}:${ww.amount}`
      }
    }

    function Dw(ww) {
      const Pw = new Map;
      for (const Dw of ww) {
        var Uw;
        const ww = Fw(Dw);
        Pw.set(ww, [...null !== (Uw = Pw.get(ww)) && void 0 !== Uw ? Uw : [], Dw])
      }
      return [...Pw.entries()].map((ww => {
        let [Pw, Uw] = ww;
        return {
          key: Pw,
          items: [...Uw].sort(((ww, Pw) => {
            var Uw, Fw;
            return (null !== (Uw = ww.expiresAt) && void 0 !== Uw ? Uw : 1 / 0) - (null !== (Fw = Pw.expiresAt) && void 0 !== Fw ? Fw : 1 / 0) || ww.createdAt - Pw.createdAt
          }))
        }
      }))
    }
    Uw.d(Pw, {
      b: () => Dw
    })
  },
  9491: () => {},
  9498: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);