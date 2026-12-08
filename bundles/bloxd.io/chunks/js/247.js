export const id = 247;
export const ids = [247];
export const modules = {
  43463: (PP, JP, RP) => {
    var AP = {
      "./breach-zero-uncaught.webp": 43472,
      "./breach-zero.webp": 43474,
      "./brood-father-uncaught.webp": 43478,
      "./brood-father.webp": 43487,
      "./carousel-uncaught.webp": 43489,
      "./carousel.webp": 43494,
      "./deadlock-uncaught.webp": 43498,
      "./deadlock.webp": 43502,
      "./doom-warlord-uncaught.webp": 43509,
      "./doom-warlord.webp": 43515,
      "./frost-revenant-uncaught.webp": 43524,
      "./frost-revenant.webp": 43528,
      "./hollow-choir-uncaught.webp": 43533,
      "./hollow-choir.webp": 43542,
      "./magma-warden-uncaught.webp": 43549,
      "./magma-warden.webp": 43553,
      "./patient-zero-uncaught.webp": 43556,
      "./patient-zero.webp": 43560,
      "./siege-engine-uncaught.webp": 43569,
      "./siege-engine.webp": 43575,
      "./warp-stalker-uncaught.webp": 43582,
      "./warp-stalker.webp": 43590
    };

    function fP(PP) {
      var JP = sP(PP);
      return RP(JP)
    }

    function sP(PP) {
      if (!RP.o(AP, PP)) {
        var JP = new Error("Cannot find module '" + PP + "'");
        throw JP.code = "MODULE_NOT_FOUND", JP
      }
      return AP[PP]
    }
    fP.keys = function() {
      return Object.keys(AP)
    }, fP.resolve = sP, PP.exports = fP, fP.id = 43463
  },
  37160: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1536);

    function SP(PP) {
      let {
        owned: JP,
        total: RP
      } = PP;
      return RP <= 1 ? null : (0, sP.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: RP
        }, ((PP, RP) => (0, sP.jsx)("span", {
          className: fP()("TierPip", {
            Filled: RP < JP
          })
        }, RP)))
      })
    }
  },
  43459: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => IR
    });
    var AP = RP(71);
    var fP = RP(16),
      sP = RP(2532),
      SP = RP(23),
      GP = RP(3902),
      lP = RP(1337),
      wP = RP.n(lP),
      IP = RP(1781),
      gP = RP(1442),
      jP = RP(6166),
      vP = RP(1800),
      yP = RP(1784),
      zP = RP(2537),
      pP = RP(1673),
      xP = RP(2359),
      LP = RP(2460),
      HP = RP(151);
    const ZP = RP(43463),
      nP = Object.fromEntries(ZP.keys().map((PP => [PP.replace(/^\.\/(.*)\.webp$/, "$1"), ZP(PP)]))),
      DP = new Set;

    function TP(PP, JP) {
      const RP = JP ? PP : `${PP}-uncaught`,
        AP = (0, HP.b)(nP, RP);
      return void 0 !== AP || DP.has(RP) || (DP.add(RP), console.warn(`Containment Breach has no mugshot ${RP}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), AP
    }
    var hP = RP(1536);
    const aP = "containmentBreach",
      YP = "Gold Coin";

    function iP(PP) {
      let {
        open: JP,
        onDismiss: RP,
        title: AP,
        className: fP,
        decor: sP,
        headerExtra: SP,
        status: GP,
        statusRefused: lP = !1,
        children: IP
      } = PP;
      const gP = `${fP}Title`;
      return (0, hP.jsx)(jP.e, {
        show: JP,
        close: RP,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, hP.jsxs)("section", {
          className: wP()("ContainmentBoardPanel", fP),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": gP,
          children: [sP && (0, hP.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: sP
          }), (0, hP.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, hP.jsx)("h2", {
              id: gP,
              className: "VisuallyHidden",
              children: AP
            }), SP, (0, hP.jsx)(yP.g, {
              onClick: RP
            })]
          }), (0, hP.jsx)("div", {
            className: "BoardBody",
            children: IP
          }), void 0 !== GP && (0, hP.jsx)("footer", {
            className: wP()("BoardStatus", {
              Refused: lP
            }),
            children: GP
          })]
        })
      })
    }

    function WP(PP) {
      let {
        itemName: JP
      } = PP;
      return (0, hP.jsx)(zP.d, {
        itemName: JP,
        amount: 0
      })
    }

    function mP(PP) {
      let {
        anomalyId: JP,
        caught: RP
      } = PP;
      const fP = (0, AP.useRef)(null);
      return (0, vP.e)(fP, !RP), (0, hP.jsx)("span", {
        ref: fP,
        className: wP()("BoardMugshot", {
          Uncaught: !RP
        }),
        children: (0, hP.jsx)("img", {
          src: TP(JP, RP),
          alt: "",
          draggable: !1
        })
      })
    }

    function OP(PP) {
      let {
        itemName: JP,
        amount: RP,
        held: AP,
        inTile: fP = !1
      } = PP;
      return (0, hP.jsx)(pP.g, {
        delayShow: 200,
        hoverOnly: fP,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, hP.jsx)(XP, {
          itemName: JP,
          amount: RP,
          held: AP
        }),
        children: (0, hP.jsxs)("span", {
          className: wP()("BoardChip", {
            Short: void 0 !== AP && AP < RP
          }),
          children: [(0, hP.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, hP.jsx)(WP, {
              itemName: JP
            })
          }), RP.toLocaleString()]
        })
      })
    }
    const rP = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function XP(PP) {
      var JP;
      let {
        itemName: RP,
        amount: AP,
        held: fP
      } = PP;
      const {
        t: sP
      } = (0, gP.A)(), SP = (0, LP.i)("itemInfo", (PP => PP[RP])), {
        lore: GP,
        droppedBy: lP
      } = function(PP) {
        if ("string" !== typeof PP) return {
          lore: PP,
          droppedBy: null
        };
        const JP = rP.exec(PP);
        return null === JP ? {
          lore: PP,
          droppedBy: null
        } : {
          lore: "" === JP[1] ? void 0 : JP[1],
          droppedBy: JP[2]
        }
      }(null === SP || void 0 === SP ? void 0 : SP.description);
      return (0, hP.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, hP.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, hP.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, hP.jsx)(WP, {
              itemName: RP
            })
          }), (0, hP.jsx)(xP.d, {
            text: null !== (JP = null === SP || void 0 === SP ? void 0 : SP.displayName) && void 0 !== JP ? JP : RP,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== GP || null !== lP) && (0, hP.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== GP && (0, hP.jsx)(xP.d, {
            text: GP,
            className: "BoardChipTooltipDescription"
          }), null !== lP && (0, hP.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, hP.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: sP(`${aP}:chipDroppedBy`)
            }), lP]
          })]
        }), void 0 !== fP && (0, hP.jsxs)("div", {
          className: wP()("BoardChipTooltipHeld", {
            Short: fP < AP
          }),
          children: [(0, hP.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: sP(`${aP}:chipYouHave`)
          }), (0, hP.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, hP.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: fP.toLocaleString()
            }), ` / ${AP.toLocaleString()}`]
          }), (0, hP.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, hP.jsx)("span", {
              style: {
                width: (AP > 0 ? 100 * Math.min(1, fP / AP) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function oP(PP) {
      let {
        icon: JP,
        name: RP,
        selected: AP,
        locked: fP,
        className: sP,
        buttonRef: SP,
        onSelect: GP,
        children: lP
      } = PP;
      return (0, hP.jsxs)("button", {
        ref: SP,
        type: "button",
        className: wP()("BoardTile", sP, {
          Selected: AP,
          Locked: fP
        }),
        onClick: GP,
        children: [(0, hP.jsx)("span", {
          className: "BoardTileIcon",
          children: JP
        }), (0, hP.jsx)("span", {
          className: "BoardTileName",
          children: RP
        }), lP]
      })
    }

    function NP(PP) {
      let {
        icon: JP,
        name: RP,
        children: AP
      } = PP;
      return (0, hP.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, hP.jsx)("span", {
          className: "BoardDetailIcon",
          children: JP
        }), (0, hP.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, hP.jsx)("h3", {
            children: RP
          }), (0, hP.jsx)("span", {
            className: "BoardDetailStatus",
            children: AP
          })]
        })]
      })
    }

    function cP(PP) {
      let {
        coins: JP,
        children: RP
      } = PP;
      return (0, hP.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, hP.jsx)(OP, {
          itemName: YP,
          amount: JP
        }), RP]
      })
    }
    var FP = RP(42477);
    const kP = "containmentCodexView";
    class qP extends FP.b {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = PP => {
          this.selectedId = PP, this.emit()
        }
      }
      Xg(PP) {
        this.entries = PP.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const eP = {
        codexAnyDifficulty: `${aP}:codexNeedsAny`,
        codexNormalOnly: `${aP}:codexNeedsNormal`,
        codexHardOnly: `${aP}:codexNeedsHard`
      },
      dP = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      KP = {
        codexContained: `${aP}:codexContainedBadge`,
        codexEncountered: `${aP}:codexEncounteredBadge`,
        codexUnidentified: `${aP}:codexUnidentifiedBadge`
      },
      BP = ["94%", "81%", "88%", "46%", "72%"];

    function QP(PP) {
      let {
        entry: JP
      } = PP;
      const {
        t: RP
      } = (0, gP.A)();
      return (0, hP.jsx)("span", {
        className: wP()("BoardBadge", dP[JP.codexEntryState]),
        children: RP(KP[JP.codexEntryState])
      })
    }

    function CP(PP) {
      const {
        t: JP
      } = (0, gP.A)();
      return "codexUnidentified" === PP.codexEntryState ? JP(`${aP}:codexUnidentifiedName`) : PP.codexEntryName
    }

    function MP(PP) {
      let {
        entry: JP
      } = PP;
      return "codexUnidentified" === JP.codexEntryState ? (0, hP.jsx)(WP, {
        itemName: "Book"
      }) : (0, hP.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, hP.jsx)(mP, {
          anomalyId: JP.codexEntryId,
          caught: "codexContained" === JP.codexEntryState
        }), (0, hP.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function UP(PP) {
      let {
        entry: JP,
        selected: RP,
        onSelect: AP
      } = PP;
      const fP = "codexUnidentified" === JP.codexEntryState;
      return (0, hP.jsxs)(oP, {
        icon: (0, hP.jsx)(MP, {
          entry: JP
        }),
        name: CP(JP),
        selected: RP,
        locked: fP,
        className: wP()("CodexFolder", dP[JP.codexEntryState]),
        onSelect: () => {
          AP(JP.codexEntryId)
        },
        children: [!fP && (0, hP.jsx)(QP, {
          entry: JP
        }), fP && (0, hP.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function tP(PP) {
      let {
        count: JP
      } = PP;
      const RP = [];
      for (let AP = Math.min(JP, 25); AP > 0; AP -= 5) RP.push(Math.min(AP, 5));
      return (0, hP.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: RP.map(((PP, JP) => (0, hP.jsx)("span", {
          className: wP()("CodexTallyGroup", {
            Gate: 5 === PP
          }),
          children: Array.from({
            length: Math.min(PP, 4)
          }, ((PP, JP) => (0, hP.jsx)("span", {
            className: "CodexTallyMark"
          }, JP)))
        }, JP)))
      })
    }

    function bP(PP) {
      let {
        contained: JP,
        total: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)();
      return (0, hP.jsxs)("div", {
        className: "CodexProgress",
        children: [AP(`${aP}:codexProgress`, {
          contained: String(JP),
          total: String(RP)
        }), (0, hP.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, hP.jsx)("span", {
            style: {
              width: JP / RP * 100 + "%"
            }
          })
        })]
      })
    }

    function VP(PP) {
      let {
        entry: JP,
        fileNumber: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)(), fP = "codexContained" === JP.codexEntryState;
      return (0, hP.jsx)("section", {
        className: "BoardDetail",
        children: (0, hP.jsxs)("article", {
          className: wP()("CodexDossier", dP[JP.codexEntryState]),
          children: [(0, hP.jsx)("span", {
            className: "CodexFileNumber",
            children: AP(`${aP}:codexFileNumber`, {
              number: String(RP).padStart(3, "0")
            })
          }), (0, hP.jsx)(NP, {
            icon: (0, hP.jsx)(MP, {
              entry: JP
            }),
            name: CP(JP),
            children: (0, hP.jsx)(QP, {
              entry: JP
            })
          }), fP && (0, hP.jsxs)(hP.Fragment, {
            children: [(0, hP.jsx)("p", {
              className: "BoardDescription",
              children: JP.codexEntryLore
            }), (0, hP.jsxs)("p", {
              className: "CodexTally",
              children: [AP(`${aP}:codexContainments`, {
                count: String(JP.codexEntryContainedCount)
              }), (0, hP.jsx)(tP, {
                count: JP.codexEntryContainedCount
              })]
            }), (0, hP.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: AP(`${aP}:codexContainedBadge`)
            })]
          }), !fP && (0, hP.jsxs)(hP.Fragment, {
            children: [(0, hP.jsxs)("div", {
              className: "CodexRedaction",
              children: [BP.map((PP => (0, hP.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: PP
                }
              }, PP))), (0, hP.jsx)("p", {
                className: "CodexRedacted",
                children: AP(`${aP}:codexRedacted`)
              })]
            }), "" !== JP.codexEntryHint && (0, hP.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, hP.jsx)("h4", {
                children: AP(`${aP}:codexHintLabel`)
              }), (0, hP.jsx)("p", {
                children: JP.codexEntryHint
              })]
            }), (0, hP.jsx)("p", {
              className: "CodexClearance",
              children: AP(eP[JP.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function EP(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, IP.l)(kP, JP.getSnapshot()),
        {
          t: AP
        } = (0, gP.A)();
      if (0 === RP.entries.length) return null;
      const fP = RP.entries.find((PP => PP.codexEntryId === RP.selectedId)),
        sP = RP.entries.filter((PP => "codexContained" === PP.codexEntryState)).length,
        SP = RP.entries.map((PP => PP.codexEntryId)).sort().indexOf(fP.codexEntryId) + 1;
      return (0, hP.jsxs)(iP, {
        open: RP.open,
        onDismiss: JP.dismiss,
        title: AP(`${aP}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, hP.jsx)(bP, {
          contained: sP,
          total: RP.entries.length
        }),
        children: [(0, hP.jsx)("div", {
          className: "BoardTiles",
          children: RP.entries.map((PP => (0, hP.jsx)(UP, {
            entry: PP,
            selected: PP === fP,
            onSelect: JP.select
          }, PP.codexEntryId)))
        }), (0, hP.jsx)(VP, {
          entry: fP,
          fileNumber: SP
        })]
      })
    }
    var uP = RP(457),
      PJ = RP(37160);
    class JJ extends FP.b {
      constructor(PP, JP, RP, AP, fP, sP) {
        super(PP, JP, RP), this.requests = AP, this.toRequest = fP, this.predict = sP, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = PP => {
          this.selectedId = PP, this.emit()
        }, this.act = (PP, JP) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(PP, JP), this.rollBack)) return;
          const RP = this.predict(this.board, PP, JP);
          null !== RP && (this.board = RP.board, this.notice = RP.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = AP.subscribe((() => {
          this.emit()
        }))
      }
      Xg(PP) {
        const JP = this.messageOpens(PP);
        if (JP && this.open) return this.board === this.confirmed && (this.board = PP), this.confirmed = PP, void this.emit();
        this.board = PP, this.confirmed = PP;
        const RP = this.requests.settle();
        if (JP) return this.notice = null, this.selectedId = this.openingSelection(PP), void this.show();
        const AP = this.messageNotice(PP);
        (null !== AP || RP) && (this.notice = AP), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function RJ(PP, JP) {
      return PP.loadoutCoins >= JP.loadoutCostCoins && JP.loadoutCostParts.every((JP => function(PP, JP) {
        return AJ(PP, JP).loadoutHeldPartAmount
      }(PP, JP.loadoutPartCurrency) >= JP.loadoutPartAmount))
    }

    function AJ(PP, JP) {
      return PP.loadoutHeldParts.find((PP => PP.loadoutHeldPartCurrency === JP))
    }

    function fJ(PP, JP) {
      return PP.loadoutSlots.find((PP => PP.loadoutSlotKind === JP))
    }

    function sJ(PP) {
      return PP.loadoutPerks.filter((PP => PP.loadoutPerkEquipped)).length >= PP.loadoutMaxPerks
    }

    function SJ(PP, JP, RP) {
      for (const fP of PP.loadoutSlots) {
        const AP = fP.loadoutSlotOptions.find((PP => PP.loadoutOptionId === RP));
        if (AP) return "loadoutArmour" === fP.loadoutSlotKind ? lJ(PP, fP, AP, JP) : GJ(PP, fP, AP, JP)
      }
      const AP = PP.loadoutPerks.find((PP => PP.loadoutPerkId === RP));
      return AP ? function(PP, JP, RP) {
        const AP = JP.loadoutPerkOwned,
          fP = JP.loadoutPerkEquipped,
          sP = JP.loadoutPerkName,
          SP = sJ(PP);
        if ("loadoutUnlock" === RP) {
          if (AP || !RJ(PP, JP.loadoutPerkCost)) return null;
          const RP = {
            ...JP,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !SP
          };
          return {
            board: IJ(gJ(PP, JP.loadoutPerkCost), RP),
            notice: jJ(SP ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", sP)
          }
        }
        if ("loadoutUpgrade" === RP || !AP || "loadoutEquip" === RP === fP || !fP && SP) return null;
        return {
          board: IJ(PP, {
            ...JP,
            loadoutPerkEquipped: !fP
          }),
          notice: jJ(fP ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", sP)
        }
      }(PP, AP, JP) : null
    }

    function GJ(PP, JP, RP, AP) {
      const fP = RP.loadoutOptionOwnedTier,
        sP = RP.loadoutOptionName;
      if ("loadoutEquip" === AP) return 0 === fP ? null : {
        board: wJ(PP, JP, RP.loadoutOptionId, null),
        notice: jJ("loadoutNoticeEquipped", sP)
      };
      const SP = "loadoutUnlock" === AP;
      if (SP && 0 !== fP || "loadoutUpgrade" === AP && (0 === fP || fP >= RP.loadoutOptionTiers.length) || "loadoutUnequip" === AP) return null;
      const GP = RP.loadoutOptionTiers[fP].loadoutTierCost;
      if (!RJ(PP, GP)) return null;
      const lP = {
          ...RP,
          loadoutOptionOwnedTier: fP + 1
        },
        wP = SP ? RP.loadoutOptionId : JP.loadoutSlotEquippedId;
      return {
        board: wJ(gJ(PP, GP), JP, wP, lP),
        notice: SP ? jJ("loadoutNoticeUnlocked", sP) : jJ("loadoutNoticeUpgraded", sP, fP + 1)
      }
    }

    function lJ(PP, JP, RP, AP) {
      const fP = RP.loadoutOptionOwnedTier > 0,
        sP = RP.loadoutOptionName;
      if ("loadoutEquip" === AP && fP) return {
        board: wJ(PP, JP, RP.loadoutOptionId, null),
        notice: jJ("loadoutNoticeEquipped", sP)
      };
      const SP = RP.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== AP || fP || !RJ(PP, SP) ? null : {
        board: wJ(gJ(PP, SP), JP, RP.loadoutOptionId, {
          ...RP,
          loadoutOptionOwnedTier: 1
        }),
        notice: jJ("loadoutNoticeUnlocked", sP)
      }
    }

    function wJ(PP, JP, RP, AP) {
      const fP = {
        ...JP,
        loadoutSlotEquippedId: RP,
        loadoutSlotOptions: JP.loadoutSlotOptions.map((PP => null !== AP && PP.loadoutOptionId === AP.loadoutOptionId ? AP : PP))
      };
      return {
        ...PP,
        loadoutSlots: PP.loadoutSlots.map((PP => PP === JP ? fP : PP))
      }
    }

    function IJ(PP, JP) {
      return {
        ...PP,
        loadoutPerks: PP.loadoutPerks.map((PP => PP.loadoutPerkId === JP.loadoutPerkId ? JP : PP))
      }
    }

    function gJ(PP, JP) {
      return {
        ...PP,
        loadoutCoins: PP.loadoutCoins - JP.loadoutCostCoins,
        loadoutHeldParts: PP.loadoutHeldParts.map((PP => {
          const RP = JP.loadoutCostParts.find((JP => JP.loadoutPartCurrency === PP.loadoutHeldPartCurrency));
          return RP ? {
            ...PP,
            loadoutHeldPartAmount: PP.loadoutHeldPartAmount - RP.loadoutPartAmount
          } : PP
        }))
      }
    }

    function jJ(PP, JP) {
      return {
        loadoutNoticeKey: PP,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: JP,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const vJ = "containmentLoadoutView";
    class yJ extends JJ {
      constructor(PP, JP, RP, AP) {
        super(PP, JP, RP, AP, ((PP, JP) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: PP,
            loadoutOptionId: JP
          }
        })), SJ), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = PP => {
          this.slot = PP, this.selectedId = zJ(this.board, PP), this.emit()
        }
      }
      messageOpens(PP) {
        return PP.loadoutMessageOpens
      }
      messageNotice(PP) {
        return PP.loadoutNotice
      }
      openingSelection(PP) {
        return zJ(PP, this.slot)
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

    function zJ(PP, JP) {
      if ("loadoutPerks" === JP) {
        var RP;
        const JP = PP.loadoutPerks;
        return (null !== (RP = JP.find((PP => PP.loadoutPerkEquipped))) && void 0 !== RP ? RP : JP[0]).loadoutPerkId
      }
      return fJ(PP, JP).loadoutSlotEquippedId
    }
    const pJ = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var xJ = RP(40769),
      LJ = RP(1521);
    const HJ = {
        loadoutPrimary: `${aP}:loadoutSlotPrimary`,
        loadoutSecondary: `${aP}:loadoutSlotSecondary`,
        loadoutOffensive: `${aP}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${aP}:loadoutSlotSelfHelp`,
        loadoutArmour: `${aP}:loadoutSlotArmour`,
        loadoutPerks: `${aP}:loadoutSlotPerks`
      },
      ZJ = {
        section: "right",
        pv: "bottom",
        act: "top"
      },
      nJ = (0, AP.createContext)({
        step: null,
        targetRef: () => {}
      });

    function DJ() {
      const {
        step: PP,
        targetRef: JP
      } = (0, AP.useContext)(nJ);
      return (RP, AP) => (null === PP || void 0 === PP ? void 0 : PP.kind) === RP && PP.id === AP ? JP : void 0
    }

    function TJ(PP, JP) {
      const RP = JP.loadoutTargetId;
      if ("loadoutPerks" === JP.loadoutTargetSection) {
        const JP = PP.loadoutPerks.find((PP => PP.loadoutPerkId === RP));
        return {
          name: JP.loadoutPerkName,
          owned: JP.loadoutPerkOwned,
          equipped: JP.loadoutPerkEquipped
        }
      }
      const AP = fJ(PP, JP.loadoutTargetSection),
        fP = AP.loadoutSlotOptions.find((PP => PP.loadoutOptionId === RP));
      return {
        name: fP.loadoutOptionName,
        owned: fP.loadoutOptionOwnedTier > 0,
        equipped: AP.loadoutSlotEquippedId === RP
      }
    }

    function hJ(PP, JP, RP, AP) {
      const [fP, sP] = PP(`${aP}:${JP}`, {
        [RP]: "\x01"
      }).split("\x01");
      return (0, hP.jsxs)(hP.Fragment, {
        children: [fP, (0, hP.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: AP
        }), sP]
      })
    }

    function aJ(PP) {
      let {
        view: JP,
        onDismiss: RP,
        children: fP
      } = PP;
      const {
        t: sP
      } = (0, gP.A)(), SP = JP.loadout, GP = JP.open ? SP.loadoutWalkthrough.map((PP => ({
        target: PP,
        info: TJ(SP, PP)
      }))).find((PP => {
        let {
          info: JP
        } = PP;
        return !JP.equipped
      })) : void 0;
      let lP = null,
        wP = null;
      if (void 0 !== GP) {
        const {
          target: PP,
          info: RP
        } = GP;
        JP.slot !== PP.loadoutTargetSection ? (lP = {
          kind: "section",
          id: PP.loadoutTargetSection
        }, wP = hJ(sP, "loadoutWalkthroughSection", "section", sP(HJ[PP.loadoutTargetSection]))) : JP.selectedId !== PP.loadoutTargetId ? (lP = {
          kind: "pv",
          id: PP.loadoutTargetId
        }, wP = hJ(sP, "loadoutWalkthroughPick", "name", RP.name)) : (lP = {
          kind: "act",
          id: PP.loadoutTargetId
        }, wP = hJ(sP, RP.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", RP.name))
      }
      const IP = null === lP ? null : function(PP) {
          return `${PP.kind}:${PP.id}`
        }(lP),
        [jP, vP] = (0, AP.useState)(null),
        yP = (0, AP.useCallback)((PP => {
          vP((JP => null !== PP ? {
            key: IP,
            node: PP
          } : (null === JP || void 0 === JP ? void 0 : JP.key) === IP ? null : JP))
        }), [IP]),
        zP = null !== IP && (null === jP || void 0 === jP ? void 0 : jP.key) === IP ? jP.node : null;
      return (0, hP.jsxs)(nJ.Provider, {
        value: {
          step: lP,
          targetRef: yP
        },
        children: [fP, null !== lP && null !== zP && (0, hP.jsx)(YJ, {
          target: zP,
          placement: ZJ[lP.kind],
          onDismiss: RP,
          children: wP
        }, IP)]
      })
    }

    function YJ(PP) {
      let {
        target: JP,
        placement: RP,
        onDismiss: fP,
        children: sP
      } = PP;
      const {
        t: SP
      } = (0, gP.A)(), GP = (0, AP.useRef)(JP);
      return GP.current = JP, (0, LJ.t)("popup", GP, fP), (0, hP.jsxs)(xJ.f, {
        target: JP,
        placement: RP,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, hP.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, hP.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: pJ,
            alt: "",
            draggable: !1
          }), (0, hP.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: SP(`${aP}:operatorName`)
          }), (0, hP.jsx)(yP.g, {
            onClick: fP,
            ariaLabel: SP(`${aP}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, hP.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: sP
        })]
      })
    }
    const iJ = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function WJ(PP) {
      let {
        cost: JP,
        loadout: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)();
      return JP.loadoutCostCoins <= 0 && 0 === JP.loadoutCostParts.length ? (0, hP.jsx)("span", {
        className: "LoadoutCost",
        children: AP(`${aP}:loadoutFree`)
      }) : (0, hP.jsxs)("span", {
        className: "LoadoutCost",
        children: [JP.loadoutCostCoins > 0 && (0, hP.jsx)(OP, {
          itemName: YP,
          amount: JP.loadoutCostCoins,
          held: RP.loadoutCoins
        }), JP.loadoutCostParts.map((PP => {
          const JP = AJ(RP, PP.loadoutPartCurrency);
          return (0, hP.jsx)(OP, {
            itemName: JP.loadoutHeldPartItem,
            amount: PP.loadoutPartAmount,
            held: JP.loadoutHeldPartAmount
          }, PP.loadoutPartCurrency)
        }))]
      })
    }
    const mJ = {
      loadoutStatFireRate: `${aP}:loadoutUnitPerMinute`,
      loadoutStatReload: `${aP}:loadoutUnitSeconds`,
      loadoutStatResupply: `${aP}:loadoutUnitSeconds`
    };

    function OJ(PP) {
      return "loadoutStatPotency" === PP.loadoutStatKind ? (0, uP.W)(PP.loadoutStatValue) : String(PP.loadoutStatValue)
    }

    function rJ(PP) {
      var JP;
      let {
        option: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)(), fP = RP.loadoutOptionTiers, sP = null === (JP = fP[0]) || void 0 === JP ? void 0 : JP.loadoutTierStats.map((PP => PP.loadoutStatKind));
      if (!sP || 0 === sP.length) return null;
      const SP = RP.loadoutOptionOwnedTier,
        GP = (PP, JP) => {
          var RP;
          return null === (RP = fP[PP]) || void 0 === RP ? void 0 : RP.loadoutTierStats.find((PP => PP.loadoutStatKind === JP))
        };
      return (0, hP.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, hP.jsx)("thead", {
          children: (0, hP.jsxs)("tr", {
            children: [(0, hP.jsx)("th", {}), fP.map(((PP, JP) => (0, hP.jsx)("th", {
              className: wP()({
                Current: JP + 1 === SP,
                Next: JP === SP
              }),
              children: AP(`${aP}:loadoutTier`, {
                tier: (0, uP.W)(JP + 1)
              })
            }, JP)))]
          })
        }), (0, hP.jsx)("tbody", {
          children: sP.map((PP => {
            const JP = mJ[PP];
            return (0, hP.jsxs)("tr", {
              children: [(0, hP.jsxs)("th", {
                scope: "row",
                children: [AP(`${aP}:${PP}`), JP && (0, hP.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: AP(JP)
                })]
              }), fP.map(((JP, RP) => {
                const AP = GP(RP, PP),
                  fP = RP > 0 ? GP(RP - 1, PP) : void 0,
                  sP = AP && fP ? AP.loadoutStatValue - fP.loadoutStatValue : 0,
                  lP = iJ.has(PP) ? sP < 0 : sP > 0,
                  IP = RP === SP;
                return (0, hP.jsxs)("td", {
                  className: wP()({
                    Current: RP + 1 === SP,
                    Next: IP,
                    Gain: lP,
                    Owned: RP < SP
                  }),
                  children: [IP && lP && (0, hP.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: sP < 0 ? "\u25bc" : "\u25b2"
                  }), AP ? OJ(AP) : "-"]
                }, RP)
              }))]
            }, PP)
          }))
        })]
      })
    }

    function XJ(PP) {
      let {
        view: JP,
        controller: RP,
        slot: AP,
        option: fP
      } = PP;
      const {
        t: sP
      } = (0, gP.A)(), SP = JP.loadout, GP = fP.loadoutOptionOwnedTier, lP = fP.loadoutOptionTiers.length, wP = AP.loadoutSlotEquippedId === fP.loadoutOptionId, IP = GP < lP ? fP.loadoutOptionTiers[GP].loadoutTierCost : null, jP = null !== IP && RJ(SP, IP), vP = fP.loadoutOptionId, zP = DJ();
      return (0, hP.jsxs)(hP.Fragment, {
        children: [(0, hP.jsx)(NJ, {
          icon: fP.loadoutOptionIcon,
          name: fP.loadoutOptionName,
          status: 0 === GP ? sP(`${aP}:loadoutLocked`) : lP > 1 ? sP(`${aP}:loadoutTier`, {
            tier: (0, uP.W)(GP)
          }) : null,
          locked: 0 === GP,
          equipped: wP
        }), (0, hP.jsx)("p", {
          className: "BoardDescription",
          children: fP.loadoutOptionDescription
        }), (0, hP.jsx)(rJ, {
          option: fP
        }), (0, hP.jsxs)("div", {
          ref: zP("act", vP),
          className: "BoardActions",
          children: [null !== IP && (0, hP.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, hP.jsx)(WJ, {
              cost: IP,
              loadout: SP
            }), (0, hP.jsx)(yP.j, {
              disabled: !jP || JP.pending,
              onClick: () => {
                RP.act(0 === GP ? "loadoutUnlock" : "loadoutUpgrade", vP)
              },
              children: 0 === GP ? sP(`${aP}:loadoutUnlock`) : sP(`${aP}:loadoutUpgrade`, {
                tier: (0, uP.W)(GP + 1)
              })
            })]
          }), null === IP && lP > 1 && (0, hP.jsx)("span", {
            className: "BoardHint",
            children: sP(`${aP}:loadoutMaxed`)
          }), GP > 0 && !wP && (0, hP.jsx)(yP.c, {
            disabled: JP.pending,
            onClick: () => {
              RP.act("loadoutEquip", vP)
            },
            children: sP(`${aP}:loadoutEquip`)
          })]
        })]
      })
    }

    function oJ(PP) {
      let {
        view: JP,
        controller: RP,
        perk: AP
      } = PP;
      const {
        t: fP
      } = (0, gP.A)(), sP = JP.loadout, SP = sJ(sP), GP = AP.loadoutPerkId, lP = DJ();
      return (0, hP.jsxs)(hP.Fragment, {
        children: [(0, hP.jsx)(NJ, {
          icon: AP.loadoutPerkIcon,
          name: AP.loadoutPerkName,
          status: AP.loadoutPerkOwned ? null : fP(`${aP}:loadoutLocked`),
          locked: !AP.loadoutPerkOwned,
          equipped: AP.loadoutPerkEquipped
        }), (0, hP.jsx)("p", {
          className: "BoardDescription",
          children: AP.loadoutPerkDescription
        }), (0, hP.jsxs)("div", {
          ref: lP("act", GP),
          className: "BoardActions",
          children: [!AP.loadoutPerkOwned && (0, hP.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, hP.jsx)(WJ, {
              cost: AP.loadoutPerkCost,
              loadout: sP
            }), (0, hP.jsx)(yP.j, {
              disabled: !RJ(sP, AP.loadoutPerkCost) || JP.pending,
              onClick: () => {
                RP.act("loadoutUnlock", GP)
              },
              children: fP(`${aP}:loadoutUnlock`)
            })]
          }), AP.loadoutPerkOwned && !AP.loadoutPerkEquipped && (0, hP.jsx)(yP.c, {
            disabled: SP || JP.pending,
            onClick: () => {
              RP.act("loadoutEquip", GP)
            },
            children: fP(`${aP}:loadoutEquip`)
          }), AP.loadoutPerkOwned && !AP.loadoutPerkEquipped && SP && (0, hP.jsx)("span", {
            className: "BoardHint",
            children: fP(`${aP}:loadoutSocketsFullHint`)
          }), AP.loadoutPerkEquipped && (0, hP.jsx)(yP.O, {
            disabled: JP.pending,
            onClick: () => {
              RP.act("loadoutUnequip", GP)
            },
            children: fP(`${aP}:loadoutUnequip`)
          })]
        })]
      })
    }

    function NJ(PP) {
      let {
        icon: JP,
        name: RP,
        status: AP,
        locked: fP,
        equipped: sP
      } = PP;
      const {
        t: SP
      } = (0, gP.A)();
      return (0, hP.jsxs)(NP, {
        icon: (0, hP.jsx)(WP, {
          itemName: JP
        }),
        name: RP,
        children: [null !== AP && (0, hP.jsx)("span", {
          className: wP()("LoadoutStatusText", {
            Locked: fP
          }),
          children: AP
        }), sP && (0, hP.jsx)("span", {
          className: "BoardBadge",
          children: SP(`${aP}:loadoutEquippedBadge`)
        })]
      })
    }

    function cJ(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const AP = JP.loadout;
      if ("loadoutPerks" === JP.slot) {
        const PP = AP.loadoutPerks.find((PP => PP.loadoutPerkId === JP.selectedId));
        return (0, hP.jsx)("section", {
          className: "BoardDetail",
          children: PP && (0, hP.jsx)(oJ, {
            view: JP,
            controller: RP,
            perk: PP
          })
        })
      }
      const fP = fJ(AP, JP.slot),
        sP = fP.loadoutSlotOptions.find((PP => PP.loadoutOptionId === JP.selectedId));
      return (0, hP.jsx)("section", {
        className: "BoardDetail",
        children: sP && (0, hP.jsx)(XJ, {
          view: JP,
          controller: RP,
          slot: fP,
          option: sP
        })
      })
    }

    function FJ(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)(), fP = JP.loadout, sP = DJ();
      return (0, hP.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": AP(`${aP}:loadoutKit`),
        children: [fP.loadoutSlots.map((PP => {
          const fP = PP.loadoutSlotOptions.find((JP => JP.loadoutOptionId === PP.loadoutSlotEquippedId));
          return (0, hP.jsxs)("button", {
            ref: sP("section", PP.loadoutSlotKind),
            type: "button",
            className: wP()("LoadoutKitSlot", {
              Selected: JP.slot === PP.loadoutSlotKind
            }),
            onClick: () => {
              RP.selectSlot(PP.loadoutSlotKind)
            },
            children: [(0, hP.jsx)("span", {
              className: "LoadoutKitIcon",
              children: fP && (0, hP.jsx)(WP, {
                itemName: fP.loadoutOptionIcon
              })
            }), (0, hP.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, hP.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, hP.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: AP(HJ[PP.loadoutSlotKind])
                }), fP && (0, hP.jsx)(PJ.d, {
                  owned: fP.loadoutOptionOwnedTier,
                  total: fP.loadoutOptionTiers.length
                })]
              }), (0, hP.jsx)("span", {
                className: "LoadoutKitName",
                children: null === fP || void 0 === fP ? void 0 : fP.loadoutOptionName
              })]
            })]
          }, PP.loadoutSlotKind)
        })), (0, hP.jsx)(kJ, {
          view: JP,
          controller: RP
        })]
      })
    }

    function kJ(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)(), fP = JP.loadout, sP = fP.loadoutPerks.filter((PP => PP.loadoutPerkEquipped)), SP = DJ();
      return (0, hP.jsxs)("button", {
        ref: SP("section", "loadoutPerks"),
        type: "button",
        className: wP()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === JP.slot
        }),
        onClick: () => {
          RP.selectSlot("loadoutPerks")
        },
        children: [(0, hP.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, hP.jsx)("span", {
            className: "LoadoutKitLabel",
            children: AP(HJ.loadoutPerks)
          }), (0, hP.jsx)("span", {
            className: "LoadoutPerkCount",
            children: AP(`${aP}:loadoutPerkCount`, {
              equipped: String(sP.length),
              max: String(fP.loadoutMaxPerks)
            })
          })]
        }), (0, hP.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: fP.loadoutMaxPerks
          }, ((PP, JP) => {
            const RP = sP[JP];
            return (0, hP.jsxs)("span", {
              className: wP()("LoadoutSocket", {
                Filled: RP,
                Empty: !RP
              }),
              children: [(0, hP.jsx)("span", {
                className: "LoadoutSocketWell",
                children: RP && (0, hP.jsx)(WP, {
                  itemName: RP.loadoutPerkIcon
                })
              }), (0, hP.jsx)("span", {
                className: "LoadoutSocketName",
                children: RP ? RP.loadoutPerkName : AP(`${aP}:loadoutPerkSocketEmpty`)
              })]
            }, JP)
          }))
        })]
      })
    }

    function qJ(PP) {
      let {
        icon: JP,
        name: RP,
        selected: AP,
        equipped: fP,
        locked: sP,
        ownedTier: SP,
        tiers: GP,
        buttonRef: lP,
        onSelect: wP
      } = PP;
      const {
        t: IP
      } = (0, gP.A)();
      return (0, hP.jsxs)(oP, {
        icon: (0, hP.jsx)(WP, {
          itemName: JP
        }),
        name: RP,
        selected: AP,
        locked: sP,
        buttonRef: lP,
        onSelect: wP,
        children: [fP && (0, hP.jsx)("span", {
          className: "BoardBadge",
          children: IP(`${aP}:loadoutEquippedBadge`)
        }), sP && (0, hP.jsx)("span", {
          className: "BoardBadge Muted",
          children: IP(`${aP}:loadoutLocked`)
        }), !sP && (0, hP.jsx)(PJ.d, {
          owned: SP,
          total: GP
        })]
      })
    }

    function eJ(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const AP = JP.loadout,
        fP = DJ();
      if ("loadoutPerks" === JP.slot) return (0, hP.jsx)("div", {
        className: "BoardTiles",
        children: AP.loadoutPerks.map((PP => (0, hP.jsx)(qJ, {
          icon: PP.loadoutPerkIcon,
          name: PP.loadoutPerkName,
          selected: JP.selectedId === PP.loadoutPerkId,
          equipped: PP.loadoutPerkEquipped,
          locked: !PP.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: fP("pv", PP.loadoutPerkId),
          onSelect: () => {
            RP.select(PP.loadoutPerkId)
          }
        }, PP.loadoutPerkId)))
      });
      const sP = fJ(AP, JP.slot);
      return (0, hP.jsx)("div", {
        className: "BoardTiles",
        children: sP.loadoutSlotOptions.map((PP => (0, hP.jsx)(qJ, {
          icon: PP.loadoutOptionIcon,
          name: PP.loadoutOptionName,
          selected: JP.selectedId === PP.loadoutOptionId,
          equipped: sP.loadoutSlotEquippedId === PP.loadoutOptionId,
          locked: 0 === PP.loadoutOptionOwnedTier,
          ownedTier: PP.loadoutOptionOwnedTier,
          tiers: PP.loadoutOptionTiers.length,
          buttonRef: fP("pv", PP.loadoutOptionId),
          onSelect: () => {
            RP.select(PP.loadoutOptionId)
          }
        }, PP.loadoutOptionId)))
      })
    }

    function dJ(PP) {
      let {
        loadout: JP
      } = PP;
      return (0, hP.jsx)(cP, {
        coins: JP.loadoutCoins,
        children: JP.loadoutHeldParts.filter((PP => PP.loadoutHeldPartAmount > 0)).map((PP => (0, hP.jsx)(OP, {
          itemName: PP.loadoutHeldPartItem,
          amount: PP.loadoutHeldPartAmount
        }, PP.loadoutHeldPartCurrency)))
      })
    }

    function KJ(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, IP.l)(vJ, JP.getSnapshot()),
        {
          t: AP
        } = (0, gP.A)();
      if (null === RP.loadout) return null;
      const fP = RP.notice;
      return (0, hP.jsx)(aJ, {
        view: RP,
        onDismiss: JP.dismiss,
        children: (0, hP.jsxs)(iP, {
          open: RP.open,
          onDismiss: JP.dismiss,
          title: AP(`${aP}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, hP.jsx)(dJ, {
            loadout: RP.loadout
          }),
          statusRefused: null === fP || void 0 === fP ? void 0 : fP.loadoutNoticeRefused,
          status: (0, hP.jsxs)(hP.Fragment, {
            children: [(0, hP.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: AP(`${aP}:loadoutRadioBadge`)
            }), null !== fP && AP(`${aP}:${fP.loadoutNoticeKey}`, {
              name: fP.loadoutNoticeName,
              tier: (0, uP.W)(fP.loadoutNoticeTier),
              max: String(RP.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, hP.jsx)(FJ, {
            view: RP,
            controller: JP
          }), (0, hP.jsx)(eJ, {
            view: RP,
            controller: JP
          }), (0, hP.jsx)(cJ, {
            view: RP,
            controller: JP
          })]
        })
      })
    }

    function BJ(PP, JP, RP) {
      const AP = PP.locatorEntries.find((PP => PP.locatorEntryId === RP));
      if (!AP) return null;
      const fP = AP.locatorEntryName;
      if ("locatorDisarm" === JP) return AP.locatorEntryArmed ? {
        board: QJ(PP, null),
        notice: CJ("locatorNoticeDisarmed", fP)
      } : null;
      if ("locatorArm" === JP) return AP.locatorEntryOwned && !AP.locatorEntryArmed ? {
        board: QJ(PP, RP),
        notice: CJ("locatorNoticeArmed", fP)
      } : null;
      if (AP.locatorEntryOwned || PP.locatorCoins < AP.locatorEntryPrice) return null;
      const sP = QJ({
        ...PP,
        locatorCoins: PP.locatorCoins - AP.locatorEntryPrice
      }, RP);
      return {
        board: {
          ...sP,
          locatorEntries: sP.locatorEntries.map((PP => PP.locatorEntryId === RP ? {
            ...PP,
            locatorEntryOwned: !0
          } : PP))
        },
        notice: CJ("locatorNoticeBought", fP)
      }
    }

    function QJ(PP, JP) {
      return {
        ...PP,
        locatorEntries: PP.locatorEntries.map((PP => {
          const RP = PP.locatorEntryId === JP;
          return PP.locatorEntryArmed === RP ? PP : {
            ...PP,
            locatorEntryArmed: RP
          }
        }))
      }
    }

    function CJ(PP, JP) {
      return {
        locatorNoticeKey: PP,
        locatorNoticeRefused: !1,
        locatorNoticeName: JP
      }
    }
    const MJ = "containmentLocatorView";
    class UJ extends JJ {
      constructor(PP, JP, RP, AP) {
        super(PP, JP, RP, AP, ((PP, JP) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: PP,
            locatorAnomalyId: JP
          }
        })), BJ), this.snapshot = this.buildSnapshot()
      }
      messageOpens(PP) {
        return PP.locatorMessageOpens
      }
      messageNotice(PP) {
        return PP.locatorNotice
      }
      openingSelection(PP) {
        var JP;
        const RP = PP.locatorEntries;
        return (null !== (JP = RP.find((PP => PP.locatorEntryArmed))) && void 0 !== JP ? JP : RP[0]).locatorEntryId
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
    const tJ = {
        locatorContained: `${aP}:locatorFlavourContained`,
        locatorEncountered: `${aP}:locatorFlavourEncountered`,
        locatorUnseen: `${aP}:locatorFlavourUnseen`
      },
      bJ = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${aP}:locatorAttunedNormal`,
        codexHardOnly: `${aP}:locatorAttunedHard`
      };

    function VJ() {
      return (0, hP.jsx)(hP.Fragment, {
        children: Array.from({
          length: 5
        }, ((PP, JP) => (0, hP.jsx)("span", {
          className: "LocatorFly",
          children: (0, hP.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, JP)))
      })
    }

    function EJ(PP) {
      let {
        entry: JP
      } = PP;
      const {
        t: RP
      } = (0, gP.A)();
      return JP.locatorEntryArmed ? (0, hP.jsx)("span", {
        className: "BoardBadge Armed",
        children: RP(`${aP}:locatorArmedBadge`)
      }) : JP.locatorEntryOwned ? (0, hP.jsx)("span", {
        className: "BoardBadge",
        children: RP(`${aP}:locatorOwnedBadge`)
      }) : null
    }

    function uJ(PP) {
      let {
        entry: JP,
        coins: RP,
        inTile: AP = !1
      } = PP;
      return (0, hP.jsx)(OP, {
        itemName: YP,
        amount: JP.locatorEntryPrice,
        held: RP,
        inTile: AP
      })
    }

    function PR(PP) {
      let {
        view: JP,
        controller: RP,
        entry: AP
      } = PP;
      const {
        t: fP
      } = (0, gP.A)(), sP = AP.locatorEntryId, SP = JP.locators.locatorEntries.find((PP => PP.locatorEntryArmed && PP !== AP));
      return (0, hP.jsxs)("div", {
        className: "BoardActions",
        children: [AP.locatorEntryArmed && (0, hP.jsx)(yP.O, {
          disabled: JP.pending,
          onClick: () => {
            RP.act("locatorDisarm", sP)
          },
          children: fP(`${aP}:locatorDisarm`)
        }), AP.locatorEntryOwned && !AP.locatorEntryArmed && (0, hP.jsx)(yP.c, {
          disabled: JP.pending,
          onClick: () => {
            RP.act("locatorArm", sP)
          },
          children: fP(`${aP}:locatorArm`)
        }), !AP.locatorEntryOwned && (0, hP.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, hP.jsx)(uJ, {
            entry: AP,
            coins: JP.locators.locatorCoins
          }), (0, hP.jsx)(yP.j, {
            disabled: JP.locators.locatorCoins < AP.locatorEntryPrice || JP.pending,
            onClick: () => {
              RP.act("locatorBuy", sP)
            },
            children: fP(`${aP}:locatorBuy`)
          })]
        }), SP && !AP.locatorEntryArmed && (0, hP.jsx)("span", {
          className: "BoardHint",
          children: fP(`${aP}:locatorReplacesHint`, {
            name: SP.locatorEntryName
          })
        })]
      })
    }

    function JR(PP) {
      let {
        entry: JP
      } = PP;
      return "locatorUnseen" === JP.locatorEntryStanding ? (0, hP.jsx)(WP, {
        itemName: "Compass"
      }) : (0, hP.jsx)(mP, {
        anomalyId: JP.locatorEntryId,
        caught: "locatorContained" === JP.locatorEntryStanding
      })
    }

    function RR(PP) {
      let {
        view: JP,
        controller: RP,
        entry: AP
      } = PP;
      const {
        t: fP
      } = (0, gP.A)(), sP = bJ[AP.locatorEntryDifficulty];
      return (0, hP.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, hP.jsxs)("div", {
          className: wP()("LocatorLabel", {
            Armed: AP.locatorEntryArmed
          }),
          children: [(0, hP.jsx)(NP, {
            icon: (0, hP.jsx)(JR, {
              entry: AP
            }),
            name: fP(`${aP}:locatorName`, {
              name: AP.locatorEntryName
            }),
            children: (0, hP.jsx)(EJ, {
              entry: AP
            })
          }), (0, hP.jsx)("p", {
            className: "BoardDescription",
            children: fP(AP.locatorEntryArmed ? `${aP}:locatorFlavourArmed` : tJ[AP.locatorEntryStanding])
          }), null !== sP && (0, hP.jsx)("p", {
            className: "LocatorAttuned",
            children: fP(sP)
          }), (0, hP.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: fP(`${aP}:locatorUsage`)
          })]
        }), (0, hP.jsx)(PR, {
          view: JP,
          controller: RP,
          entry: AP
        })]
      })
    }

    function AR(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, IP.l)(MJ, JP.getSnapshot()),
        {
          t: AP
        } = (0, gP.A)(),
        fP = RP.locators;
      if (null === fP) return null;
      const sP = fP.locatorEntries.find((PP => PP.locatorEntryId === RP.selectedId)),
        SP = RP.notice;
      return (0, hP.jsxs)(iP, {
        open: RP.open,
        onDismiss: JP.dismiss,
        title: AP(`${aP}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, hP.jsx)(VJ, {}),
        headerExtra: (0, hP.jsx)(cP, {
          coins: fP.locatorCoins
        }),
        statusRefused: null === SP || void 0 === SP ? void 0 : SP.locatorNoticeRefused,
        status: (0, hP.jsxs)(hP.Fragment, {
          children: [(0, hP.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: AP(`${aP}:locatorKeeperName`)
          }), null !== SP && AP(`${aP}:${SP.locatorNoticeKey}`, {
            name: SP.locatorNoticeName
          })]
        }),
        children: [(0, hP.jsx)("div", {
          className: "BoardTiles",
          children: fP.locatorEntries.map((PP => (0, hP.jsxs)(oP, {
            icon: (0, hP.jsx)(JR, {
              entry: PP
            }),
            name: PP.locatorEntryName,
            selected: PP === sP,
            locked: !1,
            className: wP()("LocatorTag", {
              Armed: PP.locatorEntryArmed
            }),
            onSelect: () => {
              JP.select(PP.locatorEntryId)
            },
            children: [(0, hP.jsx)(EJ, {
              entry: PP
            }), !PP.locatorEntryOwned && (0, hP.jsx)(uJ, {
              entry: PP,
              coins: fP.locatorCoins,
              inTile: !0
            })]
          }, PP.locatorEntryId)))
        }), (0, hP.jsx)(RR, {
          view: RP,
          controller: JP,
          entry: sP
        })]
      })
    }

    function fR(PP) {
      let {
        loadout: JP,
        codex: RP,
        locator: AP
      } = PP;
      return (0, hP.jsxs)(hP.Fragment, {
        children: [(0, hP.jsx)(KJ, {
          controller: JP
        }), (0, hP.jsx)(EP, {
          controller: RP
        }), (0, hP.jsx)(AR, {
          controller: AP
        })]
      })
    }
    var sR = RP(42420);
    class SR {
      constructor(PP) {
        this.sendMessageToServer = PP, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(PP, JP) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, JP(), this.notify()
        }), sR.b), this.sendMessageToServer(PP), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const PP of this.listeners) PP()
      }
    }
    var GR = RP(42524);
    const lR = new Map([
      ["npc_general", pJ],
      ["npc_tentacle_guy", GR]
    ]);

    function wR(PP) {
      const JP = lR.get(PP);
      if (void 0 === JP) return null;
      const RP = document.createElement("img");
      return RP.src = JP, RP.alt = "", RP.draggable = !1, RP.style.imageRendering = "pixelated", RP
    }
    const IR = function() {
      let PP, JP = !1,
        RP = null,
        lP = null;
      const wP = [],
        IP = PP => {
          for (const JP of wP) JP !== PP && JP.close();
          (0, GP.E)()
        },
        gP = PP => {
          PP && (0, GP.s)()
        },
        jP = new SR((JP => {
          PP.sendMessageToServer(JP.messageType, JP.data)
        })),
        vP = new yJ((PP => {
          SP.m.lg(vJ, PP, !0)
        }), IP, gP, jP),
        yP = new qP((PP => {
          SP.m.lg(kP, PP, !0)
        }), IP, gP),
        zP = new UJ((PP => {
          SP.m.lg(MJ, PP, !0)
        }), IP, gP, jP);
      wP.push(vP, yP, zP);
      return {
        onCreate: JP => {
          PP = JP, RP = (0, GP.R)(null, {
            content: (0, AP.createElement)(fR, {
              loadout: vP,
              codex: yP,
              locator: zP
            }),
            onClose: () => {
              for (const PP of wP) PP.close()
            }
          }), lP = (0, sP.g)(wR)
        },
        onReceivedMessageFromServer: (PP, JP) => {
          "containmentLoadout" === PP ? vP.Xg(JP) : "containmentLoadoutClose" === PP ? vP.isOpen() && (vP.close(), (0, GP.q)()) : "containmentCodex" === PP ? yP.Xg(JP) : "containmentLocator" === PP && zP.Xg(JP)
        },
        cg: () => {
          JP || fP.e.get("loadingOverlayVisible") || (JP = !0, PP.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var PP, JP;
          null === (PP = RP) || void 0 === PP || PP(), RP = null, null === (JP = lP) || void 0 === JP || JP(), lP = null;
          for (const RP of wP) RP.dispose();
          jP.dispose()
        }
      }
    }
  },
  43472: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  43474: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  43478: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  43487: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  43489: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  43494: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  43498: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  43502: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  43509: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  43515: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  43524: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  43528: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  43533: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  43542: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  43549: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  43553: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  43556: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  43560: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  43569: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  43575: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  43582: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  43590: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);