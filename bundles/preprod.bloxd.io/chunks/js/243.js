export const id = 243;
export const ids = [243];
export const modules = {
  42619: (II, RI, sI) => {
    var WI = {
      "./breach-zero-uncaught.webp": 42625,
      "./breach-zero.webp": 42630,
      "./brood-father-uncaught.webp": 42639,
      "./brood-father.webp": 42643,
      "./carousel-uncaught.webp": 42652,
      "./carousel.webp": 42654,
      "./deadlock-uncaught.webp": 42658,
      "./deadlock.webp": 42667,
      "./doom-warlord-uncaught.webp": 42675,
      "./doom-warlord.webp": 42682,
      "./frost-revenant-uncaught.webp": 42684,
      "./frost-revenant.webp": 42687,
      "./hollow-choir-uncaught.webp": 42696,
      "./hollow-choir.webp": 42699,
      "./magma-warden-uncaught.webp": 42705,
      "./magma-warden.webp": 42707,
      "./patient-zero-uncaught.webp": 42714,
      "./patient-zero.webp": 42720,
      "./siege-engine-uncaught.webp": 42726,
      "./siege-engine.webp": 42734,
      "./warp-stalker-uncaught.webp": 42739,
      "./warp-stalker.webp": 42746
    };

    function QI(II) {
      var RI = TI(II);
      return sI(RI)
    }

    function TI(II) {
      if (!sI.o(WI, II)) {
        var RI = new Error("Cannot find module '" + II + "'");
        throw RI.code = "MODULE_NOT_FOUND", RI
      }
      return WI[II]
    }
    QI.keys = function() {
      return Object.keys(WI)
    }, QI.resolve = TI, II.exports = QI, QI.id = 42619
  },
  36641: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1575);

    function eI(II) {
      let {
        owned: RI,
        total: sI
      } = II;
      return sI <= 1 ? null : (0, TI.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: sI
        }, ((II, sI) => (0, TI.jsx)("span", {
          className: QI()("TierPip", {
            Filled: sI < RI
          })
        }, sI)))
      })
    }
  },
  42614: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => ls
    });
    var WI = sI(73);
    var QI = sI(30),
      TI = sI(2571),
      eI = sI(35),
      gI = sI(3878),
      MI = sI(1368),
      OI = sI.n(MI),
      lI = sI(1825),
      AI = sI(1468),
      cI = sI(6030),
      zI = sI(1848),
      JI = sI(1829),
      qI = sI(2579),
      XI = sI(1714),
      wI = sI(2405),
      EI = sI(2488),
      kI = sI(252);
    const bI = sI(42619),
      xI = Object.fromEntries(bI.keys().map((II => [II.replace(/^\.\/(.*)\.webp$/, "$1"), bI(II)]))),
      SI = new Set;

    function HI(II, RI) {
      const sI = RI ? II : `${II}-uncaught`,
        WI = (0, kI.c)(xI, sI);
      return void 0 !== WI || SI.has(sI) || (SI.add(sI), console.warn(`Containment Breach has no mugshot ${sI}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), WI
    }
    var pI = sI(1575);
    const vI = "containmentBreach",
      KI = "Gold Coin";

    function rI(II) {
      let {
        open: RI,
        onDismiss: sI,
        title: WI,
        className: QI,
        decor: TI,
        headerExtra: eI,
        status: gI,
        statusRefused: MI = !1,
        children: lI
      } = II;
      const AI = `${QI}Title`;
      return (0, pI.jsx)(cI.c, {
        show: RI,
        close: sI,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, pI.jsxs)("section", {
          className: OI()("ContainmentBoardPanel", QI),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": AI,
          children: [TI && (0, pI.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: TI
          }), (0, pI.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, pI.jsx)("h2", {
              id: AI,
              className: "VisuallyHidden",
              children: WI
            }), eI, (0, pI.jsx)(JI.o, {
              onClick: sI
            })]
          }), (0, pI.jsx)("div", {
            className: "BoardBody",
            children: lI
          }), void 0 !== gI && (0, pI.jsx)("footer", {
            className: OI()("BoardStatus", {
              Refused: MI
            }),
            children: gI
          })]
        })
      })
    }

    function dI(II) {
      let {
        itemName: RI
      } = II;
      return (0, pI.jsx)(qI.d, {
        itemName: RI,
        amount: 0
      })
    }

    function jI(II) {
      let {
        anomalyId: RI,
        caught: sI
      } = II;
      const QI = (0, WI.useRef)(null);
      return (0, zI.c)(QI, !sI), (0, pI.jsx)("span", {
        ref: QI,
        className: OI()("BoardMugshot", {
          Uncaught: !sI
        }),
        children: (0, pI.jsx)("img", {
          src: HI(RI, sI),
          alt: "",
          draggable: !1
        })
      })
    }

    function nI(II) {
      let {
        itemName: RI,
        amount: sI,
        GO: WI,
        inTile: QI = !1
      } = II;
      return (0, pI.jsx)(XI.g, {
        delayShow: 200,
        hoverOnly: QI,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, pI.jsx)(LI, {
          itemName: RI,
          amount: sI,
          GO: WI
        }),
        children: (0, pI.jsxs)("span", {
          className: OI()("BoardChip", {
            Short: void 0 !== WI && WI < sI
          }),
          children: [(0, pI.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, pI.jsx)(dI, {
              itemName: RI
            })
          }), sI.toLocaleString()]
        })
      })
    }
    const ZI = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function LI(II) {
      var RI;
      let {
        itemName: sI,
        amount: WI,
        GO: QI
      } = II;
      const {
        t: TI
      } = (0, AI.H)(), eI = (0, EI.e)("itemInfo", (II => II[sI])), {
        lore: gI,
        droppedBy: MI
      } = function(II) {
        if ("string" !== typeof II) return {
          lore: II,
          droppedBy: null
        };
        const RI = ZI.exec(II);
        return null === RI ? {
          lore: II,
          droppedBy: null
        } : {
          lore: "" === RI[1] ? void 0 : RI[1],
          droppedBy: RI[2]
        }
      }(null === eI || void 0 === eI ? void 0 : eI.description);
      return (0, pI.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, pI.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, pI.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, pI.jsx)(dI, {
              itemName: sI
            })
          }), (0, pI.jsx)(wI.c, {
            text: null !== (RI = null === eI || void 0 === eI ? void 0 : eI.displayName) && void 0 !== RI ? RI : sI,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== gI || null !== MI) && (0, pI.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== gI && (0, pI.jsx)(wI.c, {
            text: gI,
            className: "BoardChipTooltipDescription"
          }), null !== MI && (0, pI.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, pI.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: TI(`${vI}:chipDroppedBy`)
            }), MI]
          })]
        }), void 0 !== QI && (0, pI.jsxs)("div", {
          className: OI()("BoardChipTooltipHeld", {
            Short: QI < WI
          }),
          children: [(0, pI.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: TI(`${vI}:chipYouHave`)
          }), (0, pI.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, pI.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: QI.toLocaleString()
            }), ` / ${WI.toLocaleString()}`]
          }), (0, pI.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, pI.jsx)("span", {
              style: {
                width: (WI > 0 ? 100 * Math.min(1, QI / WI) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function CI(II) {
      let {
        icon: RI,
        name: sI,
        selected: WI,
        locked: QI,
        className: TI,
        buttonRef: eI,
        onSelect: gI,
        children: MI
      } = II;
      return (0, pI.jsxs)("button", {
        ref: eI,
        type: "button",
        className: OI()("BoardTile", TI, {
          Selected: WI,
          Locked: QI
        }),
        onClick: gI,
        children: [(0, pI.jsx)("span", {
          className: "BoardTileIcon",
          children: RI
        }), (0, pI.jsx)("span", {
          className: "BoardTileName",
          children: sI
        }), MI]
      })
    }

    function FI(II) {
      let {
        icon: RI,
        name: sI,
        children: WI
      } = II;
      return (0, pI.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, pI.jsx)("span", {
          className: "BoardDetailIcon",
          children: RI
        }), (0, pI.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, pI.jsx)("h3", {
            children: sI
          }), (0, pI.jsx)("span", {
            className: "BoardDetailStatus",
            children: WI
          })]
        })]
      })
    }

    function iI(II) {
      let {
        coins: RI,
        children: sI
      } = II;
      return (0, pI.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, pI.jsx)(nI, {
          itemName: KI,
          amount: RI
        }), sI]
      })
    }
    var mI = sI(41740);
    const VI = "containmentCodexView";
    class DI extends mI.b {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = II => {
          this.selectedId = II, this.emit()
        }
      }
      rA(II) {
        this.entries = II.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const BI = {
        codexAnyDifficulty: `${vI}:codexNeedsAny`,
        codexNormalOnly: `${vI}:codexNeedsNormal`,
        codexHardOnly: `${vI}:codexNeedsHard`
      },
      tI = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      fI = {
        codexContained: `${vI}:codexContainedBadge`,
        codexEncountered: `${vI}:codexEncounteredBadge`,
        codexUnidentified: `${vI}:codexUnidentifiedBadge`
      },
      YI = ["94%", "81%", "88%", "46%", "72%"];

    function UI(II) {
      let {
        entry: RI
      } = II;
      const {
        t: sI
      } = (0, AI.H)();
      return (0, pI.jsx)("span", {
        className: OI()("BoardBadge", tI[RI.codexEntryState]),
        children: sI(fI[RI.codexEntryState])
      })
    }

    function GI(II) {
      const {
        t: RI
      } = (0, AI.H)();
      return "codexUnidentified" === II.codexEntryState ? RI(`${vI}:codexUnidentifiedName`) : II.codexEntryName
    }

    function uI(II) {
      let {
        entry: RI
      } = II;
      return "codexUnidentified" === RI.codexEntryState ? (0, pI.jsx)(dI, {
        itemName: "Book"
      }) : (0, pI.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, pI.jsx)(jI, {
          anomalyId: RI.codexEntryId,
          caught: "codexContained" === RI.codexEntryState
        }), (0, pI.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function NI(II) {
      let {
        entry: RI,
        selected: sI,
        onSelect: WI
      } = II;
      const QI = "codexUnidentified" === RI.codexEntryState;
      return (0, pI.jsxs)(CI, {
        icon: (0, pI.jsx)(uI, {
          entry: RI
        }),
        name: GI(RI),
        selected: sI,
        locked: QI,
        className: OI()("CodexFolder", tI[RI.codexEntryState]),
        onSelect: () => {
          WI(RI.codexEntryId)
        },
        children: [!QI && (0, pI.jsx)(UI, {
          entry: RI
        }), QI && (0, pI.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function aI(II) {
      let {
        count: RI
      } = II;
      const sI = [];
      for (let WI = Math.min(RI, 25); WI > 0; WI -= 5) sI.push(Math.min(WI, 5));
      return (0, pI.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: sI.map(((II, RI) => (0, pI.jsx)("span", {
          className: OI()("CodexTallyGroup", {
            Gate: 5 === II
          }),
          children: Array.from({
            length: Math.min(II, 4)
          }, ((II, RI) => (0, pI.jsx)("span", {
            className: "CodexTallyMark"
          }, RI)))
        }, RI)))
      })
    }

    function oI(II) {
      let {
        contained: RI,
        total: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)();
      return (0, pI.jsxs)("div", {
        className: "CodexProgress",
        children: [WI(`${vI}:codexProgress`, {
          contained: String(RI),
          total: String(sI)
        }), (0, pI.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, pI.jsx)("span", {
            style: {
              width: RI / sI * 100 + "%"
            }
          })
        })]
      })
    }

    function PI(II) {
      let {
        entry: RI,
        fileNumber: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)(), QI = "codexContained" === RI.codexEntryState;
      return (0, pI.jsx)("section", {
        className: "BoardDetail",
        children: (0, pI.jsxs)("article", {
          className: OI()("CodexDossier", tI[RI.codexEntryState]),
          children: [(0, pI.jsx)("span", {
            className: "CodexFileNumber",
            children: WI(`${vI}:codexFileNumber`, {
              number: String(sI).padStart(3, "0")
            })
          }), (0, pI.jsx)(FI, {
            icon: (0, pI.jsx)(uI, {
              entry: RI
            }),
            name: GI(RI),
            children: (0, pI.jsx)(UI, {
              entry: RI
            })
          }), QI && (0, pI.jsxs)(pI.Fragment, {
            children: [(0, pI.jsx)("p", {
              className: "BoardDescription",
              children: RI.codexEntryLore
            }), (0, pI.jsxs)("p", {
              className: "CodexTally",
              children: [WI(`${vI}:codexContainments`, {
                count: String(RI.codexEntryContainedCount)
              }), (0, pI.jsx)(aI, {
                count: RI.codexEntryContainedCount
              })]
            }), (0, pI.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: WI(`${vI}:codexContainedBadge`)
            })]
          }), !QI && (0, pI.jsxs)(pI.Fragment, {
            children: [(0, pI.jsxs)("div", {
              className: "CodexRedaction",
              children: [YI.map((II => (0, pI.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: II
                }
              }, II))), (0, pI.jsx)("p", {
                className: "CodexRedacted",
                children: WI(`${vI}:codexRedacted`)
              })]
            }), "" !== RI.codexEntryHint && (0, pI.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, pI.jsx)("h4", {
                children: WI(`${vI}:codexHintLabel`)
              }), (0, pI.jsx)("p", {
                children: RI.codexEntryHint
              })]
            }), (0, pI.jsx)("p", {
              className: "CodexClearance",
              children: WI(BI[RI.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function yI(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, lI.i)(VI, RI.getSnapshot()),
        {
          t: WI
        } = (0, AI.H)();
      if (0 === sI.entries.length) return null;
      const QI = sI.entries.find((II => II.codexEntryId === sI.selectedId)),
        TI = sI.entries.filter((II => "codexContained" === II.codexEntryState)).length,
        eI = sI.entries.map((II => II.codexEntryId)).sort().indexOf(QI.codexEntryId) + 1;
      return (0, pI.jsxs)(rI, {
        open: sI.open,
        onDismiss: RI.dismiss,
        title: WI(`${vI}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, pI.jsx)(oI, {
          contained: TI,
          total: sI.entries.length
        }),
        children: [(0, pI.jsx)("div", {
          className: "BoardTiles",
          children: sI.entries.map((II => (0, pI.jsx)(NI, {
            entry: II,
            selected: II === QI,
            onSelect: RI.select
          }, II.codexEntryId)))
        }), (0, pI.jsx)(PI, {
          entry: QI,
          fileNumber: eI
        })]
      })
    }
    var hI = sI(421),
      IR = sI(36641);
    class RR extends mI.b {
      constructor(II, RI, sI, WI, QI, TI) {
        super(II, RI, sI), this.requests = WI, this.toRequest = QI, this.predict = TI, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = II => {
          this.selectedId = II, this.emit()
        }, this.act = (II, RI) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(II, RI), this.rollBack)) return;
          const sI = this.predict(this.board, II, RI);
          null !== sI && (this.board = sI.board, this.notice = sI.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = WI.subscribe((() => {
          this.emit()
        }))
      }
      rA(II) {
        const RI = this.messageOpens(II);
        if (RI && this.open) return this.board === this.confirmed && (this.board = II), this.confirmed = II, void this.emit();
        this.board = II, this.confirmed = II;
        const sI = this.requests.settle();
        if (RI) return this.notice = null, this.selectedId = this.openingSelection(II), void this.show();
        const WI = this.messageNotice(II);
        (null !== WI || sI) && (this.notice = WI), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function sR(II, RI) {
      return II.loadoutCoins >= RI.loadoutCostCoins && RI.loadoutCostParts.every((RI => function(II, RI) {
        return WR(II, RI).loadoutHeldPartAmount
      }(II, RI.loadoutPartCurrency) >= RI.loadoutPartAmount))
    }

    function WR(II, RI) {
      return II.loadoutHeldParts.find((II => II.loadoutHeldPartCurrency === RI))
    }

    function QR(II, RI) {
      return II.loadoutSlots.find((II => II.loadoutSlotKind === RI))
    }

    function TR(II) {
      return II.loadoutPerks.filter((II => II.loadoutPerkEquipped)).length >= II.loadoutMaxPerks
    }

    function eR(II, RI, sI) {
      for (const QI of II.loadoutSlots) {
        const WI = QI.loadoutSlotOptions.find((II => II.loadoutOptionId === sI));
        if (WI) return "loadoutArmour" === QI.loadoutSlotKind ? MR(II, QI, WI, RI) : gR(II, QI, WI, RI)
      }
      const WI = II.loadoutPerks.find((II => II.loadoutPerkId === sI));
      return WI ? function(II, RI, sI) {
        const WI = RI.loadoutPerkOwned,
          QI = RI.loadoutPerkEquipped,
          TI = RI.loadoutPerkName,
          eI = TR(II);
        if ("loadoutUnlock" === sI) {
          if (WI || !sR(II, RI.loadoutPerkCost)) return null;
          const sI = {
            ...RI,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !eI
          };
          return {
            board: lR(AR(II, RI.loadoutPerkCost), sI),
            notice: cR(eI ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", TI)
          }
        }
        if ("loadoutUpgrade" === sI || !WI || "loadoutEquip" === sI === QI || !QI && eI) return null;
        return {
          board: lR(II, {
            ...RI,
            loadoutPerkEquipped: !QI
          }),
          notice: cR(QI ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", TI)
        }
      }(II, WI, RI) : null
    }

    function gR(II, RI, sI, WI) {
      const QI = sI.loadoutOptionOwnedTier,
        TI = sI.loadoutOptionName;
      if ("loadoutEquip" === WI) return 0 === QI ? null : {
        board: OR(II, RI, sI.loadoutOptionId, null),
        notice: cR("loadoutNoticeEquipped", TI)
      };
      const eI = "loadoutUnlock" === WI;
      if (eI && 0 !== QI || "loadoutUpgrade" === WI && (0 === QI || QI >= sI.loadoutOptionTiers.length) || "loadoutUnequip" === WI) return null;
      const gI = sI.loadoutOptionTiers[QI].loadoutTierCost;
      if (!sR(II, gI)) return null;
      const MI = {
          ...sI,
          loadoutOptionOwnedTier: QI + 1
        },
        OI = eI ? sI.loadoutOptionId : RI.loadoutSlotEquippedId;
      return {
        board: OR(AR(II, gI), RI, OI, MI),
        notice: eI ? cR("loadoutNoticeUnlocked", TI) : cR("loadoutNoticeUpgraded", TI, QI + 1)
      }
    }

    function MR(II, RI, sI, WI) {
      const QI = sI.loadoutOptionOwnedTier > 0,
        TI = sI.loadoutOptionName;
      if ("loadoutEquip" === WI && QI) return {
        board: OR(II, RI, sI.loadoutOptionId, null),
        notice: cR("loadoutNoticeEquipped", TI)
      };
      const eI = sI.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== WI || QI || !sR(II, eI) ? null : {
        board: OR(AR(II, eI), RI, sI.loadoutOptionId, {
          ...sI,
          loadoutOptionOwnedTier: 1
        }),
        notice: cR("loadoutNoticeUnlocked", TI)
      }
    }

    function OR(II, RI, sI, WI) {
      const QI = {
        ...RI,
        loadoutSlotEquippedId: sI,
        loadoutSlotOptions: RI.loadoutSlotOptions.map((II => null !== WI && II.loadoutOptionId === WI.loadoutOptionId ? WI : II))
      };
      return {
        ...II,
        loadoutSlots: II.loadoutSlots.map((II => II === RI ? QI : II))
      }
    }

    function lR(II, RI) {
      return {
        ...II,
        loadoutPerks: II.loadoutPerks.map((II => II.loadoutPerkId === RI.loadoutPerkId ? RI : II))
      }
    }

    function AR(II, RI) {
      return {
        ...II,
        loadoutCoins: II.loadoutCoins - RI.loadoutCostCoins,
        loadoutHeldParts: II.loadoutHeldParts.map((II => {
          const sI = RI.loadoutCostParts.find((RI => RI.loadoutPartCurrency === II.loadoutHeldPartCurrency));
          return sI ? {
            ...II,
            loadoutHeldPartAmount: II.loadoutHeldPartAmount - sI.loadoutPartAmount
          } : II
        }))
      }
    }

    function cR(II, RI) {
      return {
        loadoutNoticeKey: II,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: RI,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const zR = "containmentLoadoutView";
    class JR extends RR {
      constructor(II, RI, sI, WI) {
        super(II, RI, sI, WI, ((II, RI) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: II,
            loadoutOptionId: RI
          }
        })), eR), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = II => {
          this.slot = II, this.selectedId = qR(this.board, II), this.emit()
        }
      }
      messageOpens(II) {
        return II.loadoutMessageOpens
      }
      messageNotice(II) {
        return II.loadoutNotice
      }
      openingSelection(II) {
        return qR(II, this.slot)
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

    function qR(II, RI) {
      if ("loadoutPerks" === RI) {
        var sI;
        const RI = II.loadoutPerks;
        return (null !== (sI = RI.find((II => II.loadoutPerkEquipped))) && void 0 !== sI ? sI : RI[0]).loadoutPerkId
      }
      return QR(II, RI).loadoutSlotEquippedId
    }
    const XR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var wR = sI(40040),
      ER = sI(1557);
    const kR = {
        loadoutPrimary: `${vI}:loadoutSlotPrimary`,
        loadoutSecondary: `${vI}:loadoutSlotSecondary`,
        loadoutOffensive: `${vI}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${vI}:loadoutSlotSelfHelp`,
        loadoutArmour: `${vI}:loadoutSlotArmour`,
        loadoutPerks: `${vI}:loadoutSlotPerks`
      },
      bR = {
        section: "right",
        qz: "bottom",
        act: "top"
      },
      xR = (0, WI.createContext)({
        step: null,
        targetRef: () => {}
      });

    function SR() {
      const {
        step: II,
        targetRef: RI
      } = (0, WI.useContext)(xR);
      return (sI, WI) => (null === II || void 0 === II ? void 0 : II.kind) === sI && II.id === WI ? RI : void 0
    }

    function HR(II, RI) {
      const sI = RI.loadoutTargetId;
      if ("loadoutPerks" === RI.loadoutTargetSection) {
        const RI = II.loadoutPerks.find((II => II.loadoutPerkId === sI));
        return {
          name: RI.loadoutPerkName,
          owned: RI.loadoutPerkOwned,
          equipped: RI.loadoutPerkEquipped
        }
      }
      const WI = QR(II, RI.loadoutTargetSection),
        QI = WI.loadoutSlotOptions.find((II => II.loadoutOptionId === sI));
      return {
        name: QI.loadoutOptionName,
        owned: QI.loadoutOptionOwnedTier > 0,
        equipped: WI.loadoutSlotEquippedId === sI
      }
    }

    function pR(II, RI, sI, WI) {
      const [QI, TI] = II(`${vI}:${RI}`, {
        [sI]: "\x01"
      }).split("\x01");
      return (0, pI.jsxs)(pI.Fragment, {
        children: [QI, (0, pI.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: WI
        }), TI]
      })
    }

    function vR(II) {
      let {
        view: RI,
        onDismiss: sI,
        children: QI
      } = II;
      const {
        t: TI
      } = (0, AI.H)(), eI = RI.loadout, gI = RI.open ? eI.loadoutWalkthrough.map((II => ({
        target: II,
        info: HR(eI, II)
      }))).find((II => {
        let {
          info: RI
        } = II;
        return !RI.equipped
      })) : void 0;
      let MI = null,
        OI = null;
      if (void 0 !== gI) {
        const {
          target: II,
          info: sI
        } = gI;
        RI.slot !== II.loadoutTargetSection ? (MI = {
          kind: "section",
          id: II.loadoutTargetSection
        }, OI = pR(TI, "loadoutWalkthroughSection", "section", TI(kR[II.loadoutTargetSection]))) : RI.selectedId !== II.loadoutTargetId ? (MI = {
          kind: "qz",
          id: II.loadoutTargetId
        }, OI = pR(TI, "loadoutWalkthroughPick", "name", sI.name)) : (MI = {
          kind: "act",
          id: II.loadoutTargetId
        }, OI = pR(TI, sI.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", sI.name))
      }
      const lI = null === MI ? null : function(II) {
          return `${II.kind}:${II.id}`
        }(MI),
        [cI, zI] = (0, WI.useState)(null),
        JI = (0, WI.useCallback)((II => {
          zI((RI => null !== II ? {
            key: lI,
            node: II
          } : (null === RI || void 0 === RI ? void 0 : RI.key) === lI ? null : RI))
        }), [lI]),
        qI = null !== lI && (null === cI || void 0 === cI ? void 0 : cI.key) === lI ? cI.node : null;
      return (0, pI.jsxs)(xR.Provider, {
        value: {
          step: MI,
          targetRef: JI
        },
        children: [QI, null !== MI && null !== qI && (0, pI.jsx)(KR, {
          target: qI,
          placement: bR[MI.kind],
          onDismiss: sI,
          children: OI
        }, lI)]
      })
    }

    function KR(II) {
      let {
        target: RI,
        placement: sI,
        onDismiss: QI,
        children: TI
      } = II;
      const {
        t: eI
      } = (0, AI.H)(), gI = (0, WI.useRef)(RI);
      return gI.current = RI, (0, ER.s)("popup", gI, QI), (0, pI.jsxs)(wR.g, {
        target: RI,
        placement: sI,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, pI.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, pI.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: XR,
            alt: "",
            draggable: !1
          }), (0, pI.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: eI(`${vI}:operatorName`)
          }), (0, pI.jsx)(JI.o, {
            onClick: QI,
            ariaLabel: eI(`${vI}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, pI.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: TI
        })]
      })
    }
    const rR = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function dR(II) {
      let {
        cost: RI,
        loadout: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)();
      return RI.loadoutCostCoins <= 0 && 0 === RI.loadoutCostParts.length ? (0, pI.jsx)("span", {
        className: "LoadoutCost",
        children: WI(`${vI}:loadoutFree`)
      }) : (0, pI.jsxs)("span", {
        className: "LoadoutCost",
        children: [RI.loadoutCostCoins > 0 && (0, pI.jsx)(nI, {
          itemName: KI,
          amount: RI.loadoutCostCoins,
          GO: sI.loadoutCoins
        }), RI.loadoutCostParts.map((II => {
          const RI = WR(sI, II.loadoutPartCurrency);
          return (0, pI.jsx)(nI, {
            itemName: RI.loadoutHeldPartItem,
            amount: II.loadoutPartAmount,
            GO: RI.loadoutHeldPartAmount
          }, II.loadoutPartCurrency)
        }))]
      })
    }
    const jR = {
      loadoutStatFireRate: `${vI}:loadoutUnitPerMinute`,
      loadoutStatReload: `${vI}:loadoutUnitSeconds`,
      loadoutStatResupply: `${vI}:loadoutUnitSeconds`
    };

    function nR(II) {
      return "loadoutStatPotency" === II.loadoutStatKind ? (0, hI.Z)(II.loadoutStatValue) : String(II.loadoutStatValue)
    }

    function ZR(II) {
      var RI;
      let {
        option: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)(), QI = sI.loadoutOptionTiers, TI = null === (RI = QI[0]) || void 0 === RI ? void 0 : RI.loadoutTierStats.map((II => II.loadoutStatKind));
      if (!TI || 0 === TI.length) return null;
      const eI = sI.loadoutOptionOwnedTier,
        gI = (II, RI) => {
          var sI;
          return null === (sI = QI[II]) || void 0 === sI ? void 0 : sI.loadoutTierStats.find((II => II.loadoutStatKind === RI))
        };
      return (0, pI.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, pI.jsx)("thead", {
          children: (0, pI.jsxs)("tr", {
            children: [(0, pI.jsx)("th", {}), QI.map(((II, RI) => (0, pI.jsx)("th", {
              className: OI()({
                Current: RI + 1 === eI,
                Next: RI === eI
              }),
              children: WI(`${vI}:loadoutTier`, {
                tier: (0, hI.Z)(RI + 1)
              })
            }, RI)))]
          })
        }), (0, pI.jsx)("tbody", {
          children: TI.map((II => {
            const RI = jR[II];
            return (0, pI.jsxs)("tr", {
              children: [(0, pI.jsxs)("th", {
                scope: "row",
                children: [WI(`${vI}:${II}`), RI && (0, pI.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: WI(RI)
                })]
              }), QI.map(((RI, sI) => {
                const WI = gI(sI, II),
                  QI = sI > 0 ? gI(sI - 1, II) : void 0,
                  TI = WI && QI ? WI.loadoutStatValue - QI.loadoutStatValue : 0,
                  MI = rR.has(II) ? TI < 0 : TI > 0,
                  lI = sI === eI;
                return (0, pI.jsxs)("td", {
                  className: OI()({
                    Current: sI + 1 === eI,
                    Next: lI,
                    Gain: MI,
                    Owned: sI < eI
                  }),
                  children: [lI && MI && (0, pI.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: TI < 0 ? "\u25bc" : "\u25b2"
                  }), WI ? nR(WI) : "-"]
                }, sI)
              }))]
            }, II)
          }))
        })]
      })
    }

    function LR(II) {
      let {
        view: RI,
        controller: sI,
        slot: WI,
        option: QI
      } = II;
      const {
        t: TI
      } = (0, AI.H)(), eI = RI.loadout, gI = QI.loadoutOptionOwnedTier, MI = QI.loadoutOptionTiers.length, OI = WI.loadoutSlotEquippedId === QI.loadoutOptionId, lI = gI < MI ? QI.loadoutOptionTiers[gI].loadoutTierCost : null, cI = null !== lI && sR(eI, lI), zI = QI.loadoutOptionId, qI = SR();
      return (0, pI.jsxs)(pI.Fragment, {
        children: [(0, pI.jsx)(FR, {
          icon: QI.loadoutOptionIcon,
          name: QI.loadoutOptionName,
          status: 0 === gI ? TI(`${vI}:loadoutLocked`) : MI > 1 ? TI(`${vI}:loadoutTier`, {
            tier: (0, hI.Z)(gI)
          }) : null,
          locked: 0 === gI,
          equipped: OI
        }), (0, pI.jsx)("p", {
          className: "BoardDescription",
          children: QI.loadoutOptionDescription
        }), (0, pI.jsx)(ZR, {
          option: QI
        }), (0, pI.jsxs)("div", {
          ref: qI("act", zI),
          className: "BoardActions",
          children: [null !== lI && (0, pI.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, pI.jsx)(dR, {
              cost: lI,
              loadout: eI
            }), (0, pI.jsx)(JI.s, {
              disabled: !cI || RI.pending,
              onClick: () => {
                sI.act(0 === gI ? "loadoutUnlock" : "loadoutUpgrade", zI)
              },
              children: 0 === gI ? TI(`${vI}:loadoutUnlock`) : TI(`${vI}:loadoutUpgrade`, {
                tier: (0, hI.Z)(gI + 1)
              })
            })]
          }), null === lI && MI > 1 && (0, pI.jsx)("span", {
            className: "BoardHint",
            children: TI(`${vI}:loadoutMaxed`)
          }), gI > 0 && !OI && (0, pI.jsx)(JI.g, {
            disabled: RI.pending,
            onClick: () => {
              sI.act("loadoutEquip", zI)
            },
            children: TI(`${vI}:loadoutEquip`)
          })]
        })]
      })
    }

    function CR(II) {
      let {
        view: RI,
        controller: sI,
        perk: WI
      } = II;
      const {
        t: QI
      } = (0, AI.H)(), TI = RI.loadout, eI = TR(TI), gI = WI.loadoutPerkId, MI = SR();
      return (0, pI.jsxs)(pI.Fragment, {
        children: [(0, pI.jsx)(FR, {
          icon: WI.loadoutPerkIcon,
          name: WI.loadoutPerkName,
          status: WI.loadoutPerkOwned ? null : QI(`${vI}:loadoutLocked`),
          locked: !WI.loadoutPerkOwned,
          equipped: WI.loadoutPerkEquipped
        }), (0, pI.jsx)("p", {
          className: "BoardDescription",
          children: WI.loadoutPerkDescription
        }), (0, pI.jsxs)("div", {
          ref: MI("act", gI),
          className: "BoardActions",
          children: [!WI.loadoutPerkOwned && (0, pI.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, pI.jsx)(dR, {
              cost: WI.loadoutPerkCost,
              loadout: TI
            }), (0, pI.jsx)(JI.s, {
              disabled: !sR(TI, WI.loadoutPerkCost) || RI.pending,
              onClick: () => {
                sI.act("loadoutUnlock", gI)
              },
              children: QI(`${vI}:loadoutUnlock`)
            })]
          }), WI.loadoutPerkOwned && !WI.loadoutPerkEquipped && (0, pI.jsx)(JI.g, {
            disabled: eI || RI.pending,
            onClick: () => {
              sI.act("loadoutEquip", gI)
            },
            children: QI(`${vI}:loadoutEquip`)
          }), WI.loadoutPerkOwned && !WI.loadoutPerkEquipped && eI && (0, pI.jsx)("span", {
            className: "BoardHint",
            children: QI(`${vI}:loadoutSocketsFullHint`)
          }), WI.loadoutPerkEquipped && (0, pI.jsx)(JI.V, {
            disabled: RI.pending,
            onClick: () => {
              sI.act("loadoutUnequip", gI)
            },
            children: QI(`${vI}:loadoutUnequip`)
          })]
        })]
      })
    }

    function FR(II) {
      let {
        icon: RI,
        name: sI,
        status: WI,
        locked: QI,
        equipped: TI
      } = II;
      const {
        t: eI
      } = (0, AI.H)();
      return (0, pI.jsxs)(FI, {
        icon: (0, pI.jsx)(dI, {
          itemName: RI
        }),
        name: sI,
        children: [null !== WI && (0, pI.jsx)("span", {
          className: OI()("LoadoutStatusText", {
            Locked: QI
          }),
          children: WI
        }), TI && (0, pI.jsx)("span", {
          className: "BoardBadge",
          children: eI(`${vI}:loadoutEquippedBadge`)
        })]
      })
    }

    function iR(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const WI = RI.loadout;
      if ("loadoutPerks" === RI.slot) {
        const II = WI.loadoutPerks.find((II => II.loadoutPerkId === RI.selectedId));
        return (0, pI.jsx)("section", {
          className: "BoardDetail",
          children: II && (0, pI.jsx)(CR, {
            view: RI,
            controller: sI,
            perk: II
          })
        })
      }
      const QI = QR(WI, RI.slot),
        TI = QI.loadoutSlotOptions.find((II => II.loadoutOptionId === RI.selectedId));
      return (0, pI.jsx)("section", {
        className: "BoardDetail",
        children: TI && (0, pI.jsx)(LR, {
          view: RI,
          controller: sI,
          slot: QI,
          option: TI
        })
      })
    }

    function mR(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)(), QI = RI.loadout, TI = SR();
      return (0, pI.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": WI(`${vI}:loadoutKit`),
        children: [QI.loadoutSlots.map((II => {
          const QI = II.loadoutSlotOptions.find((RI => RI.loadoutOptionId === II.loadoutSlotEquippedId));
          return (0, pI.jsxs)("button", {
            ref: TI("section", II.loadoutSlotKind),
            type: "button",
            className: OI()("LoadoutKitSlot", {
              Selected: RI.slot === II.loadoutSlotKind
            }),
            onClick: () => {
              sI.selectSlot(II.loadoutSlotKind)
            },
            children: [(0, pI.jsx)("span", {
              className: "LoadoutKitIcon",
              children: QI && (0, pI.jsx)(dI, {
                itemName: QI.loadoutOptionIcon
              })
            }), (0, pI.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, pI.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, pI.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: WI(kR[II.loadoutSlotKind])
                }), QI && (0, pI.jsx)(IR.b, {
                  owned: QI.loadoutOptionOwnedTier,
                  total: QI.loadoutOptionTiers.length
                })]
              }), (0, pI.jsx)("span", {
                className: "LoadoutKitName",
                children: null === QI || void 0 === QI ? void 0 : QI.loadoutOptionName
              })]
            })]
          }, II.loadoutSlotKind)
        })), (0, pI.jsx)(VR, {
          view: RI,
          controller: sI
        })]
      })
    }

    function VR(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)(), QI = RI.loadout, TI = QI.loadoutPerks.filter((II => II.loadoutPerkEquipped)), eI = SR();
      return (0, pI.jsxs)("button", {
        ref: eI("section", "loadoutPerks"),
        type: "button",
        className: OI()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === RI.slot
        }),
        onClick: () => {
          sI.selectSlot("loadoutPerks")
        },
        children: [(0, pI.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, pI.jsx)("span", {
            className: "LoadoutKitLabel",
            children: WI(kR.loadoutPerks)
          }), (0, pI.jsx)("span", {
            className: "LoadoutPerkCount",
            children: WI(`${vI}:loadoutPerkCount`, {
              equipped: String(TI.length),
              max: String(QI.loadoutMaxPerks)
            })
          })]
        }), (0, pI.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: QI.loadoutMaxPerks
          }, ((II, RI) => {
            const sI = TI[RI];
            return (0, pI.jsxs)("span", {
              className: OI()("LoadoutSocket", {
                Filled: sI,
                Empty: !sI
              }),
              children: [(0, pI.jsx)("span", {
                className: "LoadoutSocketWell",
                children: sI && (0, pI.jsx)(dI, {
                  itemName: sI.loadoutPerkIcon
                })
              }), (0, pI.jsx)("span", {
                className: "LoadoutSocketName",
                children: sI ? sI.loadoutPerkName : WI(`${vI}:loadoutPerkSocketEmpty`)
              })]
            }, RI)
          }))
        })]
      })
    }

    function DR(II) {
      let {
        icon: RI,
        name: sI,
        selected: WI,
        equipped: QI,
        locked: TI,
        ownedTier: eI,
        tiers: gI,
        buttonRef: MI,
        onSelect: OI
      } = II;
      const {
        t: lI
      } = (0, AI.H)();
      return (0, pI.jsxs)(CI, {
        icon: (0, pI.jsx)(dI, {
          itemName: RI
        }),
        name: sI,
        selected: WI,
        locked: TI,
        buttonRef: MI,
        onSelect: OI,
        children: [QI && (0, pI.jsx)("span", {
          className: "BoardBadge",
          children: lI(`${vI}:loadoutEquippedBadge`)
        }), TI && (0, pI.jsx)("span", {
          className: "BoardBadge Muted",
          children: lI(`${vI}:loadoutLocked`)
        }), !TI && (0, pI.jsx)(IR.b, {
          owned: eI,
          total: gI
        })]
      })
    }

    function BR(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const WI = RI.loadout,
        QI = SR();
      if ("loadoutPerks" === RI.slot) return (0, pI.jsx)("div", {
        className: "BoardTiles",
        children: WI.loadoutPerks.map((II => (0, pI.jsx)(DR, {
          icon: II.loadoutPerkIcon,
          name: II.loadoutPerkName,
          selected: RI.selectedId === II.loadoutPerkId,
          equipped: II.loadoutPerkEquipped,
          locked: !II.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: QI("qz", II.loadoutPerkId),
          onSelect: () => {
            sI.select(II.loadoutPerkId)
          }
        }, II.loadoutPerkId)))
      });
      const TI = QR(WI, RI.slot);
      return (0, pI.jsx)("div", {
        className: "BoardTiles",
        children: TI.loadoutSlotOptions.map((II => (0, pI.jsx)(DR, {
          icon: II.loadoutOptionIcon,
          name: II.loadoutOptionName,
          selected: RI.selectedId === II.loadoutOptionId,
          equipped: TI.loadoutSlotEquippedId === II.loadoutOptionId,
          locked: 0 === II.loadoutOptionOwnedTier,
          ownedTier: II.loadoutOptionOwnedTier,
          tiers: II.loadoutOptionTiers.length,
          buttonRef: QI("qz", II.loadoutOptionId),
          onSelect: () => {
            sI.select(II.loadoutOptionId)
          }
        }, II.loadoutOptionId)))
      })
    }

    function tR(II) {
      let {
        loadout: RI
      } = II;
      return (0, pI.jsx)(iI, {
        coins: RI.loadoutCoins,
        children: RI.loadoutHeldParts.filter((II => II.loadoutHeldPartAmount > 0)).map((II => (0, pI.jsx)(nI, {
          itemName: II.loadoutHeldPartItem,
          amount: II.loadoutHeldPartAmount
        }, II.loadoutHeldPartCurrency)))
      })
    }

    function fR(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, lI.i)(zR, RI.getSnapshot()),
        {
          t: WI
        } = (0, AI.H)();
      if (null === sI.loadout) return null;
      const QI = sI.notice;
      return (0, pI.jsx)(vR, {
        view: sI,
        onDismiss: RI.dismiss,
        children: (0, pI.jsxs)(rI, {
          open: sI.open,
          onDismiss: RI.dismiss,
          title: WI(`${vI}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, pI.jsx)(tR, {
            loadout: sI.loadout
          }),
          statusRefused: null === QI || void 0 === QI ? void 0 : QI.loadoutNoticeRefused,
          status: (0, pI.jsxs)(pI.Fragment, {
            children: [(0, pI.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: WI(`${vI}:loadoutRadioBadge`)
            }), null !== QI && WI(`${vI}:${QI.loadoutNoticeKey}`, {
              name: QI.loadoutNoticeName,
              tier: (0, hI.Z)(QI.loadoutNoticeTier),
              max: String(sI.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, pI.jsx)(mR, {
            view: sI,
            controller: RI
          }), (0, pI.jsx)(BR, {
            view: sI,
            controller: RI
          }), (0, pI.jsx)(iR, {
            view: sI,
            controller: RI
          })]
        })
      })
    }

    function YR(II, RI, sI) {
      const WI = II.locatorEntries.find((II => II.locatorEntryId === sI));
      if (!WI) return null;
      const QI = WI.locatorEntryName;
      if ("locatorDisarm" === RI) return WI.locatorEntryArmed ? {
        board: UR(II, null),
        notice: GR("locatorNoticeDisarmed", QI)
      } : null;
      if ("locatorArm" === RI) return WI.locatorEntryOwned && !WI.locatorEntryArmed ? {
        board: UR(II, sI),
        notice: GR("locatorNoticeArmed", QI)
      } : null;
      if (WI.locatorEntryOwned || II.locatorCoins < WI.locatorEntryPrice) return null;
      const TI = UR({
        ...II,
        locatorCoins: II.locatorCoins - WI.locatorEntryPrice
      }, sI);
      return {
        board: {
          ...TI,
          locatorEntries: TI.locatorEntries.map((II => II.locatorEntryId === sI ? {
            ...II,
            locatorEntryOwned: !0
          } : II))
        },
        notice: GR("locatorNoticeBought", QI)
      }
    }

    function UR(II, RI) {
      return {
        ...II,
        locatorEntries: II.locatorEntries.map((II => {
          const sI = II.locatorEntryId === RI;
          return II.locatorEntryArmed === sI ? II : {
            ...II,
            locatorEntryArmed: sI
          }
        }))
      }
    }

    function GR(II, RI) {
      return {
        locatorNoticeKey: II,
        locatorNoticeRefused: !1,
        locatorNoticeName: RI
      }
    }
    const uR = "containmentLocatorView";
    class NR extends RR {
      constructor(II, RI, sI, WI) {
        super(II, RI, sI, WI, ((II, RI) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: II,
            locatorAnomalyId: RI
          }
        })), YR), this.snapshot = this.buildSnapshot()
      }
      messageOpens(II) {
        return II.locatorMessageOpens
      }
      messageNotice(II) {
        return II.locatorNotice
      }
      openingSelection(II) {
        var RI;
        const sI = II.locatorEntries;
        return (null !== (RI = sI.find((II => II.locatorEntryArmed))) && void 0 !== RI ? RI : sI[0]).locatorEntryId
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
    const aR = {
        locatorContained: `${vI}:locatorFlavourContained`,
        locatorEncountered: `${vI}:locatorFlavourEncountered`,
        locatorUnseen: `${vI}:locatorFlavourUnseen`
      },
      oR = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${vI}:locatorAttunedNormal`,
        codexHardOnly: `${vI}:locatorAttunedHard`
      };

    function PR() {
      return (0, pI.jsx)(pI.Fragment, {
        children: Array.from({
          length: 5
        }, ((II, RI) => (0, pI.jsx)("span", {
          className: "LocatorFly",
          children: (0, pI.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, RI)))
      })
    }

    function yR(II) {
      let {
        entry: RI
      } = II;
      const {
        t: sI
      } = (0, AI.H)();
      return RI.locatorEntryArmed ? (0, pI.jsx)("span", {
        className: "BoardBadge Armed",
        children: sI(`${vI}:locatorArmedBadge`)
      }) : RI.locatorEntryOwned ? (0, pI.jsx)("span", {
        className: "BoardBadge",
        children: sI(`${vI}:locatorOwnedBadge`)
      }) : null
    }

    function hR(II) {
      let {
        entry: RI,
        coins: sI,
        inTile: WI = !1
      } = II;
      return (0, pI.jsx)(nI, {
        itemName: KI,
        amount: RI.locatorEntryPrice,
        GO: sI,
        inTile: WI
      })
    }

    function Is(II) {
      let {
        view: RI,
        controller: sI,
        entry: WI
      } = II;
      const {
        t: QI
      } = (0, AI.H)(), TI = WI.locatorEntryId, eI = RI.locators.locatorEntries.find((II => II.locatorEntryArmed && II !== WI));
      return (0, pI.jsxs)("div", {
        className: "BoardActions",
        children: [WI.locatorEntryArmed && (0, pI.jsx)(JI.V, {
          disabled: RI.pending,
          onClick: () => {
            sI.act("locatorDisarm", TI)
          },
          children: QI(`${vI}:locatorDisarm`)
        }), WI.locatorEntryOwned && !WI.locatorEntryArmed && (0, pI.jsx)(JI.g, {
          disabled: RI.pending,
          onClick: () => {
            sI.act("locatorArm", TI)
          },
          children: QI(`${vI}:locatorArm`)
        }), !WI.locatorEntryOwned && (0, pI.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, pI.jsx)(hR, {
            entry: WI,
            coins: RI.locators.locatorCoins
          }), (0, pI.jsx)(JI.s, {
            disabled: RI.locators.locatorCoins < WI.locatorEntryPrice || RI.pending,
            onClick: () => {
              sI.act("locatorBuy", TI)
            },
            children: QI(`${vI}:locatorBuy`)
          })]
        }), eI && !WI.locatorEntryArmed && (0, pI.jsx)("span", {
          className: "BoardHint",
          children: QI(`${vI}:locatorReplacesHint`, {
            name: eI.locatorEntryName
          })
        })]
      })
    }

    function Rs(II) {
      let {
        entry: RI
      } = II;
      return "locatorUnseen" === RI.locatorEntryStanding ? (0, pI.jsx)(dI, {
        itemName: "Compass"
      }) : (0, pI.jsx)(jI, {
        anomalyId: RI.locatorEntryId,
        caught: "locatorContained" === RI.locatorEntryStanding
      })
    }

    function ss(II) {
      let {
        view: RI,
        controller: sI,
        entry: WI
      } = II;
      const {
        t: QI
      } = (0, AI.H)(), TI = oR[WI.locatorEntryDifficulty];
      return (0, pI.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, pI.jsxs)("div", {
          className: OI()("LocatorLabel", {
            Armed: WI.locatorEntryArmed
          }),
          children: [(0, pI.jsx)(FI, {
            icon: (0, pI.jsx)(Rs, {
              entry: WI
            }),
            name: QI(`${vI}:locatorName`, {
              name: WI.locatorEntryName
            }),
            children: (0, pI.jsx)(yR, {
              entry: WI
            })
          }), (0, pI.jsx)("p", {
            className: "BoardDescription",
            children: QI(WI.locatorEntryArmed ? `${vI}:locatorFlavourArmed` : aR[WI.locatorEntryStanding])
          }), null !== TI && (0, pI.jsx)("p", {
            className: "LocatorAttuned",
            children: QI(TI)
          }), (0, pI.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: QI(`${vI}:locatorUsage`)
          })]
        }), (0, pI.jsx)(Is, {
          view: RI,
          controller: sI,
          entry: WI
        })]
      })
    }

    function Ws(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, lI.i)(uR, RI.getSnapshot()),
        {
          t: WI
        } = (0, AI.H)(),
        QI = sI.locators;
      if (null === QI) return null;
      const TI = QI.locatorEntries.find((II => II.locatorEntryId === sI.selectedId)),
        eI = sI.notice;
      return (0, pI.jsxs)(rI, {
        open: sI.open,
        onDismiss: RI.dismiss,
        title: WI(`${vI}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, pI.jsx)(PR, {}),
        headerExtra: (0, pI.jsx)(iI, {
          coins: QI.locatorCoins
        }),
        statusRefused: null === eI || void 0 === eI ? void 0 : eI.locatorNoticeRefused,
        status: (0, pI.jsxs)(pI.Fragment, {
          children: [(0, pI.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: WI(`${vI}:locatorKeeperName`)
          }), null !== eI && WI(`${vI}:${eI.locatorNoticeKey}`, {
            name: eI.locatorNoticeName
          })]
        }),
        children: [(0, pI.jsx)("div", {
          className: "BoardTiles",
          children: QI.locatorEntries.map((II => (0, pI.jsxs)(CI, {
            icon: (0, pI.jsx)(Rs, {
              entry: II
            }),
            name: II.locatorEntryName,
            selected: II === TI,
            locked: !1,
            className: OI()("LocatorTag", {
              Armed: II.locatorEntryArmed
            }),
            onSelect: () => {
              RI.select(II.locatorEntryId)
            },
            children: [(0, pI.jsx)(yR, {
              entry: II
            }), !II.locatorEntryOwned && (0, pI.jsx)(hR, {
              entry: II,
              coins: QI.locatorCoins,
              inTile: !0
            })]
          }, II.locatorEntryId)))
        }), (0, pI.jsx)(ss, {
          view: sI,
          controller: RI,
          entry: TI
        })]
      })
    }

    function Qs(II) {
      let {
        loadout: RI,
        codex: sI,
        locator: WI
      } = II;
      return (0, pI.jsxs)(pI.Fragment, {
        children: [(0, pI.jsx)(fR, {
          controller: RI
        }), (0, pI.jsx)(yI, {
          controller: sI
        }), (0, pI.jsx)(Ws, {
          controller: WI
        })]
      })
    }
    var Ts = sI(41668);
    class es {
      constructor(II) {
        this.sendMessageToServer = II, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(II, RI) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, RI(), this.notify()
        }), Ts.b), this.sendMessageToServer(II), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const II of this.listeners) II()
      }
    }
    var gs = sI(41764);
    const Ms = new Map([
      ["npc_general", XR],
      ["npc_tentacle_guy", gs]
    ]);

    function Os(II) {
      const RI = Ms.get(II);
      if (void 0 === RI) return null;
      const sI = document.createElement("img");
      return sI.src = RI, sI.alt = "", sI.draggable = !1, sI.style.imageRendering = "pixelated", sI
    }
    const ls = function() {
      let II, RI = !1,
        sI = null,
        MI = null;
      const OI = [],
        lI = II => {
          for (const RI of OI) RI !== II && RI.close();
          (0, gI.B)()
        },
        AI = II => {
          II && (0, gI.p)()
        },
        cI = new es((RI => {
          II.sendMessageToServer(RI.messageType, RI.data)
        })),
        zI = new JR((II => {
          eI.m.QA(zR, II, !0)
        }), lI, AI, cI),
        JI = new DI((II => {
          eI.m.QA(VI, II, !0)
        }), lI, AI),
        qI = new NR((II => {
          eI.m.QA(uR, II, !0)
        }), lI, AI, cI);
      OI.push(zI, JI, qI);
      return {
        onCreate: RI => {
          II = RI, sI = (0, gI.N)(null, {
            content: (0, WI.createElement)(Qs, {
              loadout: zI,
              codex: JI,
              locator: qI
            }),
            onClose: () => {
              for (const II of OI) II.close()
            }
          }), MI = (0, TI.h)(Os)
        },
        onReceivedMessageFromServer: (II, RI) => {
          "containmentLoadout" === II ? zI.rA(RI) : "containmentLoadoutClose" === II ? zI.isOpen() && (zI.close(), (0, gI.n)()) : "containmentCodex" === II ? JI.rA(RI) : "containmentLocator" === II && qI.rA(RI)
        },
        nA: () => {
          RI || QI.b.get("loadingOverlayVisible") || (RI = !0, II.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var II, RI;
          null === (II = sI) || void 0 === II || II(), sI = null, null === (RI = MI) || void 0 === RI || RI(), MI = null;
          for (const sI of OI) sI.dispose();
          cI.dispose()
        }
      }
    }
  },
  42625: (II, RI, sI) => {
    II.exports = sI.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  42630: (II, RI, sI) => {
    II.exports = sI.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  42639: (II, RI, sI) => {
    II.exports = sI.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  42643: (II, RI, sI) => {
    II.exports = sI.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  42652: (II, RI, sI) => {
    II.exports = sI.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  42654: (II, RI, sI) => {
    II.exports = sI.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  42658: (II, RI, sI) => {
    II.exports = sI.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  42667: (II, RI, sI) => {
    II.exports = sI.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  42675: (II, RI, sI) => {
    II.exports = sI.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  42682: (II, RI, sI) => {
    II.exports = sI.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  42684: (II, RI, sI) => {
    II.exports = sI.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  42687: (II, RI, sI) => {
    II.exports = sI.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  42696: (II, RI, sI) => {
    II.exports = sI.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  42699: (II, RI, sI) => {
    II.exports = sI.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  42705: (II, RI, sI) => {
    II.exports = sI.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  42707: (II, RI, sI) => {
    II.exports = sI.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  42714: (II, RI, sI) => {
    II.exports = sI.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  42720: (II, RI, sI) => {
    II.exports = sI.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  42726: (II, RI, sI) => {
    II.exports = sI.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  42734: (II, RI, sI) => {
    II.exports = sI.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  42739: (II, RI, sI) => {
    II.exports = sI.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  42746: (II, RI, sI) => {
    II.exports = sI.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);