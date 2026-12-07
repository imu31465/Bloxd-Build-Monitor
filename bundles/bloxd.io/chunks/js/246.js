export const id = 246;
export const ids = [246];
export const modules = {
  36970: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1526);

    function bx(xx) {
      let {
        owned: px,
        total: gx
      } = xx;
      return gx <= 1 ? null : (0, Ux.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: gx
        }, ((xx, gx) => (0, Ux.jsx)("span", {
          className: Px()("TierPip", {
            Filled: gx < px
          })
        }, gx)))
      })
    }
  },
  43152: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => sg
    });
    var Zx = gx(74);
    var Px = gx(24),
      Ux = gx(2547),
      bx = gx(32),
      Fx = gx(3903),
      fx = gx(1352),
      zx = gx.n(fx),
      kx = gx(1764),
      sx = gx(1429),
      ax = gx(6090),
      wx = gx(1785),
      Nx = gx(1770),
      lx = gx(2556),
      Ix = gx(1662),
      cx = gx(2357),
      vx = gx(2473),
      dx = gx(142);
    const Yx = gx(43161),
      qx = Object.fromEntries(Yx.keys().map((xx => [xx.replace(/^\.\/(.*)\.webp$/, "$1"), Yx(xx)]))),
      hx = new Set;

    function nx(xx, px) {
      const gx = px ? xx : `${xx}-uncaught`,
        Zx = (0, dx.d)(qx, gx);
      return void 0 !== Zx || hx.has(gx) || (hx.add(gx), console.warn(`Containment Breach has no mugshot ${gx}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Zx
    }
    var ox = gx(1526);
    const Lx = "containmentBreach",
      Tx = "Gold Coin";

    function Cx(xx) {
      let {
        open: px,
        onDismiss: gx,
        title: Zx,
        className: Px,
        decor: Ux,
        headerExtra: bx,
        status: Fx,
        statusRefused: fx = !1,
        children: kx
      } = xx;
      const sx = `${Px}Title`;
      return (0, ox.jsx)(ax.b, {
        show: px,
        close: gx,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, ox.jsxs)("section", {
          className: zx()("ContainmentBoardPanel", Px),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": sx,
          children: [Ux && (0, ox.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Ux
          }), (0, ox.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, ox.jsx)("h2", {
              id: sx,
              className: "VisuallyHidden",
              children: Zx
            }), bx, (0, ox.jsx)(Nx.m, {
              onClick: gx
            })]
          }), (0, ox.jsx)("div", {
            className: "BoardBody",
            children: kx
          }), void 0 !== Fx && (0, ox.jsx)("footer", {
            className: zx()("BoardStatus", {
              Refused: fx
            }),
            children: Fx
          })]
        })
      })
    }

    function Hx(xx) {
      let {
        itemName: px
      } = xx;
      return (0, ox.jsx)(lx.d, {
        itemName: px,
        amount: 0
      })
    }

    function Bx(xx) {
      let {
        anomalyId: px,
        caught: gx
      } = xx;
      const Px = (0, Zx.useRef)(null);
      return (0, wx.d)(Px, !gx), (0, ox.jsx)("span", {
        ref: Px,
        className: zx()("BoardMugshot", {
          Uncaught: !gx
        }),
        children: (0, ox.jsx)("img", {
          src: nx(px, gx),
          alt: "",
          draggable: !1
        })
      })
    }

    function ex(xx) {
      let {
        itemName: px,
        amount: gx,
        vk: Zx,
        inTile: Px = !1
      } = xx;
      return (0, ox.jsx)(Ix.h, {
        delayShow: 200,
        hoverOnly: Px,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, ox.jsx)(yx, {
          itemName: px,
          amount: gx,
          vk: Zx
        }),
        children: (0, ox.jsxs)("span", {
          className: zx()("BoardChip", {
            Short: void 0 !== Zx && Zx < gx
          }),
          children: [(0, ox.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, ox.jsx)(Hx, {
              itemName: px
            })
          }), gx.toLocaleString()]
        })
      })
    }
    const Xx = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function yx(xx) {
      var px;
      let {
        itemName: gx,
        amount: Zx,
        vk: Px
      } = xx;
      const {
        t: Ux
      } = (0, sx.D)(), bx = (0, vx.f)("itemInfo", (xx => xx[gx])), {
        lore: Fx,
        droppedBy: fx
      } = function(xx) {
        if ("string" !== typeof xx) return {
          lore: xx,
          droppedBy: null
        };
        const px = Xx.exec(xx);
        return null === px ? {
          lore: xx,
          droppedBy: null
        } : {
          lore: "" === px[1] ? void 0 : px[1],
          droppedBy: px[2]
        }
      }(null === bx || void 0 === bx ? void 0 : bx.description);
      return (0, ox.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, ox.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, ox.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, ox.jsx)(Hx, {
              itemName: gx
            })
          }), (0, ox.jsx)(cx.e, {
            text: null !== (px = null === bx || void 0 === bx ? void 0 : bx.displayName) && void 0 !== px ? px : gx,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Fx || null !== fx) && (0, ox.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Fx && (0, ox.jsx)(cx.e, {
            text: Fx,
            className: "BoardChipTooltipDescription"
          }), null !== fx && (0, ox.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, ox.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Ux(`${Lx}:chipDroppedBy`)
            }), fx]
          })]
        }), void 0 !== Px && (0, ox.jsxs)("div", {
          className: zx()("BoardChipTooltipHeld", {
            Short: Px < Zx
          }),
          children: [(0, ox.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Ux(`${Lx}:chipYouHave`)
          }), (0, ox.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, ox.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Px.toLocaleString()
            }), ` / ${Zx.toLocaleString()}`]
          }), (0, ox.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, ox.jsx)("span", {
              style: {
                width: (Zx > 0 ? 100 * Math.min(1, Px / Zx) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Dx(xx) {
      let {
        icon: px,
        name: gx,
        selected: Zx,
        locked: Px,
        className: Ux,
        buttonRef: bx,
        onSelect: Fx,
        children: fx
      } = xx;
      return (0, ox.jsxs)("button", {
        ref: bx,
        type: "button",
        className: zx()("BoardTile", Ux, {
          Selected: Zx,
          Locked: Px
        }),
        onClick: Fx,
        children: [(0, ox.jsx)("span", {
          className: "BoardTileIcon",
          children: px
        }), (0, ox.jsx)("span", {
          className: "BoardTileName",
          children: gx
        }), fx]
      })
    }

    function Jx(xx) {
      let {
        icon: px,
        name: gx,
        children: Zx
      } = xx;
      return (0, ox.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, ox.jsx)("span", {
          className: "BoardDetailIcon",
          children: px
        }), (0, ox.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, ox.jsx)("h3", {
            children: gx
          }), (0, ox.jsx)("span", {
            className: "BoardDetailStatus",
            children: Zx
          })]
        })]
      })
    }

    function Qx(xx) {
      let {
        coins: px,
        children: gx
      } = xx;
      return (0, ox.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, ox.jsx)(ex, {
          itemName: Tx,
          amount: px
        }), gx]
      })
    }
    var Kx = gx(42201);
    const Wx = "containmentCodexView";
    class tx extends Kx.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = xx => {
          this.selectedId = xx, this.emit()
        }
      }
      Ls(xx) {
        this.entries = xx.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const Ox = {
        codexAnyDifficulty: `${Lx}:codexNeedsAny`,
        codexNormalOnly: `${Lx}:codexNeedsNormal`,
        codexHardOnly: `${Lx}:codexNeedsHard`
      },
      Vx = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Mx = {
        codexContained: `${Lx}:codexContainedBadge`,
        codexEncountered: `${Lx}:codexEncounteredBadge`,
        codexUnidentified: `${Lx}:codexUnidentifiedBadge`
      },
      Gx = ["94%", "81%", "88%", "46%", "72%"];

    function Sx(xx) {
      let {
        entry: px
      } = xx;
      const {
        t: gx
      } = (0, sx.D)();
      return (0, ox.jsx)("span", {
        className: zx()("BoardBadge", Vx[px.codexEntryState]),
        children: gx(Mx[px.codexEntryState])
      })
    }

    function ux(xx) {
      const {
        t: px
      } = (0, sx.D)();
      return "codexUnidentified" === xx.codexEntryState ? px(`${Lx}:codexUnidentifiedName`) : xx.codexEntryName
    }

    function ix(xx) {
      let {
        entry: px
      } = xx;
      return "codexUnidentified" === px.codexEntryState ? (0, ox.jsx)(Hx, {
        itemName: "Book"
      }) : (0, ox.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, ox.jsx)(Bx, {
          anomalyId: px.codexEntryId,
          caught: "codexContained" === px.codexEntryState
        }), (0, ox.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function rx(xx) {
      let {
        entry: px,
        selected: gx,
        onSelect: Zx
      } = xx;
      const Px = "codexUnidentified" === px.codexEntryState;
      return (0, ox.jsxs)(Dx, {
        icon: (0, ox.jsx)(ix, {
          entry: px
        }),
        name: ux(px),
        selected: gx,
        locked: Px,
        className: zx()("CodexFolder", Vx[px.codexEntryState]),
        onSelect: () => {
          Zx(px.codexEntryId)
        },
        children: [!Px && (0, ox.jsx)(Sx, {
          entry: px
        }), Px && (0, ox.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function mx(xx) {
      let {
        count: px
      } = xx;
      const gx = [];
      for (let Zx = Math.min(px, 25); Zx > 0; Zx -= 5) gx.push(Math.min(Zx, 5));
      return (0, ox.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: gx.map(((xx, px) => (0, ox.jsx)("span", {
          className: zx()("CodexTallyGroup", {
            Gate: 5 === xx
          }),
          children: Array.from({
            length: Math.min(xx, 4)
          }, ((xx, px) => (0, ox.jsx)("span", {
            className: "CodexTallyMark"
          }, px)))
        }, px)))
      })
    }

    function Ex(xx) {
      let {
        contained: px,
        total: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)();
      return (0, ox.jsxs)("div", {
        className: "CodexProgress",
        children: [Zx(`${Lx}:codexProgress`, {
          contained: String(px),
          total: String(gx)
        }), (0, ox.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, ox.jsx)("span", {
            style: {
              width: px / gx * 100 + "%"
            }
          })
        })]
      })
    }

    function jx(xx) {
      let {
        entry: px,
        fileNumber: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)(), Px = "codexContained" === px.codexEntryState;
      return (0, ox.jsx)("section", {
        className: "BoardDetail",
        children: (0, ox.jsxs)("article", {
          className: zx()("CodexDossier", Vx[px.codexEntryState]),
          children: [(0, ox.jsx)("span", {
            className: "CodexFileNumber",
            children: Zx(`${Lx}:codexFileNumber`, {
              number: String(gx).padStart(3, "0")
            })
          }), (0, ox.jsx)(Jx, {
            icon: (0, ox.jsx)(ix, {
              entry: px
            }),
            name: ux(px),
            children: (0, ox.jsx)(Sx, {
              entry: px
            })
          }), Px && (0, ox.jsxs)(ox.Fragment, {
            children: [(0, ox.jsx)("p", {
              className: "BoardDescription",
              children: px.codexEntryLore
            }), (0, ox.jsxs)("p", {
              className: "CodexTally",
              children: [Zx(`${Lx}:codexContainments`, {
                count: String(px.codexEntryContainedCount)
              }), (0, ox.jsx)(mx, {
                count: px.codexEntryContainedCount
              })]
            }), (0, ox.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: Zx(`${Lx}:codexContainedBadge`)
            })]
          }), !Px && (0, ox.jsxs)(ox.Fragment, {
            children: [(0, ox.jsxs)("div", {
              className: "CodexRedaction",
              children: [Gx.map((xx => (0, ox.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: xx
                }
              }, xx))), (0, ox.jsx)("p", {
                className: "CodexRedacted",
                children: Zx(`${Lx}:codexRedacted`)
              })]
            }), "" !== px.codexEntryHint && (0, ox.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, ox.jsx)("h4", {
                children: Zx(`${Lx}:codexHintLabel`)
              }), (0, ox.jsx)("p", {
                children: px.codexEntryHint
              })]
            }), (0, ox.jsx)("p", {
              className: "CodexClearance",
              children: Zx(Ox[px.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function Rx(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, kx.h)(Wx, px.getSnapshot()),
        {
          t: Zx
        } = (0, sx.D)();
      if (0 === gx.entries.length) return null;
      const Px = gx.entries.find((xx => xx.codexEntryId === gx.selectedId)),
        Ux = gx.entries.filter((xx => "codexContained" === xx.codexEntryState)).length,
        bx = gx.entries.map((xx => xx.codexEntryId)).sort().indexOf(Px.codexEntryId) + 1;
      return (0, ox.jsxs)(Cx, {
        open: gx.open,
        onDismiss: px.dismiss,
        title: Zx(`${Lx}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, ox.jsx)(Ex, {
          contained: Ux,
          total: gx.entries.length
        }),
        children: [(0, ox.jsx)("div", {
          className: "BoardTiles",
          children: gx.entries.map((xx => (0, ox.jsx)(rx, {
            entry: xx,
            selected: xx === Px,
            onSelect: px.select
          }, xx.codexEntryId)))
        }), (0, ox.jsx)(jx, {
          entry: Px,
          fileNumber: bx
        })]
      })
    }
    var Ax = gx(488),
      xp = gx(36970);
    class pp extends Kx.d {
      constructor(xx, px, gx, Zx, Px, Ux) {
        super(xx, px, gx), this.requests = Zx, this.toRequest = Px, this.predict = Ux, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = xx => {
          this.selectedId = xx, this.emit()
        }, this.act = (xx, px) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(xx, px), this.rollBack)) return;
          const gx = this.predict(this.board, xx, px);
          null !== gx && (this.board = gx.board, this.notice = gx.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = Zx.subscribe((() => {
          this.emit()
        }))
      }
      Ls(xx) {
        const px = this.messageOpens(xx);
        if (px && this.open) return this.board === this.confirmed && (this.board = xx), this.confirmed = xx, void this.emit();
        this.board = xx, this.confirmed = xx;
        const gx = this.requests.settle();
        if (px) return this.notice = null, this.selectedId = this.openingSelection(xx), void this.show();
        const Zx = this.messageNotice(xx);
        (null !== Zx || gx) && (this.notice = Zx), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function gp(xx, px) {
      return xx.loadoutCoins >= px.loadoutCostCoins && px.loadoutCostParts.every((px => function(xx, px) {
        return Zp(xx, px).loadoutHeldPartAmount
      }(xx, px.loadoutPartCurrency) >= px.loadoutPartAmount))
    }

    function Zp(xx, px) {
      return xx.loadoutHeldParts.find((xx => xx.loadoutHeldPartCurrency === px))
    }

    function Pp(xx, px) {
      return xx.loadoutSlots.find((xx => xx.loadoutSlotKind === px))
    }

    function Up(xx) {
      return xx.loadoutPerks.filter((xx => xx.loadoutPerkEquipped)).length >= xx.loadoutMaxPerks
    }

    function bp(xx, px, gx) {
      for (const Px of xx.loadoutSlots) {
        const Zx = Px.loadoutSlotOptions.find((xx => xx.loadoutOptionId === gx));
        if (Zx) return "loadoutArmour" === Px.loadoutSlotKind ? fp(xx, Px, Zx, px) : Fp(xx, Px, Zx, px)
      }
      const Zx = xx.loadoutPerks.find((xx => xx.loadoutPerkId === gx));
      return Zx ? function(xx, px, gx) {
        const Zx = px.loadoutPerkOwned,
          Px = px.loadoutPerkEquipped,
          Ux = px.loadoutPerkName,
          bx = Up(xx);
        if ("loadoutUnlock" === gx) {
          if (Zx || !gp(xx, px.loadoutPerkCost)) return null;
          const gx = {
            ...px,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !bx
          };
          return {
            board: kp(sp(xx, px.loadoutPerkCost), gx),
            notice: ap(bx ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Ux)
          }
        }
        if ("loadoutUpgrade" === gx || !Zx || "loadoutEquip" === gx === Px || !Px && bx) return null;
        return {
          board: kp(xx, {
            ...px,
            loadoutPerkEquipped: !Px
          }),
          notice: ap(Px ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Ux)
        }
      }(xx, Zx, px) : null
    }

    function Fp(xx, px, gx, Zx) {
      const Px = gx.loadoutOptionOwnedTier,
        Ux = gx.loadoutOptionName;
      if ("loadoutEquip" === Zx) return 0 === Px ? null : {
        board: zp(xx, px, gx.loadoutOptionId, null),
        notice: ap("loadoutNoticeEquipped", Ux)
      };
      const bx = "loadoutUnlock" === Zx;
      if (bx && 0 !== Px || "loadoutUpgrade" === Zx && (0 === Px || Px >= gx.loadoutOptionTiers.length) || "loadoutUnequip" === Zx) return null;
      const Fx = gx.loadoutOptionTiers[Px].loadoutTierCost;
      if (!gp(xx, Fx)) return null;
      const fx = {
          ...gx,
          loadoutOptionOwnedTier: Px + 1
        },
        zx = bx ? gx.loadoutOptionId : px.loadoutSlotEquippedId;
      return {
        board: zp(sp(xx, Fx), px, zx, fx),
        notice: bx ? ap("loadoutNoticeUnlocked", Ux) : ap("loadoutNoticeUpgraded", Ux, Px + 1)
      }
    }

    function fp(xx, px, gx, Zx) {
      const Px = gx.loadoutOptionOwnedTier > 0,
        Ux = gx.loadoutOptionName;
      if ("loadoutEquip" === Zx && Px) return {
        board: zp(xx, px, gx.loadoutOptionId, null),
        notice: ap("loadoutNoticeEquipped", Ux)
      };
      const bx = gx.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== Zx || Px || !gp(xx, bx) ? null : {
        board: zp(sp(xx, bx), px, gx.loadoutOptionId, {
          ...gx,
          loadoutOptionOwnedTier: 1
        }),
        notice: ap("loadoutNoticeUnlocked", Ux)
      }
    }

    function zp(xx, px, gx, Zx) {
      const Px = {
        ...px,
        loadoutSlotEquippedId: gx,
        loadoutSlotOptions: px.loadoutSlotOptions.map((xx => null !== Zx && xx.loadoutOptionId === Zx.loadoutOptionId ? Zx : xx))
      };
      return {
        ...xx,
        loadoutSlots: xx.loadoutSlots.map((xx => xx === px ? Px : xx))
      }
    }

    function kp(xx, px) {
      return {
        ...xx,
        loadoutPerks: xx.loadoutPerks.map((xx => xx.loadoutPerkId === px.loadoutPerkId ? px : xx))
      }
    }

    function sp(xx, px) {
      return {
        ...xx,
        loadoutCoins: xx.loadoutCoins - px.loadoutCostCoins,
        loadoutHeldParts: xx.loadoutHeldParts.map((xx => {
          const gx = px.loadoutCostParts.find((px => px.loadoutPartCurrency === xx.loadoutHeldPartCurrency));
          return gx ? {
            ...xx,
            loadoutHeldPartAmount: xx.loadoutHeldPartAmount - gx.loadoutPartAmount
          } : xx
        }))
      }
    }

    function ap(xx, px) {
      return {
        loadoutNoticeKey: xx,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: px,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const wp = "containmentLoadoutView";
    class Np extends pp {
      constructor(xx, px, gx, Zx) {
        super(xx, px, gx, Zx, ((xx, px) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: xx,
            loadoutOptionId: px
          }
        })), bp), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = xx => {
          this.slot = xx, this.selectedId = lp(this.board, xx), this.emit()
        }
      }
      messageOpens(xx) {
        return xx.loadoutMessageOpens
      }
      messageNotice(xx) {
        return xx.loadoutNotice
      }
      openingSelection(xx) {
        return lp(xx, this.slot)
      }
      buildSnapshot() {
        return {
          open: this.open,
          loadout: this.board,
          slot: this.slot,
          selectedId: this.selectedId,
          pending: this.requests.isPending(),
          notice: this.notice
        }
      }
    }

    function lp(xx, px) {
      if ("loadoutPerks" === px) {
        var gx;
        const px = xx.loadoutPerks;
        return (null !== (gx = px.find((xx => xx.loadoutPerkEquipped))) && void 0 !== gx ? gx : px[0]).loadoutPerkId
      }
      return Pp(xx, px).loadoutSlotEquippedId
    }
    const Ip = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var cp = gx(40446),
      vp = gx(1511);
    const dp = {
        loadoutPrimary: `${Lx}:loadoutSlotPrimary`,
        loadoutSecondary: `${Lx}:loadoutSlotSecondary`,
        loadoutOffensive: `${Lx}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${Lx}:loadoutSlotSelfHelp`,
        loadoutArmour: `${Lx}:loadoutSlotArmour`,
        loadoutPerks: `${Lx}:loadoutSlotPerks`
      },
      Yp = {
        section: "right",
        Cw: "bottom",
        act: "top"
      },
      qp = (0, Zx.createContext)({
        step: null,
        targetRef: () => {}
      });

    function hp() {
      const {
        step: xx,
        targetRef: px
      } = (0, Zx.useContext)(qp);
      return (gx, Zx) => (null === xx || void 0 === xx ? void 0 : xx.kind) === gx && xx.id === Zx ? px : void 0
    }

    function np(xx, px) {
      const gx = px.loadoutTargetId;
      if ("loadoutPerks" === px.loadoutTargetSection) {
        const px = xx.loadoutPerks.find((xx => xx.loadoutPerkId === gx));
        return {
          name: px.loadoutPerkName,
          owned: px.loadoutPerkOwned,
          equipped: px.loadoutPerkEquipped
        }
      }
      const Zx = Pp(xx, px.loadoutTargetSection),
        Px = Zx.loadoutSlotOptions.find((xx => xx.loadoutOptionId === gx));
      return {
        name: Px.loadoutOptionName,
        owned: Px.loadoutOptionOwnedTier > 0,
        equipped: Zx.loadoutSlotEquippedId === gx
      }
    }

    function op(xx, px, gx, Zx) {
      const [Px, Ux] = xx(`${Lx}:${px}`, {
        [gx]: "\x01"
      }).split("\x01");
      return (0, ox.jsxs)(ox.Fragment, {
        children: [Px, (0, ox.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: Zx
        }), Ux]
      })
    }

    function Lp(xx) {
      let {
        view: px,
        onDismiss: gx,
        children: Px
      } = xx;
      const {
        t: Ux
      } = (0, sx.D)(), bx = px.loadout, Fx = px.open ? bx.loadoutWalkthrough.map((xx => ({
        target: xx,
        info: np(bx, xx)
      }))).find((xx => {
        let {
          info: px
        } = xx;
        return !px.equipped
      })) : void 0;
      let fx = null,
        zx = null;
      if (void 0 !== Fx) {
        const {
          target: xx,
          info: gx
        } = Fx;
        px.slot !== xx.loadoutTargetSection ? (fx = {
          kind: "section",
          id: xx.loadoutTargetSection
        }, zx = op(Ux, "loadoutWalkthroughSection", "section", Ux(dp[xx.loadoutTargetSection]))) : px.selectedId !== xx.loadoutTargetId ? (fx = {
          kind: "Cw",
          id: xx.loadoutTargetId
        }, zx = op(Ux, "loadoutWalkthroughPick", "name", gx.name)) : (fx = {
          kind: "act",
          id: xx.loadoutTargetId
        }, zx = op(Ux, gx.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", gx.name))
      }
      const kx = null === fx ? null : function(xx) {
          return `${xx.kind}:${xx.id}`
        }(fx),
        [ax, wx] = (0, Zx.useState)(null),
        Nx = (0, Zx.useCallback)((xx => {
          wx((px => null !== xx ? {
            key: kx,
            node: xx
          } : (null === px || void 0 === px ? void 0 : px.key) === kx ? null : px))
        }), [kx]),
        lx = null !== kx && (null === ax || void 0 === ax ? void 0 : ax.key) === kx ? ax.node : null;
      return (0, ox.jsxs)(qp.Provider, {
        value: {
          step: fx,
          targetRef: Nx
        },
        children: [Px, null !== fx && null !== lx && (0, ox.jsx)(Tp, {
          target: lx,
          placement: Yp[fx.kind],
          onDismiss: gx,
          children: zx
        }, kx)]
      })
    }

    function Tp(xx) {
      let {
        target: px,
        placement: gx,
        onDismiss: Px,
        children: Ux
      } = xx;
      const {
        t: bx
      } = (0, sx.D)(), Fx = (0, Zx.useRef)(px);
      return Fx.current = px, (0, vp.s)("popup", Fx, Px), (0, ox.jsxs)(cp.f, {
        target: px,
        placement: gx,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, ox.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, ox.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Ip,
            alt: "",
            draggable: !1
          }), (0, ox.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: bx(`${Lx}:operatorName`)
          }), (0, ox.jsx)(Nx.m, {
            onClick: Px,
            ariaLabel: bx(`${Lx}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, ox.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Ux
        })]
      })
    }
    const Cp = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Hp(xx) {
      let {
        cost: px,
        loadout: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)();
      return px.loadoutCostCoins <= 0 && 0 === px.loadoutCostParts.length ? (0, ox.jsx)("span", {
        className: "LoadoutCost",
        children: Zx(`${Lx}:loadoutFree`)
      }) : (0, ox.jsxs)("span", {
        className: "LoadoutCost",
        children: [px.loadoutCostCoins > 0 && (0, ox.jsx)(ex, {
          itemName: Tx,
          amount: px.loadoutCostCoins,
          vk: gx.loadoutCoins
        }), px.loadoutCostParts.map((xx => {
          const px = Zp(gx, xx.loadoutPartCurrency);
          return (0, ox.jsx)(ex, {
            itemName: px.loadoutHeldPartItem,
            amount: xx.loadoutPartAmount,
            vk: px.loadoutHeldPartAmount
          }, xx.loadoutPartCurrency)
        }))]
      })
    }
    const Bp = {
      loadoutStatFireRate: `${Lx}:loadoutUnitPerMinute`,
      loadoutStatReload: `${Lx}:loadoutUnitSeconds`,
      loadoutStatResupply: `${Lx}:loadoutUnitSeconds`
    };

    function ep(xx) {
      return "loadoutStatPotency" === xx.loadoutStatKind ? (0, Ax.O)(xx.loadoutStatValue) : String(xx.loadoutStatValue)
    }

    function Xp(xx) {
      var px;
      let {
        option: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)(), Px = gx.loadoutOptionTiers, Ux = null === (px = Px[0]) || void 0 === px ? void 0 : px.loadoutTierStats.map((xx => xx.loadoutStatKind));
      if (!Ux || 0 === Ux.length) return null;
      const bx = gx.loadoutOptionOwnedTier,
        Fx = (xx, px) => {
          var gx;
          return null === (gx = Px[xx]) || void 0 === gx ? void 0 : gx.loadoutTierStats.find((xx => xx.loadoutStatKind === px))
        };
      return (0, ox.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, ox.jsx)("thead", {
          children: (0, ox.jsxs)("tr", {
            children: [(0, ox.jsx)("th", {}), Px.map(((xx, px) => (0, ox.jsx)("th", {
              className: zx()({
                Current: px + 1 === bx,
                Next: px === bx
              }),
              children: Zx(`${Lx}:loadoutTier`, {
                tier: (0, Ax.O)(px + 1)
              })
            }, px)))]
          })
        }), (0, ox.jsx)("tbody", {
          children: Ux.map((xx => {
            const px = Bp[xx];
            return (0, ox.jsxs)("tr", {
              children: [(0, ox.jsxs)("th", {
                scope: "row",
                children: [Zx(`${Lx}:${xx}`), px && (0, ox.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: Zx(px)
                })]
              }), Px.map(((px, gx) => {
                const Zx = Fx(gx, xx),
                  Px = gx > 0 ? Fx(gx - 1, xx) : void 0,
                  Ux = Zx && Px ? Zx.loadoutStatValue - Px.loadoutStatValue : 0,
                  fx = Cp.has(xx) ? Ux < 0 : Ux > 0,
                  kx = gx === bx;
                return (0, ox.jsxs)("td", {
                  className: zx()({
                    Current: gx + 1 === bx,
                    Next: kx,
                    Gain: fx,
                    Owned: gx < bx
                  }),
                  children: [kx && fx && (0, ox.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Ux < 0 ? "\u25bc" : "\u25b2"
                  }), Zx ? ep(Zx) : "-"]
                }, gx)
              }))]
            }, xx)
          }))
        })]
      })
    }

    function yp(xx) {
      let {
        view: px,
        controller: gx,
        slot: Zx,
        option: Px
      } = xx;
      const {
        t: Ux
      } = (0, sx.D)(), bx = px.loadout, Fx = Px.loadoutOptionOwnedTier, fx = Px.loadoutOptionTiers.length, zx = Zx.loadoutSlotEquippedId === Px.loadoutOptionId, kx = Fx < fx ? Px.loadoutOptionTiers[Fx].loadoutTierCost : null, ax = null !== kx && gp(bx, kx), wx = Px.loadoutOptionId, lx = hp();
      return (0, ox.jsxs)(ox.Fragment, {
        children: [(0, ox.jsx)(Jp, {
          icon: Px.loadoutOptionIcon,
          name: Px.loadoutOptionName,
          status: 0 === Fx ? Ux(`${Lx}:loadoutLocked`) : fx > 1 ? Ux(`${Lx}:loadoutTier`, {
            tier: (0, Ax.O)(Fx)
          }) : null,
          locked: 0 === Fx,
          equipped: zx
        }), (0, ox.jsx)("p", {
          className: "BoardDescription",
          children: Px.loadoutOptionDescription
        }), (0, ox.jsx)(Xp, {
          option: Px
        }), (0, ox.jsxs)("div", {
          ref: lx("act", wx),
          className: "BoardActions",
          children: [null !== kx && (0, ox.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, ox.jsx)(Hp, {
              cost: kx,
              loadout: bx
            }), (0, ox.jsx)(Nx.p, {
              disabled: !ax || px.pending,
              onClick: () => {
                gx.act(0 === Fx ? "loadoutUnlock" : "loadoutUpgrade", wx)
              },
              children: 0 === Fx ? Ux(`${Lx}:loadoutUnlock`) : Ux(`${Lx}:loadoutUpgrade`, {
                tier: (0, Ax.O)(Fx + 1)
              })
            })]
          }), null === kx && fx > 1 && (0, ox.jsx)("span", {
            className: "BoardHint",
            children: Ux(`${Lx}:loadoutMaxed`)
          }), Fx > 0 && !zx && (0, ox.jsx)(Nx.g, {
            disabled: px.pending,
            onClick: () => {
              gx.act("loadoutEquip", wx)
            },
            children: Ux(`${Lx}:loadoutEquip`)
          })]
        })]
      })
    }

    function Dp(xx) {
      let {
        view: px,
        controller: gx,
        perk: Zx
      } = xx;
      const {
        t: Px
      } = (0, sx.D)(), Ux = px.loadout, bx = Up(Ux), Fx = Zx.loadoutPerkId, fx = hp();
      return (0, ox.jsxs)(ox.Fragment, {
        children: [(0, ox.jsx)(Jp, {
          icon: Zx.loadoutPerkIcon,
          name: Zx.loadoutPerkName,
          status: Zx.loadoutPerkOwned ? null : Px(`${Lx}:loadoutLocked`),
          locked: !Zx.loadoutPerkOwned,
          equipped: Zx.loadoutPerkEquipped
        }), (0, ox.jsx)("p", {
          className: "BoardDescription",
          children: Zx.loadoutPerkDescription
        }), (0, ox.jsxs)("div", {
          ref: fx("act", Fx),
          className: "BoardActions",
          children: [!Zx.loadoutPerkOwned && (0, ox.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, ox.jsx)(Hp, {
              cost: Zx.loadoutPerkCost,
              loadout: Ux
            }), (0, ox.jsx)(Nx.p, {
              disabled: !gp(Ux, Zx.loadoutPerkCost) || px.pending,
              onClick: () => {
                gx.act("loadoutUnlock", Fx)
              },
              children: Px(`${Lx}:loadoutUnlock`)
            })]
          }), Zx.loadoutPerkOwned && !Zx.loadoutPerkEquipped && (0, ox.jsx)(Nx.g, {
            disabled: bx || px.pending,
            onClick: () => {
              gx.act("loadoutEquip", Fx)
            },
            children: Px(`${Lx}:loadoutEquip`)
          }), Zx.loadoutPerkOwned && !Zx.loadoutPerkEquipped && bx && (0, ox.jsx)("span", {
            className: "BoardHint",
            children: Px(`${Lx}:loadoutSocketsFullHint`)
          }), Zx.loadoutPerkEquipped && (0, ox.jsx)(Nx.S, {
            disabled: px.pending,
            onClick: () => {
              gx.act("loadoutUnequip", Fx)
            },
            children: Px(`${Lx}:loadoutUnequip`)
          })]
        })]
      })
    }

    function Jp(xx) {
      let {
        icon: px,
        name: gx,
        status: Zx,
        locked: Px,
        equipped: Ux
      } = xx;
      const {
        t: bx
      } = (0, sx.D)();
      return (0, ox.jsxs)(Jx, {
        icon: (0, ox.jsx)(Hx, {
          itemName: px
        }),
        name: gx,
        children: [null !== Zx && (0, ox.jsx)("span", {
          className: zx()("LoadoutStatusText", {
            Locked: Px
          }),
          children: Zx
        }), Ux && (0, ox.jsx)("span", {
          className: "BoardBadge",
          children: bx(`${Lx}:loadoutEquippedBadge`)
        })]
      })
    }

    function Qp(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const Zx = px.loadout;
      if ("loadoutPerks" === px.slot) {
        const xx = Zx.loadoutPerks.find((xx => xx.loadoutPerkId === px.selectedId));
        return (0, ox.jsx)("section", {
          className: "BoardDetail",
          children: xx && (0, ox.jsx)(Dp, {
            view: px,
            controller: gx,
            perk: xx
          })
        })
      }
      const Px = Pp(Zx, px.slot),
        Ux = Px.loadoutSlotOptions.find((xx => xx.loadoutOptionId === px.selectedId));
      return (0, ox.jsx)("section", {
        className: "BoardDetail",
        children: Ux && (0, ox.jsx)(yp, {
          view: px,
          controller: gx,
          slot: Px,
          option: Ux
        })
      })
    }

    function Kp(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)(), Px = px.loadout, Ux = hp();
      return (0, ox.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": Zx(`${Lx}:loadoutKit`),
        children: [Px.loadoutSlots.map((xx => {
          const Px = xx.loadoutSlotOptions.find((px => px.loadoutOptionId === xx.loadoutSlotEquippedId));
          return (0, ox.jsxs)("button", {
            ref: Ux("section", xx.loadoutSlotKind),
            type: "button",
            className: zx()("LoadoutKitSlot", {
              Selected: px.slot === xx.loadoutSlotKind
            }),
            onClick: () => {
              gx.selectSlot(xx.loadoutSlotKind)
            },
            children: [(0, ox.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Px && (0, ox.jsx)(Hx, {
                itemName: Px.loadoutOptionIcon
              })
            }), (0, ox.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, ox.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, ox.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: Zx(dp[xx.loadoutSlotKind])
                }), Px && (0, ox.jsx)(xp.c, {
                  owned: Px.loadoutOptionOwnedTier,
                  total: Px.loadoutOptionTiers.length
                })]
              }), (0, ox.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Px || void 0 === Px ? void 0 : Px.loadoutOptionName
              })]
            })]
          }, xx.loadoutSlotKind)
        })), (0, ox.jsx)(Wp, {
          view: px,
          controller: gx
        })]
      })
    }

    function Wp(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)(), Px = px.loadout, Ux = Px.loadoutPerks.filter((xx => xx.loadoutPerkEquipped)), bx = hp();
      return (0, ox.jsxs)("button", {
        ref: bx("section", "loadoutPerks"),
        type: "button",
        className: zx()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === px.slot
        }),
        onClick: () => {
          gx.selectSlot("loadoutPerks")
        },
        children: [(0, ox.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, ox.jsx)("span", {
            className: "LoadoutKitLabel",
            children: Zx(dp.loadoutPerks)
          }), (0, ox.jsx)("span", {
            className: "LoadoutPerkCount",
            children: Zx(`${Lx}:loadoutPerkCount`, {
              equipped: String(Ux.length),
              max: String(Px.loadoutMaxPerks)
            })
          })]
        }), (0, ox.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Px.loadoutMaxPerks
          }, ((xx, px) => {
            const gx = Ux[px];
            return (0, ox.jsxs)("span", {
              className: zx()("LoadoutSocket", {
                Filled: gx,
                Empty: !gx
              }),
              children: [(0, ox.jsx)("span", {
                className: "LoadoutSocketWell",
                children: gx && (0, ox.jsx)(Hx, {
                  itemName: gx.loadoutPerkIcon
                })
              }), (0, ox.jsx)("span", {
                className: "LoadoutSocketName",
                children: gx ? gx.loadoutPerkName : Zx(`${Lx}:loadoutPerkSocketEmpty`)
              })]
            }, px)
          }))
        })]
      })
    }

    function tp(xx) {
      let {
        icon: px,
        name: gx,
        selected: Zx,
        equipped: Px,
        locked: Ux,
        ownedTier: bx,
        tiers: Fx,
        buttonRef: fx,
        onSelect: zx
      } = xx;
      const {
        t: kx
      } = (0, sx.D)();
      return (0, ox.jsxs)(Dx, {
        icon: (0, ox.jsx)(Hx, {
          itemName: px
        }),
        name: gx,
        selected: Zx,
        locked: Ux,
        buttonRef: fx,
        onSelect: zx,
        children: [Px && (0, ox.jsx)("span", {
          className: "BoardBadge",
          children: kx(`${Lx}:loadoutEquippedBadge`)
        }), Ux && (0, ox.jsx)("span", {
          className: "BoardBadge Muted",
          children: kx(`${Lx}:loadoutLocked`)
        }), !Ux && (0, ox.jsx)(xp.c, {
          owned: bx,
          total: Fx
        })]
      })
    }

    function Op(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const Zx = px.loadout,
        Px = hp();
      if ("loadoutPerks" === px.slot) return (0, ox.jsx)("div", {
        className: "BoardTiles",
        children: Zx.loadoutPerks.map((xx => (0, ox.jsx)(tp, {
          icon: xx.loadoutPerkIcon,
          name: xx.loadoutPerkName,
          selected: px.selectedId === xx.loadoutPerkId,
          equipped: xx.loadoutPerkEquipped,
          locked: !xx.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Px("Cw", xx.loadoutPerkId),
          onSelect: () => {
            gx.select(xx.loadoutPerkId)
          }
        }, xx.loadoutPerkId)))
      });
      const Ux = Pp(Zx, px.slot);
      return (0, ox.jsx)("div", {
        className: "BoardTiles",
        children: Ux.loadoutSlotOptions.map((xx => (0, ox.jsx)(tp, {
          icon: xx.loadoutOptionIcon,
          name: xx.loadoutOptionName,
          selected: px.selectedId === xx.loadoutOptionId,
          equipped: Ux.loadoutSlotEquippedId === xx.loadoutOptionId,
          locked: 0 === xx.loadoutOptionOwnedTier,
          ownedTier: xx.loadoutOptionOwnedTier,
          tiers: xx.loadoutOptionTiers.length,
          buttonRef: Px("Cw", xx.loadoutOptionId),
          onSelect: () => {
            gx.select(xx.loadoutOptionId)
          }
        }, xx.loadoutOptionId)))
      })
    }

    function Vp(xx) {
      let {
        loadout: px
      } = xx;
      return (0, ox.jsx)(Qx, {
        coins: px.loadoutCoins,
        children: px.loadoutHeldParts.filter((xx => xx.loadoutHeldPartAmount > 0)).map((xx => (0, ox.jsx)(ex, {
          itemName: xx.loadoutHeldPartItem,
          amount: xx.loadoutHeldPartAmount
        }, xx.loadoutHeldPartCurrency)))
      })
    }

    function Mp(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, kx.h)(wp, px.getSnapshot()),
        {
          t: Zx
        } = (0, sx.D)();
      if (null === gx.loadout) return null;
      const Px = gx.notice;
      return (0, ox.jsx)(Lp, {
        view: gx,
        onDismiss: px.dismiss,
        children: (0, ox.jsxs)(Cx, {
          open: gx.open,
          onDismiss: px.dismiss,
          title: Zx(`${Lx}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, ox.jsx)(Vp, {
            loadout: gx.loadout
          }),
          statusRefused: null === Px || void 0 === Px ? void 0 : Px.loadoutNoticeRefused,
          status: (0, ox.jsxs)(ox.Fragment, {
            children: [(0, ox.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: Zx(`${Lx}:loadoutRadioBadge`)
            }), null !== Px && Zx(`${Lx}:${Px.loadoutNoticeKey}`, {
              name: Px.loadoutNoticeName,
              tier: (0, Ax.O)(Px.loadoutNoticeTier),
              max: String(gx.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, ox.jsx)(Kp, {
            view: gx,
            controller: px
          }), (0, ox.jsx)(Op, {
            view: gx,
            controller: px
          }), (0, ox.jsx)(Qp, {
            view: gx,
            controller: px
          })]
        })
      })
    }

    function Gp(xx, px, gx) {
      const Zx = xx.locatorEntries.find((xx => xx.locatorEntryId === gx));
      if (!Zx) return null;
      const Px = Zx.locatorEntryName;
      if ("locatorDisarm" === px) return Zx.locatorEntryArmed ? {
        board: Sp(xx, null),
        notice: ip("locatorNoticeDisarmed", Px)
      } : null;
      if ("locatorArm" === px) return Zx.locatorEntryOwned && !Zx.locatorEntryArmed ? {
        board: Sp(xx, gx),
        notice: ip("locatorNoticeArmed", Px)
      } : null;
      if (Zx.locatorEntryOwned || xx.locatorCoins < Zx.locatorEntryPrice) return null;
      const Ux = Sp({
        ...xx,
        locatorCoins: xx.locatorCoins - Zx.locatorEntryPrice
      }, gx);
      return {
        board: {
          ...Ux,
          locatorEntries: Ux.locatorEntries.map((xx => xx.locatorEntryId === gx ? {
            ...xx,
            locatorEntryOwned: !0
          } : xx))
        },
        notice: ip("locatorNoticeBought", Px)
      }
    }

    function Sp(xx, px) {
      return {
        ...xx,
        locatorEntries: xx.locatorEntries.map((xx => {
          const gx = xx.locatorEntryId === px;
          return xx.locatorEntryArmed === gx ? xx : {
            ...xx,
            locatorEntryArmed: gx
          }
        }))
      }
    }

    function ip(xx, px) {
      return {
        locatorNoticeKey: xx,
        locatorNoticeRefused: !1,
        locatorNoticeName: px
      }
    }
    const rp = "containmentLocatorView";
    class mp extends pp {
      constructor(xx, px, gx, Zx) {
        super(xx, px, gx, Zx, ((xx, px) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: xx,
            locatorAnomalyId: px
          }
        })), Gp), this.snapshot = this.buildSnapshot()
      }
      messageOpens(xx) {
        return xx.locatorMessageOpens
      }
      messageNotice(xx) {
        return xx.locatorNotice
      }
      openingSelection(xx) {
        var px;
        const gx = xx.locatorEntries;
        return (null !== (px = gx.find((xx => xx.locatorEntryArmed))) && void 0 !== px ? px : gx[0]).locatorEntryId
      }
      buildSnapshot() {
        return {
          open: this.open,
          locators: this.board,
          selectedId: this.selectedId,
          pending: this.requests.isPending(),
          notice: this.notice
        }
      }
    }
    const Ep = {
        locatorContained: `${Lx}:locatorFlavourContained`,
        locatorEncountered: `${Lx}:locatorFlavourEncountered`,
        locatorUnseen: `${Lx}:locatorFlavourUnseen`
      },
      jp = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${Lx}:locatorAttunedNormal`,
        codexHardOnly: `${Lx}:locatorAttunedHard`
      };

    function Rp() {
      return (0, ox.jsx)(ox.Fragment, {
        children: Array.from({
          length: 5
        }, ((xx, px) => (0, ox.jsx)("span", {
          className: "LocatorFly",
          children: (0, ox.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, px)))
      })
    }

    function Ap(xx) {
      let {
        entry: px
      } = xx;
      const {
        t: gx
      } = (0, sx.D)();
      return px.locatorEntryArmed ? (0, ox.jsx)("span", {
        className: "BoardBadge Armed",
        children: gx(`${Lx}:locatorArmedBadge`)
      }) : px.locatorEntryOwned ? (0, ox.jsx)("span", {
        className: "BoardBadge",
        children: gx(`${Lx}:locatorOwnedBadge`)
      }) : null
    }

    function xg(xx) {
      let {
        entry: px,
        coins: gx,
        inTile: Zx = !1
      } = xx;
      return (0, ox.jsx)(ex, {
        itemName: Tx,
        amount: px.locatorEntryPrice,
        vk: gx,
        inTile: Zx
      })
    }

    function pg(xx) {
      let {
        view: px,
        controller: gx,
        entry: Zx
      } = xx;
      const {
        t: Px
      } = (0, sx.D)(), Ux = Zx.locatorEntryId, bx = px.locators.locatorEntries.find((xx => xx.locatorEntryArmed && xx !== Zx));
      return (0, ox.jsxs)("div", {
        className: "BoardActions",
        children: [Zx.locatorEntryArmed && (0, ox.jsx)(Nx.S, {
          disabled: px.pending,
          onClick: () => {
            gx.act("locatorDisarm", Ux)
          },
          children: Px(`${Lx}:locatorDisarm`)
        }), Zx.locatorEntryOwned && !Zx.locatorEntryArmed && (0, ox.jsx)(Nx.g, {
          disabled: px.pending,
          onClick: () => {
            gx.act("locatorArm", Ux)
          },
          children: Px(`${Lx}:locatorArm`)
        }), !Zx.locatorEntryOwned && (0, ox.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, ox.jsx)(xg, {
            entry: Zx,
            coins: px.locators.locatorCoins
          }), (0, ox.jsx)(Nx.p, {
            disabled: px.locators.locatorCoins < Zx.locatorEntryPrice || px.pending,
            onClick: () => {
              gx.act("locatorBuy", Ux)
            },
            children: Px(`${Lx}:locatorBuy`)
          })]
        }), bx && !Zx.locatorEntryArmed && (0, ox.jsx)("span", {
          className: "BoardHint",
          children: Px(`${Lx}:locatorReplacesHint`, {
            name: bx.locatorEntryName
          })
        })]
      })
    }

    function gg(xx) {
      let {
        entry: px
      } = xx;
      return "locatorUnseen" === px.locatorEntryStanding ? (0, ox.jsx)(Hx, {
        itemName: "Compass"
      }) : (0, ox.jsx)(Bx, {
        anomalyId: px.locatorEntryId,
        caught: "locatorContained" === px.locatorEntryStanding
      })
    }

    function Zg(xx) {
      let {
        view: px,
        controller: gx,
        entry: Zx
      } = xx;
      const {
        t: Px
      } = (0, sx.D)(), Ux = jp[Zx.locatorEntryDifficulty];
      return (0, ox.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, ox.jsxs)("div", {
          className: zx()("LocatorLabel", {
            Armed: Zx.locatorEntryArmed
          }),
          children: [(0, ox.jsx)(Jx, {
            icon: (0, ox.jsx)(gg, {
              entry: Zx
            }),
            name: Px(`${Lx}:locatorName`, {
              name: Zx.locatorEntryName
            }),
            children: (0, ox.jsx)(Ap, {
              entry: Zx
            })
          }), (0, ox.jsx)("p", {
            className: "BoardDescription",
            children: Px(Zx.locatorEntryArmed ? `${Lx}:locatorFlavourArmed` : Ep[Zx.locatorEntryStanding])
          }), null !== Ux && (0, ox.jsx)("p", {
            className: "LocatorAttuned",
            children: Px(Ux)
          }), (0, ox.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Px(`${Lx}:locatorUsage`)
          })]
        }), (0, ox.jsx)(pg, {
          view: px,
          controller: gx,
          entry: Zx
        })]
      })
    }

    function Pg(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, kx.h)(rp, px.getSnapshot()),
        {
          t: Zx
        } = (0, sx.D)(),
        Px = gx.locators;
      if (null === Px) return null;
      const Ux = Px.locatorEntries.find((xx => xx.locatorEntryId === gx.selectedId)),
        bx = gx.notice;
      return (0, ox.jsxs)(Cx, {
        open: gx.open,
        onDismiss: px.dismiss,
        title: Zx(`${Lx}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, ox.jsx)(Rp, {}),
        headerExtra: (0, ox.jsx)(Qx, {
          coins: Px.locatorCoins
        }),
        statusRefused: null === bx || void 0 === bx ? void 0 : bx.locatorNoticeRefused,
        status: (0, ox.jsxs)(ox.Fragment, {
          children: [(0, ox.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: Zx(`${Lx}:locatorKeeperName`)
          }), null !== bx && Zx(`${Lx}:${bx.locatorNoticeKey}`, {
            name: bx.locatorNoticeName
          })]
        }),
        children: [(0, ox.jsx)("div", {
          className: "BoardTiles",
          children: Px.locatorEntries.map((xx => (0, ox.jsxs)(Dx, {
            icon: (0, ox.jsx)(gg, {
              entry: xx
            }),
            name: xx.locatorEntryName,
            selected: xx === Ux,
            locked: !1,
            className: zx()("LocatorTag", {
              Armed: xx.locatorEntryArmed
            }),
            onSelect: () => {
              px.select(xx.locatorEntryId)
            },
            children: [(0, ox.jsx)(Ap, {
              entry: xx
            }), !xx.locatorEntryOwned && (0, ox.jsx)(xg, {
              entry: xx,
              coins: Px.locatorCoins,
              inTile: !0
            })]
          }, xx.locatorEntryId)))
        }), (0, ox.jsx)(Zg, {
          view: gx,
          controller: px,
          entry: Ux
        })]
      })
    }

    function Ug(xx) {
      let {
        loadout: px,
        codex: gx,
        locator: Zx
      } = xx;
      return (0, ox.jsxs)(ox.Fragment, {
        children: [(0, ox.jsx)(Mp, {
          controller: px
        }), (0, ox.jsx)(Rx, {
          controller: gx
        }), (0, ox.jsx)(Pg, {
          controller: Zx
        })]
      })
    }
    var bg = gx(42135);
    class Fg {
      constructor(xx) {
        this.sendMessageToServer = xx, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(xx, px) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, px(), this.notify()
        }), bg.b), this.sendMessageToServer(xx), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    }
    var fg = gx(42237);
    const zg = new Map([
      ["npc_general", Ip],
      ["npc_tentacle_guy", fg]
    ]);

    function kg(xx) {
      const px = zg.get(xx);
      if (void 0 === px) return null;
      const gx = document.createElement("img");
      return gx.src = px, gx.alt = "", gx.draggable = !1, gx.style.imageRendering = "pixelated", gx
    }
    const sg = function() {
      let xx, px = !1,
        gx = null,
        fx = null;
      const zx = [],
        kx = xx => {
          for (const px of zx) px !== xx && px.close();
          (0, Fx.G)()
        },
        sx = xx => {
          xx && (0, Fx.t)()
        },
        ax = new Fg((px => {
          xx.sendMessageToServer(px.messageType, px.data)
        })),
        wx = new Np((xx => {
          bx.m.Ak(wp, xx, !0)
        }), kx, sx, ax),
        Nx = new tx((xx => {
          bx.m.Ak(Wx, xx, !0)
        }), kx, sx),
        lx = new mp((xx => {
          bx.m.Ak(rp, xx, !0)
        }), kx, sx, ax);
      zx.push(wx, Nx, lx);
      return {
        onCreate: px => {
          xx = px, gx = (0, Fx.W)(null, {
            content: (0, Zx.createElement)(Ug, {
              loadout: wx,
              codex: Nx,
              locator: lx
            }),
            onClose: () => {
              for (const xx of zx) xx.close()
            }
          }), fx = (0, Ux.c)(kg)
        },
        onReceivedMessageFromServer: (xx, px) => {
          "containmentLoadout" === xx ? wx.Ls(px) : "containmentLoadoutClose" === xx ? wx.isOpen() && (wx.close(), (0, Fx.p)()) : "containmentCodex" === xx ? Nx.Ls(px) : "containmentLocator" === xx && lx.Ls(px)
        },
        Hs: () => {
          px || Px.e.get("loadingOverlayVisible") || (px = !0, xx.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var xx, px;
          null === (xx = gx) || void 0 === xx || xx(), gx = null, null === (px = fx) || void 0 === px || px(), fx = null;
          for (const gx of zx) gx.dispose();
          ax.dispose()
        }
      }
    }
  },
  43161: (xx, px, gx) => {
    var Zx = {
      "./breach-zero-uncaught.webp": 43163,
      "./breach-zero.webp": 43166,
      "./brood-father-uncaught.webp": 43175,
      "./brood-father.webp": 43182,
      "./carousel-uncaught.webp": 43184,
      "./carousel.webp": 43188,
      "./deadlock-uncaught.webp": 43197,
      "./deadlock.webp": 43199,
      "./doom-warlord-uncaught.webp": 43202,
      "./doom-warlord.webp": 43204,
      "./frost-revenant-uncaught.webp": 43207,
      "./frost-revenant.webp": 43209,
      "./hollow-choir-uncaught.webp": 43213,
      "./hollow-choir.webp": 43215,
      "./magma-warden-uncaught.webp": 43220,
      "./magma-warden.webp": 43223,
      "./patient-zero-uncaught.webp": 43227,
      "./patient-zero.webp": 43234,
      "./siege-engine-uncaught.webp": 43242,
      "./siege-engine.webp": 43248,
      "./warp-stalker-uncaught.webp": 43254,
      "./warp-stalker.webp": 43258
    };

    function Px(xx) {
      var px = Ux(xx);
      return gx(px)
    }

    function Ux(xx) {
      if (!gx.o(Zx, xx)) {
        var px = new Error("Cannot find module '" + xx + "'");
        throw px.code = "MODULE_NOT_FOUND", px
      }
      return Zx[xx]
    }
    Px.keys = function() {
      return Object.keys(Zx)
    }, Px.resolve = Ux, xx.exports = Px, Px.id = 43161
  },
  43163: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  43166: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  43175: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  43182: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  43184: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  43188: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  43197: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  43199: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  43202: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  43204: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  43207: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  43209: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  43213: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  43215: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  43220: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  43223: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  43227: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  43234: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  43242: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  43248: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  43254: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  43258: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);