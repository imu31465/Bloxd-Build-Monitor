export const id = 237;
export const ids = [237];
export const modules = {
  42350: (VV, XV, PV) => {
    var tV = {
      "./breach-zero-uncaught.webp": 42359,
      "./breach-zero.webp": 42365,
      "./brood-father-uncaught.webp": 42369,
      "./brood-father.webp": 42371,
      "./carousel-uncaught.webp": 42379,
      "./carousel.webp": 42385,
      "./deadlock-uncaught.webp": 42388,
      "./deadlock.webp": 42390,
      "./doom-warlord-uncaught.webp": 42392,
      "./doom-warlord.webp": 42398,
      "./frost-revenant-uncaught.webp": 42403,
      "./frost-revenant.webp": 42412,
      "./hollow-choir-uncaught.webp": 42416,
      "./hollow-choir.webp": 42418,
      "./magma-warden-uncaught.webp": 42427,
      "./magma-warden.webp": 42433,
      "./patient-zero-uncaught.webp": 42441,
      "./patient-zero.webp": 42444,
      "./siege-engine-uncaught.webp": 42453,
      "./siege-engine.webp": 42457,
      "./warp-stalker-uncaught.webp": 42461,
      "./warp-stalker.webp": 42464
    };

    function pV(VV) {
      var XV = fV(VV);
      return PV(XV)
    }

    function fV(VV) {
      if (!PV.o(tV, VV)) {
        var XV = new Error("Cannot find module '" + VV + "'");
        throw XV.code = "MODULE_NOT_FOUND", XV
      }
      return tV[VV]
    }
    pV.keys = function() {
      return Object.keys(tV)
    }, pV.resolve = fV, VV.exports = pV, pV.id = 42350
  },
  36475: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1452);

    function IV(VV) {
      let {
        owned: XV,
        total: PV
      } = VV;
      return PV <= 1 ? null : (0, fV.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: PV
        }, ((VV, PV) => (0, fV.jsx)("span", {
          className: pV()("TierPip", {
            Filled: PV < XV
          })
        }, PV)))
      })
    }
  },
  42344: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => ZP
    });
    var tV = PV(70);
    var pV = PV(24),
      fV = PV(2282),
      IV = PV(32),
      SV = PV(3750),
      gV = PV(1250),
      jV = PV.n(gV),
      ZV = PV(1728),
      cV = PV(1338),
      bV = PV(5843),
      kV = PV(1625),
      LV = PV(1736),
      TV = PV(2288),
      wV = PV(1646),
      nV = PV(2271),
      eV = PV(2337),
      sV = PV(230);
    const YV = PV(42350),
      UV = Object.fromEntries(YV.keys().map((VV => [VV.replace(/^\.\/(.*)\.webp$/, "$1"), YV(VV)]))),
      CV = new Set;

    function lV(VV, XV) {
      const PV = XV ? VV : `${VV}-uncaught`,
        tV = (0, sV.b)(UV, PV);
      return void 0 !== tV || CV.has(PV) || (CV.add(PV), console.warn(`Containment Breach has no mugshot ${PV}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), tV
    }
    var EV = PV(1452);
    const OV = "containmentBreach",
      FV = "Gold Coin";

    function KV(VV) {
      let {
        open: XV,
        onDismiss: PV,
        title: tV,
        className: pV,
        decor: fV,
        headerExtra: IV,
        status: SV,
        statusRefused: gV = !1,
        children: ZV
      } = VV;
      const cV = `${pV}Title`;
      return (0, EV.jsx)(bV.c, {
        show: XV,
        close: PV,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, EV.jsxs)("section", {
          className: jV()("ContainmentBoardPanel", pV),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": cV,
          children: [fV && (0, EV.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: fV
          }), (0, EV.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, EV.jsx)("h2", {
              id: cV,
              className: "VisuallyHidden",
              children: tV
            }), IV, (0, EV.jsx)(LV.g, {
              onClick: PV
            })]
          }), (0, EV.jsx)("div", {
            className: "BoardBody",
            children: ZV
          }), void 0 !== SV && (0, EV.jsx)("footer", {
            className: jV()("BoardStatus", {
              Refused: gV
            }),
            children: SV
          })]
        })
      })
    }

    function rV(VV) {
      let {
        itemName: XV
      } = VV;
      return (0, EV.jsx)(TV.e, {
        itemName: XV,
        amount: 0
      })
    }

    function WV(VV) {
      let {
        anomalyId: XV,
        caught: PV
      } = VV;
      const pV = (0, tV.useRef)(null);
      return (0, kV.e)(pV, !PV), (0, EV.jsx)("span", {
        ref: pV,
        className: jV()("BoardMugshot", {
          Uncaught: !PV
        }),
        children: (0, EV.jsx)("img", {
          src: lV(XV, PV),
          alt: "",
          draggable: !1
        })
      })
    }

    function dV(VV) {
      let {
        itemName: XV,
        amount: PV,
        Zg: tV,
        inTile: pV = !1
      } = VV;
      return (0, EV.jsx)(wV.h, {
        delayShow: 200,
        hoverOnly: pV,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, EV.jsx)(iV, {
          itemName: XV,
          amount: PV,
          Zg: tV
        }),
        children: (0, EV.jsxs)("span", {
          className: jV()("BoardChip", {
            Short: void 0 !== tV && tV < PV
          }),
          children: [(0, EV.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, EV.jsx)(rV, {
              itemName: XV
            })
          }), PV.toLocaleString()]
        })
      })
    }
    const aV = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function iV(VV) {
      var XV;
      let {
        itemName: PV,
        amount: tV,
        Zg: pV
      } = VV;
      const {
        t: fV
      } = (0, cV.F)(), IV = (0, eV.d)("itemInfo", (VV => VV[PV])), {
        lore: SV,
        droppedBy: gV
      } = function(VV) {
        if ("string" !== typeof VV) return {
          lore: VV,
          droppedBy: null
        };
        const XV = aV.exec(VV);
        return null === XV ? {
          lore: VV,
          droppedBy: null
        } : {
          lore: "" === XV[1] ? void 0 : XV[1],
          droppedBy: XV[2]
        }
      }(null === IV || void 0 === IV ? void 0 : IV.description);
      return (0, EV.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, EV.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, EV.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, EV.jsx)(rV, {
              itemName: PV
            })
          }), (0, EV.jsx)(nV.b, {
            text: null !== (XV = null === IV || void 0 === IV ? void 0 : IV.displayName) && void 0 !== XV ? XV : PV,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== SV || null !== gV) && (0, EV.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== SV && (0, EV.jsx)(nV.b, {
            text: SV,
            className: "BoardChipTooltipDescription"
          }), null !== gV && (0, EV.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, EV.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: fV(`${OV}:chipDroppedBy`)
            }), gV]
          })]
        }), void 0 !== pV && (0, EV.jsxs)("div", {
          className: jV()("BoardChipTooltipHeld", {
            Short: pV < tV
          }),
          children: [(0, EV.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: fV(`${OV}:chipYouHave`)
          }), (0, EV.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, EV.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: pV.toLocaleString()
            }), ` / ${tV.toLocaleString()}`]
          }), (0, EV.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, EV.jsx)("span", {
              style: {
                width: (tV > 0 ? 100 * Math.min(1, pV / tV) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function zV(VV) {
      let {
        icon: XV,
        name: PV,
        selected: tV,
        locked: pV,
        className: fV,
        buttonRef: IV,
        onSelect: SV,
        children: gV
      } = VV;
      return (0, EV.jsxs)("button", {
        ref: IV,
        type: "button",
        className: jV()("BoardTile", fV, {
          Selected: tV,
          Locked: pV
        }),
        onClick: SV,
        children: [(0, EV.jsx)("span", {
          className: "BoardTileIcon",
          children: XV
        }), (0, EV.jsx)("span", {
          className: "BoardTileName",
          children: PV
        }), gV]
      })
    }

    function uV(VV) {
      let {
        icon: XV,
        name: PV,
        children: tV
      } = VV;
      return (0, EV.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, EV.jsx)("span", {
          className: "BoardDetailIcon",
          children: XV
        }), (0, EV.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, EV.jsx)("h3", {
            children: PV
          }), (0, EV.jsx)("span", {
            className: "BoardDetailStatus",
            children: tV
          })]
        })]
      })
    }

    function vV(VV) {
      let {
        coins: XV,
        children: PV
      } = VV;
      return (0, EV.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, EV.jsx)(dV, {
          itemName: FV,
          amount: XV
        }), PV]
      })
    }
    var DV = PV(41482);
    const BV = "containmentCodexView";
    class QV extends DV.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = VV => {
          this.selectedId = VV, this.emit()
        }
      }
      Oc(VV) {
        this.entries = VV.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const oV = {
        codexAnyDifficulty: `${OV}:codexNeedsAny`,
        codexNormalOnly: `${OV}:codexNeedsNormal`,
        codexHardOnly: `${OV}:codexNeedsHard`
      },
      hV = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      qV = {
        codexContained: `${OV}:codexContainedBadge`,
        codexEncountered: `${OV}:codexEncounteredBadge`,
        codexUnidentified: `${OV}:codexUnidentifiedBadge`
      },
      GV = ["94%", "81%", "88%", "46%", "72%"];

    function JV(VV) {
      let {
        entry: XV
      } = VV;
      const {
        t: PV
      } = (0, cV.F)();
      return (0, EV.jsx)("span", {
        className: jV()("BoardBadge", hV[XV.codexEntryState]),
        children: PV(qV[XV.codexEntryState])
      })
    }

    function NV(VV) {
      const {
        t: XV
      } = (0, cV.F)();
      return "codexUnidentified" === VV.codexEntryState ? XV(`${OV}:codexUnidentifiedName`) : VV.codexEntryName
    }

    function RV(VV) {
      let {
        entry: XV
      } = VV;
      return "codexUnidentified" === XV.codexEntryState ? (0, EV.jsx)(rV, {
        itemName: "Book"
      }) : (0, EV.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, EV.jsx)(WV, {
          anomalyId: XV.codexEntryId,
          caught: "codexContained" === XV.codexEntryState
        }), (0, EV.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function MV(VV) {
      let {
        entry: XV,
        selected: PV,
        onSelect: tV
      } = VV;
      const pV = "codexUnidentified" === XV.codexEntryState;
      return (0, EV.jsxs)(zV, {
        icon: (0, EV.jsx)(RV, {
          entry: XV
        }),
        name: NV(XV),
        selected: PV,
        locked: pV,
        className: jV()("CodexFolder", hV[XV.codexEntryState]),
        onSelect: () => {
          tV(XV.codexEntryId)
        },
        children: [!pV && (0, EV.jsx)(JV, {
          entry: XV
        }), pV && (0, EV.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function AV(VV) {
      let {
        count: XV
      } = VV;
      const PV = [];
      for (let tV = Math.min(XV, 25); tV > 0; tV -= 5) PV.push(Math.min(tV, 5));
      return (0, EV.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: PV.map(((VV, XV) => (0, EV.jsx)("span", {
          className: jV()("CodexTallyGroup", {
            Gate: 5 === VV
          }),
          children: Array.from({
            length: Math.min(VV, 4)
          }, ((VV, XV) => (0, EV.jsx)("span", {
            className: "CodexTallyMark"
          }, XV)))
        }, XV)))
      })
    }

    function yV(VV) {
      let {
        contained: XV,
        total: PV
      } = VV;
      const {
        t: tV
      } = (0, cV.F)();
      return (0, EV.jsxs)("div", {
        className: "CodexProgress",
        children: [tV(`${OV}:codexProgress`, {
          contained: String(XV),
          total: String(PV)
        }), (0, EV.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, EV.jsx)("span", {
            style: {
              width: XV / PV * 100 + "%"
            }
          })
        })]
      })
    }

    function xV(VV) {
      let {
        entry: XV,
        fileNumber: PV
      } = VV;
      const {
        t: tV
      } = (0, cV.F)(), pV = "codexContained" === XV.codexEntryState;
      return (0, EV.jsx)("section", {
        className: "BoardDetail",
        children: (0, EV.jsxs)("article", {
          className: jV()("CodexDossier", hV[XV.codexEntryState]),
          children: [(0, EV.jsx)("span", {
            className: "CodexFileNumber",
            children: tV(`${OV}:codexFileNumber`, {
              number: String(PV).padStart(3, "0")
            })
          }), (0, EV.jsx)(uV, {
            icon: (0, EV.jsx)(RV, {
              entry: XV
            }),
            name: NV(XV),
            children: (0, EV.jsx)(JV, {
              entry: XV
            })
          }), pV && (0, EV.jsxs)(EV.Fragment, {
            children: [(0, EV.jsx)("p", {
              className: "BoardDescription",
              children: XV.codexEntryLore
            }), (0, EV.jsxs)("p", {
              className: "CodexTally",
              children: [tV(`${OV}:codexContainments`, {
                count: String(XV.codexEntryContainedCount)
              }), (0, EV.jsx)(AV, {
                count: XV.codexEntryContainedCount
              })]
            }), (0, EV.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: tV(`${OV}:codexContainedBadge`)
            })]
          }), !pV && (0, EV.jsxs)(EV.Fragment, {
            children: [(0, EV.jsxs)("div", {
              className: "CodexRedaction",
              children: [GV.map((VV => (0, EV.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: VV
                }
              }, VV))), (0, EV.jsx)("p", {
                className: "CodexRedacted",
                children: tV(`${OV}:codexRedacted`)
              })]
            }), "" !== XV.codexEntryHint && (0, EV.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, EV.jsx)("h4", {
                children: tV(`${OV}:codexHintLabel`)
              }), (0, EV.jsx)("p", {
                children: XV.codexEntryHint
              })]
            }), (0, EV.jsx)("p", {
              className: "CodexClearance",
              children: tV(oV[XV.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function HV(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, ZV.j)(BV, XV.getSnapshot()),
        {
          t: tV
        } = (0, cV.F)();
      if (0 === PV.entries.length) return null;
      const pV = PV.entries.find((VV => VV.codexEntryId === PV.selectedId)),
        fV = PV.entries.filter((VV => "codexContained" === VV.codexEntryState)).length,
        IV = PV.entries.map((VV => VV.codexEntryId)).sort().indexOf(pV.codexEntryId) + 1;
      return (0, EV.jsxs)(KV, {
        open: PV.open,
        onDismiss: XV.dismiss,
        title: tV(`${OV}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, EV.jsx)(yV, {
          contained: fV,
          total: PV.entries.length
        }),
        children: [(0, EV.jsx)("div", {
          className: "BoardTiles",
          children: PV.entries.map((VV => (0, EV.jsx)(MV, {
            entry: VV,
            selected: VV === pV,
            onSelect: XV.select
          }, VV.codexEntryId)))
        }), (0, EV.jsx)(xV, {
          entry: pV,
          fileNumber: IV
        })]
      })
    }
    var mV = PV(411),
      VX = PV(36475);
    class XX extends DV.c {
      constructor(VV, XV, PV, tV, pV, fV) {
        super(VV, XV, PV), this.requests = tV, this.toRequest = pV, this.predict = fV, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = VV => {
          this.selectedId = VV, this.emit()
        }, this.act = (VV, XV) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(VV, XV), this.rollBack)) return;
          const PV = this.predict(this.board, VV, XV);
          null !== PV && (this.board = PV.board, this.notice = PV.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = tV.subscribe((() => {
          this.emit()
        }))
      }
      Oc(VV) {
        const XV = this.messageOpens(VV);
        if (XV && this.open) return this.board === this.confirmed && (this.board = VV), this.confirmed = VV, void this.emit();
        this.board = VV, this.confirmed = VV;
        const PV = this.requests.settle();
        if (XV) return this.notice = null, this.selectedId = this.openingSelection(VV), void this.show();
        const tV = this.messageNotice(VV);
        (null !== tV || PV) && (this.notice = tV), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function PX(VV, XV) {
      return VV.loadoutCoins >= XV.loadoutCostCoins && XV.loadoutCostParts.every((XV => function(VV, XV) {
        return tX(VV, XV).loadoutHeldPartAmount
      }(VV, XV.loadoutPartCurrency) >= XV.loadoutPartAmount))
    }

    function tX(VV, XV) {
      return VV.loadoutHeldParts.find((VV => VV.loadoutHeldPartCurrency === XV))
    }

    function pX(VV, XV) {
      return VV.loadoutSlots.find((VV => VV.loadoutSlotKind === XV))
    }

    function fX(VV) {
      return VV.loadoutPerks.filter((VV => VV.loadoutPerkEquipped)).length >= VV.loadoutMaxPerks
    }

    function IX(VV, XV, PV) {
      for (const pV of VV.loadoutSlots) {
        const tV = pV.loadoutSlotOptions.find((VV => VV.loadoutOptionId === PV));
        if (tV) return "loadoutArmour" === pV.loadoutSlotKind ? gX(VV, pV, tV, XV) : SX(VV, pV, tV, XV)
      }
      const tV = VV.loadoutPerks.find((VV => VV.loadoutPerkId === PV));
      return tV ? function(VV, XV, PV) {
        const tV = XV.loadoutPerkOwned,
          pV = XV.loadoutPerkEquipped,
          fV = XV.loadoutPerkName,
          IV = fX(VV);
        if ("loadoutUnlock" === PV) {
          if (tV || !PX(VV, XV.loadoutPerkCost)) return null;
          const PV = {
            ...XV,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !IV
          };
          return {
            board: ZX(cX(VV, XV.loadoutPerkCost), PV),
            notice: bX(IV ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", fV)
          }
        }
        if ("loadoutUpgrade" === PV || !tV || "loadoutEquip" === PV === pV || !pV && IV) return null;
        return {
          board: ZX(VV, {
            ...XV,
            loadoutPerkEquipped: !pV
          }),
          notice: bX(pV ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", fV)
        }
      }(VV, tV, XV) : null
    }

    function SX(VV, XV, PV, tV) {
      const pV = PV.loadoutOptionOwnedTier,
        fV = PV.loadoutOptionName;
      if ("loadoutEquip" === tV) return 0 === pV ? null : {
        board: jX(VV, XV, PV.loadoutOptionId, null),
        notice: bX("loadoutNoticeEquipped", fV)
      };
      const IV = "loadoutUnlock" === tV;
      if (IV && 0 !== pV || "loadoutUpgrade" === tV && (0 === pV || pV >= PV.loadoutOptionTiers.length) || "loadoutUnequip" === tV) return null;
      const SV = PV.loadoutOptionTiers[pV].loadoutTierCost;
      if (!PX(VV, SV)) return null;
      const gV = {
          ...PV,
          loadoutOptionOwnedTier: pV + 1
        },
        jV = IV ? PV.loadoutOptionId : XV.loadoutSlotEquippedId;
      return {
        board: jX(cX(VV, SV), XV, jV, gV),
        notice: IV ? bX("loadoutNoticeUnlocked", fV) : bX("loadoutNoticeUpgraded", fV, pV + 1)
      }
    }

    function gX(VV, XV, PV, tV) {
      const pV = PV.loadoutOptionOwnedTier > 0,
        fV = PV.loadoutOptionName;
      if ("loadoutEquip" === tV && pV) return {
        board: jX(VV, XV, PV.loadoutOptionId, null),
        notice: bX("loadoutNoticeEquipped", fV)
      };
      const IV = PV.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== tV || pV || !PX(VV, IV) ? null : {
        board: jX(cX(VV, IV), XV, PV.loadoutOptionId, {
          ...PV,
          loadoutOptionOwnedTier: 1
        }),
        notice: bX("loadoutNoticeUnlocked", fV)
      }
    }

    function jX(VV, XV, PV, tV) {
      const pV = {
        ...XV,
        loadoutSlotEquippedId: PV,
        loadoutSlotOptions: XV.loadoutSlotOptions.map((VV => null !== tV && VV.loadoutOptionId === tV.loadoutOptionId ? tV : VV))
      };
      return {
        ...VV,
        loadoutSlots: VV.loadoutSlots.map((VV => VV === XV ? pV : VV))
      }
    }

    function ZX(VV, XV) {
      return {
        ...VV,
        loadoutPerks: VV.loadoutPerks.map((VV => VV.loadoutPerkId === XV.loadoutPerkId ? XV : VV))
      }
    }

    function cX(VV, XV) {
      return {
        ...VV,
        loadoutCoins: VV.loadoutCoins - XV.loadoutCostCoins,
        loadoutHeldParts: VV.loadoutHeldParts.map((VV => {
          const PV = XV.loadoutCostParts.find((XV => XV.loadoutPartCurrency === VV.loadoutHeldPartCurrency));
          return PV ? {
            ...VV,
            loadoutHeldPartAmount: VV.loadoutHeldPartAmount - PV.loadoutPartAmount
          } : VV
        }))
      }
    }

    function bX(VV, XV) {
      return {
        loadoutNoticeKey: VV,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: XV,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const kX = "containmentLoadoutView";
    class LX extends XX {
      constructor(VV, XV, PV, tV) {
        super(VV, XV, PV, tV, ((VV, XV) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: VV,
            loadoutOptionId: XV
          }
        })), IX), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = VV => {
          this.slot = VV, this.selectedId = TX(this.board, VV), this.emit()
        }
      }
      messageOpens(VV) {
        return VV.loadoutMessageOpens
      }
      messageNotice(VV) {
        return VV.loadoutNotice
      }
      openingSelection(VV) {
        return TX(VV, this.slot)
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

    function TX(VV, XV) {
      if ("loadoutPerks" === XV) {
        var PV;
        const XV = VV.loadoutPerks;
        return (null !== (PV = XV.find((VV => VV.loadoutPerkEquipped))) && void 0 !== PV ? PV : XV[0]).loadoutPerkId
      }
      return pX(VV, XV).loadoutSlotEquippedId
    }
    const wX = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var nX = PV(39783),
      eX = PV(1439);
    const sX = {
        loadoutPrimary: `${OV}:loadoutSlotPrimary`,
        loadoutSecondary: `${OV}:loadoutSlotSecondary`,
        loadoutOffensive: `${OV}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${OV}:loadoutSlotSelfHelp`,
        loadoutArmour: `${OV}:loadoutSlotArmour`,
        loadoutPerks: `${OV}:loadoutSlotPerks`
      },
      YX = {
        section: "right",
        sk: "bottom",
        act: "top"
      },
      UX = (0, tV.createContext)({
        step: null,
        targetRef: () => {}
      });

    function CX() {
      const {
        step: VV,
        targetRef: XV
      } = (0, tV.useContext)(UX);
      return (PV, tV) => (null === VV || void 0 === VV ? void 0 : VV.kind) === PV && VV.id === tV ? XV : void 0
    }

    function lX(VV, XV) {
      const PV = XV.loadoutTargetId;
      if ("loadoutPerks" === XV.loadoutTargetSection) {
        const XV = VV.loadoutPerks.find((VV => VV.loadoutPerkId === PV));
        return {
          name: XV.loadoutPerkName,
          owned: XV.loadoutPerkOwned,
          equipped: XV.loadoutPerkEquipped
        }
      }
      const tV = pX(VV, XV.loadoutTargetSection),
        pV = tV.loadoutSlotOptions.find((VV => VV.loadoutOptionId === PV));
      return {
        name: pV.loadoutOptionName,
        owned: pV.loadoutOptionOwnedTier > 0,
        equipped: tV.loadoutSlotEquippedId === PV
      }
    }

    function EX(VV, XV, PV, tV) {
      const [pV, fV] = VV(`${OV}:${XV}`, {
        [PV]: "\x01"
      }).split("\x01");
      return (0, EV.jsxs)(EV.Fragment, {
        children: [pV, (0, EV.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: tV
        }), fV]
      })
    }

    function OX(VV) {
      let {
        view: XV,
        onDismiss: PV,
        children: pV
      } = VV;
      const {
        t: fV
      } = (0, cV.F)(), IV = XV.loadout, SV = XV.open ? IV.loadoutWalkthrough.map((VV => ({
        target: VV,
        info: lX(IV, VV)
      }))).find((VV => {
        let {
          info: XV
        } = VV;
        return !XV.equipped
      })) : void 0;
      let gV = null,
        jV = null;
      if (void 0 !== SV) {
        const {
          target: VV,
          info: PV
        } = SV;
        XV.slot !== VV.loadoutTargetSection ? (gV = {
          kind: "section",
          id: VV.loadoutTargetSection
        }, jV = EX(fV, "loadoutWalkthroughSection", "section", fV(sX[VV.loadoutTargetSection]))) : XV.selectedId !== VV.loadoutTargetId ? (gV = {
          kind: "sk",
          id: VV.loadoutTargetId
        }, jV = EX(fV, "loadoutWalkthroughPick", "name", PV.name)) : (gV = {
          kind: "act",
          id: VV.loadoutTargetId
        }, jV = EX(fV, PV.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", PV.name))
      }
      const ZV = null === gV ? null : function(VV) {
          return `${VV.kind}:${VV.id}`
        }(gV),
        [bV, kV] = (0, tV.useState)(null),
        LV = (0, tV.useCallback)((VV => {
          kV((XV => null !== VV ? {
            key: ZV,
            node: VV
          } : (null === XV || void 0 === XV ? void 0 : XV.key) === ZV ? null : XV))
        }), [ZV]),
        TV = null !== ZV && (null === bV || void 0 === bV ? void 0 : bV.key) === ZV ? bV.node : null;
      return (0, EV.jsxs)(UX.Provider, {
        value: {
          step: gV,
          targetRef: LV
        },
        children: [pV, null !== gV && null !== TV && (0, EV.jsx)(FX, {
          target: TV,
          placement: YX[gV.kind],
          onDismiss: PV,
          children: jV
        }, ZV)]
      })
    }

    function FX(VV) {
      let {
        target: XV,
        placement: PV,
        onDismiss: pV,
        children: fV
      } = VV;
      const {
        t: IV
      } = (0, cV.F)(), SV = (0, tV.useRef)(XV);
      return SV.current = XV, (0, eX.l)("popup", SV, pV), (0, EV.jsxs)(nX.d, {
        target: XV,
        placement: PV,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, EV.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, EV.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: wX,
            alt: "",
            draggable: !1
          }), (0, EV.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: IV(`${OV}:operatorName`)
          }), (0, EV.jsx)(LV.g, {
            onClick: pV,
            ariaLabel: IV(`${OV}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, EV.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: fV
        })]
      })
    }
    const KX = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function rX(VV) {
      let {
        cost: XV,
        loadout: PV
      } = VV;
      const {
        t: tV
      } = (0, cV.F)();
      return XV.loadoutCostCoins <= 0 && 0 === XV.loadoutCostParts.length ? (0, EV.jsx)("span", {
        className: "LoadoutCost",
        children: tV(`${OV}:loadoutFree`)
      }) : (0, EV.jsxs)("span", {
        className: "LoadoutCost",
        children: [XV.loadoutCostCoins > 0 && (0, EV.jsx)(dV, {
          itemName: FV,
          amount: XV.loadoutCostCoins,
          Zg: PV.loadoutCoins
        }), XV.loadoutCostParts.map((VV => {
          const XV = tX(PV, VV.loadoutPartCurrency);
          return (0, EV.jsx)(dV, {
            itemName: XV.loadoutHeldPartItem,
            amount: VV.loadoutPartAmount,
            Zg: XV.loadoutHeldPartAmount
          }, VV.loadoutPartCurrency)
        }))]
      })
    }
    const WX = {
      loadoutStatFireRate: `${OV}:loadoutUnitPerMinute`,
      loadoutStatReload: `${OV}:loadoutUnitSeconds`,
      loadoutStatResupply: `${OV}:loadoutUnitSeconds`
    };

    function dX(VV) {
      return "loadoutStatPotency" === VV.loadoutStatKind ? (0, mV.U)(VV.loadoutStatValue) : String(VV.loadoutStatValue)
    }

    function aX(VV) {
      var XV;
      let {
        option: PV
      } = VV;
      const {
        t: tV
      } = (0, cV.F)(), pV = PV.loadoutOptionTiers, fV = null === (XV = pV[0]) || void 0 === XV ? void 0 : XV.loadoutTierStats.map((VV => VV.loadoutStatKind));
      if (!fV || 0 === fV.length) return null;
      const IV = PV.loadoutOptionOwnedTier,
        SV = (VV, XV) => {
          var PV;
          return null === (PV = pV[VV]) || void 0 === PV ? void 0 : PV.loadoutTierStats.find((VV => VV.loadoutStatKind === XV))
        };
      return (0, EV.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, EV.jsx)("thead", {
          children: (0, EV.jsxs)("tr", {
            children: [(0, EV.jsx)("th", {}), pV.map(((VV, XV) => (0, EV.jsx)("th", {
              className: jV()({
                Current: XV + 1 === IV,
                Next: XV === IV
              }),
              children: tV(`${OV}:loadoutTier`, {
                tier: (0, mV.U)(XV + 1)
              })
            }, XV)))]
          })
        }), (0, EV.jsx)("tbody", {
          children: fV.map((VV => {
            const XV = WX[VV];
            return (0, EV.jsxs)("tr", {
              children: [(0, EV.jsxs)("th", {
                scope: "row",
                children: [tV(`${OV}:${VV}`), XV && (0, EV.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: tV(XV)
                })]
              }), pV.map(((XV, PV) => {
                const tV = SV(PV, VV),
                  pV = PV > 0 ? SV(PV - 1, VV) : void 0,
                  fV = tV && pV ? tV.loadoutStatValue - pV.loadoutStatValue : 0,
                  gV = KX.has(VV) ? fV < 0 : fV > 0,
                  ZV = PV === IV;
                return (0, EV.jsxs)("td", {
                  className: jV()({
                    Current: PV + 1 === IV,
                    Next: ZV,
                    Gain: gV,
                    Owned: PV < IV
                  }),
                  children: [ZV && gV && (0, EV.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: fV < 0 ? "\u25bc" : "\u25b2"
                  }), tV ? dX(tV) : "-"]
                }, PV)
              }))]
            }, VV)
          }))
        })]
      })
    }

    function iX(VV) {
      let {
        view: XV,
        controller: PV,
        slot: tV,
        option: pV
      } = VV;
      const {
        t: fV
      } = (0, cV.F)(), IV = XV.loadout, SV = pV.loadoutOptionOwnedTier, gV = pV.loadoutOptionTiers.length, jV = tV.loadoutSlotEquippedId === pV.loadoutOptionId, ZV = SV < gV ? pV.loadoutOptionTiers[SV].loadoutTierCost : null, bV = null !== ZV && PX(IV, ZV), kV = pV.loadoutOptionId, TV = CX();
      return (0, EV.jsxs)(EV.Fragment, {
        children: [(0, EV.jsx)(uX, {
          icon: pV.loadoutOptionIcon,
          name: pV.loadoutOptionName,
          status: 0 === SV ? fV(`${OV}:loadoutLocked`) : gV > 1 ? fV(`${OV}:loadoutTier`, {
            tier: (0, mV.U)(SV)
          }) : null,
          locked: 0 === SV,
          equipped: jV
        }), (0, EV.jsx)("p", {
          className: "BoardDescription",
          children: pV.loadoutOptionDescription
        }), (0, EV.jsx)(aX, {
          option: pV
        }), (0, EV.jsxs)("div", {
          ref: TV("act", kV),
          className: "BoardActions",
          children: [null !== ZV && (0, EV.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, EV.jsx)(rX, {
              cost: ZV,
              loadout: IV
            }), (0, EV.jsx)(LV.k, {
              disabled: !bV || XV.pending,
              onClick: () => {
                PV.act(0 === SV ? "loadoutUnlock" : "loadoutUpgrade", kV)
              },
              children: 0 === SV ? fV(`${OV}:loadoutUnlock`) : fV(`${OV}:loadoutUpgrade`, {
                tier: (0, mV.U)(SV + 1)
              })
            })]
          }), null === ZV && gV > 1 && (0, EV.jsx)("span", {
            className: "BoardHint",
            children: fV(`${OV}:loadoutMaxed`)
          }), SV > 0 && !jV && (0, EV.jsx)(LV.d, {
            disabled: XV.pending,
            onClick: () => {
              PV.act("loadoutEquip", kV)
            },
            children: fV(`${OV}:loadoutEquip`)
          })]
        })]
      })
    }

    function zX(VV) {
      let {
        view: XV,
        controller: PV,
        perk: tV
      } = VV;
      const {
        t: pV
      } = (0, cV.F)(), fV = XV.loadout, IV = fX(fV), SV = tV.loadoutPerkId, gV = CX();
      return (0, EV.jsxs)(EV.Fragment, {
        children: [(0, EV.jsx)(uX, {
          icon: tV.loadoutPerkIcon,
          name: tV.loadoutPerkName,
          status: tV.loadoutPerkOwned ? null : pV(`${OV}:loadoutLocked`),
          locked: !tV.loadoutPerkOwned,
          equipped: tV.loadoutPerkEquipped
        }), (0, EV.jsx)("p", {
          className: "BoardDescription",
          children: tV.loadoutPerkDescription
        }), (0, EV.jsxs)("div", {
          ref: gV("act", SV),
          className: "BoardActions",
          children: [!tV.loadoutPerkOwned && (0, EV.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, EV.jsx)(rX, {
              cost: tV.loadoutPerkCost,
              loadout: fV
            }), (0, EV.jsx)(LV.k, {
              disabled: !PX(fV, tV.loadoutPerkCost) || XV.pending,
              onClick: () => {
                PV.act("loadoutUnlock", SV)
              },
              children: pV(`${OV}:loadoutUnlock`)
            })]
          }), tV.loadoutPerkOwned && !tV.loadoutPerkEquipped && (0, EV.jsx)(LV.d, {
            disabled: IV || XV.pending,
            onClick: () => {
              PV.act("loadoutEquip", SV)
            },
            children: pV(`${OV}:loadoutEquip`)
          }), tV.loadoutPerkOwned && !tV.loadoutPerkEquipped && IV && (0, EV.jsx)("span", {
            className: "BoardHint",
            children: pV(`${OV}:loadoutSocketsFullHint`)
          }), tV.loadoutPerkEquipped && (0, EV.jsx)(LV.N, {
            disabled: XV.pending,
            onClick: () => {
              PV.act("loadoutUnequip", SV)
            },
            children: pV(`${OV}:loadoutUnequip`)
          })]
        })]
      })
    }

    function uX(VV) {
      let {
        icon: XV,
        name: PV,
        status: tV,
        locked: pV,
        equipped: fV
      } = VV;
      const {
        t: IV
      } = (0, cV.F)();
      return (0, EV.jsxs)(uV, {
        icon: (0, EV.jsx)(rV, {
          itemName: XV
        }),
        name: PV,
        children: [null !== tV && (0, EV.jsx)("span", {
          className: jV()("LoadoutStatusText", {
            Locked: pV
          }),
          children: tV
        }), fV && (0, EV.jsx)("span", {
          className: "BoardBadge",
          children: IV(`${OV}:loadoutEquippedBadge`)
        })]
      })
    }

    function vX(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const tV = XV.loadout;
      if ("loadoutPerks" === XV.slot) {
        const VV = tV.loadoutPerks.find((VV => VV.loadoutPerkId === XV.selectedId));
        return (0, EV.jsx)("section", {
          className: "BoardDetail",
          children: VV && (0, EV.jsx)(zX, {
            view: XV,
            controller: PV,
            perk: VV
          })
        })
      }
      const pV = pX(tV, XV.slot),
        fV = pV.loadoutSlotOptions.find((VV => VV.loadoutOptionId === XV.selectedId));
      return (0, EV.jsx)("section", {
        className: "BoardDetail",
        children: fV && (0, EV.jsx)(iX, {
          view: XV,
          controller: PV,
          slot: pV,
          option: fV
        })
      })
    }

    function DX(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, cV.F)(), pV = XV.loadout, fV = CX();
      return (0, EV.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": tV(`${OV}:loadoutKit`),
        children: [pV.loadoutSlots.map((VV => {
          const pV = VV.loadoutSlotOptions.find((XV => XV.loadoutOptionId === VV.loadoutSlotEquippedId));
          return (0, EV.jsxs)("button", {
            ref: fV("section", VV.loadoutSlotKind),
            type: "button",
            className: jV()("LoadoutKitSlot", {
              Selected: XV.slot === VV.loadoutSlotKind
            }),
            onClick: () => {
              PV.selectSlot(VV.loadoutSlotKind)
            },
            children: [(0, EV.jsx)("span", {
              className: "LoadoutKitIcon",
              children: pV && (0, EV.jsx)(rV, {
                itemName: pV.loadoutOptionIcon
              })
            }), (0, EV.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, EV.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, EV.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: tV(sX[VV.loadoutSlotKind])
                }), pV && (0, EV.jsx)(VX.c, {
                  owned: pV.loadoutOptionOwnedTier,
                  total: pV.loadoutOptionTiers.length
                })]
              }), (0, EV.jsx)("span", {
                className: "LoadoutKitName",
                children: null === pV || void 0 === pV ? void 0 : pV.loadoutOptionName
              })]
            })]
          }, VV.loadoutSlotKind)
        })), (0, EV.jsx)(BX, {
          view: XV,
          controller: PV
        })]
      })
    }

    function BX(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, cV.F)(), pV = XV.loadout, fV = pV.loadoutPerks.filter((VV => VV.loadoutPerkEquipped)), IV = CX();
      return (0, EV.jsxs)("button", {
        ref: IV("section", "loadoutPerks"),
        type: "button",
        className: jV()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === XV.slot
        }),
        onClick: () => {
          PV.selectSlot("loadoutPerks")
        },
        children: [(0, EV.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, EV.jsx)("span", {
            className: "LoadoutKitLabel",
            children: tV(sX.loadoutPerks)
          }), (0, EV.jsx)("span", {
            className: "LoadoutPerkCount",
            children: tV(`${OV}:loadoutPerkCount`, {
              equipped: String(fV.length),
              max: String(pV.loadoutMaxPerks)
            })
          })]
        }), (0, EV.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: pV.loadoutMaxPerks
          }, ((VV, XV) => {
            const PV = fV[XV];
            return (0, EV.jsxs)("span", {
              className: jV()("LoadoutSocket", {
                Filled: PV,
                Empty: !PV
              }),
              children: [(0, EV.jsx)("span", {
                className: "LoadoutSocketWell",
                children: PV && (0, EV.jsx)(rV, {
                  itemName: PV.loadoutPerkIcon
                })
              }), (0, EV.jsx)("span", {
                className: "LoadoutSocketName",
                children: PV ? PV.loadoutPerkName : tV(`${OV}:loadoutPerkSocketEmpty`)
              })]
            }, XV)
          }))
        })]
      })
    }

    function QX(VV) {
      let {
        icon: XV,
        name: PV,
        selected: tV,
        equipped: pV,
        locked: fV,
        ownedTier: IV,
        tiers: SV,
        buttonRef: gV,
        onSelect: jV
      } = VV;
      const {
        t: ZV
      } = (0, cV.F)();
      return (0, EV.jsxs)(zV, {
        icon: (0, EV.jsx)(rV, {
          itemName: XV
        }),
        name: PV,
        selected: tV,
        locked: fV,
        buttonRef: gV,
        onSelect: jV,
        children: [pV && (0, EV.jsx)("span", {
          className: "BoardBadge",
          children: ZV(`${OV}:loadoutEquippedBadge`)
        }), fV && (0, EV.jsx)("span", {
          className: "BoardBadge Muted",
          children: ZV(`${OV}:loadoutLocked`)
        }), !fV && (0, EV.jsx)(VX.c, {
          owned: IV,
          total: SV
        })]
      })
    }

    function oX(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const tV = XV.loadout,
        pV = CX();
      if ("loadoutPerks" === XV.slot) return (0, EV.jsx)("div", {
        className: "BoardTiles",
        children: tV.loadoutPerks.map((VV => (0, EV.jsx)(QX, {
          icon: VV.loadoutPerkIcon,
          name: VV.loadoutPerkName,
          selected: XV.selectedId === VV.loadoutPerkId,
          equipped: VV.loadoutPerkEquipped,
          locked: !VV.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: pV("sk", VV.loadoutPerkId),
          onSelect: () => {
            PV.select(VV.loadoutPerkId)
          }
        }, VV.loadoutPerkId)))
      });
      const fV = pX(tV, XV.slot);
      return (0, EV.jsx)("div", {
        className: "BoardTiles",
        children: fV.loadoutSlotOptions.map((VV => (0, EV.jsx)(QX, {
          icon: VV.loadoutOptionIcon,
          name: VV.loadoutOptionName,
          selected: XV.selectedId === VV.loadoutOptionId,
          equipped: fV.loadoutSlotEquippedId === VV.loadoutOptionId,
          locked: 0 === VV.loadoutOptionOwnedTier,
          ownedTier: VV.loadoutOptionOwnedTier,
          tiers: VV.loadoutOptionTiers.length,
          buttonRef: pV("sk", VV.loadoutOptionId),
          onSelect: () => {
            PV.select(VV.loadoutOptionId)
          }
        }, VV.loadoutOptionId)))
      })
    }

    function hX(VV) {
      let {
        loadout: XV
      } = VV;
      return (0, EV.jsx)(vV, {
        coins: XV.loadoutCoins,
        children: XV.loadoutHeldParts.filter((VV => VV.loadoutHeldPartAmount > 0)).map((VV => (0, EV.jsx)(dV, {
          itemName: VV.loadoutHeldPartItem,
          amount: VV.loadoutHeldPartAmount
        }, VV.loadoutHeldPartCurrency)))
      })
    }

    function qX(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, ZV.j)(kX, XV.getSnapshot()),
        {
          t: tV
        } = (0, cV.F)();
      if (null === PV.loadout) return null;
      const pV = PV.notice;
      return (0, EV.jsx)(OX, {
        view: PV,
        onDismiss: XV.dismiss,
        children: (0, EV.jsxs)(KV, {
          open: PV.open,
          onDismiss: XV.dismiss,
          title: tV(`${OV}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, EV.jsx)(hX, {
            loadout: PV.loadout
          }),
          statusRefused: null === pV || void 0 === pV ? void 0 : pV.loadoutNoticeRefused,
          status: (0, EV.jsxs)(EV.Fragment, {
            children: [(0, EV.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: tV(`${OV}:loadoutRadioBadge`)
            }), null !== pV && tV(`${OV}:${pV.loadoutNoticeKey}`, {
              name: pV.loadoutNoticeName,
              tier: (0, mV.U)(pV.loadoutNoticeTier),
              max: String(PV.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, EV.jsx)(DX, {
            view: PV,
            controller: XV
          }), (0, EV.jsx)(oX, {
            view: PV,
            controller: XV
          }), (0, EV.jsx)(vX, {
            view: PV,
            controller: XV
          })]
        })
      })
    }

    function GX(VV, XV, PV) {
      const tV = VV.locatorEntries.find((VV => VV.locatorEntryId === PV));
      if (!tV) return null;
      const pV = tV.locatorEntryName;
      if ("locatorDisarm" === XV) return tV.locatorEntryArmed ? {
        board: JX(VV, null),
        notice: NX("locatorNoticeDisarmed", pV)
      } : null;
      if ("locatorArm" === XV) return tV.locatorEntryOwned && !tV.locatorEntryArmed ? {
        board: JX(VV, PV),
        notice: NX("locatorNoticeArmed", pV)
      } : null;
      if (tV.locatorEntryOwned || VV.locatorCoins < tV.locatorEntryPrice) return null;
      const fV = JX({
        ...VV,
        locatorCoins: VV.locatorCoins - tV.locatorEntryPrice
      }, PV);
      return {
        board: {
          ...fV,
          locatorEntries: fV.locatorEntries.map((VV => VV.locatorEntryId === PV ? {
            ...VV,
            locatorEntryOwned: !0
          } : VV))
        },
        notice: NX("locatorNoticeBought", pV)
      }
    }

    function JX(VV, XV) {
      return {
        ...VV,
        locatorEntries: VV.locatorEntries.map((VV => {
          const PV = VV.locatorEntryId === XV;
          return VV.locatorEntryArmed === PV ? VV : {
            ...VV,
            locatorEntryArmed: PV
          }
        }))
      }
    }

    function NX(VV, XV) {
      return {
        locatorNoticeKey: VV,
        locatorNoticeRefused: !1,
        locatorNoticeName: XV
      }
    }
    const RX = "containmentLocatorView";
    class MX extends XX {
      constructor(VV, XV, PV, tV) {
        super(VV, XV, PV, tV, ((VV, XV) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: VV,
            locatorAnomalyId: XV
          }
        })), GX), this.snapshot = this.buildSnapshot()
      }
      messageOpens(VV) {
        return VV.locatorMessageOpens
      }
      messageNotice(VV) {
        return VV.locatorNotice
      }
      openingSelection(VV) {
        var XV;
        const PV = VV.locatorEntries;
        return (null !== (XV = PV.find((VV => VV.locatorEntryArmed))) && void 0 !== XV ? XV : PV[0]).locatorEntryId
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
    const AX = {
        locatorContained: `${OV}:locatorFlavourContained`,
        locatorEncountered: `${OV}:locatorFlavourEncountered`,
        locatorUnseen: `${OV}:locatorFlavourUnseen`
      },
      yX = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${OV}:locatorAttunedNormal`,
        codexHardOnly: `${OV}:locatorAttunedHard`
      };

    function xX() {
      return (0, EV.jsx)(EV.Fragment, {
        children: Array.from({
          length: 5
        }, ((VV, XV) => (0, EV.jsx)("span", {
          className: "LocatorFly",
          children: (0, EV.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, XV)))
      })
    }

    function HX(VV) {
      let {
        entry: XV
      } = VV;
      const {
        t: PV
      } = (0, cV.F)();
      return XV.locatorEntryArmed ? (0, EV.jsx)("span", {
        className: "BoardBadge Armed",
        children: PV(`${OV}:locatorArmedBadge`)
      }) : XV.locatorEntryOwned ? (0, EV.jsx)("span", {
        className: "BoardBadge",
        children: PV(`${OV}:locatorOwnedBadge`)
      }) : null
    }

    function mX(VV) {
      let {
        entry: XV,
        coins: PV,
        inTile: tV = !1
      } = VV;
      return (0, EV.jsx)(dV, {
        itemName: FV,
        amount: XV.locatorEntryPrice,
        Zg: PV,
        inTile: tV
      })
    }

    function VP(VV) {
      let {
        view: XV,
        controller: PV,
        entry: tV
      } = VV;
      const {
        t: pV
      } = (0, cV.F)(), fV = tV.locatorEntryId, IV = XV.locators.locatorEntries.find((VV => VV.locatorEntryArmed && VV !== tV));
      return (0, EV.jsxs)("div", {
        className: "BoardActions",
        children: [tV.locatorEntryArmed && (0, EV.jsx)(LV.N, {
          disabled: XV.pending,
          onClick: () => {
            PV.act("locatorDisarm", fV)
          },
          children: pV(`${OV}:locatorDisarm`)
        }), tV.locatorEntryOwned && !tV.locatorEntryArmed && (0, EV.jsx)(LV.d, {
          disabled: XV.pending,
          onClick: () => {
            PV.act("locatorArm", fV)
          },
          children: pV(`${OV}:locatorArm`)
        }), !tV.locatorEntryOwned && (0, EV.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, EV.jsx)(mX, {
            entry: tV,
            coins: XV.locators.locatorCoins
          }), (0, EV.jsx)(LV.k, {
            disabled: XV.locators.locatorCoins < tV.locatorEntryPrice || XV.pending,
            onClick: () => {
              PV.act("locatorBuy", fV)
            },
            children: pV(`${OV}:locatorBuy`)
          })]
        }), IV && !tV.locatorEntryArmed && (0, EV.jsx)("span", {
          className: "BoardHint",
          children: pV(`${OV}:locatorReplacesHint`, {
            name: IV.locatorEntryName
          })
        })]
      })
    }

    function XP(VV) {
      let {
        entry: XV
      } = VV;
      return "locatorUnseen" === XV.locatorEntryStanding ? (0, EV.jsx)(rV, {
        itemName: "Compass"
      }) : (0, EV.jsx)(WV, {
        anomalyId: XV.locatorEntryId,
        caught: "locatorContained" === XV.locatorEntryStanding
      })
    }

    function PP(VV) {
      let {
        view: XV,
        controller: PV,
        entry: tV
      } = VV;
      const {
        t: pV
      } = (0, cV.F)(), fV = yX[tV.locatorEntryDifficulty];
      return (0, EV.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, EV.jsxs)("div", {
          className: jV()("LocatorLabel", {
            Armed: tV.locatorEntryArmed
          }),
          children: [(0, EV.jsx)(uV, {
            icon: (0, EV.jsx)(XP, {
              entry: tV
            }),
            name: pV(`${OV}:locatorName`, {
              name: tV.locatorEntryName
            }),
            children: (0, EV.jsx)(HX, {
              entry: tV
            })
          }), (0, EV.jsx)("p", {
            className: "BoardDescription",
            children: pV(tV.locatorEntryArmed ? `${OV}:locatorFlavourArmed` : AX[tV.locatorEntryStanding])
          }), null !== fV && (0, EV.jsx)("p", {
            className: "LocatorAttuned",
            children: pV(fV)
          }), (0, EV.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: pV(`${OV}:locatorUsage`)
          })]
        }), (0, EV.jsx)(VP, {
          view: XV,
          controller: PV,
          entry: tV
        })]
      })
    }

    function tP(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, ZV.j)(RX, XV.getSnapshot()),
        {
          t: tV
        } = (0, cV.F)(),
        pV = PV.locators;
      if (null === pV) return null;
      const fV = pV.locatorEntries.find((VV => VV.locatorEntryId === PV.selectedId)),
        IV = PV.notice;
      return (0, EV.jsxs)(KV, {
        open: PV.open,
        onDismiss: XV.dismiss,
        title: tV(`${OV}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, EV.jsx)(xX, {}),
        headerExtra: (0, EV.jsx)(vV, {
          coins: pV.locatorCoins
        }),
        statusRefused: null === IV || void 0 === IV ? void 0 : IV.locatorNoticeRefused,
        status: (0, EV.jsxs)(EV.Fragment, {
          children: [(0, EV.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: tV(`${OV}:locatorKeeperName`)
          }), null !== IV && tV(`${OV}:${IV.locatorNoticeKey}`, {
            name: IV.locatorNoticeName
          })]
        }),
        children: [(0, EV.jsx)("div", {
          className: "BoardTiles",
          children: pV.locatorEntries.map((VV => (0, EV.jsxs)(zV, {
            icon: (0, EV.jsx)(XP, {
              entry: VV
            }),
            name: VV.locatorEntryName,
            selected: VV === fV,
            locked: !1,
            className: jV()("LocatorTag", {
              Armed: VV.locatorEntryArmed
            }),
            onSelect: () => {
              XV.select(VV.locatorEntryId)
            },
            children: [(0, EV.jsx)(HX, {
              entry: VV
            }), !VV.locatorEntryOwned && (0, EV.jsx)(mX, {
              entry: VV,
              coins: pV.locatorCoins,
              inTile: !0
            })]
          }, VV.locatorEntryId)))
        }), (0, EV.jsx)(PP, {
          view: PV,
          controller: XV,
          entry: fV
        })]
      })
    }

    function pP(VV) {
      let {
        loadout: XV,
        codex: PV,
        locator: tV
      } = VV;
      return (0, EV.jsxs)(EV.Fragment, {
        children: [(0, EV.jsx)(qX, {
          controller: XV
        }), (0, EV.jsx)(HV, {
          controller: PV
        }), (0, EV.jsx)(tP, {
          controller: tV
        })]
      })
    }
    var fP = PV(41418);
    class IP {
      constructor(VV) {
        this.sendMessageToServer = VV, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(VV, XV) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, XV(), this.notify()
        }), fP.b), this.sendMessageToServer(VV), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const VV of this.listeners) VV()
      }
    }
    var SP = PV(41511);
    const gP = new Map([
      ["npc_general", wX],
      ["npc_tentacle_guy", SP]
    ]);

    function jP(VV) {
      const XV = gP.get(VV);
      if (void 0 === XV) return null;
      const PV = document.createElement("img");
      return PV.src = XV, PV.alt = "", PV.draggable = !1, PV.style.imageRendering = "pixelated", PV
    }
    const ZP = function() {
      let VV, XV = !1,
        PV = null,
        gV = null;
      const jV = [],
        ZV = VV => {
          for (const XV of jV) XV !== VV && XV.close();
          (0, SV.G)()
        },
        cV = VV => {
          VV && (0, SV.o)()
        },
        bV = new IP((XV => {
          VV.sendMessageToServer(XV.messageType, XV.data)
        })),
        kV = new LX((VV => {
          IV.j.mZ(kX, VV, !0)
        }), ZV, cV, bV),
        LV = new QV((VV => {
          IV.j.mZ(BV, VV, !0)
        }), ZV, cV),
        TV = new MX((VV => {
          IV.j.mZ(RX, VV, !0)
        }), ZV, cV, bV);
      jV.push(kV, LV, TV);
      return {
        onCreate: XV => {
          VV = XV, PV = (0, SV.U)(null, {
            content: (0, tV.createElement)(pP, {
              loadout: kV,
              codex: LV,
              locator: TV
            }),
            onClose: () => {
              for (const VV of jV) VV.close()
            }
          }), gV = (0, fV.g)(jP)
        },
        onReceivedMessageFromServer: (VV, XV) => {
          "containmentLoadout" === VV ? kV.Oc(XV) : "containmentLoadoutClose" === VV ? kV.isOpen() && (kV.close(), (0, SV.n)()) : "containmentCodex" === VV ? LV.Oc(XV) : "containmentLocator" === VV && TV.Oc(XV)
        },
        rc: () => {
          XV || pV.b.get("loadingOverlayVisible") || (XV = !0, VV.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var VV, XV;
          null === (VV = PV) || void 0 === VV || VV(), PV = null, null === (XV = gV) || void 0 === XV || XV(), gV = null;
          for (const PV of jV) PV.dispose();
          bV.dispose()
        }
      }
    }
  },
  42359: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  42365: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  42369: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  42371: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  42379: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  42385: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  42388: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  42390: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  42392: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  42398: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  42403: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  42412: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  42416: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  42418: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  42427: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  42433: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  42441: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  42444: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  42453: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  42457: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  42461: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  42464: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);