export const id = 237;
export const ids = [237];
export const modules = {
  41801: (FF, jF, pF) => {
    var HF = {
      "./breach-zero-uncaught.webp": 41803,
      "./breach-zero.webp": 41805,
      "./brood-father-uncaught.webp": 41811,
      "./brood-father.webp": 41820,
      "./carousel-uncaught.webp": 41823,
      "./carousel.webp": 41827,
      "./deadlock-uncaught.webp": 41832,
      "./deadlock.webp": 41841,
      "./doom-warlord-uncaught.webp": 41850,
      "./doom-warlord.webp": 41852,
      "./frost-revenant-uncaught.webp": 41854,
      "./frost-revenant.webp": 41862,
      "./hollow-choir-uncaught.webp": 41865,
      "./hollow-choir.webp": 41869,
      "./magma-warden-uncaught.webp": 41871,
      "./magma-warden.webp": 41876,
      "./patient-zero-uncaught.webp": 41885,
      "./patient-zero.webp": 41890,
      "./siege-engine-uncaught.webp": 41899,
      "./siege-engine.webp": 41905,
      "./warp-stalker-uncaught.webp": 41914,
      "./warp-stalker.webp": 41921
    };

    function oF(FF) {
      var jF = vF(FF);
      return pF(jF)
    }

    function vF(FF) {
      if (!pF.o(HF, FF)) {
        var jF = new Error("Cannot find module '" + FF + "'");
        throw jF.code = "MODULE_NOT_FOUND", jF
      }
      return HF[FF]
    }
    oF.keys = function() {
      return Object.keys(HF)
    }, oF.resolve = vF, FF.exports = oF, oF.id = 41801
  },
  36080: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1429);

    function WF(FF) {
      let {
        owned: jF,
        total: pF
      } = FF;
      return pF <= 1 ? null : (0, vF.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: pF
        }, ((FF, pF) => (0, vF.jsx)("span", {
          className: oF()("TierPip", {
            Filled: pF < jF
          })
        }, pF)))
      })
    }
  },
  41794: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => Cp
    });
    var HF = pF(51);
    var oF = pF(20),
      vF = pF(2208),
      WF = pF(23),
      tF = pF(3581),
      KF = pF(1233),
      zF = pF.n(KF),
      CF = pF(1659),
      qF = pF(1314),
      gF = pF(5687),
      iF = pF(1569),
      lF = pF(1665),
      sF = pF(2211),
      ZF = pF(1587),
      yF = pF(2200),
      JF = pF(2259),
      RF = pF(192);
    const DF = pF(41801),
      hF = Object.fromEntries(DF.keys().map((FF => [FF.replace(/^\.\/(.*)\.webp$/, "$1"), DF(FF)]))),
      bF = new Set;

    function OF(FF, jF) {
      const pF = jF ? FF : `${FF}-uncaught`,
        HF = (0, RF.b)(hF, pF);
      return void 0 !== HF || bF.has(pF) || (bF.add(pF), console.warn(`Containment Breach has no mugshot ${pF}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), HF
    }
    var YF = pF(1429);
    const XF = "containmentBreach",
      QF = "Gold Coin";

    function mF(FF) {
      let {
        open: jF,
        onDismiss: pF,
        title: HF,
        className: oF,
        decor: vF,
        headerExtra: WF,
        status: tF,
        statusRefused: KF = !1,
        children: CF
      } = FF;
      const qF = `${oF}Title`;
      return (0, YF.jsx)(gF.b, {
        show: jF,
        close: pF,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, YF.jsxs)("section", {
          className: zF()("ContainmentBoardPanel", oF),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": qF,
          children: [vF && (0, YF.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: vF
          }), (0, YF.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, YF.jsx)("h2", {
              id: qF,
              className: "VisuallyHidden",
              children: HF
            }), WF, (0, YF.jsx)(lF.h, {
              onClick: pF
            })]
          }), (0, YF.jsx)("div", {
            className: "BoardBody",
            children: CF
          }), void 0 !== tF && (0, YF.jsx)("footer", {
            className: zF()("BoardStatus", {
              Refused: KF
            }),
            children: tF
          })]
        })
      })
    }

    function IF(FF) {
      let {
        itemName: jF
      } = FF;
      return (0, YF.jsx)(sF.c, {
        itemName: jF,
        amount: 0
      })
    }

    function MF(FF) {
      let {
        anomalyId: jF,
        caught: pF
      } = FF;
      const oF = (0, HF.useRef)(null);
      return (0, iF.b)(oF, !pF), (0, YF.jsx)("span", {
        ref: oF,
        className: zF()("BoardMugshot", {
          Uncaught: !pF
        }),
        children: (0, YF.jsx)("img", {
          src: OF(jF, pF),
          alt: "",
          draggable: !1
        })
      })
    }

    function TF(FF) {
      let {
        itemName: jF,
        amount: pF,
        dz: HF,
        inTile: oF = !1
      } = FF;
      return (0, YF.jsx)(ZF.f, {
        delayShow: 200,
        hoverOnly: oF,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, YF.jsx)(xF, {
          itemName: jF,
          amount: pF,
          dz: HF
        }),
        children: (0, YF.jsxs)("span", {
          className: zF()("BoardChip", {
            Short: void 0 !== HF && HF < pF
          }),
          children: [(0, YF.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, YF.jsx)(IF, {
              itemName: jF
            })
          }), pF.toLocaleString()]
        })
      })
    }
    const LF = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function xF(FF) {
      var jF;
      let {
        itemName: pF,
        amount: HF,
        dz: oF
      } = FF;
      const {
        t: vF
      } = (0, qF.C)(), WF = (0, JF.g)("itemInfo", (FF => FF[pF])), {
        lore: tF,
        droppedBy: KF
      } = function(FF) {
        if ("string" !== typeof FF) return {
          lore: FF,
          droppedBy: null
        };
        const jF = LF.exec(FF);
        return null === jF ? {
          lore: FF,
          droppedBy: null
        } : {
          lore: "" === jF[1] ? void 0 : jF[1],
          droppedBy: jF[2]
        }
      }(null === WF || void 0 === WF ? void 0 : WF.description);
      return (0, YF.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, YF.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, YF.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, YF.jsx)(IF, {
              itemName: pF
            })
          }), (0, YF.jsx)(yF.d, {
            text: null !== (jF = null === WF || void 0 === WF ? void 0 : WF.displayName) && void 0 !== jF ? jF : pF,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== tF || null !== KF) && (0, YF.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== tF && (0, YF.jsx)(yF.d, {
            text: tF,
            className: "BoardChipTooltipDescription"
          }), null !== KF && (0, YF.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, YF.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: vF(`${XF}:chipDroppedBy`)
            }), KF]
          })]
        }), void 0 !== oF && (0, YF.jsxs)("div", {
          className: zF()("BoardChipTooltipHeld", {
            Short: oF < HF
          }),
          children: [(0, YF.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: vF(`${XF}:chipYouHave`)
          }), (0, YF.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, YF.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: oF.toLocaleString()
            }), ` / ${HF.toLocaleString()}`]
          }), (0, YF.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, YF.jsx)("span", {
              style: {
                width: (HF > 0 ? 100 * Math.min(1, oF / HF) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function fF(FF) {
      let {
        icon: jF,
        name: pF,
        selected: HF,
        locked: oF,
        className: vF,
        buttonRef: WF,
        onSelect: tF,
        children: KF
      } = FF;
      return (0, YF.jsxs)("button", {
        ref: WF,
        type: "button",
        className: zF()("BoardTile", vF, {
          Selected: HF,
          Locked: oF
        }),
        onClick: tF,
        children: [(0, YF.jsx)("span", {
          className: "BoardTileIcon",
          children: jF
        }), (0, YF.jsx)("span", {
          className: "BoardTileName",
          children: pF
        }), KF]
      })
    }

    function aF(FF) {
      let {
        icon: jF,
        name: pF,
        children: HF
      } = FF;
      return (0, YF.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, YF.jsx)("span", {
          className: "BoardDetailIcon",
          children: jF
        }), (0, YF.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, YF.jsx)("h3", {
            children: pF
          }), (0, YF.jsx)("span", {
            className: "BoardDetailStatus",
            children: HF
          })]
        })]
      })
    }

    function VF(FF) {
      let {
        coins: jF,
        children: pF
      } = FF;
      return (0, YF.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, YF.jsx)(TF, {
          itemName: QF,
          amount: jF
        }), pF]
      })
    }
    var EF = pF(40885);
    const dF = "containmentCodexView";
    class nF extends EF.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = FF => {
          this.selectedId = FF, this.emit()
        }
      }
      Qq(FF) {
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
    const BF = {
        codexAnyDifficulty: `${XF}:codexNeedsAny`,
        codexNormalOnly: `${XF}:codexNeedsNormal`,
        codexHardOnly: `${XF}:codexNeedsHard`
      },
      AF = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      UF = {
        codexContained: `${XF}:codexContainedBadge`,
        codexEncountered: `${XF}:codexEncounteredBadge`,
        codexUnidentified: `${XF}:codexUnidentifiedBadge`
      },
      eF = ["94%", "81%", "88%", "46%", "72%"];

    function GF(FF) {
      let {
        entry: jF
      } = FF;
      const {
        t: pF
      } = (0, qF.C)();
      return (0, YF.jsx)("span", {
        className: zF()("BoardBadge", AF[jF.codexEntryState]),
        children: pF(UF[jF.codexEntryState])
      })
    }

    function SF(FF) {
      const {
        t: jF
      } = (0, qF.C)();
      return "codexUnidentified" === FF.codexEntryState ? jF(`${XF}:codexUnidentifiedName`) : FF.codexEntryName
    }

    function wF(FF) {
      let {
        entry: jF
      } = FF;
      return "codexUnidentified" === jF.codexEntryState ? (0, YF.jsx)(IF, {
        itemName: "Book"
      }) : (0, YF.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, YF.jsx)(MF, {
          anomalyId: jF.codexEntryId,
          caught: "codexContained" === jF.codexEntryState
        }), (0, YF.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function cF(FF) {
      let {
        entry: jF,
        selected: pF,
        onSelect: HF
      } = FF;
      const oF = "codexUnidentified" === jF.codexEntryState;
      return (0, YF.jsxs)(fF, {
        icon: (0, YF.jsx)(wF, {
          entry: jF
        }),
        name: SF(jF),
        selected: pF,
        locked: oF,
        className: zF()("CodexFolder", AF[jF.codexEntryState]),
        onSelect: () => {
          HF(jF.codexEntryId)
        },
        children: [!oF && (0, YF.jsx)(GF, {
          entry: jF
        }), oF && (0, YF.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function uF(FF) {
      let {
        count: jF
      } = FF;
      const pF = [];
      for (let HF = Math.min(jF, 25); HF > 0; HF -= 5) pF.push(Math.min(HF, 5));
      return (0, YF.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: pF.map(((FF, jF) => (0, YF.jsx)("span", {
          className: zF()("CodexTallyGroup", {
            Gate: 5 === FF
          }),
          children: Array.from({
            length: Math.min(FF, 4)
          }, ((FF, jF) => (0, YF.jsx)("span", {
            className: "CodexTallyMark"
          }, jF)))
        }, jF)))
      })
    }

    function rF(FF) {
      let {
        contained: jF,
        total: pF
      } = FF;
      const {
        t: HF
      } = (0, qF.C)();
      return (0, YF.jsxs)("div", {
        className: "CodexProgress",
        children: [HF(`${XF}:codexProgress`, {
          contained: String(jF),
          total: String(pF)
        }), (0, YF.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, YF.jsx)("span", {
            style: {
              width: jF / pF * 100 + "%"
            }
          })
        })]
      })
    }

    function kF(FF) {
      let {
        entry: jF,
        fileNumber: pF
      } = FF;
      const {
        t: HF
      } = (0, qF.C)(), oF = "codexContained" === jF.codexEntryState;
      return (0, YF.jsx)("section", {
        className: "BoardDetail",
        children: (0, YF.jsxs)("article", {
          className: zF()("CodexDossier", AF[jF.codexEntryState]),
          children: [(0, YF.jsx)("span", {
            className: "CodexFileNumber",
            children: HF(`${XF}:codexFileNumber`, {
              number: String(pF).padStart(3, "0")
            })
          }), (0, YF.jsx)(aF, {
            icon: (0, YF.jsx)(wF, {
              entry: jF
            }),
            name: SF(jF),
            children: (0, YF.jsx)(GF, {
              entry: jF
            })
          }), oF && (0, YF.jsxs)(YF.Fragment, {
            children: [(0, YF.jsx)("p", {
              className: "BoardDescription",
              children: jF.codexEntryLore
            }), (0, YF.jsxs)("p", {
              className: "CodexTally",
              children: [HF(`${XF}:codexContainments`, {
                count: String(jF.codexEntryContainedCount)
              }), (0, YF.jsx)(uF, {
                count: jF.codexEntryContainedCount
              })]
            }), (0, YF.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: HF(`${XF}:codexContainedBadge`)
            })]
          }), !oF && (0, YF.jsxs)(YF.Fragment, {
            children: [(0, YF.jsxs)("div", {
              className: "CodexRedaction",
              children: [eF.map((FF => (0, YF.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: FF
                }
              }, FF))), (0, YF.jsx)("p", {
                className: "CodexRedacted",
                children: HF(`${XF}:codexRedacted`)
              })]
            }), "" !== jF.codexEntryHint && (0, YF.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, YF.jsx)("h4", {
                children: HF(`${XF}:codexHintLabel`)
              }), (0, YF.jsx)("p", {
                children: jF.codexEntryHint
              })]
            }), (0, YF.jsx)("p", {
              className: "CodexClearance",
              children: HF(BF[jF.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function PF(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, CF.j)(dF, jF.getSnapshot()),
        {
          t: HF
        } = (0, qF.C)();
      if (0 === pF.entries.length) return null;
      const oF = pF.entries.find((FF => FF.codexEntryId === pF.selectedId)),
        vF = pF.entries.filter((FF => "codexContained" === FF.codexEntryState)).length,
        WF = pF.entries.map((FF => FF.codexEntryId)).sort().indexOf(oF.codexEntryId) + 1;
      return (0, YF.jsxs)(mF, {
        open: pF.open,
        onDismiss: jF.dismiss,
        title: HF(`${XF}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, YF.jsx)(rF, {
          contained: vF,
          total: pF.entries.length
        }),
        children: [(0, YF.jsx)("div", {
          className: "BoardTiles",
          children: pF.entries.map((FF => (0, YF.jsx)(cF, {
            entry: FF,
            selected: FF === oF,
            onSelect: jF.select
          }, FF.codexEntryId)))
        }), (0, YF.jsx)(kF, {
          entry: oF,
          fileNumber: WF
        })]
      })
    }
    var NF = pF(362),
      Fj = pF(36080);
    class jj extends EF.e {
      constructor(FF, jF, pF, HF, oF, vF) {
        super(FF, jF, pF), this.pacer = HF, this.command = oF, this.predict = vF, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribePacer = void 0, this.select = FF => {
          this.selectedId = FF, this.emit()
        }, this.act = (FF, jF) => {
          if (!this.open || null === this.board || !this.pacer.send(`${this.command} ${FF} ${jF}`, this.rollBack)) return;
          const pF = this.predict(this.board, FF, jF);
          null !== pF && (this.board = pF.board, this.notice = pF.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribePacer = HF.subscribe((() => {
          this.emit()
        }))
      }
      Qq(FF) {
        const jF = this.messageOpens(FF);
        if (jF && this.open) return this.board === this.confirmed && (this.board = FF), this.confirmed = FF, void this.emit();
        if (this.board = FF, this.confirmed = FF, this.pacer.onReply(), jF) return this.notice = null, this.selectedId = this.openingSelection(FF), void this.show();
        const pF = this.messageNotice(FF);
        null !== pF && (this.notice = pF), this.emit()
      }
      dispose() {
        this.unsubscribePacer(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function pj(FF, jF) {
      return FF.loadoutCoins >= jF.loadoutCostCoins && jF.loadoutCostParts.every((jF => function(FF, jF) {
        return Hj(FF, jF).loadoutHeldPartAmount
      }(FF, jF.loadoutPartCurrency) >= jF.loadoutPartAmount))
    }

    function Hj(FF, jF) {
      return FF.loadoutHeldParts.find((FF => FF.loadoutHeldPartCurrency === jF))
    }

    function oj(FF, jF) {
      return FF.loadoutSlots.find((FF => FF.loadoutSlotKind === jF))
    }

    function vj(FF) {
      return FF.loadoutPerks.filter((FF => FF.loadoutPerkEquipped)).length >= FF.loadoutMaxPerks
    }

    function Wj(FF, jF, pF) {
      for (const oF of FF.loadoutSlots) {
        const HF = oF.loadoutSlotOptions.find((FF => FF.loadoutOptionId === pF));
        if (HF) return "loadoutArmour" === oF.loadoutSlotKind ? Kj(FF, oF, HF, jF) : tj(FF, oF, HF, jF)
      }
      const HF = FF.loadoutPerks.find((FF => FF.loadoutPerkId === pF));
      return HF ? function(FF, jF, pF) {
        const HF = jF.loadoutPerkOwned,
          oF = jF.loadoutPerkEquipped,
          vF = jF.loadoutPerkName,
          WF = vj(FF);
        if ("loadoutUnlock" === pF) {
          if (HF || !pj(FF, jF.loadoutPerkCost)) return null;
          const pF = {
            ...jF,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !WF
          };
          return {
            board: Cj(qj(FF, jF.loadoutPerkCost), pF),
            notice: gj(WF ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", vF)
          }
        }
        if ("loadoutUpgrade" === pF || !HF || "loadoutEquip" === pF === oF || !oF && WF) return null;
        return {
          board: Cj(FF, {
            ...jF,
            loadoutPerkEquipped: !oF
          }),
          notice: gj(oF ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", vF)
        }
      }(FF, HF, jF) : null
    }

    function tj(FF, jF, pF, HF) {
      const oF = pF.loadoutOptionOwnedTier,
        vF = pF.loadoutOptionName;
      if ("loadoutEquip" === HF) return 0 === oF ? null : {
        board: zj(FF, jF, pF.loadoutOptionId, null),
        notice: gj("loadoutNoticeEquipped", vF)
      };
      const WF = "loadoutUnlock" === HF;
      if (WF && 0 !== oF || "loadoutUpgrade" === HF && (0 === oF || oF >= pF.loadoutOptionTiers.length) || "loadoutUnequip" === HF) return null;
      const tF = pF.loadoutOptionTiers[oF].loadoutTierCost;
      if (!pj(FF, tF)) return null;
      const KF = {
          ...pF,
          loadoutOptionOwnedTier: oF + 1
        },
        zF = WF ? pF.loadoutOptionId : jF.loadoutSlotEquippedId;
      return {
        board: zj(qj(FF, tF), jF, zF, KF),
        notice: WF ? gj("loadoutNoticeUnlocked", vF) : gj("loadoutNoticeUpgraded", vF, oF + 1)
      }
    }

    function Kj(FF, jF, pF, HF) {
      const oF = pF.loadoutOptionOwnedTier > 0,
        vF = pF.loadoutOptionName;
      if ("loadoutEquip" === HF && oF) return {
        board: zj(FF, jF, pF.loadoutOptionId, null),
        notice: gj("loadoutNoticeEquipped", vF)
      };
      const WF = pF.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== HF || oF || !pj(FF, WF) ? null : {
        board: zj(qj(FF, WF), jF, pF.loadoutOptionId, {
          ...pF,
          loadoutOptionOwnedTier: 1
        }),
        notice: gj("loadoutNoticeUnlocked", vF)
      }
    }

    function zj(FF, jF, pF, HF) {
      const oF = {
        ...jF,
        loadoutSlotEquippedId: pF,
        loadoutSlotOptions: jF.loadoutSlotOptions.map((FF => null !== HF && FF.loadoutOptionId === HF.loadoutOptionId ? HF : FF))
      };
      return {
        ...FF,
        loadoutSlots: FF.loadoutSlots.map((FF => FF === jF ? oF : FF))
      }
    }

    function Cj(FF, jF) {
      return {
        ...FF,
        loadoutPerks: FF.loadoutPerks.map((FF => FF.loadoutPerkId === jF.loadoutPerkId ? jF : FF))
      }
    }

    function qj(FF, jF) {
      return {
        ...FF,
        loadoutCoins: FF.loadoutCoins - jF.loadoutCostCoins,
        loadoutHeldParts: FF.loadoutHeldParts.map((FF => {
          const pF = jF.loadoutCostParts.find((jF => jF.loadoutPartCurrency === FF.loadoutHeldPartCurrency));
          return pF ? {
            ...FF,
            loadoutHeldPartAmount: FF.loadoutHeldPartAmount - pF.loadoutPartAmount
          } : FF
        }))
      }
    }

    function gj(FF, jF) {
      return {
        loadoutNoticeKey: FF,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: jF,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const ij = "containmentLoadoutView";
    class lj extends jj {
      constructor(FF, jF, pF, HF) {
        super(FF, jF, pF, HF, "loadout", Wj), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = FF => {
          this.slot = FF, this.selectedId = sj(this.board, FF), this.emit()
        }
      }
      messageOpens(FF) {
        return FF.loadoutMessageOpens
      }
      messageNotice(FF) {
        return FF.loadoutNotice
      }
      openingSelection(FF) {
        return sj(FF, this.slot)
      }
      buildSnapshot() {
        return {
          open: this.open,
          loadout: this.board,
          slot: this.slot,
          selectedId: this.selectedId,
          pending: this.pacer.isPending(),
          notice: this.notice
        }
      }
    }

    function sj(FF, jF) {
      if ("loadoutPerks" === jF) {
        var pF;
        const jF = FF.loadoutPerks;
        return (null !== (pF = jF.find((FF => FF.loadoutPerkEquipped))) && void 0 !== pF ? pF : jF[0]).loadoutPerkId
      }
      return oj(FF, jF).loadoutSlotEquippedId
    }
    const Zj = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var yj = pF(39224),
      Jj = pF(1416);
    const Rj = {
        loadoutPrimary: `${XF}:loadoutSlotPrimary`,
        loadoutSecondary: `${XF}:loadoutSlotSecondary`,
        loadoutOffensive: `${XF}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${XF}:loadoutSlotSelfHelp`,
        loadoutArmour: `${XF}:loadoutSlotArmour`,
        loadoutPerks: `${XF}:loadoutSlotPerks`
      },
      Dj = {
        section: "right",
        Di: "bottom",
        act: "top"
      },
      hj = (0, HF.createContext)({
        step: null,
        targetRef: () => {}
      });

    function bj() {
      const {
        step: FF,
        targetRef: jF
      } = (0, HF.useContext)(hj);
      return (pF, HF) => (null === FF || void 0 === FF ? void 0 : FF.kind) === pF && FF.id === HF ? jF : void 0
    }

    function Oj(FF, jF) {
      const pF = jF.loadoutTargetId;
      if ("loadoutPerks" === jF.loadoutTargetSection) {
        const jF = FF.loadoutPerks.find((FF => FF.loadoutPerkId === pF));
        return {
          name: jF.loadoutPerkName,
          owned: jF.loadoutPerkOwned,
          equipped: jF.loadoutPerkEquipped
        }
      }
      const HF = oj(FF, jF.loadoutTargetSection),
        oF = HF.loadoutSlotOptions.find((FF => FF.loadoutOptionId === pF));
      return {
        name: oF.loadoutOptionName,
        owned: oF.loadoutOptionOwnedTier > 0,
        equipped: HF.loadoutSlotEquippedId === pF
      }
    }

    function Yj(FF, jF, pF, HF) {
      const [oF, vF] = FF(`${XF}:${jF}`, {
        [pF]: "\x01"
      }).split("\x01");
      return (0, YF.jsxs)(YF.Fragment, {
        children: [oF, (0, YF.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: HF
        }), vF]
      })
    }

    function Xj(FF) {
      let {
        view: jF,
        onDismiss: pF,
        children: oF
      } = FF;
      const {
        t: vF
      } = (0, qF.C)(), WF = jF.loadout, tF = jF.open ? WF.loadoutWalkthrough.map((FF => ({
        target: FF,
        info: Oj(WF, FF)
      }))).find((FF => {
        let {
          info: jF
        } = FF;
        return !jF.equipped
      })) : void 0;
      let KF = null,
        zF = null;
      if (void 0 !== tF) {
        const {
          target: FF,
          info: pF
        } = tF;
        jF.slot !== FF.loadoutTargetSection ? (KF = {
          kind: "section",
          id: FF.loadoutTargetSection
        }, zF = Yj(vF, "loadoutWalkthroughSection", "section", vF(Rj[FF.loadoutTargetSection]))) : jF.selectedId !== FF.loadoutTargetId ? (KF = {
          kind: "Di",
          id: FF.loadoutTargetId
        }, zF = Yj(vF, "loadoutWalkthroughPick", "name", pF.name)) : (KF = {
          kind: "act",
          id: FF.loadoutTargetId
        }, zF = Yj(vF, pF.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", pF.name))
      }
      const CF = null === KF ? null : function(FF) {
          return `${FF.kind}:${FF.id}`
        }(KF),
        [gF, iF] = (0, HF.useState)(null),
        lF = (0, HF.useCallback)((FF => {
          iF((jF => null !== FF ? {
            key: CF,
            node: FF
          } : (null === jF || void 0 === jF ? void 0 : jF.key) === CF ? null : jF))
        }), [CF]),
        sF = null !== CF && (null === gF || void 0 === gF ? void 0 : gF.key) === CF ? gF.node : null;
      return (0, YF.jsxs)(hj.Provider, {
        value: {
          step: KF,
          targetRef: lF
        },
        children: [oF, null !== KF && null !== sF && (0, YF.jsx)(Qj, {
          target: sF,
          placement: Dj[KF.kind],
          onDismiss: pF,
          children: zF
        }, CF)]
      })
    }

    function Qj(FF) {
      let {
        target: jF,
        placement: pF,
        onDismiss: oF,
        children: vF
      } = FF;
      const {
        t: WF
      } = (0, qF.C)(), tF = (0, HF.useRef)(jF);
      return tF.current = jF, (0, Jj.r)("popup", tF, oF), (0, YF.jsxs)(yj.i, {
        target: jF,
        placement: pF,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, YF.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, YF.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Zj,
            alt: "",
            draggable: !1
          }), (0, YF.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: WF(`${XF}:operatorName`)
          }), (0, YF.jsx)(lF.h, {
            onClick: oF,
            ariaLabel: WF(`${XF}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, YF.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: vF
        })]
      })
    }
    const mj = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Ij(FF) {
      let {
        cost: jF,
        loadout: pF
      } = FF;
      const {
        t: HF
      } = (0, qF.C)();
      return jF.loadoutCostCoins <= 0 && 0 === jF.loadoutCostParts.length ? (0, YF.jsx)("span", {
        className: "LoadoutCost",
        children: HF(`${XF}:loadoutFree`)
      }) : (0, YF.jsxs)("span", {
        className: "LoadoutCost",
        children: [jF.loadoutCostCoins > 0 && (0, YF.jsx)(TF, {
          itemName: QF,
          amount: jF.loadoutCostCoins,
          dz: pF.loadoutCoins
        }), jF.loadoutCostParts.map((FF => {
          const jF = Hj(pF, FF.loadoutPartCurrency);
          return (0, YF.jsx)(TF, {
            itemName: jF.loadoutHeldPartItem,
            amount: FF.loadoutPartAmount,
            dz: jF.loadoutHeldPartAmount
          }, FF.loadoutPartCurrency)
        }))]
      })
    }
    const Mj = {
      loadoutStatFireRate: `${XF}:loadoutUnitPerMinute`,
      loadoutStatReload: `${XF}:loadoutUnitSeconds`,
      loadoutStatResupply: `${XF}:loadoutUnitSeconds`
    };

    function Tj(FF) {
      return "loadoutStatPotency" === FF.loadoutStatKind ? (0, NF.O)(FF.loadoutStatValue) : String(FF.loadoutStatValue)
    }

    function Lj(FF) {
      var jF;
      let {
        option: pF
      } = FF;
      const {
        t: HF
      } = (0, qF.C)(), oF = pF.loadoutOptionTiers, vF = null === (jF = oF[0]) || void 0 === jF ? void 0 : jF.loadoutTierStats.map((FF => FF.loadoutStatKind));
      if (!vF || 0 === vF.length) return null;
      const WF = pF.loadoutOptionOwnedTier,
        tF = (FF, jF) => {
          var pF;
          return null === (pF = oF[FF]) || void 0 === pF ? void 0 : pF.loadoutTierStats.find((FF => FF.loadoutStatKind === jF))
        };
      return (0, YF.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, YF.jsx)("thead", {
          children: (0, YF.jsxs)("tr", {
            children: [(0, YF.jsx)("th", {}), oF.map(((FF, jF) => (0, YF.jsx)("th", {
              className: zF()({
                Current: jF + 1 === WF,
                Next: jF === WF
              }),
              children: HF(`${XF}:loadoutTier`, {
                tier: (0, NF.O)(jF + 1)
              })
            }, jF)))]
          })
        }), (0, YF.jsx)("tbody", {
          children: vF.map((FF => {
            const jF = Mj[FF];
            return (0, YF.jsxs)("tr", {
              children: [(0, YF.jsxs)("th", {
                scope: "row",
                children: [HF(`${XF}:${FF}`), jF && (0, YF.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: HF(jF)
                })]
              }), oF.map(((jF, pF) => {
                const HF = tF(pF, FF),
                  oF = pF > 0 ? tF(pF - 1, FF) : void 0,
                  vF = HF && oF ? HF.loadoutStatValue - oF.loadoutStatValue : 0,
                  KF = mj.has(FF) ? vF < 0 : vF > 0,
                  CF = pF === WF;
                return (0, YF.jsxs)("td", {
                  className: zF()({
                    Current: pF + 1 === WF,
                    Next: CF,
                    Gain: KF,
                    Owned: pF < WF
                  }),
                  children: [CF && KF && (0, YF.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: vF < 0 ? "\u25bc" : "\u25b2"
                  }), HF ? Tj(HF) : "-"]
                }, pF)
              }))]
            }, FF)
          }))
        })]
      })
    }

    function xj(FF) {
      let {
        view: jF,
        controller: pF,
        slot: HF,
        option: oF
      } = FF;
      const {
        t: vF
      } = (0, qF.C)(), WF = jF.loadout, tF = oF.loadoutOptionOwnedTier, KF = oF.loadoutOptionTiers.length, zF = HF.loadoutSlotEquippedId === oF.loadoutOptionId, CF = tF < KF ? oF.loadoutOptionTiers[tF].loadoutTierCost : null, gF = null !== CF && pj(WF, CF), iF = oF.loadoutOptionId, sF = bj();
      return (0, YF.jsxs)(YF.Fragment, {
        children: [(0, YF.jsx)(aj, {
          icon: oF.loadoutOptionIcon,
          name: oF.loadoutOptionName,
          status: 0 === tF ? vF(`${XF}:loadoutLocked`) : KF > 1 ? vF(`${XF}:loadoutTier`, {
            tier: (0, NF.O)(tF)
          }) : null,
          locked: 0 === tF,
          equipped: zF
        }), (0, YF.jsx)("p", {
          className: "BoardDescription",
          children: oF.loadoutOptionDescription
        }), (0, YF.jsx)(Lj, {
          option: oF
        }), (0, YF.jsxs)("div", {
          ref: sF("act", iF),
          className: "BoardActions",
          children: [null !== CF && (0, YF.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, YF.jsx)(Ij, {
              cost: CF,
              loadout: WF
            }), (0, YF.jsx)(lF.l, {
              disabled: !gF || jF.pending,
              onClick: () => {
                pF.act(0 === tF ? "loadoutUnlock" : "loadoutUpgrade", iF)
              },
              children: 0 === tF ? vF(`${XF}:loadoutUnlock`) : vF(`${XF}:loadoutUpgrade`, {
                tier: (0, NF.O)(tF + 1)
              })
            })]
          }), null === CF && KF > 1 && (0, YF.jsx)("span", {
            className: "BoardHint",
            children: vF(`${XF}:loadoutMaxed`)
          }), tF > 0 && !zF && (0, YF.jsx)(lF.f, {
            disabled: jF.pending,
            onClick: () => {
              pF.act("loadoutEquip", iF)
            },
            children: vF(`${XF}:loadoutEquip`)
          })]
        })]
      })
    }

    function fj(FF) {
      let {
        view: jF,
        controller: pF,
        perk: HF
      } = FF;
      const {
        t: oF
      } = (0, qF.C)(), vF = jF.loadout, WF = vj(vF), tF = HF.loadoutPerkId, KF = bj();
      return (0, YF.jsxs)(YF.Fragment, {
        children: [(0, YF.jsx)(aj, {
          icon: HF.loadoutPerkIcon,
          name: HF.loadoutPerkName,
          status: HF.loadoutPerkOwned ? null : oF(`${XF}:loadoutLocked`),
          locked: !HF.loadoutPerkOwned,
          equipped: HF.loadoutPerkEquipped
        }), (0, YF.jsx)("p", {
          className: "BoardDescription",
          children: HF.loadoutPerkDescription
        }), (0, YF.jsxs)("div", {
          ref: KF("act", tF),
          className: "BoardActions",
          children: [!HF.loadoutPerkOwned && (0, YF.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, YF.jsx)(Ij, {
              cost: HF.loadoutPerkCost,
              loadout: vF
            }), (0, YF.jsx)(lF.l, {
              disabled: !pj(vF, HF.loadoutPerkCost) || jF.pending,
              onClick: () => {
                pF.act("loadoutUnlock", tF)
              },
              children: oF(`${XF}:loadoutUnlock`)
            })]
          }), HF.loadoutPerkOwned && !HF.loadoutPerkEquipped && (0, YF.jsx)(lF.f, {
            disabled: WF || jF.pending,
            onClick: () => {
              pF.act("loadoutEquip", tF)
            },
            children: oF(`${XF}:loadoutEquip`)
          }), HF.loadoutPerkOwned && !HF.loadoutPerkEquipped && WF && (0, YF.jsx)("span", {
            className: "BoardHint",
            children: oF(`${XF}:loadoutSocketsFullHint`)
          }), HF.loadoutPerkEquipped && (0, YF.jsx)(lF.O, {
            disabled: jF.pending,
            onClick: () => {
              pF.act("loadoutUnequip", tF)
            },
            children: oF(`${XF}:loadoutUnequip`)
          })]
        })]
      })
    }

    function aj(FF) {
      let {
        icon: jF,
        name: pF,
        status: HF,
        locked: oF,
        equipped: vF
      } = FF;
      const {
        t: WF
      } = (0, qF.C)();
      return (0, YF.jsxs)(aF, {
        icon: (0, YF.jsx)(IF, {
          itemName: jF
        }),
        name: pF,
        children: [null !== HF && (0, YF.jsx)("span", {
          className: zF()("LoadoutStatusText", {
            Locked: oF
          }),
          children: HF
        }), vF && (0, YF.jsx)("span", {
          className: "BoardBadge",
          children: WF(`${XF}:loadoutEquippedBadge`)
        })]
      })
    }

    function Vj(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const HF = jF.loadout;
      if ("loadoutPerks" === jF.slot) {
        const FF = HF.loadoutPerks.find((FF => FF.loadoutPerkId === jF.selectedId));
        return (0, YF.jsx)("section", {
          className: "BoardDetail",
          children: FF && (0, YF.jsx)(fj, {
            view: jF,
            controller: pF,
            perk: FF
          })
        })
      }
      const oF = oj(HF, jF.slot),
        vF = oF.loadoutSlotOptions.find((FF => FF.loadoutOptionId === jF.selectedId));
      return (0, YF.jsx)("section", {
        className: "BoardDetail",
        children: vF && (0, YF.jsx)(xj, {
          view: jF,
          controller: pF,
          slot: oF,
          option: vF
        })
      })
    }

    function Ej(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, qF.C)(), oF = jF.loadout, vF = bj();
      return (0, YF.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": HF(`${XF}:loadoutKit`),
        children: [oF.loadoutSlots.map((FF => {
          const oF = FF.loadoutSlotOptions.find((jF => jF.loadoutOptionId === FF.loadoutSlotEquippedId));
          return (0, YF.jsxs)("button", {
            ref: vF("section", FF.loadoutSlotKind),
            type: "button",
            className: zF()("LoadoutKitSlot", {
              Selected: jF.slot === FF.loadoutSlotKind
            }),
            onClick: () => {
              pF.selectSlot(FF.loadoutSlotKind)
            },
            children: [(0, YF.jsx)("span", {
              className: "LoadoutKitIcon",
              children: oF && (0, YF.jsx)(IF, {
                itemName: oF.loadoutOptionIcon
              })
            }), (0, YF.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, YF.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, YF.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: HF(Rj[FF.loadoutSlotKind])
                }), oF && (0, YF.jsx)(Fj.b, {
                  owned: oF.loadoutOptionOwnedTier,
                  total: oF.loadoutOptionTiers.length
                })]
              }), (0, YF.jsx)("span", {
                className: "LoadoutKitName",
                children: null === oF || void 0 === oF ? void 0 : oF.loadoutOptionName
              })]
            })]
          }, FF.loadoutSlotKind)
        })), (0, YF.jsx)(dj, {
          view: jF,
          controller: pF
        })]
      })
    }

    function dj(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, qF.C)(), oF = jF.loadout, vF = oF.loadoutPerks.filter((FF => FF.loadoutPerkEquipped)), WF = bj();
      return (0, YF.jsxs)("button", {
        ref: WF("section", "loadoutPerks"),
        type: "button",
        className: zF()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === jF.slot
        }),
        onClick: () => {
          pF.selectSlot("loadoutPerks")
        },
        children: [(0, YF.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, YF.jsx)("span", {
            className: "LoadoutKitLabel",
            children: HF(Rj.loadoutPerks)
          }), (0, YF.jsx)("span", {
            className: "LoadoutPerkCount",
            children: HF(`${XF}:loadoutPerkCount`, {
              equipped: String(vF.length),
              max: String(oF.loadoutMaxPerks)
            })
          })]
        }), (0, YF.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: oF.loadoutMaxPerks
          }, ((FF, jF) => {
            const pF = vF[jF];
            return (0, YF.jsxs)("span", {
              className: zF()("LoadoutSocket", {
                Filled: pF,
                Empty: !pF
              }),
              children: [(0, YF.jsx)("span", {
                className: "LoadoutSocketWell",
                children: pF && (0, YF.jsx)(IF, {
                  itemName: pF.loadoutPerkIcon
                })
              }), (0, YF.jsx)("span", {
                className: "LoadoutSocketName",
                children: pF ? pF.loadoutPerkName : HF(`${XF}:loadoutPerkSocketEmpty`)
              })]
            }, jF)
          }))
        })]
      })
    }

    function nj(FF) {
      let {
        icon: jF,
        name: pF,
        selected: HF,
        equipped: oF,
        locked: vF,
        ownedTier: WF,
        tiers: tF,
        buttonRef: KF,
        onSelect: zF
      } = FF;
      const {
        t: CF
      } = (0, qF.C)();
      return (0, YF.jsxs)(fF, {
        icon: (0, YF.jsx)(IF, {
          itemName: jF
        }),
        name: pF,
        selected: HF,
        locked: vF,
        buttonRef: KF,
        onSelect: zF,
        children: [oF && (0, YF.jsx)("span", {
          className: "BoardBadge",
          children: CF(`${XF}:loadoutEquippedBadge`)
        }), vF && (0, YF.jsx)("span", {
          className: "BoardBadge Muted",
          children: CF(`${XF}:loadoutLocked`)
        }), !vF && (0, YF.jsx)(Fj.b, {
          owned: WF,
          total: tF
        })]
      })
    }

    function Bj(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const HF = jF.loadout,
        oF = bj();
      if ("loadoutPerks" === jF.slot) return (0, YF.jsx)("div", {
        className: "BoardTiles",
        children: HF.loadoutPerks.map((FF => (0, YF.jsx)(nj, {
          icon: FF.loadoutPerkIcon,
          name: FF.loadoutPerkName,
          selected: jF.selectedId === FF.loadoutPerkId,
          equipped: FF.loadoutPerkEquipped,
          locked: !FF.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: oF("Di", FF.loadoutPerkId),
          onSelect: () => {
            pF.select(FF.loadoutPerkId)
          }
        }, FF.loadoutPerkId)))
      });
      const vF = oj(HF, jF.slot);
      return (0, YF.jsx)("div", {
        className: "BoardTiles",
        children: vF.loadoutSlotOptions.map((FF => (0, YF.jsx)(nj, {
          icon: FF.loadoutOptionIcon,
          name: FF.loadoutOptionName,
          selected: jF.selectedId === FF.loadoutOptionId,
          equipped: vF.loadoutSlotEquippedId === FF.loadoutOptionId,
          locked: 0 === FF.loadoutOptionOwnedTier,
          ownedTier: FF.loadoutOptionOwnedTier,
          tiers: FF.loadoutOptionTiers.length,
          buttonRef: oF("Di", FF.loadoutOptionId),
          onSelect: () => {
            pF.select(FF.loadoutOptionId)
          }
        }, FF.loadoutOptionId)))
      })
    }

    function Aj(FF) {
      let {
        loadout: jF
      } = FF;
      return (0, YF.jsx)(VF, {
        coins: jF.loadoutCoins,
        children: jF.loadoutHeldParts.filter((FF => FF.loadoutHeldPartAmount > 0)).map((FF => (0, YF.jsx)(TF, {
          itemName: FF.loadoutHeldPartItem,
          amount: FF.loadoutHeldPartAmount
        }, FF.loadoutHeldPartCurrency)))
      })
    }

    function Uj(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, CF.j)(ij, jF.getSnapshot()),
        {
          t: HF
        } = (0, qF.C)();
      if (null === pF.loadout) return null;
      const oF = pF.notice;
      return (0, YF.jsx)(Xj, {
        view: pF,
        onDismiss: jF.dismiss,
        children: (0, YF.jsxs)(mF, {
          open: pF.open,
          onDismiss: jF.dismiss,
          title: HF(`${XF}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, YF.jsx)(Aj, {
            loadout: pF.loadout
          }),
          statusRefused: null === oF || void 0 === oF ? void 0 : oF.loadoutNoticeRefused,
          status: (0, YF.jsxs)(YF.Fragment, {
            children: [(0, YF.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: HF(`${XF}:loadoutRadioBadge`)
            }), null !== oF && HF(`${XF}:${oF.loadoutNoticeKey}`, {
              name: oF.loadoutNoticeName,
              tier: (0, NF.O)(oF.loadoutNoticeTier),
              max: String(pF.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, YF.jsx)(Ej, {
            view: pF,
            controller: jF
          }), (0, YF.jsx)(Bj, {
            view: pF,
            controller: jF
          }), (0, YF.jsx)(Vj, {
            view: pF,
            controller: jF
          })]
        })
      })
    }

    function ej(FF, jF, pF) {
      const HF = FF.locatorEntries.find((FF => FF.locatorEntryId === pF));
      if (!HF) return null;
      const oF = HF.locatorEntryName;
      if ("locatorDisarm" === jF) return HF.locatorEntryArmed ? {
        board: Gj(FF, null),
        notice: Sj("locatorNoticeDisarmed", oF)
      } : null;
      if ("locatorArm" === jF) return HF.locatorEntryOwned && !HF.locatorEntryArmed ? {
        board: Gj(FF, pF),
        notice: Sj("locatorNoticeArmed", oF)
      } : null;
      if (HF.locatorEntryOwned || FF.locatorCoins < HF.locatorEntryPrice) return null;
      const vF = Gj({
        ...FF,
        locatorCoins: FF.locatorCoins - HF.locatorEntryPrice
      }, pF);
      return {
        board: {
          ...vF,
          locatorEntries: vF.locatorEntries.map((FF => FF.locatorEntryId === pF ? {
            ...FF,
            locatorEntryOwned: !0
          } : FF))
        },
        notice: Sj("locatorNoticeBought", oF)
      }
    }

    function Gj(FF, jF) {
      return {
        ...FF,
        locatorEntries: FF.locatorEntries.map((FF => {
          const pF = FF.locatorEntryId === jF;
          return FF.locatorEntryArmed === pF ? FF : {
            ...FF,
            locatorEntryArmed: pF
          }
        }))
      }
    }

    function Sj(FF, jF) {
      return {
        locatorNoticeKey: FF,
        locatorNoticeRefused: !1,
        locatorNoticeName: jF
      }
    }
    const wj = "containmentLocatorView";
    class cj extends jj {
      constructor(FF, jF, pF, HF) {
        super(FF, jF, pF, HF, "locator", ej), this.snapshot = this.buildSnapshot()
      }
      messageOpens(FF) {
        return FF.locatorMessageOpens
      }
      messageNotice(FF) {
        return FF.locatorNotice
      }
      openingSelection(FF) {
        var jF;
        const pF = FF.locatorEntries;
        return (null !== (jF = pF.find((FF => FF.locatorEntryArmed))) && void 0 !== jF ? jF : pF[0]).locatorEntryId
      }
      buildSnapshot() {
        return {
          open: this.open,
          locators: this.board,
          selectedId: this.selectedId,
          pending: this.pacer.isPending(),
          notice: this.notice
        }
      }
    }
    const uj = {
        locatorContained: `${XF}:locatorFlavourContained`,
        locatorEncountered: `${XF}:locatorFlavourEncountered`,
        locatorUnseen: `${XF}:locatorFlavourUnseen`
      },
      rj = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${XF}:locatorAttunedNormal`,
        codexHardOnly: `${XF}:locatorAttunedHard`
      };

    function kj() {
      return (0, YF.jsx)(YF.Fragment, {
        children: Array.from({
          length: 5
        }, ((FF, jF) => (0, YF.jsx)("span", {
          className: "LocatorFly",
          children: (0, YF.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, jF)))
      })
    }

    function Pj(FF) {
      let {
        entry: jF
      } = FF;
      const {
        t: pF
      } = (0, qF.C)();
      return jF.locatorEntryArmed ? (0, YF.jsx)("span", {
        className: "BoardBadge Armed",
        children: pF(`${XF}:locatorArmedBadge`)
      }) : jF.locatorEntryOwned ? (0, YF.jsx)("span", {
        className: "BoardBadge",
        children: pF(`${XF}:locatorOwnedBadge`)
      }) : null
    }

    function Nj(FF) {
      let {
        entry: jF,
        coins: pF,
        inTile: HF = !1
      } = FF;
      return (0, YF.jsx)(TF, {
        itemName: QF,
        amount: jF.locatorEntryPrice,
        dz: pF,
        inTile: HF
      })
    }

    function Fp(FF) {
      let {
        view: jF,
        controller: pF,
        entry: HF
      } = FF;
      const {
        t: oF
      } = (0, qF.C)(), vF = HF.locatorEntryId, WF = jF.locators.locatorEntries.find((FF => FF.locatorEntryArmed && FF !== HF));
      return (0, YF.jsxs)("div", {
        className: "BoardActions",
        children: [HF.locatorEntryArmed && (0, YF.jsx)(lF.O, {
          disabled: jF.pending,
          onClick: () => {
            pF.act("locatorDisarm", vF)
          },
          children: oF(`${XF}:locatorDisarm`)
        }), HF.locatorEntryOwned && !HF.locatorEntryArmed && (0, YF.jsx)(lF.f, {
          disabled: jF.pending,
          onClick: () => {
            pF.act("locatorArm", vF)
          },
          children: oF(`${XF}:locatorArm`)
        }), !HF.locatorEntryOwned && (0, YF.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, YF.jsx)(Nj, {
            entry: HF,
            coins: jF.locators.locatorCoins
          }), (0, YF.jsx)(lF.l, {
            disabled: jF.locators.locatorCoins < HF.locatorEntryPrice || jF.pending,
            onClick: () => {
              pF.act("locatorBuy", vF)
            },
            children: oF(`${XF}:locatorBuy`)
          })]
        }), WF && !HF.locatorEntryArmed && (0, YF.jsx)("span", {
          className: "BoardHint",
          children: oF(`${XF}:locatorReplacesHint`, {
            name: WF.locatorEntryName
          })
        })]
      })
    }

    function jp(FF) {
      let {
        entry: jF
      } = FF;
      return "locatorUnseen" === jF.locatorEntryStanding ? (0, YF.jsx)(IF, {
        itemName: "Compass"
      }) : (0, YF.jsx)(MF, {
        anomalyId: jF.locatorEntryId,
        caught: "locatorContained" === jF.locatorEntryStanding
      })
    }

    function pp(FF) {
      let {
        view: jF,
        controller: pF,
        entry: HF
      } = FF;
      const {
        t: oF
      } = (0, qF.C)(), vF = rj[HF.locatorEntryDifficulty];
      return (0, YF.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, YF.jsxs)("div", {
          className: zF()("LocatorLabel", {
            Armed: HF.locatorEntryArmed
          }),
          children: [(0, YF.jsx)(aF, {
            icon: (0, YF.jsx)(jp, {
              entry: HF
            }),
            name: oF(`${XF}:locatorName`, {
              name: HF.locatorEntryName
            }),
            children: (0, YF.jsx)(Pj, {
              entry: HF
            })
          }), (0, YF.jsx)("p", {
            className: "BoardDescription",
            children: oF(HF.locatorEntryArmed ? `${XF}:locatorFlavourArmed` : uj[HF.locatorEntryStanding])
          }), null !== vF && (0, YF.jsx)("p", {
            className: "LocatorAttuned",
            children: oF(vF)
          }), (0, YF.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: oF(`${XF}:locatorUsage`)
          })]
        }), (0, YF.jsx)(Fp, {
          view: jF,
          controller: pF,
          entry: HF
        })]
      })
    }

    function Hp(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, CF.j)(wj, jF.getSnapshot()),
        {
          t: HF
        } = (0, qF.C)(),
        oF = pF.locators;
      if (null === oF) return null;
      const vF = oF.locatorEntries.find((FF => FF.locatorEntryId === pF.selectedId)),
        WF = pF.notice;
      return (0, YF.jsxs)(mF, {
        open: pF.open,
        onDismiss: jF.dismiss,
        title: HF(`${XF}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, YF.jsx)(kj, {}),
        headerExtra: (0, YF.jsx)(VF, {
          coins: oF.locatorCoins
        }),
        statusRefused: null === WF || void 0 === WF ? void 0 : WF.locatorNoticeRefused,
        status: (0, YF.jsxs)(YF.Fragment, {
          children: [(0, YF.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: HF(`${XF}:locatorKeeperName`)
          }), null !== WF && HF(`${XF}:${WF.locatorNoticeKey}`, {
            name: WF.locatorNoticeName
          })]
        }),
        children: [(0, YF.jsx)("div", {
          className: "BoardTiles",
          children: oF.locatorEntries.map((FF => (0, YF.jsxs)(fF, {
            icon: (0, YF.jsx)(jp, {
              entry: FF
            }),
            name: FF.locatorEntryName,
            selected: FF === vF,
            locked: !1,
            className: zF()("LocatorTag", {
              Armed: FF.locatorEntryArmed
            }),
            onSelect: () => {
              jF.select(FF.locatorEntryId)
            },
            children: [(0, YF.jsx)(Pj, {
              entry: FF
            }), !FF.locatorEntryOwned && (0, YF.jsx)(Nj, {
              entry: FF,
              coins: oF.locatorCoins,
              inTile: !0
            })]
          }, FF.locatorEntryId)))
        }), (0, YF.jsx)(pp, {
          view: pF,
          controller: jF,
          entry: vF
        })]
      })
    }

    function op(FF) {
      let {
        loadout: jF,
        codex: pF,
        locator: HF
      } = FF;
      return (0, YF.jsxs)(YF.Fragment, {
        children: [(0, YF.jsx)(Uj, {
          controller: jF
        }), (0, YF.jsx)(PF, {
          controller: pF
        }), (0, YF.jsx)(Hp, {
          controller: HF
        })]
      })
    }
    var vp = pF(40921);
    class Wp {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.sendCommand = FF, this.budget = void 0, this.awaitingReply = !1, this.replyTimer = null, this.listeners = new Set, this.budget = new vp.e({
          spacingMs: 0,
          now: jF
        }), this.budget.subscribe((() => {
          this.notify()
        }))
      }
      isPending() {
        return this.awaitingReply || this.budget.isPacing()
      }
      send(FF, jF) {
        return !this.isPending() && (this.awaitingReply = !0, this.replyTimer = setTimeout((() => {
          this.replyTimer = null, this.awaitingReply = !1, jF(), this.notify()
        }), 8e3), this.budget.start(), this.sendCommand(FF), !0)
      }
      onReply() {
        this.awaitingReply = !1, this.clearReplyTimer()
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.clearReplyTimer(), this.budget.dispose(), this.listeners.clear()
      }
      clearReplyTimer() {
        null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null)
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    }
    var tp = pF(40909);
    const Kp = new Map([
      ["npc_general", Zj],
      ["npc_tentacle_guy", tp]
    ]);

    function zp(FF) {
      const jF = Kp.get(FF);
      if (void 0 === jF) return null;
      const pF = document.createElement("img");
      return pF.src = jF, pF.alt = "", pF.draggable = !1, pF.style.imageRendering = "pixelated", pF
    }
    const Cp = function() {
      let FF, jF = !1,
        pF = null,
        KF = null;
      const zF = [],
        CF = FF => {
          for (const jF of zF) jF !== FF && jF.close();
          (0, tF.E)()
        },
        qF = FF => {
          FF && (0, tF.n)()
        },
        gF = new Wp((jF => {
          FF.sendCommand(jF)
        })),
        iF = new lj((FF => {
          WF.l.Hq(ij, FF, !0)
        }), CF, qF, gF),
        lF = new nF((FF => {
          WF.l.Hq(dF, FF, !0)
        }), CF, qF),
        sF = new cj((FF => {
          WF.l.Hq(wj, FF, !0)
        }), CF, qF, gF);
      zF.push(iF, lF, sF);
      return {
        onCreate: jF => {
          FF = jF, pF = (0, tF.P)(null, {
            content: (0, HF.createElement)(op, {
              loadout: iF,
              codex: lF,
              locator: sF
            }),
            onClose: () => {
              for (const FF of zF) FF.close()
            }
          }), KF = (0, vF.g)(zp)
        },
        onReceivedMessageFromServer: (FF, jF) => {
          "containmentLoadout" === FF ? iF.Qq(jF) : "containmentLoadoutClose" === FF ? iF.isOpen() && (iF.close(), (0, tF.k)()) : "containmentCodex" === FF ? lF.Qq(jF) : "containmentLocator" === FF && sF.Qq(jF)
        },
        Mq: () => {
          jF || oF.e.get("loadingOverlayVisible") || (jF = !0, FF.sendCommand("containmentEntered"))
        },
        onClose: () => {
          var FF, jF;
          null === (FF = pF) || void 0 === FF || FF(), pF = null, null === (jF = KF) || void 0 === jF || jF(), KF = null;
          for (const pF of zF) pF.dispose();
          gF.dispose()
        }
      }
    }
  },
  41803: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  41805: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  41811: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  41820: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  41823: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  41827: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  41832: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  41841: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  41850: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  41852: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  41854: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  41862: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  41865: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  41869: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  41871: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  41876: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  41885: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  41890: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  41899: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  41905: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  41914: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  41921: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);