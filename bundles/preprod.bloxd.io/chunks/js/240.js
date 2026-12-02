export const id = 240;
export const ids = [240];
export const modules = {
  42385: (UU, oU, yU) => {
    var qU = {
      "./breach-zero-uncaught.webp": 42388,
      "./breach-zero.webp": 42395,
      "./brood-father-uncaught.webp": 42403,
      "./brood-father.webp": 42411,
      "./carousel-uncaught.webp": 42419,
      "./carousel.webp": 42426,
      "./deadlock-uncaught.webp": 42433,
      "./deadlock.webp": 42437,
      "./doom-warlord-uncaught.webp": 42444,
      "./doom-warlord.webp": 42449,
      "./frost-revenant-uncaught.webp": 42451,
      "./frost-revenant.webp": 42454,
      "./hollow-choir-uncaught.webp": 42459,
      "./hollow-choir.webp": 42467,
      "./magma-warden-uncaught.webp": 42469,
      "./magma-warden.webp": 42477,
      "./patient-zero-uncaught.webp": 42480,
      "./patient-zero.webp": 42489,
      "./siege-engine-uncaught.webp": 42496,
      "./siege-engine.webp": 42504,
      "./warp-stalker-uncaught.webp": 42509,
      "./warp-stalker.webp": 42511
    };

    function RU(UU) {
      var oU = DU(UU);
      return yU(oU)
    }

    function DU(UU) {
      if (!yU.o(qU, UU)) {
        var oU = new Error("Cannot find module '" + UU + "'");
        throw oU.code = "MODULE_NOT_FOUND", oU
      }
      return qU[UU]
    }
    RU.keys = function() {
      return Object.keys(qU)
    }, RU.resolve = DU, UU.exports = RU, RU.id = 42385
  },
  36475: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => VU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1548);

    function VU(UU) {
      let {
        owned: oU,
        total: yU
      } = UU;
      return yU <= 1 ? null : (0, DU.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: yU
        }, ((UU, yU) => (0, DU.jsx)("span", {
          className: RU()("TierPip", {
            Filled: yU < oU
          })
        }, yU)))
      })
    }
  },
  42378: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => hy
    });
    var qU = yU(68);
    var RU = yU(21),
      DU = yU(2318),
      VU = yU(28),
      kU = yU(3796),
      MU = yU(1350),
      ZU = yU.n(MU),
      nU = yU(1793),
      TU = yU(1440),
      hU = yU(5897),
      PU = yU(1817),
      pU = yU(1799),
      mU = yU(2325),
      CU = yU(1695),
      wU = yU(2306),
      KU = yU(2385),
      FU = yU(236);
    const eU = yU(42385),
      lU = Object.fromEntries(eU.keys().map((UU => [UU.replace(/^\.\/(.*)\.webp$/, "$1"), eU(UU)]))),
      sU = new Set;

    function rU(UU, oU) {
      const yU = oU ? UU : `${UU}-uncaught`,
        qU = (0, FU.e)(lU, yU);
      return void 0 !== qU || sU.has(yU) || (sU.add(yU), console.warn(`Containment Breach has no mugshot ${yU}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), qU
    }
    var aU = yU(1548);
    const OU = "containmentBreach",
      JU = "Gold Coin";

    function GU(UU) {
      let {
        open: oU,
        onDismiss: yU,
        title: qU,
        className: RU,
        decor: DU,
        headerExtra: VU,
        status: kU,
        statusRefused: MU = !1,
        children: nU
      } = UU;
      const TU = `${RU}Title`;
      return (0, aU.jsx)(hU.e, {
        show: oU,
        close: yU,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, aU.jsxs)("section", {
          className: ZU()("ContainmentBoardPanel", RU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": TU,
          children: [DU && (0, aU.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: DU
          }), (0, aU.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, aU.jsx)("h2", {
              id: TU,
              className: "VisuallyHidden",
              children: qU
            }), VU, (0, aU.jsx)(pU.i, {
              onClick: yU
            })]
          }), (0, aU.jsx)("div", {
            className: "BoardBody",
            children: nU
          }), void 0 !== kU && (0, aU.jsx)("footer", {
            className: ZU()("BoardStatus", {
              Refused: MU
            }),
            children: kU
          })]
        })
      })
    }

    function YU(UU) {
      let {
        itemName: oU
      } = UU;
      return (0, aU.jsx)(mU.d, {
        itemName: oU,
        amount: 0
      })
    }

    function QU(UU) {
      let {
        anomalyId: oU,
        caught: yU
      } = UU;
      const RU = (0, qU.useRef)(null);
      return (0, PU.b)(RU, !yU), (0, aU.jsx)("span", {
        ref: RU,
        className: ZU()("BoardMugshot", {
          Uncaught: !yU
        }),
        children: (0, aU.jsx)("img", {
          src: rU(oU, yU),
          alt: "",
          draggable: !1
        })
      })
    }

    function AU(UU) {
      let {
        itemName: oU,
        amount: yU,
        AZ: qU,
        inTile: RU = !1
      } = UU;
      return (0, aU.jsx)(CU.h, {
        delayShow: 200,
        hoverOnly: RU,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, aU.jsx)(bU, {
          itemName: oU,
          amount: yU,
          AZ: qU
        }),
        children: (0, aU.jsxs)("span", {
          className: ZU()("BoardChip", {
            Short: void 0 !== qU && qU < yU
          }),
          children: [(0, aU.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, aU.jsx)(YU, {
              itemName: oU
            })
          }), yU.toLocaleString()]
        })
      })
    }
    const HU = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function bU(UU) {
      var oU;
      let {
        itemName: yU,
        amount: qU,
        AZ: RU
      } = UU;
      const {
        t: DU
      } = (0, TU.J)(), VU = (0, KU.g)("itemInfo", (UU => UU[yU])), {
        lore: kU,
        droppedBy: MU
      } = function(UU) {
        if ("string" !== typeof UU) return {
          lore: UU,
          droppedBy: null
        };
        const oU = HU.exec(UU);
        return null === oU ? {
          lore: UU,
          droppedBy: null
        } : {
          lore: "" === oU[1] ? void 0 : oU[1],
          droppedBy: oU[2]
        }
      }(null === VU || void 0 === VU ? void 0 : VU.description);
      return (0, aU.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, aU.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, aU.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, aU.jsx)(YU, {
              itemName: yU
            })
          }), (0, aU.jsx)(wU.c, {
            text: null !== (oU = null === VU || void 0 === VU ? void 0 : VU.displayName) && void 0 !== oU ? oU : yU,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== kU || null !== MU) && (0, aU.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== kU && (0, aU.jsx)(wU.c, {
            text: kU,
            className: "BoardChipTooltipDescription"
          }), null !== MU && (0, aU.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, aU.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: DU(`${OU}:chipDroppedBy`)
            }), MU]
          })]
        }), void 0 !== RU && (0, aU.jsxs)("div", {
          className: ZU()("BoardChipTooltipHeld", {
            Short: RU < qU
          }),
          children: [(0, aU.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: DU(`${OU}:chipYouHave`)
          }), (0, aU.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, aU.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: RU.toLocaleString()
            }), ` / ${qU.toLocaleString()}`]
          }), (0, aU.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, aU.jsx)("span", {
              style: {
                width: (qU > 0 ? 100 * Math.min(1, RU / qU) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function xU(UU) {
      let {
        icon: oU,
        name: yU,
        selected: qU,
        locked: RU,
        className: DU,
        buttonRef: VU,
        onSelect: kU,
        children: MU
      } = UU;
      return (0, aU.jsxs)("button", {
        ref: VU,
        type: "button",
        className: ZU()("BoardTile", DU, {
          Selected: qU,
          Locked: RU
        }),
        onClick: kU,
        children: [(0, aU.jsx)("span", {
          className: "BoardTileIcon",
          children: oU
        }), (0, aU.jsx)("span", {
          className: "BoardTileName",
          children: yU
        }), MU]
      })
    }

    function NU(UU) {
      let {
        icon: oU,
        name: yU,
        children: qU
      } = UU;
      return (0, aU.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, aU.jsx)("span", {
          className: "BoardDetailIcon",
          children: oU
        }), (0, aU.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, aU.jsx)("h3", {
            children: yU
          }), (0, aU.jsx)("span", {
            className: "BoardDetailStatus",
            children: qU
          })]
        })]
      })
    }

    function zU(UU) {
      let {
        coins: oU,
        children: yU
      } = UU;
      return (0, aU.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, aU.jsx)(AU, {
          itemName: JU,
          amount: oU
        }), yU]
      })
    }
    var vU = yU(41478);
    const tU = "containmentCodexView";
    class gU extends vU.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = UU => {
          this.selectedId = UU, this.emit()
        }
      }
      HT(UU) {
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
    const LU = {
        codexAnyDifficulty: `${OU}:codexNeedsAny`,
        codexNormalOnly: `${OU}:codexNeedsNormal`,
        codexHardOnly: `${OU}:codexNeedsHard`
      },
      IU = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      BU = {
        codexContained: `${OU}:codexContainedBadge`,
        codexEncountered: `${OU}:codexEncounteredBadge`,
        codexUnidentified: `${OU}:codexUnidentifiedBadge`
      },
      jU = ["94%", "81%", "88%", "46%", "72%"];

    function SU(UU) {
      let {
        entry: oU
      } = UU;
      const {
        t: yU
      } = (0, TU.J)();
      return (0, aU.jsx)("span", {
        className: ZU()("BoardBadge", IU[oU.codexEntryState]),
        children: yU(BU[oU.codexEntryState])
      })
    }

    function dU(UU) {
      const {
        t: oU
      } = (0, TU.J)();
      return "codexUnidentified" === UU.codexEntryState ? oU(`${OU}:codexUnidentifiedName`) : UU.codexEntryName
    }

    function uU(UU) {
      let {
        entry: oU
      } = UU;
      return "codexUnidentified" === oU.codexEntryState ? (0, aU.jsx)(YU, {
        itemName: "Book"
      }) : (0, aU.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, aU.jsx)(QU, {
          anomalyId: oU.codexEntryId,
          caught: "codexContained" === oU.codexEntryState
        }), (0, aU.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function XU(UU) {
      let {
        entry: oU,
        selected: yU,
        onSelect: qU
      } = UU;
      const RU = "codexUnidentified" === oU.codexEntryState;
      return (0, aU.jsxs)(xU, {
        icon: (0, aU.jsx)(uU, {
          entry: oU
        }),
        name: dU(oU),
        selected: yU,
        locked: RU,
        className: ZU()("CodexFolder", IU[oU.codexEntryState]),
        onSelect: () => {
          qU(oU.codexEntryId)
        },
        children: [!RU && (0, aU.jsx)(SU, {
          entry: oU
        }), RU && (0, aU.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function EU(UU) {
      let {
        count: oU
      } = UU;
      const yU = [];
      for (let qU = Math.min(oU, 25); qU > 0; qU -= 5) yU.push(Math.min(qU, 5));
      return (0, aU.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: yU.map(((UU, oU) => (0, aU.jsx)("span", {
          className: ZU()("CodexTallyGroup", {
            Gate: 5 === UU
          }),
          children: Array.from({
            length: Math.min(UU, 4)
          }, ((UU, oU) => (0, aU.jsx)("span", {
            className: "CodexTallyMark"
          }, oU)))
        }, oU)))
      })
    }

    function WU(UU) {
      let {
        contained: oU,
        total: yU
      } = UU;
      const {
        t: qU
      } = (0, TU.J)();
      return (0, aU.jsxs)("div", {
        className: "CodexProgress",
        children: [qU(`${OU}:codexProgress`, {
          contained: String(oU),
          total: String(yU)
        }), (0, aU.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, aU.jsx)("span", {
            style: {
              width: oU / yU * 100 + "%"
            }
          })
        })]
      })
    }

    function cU(UU) {
      let {
        entry: oU,
        fileNumber: yU
      } = UU;
      const {
        t: qU
      } = (0, TU.J)(), RU = "codexContained" === oU.codexEntryState;
      return (0, aU.jsx)("section", {
        className: "BoardDetail",
        children: (0, aU.jsxs)("article", {
          className: ZU()("CodexDossier", IU[oU.codexEntryState]),
          children: [(0, aU.jsx)("span", {
            className: "CodexFileNumber",
            children: qU(`${OU}:codexFileNumber`, {
              number: String(yU).padStart(3, "0")
            })
          }), (0, aU.jsx)(NU, {
            icon: (0, aU.jsx)(uU, {
              entry: oU
            }),
            name: dU(oU),
            children: (0, aU.jsx)(SU, {
              entry: oU
            })
          }), RU && (0, aU.jsxs)(aU.Fragment, {
            children: [(0, aU.jsx)("p", {
              className: "BoardDescription",
              children: oU.codexEntryLore
            }), (0, aU.jsxs)("p", {
              className: "CodexTally",
              children: [qU(`${OU}:codexContainments`, {
                count: String(oU.codexEntryContainedCount)
              }), (0, aU.jsx)(EU, {
                count: oU.codexEntryContainedCount
              })]
            }), (0, aU.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: qU(`${OU}:codexContainedBadge`)
            })]
          }), !RU && (0, aU.jsxs)(aU.Fragment, {
            children: [(0, aU.jsxs)("div", {
              className: "CodexRedaction",
              children: [jU.map((UU => (0, aU.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: UU
                }
              }, UU))), (0, aU.jsx)("p", {
                className: "CodexRedacted",
                children: qU(`${OU}:codexRedacted`)
              })]
            }), "" !== oU.codexEntryHint && (0, aU.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, aU.jsx)("h4", {
                children: qU(`${OU}:codexHintLabel`)
              }), (0, aU.jsx)("p", {
                children: oU.codexEntryHint
              })]
            }), (0, aU.jsx)("p", {
              className: "CodexClearance",
              children: qU(LU[oU.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function iU(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, nU.l)(tU, oU.getSnapshot()),
        {
          t: qU
        } = (0, TU.J)();
      if (0 === yU.entries.length) return null;
      const RU = yU.entries.find((UU => UU.codexEntryId === yU.selectedId)),
        DU = yU.entries.filter((UU => "codexContained" === UU.codexEntryState)).length,
        VU = yU.entries.map((UU => UU.codexEntryId)).sort().indexOf(RU.codexEntryId) + 1;
      return (0, aU.jsxs)(GU, {
        open: yU.open,
        onDismiss: oU.dismiss,
        title: qU(`${OU}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, aU.jsx)(WU, {
          contained: DU,
          total: yU.entries.length
        }),
        children: [(0, aU.jsx)("div", {
          className: "BoardTiles",
          children: yU.entries.map((UU => (0, aU.jsx)(XU, {
            entry: UU,
            selected: UU === RU,
            onSelect: oU.select
          }, UU.codexEntryId)))
        }), (0, aU.jsx)(cU, {
          entry: RU,
          fileNumber: VU
        })]
      })
    }
    var fU = yU(411),
      Uo = yU(36475);
    class oo extends vU.d {
      constructor(UU, oU, yU, qU, RU, DU) {
        super(UU, oU, yU), this.requests = qU, this.toRequest = RU, this.predict = DU, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = UU => {
          this.selectedId = UU, this.emit()
        }, this.act = (UU, oU) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(UU, oU), this.rollBack)) return;
          const yU = this.predict(this.board, UU, oU);
          null !== yU && (this.board = yU.board, this.notice = yU.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = qU.subscribe((() => {
          this.emit()
        }))
      }
      HT(UU) {
        const oU = this.messageOpens(UU);
        if (oU && this.open) return this.board === this.confirmed && (this.board = UU), this.confirmed = UU, void this.emit();
        this.board = UU, this.confirmed = UU;
        const yU = this.requests.settle();
        if (oU) return this.notice = null, this.selectedId = this.openingSelection(UU), void this.show();
        const qU = this.messageNotice(UU);
        (null !== qU || yU) && (this.notice = qU), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function yo(UU, oU) {
      return UU.loadoutCoins >= oU.loadoutCostCoins && oU.loadoutCostParts.every((oU => function(UU, oU) {
        return qo(UU, oU).loadoutHeldPartAmount
      }(UU, oU.loadoutPartCurrency) >= oU.loadoutPartAmount))
    }

    function qo(UU, oU) {
      return UU.loadoutHeldParts.find((UU => UU.loadoutHeldPartCurrency === oU))
    }

    function Ro(UU, oU) {
      return UU.loadoutSlots.find((UU => UU.loadoutSlotKind === oU))
    }

    function Do(UU) {
      return UU.loadoutPerks.filter((UU => UU.loadoutPerkEquipped)).length >= UU.loadoutMaxPerks
    }

    function Vo(UU, oU, yU) {
      for (const RU of UU.loadoutSlots) {
        const qU = RU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === yU));
        if (qU) return "loadoutArmour" === RU.loadoutSlotKind ? Mo(UU, RU, qU, oU) : ko(UU, RU, qU, oU)
      }
      const qU = UU.loadoutPerks.find((UU => UU.loadoutPerkId === yU));
      return qU ? function(UU, oU, yU) {
        const qU = oU.loadoutPerkOwned,
          RU = oU.loadoutPerkEquipped,
          DU = oU.loadoutPerkName,
          VU = Do(UU);
        if ("loadoutUnlock" === yU) {
          if (qU || !yo(UU, oU.loadoutPerkCost)) return null;
          const yU = {
            ...oU,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !VU
          };
          return {
            board: no(To(UU, oU.loadoutPerkCost), yU),
            notice: ho(VU ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", DU)
          }
        }
        if ("loadoutUpgrade" === yU || !qU || "loadoutEquip" === yU === RU || !RU && VU) return null;
        return {
          board: no(UU, {
            ...oU,
            loadoutPerkEquipped: !RU
          }),
          notice: ho(RU ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", DU)
        }
      }(UU, qU, oU) : null
    }

    function ko(UU, oU, yU, qU) {
      const RU = yU.loadoutOptionOwnedTier,
        DU = yU.loadoutOptionName;
      if ("loadoutEquip" === qU) return 0 === RU ? null : {
        board: Zo(UU, oU, yU.loadoutOptionId, null),
        notice: ho("loadoutNoticeEquipped", DU)
      };
      const VU = "loadoutUnlock" === qU;
      if (VU && 0 !== RU || "loadoutUpgrade" === qU && (0 === RU || RU >= yU.loadoutOptionTiers.length) || "loadoutUnequip" === qU) return null;
      const kU = yU.loadoutOptionTiers[RU].loadoutTierCost;
      if (!yo(UU, kU)) return null;
      const MU = {
          ...yU,
          loadoutOptionOwnedTier: RU + 1
        },
        ZU = VU ? yU.loadoutOptionId : oU.loadoutSlotEquippedId;
      return {
        board: Zo(To(UU, kU), oU, ZU, MU),
        notice: VU ? ho("loadoutNoticeUnlocked", DU) : ho("loadoutNoticeUpgraded", DU, RU + 1)
      }
    }

    function Mo(UU, oU, yU, qU) {
      const RU = yU.loadoutOptionOwnedTier > 0,
        DU = yU.loadoutOptionName;
      if ("loadoutEquip" === qU && RU) return {
        board: Zo(UU, oU, yU.loadoutOptionId, null),
        notice: ho("loadoutNoticeEquipped", DU)
      };
      const VU = yU.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== qU || RU || !yo(UU, VU) ? null : {
        board: Zo(To(UU, VU), oU, yU.loadoutOptionId, {
          ...yU,
          loadoutOptionOwnedTier: 1
        }),
        notice: ho("loadoutNoticeUnlocked", DU)
      }
    }

    function Zo(UU, oU, yU, qU) {
      const RU = {
        ...oU,
        loadoutSlotEquippedId: yU,
        loadoutSlotOptions: oU.loadoutSlotOptions.map((UU => null !== qU && UU.loadoutOptionId === qU.loadoutOptionId ? qU : UU))
      };
      return {
        ...UU,
        loadoutSlots: UU.loadoutSlots.map((UU => UU === oU ? RU : UU))
      }
    }

    function no(UU, oU) {
      return {
        ...UU,
        loadoutPerks: UU.loadoutPerks.map((UU => UU.loadoutPerkId === oU.loadoutPerkId ? oU : UU))
      }
    }

    function To(UU, oU) {
      return {
        ...UU,
        loadoutCoins: UU.loadoutCoins - oU.loadoutCostCoins,
        loadoutHeldParts: UU.loadoutHeldParts.map((UU => {
          const yU = oU.loadoutCostParts.find((oU => oU.loadoutPartCurrency === UU.loadoutHeldPartCurrency));
          return yU ? {
            ...UU,
            loadoutHeldPartAmount: UU.loadoutHeldPartAmount - yU.loadoutPartAmount
          } : UU
        }))
      }
    }

    function ho(UU, oU) {
      return {
        loadoutNoticeKey: UU,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: oU,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Po = "containmentLoadoutView";
    class po extends oo {
      constructor(UU, oU, yU, qU) {
        super(UU, oU, yU, qU, ((UU, oU) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: UU,
            loadoutOptionId: oU
          }
        })), Vo), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = UU => {
          this.slot = UU, this.selectedId = mo(this.board, UU), this.emit()
        }
      }
      messageOpens(UU) {
        return UU.loadoutMessageOpens
      }
      messageNotice(UU) {
        return UU.loadoutNotice
      }
      openingSelection(UU) {
        return mo(UU, this.slot)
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

    function mo(UU, oU) {
      if ("loadoutPerks" === oU) {
        var yU;
        const oU = UU.loadoutPerks;
        return (null !== (yU = oU.find((UU => UU.loadoutPerkEquipped))) && void 0 !== yU ? yU : oU[0]).loadoutPerkId
      }
      return Ro(UU, oU).loadoutSlotEquippedId
    }
    const Co = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var wo = yU(39795),
      Ko = yU(1532);
    const Fo = {
        loadoutPrimary: `${OU}:loadoutSlotPrimary`,
        loadoutSecondary: `${OU}:loadoutSlotSecondary`,
        loadoutOffensive: `${OU}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${OU}:loadoutSlotSelfHelp`,
        loadoutArmour: `${OU}:loadoutSlotArmour`,
        loadoutPerks: `${OU}:loadoutSlotPerks`
      },
      eo = {
        section: "right",
        OP: "bottom",
        act: "top"
      },
      so = (0, qU.createContext)({
        step: null,
        targetRef: () => {}
      });

    function ro() {
      const {
        step: UU,
        targetRef: oU
      } = (0, qU.useContext)(so);
      return (yU, qU) => (null === UU || void 0 === UU ? void 0 : UU.kind) === yU && UU.id === qU ? oU : void 0
    }

    function ao(UU, oU) {
      const yU = oU.loadoutTargetId;
      if ("loadoutPerks" === oU.loadoutTargetSection) {
        const oU = UU.loadoutPerks.find((UU => UU.loadoutPerkId === yU));
        return {
          name: oU.loadoutPerkName,
          owned: oU.loadoutPerkOwned,
          equipped: oU.loadoutPerkEquipped
        }
      }
      const qU = Ro(UU, oU.loadoutTargetSection),
        RU = qU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === yU));
      return {
        name: RU.loadoutOptionName,
        owned: RU.loadoutOptionOwnedTier > 0,
        equipped: qU.loadoutSlotEquippedId === yU
      }
    }

    function Oo(UU, oU, yU, qU) {
      const [RU, DU] = UU(`${OU}:${oU}`, {
        [yU]: "\x01"
      }).split("\x01");
      return (0, aU.jsxs)(aU.Fragment, {
        children: [RU, (0, aU.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: qU
        }), DU]
      })
    }

    function Jo(UU) {
      let {
        view: oU,
        onDismiss: yU,
        children: RU
      } = UU;
      const {
        t: DU
      } = (0, TU.J)(), VU = oU.loadout, kU = oU.open ? VU.loadoutWalkthrough.map((UU => ({
        target: UU,
        info: ao(VU, UU)
      }))).find((UU => {
        let {
          info: oU
        } = UU;
        return !oU.equipped
      })) : void 0;
      let MU = null,
        ZU = null;
      if (void 0 !== kU) {
        const {
          target: UU,
          info: yU
        } = kU;
        oU.slot !== UU.loadoutTargetSection ? (MU = {
          kind: "section",
          id: UU.loadoutTargetSection
        }, ZU = Oo(DU, "loadoutWalkthroughSection", "section", DU(Fo[UU.loadoutTargetSection]))) : oU.selectedId !== UU.loadoutTargetId ? (MU = {
          kind: "OP",
          id: UU.loadoutTargetId
        }, ZU = Oo(DU, "loadoutWalkthroughPick", "name", yU.name)) : (MU = {
          kind: "act",
          id: UU.loadoutTargetId
        }, ZU = Oo(DU, yU.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", yU.name))
      }
      const nU = null === MU ? null : function(UU) {
          return `${UU.kind}:${UU.id}`
        }(MU),
        [hU, PU] = (0, qU.useState)(null),
        pU = (0, qU.useCallback)((UU => {
          PU((oU => null !== UU ? {
            key: nU,
            node: UU
          } : (null === oU || void 0 === oU ? void 0 : oU.key) === nU ? null : oU))
        }), [nU]),
        mU = null !== nU && (null === hU || void 0 === hU ? void 0 : hU.key) === nU ? hU.node : null;
      return (0, aU.jsxs)(so.Provider, {
        value: {
          step: MU,
          targetRef: pU
        },
        children: [RU, null !== MU && null !== mU && (0, aU.jsx)(Go, {
          target: mU,
          placement: eo[MU.kind],
          onDismiss: yU,
          children: ZU
        }, nU)]
      })
    }

    function Go(UU) {
      let {
        target: oU,
        placement: yU,
        onDismiss: RU,
        children: DU
      } = UU;
      const {
        t: VU
      } = (0, TU.J)(), kU = (0, qU.useRef)(oU);
      return kU.current = oU, (0, Ko.u)("popup", kU, RU), (0, aU.jsxs)(wo.g, {
        target: oU,
        placement: yU,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, aU.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, aU.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Co,
            alt: "",
            draggable: !1
          }), (0, aU.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: VU(`${OU}:operatorName`)
          }), (0, aU.jsx)(pU.i, {
            onClick: RU,
            ariaLabel: VU(`${OU}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, aU.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: DU
        })]
      })
    }
    const Yo = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Qo(UU) {
      let {
        cost: oU,
        loadout: yU
      } = UU;
      const {
        t: qU
      } = (0, TU.J)();
      return oU.loadoutCostCoins <= 0 && 0 === oU.loadoutCostParts.length ? (0, aU.jsx)("span", {
        className: "LoadoutCost",
        children: qU(`${OU}:loadoutFree`)
      }) : (0, aU.jsxs)("span", {
        className: "LoadoutCost",
        children: [oU.loadoutCostCoins > 0 && (0, aU.jsx)(AU, {
          itemName: JU,
          amount: oU.loadoutCostCoins,
          AZ: yU.loadoutCoins
        }), oU.loadoutCostParts.map((UU => {
          const oU = qo(yU, UU.loadoutPartCurrency);
          return (0, aU.jsx)(AU, {
            itemName: oU.loadoutHeldPartItem,
            amount: UU.loadoutPartAmount,
            AZ: oU.loadoutHeldPartAmount
          }, UU.loadoutPartCurrency)
        }))]
      })
    }
    const Ao = {
      loadoutStatFireRate: `${OU}:loadoutUnitPerMinute`,
      loadoutStatReload: `${OU}:loadoutUnitSeconds`,
      loadoutStatResupply: `${OU}:loadoutUnitSeconds`
    };

    function Ho(UU) {
      return "loadoutStatPotency" === UU.loadoutStatKind ? (0, fU.ab)(UU.loadoutStatValue) : String(UU.loadoutStatValue)
    }

    function bo(UU) {
      var oU;
      let {
        option: yU
      } = UU;
      const {
        t: qU
      } = (0, TU.J)(), RU = yU.loadoutOptionTiers, DU = null === (oU = RU[0]) || void 0 === oU ? void 0 : oU.loadoutTierStats.map((UU => UU.loadoutStatKind));
      if (!DU || 0 === DU.length) return null;
      const VU = yU.loadoutOptionOwnedTier,
        kU = (UU, oU) => {
          var yU;
          return null === (yU = RU[UU]) || void 0 === yU ? void 0 : yU.loadoutTierStats.find((UU => UU.loadoutStatKind === oU))
        };
      return (0, aU.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, aU.jsx)("thead", {
          children: (0, aU.jsxs)("tr", {
            children: [(0, aU.jsx)("th", {}), RU.map(((UU, oU) => (0, aU.jsx)("th", {
              className: ZU()({
                Current: oU + 1 === VU,
                Next: oU === VU
              }),
              children: qU(`${OU}:loadoutTier`, {
                tier: (0, fU.ab)(oU + 1)
              })
            }, oU)))]
          })
        }), (0, aU.jsx)("tbody", {
          children: DU.map((UU => {
            const oU = Ao[UU];
            return (0, aU.jsxs)("tr", {
              children: [(0, aU.jsxs)("th", {
                scope: "row",
                children: [qU(`${OU}:${UU}`), oU && (0, aU.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: qU(oU)
                })]
              }), RU.map(((oU, yU) => {
                const qU = kU(yU, UU),
                  RU = yU > 0 ? kU(yU - 1, UU) : void 0,
                  DU = qU && RU ? qU.loadoutStatValue - RU.loadoutStatValue : 0,
                  MU = Yo.has(UU) ? DU < 0 : DU > 0,
                  nU = yU === VU;
                return (0, aU.jsxs)("td", {
                  className: ZU()({
                    Current: yU + 1 === VU,
                    Next: nU,
                    Gain: MU,
                    Owned: yU < VU
                  }),
                  children: [nU && MU && (0, aU.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: DU < 0 ? "\u25bc" : "\u25b2"
                  }), qU ? Ho(qU) : "-"]
                }, yU)
              }))]
            }, UU)
          }))
        })]
      })
    }

    function xo(UU) {
      let {
        view: oU,
        controller: yU,
        slot: qU,
        option: RU
      } = UU;
      const {
        t: DU
      } = (0, TU.J)(), VU = oU.loadout, kU = RU.loadoutOptionOwnedTier, MU = RU.loadoutOptionTiers.length, ZU = qU.loadoutSlotEquippedId === RU.loadoutOptionId, nU = kU < MU ? RU.loadoutOptionTiers[kU].loadoutTierCost : null, hU = null !== nU && yo(VU, nU), PU = RU.loadoutOptionId, mU = ro();
      return (0, aU.jsxs)(aU.Fragment, {
        children: [(0, aU.jsx)(zo, {
          icon: RU.loadoutOptionIcon,
          name: RU.loadoutOptionName,
          status: 0 === kU ? DU(`${OU}:loadoutLocked`) : MU > 1 ? DU(`${OU}:loadoutTier`, {
            tier: (0, fU.ab)(kU)
          }) : null,
          locked: 0 === kU,
          equipped: ZU
        }), (0, aU.jsx)("p", {
          className: "BoardDescription",
          children: RU.loadoutOptionDescription
        }), (0, aU.jsx)(bo, {
          option: RU
        }), (0, aU.jsxs)("div", {
          ref: mU("act", PU),
          className: "BoardActions",
          children: [null !== nU && (0, aU.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, aU.jsx)(Qo, {
              cost: nU,
              loadout: VU
            }), (0, aU.jsx)(pU.l, {
              disabled: !hU || oU.pending,
              onClick: () => {
                yU.act(0 === kU ? "loadoutUnlock" : "loadoutUpgrade", PU)
              },
              children: 0 === kU ? DU(`${OU}:loadoutUnlock`) : DU(`${OU}:loadoutUpgrade`, {
                tier: (0, fU.ab)(kU + 1)
              })
            })]
          }), null === nU && MU > 1 && (0, aU.jsx)("span", {
            className: "BoardHint",
            children: DU(`${OU}:loadoutMaxed`)
          }), kU > 0 && !ZU && (0, aU.jsx)(pU.e, {
            disabled: oU.pending,
            onClick: () => {
              yU.act("loadoutEquip", PU)
            },
            children: DU(`${OU}:loadoutEquip`)
          })]
        })]
      })
    }

    function No(UU) {
      let {
        view: oU,
        controller: yU,
        perk: qU
      } = UU;
      const {
        t: RU
      } = (0, TU.J)(), DU = oU.loadout, VU = Do(DU), kU = qU.loadoutPerkId, MU = ro();
      return (0, aU.jsxs)(aU.Fragment, {
        children: [(0, aU.jsx)(zo, {
          icon: qU.loadoutPerkIcon,
          name: qU.loadoutPerkName,
          status: qU.loadoutPerkOwned ? null : RU(`${OU}:loadoutLocked`),
          locked: !qU.loadoutPerkOwned,
          equipped: qU.loadoutPerkEquipped
        }), (0, aU.jsx)("p", {
          className: "BoardDescription",
          children: qU.loadoutPerkDescription
        }), (0, aU.jsxs)("div", {
          ref: MU("act", kU),
          className: "BoardActions",
          children: [!qU.loadoutPerkOwned && (0, aU.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, aU.jsx)(Qo, {
              cost: qU.loadoutPerkCost,
              loadout: DU
            }), (0, aU.jsx)(pU.l, {
              disabled: !yo(DU, qU.loadoutPerkCost) || oU.pending,
              onClick: () => {
                yU.act("loadoutUnlock", kU)
              },
              children: RU(`${OU}:loadoutUnlock`)
            })]
          }), qU.loadoutPerkOwned && !qU.loadoutPerkEquipped && (0, aU.jsx)(pU.e, {
            disabled: VU || oU.pending,
            onClick: () => {
              yU.act("loadoutEquip", kU)
            },
            children: RU(`${OU}:loadoutEquip`)
          }), qU.loadoutPerkOwned && !qU.loadoutPerkEquipped && VU && (0, aU.jsx)("span", {
            className: "BoardHint",
            children: RU(`${OU}:loadoutSocketsFullHint`)
          }), qU.loadoutPerkEquipped && (0, aU.jsx)(pU.S, {
            disabled: oU.pending,
            onClick: () => {
              yU.act("loadoutUnequip", kU)
            },
            children: RU(`${OU}:loadoutUnequip`)
          })]
        })]
      })
    }

    function zo(UU) {
      let {
        icon: oU,
        name: yU,
        status: qU,
        locked: RU,
        equipped: DU
      } = UU;
      const {
        t: VU
      } = (0, TU.J)();
      return (0, aU.jsxs)(NU, {
        icon: (0, aU.jsx)(YU, {
          itemName: oU
        }),
        name: yU,
        children: [null !== qU && (0, aU.jsx)("span", {
          className: ZU()("LoadoutStatusText", {
            Locked: RU
          }),
          children: qU
        }), DU && (0, aU.jsx)("span", {
          className: "BoardBadge",
          children: VU(`${OU}:loadoutEquippedBadge`)
        })]
      })
    }

    function vo(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const qU = oU.loadout;
      if ("loadoutPerks" === oU.slot) {
        const UU = qU.loadoutPerks.find((UU => UU.loadoutPerkId === oU.selectedId));
        return (0, aU.jsx)("section", {
          className: "BoardDetail",
          children: UU && (0, aU.jsx)(No, {
            view: oU,
            controller: yU,
            perk: UU
          })
        })
      }
      const RU = Ro(qU, oU.slot),
        DU = RU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === oU.selectedId));
      return (0, aU.jsx)("section", {
        className: "BoardDetail",
        children: DU && (0, aU.jsx)(xo, {
          view: oU,
          controller: yU,
          slot: RU,
          option: DU
        })
      })
    }

    function to(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, TU.J)(), RU = oU.loadout, DU = ro();
      return (0, aU.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": qU(`${OU}:loadoutKit`),
        children: [RU.loadoutSlots.map((UU => {
          const RU = UU.loadoutSlotOptions.find((oU => oU.loadoutOptionId === UU.loadoutSlotEquippedId));
          return (0, aU.jsxs)("button", {
            ref: DU("section", UU.loadoutSlotKind),
            type: "button",
            className: ZU()("LoadoutKitSlot", {
              Selected: oU.slot === UU.loadoutSlotKind
            }),
            onClick: () => {
              yU.selectSlot(UU.loadoutSlotKind)
            },
            children: [(0, aU.jsx)("span", {
              className: "LoadoutKitIcon",
              children: RU && (0, aU.jsx)(YU, {
                itemName: RU.loadoutOptionIcon
              })
            }), (0, aU.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, aU.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, aU.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: qU(Fo[UU.loadoutSlotKind])
                }), RU && (0, aU.jsx)(Uo.d, {
                  owned: RU.loadoutOptionOwnedTier,
                  total: RU.loadoutOptionTiers.length
                })]
              }), (0, aU.jsx)("span", {
                className: "LoadoutKitName",
                children: null === RU || void 0 === RU ? void 0 : RU.loadoutOptionName
              })]
            })]
          }, UU.loadoutSlotKind)
        })), (0, aU.jsx)(go, {
          view: oU,
          controller: yU
        })]
      })
    }

    function go(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, TU.J)(), RU = oU.loadout, DU = RU.loadoutPerks.filter((UU => UU.loadoutPerkEquipped)), VU = ro();
      return (0, aU.jsxs)("button", {
        ref: VU("section", "loadoutPerks"),
        type: "button",
        className: ZU()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === oU.slot
        }),
        onClick: () => {
          yU.selectSlot("loadoutPerks")
        },
        children: [(0, aU.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, aU.jsx)("span", {
            className: "LoadoutKitLabel",
            children: qU(Fo.loadoutPerks)
          }), (0, aU.jsx)("span", {
            className: "LoadoutPerkCount",
            children: qU(`${OU}:loadoutPerkCount`, {
              equipped: String(DU.length),
              max: String(RU.loadoutMaxPerks)
            })
          })]
        }), (0, aU.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: RU.loadoutMaxPerks
          }, ((UU, oU) => {
            const yU = DU[oU];
            return (0, aU.jsxs)("span", {
              className: ZU()("LoadoutSocket", {
                Filled: yU,
                Empty: !yU
              }),
              children: [(0, aU.jsx)("span", {
                className: "LoadoutSocketWell",
                children: yU && (0, aU.jsx)(YU, {
                  itemName: yU.loadoutPerkIcon
                })
              }), (0, aU.jsx)("span", {
                className: "LoadoutSocketName",
                children: yU ? yU.loadoutPerkName : qU(`${OU}:loadoutPerkSocketEmpty`)
              })]
            }, oU)
          }))
        })]
      })
    }

    function Lo(UU) {
      let {
        icon: oU,
        name: yU,
        selected: qU,
        equipped: RU,
        locked: DU,
        ownedTier: VU,
        tiers: kU,
        buttonRef: MU,
        onSelect: ZU
      } = UU;
      const {
        t: nU
      } = (0, TU.J)();
      return (0, aU.jsxs)(xU, {
        icon: (0, aU.jsx)(YU, {
          itemName: oU
        }),
        name: yU,
        selected: qU,
        locked: DU,
        buttonRef: MU,
        onSelect: ZU,
        children: [RU && (0, aU.jsx)("span", {
          className: "BoardBadge",
          children: nU(`${OU}:loadoutEquippedBadge`)
        }), DU && (0, aU.jsx)("span", {
          className: "BoardBadge Muted",
          children: nU(`${OU}:loadoutLocked`)
        }), !DU && (0, aU.jsx)(Uo.d, {
          owned: VU,
          total: kU
        })]
      })
    }

    function Io(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const qU = oU.loadout,
        RU = ro();
      if ("loadoutPerks" === oU.slot) return (0, aU.jsx)("div", {
        className: "BoardTiles",
        children: qU.loadoutPerks.map((UU => (0, aU.jsx)(Lo, {
          icon: UU.loadoutPerkIcon,
          name: UU.loadoutPerkName,
          selected: oU.selectedId === UU.loadoutPerkId,
          equipped: UU.loadoutPerkEquipped,
          locked: !UU.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: RU("OP", UU.loadoutPerkId),
          onSelect: () => {
            yU.select(UU.loadoutPerkId)
          }
        }, UU.loadoutPerkId)))
      });
      const DU = Ro(qU, oU.slot);
      return (0, aU.jsx)("div", {
        className: "BoardTiles",
        children: DU.loadoutSlotOptions.map((UU => (0, aU.jsx)(Lo, {
          icon: UU.loadoutOptionIcon,
          name: UU.loadoutOptionName,
          selected: oU.selectedId === UU.loadoutOptionId,
          equipped: DU.loadoutSlotEquippedId === UU.loadoutOptionId,
          locked: 0 === UU.loadoutOptionOwnedTier,
          ownedTier: UU.loadoutOptionOwnedTier,
          tiers: UU.loadoutOptionTiers.length,
          buttonRef: RU("OP", UU.loadoutOptionId),
          onSelect: () => {
            yU.select(UU.loadoutOptionId)
          }
        }, UU.loadoutOptionId)))
      })
    }

    function Bo(UU) {
      let {
        loadout: oU
      } = UU;
      return (0, aU.jsx)(zU, {
        coins: oU.loadoutCoins,
        children: oU.loadoutHeldParts.filter((UU => UU.loadoutHeldPartAmount > 0)).map((UU => (0, aU.jsx)(AU, {
          itemName: UU.loadoutHeldPartItem,
          amount: UU.loadoutHeldPartAmount
        }, UU.loadoutHeldPartCurrency)))
      })
    }

    function jo(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, nU.l)(Po, oU.getSnapshot()),
        {
          t: qU
        } = (0, TU.J)();
      if (null === yU.loadout) return null;
      const RU = yU.notice;
      return (0, aU.jsx)(Jo, {
        view: yU,
        onDismiss: oU.dismiss,
        children: (0, aU.jsxs)(GU, {
          open: yU.open,
          onDismiss: oU.dismiss,
          title: qU(`${OU}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, aU.jsx)(Bo, {
            loadout: yU.loadout
          }),
          statusRefused: null === RU || void 0 === RU ? void 0 : RU.loadoutNoticeRefused,
          status: (0, aU.jsxs)(aU.Fragment, {
            children: [(0, aU.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: qU(`${OU}:loadoutRadioBadge`)
            }), null !== RU && qU(`${OU}:${RU.loadoutNoticeKey}`, {
              name: RU.loadoutNoticeName,
              tier: (0, fU.ab)(RU.loadoutNoticeTier),
              max: String(yU.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, aU.jsx)(to, {
            view: yU,
            controller: oU
          }), (0, aU.jsx)(Io, {
            view: yU,
            controller: oU
          }), (0, aU.jsx)(vo, {
            view: yU,
            controller: oU
          })]
        })
      })
    }

    function So(UU, oU, yU) {
      const qU = UU.locatorEntries.find((UU => UU.locatorEntryId === yU));
      if (!qU) return null;
      const RU = qU.locatorEntryName;
      if ("locatorDisarm" === oU) return qU.locatorEntryArmed ? {
        board: uo(UU, null),
        notice: Xo("locatorNoticeDisarmed", RU)
      } : null;
      if ("locatorArm" === oU) return qU.locatorEntryOwned && !qU.locatorEntryArmed ? {
        board: uo(UU, yU),
        notice: Xo("locatorNoticeArmed", RU)
      } : null;
      if (qU.locatorEntryOwned || UU.locatorCoins < qU.locatorEntryPrice) return null;
      const DU = uo({
        ...UU,
        locatorCoins: UU.locatorCoins - qU.locatorEntryPrice
      }, yU);
      return {
        board: {
          ...DU,
          locatorEntries: DU.locatorEntries.map((UU => UU.locatorEntryId === yU ? {
            ...UU,
            locatorEntryOwned: !0
          } : UU))
        },
        notice: Xo("locatorNoticeBought", RU)
      }
    }

    function uo(UU, oU) {
      return {
        ...UU,
        locatorEntries: UU.locatorEntries.map((UU => {
          const yU = UU.locatorEntryId === oU;
          return UU.locatorEntryArmed === yU ? UU : {
            ...UU,
            locatorEntryArmed: yU
          }
        }))
      }
    }

    function Xo(UU, oU) {
      return {
        locatorNoticeKey: UU,
        locatorNoticeRefused: !1,
        locatorNoticeName: oU
      }
    }
    const Eo = "containmentLocatorView";
    class Wo extends oo {
      constructor(UU, oU, yU, qU) {
        super(UU, oU, yU, qU, ((UU, oU) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: UU,
            locatorAnomalyId: oU
          }
        })), So), this.snapshot = this.buildSnapshot()
      }
      messageOpens(UU) {
        return UU.locatorMessageOpens
      }
      messageNotice(UU) {
        return UU.locatorNotice
      }
      openingSelection(UU) {
        var oU;
        const yU = UU.locatorEntries;
        return (null !== (oU = yU.find((UU => UU.locatorEntryArmed))) && void 0 !== oU ? oU : yU[0]).locatorEntryId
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
    const co = {
        locatorContained: `${OU}:locatorFlavourContained`,
        locatorEncountered: `${OU}:locatorFlavourEncountered`,
        locatorUnseen: `${OU}:locatorFlavourUnseen`
      },
      io = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${OU}:locatorAttunedNormal`,
        codexHardOnly: `${OU}:locatorAttunedHard`
      };

    function fo() {
      return (0, aU.jsx)(aU.Fragment, {
        children: Array.from({
          length: 5
        }, ((UU, oU) => (0, aU.jsx)("span", {
          className: "LocatorFly",
          children: (0, aU.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, oU)))
      })
    }

    function Uy(UU) {
      let {
        entry: oU
      } = UU;
      const {
        t: yU
      } = (0, TU.J)();
      return oU.locatorEntryArmed ? (0, aU.jsx)("span", {
        className: "BoardBadge Armed",
        children: yU(`${OU}:locatorArmedBadge`)
      }) : oU.locatorEntryOwned ? (0, aU.jsx)("span", {
        className: "BoardBadge",
        children: yU(`${OU}:locatorOwnedBadge`)
      }) : null
    }

    function oy(UU) {
      let {
        entry: oU,
        coins: yU,
        inTile: qU = !1
      } = UU;
      return (0, aU.jsx)(AU, {
        itemName: JU,
        amount: oU.locatorEntryPrice,
        AZ: yU,
        inTile: qU
      })
    }

    function yy(UU) {
      let {
        view: oU,
        controller: yU,
        entry: qU
      } = UU;
      const {
        t: RU
      } = (0, TU.J)(), DU = qU.locatorEntryId, VU = oU.locators.locatorEntries.find((UU => UU.locatorEntryArmed && UU !== qU));
      return (0, aU.jsxs)("div", {
        className: "BoardActions",
        children: [qU.locatorEntryArmed && (0, aU.jsx)(pU.S, {
          disabled: oU.pending,
          onClick: () => {
            yU.act("locatorDisarm", DU)
          },
          children: RU(`${OU}:locatorDisarm`)
        }), qU.locatorEntryOwned && !qU.locatorEntryArmed && (0, aU.jsx)(pU.e, {
          disabled: oU.pending,
          onClick: () => {
            yU.act("locatorArm", DU)
          },
          children: RU(`${OU}:locatorArm`)
        }), !qU.locatorEntryOwned && (0, aU.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, aU.jsx)(oy, {
            entry: qU,
            coins: oU.locators.locatorCoins
          }), (0, aU.jsx)(pU.l, {
            disabled: oU.locators.locatorCoins < qU.locatorEntryPrice || oU.pending,
            onClick: () => {
              yU.act("locatorBuy", DU)
            },
            children: RU(`${OU}:locatorBuy`)
          })]
        }), VU && !qU.locatorEntryArmed && (0, aU.jsx)("span", {
          className: "BoardHint",
          children: RU(`${OU}:locatorReplacesHint`, {
            name: VU.locatorEntryName
          })
        })]
      })
    }

    function qy(UU) {
      let {
        entry: oU
      } = UU;
      return "locatorUnseen" === oU.locatorEntryStanding ? (0, aU.jsx)(YU, {
        itemName: "Compass"
      }) : (0, aU.jsx)(QU, {
        anomalyId: oU.locatorEntryId,
        caught: "locatorContained" === oU.locatorEntryStanding
      })
    }

    function Ry(UU) {
      let {
        view: oU,
        controller: yU,
        entry: qU
      } = UU;
      const {
        t: RU
      } = (0, TU.J)(), DU = io[qU.locatorEntryDifficulty];
      return (0, aU.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, aU.jsxs)("div", {
          className: ZU()("LocatorLabel", {
            Armed: qU.locatorEntryArmed
          }),
          children: [(0, aU.jsx)(NU, {
            icon: (0, aU.jsx)(qy, {
              entry: qU
            }),
            name: RU(`${OU}:locatorName`, {
              name: qU.locatorEntryName
            }),
            children: (0, aU.jsx)(Uy, {
              entry: qU
            })
          }), (0, aU.jsx)("p", {
            className: "BoardDescription",
            children: RU(qU.locatorEntryArmed ? `${OU}:locatorFlavourArmed` : co[qU.locatorEntryStanding])
          }), null !== DU && (0, aU.jsx)("p", {
            className: "LocatorAttuned",
            children: RU(DU)
          }), (0, aU.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: RU(`${OU}:locatorUsage`)
          })]
        }), (0, aU.jsx)(yy, {
          view: oU,
          controller: yU,
          entry: qU
        })]
      })
    }

    function Dy(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, nU.l)(Eo, oU.getSnapshot()),
        {
          t: qU
        } = (0, TU.J)(),
        RU = yU.locators;
      if (null === RU) return null;
      const DU = RU.locatorEntries.find((UU => UU.locatorEntryId === yU.selectedId)),
        VU = yU.notice;
      return (0, aU.jsxs)(GU, {
        open: yU.open,
        onDismiss: oU.dismiss,
        title: qU(`${OU}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, aU.jsx)(fo, {}),
        headerExtra: (0, aU.jsx)(zU, {
          coins: RU.locatorCoins
        }),
        statusRefused: null === VU || void 0 === VU ? void 0 : VU.locatorNoticeRefused,
        status: (0, aU.jsxs)(aU.Fragment, {
          children: [(0, aU.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: qU(`${OU}:locatorKeeperName`)
          }), null !== VU && qU(`${OU}:${VU.locatorNoticeKey}`, {
            name: VU.locatorNoticeName
          })]
        }),
        children: [(0, aU.jsx)("div", {
          className: "BoardTiles",
          children: RU.locatorEntries.map((UU => (0, aU.jsxs)(xU, {
            icon: (0, aU.jsx)(qy, {
              entry: UU
            }),
            name: UU.locatorEntryName,
            selected: UU === DU,
            locked: !1,
            className: ZU()("LocatorTag", {
              Armed: UU.locatorEntryArmed
            }),
            onSelect: () => {
              oU.select(UU.locatorEntryId)
            },
            children: [(0, aU.jsx)(Uy, {
              entry: UU
            }), !UU.locatorEntryOwned && (0, aU.jsx)(oy, {
              entry: UU,
              coins: RU.locatorCoins,
              inTile: !0
            })]
          }, UU.locatorEntryId)))
        }), (0, aU.jsx)(Ry, {
          view: yU,
          controller: oU,
          entry: DU
        })]
      })
    }

    function Vy(UU) {
      let {
        loadout: oU,
        codex: yU,
        locator: qU
      } = UU;
      return (0, aU.jsxs)(aU.Fragment, {
        children: [(0, aU.jsx)(jo, {
          controller: oU
        }), (0, aU.jsx)(iU, {
          controller: yU
        }), (0, aU.jsx)(Dy, {
          controller: qU
        })]
      })
    }
    var ky = yU(41408);
    class My {
      constructor(UU) {
        this.sendMessageToServer = UU, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(UU, oU) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, oU(), this.notify()
        }), ky.b), this.sendMessageToServer(UU), this.notify(), !0)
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
    var Zy = yU(41506);
    const ny = new Map([
      ["npc_general", Co],
      ["npc_tentacle_guy", Zy]
    ]);

    function Ty(UU) {
      const oU = ny.get(UU);
      if (void 0 === oU) return null;
      const yU = document.createElement("img");
      return yU.src = oU, yU.alt = "", yU.draggable = !1, yU.style.imageRendering = "pixelated", yU
    }
    const hy = function() {
      let UU, oU = !1,
        yU = null,
        MU = null;
      const ZU = [],
        nU = UU => {
          for (const oU of ZU) oU !== UU && oU.close();
          (0, kU.E)()
        },
        TU = UU => {
          UU && (0, kU.r)()
        },
        hU = new My((oU => {
          UU.sendMessageToServer(oU.messageType, oU.data)
        })),
        PU = new po((UU => {
          VU.m.MT(Po, UU, !0)
        }), nU, TU, hU),
        pU = new gU((UU => {
          VU.m.MT(tU, UU, !0)
        }), nU, TU),
        mU = new Wo((UU => {
          VU.m.MT(Eo, UU, !0)
        }), nU, TU, hU);
      ZU.push(PU, pU, mU);
      return {
        onCreate: oU => {
          UU = oU, yU = (0, kU.T)(null, {
            content: (0, qU.createElement)(Vy, {
              loadout: PU,
              codex: pU,
              locator: mU
            }),
            onClose: () => {
              for (const UU of ZU) UU.close()
            }
          }), MU = (0, DU.f)(Ty)
        },
        onReceivedMessageFromServer: (UU, oU) => {
          "containmentLoadout" === UU ? PU.HT(oU) : "containmentLoadoutClose" === UU ? PU.isOpen() && (PU.close(), (0, kU.n)()) : "containmentCodex" === UU ? pU.HT(oU) : "containmentLocator" === UU && mU.HT(oU)
        },
        NT: () => {
          oU || RU.e.get("loadingOverlayVisible") || (oU = !0, UU.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var UU, oU;
          null === (UU = yU) || void 0 === UU || UU(), yU = null, null === (oU = MU) || void 0 === oU || oU(), MU = null;
          for (const yU of ZU) yU.dispose();
          hU.dispose()
        }
      }
    }
  },
  42388: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  42395: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  42403: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  42411: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  42419: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  42426: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  42433: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  42437: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  42444: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  42449: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  42451: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  42454: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  42459: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  42467: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  42469: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  42477: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  42480: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  42489: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  42496: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  42504: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  42509: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  42511: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);