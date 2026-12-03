export const id = 243;
export const ids = [243];
export const modules = {
  42789: (UU, uU, FU) => {
    var tU = {
      "./breach-zero-uncaught.webp": 42797,
      "./breach-zero.webp": 42806,
      "./brood-father-uncaught.webp": 42810,
      "./brood-father.webp": 42814,
      "./carousel-uncaught.webp": 42818,
      "./carousel.webp": 42820,
      "./deadlock-uncaught.webp": 42825,
      "./deadlock.webp": 42828,
      "./doom-warlord-uncaught.webp": 42833,
      "./doom-warlord.webp": 42842,
      "./frost-revenant-uncaught.webp": 42847,
      "./frost-revenant.webp": 42855,
      "./hollow-choir-uncaught.webp": 42863,
      "./hollow-choir.webp": 42870,
      "./magma-warden-uncaught.webp": 42872,
      "./magma-warden.webp": 42876,
      "./patient-zero-uncaught.webp": 42879,
      "./patient-zero.webp": 42884,
      "./siege-engine-uncaught.webp": 42889,
      "./siege-engine.webp": 42892,
      "./warp-stalker-uncaught.webp": 42896,
      "./warp-stalker.webp": 42899
    };

    function aU(UU) {
      var uU = gU(UU);
      return FU(uU)
    }

    function gU(UU) {
      if (!FU.o(tU, UU)) {
        var uU = new Error("Cannot find module '" + UU + "'");
        throw uU.code = "MODULE_NOT_FOUND", uU
      }
      return tU[UU]
    }
    aU.keys = function() {
      return Object.keys(tU)
    }, aU.resolve = gU, UU.exports = aU, aU.id = 42789
  },
  36780: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1548);

    function pU(UU) {
      let {
        owned: uU,
        total: FU
      } = UU;
      return FU <= 1 ? null : (0, gU.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: FU
        }, ((UU, FU) => (0, gU.jsx)("span", {
          className: aU()("TierPip", {
            Filled: FU < uU
          })
        }, FU)))
      })
    }
  },
  42783: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => AF
    });
    var tU = FU(55);
    var aU = FU(22),
      gU = FU(2537),
      pU = FU(25),
      nU = FU(3919),
      NU = FU(1331),
      dU = FU.n(NU),
      AU = FU(1789),
      oU = FU(1424),
      WU = FU(6043),
      KU = FU(1816),
      xU = FU(1796),
      LU = FU(2539),
      eU = FU(1679),
      bU = FU(2363),
      qU = FU(2453),
      CU = FU(229);
    const vU = FU(42789),
      iU = Object.fromEntries(vU.keys().map((UU => [UU.replace(/^\.\/(.*)\.webp$/, "$1"), vU(UU)]))),
      sU = new Set;

    function GU(UU, uU) {
      const FU = uU ? UU : `${UU}-uncaught`,
        tU = (0, CU.b)(iU, FU);
      return void 0 !== tU || sU.has(FU) || (sU.add(FU), console.warn(`Containment Breach has no mugshot ${FU}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), tU
    }
    var PU = FU(1548);
    const hU = "containmentBreach",
      EU = "Gold Coin";

    function yU(UU) {
      let {
        open: uU,
        onDismiss: FU,
        title: tU,
        className: aU,
        decor: gU,
        headerExtra: pU,
        status: nU,
        statusRefused: NU = !1,
        children: AU
      } = UU;
      const oU = `${aU}Title`;
      return (0, PU.jsx)(WU.c, {
        show: uU,
        close: FU,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, PU.jsxs)("section", {
          className: dU()("ContainmentBoardPanel", aU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": oU,
          children: [gU && (0, PU.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: gU
          }), (0, PU.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, PU.jsx)("h2", {
              id: oU,
              className: "VisuallyHidden",
              children: tU
            }), pU, (0, PU.jsx)(xU.n, {
              onClick: FU
            })]
          }), (0, PU.jsx)("div", {
            className: "BoardBody",
            children: AU
          }), void 0 !== nU && (0, PU.jsx)("footer", {
            className: dU()("BoardStatus", {
              Refused: NU
            }),
            children: nU
          })]
        })
      })
    }

    function cU(UU) {
      let {
        itemName: uU
      } = UU;
      return (0, PU.jsx)(LU.e, {
        itemName: uU,
        amount: 0
      })
    }

    function zU(UU) {
      let {
        anomalyId: uU,
        caught: FU
      } = UU;
      const aU = (0, tU.useRef)(null);
      return (0, KU.d)(aU, !FU), (0, PU.jsx)("span", {
        ref: aU,
        className: dU()("BoardMugshot", {
          Uncaught: !FU
        }),
        children: (0, PU.jsx)("img", {
          src: GU(uU, FU),
          alt: "",
          draggable: !1
        })
      })
    }

    function JU(UU) {
      let {
        itemName: uU,
        amount: FU,
        ld: tU,
        inTile: aU = !1
      } = UU;
      return (0, PU.jsx)(eU.e, {
        delayShow: 200,
        hoverOnly: aU,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, PU.jsx)(ZU, {
          itemName: uU,
          amount: FU,
          ld: tU
        }),
        children: (0, PU.jsxs)("span", {
          className: dU()("BoardChip", {
            Short: void 0 !== tU && tU < FU
          }),
          children: [(0, PU.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, PU.jsx)(cU, {
              itemName: uU
            })
          }), FU.toLocaleString()]
        })
      })
    }
    const SU = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function ZU(UU) {
      var uU;
      let {
        itemName: FU,
        amount: tU,
        ld: aU
      } = UU;
      const {
        t: gU
      } = (0, oU.C)(), pU = (0, qU.g)("itemInfo", (UU => UU[FU])), {
        lore: nU,
        droppedBy: NU
      } = function(UU) {
        if ("string" !== typeof UU) return {
          lore: UU,
          droppedBy: null
        };
        const uU = SU.exec(UU);
        return null === uU ? {
          lore: UU,
          droppedBy: null
        } : {
          lore: "" === uU[1] ? void 0 : uU[1],
          droppedBy: uU[2]
        }
      }(null === pU || void 0 === pU ? void 0 : pU.description);
      return (0, PU.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, PU.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, PU.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, PU.jsx)(cU, {
              itemName: FU
            })
          }), (0, PU.jsx)(bU.c, {
            text: null !== (uU = null === pU || void 0 === pU ? void 0 : pU.displayName) && void 0 !== uU ? uU : FU,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== nU || null !== NU) && (0, PU.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== nU && (0, PU.jsx)(bU.c, {
            text: nU,
            className: "BoardChipTooltipDescription"
          }), null !== NU && (0, PU.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, PU.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: gU(`${hU}:chipDroppedBy`)
            }), NU]
          })]
        }), void 0 !== aU && (0, PU.jsxs)("div", {
          className: dU()("BoardChipTooltipHeld", {
            Short: aU < tU
          }),
          children: [(0, PU.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: gU(`${hU}:chipYouHave`)
          }), (0, PU.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, PU.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: aU.toLocaleString()
            }), ` / ${tU.toLocaleString()}`]
          }), (0, PU.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, PU.jsx)("span", {
              style: {
                width: (tU > 0 ? 100 * Math.min(1, aU / tU) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function jU(UU) {
      let {
        icon: uU,
        name: FU,
        selected: tU,
        locked: aU,
        className: gU,
        buttonRef: pU,
        onSelect: nU,
        children: NU
      } = UU;
      return (0, PU.jsxs)("button", {
        ref: pU,
        type: "button",
        className: dU()("BoardTile", gU, {
          Selected: tU,
          Locked: aU
        }),
        onClick: nU,
        children: [(0, PU.jsx)("span", {
          className: "BoardTileIcon",
          children: uU
        }), (0, PU.jsx)("span", {
          className: "BoardTileName",
          children: FU
        }), NU]
      })
    }

    function QU(UU) {
      let {
        icon: uU,
        name: FU,
        children: tU
      } = UU;
      return (0, PU.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, PU.jsx)("span", {
          className: "BoardDetailIcon",
          children: uU
        }), (0, PU.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, PU.jsx)("h3", {
            children: FU
          }), (0, PU.jsx)("span", {
            className: "BoardDetailStatus",
            children: tU
          })]
        })]
      })
    }

    function rU(UU) {
      let {
        coins: uU,
        children: FU
      } = UU;
      return (0, PU.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, PU.jsx)(JU, {
          itemName: EU,
          amount: uU
        }), FU]
      })
    }
    var IU = FU(41883);
    const kU = "containmentCodexView";
    class BU extends IU.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = UU => {
          this.selectedId = UU, this.emit()
        }
      }
      ro(UU) {
        this.entries = UU.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const MU = {
        codexAnyDifficulty: `${hU}:codexNeedsAny`,
        codexNormalOnly: `${hU}:codexNeedsNormal`,
        codexHardOnly: `${hU}:codexNeedsHard`
      },
      XU = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      RU = {
        codexContained: `${hU}:codexContainedBadge`,
        codexEncountered: `${hU}:codexEncounteredBadge`,
        codexUnidentified: `${hU}:codexUnidentifiedBadge`
      },
      fU = ["94%", "81%", "88%", "46%", "72%"];

    function lU(UU) {
      let {
        entry: uU
      } = UU;
      const {
        t: FU
      } = (0, oU.C)();
      return (0, PU.jsx)("span", {
        className: dU()("BoardBadge", XU[uU.codexEntryState]),
        children: FU(RU[uU.codexEntryState])
      })
    }

    function OU(UU) {
      const {
        t: uU
      } = (0, oU.C)();
      return "codexUnidentified" === UU.codexEntryState ? uU(`${hU}:codexUnidentifiedName`) : UU.codexEntryName
    }

    function TU(UU) {
      let {
        entry: uU
      } = UU;
      return "codexUnidentified" === uU.codexEntryState ? (0, PU.jsx)(cU, {
        itemName: "Book"
      }) : (0, PU.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, PU.jsx)(zU, {
          anomalyId: uU.codexEntryId,
          caught: "codexContained" === uU.codexEntryState
        }), (0, PU.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function HU(UU) {
      let {
        entry: uU,
        selected: FU,
        onSelect: tU
      } = UU;
      const aU = "codexUnidentified" === uU.codexEntryState;
      return (0, PU.jsxs)(jU, {
        icon: (0, PU.jsx)(TU, {
          entry: uU
        }),
        name: OU(uU),
        selected: FU,
        locked: aU,
        className: dU()("CodexFolder", XU[uU.codexEntryState]),
        onSelect: () => {
          tU(uU.codexEntryId)
        },
        children: [!aU && (0, PU.jsx)(lU, {
          entry: uU
        }), aU && (0, PU.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function mU(UU) {
      let {
        count: uU
      } = UU;
      const FU = [];
      for (let tU = Math.min(uU, 25); tU > 0; tU -= 5) FU.push(Math.min(tU, 5));
      return (0, PU.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: FU.map(((UU, uU) => (0, PU.jsx)("span", {
          className: dU()("CodexTallyGroup", {
            Gate: 5 === UU
          }),
          children: Array.from({
            length: Math.min(UU, 4)
          }, ((UU, uU) => (0, PU.jsx)("span", {
            className: "CodexTallyMark"
          }, uU)))
        }, uU)))
      })
    }

    function wU(UU) {
      let {
        contained: uU,
        total: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)();
      return (0, PU.jsxs)("div", {
        className: "CodexProgress",
        children: [tU(`${hU}:codexProgress`, {
          contained: String(uU),
          total: String(FU)
        }), (0, PU.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, PU.jsx)("span", {
            style: {
              width: uU / FU * 100 + "%"
            }
          })
        })]
      })
    }

    function YU(UU) {
      let {
        entry: uU,
        fileNumber: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)(), aU = "codexContained" === uU.codexEntryState;
      return (0, PU.jsx)("section", {
        className: "BoardDetail",
        children: (0, PU.jsxs)("article", {
          className: dU()("CodexDossier", XU[uU.codexEntryState]),
          children: [(0, PU.jsx)("span", {
            className: "CodexFileNumber",
            children: tU(`${hU}:codexFileNumber`, {
              number: String(FU).padStart(3, "0")
            })
          }), (0, PU.jsx)(QU, {
            icon: (0, PU.jsx)(TU, {
              entry: uU
            }),
            name: OU(uU),
            children: (0, PU.jsx)(lU, {
              entry: uU
            })
          }), aU && (0, PU.jsxs)(PU.Fragment, {
            children: [(0, PU.jsx)("p", {
              className: "BoardDescription",
              children: uU.codexEntryLore
            }), (0, PU.jsxs)("p", {
              className: "CodexTally",
              children: [tU(`${hU}:codexContainments`, {
                count: String(uU.codexEntryContainedCount)
              }), (0, PU.jsx)(mU, {
                count: uU.codexEntryContainedCount
              })]
            }), (0, PU.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: tU(`${hU}:codexContainedBadge`)
            })]
          }), !aU && (0, PU.jsxs)(PU.Fragment, {
            children: [(0, PU.jsxs)("div", {
              className: "CodexRedaction",
              children: [fU.map((UU => (0, PU.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: UU
                }
              }, UU))), (0, PU.jsx)("p", {
                className: "CodexRedacted",
                children: tU(`${hU}:codexRedacted`)
              })]
            }), "" !== uU.codexEntryHint && (0, PU.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, PU.jsx)("h4", {
                children: tU(`${hU}:codexHintLabel`)
              }), (0, PU.jsx)("p", {
                children: uU.codexEntryHint
              })]
            }), (0, PU.jsx)("p", {
              className: "CodexClearance",
              children: tU(MU[uU.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function VU(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, AU.h)(kU, uU.getSnapshot()),
        {
          t: tU
        } = (0, oU.C)();
      if (0 === FU.entries.length) return null;
      const aU = FU.entries.find((UU => UU.codexEntryId === FU.selectedId)),
        gU = FU.entries.filter((UU => "codexContained" === UU.codexEntryState)).length,
        pU = FU.entries.map((UU => UU.codexEntryId)).sort().indexOf(aU.codexEntryId) + 1;
      return (0, PU.jsxs)(yU, {
        open: FU.open,
        onDismiss: uU.dismiss,
        title: tU(`${hU}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, PU.jsx)(wU, {
          contained: gU,
          total: FU.entries.length
        }),
        children: [(0, PU.jsx)("div", {
          className: "BoardTiles",
          children: FU.entries.map((UU => (0, PU.jsx)(HU, {
            entry: UU,
            selected: UU === aU,
            onSelect: uU.select
          }, UU.codexEntryId)))
        }), (0, PU.jsx)(YU, {
          entry: aU,
          fileNumber: pU
        })]
      })
    }
    var DU = FU(384),
      Uu = FU(36780);
    class uu extends IU.c {
      constructor(UU, uU, FU, tU, aU, gU) {
        super(UU, uU, FU), this.requests = tU, this.toRequest = aU, this.predict = gU, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = UU => {
          this.selectedId = UU, this.emit()
        }, this.act = (UU, uU) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(UU, uU), this.rollBack)) return;
          const FU = this.predict(this.board, UU, uU);
          null !== FU && (this.board = FU.board, this.notice = FU.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = tU.subscribe((() => {
          this.emit()
        }))
      }
      ro(UU) {
        const uU = this.messageOpens(UU);
        if (uU && this.open) return this.board === this.confirmed && (this.board = UU), this.confirmed = UU, void this.emit();
        this.board = UU, this.confirmed = UU;
        const FU = this.requests.settle();
        if (uU) return this.notice = null, this.selectedId = this.openingSelection(UU), void this.show();
        const tU = this.messageNotice(UU);
        (null !== tU || FU) && (this.notice = tU), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Fu(UU, uU) {
      return UU.loadoutCoins >= uU.loadoutCostCoins && uU.loadoutCostParts.every((uU => function(UU, uU) {
        return tu(UU, uU).loadoutHeldPartAmount
      }(UU, uU.loadoutPartCurrency) >= uU.loadoutPartAmount))
    }

    function tu(UU, uU) {
      return UU.loadoutHeldParts.find((UU => UU.loadoutHeldPartCurrency === uU))
    }

    function au(UU, uU) {
      return UU.loadoutSlots.find((UU => UU.loadoutSlotKind === uU))
    }

    function gu(UU) {
      return UU.loadoutPerks.filter((UU => UU.loadoutPerkEquipped)).length >= UU.loadoutMaxPerks
    }

    function pu(UU, uU, FU) {
      for (const aU of UU.loadoutSlots) {
        const tU = aU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === FU));
        if (tU) return "loadoutArmour" === aU.loadoutSlotKind ? Nu(UU, aU, tU, uU) : nu(UU, aU, tU, uU)
      }
      const tU = UU.loadoutPerks.find((UU => UU.loadoutPerkId === FU));
      return tU ? function(UU, uU, FU) {
        const tU = uU.loadoutPerkOwned,
          aU = uU.loadoutPerkEquipped,
          gU = uU.loadoutPerkName,
          pU = gu(UU);
        if ("loadoutUnlock" === FU) {
          if (tU || !Fu(UU, uU.loadoutPerkCost)) return null;
          const FU = {
            ...uU,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !pU
          };
          return {
            board: Au(ou(UU, uU.loadoutPerkCost), FU),
            notice: Wu(pU ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", gU)
          }
        }
        if ("loadoutUpgrade" === FU || !tU || "loadoutEquip" === FU === aU || !aU && pU) return null;
        return {
          board: Au(UU, {
            ...uU,
            loadoutPerkEquipped: !aU
          }),
          notice: Wu(aU ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", gU)
        }
      }(UU, tU, uU) : null
    }

    function nu(UU, uU, FU, tU) {
      const aU = FU.loadoutOptionOwnedTier,
        gU = FU.loadoutOptionName;
      if ("loadoutEquip" === tU) return 0 === aU ? null : {
        board: du(UU, uU, FU.loadoutOptionId, null),
        notice: Wu("loadoutNoticeEquipped", gU)
      };
      const pU = "loadoutUnlock" === tU;
      if (pU && 0 !== aU || "loadoutUpgrade" === tU && (0 === aU || aU >= FU.loadoutOptionTiers.length) || "loadoutUnequip" === tU) return null;
      const nU = FU.loadoutOptionTiers[aU].loadoutTierCost;
      if (!Fu(UU, nU)) return null;
      const NU = {
          ...FU,
          loadoutOptionOwnedTier: aU + 1
        },
        dU = pU ? FU.loadoutOptionId : uU.loadoutSlotEquippedId;
      return {
        board: du(ou(UU, nU), uU, dU, NU),
        notice: pU ? Wu("loadoutNoticeUnlocked", gU) : Wu("loadoutNoticeUpgraded", gU, aU + 1)
      }
    }

    function Nu(UU, uU, FU, tU) {
      const aU = FU.loadoutOptionOwnedTier > 0,
        gU = FU.loadoutOptionName;
      if ("loadoutEquip" === tU && aU) return {
        board: du(UU, uU, FU.loadoutOptionId, null),
        notice: Wu("loadoutNoticeEquipped", gU)
      };
      const pU = FU.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== tU || aU || !Fu(UU, pU) ? null : {
        board: du(ou(UU, pU), uU, FU.loadoutOptionId, {
          ...FU,
          loadoutOptionOwnedTier: 1
        }),
        notice: Wu("loadoutNoticeUnlocked", gU)
      }
    }

    function du(UU, uU, FU, tU) {
      const aU = {
        ...uU,
        loadoutSlotEquippedId: FU,
        loadoutSlotOptions: uU.loadoutSlotOptions.map((UU => null !== tU && UU.loadoutOptionId === tU.loadoutOptionId ? tU : UU))
      };
      return {
        ...UU,
        loadoutSlots: UU.loadoutSlots.map((UU => UU === uU ? aU : UU))
      }
    }

    function Au(UU, uU) {
      return {
        ...UU,
        loadoutPerks: UU.loadoutPerks.map((UU => UU.loadoutPerkId === uU.loadoutPerkId ? uU : UU))
      }
    }

    function ou(UU, uU) {
      return {
        ...UU,
        loadoutCoins: UU.loadoutCoins - uU.loadoutCostCoins,
        loadoutHeldParts: UU.loadoutHeldParts.map((UU => {
          const FU = uU.loadoutCostParts.find((uU => uU.loadoutPartCurrency === UU.loadoutHeldPartCurrency));
          return FU ? {
            ...UU,
            loadoutHeldPartAmount: UU.loadoutHeldPartAmount - FU.loadoutPartAmount
          } : UU
        }))
      }
    }

    function Wu(UU, uU) {
      return {
        loadoutNoticeKey: UU,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: uU,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Ku = "containmentLoadoutView";
    class xu extends uu {
      constructor(UU, uU, FU, tU) {
        super(UU, uU, FU, tU, ((UU, uU) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: UU,
            loadoutOptionId: uU
          }
        })), pu), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = UU => {
          this.slot = UU, this.selectedId = Lu(this.board, UU), this.emit()
        }
      }
      messageOpens(UU) {
        return UU.loadoutMessageOpens
      }
      messageNotice(UU) {
        return UU.loadoutNotice
      }
      openingSelection(UU) {
        return Lu(UU, this.slot)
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

    function Lu(UU, uU) {
      if ("loadoutPerks" === uU) {
        var FU;
        const uU = UU.loadoutPerks;
        return (null !== (FU = uU.find((UU => UU.loadoutPerkEquipped))) && void 0 !== FU ? FU : uU[0]).loadoutPerkId
      }
      return au(UU, uU).loadoutSlotEquippedId
    }
    const eu = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var bu = FU(40196),
      qu = FU(1530);
    const Cu = {
        loadoutPrimary: `${hU}:loadoutSlotPrimary`,
        loadoutSecondary: `${hU}:loadoutSlotSecondary`,
        loadoutOffensive: `${hU}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${hU}:loadoutSlotSelfHelp`,
        loadoutArmour: `${hU}:loadoutSlotArmour`,
        loadoutPerks: `${hU}:loadoutSlotPerks`
      },
      vu = {
        section: "right",
        hK: "bottom",
        act: "top"
      },
      iu = (0, tU.createContext)({
        step: null,
        targetRef: () => {}
      });

    function su() {
      const {
        step: UU,
        targetRef: uU
      } = (0, tU.useContext)(iu);
      return (FU, tU) => (null === UU || void 0 === UU ? void 0 : UU.kind) === FU && UU.id === tU ? uU : void 0
    }

    function Gu(UU, uU) {
      const FU = uU.loadoutTargetId;
      if ("loadoutPerks" === uU.loadoutTargetSection) {
        const uU = UU.loadoutPerks.find((UU => UU.loadoutPerkId === FU));
        return {
          name: uU.loadoutPerkName,
          owned: uU.loadoutPerkOwned,
          equipped: uU.loadoutPerkEquipped
        }
      }
      const tU = au(UU, uU.loadoutTargetSection),
        aU = tU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === FU));
      return {
        name: aU.loadoutOptionName,
        owned: aU.loadoutOptionOwnedTier > 0,
        equipped: tU.loadoutSlotEquippedId === FU
      }
    }

    function Pu(UU, uU, FU, tU) {
      const [aU, gU] = UU(`${hU}:${uU}`, {
        [FU]: "\x01"
      }).split("\x01");
      return (0, PU.jsxs)(PU.Fragment, {
        children: [aU, (0, PU.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: tU
        }), gU]
      })
    }

    function hu(UU) {
      let {
        view: uU,
        onDismiss: FU,
        children: aU
      } = UU;
      const {
        t: gU
      } = (0, oU.C)(), pU = uU.loadout, nU = uU.open ? pU.loadoutWalkthrough.map((UU => ({
        target: UU,
        info: Gu(pU, UU)
      }))).find((UU => {
        let {
          info: uU
        } = UU;
        return !uU.equipped
      })) : void 0;
      let NU = null,
        dU = null;
      if (void 0 !== nU) {
        const {
          target: UU,
          info: FU
        } = nU;
        uU.slot !== UU.loadoutTargetSection ? (NU = {
          kind: "section",
          id: UU.loadoutTargetSection
        }, dU = Pu(gU, "loadoutWalkthroughSection", "section", gU(Cu[UU.loadoutTargetSection]))) : uU.selectedId !== UU.loadoutTargetId ? (NU = {
          kind: "hK",
          id: UU.loadoutTargetId
        }, dU = Pu(gU, "loadoutWalkthroughPick", "name", FU.name)) : (NU = {
          kind: "act",
          id: UU.loadoutTargetId
        }, dU = Pu(gU, FU.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", FU.name))
      }
      const AU = null === NU ? null : function(UU) {
          return `${UU.kind}:${UU.id}`
        }(NU),
        [WU, KU] = (0, tU.useState)(null),
        xU = (0, tU.useCallback)((UU => {
          KU((uU => null !== UU ? {
            key: AU,
            node: UU
          } : (null === uU || void 0 === uU ? void 0 : uU.key) === AU ? null : uU))
        }), [AU]),
        LU = null !== AU && (null === WU || void 0 === WU ? void 0 : WU.key) === AU ? WU.node : null;
      return (0, PU.jsxs)(iu.Provider, {
        value: {
          step: NU,
          targetRef: xU
        },
        children: [aU, null !== NU && null !== LU && (0, PU.jsx)(Eu, {
          target: LU,
          placement: vu[NU.kind],
          onDismiss: FU,
          children: dU
        }, AU)]
      })
    }

    function Eu(UU) {
      let {
        target: uU,
        placement: FU,
        onDismiss: aU,
        children: gU
      } = UU;
      const {
        t: pU
      } = (0, oU.C)(), nU = (0, tU.useRef)(uU);
      return nU.current = uU, (0, qu.v)("popup", nU, aU), (0, PU.jsxs)(bu.g, {
        target: uU,
        placement: FU,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, PU.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, PU.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: eu,
            alt: "",
            draggable: !1
          }), (0, PU.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: pU(`${hU}:operatorName`)
          }), (0, PU.jsx)(xU.n, {
            onClick: aU,
            ariaLabel: pU(`${hU}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, PU.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: gU
        })]
      })
    }
    const yu = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function cu(UU) {
      let {
        cost: uU,
        loadout: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)();
      return uU.loadoutCostCoins <= 0 && 0 === uU.loadoutCostParts.length ? (0, PU.jsx)("span", {
        className: "LoadoutCost",
        children: tU(`${hU}:loadoutFree`)
      }) : (0, PU.jsxs)("span", {
        className: "LoadoutCost",
        children: [uU.loadoutCostCoins > 0 && (0, PU.jsx)(JU, {
          itemName: EU,
          amount: uU.loadoutCostCoins,
          ld: FU.loadoutCoins
        }), uU.loadoutCostParts.map((UU => {
          const uU = tu(FU, UU.loadoutPartCurrency);
          return (0, PU.jsx)(JU, {
            itemName: uU.loadoutHeldPartItem,
            amount: UU.loadoutPartAmount,
            ld: uU.loadoutHeldPartAmount
          }, UU.loadoutPartCurrency)
        }))]
      })
    }
    const zu = {
      loadoutStatFireRate: `${hU}:loadoutUnitPerMinute`,
      loadoutStatReload: `${hU}:loadoutUnitSeconds`,
      loadoutStatResupply: `${hU}:loadoutUnitSeconds`
    };

    function Ju(UU) {
      return "loadoutStatPotency" === UU.loadoutStatKind ? (0, DU.P)(UU.loadoutStatValue) : String(UU.loadoutStatValue)
    }

    function Su(UU) {
      var uU;
      let {
        option: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)(), aU = FU.loadoutOptionTiers, gU = null === (uU = aU[0]) || void 0 === uU ? void 0 : uU.loadoutTierStats.map((UU => UU.loadoutStatKind));
      if (!gU || 0 === gU.length) return null;
      const pU = FU.loadoutOptionOwnedTier,
        nU = (UU, uU) => {
          var FU;
          return null === (FU = aU[UU]) || void 0 === FU ? void 0 : FU.loadoutTierStats.find((UU => UU.loadoutStatKind === uU))
        };
      return (0, PU.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, PU.jsx)("thead", {
          children: (0, PU.jsxs)("tr", {
            children: [(0, PU.jsx)("th", {}), aU.map(((UU, uU) => (0, PU.jsx)("th", {
              className: dU()({
                Current: uU + 1 === pU,
                Next: uU === pU
              }),
              children: tU(`${hU}:loadoutTier`, {
                tier: (0, DU.P)(uU + 1)
              })
            }, uU)))]
          })
        }), (0, PU.jsx)("tbody", {
          children: gU.map((UU => {
            const uU = zu[UU];
            return (0, PU.jsxs)("tr", {
              children: [(0, PU.jsxs)("th", {
                scope: "row",
                children: [tU(`${hU}:${UU}`), uU && (0, PU.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: tU(uU)
                })]
              }), aU.map(((uU, FU) => {
                const tU = nU(FU, UU),
                  aU = FU > 0 ? nU(FU - 1, UU) : void 0,
                  gU = tU && aU ? tU.loadoutStatValue - aU.loadoutStatValue : 0,
                  NU = yu.has(UU) ? gU < 0 : gU > 0,
                  AU = FU === pU;
                return (0, PU.jsxs)("td", {
                  className: dU()({
                    Current: FU + 1 === pU,
                    Next: AU,
                    Gain: NU,
                    Owned: FU < pU
                  }),
                  children: [AU && NU && (0, PU.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: gU < 0 ? "\u25bc" : "\u25b2"
                  }), tU ? Ju(tU) : "-"]
                }, FU)
              }))]
            }, UU)
          }))
        })]
      })
    }

    function Zu(UU) {
      let {
        view: uU,
        controller: FU,
        slot: tU,
        option: aU
      } = UU;
      const {
        t: gU
      } = (0, oU.C)(), pU = uU.loadout, nU = aU.loadoutOptionOwnedTier, NU = aU.loadoutOptionTiers.length, dU = tU.loadoutSlotEquippedId === aU.loadoutOptionId, AU = nU < NU ? aU.loadoutOptionTiers[nU].loadoutTierCost : null, WU = null !== AU && Fu(pU, AU), KU = aU.loadoutOptionId, LU = su();
      return (0, PU.jsxs)(PU.Fragment, {
        children: [(0, PU.jsx)(Qu, {
          icon: aU.loadoutOptionIcon,
          name: aU.loadoutOptionName,
          status: 0 === nU ? gU(`${hU}:loadoutLocked`) : NU > 1 ? gU(`${hU}:loadoutTier`, {
            tier: (0, DU.P)(nU)
          }) : null,
          locked: 0 === nU,
          equipped: dU
        }), (0, PU.jsx)("p", {
          className: "BoardDescription",
          children: aU.loadoutOptionDescription
        }), (0, PU.jsx)(Su, {
          option: aU
        }), (0, PU.jsxs)("div", {
          ref: LU("act", KU),
          className: "BoardActions",
          children: [null !== AU && (0, PU.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, PU.jsx)(cu, {
              cost: AU,
              loadout: pU
            }), (0, PU.jsx)(xU.r, {
              disabled: !WU || uU.pending,
              onClick: () => {
                FU.act(0 === nU ? "loadoutUnlock" : "loadoutUpgrade", KU)
              },
              children: 0 === nU ? gU(`${hU}:loadoutUnlock`) : gU(`${hU}:loadoutUpgrade`, {
                tier: (0, DU.P)(nU + 1)
              })
            })]
          }), null === AU && NU > 1 && (0, PU.jsx)("span", {
            className: "BoardHint",
            children: gU(`${hU}:loadoutMaxed`)
          }), nU > 0 && !dU && (0, PU.jsx)(xU.f, {
            disabled: uU.pending,
            onClick: () => {
              FU.act("loadoutEquip", KU)
            },
            children: gU(`${hU}:loadoutEquip`)
          })]
        })]
      })
    }

    function ju(UU) {
      let {
        view: uU,
        controller: FU,
        perk: tU
      } = UU;
      const {
        t: aU
      } = (0, oU.C)(), gU = uU.loadout, pU = gu(gU), nU = tU.loadoutPerkId, NU = su();
      return (0, PU.jsxs)(PU.Fragment, {
        children: [(0, PU.jsx)(Qu, {
          icon: tU.loadoutPerkIcon,
          name: tU.loadoutPerkName,
          status: tU.loadoutPerkOwned ? null : aU(`${hU}:loadoutLocked`),
          locked: !tU.loadoutPerkOwned,
          equipped: tU.loadoutPerkEquipped
        }), (0, PU.jsx)("p", {
          className: "BoardDescription",
          children: tU.loadoutPerkDescription
        }), (0, PU.jsxs)("div", {
          ref: NU("act", nU),
          className: "BoardActions",
          children: [!tU.loadoutPerkOwned && (0, PU.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, PU.jsx)(cu, {
              cost: tU.loadoutPerkCost,
              loadout: gU
            }), (0, PU.jsx)(xU.r, {
              disabled: !Fu(gU, tU.loadoutPerkCost) || uU.pending,
              onClick: () => {
                FU.act("loadoutUnlock", nU)
              },
              children: aU(`${hU}:loadoutUnlock`)
            })]
          }), tU.loadoutPerkOwned && !tU.loadoutPerkEquipped && (0, PU.jsx)(xU.f, {
            disabled: pU || uU.pending,
            onClick: () => {
              FU.act("loadoutEquip", nU)
            },
            children: aU(`${hU}:loadoutEquip`)
          }), tU.loadoutPerkOwned && !tU.loadoutPerkEquipped && pU && (0, PU.jsx)("span", {
            className: "BoardHint",
            children: aU(`${hU}:loadoutSocketsFullHint`)
          }), tU.loadoutPerkEquipped && (0, PU.jsx)(xU.bb, {
            disabled: uU.pending,
            onClick: () => {
              FU.act("loadoutUnequip", nU)
            },
            children: aU(`${hU}:loadoutUnequip`)
          })]
        })]
      })
    }

    function Qu(UU) {
      let {
        icon: uU,
        name: FU,
        status: tU,
        locked: aU,
        equipped: gU
      } = UU;
      const {
        t: pU
      } = (0, oU.C)();
      return (0, PU.jsxs)(QU, {
        icon: (0, PU.jsx)(cU, {
          itemName: uU
        }),
        name: FU,
        children: [null !== tU && (0, PU.jsx)("span", {
          className: dU()("LoadoutStatusText", {
            Locked: aU
          }),
          children: tU
        }), gU && (0, PU.jsx)("span", {
          className: "BoardBadge",
          children: pU(`${hU}:loadoutEquippedBadge`)
        })]
      })
    }

    function ru(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const tU = uU.loadout;
      if ("loadoutPerks" === uU.slot) {
        const UU = tU.loadoutPerks.find((UU => UU.loadoutPerkId === uU.selectedId));
        return (0, PU.jsx)("section", {
          className: "BoardDetail",
          children: UU && (0, PU.jsx)(ju, {
            view: uU,
            controller: FU,
            perk: UU
          })
        })
      }
      const aU = au(tU, uU.slot),
        gU = aU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === uU.selectedId));
      return (0, PU.jsx)("section", {
        className: "BoardDetail",
        children: gU && (0, PU.jsx)(Zu, {
          view: uU,
          controller: FU,
          slot: aU,
          option: gU
        })
      })
    }

    function Iu(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)(), aU = uU.loadout, gU = su();
      return (0, PU.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": tU(`${hU}:loadoutKit`),
        children: [aU.loadoutSlots.map((UU => {
          const aU = UU.loadoutSlotOptions.find((uU => uU.loadoutOptionId === UU.loadoutSlotEquippedId));
          return (0, PU.jsxs)("button", {
            ref: gU("section", UU.loadoutSlotKind),
            type: "button",
            className: dU()("LoadoutKitSlot", {
              Selected: uU.slot === UU.loadoutSlotKind
            }),
            onClick: () => {
              FU.selectSlot(UU.loadoutSlotKind)
            },
            children: [(0, PU.jsx)("span", {
              className: "LoadoutKitIcon",
              children: aU && (0, PU.jsx)(cU, {
                itemName: aU.loadoutOptionIcon
              })
            }), (0, PU.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, PU.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, PU.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: tU(Cu[UU.loadoutSlotKind])
                }), aU && (0, PU.jsx)(Uu.b, {
                  owned: aU.loadoutOptionOwnedTier,
                  total: aU.loadoutOptionTiers.length
                })]
              }), (0, PU.jsx)("span", {
                className: "LoadoutKitName",
                children: null === aU || void 0 === aU ? void 0 : aU.loadoutOptionName
              })]
            })]
          }, UU.loadoutSlotKind)
        })), (0, PU.jsx)(ku, {
          view: uU,
          controller: FU
        })]
      })
    }

    function ku(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)(), aU = uU.loadout, gU = aU.loadoutPerks.filter((UU => UU.loadoutPerkEquipped)), pU = su();
      return (0, PU.jsxs)("button", {
        ref: pU("section", "loadoutPerks"),
        type: "button",
        className: dU()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === uU.slot
        }),
        onClick: () => {
          FU.selectSlot("loadoutPerks")
        },
        children: [(0, PU.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, PU.jsx)("span", {
            className: "LoadoutKitLabel",
            children: tU(Cu.loadoutPerks)
          }), (0, PU.jsx)("span", {
            className: "LoadoutPerkCount",
            children: tU(`${hU}:loadoutPerkCount`, {
              equipped: String(gU.length),
              max: String(aU.loadoutMaxPerks)
            })
          })]
        }), (0, PU.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: aU.loadoutMaxPerks
          }, ((UU, uU) => {
            const FU = gU[uU];
            return (0, PU.jsxs)("span", {
              className: dU()("LoadoutSocket", {
                Filled: FU,
                Empty: !FU
              }),
              children: [(0, PU.jsx)("span", {
                className: "LoadoutSocketWell",
                children: FU && (0, PU.jsx)(cU, {
                  itemName: FU.loadoutPerkIcon
                })
              }), (0, PU.jsx)("span", {
                className: "LoadoutSocketName",
                children: FU ? FU.loadoutPerkName : tU(`${hU}:loadoutPerkSocketEmpty`)
              })]
            }, uU)
          }))
        })]
      })
    }

    function Bu(UU) {
      let {
        icon: uU,
        name: FU,
        selected: tU,
        equipped: aU,
        locked: gU,
        ownedTier: pU,
        tiers: nU,
        buttonRef: NU,
        onSelect: dU
      } = UU;
      const {
        t: AU
      } = (0, oU.C)();
      return (0, PU.jsxs)(jU, {
        icon: (0, PU.jsx)(cU, {
          itemName: uU
        }),
        name: FU,
        selected: tU,
        locked: gU,
        buttonRef: NU,
        onSelect: dU,
        children: [aU && (0, PU.jsx)("span", {
          className: "BoardBadge",
          children: AU(`${hU}:loadoutEquippedBadge`)
        }), gU && (0, PU.jsx)("span", {
          className: "BoardBadge Muted",
          children: AU(`${hU}:loadoutLocked`)
        }), !gU && (0, PU.jsx)(Uu.b, {
          owned: pU,
          total: nU
        })]
      })
    }

    function Mu(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const tU = uU.loadout,
        aU = su();
      if ("loadoutPerks" === uU.slot) return (0, PU.jsx)("div", {
        className: "BoardTiles",
        children: tU.loadoutPerks.map((UU => (0, PU.jsx)(Bu, {
          icon: UU.loadoutPerkIcon,
          name: UU.loadoutPerkName,
          selected: uU.selectedId === UU.loadoutPerkId,
          equipped: UU.loadoutPerkEquipped,
          locked: !UU.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: aU("hK", UU.loadoutPerkId),
          onSelect: () => {
            FU.select(UU.loadoutPerkId)
          }
        }, UU.loadoutPerkId)))
      });
      const gU = au(tU, uU.slot);
      return (0, PU.jsx)("div", {
        className: "BoardTiles",
        children: gU.loadoutSlotOptions.map((UU => (0, PU.jsx)(Bu, {
          icon: UU.loadoutOptionIcon,
          name: UU.loadoutOptionName,
          selected: uU.selectedId === UU.loadoutOptionId,
          equipped: gU.loadoutSlotEquippedId === UU.loadoutOptionId,
          locked: 0 === UU.loadoutOptionOwnedTier,
          ownedTier: UU.loadoutOptionOwnedTier,
          tiers: UU.loadoutOptionTiers.length,
          buttonRef: aU("hK", UU.loadoutOptionId),
          onSelect: () => {
            FU.select(UU.loadoutOptionId)
          }
        }, UU.loadoutOptionId)))
      })
    }

    function Xu(UU) {
      let {
        loadout: uU
      } = UU;
      return (0, PU.jsx)(rU, {
        coins: uU.loadoutCoins,
        children: uU.loadoutHeldParts.filter((UU => UU.loadoutHeldPartAmount > 0)).map((UU => (0, PU.jsx)(JU, {
          itemName: UU.loadoutHeldPartItem,
          amount: UU.loadoutHeldPartAmount
        }, UU.loadoutHeldPartCurrency)))
      })
    }

    function Ru(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, AU.h)(Ku, uU.getSnapshot()),
        {
          t: tU
        } = (0, oU.C)();
      if (null === FU.loadout) return null;
      const aU = FU.notice;
      return (0, PU.jsx)(hu, {
        view: FU,
        onDismiss: uU.dismiss,
        children: (0, PU.jsxs)(yU, {
          open: FU.open,
          onDismiss: uU.dismiss,
          title: tU(`${hU}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, PU.jsx)(Xu, {
            loadout: FU.loadout
          }),
          statusRefused: null === aU || void 0 === aU ? void 0 : aU.loadoutNoticeRefused,
          status: (0, PU.jsxs)(PU.Fragment, {
            children: [(0, PU.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: tU(`${hU}:loadoutRadioBadge`)
            }), null !== aU && tU(`${hU}:${aU.loadoutNoticeKey}`, {
              name: aU.loadoutNoticeName,
              tier: (0, DU.P)(aU.loadoutNoticeTier),
              max: String(FU.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, PU.jsx)(Iu, {
            view: FU,
            controller: uU
          }), (0, PU.jsx)(Mu, {
            view: FU,
            controller: uU
          }), (0, PU.jsx)(ru, {
            view: FU,
            controller: uU
          })]
        })
      })
    }

    function fu(UU, uU, FU) {
      const tU = UU.locatorEntries.find((UU => UU.locatorEntryId === FU));
      if (!tU) return null;
      const aU = tU.locatorEntryName;
      if ("locatorDisarm" === uU) return tU.locatorEntryArmed ? {
        board: lu(UU, null),
        notice: Ou("locatorNoticeDisarmed", aU)
      } : null;
      if ("locatorArm" === uU) return tU.locatorEntryOwned && !tU.locatorEntryArmed ? {
        board: lu(UU, FU),
        notice: Ou("locatorNoticeArmed", aU)
      } : null;
      if (tU.locatorEntryOwned || UU.locatorCoins < tU.locatorEntryPrice) return null;
      const gU = lu({
        ...UU,
        locatorCoins: UU.locatorCoins - tU.locatorEntryPrice
      }, FU);
      return {
        board: {
          ...gU,
          locatorEntries: gU.locatorEntries.map((UU => UU.locatorEntryId === FU ? {
            ...UU,
            locatorEntryOwned: !0
          } : UU))
        },
        notice: Ou("locatorNoticeBought", aU)
      }
    }

    function lu(UU, uU) {
      return {
        ...UU,
        locatorEntries: UU.locatorEntries.map((UU => {
          const FU = UU.locatorEntryId === uU;
          return UU.locatorEntryArmed === FU ? UU : {
            ...UU,
            locatorEntryArmed: FU
          }
        }))
      }
    }

    function Ou(UU, uU) {
      return {
        locatorNoticeKey: UU,
        locatorNoticeRefused: !1,
        locatorNoticeName: uU
      }
    }
    const Tu = "containmentLocatorView";
    class Hu extends uu {
      constructor(UU, uU, FU, tU) {
        super(UU, uU, FU, tU, ((UU, uU) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: UU,
            locatorAnomalyId: uU
          }
        })), fu), this.snapshot = this.buildSnapshot()
      }
      messageOpens(UU) {
        return UU.locatorMessageOpens
      }
      messageNotice(UU) {
        return UU.locatorNotice
      }
      openingSelection(UU) {
        var uU;
        const FU = UU.locatorEntries;
        return (null !== (uU = FU.find((UU => UU.locatorEntryArmed))) && void 0 !== uU ? uU : FU[0]).locatorEntryId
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
    const mu = {
        locatorContained: `${hU}:locatorFlavourContained`,
        locatorEncountered: `${hU}:locatorFlavourEncountered`,
        locatorUnseen: `${hU}:locatorFlavourUnseen`
      },
      wu = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${hU}:locatorAttunedNormal`,
        codexHardOnly: `${hU}:locatorAttunedHard`
      };

    function Yu() {
      return (0, PU.jsx)(PU.Fragment, {
        children: Array.from({
          length: 5
        }, ((UU, uU) => (0, PU.jsx)("span", {
          className: "LocatorFly",
          children: (0, PU.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, uU)))
      })
    }

    function Vu(UU) {
      let {
        entry: uU
      } = UU;
      const {
        t: FU
      } = (0, oU.C)();
      return uU.locatorEntryArmed ? (0, PU.jsx)("span", {
        className: "BoardBadge Armed",
        children: FU(`${hU}:locatorArmedBadge`)
      }) : uU.locatorEntryOwned ? (0, PU.jsx)("span", {
        className: "BoardBadge",
        children: FU(`${hU}:locatorOwnedBadge`)
      }) : null
    }

    function Du(UU) {
      let {
        entry: uU,
        coins: FU,
        inTile: tU = !1
      } = UU;
      return (0, PU.jsx)(JU, {
        itemName: EU,
        amount: uU.locatorEntryPrice,
        ld: FU,
        inTile: tU
      })
    }

    function UF(UU) {
      let {
        view: uU,
        controller: FU,
        entry: tU
      } = UU;
      const {
        t: aU
      } = (0, oU.C)(), gU = tU.locatorEntryId, pU = uU.locators.locatorEntries.find((UU => UU.locatorEntryArmed && UU !== tU));
      return (0, PU.jsxs)("div", {
        className: "BoardActions",
        children: [tU.locatorEntryArmed && (0, PU.jsx)(xU.bb, {
          disabled: uU.pending,
          onClick: () => {
            FU.act("locatorDisarm", gU)
          },
          children: aU(`${hU}:locatorDisarm`)
        }), tU.locatorEntryOwned && !tU.locatorEntryArmed && (0, PU.jsx)(xU.f, {
          disabled: uU.pending,
          onClick: () => {
            FU.act("locatorArm", gU)
          },
          children: aU(`${hU}:locatorArm`)
        }), !tU.locatorEntryOwned && (0, PU.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, PU.jsx)(Du, {
            entry: tU,
            coins: uU.locators.locatorCoins
          }), (0, PU.jsx)(xU.r, {
            disabled: uU.locators.locatorCoins < tU.locatorEntryPrice || uU.pending,
            onClick: () => {
              FU.act("locatorBuy", gU)
            },
            children: aU(`${hU}:locatorBuy`)
          })]
        }), pU && !tU.locatorEntryArmed && (0, PU.jsx)("span", {
          className: "BoardHint",
          children: aU(`${hU}:locatorReplacesHint`, {
            name: pU.locatorEntryName
          })
        })]
      })
    }

    function uF(UU) {
      let {
        entry: uU
      } = UU;
      return "locatorUnseen" === uU.locatorEntryStanding ? (0, PU.jsx)(cU, {
        itemName: "Compass"
      }) : (0, PU.jsx)(zU, {
        anomalyId: uU.locatorEntryId,
        caught: "locatorContained" === uU.locatorEntryStanding
      })
    }

    function FF(UU) {
      let {
        view: uU,
        controller: FU,
        entry: tU
      } = UU;
      const {
        t: aU
      } = (0, oU.C)(), gU = wu[tU.locatorEntryDifficulty];
      return (0, PU.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, PU.jsxs)("div", {
          className: dU()("LocatorLabel", {
            Armed: tU.locatorEntryArmed
          }),
          children: [(0, PU.jsx)(QU, {
            icon: (0, PU.jsx)(uF, {
              entry: tU
            }),
            name: aU(`${hU}:locatorName`, {
              name: tU.locatorEntryName
            }),
            children: (0, PU.jsx)(Vu, {
              entry: tU
            })
          }), (0, PU.jsx)("p", {
            className: "BoardDescription",
            children: aU(tU.locatorEntryArmed ? `${hU}:locatorFlavourArmed` : mu[tU.locatorEntryStanding])
          }), null !== gU && (0, PU.jsx)("p", {
            className: "LocatorAttuned",
            children: aU(gU)
          }), (0, PU.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: aU(`${hU}:locatorUsage`)
          })]
        }), (0, PU.jsx)(UF, {
          view: uU,
          controller: FU,
          entry: tU
        })]
      })
    }

    function tF(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, AU.h)(Tu, uU.getSnapshot()),
        {
          t: tU
        } = (0, oU.C)(),
        aU = FU.locators;
      if (null === aU) return null;
      const gU = aU.locatorEntries.find((UU => UU.locatorEntryId === FU.selectedId)),
        pU = FU.notice;
      return (0, PU.jsxs)(yU, {
        open: FU.open,
        onDismiss: uU.dismiss,
        title: tU(`${hU}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, PU.jsx)(Yu, {}),
        headerExtra: (0, PU.jsx)(rU, {
          coins: aU.locatorCoins
        }),
        statusRefused: null === pU || void 0 === pU ? void 0 : pU.locatorNoticeRefused,
        status: (0, PU.jsxs)(PU.Fragment, {
          children: [(0, PU.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: tU(`${hU}:locatorKeeperName`)
          }), null !== pU && tU(`${hU}:${pU.locatorNoticeKey}`, {
            name: pU.locatorNoticeName
          })]
        }),
        children: [(0, PU.jsx)("div", {
          className: "BoardTiles",
          children: aU.locatorEntries.map((UU => (0, PU.jsxs)(jU, {
            icon: (0, PU.jsx)(uF, {
              entry: UU
            }),
            name: UU.locatorEntryName,
            selected: UU === gU,
            locked: !1,
            className: dU()("LocatorTag", {
              Armed: UU.locatorEntryArmed
            }),
            onSelect: () => {
              uU.select(UU.locatorEntryId)
            },
            children: [(0, PU.jsx)(Vu, {
              entry: UU
            }), !UU.locatorEntryOwned && (0, PU.jsx)(Du, {
              entry: UU,
              coins: aU.locatorCoins,
              inTile: !0
            })]
          }, UU.locatorEntryId)))
        }), (0, PU.jsx)(FF, {
          view: FU,
          controller: uU,
          entry: gU
        })]
      })
    }

    function aF(UU) {
      let {
        loadout: uU,
        codex: FU,
        locator: tU
      } = UU;
      return (0, PU.jsxs)(PU.Fragment, {
        children: [(0, PU.jsx)(Ru, {
          controller: uU
        }), (0, PU.jsx)(VU, {
          controller: FU
        }), (0, PU.jsx)(tF, {
          controller: tU
        })]
      })
    }
    var gF = FU(41801);
    class pF {
      constructor(UU) {
        this.sendMessageToServer = UU, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(UU, uU) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, uU(), this.notify()
        }), gF.d), this.sendMessageToServer(UU), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    }
    var nF = FU(41909);
    const NF = new Map([
      ["npc_general", eu],
      ["npc_tentacle_guy", nF]
    ]);

    function dF(UU) {
      const uU = NF.get(UU);
      if (void 0 === uU) return null;
      const FU = document.createElement("img");
      return FU.src = uU, FU.alt = "", FU.draggable = !1, FU.style.imageRendering = "pixelated", FU
    }
    const AF = function() {
      let UU, uU = !1,
        FU = null,
        NU = null;
      const dU = [],
        AU = UU => {
          for (const uU of dU) uU !== UU && uU.close();
          (0, nU.E)()
        },
        oU = UU => {
          UU && (0, nU.o)()
        },
        WU = new pF((uU => {
          UU.sendMessageToServer(uU.messageType, uU.data)
        })),
        KU = new xu((UU => {
          pU.h.ao(Ku, UU, !0)
        }), AU, oU, WU),
        xU = new BU((UU => {
          pU.h.ao(kU, UU, !0)
        }), AU, oU),
        LU = new Hu((UU => {
          pU.h.ao(Tu, UU, !0)
        }), AU, oU, WU);
      dU.push(KU, xU, LU);
      return {
        onCreate: uU => {
          UU = uU, FU = (0, nU.O)(null, {
            content: (0, tU.createElement)(aF, {
              loadout: KU,
              codex: xU,
              locator: LU
            }),
            onClose: () => {
              for (const UU of dU) UU.close()
            }
          }), NU = (0, gU.d)(dF)
        },
        onReceivedMessageFromServer: (UU, uU) => {
          "containmentLoadout" === UU ? KU.ro(uU) : "containmentLoadoutClose" === UU ? KU.isOpen() && (KU.close(), (0, nU.l)()) : "containmentCodex" === UU ? xU.ro(uU) : "containmentLocator" === UU && LU.ro(uU)
        },
        Bo: () => {
          uU || aU.d.get("loadingOverlayVisible") || (uU = !0, UU.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var UU, uU;
          null === (UU = FU) || void 0 === UU || UU(), FU = null, null === (uU = NU) || void 0 === uU || uU(), NU = null;
          for (const FU of dU) FU.dispose();
          WU.dispose()
        }
      }
    }
  },
  42797: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  42806: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  42810: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  42814: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  42818: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  42820: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  42825: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  42828: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  42833: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  42842: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  42847: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  42855: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  42863: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  42870: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  42872: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  42876: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  42879: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  42884: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  42889: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  42892: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  42896: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  42899: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);