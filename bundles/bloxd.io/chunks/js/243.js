export const id = 243;
export const ids = [243];
export const modules = {
  42420: (FF, cF, IF) => {
    var KF = {
      "./breach-zero-uncaught.webp": 42429,
      "./breach-zero.webp": 42433,
      "./brood-father-uncaught.webp": 42438,
      "./brood-father.webp": 42441,
      "./carousel-uncaught.webp": 42444,
      "./carousel.webp": 42451,
      "./deadlock-uncaught.webp": 42455,
      "./deadlock.webp": 42463,
      "./doom-warlord-uncaught.webp": 42471,
      "./doom-warlord.webp": 42475,
      "./frost-revenant-uncaught.webp": 42478,
      "./frost-revenant.webp": 42487,
      "./hollow-choir-uncaught.webp": 42492,
      "./hollow-choir.webp": 42501,
      "./magma-warden-uncaught.webp": 42507,
      "./magma-warden.webp": 42509,
      "./patient-zero-uncaught.webp": 42514,
      "./patient-zero.webp": 42517,
      "./siege-engine-uncaught.webp": 42524,
      "./siege-engine.webp": 42526,
      "./warp-stalker-uncaught.webp": 42528,
      "./warp-stalker.webp": 42534
    };

    function sF(FF) {
      var cF = AF(FF);
      return IF(cF)
    }

    function AF(FF) {
      if (!IF.o(KF, FF)) {
        var cF = new Error("Cannot find module '" + FF + "'");
        throw cF.code = "MODULE_NOT_FOUND", cF
      }
      return KF[FF]
    }
    sF.keys = function() {
      return Object.keys(KF)
    }, sF.resolve = AF, FF.exports = sF, sF.id = 42420
  },
  36503: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1490);

    function uF(FF) {
      let {
        owned: cF,
        total: IF
      } = FF;
      return IF <= 1 ? null : (0, AF.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: IF
        }, ((FF, IF) => (0, AF.jsx)("span", {
          className: sF()("TierPip", {
            Filled: IF < cF
          })
        }, IF)))
      })
    }
  },
  42414: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => rI
    });
    var KF = IF(83);
    var sF = IF(26),
      AF = IF(2438),
      uF = IF(34),
      iF = IF(3793),
      bF = IF(1294),
      oF = IF.n(bF),
      rF = IF(1710),
      GF = IF(1393),
      kF = IF(5858),
      QF = IF(1725),
      YF = IF(1714),
      zF = IF(2441),
      BF = IF(1600),
      JF = IF(2249),
      SF = IF(2361),
      VF = IF(147);
    const tF = IF(42420),
      RF = Object.fromEntries(tF.keys().map((FF => [FF.replace(/^\.\/(.*)\.webp$/, "$1"), tF(FF)]))),
      pF = new Set;

    function fF(FF, cF) {
      const IF = cF ? FF : `${FF}-uncaught`,
        KF = (0, VF.d)(RF, IF);
      return void 0 !== KF || pF.has(IF) || (pF.add(IF), console.warn(`Containment Breach has no mugshot ${IF}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), KF
    }
    var MF = IF(1490);
    const eF = "containmentBreach",
      DF = "Gold Coin";

    function LF(FF) {
      let {
        open: cF,
        onDismiss: IF,
        title: KF,
        className: sF,
        decor: AF,
        headerExtra: uF,
        status: iF,
        statusRefused: bF = !1,
        children: rF
      } = FF;
      const GF = `${sF}Title`;
      return (0, MF.jsx)(kF.c, {
        show: cF,
        close: IF,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, MF.jsxs)("section", {
          className: oF()("ContainmentBoardPanel", sF),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": GF,
          children: [AF && (0, MF.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: AF
          }), (0, MF.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, MF.jsx)("h2", {
              id: GF,
              className: "VisuallyHidden",
              children: KF
            }), uF, (0, MF.jsx)(YF.j, {
              onClick: IF
            })]
          }), (0, MF.jsx)("div", {
            className: "BoardBody",
            children: rF
          }), void 0 !== iF && (0, MF.jsx)("footer", {
            className: oF()("BoardStatus", {
              Refused: bF
            }),
            children: iF
          })]
        })
      })
    }

    function CF(FF) {
      let {
        itemName: cF
      } = FF;
      return (0, MF.jsx)(zF.c, {
        itemName: cF,
        amount: 0
      })
    }

    function xF(FF) {
      let {
        anomalyId: cF,
        caught: IF
      } = FF;
      const sF = (0, KF.useRef)(null);
      return (0, QF.e)(sF, !IF), (0, MF.jsx)("span", {
        ref: sF,
        className: oF()("BoardMugshot", {
          Uncaught: !IF
        }),
        children: (0, MF.jsx)("img", {
          src: fF(cF, IF),
          alt: "",
          draggable: !1
        })
      })
    }

    function aF(FF) {
      let {
        itemName: cF,
        amount: IF,
        nu: KF,
        inTile: sF = !1
      } = FF;
      return (0, MF.jsx)(BF.h, {
        delayShow: 200,
        hoverOnly: sF,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, MF.jsx)(PF, {
          itemName: cF,
          amount: IF,
          nu: KF
        }),
        children: (0, MF.jsxs)("span", {
          className: oF()("BoardChip", {
            Short: void 0 !== KF && KF < IF
          }),
          children: [(0, MF.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, MF.jsx)(CF, {
              itemName: cF
            })
          }), IF.toLocaleString()]
        })
      })
    }
    const qF = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function PF(FF) {
      var cF;
      let {
        itemName: IF,
        amount: KF,
        nu: sF
      } = FF;
      const {
        t: AF
      } = (0, GF.F)(), uF = (0, SF.d)("itemInfo", (FF => FF[IF])), {
        lore: iF,
        droppedBy: bF
      } = function(FF) {
        if ("string" !== typeof FF) return {
          lore: FF,
          droppedBy: null
        };
        const cF = qF.exec(FF);
        return null === cF ? {
          lore: FF,
          droppedBy: null
        } : {
          lore: "" === cF[1] ? void 0 : cF[1],
          droppedBy: cF[2]
        }
      }(null === uF || void 0 === uF ? void 0 : uF.description);
      return (0, MF.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, MF.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, MF.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, MF.jsx)(CF, {
              itemName: IF
            })
          }), (0, MF.jsx)(JF.d, {
            text: null !== (cF = null === uF || void 0 === uF ? void 0 : uF.displayName) && void 0 !== cF ? cF : IF,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== iF || null !== bF) && (0, MF.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== iF && (0, MF.jsx)(JF.d, {
            text: iF,
            className: "BoardChipTooltipDescription"
          }), null !== bF && (0, MF.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, MF.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: AF(`${eF}:chipDroppedBy`)
            }), bF]
          })]
        }), void 0 !== sF && (0, MF.jsxs)("div", {
          className: oF()("BoardChipTooltipHeld", {
            Short: sF < KF
          }),
          children: [(0, MF.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: AF(`${eF}:chipYouHave`)
          }), (0, MF.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, MF.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: sF.toLocaleString()
            }), ` / ${KF.toLocaleString()}`]
          }), (0, MF.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, MF.jsx)("span", {
              style: {
                width: (KF > 0 ? 100 * Math.min(1, sF / KF) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function TF(FF) {
      let {
        icon: cF,
        name: IF,
        selected: KF,
        locked: sF,
        className: AF,
        buttonRef: uF,
        onSelect: iF,
        children: bF
      } = FF;
      return (0, MF.jsxs)("button", {
        ref: uF,
        type: "button",
        className: oF()("BoardTile", AF, {
          Selected: KF,
          Locked: sF
        }),
        onClick: iF,
        children: [(0, MF.jsx)("span", {
          className: "BoardTileIcon",
          children: cF
        }), (0, MF.jsx)("span", {
          className: "BoardTileName",
          children: IF
        }), bF]
      })
    }

    function dF(FF) {
      let {
        icon: cF,
        name: IF,
        children: KF
      } = FF;
      return (0, MF.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, MF.jsx)("span", {
          className: "BoardDetailIcon",
          children: cF
        }), (0, MF.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, MF.jsx)("h3", {
            children: IF
          }), (0, MF.jsx)("span", {
            className: "BoardDetailStatus",
            children: KF
          })]
        })]
      })
    }

    function XF(FF) {
      let {
        coins: cF,
        children: IF
      } = FF;
      return (0, MF.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, MF.jsx)(aF, {
          itemName: DF,
          amount: cF
        }), IF]
      })
    }
    var yF = IF(41556);
    const lF = "containmentCodexView";
    class HF extends yF.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = FF => {
          this.selectedId = FF, this.emit()
        }
      }
      OG(FF) {
        this.entries = FF.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const OF = {
        codexAnyDifficulty: `${eF}:codexNeedsAny`,
        codexNormalOnly: `${eF}:codexNeedsNormal`,
        codexHardOnly: `${eF}:codexNeedsHard`
      },
      UF = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      hF = {
        codexContained: `${eF}:codexContainedBadge`,
        codexEncountered: `${eF}:codexEncounteredBadge`,
        codexUnidentified: `${eF}:codexUnidentifiedBadge`
      },
      mF = ["94%", "81%", "88%", "46%", "72%"];

    function nF(FF) {
      let {
        entry: cF
      } = FF;
      const {
        t: IF
      } = (0, GF.F)();
      return (0, MF.jsx)("span", {
        className: oF()("BoardBadge", UF[cF.codexEntryState]),
        children: IF(hF[cF.codexEntryState])
      })
    }

    function ZF(FF) {
      const {
        t: cF
      } = (0, GF.F)();
      return "codexUnidentified" === FF.codexEntryState ? cF(`${eF}:codexUnidentifiedName`) : FF.codexEntryName
    }

    function jF(FF) {
      let {
        entry: cF
      } = FF;
      return "codexUnidentified" === cF.codexEntryState ? (0, MF.jsx)(CF, {
        itemName: "Book"
      }) : (0, MF.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, MF.jsx)(xF, {
          anomalyId: cF.codexEntryId,
          caught: "codexContained" === cF.codexEntryState
        }), (0, MF.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function NF(FF) {
      let {
        entry: cF,
        selected: IF,
        onSelect: KF
      } = FF;
      const sF = "codexUnidentified" === cF.codexEntryState;
      return (0, MF.jsxs)(TF, {
        icon: (0, MF.jsx)(jF, {
          entry: cF
        }),
        name: ZF(cF),
        selected: IF,
        locked: sF,
        className: oF()("CodexFolder", UF[cF.codexEntryState]),
        onSelect: () => {
          KF(cF.codexEntryId)
        },
        children: [!sF && (0, MF.jsx)(nF, {
          entry: cF
        }), sF && (0, MF.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function wF(FF) {
      let {
        count: cF
      } = FF;
      const IF = [];
      for (let KF = Math.min(cF, 25); KF > 0; KF -= 5) IF.push(Math.min(KF, 5));
      return (0, MF.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: IF.map(((FF, cF) => (0, MF.jsx)("span", {
          className: oF()("CodexTallyGroup", {
            Gate: 5 === FF
          }),
          children: Array.from({
            length: Math.min(FF, 4)
          }, ((FF, cF) => (0, MF.jsx)("span", {
            className: "CodexTallyMark"
          }, cF)))
        }, cF)))
      })
    }

    function EF(FF) {
      let {
        contained: cF,
        total: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)();
      return (0, MF.jsxs)("div", {
        className: "CodexProgress",
        children: [KF(`${eF}:codexProgress`, {
          contained: String(cF),
          total: String(IF)
        }), (0, MF.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, MF.jsx)("span", {
            style: {
              width: cF / IF * 100 + "%"
            }
          })
        })]
      })
    }

    function gF(FF) {
      let {
        entry: cF,
        fileNumber: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)(), sF = "codexContained" === cF.codexEntryState;
      return (0, MF.jsx)("section", {
        className: "BoardDetail",
        children: (0, MF.jsxs)("article", {
          className: oF()("CodexDossier", UF[cF.codexEntryState]),
          children: [(0, MF.jsx)("span", {
            className: "CodexFileNumber",
            children: KF(`${eF}:codexFileNumber`, {
              number: String(IF).padStart(3, "0")
            })
          }), (0, MF.jsx)(dF, {
            icon: (0, MF.jsx)(jF, {
              entry: cF
            }),
            name: ZF(cF),
            children: (0, MF.jsx)(nF, {
              entry: cF
            })
          }), sF && (0, MF.jsxs)(MF.Fragment, {
            children: [(0, MF.jsx)("p", {
              className: "BoardDescription",
              children: cF.codexEntryLore
            }), (0, MF.jsxs)("p", {
              className: "CodexTally",
              children: [KF(`${eF}:codexContainments`, {
                count: String(cF.codexEntryContainedCount)
              }), (0, MF.jsx)(wF, {
                count: cF.codexEntryContainedCount
              })]
            }), (0, MF.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: KF(`${eF}:codexContainedBadge`)
            })]
          }), !sF && (0, MF.jsxs)(MF.Fragment, {
            children: [(0, MF.jsxs)("div", {
              className: "CodexRedaction",
              children: [mF.map((FF => (0, MF.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: FF
                }
              }, FF))), (0, MF.jsx)("p", {
                className: "CodexRedacted",
                children: KF(`${eF}:codexRedacted`)
              })]
            }), "" !== cF.codexEntryHint && (0, MF.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, MF.jsx)("h4", {
                children: KF(`${eF}:codexHintLabel`)
              }), (0, MF.jsx)("p", {
                children: cF.codexEntryHint
              })]
            }), (0, MF.jsx)("p", {
              className: "CodexClearance",
              children: KF(OF[cF.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function WF(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rF.g)(lF, cF.getSnapshot()),
        {
          t: KF
        } = (0, GF.F)();
      if (0 === IF.entries.length) return null;
      const sF = IF.entries.find((FF => FF.codexEntryId === IF.selectedId)),
        AF = IF.entries.filter((FF => "codexContained" === FF.codexEntryState)).length,
        uF = IF.entries.map((FF => FF.codexEntryId)).sort().indexOf(sF.codexEntryId) + 1;
      return (0, MF.jsxs)(LF, {
        open: IF.open,
        onDismiss: cF.dismiss,
        title: KF(`${eF}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, MF.jsx)(EF, {
          contained: AF,
          total: IF.entries.length
        }),
        children: [(0, MF.jsx)("div", {
          className: "BoardTiles",
          children: IF.entries.map((FF => (0, MF.jsx)(NF, {
            entry: FF,
            selected: FF === sF,
            onSelect: cF.select
          }, FF.codexEntryId)))
        }), (0, MF.jsx)(gF, {
          entry: sF,
          fileNumber: uF
        })]
      })
    }
    var vF = IF(450),
      Fc = IF(36503);
    class cc extends yF.c {
      constructor(FF, cF, IF, KF, sF, AF) {
        super(FF, cF, IF), this.requests = KF, this.toRequest = sF, this.predict = AF, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = FF => {
          this.selectedId = FF, this.emit()
        }, this.act = (FF, cF) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(FF, cF), this.rollBack)) return;
          const IF = this.predict(this.board, FF, cF);
          null !== IF && (this.board = IF.board, this.notice = IF.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = KF.subscribe((() => {
          this.emit()
        }))
      }
      OG(FF) {
        const cF = this.messageOpens(FF);
        if (cF && this.open) return this.board === this.confirmed && (this.board = FF), this.confirmed = FF, void this.emit();
        this.board = FF, this.confirmed = FF;
        const IF = this.requests.settle();
        if (cF) return this.notice = null, this.selectedId = this.openingSelection(FF), void this.show();
        const KF = this.messageNotice(FF);
        (null !== KF || IF) && (this.notice = KF), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Ic(FF, cF) {
      return FF.loadoutCoins >= cF.loadoutCostCoins && cF.loadoutCostParts.every((cF => function(FF, cF) {
        return Kc(FF, cF).loadoutHeldPartAmount
      }(FF, cF.loadoutPartCurrency) >= cF.loadoutPartAmount))
    }

    function Kc(FF, cF) {
      return FF.loadoutHeldParts.find((FF => FF.loadoutHeldPartCurrency === cF))
    }

    function sc(FF, cF) {
      return FF.loadoutSlots.find((FF => FF.loadoutSlotKind === cF))
    }

    function Ac(FF) {
      return FF.loadoutPerks.filter((FF => FF.loadoutPerkEquipped)).length >= FF.loadoutMaxPerks
    }

    function uc(FF, cF, IF) {
      for (const sF of FF.loadoutSlots) {
        const KF = sF.loadoutSlotOptions.find((FF => FF.loadoutOptionId === IF));
        if (KF) return "loadoutArmour" === sF.loadoutSlotKind ? bc(FF, sF, KF, cF) : ic(FF, sF, KF, cF)
      }
      const KF = FF.loadoutPerks.find((FF => FF.loadoutPerkId === IF));
      return KF ? function(FF, cF, IF) {
        const KF = cF.loadoutPerkOwned,
          sF = cF.loadoutPerkEquipped,
          AF = cF.loadoutPerkName,
          uF = Ac(FF);
        if ("loadoutUnlock" === IF) {
          if (KF || !Ic(FF, cF.loadoutPerkCost)) return null;
          const IF = {
            ...cF,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !uF
          };
          return {
            board: rc(Gc(FF, cF.loadoutPerkCost), IF),
            notice: kc(uF ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", AF)
          }
        }
        if ("loadoutUpgrade" === IF || !KF || "loadoutEquip" === IF === sF || !sF && uF) return null;
        return {
          board: rc(FF, {
            ...cF,
            loadoutPerkEquipped: !sF
          }),
          notice: kc(sF ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", AF)
        }
      }(FF, KF, cF) : null
    }

    function ic(FF, cF, IF, KF) {
      const sF = IF.loadoutOptionOwnedTier,
        AF = IF.loadoutOptionName;
      if ("loadoutEquip" === KF) return 0 === sF ? null : {
        board: oc(FF, cF, IF.loadoutOptionId, null),
        notice: kc("loadoutNoticeEquipped", AF)
      };
      const uF = "loadoutUnlock" === KF;
      if (uF && 0 !== sF || "loadoutUpgrade" === KF && (0 === sF || sF >= IF.loadoutOptionTiers.length) || "loadoutUnequip" === KF) return null;
      const iF = IF.loadoutOptionTiers[sF].loadoutTierCost;
      if (!Ic(FF, iF)) return null;
      const bF = {
          ...IF,
          loadoutOptionOwnedTier: sF + 1
        },
        oF = uF ? IF.loadoutOptionId : cF.loadoutSlotEquippedId;
      return {
        board: oc(Gc(FF, iF), cF, oF, bF),
        notice: uF ? kc("loadoutNoticeUnlocked", AF) : kc("loadoutNoticeUpgraded", AF, sF + 1)
      }
    }

    function bc(FF, cF, IF, KF) {
      const sF = IF.loadoutOptionOwnedTier > 0,
        AF = IF.loadoutOptionName;
      if ("loadoutEquip" === KF && sF) return {
        board: oc(FF, cF, IF.loadoutOptionId, null),
        notice: kc("loadoutNoticeEquipped", AF)
      };
      const uF = IF.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== KF || sF || !Ic(FF, uF) ? null : {
        board: oc(Gc(FF, uF), cF, IF.loadoutOptionId, {
          ...IF,
          loadoutOptionOwnedTier: 1
        }),
        notice: kc("loadoutNoticeUnlocked", AF)
      }
    }

    function oc(FF, cF, IF, KF) {
      const sF = {
        ...cF,
        loadoutSlotEquippedId: IF,
        loadoutSlotOptions: cF.loadoutSlotOptions.map((FF => null !== KF && FF.loadoutOptionId === KF.loadoutOptionId ? KF : FF))
      };
      return {
        ...FF,
        loadoutSlots: FF.loadoutSlots.map((FF => FF === cF ? sF : FF))
      }
    }

    function rc(FF, cF) {
      return {
        ...FF,
        loadoutPerks: FF.loadoutPerks.map((FF => FF.loadoutPerkId === cF.loadoutPerkId ? cF : FF))
      }
    }

    function Gc(FF, cF) {
      return {
        ...FF,
        loadoutCoins: FF.loadoutCoins - cF.loadoutCostCoins,
        loadoutHeldParts: FF.loadoutHeldParts.map((FF => {
          const IF = cF.loadoutCostParts.find((cF => cF.loadoutPartCurrency === FF.loadoutHeldPartCurrency));
          return IF ? {
            ...FF,
            loadoutHeldPartAmount: FF.loadoutHeldPartAmount - IF.loadoutPartAmount
          } : FF
        }))
      }
    }

    function kc(FF, cF) {
      return {
        loadoutNoticeKey: FF,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: cF,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Qc = "containmentLoadoutView";
    class Yc extends cc {
      constructor(FF, cF, IF, KF) {
        super(FF, cF, IF, KF, ((FF, cF) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: FF,
            loadoutOptionId: cF
          }
        })), uc), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = FF => {
          this.slot = FF, this.selectedId = zc(this.board, FF), this.emit()
        }
      }
      messageOpens(FF) {
        return FF.loadoutMessageOpens
      }
      messageNotice(FF) {
        return FF.loadoutNotice
      }
      openingSelection(FF) {
        return zc(FF, this.slot)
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

    function zc(FF, cF) {
      if ("loadoutPerks" === cF) {
        var IF;
        const cF = FF.loadoutPerks;
        return (null !== (IF = cF.find((FF => FF.loadoutPerkEquipped))) && void 0 !== IF ? IF : cF[0]).loadoutPerkId
      }
      return sc(FF, cF).loadoutSlotEquippedId
    }
    const Bc = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var Jc = IF(39891),
      Sc = IF(1473);
    const Vc = {
        loadoutPrimary: `${eF}:loadoutSlotPrimary`,
        loadoutSecondary: `${eF}:loadoutSlotSecondary`,
        loadoutOffensive: `${eF}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${eF}:loadoutSlotSelfHelp`,
        loadoutArmour: `${eF}:loadoutSlotArmour`,
        loadoutPerks: `${eF}:loadoutSlotPerks`
      },
      tc = {
        section: "right",
        qQ: "bottom",
        act: "top"
      },
      Rc = (0, KF.createContext)({
        step: null,
        targetRef: () => {}
      });

    function pc() {
      const {
        step: FF,
        targetRef: cF
      } = (0, KF.useContext)(Rc);
      return (IF, KF) => (null === FF || void 0 === FF ? void 0 : FF.kind) === IF && FF.id === KF ? cF : void 0
    }

    function fc(FF, cF) {
      const IF = cF.loadoutTargetId;
      if ("loadoutPerks" === cF.loadoutTargetSection) {
        const cF = FF.loadoutPerks.find((FF => FF.loadoutPerkId === IF));
        return {
          name: cF.loadoutPerkName,
          owned: cF.loadoutPerkOwned,
          equipped: cF.loadoutPerkEquipped
        }
      }
      const KF = sc(FF, cF.loadoutTargetSection),
        sF = KF.loadoutSlotOptions.find((FF => FF.loadoutOptionId === IF));
      return {
        name: sF.loadoutOptionName,
        owned: sF.loadoutOptionOwnedTier > 0,
        equipped: KF.loadoutSlotEquippedId === IF
      }
    }

    function Mc(FF, cF, IF, KF) {
      const [sF, AF] = FF(`${eF}:${cF}`, {
        [IF]: "\x01"
      }).split("\x01");
      return (0, MF.jsxs)(MF.Fragment, {
        children: [sF, (0, MF.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: KF
        }), AF]
      })
    }

    function ec(FF) {
      let {
        view: cF,
        onDismiss: IF,
        children: sF
      } = FF;
      const {
        t: AF
      } = (0, GF.F)(), uF = cF.loadout, iF = cF.open ? uF.loadoutWalkthrough.map((FF => ({
        target: FF,
        info: fc(uF, FF)
      }))).find((FF => {
        let {
          info: cF
        } = FF;
        return !cF.equipped
      })) : void 0;
      let bF = null,
        oF = null;
      if (void 0 !== iF) {
        const {
          target: FF,
          info: IF
        } = iF;
        cF.slot !== FF.loadoutTargetSection ? (bF = {
          kind: "section",
          id: FF.loadoutTargetSection
        }, oF = Mc(AF, "loadoutWalkthroughSection", "section", AF(Vc[FF.loadoutTargetSection]))) : cF.selectedId !== FF.loadoutTargetId ? (bF = {
          kind: "qQ",
          id: FF.loadoutTargetId
        }, oF = Mc(AF, "loadoutWalkthroughPick", "name", IF.name)) : (bF = {
          kind: "act",
          id: FF.loadoutTargetId
        }, oF = Mc(AF, IF.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", IF.name))
      }
      const rF = null === bF ? null : function(FF) {
          return `${FF.kind}:${FF.id}`
        }(bF),
        [kF, QF] = (0, KF.useState)(null),
        YF = (0, KF.useCallback)((FF => {
          QF((cF => null !== FF ? {
            key: rF,
            node: FF
          } : (null === cF || void 0 === cF ? void 0 : cF.key) === rF ? null : cF))
        }), [rF]),
        zF = null !== rF && (null === kF || void 0 === kF ? void 0 : kF.key) === rF ? kF.node : null;
      return (0, MF.jsxs)(Rc.Provider, {
        value: {
          step: bF,
          targetRef: YF
        },
        children: [sF, null !== bF && null !== zF && (0, MF.jsx)(Dc, {
          target: zF,
          placement: tc[bF.kind],
          onDismiss: IF,
          children: oF
        }, rF)]
      })
    }

    function Dc(FF) {
      let {
        target: cF,
        placement: IF,
        onDismiss: sF,
        children: AF
      } = FF;
      const {
        t: uF
      } = (0, GF.F)(), iF = (0, KF.useRef)(cF);
      return iF.current = cF, (0, Sc.u)("popup", iF, sF), (0, MF.jsxs)(Jc.e, {
        target: cF,
        placement: IF,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, MF.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, MF.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Bc,
            alt: "",
            draggable: !1
          }), (0, MF.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: uF(`${eF}:operatorName`)
          }), (0, MF.jsx)(YF.j, {
            onClick: sF,
            ariaLabel: uF(`${eF}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, MF.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: AF
        })]
      })
    }
    const Lc = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Cc(FF) {
      let {
        cost: cF,
        loadout: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)();
      return cF.loadoutCostCoins <= 0 && 0 === cF.loadoutCostParts.length ? (0, MF.jsx)("span", {
        className: "LoadoutCost",
        children: KF(`${eF}:loadoutFree`)
      }) : (0, MF.jsxs)("span", {
        className: "LoadoutCost",
        children: [cF.loadoutCostCoins > 0 && (0, MF.jsx)(aF, {
          itemName: DF,
          amount: cF.loadoutCostCoins,
          nu: IF.loadoutCoins
        }), cF.loadoutCostParts.map((FF => {
          const cF = Kc(IF, FF.loadoutPartCurrency);
          return (0, MF.jsx)(aF, {
            itemName: cF.loadoutHeldPartItem,
            amount: FF.loadoutPartAmount,
            nu: cF.loadoutHeldPartAmount
          }, FF.loadoutPartCurrency)
        }))]
      })
    }
    const xc = {
      loadoutStatFireRate: `${eF}:loadoutUnitPerMinute`,
      loadoutStatReload: `${eF}:loadoutUnitSeconds`,
      loadoutStatResupply: `${eF}:loadoutUnitSeconds`
    };

    function ac(FF) {
      return "loadoutStatPotency" === FF.loadoutStatKind ? (0, vF.R)(FF.loadoutStatValue) : String(FF.loadoutStatValue)
    }

    function qc(FF) {
      var cF;
      let {
        option: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)(), sF = IF.loadoutOptionTiers, AF = null === (cF = sF[0]) || void 0 === cF ? void 0 : cF.loadoutTierStats.map((FF => FF.loadoutStatKind));
      if (!AF || 0 === AF.length) return null;
      const uF = IF.loadoutOptionOwnedTier,
        iF = (FF, cF) => {
          var IF;
          return null === (IF = sF[FF]) || void 0 === IF ? void 0 : IF.loadoutTierStats.find((FF => FF.loadoutStatKind === cF))
        };
      return (0, MF.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, MF.jsx)("thead", {
          children: (0, MF.jsxs)("tr", {
            children: [(0, MF.jsx)("th", {}), sF.map(((FF, cF) => (0, MF.jsx)("th", {
              className: oF()({
                Current: cF + 1 === uF,
                Next: cF === uF
              }),
              children: KF(`${eF}:loadoutTier`, {
                tier: (0, vF.R)(cF + 1)
              })
            }, cF)))]
          })
        }), (0, MF.jsx)("tbody", {
          children: AF.map((FF => {
            const cF = xc[FF];
            return (0, MF.jsxs)("tr", {
              children: [(0, MF.jsxs)("th", {
                scope: "row",
                children: [KF(`${eF}:${FF}`), cF && (0, MF.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: KF(cF)
                })]
              }), sF.map(((cF, IF) => {
                const KF = iF(IF, FF),
                  sF = IF > 0 ? iF(IF - 1, FF) : void 0,
                  AF = KF && sF ? KF.loadoutStatValue - sF.loadoutStatValue : 0,
                  bF = Lc.has(FF) ? AF < 0 : AF > 0,
                  rF = IF === uF;
                return (0, MF.jsxs)("td", {
                  className: oF()({
                    Current: IF + 1 === uF,
                    Next: rF,
                    Gain: bF,
                    Owned: IF < uF
                  }),
                  children: [rF && bF && (0, MF.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: AF < 0 ? "\u25bc" : "\u25b2"
                  }), KF ? ac(KF) : "-"]
                }, IF)
              }))]
            }, FF)
          }))
        })]
      })
    }

    function Pc(FF) {
      let {
        view: cF,
        controller: IF,
        slot: KF,
        option: sF
      } = FF;
      const {
        t: AF
      } = (0, GF.F)(), uF = cF.loadout, iF = sF.loadoutOptionOwnedTier, bF = sF.loadoutOptionTiers.length, oF = KF.loadoutSlotEquippedId === sF.loadoutOptionId, rF = iF < bF ? sF.loadoutOptionTiers[iF].loadoutTierCost : null, kF = null !== rF && Ic(uF, rF), QF = sF.loadoutOptionId, zF = pc();
      return (0, MF.jsxs)(MF.Fragment, {
        children: [(0, MF.jsx)(dc, {
          icon: sF.loadoutOptionIcon,
          name: sF.loadoutOptionName,
          status: 0 === iF ? AF(`${eF}:loadoutLocked`) : bF > 1 ? AF(`${eF}:loadoutTier`, {
            tier: (0, vF.R)(iF)
          }) : null,
          locked: 0 === iF,
          equipped: oF
        }), (0, MF.jsx)("p", {
          className: "BoardDescription",
          children: sF.loadoutOptionDescription
        }), (0, MF.jsx)(qc, {
          option: sF
        }), (0, MF.jsxs)("div", {
          ref: zF("act", QF),
          className: "BoardActions",
          children: [null !== rF && (0, MF.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, MF.jsx)(Cc, {
              cost: rF,
              loadout: uF
            }), (0, MF.jsx)(YF.m, {
              disabled: !kF || cF.pending,
              onClick: () => {
                IF.act(0 === iF ? "loadoutUnlock" : "loadoutUpgrade", QF)
              },
              children: 0 === iF ? AF(`${eF}:loadoutUnlock`) : AF(`${eF}:loadoutUpgrade`, {
                tier: (0, vF.R)(iF + 1)
              })
            })]
          }), null === rF && bF > 1 && (0, MF.jsx)("span", {
            className: "BoardHint",
            children: AF(`${eF}:loadoutMaxed`)
          }), iF > 0 && !oF && (0, MF.jsx)(YF.e, {
            disabled: cF.pending,
            onClick: () => {
              IF.act("loadoutEquip", QF)
            },
            children: AF(`${eF}:loadoutEquip`)
          })]
        })]
      })
    }

    function Tc(FF) {
      let {
        view: cF,
        controller: IF,
        perk: KF
      } = FF;
      const {
        t: sF
      } = (0, GF.F)(), AF = cF.loadout, uF = Ac(AF), iF = KF.loadoutPerkId, bF = pc();
      return (0, MF.jsxs)(MF.Fragment, {
        children: [(0, MF.jsx)(dc, {
          icon: KF.loadoutPerkIcon,
          name: KF.loadoutPerkName,
          status: KF.loadoutPerkOwned ? null : sF(`${eF}:loadoutLocked`),
          locked: !KF.loadoutPerkOwned,
          equipped: KF.loadoutPerkEquipped
        }), (0, MF.jsx)("p", {
          className: "BoardDescription",
          children: KF.loadoutPerkDescription
        }), (0, MF.jsxs)("div", {
          ref: bF("act", iF),
          className: "BoardActions",
          children: [!KF.loadoutPerkOwned && (0, MF.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, MF.jsx)(Cc, {
              cost: KF.loadoutPerkCost,
              loadout: AF
            }), (0, MF.jsx)(YF.m, {
              disabled: !Ic(AF, KF.loadoutPerkCost) || cF.pending,
              onClick: () => {
                IF.act("loadoutUnlock", iF)
              },
              children: sF(`${eF}:loadoutUnlock`)
            })]
          }), KF.loadoutPerkOwned && !KF.loadoutPerkEquipped && (0, MF.jsx)(YF.e, {
            disabled: uF || cF.pending,
            onClick: () => {
              IF.act("loadoutEquip", iF)
            },
            children: sF(`${eF}:loadoutEquip`)
          }), KF.loadoutPerkOwned && !KF.loadoutPerkEquipped && uF && (0, MF.jsx)("span", {
            className: "BoardHint",
            children: sF(`${eF}:loadoutSocketsFullHint`)
          }), KF.loadoutPerkEquipped && (0, MF.jsx)(YF.T, {
            disabled: cF.pending,
            onClick: () => {
              IF.act("loadoutUnequip", iF)
            },
            children: sF(`${eF}:loadoutUnequip`)
          })]
        })]
      })
    }

    function dc(FF) {
      let {
        icon: cF,
        name: IF,
        status: KF,
        locked: sF,
        equipped: AF
      } = FF;
      const {
        t: uF
      } = (0, GF.F)();
      return (0, MF.jsxs)(dF, {
        icon: (0, MF.jsx)(CF, {
          itemName: cF
        }),
        name: IF,
        children: [null !== KF && (0, MF.jsx)("span", {
          className: oF()("LoadoutStatusText", {
            Locked: sF
          }),
          children: KF
        }), AF && (0, MF.jsx)("span", {
          className: "BoardBadge",
          children: uF(`${eF}:loadoutEquippedBadge`)
        })]
      })
    }

    function Xc(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const KF = cF.loadout;
      if ("loadoutPerks" === cF.slot) {
        const FF = KF.loadoutPerks.find((FF => FF.loadoutPerkId === cF.selectedId));
        return (0, MF.jsx)("section", {
          className: "BoardDetail",
          children: FF && (0, MF.jsx)(Tc, {
            view: cF,
            controller: IF,
            perk: FF
          })
        })
      }
      const sF = sc(KF, cF.slot),
        AF = sF.loadoutSlotOptions.find((FF => FF.loadoutOptionId === cF.selectedId));
      return (0, MF.jsx)("section", {
        className: "BoardDetail",
        children: AF && (0, MF.jsx)(Pc, {
          view: cF,
          controller: IF,
          slot: sF,
          option: AF
        })
      })
    }

    function yc(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)(), sF = cF.loadout, AF = pc();
      return (0, MF.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": KF(`${eF}:loadoutKit`),
        children: [sF.loadoutSlots.map((FF => {
          const sF = FF.loadoutSlotOptions.find((cF => cF.loadoutOptionId === FF.loadoutSlotEquippedId));
          return (0, MF.jsxs)("button", {
            ref: AF("section", FF.loadoutSlotKind),
            type: "button",
            className: oF()("LoadoutKitSlot", {
              Selected: cF.slot === FF.loadoutSlotKind
            }),
            onClick: () => {
              IF.selectSlot(FF.loadoutSlotKind)
            },
            children: [(0, MF.jsx)("span", {
              className: "LoadoutKitIcon",
              children: sF && (0, MF.jsx)(CF, {
                itemName: sF.loadoutOptionIcon
              })
            }), (0, MF.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, MF.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, MF.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: KF(Vc[FF.loadoutSlotKind])
                }), sF && (0, MF.jsx)(Fc.e, {
                  owned: sF.loadoutOptionOwnedTier,
                  total: sF.loadoutOptionTiers.length
                })]
              }), (0, MF.jsx)("span", {
                className: "LoadoutKitName",
                children: null === sF || void 0 === sF ? void 0 : sF.loadoutOptionName
              })]
            })]
          }, FF.loadoutSlotKind)
        })), (0, MF.jsx)(lc, {
          view: cF,
          controller: IF
        })]
      })
    }

    function lc(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)(), sF = cF.loadout, AF = sF.loadoutPerks.filter((FF => FF.loadoutPerkEquipped)), uF = pc();
      return (0, MF.jsxs)("button", {
        ref: uF("section", "loadoutPerks"),
        type: "button",
        className: oF()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === cF.slot
        }),
        onClick: () => {
          IF.selectSlot("loadoutPerks")
        },
        children: [(0, MF.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, MF.jsx)("span", {
            className: "LoadoutKitLabel",
            children: KF(Vc.loadoutPerks)
          }), (0, MF.jsx)("span", {
            className: "LoadoutPerkCount",
            children: KF(`${eF}:loadoutPerkCount`, {
              equipped: String(AF.length),
              max: String(sF.loadoutMaxPerks)
            })
          })]
        }), (0, MF.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: sF.loadoutMaxPerks
          }, ((FF, cF) => {
            const IF = AF[cF];
            return (0, MF.jsxs)("span", {
              className: oF()("LoadoutSocket", {
                Filled: IF,
                Empty: !IF
              }),
              children: [(0, MF.jsx)("span", {
                className: "LoadoutSocketWell",
                children: IF && (0, MF.jsx)(CF, {
                  itemName: IF.loadoutPerkIcon
                })
              }), (0, MF.jsx)("span", {
                className: "LoadoutSocketName",
                children: IF ? IF.loadoutPerkName : KF(`${eF}:loadoutPerkSocketEmpty`)
              })]
            }, cF)
          }))
        })]
      })
    }

    function Hc(FF) {
      let {
        icon: cF,
        name: IF,
        selected: KF,
        equipped: sF,
        locked: AF,
        ownedTier: uF,
        tiers: iF,
        buttonRef: bF,
        onSelect: oF
      } = FF;
      const {
        t: rF
      } = (0, GF.F)();
      return (0, MF.jsxs)(TF, {
        icon: (0, MF.jsx)(CF, {
          itemName: cF
        }),
        name: IF,
        selected: KF,
        locked: AF,
        buttonRef: bF,
        onSelect: oF,
        children: [sF && (0, MF.jsx)("span", {
          className: "BoardBadge",
          children: rF(`${eF}:loadoutEquippedBadge`)
        }), AF && (0, MF.jsx)("span", {
          className: "BoardBadge Muted",
          children: rF(`${eF}:loadoutLocked`)
        }), !AF && (0, MF.jsx)(Fc.e, {
          owned: uF,
          total: iF
        })]
      })
    }

    function Oc(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const KF = cF.loadout,
        sF = pc();
      if ("loadoutPerks" === cF.slot) return (0, MF.jsx)("div", {
        className: "BoardTiles",
        children: KF.loadoutPerks.map((FF => (0, MF.jsx)(Hc, {
          icon: FF.loadoutPerkIcon,
          name: FF.loadoutPerkName,
          selected: cF.selectedId === FF.loadoutPerkId,
          equipped: FF.loadoutPerkEquipped,
          locked: !FF.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: sF("qQ", FF.loadoutPerkId),
          onSelect: () => {
            IF.select(FF.loadoutPerkId)
          }
        }, FF.loadoutPerkId)))
      });
      const AF = sc(KF, cF.slot);
      return (0, MF.jsx)("div", {
        className: "BoardTiles",
        children: AF.loadoutSlotOptions.map((FF => (0, MF.jsx)(Hc, {
          icon: FF.loadoutOptionIcon,
          name: FF.loadoutOptionName,
          selected: cF.selectedId === FF.loadoutOptionId,
          equipped: AF.loadoutSlotEquippedId === FF.loadoutOptionId,
          locked: 0 === FF.loadoutOptionOwnedTier,
          ownedTier: FF.loadoutOptionOwnedTier,
          tiers: FF.loadoutOptionTiers.length,
          buttonRef: sF("qQ", FF.loadoutOptionId),
          onSelect: () => {
            IF.select(FF.loadoutOptionId)
          }
        }, FF.loadoutOptionId)))
      })
    }

    function Uc(FF) {
      let {
        loadout: cF
      } = FF;
      return (0, MF.jsx)(XF, {
        coins: cF.loadoutCoins,
        children: cF.loadoutHeldParts.filter((FF => FF.loadoutHeldPartAmount > 0)).map((FF => (0, MF.jsx)(aF, {
          itemName: FF.loadoutHeldPartItem,
          amount: FF.loadoutHeldPartAmount
        }, FF.loadoutHeldPartCurrency)))
      })
    }

    function hc(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rF.g)(Qc, cF.getSnapshot()),
        {
          t: KF
        } = (0, GF.F)();
      if (null === IF.loadout) return null;
      const sF = IF.notice;
      return (0, MF.jsx)(ec, {
        view: IF,
        onDismiss: cF.dismiss,
        children: (0, MF.jsxs)(LF, {
          open: IF.open,
          onDismiss: cF.dismiss,
          title: KF(`${eF}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, MF.jsx)(Uc, {
            loadout: IF.loadout
          }),
          statusRefused: null === sF || void 0 === sF ? void 0 : sF.loadoutNoticeRefused,
          status: (0, MF.jsxs)(MF.Fragment, {
            children: [(0, MF.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: KF(`${eF}:loadoutRadioBadge`)
            }), null !== sF && KF(`${eF}:${sF.loadoutNoticeKey}`, {
              name: sF.loadoutNoticeName,
              tier: (0, vF.R)(sF.loadoutNoticeTier),
              max: String(IF.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, MF.jsx)(yc, {
            view: IF,
            controller: cF
          }), (0, MF.jsx)(Oc, {
            view: IF,
            controller: cF
          }), (0, MF.jsx)(Xc, {
            view: IF,
            controller: cF
          })]
        })
      })
    }

    function mc(FF, cF, IF) {
      const KF = FF.locatorEntries.find((FF => FF.locatorEntryId === IF));
      if (!KF) return null;
      const sF = KF.locatorEntryName;
      if ("locatorDisarm" === cF) return KF.locatorEntryArmed ? {
        board: nc(FF, null),
        notice: Zc("locatorNoticeDisarmed", sF)
      } : null;
      if ("locatorArm" === cF) return KF.locatorEntryOwned && !KF.locatorEntryArmed ? {
        board: nc(FF, IF),
        notice: Zc("locatorNoticeArmed", sF)
      } : null;
      if (KF.locatorEntryOwned || FF.locatorCoins < KF.locatorEntryPrice) return null;
      const AF = nc({
        ...FF,
        locatorCoins: FF.locatorCoins - KF.locatorEntryPrice
      }, IF);
      return {
        board: {
          ...AF,
          locatorEntries: AF.locatorEntries.map((FF => FF.locatorEntryId === IF ? {
            ...FF,
            locatorEntryOwned: !0
          } : FF))
        },
        notice: Zc("locatorNoticeBought", sF)
      }
    }

    function nc(FF, cF) {
      return {
        ...FF,
        locatorEntries: FF.locatorEntries.map((FF => {
          const IF = FF.locatorEntryId === cF;
          return FF.locatorEntryArmed === IF ? FF : {
            ...FF,
            locatorEntryArmed: IF
          }
        }))
      }
    }

    function Zc(FF, cF) {
      return {
        locatorNoticeKey: FF,
        locatorNoticeRefused: !1,
        locatorNoticeName: cF
      }
    }
    const jc = "containmentLocatorView";
    class Nc extends cc {
      constructor(FF, cF, IF, KF) {
        super(FF, cF, IF, KF, ((FF, cF) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: FF,
            locatorAnomalyId: cF
          }
        })), mc), this.snapshot = this.buildSnapshot()
      }
      messageOpens(FF) {
        return FF.locatorMessageOpens
      }
      messageNotice(FF) {
        return FF.locatorNotice
      }
      openingSelection(FF) {
        var cF;
        const IF = FF.locatorEntries;
        return (null !== (cF = IF.find((FF => FF.locatorEntryArmed))) && void 0 !== cF ? cF : IF[0]).locatorEntryId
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
    const wc = {
        locatorContained: `${eF}:locatorFlavourContained`,
        locatorEncountered: `${eF}:locatorFlavourEncountered`,
        locatorUnseen: `${eF}:locatorFlavourUnseen`
      },
      Ec = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${eF}:locatorAttunedNormal`,
        codexHardOnly: `${eF}:locatorAttunedHard`
      };

    function gc() {
      return (0, MF.jsx)(MF.Fragment, {
        children: Array.from({
          length: 5
        }, ((FF, cF) => (0, MF.jsx)("span", {
          className: "LocatorFly",
          children: (0, MF.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, cF)))
      })
    }

    function Wc(FF) {
      let {
        entry: cF
      } = FF;
      const {
        t: IF
      } = (0, GF.F)();
      return cF.locatorEntryArmed ? (0, MF.jsx)("span", {
        className: "BoardBadge Armed",
        children: IF(`${eF}:locatorArmedBadge`)
      }) : cF.locatorEntryOwned ? (0, MF.jsx)("span", {
        className: "BoardBadge",
        children: IF(`${eF}:locatorOwnedBadge`)
      }) : null
    }

    function vc(FF) {
      let {
        entry: cF,
        coins: IF,
        inTile: KF = !1
      } = FF;
      return (0, MF.jsx)(aF, {
        itemName: DF,
        amount: cF.locatorEntryPrice,
        nu: IF,
        inTile: KF
      })
    }

    function FI(FF) {
      let {
        view: cF,
        controller: IF,
        entry: KF
      } = FF;
      const {
        t: sF
      } = (0, GF.F)(), AF = KF.locatorEntryId, uF = cF.locators.locatorEntries.find((FF => FF.locatorEntryArmed && FF !== KF));
      return (0, MF.jsxs)("div", {
        className: "BoardActions",
        children: [KF.locatorEntryArmed && (0, MF.jsx)(YF.T, {
          disabled: cF.pending,
          onClick: () => {
            IF.act("locatorDisarm", AF)
          },
          children: sF(`${eF}:locatorDisarm`)
        }), KF.locatorEntryOwned && !KF.locatorEntryArmed && (0, MF.jsx)(YF.e, {
          disabled: cF.pending,
          onClick: () => {
            IF.act("locatorArm", AF)
          },
          children: sF(`${eF}:locatorArm`)
        }), !KF.locatorEntryOwned && (0, MF.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, MF.jsx)(vc, {
            entry: KF,
            coins: cF.locators.locatorCoins
          }), (0, MF.jsx)(YF.m, {
            disabled: cF.locators.locatorCoins < KF.locatorEntryPrice || cF.pending,
            onClick: () => {
              IF.act("locatorBuy", AF)
            },
            children: sF(`${eF}:locatorBuy`)
          })]
        }), uF && !KF.locatorEntryArmed && (0, MF.jsx)("span", {
          className: "BoardHint",
          children: sF(`${eF}:locatorReplacesHint`, {
            name: uF.locatorEntryName
          })
        })]
      })
    }

    function cI(FF) {
      let {
        entry: cF
      } = FF;
      return "locatorUnseen" === cF.locatorEntryStanding ? (0, MF.jsx)(CF, {
        itemName: "Compass"
      }) : (0, MF.jsx)(xF, {
        anomalyId: cF.locatorEntryId,
        caught: "locatorContained" === cF.locatorEntryStanding
      })
    }

    function II(FF) {
      let {
        view: cF,
        controller: IF,
        entry: KF
      } = FF;
      const {
        t: sF
      } = (0, GF.F)(), AF = Ec[KF.locatorEntryDifficulty];
      return (0, MF.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, MF.jsxs)("div", {
          className: oF()("LocatorLabel", {
            Armed: KF.locatorEntryArmed
          }),
          children: [(0, MF.jsx)(dF, {
            icon: (0, MF.jsx)(cI, {
              entry: KF
            }),
            name: sF(`${eF}:locatorName`, {
              name: KF.locatorEntryName
            }),
            children: (0, MF.jsx)(Wc, {
              entry: KF
            })
          }), (0, MF.jsx)("p", {
            className: "BoardDescription",
            children: sF(KF.locatorEntryArmed ? `${eF}:locatorFlavourArmed` : wc[KF.locatorEntryStanding])
          }), null !== AF && (0, MF.jsx)("p", {
            className: "LocatorAttuned",
            children: sF(AF)
          }), (0, MF.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: sF(`${eF}:locatorUsage`)
          })]
        }), (0, MF.jsx)(FI, {
          view: cF,
          controller: IF,
          entry: KF
        })]
      })
    }

    function KI(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rF.g)(jc, cF.getSnapshot()),
        {
          t: KF
        } = (0, GF.F)(),
        sF = IF.locators;
      if (null === sF) return null;
      const AF = sF.locatorEntries.find((FF => FF.locatorEntryId === IF.selectedId)),
        uF = IF.notice;
      return (0, MF.jsxs)(LF, {
        open: IF.open,
        onDismiss: cF.dismiss,
        title: KF(`${eF}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, MF.jsx)(gc, {}),
        headerExtra: (0, MF.jsx)(XF, {
          coins: sF.locatorCoins
        }),
        statusRefused: null === uF || void 0 === uF ? void 0 : uF.locatorNoticeRefused,
        status: (0, MF.jsxs)(MF.Fragment, {
          children: [(0, MF.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: KF(`${eF}:locatorKeeperName`)
          }), null !== uF && KF(`${eF}:${uF.locatorNoticeKey}`, {
            name: uF.locatorNoticeName
          })]
        }),
        children: [(0, MF.jsx)("div", {
          className: "BoardTiles",
          children: sF.locatorEntries.map((FF => (0, MF.jsxs)(TF, {
            icon: (0, MF.jsx)(cI, {
              entry: FF
            }),
            name: FF.locatorEntryName,
            selected: FF === AF,
            locked: !1,
            className: oF()("LocatorTag", {
              Armed: FF.locatorEntryArmed
            }),
            onSelect: () => {
              cF.select(FF.locatorEntryId)
            },
            children: [(0, MF.jsx)(Wc, {
              entry: FF
            }), !FF.locatorEntryOwned && (0, MF.jsx)(vc, {
              entry: FF,
              coins: sF.locatorCoins,
              inTile: !0
            })]
          }, FF.locatorEntryId)))
        }), (0, MF.jsx)(II, {
          view: IF,
          controller: cF,
          entry: AF
        })]
      })
    }

    function sI(FF) {
      let {
        loadout: cF,
        codex: IF,
        locator: KF
      } = FF;
      return (0, MF.jsxs)(MF.Fragment, {
        children: [(0, MF.jsx)(hc, {
          controller: cF
        }), (0, MF.jsx)(WF, {
          controller: IF
        }), (0, MF.jsx)(KI, {
          controller: KF
        })]
      })
    }
    var AI = IF(41499);
    class uI {
      constructor(FF) {
        this.sendMessageToServer = FF, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(FF, cF) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, cF(), this.notify()
        }), AI.c), this.sendMessageToServer(FF), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    }
    var iI = IF(41576);
    const bI = new Map([
      ["npc_general", Bc],
      ["npc_tentacle_guy", iI]
    ]);

    function oI(FF) {
      const cF = bI.get(FF);
      if (void 0 === cF) return null;
      const IF = document.createElement("img");
      return IF.src = cF, IF.alt = "", IF.draggable = !1, IF.style.imageRendering = "pixelated", IF
    }
    const rI = function() {
      let FF, cF = !1,
        IF = null,
        bF = null;
      const oF = [],
        rF = FF => {
          for (const cF of oF) cF !== FF && cF.close();
          (0, iF.N)()
        },
        GF = FF => {
          FF && (0, iF.p)()
        },
        kF = new uI((cF => {
          FF.sendMessageToServer(cF.messageType, cF.data)
        })),
        QF = new Yc((FF => {
          uF.k.YG(Qc, FF, !0)
        }), rF, GF, kF),
        YF = new HF((FF => {
          uF.k.YG(lF, FF, !0)
        }), rF, GF),
        zF = new Nc((FF => {
          uF.k.YG(jc, FF, !0)
        }), rF, GF, kF);
      oF.push(QF, YF, zF);
      return {
        onCreate: cF => {
          FF = cF, IF = (0, iF.Y)(null, {
            content: (0, KF.createElement)(sI, {
              loadout: QF,
              codex: YF,
              locator: zF
            }),
            onClose: () => {
              for (const FF of oF) FF.close()
            }
          }), bF = (0, AF.h)(oI)
        },
        onReceivedMessageFromServer: (FF, cF) => {
          "containmentLoadout" === FF ? QF.OG(cF) : "containmentLoadoutClose" === FF ? QF.isOpen() && (QF.close(), (0, iF.m)()) : "containmentCodex" === FF ? YF.OG(cF) : "containmentLocator" === FF && zF.OG(cF)
        },
        mG: () => {
          cF || sF.c.get("loadingOverlayVisible") || (cF = !0, FF.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var FF, cF;
          null === (FF = IF) || void 0 === FF || FF(), IF = null, null === (cF = bF) || void 0 === cF || cF(), bF = null;
          for (const IF of oF) IF.dispose();
          kF.dispose()
        }
      }
    }
  },
  42429: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  42433: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  42438: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  42441: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  42444: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  42451: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  42455: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  42463: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  42471: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  42475: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  42478: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  42487: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  42492: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  42501: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  42507: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  42509: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  42514: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  42517: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  42524: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  42526: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  42528: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  42534: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);